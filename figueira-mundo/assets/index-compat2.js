var Yd=Object.defineProperty;var $d=(e,t,i)=>t in e?Yd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var D=(e,t,i)=>$d(e,typeof t!="symbol"?t+"":t,i);var ra,aa,sa,na,Sr,oa;(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(let a of r)if(a.type==="childList")for(let s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){let a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),a.credentials=r.crossOrigin==="use-credentials"?"include":r.crossOrigin==="anonymous"?"omit":"same-origin",a}function i(r){if(r.ep)return;r.ep=!0;let a=t(r);fetch(r.href,a)}})();var br=1e3,mi=1001,tn=1002,$t=1003,Zd=1004,Kd=1005,Jt=1006,Jd=1007,wr=1008,Ui=1009,Qd=1010,eu=1011,Io=1012,tu=1013,Qi=1014,ha=1015,li=1016,No=1017,Do=1018,rn=1020,iu=35902,ru=35899,au=1021,su=1022,Tr=1023,da=1026,ja=1027,zo=1028,Uo=1029,Ya=1030,Oo=1031,Fo=1033,nu=33776,ou=33777,lu=33778,hu=33779,du=35840,uu=35841,cu=35842,pu=35843,fu=36196,mu=37492,gu=37496,vu=37488,xu=37489,_u=37490,yu=37491,Mu=37808,Su=37809,bu=37810,wu=37811,Tu=37812,Eu=37813,Au=37814,Ru=37815,Cu=37816,Pu=37817,Lu=37818,Iu=37819,Nu=37820,Du=37821,zu=36492,Uu=36494,Ou=36495,Fu=36283,ku=36284,Bu=36285,Hu=36286,$a=2300,an=2301,sn=2302,ko=2303,Bo=2400,Ho=2401,Go=2402,Gu=3200,kt="srgb",nn="srgb-linear",Za="linear",Ka="srgb",on=7680,Vu=35044,er=2e3;function Wu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ja(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function qu(){let e=Ja("canvas");return e.style.display="block",e}var Vo={};function Wo(...e){let t="THREE."+e.shift();console.log(t,...e)}function Xo(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=Xo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ke(...e){e=Xo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(" ");t in Vo||(Vo[t]=!0,$e(...e))}function ju(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var Yu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Vt="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),qo=1234567,ua=Math.PI/180,Ar=180/Math.PI;function ir(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+"-"+Vt[t&255]+Vt[t>>8&255]+"-"+Vt[t>>16&15|64]+Vt[t>>24&255]+"-"+Vt[i&63|128]+Vt[i>>8&255]+"-"+Vt[i>>16&255]+Vt[i>>24&255]+Vt[r&255]+Vt[r>>8&255]+Vt[r>>16&255]+Vt[r>>24&255]).toLowerCase()}function nt(e,t,i){return Math.max(t,Math.min(i,e))}function ln(e,t){return(e%t+t)%t}function $u(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Zu(e,t,i){return e===t?0:(i-e)/(t-e)}function ca(e,t,i){return(1-i)*e+i*t}function Ku(e,t,i,r){return ca(e,t,1-Math.exp(-i*r))}function Ju(e,t=1){return t-Math.abs(ln(e,t*2)-t)}function Qu(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function ec(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function tc(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ic(e,t){return e+Math.random()*(t-e)}function rc(e){return e*(.5-Math.random())}function ac(e){e!==void 0&&(qo=e);let t=qo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sc(e){return e*ua}function nc(e){return e*Ar}function oc(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function lc(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function jo(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function hc(e,t,i,r,a){let s=Math.cos,o=Math.sin,n=s(i/2),l=o(i/2),d=s((t+r)/2),h=o((t+r)/2),u=s((t-r)/2),p=o((t-r)/2),c=s((r-t)/2),f=o((r-t)/2);switch(a){case"XYX":e.set(n*h,l*u,l*p,n*d);break;case"YZY":e.set(l*p,n*h,l*u,n*d);break;case"ZXZ":e.set(l*u,l*p,n*h,n*d);break;case"XZX":e.set(n*h,l*f,l*c,n*d);break;case"YXY":e.set(l*c,n*h,l*f,n*d);break;case"ZYZ":e.set(l*f,l*c,n*h,n*d);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function hn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yo(e,t){if(t.constructor===Float32Array)return e;let i=hn(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function $o(e,t){if(t.constructor===Float32Array)return e;let i=hn(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Zo={DEG2RAD:ua,RAD2DEG:Ar,generateUUID:ir,clamp:nt,euclideanModulo:ln,mapLinear:$u,inverseLerp:Zu,lerp:ca,damp:Ku,pingpong:Ju,smoothstep:Qu,smootherstep:ec,randInt:tc,randFloat:ic,randFloatSpread:rc,seededRandom:ac,degToRad:sc,radToDeg:nc,isPowerOfTwo:oc,ceilPowerOfTwo:lc,floorPowerOfTwo:jo,setQuaternionFromProperEuler:hc,normalize:$o,denormalize:Yo},le=(ra=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(nt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,o=this.y-t.y;return this.x=s*r-o*a+t.x,this.y=s*a+o*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ra.prototype.isVector2=!0,ra),Qt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let n=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3],u=a[s+0],p=a[s+1],c=a[s+2],f=a[s+3];if(h!==f||n!==u||l!==p||d!==c){let v=n*u+l*p+d*c+h*f;v<0&&(u=-u,p=-p,c=-c,f=-f,v=-v);let m=1-o;if(v<.9995){let g=Math.acos(v),x=Math.sin(g);m=Math.sin(m*g)/x,o=Math.sin(o*g)/x,n=n*m+u*o,l=l*m+p*o,d=d*m+c*o,h=h*m+f*o}else{n=n*m+u*o,l=l*m+p*o,d=d*m+c*o,h=h*m+f*o;let g=1/Math.sqrt(n*n+l*l+d*d+h*h);n*=g,l*=g,d*=g,h*=g}}e[t]=n,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],n=i[r+1],l=i[r+2],d=i[r+3],h=a[s],u=a[s+1],p=a[s+2],c=a[s+3];return e[t]=o*c+d*h+n*p-l*u,e[t+1]=n*c+d*u+l*h-o*p,e[t+2]=l*c+d*p+o*u-n*h,e[t+3]=d*c-o*h-n*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,n=Math.sin,l=o(i/2),d=o(r/2),h=o(a/2),u=n(i/2),p=n(r/2),c=n(a/2);switch(s){case"XYZ":this._x=u*d*h+l*p*c,this._y=l*p*h-u*d*c,this._z=l*d*c+u*p*h,this._w=l*d*h-u*p*c;break;case"YXZ":this._x=u*d*h+l*p*c,this._y=l*p*h-u*d*c,this._z=l*d*c-u*p*h,this._w=l*d*h+u*p*c;break;case"ZXY":this._x=u*d*h-l*p*c,this._y=l*p*h+u*d*c,this._z=l*d*c+u*p*h,this._w=l*d*h-u*p*c;break;case"ZYX":this._x=u*d*h-l*p*c,this._y=l*p*h+u*d*c,this._z=l*d*c-u*p*h,this._w=l*d*h+u*p*c;break;case"YZX":this._x=u*d*h+l*p*c,this._y=l*p*h+u*d*c,this._z=l*d*c-u*p*h,this._w=l*d*h-u*p*c;break;case"XZY":this._x=u*d*h-l*p*c,this._y=l*p*h-u*d*c,this._z=l*d*c+u*p*h,this._w=l*d*h+u*p*c;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-n)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(d-n)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(n+d)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(n+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,n=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+r*l-a*n,this._y=r*d+s*n+a*o-i*l,this._z=a*d+s*l+i*n-r*o,this._w=s*d-i*o-r*n-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let n=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);n=Math.sin(n*l)/d,t=Math.sin(t*l)/d,this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this._onChangeCallback()}else this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=(aa=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ko.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,o=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*o,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*o,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*o,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,o=t.y,n=t.z,l=t.w,d=2*(o*a-n*r),h=2*(n*i-s*a),u=2*(s*r-o*i);return this.x=i+l*d+o*u-n*h,this.y=r+l*h+n*d-s*u,this.z=a+l*u+s*h-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this.z=nt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this.z=nt(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,o=i.x,n=i.y,l=i.z;return this.x=a*l-s*n,this.y=s*o-r*l,this.z=r*n-a*o,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return dn.copy(this).projectOnVector(t),this.sub(dn)}reflect(t){return this.sub(dn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(nt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa.prototype.isVector3=!0,aa),dn=new O,Ko=new Qt,it=(sa=class{constructor(t,i,r,a,s,o,n,l,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,d)}set(t,i,r,a,s,o,n,l,d){let h=this.elements;return h[0]=t,h[1]=a,h[2]=n,h[3]=i,h[4]=s,h[5]=l,h[6]=r,h[7]=o,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[3],l=r[6],d=r[1],h=r[4],u=r[7],p=r[2],c=r[5],f=r[8],v=a[0],m=a[3],g=a[6],x=a[1],_=a[4],y=a[7],S=a[2],w=a[5],M=a[8];return s[0]=o*v+n*x+l*S,s[3]=o*m+n*_+l*w,s[6]=o*g+n*y+l*M,s[1]=d*v+h*x+u*S,s[4]=d*m+h*_+u*w,s[7]=d*g+h*y+u*M,s[2]=p*v+c*x+f*S,s[5]=p*m+c*_+f*w,s[8]=p*g+c*y+f*M,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],d=t[7],h=t[8];return i*o*h-i*n*d-r*s*h+r*n*l+a*s*d-a*o*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],d=t[7],h=t[8],u=h*o-n*d,p=n*l-h*s,c=d*s-o*l,f=i*u+r*p+a*c;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(a*d-h*r)*v,t[2]=(n*r-a*o)*v,t[3]=p*v,t[4]=(h*i-a*l)*v,t[5]=(a*s-n*i)*v,t[6]=c*v,t[7]=(r*l-d*i)*v,t[8]=(o*i-r*s)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,o,n){let l=Math.cos(s),d=Math.sin(s);return this.set(r*l,r*d,-r*(l*o+d*n)+o+t,-a*d,a*l,-a*(-d*o+l*n)+n+i,0,0,1),this}scale(t,i){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(un.makeScale(t,i)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(un.makeRotation(-t)),this}translate(t,i){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(un.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa.prototype.isMatrix3=!0,sa),un=new it,Jo=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qo=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dc(){let e={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(a,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer==="srgb"&&(a.r=Ci(a.r),a.g=Ci(a.g),a.b=Ci(a.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(a.r=Rr(a.r),a.g=Rr(a.g),a.b=Rr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?Za:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[nn]:{primaries:t,whitePoint:r,transfer:Za,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:t,whitePoint:r,transfer:Ka,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),e}var ut=dc();function Ci(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cr,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cr===void 0&&(Cr=Ja("canvas")),Cr.width=e.width,Cr.height=e.height;let r=Cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ci(a[s]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cc=0,cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(pn(r[s].image)):a.push(pn(r[s]))}else a=pn(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function pn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?uc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var pc=0,fn=new O,hi=class Ks extends tr{constructor(t=Ks.DEFAULT_IMAGE,i=Ks.DEFAULT_MAPPING,r=mi,a=mi,s=Jt,o=wr,n=Tr,l=Ui,d=Ks.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=ir(),this.name="",this.source=new cn(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=n,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fn).x}get height(){return this.source.getSize(fn).y}get depth(){return this.source.getSize(fn).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){$e(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];a===void 0?$e(`Texture.setValues(): property '${i}' does not exist.`):a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x-=Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case tn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y-=Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case tn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null,hi.DEFAULT_MAPPING=300,hi.DEFAULT_ANISOTROPY=1;var bt=(na=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,o=t.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*s,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*s,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*s,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,o=.01,n=.1,l=t.elements,d=l[0],h=l[4],u=l[8],p=l[1],c=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<o&&Math.abs(u-v)<o&&Math.abs(f-m)<o){if(Math.abs(h+p)<n&&Math.abs(u+v)<n&&Math.abs(f+m)<n&&Math.abs(d+c+g-3)<n)return this.set(1,0,0,0),this;i=Math.PI;let _=(d+1)/2,y=(c+1)/2,S=(g+1)/2,w=(h+p)/4,M=(u+v)/4,b=(f+m)/4;return _>y&&_>S?_<o?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(_),a=w/r,s=M/r):y>S?y<o?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),r=w/a,s=b/a):S<o?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),r=M/s,a=b/s),this.set(r,a,s,i),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(p-h)/x,this.w=Math.acos((d+c+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=nt(this.x,t.x,i.x),this.y=nt(this.y,t.y,i.y),this.z=nt(this.z,t.z,i.z),this.w=nt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=nt(this.x,t,i),this.y=nt(this.y,t,i),this.z=nt(this.z,t,i),this.w=nt(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(nt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na.prototype.isVector4=!0,na),fc=class extends tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new hi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new cn(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends fc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},el=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mc=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Qe=(Sr=class{constructor(t,i,r,a,s,o,n,l,d,h,u,p,c,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,d,h,u,p,c,f,v,m)}set(t,i,r,a,s,o,n,l,d,h,u,p,c,f,v,m){let g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=a,g[1]=s,g[5]=o,g[9]=n,g[13]=l,g[2]=d,g[6]=h,g[10]=u,g[14]=p,g[3]=c,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sr().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Pr.setFromMatrixColumn(t,0).length(),s=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,o=Math.cos(r),n=Math.sin(r),l=Math.cos(a),d=Math.sin(a),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=o*h,c=o*u,f=n*h,v=n*u;i[0]=l*h,i[4]=-l*u,i[8]=d,i[1]=c+f*d,i[5]=p-v*d,i[9]=-n*l,i[2]=v-p*d,i[6]=f+c*d,i[10]=o*l}else if(t.order==="YXZ"){let p=l*h,c=l*u,f=d*h,v=d*u;i[0]=p+v*n,i[4]=f*n-c,i[8]=o*d,i[1]=o*u,i[5]=o*h,i[9]=-n,i[2]=c*n-f,i[6]=v+p*n,i[10]=o*l}else if(t.order==="ZXY"){let p=l*h,c=l*u,f=d*h,v=d*u;i[0]=p-v*n,i[4]=-o*u,i[8]=f+c*n,i[1]=c+f*n,i[5]=o*h,i[9]=v-p*n,i[2]=-o*d,i[6]=n,i[10]=o*l}else if(t.order==="ZYX"){let p=o*h,c=o*u,f=n*h,v=n*u;i[0]=l*h,i[4]=f*d-c,i[8]=p*d+v,i[1]=l*u,i[5]=v*d+p,i[9]=c*d-f,i[2]=-d,i[6]=n*l,i[10]=o*l}else if(t.order==="YZX"){let p=o*l,c=o*d,f=n*l,v=n*d;i[0]=l*h,i[4]=v-p*u,i[8]=f*u+c,i[1]=u,i[5]=o*h,i[9]=-n*h,i[2]=-d*h,i[6]=c*u+f,i[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,c=o*d,f=n*l,v=n*d;i[0]=l*h,i[4]=-u,i[8]=d*h,i[1]=p*u+v,i[5]=o*h,i[9]=c*u-f,i[2]=f*u-c,i[6]=n*h,i[10]=v*u+p}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gc,t,vc)}lookAt(t,i,r){let a=this.elements;return ai.subVectors(t,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Oi.crossVectors(r,ai),Oi.lengthSq()===0&&(Math.abs(r.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Oi.crossVectors(r,ai)),Oi.normalize(),Qa.crossVectors(ai,Oi),a[0]=Oi.x,a[4]=Qa.x,a[8]=ai.x,a[1]=Oi.y,a[5]=Qa.y,a[9]=ai.y,a[2]=Oi.z,a[6]=Qa.z,a[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[4],l=r[8],d=r[12],h=r[1],u=r[5],p=r[9],c=r[13],f=r[2],v=r[6],m=r[10],g=r[14],x=r[3],_=r[7],y=r[11],S=r[15],w=a[0],M=a[4],b=a[8],E=a[12],R=a[1],T=a[5],N=a[9],F=a[13],I=a[2],U=a[6],G=a[10],L=a[14],j=a[3],B=a[7],X=a[11],K=a[15];return s[0]=o*w+n*R+l*I+d*j,s[4]=o*M+n*T+l*U+d*B,s[8]=o*b+n*N+l*G+d*X,s[12]=o*E+n*F+l*L+d*K,s[1]=h*w+u*R+p*I+c*j,s[5]=h*M+u*T+p*U+c*B,s[9]=h*b+u*N+p*G+c*X,s[13]=h*E+u*F+p*L+c*K,s[2]=f*w+v*R+m*I+g*j,s[6]=f*M+v*T+m*U+g*B,s[10]=f*b+v*N+m*G+g*X,s[14]=f*E+v*F+m*L+g*K,s[3]=x*w+_*R+y*I+S*j,s[7]=x*M+_*T+y*U+S*B,s[11]=x*b+_*N+y*G+S*X,s[15]=x*E+_*F+y*L+S*K,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],o=t[1],n=t[5],l=t[9],d=t[13],h=t[2],u=t[6],p=t[10],c=t[14],f=t[3],v=t[7],m=t[11],g=t[15],x=l*c-d*p,_=n*c-d*u,y=n*p-l*u,S=o*c-d*h,w=o*p-l*h,M=o*u-n*h;return i*(v*x-m*_+g*y)-r*(f*x-m*S+g*w)+a*(f*_-v*S+g*M)-s*(f*y-v*w+m*M)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],d=t[6],h=t[10];return i*(o*h-n*d)-r*(s*h-n*l)+a*(s*d-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],d=t[7],h=t[8],u=t[9],p=t[10],c=t[11],f=t[12],v=t[13],m=t[14],g=t[15],x=i*n-r*o,_=i*l-a*o,y=i*d-s*o,S=r*l-a*n,w=r*d-s*n,M=a*d-s*l,b=h*v-u*f,E=h*m-p*f,R=h*g-c*f,T=u*m-p*v,N=u*g-c*v,F=p*g-c*m,I=x*F-_*N+y*T+S*R-w*E+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(n*F-l*N+d*T)*U,t[1]=(a*N-r*F-s*T)*U,t[2]=(v*M-m*w+g*S)*U,t[3]=(p*w-u*M-c*S)*U,t[4]=(l*R-o*F-d*E)*U,t[5]=(i*F-a*R+s*E)*U,t[6]=(m*y-f*M-g*_)*U,t[7]=(h*M-p*y+c*_)*U,t[8]=(o*N-n*R+d*b)*U,t[9]=(r*R-i*N-s*b)*U,t[10]=(f*w-v*y+g*x)*U,t[11]=(u*y-h*w-c*x)*U,t[12]=(n*E-o*T-l*b)*U,t[13]=(i*T-r*E+a*b)*U,t[14]=(v*_-f*S-m*x)*U,t[15]=(h*S-u*_+p*x)*U,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,o=t.x,n=t.y,l=t.z,d=s*o,h=s*n;return this.set(d*o+r,d*n-a*l,d*l+a*n,0,d*n+a*l,h*n+r,h*l-a*o,0,d*l-a*n,h*l+a*o,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,o){return this.set(1,r,s,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,o=i._y,n=i._z,l=i._w,d=s+s,h=o+o,u=n+n,p=s*d,c=s*h,f=s*u,v=o*h,m=o*u,g=n*u,x=l*d,_=l*h,y=l*u,S=r.x,w=r.y,M=r.z;return a[0]=(1-(v+g))*S,a[1]=(c+y)*S,a[2]=(f-_)*S,a[3]=0,a[4]=(c-y)*w,a[5]=(1-(p+g))*w,a[6]=(m+x)*w,a[7]=0,a[8]=(f+_)*M,a[9]=(m-x)*M,a[10]=(1-(p+v))*M,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let o=Pr.set(a[0],a[1],a[2]).length(),n=Pr.set(a[4],a[5],a[6]).length(),l=Pr.set(a[8],a[9],a[10]).length();s<0&&(o=-o),gi.copy(this);let d=1/o,h=1/n,u=1/l;return gi.elements[0]*=d,gi.elements[1]*=d,gi.elements[2]*=d,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,i.setFromRotationMatrix(gi),r.x=o,r.y=n,r.z=l,this}makePerspective(t,i,r,a,s,o,n=er,l=!1){let d=this.elements,h=2*s/(i-t),u=2*s/(r-a),p=(i+t)/(i-t),c=(r+a)/(r-a),f,v;if(l)f=s/(o-s),v=o*s/(o-s);else if(n===2e3)f=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(n===2001)f=-o/(o-s),v=-o*s/(o-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return d[0]=h,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=u,d[9]=c,d[13]=0,d[2]=0,d[6]=0,d[10]=f,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,i,r,a,s,o,n=er,l=!1){let d=this.elements,h=2/(i-t),u=2/(r-a),p=-(i+t)/(i-t),c=-(r+a)/(r-a),f,v;if(l)f=1/(o-s),v=o/(o-s);else if(n===2e3)f=-2/(o-s),v=-(o+s)/(o-s);else if(n===2001)f=-1/(o-s),v=-s/(o-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return d[0]=h,d[4]=0,d[8]=0,d[12]=p,d[1]=0,d[5]=u,d[9]=0,d[13]=c,d[2]=0,d[6]=0,d[10]=f,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Sr.prototype.isMatrix4=!0,Sr),Pr=new O,gi=new Qe,gc=new O(0,0,0),vc=new O(1,1,1),Oi=new O,Qa=new O,ai=new O,tl=new Qe,il=new Qt,rr=class Md{constructor(t=0,i=0,r=0,a=Md.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],o=a[4],n=a[8],l=a[1],d=a[5],h=a[9],u=a[2],p=a[6],c=a[10];switch(i){case"XYZ":this._y=Math.asin(nt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,c),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(n,c),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,c),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(n,c));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-h,c),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var rl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xc=0,al=new O,Lr=new Qt,Pi=new Qe,es=new O,pa=new O,_c=new O,yc=new Qt,sl=new O(1,0,0),nl=new O(0,1,0),ol=new O(0,0,1),ll={type:"added"},Mc={type:"removed"},Ir={type:"childadded",child:null},mn={type:"childremoved",child:null},Bt=class Js extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Js.DEFAULT_UP.clone();let t=new O,i=new rr,r=new Qt,a=new O(1,1,1);function s(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Js.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Js.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Lr.setFromAxisAngle(t,i),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,i){return Lr.setFromAxisAngle(t,i),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(sl,t)}rotateY(t){return this.rotateOnAxis(nl,t)}rotateZ(t){return this.rotateOnAxis(ol,t)}translateOnAxis(t,i){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(sl,t)}translateY(t){return this.translateOnAxis(nl,t)}translateZ(t){return this.translateOnAxis(ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?es.copy(t):es.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(pa,es,this.up):Pi.lookAt(es,pa,this.up),this.quaternion.setFromRotationMatrix(Pi),a&&(Pi.extractRotation(a.matrixWorld),Lr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ll),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Mc),mn.child=t,this.dispatchEvent(mn),mn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ll),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,_c),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,yc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let o=0,n=s.length;o<n;o++)s[o].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(n=>({...n})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let d=0,h=l.length;d<h;d++){let u=l[d];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,d=this.material.length;l<d;l++)n.push(s(t.materials,this.material[l]));a.material=n}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let n=0;n<this.children.length;n++)a.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];a.animations.push(s(t.animations,l))}}if(i){let n=o(t.geometries),l=o(t.materials),d=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),c=o(t.animations),f=o(t.nodes);n.length>0&&(r.geometries=n),l.length>0&&(r.materials=l),d.length>0&&(r.textures=d),h.length>0&&(r.images=h),u.length>0&&(r.shapes=u),p.length>0&&(r.skeletons=p),c.length>0&&(r.animations=c),f.length>0&&(r.nodes=f)}return r.object=a,r;function o(n){let l=[];for(let d in n){let h=n[d];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new O(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ht=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sc={type:"move"},gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,n=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let p of e.hand.values()){let c=t.getJointPose(p,i),f=this._getHandJoint(l,p);c!==null&&(f.matrix.fromArray(c.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=c.radius),f.visible=c!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position);l.inputState.pinching&&u>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else n!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sc)))}return o!==null&&(o.visible=r!==null),n!==null&&(n.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ts={h:0,s:0,l:0};function vn(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=ln(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=vn(s,a,e+1/3),this.g=vn(s,a,e),this.b=vn(s,a,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function i(a){a!==void 0&&parseFloat(a)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=hl[e.toLowerCase()];return i===void 0?$e("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ut.workingToColorSpace(Wt.copy(this),e),Math.round(nt(Wt.r*255,0,255))*65536+Math.round(nt(Wt.g*255,0,255))*256+Math.round(nt(Wt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,r=Wt.g,a=Wt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),n,l,d=(o+s)/2;if(o===s)n=0,l=0;else{let h=s-o;switch(l=d<=.5?h/(s+o):h/(2-s-o),s){case i:n=(r-a)/h+(r<a?6:0);break;case r:n=(a-i)/h+2;break;case a:n=(i-r)/h+4}n/=6}return e.h=n,e.s=l,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=kt){ut.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,r=Wt.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(ts);let i=ca(Fi.h,ts.h,t),r=ca(Fi.s,ts.s,t),a=ca(Fi.l,ts.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ue;Ue.NAMES=hl;var bc=class Sd{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ue(t),this.near=i,this.far=r}clone(){return new Sd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dl=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new O,Li=new O,xn=new O,Ii=new O,Nr=new O,Dr=new O,ul=new O,_n=new O,yn=new O,Mn=new O,Sn=new bt,bn=new bt,wn=new bt,fa=class ta{constructor(t=new O,i=new O,r=new O){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),vi.subVectors(t,i),a.cross(vi);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){vi.subVectors(a,i),Li.subVectors(r,i),xn.subVectors(t,i);let o=vi.dot(vi),n=vi.dot(Li),l=vi.dot(xn),d=Li.dot(Li),h=Li.dot(xn),u=o*d-n*n;if(u===0)return s.set(0,0,0),null;let p=1/u,c=(d*l-n*h)*p,f=(o*h-n*l)*p;return s.set(1-c-f,f,c)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,i,r,a,s,o,n,l){return this.getBarycoord(t,i,r,a,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(n,Ii.z),l)}static getInterpolatedAttribute(t,i,r,a,s,o){return Sn.setScalar(0),bn.setScalar(0),wn.setScalar(0),Sn.fromBufferAttribute(t,i),bn.fromBufferAttribute(t,r),wn.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(Sn,s.x),o.addScaledVector(bn,s.y),o.addScaledVector(wn,s.z),o}static isFrontFacing(t,i,r,a){return vi.subVectors(r,i),Li.subVectors(t,i),vi.cross(Li).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),vi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ta.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ta.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return ta.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return ta.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ta.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,o,n;Nr.subVectors(a,r),Dr.subVectors(s,r),_n.subVectors(t,r);let l=Nr.dot(_n),d=Dr.dot(_n);if(l<=0&&d<=0)return i.copy(r);yn.subVectors(t,a);let h=Nr.dot(yn),u=Dr.dot(yn);if(h>=0&&u<=h)return i.copy(a);let p=l*u-h*d;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),i.copy(r).addScaledVector(Nr,o);Mn.subVectors(t,s);let c=Nr.dot(Mn),f=Dr.dot(Mn);if(f>=0&&c<=f)return i.copy(s);let v=c*d-l*f;if(v<=0&&d>=0&&f<=0)return n=d/(d-f),i.copy(r).addScaledVector(Dr,n);let m=h*f-c*u;if(m<=0&&u-h>=0&&c-f>=0)return ul.subVectors(s,a),n=(u-h)/(u-h+(c-f)),i.copy(a).addScaledVector(ul,n);let g=1/(m+v+p);return o=v*g,n=p*g,i.copy(r).addScaledVector(Nr,o).addScaledVector(Dr,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ar=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,xi):xi.fromBufferAttribute(a,s),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),is.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),is.copy(e.boundingBox)),is.applyMatrix4(e.matrixWorld),this.union(is)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),rs.subVectors(this.max,ma),zr.subVectors(e.a,ma),Ur.subVectors(e.b,ma),Or.subVectors(e.c,ma),ki.subVectors(Ur,zr),Bi.subVectors(Or,Ur),sr.subVectors(zr,Or);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-sr.z,sr.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,sr.z,0,-sr.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-sr.y,sr.x,0];return!Tn(t,zr,Ur,Or,rs)||(t=[1,0,0,0,1,0,0,0,1],!Tn(t,zr,Ur,Or,rs))?!1:(as.crossVectors(ki,Bi),t=[as.x,as.y,as.z],Tn(t,zr,Ur,Or,rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,is=new ar,zr=new O,Ur=new O,Or=new O,ki=new O,Bi=new O,sr=new O,ma=new O,rs=new O,as=new O,nr=new O;function Tn(e,t,i,r,a){for(let s=0,o=e.length-3;s<=o;s+=3){nr.fromArray(e,s);let n=a.x*Math.abs(nr.x)+a.y*Math.abs(nr.y)+a.z*Math.abs(nr.z),l=t.dot(nr),d=i.dot(nr),h=r.dot(nr);if(Math.max(-Math.max(l,d,h),Math.min(l,d,h))>n)return!1}return!0}var Pt=new O,ss=new le,wc=0,ti=class extends tr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wc++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=ha,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Yo(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?$o(e,this.array):Math.round(e*t)}},En=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}},An=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Je=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tc=new ar,ga=new O,Rn=new O,or=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Tc.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Rn)),this.expandByPoint(ga.copy(e.center).sub(Rn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ec=0,di=new Qe,Cn=new Bt,Fr=new O,si=new ar,va=new ar,zt=new O,wt=class bd extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(Wu(t)?An:En)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new it().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,i,r){return di.makeTranslation(t,i,r),this.applyMatrix4(di),this}scale(t,i,r){return di.makeScale(t,i,r),this.applyMatrix4(di),this}lookAt(t){return Cn.lookAt(t),Cn.updateMatrix(),this.applyMatrix4(Cn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];si.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);else if(t){let r=this.boundingSphere.center;if(si.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let n=i[s];va.setFromBufferAttribute(n),this.morphTargetsRelative?(zt.addVectors(si.min,va.min),si.expandByPoint(zt),zt.addVectors(si.max,va.max),si.expandByPoint(zt)):(si.expandByPoint(va.min),si.expandByPoint(va.max))}si.getCenter(r);let a=0;for(let s=0,o=t.count;s<o;s++)zt.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(zt));if(i)for(let s=0,o=i.length;s<o;s++){let n=i[s],l=this.morphTargetsRelative;for(let d=0,h=n.count;d<h;d++)zt.fromBufferAttribute(n,d),l&&(Fr.fromBufferAttribute(t,d),zt.add(Fr)),a=Math.max(a,r.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new ti(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let n=[],l=[],d=new Uint8Array(r.count);for(let E=0;E<r.count;E++)n[E]=new O,l[E]=new O;let h=new O,u=new O,p=new O,c=new le,f=new le,v=new le,m=new O,g=new O;function x(E,R,T){d[E]=d[R]=d[T]=1,h.fromBufferAttribute(r,E),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),c.fromBufferAttribute(s,E),f.fromBufferAttribute(s,R),v.fromBufferAttribute(s,T),u.sub(h),p.sub(h),f.sub(c),v.sub(c);let N=1/(f.x*v.y-v.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-f.y).multiplyScalar(N),g.copy(p).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(N),n[E].add(m),n[R].add(m),n[T].add(m),l[E].add(g),l[R].add(g),l[T].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,R=_.length;E<R;++E){let T=_[E],N=T.start,F=T.count;for(let I=N,U=N+F;I<U;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new O,S=new O,w=new O,M=new O;function b(E){w.fromBufferAttribute(a,E),M.copy(w);let R=n[E];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),S.crossVectors(M,R);let T=S.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,T)}for(let E=0,R=r.count;E<R;++E)d[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ti(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let p=0,c=r.count;p<c;p++)r.setXYZ(p,0,0,0);let a=new O,s=new O,o=new O,n=new O,l=new O,d=new O,h=new O,u=new O;if(t)for(let p=0,c=t.count;p<c;p+=3){let f=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);a.fromBufferAttribute(i,f),s.fromBufferAttribute(i,v),o.fromBufferAttribute(i,m),h.subVectors(o,s),u.subVectors(a,s),h.cross(u),n.fromBufferAttribute(r,f),l.fromBufferAttribute(r,v),d.fromBufferAttribute(r,m),n.add(h),l.add(h),d.add(h),r.setXYZ(f,n.x,n.y,n.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,d.x,d.y,d.z)}else for(let p=0,c=i.count;p<c;p+=3)a.fromBufferAttribute(i,p+0),s.fromBufferAttribute(i,p+1),o.fromBufferAttribute(i,p+2),h.subVectors(o,s),u.subVectors(a,s),h.cross(u),r.setXYZ(p+0,h.x,h.y,h.z),r.setXYZ(p+1,h.x,h.y,h.z),r.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)zt.fromBufferAttribute(t,i),zt.normalize(),t.setXYZ(i,zt.x,zt.y,zt.z)}toNonIndexed(){function t(n,l){let d=n.array,h=n.itemSize,u=n.normalized,p=new d.constructor(l.length*h),c=0,f=0;for(let v=0,m=l.length;v<m;v++){c=n.isInterleavedBufferAttribute?l[v]*n.data.stride+n.offset:l[v]*h;for(let g=0;g<h;g++)p[f++]=d[c++]}return new ti(p,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new bd,r=this.index.array,a=this.attributes;for(let n in a){let l=t(a[n],r);i.setAttribute(n,l)}let s=this.morphAttributes;for(let n in s){let l=[],d=s[n];for(let h=0,u=d.length;h<u;h++){let p=t(d[h],r);l.push(p)}i.morphAttributes[n]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let n=0,l=o.length;n<l;n++){let d=o[n];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let d=r[l];t.data.attributes[l]=d.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let d=this.morphAttributes[l],h=[];for(let u=0,p=d.length;u<p;u++){let c=d[u];h.push(c.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let d in a){let h=a[d];this.setAttribute(d,h.clone(i))}let s=t.morphAttributes;for(let d in s){let h=[],u=s[d];for(let p=0,c=u.length;p<c;p++)h.push(u[p].clone(i));this.morphAttributes[d]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,h=o.length;d<h;d++){let u=o[d];this.addGroup(u.start,u.count,u.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=new O,Ac=new O,Rc=new it,Hi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pn.subVectors(i,t).cross(Ac.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Pn),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rc.getNormalMatrix(e),r=this.coplanarPoint(Pn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cc=0,lr=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?$e(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let n=a[o];delete n.metadata,s.push(n)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=new O,Ln=new O,ns=new O,os=new O,In=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ln.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Ln);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ns),o=os.dot(this.direction),n=-os.dot(ns),l=os.lengthSq(),d=Math.abs(1-s*s),h,u,p,c;if(d>0)if(h=s*n-o,u=s*o-n,c=a*d,h>=0)if(u>=-c)if(u<=c){let f=1/d;h*=f,u*=f,p=h*(h+s*u+2*o)+u*(s*h+u+2*n)+l}else u=a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*n)+l;else u=-a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*n)+l;else u<=-c?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-n),a),p=-h*h+u*(u+2*n)+l):u<=c?(h=0,u=Math.min(Math.max(-a,-n),a),p=u*(u+2*n)+l):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-n),a),p=-h*h+u*(u+2*n)+l);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*n)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ln).addScaledVector(ns,u),p}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),r=Di.dot(Di)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,n=i+s;return n<0?null:o<0?this.at(n,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,n,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-u.z)*h,n=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,n=(e.min.z-u.z)*h),i>n||o>r)||((o>i||i!==i)&&(i=o),(n<r||r!==r)&&(r=n),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,n=o.x,l=o.y,d=o.z,h=e.x-s.x,u=e.y-s.y,p=e.z-s.z,c=t.x-s.x,f=t.y-s.y,v=t.z-s.z,m=i.x-s.x,g=i.y-s.y,x=i.z-s.z,_=Math.abs(n),y=Math.abs(l),S=Math.abs(d),w,M,b,E,R,T,N,F,I,U,G,L;if(_>=y&&_>=S?(b=n,T=h,I=c,L=m,n>=0?(w=l,M=d,E=u,R=p,N=f,F=v,U=g,G=x):(w=d,M=l,E=p,R=u,N=v,F=f,U=x,G=g)):y>=S?(b=l,T=u,I=f,L=g,l>=0?(w=d,M=n,E=p,R=h,N=v,F=c,U=x,G=m):(w=n,M=d,E=h,R=p,N=c,F=v,U=m,G=x)):(b=d,T=p,I=v,L=x,d>=0?(w=n,M=l,E=h,R=u,N=c,F=f,U=m,G=g):(w=l,M=n,E=u,R=h,N=f,F=c,U=g,G=m)),b===0)return null;let j=w/b,B=M/b,X=1/b,K=E-j*T,re=R-B*T,W=N-j*I,J=F-B*I,ae=U-j*L,ve=G-B*L,he=ae*J-ve*W,ee=K*ve-re*ae,Se=W*re-J*K;if(r){if(he<0||ee<0||Se<0)return null}else if((he<0||ee<0||Se<0)&&(he>0||ee>0||Se>0))return null;let We=he+ee+Se;if(We===0)return null;let xe=X*(he*T+ee*I+Se*L);return(We>0?xe<0:xe>0)?null:this.at(xe/We,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kr=class extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cl=new Qe,hr=new In,ls=new or,pl=new O,hs=new O,ds=new O,us=new O,Nn=new O,cs=new O,fl=new O,ps=new O,Ze=class extends Bt{constructor(e=new wt,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){cs.set(0,0,0);for(let n=0,l=a.length;n<l;n++){let d=o[n],h=a[n];d!==0&&(Nn.fromBufferAttribute(h,e),s?cs.addScaledVector(Nn,d):cs.addScaledVector(Nn.sub(t),d))}t.add(cs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(a),hr.copy(e.ray).recast(e.near),ls.containsPoint(hr.origin)===!1&&(hr.intersectSphere(ls,pl)===null||hr.origin.distanceToSquared(pl)>(e.far-e.near)**2)||(cl.copy(a).invert(),hr.copy(e.ray).applyMatrix4(cl),(i.boundingBox===null||hr.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,n=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let c=0,f=u.length;c<f;c++){let v=u[c],m=s[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,y=x;_<y;_+=3){let S=o.getX(_),w=o.getX(_+1),M=o.getX(_+2);r=fs(this,m,e,i,l,d,h,S,w,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let c=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);for(let v=c,m=f;v<m;v+=3){let g=o.getX(v),x=o.getX(v+1),_=o.getX(v+2);r=fs(this,s,e,i,l,d,h,g,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(n!==void 0)if(Array.isArray(s))for(let c=0,f=u.length;c<f;c++){let v=u[c],m=s[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(n.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,y=x;_<y;_+=3){let S=_,w=_+1,M=_+2;r=fs(this,m,e,i,l,d,h,S,w,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let c=Math.max(0,p.start),f=Math.min(n.count,p.start+p.count);for(let v=c,m=f;v<m;v+=3){let g=v,x=v+1,_=v+2;r=fs(this,s,e,i,l,d,h,g,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Pc(e,t,i,r,a,s,o,n){let l;if(l=t.side===1?r.intersectTriangle(o,s,a,!0,n):r.intersectTriangle(a,s,o,t.side===0,n),l===null)return null;ps.copy(n),ps.applyMatrix4(e.matrixWorld);let d=i.ray.origin.distanceTo(ps);return d<i.near||d>i.far?null:{distance:d,point:ps.clone(),object:e}}function fs(e,t,i,r,a,s,o,n,l,d){e.getVertexPosition(n,hs),e.getVertexPosition(l,ds),e.getVertexPosition(d,us);let h=Pc(e,t,i,r,hs,ds,us,fl);if(h){let u=new O;fa.getBarycoord(fl,hs,ds,us,u),a&&(h.uv=fa.getInterpolatedAttribute(a,n,l,d,u,new le)),s&&(h.uv1=fa.getInterpolatedAttribute(s,n,l,d,u,new le)),o&&(h.normal=fa.getInterpolatedAttribute(o,n,l,d,u,new O),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let p={a:n,b:l,c:d,normal:new O,materialIndex:0};fa.getNormal(hs,ds,us,p.normal),h.face=p,h.barycoord=u}return h}var ms=class extends hi{constructor(e=null,t=1,i=1,r,a,s,o,n,l=$t,d=$t,h,u){super(null,s,o,n,l,d,r,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ml=class extends ti{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Qe,gl=new Qe,gs=[],vl=new ar,Lc=new Qe,xa=new Ze,_a=new or,ya=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Lc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Br),vl.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(vl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Br),_a.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Br),gl.multiplyMatrices(i,Br),xa.matrixWorld=gl,xa.raycast(e,gs);for(let s=0,o=gs.length;s<o;s++){let n=gs[s];n.instanceId=a,n.object=this,t.push(n)}gs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(r*this.count),r,this.count,zo,ha));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,n=r*e;return a[n]=o,a.set(i,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new or,Ic=new le(.5,.5),vs=new O,Ma=class{constructor(e=new Hi,t=new Hi,i=new Hi,r=new Hi,a=new Hi,s=new Hi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=er,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],n=a[2],l=a[3],d=a[4],h=a[5],u=a[6],p=a[7],c=a[8],f=a[9],v=a[10],m=a[11],g=a[12],x=a[13],_=a[14],y=a[15];if(r[0].setComponents(l-s,p-d,m-c,y-g).normalize(),r[1].setComponents(l+s,p+d,m+c,y+g).normalize(),r[2].setComponents(l+o,p+h,m+f,y+x).normalize(),r[3].setComponents(l-o,p-h,m-f,y-x).normalize(),i)r[4].setComponents(n,u,v,_).normalize(),r[5].setComponents(l-n,p-u,m-v,y-_).normalize();else if(r[4].setComponents(l-n,p-u,m-v,y-_).normalize(),t===2e3)r[5].setComponents(l+n,p+u,m+v,y+_).normalize();else if(t===2001)r[5].setComponents(n,u,v,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476+Ic.distanceTo(e.center),dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vs.x=r.normal.x>0?e.max.x:e.min.x,vs.y=r.normal.y>0?e.max.y:e.min.y,vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new Qe,Nc=class wd{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];xl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Ma),r[a].setFromProjectionMatrix(xl,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Ma),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new wd().copy(this)}},_l=class extends lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xs=new O,_s=new O,yl=new Qe,Sa=new In,ys=new or,Dn=new O,Ml=new O,Dc=class extends Bt{constructor(e=new wt,t=new _l){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)xs.fromBufferAttribute(t,r-1),_s.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xs.distanceTo(_s);e.setAttribute("lineDistance",new Je(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ys.copy(i.boundingSphere),ys.applyMatrix4(r),ys.radius+=a,e.ray.intersectsSphere(ys)===!1)return;yl.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(yl);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let u=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let c=u,f=p-1;c<f;c+=l){let v=d.getX(c),m=d.getX(c+1),g=Ms(this,e,Sa,n,v,m,c);g&&t.push(g)}if(this.isLineLoop){let c=d.getX(p-1),f=d.getX(u),v=Ms(this,e,Sa,n,c,f,p-1);v&&t.push(v)}}else{let u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let c=u,f=p-1;c<f;c+=l){let v=Ms(this,e,Sa,n,c,c+1,c);v&&t.push(v)}if(this.isLineLoop){let c=Ms(this,e,Sa,n,p-1,u,p-1);c&&t.push(c)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Ms(e,t,i,r,a,s,o){let n=e.geometry.attributes.position;if(xs.fromBufferAttribute(n,a),_s.fromBufferAttribute(n,s),i.distanceSqToSegment(xs,_s,Dn,Ml)>r)return;Dn.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Dn);if(!(l<t.near||l>t.far))return{distance:l,point:Ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sl=new O,bl=new O,zc=class extends Dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Sl.fromBufferAttribute(t,r),bl.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Sl.distanceTo(bl);e.setAttribute("lineDistance",new Je(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wl=class extends lr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tl=new Qe,zn=new In,Ss=new or,bs=new O,Uc=class extends Bt{constructor(e=new wt,t=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=a,e.ray.intersectsSphere(Ss)===!1)return;Tl.copy(r).invert(),zn.copy(e.ray).applyMatrix4(Tl);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=o*o,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);for(let p=h,c=u;p<c;p++){let f=l.getX(p);bs.fromBufferAttribute(d,f),El(bs,f,n,r,e,t,this)}}else{let h=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);for(let p=h,c=u;p<c;p++)bs.fromBufferAttribute(d,p),El(bs,p,n,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function El(e,t,i,r,a,s,o){let n=zn.distanceSqToPoint(e);if(n<i){let l=new O;zn.closestPointToPoint(e,l),l.applyMatrix4(r);let d=a.ray.origin.distanceTo(l);if(d<a.near||d>a.far)return;s.push({distance:d,distanceToRay:Math.sqrt(n),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Al=class extends hi{constructor(e=[],t=301,i,r,a,s,o,n,l,d){super(e,t,i,r,a,s,o,n,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends hi{constructor(e,t,i,r,a,s,o,n,l){super(e,t,i,r,a,s,o,n,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends hi{constructor(e,t,i=Qi,r,a,s,o=$t,n=$t,l,d=da,h=1){if(d!==1026&&d!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,n,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rl=class extends Hr{constructor(e,t=Qi,i=301,r,a,s=$t,o=$t,n,l=da){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,r,a,s,o,n,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ge=class Td extends wt{constructor(t=1,i=1,r=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:o};let n=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);let l=[],d=[],h=[],u=[],p=0,c=0;f("z","y","x",-1,-1,r,i,t,o,s,0),f("z","y","x",1,-1,r,i,-t,o,s,1),f("x","z","y",1,1,t,r,i,a,o,2),f("x","z","y",1,-1,t,r,-i,a,o,3),f("x","y","z",1,-1,t,i,r,a,s,4),f("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function f(v,m,g,x,_,y,S,w,M,b,E){let R=y/M,T=S/b,N=y/2,F=S/2,I=w/2,U=M+1,G=b+1,L=0,j=0,B=new O;for(let X=0;X<G;X++){let K=X*T-F;for(let re=0;re<U;re++)B[v]=(re*R-N)*x,B[m]=K*_,B[g]=I,d.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[g]=w>0?1:-1,h.push(B.x,B.y,B.z),u.push(re/M),u.push(1-X/b),L+=1}for(let X=0;X<b;X++)for(let K=0;K<M;K++){let re=p+K+U*X,W=p+K+U*(X+1),J=p+(K+1)+U*(X+1),ae=p+(K+1)+U*X;l.push(re,W,ae),l.push(W,J,ae),j+=6}n.addGroup(c,j,E),c+=j,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Td(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gi=class Ed extends wt{constructor(t=1,i=1,r=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:s},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let o=[],n=[],l=[],d=[],h=i/2,u=Math.PI/2*t,p=i,c=2*u+p,f=r*2+s,v=a+1,m=new O,g=new O;for(let x=0;x<=f;x++){let _=0,y=0,S=0,w=0;if(x<=r){let E=x/r,R=E*Math.PI/2;y=-h-t*Math.cos(R),S=t*Math.sin(R),w=-t*Math.cos(R),_=E*u}else if(x<=r+s){let E=(x-r)/s;y=-h+E*i,S=t,w=0,_=u+E*p}else{let E=(x-r-s)/r,R=E*Math.PI/2;y=h+t*Math.sin(R),S=t*Math.cos(R),w=t*Math.sin(R),_=u+p+E*u}let M=Math.max(0,Math.min(1,_/c)),b=0;x===0?b=.5/a:x===f&&(b=-.5/a);for(let E=0;E<=a;E++){let R=E/a,T=R*Math.PI*2,N=Math.sin(T),F=Math.cos(T);g.x=-S*F,g.y=y,g.z=S*N,n.push(g.x,g.y,g.z),m.set(-S*F,w,S*N),m.normalize(),l.push(m.x,m.y,m.z),d.push(R+b,M)}if(x>0){let E=(x-1)*v;for(let R=0;R<a;R++){let T=E+R,N=E+R+1,F=x*v+R,I=x*v+R+1;o.push(T,N,F),o.push(N,I,F)}}}this.setIndex(o),this.setAttribute("position",new Je(n,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ed(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pl=class Ad extends wt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],o=[],n=[],l=[],d=new O,h=new le;o.push(0,0,0),n.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=i;u++,p+=3){let c=r+u/i*a;d.x=t*Math.cos(c),d.y=t*Math.sin(c),o.push(d.x,d.y,d.z),n.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=i;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(n,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ad(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lt=class Rd extends wt{constructor(t=1,i=1,r=1,a=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};let d=this;a=Math.floor(a),s=Math.floor(s);let h=[],u=[],p=[],c=[],f=0,v=[],m=r/2,g=0;x(),o===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(p,3)),this.setAttribute("uv",new Je(c,2));function x(){let y=new O,S=new O,w=0,M=(i-t)/r;for(let b=0;b<=s;b++){let E=[],R=b/s,T=R*(i-t)+t;for(let N=0;N<=a;N++){let F=N/a,I=F*l+n,U=Math.sin(I),G=Math.cos(I);S.x=T*U,S.y=-R*r+m,S.z=T*G,u.push(S.x,S.y,S.z),y.set(U,M,G).normalize(),p.push(y.x,y.y,y.z),c.push(F,1-R),E.push(f++)}v.push(E)}for(let b=0;b<a;b++)for(let E=0;E<s;E++){let R=v[E][b],T=v[E+1][b],N=v[E+1][b+1],F=v[E][b+1];(t>0||E!==0)&&(h.push(R,T,F),w+=3),(i>0||E!==s-1)&&(h.push(T,N,F),w+=3)}d.addGroup(g,w,0),g+=w}function _(y){let S=f,w=new le,M=new O,b=0,E=y===!0?t:i,R=y===!0?1:-1;for(let N=1;N<=a;N++)u.push(0,m*R,0),p.push(0,R,0),c.push(.5,.5),f++;let T=f;for(let N=0;N<=a;N++){let F=N/a*l+n,I=Math.cos(F),U=Math.sin(F);M.x=E*U,M.y=m*R,M.z=E*I,u.push(M.x,M.y,M.z),p.push(0,R,0),w.x=I*.5+.5,w.y=U*.5*R+.5,c.push(w.x,w.y),f++}for(let N=0;N<a;N++){let F=S+N,I=T+N;y===!0?h.push(I,I+1,F):h.push(I+1,I,F),b+=3}d.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class Cd extends lt{constructor(t=1,i=1,r=32,a=1,s=!1,o=0,n=Math.PI*2){super(0,t,i,r,a,s,o,n),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:n}}static fromJSON(t){return new Cd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oc=class Pd extends wt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],o=[];n(a),d(r),h(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function n(x){let _=new O,y=new O,S=new O;for(let w=0;w<i.length;w+=3)c(i[w+0],_),c(i[w+1],y),c(i[w+2],S),l(_,y,S,x)}function l(x,_,y,S){let w=S+1,M=[];for(let b=0;b<=w;b++){M[b]=[];let E=x.clone().lerp(y,b/w),R=_.clone().lerp(y,b/w),T=w-b;for(let N=0;N<=T;N++)N===0&&b===w?M[b][N]=E:M[b][N]=E.clone().lerp(R,N/T)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let R=Math.floor(E/2);E%2==0?(p(M[b][R+1]),p(M[b+1][R]),p(M[b][R])):(p(M[b][R+1]),p(M[b+1][R+1]),p(M[b+1][R]))}}function d(x){let _=new O;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(x),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let x=new O;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let y=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;o.push(y,1-S)}f(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],S=o[x+4];Math.max(_,y,S)>.9&&Math.min(_,y,S)<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function p(x){s.push(x.x,x.y,x.z)}function c(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function f(){let x=new O,_=new O,y=new O,S=new O,w=new le,M=new le,b=new le;for(let E=0,R=0;E<s.length;E+=9,R+=6){x.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),w.set(o[R+0],o[R+1]),M.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),S.copy(x).add(_).add(y).divideScalar(3);let T=m(S);v(w,R+0,x,T),v(M,R+2,_,T),v(b,R+4,y,T)}}function v(x,_,y,S){S<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pd(t.vertices,t.indices,t.radius,t.detail)}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o=0,n=a-1,l;for(;o<=n;)if(r=Math.floor(o+(n-o)/2),l=i[r]-s,l<0)o=r+1;else if(l>0)n=r-1;else{n=r;break}if(r=n,i[r]===s)return r/(a-1);let d=i[r],h=i[r+1]-d,u=(s-d)/h;return(r+u)/(a-1)}getTangent(e,t){let i=1e-4,r=e-i,a=e+i;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),n=t||(s.isVector2?new le:new O);return n.copy(o).sub(s).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],a=[],s=[],o=new O,n=new Qe;for(let p=0;p<=e;p++){let c=p/e;r[p]=this.getTangentAt(c,new O)}a[0]=new O,s[0]=new O;let l=Number.MAX_VALUE,d=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=l&&(l=d,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>2**-52){o.normalize();let c=Math.acos(nt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(n.makeRotationAxis(o,c))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(nt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let c=1;c<=e;c++)a[c].applyMatrix4(n.makeRotationAxis(r[c],p*c)),s[c].crossVectors(r[c],a[c])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Un=class extends Mi{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=n}getPoint(e,t=new le){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<2**-52;for(;a<0;)a+=r;for(;a>r;)a-=r;a<2**-52&&(a=s?0:r),this.aClockwise===!0&&!s&&(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,n=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=n-this.aX,p=l-this.aY;n=u*d-p*h+this.aX,l=u*h+p*d+this.aY}return i.set(n,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends Un{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function On(){let e=0,t=0,i=0,r=0;function a(s,o,n,l){e=s,t=n,i=-3*s+3*o-2*n-l,r=2*s-2*o+n+l}return{initCatmullRom:function(s,o,n,l,d){a(o,n,d*(n-s),d*(l-o))},initNonuniformCatmullRom:function(s,o,n,l,d,h,u){let p=(o-s)/d-(n-s)/(d+h)+(n-o)/h,c=(n-o)/h-(l-o)/(h+u)+(l-n)/u;p*=h,c*=h,a(o,n,p,c)},calc:function(s){let o=s*s,n=o*s;return e+t*s+i*o+r*n}}}var Ll=new O,Il=new O,Fn=new On,kn=new On,Bn=new On,kc=class extends Mi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,s=(a-+!this.closed)*e,o=Math.floor(s),n=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:n===0&&o===a-1&&(o=a-2,n=1);let l,d;this.closed||o>0?l=r[(o-1)%a]:(Il.subVectors(r[0],r[1]).add(r[0]),l=Il);let h=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?d=r[(o+2)%a]:(Ll.subVectors(r[a-1],r[a-2]).add(r[a-1]),d=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,c=l.distanceToSquared(h)**+p,f=h.distanceToSquared(u)**+p,v=u.distanceToSquared(d)**+p;f<1e-4&&(f=1),c<1e-4&&(c=f),v<1e-4&&(v=f),Fn.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,c,f,v),kn.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,c,f,v),Bn.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,c,f,v)}else this.curveType==="catmullrom"&&(Fn.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),kn.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Bn.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return i.set(Fn.calc(n),kn.calc(n),Bn.calc(n)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nl(e,t,i,r,a){let s=(r-t)*.5,o=(a-i)*.5,n=e*e,l=e*n;return(2*i-2*r+s+o)*l+(-3*i+3*r-2*s-o)*n+s*e+i}function Bc(e,t){let i=1-e;return i*i*t}function Hc(e,t){return 2*(1-e)*e*t}function Gc(e,t){return e*e*t}function wa(e,t,i,r){return Bc(e,t)+Hc(e,i)+Gc(e,r)}function Vc(e,t){let i=1-e;return i*i*i*t}function Wc(e,t){let i=1-e;return 3*i*i*e*t}function Xc(e,t){return 3*(1-e)*e*e*t}function qc(e,t){return e*e*e*t}function Ta(e,t,i,r,a){return Vc(e,t)+Wc(e,i)+Xc(e,r)+qc(e,a)}var Dl=class extends Mi{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ta(e,r.x,a.x,s.x,o.x),Ta(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends Mi{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ta(e,r.x,a.x,s.x,o.x),Ta(e,r.y,a.y,s.y,o.y),Ta(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends Mi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Mi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Mi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wa(e,r.x,a.x,s.x),wa(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Mi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(wa(e,r.x,a.x,s.x),wa(e,r.y,a.y,s.y),wa(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,n=r[s===0?s:s-1],l=r[s],d=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return i.set(Nl(o,n.x,l.x,d.x,h.x),Nl(o,n.y,l.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},Hn=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:kc,CubicBezierCurve:Dl,CubicBezierCurve3:jc,EllipseCurve:Un,LineCurve:zl,LineCurve3:Yc,QuadraticBezierCurve:Ul,QuadraticBezierCurve3:$c,SplineCurve:Ol}),Zc=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],n=o.getLength(),l=n===0?0:1-s/n;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,n=s.getPoints(o);for(let l=0;l<n.length;l++){let d=n[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Hn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Fl=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zl(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ul(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Dl(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=new Ol([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,n=this.currentPoint.y;return this.absarc(e+o,t+n,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,n){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,r,a,s,o,n),this}absellipse(e,t,i,r,a,s,o,n){let l=new Un(e,t,i,r,a,s,o,n);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends Fl{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Fl().fromJSON(r))}return this}};function Kc(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=kl(e,0,a,i,!0),o=[];if(!s||s.next===s.prev)return o;let n,l,d;if(r&&(s=ip(e,t,s,i)),e.length>80*i){n=e[0],l=e[1];let h=n,u=l;for(let p=i;p<a;p+=i){let c=e[p],f=e[p+1];c<n&&(n=c),f<l&&(l=f),c>h&&(h=c),f>u&&(u=f)}d=Math.max(h-n,u-l),d=d===0?0:32767/d}return Ea(s,o,i,n,l,d,0),o}function kl(e,t,i,r,a){let s;if(a===pp(e,t,i,r)>0)for(let o=t;o<i;o+=r)s=Vl(o/r|0,e[o],e[o+1],s);else for(let o=i-r;o>=t;o-=r)s=Vl(o/r|0,e[o],e[o+1],s);return s&&Vr(s,s.next)&&(Ca(s),s=s.next),s}function ur(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Vr(i,i.next)||Et(i.prev,i,i.next)===0)){if(Ca(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Ea(e,t,i,r,a,s,o){if(!e)return;!o&&s&&op(e,r,a,s);let n=e;for(;e.prev!==e.next;){let l=e.prev,d=e.next;if(s?Qc(e,r,a,s):Jc(e))t.push(l.i,e.i,d.i),Ca(e),e=d.next,n=d.next;else if(e=d,e===n){o?o===1?(e=ep(ur(e),t),Ea(e,t,i,r,a,s,2)):o===2&&tp(e,t,i,r,a,s):Ea(ur(e),t,i,r,a,s,1);break}}}function Jc(e){let t=e.prev,i=e,r=e.next;if(Et(t,i,r)>=0)return!1;let a=t.x,s=i.x,o=r.x,n=t.y,l=i.y,d=r.y,h=Math.min(a,s,o),u=Math.min(n,l,d),p=Math.max(a,s,o),c=Math.max(n,l,d),f=r.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=c&&Aa(a,n,s,l,o,d,f.x,f.y)&&Et(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Qc(e,t,i,r){let a=e.prev,s=e,o=e.next;if(Et(a,s,o)>=0)return!1;let n=a.x,l=s.x,d=o.x,h=a.y,u=s.y,p=o.y,c=Math.min(n,l,d),f=Math.min(h,u,p),v=Math.max(n,l,d),m=Math.max(h,u,p),g=Vn(c,f,t,i,r),x=Vn(v,m,t,i,r),_=e.prevZ,y=e.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=c&&_.x<=v&&_.y>=f&&_.y<=m&&_!==a&&_!==o&&Aa(n,h,l,u,d,p,_.x,_.y)&&Et(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=c&&y.x<=v&&y.y>=f&&y.y<=m&&y!==a&&y!==o&&Aa(n,h,l,u,d,p,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=c&&_.x<=v&&_.y>=f&&_.y<=m&&_!==a&&_!==o&&Aa(n,h,l,u,d,p,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=c&&y.x<=v&&y.y>=f&&y.y<=m&&y!==a&&y!==o&&Aa(n,h,l,u,d,p,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ep(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Vr(r,a)&&Hl(r,i,i.next,a)&&Ra(r,a)&&Ra(a,r)&&(t.push(r.i,i.i,a.i),Ca(i),Ca(i.next),i=e=a),i=i.next}while(i!==e);return ur(i)}function tp(e,t,i,r,a,s){let o=e;do{let n=o.next.next;for(;n!==o.prev;){if(o.i!==n.i&&dp(o,n)){let l=Gl(o,n);o=ur(o,o.next),l=ur(l,l.next),Ea(o,t,i,r,a,s,0),Ea(l,t,i,r,a,s,0);return}n=n.next}o=o.next}while(o!==e)}function ip(e,t,i,r){let a=[];for(let s=0,o=t.length;s<o;s++){let n=kl(e,t[s]*r,s<o-1?t[s+1]*r:e.length,r,!1);n===n.next&&(n.steiner=!0),a.push(hp(n))}a.sort(rp);for(let s=0;s<a.length;s++)i=ap(a[s],i);return i}function rp(e,t){let i=e.x-t.x;return i===0&&(i=e.y-t.y,i===0&&(i=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),i}function ap(e,t){let i=sp(e,t);if(!i)return t;let r=Gl(i,e);return ur(r,r.next),ur(i,i.next)}function sp(e,t){let i=t,r=e.x,a=e.y,s=-1/0,o;if(Vr(e,i))return i;do{if(Vr(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let u=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>s&&(s=u,o=i.x<i.next.x?i:i.next,u===r))return o}i=i.next}while(i!==t);if(!o)return null;let n=o,l=o.x,d=o.y,h=1/0;i=o;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Bl(a<d?r:s,a,l,d,a<d?s:r,a,i.x,i.y)){let u=Math.abs(a-i.y)/(r-i.x);Ra(i,e)&&(u<h||u===h&&(i.x>o.x||i.x===o.x&&np(o,i)))&&(o=i,h=u)}i=i.next}while(i!==n);return o}function np(e,t){return Et(e.prev,e,t.prev)<0&&Et(t.next,e,e.next)<0}function op(e,t,i,r){let a=e;do a.z===0&&(a.z=Vn(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,lp(a)}function lp(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let o=r,n=0;for(let d=0;d<i&&(n++,o=o.nextZ,o);d++);let l=i;for(;n>0||l>0&&o;)n!==0&&(l===0||!o||r.z<=o.z)?(a=r,r=r.nextZ,n--):(a=o,o=o.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=o}s.nextZ=null,i*=2}while(t>1);return e}function Vn(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function hp(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Bl(e,t,i,r,a,s,o,n){return(a-o)*(t-n)>=(e-o)*(s-n)&&(e-o)*(r-n)>=(i-o)*(t-n)&&(i-o)*(s-n)>=(a-o)*(r-n)}function Aa(e,t,i,r,a,s,o,n){return(e!==o||t!==n)&&Bl(e,t,i,r,a,s,o,n)}function dp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!up(e,t)&&(Ra(e,t)&&Ra(t,e)&&cp(e,t)&&(Et(e.prev,e,t.prev)||Et(e,t.prev,t))||Vr(e,t)&&Et(e.prev,e,e.next)>0&&Et(t.prev,t,t.next)>0)}function Et(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Vr(e,t){return e.x===t.x&&e.y===t.y}function Hl(e,t,i,r){let a=Ts(Et(e,t,i)),s=Ts(Et(e,t,r)),o=Ts(Et(i,r,e)),n=Ts(Et(i,r,t));return!!(a!==s&&o!==n||a===0&&ws(e,i,t)||s===0&&ws(e,r,t)||o===0&&ws(i,e,r)||n===0&&ws(i,t,r))}function ws(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Ts(e){return e>0?1:e<0?-1:0}function up(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Hl(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ra(e,t){return Et(e.prev,e,e.next)<0?Et(e,t,e.next)>=0&&Et(e,e.prev,t)>=0:Et(e,t,e.prev)<0||Et(e,e.next,t)<0}function cp(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Gl(e,t){let i=Wn(e.i,e.x,e.y),r=Wn(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function Vl(e,t,i,r){let a=Wn(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Ca(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Wn(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(e,t,i,r){let a=0;for(let s=t,o=i-r;s<i;s+=r)a+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return a}var fp=class{static triangulate(e,t,i=2){return Kc(e,t,i)}},Wr=class Ld{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Ld.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];Wl(t),Xl(r,t);let o=t.length;i.forEach(Wl);for(let l=0;l<i.length;l++)a.push(o),o+=i[l].length,Xl(r,i[l]);let n=fp.triangulate(r,a);for(let l=0;l<n.length;l+=3)s.push(n.slice(l,l+3));return s}};function Wl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Xl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var ql=class Id extends wt{constructor(t=new Gn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let n=0,l=t.length;n<l;n++)o(t[n]);this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals();function o(n){let l=[],d=i.curveSegments===void 0?12:i.curveSegments,h=i.steps===void 0?1:i.steps,u=i.depth===void 0?1:i.depth,p=i.bevelEnabled===void 0||i.bevelEnabled,c=i.bevelThickness===void 0?.2:i.bevelThickness,f=i.bevelSize===void 0?c-.1:i.bevelSize,v=i.bevelOffset===void 0?0:i.bevelOffset,m=i.bevelSegments===void 0?3:i.bevelSegments,g=i.extrudePath,x=i.UVGenerator===void 0?mp:i.UVGenerator,_,y=!1,S,w,M,b;if(g){_=g.getSpacedPoints(h),y=!0,p=!1;let se=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,se),w=new O,M=new O,b=new O}p||(m=0,c=0,f=0,v=0);let E=n.extractPoints(d),R=E.shape,T=E.holes;if(!Wr.isClockWise(R)){R=R.reverse();for(let se=0,fe=T.length;se<fe;se++){let de=T[se];Wr.isClockWise(de)&&(T[se]=de.reverse())}}function N(se){let fe=se[0];for(let de=1;de<=se.length;de++){let we=de%se.length,_e=se[we],qe=_e.x-fe.x,ke=_e.y-fe.y,et=qe*qe+ke*ke,z=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(fe.x),Math.abs(fe.y));et<=10000000000000001e-36*z*z?(se.splice(we,1),de--):fe=_e}}N(R),T.forEach(N);let F=T.length,I=R;for(let se=0;se<F;se++){let fe=T[se];R=R.concat(fe)}function U(se,fe,de){return fe||Ke("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(fe,de)}let G=R.length;function L(se,fe,de){let we,_e,qe,ke=se.x-fe.x,et=se.y-fe.y,z=de.x-se.x,A=de.y-se.y,P=ke*ke+et*et,ue=ke*A-et*z;if(Math.abs(ue)>2**-52){let Z=Math.sqrt(P),ye=Math.sqrt(z*z+A*A),te=fe.x-et/Z,q=fe.y+ke/Z,ie=de.x-A/ye,ce=de.y+z/ye,Be=((ie-te)*A-(ce-q)*z)/(ke*A-et*z);we=te+ke*Be-se.x,_e=q+et*Be-se.y;let H=we*we+_e*_e;if(H<=2)return new le(we,_e);qe=Math.sqrt(H/2)}else{let Z=!1;ke>2**-52?z>2**-52&&(Z=!0):ke<-(2**-52)?z<-(2**-52)&&(Z=!0):Math.sign(et)===Math.sign(A)&&(Z=!0),Z?(we=-et,_e=ke,qe=Math.sqrt(P)):(we=ke,_e=et,qe=Math.sqrt(P/2))}return new le(we/qe,_e/qe)}let j=[];for(let se=0,fe=I.length,de=fe-1,we=se+1;se<fe;se++,de++,we++)de===fe&&(de=0),we===fe&&(we=0),j[se]=L(I[se],I[de],I[we]);let B=[],X,K=j.concat();for(let se=0,fe=F;se<fe;se++){let de=T[se];X=[];for(let we=0,_e=de.length,qe=_e-1,ke=we+1;we<_e;we++,qe++,ke++)qe===_e&&(qe=0),ke===_e&&(ke=0),X[we]=L(de[we],de[qe],de[ke]);B.push(X),K=K.concat(X)}let re;if(m===0)re=Wr.triangulateShape(I,T);else{let se=[],fe=[];for(let de=0;de<m;de++){let we=de/m,_e=c*Math.cos(we*Math.PI/2),qe=f*Math.sin(we*Math.PI/2)+v;for(let ke=0,et=I.length;ke<et;ke++){let z=U(I[ke],j[ke],qe);ee(z.x,z.y,-_e),we===0&&se.push(z)}for(let ke=0,et=F;ke<et;ke++){let z=T[ke];X=B[ke];let A=[];for(let P=0,ue=z.length;P<ue;P++){let Z=U(z[P],X[P],qe);ee(Z.x,Z.y,-_e),we===0&&A.push(Z)}we===0&&fe.push(A)}}re=Wr.triangulateShape(se,fe)}let W=re.length,J=f+v;for(let se=0;se<G;se++){let fe=p?U(R[se],K[se],J):R[se];y?(M.copy(S.normals[0]).multiplyScalar(fe.x),w.copy(S.binormals[0]).multiplyScalar(fe.y),b.copy(_[0]).add(M).add(w),ee(b.x,b.y,b.z)):ee(fe.x,fe.y,0)}for(let se=1;se<=h;se++)for(let fe=0;fe<G;fe++){let de=p?U(R[fe],K[fe],J):R[fe];y?(M.copy(S.normals[se]).multiplyScalar(de.x),w.copy(S.binormals[se]).multiplyScalar(de.y),b.copy(_[se]).add(M).add(w),ee(b.x,b.y,b.z)):ee(de.x,de.y,u/h*se)}for(let se=m-1;se>=0;se--){let fe=se/m,de=c*Math.cos(fe*Math.PI/2),we=f*Math.sin(fe*Math.PI/2)+v;for(let _e=0,qe=I.length;_e<qe;_e++){let ke=U(I[_e],j[_e],we);ee(ke.x,ke.y,u+de)}for(let _e=0,qe=T.length;_e<qe;_e++){let ke=T[_e];X=B[_e];for(let et=0,z=ke.length;et<z;et++){let A=U(ke[et],X[et],we);y?ee(A.x,A.y+_[h-1].y,_[h-1].x+de):ee(A.x,A.y,u+de)}}}ae(),ve();function ae(){let se=a.length/3;if(p){let fe=0,de=G*fe;for(let we=0;we<W;we++){let _e=re[we];Se(_e[2]+de,_e[1]+de,_e[0]+de)}fe=h+m*2,de=G*fe;for(let we=0;we<W;we++){let _e=re[we];Se(_e[0]+de,_e[1]+de,_e[2]+de)}}else{for(let fe=0;fe<W;fe++){let de=re[fe];Se(de[2],de[1],de[0])}for(let fe=0;fe<W;fe++){let de=re[fe];Se(de[0]+G*h,de[1]+G*h,de[2]+G*h)}}r.addGroup(se,a.length/3-se,0)}function ve(){let se=a.length/3,fe=0;he(I,fe),fe+=I.length;for(let de=0,we=T.length;de<we;de++){let _e=T[de];he(_e,fe),fe+=_e.length}r.addGroup(se,a.length/3-se,1)}function he(se,fe){let de=se.length;for(;--de>=0;){let we=de,_e=de-1;_e<0&&(_e=se.length-1);for(let qe=0,ke=h+m*2;qe<ke;qe++){let et=G*qe,z=G*(qe+1);We(fe+we+et,fe+_e+et,fe+_e+z,fe+we+z)}}}function ee(se,fe,de){l.push(se),l.push(fe),l.push(de)}function Se(se,fe,de){xe(se),xe(fe),xe(de);let we=a.length/3,_e=x.generateTopUV(r,a,we-3,we-2,we-1);st(_e[0]),st(_e[1]),st(_e[2])}function We(se,fe,de,we){xe(se),xe(fe),xe(we),xe(fe),xe(de),xe(we);let _e=a.length/3,qe=x.generateSideWallUV(r,a,_e-6,_e-3,_e-2,_e-1);st(qe[0]),st(qe[1]),st(qe[3]),st(qe[1]),st(qe[2]),st(qe[3])}function xe(se){a.push(l[se*3+0]),a.push(l[se*3+1]),a.push(l[se*3+2])}function st(se){s.push(se.x),s.push(se.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return gp(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,i){let r=[];for(let s=0,o=t.shapes.length;s<o;s++){let n=i[t.shapes[s]];r.push(n)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Hn[a.type]().fromJSON(a)),new Id(r,t.options)}},mp={generateTopUV:function(e,t,i,r,a){let s=t[i*3],o=t[i*3+1],n=t[r*3],l=t[r*3+1],d=t[a*3],h=t[a*3+1];return[new le(s,o),new le(n,l),new le(d,h)]},generateSideWallUV:function(e,t,i,r,a,s){let o=t[i*3],n=t[i*3+1],l=t[i*3+2],d=t[r*3],h=t[r*3+1],u=t[r*3+2],p=t[a*3],c=t[a*3+1],f=t[a*3+2],v=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(n-h)<Math.abs(o-d)?[new le(o,1-l),new le(d,1-u),new le(p,1-f),new le(v,1-g)]:[new le(n,1-l),new le(h,1-u),new le(c,1-f),new le(m,1-g)]}};function gp(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var vp=class Nd extends Oc{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1];super(a,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Nd(t.radius,t.detail)}},jl=class Dd extends wt{constructor(t=[new le(0,-.5),new le(.5,0),new le(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=nt(a,0,Math.PI*2);let s=[],o=[],n=[],l=[],d=[],h=1/i,u=new O,p=new le,c=new O,f=new O,v=new O,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,c.x=+g,c.y=-m,c.z=g*0,v.copy(c),c.normalize(),l.push(c.x,c.y,c.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,c.x=+g,c.y=-m,c.z=g*0,f.copy(c),c.x+=v.x,c.y+=v.y,c.z+=v.z,c.normalize(),l.push(c.x,c.y,c.z),v.copy(f)}for(let x=0;x<=i;x++){let _=r+x*h*a,y=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*S,o.push(u.x,u.y,u.z),p.x=x/i,p.y=w/(t.length-1),n.push(p.x,p.y);let M=l[3*w+0]*y,b=l[3*w+1],E=l[3*w+0]*S;d.push(M,b,E)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let y=_+x*t.length,S=y,w=y+t.length,M=y+t.length+1,b=y+1;s.push(S,w,b),s.push(M,b,w)}this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(n,2)),this.setAttribute("normal",new Je(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dd(t.points,t.segments,t.phiStart,t.phiLength)}},_i=class zd extends wt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,o=i/2,n=Math.floor(r),l=Math.floor(a),d=n+1,h=l+1,u=t/n,p=i/l,c=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*p-o;for(let _=0;_<d;_++){let y=_*u-s;f.push(y,-x,0),v.push(0,0,1),m.push(_/n),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<n;x++){let _=x+d*g,y=x+d*(g+1),S=x+1+d*(g+1),w=x+1+d*g;c.push(_,y,w),c.push(y,S,w)}this.setIndex(c),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zd(t.width,t.height,t.widthSegments,t.heightSegments)}},Ut=class Ud extends wt{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,o=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:o,thetaLength:n},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+n,Math.PI),d=0,h=[],u=new O,p=new O,c=[],f=[],v=[],m=[];for(let g=0;g<=r;g++){let x=[],_=g/r,y=o+_*n,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),M=0;g===0&&o===0?M=.5/i:g===r&&l===Math.PI&&(M=-.5/i);for(let b=0;b<=i;b++){let E=b/i,R=a+E*s;u.x=-w*Math.cos(R),u.y=S,u.z=w*Math.sin(R),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(E+M,1-_),x.push(d++)}h.push(x)}for(let g=0;g<r;g++)for(let x=0;x<i;x++){let _=h[g][x+1],y=h[g][x],S=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&c.push(_,y,w),(g!==r-1||l<Math.PI)&&c.push(y,S,w)}this.setIndex(c),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ud(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Es=class Od extends wt{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,o=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:o,thetaLength:n},r=Math.floor(r),a=Math.floor(a);let l=[],d=[],h=[],u=[],p=new O,c=new O,f=new O;for(let v=0;v<=r;v++){let m=o+v/r*n;for(let g=0;g<=a;g++){let x=g/a*s;c.x=(t+i*Math.cos(m))*Math.cos(x),c.y=(t+i*Math.cos(m))*Math.sin(x),c.z=i*Math.sin(m),d.push(c.x,c.y,c.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),f.subVectors(c,p).normalize(),h.push(f.x,f.y,f.z),u.push(g/a),u.push(v/r)}}for(let v=1;v<=r;v++)for(let m=1;m<=a;m++){let g=(a+1)*v+m-1,x=(a+1)*(v-1)+m-1,_=(a+1)*(v-1)+m,y=(a+1)*v+m;l.push(g,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Od(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Yl(a))a.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Yl(a[0])){let s=[];for(let o=0,n=a.length;o<n;o++)s[o]=a[o].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Zt(e){let t={};for(let i=0;i<e.length;i++){let r=Xr(e[i]);for(let a in r)t[a]=r[a]}return t}function Yl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function $l(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ut.workingColorSpace}var cr={clone:Xr,merge:Zt},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zl=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vi=class extends Ee{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Mp=class extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sp=class extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function As(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Pa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let n=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bp=class extends Pa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bo,endingEnd:Bo}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],n=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:a=e,o=2*t-i;break;case Go:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(n===void 0)switch(this.getSettings_().endingEnd){case Ho:s=e,n=2*i-t;break;case Go:s=1,n=i+r[1]-r[0];break;default:s=e-1,n=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(n-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,c=(i-t)/(r-t),f=c*c,v=f*c,m=-u*v+2*u*f-u*c,g=(1+u)*v+(-1.5-2*u)*f+(-.5+u)*c+1,x=(-1-p)*v+(1.5+p)*f+.5*c,_=p*v-p*f;for(let y=0;y!==o;++y)a[y]=m*s[d+y]+g*s[l+y]+x*s[n+y]+_*s[h+y];return a}},wp=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,d=(i-t)/(r-t),h=1-d;for(let u=0;u!==o;++u)a[u]=s[l+u]*h+s[n+u]*d;return a}},Tp=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ep=class extends Pa{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let c=(i-t)/(r-t),f=1-c;for(let v=0;v!==o;++v)a[v]=s[l+v]*f+s[n+v]*c;return a}let u=o*2,p=e-1;for(let c=0;c!==o;++c){let f=s[l+c],v=s[n+c],m=p*u+c*2,g=h[m],x=h[m+1],_=e*u+c*2,y=d[_],S=d[_+1],w=Rp(i,t,g,y,r);a[c]=Kl(w,f,x,S,v)}return a}};function Kl(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function Ap(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function Rp(e,t,i,r,a){let s=(e-t)/(a-t);for(let o=0;o<8;o++){let n=Kl(s,t,i,r,a)-e;if(Math.abs(n)<1e-10)break;let l=Ap(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-n/l))}return s}var Si=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),As(e.settings)&&(i.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ep(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case an:t=this.InterpolantFactoryMethodLinear;break;case sn:t=this.InterpolantFactoryMethodSmooth;break;case ko:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return an;case this.InterpolantFactoryMethodSmooth:return sn;case this.InterpolantFactoryMethodBezier:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;As(this.settings)&&(Jl(this.settings.inTangents,e),Jl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;As(this.settings)&&(Ql(this.settings.inTangents,e),Ql(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let n=i[o];if(typeof n=="number"&&isNaN(n)){Ke("KeyframeTrack: Time is not a valid number.",this,o,n),e=!1;break}if(s!==null&&s>n){Ke("KeyframeTrack: Out of order keys.",this,o,n,s),e=!1;break}s=n}if(r!==void 0&&Xu(r))for(let o=0,n=r.length;o!==n;++o){let l=r[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===sn,a=e.length-1,s=1;for(let o=1;o<a;++o){let n=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)n=!0;else{let d=o*i,h=d-i,u=d+i;for(let p=0;p!==i;++p){let c=t[d+p];if(c!==t[h+p]||c!==t[u+p]){n=!0;break}}}if(n){if(o!==s){e[s]=e[o];let d=o*i,h=s*i;for(let u=0;u!==i;++u)t[h+u]=t[d+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,n=s*i,l=0;l!==i;++l)t[n+l]=t[o+l];++s}return s===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,s),this.values=t.slice(0,s*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,As(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jl(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Ql(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Si.prototype.ValueTypeName="",Si.prototype.TimeBufferType=Float32Array,Si.prototype.ValueBufferType=Float32Array,Si.prototype.DefaultInterpolation=an;var La=class extends Si{constructor(e,t,i){super(e,t,i)}};La.prototype.ValueTypeName="bool",La.prototype.ValueBufferType=Array,La.prototype.DefaultInterpolation=$a,La.prototype.InterpolantFactoryMethodLinear=void 0,La.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Cp.prototype.ValueTypeName="color";var Pp=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Pp.prototype.ValueTypeName="number";var Lp=class extends Pa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=(i-t)/(r-t),l=e*o;for(let d=l+o;l!==d;l+=4)Qt.slerpFlat(a,0,s,l-o,s,l,n);return a}},eh=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Lp(this.times,this.values,this.getValueSize(),e)}};eh.prototype.ValueTypeName="quaternion",eh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Si{constructor(e,t,i){super(e,t,i)}};Ia.prototype.ValueTypeName="string",Ia.prototype.ValueBufferType=Array,Ia.prototype.DefaultInterpolation=$a,Ia.prototype.InterpolantFactoryMethodLinear=void 0,Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ip=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Ip.prototype.ValueTypeName="vector";var Rs=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Np=class extends Rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xn=new Qe,th=new O,ih=new O,qn=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;th.setFromMatrixPosition(e.matrixWorld),t.position.copy(th),ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ih),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Xn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xn,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,n=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Xn)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cs=new O,Ps=new Qt,bi=new O,rh=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cs,Ps,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Ps,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cs,Ps,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Ps,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new O,ah=new le,sh=new le,ni=class extends rh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,ah,sh),t.subVectors(sh,ah)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let n=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/n,t-=s.offsetY*i/l,r*=s.width/n,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dp=class extends qn{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ar*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zp=class extends Rs{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Up=class extends qn{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},nh=class extends Rs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Up}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jn=class extends rh{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,n=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,n=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Op=class extends qn{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fp=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Op}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},jr=-90,Yr=1,Yn=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ni(jr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new ni(jr,Yr,e,t);a.layers=this.layers,this.add(a);let s=new ni(jr,Yr,e,t);s.layers=this.layers,this.add(s);let o=new ni(jr,Yr,e,t);o.layers=this.layers,this.add(o);let n=new ni(jr,Yr,e,t);n.layers=this.layers,this.add(n);let l=new ni(jr,Yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,n]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,n,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;v=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=c,i.texture.needsPMREMUpdate=!0}},kp=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Bp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Hp(){this._document.hidden===!1&&this.reset()}var Gp="\\[\\]\\.:\\/",Vp=RegExp("[\\[\\]\\.:\\/]","g"),$n="[^\\[\\]\\.:\\/]",Wp="[^"+Gp.replace("\\.","")+"]",Xp="((?:WC+[\\/:])*)".replace("WC",$n),qp="(WCOD+)?".replace("WCOD",Wp),jp="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",$n),Yp="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",$n),$p=RegExp("^"+Xp+qp+jp+Yp+"$"),Zp=["material","materials","bones","map"],Kp=class{constructor(e,t,i){let r=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class ia{constructor(t,i,r){this.path=i,this.parsedPath=r||ia.parseTrackName(i),this.node=ia.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ia.Composite(t,i,r):new ia(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(t){let i=$p.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Zp.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let o=0;o<s.length;o++){let n=s[o];if(n.name===i||n.uuid===i)return n;let l=r(n.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=ia.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let d=i.objectIndex;switch(r){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===d){d=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(d!==void 0){if(t[d]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[a];if(o===void 0){Ke("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+a+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Kp,At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray],At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],oa=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let s=this.elements;return s[0]=t,s[2]=i,s[1]=r,s[3]=a,this}},oa.prototype.isMatrix2=!0;function oh(e,t,i,r){let a=Jp(r);switch(i){case au:return e*t;case zo:case Uo:return e*t/a.components*a.byteLength;case Ya:case Oo:return e*t*2/a.components*a.byteLength;case su:return e*t*3/a.components*a.byteLength;case Tr:case Fo:return e*t*4/a.components*a.byteLength;case nu:case ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lu:case hu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uu:case pu:return Math.max(e,16)*Math.max(t,8)/4;case du:case cu:return Math.max(e,8)*Math.max(t,8)/2;case fu:case mu:case vu:case xu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gu:case _u:case yu:case Mu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Su:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Au:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ru:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Cu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Iu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Nu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Du:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case zu:case Uu:case Ou:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fu:case ku:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Bu:case Hu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function Jp(e){switch(e){case Ui:case Qd:return{byteLength:1,components:1};case Io:case eu:case li:return{byteLength:2,components:1};case No:case Do:return{byteLength:2,components:4};case Qi:case tu:case ha:return{byteLength:4,components:1};case iu:case ru:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lh(){let e=null,t=!1,i=null,r=null;function a(s,o){r=e.requestAnimationFrame(a),i(s,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Qp(e){let t=new WeakMap;function i(n,l){let d=n.array,h=n.usage,u=d.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,d,h),n.onUploadCallback();let c;if(d instanceof Float32Array)c=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)c=e.HALF_FLOAT;else if(d instanceof Uint16Array)c=n.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(d instanceof Int16Array)c=e.SHORT;else if(d instanceof Uint32Array)c=e.UNSIGNED_INT;else if(d instanceof Int32Array)c=e.INT;else if(d instanceof Int8Array)c=e.BYTE;else if(d instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:c,bytesPerElement:d.BYTES_PER_ELEMENT,version:n.version,size:u}}function r(n,l,d){let h=l.array,u=l.updateRanges;if(e.bindBuffer(d,n),u.length===0)e.bufferSubData(d,0,h);else{u.sort((c,f)=>c.start-f.start);let p=0;for(let c=1;c<u.length;c++){let f=u[p],v=u[c];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++p,u[p]=v)}u.length=p+1;for(let c=0,f=u.length;c<f;c++){let v=u[c];e.bufferSubData(d,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function s(n){n.isInterleavedBufferAttribute&&(n=n.data);let l=t.get(n);l&&(e.deleteBuffer(l.buffer),t.delete(n))}function o(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let h=t.get(n);(!h||h.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let d=t.get(n);if(d===void 0)t.set(n,i(n,l));else if(d.version<n.version){if(d.size!==n.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,n,l),d.version=n.version}}return{get:a,remove:s,update:o}}var ot={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
}`},Ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},wi={basic:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Zt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Zt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Zt([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Zt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Zt([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Zt([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Zt([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Zt([Ce.lights,Ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};wi.physical={uniforms:Zt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ls={r:0,b:0,g:0},ef=new Qe,hh=new it;hh.set(-1,0,0,0,1,0,0,0,1);function tf(e,t,i,r,a,s){let o=new Ue(0),n=a===!0?0:1,l,d,h=null,u=0,p=null;function c(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=t.get(_,y)}return _}function f(x){let _=!1,y=c(x);y===null?m(o,n):y&&y.isColor&&(m(y,1),_=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(x,_){let y=c(_);y&&y.isCubeTexture?(d===void 0&&(d=new Ze(new Ge(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Xr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(hh),d.material.toneMapped=ut.getTransfer(y.colorSpace)!==Ka,(h!==y||u!==y.version||p!==e.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,p=e.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ze(new _i(2,2),new Xt({name:"BackgroundMaterial",uniforms:Xr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==Ka,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Ls,$l(e)),i.buffers.color.setClear(Ls.r,Ls.g,Ls.b,_,s)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),n=_,m(o,n)},getClearAlpha:function(){return n},setClearAlpha:function(x){n=x,m(o,n)},render:f,addToRenderList:v,dispose:g}}function rf(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=p(null),s=a,o=!1;function n(T,N,F,I,U){let G=!1,L=u(T,I,F,N);s!==L&&(s=L,d(s.object)),G=c(T,I,F,U),G&&f(T,I,F,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(T,N,F,I),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function d(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function u(T,N,F,I){let U=I.wireframe===!0,G=r[N.id];G===void 0&&(G={},r[N.id]=G);let L=T.isInstancedMesh===!0?T.id:0,j=G[L];j===void 0&&(j={},G[L]=j);let B=j[F.id];B===void 0&&(B={},j[F.id]=B);let X=B[U];return X===void 0&&(X=p(l()),B[U]=X),X}function p(T){let N=[],F=[],I=[];for(let U=0;U<i;U++)N[U]=0,F[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:I,object:T,attributes:{},index:null}}function c(T,N,F,I){let U=s.attributes,G=N.attributes,L=0,j=F.getAttributes();for(let B in j)if(j[B].location>=0){let X=U[B],K=G[B];if(K===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;L++}return s.attributesNum!==L||s.index!==I}function f(T,N,F,I){let U={},G=N.attributes,L=0,j=F.getAttributes();for(let B in j)if(j[B].location>=0){let X=G[B];X===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(X=T.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),U[B]=K,L++}s.attributes=U,s.attributesNum=L,s.index=I}function v(){let T=s.newAttributes;for(let N=0,F=T.length;N<F;N++)T[N]=0}function m(T){g(T,0)}function g(T,N){let F=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;F[T]=1,I[T]===0&&(e.enableVertexAttribArray(T),I[T]=1),U[T]!==N&&(e.vertexAttribDivisor(T,N),U[T]=N)}function x(){let T=s.newAttributes,N=s.enabledAttributes;for(let F=0,I=N.length;F<I;F++)N[F]!==T[F]&&(e.disableVertexAttribArray(F),N[F]=0)}function _(T,N,F,I,U,G,L){L===!0?e.vertexAttribIPointer(T,N,F,U,G):e.vertexAttribPointer(T,N,F,I,U,G)}function y(T,N,F,I){v();let U=I.attributes,G=F.getAttributes(),L=N.defaultAttributeValues;for(let j in G){let B=G[j];if(B.location>=0){let X=U[j];if(X===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){let K=X.normalized,re=X.itemSize,W=t.get(X);if(W===void 0)continue;let J=W.buffer,ae=W.type,ve=W.bytesPerElement,he=ae===e.INT||ae===e.UNSIGNED_INT||X.gpuType===1013;if(X.isInterleavedBufferAttribute){let ee=X.data,Se=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,We=X.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let xe=0;xe<B.locationSize;xe++)g(B.location+xe,ee.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);e.bindBuffer(e.ARRAY_BUFFER,J);for(let xe=0;xe<B.locationSize;xe++)_(B.location+xe,re/B.locationSize,ae,K,Se*ve,(We+re/B.locationSize*xe)*ve,he)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)g(B.location+ee,X.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee);e.bindBuffer(e.ARRAY_BUFFER,J);for(let ee=0;ee<B.locationSize;ee++)_(B.location+ee,re/B.locationSize,ae,K,re*ve,re/B.locationSize*ee*ve,he)}}else if(L!==void 0){let K=L[j];if(K!==void 0)switch(K.length){case 2:e.vertexAttrib2fv(B.location,K);break;case 3:e.vertexAttrib3fv(B.location,K);break;case 4:e.vertexAttrib4fv(B.location,K);break;default:e.vertexAttrib1fv(B.location,K)}}}}x()}function S(){E();for(let T in r){let N=r[T];for(let F in N){let I=N[F];for(let U in I){let G=I[U];for(let L in G)h(G[L].object),delete G[L];delete I[U]}}delete r[T]}}function w(T){if(r[T.id]===void 0)return;let N=r[T.id];for(let F in N){let I=N[F];for(let U in I){let G=I[U];for(let L in G)h(G[L].object),delete G[L];delete I[U]}}delete r[T.id]}function M(T){for(let N in r){let F=r[N];for(let I in F){let U=F[I];if(U[T.id]===void 0)continue;let G=U[T.id];for(let L in G)h(G[L].object),delete G[L];delete U[T.id]}}}function b(T){for(let N in r){let F=r[N],I=T.isInstancedMesh===!0?T.id:0,U=F[I];if(U!==void 0){for(let G in U){let L=U[G];for(let j in L)h(L[j].object),delete L[j];delete U[G]}delete F[I],Object.keys(F).length===0&&delete r[N]}}}function E(){R(),o=!0,s!==a&&(s=a,d(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:n,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function af(e,t,i){let r;this.setMode=function(a){r=a},this.render=function(a,s){e.drawArrays(r,a,s),i.update(s,r,1)},this.renderInstances=function(a,s,o){o!==0&&(e.drawArraysInstanced(r,a,s,o),i.update(s,r,o))},this.renderMultiDraw=function(a,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,s,0,o);let n=0;for(let l=0;l<o;l++)n+=s[l];i.update(n,r,1)}}function sf(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(M){return M===1023||r.convert(M)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function n(M){let b=M===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==1009&&M!==1015&&!b&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=i.precision===void 0?"highp":i.precision,h=l(d);h!==d&&($e("WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);let u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.logarithmicDepthBuffer===!0&&u===!1;i.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:d,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:c,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:w}}function nf(e){let t=this,i=null,r=0,a=!1,s=!1,o=new Hi,n=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let c=u.length!==0||p||r!==0||a;return a=p,r=u.length,c},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){i=h(u,p,0)},this.setState=function(u,p,c){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=e.get(u);if(!a||f===null||f.length===0||s&&!m)s?h(null):d();else{let x=s?0:r,_=x*4,y=g.clippingState||null;l.value=y,y=h(f,p,_,c);for(let S=0;S!==_;++S)y[S]=i[S];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function d(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(u,p,c,f){let v=u===null?0:u.length,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=c+v*4,x=p.matrixWorldInverse;n.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=c;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,n),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Zn=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),a=new Xt({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new Ze(r,a),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Jt),new Yn(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},dh=256,of=3,lf=20,uh=256,ch=16,hf=3,df=new O,uf=new Ue,Kn=class Fd{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new Ze(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:o=256,position:n=df}=s,l=this._renderer;this._setSize(o);let d=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,c=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(uf));let m=new Yn(r,a,h);return m.position.copy(n),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=c,l.autoClearStencil=f,t.background=v,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(d,i)),this._applyPMREM(d),d}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(dh,jo(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=ph(t,!1,!1),r=Math.log2(t)-of;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ph(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,s=this._cubeCamera;a.material=r,s.renderTarget=t,s.activeMipmapLevel=i;let o=t.width>>i;t.viewport.set(0,0,o,o),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cf(),this._integrationMaterial=pf());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/ch);for(let o=0;o<=r;o++){let n=Fd.lodToRoughness(o,r);if(o>r-hf)s.roughness.value=n,this._renderCube(t,o,this._integrationMaterial);else{let l=n>0?Math.log2(i)+.5*Math.log2(6/(uh*n**4))+.5:0;a.roughness.value=n,a.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=ff());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(s,0,r)}};function ph(e,t,i){return new Zn(e,{minFilter:wr,generateMipmaps:t,type:li,colorSpace:nn,depthBuffer:i})}function Na(e,t,i){return new Xt({name:e,uniforms:t,vertexShader:ot.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cf(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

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
	`)}function pf(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ch}},`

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
	`)}function ff(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lf}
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
	`)}function fh(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mh(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mf(e){let t=new WeakMap,i=new WeakMap,r=null;function a(p,c=!1){return p==null?null:c?o(p):s(p)}function s(p){if(p&&p.isTexture){let c=p.mapping;if(c===303||c===304){if(t.has(p))return n(t.get(p).texture,p.mapping);{let f=p.image;if(f&&f.height>0){let v=new Zn(f.height);return v.fromEquirectangularTexture(e,p),t.set(p,v),p.addEventListener("dispose",d),n(v.texture,p.mapping)}return null}}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let c=p.mapping,f=c===303||c===304,v=c===301||c===302;if(f||v){let m=i.get(p),g=m===void 0?0:m.texture.pmremVersion;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return r===null&&(r=new Kn(e)),m=f?r.fromEquirectangular(p,m):r.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,i.set(p,m),m.texture;if(m!==void 0)return m.texture;{let x=p.image;return f&&x&&x.height>0||v&&x&&l(x)?(r===null&&(r=new Kn(e)),m=f?r.fromEquirectangular(p):r.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,i.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function n(p,c){return c===303?p.mapping=301:c===304&&(p.mapping=302),p}function l(p){let c=0;for(let f=0;f<6;f++)p[f]!==void 0&&c++;return c===6}function d(p){let c=p.target;c.removeEventListener("dispose",d);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function h(p){let c=p.target;c.removeEventListener("dispose",h);let f=i.get(c);f!==void 0&&(i.delete(c),f.dispose())}function u(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:u}}function gf(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Er("WebGLRenderer: "+r+" extension not supported."),a}}}function vf(e,t,i,r){let a={},s=new WeakMap,o=new FinalizationRegistry(f=>delete a[f]);function n(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",n),delete a[f.id],o.unregister(f);let v=s.get(f);v&&(t.remove(v),s.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function d(f,v){return a[v.id]===void 0&&(v.addEventListener("dispose",n),a[v.id]=new WeakRef(v),o.register(v,v.id,v),i.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let x=v===null?m.array.length/3-1:v.array.length,_=new(m.count>=65535?An:En)(Math.ceil(x/3)*6,1),y=_.array;if(v!==null){let w=v.array;g=v.version;for(let M=0,b=0;M<x;M+=3){let E=w[M+0],R=w[M+1],T=w[M+2];y[b++]=E,y[b++]=R,y[b++]=R,y[b++]=T,y[b++]=T,y[b++]=E}}else{g=m.version;for(let w=0,M=0;w<x;w+=3){let b=w+0,E=w+1,R=w+2;y[M++]=b,y[M++]=E,y[M++]=E,y[M++]=R,y[M++]=R,y[M++]=b}}_.version=g;let S=s.get(f);S&&t.remove(S),s.set(f,_)}function p(f){let v=s.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return s.get(f)}function c(){for(let f in a){let v=a[f].deref();v!==void 0&&l(v)}}return{get:d,update:h,getWireframeAttribute:p,dispose:c}}function xf(e,t,i){let r,a,s;this.setMode=function(o){r=o},this.setIndex=function(o){a=o.type,s=o.bytesPerElement},this.render=function(o,n){e.drawElements(r,n,a,o*s),i.update(n,r,1)},this.renderInstances=function(o,n,l){l!==0&&(e.drawElementsInstanced(r,n,a,o*s,l),i.update(n,r,l))},this.renderMultiDraw=function(o,n,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,n,0,a,o,0,l);let d=0;for(let h=0;h<l;h++)d+=n[h];i.update(d,r,1)}}function _f(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,o,n){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=s/3*n;break;case e.LINES:i.lines+=s/2*n;break;case e.LINE_STRIP:i.lines+=n*(s-1);break;case e.LINE_LOOP:i.lines+=n*s;break;case e.POINTS:i.points+=n*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o)}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function yf(e,t,i){let r=new WeakMap,a=new bt;function s(o,n,l){let d=o.morphTargetInfluences,h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,u=h===void 0?0:h.length,p=r.get(n);if(p===void 0||p.count!==u){let R=function(){b.dispose(),r.delete(n),n.removeEventListener("dispose",R)};var c=R;p!==void 0&&p.texture.dispose();let f=n.morphAttributes.position!==void 0,v=n.morphAttributes.normal!==void 0,m=n.morphAttributes.color!==void 0,g=n.morphAttributes.position||[],x=n.morphAttributes.normal||[],_=n.morphAttributes.color||[],y=0;f===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let S=n.attributes.position.count*y,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*w*4*u),b=new el(M,S,w,u);b.type=ha,b.needsUpdate=!0;let E=y*4;for(let T=0;T<u;T++){let N=g[T],F=x[T],I=_[T],U=S*w*4*T;for(let G=0;G<N.count;G++){let L=G*E;f===!0&&(a.fromBufferAttribute(N,G),M[U+L+0]=a.x,M[U+L+1]=a.y,M[U+L+2]=a.z,M[U+L+3]=0),v===!0&&(a.fromBufferAttribute(F,G),M[U+L+4]=a.x,M[U+L+5]=a.y,M[U+L+6]=a.z,M[U+L+7]=0),m===!0&&(a.fromBufferAttribute(I,G),M[U+L+8]=a.x,M[U+L+9]=a.y,M[U+L+10]=a.z,M[U+L+11]=I.itemSize===4?a.w:1)}}p={count:u,texture:b,size:new le(S,w)},r.set(n,p),n.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let f=0;for(let m=0;m<d.length;m++)f+=d[m];let v=n.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",d)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:s}}function Mf(e,t,i,r,a){let s=new WeakMap;function o(d){let h=a.render.frame,u=d.geometry,p=t.get(d,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),s.get(d)!==h&&(i.update(d.instanceMatrix,e.ARRAY_BUFFER),d.instanceColor!==null&&i.update(d.instanceColor,e.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){let c=d.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return p}function n(){s=new WeakMap}function l(d){let h=d.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:o,dispose:n}}var Sf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function bf(e,t,i,r,a,s){let o=new ei(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,l=null,d=null,h=new wt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ze(h,u),c=new jn(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,x=null,_=[],y=!1;this.setSize=function(S,w){o.setSize(S,w),n!==null&&n.setSize(S,w),l!==null&&l.setSize(S,w);for(let M=0;M<_.length;M++){let b=_[M];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let w=o.width,M=o.height;_.length>0&&n===null&&(n=new ei(w,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new ei(w,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));let b=a===!0&&_.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&d===null&&(d=new Hr(w,M),s===!0&&(d.format=ja,d.type=rn)),o.dispose(),o.depthTexture=b?d:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<_.length;E++){let R=_[E];R.setSize&&R.setSize(w,M),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(d)}},this.begin=function(S,w){if(m||S.toneMapping===0&&_.length===0)return!1;if(x=w,w!==null){let M=w.width,b=w.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=g,m=!0;let M=o,b=n;for(let E=0;E<_.length;E++){let R=_[E];R.enabled!==!1&&(R.render(S,b,M,w),R.needsSwap!==!1&&(M=b,b=b===n?l:n))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,u.defines={},ut.getTransfer(f)==="srgb"&&(u.defines.SRGB_TRANSFER="");let E=Sf[v];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(x),S.render(p,c),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),n!==null&&n.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var gh=new hi,vh=new Hr(1,1),xh=new Rl(1),_h=new el,yh=new mc,Mh=new Al,Sh=[],bh=[],wh=new Float32Array(16),Th=new Float32Array(9),Eh=new Float32Array(4);function $r(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Sh[a];if(s===void 0&&(s=new Float32Array(a),Sh[a]=s),t!==0){r.toArray(s,0);for(let o=1,n=0;o!==t;++o)n+=i,e[o].toArray(s,n)}return s}function It(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Nt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Is(e,t){let i=bh[t];i===void 0&&(i=new Int32Array(t),bh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function wf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Tf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2fv(this.addr,t),Nt(i,t)}}function Ef(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(It(i,t))return;e.uniform3fv(this.addr,t),Nt(i,t)}}function Af(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4fv(this.addr,t),Nt(i,t)}}function Rf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;Eh.set(r),e.uniformMatrix2fv(this.addr,!1,Eh),Nt(i,r)}}function Cf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;Th.set(r),e.uniformMatrix3fv(this.addr,!1,Th),Nt(i,r)}}function Pf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nt(i,t)}else{if(It(i,r))return;wh.set(r),e.uniformMatrix4fv(this.addr,!1,wh),Nt(i,r)}}function Lf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function If(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2iv(this.addr,t),Nt(i,t)}}function Nf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3iv(this.addr,t),Nt(i,t)}}function Df(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4iv(this.addr,t),Nt(i,t)}}function zf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Uf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2uiv(this.addr,t),Nt(i,t)}}function Of(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3uiv(this.addr,t),Nt(i,t)}}function Ff(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4uiv(this.addr,t),Nt(i,t)}}function Ns(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function kf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;s=this.type===e.SAMPLER_2D_SHADOW?Ns(vh):gh,i.setTexture2D(t||s,a)}function Bf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||yh,a)}function Hf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;s=this.type===e.SAMPLER_CUBE_SHADOW?Ns(xh):Mh,i.setTextureCube(t||s,a)}function Gf(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||_h,a)}function Vf(e){switch(e){case 5126:return wf;case 35664:return Tf;case 35665:return Ef;case 35666:return Af;case 35674:return Rf;case 35675:return Cf;case 35676:return Pf;case 5124:case 35670:return Lf;case 35667:case 35671:return If;case 35668:case 35672:return Nf;case 35669:case 35673:return Df;case 5125:return zf;case 36294:return Uf;case 36295:return Of;case 36296:return Ff;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Hf;case 36289:case 36303:case 36311:case 36292:return Gf}}function Wf(e,t){e.uniform1fv(this.addr,t)}function Xf(e,t){let i=$r(t,this.size,2);e.uniform2fv(this.addr,i)}function qf(e,t){let i=$r(t,this.size,3);e.uniform3fv(this.addr,i)}function jf(e,t){let i=$r(t,this.size,4);e.uniform4fv(this.addr,i)}function Yf(e,t){let i=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function $f(e,t){let i=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Zf(e,t){let i=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Kf(e,t){e.uniform1iv(this.addr,t)}function Jf(e,t){e.uniform2iv(this.addr,t)}function Qf(e,t){e.uniform3iv(this.addr,t)}function em(e,t){e.uniform4iv(this.addr,t)}function tm(e,t){e.uniform1uiv(this.addr,t)}function im(e,t){e.uniform2uiv(this.addr,t)}function rm(e,t){e.uniform3uiv(this.addr,t)}function am(e,t){e.uniform4uiv(this.addr,t)}function sm(e,t,i){let r=this.cache,a=t.length,s=Is(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Nt(r,s));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ns(vh):gh;for(let n=0;n!==a;++n)i.setTexture2D(t[n]||o,s[n])}function nm(e,t,i){let r=this.cache,a=t.length,s=Is(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Nt(r,s));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||yh,s[o])}function om(e,t,i){let r=this.cache,a=t.length,s=Is(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Nt(r,s));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ns(xh):Mh;for(let n=0;n!==a;++n)i.setTextureCube(t[n]||o,s[n])}function lm(e,t,i){let r=this.cache,a=t.length,s=Is(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Nt(r,s));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||_h,s[o])}function hm(e){switch(e){case 5126:return Wf;case 35664:return Xf;case 35665:return qf;case 35666:return jf;case 35674:return Yf;case 35675:return $f;case 35676:return Zf;case 5124:case 35670:return Kf;case 35667:case 35671:return Jf;case 35668:case 35672:return Qf;case 35669:case 35673:return em;case 5125:return tm;case 36294:return im;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}var dm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vf(t.type)}},um=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hm(t.type)}},cm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Jn=/(\w+)(\])?(\[|\.)?/g;function Ah(e,t){e.seq.push(t),e.map[t.id]=t}function pm(e,t,i){let r=e.name,a=r.length;for(Jn.lastIndex=0;;){let s=Jn.exec(r),o=Jn.lastIndex,n=s[1],l=s[2]==="]",d=s[3];if(l&&(n|=0),d===void 0||d==="["&&o+2===a){Ah(i,d===void 0?new dm(n,e,t):new um(n,e,t));break}{let h=i.map[n];h===void 0&&(h=new cm(n),Ah(i,h)),i=h}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);pm(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],n=i[o.id];n.needsUpdate!==!1&&o.setValue(e,n.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Rh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var fm=37297,mm=0;function gm(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let o=a;o<s;o++){let n=o+1;r.push(`${n===t?">":" "} ${n}: ${i[o]}`)}return r.join(`
`)}var Ch=new it;function vm(e){ut._getMatrix(Ch,ut.workingColorSpace,e);let t=`mat3( ${Ch.elements.map(i=>i.toFixed(4))} )`;switch(ut.getTransfer(e)){case Za:return[t,"LinearTransferOETF"];case Ka:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ph(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+gm(e.getShaderSource(t),o)}return a}function xm(e,t){let i=vm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _m={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function ym(e,t){let i=_m[t];return i===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var zs=new O;function Mm(){return ut.getLuminanceCoefficients(zs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${zs.x.toFixed(4)}, ${zs.y.toFixed(4)}, ${zs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function bm(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function wm(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),o=s.name,n=1;s.type===e.FLOAT_MAT2&&(n=2),s.type===e.FLOAT_MAT3&&(n=3),s.type===e.FLOAT_MAT4&&(n=4),i[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:n}}return i}function Da(e){return e!==""}function Lh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ih(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qn(e){return e.replace(Tm,Em)}function Em(e,t){let i=ot[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qn(i)}var Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(e){return e.replace(Am,Rm)}function Rm(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Dh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Cm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Pm(e){return Cm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lm={302:"ENVMAP_MODE_REFRACTION"};function Im(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Lm[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nm={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Dm(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Nm[e.combine]||"ENVMAP_BLENDING_NONE"}function zm(e,t,i,r){let a=e.getContext(),s=i.defines,o=i.vertexShader,n=i.fragmentShader,l=Pm(i),d=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Im(i),u=Dm(i),p=Sm(i),c=bm(s),f=a.createProgram(),v,m,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c].filter(Da).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(v=[Dh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[Dh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,c,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":ot.tonemapping_pars_fragment,i.toneMapping===0?"":ym("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,xm("linearToOutputTexel",i.outputColorSpace),Mm(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Da).join(`
`)),o=Qn(o),o=Lh(o,i),o=Ih(o,i),n=Qn(n),n=Lh(n,i),n=Ih(n,i),o=Nh(o),n=Nh(n),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,_=g+m+n,y=Rh(a,a.VERTEX_SHADER,x),S=Rh(a,a.FRAGMENT_SHADER,_);a.attachShader(f,y),a.attachShader(f,S),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"):a.bindAttribLocation(f,0,i.index0AttributeName),a.linkProgram(f);function w(R){if(e.debug.checkShaderErrors){let T=a.getProgramInfoLog(f)||"",N=a.getShaderInfoLog(y)||"",F=a.getShaderInfoLog(S)||"",I=T.trim(),U=N.trim(),G=F.trim(),L=!0,j=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(L=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,y,S);else{let B=Ph(a,y,"vertex"),X=Ph(a,S,"fragment");Ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+B+`
`+X)}else I===""?(U===""||G==="")&&(j=!1):$e("WebGLProgram: Program Info Log:",I);j&&(R.diagnostics={runnable:L,programLog:I,vertexShader:{log:U,prefix:v},fragmentShader:{log:G,prefix:m}})}a.deleteShader(y),a.deleteShader(S),M=new Ds(a,f),b=wm(a,f)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(f,fm)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var Um=0,Om=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fm(e),t.set(e,i)),i}},Fm=class{constructor(e){this.id=Um++,this.code=e,this.usedTimes=0}};function km(e){return e===1030||e===37490||e===36285}function Bm(e,t,i,r,a,s){let o=new rl,n=new Om,l=new Set,d=[],h=new Map,u=r.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(M){return l.add(M),M===0?"uv":`uv${M}`}function f(M,b,E,R,T,N){let F=R.fog,I=T.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,L=t.get(M.envMap||U,G),j=p[M.type],B=r.precision;M.precision!==null&&(B=r.getMaxPrecision(M.precision),B!==M.precision&&$e("WebGLProgram.getParameters:",M.precision,"not supported, using",B,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=X===void 0?0:X.length,re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let W,J,ae,ve;if(j){let Rt=wi[j];W=Rt.vertexShader,J=Rt.fragmentShader}else{W=M.vertexShader,J=M.fragmentShader;let Rt=n.getVertexShaderStage(M),Wa=n.getFragmentShaderStage(M);n.update(M,Rt,Wa),ae=Rt.id,ve=Wa.id}let he=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),Se=T.isInstancedMesh===!0,We=T.isBatchedMesh===!0,xe=!!M.map,st=!!M.matcap,se=!!L,fe=se&&L.isPMREMTexture===!0,de=!!M.aoMap,we=!!M.lightMap,_e=!!M.bumpMap&&M.wireframe===!1,qe=!!M.normalMap,ke=!!M.displacementMap,et=!!M.emissiveMap,z=!!M.metalnessMap,A=!!M.roughnessMap,P=M.anisotropy>0,ue=M.clearcoat>0,Z=M.diffuseRoughness>0,ye=M.dispersion>0,te=M.retroreflectivity>0,q=M.iridescence>0,ie=M.sheen>0,ce=M.transmission>0,Be=P&&!!M.anisotropyMap,H=ue&&!!M.clearcoatMap,ne=ue&&!!M.clearcoatNormalMap,oe=ue&&!!M.clearcoatRoughnessMap,be=Z&&!!M.diffuseRoughnessMap,Pe=q&&!!M.iridescenceMap,Le=q&&!!M.iridescenceThicknessMap,me=ie&&!!M.sheenColorMap,Te=ie&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,De=!!M.specularColorMap,k=!!M.specularIntensityMap,ge=ce&&!!M.transmissionMap,pe=ce&&!!M.thicknessMap,Ie=!!M.gradientMap,Ve=!!M.alphaMap,ze=M.alphaTest>0,tt=!!M.alphaHash,Ye=!!M.extensions,Mt=0;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Mt=e.toneMapping);let rt=fe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,_t={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:J,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:B,batching:We,batchingColor:We&&T._colorsTexture!==null,instancing:Se,instancingColor:Se&&T.instanceColor!==null,instancingMorph:Se&&T.morphTexture!==null,outputColorSpace:he===null?e.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:st,envMap:se,envMapMode:se&&L.mapping,envMapPMREM:fe,envMapMaxLod:fe?rt.length-1:null,envMapSize:fe?rt[0].width:null,aoMap:de,lightMap:we,bumpMap:_e,normalMap:qe,displacementMap:ke,emissiveMap:et,normalMapObjectSpace:qe&&M.normalMapType===1,normalMapTangentSpace:qe&&M.normalMapType===0,packedNormalMap:qe&&M.normalMapType===0&&km(M.normalMap.format),metalnessMap:z,roughnessMap:A,anisotropy:P,anisotropyMap:Be,clearcoat:ue,clearcoatMap:H,clearcoatNormalMap:ne,clearcoatRoughnessMap:oe,diffuseRoughness:Z,diffuseRoughnessMap:be,dispersion:ye,retroreflection:te,iridescence:q,iridescenceMap:Pe,iridescenceThicknessMap:Le,sheen:ie,sheenColorMap:me,sheenRoughnessMap:Te,specularMap:Ne,specularColorMap:De,specularIntensityMap:k,transmission:ce,transmissionMap:ge,thicknessMap:pe,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:Ve,alphaTest:ze,alphaHash:tt,combine:M.combine,mapUv:xe&&c(M.map.channel),aoMapUv:de&&c(M.aoMap.channel),lightMapUv:we&&c(M.lightMap.channel),bumpMapUv:_e&&c(M.bumpMap.channel),normalMapUv:qe&&c(M.normalMap.channel),displacementMapUv:ke&&c(M.displacementMap.channel),emissiveMapUv:et&&c(M.emissiveMap.channel),metalnessMapUv:z&&c(M.metalnessMap.channel),roughnessMapUv:A&&c(M.roughnessMap.channel),anisotropyMapUv:Be&&c(M.anisotropyMap.channel),clearcoatMapUv:H&&c(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&c(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&c(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&c(M.diffuseRoughnessMap.channel),iridescenceMapUv:Pe&&c(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&c(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&c(M.sheenColorMap.channel),sheenRoughnessMapUv:Te&&c(M.sheenRoughnessMap.channel),specularMapUv:Ne&&c(M.specularMap.channel),specularColorMapUv:De&&c(M.specularColorMap.channel),specularIntensityMapUv:k&&c(M.specularIntensityMap.channel),transmissionMapUv:ge&&c(M.transmissionMap.channel),thicknessMapUv:pe&&c(M.thicknessMap.channel),alphaMapUv:Ve&&c(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(qe||P),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(xe||Ve),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&qe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:Mt,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)==="srgb",decodeVideoTextureEmissive:et&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function v(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(e.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){let b=p[M.type],E;if(b){let R=wi[b];E=cr.clone(R.uniforms)}else E=M.uniforms;return E}function _(M,b){let E=h.get(b);return E===void 0?(E=new zm(e,b,M,a),d.push(E),h.set(b,E)):++E.usedTimes,E}function y(M){if(--M.usedTimes===0){let b=d.indexOf(M);d[b]=d[d.length-1],d.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){n.remove(M)}function w(){n.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:d,dispose:w}}function Hm(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let n=e.get(o);return n===void 0&&(n={},e.set(o,n)),n}function r(o){e.delete(o)}function a(o,n,l){e.get(o)[n]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function Gm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Uh(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function o(p){let c=0;return p.isInstancedMesh&&(c+=2),p.isSkinnedMesh&&(c+=1),c}function n(p,c,f,v,m,g){let x=e[t];return x===void 0?(x={id:p.id,object:p,geometry:c,material:f,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:g},e[t]=x):(x.id=p.id,x.object=p,x.geometry=c,x.material=f,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=m,x.group=g),t++,x}function l(p,c,f,v,m,g,x){x.reversedDepth===!0&&(m=-m);let _=n(p,c,f,v,m,g);f.transmission>0?r.push(_):f.transparent===!0?a.push(_):i.push(_)}function d(p,c,f,v,m,g){let x=n(p,c,f,v,m,g);f.transmission>0?r.unshift(x):f.transparent===!0?a.unshift(x):i.unshift(x)}function h(p,c){i.length>1&&i.sort(p||Gm),r.length>1&&r.sort(c||zh),a.length>1&&a.sort(c||zh)}function u(){for(let p=t,c=e.length;p<c;p++){let f=e[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:d,finish:u,sort:h}}function Vm(){let e=new WeakMap;function t(r,a){let s=e.get(r),o;return s===void 0?(o=new Uh,e.set(r,[o])):a>=s.length?(o=new Uh,s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Wm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new O,color:new Ue};break;case"SpotLight":i={position:new O,direction:new O,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new O,halfWidth:new O,halfHeight:new O}}return e[t.id]=i,i}}}function Xm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=i,i}}}var qm=0;function jm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ym(e){let t=new Wm,i=Xm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new O);let a=new O,s=new Qe,o=new Qe;function n(d){let h=0,u=0,p=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let c=0,f=0,v=0,m=0,g=0,x=0,_=0,y=0,S=0,w=0,M=0,b=0,E=0,R=0;d.sort(jm);for(let N=0,F=d.length;N<F;N++){let I=d[N],U=I.color,G=I.intensity,L=I.distance,j=null;if(I.shadow&&I.shadow.map&&(j=I.shadow.map.texture.format===1030?I.shadow.map.texture:I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*G,u+=U.g*G,p+=U.b*G;else if(I.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(I.sh.coefficients[B],G);R++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=i.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[f]=K,r.sunShadowMap[f]=j;let re=X.getViewportCount();for(let W=0;W<re;W++)r.sunShadowMatrix[v+W]=X.getMatrix(W),r.sunShadowCascade[v+W]=X._cascadeData[W];v+=re,f++}r.sun[c]=B,c++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=i.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,r.directionalShadow[m]=K,r.directionalShadowMap[m]=j,r.directionalShadowMatrix[m]=I.shadow.matrix,S++}r.directional[m]=B,m++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(U).multiplyScalar(G),B.distance=L,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,r.spot[x]=B;let X=I.shadow;if(I.map&&(r.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&E++),r.spotLightMatrix[x]=X.matrix,I.castShadow){let K=i.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,r.spotShadow[x]=K,r.spotShadowMap[x]=j,M++}x++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(U).multiplyScalar(G),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),r.rectArea[_]=B,_++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let X=I.shadow,K=i.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,r.pointShadow[g]=K,r.pointShadowMap[g]=j,r.pointShadowMatrix[g]=I.shadow.matrix,w++}r.point[g]=B,g++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(G),B.groundColor.copy(I.groundColor).multiplyScalar(G),r.hemi[y]=B,y++}}_>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ce.LTC_FLOAT_1,r.rectAreaLTC2=Ce.LTC_FLOAT_2):(r.rectAreaLTC1=Ce.LTC_HALF_1,r.rectAreaLTC2=Ce.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=p;let T=r.hash;(T.sunLength!==c||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==_||T.hemiLength!==y||T.numSunShadows!==f||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==M||T.numSpotMaps!==b||T.numLightProbes!==R)&&(r.sun.length=c,r.directional.length=m,r.spot.length=x,r.rectArea.length=_,r.point.length=g,r.hemi.length=y,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+b-E,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=R,T.sunLength=c,T.directionalLength=m,T.pointLength=g,T.spotLength=x,T.rectAreaLength=_,T.hemiLength=y,T.numSunShadows=f,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=M,T.numSpotMaps=b,T.numLightProbes=R,r.version=qm++)}function l(d,h){let u=0,p=0,c=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,_=d.length;x<_;x++){let y=d[x];if(y.isSunLight){let S=r.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let S=r.directional[p];S.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),p++}else if(y.isSpotLight){let S=r.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let S=r.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=r.point[c];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),c++}else if(y.isHemisphereLight){let S=r.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:n,setupView:l,state:r}}function Oh(e){let t=new Ym(e),i=[],r=[],a=[];function s(u){h.camera=u,i.length=0,r.length=0,a.length=0}function o(u){u.isLightProbeGrid?a.push(u):i.push(u)}function n(u){r.push(u)}function l(){t.setup(i),a.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function d(u){t.setupView(i,u)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:d,pushLight:o,pushShadow:n}}function $m(e){let t=new WeakMap;function i(a,s=0){let o=t.get(a),n;return o===void 0?(n=new Oh(e),t.set(a,[n])):s>=o.length?(n=new Oh(e),o.push(n)):n=o[s],n}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`,Jm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Qm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Fh=new Qe,za=new O,eo=new O;function e0(e,t,i){let r=new Ma,a=new le,s=new le,o=new bt,n=new Mp,l=new Sp,d={},h=i.maxTextureSize,u={0:1,1:0,2:2},p=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Zm,fragmentShader:Km}),c=p.clone();c.defines.HORIZONTAL_PASS=1;let f=new wt;f.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(w,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===2&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let E=e.getRenderTarget(),R=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),N=e.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let G=w[I],L=G.shadow;if(L===void 0){$e("WebGLShadowMap:",G,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);let j=L.getFrameExtents();a.multiply(j),s.copy(L.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/j.x),a.x=s.x*j.x,L.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/j.y),a.y=s.y*j.y,L.mapSize.y=s.y));let B=e.state.buffers.depth.getReversed();if(L.camera._reversedDepth=B,L.map===null||F===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===3){if(G.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ei(a.x,a.y,{format:Ya,type:li,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),L.map.texture.name=G.name+".shadowMap",L.map.depthTexture=new Hr(a.x,a.y,ha),L.map.depthTexture.name=G.name+".shadowMapDepth",L.map.depthTexture.format=da,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=$t,L.map.depthTexture.magFilter=$t}else G.isPointLight?(L.map=new Zn(a.x),L.map.depthTexture=new Rl(a.x,Qi)):(L.map=new ei(a.x,a.y),L.map.depthTexture=new Hr(a.x,a.y,Qi)),L.map.depthTexture.name=G.name+".shadowMap",L.map.depthTexture.format=da,this.type===1?(L.map.depthTexture.compareFunction=B?518:515,L.map.depthTexture.minFilter=Jt,L.map.depthTexture.magFilter=Jt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=$t,L.map.depthTexture.magFilter=$t);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==a.x||L.map.height!==a.y)&&L.map.setSize(a.x,a.y);let X=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();G.isPointLight!==!0&&L.updateMatrices(G,b);let K=L.camera.layers.mask&4294967294?L.camera.layers:b.layers;for(let re=0;re<X;re++){let W=L.getCamera(re);if(G.isPointLight){let J=L.camera,ae=L.matrix,ve=G.distance||J.far;ve!==J.far&&(J.far=ve,J.updateProjectionMatrix()),za.setFromMatrixPosition(G.matrixWorld),J.position.copy(za),eo.copy(J.position),eo.add(Jm[re]),J.up.copy(Qm[re]),J.lookAt(eo),J.updateMatrixWorld(),ae.makeTranslation(-za.x,-za.y,-za.z),Fh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Fh,J.coordinateSystem,J.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)e.setRenderTarget(L.map,re),e.clear();else{re===0&&(e.setRenderTarget(L.map),e.clear());let J=L.getViewport(re);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),N.viewport(o)}r=L.getFrustum(re),y(M,b,W,G,K,this.type)}L.isPointLightShadow!==!0&&this.type===3&&x(L,b),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,e.setRenderTarget(E,R,T)};function x(w,M){let b=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,c.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,c.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(a.x,a.y,{format:Ya,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(M,null,b,p,v,null),c.uniforms.shadow_pass.value=w.mapPass.texture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(M,null,b,c,v,null)}function _(w,M,b,E){let R=null,T=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)R=T;else if(R=b.isPointLight===!0?l:n,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=R.uuid,F=M.uuid,I=d[N];I===void 0&&(I={},d[N]=I);let U=I[F];U===void 0&&(U=R.clone(),I[F]=U,M.addEventListener("dispose",S)),R=U}if(R.visible=M.visible,R.wireframe=M.wireframe,E===3?R.side=M.shadowSide===null?M.side:M.shadowSide:R.side=M.shadowSide===null?u[M.side]:M.shadowSide,R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=e.properties.get(R);N.light=b}return R}function y(w,M,b,E,R,T){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===3)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),I=w.material;if(Array.isArray(I)){let U=F.groups;for(let G=0,L=U.length;G<L;G++){let j=U[G],B=I[j.materialIndex];if(B&&B.visible){let X=_(w,B,E,T);w.onBeforeShadow(e,w,M,b,F,X,j),e.renderBufferDirect(b,null,F,X,w,j),w.onAfterShadow(e,w,M,b,F,X,j)}}}else if(I.visible){let U=_(w,I,E,T);w.onBeforeShadow(e,w,M,b,F,U,null),e.renderBufferDirect(b,null,F,U,w,null),w.onAfterShadow(e,w,M,b,F,U,null)}}let N=w.children;for(let F=0,I=N.length;F<I;F++)y(N[F],M,b,E,R,T)}function S(w){w.target.removeEventListener("dispose",S);for(let M in d){let b=d[M],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function t0(e,t){function i(){let k=!1,ge=new bt,pe=null,Ie=new bt(0,0,0,0);return{setMask:function(Ve){pe!==Ve&&!k&&(e.colorMask(Ve,Ve,Ve,Ve),pe=Ve)},setLocked:function(Ve){k=Ve},setClear:function(Ve,ze,tt,Ye,Mt){Mt===!0&&(Ve*=Ye,ze*=Ye,tt*=Ye),ge.set(Ve,ze,tt,Ye),Ie.equals(ge)===!1&&(e.clearColor(Ve,ze,tt,Ye),Ie.copy(ge))},reset:function(){k=!1,pe=null,Ie.set(-1,0,0,0)}}}function r(){let k=!1,ge=!1,pe=null,Ie=null,Ve=null;return{setReversed:function(ze){if(ge!==ze){let tt=t.get("EXT_clip_control");ze?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ge=ze;let Ye=Ve;Ve=null,this.setClear(Ye)}},getReversed:function(){return ge},setTest:function(ze){ze?ee(e.DEPTH_TEST):Se(e.DEPTH_TEST)},setMask:function(ze){pe!==ze&&!k&&(e.depthMask(ze),pe=ze)},setFunc:function(ze){if(ge&&(ze=Yu[ze]),Ie!==ze){switch(ze){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ie=ze}},setLocked:function(ze){k=ze},setClear:function(ze){Ve!==ze&&(Ve=ze,ge&&(ze=1-ze),e.clearDepth(ze))},reset:function(){k=!1,pe=null,Ie=null,Ve=null,ge=!1}}}function a(){let k=!1,ge=null,pe=null,Ie=null,Ve=null,ze=null,tt=null,Ye=null,Mt=null;return{setTest:function(rt){k||(rt?ee(e.STENCIL_TEST):Se(e.STENCIL_TEST))},setMask:function(rt){ge!==rt&&!k&&(e.stencilMask(rt),ge=rt)},setFunc:function(rt,_t,Rt){(pe!==rt||Ie!==_t||Ve!==Rt)&&(e.stencilFunc(rt,_t,Rt),pe=rt,Ie=_t,Ve=Rt)},setOp:function(rt,_t,Rt){(ze!==rt||tt!==_t||Ye!==Rt)&&(e.stencilOp(rt,_t,Rt),ze=rt,tt=_t,Ye=Rt)},setLocked:function(rt){k=rt},setClear:function(rt){Mt!==rt&&(e.clearStencil(rt),Mt=rt)},reset:function(){k=!1,ge=null,pe=null,Ie=null,Ve=null,ze=null,tt=null,Ye=null,Mt=null}}}let s=new i,o=new r,n=new a,l={},d=new WeakMap,h={},u={},p={},c=new WeakMap,f=[],v=null,m=!1,g=null,x=null,_=null,y=null,S=null,w=null,M=null,b=new Ue(0,0,0),E=0,R=!1,T=null,N=null,F=null,I=null,U=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,j=0,B=e.getParameter(e.VERSION);B.indexOf("WebGL")===-1?B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=j>=1);let X=null,K={},re=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),J=new bt().fromArray(re),ae=new bt().fromArray(W);function ve(k,ge,pe,Ie){let Ve=new Uint8Array(4),ze=e.createTexture();e.bindTexture(k,ze),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let tt=0;tt<pe;tt++)k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY?e.texImage3D(ge,0,e.RGBA,1,1,Ie,0,e.RGBA,e.UNSIGNED_BYTE,Ve):e.texImage2D(ge+tt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ve);return ze}let he={};he[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),he[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),he[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),ee(e.DEPTH_TEST),o.setFunc(3),_e(!1),qe(1),ee(e.CULL_FACE),de(0);function ee(k){h[k]!==!0&&(e.enable(k),h[k]=!0)}function Se(k){h[k]!==!1&&(e.disable(k),h[k]=!1)}function We(k,ge){return p[k]!==ge&&(e.bindFramebuffer(k,ge),p[k]=ge,k===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=ge),k===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=ge),!0)}function xe(k,ge){let pe=f,Ie=!1;if(k){pe=c.get(ge),pe===void 0&&(pe=[],c.set(ge,pe));let Ve=k.textures;if(pe.length!==Ve.length||pe[0]!==e.COLOR_ATTACHMENT0){for(let ze=0,tt=Ve.length;ze<tt;ze++)pe[ze]=e.COLOR_ATTACHMENT0+ze;pe.length=Ve.length,Ie=!0}}else pe[0]!==e.BACK&&(pe[0]=e.BACK,Ie=!0);Ie&&e.drawBuffers(pe)}function st(k){return v!==k&&(e.useProgram(k),v=k,!0)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(k,ge,pe,Ie,Ve,ze,tt,Ye,Mt,rt){if(k===0)m===!0&&(Se(e.BLEND),m=!1);else if(m===!1&&(ee(e.BLEND),m=!0),k!==5){if(k!==g||rt!==R){if((x!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),x=100,S=100),rt)switch(k){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ke("WebGLState: Invalid blending: ",k)}else switch(k){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",k)}_=null,y=null,w=null,M=null,b.set(0,0,0),E=0,g=k,R=rt}}else Ve||(Ve=ge),ze||(ze=pe),tt||(tt=Ie),(ge!==x||Ve!==S)&&(e.blendEquationSeparate(se[ge],se[Ve]),x=ge,S=Ve),(pe!==_||Ie!==y||ze!==w||tt!==M)&&(e.blendFuncSeparate(fe[pe],fe[Ie],fe[ze],fe[tt]),_=pe,y=Ie,w=ze,M=tt),(Ye.equals(b)===!1||Mt!==E)&&(e.blendColor(Ye.r,Ye.g,Ye.b,Mt),b.copy(Ye),E=Mt),g=k,R=!1}function we(k,ge){k.side===2?Se(e.CULL_FACE):ee(e.CULL_FACE);let pe=k.side===1;ge&&(pe=!pe),_e(pe),k.blending===1&&k.transparent===!1?de(0):de(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let Ie=k.stencilWrite;n.setTest(Ie),Ie&&(n.setMask(k.stencilWriteMask),n.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),n.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(k){T!==k&&(k?e.frontFace(e.CW):e.frontFace(e.CCW),T=k)}function qe(k){k===0?Se(e.CULL_FACE):(ee(e.CULL_FACE),k!==N&&(k===1?e.cullFace(e.BACK):k===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),N=k}function ke(k){k!==F&&(L&&e.lineWidth(k),F=k)}function et(k,ge,pe){k?(ee(e.POLYGON_OFFSET_FILL),(I!==ge||U!==pe)&&(I=ge,U=pe,o.getReversed()&&(ge=-ge,pe=-pe),e.polygonOffset(ge,pe))):Se(e.POLYGON_OFFSET_FILL)}function z(k){k?ee(e.SCISSOR_TEST):Se(e.SCISSOR_TEST)}function A(k){k===void 0&&(k=e.TEXTURE0+G-1),X!==k&&(e.activeTexture(k),X=k)}function P(k,ge,pe){pe===void 0&&(pe=X===null?e.TEXTURE0+G-1:X);let Ie=K[pe];Ie===void 0&&(Ie={type:void 0,texture:void 0},K[pe]=Ie),(Ie.type!==k||Ie.texture!==ge)&&(X!==pe&&(e.activeTexture(pe),X=pe),e.bindTexture(k,ge||he[k]),Ie.type=k,Ie.texture=ge)}function ue(){let k=K[X];k!==void 0&&k.type!==void 0&&(e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function te(){try{e.texSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function q(){try{e.texSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function ie(){try{e.compressedTexSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function ce(){try{e.compressedTexSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Be(){try{e.texStorage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function H(){try{e.texStorage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function ne(){try{e.texImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function oe(){try{e.texImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function be(k){return u[k]===void 0?e.getParameter(k):u[k]}function Pe(k,ge){u[k]!==ge&&(e.pixelStorei(k,ge),u[k]=ge)}function Le(k){J.equals(k)===!1&&(e.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function me(k){ae.equals(k)===!1&&(e.viewport(k.x,k.y,k.z,k.w),ae.copy(k))}function Te(k,ge){let pe=d.get(ge);pe===void 0&&(pe=new WeakMap,d.set(ge,pe));let Ie=pe.get(k);Ie===void 0&&(Ie=e.getUniformBlockIndex(ge,k.name),e.uniformBlockBinding(ge,Ie,Ie),pe.set(k,Ie))}function Ne(k,ge,pe){let Ie=d.get(ge).get(k);l[Ie]!==pe&&(e.bindBufferBase(e.UNIFORM_BUFFER,Ie,pe),l[Ie]=pe)}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,K={},p={},l={},c=new WeakMap,f=[],v=null,m=!1,g=null,x=null,_=null,y=null,S=null,w=null,M=null,b=new Ue(0,0,0),E=0,R=!1,T=null,N=null,F=null,I=null,U=null,J.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:ee,disable:Se,bindFramebuffer:We,drawBuffers:xe,useProgram:st,setBlending:de,setMaterial:we,setFlipSided:_e,setCullFace:qe,setLineWidth:ke,setPolygonOffset:et,setScissorTest:z,activeTexture:A,bindTexture:P,unbindTexture:ue,compressedTexImage2D:Z,compressedTexImage3D:ye,texImage2D:ne,texImage3D:oe,pixelStorei:Pe,getParameter:be,updateUBOMapping:Te,uniformBlockBinding:Ne,texStorage2D:Be,texStorage3D:H,texSubImage2D:te,texSubImage3D:q,compressedTexSubImage2D:ie,compressedTexSubImage3D:ce,scissor:Le,viewport:me,reset:De}}function i0(e,t,i,r,a,s,o){let n=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new le,h=new WeakMap,u=new Set,p,c=new WeakMap,f=new Set,v=new FinalizationRegistry(z=>f.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,A){return m?new OffscreenCanvas(z,A):Ja("canvas")}function x(z,A,P){let ue=1,Z=et(z);if((Z.width>P||Z.height>P)&&(ue=P/Math.max(Z.width,Z.height)),ue<1){if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ye=Math.floor(ue*Z.width),te=Math.floor(ue*Z.height);p===void 0&&(p=g(ye,te));let q=A?g(ye,te):p;return q.width=ye,q.height=te,q.getContext("2d").drawImage(z,0,0,ye,te),$e("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ye+"x"+te+")."),q}return"data"in z&&$e("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),z}return z}function _(z){return z.generateMipmaps}function y(z){e.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?e.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(z,A,P,ue,Z,ye=!1){if(z!==null){if(e[z]!==void 0)return e[z];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let te;ue&&(te=t.get("EXT_texture_norm16"),te||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=A;if(A===e.RED&&(P===e.FLOAT&&(q=e.R32F),P===e.HALF_FLOAT&&(q=e.R16F),P===e.UNSIGNED_BYTE&&(q=e.R8),P===e.UNSIGNED_SHORT&&te&&(q=te.R16_EXT),P===e.SHORT&&te&&(q=te.R16_SNORM_EXT)),A===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(q=e.R8UI),P===e.UNSIGNED_SHORT&&(q=e.R16UI),P===e.UNSIGNED_INT&&(q=e.R32UI),P===e.BYTE&&(q=e.R8I),P===e.SHORT&&(q=e.R16I),P===e.INT&&(q=e.R32I)),A===e.RG&&(P===e.FLOAT&&(q=e.RG32F),P===e.HALF_FLOAT&&(q=e.RG16F),P===e.UNSIGNED_BYTE&&(q=e.RG8),P===e.UNSIGNED_SHORT&&te&&(q=te.RG16_EXT),P===e.SHORT&&te&&(q=te.RG16_SNORM_EXT)),A===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(q=e.RG8UI),P===e.UNSIGNED_SHORT&&(q=e.RG16UI),P===e.UNSIGNED_INT&&(q=e.RG32UI),P===e.BYTE&&(q=e.RG8I),P===e.SHORT&&(q=e.RG16I),P===e.INT&&(q=e.RG32I)),A===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(q=e.RGB8UI),P===e.UNSIGNED_SHORT&&(q=e.RGB16UI),P===e.UNSIGNED_INT&&(q=e.RGB32UI),P===e.BYTE&&(q=e.RGB8I),P===e.SHORT&&(q=e.RGB16I),P===e.INT&&(q=e.RGB32I)),A===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),P===e.UNSIGNED_INT&&(q=e.RGBA32UI),P===e.BYTE&&(q=e.RGBA8I),P===e.SHORT&&(q=e.RGBA16I),P===e.INT&&(q=e.RGBA32I)),A===e.RGB&&(P===e.UNSIGNED_SHORT&&te&&(q=te.RGB16_EXT),P===e.SHORT&&te&&(q=te.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),A===e.RGBA){let ie=ye?Za:ut.getTransfer(Z);P===e.FLOAT&&(q=e.RGBA32F),P===e.HALF_FLOAT&&(q=e.RGBA16F),P===e.UNSIGNED_BYTE&&(q=ie==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&te&&(q=te.RGBA16_EXT),P===e.SHORT&&te&&(q=te.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(z,A){let P;return z?A===null||A===1014||A===1020?P=e.DEPTH24_STENCIL8:A===1015?P=e.DEPTH32F_STENCIL8:A===1012&&(P=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===1014||A===1020?P=e.DEPTH_COMPONENT24:A===1015?P=e.DEPTH_COMPONENT32F:A===1012&&(P=e.DEPTH_COMPONENT16),P}function b(z,A){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==1003&&z.minFilter!==1006?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function E(z){let A=new WeakRef(z);r.get(z).__ref=A,f.add(A),v.register(z,A,A)}function R(z){let A=r.get(z).__ref;A!==void 0&&(f.delete(A),v.unregister(A))}function T(z){F(z.target)}function N(z){I(z.target)}function F(z){z.removeEventListener("dispose",T),R(z),U(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function I(z){z.removeEventListener("dispose",N),R(z),L(z)}function U(z){let A=r.get(z);if(A.__webglInit===void 0)return;let P=z.source,ue=c.get(P);if(ue){let Z=ue[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&G(z),Object.keys(ue).length===0&&c.delete(P)}r.remove(z)}function G(z){let A=r.get(z);e.deleteTexture(A.__webglTexture);let P=z.source,ue=c.get(P);delete ue[A.__cacheKey],o.memory.textures--}function L(z){let A=r.get(z);A.__depthDisposeCallback&&A.__depthDisposeCallback();let P=z.depthTexture;if(P&&P.renderTarget===z&&F(P),z.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let ye=0;ye<A.__webglFramebuffer[Z].length;ye++)e.deleteFramebuffer(A.__webglFramebuffer[Z][ye]);else e.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)e.deleteFramebuffer(A.__webglFramebuffer[Z]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ue=z.textures;for(let Z=0,ye=ue.length;Z<ye;Z++){let te=r.get(ue[Z]);te.__webglTexture&&(e.deleteTexture(te.__webglTexture),o.memory.textures--),r.remove(ue[Z])}r.remove(z)}let j=0;function B(z){let A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.mipmapsAutoUpdate),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function X(z,A){let P=r.get(z);if(z.isVideoTexture&&qe(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&P.__version!==z.version){let ue=z.image;if(ue===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(P,z,A);return}}else z.isExternalTexture&&(P.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+A)}function K(z,A){let P=r.get(z);z.version>0&&P.__version!==z.version?We(P,z,A):i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+A)}let re={[br]:e.REPEAT,[mi]:e.CLAMP_TO_EDGE,[tn]:e.MIRRORED_REPEAT},W={[$t]:e.NEAREST,[Zd]:e.NEAREST_MIPMAP_NEAREST,[Kd]:e.NEAREST_MIPMAP_LINEAR,[Jt]:e.LINEAR,[Jd]:e.LINEAR_MIPMAP_NEAREST,[wr]:e.LINEAR_MIPMAP_LINEAR},J={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(z,A){if(A.type===1015&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(z,e.TEXTURE_WRAP_S,re[A.wrapS]),e.texParameteri(z,e.TEXTURE_WRAP_T,re[A.wrapT]),(z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY)&&e.texParameteri(z,e.TEXTURE_WRAP_R,re[A.wrapR]),e.texParameteri(z,e.TEXTURE_MAG_FILTER,W[A.magFilter]),e.texParameteri(z,e.TEXTURE_MIN_FILTER,W[A.minFilter]),A.compareFunction&&(e.texParameteri(z,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(z,e.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003||A.minFilter!==1005&&A.minFilter!==1008||A.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(z,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ve(z,A){let P=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",T),E(A));let ue=A.source,Z=c.get(ue);Z===void 0&&(Z={},c.set(ue,Z));let ye=B(A);if(ye!==z.__cacheKey){Z[ye]===void 0&&(Z[ye]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),Z[ye].usedTimes++;let te=Z[z.__cacheKey];te!==void 0&&(Z[z.__cacheKey].usedTimes--,te.usedTimes===0&&G(A)),z.__cacheKey=ye,z.__webglTexture=Z[ye].texture}return P}function he(z,A,P){return Math.floor(Math.floor(z/P)/A)}function ee(z,A,P,ue){let Z=z.updateRanges;if(Z.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,P,ue,A.data);else{Z.sort((ce,Be)=>ce.start-Be.start);let ye=0;for(let ce=1;ce<Z.length;ce++){let Be=Z[ye],H=Z[ce],ne=Be.start+Be.count,oe=he(H.start,A.width,4),be=he(Be.start,A.width,4);H.start<=ne+1&&oe===be&&he(H.start+H.count-1,A.width,4)===oe?Be.count=Math.max(Be.count,H.start+H.count-Be.start):(++ye,Z[ye]=H)}Z.length=ye+1;let te=i.getParameter(e.UNPACK_ROW_LENGTH),q=i.getParameter(e.UNPACK_SKIP_PIXELS),ie=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let ce=0,Be=Z.length;ce<Be;ce++){let H=Z[ce],ne=Math.floor(H.start/4),oe=Math.ceil(H.count/4),be=ne%A.width,Pe=Math.floor(ne/A.width),Le=oe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,be),i.pixelStorei(e.UNPACK_SKIP_ROWS,Pe),i.texSubImage2D(e.TEXTURE_2D,0,be,Pe,Le,1,P,ue,A.data)}z.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,te),i.pixelStorei(e.UNPACK_SKIP_PIXELS,q),i.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function Se(z,A,P){let ue=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=e.TEXTURE_3D);let Z=ve(z,A),ye=A.source;i.bindTexture(ue,z.__webglTexture,e.TEXTURE0+P);let te=r.get(ye);if(ye.version!==te.__version||Z===!0){if(i.activeTexture(e.TEXTURE0+P),!(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)){let me=ut.getPrimaries(ut.workingColorSpace),Te=A.colorSpace===""?null:ut.getPrimaries(A.colorSpace),Ne=A.colorSpace===""||me===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}i.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment);let q=x(A.image,!1,a.maxTextureSize);q=ke(A,q);let ie=s.convert(A.format,A.colorSpace),ce=s.convert(A.type),Be=w(A.internalFormat,ie,ce,A.normalized,A.colorSpace,A.isVideoTexture);ae(ue,A);let H,ne=A.mipmaps,oe=A.isVideoTexture!==!0,be=te.__version===void 0||Z===!0,Pe=ye.dataReady,Le=b(A,q);if(A.isDepthTexture)Be=M(A.format===ja,A.type),be&&(oe?i.texStorage2D(e.TEXTURE_2D,1,Be,q.width,q.height):i.texImage2D(e.TEXTURE_2D,0,Be,q.width,q.height,0,ie,ce,null));else if(A.isDataTexture)if(ne.length>0){oe&&be&&i.texStorage2D(e.TEXTURE_2D,Le,Be,ne[0].width,ne[0].height);for(let me=0,Te=ne.length;me<Te;me++)H=ne[me],oe?Pe&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,H.width,H.height,ie,ce,H.data):i.texImage2D(e.TEXTURE_2D,me,Be,H.width,H.height,0,ie,ce,H.data);A.generateMipmaps=!1}else oe?(be&&i.texStorage2D(e.TEXTURE_2D,Le,Be,q.width,q.height),Pe&&ee(A,q,ie,ce)):i.texImage2D(e.TEXTURE_2D,0,Be,q.width,q.height,0,ie,ce,q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&be&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Be,ne[0].width,ne[0].height,q.depth);for(let me=0,Te=ne.length;me<Te;me++)if(H=ne[me],A.format!==1023)if(ie!==null)if(oe){if(Pe)if(A.layerUpdates.size>0){let Ne=oh(H.width,H.height,A.format,A.type);for(let De of A.layerUpdates){let k=H.data.subarray(De*Ne/H.data.BYTES_PER_ELEMENT,(De+1)*Ne/H.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,De,H.width,H.height,1,ie,k)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,H.width,H.height,q.depth,ie,H.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,Be,H.width,H.height,q.depth,0,H.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,H.width,H.height,q.depth,ie,ce,H.data):i.texImage3D(e.TEXTURE_2D_ARRAY,me,Be,H.width,H.height,q.depth,0,ie,ce,H.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{oe&&be&&i.texStorage2D(e.TEXTURE_2D,Le,Be,ne[0].width,ne[0].height);for(let me=0,Te=ne.length;me<Te;me++)H=ne[me],A.format===1023?oe?Pe&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,H.width,H.height,ie,ce,H.data):i.texImage2D(e.TEXTURE_2D,me,Be,H.width,H.height,0,ie,ce,H.data):ie===null?$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&i.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,H.width,H.height,ie,H.data):i.compressedTexImage2D(e.TEXTURE_2D,me,Be,H.width,H.height,0,H.data)}else if(A.isDataArrayTexture)if(oe){if(be&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Be,q.width,q.height,q.depth),Pe)if(A.layerUpdates.size>0){let me=oh(q.width,q.height,A.format,A.type);for(let Te of A.layerUpdates){let Ne=q.data.subarray(Te*me/q.data.BYTES_PER_ELEMENT,(Te+1)*me/q.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Te,q.width,q.height,1,ie,ce,Ne)}A.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ie,ce,q.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Be,q.width,q.height,q.depth,0,ie,ce,q.data);else if(A.isData3DTexture)oe?(be&&i.texStorage3D(e.TEXTURE_3D,Le,Be,q.width,q.height,q.depth),Pe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ie,ce,q.data)):i.texImage3D(e.TEXTURE_3D,0,Be,q.width,q.height,q.depth,0,ie,ce,q.data);else if(A.isFramebufferTexture){if(be)if(oe)i.texStorage2D(e.TEXTURE_2D,Le,Be,q.width,q.height);else{let me=q.width,Te=q.height;for(let Ne=0;Ne<Le;Ne++)i.texImage2D(e.TEXTURE_2D,Ne,Be,me,Te,0,ie,ce,null),me>>=1,Te>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in e){let me=e.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),q.parentNode!==me){me.appendChild(q),u.add(A),me.onpaint=Te=>{let Ne=Te.changedElements;for(let De of u)Ne.includes(De.image)&&(De.needsUpdate=!0)},me.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,q);else{let Te=e.RGBA,Ne=e.RGBA,De=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Te,Ne,De,q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&be){let me=et(ne[0]);i.texStorage2D(e.TEXTURE_2D,Le,Be,me.width,me.height)}for(let me=0,Te=ne.length;me<Te;me++)H=ne[me],oe?Pe&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,ie,ce,H):i.texImage2D(e.TEXTURE_2D,me,Be,ie,ce,H);A.generateMipmaps=!1}else if(oe){if(be){let me=et(q);i.texStorage2D(e.TEXTURE_2D,Le,Be,me.width,me.height)}Pe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ce,q)}else i.texImage2D(e.TEXTURE_2D,0,Be,ie,ce,q);_(A)&&A.mipmapsAutoUpdate===!0&&y(ue),te.__version=ye.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function We(z,A,P){if(A.image.length!==6)return;let ue=ve(z,A),Z=A.source;i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+P);let ye=r.get(Z);if(Z.version!==ye.__version||ue===!0){i.activeTexture(e.TEXTURE0+P);let te=ut.getPrimaries(ut.workingColorSpace),q=A.colorSpace===""?null:ut.getPrimaries(A.colorSpace),ie=A.colorSpace===""||te===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ce=A.isCompressedTexture||A.image[0].isCompressedTexture,Be=A.image[0]&&A.image[0].isDataTexture,H=[];for(let k=0;k<6;k++)!ce&&!Be?H[k]=x(A.image[k],!0,a.maxCubemapSize):H[k]=Be?A.image[k].image:A.image[k],H[k]=ke(A,H[k]);let ne=H[0],oe=s.convert(A.format,A.colorSpace),be=s.convert(A.type),Pe=w(A.internalFormat,oe,be,A.normalized,A.colorSpace),Le=A.isVideoTexture!==!0,me=ye.__version===void 0||ue===!0,Te=Z.dataReady,Ne=b(A,ne);ae(e.TEXTURE_CUBE_MAP,A);let De;if(A.isDepthTexture){if(Pe=M(A.format===ja,A.type),me)if(Le)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Pe,ne.width,ne.height);else for(let k=0;k<6;k++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Pe,ne.width,ne.height,0,oe,be,null)}else if(ce){Le&&me&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ne,Pe,ne.width,ne.height);for(let k=0;k<6;k++){De=H[k].mipmaps;for(let ge=0;ge<De.length;ge++){let pe=De[ge];A.format===1023?Le?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,0,0,pe.width,pe.height,oe,be,pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,Pe,pe.width,pe.height,0,oe,be,pe.data):oe===null?$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Te&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,0,0,pe.width,pe.height,oe,pe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,Pe,pe.width,pe.height,0,pe.data)}}}else{if(De=A.mipmaps,Le&&me){De.length>0&&Ne++;let k=et(H[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ne,Pe,k.width,k.height)}for(let k=0;k<6;k++)if(Be){Le?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,H[k].width,H[k].height,oe,be,H[k].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Pe,H[k].width,H[k].height,0,oe,be,H[k].data);for(let ge=0;ge<De.length;ge++){let pe=De[ge].image[k].image;Le?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,0,0,pe.width,pe.height,oe,be,pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,Pe,pe.width,pe.height,0,oe,be,pe.data)}}else{Le?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,oe,be,H[k]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Pe,oe,be,H[k]);for(let ge=0;ge<De.length;ge++){let pe=De[ge];Le?Te&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,0,0,oe,be,pe.image[k]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,Pe,oe,be,pe.image[k])}}}_(A)&&A.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ye.__version=Z.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function xe(z,A,P,ue,Z,ye){let te=s.convert(P.format,P.colorSpace),q=s.convert(P.type),ie=w(P.internalFormat,te,q,P.normalized,P.colorSpace),ce=r.get(A),Be=r.get(P);if(Be.__renderTarget=A,!ce.__hasExternalTextures){let H=Math.max(1,A.width>>ye),ne=Math.max(1,A.height>>ye);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?i.texImage3D(Z,ye,ie,H,ne,A.depth,0,te,q,null):i.texImage2D(Z,ye,ie,H,ne,0,te,q,null)}i.bindFramebuffer(e.FRAMEBUFFER,z),_e(A)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,Z,Be.__webglTexture,0,we(A)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ue,Z,Be.__webglTexture,ye),i.bindFramebuffer(e.FRAMEBUFFER,null)}function st(z,A,P){if(e.bindRenderbuffer(e.RENDERBUFFER,z),A.depthBuffer){let ue=A.depthTexture,Z=ue&&ue.isDepthTexture?ue.type:null,ye=M(A.stencilBuffer,Z),te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(A)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(A),ye,A.width,A.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(A),ye,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,ye,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,z)}else{let ue=A.textures;for(let Z=0;Z<ue.length;Z++){let ye=ue[Z],te=s.convert(ye.format,ye.colorSpace),q=s.convert(ye.type),ie=w(ye.internalFormat,te,q,ye.normalized,ye.colorSpace);_e(A)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(A),ie,A.width,A.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(A),ie,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,ie,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(z,A,P){let ue=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=r.get(A.depthTexture);Z.__renderTarget=A;let ye=ue?A.depthTexture.image[0]:A.depthTexture.image;Z.__webglTexture&&ye.width===A.width&&ye.height===A.height||(ye.width=A.width,ye.height=A.height,A.depthTexture.needsUpdate=!0),ue?K(A.depthTexture,0):X(A.depthTexture,0);let te=Z.__webglTexture,q=we(A),ie=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,ce=A.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(A.depthTexture.format===1026)_e(A)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ie,te,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,ce,ie,te,0);else if(A.depthTexture.format===1027)_e(A)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ie,te,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,ce,ie,te,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(z){let A=r.get(z),P=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){let ue=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){let Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",Z)};ue.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=ue}if(z.depthTexture&&!A.__autoAllocateDepthBuffer)if(P)for(let ue=0;ue<6;ue++)se(A.__webglFramebuffer[ue],z,ue);else z.texture.mipmaps.length>0?se(A.__webglFramebuffer[0],z,0):se(A.__webglFramebuffer,z,0);else if(P){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=e.createRenderbuffer(),st(A.__webglDepthbuffer[ue],z,!1);else{let Z=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,ye)}}else if(z.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),st(A.__webglDepthbuffer,z,!1);else{let ue=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,Z)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function we(z){return Math.min(a.maxSamples,z.samples)}function _e(z){let A=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(z){let A=o.render.frame;h.get(z)!==A&&(h.set(z,A),z.update())}function ke(z,A){let P=z.colorSpace,ue=z.format,Z=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||P!=="srgb-linear"&&P!==""&&(ut.getTransfer(P)==="srgb"?(ue!==1023||Z!==1009)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",P)),A}function et(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(d.width=z.naturalWidth||z.width,d.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(d.width=z.displayWidth,d.height=z.displayHeight):(d.width=z.width,d.height=z.height),d}this.allocateTextureUnit=function(){let z=j;return z>=a.maxTextures&&$e("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,z},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(z){j=z},this.setTexture2D=X,this.setTexture2DArray=function(z,A){let P=r.get(z);z.isRenderTargetTexture===!1&&z.version>0&&P.__version!==z.version?Se(P,z,A):(z.isExternalTexture&&(P.__webglTexture=z.sourceTexture?z.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+A))},this.setTexture3D=function(z,A){let P=r.get(z);z.isRenderTargetTexture===!1&&z.version>0&&P.__version!==z.version?Se(P,z,A):i.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+A)},this.setTextureCube=K,this.rebindTextures=function(z,A,P){let ue=r.get(z);A!==void 0&&xe(ue.__webglFramebuffer,z,z.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&fe(z)},this.setupRenderTarget=function(z){let A=z.texture,P=r.get(z),ue=r.get(A);z.addEventListener("dispose",N),E(z);let Z=z.textures,ye=z.isWebGLCubeRenderTarget===!0,te=Z.length>1;if(te||(ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture()),ue.__version=A.version,o.memory.textures++),ye){P.__webglFramebuffer=[];for(let q=0;q<6;q++)if(A.mipmaps.length>0){P.__webglFramebuffer[q]=[];for(let ie=0;ie<A.mipmaps.length;ie++)P.__webglFramebuffer[q][ie]=e.createFramebuffer()}else P.__webglFramebuffer[q]=e.createFramebuffer()}else{if(A.mipmaps.length>0){P.__webglFramebuffer=[];for(let q=0;q<A.mipmaps.length;q++)P.__webglFramebuffer[q]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(te)for(let q=0,ie=Z.length;q<ie;q++){let ce=r.get(Z[q]);ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture(),o.memory.textures++)}if(z.samples>0&&_e(z)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let q=0;q<Z.length;q++){let ie=Z[q];P.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[q]);let ce=s.convert(ie.format,ie.colorSpace),Be=s.convert(ie.type),H=w(ie.internalFormat,ce,Be,ie.normalized,ie.colorSpace,z.isXRRenderTarget===!0),ne=we(z);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,H,z.width,z.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,P.__webglColorRenderbuffer[q])}e.bindRenderbuffer(e.RENDERBUFFER,null),z.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),st(P.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ye){i.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),ae(e.TEXTURE_CUBE_MAP,A);for(let q=0;q<6;q++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)xe(P.__webglFramebuffer[q][ie],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,ie);else xe(P.__webglFramebuffer[q],z,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);_(A)?y(e.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(te){for(let q=0,ie=Z.length;q<ie;q++){let ce=Z[q],Be=r.get(ce),H=e.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(H=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(H,Be.__webglTexture),ae(H,ce),xe(P.__webglFramebuffer,z,ce,e.COLOR_ATTACHMENT0+q,H,0),_(ce)&&y(H)}i.unbindTexture()}else{let q=e.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(q=z.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(q,ue.__webglTexture),ae(q,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)xe(P.__webglFramebuffer[ie],z,A,e.COLOR_ATTACHMENT0,q,ie);else xe(P.__webglFramebuffer,z,A,e.COLOR_ATTACHMENT0,q,0);_(A)?y(q):A.mipmaps.length>0&&e.texParameteri(q,e.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}z.depthBuffer&&fe(z)},this.updateRenderTargetMipmap=function(z){let A=z.textures;for(let P=0,ue=A.length;P<ue;P++){let Z=A[P];if(_(Z)&&Z.mipmapsAutoUpdate===!0){let ye=S(z),te=r.get(Z).__webglTexture;i.bindTexture(ye,te),y(ye),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(z){if(z.samples>0){if(_e(z)===!1){let A=z.textures,P=z.width,ue=z.height,Z=e.COLOR_BUFFER_BIT,ye=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.get(z),q=A.length>1;if(q)for(let ie=0;ie<A.length;ie++)i.bindFramebuffer(e.FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ie=0;ie<A.length;ie++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let ce=r.get(A[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ce,0)}e.blitFramebuffer(0,0,P,ue,0,0,P,ue,Z,e.NEAREST),l===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+ie),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&de.push(ye),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let ie=0;ie<A.length;ie++){i.bindFramebuffer(e.FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let ce=r.get(A[ie]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ce,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let A=z.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e,this.dispose=function(){for(let z of f){let A=z.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):F(A))}f.clear(),u.clear()}}function r0(e,t){function i(r,a=""){let s,o=ut.getTransfer(a);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(o==="srgb")if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===36196||r===37492)return o==="srgb"?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===37496)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return s.COMPRESSED_R11_EAC;if(r===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return s.COMPRESSED_RG11_EAC;if(r===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===37808)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===36492)return o==="srgb"?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:i}}var a0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s0=`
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

}`,n0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:a0,fragmentShader:s0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends tr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",n=1,l=null,d=null,h=null,u=null,p=null,c=null,f=typeof XRWebGLBinding<"u",v=new n0,m={},g=t.getContextAttributes(),x=null,_=null,y=[],S=[],w=new le,M=null,b=null,E=new ni;E.viewport=new bt;let R=new ni;R.viewport=new bt;let T=[E,R],N=new kp,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=y[W];return J===void 0&&(J=new gn,y[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=y[W];return J===void 0&&(J=new gn,y[W]=J),J.getGripSpace()},this.getHand=function(W){let J=y[W];return J===void 0&&(J=new gn,y[W]=J),J.getHandSpace()};function U(W){let J=S.indexOf(W.inputSource);if(J===-1)return;let ae=y[J];ae!==void 0&&(ae.update(W.inputSource,W.frame,l||s),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",L);for(let W=0;W<y.length;W++){let J=S[W];J!==null&&(S[W]=null,y[W].disconnect(J))}F=null,I=null,v.reset();for(let W in m)delete m[W];if(e.setRenderTarget(x),p=null,u=null,h=null,r=null,_=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),b!==null){let W=b.camera;W.fov=b.fov,W.zoom=b.zoom,W.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u===null?p:u},this.getBinding=function(){return h===null&&f&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return c},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",G),r.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ae=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=g.stencil?ja:da,ae=g.stencil?rn:Qi);let he={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(he),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ei(u.textureWidth,u.textureHeight,{format:Tr,type:Ui,depthTexture:new Hr(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ei(p.framebufferWidth,p.framebufferHeight,{format:Tr,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(n),l=null,s=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(W){for(let J=0;J<W.removed.length;J++){let ae=W.removed[J],ve=S.indexOf(ae);ve>=0&&(S[ve]=null,y[ve].disconnect(ae))}for(let J=0;J<W.added.length;J++){let ae=W.added[J],ve=S.indexOf(ae);if(ve===-1){for(let ee=0;ee<y.length;ee++)if(ee>=S.length){S.push(ae),ve=ee;break}else if(S[ee]===null){S[ee]=ae,ve=ee;break}if(ve===-1)break}let he=y[ve];he&&he.connect(ae)}}function j(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let J=W.near,ae=W.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),N.near=R.near=E.near=J,N.far=R.far=E.far=ae,(F!==N.near||I!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,I=N.far),N.layers.mask=W.layers.mask|6,E.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let ve=W.parent,he=N.cameras;j(N,ve);for(let ee=0;ee<he.length;ee++)j(he[ee],ve);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&W.isPerspectiveCamera&&(b={camera:W,fov:W.fov,zoom:W.zoom}),B(W,N,ve)};function B(W,J,ae){ae===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ar*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(u!==null||p!==null)return n},this.setFoveation=function(W){n=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(W){return m[W]};let X=null;function K(W,J){if(d=J.getViewerPose(l||s),c=J,d!==null){let ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ve=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,ve=!0);for(let ee=0;ee<ae.length;ee++){let Se=ae[ee],We=null;if(p!==null)We=p.getViewport(Se);else{let st=h.getViewSubImage(u,Se);We=st.viewport,ee===0&&(e.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(_))}let xe=T[ee];xe===void 0&&(xe=new ni,xe.layers.enable(ee),xe.viewport=new bt,T[ee]=xe),xe.matrix.fromArray(Se.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Se.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(We.x,We.y,We.width,We.height),ee===0&&(N.matrix.copy(xe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ve===!0&&N.cameras.push(xe)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){h=i.getBinding();let ee=h.getDepthInformation(ae[0]);ee&&ee.isValid&&ee.texture&&v.init(ee,r.renderState)}if(he&&he.includes("camera-access")&&f){e.state.unbindTexture(),h=i.getBinding();for(let ee=0;ee<ae.length;ee++){let Se=ae[ee].camera;if(Se){let We=m[Se];We||(We=new Cl,m[Se]=We);let xe=h.getCameraImage(Se);We.sourceTexture=xe}}}}for(let ae=0;ae<y.length;ae++){let ve=S[ae],he=y[ae];ve!==null&&he!==void 0&&he.update(ve,J,l||s)}X&&X(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),c=null}let re=new lh;re.setAnimationLoop(K),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},l0=new Qe,kh=new it;kh.set(-1,0,0,0,1,0,0,0,1);function h0(e,t){function i(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function r(m,g){g.color.getRGB(m.fogColor.value,$l(e)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function a(m,g,x,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),p(m,g),g.isMeshPhysicalMaterial&&c(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&n(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?d(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,i(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===1&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,i(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===1&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,i(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,i(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(l0.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform))}function n(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,i(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function c(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function d0(e,t,i,r){let a={},s={};function o(x,_){let y=_.program;r.uniformBlockBinding(x,y,a[x.id])}function n(x,_){let y=a[x.id];y===void 0&&(f(x),y=l(x),a[x.id]=y,x.addEventListener("dispose",m));let S=_.program;r.updateUBOMapping(x,S);let w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function l(x){let _=e.createBuffer(),y=x.__size,S=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,y,S),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function d(x){let _=a[x.id],y=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,M=y.length;w<M;w++){let b=y[w];if(Array.isArray(b))for(let E=0,R=b.length;E<R;E++)h(b[E],w,E,S);else h(b,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(x,_,y,S){if(p(x,_,y,S)===!0){let w=x.__offset,M=x.value;if(Array.isArray(M)){let b=0;for(let E=0;E<M.length;E++){let R=M[E],T=v(R,!0);u(R,x.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function p(x,_,y,S){let w=x.value,M=_+"_"+y;if(Array.isArray(w)){S[M]===void 0&&(S[M]=[]);let b=S[M],E=!1;for(let R=0;R<w.length;R++)c(w[R],b,R)===!0&&(E=!0);return E}return c(w,S,M)}function c(x,_,y){if(_[y]===void 0)return _[y]=typeof x=="number"||typeof x=="boolean"?x:ArrayBuffer.isView(x)?x.slice():x.clone(),!0;{let S=_[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function f(x){let _=x.uniforms,y=0;for(let w=0,M=_.length;w<M;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,R=b.length;E<R;E++){let T=b[E],N=Array.isArray(T.value)?T.value:[T.value],F=Array.isArray(_[w])||Array.isArray(T.value),I=y;for(let U=0,G=N.length;U<G;U++){let L=v(N[U],F),j=y%16,B=j%L.boundary,X=j+B;y+=B,X!==0&&16-X<L.storage&&(y+=16-X),U===0&&(I=y),y+=L.storage}T.__data=new(T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array)((y-I)/Float32Array.BYTES_PER_ELEMENT),T.__offset=I}}let S=y%16;return S>0&&(y+=16-S),x.__size=y,x.__cache={},this}function v(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let _=x.target;_.removeEventListener("dispose",m),e.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function g(){for(let x in a)e.deleteBuffer(a[x]);a={},s={}}return{bind:o,update:n,dispose:g}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function c0(){return Ti===null&&(Ti=new ms(u0,16,16,Ya,li),Ti.name="DFG_LUT",Ti.minFilter=Jt,Ti.magFilter=Jt,Ti.wrapS=mi,Ti.wrapT=mi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var p0=class{constructor(e={}){let{canvas:t=qu(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ui}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=s;let f=p,v=new Set([Fo,Oo,Uo]),m=new Set([Ui,Qi,Io,rn,No,Do]),g=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},y=null,S=null,w=[],M=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,T=null,N=null,F=null,I=null;this._outputColorSpace=kt;let U=0,G=0,L=null,j=-1,B=null,X=new bt,K=new bt,re=null,W=new Ue(0),J=0,ae=t.width,ve=t.height,he=1,ee=null,Se=null,We=new bt(0,0,ae,ve),xe=new bt(0,0,ae,ve),st=!1,se=new Ma,fe=new Nc,de=!1,we=!1,_e=new Qe,qe=new O,ke=new bt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function A(){return L===null?he:1}let P=i;function ue(C,V){return t.getContext(C,V)}let Z,ye,te,q,ie,ce,Be,H,ne,oe,be,Pe,Le,me,Te,Ne,De,k,ge,pe,Ie,Ve,ze;try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:n,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",_t,!1),P===null){let V="webgl2";if(P=ue(V,C),P===null)throw ue(V)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",_t,!1),Ke("WebGLRenderer: "+C.message),C}function tt(){Z=new gf(P),Z.init(),Ie=new r0(P,Z),ye=new sf(P,Z,e,Ie),te=new t0(P,Z),ye.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),N=P.createFramebuffer(),F=P.createFramebuffer(),I=P.createFramebuffer(),q=new _f(P),ie=new Hm,ce=new i0(P,Z,te,ie,ye,Ie,q),Be=new mf(E),H=new Qp(P),Ve=new rf(P,H),ne=new vf(P,H,q,Ve),oe=new Mf(P,ne,H,Ve,q),k=new yf(P,ye,ce),Te=new nf(ie),be=new Bm(E,Be,Z,ye,Ve,Te),Pe=new h0(E,ie),Le=new Vm,me=new $m(Z),De=new tf(E,Be,te,oe,c,n),Ne=new e0(E,oe,ye),ze=new d0(P,q,ye,te),ge=new af(P,Z,q),pe=new xf(P,Z,q),q.programs=be.programs,E.capabilities=ye,E.extensions=Z,E.properties=ie,E.renderLists=Le,E.shadowMap=Ne,E.state=te,E.info=q}f!==1009&&(b=new bf(f,t.width,t.height,o,r,a));let Ye=new o0(E,P);this.xr=Ye,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(C){C!==void 0&&(he=C,this.setSize(ae,ve,!1))},this.getSize=function(C){return C.set(ae,ve)},this.setSize=function(C,V,Q=!0){Ye.isPresenting?$e("WebGLRenderer: Can't change size while VR device is presenting."):(ae=C,ve=V,t.width=Math.floor(C*he),t.height=Math.floor(V*he),Q===!0&&(t.style.width=C+"px",t.style.height=V+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,V))},this.getDrawingBufferSize=function(C){return C.set(ae*he,ve*he).floor()},this.setDrawingBufferSize=function(C,V,Q){ae=C,ve=V,he=Q,t.width=Math.floor(C*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(f===1009)Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(C||[])}},this.getCurrentViewport=function(C){return C.copy(X)},this.getViewport=function(C){return C.copy(We)},this.setViewport=function(C,V,Q,$){C.isVector4?We.set(C.x,C.y,C.z,C.w):We.set(C,V,Q,$),te.viewport(X.copy(We).multiplyScalar(A()).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,V,Q,$){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,V,Q,$),te.scissor(K.copy(xe).multiplyScalar(A()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(C){te.setScissorTest(st=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){Se=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Q=!0){let $=0;if(C){let Y=!1;if(L!==null){let Me=L.texture.format;Y=v.has(Me)}if(Y){let Me=L.texture.type,Re=m.has(Me),Ae=De.getClearColor(),Oe=De.getClearAlpha(),je=Ae.r,dt=Ae.g,ct=Ae.b;Re?(g[0]=je,g[1]=dt,g[2]=ct,g[3]=Oe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=je,x[1]=dt,x[2]=ct,x[3]=Oe,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}V&&($|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",_t,!1),De.dispose(),Le.dispose(),me.dispose(),ce.dispose(),ie.dispose(),Be.dispose(),oe.dispose(),ne.dispose(),Ve.dispose(),ze.dispose(),be.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",So),Ye.removeEventListener("sessionend",bo),Zi.stop()};function Mt(C){C.preventDefault(),Wo("WebGLRenderer: Context Lost."),R=!0}function rt(){Wo("WebGLRenderer: Context Restored."),R=!1;let C=q.autoReset,V=Ne.enabled,Q=Ne.autoUpdate,$=Ne.needsUpdate,Y=Ne.type;tt(),q.autoReset=C,Ne.enabled=V,Ne.autoUpdate=Q,Ne.needsUpdate=$,Ne.type=Y}function _t(C){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let V=C.target;V.removeEventListener("dispose",Rt),Wa(V)}function Wa(C){Gd(C),ie.remove(C)}function Gd(C){let V=ie.get(C).programs;V!==void 0&&(V.forEach(function(Q){be.releaseProgram(Q)}),C.isShaderMaterial&&be.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Q,$,Y,Me){V===null&&(V=et);let Re=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ae=Xd(C,V,Q,$,Y);te.setMaterial($,Re);let Oe=Q.index,je=1;if($.wireframe===!0){if(Oe=ne.getWireframeAttribute(Q),Oe===void 0)return;je=2}let dt=Q.drawRange,ct=Q.attributes.position,He=dt.start*je,vt=(dt.start+dt.count)*je;Me!==null&&(He=Math.max(He,Me.start*je),vt=Math.min(vt,(Me.start+Me.count)*je)),Oe===null?ct!=null&&(He=Math.max(He,0),vt=Math.min(vt,ct.count)):(He=Math.max(He,0),vt=Math.min(vt,Oe.count));let Ct=vt-He;if(Ct<0||Ct===1/0)return;Ve.setup(Y,$,Ae,Q,Oe);let yt,ft=ge;if(Oe!==null&&(yt=H.get(Oe),ft=pe,ft.setIndex(yt)),Y.isMesh)$.wireframe===!0?(te.setLineWidth($.wireframeLinewidth*A()),ft.setMode(P.LINES)):ft.setMode(P.TRIANGLES);else if(Y.isLine){let Ht=$.linewidth;Ht===void 0&&(Ht=1),te.setLineWidth(Ht*A()),Y.isLineSegments?ft.setMode(P.LINES):Y.isLineLoop?ft.setMode(P.LINE_LOOP):ft.setMode(P.LINE_STRIP)}else Y.isPoints?ft.setMode(P.POINTS):Y.isSprite&&ft.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ht=Y._multiDrawStarts,Xe=Y._multiDrawCounts,ri=Y._multiDrawCount,yi=Oe?H.get(Oe).bytesPerElement:1,Ki=ie.get($).currentProgram.getUniforms();for(let Gt=0;Gt<ri;Gt++)Ki.setValue(P,"_gl_DrawID",Gt),ft.render(Ht[Gt]/yi,Xe[Gt])}else if(Y.isInstancedMesh)ft.renderInstances(He,Ct,Y.count);else if(Q.isInstancedBufferGeometry){let Ht=Q._maxInstanceCount===void 0?1/0:Q._maxInstanceCount,Xe=Math.min(Q.instanceCount,Ht);ft.renderInstances(He,Ct,Xe)}else ft.render(He,Ct)};function Mo(C,V,Q,$){T!==null&&C.isNodeMaterial&&T.setObject($,C),de===!0&&Te.setState(C,Q,!1),C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=1,C.needsUpdate=!0,la(C,V,$),C.side=0,C.needsUpdate=!0,la(C,V,$),C.side=2):la(C,V,$)}this.compile=function(C,V,Q=null){Q===null&&(Q=C),T!==null&&T.renderStart(C,V,Q),S=me.get(Q),S.init(V),M.push(S),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),C!==Q&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),T!==null&&T.updateLights(S.state.lightsArray),we=this.localClippingEnabled,de=Te.init(this.clippingPlanes,we),de===!0&&Te.setGlobalState(this.clippingPlanes,V),T!==null&&Ne.render(S.state.shadowsArray,Q,V);let $=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Ae=Me[Re];Mo(Ae,Q,V,Y),$.add(Ae)}else Mo(Me,Q,V,Y),$.add(Me)}),S=M.pop(),T!==null&&T.renderEnd(),$},this.compileAsync=function(C,V,Q=null){let $=this.compile(C,V,Q);return new Promise(Y=>{function Me(){$.forEach(function(Re){let Ae=ie.get(Re).currentProgram;(Ae===void 0||Ae.isReady())&&$.delete(Re)}),$.size===0?Y(C):setTimeout(Me,10)}Z.get("KHR_parallel_shader_compile")===null?setTimeout(Me,10):Me()})};let Qs=null;function Vd(C){Qs&&Qs(C)}function So(){Zi.stop()}function bo(){Zi.start()}let Zi=new lh;Zi.setAnimationLoop(Vd),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(C){Qs=C,Ye.setAnimationLoop(C),C===null?Zi.stop():Zi.start()},Ye.addEventListener("sessionstart",So),Ye.addEventListener("sessionend",bo),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;T!==null&&T.renderStart(C,V);let Q=Ye.enabled===!0&&Ye.isPresenting===!0,$=b!==null&&(L===null||Q)&&b.begin(E,L);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(V),V=Ye.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,L),S=me.get(C,M.length),S.init(V),S.state.textureUnits=ce.getTextureUnits(),M.push(S),_e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?fe.setFromArrayCamera(V):se.setFromProjectionMatrix(_e,er,V.reversedDepth),we=this.localClippingEnabled,de=Te.init(this.clippingPlanes,we),y=Le.get(C,w.length),y.init(),w.push(y),this.info.render.frame++,Ye.enabled===!0&&Ye.isPresenting===!0){let Me=E.xr.getDepthSensingMesh();Me!==null&&en(Me,V,-1/0,E.sortObjects)}en(C,V,0,E.sortObjects),y.finish(),T!==null&&T.updateLights(S.state.lightsArray),E.sortObjects===!0&&y.sort(ee,Se),z=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,z&&De.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),de===!0&&Te.beginShadows();let Y=S.state.shadowsArray;if(Ne.render(Y,C,V),de===!0&&Te.endShadows(),($&&b.hasRenderPass())===!1){let Me=y.opaque,Re=y.transmissive;if(S.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(Re.length>0)for(let Oe=0,je=Ae.length;Oe<je;Oe++)To(Me,Re,C,Ae[Oe]);z&&De.render(C);for(let Oe=0,je=Ae.length;Oe<je;Oe++){let dt=Ae[Oe];wo(y,C,dt,dt.viewport)}}else Re.length>0&&To(Me,Re,C,V),z&&De.render(C),wo(y,C,V)}L!==null&&G===0&&(ce.updateMultisampleRenderTarget(L),ce.updateRenderTargetMipmap(L)),$&&b.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),Ve.resetDefaultState(),j=-1,B=null,M.pop(),M.length>0?(S=M[M.length-1],ce.setTextureUnits(S.state.textureUnits),de===!0&&Te.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,w.pop(),y=w.length>0?w[w.length-1]:null,T!==null&&T.renderEnd()};function en(C,V,Q,$){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Me=V.isArrayCamera?fe:se;if(!C.frustumCulled||C.intersectsFrustum(Me)){$&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let Re=oe.update(C),Ae=C.material;Ae.visible&&y.push(C,Re,Ae,Q,ke.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Me=V.isArrayCamera?fe:se;if(!C.frustumCulled||C.intersectsFrustum(Me)){let Re=oe.update(C),Ae=C.material;if($&&(C.boundingSphere===void 0?(Re.boundingSphere===null&&Re.computeBoundingSphere(),ke.copy(Re.boundingSphere.center)):(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(Ae)){let Oe=Re.groups;for(let je=0,dt=Oe.length;je<dt;je++){let ct=Oe[je],He=Ae[ct.materialIndex];He&&He.visible&&y.push(C,Re,He,Q,ke.z,ct,V)}}else Ae.visible&&y.push(C,Re,Ae,Q,ke.z,null,V)}}}let Y=C.children;for(let Me=0,Re=Y.length;Me<Re;Me++)en(Y[Me],V,Q,$)}function wo(C,V,Q,$){let{opaque:Y,transmissive:Me,transparent:Re}=C;S.setupLightsView(Q),de===!0&&Te.setGlobalState(E.clippingPlanes,Q),$&&te.viewport(X.copy($)),Y.length>0&&Xa(Y,V,Q),Me.length>0&&Xa(Me,V,Q),Re.length>0&&Xa(Re,V,Q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function To(C,V,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let ct=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:ct?li:Ui,minFilter:wr,samples:Math.max(4,ye.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Y=S.state.transmissionRenderTarget[$.id],Me=$.viewport||X;Y.setSize(Me.z*E.transmissionResolutionScale,Me.w*E.transmissionResolutionScale);let Re=E.getRenderTarget(),Ae=E.getActiveCubeFace(),Oe=E.getActiveMipmapLevel();E.setRenderTarget(Y),E.getClearColor(W),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),z&&De.render(Q);let je=E.toneMapping;E.toneMapping=0;let dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),de===!0&&Te.setGlobalState(E.clippingPlanes,$),Xa(C,Q,$),ce.updateMultisampleRenderTarget(Y),ce.updateRenderTargetMipmap(Y),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let He=0,vt=V.length;He<vt;He++){let{object:Ct,geometry:yt,material:ft,group:Ht}=V[He];if(ft.side===2&&Ct.layers.test($.layers)){let Xe=ft.side;ft.side=1,ft.needsUpdate=!0,Eo(Ct,Q,$,yt,ft,Ht),ft.side=Xe,ft.needsUpdate=!0,ct=!0}}ct===!0&&(ce.updateMultisampleRenderTarget(Y),ce.updateRenderTargetMipmap(Y))}E.setRenderTarget(Re,Ae,Oe),E.setClearColor(W,J),dt!==void 0&&($.viewport=dt),E.toneMapping=je}function Xa(C,V,Q){let $=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Me=C.length;Y<Me;Y++){let Re=C[Y],{object:Ae,geometry:Oe,group:je}=Re,dt=Re.material;dt.allowOverride===!0&&$!==null&&(dt=$),Ae.layers.test(Q.layers)&&Eo(Ae,V,Q,Oe,dt,je)}}function Eo(C,V,Q,$,Y,Me){T!==null&&Y.isNodeMaterial&&T.setObject(C,Y),C.onBeforeRender(E,V,Q,$,Y,Me),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(E,V,Q,$,C,Me),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,E.renderBufferDirect(Q,V,$,Y,C,Me),Y.side=0,Y.needsUpdate=!0,E.renderBufferDirect(Q,V,$,Y,C,Me),Y.side=2):E.renderBufferDirect(Q,V,$,Y,C,Me),C.onAfterRender(E,V,Q,$,Y,Me)}function Ao(C){let V=0;for(let Q of C)Q.texture!==null&&V++;return V}function la(C,V,Q){V.isScene!==!0&&(V=et);let $=ie.get(C),Y=S.state.lights,Me=S.state.shadowsArray,Re=Y.state.version,Ae=be.getParameters(C,Y.state,Me,V,Q,S.state.lightProbeGridArray),Oe=be.getProgramCacheKey(Ae),je=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let dt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=Be.get(C.envMap||$.environment,dt),$.envMapRotation=$.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",Rt),je=new Map,$.programs=je,$.programVariants=new Map);let ct=je.get(Oe);if(ct!==void 0){if($.currentProgram===ct&&$.lightsStateVersion===Re)return Co(C,Ae),ct}else Ae.uniforms=be.getUniforms(C),T!==null&&C.isNodeMaterial&&T.build(C,Q,Ae),C.onBeforeCompile(Ae,E),ct=be.acquireProgram(Ae,Oe),je.set(Oe,ct),$.uniforms=Ae.uniforms;let He=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=Te.uniform),Co(C,Ae),$.needsLights=jd(C),$.lightsStateVersion=Re,$.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.sunLights.value=Y.state.sun,He.sunLightShadows.value=Y.state.sunShadow,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.sunShadowMatrix.value=Y.state.sunShadowMatrix,He.sunShadowCascade.value=Y.state.sunShadowCascade,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Ao(S.state.lightProbeGridArray),$.currentProgram=ct,$.uniformsList=null,ct}function Wd(C,V,Q,$,Y){let Me=ie.get(C),Re=Me.currentProgram.id+","+$+","+Y,Ae=Me.programVariants.get(Re);return Ae===void 0?(Ae=la(C,V,Q),Me.programVariants.set(Re,Ae)):(Me.currentProgram=Ae,Me.uniformsList=null,Me.outputColorSpace=$,Me.toneMapping=Y),Ae}function Ro(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Ds.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Co(C,V){let Q=ie.get(C);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Xd(C,V,Q,$,Y){V.isScene!==!0&&(V=et),ce.resetTextureUnits();let Me=V.fog,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Ae=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ut.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,je=Be.get($.envMap||Re,Oe),dt=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ct=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!Q.morphAttributes.position,vt=!!Q.morphAttributes.normal,Ct=!!Q.morphAttributes.color,yt=0;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yt=E.toneMapping);let ft=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ht=ft===void 0?0:ft.length,Xe=ie.get($),ri=S.state.lights;if(de===!0&&(we===!0||C!==B)){let St=C===B&&$.id===j;Te.setState($,C,St)}let yi=!1,Ki=!1;$.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==ri.state.version||Y.isBatchedMesh&&Xe.batching===!1||!Y.isBatchedMesh&&Xe.batching===!0||Y.isBatchedMesh&&Xe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Xe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Xe.instancing===!1||!Y.isInstancedMesh&&Xe.instancing===!0||Y.isSkinnedMesh&&Xe.skinning===!1||!Y.isSkinnedMesh&&Xe.skinning===!0||Y.isInstancedMesh&&Xe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xe.instancingMorph===!1&&Y.morphTexture!==null?yi=!0:Xe.envMap===je?$.fog===!0&&Xe.fog!==Me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Te.numPlanes||Xe.numIntersection!==Te.numIntersection)?yi=!0:Xe.vertexAlphas===dt&&Xe.vertexTangents===ct&&Xe.morphTargets===He&&Xe.morphNormals===vt&&Xe.morphColors===Ct&&Xe.morphTargetsCount===Ht&&Xe.numLightProbeGrids===Ao(S.state.lightProbeGridArray)?(Xe.outputColorSpace!==Ae||Xe.toneMapping!==yt)&&(Ki=!0):yi=!0:yi=!0:(yi=!0,Xe.__version=$.version);let Gt=Xe.currentProgram;(yi===!0||Ki===!0)&&(Gt=Ki===!0?Wd($,V,Y,Ae,yt):la($,V,Y),T&&$.isNodeMaterial&&T.onUpdateProgram($,Gt,Xe));let qa=!1,zi=!1,Ji=!1,pt=Gt.getUniforms(),Ft=Xe.uniforms;if(te.useProgram(Gt.program)&&(qa=!0,zi=!0,Ji=!0),$.id!==j&&(j=$.id,zi=!0),qa||B!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",C.projectionMatrix),pt.setValue(P,"viewMatrix",C.matrixWorldInverse);let St=pt.map.cameraPosition;St!==void 0&&St.setValue(P,qe.setFromMatrixPosition(C.matrixWorld)),ye.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,zi=!0,Ji=!0)}if(Xe.needsLights&&(ri.state.sunShadowMap.length>0&&pt.setValue(P,"sunShadowMap",ri.state.sunShadowMap,ce),ri.state.directionalShadowMap.length>0&&pt.setValue(P,"directionalShadowMap",ri.state.directionalShadowMap,ce),ri.state.spotShadowMap.length>0&&pt.setValue(P,"spotShadowMap",ri.state.spotShadowMap,ce),ri.state.pointShadowMap.length>0&&pt.setValue(P,"pointShadowMap",ri.state.pointShadowMap,ce)),Y.isSkinnedMesh){pt.setOptional(P,Y,"bindMatrix"),pt.setOptional(P,Y,"bindMatrixInverse");let St=Y.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),pt.setValue(P,"boneTexture",St.boneTexture,ce))}Y.isBatchedMesh&&(pt.setOptional(P,Y,"batchingTexture"),pt.setValue(P,"batchingTexture",Y._matricesTexture,ce),pt.setOptional(P,Y,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",Y._indirectTexture,ce),pt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",Y._colorsTexture,ce));let fi=Q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&k.update(Y,Q,Gt),(zi||Xe.receiveShadow!==Y.receiveShadow)&&(Xe.receiveShadow=Y.receiveShadow,pt.setValue(P,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(Ft.envMapIntensity.value=V.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=c0()),zi){if(pt.setValue(P,"toneMappingExposure",E.toneMappingExposure),Xe.needsLights&&qd(Ft,Ji),Me&&$.fog===!0&&Pe.refreshFogUniforms(Ft,Me),Pe.refreshMaterialUniforms(Ft,$,he,ve,S.state.transmissionRenderTarget[C.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let St=_,Yt=0;for(let Ri of S.state.lightProbeGridArray)Ri.texture!==null&&(St.textures[Yt]=Ri.texture,St.min[Yt]=Ri.boundingBox.min,St.max[Yt]=Ri.boundingBox.max,St.resolution[Yt]=Ri.resolution,Yt++);for(let Ri in St)St[Ri].length=Yt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution}Ds.upload(P,Ro(Xe),Ft,ce)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ds.upload(P,Ro(Xe),Ft,ce),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pt.setValue(P,"center",Y.center),pt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(P,"normalMatrix",Y.normalMatrix),pt.setValue(P,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let St=$.uniformsGroups;for(let Yt=0,Ri=St.length;Yt<Ri;Yt++){let Lo=St[Yt];ze.update(Lo,Gt),ze.bind(Lo,Gt)}}return Gt}function qd(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function jd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,V,Q){let $=ie.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ie.get(C.texture).__webglTexture=V,ie.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Q=ie.get(C);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,Q=0){L=C,U=V,G=Q;let $=null,Y=!1,Me=!1;if(C){let Re=ie.get(C);if(Re.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(P.FRAMEBUFFER,Re.__webglFramebuffer),X.copy(C.viewport),K.copy(C.scissor),re=C.scissorTest,te.viewport(X),te.scissor(K),te.setScissorTest(re),j=-1;return}if(Re.__webglFramebuffer===void 0)ce.setupRenderTarget(C);else if(Re.__hasExternalTextures)ce.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(Re.__boundDepthTexture!==je){if(je!==null&&ie.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Oe=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?($=Array.isArray(Oe[V])?Oe[V][Q]:Oe[V],Y=!0):$=C.samples>0&&ce.useMultisampledRTT(C)===!1?ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[Q]:Oe,X.copy(C.viewport),K.copy(C.scissor),re=C.scissorTest}else X.copy(We).multiplyScalar(he).floor(),K.copy(xe).multiplyScalar(he).floor(),re=st;if(Q!==0&&($=N),te.bindFramebuffer(P.FRAMEBUFFER,$)&&te.drawBuffers(C,$),te.viewport(X),te.scissor(K),te.setScissorTest(re),Y){let Re=ie.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,Q)}else if(Me){let Re=V;for(let Ae=0;Ae<C.textures.length;Ae++){let Oe=ie.get(C.textures[Ae]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ae,Oe.__webglTexture,Q,Re)}}else if(C!==null&&Q!==0){let Re=ie.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Re.__webglTexture,Q)}j=-1};function Po(C){let V=ie.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=ye.textureFormatReadable(C.format),V.__typeReadable=ye.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,Q,$,Y,Me,Re,Ae=0){if(!(C&&C.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){te.bindFramebuffer(P.FRAMEBUFFER,Oe);try{let je=C.textures[Ae],dt=je.format,ct=je.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae);let He=Po(je);if(He.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-$&&Q>=0&&Q<=C.height-Y&&P.readPixels(V,Q,$,Y,Ie.convert(dt),Ie.convert(ct),Me)}finally{let je=L===null?null:ie.get(L).__webglFramebuffer;te.bindFramebuffer(P.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,V,Q,$,Y,Me,Re,Ae=0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){if(V>=0&&V<=C.width-$&&Q>=0&&Q<=C.height-Y){te.bindFramebuffer(P.FRAMEBUFFER,Oe);let je=C.textures[Ae],dt=je.format,ct=je.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae);let He=Po(je);if(He.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.bufferData(P.PIXEL_PACK_BUFFER,Me.byteLength,P.STREAM_READ),P.readPixels(V,Q,$,Y,Ie.convert(dt),Ie.convert(ct),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Ct=L===null?null:ie.get(L).__webglFramebuffer;te.bindFramebuffer(P.FRAMEBUFFER,Ct);let yt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ju(P,yt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Me),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(vt),P.deleteSync(yt),Me}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,Q=0){let $=2**-Q,Y=Math.floor(C.image.width*$),Me=Math.floor(C.image.height*$),Re=V===null?0:V.x,Ae=V===null?0:V.y;ce.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,Re,Ae,Y,Me),te.unbindTexture()},this.copyTextureToTexture=function(C,V,Q=null,$=null,Y=0,Me=0){let Re,Ae,Oe,je,dt,ct,He,vt,Ct,yt=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(Q!==null)Re=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Oe=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,dt=Q.min.y,ct=Q.isBox3?Q.min.z:0;else{let pt=2**-Y;Re=Math.floor(yt.width*pt),Ae=Math.floor(yt.height*pt),Oe=C.isDataArrayTexture?yt.depth:C.isData3DTexture?Math.floor(yt.depth*pt):1,je=0,dt=0,ct=0}$===null?(He=0,vt=0,Ct=0):(He=$.x,vt=$.y,Ct=$.z);let ft=Ie.convert(V.format),Ht=Ie.convert(V.type),Xe;V.isData3DTexture?(ce.setTexture3D(V,0),Xe=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ce.setTexture2DArray(V,0),Xe=P.TEXTURE_2D_ARRAY):(ce.setTexture2D(V,0),Xe=P.TEXTURE_2D),te.activeTexture(P.TEXTURE0),te.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),te.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),te.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let ri=te.getParameter(P.UNPACK_ROW_LENGTH),yi=te.getParameter(P.UNPACK_IMAGE_HEIGHT),Ki=te.getParameter(P.UNPACK_SKIP_PIXELS),Gt=te.getParameter(P.UNPACK_SKIP_ROWS),qa=te.getParameter(P.UNPACK_SKIP_IMAGES);te.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),te.pixelStorei(P.UNPACK_SKIP_PIXELS,je),te.pixelStorei(P.UNPACK_SKIP_ROWS,dt),te.pixelStorei(P.UNPACK_SKIP_IMAGES,ct);let zi=C.isDataArrayTexture||C.isData3DTexture,Ji=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let pt=ie.get(C),Ft=ie.get(V),fi=ie.get(pt.__renderTarget),St=ie.get(Ft.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,fi.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Yt=0;Yt<Oe;Yt++)zi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ie.get(C).__webglTexture,Y,ct+Yt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ie.get(V).__webglTexture,Me,Ct+Yt)),P.blitFramebuffer(je,dt,je+Re,dt+Ae,He,vt,He+Re,vt+Ae,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||ie.has(C)){let pt=ie.get(C),Ft=ie.get(V);te.bindFramebuffer(P.READ_FRAMEBUFFER,F),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,I);for(let fi=0;fi<Oe;fi++)zi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ct+fi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,Y),Ji?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Me,Ct+fi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Me),Y===0?Ji?P.copyTexSubImage3D(Xe,Me,He,vt,Ct+fi,je,dt,Re,Ae):P.copyTexSubImage2D(Xe,Me,He,vt,je,dt,Re,Ae):P.blitFramebuffer(je,dt,je+Re,dt+Ae,He,vt,He+Re,vt+Ae,P.COLOR_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ji?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Xe,Me,He,vt,Ct,Re,Ae,Oe,ft,Ht,yt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Xe,Me,He,vt,Ct,Re,Ae,Oe,ft,yt.data):P.texSubImage3D(Xe,Me,He,vt,Ct,Re,Ae,Oe,ft,Ht,yt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Me,He,vt,Re,Ae,ft,Ht,yt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Me,He,vt,yt.width,yt.height,ft,yt.data):P.texSubImage2D(P.TEXTURE_2D,Me,He,vt,Re,Ae,ft,Ht,yt);te.pixelStorei(P.UNPACK_ROW_LENGTH,ri),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yi),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Ki),te.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),te.pixelStorei(P.UNPACK_SKIP_IMAGES,qa),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&P.generateMipmap(Xe),te.unbindTexture()},this.initRenderTarget=function(C){ie.get(C).__webglFramebuffer===void 0&&ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ce.setTextureCube(C,0):C.isData3DTexture?ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ce.setTexture2DArray(C,0):ce.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){U=0,G=0,L=null,te.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}},Us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Zr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f0=new jn(-1,1,1,-1,0,1),m0=new class extends wt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},to=class{constructor(e){this._mesh=new Ze(m0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},g0=class extends Zr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new Xt({name:e.name===void 0?"unspecified":e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new to(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Bh=class extends Zr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},v0=class extends Zr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},x0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new le);this._width=i.width,this._height=i.height,t=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new g0(Us),this.copyPass.material.blending=0,this.timer=new Bp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bh!==void 0&&(s instanceof Bh?i=!0:s instanceof v0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},_0=class extends Zr{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}},y0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},io=class _o extends Zr{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t===void 0?new le(256,256):new le(t.x,t.y),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(s,o,{type:li,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ei(s,o,{type:li,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new ei(s,o,{type:li,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}let n=y0;this.highPassUniforms=cr.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cr.clone(Us.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new kr,this._fsQuad=new to(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(r,a),this.renderTargetsVertical[s].setSize(r,a),this.separableBlurMaterials[s].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let o=0;o<t;o++)i.push(.39894*Math.exp(-.5*o*o/(r*r))/r);let a=[],s=[];for(let o=1;o<t;o+=2){let n=i[o],l=o+1<t?i[o+1]:0,d=n+l;a.push((o*n+(o+1)*l)/d),s.push(d)}return new Xt({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Xt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};io.BlurDirectionX=new le(1,0),io.BlurDirectionY=new le(0,1);var Os={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},M0=class extends Zr{constructor(){super(),this.isOutputPass=!0,this.uniforms=cr.clone(Os.uniforms),this.material=new Zl({name:Os.name,uniforms:this.uniforms,vertexShader:Os.vertexShader,fragmentShader:Os.fragmentShader}),this._fsQuad=new to(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)==="srgb"&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},S0=class{constructor(e=1/60,t=5){D(this,"step");D(this,"maxSteps");D(this,"acc",0);this.step=e,this.maxSteps=t}advance(e,t){let i=Math.min(Math.max(e,0),.25);this.acc+=i;let r=0;for(;this.acc>=this.step&&r<this.maxSteps;)t(this.step),this.acc-=this.step,r++;let a=0;return this.acc>=this.step&&(a=Math.floor(this.acc/this.step),this.acc%=this.step),{steps:r,alpha:this.acc/this.step,dropped:a}}},Hh={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"sprint",ShiftRight:"sprint",Space:"jump",KeyE:"interact",KeyF:"interact",KeyC:"camera",KeyH:"horn",KeyL:"lights",KeyZ:"indL",KeyX:"indR",KeyV:"hazard",KeyM:"map",Escape:"pause",KeyP:"pause",KeyK:"photo",KeyR:"gearUp",KeyQ:"gearDown",KeyG:"gearbox",KeyI:"engine",F1:"help"},b0=class{constructor(){D(this,"held",new Set);D(this,"pressedQ",new Set);D(this,"joy",{x:0,y:0,active:!1});D(this,"look",{dx:0,dy:0});D(this,"wheel",0);D(this,"enabled",!0)}press(e){this.enabled&&(this.held.has(e)||this.pressedQ.add(e),this.held.add(e))}release(e){this.held.delete(e)}consume(e){let t=this.pressedQ.has(e);return this.pressedQ.delete(e),t}isHeld(e){return this.held.has(e)}axisX(){let e=+!!this.held.has("right")-!!this.held.has("left");return Math.max(-1,Math.min(1,e+this.joy.x))}axisY(){let e=+!!this.held.has("forward")-!!this.held.has("back");return Math.max(-1,Math.min(1,e+this.joy.y))}takeLook(){let e={...this.look};return this.look.dx=0,this.look.dy=0,e}takeWheel(){let e=this.wheel;return this.wheel=0,e}clearAll(){this.held.clear(),this.pressedQ.clear(),this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.look.dx=0,this.look.dy=0,this.wheel=0}clearEdges(){this.pressedQ.clear()}};function w0(e,t,i){let r=[],a=(u,p,c,f)=>{u.addEventListener(p,c,f),r.push(()=>u.removeEventListener(p,c,f))};a(window,"keydown",u=>{let p=Hh[u.code];p&&(u.target instanceof HTMLInputElement||u.target instanceof HTMLSelectElement||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F1"].includes(u.code)&&u.preventDefault(),u.repeat||(e.press(p),i.onAnyGesture())))}),a(window,"keyup",u=>{let p=Hh[u.code];p&&e.release(p)});let s=!1,o=0,n=0,l=-1;a(t,"pointerdown",u=>{if(u.pointerType!=="touch"){i.onAnyGesture(),s=!0,l=u.pointerId,o=u.clientX,n=u.clientY;try{t.setPointerCapture(u.pointerId)}catch{}}}),a(t,"pointermove",u=>{if(u.pointerType==="touch")return;let p=document.pointerLockElement===t;if(!s&&!p)return;let c=p?u.movementX:u.clientX-o,f=p?u.movementY:u.clientY-n;o=u.clientX,n=u.clientY;let v=i.sensitivity()*.0019;e.look.dx+=c*v,e.look.dy+=f*v*(i.invertY()?-1:1)});let d=u=>{u.pointerId===l&&(s=!1,l=-1)};a(t,"pointerup",d),a(t,"pointercancel",d),a(t,"lostpointercapture",d),a(t,"wheel",u=>{u.preventDefault(),e.wheel+=Math.sign(u.deltaY)},{passive:!1}),a(t,"contextmenu",u=>u.preventDefault());let h=()=>{e.clearAll(),s=!1,l=-1};a(window,"blur",h),a(document,"visibilitychange",h),a(window,"orientationchange",h),a(window,"resize",()=>e.joy.active||h());for(let u of["gesturestart","gesturechange","gestureend"])a(document,u,p=>p.preventDefault(),{passive:!1});return a(t,"dblclick",u=>u.preventDefault()),()=>r.forEach(u=>u())}var Ua={lat:40.1497,lon:-8.8668},Gh=111132,Vh=111320*Math.cos(Ua.lat*Math.PI/180);function Wh(e,t){return{x:(t-Ua.lon)*Vh,z:-(e-Ua.lat)*Gh}}function T0(e,t){return{lat:Ua.lat-t/Gh,lon:Ua.lon+e/Vh}}var Lt=(e,t,i)=>e<t?t:e>i?i:e,ro=(e,t,i)=>e+(t-e)*i,Xi=(e,t,i)=>{let r=Lt((i-e)/(t-e),0,1);return r*r*(3-2*r)};function pr(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Xh(e,t,i,r){return e+pr(t-e)*(1-Math.exp(-i*r))}function ao(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function ui(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function qt(e,t){let i=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function fr(e,t){let i=Math.floor(e),r=Math.floor(t),a=e-i,s=t-r,o=a*a*(3-2*a),n=s*s*(3-2*s),l=qt(i,r),d=qt(i+1,r),h=qt(i,r+1),u=qt(i+1,r+1);return ro(ro(l,d,o),ro(h,u,o),n)*2-1}function Fs(e,t,i,r,a,s){let o=a-i,n=s-r,l=o*o+n*n,d=l>0?((e-i)*o+(t-r)*n)/l:0;d=Lt(d,0,1);let h=i+o*d,u=r+n*d;return{d:Math.hypot(e-h,t-u),t:d}}function ks(e,t,i){let r=!1;for(let a=0,s=i.length-1;a<i.length;s=a++){let o=i[a],n=i[s];o.z>t!=n.z>t&&e<(n.x-o.x)*(t-o.z)/(n.z-o.z)+o.x&&(r=!r)}return r}function E0(e,t){if(e.length<2)return e.slice();let i=[];for(let n=0;n<e.length-1;n++){let l=e[Math.max(0,n-1)],d=e[n],h=e[n+1],u=e[Math.min(e.length-1,n+2)],p=Math.hypot(h.x-d.x,h.z-d.z),c=Math.max(1,Math.ceil(p/(t*.5)));for(let f=0;f<c;f++){let v=f/c,m=v*v,g=m*v,x=(_,y,S,w)=>.5*(2*y+(-_+S)*v+(2*_-5*y+4*S-w)*m+(-_+3*y-3*S+w)*g);i.push({x:x(l.x,d.x,h.x,u.x),z:x(l.z,d.z,h.z,u.z)})}}i.push({...e[e.length-1]});let r=[i[0]],a=0;for(let n=1;n<i.length;n++)a+=Math.hypot(i[n].x-i[n-1].x,i[n].z-i[n-1].z),a>=t&&(r.push(i[n]),a=0);let s=i[i.length-1],o=r[r.length-1];return Math.hypot(s.x-o.x,s.z-o.z)>t*.3?r.push(s):r[r.length-1]=s,r}var oi=[{id:"relogio",ref:"relogio",name:"Torre do Rel\xF3gio",radius:35,reward:30,desc:"Torre modernista de cerca de 23 m na Avenida 25 de Abril, junto \xE0 Praia do Rel\xF3gio.",fallback:[40.1494,-8.8668]},{id:"forte",ref:"forte",name:"Forte de Santa Catarina",radius:45,reward:30,desc:"Fortaleza abaluartada que defendia a foz do Mondego; farolim desde 1886.",fallback:[40.1481,-8.8663]},{id:"claridade",ref:"claridade",name:"Praia da Claridade",radius:160,reward:20,desc:"Areal urbano muito largo, entre o Rel\xF3gio e Buarcos.",fallback:[40.1646,-8.8723]},{id:"casino",ref:"casino",name:"Casino e Bairro Novo",radius:50,reward:25,desc:"O casino hist\xF3rico no cora\xE7\xE3o do Bairro Novo, a zona de veraneio da Belle \xC9poque.",fallback:[40.1501,-8.8633]},{id:"sotto",ref:"sotto",name:"Pal\xE1cio Sotto Mayor",radius:45,reward:25,desc:"Palacete do in\xEDcio do s\xE9culo XX com jardins, perto da marginal.",fallback:[40.159,-8.8633]},{id:"museu",ref:"museu",name:"Museu Municipal Santos Rocha",radius:45,reward:25,desc:"Museu de arqueologia e etnografia junto ao Parque das Abadias.",fallback:[40.1526,-8.8606]},{id:"abadias",ref:"abadias",name:"Parque das Abadias",radius:90,reward:20,desc:"Grande parque verde no centro da cidade.",fallback:[40.1528,-8.862]},{id:"mercado",ref:"mercado",name:"Mercado Municipal",radius:40,reward:20,desc:"O mercado da Baixa, perto da C\xE2mara Municipal.",fallback:[40.1489,-8.8619]},{id:"buarcos",ref:"buarcos",name:"Fortaleza de Buarcos",radius:60,reward:30,desc:"Muralha da antiga vila piscat\xF3ria de Buarcos.",fallback:[40.1647,-8.8791]},{id:"museu_mar",ref:"museu_mar",name:"N\xFAcleo Museol\xF3gico do Mar",radius:45,reward:25,desc:"Mem\xF3ria da pesca e da vida mar\xEDtima em Buarcos.",fallback:[40.1653,-8.8765]},{id:"estacao",ref:"estacao",name:"Esta\xE7\xE3o Ferrovi\xE1ria",radius:50,reward:20,desc:"Terminal da Linha do Oeste e do Ramal da Figueira da Foz.",fallback:[40.1484,-8.8481]},{id:"ponte",ref:"ponte",name:"Ponte Edgar Cardoso",radius:120,reward:40,desc:"Ponte atirantada de 1421 m sobre o Mondego, com v\xE3o central de 225 m.",fallback:[40.1453,-8.842]},{id:"cabedelo",ref:"cabedelo",name:"Praia do Cabedelo",radius:130,reward:25,desc:"Praia de surf na margem sul da foz do Mondego.",fallback:[40.1395,-8.8628]},{id:"gala",ref:"gala",name:"Cova-Gala",radius:140,reward:25,desc:"Povoa\xE7\xE3o piscat\xF3ria e praias a sul do Mondego.",fallback:[40.1195,-8.8649]},{id:"sal",ref:"sal",name:"N\xFAcleo Museol\xF3gico do Sal",radius:80,reward:35,desc:"Salinas da Ilha da Morraceira, no estu\xE1rio do Mondego.",fallback:[40.112,-8.833]},{id:"chamine",ref:"chamine",name:"Chamin\xE9 de Buarcos",radius:60,reward:25,desc:"Antiga chamin\xE9 industrial na encosta do Cabo Mondego.",fallback:[40.1734,-8.8942]},{id:"miradouro",ref:"miradouro",name:"Miradouro do Cabo Mondego",radius:70,reward:40,desc:"Vista sobre a ba\xEDa de Buarcos e a cidade.",fallback:[40.1793,-8.9045]},{id:"farol",ref:"farol",name:"Farol do Cabo Mondego",radius:60,reward:50,desc:"Farol no extremo do promont\xF3rio do Cabo Mondego.",fallback:[40.1909,-8.9049]},{id:"bandeira",ref:"bandeira",name:"Miradouro da Bandeira",radius:70,reward:50,desc:"Miradouro da Serra da Boa Viagem.",fallback:[40.2024,-8.8799]},{id:"murtinheira",ref:"murtinheira",name:"Praia da Murtinheira",radius:120,reward:45,desc:"Praia selvagem sob as arribas, a norte da serra.",fallback:[40.2072,-8.8976]},{id:"quiaios",ref:"quiaios",name:"Praia de Quiaios",radius:140,reward:45,desc:"Praia extensa a norte da Serra da Boa Viagem.",fallback:[40.2199,-8.8899]}].map(e=>({...e,pos:Wh(e.fallback[0],e.fallback[1])})),qi=[{id:"cafe-mar-largo",name:"Caf\xE9 Mar Largo",kind:"cafe",pos:{x:0,z:0},heading:0,anchor:"relogio",offset:[-40,-60]},{id:"stand-atlantico",name:"Stand Atl\xE2ntico (ve\xEDculos)",kind:"stand",pos:{x:0,z:0},heading:0,anchor:"estacao",offset:[-180,-90]},{id:"entregas",name:"Central de Entregas Foz",kind:"entregas",pos:{x:0,z:0},heading:0,anchor:"mercado",offset:[200,40]}],mr={pos:{x:0,z:0},heading:0},qh=[{name:"Figueira da Foz, Buarcos, Cabedelo, Cova-Gala, Morraceira",estado:"Fase 2 \xB7 dados reais (edif\xEDcios, estradas, relevo)"},{name:"Serra da Boa Viagem, Cabo Mondego, Quiaios",estado:"Fase 2 \xB7 dados reais; vegeta\xE7\xE3o procedimental"},{name:"Coimbra, Aveiro, Leiria, Viseu",estado:"Planeado (fase 4)"},{name:"Lisboa, Porto",estado:"Planeado (fase 4)"},{name:"Madrid (aeroporto cenogr\xE1fico)",estado:"Planeado (fase 4, prioridade)"},{name:"Salamanca, Barcelona, Sevilha",estado:"Planeado (fase 4)"}],Tt={minX:-5600,maxX:5600,minZ:-11184,maxZ:5200};function A0(e){for(let t of oi){let i=e.refs[t.ref];t.pos=i?{x:i[0],z:i[1]}:Wh(t.fallback[0],t.fallback[1])}}var R0={sand:["a",0],forest:["a",1],grass:["a",2],pond:["b",0],scrub:["b",1],paved:["b",2],farm:["c",0],rock:["c",1],wet:["c",2]};function C0(e,t){let i=new DataView(e),r=String.fromCharCode(i.getUint8(0),i.getUint8(1),i.getUint8(2),i.getUint8(3)),a=t==="FOWH"&&r==="FOWD";if(r!==t&&!a)throw Error(`formato inv\xE1lido (${r} \u2260 ${t})`);let s=i.getUint32(4,!0),o=i.getUint32(8,!0),n=i.getFloat32(12,!0),l=i.getFloat32(16,!0),d=i.getFloat32(20,!0),h=i.getFloat32(24,!0),u=s*o;if(e.byteLength<28+u*2)throw Error("ficheiro truncado");let p=new Float32Array(u);if(a){let f=new Uint8Array(e,28,u*2),v=0;for(let m=0;m<o;m++){let g=0;for(let x=0;x<s;x++){let _=m*s+x,y=(f[_]<<8|f[u+_])-32768;g=x===0?v+=y:g+y,p[_]=g*h}}return{nx:s,nz:o,x0:n,z0:l,step:d,data:p}}let c=new Int16Array(e.slice(28,28+u*2));for(let f=0;f<u;f++)p[f]=c[f]*h;return{nx:s,nz:o,x0:n,z0:l,step:d,data:p}}function P0(e,t,i,r,a=4){let s=Math.ceil(e.w/a),o=Math.ceil(e.h/a),n=s*o,l=new Uint8Array(n);for(let m=0;m<o;m++)for(let g=0;g<s;g++)l[m*s+g]=+(e.data[Math.min(e.h-1,m*a)*e.w+Math.min(e.w-1,g*a)]>127);let d=r*a,h=d,u=d*Math.SQRT2,p=m=>{let g=new Float32Array(n);for(let x=0;x<n;x++)g[x]=l[x]===m?0:1e9;for(let x=0;x<o;x++)for(let _=0;_<s;_++){let y=x*s+_,S=g[y];_>0&&(S=Math.min(S,g[y-1]+h)),x>0&&(S=Math.min(S,g[y-s]+h),_>0&&(S=Math.min(S,g[y-s-1]+u)),_<s-1&&(S=Math.min(S,g[y-s+1]+u))),g[y]=S}for(let x=o-1;x>=0;x--)for(let _=s-1;_>=0;_--){let y=x*s+_,S=g[y];_<s-1&&(S=Math.min(S,g[y+1]+h)),x<o-1&&(S=Math.min(S,g[y+s]+h),_<s-1&&(S=Math.min(S,g[y+s+1]+u)),_>0&&(S=Math.min(S,g[y+s-1]+u))),g[y]=S}return g},c=p(1),f=p(0),v=new Float32Array(n);for(let m=0;m<n;m++)v[m]=l[m]?-f[m]:c[m];return{nx:s,nz:o,x0:t,z0:i,step:d,data:v}}function jh(e,t,i){let r=(t-e.x0)/e.step,a=(i-e.z0)/e.step;r<0?r=0:r>e.nx-1.0001&&(r=e.nx-1.0001),a<0?a=0:a>e.nz-1.0001&&(a=e.nz-1.0001);let s=r|0,o=a|0,n=r-s,l=a-o,d=e.data,h=o*e.nx+s,u=d[h]+(d[h+1]-d[h])*n;return u+(d[h+e.nx]+(d[h+e.nx+1]-d[h+e.nx])*n-u)*l}function L0(e){let t=new DataView(e);if(String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3))!=="FOWB")throw Error("formato de edif\xEDcios inv\xE1lido");let i=t.getUint32(8,!0),r=Array(i),a=12;for(let s=0;s<i;s++){let o=t.getInt32(a,!0)/10,n=t.getInt32(a+4,!0)/10,l=t.getUint8(a+8),d=t.getUint8(a+9),h=t.getUint8(a+10),u=t.getUint8(a+11),p=t.getUint8(a+12),c=t.getUint8(a+13)/10,f=t.getInt16(a+14,!0),v=t.getUint16(a+16,!0)/10,m=t.getUint16(a+18,!0)/10,g=t.getInt16(a+20,!0)/1e4,x=t.getUint8(a+22);a+=23;let _=[];for(let y=0;y<x;y++){let S=t.getUint16(a,!0);a+=2;let w=Array(S);for(let M=0;M<S;M++)w[M]={x:o+t.getInt16(a,!0)/10,z:n+t.getInt16(a+2,!0)/10},a+=4;_.push(w)}r[s]={cx:o,cz:n,floors:l,style:d,roof:h,flags:u,front:p,floorH:c,name:f,hw:v,hd:m,angle:g,rings:_}}if(a!==e.byteLength)throw Error(`edif\xEDcios: ${e.byteLength-a} bytes por ler`);return r}function xt(e,t,i,r){let a=Math.min(e.w-1,Math.max(0,Math.floor((t-e.x0)/e.step))),s=Math.min(e.h-1,Math.max(0,Math.floor((i-e.z0)/e.step))),[o,n]=R0[r];return e[o][(s*e.w+a)*4+n]/255}function Yh(e,t,i){let r=e.height,a=Math.min(e.sea.w-1,Math.max(0,Math.round((t-r.x0)/r.step))),s=Math.min(e.sea.h-1,Math.max(0,Math.round((i-r.z0)/r.step)));return e.sea.data[s*e.sea.w+a]}function so(e){if(e.channels===4)return e.data;let t=new Uint8Array(e.w*e.h*4);for(let i=0,r=e.w*e.h;i<r;i++){for(let a=0;a<e.channels&&a<3;a++)t[i*4+a]=e.data[i*e.channels+a];t[i*4+3]=255}return t}var Bs=null;function I0(e){Bs=e}function jt(){if(!Bs)throw Error("dados do mundo ainda n\xE3o carregados");return Bs}function N0(){return Bs!==null}async function $h(e){if(typeof DecompressionStream>"u")return null;let t=new Uint8Array(e),i=new DataView(e);if(t[0]!==137||t[1]!==80)return null;let r=8,a=0,s=0,o=0,n=[];for(;r+8<=t.length;){let p=i.getUint32(r),c=String.fromCharCode(t[r+4],t[r+5],t[r+6],t[r+7]);if(c==="IHDR"){a=i.getUint32(r+8),s=i.getUint32(r+12);let f=t[r+17];if(o=f===0?1:f===2?3:f===4?2:f===6?4:0,t[r+16]!==8||!o||t[r+20]!==0)return null}else if(c==="IDAT")n.push(t.subarray(r+8,r+8+p));else if(c==="IEND")break;r+=12+p}if(!a||!s||!n.length)return null;let l=new Blob(n).stream().pipeThrough(new DecompressionStream("deflate")),d=new Uint8Array(await new Response(l).arrayBuffer()),h=a*o;if(d.length<(h+1)*s)return null;let u=new Uint8Array(h*s);for(let p=0;p<s;p++){let c=d[p*(h+1)],f=p*(h+1)+1,v=p*h,m=v-h;for(let g=0;g<h;g++){let x=g>=o?u[v+g-o]:0,_=p>0?u[m+g]:0,y=g>=o&&p>0?u[m+g-o]:0,S=d[f+g];if(c===1)S+=x;else if(c===2)S+=_;else if(c===3)S+=x+_>>1;else if(c===4){let w=x+_-y,M=Math.abs(w-x),b=Math.abs(w-_),E=Math.abs(w-y);S+=M<=b&&M<=E?x:b<=E?_:y}u[v+g]=S&255}}return{w:a,h:s,data:u,channels:o}}async function Zh(e){let t=await $h(e);return t&&t.channels===1?t:null}async function no(e,t){let i;try{i=await Zh(await e.bin(`${t}.png`))}catch{i=null}let r=i?{w:i.w,h:i.h,data:i.data,channels:1}:await e.image(`${t}.png`),a=r.w*r.h,s=r.channels,o=new Uint8Array(a);for(let l=0;l<a;l++)o[l]=r.data[l*s];let n=o[0]|o[1]<<8|o[2]<<16|o[3]<<24;if(n<0||n>o.length-4)throw Error(`${t}: comprimento inv\xE1lido no PNG`);return o.slice(4,4+n).buffer}async function oo(e,t){return JSON.parse(new TextDecoder().decode(await no(e,t)))}function D0(e,t={}){let i=async a=>{if(t.delay&&await new Promise(o=>setTimeout(o,t.delay)),t.fail&&Math.random()<t.fail)throw Error(`falha simulada ao obter ${a}`);let s=await fetch(e+a);if(!s.ok)throw Error(`${a}: HTTP ${s.status}`);return s},r=async a=>{let s;for(let o=0;o<5;o++)try{return await a()}catch(n){s=n,await new Promise(l=>setTimeout(l,200*2**o))}throw s};return{bin:a=>r(async()=>(await i(a)).arrayBuffer()),json:a=>r(async()=>(await i(a)).json()),image:a=>r(async()=>{let s=await(await i(a)).arrayBuffer();try{let u=await $h(s);if(u)return u}catch{}let o=new Blob([s],{type:"image/png"}),n=await createImageBitmap(o,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),l=document.createElement("canvas");l.width=n.width,l.height=n.height;let d=l.getContext("2d",{willReadFrequently:!0});d.drawImage(n,0,0);let h=d.getImageData(0,0,n.width,n.height).data;return n.close(),{w:l.width,h:l.height,data:h,channels:4}})}}async function z0(e,t=()=>{}){t(0,"metadados");let i=await e.json("meta.json");t(.1,"relevo");let r=C0(await no(e,"height.bin"),"FOWH");t(.35,"cobertura do solo");let[a,s,o,n]=await Promise.all([e.image("cover_a.png"),e.image("cover_b.png"),e.image("cover_c.png"),(async()=>{try{let x=await Zh(await e.bin("sea.png"));if(x)return{...x,channels:1}}catch{}return e.image("sea.png")})()]),l=new Uint8Array(n.w*n.h);for(let x=0;x<l.length;x++)l[x]=n.data[x*n.channels];let d=P0({w:n.w,h:n.h,data:l},r.x0,r.z0,r.step);t(.6,"estradas e edif\xEDcios");let[h,u,p,c,f,v]=await Promise.all([oo(e,"roads.json"),no(e,"buildings.bin"),e.json("building_names.json"),oo(e,"water.json"),oo(e,"infra.json"),e.json("places.json")]);t(.9,"a descodificar");let m=L0(u),g={w:a.w,h:a.h,step:i.cstep,x0:i.bounds[0],z0:i.bounds[1],a:so(a),b:so(s),c:so(o)};return{meta:i,height:r,coast:d,sea:{w:n.w,h:n.h,data:l},cover:g,roads:h,buildings:m,buildingNames:p,water:c,infra:f,places:v}}function lo(e,t){return jh(jt().coast,e,t)}function Kr(e,t,i){let r=jt(),a=jh(r.height,e,t);return i&&(i.h=a,i.sand=xt(r.cover,e,t,"sand"),i.rock=xt(r.cover,e,t,"rock"),i.coast=lo(e,t),i.river=Yh(r,e,t)===128?-10:999),a}function Kh(e,t){let i=Yh(jt(),e,t);return i>200?2:+(i>64)}var Ei=64,U0={motorway:"via",trunk:"via",primary:"avenida",secondary:"avenida",tertiary:"rua",residential:"rua",unclassified:"rua",living_street:"rua",service:"servico",track:"terra",pedestrian:"pedonal",footway:"pedonal",path:"pedonal",cycleway:"pedonal",steps:"pedonal",rail:"ferrovia"},O0={via:.035,avenida:.03,rua:.02,servico:.012,terra:.008,pedonal:.005,ferrovia:0},Jh=(e,t)=>`${Math.round(e*10)},${Math.round(t*10)}`,F0=class yo{constructor(t=jt().roads){D(this,"roads",[]);D(this,"nodes",new Map);D(this,"grid",new Map);D(this,"roundabouts",0);D(this,"crossFixes",0);let i=jt();t.roads.forEach((r,a)=>{let s=t.classes[r.c],o=U0[s]??"rua",n=[];for(let x=0;x<r.p.length;x+=2)n.push({x:r.p[x]/10,z:r.p[x+1]/10});if(n.length<2)return;let l=E0(n,o==="pedonal"?6:5),d=Math.hypot(n[0].x-n[n.length-1].x,n[0].z-n[n.length-1].z)<.5,h=!!(r.f&1),u=!!(r.f&2),p=r.n>=0?t.names[r.n]:"",c={id:`r${a}`,name:p,kind:o,cls:s,width:r.w,promSide:0,promenade:!1,oneway:s==="motorway"||s==="trunk"||!!(r.f&4)||d&&(o==="avenida"||o==="rua"),unpaved:!!(r.f&8),paving:!!(r.f&16)},f={idx:this.roads.length,lift:O0[o],def:c,pts:[],length:0,halfW:r.w/2,sidewalk:0,bridge:h,tunnel:u,drivable:o!=="pedonal"&&o!=="ferrovia",cars:o==="via"||o==="avenida"||o==="rua",a:Jh(n[0].x,n[0].z),b:Jh(n[n.length-1].x,n[n.length-1].z)};f.pts=this.profile(l,f),f.length=f.pts[f.pts.length-1].s;let v=f.pts[f.pts.length>>1],m=xt(i.cover,v.x,v.z,"paved")>.2,g=o==="rua"&&r.w<5.6;if(!m||g||o!=="avenida"&&o!=="rua"||h||s==="living_street"||(f.sidewalk=o==="avenida"?3:1.8),h&&o!=="pedonal"&&o!=="ferrovia"&&(f.sidewalk=1.4),f.sidewalk>0&&!h&&f.length>40){let x=0,_=0;for(let S=0;S<f.pts.length;S+=Math.max(1,f.pts.length>>3)){let w=f.pts[S],M=f.halfW+30;x+=xt(i.cover,w.x+w.tz*M,w.z-w.tx*M,"sand"),_+=xt(i.cover,w.x-w.tz*M,w.z+w.tx*M,"sand")}let y=Math.ceil(f.pts.length/Math.max(1,f.pts.length>>3));Math.max(x,_)/y>.55&&Math.abs(x-_)/y>.4&&(c.promenade=!0,c.promSide=x>_?-1:1)}this.roads.push(f)}),this.bridgeProfiles(),this.unifyNodes(),this.unifyCrossings(),this.markRoundabouts();for(let r of this.roads){for(let a of[r.a,r.b]){let s=this.nodes.get(a);s||this.nodes.set(a,s=[]),s.push(r)}for(let a=0;a<r.pts.length-1;a++){let s=r.pts[a],o=r.pts[a+1],n=r.halfW+r.sidewalk+(r.def.promenade?9:0)+14,l=Math.floor((Math.min(s.x,o.x)-n)/Ei),d=Math.floor((Math.max(s.x,o.x)+n)/Ei),h=Math.floor((Math.min(s.z,o.z)-n)/Ei),u=Math.floor((Math.max(s.z,o.z)+n)/Ei);for(let p=l;p<=d;p++)for(let c=h;c<=u;c++){let f=Oa(p,c),v=this.grid.get(f);v||this.grid.set(f,v=[]),v.push(r.idx,a)}}}}static turnOf(t){let i=t.pts,r=0,a=0,s=0;for(let o=1;o<i.length;o++){let n=Math.asin(Lt(i[o-1].tx*i[o].tz-i[o-1].tz*i[o].tx,-1,1));r+=n,n>.002?a+=n:n<-.002&&(s-=n)}return{turn:r,consistent:Math.min(a,s)<.15*Math.max(a,s)}}markRoundabouts(){let t=new Map;for(let a of this.roads){if(!a.drivable||a.def.kind==="pedonal"||a.def.kind==="terra"||a.length>260||a.bridge||a.tunnel)continue;let{turn:s,consistent:o}=yo.turnOf(a);o&&Math.abs(s)>.25&&Math.abs(s)/a.length>1/60&&t.set(a,s)}let i=new Map;for(let a of t.keys()){let s=i.get(a.a);s||i.set(a.a,s=[]),s.push(a)}let r=new Set;for(let[a,s]of t){if(r.has(a)||s>0)continue;let o=[a],n=s,l=a,d=!1;for(let u=0;u<14;u++){if(l.b===a.a){d=Math.abs(n)>4.6&&Math.abs(n)<8;break}let p=(i.get(l.b)??[]).filter(c=>!o.includes(c)&&Math.sign(t.get(c))===Math.sign(s));if(!p.length)break;l=p.reduce((c,f)=>Math.abs(t.get(c))/c.length>Math.abs(t.get(f))/f.length?c:f),o.push(l),n+=t.get(l)}let h=o.reduce((u,p)=>u+p.length,0);if(d&&h<2*Math.PI*70)for(let u of o)r.add(u)}for(let a of this.roads){if(!a.drivable||!/^rotunda\b/i.test(a.def.name)||a.length>260)continue;let{turn:s}=yo.turnOf(a);s<.3&&r.add(a)}for(let a of r)a.def.oneway=!0,a.def.roundabout=!0;this.roundabouts=r.size}profile(t,i){let r=t.map(n=>Kr(n.x,n.z)),a=i.def.kind==="pedonal"?2:5,s=r.map((n,l)=>{let d=0,h=0;for(let u=-a;u<=a;u++){let p=Lt(l+u,0,r.length-1);d+=r[p],h++}return Math.max(d/h,i.bridge?-99:.45)}),o=0;return t.map((n,l)=>{l>0&&(o+=Math.hypot(n.x-t[l-1].x,n.z-t[l-1].z));let d=t[Math.max(0,l-1)],h=t[Math.min(t.length-1,l+1)],u=Math.hypot(h.x-d.x,h.z-d.z)||1;return{x:n.x,z:n.z,y:s[l],s:o,tx:(h.x-d.x)/u,tz:(h.z-d.z)/u}})}unifyNodes(){let t=new Map;for(let i of this.roads)if(!(i.def.kind==="ferrovia"||i.pts.length<2||i.length<.5))for(let r of[0,1]){let a=r?i.b:i.a,s=t.get(a);s||t.set(a,s=[]),s.push({r:i,end:r})}for(let i of t.values()){if(i.length<2)continue;let r=l=>l.end?l.r.pts[l.r.pts.length-1].y:l.r.pts[0].y,a=i.filter(l=>l.r.bridge),s=i.filter(l=>l.r.drivable),o=a.length?a:s.length?s:i,n=o.reduce((l,d)=>l+r(d),0)/o.length;for(let l of i){if(l.r.bridge)continue;let d=n-r(l);if(Math.abs(d)<.01)continue;let h=l.r.length;for(let u of l.r.pts){let p=l.end?h-u.s:u.s;p<20&&(u.y+=d*(1-Xi(0,20,Math.min(p,h/2+.001)*(h<40?20/Math.max(1,h/2):1))))}}}}unifyCrossings(){let t=new Map,i=l=>!l.bridge&&!l.tunnel&&l.def.kind!=="ferrovia"&&l.def.kind!=="pedonal"&&l.pts.length>=2;for(let l of this.roads){if(!i(l))continue;let d=l.halfW+1;for(let h=0;h<l.pts.length-1;h++){let u=l.pts[h],p=l.pts[h+1];for(let c=Math.floor((Math.min(u.x,p.x)-d)/40);c<=Math.floor((Math.max(u.x,p.x)+d)/40);c++)for(let f=Math.floor((Math.min(u.z,p.z)-d)/40);f<=Math.floor((Math.max(u.z,p.z)+d)/40);f++){let v=Oa(c,f),m=t.get(v);m||t.set(v,m=[]),m.push([l,h])}}}let r=[],a=new Set;for(let l of t.values())for(let d=0;d<l.length;d++)for(let h=d+1;h<l.length;h++){let[u,p]=l[d],[c,f]=l[h];if(u===c&&Math.abs(p-f)<4)continue;let v=u.idx<c.idx||u===c&&p<f?`${u.idx}:${p}:${c.idx}:${f}`:`${c.idx}:${f}:${u.idx}:${p}`;if(a.has(v))continue;a.add(v);let m=u.pts[p],g=u.pts[p+1],x=c.pts[f],_=c.pts[f+1],y=1/0,S=0,w=0;for(let M=0;M<=4;M++){let b=M/4,E=Fs(m.x+(g.x-m.x)*b,m.z+(g.z-m.z)*b,x.x,x.z,_.x,_.z);E.d<y&&(y=E.d,S=b,w=E.t);let R=M/4,T=Fs(x.x+(_.x-x.x)*R,x.z+(_.z-x.z)*R,m.x,m.z,g.x,g.z);T.d<y&&(y=T.d,S=T.t,w=R)}y>u.halfW+c.halfW-.5||r.push({r:u,i:p,t:S,q:c,j:f,u:w})}let s=(l,d,h)=>l.pts[d].y+(l.pts[d+1].y-l.pts[d].y)*h,o=(l,d,h)=>l.pts[d].s+(l.pts[d+1].s-l.pts[d].s)*h,n=0;for(let l=0;l<4;l++){let d=new Map,h=(u,p,c)=>{let f=d.get(u);f||d.set(u,f={w:new Float64Array(u.pts.length),d:new Float64Array(u.pts.length)}),u.pts.forEach((v,m)=>{let g=Math.abs(v.s-p);if(g<20){let x=1-Xi(0,20,g);f.w[m]+=x,f.d[m]+=x*c}})};for(let u of r){let p=s(u.r,u.i,u.t),c=s(u.q,u.j,u.u)-p;Math.abs(c)<.05||Math.abs(c)>=3||(l===0&&n++,h(u.r,o(u.r,u.i,u.t),c/2),h(u.q,o(u.q,u.j,u.u),-c/2))}for(let[u,p]of d)u.pts.forEach((c,f)=>{p.w[f]>0&&(c.y+=p.d[f]/p.w[f]*Math.min(1,p.w[f]))})}this.crossFixes=n,this.unifyNodes()}bridgeProfiles(){var d;let t=this.roads.filter(h=>h.bridge&&h.pts.length>=2),i=new Map;for(let h of t)for(let u of[h.a,h.b]){let p=i.get(u);p||i.set(u,p=[]),p.push(h)}let r=new Set,a=[],s=(h,u)=>{let p=[],c=h,f=u;for(;c&&!r.has(c);){r.add(c);let v=c.b===f&&c.a!==f;p.push({road:c,rev:v});let m=v?c.a:c.b,g=i.get(m)??[];c=g.length===2?g.find(x=>!r.has(x)):void 0,f=m}a.push(p)};for(let h of t)for(let u of[h.a,h.b])!r.has(h)&&(((d=i.get(u))==null?void 0:d.length)??0)!==2&&s(h,u);for(let h of t)r.has(h)||s(h,h.a);let o=this.roads.filter(h=>!h.bridge&&!h.tunnel&&h.pts.length>=2).map(h=>{let u=1/0,p=-1/0,c=1/0,f=-1/0;for(let v of h.pts)u=Math.min(u,v.x),p=Math.max(p,v.x),c=Math.min(c,v.z),f=Math.max(f,v.z);return{r:h,x0:u,x1:p,z0:c,z1:f}}),n=h=>h.reduce((u,p)=>u+p.road.length,0);a.sort((h,u)=>n(u)-n(h));let l=new Map;for(let h of a){let u=[],p=0;for(let{road:L,rev:j}of h){let B=j?[...L.pts].reverse():L.pts;for(let X of B)u.length&&(p+=Math.hypot(X.x-u[u.length-1].p.x,X.z-u[u.length-1].p.z)),u.push({p:X,s:p})}let c=p,f=h[0].road.def.kind,v=f==="pedonal",m=f==="ferrovia"?.025:v?.18:.06,g=h[0].rev?h[0].road.b:h[0].road.a,x=h[h.length-1],_=x.rev?x.road.a:x.road.b,y=(L,j)=>l.get(L)??Math.max(.5,Kr(j.x,j.z)),S=y(g,u[0].p),w=y(_,u[u.length-1].p);if(c<1){for(let{p:L,s:j}of u)L.y=S+(w-S)*(c?j/c:0);l.set(g,S),l.set(_,w);continue}let M=new Set;for(let{road:L}of h)M.add(L.a),M.add(L.b);let b=1/0,E=-1/0,R=1/0,T=-1/0;for(let{p:L}of u)b=Math.min(b,L.x),E=Math.max(E,L.x),R=Math.min(R,L.z),T=Math.max(T,L.z);let N=o.filter(L=>L.x1>b-20&&L.x0<E+20&&L.z1>R-20&&L.z0<T+20&&!M.has(L.r.a)&&!M.has(L.r.b)),F=v?2.5:f==="ferrovia"?6:Math.min(22,5+c*.015),I=u.map(({p:L,s:j})=>{let B=Kr(L.x,L.z),X=B<.2?Math.max(F,B+1):B+(v?.6:.8);for(let K of N){if(L.x<K.x0-15||L.x>K.x1+15||L.z<K.z0-15||L.z>K.z1+15)continue;let re=K.r.pts;for(let W=0;W<re.length-1;W++){let J=re[W],ae=re[W+1],ve=ae.x-J.x,he=ae.z-J.z,ee=ve*ve+he*he||1,Se=Lt(((L.x-J.x)*ve+(L.z-J.z)*he)/ee,0,1);if(Math.hypot(L.x-J.x-ve*Se,L.z-J.z-he*Se)>K.r.halfW+1.5)continue;let We=K.r.def.kind==="ferrovia"?6:K.r.def.kind==="pedonal"?3:v?4.8:5.3;X=Math.max(X,J.y+(ae.y-J.y)*Se+We)}}return Math.min(X,S+m*j,w+m*(c-j))}),U=I.slice();U[0]=S,U[U.length-1]=w;for(let L=1;L<U.length;L++)U[L]=Math.max(U[L],U[L-1]-m*(u[L].s-u[L-1].s));for(let L=U.length-2;L>=0;L--)U[L]=Math.max(U[L],U[L+1]-m*(u[L+1].s-u[L].s));if(!v){let L=U.slice(),j=U.slice();for(let B=1;B<U.length;B++)L[B]=Math.max(L[B-1],U[B]);for(let B=U.length-2;B>=0;B--)j[B]=Math.max(j[B+1],U[B]);for(let B=1;B<U.length-1;B++)U[B]=Math.max(U[B],Math.min(L[B],j[B]))}let G=v?4:f==="ferrovia"?40:25;for(let L=0;L<2;L++){let j=U.slice(),B=0,X=0,K=0;for(let re=0;re<U.length;re++){for(;X<U.length&&u[X].s<=u[re].s+G;)K+=U[X++];for(;u[B].s<u[re].s-G;)K-=U[B++];j[re]=K/(X-B)}for(let re=1;re<U.length-1;re++){let W=Math.min(1,u[re].s/G,(c-u[re].s)/G);U[re]=Math.max(j[re]*W+U[re]*(1-W),I[re]-.3)}}for(let L=1;L<U.length;L++)U[L]=Math.max(U[L],U[L-1]-m*(u[L].s-u[L-1].s));for(let L=U.length-2;L>=0;L--)U[L]=Math.max(U[L],U[L+1]-m*(u[L+1].s-u[L].s));u.forEach(({p:L},j)=>{L.y=U[j]}),l.set(g,S),l.set(_,w)}}nearest(t,i,r=30,a=!0,s){let o=this.grid.get(Oa(Math.floor(t/Ei),Math.floor(i/Ei)));if(!o)return null;let n=null;for(let l=0;l<o.length;l+=2){let d=this.roads[o[l]],h=o[l+1];if(!a&&d.bridge||d.def.kind==="ferrovia"||s&&!s(d))continue;let u=d.pts[h],p=d.pts[h+1],c=Fs(t,i,u.x,u.z,p.x,p.z),f=c.d-d.halfW;if(!(f>r)&&(!n||f<n.d||Math.abs(f-n.d)<.05&&d.lift>n.road.lift)){let v=(p.x-u.x)*(i-u.z)-(p.z-u.z)*(t-u.x);n={road:d,seg:h,t:c.t,d:f,y:u.y+(p.y-u.y)*c.t,side:v>=0?1:-1,s:u.s+(p.s-u.s)*c.t}}}return n}topAt(t,i){let r=this.grid.get(Oa(Math.floor(t/Ei),Math.floor(i/Ei))),a=-1/0;if(!r)return a;for(let s=0;s<r.length;s+=2){let o=this.roads[r[s]],n=r[s+1];if(o.bridge||o.tunnel||o.def.kind==="ferrovia"||o.def.kind==="pedonal")continue;let l=o.pts[n],d=o.pts[n+1],h=d.x-l.x,u=d.z-l.z,p=h*h+u*u;if(p<1e-6)continue;let c=((t-l.x)*h+(i-l.z)*u)/p;c<-1e-4||c>1.0001||Math.hypot(t-l.x-h*c,i-l.z-u*c)>o.halfW||(a=Math.max(a,l.y+(d.y-l.y)*Lt(c,0,1)+.12+o.lift+o.idx%7*.0015))}return a}nearestAny(t,i,r=!1,a=s=>s.drivable){for(let s=0;s<60;s++){let o=null,n=1/0,l=Math.floor(t/Ei),d=Math.floor(i/Ei);for(let h=l-s;h<=l+s;h++)for(let u=d-s;u<=d+s;u++){if(Math.max(Math.abs(h-l),Math.abs(u-d))!==s)continue;let p=this.grid.get(Oa(h,u));if(p)for(let c=0;c<p.length;c+=2){let f=this.roads[p[c]];if(f.bridge&&!r||!a(f))continue;let v=f.pts[p[c+1]],m=Math.hypot(v.x-t,v.z-i);m<n&&(n=m,o={road:f,seg:p[c+1]})}}if(o)return o}return{road:this.roads.find(s=>a(s))??this.roads[0],seg:0}}findByName(t,i=()=>!0){return this.roads.filter(r=>r.def.name===t&&i(r))}ground(t,i){let r=Kr(t,i),a=this.nearest(t,i,14,!1,n=>n.def.kind!=="pedonal"||n.halfW>2);if(!a)return r;let s=a.road.def.promenade&&a.side===a.road.def.promSide?9:0,o=1-Xi(a.road.sidewalk+s+1.5,a.road.sidewalk+s+11,a.d);return r+(a.y-r)*o}surface(t,i,r){let a=this.nearest(t,i,1.5,!0,n=>n.bridge),s=this.ground(t,i);if(a&&a.d<a.road.sidewalk+.3&&a.y+.25>s+.05&&(r===void 0||a.y+.25<r+2)){let n=this.topAt(t,i);return n>a.y+.25&&n<a.y+1?n:a.y+.25}let o=this.nearest(t,i,12,!1,n=>n.def.kind!=="pedonal"||n.halfW>2)??this.nearest(t,i,12,!1);return o&&o.d<=0?Math.max(o.y+.12+o.road.lift,this.topAt(t,i)):o&&o.d<o.road.sidewalk+(o.road.def.promenade&&o.side===o.road.def.promSide?9:0)?Math.max(s,o.y)+.27:s}},Oa=(e,t)=>e+32768<<16|t+32768,k0=["torre","historico","moderno","piscatorio","rural","industrial","pedra","igreja"],ji=(e,t)=>`${Math.floor(e/400)}_${Math.floor(t/400)}`,B0={torre:[[.88,.87,.84],[.88,.84,.76],[.8,.82,.83],[.92,.86,.76],[.78,.74,.68],[.84,.8,.74]],historico:[[.98,.86,.55],[.95,.75,.68],[.75,.84,.92],[.97,.96,.92],[.8,.9,.78],[.96,.7,.45],[.92,.58,.52],[.99,.93,.78]],moderno:[[.93,.91,.87],[.86,.84,.81],[.96,.94,.89],[.8,.76,.72],[.9,.86,.78]],piscatorio:[[.93,.93,.91],[.9,.89,.86],[.95,.9,.8],[.84,.88,.92]],rural:[[.9,.89,.86],[.93,.85,.7],[.86,.85,.82],[.94,.88,.76],[.88,.8,.7],[.86,.88,.9],[.95,.82,.66]],industrial:[[.8,.82,.84],[.72,.74,.76],[.86,.85,.8],[.68,.72,.7]],pedra:[[.84,.79,.68],[.8,.75,.64]],igreja:[[.98,.97,.94],[.97,.94,.88]]},H0=["flat","hip","gable"];function G0(e){let t=0;for(let i=0;i<e.length;i++){let r=e[i],a=e[(i+1)%e.length];t+=r.x*a.z-a.x*r.z}return t/2}function V0(e,t,i,r){let a=k0[e.style]??"rural",s=e.rings[0],o=1/0;for(let m of s){let g=i(m.x,m.z);g<o&&(o=g)}isFinite(o)||(o=i(e.cx,e.cz));let n=Math.abs(G0(s)),l=Math.min(1,n/Math.max(1e-6,4*e.hw*e.hd)),d=ao(`${e.cx.toFixed(1)}:${e.cz.toFixed(1)}`),h=qt(Math.round(e.cx*3),Math.round(e.cz*3)),u=B0[a],p=e.floorH||3,c=o,f=H0[e.roof]??"flat",v=c+e.floors*p+(f==="flat"?.7:Math.min(e.hw,e.hd)*.6);return{id:t,sector:ji(e.cx,e.cz),style:a,name:e.name>=0?r[e.name]??null:null,x:e.cx,z:e.cz,w:e.hw*2,d:e.hd*2,angle:e.angle,poly:s,holes:e.rings.slice(1),rect:l,baseY:c,topY:v,floors:e.floors,floorH:p,roof:f,tint:u[Math.floor(h*u.length)%u.length],seed:d,balconies:a==="torre"||a==="moderno"&&h>.35,shopGround:!!(e.flags&1),front:e.front}}function W0(e,t){let i=new Map;for(let a of t){let s=a.poly;for(let o=0;o<s.length;o++){let n=s[o],l=s[(o+1)%s.length],d=Math.floor(Math.min(n.x,l.x)/40),h=Math.floor(Math.max(n.x,l.x)/40),u=Math.floor(Math.min(n.z,l.z)/40),p=Math.floor(Math.max(n.z,l.z)/40);for(let c=d;c<=h;c++)for(let f=u;f<=p;f++){let v=`${c},${f}`,m=i.get(v);m||i.set(v,m=[]),m.push([n,l])}}}let r=0;for(let a of e.roads){if(a.bridge||a.def.kind==="ferrovia")continue;let s=[];for(let d=0;d<a.pts.length;d+=2){let h=a.pts[d],u=Math.floor(h.x/40),p=Math.floor(h.z/40),c=30;for(let f=u-1;f<=u+1;f++)for(let v=p-1;v<=p+1;v++){let m=i.get(`${f},${v}`);if(m)for(let[g,x]of m){let _=Fs(h.x,h.z,g.x,g.z,x.x,x.z).d;_<c&&(c=_)}}s.push(c)}if(!s.length)continue;s.sort((d,h)=>d-h);let o=s[Math.floor(s.length*.2)];if(o>=a.halfW+a.sidewalk+.4)continue;r++;let n=a.def.kind==="pedonal"?.8:2.4,l=Math.max(n,o-.3);l>=a.halfW+.9?a.sidewalk=Math.min(a.sidewalk,l-a.halfW):(a.halfW=Math.max(n,Math.min(a.halfW,l-(a.sidewalk>0?.9:0))),a.sidewalk=a.sidewalk>0?Math.max(0,Math.min(.9,l-a.halfW)):0)}return r}function X0(e,t=1977){let i=jt(),r=ui(t),a=i.buildings.map((_,y)=>V0(_,y,(S,w)=>e.ground(S,w),i.buildingNames));W0(e,a);let s=[],o=[],n=[];for(let[_,y]of i.infra.trees){let S=xt(i.cover,_,y,"sand")>.15||!!e.nearest(_,y,60,!1,w=>w.def.promenade);s.push({x:_,z:y,kind:S||qt(Math.round(_),Math.round(y))<.25?"palm":"broad",s:.8+r()*.5,sector:ji(_,y)})}for(let[_,y]of i.infra.lamps)o.push({x:_,z:y,angle:r()*Math.PI*2,sector:ji(_,y)});for(let[_,y]of i.infra.benches)n.push({x:_,z:y,angle:r()*Math.PI*2,sector:ji(_,y)});for(let _ of e.roads){if(_.sidewalk<=0&&!_.bridge&&_.def.kind!=="via")continue;let y=_.bridge?40:_.def.kind==="via"?45:30;for(let S=8;S<_.length-4;S+=y){let w=Qh(_.pts,S),M=_.def.kind==="avenida"||_.bridge?[1,-1]:[Math.floor(S/y)%2?1:-1];for(let b of M){let E=_.halfW+Math.max(.6,_.sidewalk-.5),R=w.x-w.tz*b*E,T=w.z+w.tx*b*E,N=e.nearest(R,T,0,!0,F=>F!==_&&F.drivable);N&&N.d<-.2||o.push({x:R,z:T,angle:Math.atan2(w.tx*b,w.tz*b)+Math.PI/2,sector:ji(R,T)})}}if(_.def.promenade){let S=_.def.promSide;for(let w=10;w<_.length;w+=14){let M=Qh(_.pts,w),b=_.halfW+_.sidewalk+5.5,E=M.x-M.tz*S*b,R=M.z+M.tx*S*b;if(s.push({x:E,z:R,kind:"palm",s:.85+r()*.4,sector:ji(E,R)}),Math.floor(w/14)%3==1){let T=M.x-M.tz*S*(b+3.2),N=M.z+M.tx*S*(b+3.2);n.push({x:T,z:N,angle:Math.atan2(M.tx,M.tz)+Math.PI/2*S,sector:ji(T,N)})}}}}let l=new Map,d=_=>{let y=l.get(_);if(!y){let[S,w]=_.split("_").map(Number);l.set(_,y={id:_,ix:S,iz:w,buildings:[],trees:[],lamps:[],benches:[]})}return y},h=i.meta.bounds;for(let _=h[0];_<h[2];_+=400)for(let y=h[1];y<h[3];y+=400){let S=!1;for(let w=0;w<5&&!S;w++)for(let M=0;M<5&&!S;M++)(xt(i.cover,_+w*90+20,y+M*90+20,"sand")<.95||e.nearest(_+w*90+20,y+M*90+20,40))&&(S=!0);S&&d(ji(_+1,y+1))}let u=(_,y)=>{let S=e.nearest(_,y,1,!0,w=>w.drivable);return!!S&&S.d<-.2},p=s.filter(_=>!u(_.x,_.z));s.length=0,s.push(...p);let c=(_,y,S)=>{let w=e.nearest(_,y,S+.5,!0,M=>M.drivable);return!!w&&w.d<S},f=o.filter(_=>!c(_.x,_.z,.4));o.length=0,o.push(...f);let v=n.filter(_=>!c(_.x,_.z,.6));n.length=0,n.push(...v);let m=_=>_.drivable&&_.def.kind!=="pedonal"&&_.def.kind!=="terra"&&!_.bridge&&!_.tunnel;for(let _ of a){_.poly=_.poly.map(y=>({...y})),_.holes=_.holes.map(y=>y.map(S=>({...S})));for(let y=0;y<2;y++)for(let S of[_.poly,..._.holes])for(let w of S){let M=e.nearest(w.x,w.z,.5,!1,m);if(!M||M.d>-.05)continue;let b=M.road.pts[M.seg],E=M.road.pts[Math.min(M.seg+1,M.road.pts.length-1)],R=b.x+(E.x-b.x)*M.t,T=b.z+(E.z-b.z)*M.t,N=w.x-R,F=w.z-T,I=Math.hypot(N,F);I<.001?(N=-b.tz*M.side,F=b.tx*M.side):(N/=I,F/=I),w.x=R+N*(M.road.halfW+.15),w.z=T+F*(M.road.halfW+.15)}}let g=new Map;a.forEach((_,y)=>{let S=`${Math.floor(_.x/50)},${Math.floor(_.z/50)}`,w=g.get(S);w||g.set(S,w=[]),w.push(y)});let x=new Set;for(let _ of e.roads)if(!(!_.drivable||_.bridge||_.tunnel||_.halfW<1.5))for(let y of _.pts){let S=Math.floor(y.x/50),w=Math.floor(y.z/50);for(let M=-1;M<=1;M++)for(let b=-1;b<=1;b++)for(let E of g.get(`${S+M},${w+b}`)??[]){let R=a[E];!x.has(E)&&Math.abs(R.x-y.x)<R.w+R.d&&Math.abs(R.z-y.z)<R.w+R.d&&ks(y.x,y.z,R.poly)&&x.add(E)}}if(a.forEach((_,y)=>{if(x.has(y))return;let S=Math.hypot(_.w,_.d)/2,w=e.nearest(_.x,_.z,S,!1,m);if(!w||w.d>S)return;let M=1/0,b=-1/0,E=1/0,R=-1/0;for(let N of _.poly)M=Math.min(M,N.x),b=Math.max(b,N.x),E=Math.min(E,N.z),R=Math.max(R,N.z);let T=0;for(let N=M+.5;N<b&&T<2;N+=1.5)for(let F=E+.5;F<R&&T<2;F+=1.5){if(!ks(N,F,_.poly))continue;let I=e.nearest(N,F,.5,!1,m);I&&I.d<-.8&&T++}T>=2&&x.add(y)}),x.size){let _=a.filter((y,S)=>!x.has(S));a.length=0,a.push(..._)}for(let _ of a)d(_.sector).buildings.push(_);for(let _ of s)d(_.sector).trees.push(_);for(let _ of o)d(_.sector).lamps.push(_);for(let _ of n)d(_.sector).benches.push(_);return{buildings:a,trees:s,lamps:o,benches:n,sectors:l}}function q0(e,t,i){let r=jt(),a=[],s=e.ix*400,o=e.iz*400,n=ui(ao(`veg:${e.id}`)),l=e.buildings;for(let d=0;d<400;d+=9)for(let h=0;h<400;h+=9){let u=s+d+(n()-.5)*9*.95,p=o+h+(n()-.5)*9*.95,c=n(),f=n(),v=xt(r.cover,u,p,"forest"),m=xt(r.cover,u,p,"scrub"),g=xt(r.cover,u,p,"grass"),x=xt(r.cover,u,p,"paved"),_=xt(r.cover,u,p,"sand");if(xt(r.cover,u,p,"pond")>.3||_>.6)continue;let y=null,S=0;if(v>.3?(S=v*.55,y=f<.62?"pine":f<.9?"euca":"broad"):m>.3?(S=m*.35,y=f<.75?"bush":"pine"):g>.5&&x>.2?(S=.06,y=f<.2?"palm":"broad"):x<.15&&g<.3&&(S=.012,y=f<.5?"pine":"broad"),!y||c>S*i)continue;let w=t.nearest(u,p,40,!0);if(w){let b=w.road,E=b.sidewalk+(b.def.promenade?14:0)+1.2;if(w.d<E)continue;b.def.promenade&&w.d<40&&y!=="bush"&&(y="palm")}y!=="palm"&&y!=="bush"&&_>.15&&(y="palm");let M=!1;for(let b of l)if(Math.abs(b.x-u)<b.w&&Math.abs(b.z-p)<b.w&&ks(u,p,b.poly)){M=!0;break}M||a.push({x:u,z:p,kind:y,s:y==="bush"?.5+n()*.5:.7+n()*.7,sector:e.id})}return a}function Qh(e,t){let i=0,r=e.length-1;for(;r-i>1;){let n=i+r>>1;e[n].s<=t?i=n:r=n}let a=e[i],s=e[r],o=s.s>a.s?Math.min(1,Math.max(0,(t-a.s)/(s.s-a.s))):0;return{x:a.x+(s.x-a.x)*o,z:a.z+(s.z-a.z)*o,y:a.y+(s.y-a.y)*o,tx:a.tx,tz:a.tz}}function j0(e,t){let i=jt().places.refs,r=(a,s)=>i[a]&&Math.hypot(e-i[a][0],t-i[a][1])<s;return r("buarcos",450)?"Buarcos":r("casino",380)?"Bairro Novo":r("mercado",420)||r("camara",350)?"Baixa da Figueira":r("gala",900)?"Cova-Gala":r("cabedelo",600)?"Cabedelo":r("sal",1500)?"Ilha da Morraceira":r("quiaios",1400)?"Quiaios":r("bandeira",2500)||r("farol",1200)?"Serra da Boa Viagem":xt(jt().cover,e,t,"paved")>.3?"Figueira da Foz":null}var Ai=32,ed=(e,t)=>e+32768<<16|t+32768,Y0=class{constructor(){D(this,"grid",new Map);D(this,"owners",new Map);D(this,"count",0)}add(e,t="static"){let i=e.kind==="box"?Math.hypot(e.hx,e.hz):e.r,r=Math.floor((e.x-i)/Ai),a=Math.floor((e.x+i)/Ai),s=Math.floor((e.z-i)/Ai),o=Math.floor((e.z+i)/Ai),n=this.owners.get(t);n||this.owners.set(t,n=[]);for(let l=r;l<=a;l++)for(let d=s;d<=o;d++){let h=ed(l,d),u=this.grid.get(h);u||this.grid.set(h,u=[]),u.push(e),n.push([h,e])}this.count++}removeOwner(e){let t=this.owners.get(e);if(!t)return;let i=new Set;for(let[r,a]of t){let s=this.grid.get(r);if(s){let o=s.indexOf(a);o>=0&&s.splice(o,1),s.length||this.grid.delete(r)}i.add(a)}this.count-=i.size,this.owners.delete(e)}query(e,t,i,r=[]){r.length=0;let a=Math.floor((e-i)/Ai),s=Math.floor((e+i)/Ai),o=Math.floor((t-i)/Ai),n=Math.floor((t+i)/Ai);for(let l=a;l<=s;l++)for(let d=o;d<=n;d++){let h=this.grid.get(ed(l,d));if(h)for(let u of h)r.includes(u)||r.push(u)}return r}resolveCircle(e,t,i,r){let a=this.query(e.x,e.z,t+2,$0),s=0,o=0,n=0;for(let d=0;d<3;d++){let h=!1;for(let u of a){if(i+r<u.y0||i>u.y1)continue;let p=u.kind==="box"?K0(e.x,e.z,t,u):u.kind==="poly"?tg(e.x,e.z,t,u):J0(e.x,e.z,t,u);p&&(e.x+=p.nx*p.d,e.z+=p.nz*p.d,s+=p.nx,o+=p.nz,n=Math.max(n,p.d),h=!0)}if(!h)break}if(n===0)return null;let l=Math.hypot(s,o)||1;return{nx:s/l,nz:o/l,depth:n}}raycast(e,t,i,r,a,s,o){let n=1,l=Math.ceil(o/Ai)+1,d=new Set;for(let h=0;h<=l;h++){let u=h/l,p=this.query(e+r*o*u,i+s*o*u,Ai*.75,Z0);for(let c of p){if(d.has(c))continue;d.add(c);let f=c.kind==="box"?Q0(e,i,r*o,s*o,c):c.kind==="poly"?ig(e,i,r*o,s*o,c):eg(e,i,r*o,s*o,c);if(f!==null&&f<n){let v=t+a*o*f;v>=c.y0&&v<=c.y1&&(n=f)}}}return n}},$0=[],Z0=[];function K0(e,t,i,r){let a=Math.cos(r.angle),s=Math.sin(r.angle),o=(e-r.x)*a-(t-r.z)*s,n=(e-r.x)*s+(t-r.z)*a,l=Math.max(-r.hx,Math.min(r.hx,o)),d=Math.max(-r.hz,Math.min(r.hz,n)),h=o-l,u=n-d,p=Math.hypot(h,u),c;if(p===0){let m=r.hx-Math.abs(o),g=r.hz-Math.abs(n);m<g?(h=Math.sign(o)||1,u=0,c=m+i):(h=0,u=Math.sign(n)||1,c=g+i),p=1}else{if(p>=i)return null;c=i-p}let f=h/p,v=u/p;return{nx:f*a+v*s,nz:-f*s+v*a,d:c}}function J0(e,t,i,r){let a=e-r.x,s=t-r.z,o=Math.hypot(a,s);return o>=i+r.r?null:o===0?{nx:1,nz:0,d:i+r.r}:{nx:a/o,nz:s/o,d:i+r.r-o}}function Q0(e,t,i,r,a){let s=Math.cos(a.angle),o=Math.sin(a.angle),n=(e-a.x)*s-(t-a.z)*o,l=(e-a.x)*o+(t-a.z)*s,d=i*s-r*o,h=i*o+r*s,u=0,p=1;for(let[c,f,v]of[[n,d,a.hx],[l,h,a.hz]]){if(Math.abs(f)<1e-9){if(c<-v||c>v)return null;continue}let m=(-v-c)/f,g=(v-c)/f;if(m>g&&([m,g]=[g,m]),u=Math.max(u,m),p=Math.min(p,g),u>p)return null}return u}function eg(e,t,i,r,a){let s=e-a.x,o=t-a.z,n=i*i+r*r,l=2*(s*i+o*r),d=s*s+o*o-a.r*a.r,h=l*l-4*n*d;if(h<0)return null;let u=(-l-Math.sqrt(h))/(2*n);return u>=0&&u<=1?u:d<0?0:null}function td(e,t,i){let r=!1;for(let a=0,s=i.length-1;a<i.length;s=a++){let o=i[a],n=i[s];o.z>t!=n.z>t&&e<(n.x-o.x)*(t-o.z)/(n.z-o.z)+o.x&&(r=!r)}return r}function tg(e,t,i,r){let a=e-r.x,s=t-r.z;if(a*a+s*s>(r.r+i)*(r.r+i))return null;let o=1/0,n=0,l=0,d=r.pts;for(let f=0;f<d.length;f++){let v=d[f],m=d[(f+1)%d.length],g=m.x-v.x,x=m.z-v.z,_=g*g+x*x||1,y=((e-v.x)*g+(t-v.z)*x)/_;y=y<0?0:y>1?1:y;let S=v.x+g*y,w=v.z+x*y,M=Math.hypot(e-S,t-w);M<o&&(o=M,n=S,l=w)}let h=td(e,t,d);if(!h&&o>=i)return null;let u=e-n,p=t-l,c=Math.hypot(u,p)||1;return u/=c,p/=c,h?(u=-u,p=-p,{nx:u,nz:p,d:o+i}):{nx:u,nz:p,d:i-o}}function ig(e,t,i,r,a){if(td(e,t,a.pts))return 0;let s=null,o=a.pts;for(let n=0;n<o.length;n++){let l=o[n],d=o[(n+1)%o.length],h=d.x-l.x,u=d.z-l.z,p=i*u-r*h;if(Math.abs(p)<1e-9)continue;let c=((l.x-e)*u-(l.z-t)*h)/p,f=((l.x-e)*r-(l.z-t)*i)/p;c>=0&&c<=1&&f>=0&&f<=1&&(s===null||c<s)&&(s=c)}return s}var rg="0.1.0";function ag(e){let t=[];for(let i of e.values()){let r=`${i.id}|${i.buildings.map(a=>`${a.x.toFixed(1)},${a.z.toFixed(1)},${a.floors}`).join(";")}|${i.trees.length}|${i.lamps.length}`;t.push({id:i.id,ix:i.ix,iz:i.iz,cx:(i.ix+.5)*400,cz:(i.iz+.5)*400,hash:ao(r).toString(16).padStart(8,"0"),deps:["mat:fachadas","mat:telhados",i.trees.length?"geo:arvores":"",i.lamps.length?"geo:candeeiros":""].filter(Boolean),buildings:i.buildings.length,trees:i.trees.length,estBytes:i.buildings.length*9e3+i.trees.length*64+i.lamps.length*64})}return t.sort((i,r)=>i.id.localeCompare(r.id)),{version:rg,sectorSize:400,sectors:t,shared:["mat:fachadas","mat:telhados","geo:arvores","geo:candeeiros"]}}function sg(e){let t=[];/^\d+\.\d+\.\d+$/.test(e.version)||t.push("vers\xE3o inv\xE1lida");let i=new Set;for(let r of e.sectors){i.has(r.id)&&t.push(`setor duplicado ${r.id}`),i.add(r.id),/^[0-9a-f]{8}$/.test(r.hash)||t.push(`hash inv\xE1lido ${r.id}`);for(let a of r.deps)e.shared.includes(a)||t.push(`depend\xEAncia em falta ${a} em ${r.id}`)}return t}var ng=class{constructor(e,t,i,r={concurrency:2,maxAttempts:4,radius:1200,hysteresis:250,now:()=>performance.now()}){D(this,"manifest");D(this,"load");D(this,"unload");D(this,"opts");D(this,"state",new Map);D(this,"results",new Map);D(this,"attempts",new Map);D(this,"retryAt",new Map);D(this,"queue",[]);D(this,"active",new Set);D(this,"wanted",new Set);D(this,"stats",{loaded:0,loading:0,queued:0,failed:0,retries:0,cancelled:0,unloaded:0});this.manifest=e,this.load=t,this.unload=i,this.opts=r}update(e,t){let i=this.opts.radius,r=this.opts.hysteresis,a=this.opts.now();this.wanted.clear();let s=[];for(let n of this.manifest.sectors){let l=Math.hypot(n.cx-e,n.cz-t)-280,d=this.state.get(n.id)??"idle";if(l<i)this.wanted.add(n.id),(d==="idle"||d==="failed"&&(this.retryAt.get(n.id)??0)<=a)&&s.push([n,l]);else if(l>i+r&&d==="loaded"){let h=this.results.get(n.id);this.unload(n.id,h),this.results.delete(n.id),this.state.set(n.id,"idle"),this.stats.unloaded++}}let o=this.queue.length;this.queue=this.queue.filter(n=>{let l=this.wanted.has(n.id);return l||this.state.set(n.id,"idle"),l}),this.stats.cancelled+=o-this.queue.length;for(let[n]of s)this.state.get(n.id)==="failed"&&(this.attempts.get(n.id)??0)>=this.opts.maxAttempts||(this.state.set(n.id,"queued"),this.queue.push(n));this.queue.sort((n,l)=>Math.hypot(n.cx-e,n.cz-t)-Math.hypot(l.cx-e,l.cz-t)),this.pump(),this.refreshStats()}pump(){for(;this.active.size<this.opts.concurrency&&this.queue.length;){let e=this.queue.shift();this.active.add(e.id),this.state.set(e.id,"loading");let t={cancelled:!1},i=(this.attempts.get(e.id)??0)+1;this.attempts.set(e.id,i),this.load(e,t).then(r=>{this.active.delete(e.id),this.wanted.has(e.id)?(this.results.set(e.id,r),this.state.set(e.id,"loaded"),this.attempts.delete(e.id)):(this.unload(e.id,r),this.state.set(e.id,"idle"),this.stats.cancelled++),this.pump(),this.refreshStats()}).catch(()=>{this.active.delete(e.id),this.state.set(e.id,"failed"),this.stats.retries++,this.retryAt.set(e.id,this.opts.now()+Math.min(8e3,250*2**i)),this.pump(),this.refreshStats()})}}refreshStats(){let e=0,t=0;for(let i of this.state.values())i==="loaded"?e++:i==="failed"&&t++;this.stats.loaded=e,this.stats.failed=t,this.stats.loading=this.active.size,this.stats.queued=this.queue.length}async settle(e=3e4){let t=this.opts.now();for(;this.opts.now()-t<e;){if(![...this.wanted].some(i=>{let r=this.state.get(i);return r==="queued"||r==="loading"||r==="failed"&&(this.attempts.get(i)??0)<this.opts.maxAttempts}))return;await new Promise(i=>setTimeout(i,16))}}unloadAll(){for(let[e,t]of this.results)this.unload(e,t),this.state.set(e,"idle");this.results.clear()}},gt=class{constructor(e=!1){D(this,"facade");D(this,"pos",[]);D(this,"nor",[]);D(this,"uv",[]);D(this,"idx",[]);D(this,"fuv",[]);D(this,"fcell",[]);D(this,"ftint",[]);D(this,"col",[]);this.facade=e}colorFrom(e,t,i,r){for(;this.col.length<e*3;)this.col.push(1,1,1);for(let a=this.col.length/3;a<this.vcount;a++)this.col.push(t,i,r)}get vcount(){return this.pos.length/3}quad(e,t,i,r){let a=this.vcount;for(let f=0;f<4;f++)if(this.pos.push(e[f][0],e[f][1],e[f][2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(i[f][0],i[f][1]),this.facade){let v=r??{fuv:i,cell:[3,0],tint:[1,1,1,0]};this.fuv.push(v.fuv[f][0],v.fuv[f][1]),this.fcell.push(v.cell[0],v.cell[1]),this.ftint.push(...v.tint)}let s=e[1][0]-e[0][0],o=e[1][1]-e[0][1],n=e[1][2]-e[0][2],l=e[2][0]-e[0][0],d=e[2][1]-e[0][1],h=e[2][2]-e[0][2],u=o*h-n*d,p=n*l-s*h,c=s*d-o*l;u*t[0]+p*t[1]+c*t[2]>=0?this.idx.push(a,a+1,a+2,a,a+2,a+3):this.idx.push(a,a+2,a+1,a,a+3,a+2)}tri(e,t){let i=this.vcount,r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=e[1][2]-e[0][2],o=e[2][0]-e[0][0],n=e[2][1]-e[0][1],l=e[2][2]-e[0][2],d=a*l-s*n,h=s*o-r*l,u=r*n-a*o,p=Math.hypot(d,h,u)||1;d/=p,h/=p,u/=p;for(let c=0;c<3;c++)this.pos.push(...e[c]),this.nor.push(d,h,u),this.uv.push(...t[c]);this.idx.push(i,i+1,i+2)}triN(e,t,i,r){let a=this.vcount;for(let f=0;f<3;f++)if(this.pos.push(e[f][0],e[f][1],e[f][2]),this.nor.push(i[0],i[1],i[2]),this.uv.push(t[f][0],t[f][1]),this.facade){this.fuv.push(t[f][0],t[f][1]);let v=r??{cell:[3,0],tint:[1,1,1,0]};this.fcell.push(v.cell[0],v.cell[1]),this.ftint.push(...v.tint)}let s=e[1][0]-e[0][0],o=e[1][1]-e[0][1],n=e[1][2]-e[0][2],l=e[2][0]-e[0][0],d=e[2][1]-e[0][1],h=e[2][2]-e[0][2],u=o*h-n*d,p=n*l-s*h,c=s*d-o*l;u*i[0]+p*i[1]+c*i[2]>=0?this.idx.push(a,a+1,a+2):this.idx.push(a,a+2,a+1)}box(e,t,i,r,a,s,o=0,n=1){let l=Math.cos(o),d=Math.sin(o),h=(c,f,v)=>[e+c*l+v*d,t+f,i-c*d+v*l],u=(c,f,v)=>[c*l+v*d,f,-c*d+v*l],p=[[[h(r,-a,-s),h(r,-a,s),h(r,a,s),h(r,a,-s)],u(1,0,0),s,a],[[h(-r,-a,s),h(-r,-a,-s),h(-r,a,-s),h(-r,a,s)],u(-1,0,0),s,a],[[h(-r,a,-s),h(r,a,-s),h(r,a,s),h(-r,a,s)],u(0,1,0),r,s],[[h(-r,-a,s),h(r,-a,s),h(r,-a,-s),h(-r,-a,-s)],u(0,-1,0),r,s],[[h(-r,-a,s),h(r,-a,s),h(r,a,s),h(-r,a,s)],u(0,0,1),r,a],[[h(r,-a,-s),h(-r,-a,-s),h(-r,a,-s),h(r,a,-s)],u(0,0,-1),r,a]];for(let[c,f,v,m]of p){let g=v*2/n,x=m*2/n;this.quad(c,f,[[0,0],[g,0],[g,x],[0,x]])}}addGeometry(e,t){let i=(e.index,e),r=i.getAttribute("position"),a=i.getAttribute("normal"),s=i.getAttribute("uv"),o=new it().getNormalMatrix(t),n=new O,l=this.vcount;for(let d=0;d<r.count;d++)n.fromBufferAttribute(r,d).applyMatrix4(t),this.pos.push(n.x,n.y,n.z),a?(n.fromBufferAttribute(a,d).applyMatrix3(o).normalize(),this.nor.push(n.x,n.y,n.z)):this.nor.push(0,1,0),s?this.uv.push(s.getX(d),s.getY(d)):this.uv.push(0,0),this.facade&&(this.fuv.push(0,0),this.fcell.push(3,0),this.ftint.push(1,1,1,0));if(i.index)for(let d=0;d<i.index.count;d++)this.idx.push(l+i.index.getX(d));else for(let d=0;d<r.count;d++)this.idx.push(l+d)}build(){if(!this.idx.length)return null;let e=new wt;if(e.setAttribute("position",new Je(this.pos,3)),e.setAttribute("normal",new Je(this.nor,3)),e.setAttribute("uv",new Je(this.uv,2)),this.col.length){for(;this.col.length<this.pos.length;)this.col.push(1,1,1);e.setAttribute("color",new Je(this.col,3))}return this.facade&&(e.setAttribute("fuv",new Je(this.fuv,2)),e.setAttribute("fcell",new Je(this.fcell,2)),e.setAttribute("ftint",new Je(this.ftint,4))),e.setIndex(this.vcount>65535?new An(this.idx,1):new En(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function ii(e,t=e){let i=document.createElement("canvas");return i.width=e,i.height=t,[i,i.getContext("2d",{willReadFrequently:!0})]}function ci(e,t=!0,i=!0){let r=new ba(e);return t&&(r.colorSpace=kt),i&&(r.wrapS=r.wrapT=br),r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=wr,r}function Hs(e,t,i,r,a,s,o=1){let n=e.getImageData(0,0,t,i),l=ui(o);for(let d=0;d<i;d++)for(let h=0;h<t;h++){let u=fr(h/s+o,d/s)*.6+fr(h/(s/4),d/(s/4)+o)*.3+(l()-.5)*.25,p=(d*t+h)*4;n.data[p]=r[0]+u*a,n.data[p+1]=r[1]+u*a,n.data[p+2]=r[2]+u*a,n.data[p+3]=255}e.putImageData(n,0,0)}function gr(e,t=2){let i=e.width,r=e.height,a=e.getContext("2d").getImageData(0,0,i,r).data,[s,o]=ii(i,r),n=o.createImageData(i,r),l=(d,h)=>a[((h+r)%r*i+(d+i)%i)*4]/255;for(let d=0;d<r;d++)for(let h=0;h<i;h++){let u=(l(h+1,d)-l(h-1,d))*t,p=(l(h,d+1)-l(h,d-1))*t,c=Math.hypot(u,p,1),f=(d*i+h)*4;n.data[f]=(-u/c*.5+.5)*255,n.data[f+1]=(p/c*.5+.5)*255,n.data[f+2]=(1/c*.5+.5)*255,n.data[f+3]=255}return o.putImageData(n,0,0),ci(s,!1)}function og(e=512){let[t,i]=ii(e);Hs(i,e,e,[78,78,80],26,40,3);let r=ui(7);for(let a=0;a<e*18;a++){let s=50+r()*90;i.fillStyle=`rgb(${s},${s},${s+2})`,i.fillRect(r()*e,r()*e,1+r()*1.5,1+r()*1.5)}i.globalAlpha=.18;for(let a=0;a<7;a++)i.fillStyle=r()>.5?"#222":"#777",i.fillRect(r()*e,r()*e,30+r()*90,20+r()*60);i.globalAlpha=.5,i.strokeStyle="#2a2a2a",i.lineWidth=1;for(let a=0;a<10;a++){i.beginPath();let s=r()*e,o=r()*e;i.moveTo(s,o);for(let n=0;n<8;n++)s+=(r()-.5)*30,o+=(r()-.5)*30,i.lineTo(s,o);i.stroke()}return i.globalAlpha=1,{map:ci(t),normal:gr(t,1.5)}}function id(e=512,t=!0){let[i,r]=ii(e),[a,s]=ii(e);r.fillStyle="#6d6a63",r.fillRect(0,0,e,e),s.fillStyle="#000",s.fillRect(0,0,e,e);let o=e/48,n=ui(11);for(let l=0;l<48;l++)for(let d=0;d<48;d++){let h=d*o,u=l*o,p=d/48,c=l/48,f=Math.sin(p*Math.PI*4+Math.sin(c*Math.PI*2)*1.2)*.13+.5,v=t&&Math.abs(c-f)<.07||t&&Math.abs((c+.5)%1-f)<.07,m=v?40+n()*25:214+n()*30,g=v?0:n()*10;r.fillStyle=`rgb(${m},${m-g*.3},${m-g})`;let x=o*.12,_=h+(n()-.5)*x,y=u+(n()-.5)*x,S=o*(.82+n()*.1);r.beginPath(),r.moveTo(_+n()*2,y),r.lineTo(_+S,y+n()*2),r.lineTo(_+S-n()*2,y+S),r.lineTo(_,y+S-n()*2),r.closePath(),r.fill();let w=160+n()*90;s.fillStyle=`rgb(${w},${w},${w})`,s.fill(new Path2D(`M${_} ${y}h${S}v${S}h${-S}z`))}return{map:ci(i),normal:gr(a,3)}}function lg(e=512){let[t,i]=ii(e);Hs(i,e,e,[222,202,160],22,60,5);let r=i.getImageData(0,0,e,e);for(let a=0;a<e;a++)for(let s=0;s<e;s++){let o=Math.sin((s*.06+fr(s/80,a/80)*4+a*.015)*2.1)*6,n=(a*e+s)*4;r.data[n]+=o,r.data[n+1]+=o,r.data[n+2]+=o*.8}return i.putImageData(r,0,0),{map:ci(t),normal:gr(t,1.2)}}function hg(e=512){let[t,i]=ii(e);Hs(i,e,e,[66,94,40],24,50,9);let r=ui(4);for(let a=0;a<e*40;a++){let s=80+r()*70;i.fillStyle=`rgba(${s*.7},${s},${s*.4},0.5)`,i.fillRect(r()*e,r()*e,1,2+r()*3)}return{map:ci(t),normal:gr(t,1)}}function dg(e=512){let[t,i]=ii(e),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let s=0;s<e;s++){let o=120+(Math.abs(fr(s/50,a/25))*.6+fr(s/12,a/12)*.25+fr(s/4,a/4)*.1)*90,n=(a*e+s)*4;r.data[n]=o*1.02,r.data[n+1]=o*.98,r.data[n+2]=o*.9,r.data[n+3]=255}return i.putImageData(r,0,0),{map:ci(t),normal:gr(t,3)}}function ug(e=512){let[t,i]=ii(e),[r,a]=ii(e),s=ui(13);for(let o=0;o<16;o++)for(let n=0;n<12;n++){let l=n*e/12+o%2*e/12/2,d=o*e/16,h=e/12,u=e/16,p=s()*30;for(let c=0;c<u;c++){let f=c/u;i.fillStyle=`rgb(${172-p-f*50},${82-p*.5-f*30},${52-f*20})`,i.fillRect(l%e,d+c,h-1,1),i.fillRect(l%e-e,d+c,h-1,1);let v=255-f*200;a.fillStyle=`rgb(${v},${v},${v})`,a.fillRect(l%e,d+c,h-1,1),a.fillRect(l%e-e,d+c,h-1,1)}}return{map:ci(t),normal:gr(r,2.5)}}function Gs(e=256,t=[150,150,146]){let[i,r]=ii(e);return Hs(r,e,e,t,18,30,17),{map:ci(i),normal:gr(i,1)}}var Dt=256;function cg(){let e=Dt*4,[t,i]=ii(e),[r,a]=ii(e);a.fillStyle="#000",a.fillRect(0,0,e,e);let s=ui(99),o=(c,f,v,m,g,x=0,_=0)=>{i.fillStyle=g,i.fillRect(c,f,v,m),a.fillStyle=`rgb(${x*255},${_*255},0)`,a.fillRect(c,f,v,m)},n=(c,f,v=238)=>{for(let m=0;m<Dt;m+=2)for(let g=0;g<Dt;g+=2){let x=v+fr((c+g)/18,(f+m)/18)*7+(s()-.5)*6;o(c+g,f+m,2,2,`rgb(${x},${x},${x})`,0,1)}i.fillStyle="rgba(60,50,40,0.06)",i.fillRect(c,f+Dt-10,Dt,10)},l=(c,f,v,m)=>{let g=i.createLinearGradient(c,f,c+v*.4,f+m);g.addColorStop(0,"#5f7a90"),g.addColorStop(.45,"#2c3d4e"),g.addColorStop(1,"#1b2632"),i.fillStyle=g,i.fillRect(c,f,v,m),a.fillStyle="rgb(255,0,0)",a.fillRect(c,f,v,m),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(c+v*.1,f,v*.15,m)},d=(c,f,v,m,g="#f3f1ea",x,_=!0)=>{let y=c+(Dt-v)/2,S=f+48;if(o(y-10,S-10,v+20,m+20,g),l(y,S,v,m),o(y+v/2-2,S,4,m,"#e8e6df"),o(y,S+m*.35,v,4,"#e8e6df"),x)for(let w of[y-10-v/2+4,y+v+6]){o(w,S-6,v/2-4,m+12,x),i.fillStyle="rgba(0,0,0,0.25)";for(let M=0;M<m+12;M+=7)i.fillRect(w+2,S-6+M,v/2-8,2)}_&&o(y-16,S+m+8,v+32,9,"#d9d5cb")},h=(c,f,v,m)=>{for(let g=0;g<Dt;g+=16)for(let x=0;x<Dt;x+=16)o(c+x,f+g,16,16,"#f4f2ec"),i.fillStyle=v,i.beginPath(),i.arc(c+x+8,f+g+8,5.12,0,Math.PI*2),i.fill(),i.fillStyle=m,i.fillRect(c+x,f+g,3.52,3.52),i.fillRect(c+x+12.48,f+g,3.52,3.52),i.fillRect(c+x,f+g+12.48,3.52,3.52),i.fillRect(c+x+12.48,f+g+12.48,3.52,3.52),i.fillStyle="#f4f2ec",i.beginPath(),i.arc(c+x+8,f+g+8,1.92,0,Math.PI*2),i.fill(),i.fillStyle="rgba(0,0,0,0.12)",i.fillRect(c+x,f+g,16,1),i.fillRect(c+x,f+g,1,16)},u=(c,f,v,m)=>{for(let g=0;g<8;g++)o(c+g*32,f+20,32,34,g%2?v:m);i.fillStyle="rgba(0,0,0,0.25)",i.fillRect(c,f+54,Dt,6)},p=(c,f,v,m,g,x=!1)=>{n(c,f,225),o(c,f+230,Dt,26,"#8d8a84"),u(c,f,m,g),o(c+14,f+66,228,168,v),l(c+22,f+74,212,152);for(let _=0;_<6;_++)i.fillStyle=`hsl(${s()*360},40%,${35+s()*25}%)`,i.fillRect(c+30+_*34,f+180-s()*40,22,46);x&&(o(c+150,f+74,70,160,v),l(c+158,f+82,54,144))};return[(c,f)=>{n(c,f),d(c,f,80,120,"#f3f1ea","#2f6b4a")},(c,f)=>{n(c,f),d(c,f,84,150,"#f3f1ea",void 0,!1),o(c+60,f+196,136,6,"#1f1f1f");for(let v=0;v<14;v++)o(c+62+v*10,f+160,2,38,"#222");o(c+60,f+158,136,4,"#1f1f1f")},(c,f)=>{h(c,f,"#2357a3","#2357a3"),d(c,f,80,120,"#ece8dd")},(c,f)=>{h(c,f,"#2f7d4f","#c9a227"),d(c,f,80,120,"#ece8dd")},(c,f)=>{n(c,f,232),d(c,f,150,110,"#d8d8d6",void 0,!0),o(c,f,Dt,10,"#cfcac0")},(c,f)=>{n(c,f,236);let v=c+40,m=f+30;o(v-6,m-6,188,206,"#c9c9c7"),l(v,m,176,194),o(v+86,m,4,194,"#bbb")},(c,f)=>{n(c,f,228),d(c,f,110,130,"#bdb6a6")},(c,f)=>{n(c,f,248),d(c,f,70,90,"#2c66b8",void 0,!1),o(c,f+236,Dt,20,"#2c66b8")},(c,f)=>p(c,f,"#3b3b3b","#b0302a","#efe8dc"),(c,f)=>p(c,f,"#5a3a22","#1f5a8a","#efe8dc",!0),(c,f)=>{n(c,f,226),o(c,f+230,Dt,26,"#9a948a"),o(c+78,f+40,100,194,"#e9e5da"),o(c+88,f+50,80,184,"#5b3b24"),i.fillStyle="rgba(0,0,0,0.25)";for(let v=0;v<6;v++)i.fillRect(c+92,f+60+v*30,72,2);l(c+98,f+60,60,40)},(c,f)=>{n(c,f,222),o(c+28,f+50,200,190,"#e0ddd5");for(let v=0;v<12;v++)o(c+34,f+56+v*15,188,13,v%2?"#8f9296":"#9ea1a5")},(c,f)=>{n(c,f,246),d(c,f,60,70,"#c8b48a","#7a4b2a")},(c,f)=>{n(c,f,234),o(c+118,f+120,20,14,"#777")},(c,f)=>{n(c,f,230),o(c,f+Dt-4,Dt,4,"#bcb8ae"),o(c+Dt-3,f,3,Dt,"#c4c0b6")},(c,f)=>p(c,f,"#245a3a","#2f7d4f","#f2f2f2",!0)].forEach((c,f)=>c(f%4*Dt,Math.floor(f/4)*Dt)),{map:ci(t,!0,!1),mask:ci(r,!1,!1)}}var pg={historico:{upper:[0,1,2,3,1,0],side:[13],ground:[8,9,10,15]},torre:{upper:[5,5,4],side:[14],ground:[8,9,15,10]},moderno:{upper:[4,6,4,5],side:[14,13],ground:[8,10,11,9]},piscatorio:{upper:[7,12],side:[13],ground:[10,7,12]},rural:{upper:[12,7],side:[13],ground:[12,10,11]},industrial:{upper:[11,14],side:[14],ground:[11]},pedra:{upper:[13],side:[13],ground:[13]},igreja:{upper:[13,12],side:[13],ground:[10]}};function fg(){let[e,t]=ii(256);return t.fillStyle="#f5f2e8",t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill(),t.strokeStyle="#222",t.lineWidth=8,t.stroke(),t.fillStyle="#222",t.font="bold 26px serif",t.textAlign="center",t.textBaseline="middle",["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((i,r)=>{let a=r/12*Math.PI*2;t.fillText(i,128+Math.sin(a)*92,128-Math.cos(a)*92)}),ci(e,!0,!1)}function mg(e,t="#1d3b5a",i="#ffffff",r=512,a=128){let[s,o]=ii(r,a);o.fillStyle=t,o.fillRect(0,0,r,a);let n=Math.floor(a*.5);for(o.font=`bold ${n}px system-ui, sans-serif`;n>10&&o.measureText(e).width>r*.9;)n-=2,o.font=`bold ${n}px system-ui, sans-serif`;return o.fillStyle=i,o.textAlign="center",o.textBaseline="middle",o.fillText(e,r/2,a/2+2),ci(s,!0,!1)}var rd=e=>[e%4,3-Math.floor(e/4)];function gg(e){let t=0;for(let i=0;i<e.length;i++){let r=e[i],a=e[(i+1)%e.length];t+=r.x*a.z-a.x*r.z}return t/2}function vg(e,t,i,r,a,s){let o=pg[e.style],n=(_,y)=>_[Math.floor(qt(e.seed&65535,y)*_.length)%_.length],l=n(o.upper,1),d=n(o.side,2),h=e.shopGround?n(o.ground,3):e.style==="torre"||e.style==="moderno"?10:n(o.ground,4),u=[e.tint[0],e.tint[1],e.tint[2],e.seed%1e3/1e3],p=e.baseY-2.5,c=e.baseY+e.floorH,f=e.baseY+e.floors*e.floorH,v=e.roof==="flat"?e.style==="industrial"?.4:.8:.12,m=f+v,g=e.style==="torre"||e.style==="moderno",x=e.style==="torre"?3.6:e.style==="industrial"?6:3.2;if([e.poly,...e.holes].forEach((_,y)=>{let S=(gg(_)>0?1:-1)*(y===0?1:-1);for(let w=0;w<_.length;w++){let M=_[w],b=_[(w+1)%_.length],E=b.x-M.x,R=b.z-M.z,T=Math.hypot(E,R);if(T<.05)continue;let N=[R/T*S,0,-E/T*S],F=E*N[2]+R*-N[0],I=Math.max(1,Math.round(T/x)),U=F>=0?0:I,G=F>=0?I:0,L=y===0&&w===e.front,j=T>7,B=L||j||g?l:d,X=L?h:g&&j?l:d,K=(re,W,J,ae,ve)=>{t.quad([[M.x,re,M.z],[b.x,re,b.z],[b.x,W,b.z],[M.x,W,M.z]],N,[[0,0],[T/4,0],[T/4,(W-re)/4],[0,(W-re)/4]],{fuv:[[U,J],[G,J],[G,ae],[U,ae]],cell:rd(ve),tint:u})};if(K(p,c,-2.5/e.floorH,1,e.style==="industrial"?11:X),e.floors>1&&K(c,f,1,e.floors,B),K(f,m,.05,.05+v/e.floorH*.3,13),a&&s&&e.balconies&&y===0&&T>7&&e.floors>2&&_.length<=12){let re=Math.atan2(-(b.z-M.z),b.x-M.x),W=(M.x+b.x)/2,J=(M.z+b.z)/2;for(let ae=1;ae<e.floors;ae++){let ve=e.baseY+ae*e.floorH;a.box(W+N[0]*.65,ve+.05,J+N[2]*.65,T*.42,.1,.65,re,2),s.box(W+N[0]*1.28,ve+.6,J+N[2]*1.28,T*.42,.5,.025,re,2)}}}}),e.roof==="flat"){let _=e.poly.map(R=>new le(R.x,R.z)),y=e.holes.map(R=>R.map(T=>new le(T.x,T.z))),S;try{S=Wr.triangulateShape(_,y)}catch{S=[]}let w=[..._,...y.flat()],M=r.vcount;for(let R of S){let T=R.map(N=>[w[N].x,f+.04,w[N].y]);r.triN(T,R.map(N=>[w[N].x/6,w[N].y/6]),[0,1,0])}let b=ad[Math.floor(qt(e.id,23)*ad.length)],E=.92+qt(e.id,29)*.16;if(r.colorFrom(M,b[0]*E,b[1]*E,b[2]*E),a&&(e.style==="torre"||e.style==="moderno")&&e.w>8){a.box(e.x,f+1.3,e.z,Math.min(3,e.w*.15),1.3,Math.min(2.5,e.d*.2),e.angle,3);let R=qt(e.id,7);a.box(e.x+Math.cos(e.angle)*e.w*.25,f+.6,e.z-Math.sin(e.angle)*e.w*.25,.8,.6,.8+R,e.angle,3)}}else{let _=.45,y=e.w/2+_,S=e.d/2+_,w=Math.cos(e.angle),M=Math.sin(e.angle),b=(L,j,B)=>[e.x+L*w+j*M,B,e.z-L*M+j*w],E=Math.min(S*.62,5),R=f+.02,T=[b(-y,-S,R),b(y,-S,R),b(y,S,R),b(-y,S,R)],N=e.roof==="gable"?y:Math.max(0,y-S),F=b(-N,0,f+E),I=b(N,0,f+E),U=L=>{let j=.53*Math.sign(L);return[j*M,.85,j*w]},G=L=>[[0,0],[L/3,0],[L/3,S/3],[0,S/3]];if(i.quad([T[0],T[1],I,F],U(-1),G(y*2)),i.quad([T[2],T[3],F,I],U(1),G(y*2)),e.roof==="hip"){let L=j=>{let B=.53*Math.sign(j);return[B*w,.85,-B*M]};i.triN([T[1],T[2],I],[[0,0],[S*2/3,0],[S/3,S/3]],L(1)),i.triN([T[3],T[0],F],[[0,0],[S*2/3,0],[S/3,S/3]],L(-1))}else{let L=rd(13);for(let j of[-1,1]){let B=b(j*(e.w/2),-e.d/2,f),X=b(j*(e.w/2),e.d/2,f),K=b(j*(e.w/2),0,f+E*(e.d/2)/S);t.triN([B,X,K],[[0,0],[e.d/4,0],[e.d/8,E/4]],[j*w,0,-j*M],{cell:L,tint:u})}}if(a&&(e.style==="rural"||e.style==="piscatorio")&&qt(e.id,3)>.45){let L=b((qt(e.id,5)-.5)*e.w*.5,-e.d*.15,f+E*.8);a.box(L[0],L[1]+.6,L[2],.35,.8,.35,e.angle,2)}if(a&&e.style==="igreja"){let L=b(-e.w/2+2.2,0,e.baseY);a.box(L[0],e.baseY+(e.floors*e.floorH+6)/2,L[2],2.2,(e.floors*e.floorH+6)/2,2.2,e.angle,2);let j=b(-e.w/2+2.2,0,e.baseY+e.floors*e.floorH+6);i.addGeometry(new Gr(2.6,3.2,4).rotateY(Math.PI/4),new Qe().makeRotationY(e.angle).setPosition(j[0],j[1]+1.6,j[2]))}}}var Vs=null;function xg(){if(Vs)return Vs;let e=new lt(.16,.28,9,7,4);e.translate(0,4.5,0);let t=e.getAttribute("position");for(let f=0;f<t.count;f++){let v=t.getY(f);t.setX(f,t.getX(f)+(v/9)**2*.6)}e.computeVertexNormals();let i=new gt,r=new _i(.9,4.2,1,6),a=r.getAttribute("position");for(let f=0;f<a.count;f++){let v=a.getY(f)+2.1;a.setY(f,v),a.setZ(f,-((v/4.2)**2)*1.8),a.setX(f,a.getX(f)*Math.sin(v/4.2*Math.PI)*1.3)}r.computeVertexNormals();for(let f=0;f<11;f++){let v=new Qe().makeTranslation(.6,9,0).multiply(new Qe().makeRotationY(f/11*Math.PI*2)).multiply(new Qe().makeRotationX(-Math.PI/2+.45+f%3*.2));i.addGeometry(r,v)}let s=new vp(1,1),o=new lt(.16,.34,12,6);o.translate(0,6,0);let n=new gt;for(let f=0;f<6;f++){let v=f*2.4,m=f<2?.6:1.7;n.addGeometry(s,new Qe().compose(new O(Math.cos(v)*m,11.2+f%3*.7,Math.sin(v)*m),new Qt,new O(2.2,.9,2.2)))}let l=new lt(.14,.3,14,6);l.translate(0,7,0);let d=new gt;for(let f=0;f<5;f++){let v=f*1.9;d.addGeometry(s,new Qe().compose(new O(Math.cos(v)*1.1,10+f*1.3,Math.sin(v)*1.1),new Qt,new O(1.6,2,1.6)))}let h=new lt(.15,.28,3.4,6);h.translate(0,1.7,0);let u=new gt;for(let f=0;f<4;f++)u.addGeometry(s,new Qe().compose(new O(Math.cos(f*2.3)*1.1,4.4+f*.45,Math.sin(f*2.3)*1.1),new Qt,new O(2.3,2,2.3)));let p=new lt(.05,.08,.4,4);p.translate(0,.2,0);let c=new gt;for(let f=0;f<3;f++)c.addGeometry(s,new Qe().compose(new O(Math.cos(f*2.1)*.7,.9,Math.sin(f*2.1)*.7),new Qt,new O(1.2,.9,1.2)));return Vs={palm:{trunk:e,crown:i.build()},pine:{trunk:o,crown:n.build()},euca:{trunk:l,crown:d.build()},broad:{trunk:h,crown:u.build()},bush:{trunk:p,crown:c.build()}},Vs}var Ws=null;function _g(){if(Ws)return Ws;let e=new gt;e.addGeometry(new lt(.07,.11,7,8),new Qe().makeTranslation(0,3.5,0)),e.addGeometry(new lt(.05,.05,1.6,6),new Qe().makeTranslation(0,7,.7).multiply(new Qe().makeRotationX(Math.PI/2))),e.addGeometry(new lt(.22,.25,.4,8),new Qe().makeTranslation(0,.2,0));let t=new Ge(.35,.16,.7);return t.translate(0,6.95,1.45),Ws={pole:e.build(),head:t},Ws}var Xs=null;function yg(){if(Xs)return Xs;let e=new gt;return e.box(0,.45,0,.9,.04,.22),e.box(0,.75,-.2,.9,.2,.03),e.box(-.8,.22,0,.04,.22,.2),e.box(.8,.22,0,.04,.22,.2),Xs=e.build(),Xs}var ad=[[1.08,1.06,1.02],[.95,.94,.92],[.7,.7,.72],[.55,.55,.58],[1,.92,.8],[.92,.82,.72],[1.12,1.1,1.08],[.8,.86,.9]];function Mg(e,t,i,r){let a=new ht;a.name=`setor_${e.id}`;let s=new gt(!0),o=new gt,n=new gt,l=r.detail?new gt:null,d=r.detail?new gt:null;for(let T of e.buildings)vg(T,s,o,n,l,d);let h=[],u=0,p=(T,N,F=!0,I=!0)=>{if(!T)return null;let U=new Ze(T,N);return U.castShadow=F,U.receiveShadow=I,U.matrixAutoUpdate=!1,a.add(U),h.push(T),u+=(T.index?T.index.count:T.getAttribute("position").count)/3,U};p(s.build(),t.facade),p(o.build(),t.roofTiles),p(n.build(),t.roofFlat);let c=[],f=[],v=T=>{T&&c.push(T)};l&&v(p(l.build(),t.balcony)),d&&v(p(d.build(),t.railingGlass,!1));for(let[T,N]of Sg(i,e.ix,e.iz,t)){let F=p(T,N,!1,!0);(N===t.marking||N===t.curb||N===t.rail)&&v(F)}let m=[],g=new Qe,x=new Qt,_=new O,y=new O,S=xg(),w=q0(e,i,r.treeDensity),M=[...e.trees,...w],b={palm:t.palmTrunk,pine:t.bark,euca:t.eucaBark,broad:t.bark,bush:t.bark},E={palm:t.palmLeaf,pine:t.pineLeaf,euca:t.eucaLeaf,broad:t.broadLeaf,bush:t.bushLeaf};for(let T of["palm","pine","euca","broad","bush"]){let N=M.filter(G=>G.kind===T);if(!N.length)continue;let F=new ya(S[T].trunk,b[T],N.length),I=new ya(S[T].crown,E[T],N.length),U=new Ue;N.forEach((G,L)=>{let j=i.ground(G.x,G.z)-.1;x.setFromAxisAngle(new O(0,1,0),qt(Math.round(G.x),Math.round(G.z))*Math.PI*2),g.compose(y.set(G.x,j,G.z),x,_.set(G.s,G.s*(.85+qt(L,9)*.3),G.s)),F.setMatrixAt(L,g),I.setMatrixAt(L,g);let B=.82+qt(L,17)*.36;I.setColorAt(L,U.setRGB(B,B*(.95+qt(L,5)*.1),B*.92))});for(let G of[F,I])G.castShadow=T!=="bush",G.receiveShadow=!0,G.computeBoundingSphere(),a.add(G),m.push(G),(T==="bush"?c:f).push(G)}if(e.lamps.length){let T=_g(),N=new ya(T.pole,t.darkMetal,e.lamps.length),F=new ya(T.head,t.lampGlow,e.lamps.length);e.lamps.forEach((I,U)=>{x.setFromAxisAngle(new O(0,1,0),I.angle),g.compose(y.set(I.x,i.surface(I.x,I.z),I.z),x,_.set(1,1,1)),N.setMatrixAt(U,g),F.setMatrixAt(U,g)}),N.castShadow=!0;for(let I of[N,F])I.computeBoundingSphere(),a.add(I),m.push(I),c.push(I)}if(e.benches.length){let T=new ya(yg(),t.wood,e.benches.length);e.benches.forEach((N,F)=>{x.setFromAxisAngle(new O(0,1,0),N.angle),g.compose(y.set(N.x,i.surface(N.x,N.z),N.z),x,_.set(1,1,1)),T.setMatrixAt(F,g)}),T.computeBoundingSphere(),a.add(T),m.push(T),c.push(T)}let R=-1;return{group:a,tris:u,veg:w,cx:(e.ix+.5)*400,cz:(e.iz+.5)*400,setLod(T,N,F){let I=T<N?0:T<F?1:2;if(I!==R){R=I;for(let U of c)U.visible=I===0;for(let U of f)U.visible=I<=1}},dispose(){for(let T of h)T.dispose();for(let T of m)T.dispose();a.clear()}}}function ho(e,t,i){let r=e.nodes.get(i)??[],a=r.filter(o=>o!==t&&o.def.kind!=="pedonal"&&o.def.kind!=="ferrovia");if(a.length===0)return 0;if(a.length===1&&r.length===2){let o=a[0],n=t.a===i?t.pts[0]:t.pts[t.pts.length-1],l=o.a===i?o.pts[0]:o.pts[o.pts.length-1];if(Math.abs(n.tx*l.tx+n.tz*l.tz)>.8)return 0}let s=0;for(let o of a)s=Math.max(s,o.halfW+o.sidewalk);return s+1.2}function Sg(e,t,i,r){let a=t*400,s=i*400,o=a+400,n=s+400,l=(c,f)=>c>=a&&c<o&&f>=s&&f<n,d={asphalt:new gt,walk:new gt,prom:new gt,curb:new gt,mark:new gt,dirt:new gt,wood:new gt,ballast:new gt,rail:new gt,paving:new gt},h=jt();for(let c of e.roads){let f=c.pts,v=!1;for(let w=0;w<f.length-1&&!v;w++)l((f[w].x+f[w+1].x)/2,(f[w].z+f[w+1].z)/2)&&(v=!0);if(!v)continue;let m=w=>l((f[w].x+f[w+1].x)/2,(f[w].z+f[w+1].z)/2),g=c.def.kind,x=ho(e,c,c.a),_=ho(e,c,c.b),y=w=>w<x||w>c.length-_,S=c.lift+c.idx%7*.0015+(c.bridge?.13:0);if(g==="ferrovia"){qs(c,d.ballast,-1.6,1.6,.05,3,m);for(let w of[-.72,.72])qs(c,d.rail,w-.04,w+.04,.22,1,m)}else if(g==="pedonal"){let w=f[f.length>>1],M=xt(h.cover,w.x,w.z,"sand")>.5,b=xt(h.cover,w.x,w.z,"paved")<.15&&!c.def.paving,E=M?d.wood:b||c.def.unpaved?d.dirt:d.walk,R=(T,N)=>{let F=e.nearest(T,N,c.halfW+1,!1,I=>I.drivable&&I.def.kind!=="pedonal"&&!I.bridge&&!I.tunnel);return!!F&&F.d<c.halfW+.3};qs(c,E,-c.halfW,c.halfW,M?.3:.05+S,M?2:3,T=>{if(!m(T))return!1;let N=f[T],F=f[T+1],I=Math.max(1,Math.ceil(Math.hypot(F.x-N.x,F.z-N.z)/2));for(let U=0;U<=I;U++)if(R(N.x+(F.x-N.x)*U/I,N.z+(F.z-N.z)*U/I))return!1;return!0})}else{if(qs(c,c.def.unpaved?d.dirt:c.def.paving?d.paving:d.asphalt,-c.halfW,c.halfW,S,6,m,!0),c.sidewalk>0)for(let w of[-1,1]){let M=c.def.promenade&&w===c.def.promSide,b=M?9:0,E=M?d.prom:d.walk,R=U=>m(U)&&!y(f[U].s)&&!y(f[U+1].s),T=c.sidewalk+b,N=f.map(U=>{for(let G=.6;G<=T+.01;G+=.8){let L=U.x-U.tz*w*(c.halfW+G),j=U.z+U.tx*w*(c.halfW+G),B=e.nearest(L,j,3,!1,X=>X!==c&&X.drivable&&X.def.kind!=="pedonal");if(B&&B.d<.4)return Math.max(0,G-.9)}return T}),F=U=>R(U)&&N[U]>.3&&N[U+1]>.3,I=(U,G)=>{let L=e.nearest(U,G,3,!1,j=>j!==c&&j.drivable&&j.def.kind!=="pedonal");return!!L&&L.d<.2};for(let U=0;U<f.length-1;U++){if(!F(U))continue;let G=f[U],L=f[U+1],j=Math.max(1,Math.ceil((L.s-G.s)/2.5));for(let B=0;B<j;B++){let X=B/j,K=(B+1)/j,re=(ke,et)=>{let z=G.x+(L.x-G.x)*ke,A=G.z+(L.z-G.z)*ke,P=G.tx+(L.tx-G.tx)*ke;return[z-(G.tz+(L.tz-G.tz)*ke)*et,G.y+(L.y-G.y)*ke+.27+S,A+P*et]},W=N[U]+(N[U+1]-N[U])*X,J=N[U]+(N[U+1]-N[U])*K,ae=w*c.halfW,ve=w*(c.halfW+W),he=w*(c.halfW+J),ee=re((X+K)/2,w*(c.halfW+(W+J)/4)),Se=re((X+K)/2,w*(c.halfW+(W+J)/2-.3));if(I(ee[0],ee[2])||I(Se[0],Se[2]))continue;let We=G.s+(L.s-G.s)*X,xe=G.s+(L.s-G.s)*K,st=re(X,ae),se=re(X,ve),fe=re(K,he),de=re(K,ae),we=w<0?[se,st,de,fe]:[st,se,fe,de],_e=ke=>ke/3,qe=w<0?[[_e(ve),We/3],[_e(ae),We/3],[_e(ae),xe/3],[_e(he),xe/3]]:[[_e(ae),We/3],[_e(ve),We/3],[_e(he),xe/3],[_e(ae),xe/3]];E.quad(we,[0,1,0],qe)}}bg(c,d.curb,w,R)}if(!c.def.unpaved&&c.halfW>=2.6&&g!=="servico"){let w=(E,R)=>{let T=e.nearest(E,R,.3,!1,N=>N!==c&&N.drivable&&N.def.kind!=="pedonal"&&!N.tunnel);return!!T&&T.d<-.3},M=E=>R=>{if(!m(R)||y(f[R].s)||y(f[R+1].s))return!1;for(let T of[f[R],f[R+1]])if(w(T.x-T.tz*E,T.z+T.tx*E))return!1;return!0},b=c.def.oneway?null:g==="avenida"||g==="via"?0:3;b!==null&&uo(c,d.mark,0,b,g==="avenida"?.1:.07,S,M(0)),g!=="via"&&g!=="avenida"&&c.sidewalk||(uo(c,d.mark,c.halfW-.35,0,.07,S,M(c.halfW-.35)),uo(c,d.mark,-(c.halfW-.35),0,.07,S,M(-(c.halfW-.35))))}}}for(let[c,f]of e.nodes){let v=f.filter(S=>S.drivable&&!S.def.unpaved&&S.def.kind!=="servico"&&!S.bridge);if(v.length<3&&!(v.length===2&&ho(e,v[0],c)>0))continue;let m=v[0],g=m.a===c?m.pts[0]:m.pts[m.pts.length-1];if(!l(g.x,g.z))continue;let x=0,_=0,y=g.y;for(let S of v){x=Math.max(x,S.halfW),_=Math.max(_,S.lift+.012);let w=S.a===c?S.pts[0]:S.pts[S.pts.length-1];y=Math.max(y,w.y)}for(let S=0;S<18;S++){let w=S/18*Math.PI*2,M=(S+1)/18*Math.PI*2,b=y+.12+_;d.asphalt.triN([[g.x,b,g.z],[g.x+Math.cos(w)*x*1.08,b,g.z+Math.sin(w)*x*1.08],[g.x+Math.cos(M)*x*1.08,b,g.z+Math.sin(M)*x*1.08]],[[g.x/6,g.z/6],[(g.x+Math.cos(w)*x)/6,(g.z+Math.sin(w)*x)/6],[(g.x+Math.cos(M)*x)/6,(g.z+Math.sin(M)*x)/6]],[0,1,0])}}for(let[c,f]of h.infra.crossings){if(!l(c,f))continue;let v=e.nearest(c,f,2,!1,w=>w.cars);if(!v)continue;let m=v.road.pts[v.seg],g=v.y+.12+v.road.lift+.02,x=-m.tz,_=m.tx,y=c,S=f;for(let w=-v.road.halfW+.5;w<=v.road.halfW-.4;w+=1){let M=y+x*w,b=S+_*w;d.mark.quad([[M-m.tx*1.5-x*.25,g,b-m.tz*1.5-_*.25],[M+m.tx*1.5-x*.25,g,b+m.tz*1.5-_*.25],[M+m.tx*1.5+x*.25,g,b+m.tz*1.5+_*.25],[M-m.tx*1.5+x*.25,g,b-m.tz*1.5+_*.25]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}}let u=[],p=(c,f)=>{let v=c.build();v&&u.push([v,f])};return p(d.asphalt,r.road),p(d.walk,r.sidewalk),p(d.prom,r.promenade),p(d.curb,r.curb),p(d.mark,r.marking),p(d.dirt,r.dirt),p(d.wood,r.boardwalk),p(d.ballast,r.ballast),p(d.rail,r.rail),p(d.paving,r.paving),u}function qs(e,t,i,r,a,s,o,n=!1){let l=e.pts,d=c=>l[c].y+.12+a,h=typeof i=="number"?()=>i:i,u=typeof r=="number"?()=>r:r;for(let c=0;c<l.length-1;c++){if(!o(c))continue;let f=l[c],v=l[c+1],m=h(c),g=u(c),x=h(c+1),_=u(c+1),y=[[f.x-f.tz*m,d(c),f.z+f.tx*m],[f.x-f.tz*g,d(c),f.z+f.tx*g],[v.x-v.tz*_,d(c+1),v.z+v.tx*_],[v.x-v.tz*x,d(c+1),v.z+v.tx*x]];if(n){let S=v.x-f.x,w=v.z-f.z;if(S*(y[3][0]-y[0][0])+w*(y[3][2]-y[0][2])<=0||S*(y[2][0]-y[1][0])+w*(y[2][2]-y[1][2])<=0)continue}t.quad(y,[0,1,0],[[m/s,f.s/s],[g/s,f.s/s],[_/s,v.s/s],[x/s,v.s/s]])}if(!n)return;let p=Math.max(Math.abs(h(0)),Math.abs(u(0)));for(let c=1;c<l.length-1;c++){if(!o(c-1)&&!o(c))continue;let f=l[c-1],v=l[c],m=l[c+1],g=v.x-f.x,x=v.z-f.z,_=m.x-v.x,y=m.z-v.z,S=Math.hypot(g,x),w=Math.hypot(_,y);if(S<.001||w<.001||(g*_+x*y)/(S*w)>.9)continue;let M=d(c)-.004;for(let b=0;b<16;b++){let E=b/16*Math.PI*2,R=(b+1)/16*Math.PI*2,T=[v.x+Math.cos(E)*p,M,v.z+Math.sin(E)*p],N=[v.x+Math.cos(R)*p,M,v.z+Math.sin(R)*p];t.triN([[v.x,M,v.z],T,N],[[v.x/s,v.z/s],[T[0]/s,T[2]/s],[N[0]/s,N[2]/s]],[0,1,0])}}}function bg(e,t,i,r){let a=e.pts,s=i*e.halfW;for(let o=0;o<a.length-1;o++){if(!r(o))continue;let n=a[o],l=a[o+1],d=n.y+.1+e.lift,h=l.y+.1+e.lift,u=.18,p=[n.x-n.tz*s,n.z+n.tx*s],c=[l.x-l.tz*s,l.z+l.tx*s];t.quad([[p[0],d,p[1]],[c[0],h,c[1]],[c[0],h+u,c[1]],[p[0],d+u,p[1]]],[n.tz*i,0,-n.tx*i],[[0,0],[1,0],[1,.1],[0,.1]])}}function uo(e,t,i,r,a,s,o){let n=e.pts;for(let l=0;l<n.length-1;l++){if(!o(l))continue;let d=n[l],h=n[l+1];if(r>0&&Math.floor(d.s/r)%2==1)continue;let u=d.y+.135+s,p=h.y+.135+s,c=[[d.x-d.tz*(i-a),u,d.z+d.tx*(i-a)],[d.x-d.tz*(i+a),u,d.z+d.tx*(i+a)],[h.x-h.tz*(i+a),p,h.z+h.tx*(i+a)],[h.x-h.tz*(i-a),p,h.z+h.tx*(i-a)]];t.quad(c,[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}}var sd=[128,64,32,16],co=[700,1500,3200],wg=class{constructor(e,t){D(this,"net");D(this,"material");D(this,"group",new ht);D(this,"tiles",[]);D(this,"queue",[]);D(this,"builtCount",0);this.net=e,this.material=t,this.group.name="terreno";for(let i=Tt.minX;i<Tt.maxX;i+=800)for(let r=Tt.minZ;r<Tt.maxZ;r+=800){let a={ix:i,iz:r,cx:i+400,cz:r+400,lod:-1,mesh:null,empty:!1,pending:-1},s=-1/0;for(let o=0;o<=4;o++)for(let n=0;n<=4;n++)s=Math.max(s,Kr(i+o/4*800,r+n/4*800));a.empty=s<-9,this.tiles.push(a)}}desiredLod(e,t,i){let r=Math.max(0,Math.hypot(e.cx-t,e.cz-i)-400);for(let a=0;a<co.length;a++)if(r<co[a]+(e.lod>=0&&e.lod<=a?120:-0))return a;return co.length}update(e,t,i=6,r=0){for(let s of this.tiles){if(s.empty)continue;let o=Math.min(sd.length-1,this.desiredLod(s,e,t)+r);o!==s.lod&&o!==s.pending&&(s.pending=o,this.queue=this.queue.filter(n=>n.tile!==s),this.queue.push({tile:s,lod:o}))}if(!this.queue.length)return;this.queue.sort((s,o)=>s.lod-o.lod||Math.hypot(s.tile.cx-e,s.tile.cz-t)-Math.hypot(o.tile.cx-e,o.tile.cz-t));let a=performance.now();for(;this.queue.length&&performance.now()-a<i;){let s=this.queue.shift();this.build(s.tile,s.lod)}}buildAllNear(e,t,i=0){this.update(e,t,1e9,i)}get pendingCount(){return this.queue.length}build(e,t){let i=sd[t],r=this.makeGeometry(e.ix,e.iz,i);e.mesh&&(e.mesh.geometry.dispose(),this.group.remove(e.mesh));let a=new Ze(r,this.material);a.receiveShadow=!0,a.castShadow=t<=1,a.name=`terreno_${e.ix}_${e.iz}_L${t}`,a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),e.mesh=a,e.lod=t,e.pending=-1,this.builtCount++}makeGeometry(e,t,i){let r=i+1,a=800/i,s=r*r+r*4,o=new Float32Array(s*3),n=new Float32Array(s*3),l=new Float32Array(s*3),d=new Float32Array((r+2)*(r+2));for(let m=-1;m<=r;m++)for(let g=-1;g<=r;g++)d[(m+1)*(r+2)+(g+1)]=this.net.ground(e+g*a,t+m*a);let h=(m,g)=>d[(g+1)*(r+2)+(m+1)],u=0;for(let m=0;m<r;m++)for(let g=0;g<r;g++){let x=e+g*a,_=t+m*a,y=h(g,m);o[u*3]=x,o[u*3+1]=y,o[u*3+2]=_;let S=h(g+1,m)-h(g-1,m),w=h(g,m+1)-h(g,m-1),M=Math.hypot(S,2*a,w);n[u*3]=-S/M,n[u*3+1]=2*a/M,n[u*3+2]=-w/M;let b=1-2*a/M;l[u*3]=0,l[u*3+1]=Math.min(1,Math.max(0,b-.3)*2.2),l[u*3+2]=0,u++}let p=u,c=[];for(let m=0;m<r;m++)c.push([m,0]);for(let m=0;m<r;m++)c.push([r-1,m]);for(let m=r-1;m>=0;m--)c.push([m,r-1]);for(let m=r-1;m>=0;m--)c.push([0,m]);for(let[m,g]of c){let x=g*r+m;o[u*3]=o[x*3],o[u*3+1]=o[x*3+1]-6,o[u*3+2]=o[x*3+2],n.set(n.subarray(x*3,x*3+3),u*3),l.set(l.subarray(x*3,x*3+3),u*3),u++}let f=[];for(let m=0;m<i;m++)for(let g=0;g<i;g++){let x=m*r+g,_=x+1,y=x+r,S=y+1;f.push(x,y,_,_,y,S)}for(let m=0;m<c.length-1;m++){let[g,x]=c[m],[_,y]=c[m+1],S=x*r+g,w=y*r+_,M=p+m,b=p+m+1;f.push(S,M,w,w,M,b,S,w,M,w,b,M)}let v=new wt;return v.setAttribute("position",new ti(o.subarray(0,u*3),3)),v.setAttribute("normal",new ti(n.subarray(0,u*3),3)),v.setAttribute("splat",new ti(l.subarray(0,u*3),3)),v.setIndex(f),v.computeBoundingSphere(),v.computeBoundingBox(),v}dispose(){for(let e of this.tiles)e.mesh&&(e.mesh.geometry.dispose(),this.group.remove(e.mesh),e.mesh=null,e.lod=-1)}},po=e=>oi.find(t=>t.id===e);function Tg(e,t,i,r){var f;let a=jt(),s=new ht;s.name="marcos";let o=[],n=(v,m,g=0,x=0,_=0,y=s)=>{let S=new Ze(v,m);return S.position.set(g,x,_),S.castShadow=!0,S.receiveShadow=!0,y.add(S),S};{let v=po("relogio").pos,m=Math.max(e.ground(v.x,v.z),e.surface(v.x,v.z)-.02),g=new ht;g.position.set(v.x,m,v.z),s.add(g);{let x=new Ge(15,1.2,15),_=x.getAttribute("uv");for(let y=0;y<_.count;y++)_.setXY(y,_.getX(y)*5,_.getY(y)*5);n(x,t.promenade,0,-.59,0,g)}n(new Ge(5.6,1,5.6),t.stone,0,.5,0,g),n(new Ge(3.8,16,3.8),t.white,0,9,0,g);for(let x of[-1,1])for(let _ of[-1,1])n(new Ge(.55,16.4,.55),t.stone,x*1.85,9,_*1.85,g);n(new Ge(4.6,.5,4.6),t.stone,0,17.2,0,g),n(new Ge(3.6,3.6,3.6),t.white,0,19.2,0,g),n(new Ge(4,.35,4),t.stone,0,21.15,0,g),n(new lt(.9,1.2,1.2,12),t.white,0,21.9,0,g),n(new Ut(.35,12,8),t.metal,0,22.8,0,g);for(let x=0;x<4;x++){let _=new ht;_.rotation.y=x*Math.PI/2,g.add(_),n(new Pl(1.25,32),t.clock,0,19.2,1.82,_);let y=new ht;y.position.set(0,19.2,1.86),_.add(y),n(new Ge(.1,.7,.03).translate(0,.33,0),t.darkMetal,0,0,0,y);let S=new ht;S.position.set(0,19.2,1.88),_.add(S),n(new Ge(.06,1,.03).translate(0,.48,0),t.darkMetal,0,0,0,S),y.userData.kind="h",S.userData.kind="m",o.push(y,S);for(let w=0;w<4;w++)n(new Ge(.5,2.2,.08),t.glass,0,4+w*3.2,1.92,_);n(new Ge(1.2,2.4,.1),t.wood,0,2.2,1.95,_)}i.add({kind:"box",x:v.x,z:v.z,hx:2.8,hz:2.8,angle:0,y0:m-5,y1:m+24,id:"relogio"})}{let v=new gt,m=new gt,g=new gt,x=e.roads.filter(S=>S.bridge&&S.def.kind!=="pedonal");for(let S of x){let w=S.pts,M=S.halfW+S.sidewalk,b=-999;for(let E=0;E<w.length-1;E++){let R=w[E],T=w[E+1],N=(R.x+T.x)/2,F=(R.z+T.z)/2,I=(R.y+T.y)/2,U=Math.hypot(T.x-R.x,T.z-R.z),G=Math.atan2(T.x-R.x,T.z-R.z);v.box(N,I-.45,F,M+.4,.55,U/2+.05,G,4);for(let j of[-1,1])v.box(N-R.tz*j*(M+.25),I+.75,F+R.tx*j*(M+.25),.18,.55,U/2+.02,G,4);let L=e.ground(R.x,R.z);if(R.y-L>3&&R.s-b>32){b=R.s;let j=R.y-L+4;for(let B of S.halfW>4?[-1,1]:[0])m.box(R.x-R.tz*B*M*.55,L-4+j/2-.9,R.z+R.tx*B*M*.55,.9,j/2,.9,G,2)}}}let _=e.findByName("Ponte Edgar Cardoso",S=>S.bridge);if(_.length){let S=_.flatMap(T=>T.pts.map(N=>({p:N,r:T}))),w=Math.max(...S.map(T=>T.p.y)),M=S.find(T=>T.p.y>=w-.01).r,b=M.pts.map((T,N)=>T.y>=w-.5?N:-1).filter(T=>T>=0),E={p:M.pts[b[b.length>>1]],r:M},R={x:E.p.tx,z:E.p.tz};for(let T of[-1,1]){let N=E.p.x+R.x*T*112.5,F=E.p.z+R.z*T*112.5,I=e.nearest(N,F,20,!0,re=>re.bridge),U=I?I.y:E.p.y-4,G=e.ground(N,F),L=U+48,j=Math.atan2(R.x,R.z),B=((I==null?void 0:I.road.halfW)??7)+((I==null?void 0:I.road.sidewalk)??1.4)+1.6;for(let re of[-1,1]){let W=-R.z*re*B,J=R.x*re*B,ae=(he,ee)=>{let Se=e.nearest(he,ee,12,!0,We=>We.drivable&&!We.tunnel&&We.def.kind!=="pedonal");return!Se||Se.d>1.4};if(!ae(N+W,F+J))for(let he=1;he<=8;he++){let ee=(B+he*1.5)/B;if(ae(N+W*ee,F+J*ee)){W*=ee,J*=ee;break}}let ve=n(new Ge(2.4,L-G+6,3.4),t.concrete,N+W,(L+G-6)/2,F+J);ve.rotation.y=j,i.add({kind:"box",x:N+W,z:F+J,hx:1.3,hz:1.8,angle:j,y0:G-10,y1:L,id:"pilar"});for(let he=-9;he<=9;he++){if(he===0)continue;let ee=N+R.x*he*11.5,Se=F+R.z*he*11.5,We=e.nearest(ee,Se,20,!0,ke=>ke.bridge);if(!We)continue;let xe=N+W,st=L-4-Math.abs(he)*.9,se=F+J,fe=ee+W*.92,de=We.y+.6,we=Se+J*.92,_e=new lt(.07,.07,Math.hypot(fe-xe,de-st,we-se),4),qe=new Qe().lookAt(new O(xe,st,se),new O(fe,de,we),new O(0,1,0));qe.multiply(new Qe().makeRotationX(Math.PI/2)),qe.setPosition((xe+fe)/2,(st+de)/2,(se+we)/2),g.addGeometry(_e,qe)}}let X=n(new Ge(B*2+2.4,2.2,2.6),t.concrete,N,L-2,F);X.rotation.y=j;let K=n(new Ge(B*2+2.4,1.6,2.4),t.concrete,N,U-1.6,F);K.rotation.y=j}}let y=new gt;for(let S of e.roads.filter(w=>w.bridge&&w.def.kind==="pedonal")){let w=S.pts,M=S.halfW,b=-999;for(let E=0;E<w.length-1;E++){let R=w[E],T=w[E+1],N=Math.hypot(T.x-R.x,T.z-R.z);if(N<.05)continue;let F=(R.x+T.x)/2,I=(R.z+T.z)/2,U=(R.y+T.y)/2,G=Math.atan2(T.x-R.x,T.z-R.z);y.box(F,U-.02,I,M+.1,.12,N/2+.03,G,4);let L=e.ground(R.x,R.z),j=R.y-L;if(j>.9)for(let B of[-1,1])y.box(F-R.tz*B*(M+.05),U+1,I+R.tx*B*(M+.05),.04,.04,N/2+.02,G,2);if(R.s-b>=3){b=R.s;for(let B of[-1,1]){let X=R.x-R.tz*B*(M+.05),K=R.z+R.tx*B*(M+.05),re=R.y+(j>.9?1.05:.1),W=Math.min(R.y-.2,e.ground(X,K)-.5);re-W>.2&&y.box(X,(re+W)/2,K,.07,(re-W)/2,.07,G,2)}}}}{let S=y.build();if(S){let w=new Ze(S,t.wood);w.castShadow=!0,w.receiveShadow=!0,w.name="pontes",s.add(w)}}for(let[S,w,M]of[[v,t.concrete,!0],[m,t.concrete,!0],[g,t.white,!1]]){let b=S.build();if(!b)continue;let E=new Ze(b,w);E.castShadow=M,E.receiveShadow=!0,E.name="pontes",s.add(E)}}{let v=new gt,m=new gt,g=new gt;for(let x of a.infra.piers)if(x.line){let _=(x.w??4)>5;for(let y=0;y+3<x.line.length;y+=2){let S=x.line[y],w=x.line[y+1],M=x.line[y+2],b=x.line[y+3],E=Math.hypot(M-S,b-w);if(E<.2)continue;let R=Math.ceil(E/6);for(let T=0;T<R;T++){let N=T/R,F=(T+1)/R,I=S+(M-S)*N,U=w+(b-w)*N,G=S+(M-S)*F,L=w+(b-w)*F,j=(I+G)/2,B=(U+L)/2,X=Math.max(e.ground(j,B),-12),K=_?Math.max(3.2,X+1.5):Math.max(2,X+.9),re=Math.atan2(G-I,L-U);(_?v:m).box(j,(K+X-1)/2,B,(x.w??4)/2,(K-X+1)/2,E/R/2+.05,re,3),_&&i.add({kind:"box",x:j,z:B,hx:(x.w??4)/2,hz:E/R/2,angle:re,y0:X-2,y1:K+.5})}}}else if(x.poly&&x.poly.length>=6){let _=[];for(let M=0;M<x.poly.length;M+=2)_.push({x:x.poly[M],z:x.poly[M+1]});let y=new Gn(_.map(M=>new le(M.x,-M.z))),S=_.reduce((M,b)=>({x:M.x+b.x/_.length,z:M.z+b.z/_.length}),{x:0,z:0}),w=new ql(y,{depth:Math.max(2.2,e.ground(S.x,S.z)+.8)+6,bevelEnabled:!1});w.rotateX(-Math.PI/2),w.translate(0,-6,0),v.addGeometry(w,new Qe)}for(let x of a.infra.walls)for(let _=0;_+3<x.length;_+=2){let y=x[_],S=x[_+1],w=x[_+2],M=x[_+3],b=Math.hypot(w-y,M-S);if(b<.3)continue;let E=(y+w)/2,R=(S+M)/2,T=e.ground(E,R);g.box(E,T+.7,R,.22,1,b/2+.1,Math.atan2(w-y,M-S),2)}for(let[x,_]of[[v,t.breakwater],[m,t.concrete],[g,t.stone]]){let y=x.build();if(!y)continue;let S=new Ze(y,_);S.castShadow=!0,S.receiveShadow=!0,S.name="molhes",s.add(S)}}{let v=new gt,m=new gt;for(let g of a.water){let x=g.r.map(w=>{let M=[];for(let b=0;b<w.length;b+=2)M.push(new le(w[b]/10,w[b+1]/10));return M});if(x[0].length<3)continue;let _;try{_=Wr.triangulateShape(x[0],x.slice(1))}catch{continue}let y=x.flat(),S=g.k==="swimming_pool"?m:v;for(let w of _)S.triN(w.map(M=>[y[M].x,g.l,y[M].y]),w.map(M=>[y[M].x/8,y[M].y/8]),[0,1,0])}for(let[g,x]of[[v,t.water],[m,t.pool]]){let _=g.build();if(!_)continue;let y=new Ze(_,x);y.receiveShadow=!0,y.name="agua_interior",y.renderOrder=2,s.add(y)}}let l;{let v=po("farol").pos,m=e.ground(v.x,v.z);n(new lt(1.7,2.2,15,16),t.white,v.x,m+7.5,v.z),n(new lt(2.1,2.1,.5,16),t.darkMetal,v.x,m+15.2,v.z),n(new lt(1.25,1.25,2.3,12),t.glass,v.x,m+16.6,v.z),n(new Gr(1.6,1.7,12),t.red,v.x,m+18.6,v.z),n(new Ge(9,4.2,7),t.white,v.x+6,m+2.1,v.z),n(new Ge(9.4,.3,7.4),t.red,v.x+6,m+4.3,v.z);let g=new Gr(4,70,16,1,!0);g.rotateZ(Math.PI/2),g.translate(35,0,0),l=new Ze(g,new kr({color:16774080,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2})),l.position.set(v.x,m+16.6,v.z),s.add(l),i.add({kind:"circle",x:v.x,z:v.z,r:2.3,y0:m-2,y1:m+20,id:"farol"})}{let v=e.roads.filter(g=>g.def.promenade),m=0;for(let g of v)for(let x=60;x<g.length&&m<14;x+=320){let _=Math.min(g.pts.length-1,Math.round(x/g.length*(g.pts.length-1))),y=g.pts[_];for(let S=90;S<600;S+=20){let w=y.x-y.tz*g.def.promSide*S,M=y.z+y.tx*g.def.promSide*S,b=e.ground(w,M);if(b<1.6&&b>.5&&xt(a.cover,w,M,"sand")>.6){let E=new ht;E.position.set(w,b,M),s.add(E);for(let R of[-1,1])for(let T of[-1,1])n(new lt(.07,.07,3,5),t.wood,R*.8,1.5,T*.8,E);n(new Ge(2,1.6,2),t.red,0,3.6,0,E),n(new Gr(1.7,.8,4).rotateY(Math.PI/4),t.white,0,4.8,0,E),m++;break}}}}let d=new Map;for(let v of r){let m=`${Math.floor(v.x/50)},${Math.floor(v.z/50)}`,g=d.get(m);g||d.set(m,g=[]),g.push(v)}let h=(v,m,g)=>{let x=Math.floor(v/50),_=Math.floor(m/50);for(let y=x-1;y<=x+1;y++)for(let S=_-1;S<=_+1;S++)for(let w of d.get(`${y},${S}`)??[])if(Math.hypot(w.x-v,w.z-m)<g+Math.max(w.w,w.d)/2){if(ks(v,m,w.poly))return!1;for(let M of w.poly)if(Math.hypot(M.x-v,M.z-m)<g)return!1}return!0};for(let v of qi){let m=((f=oi.find(y=>y.id===v.anchor))==null?void 0:f.pos)??{x:0,z:0},g=m.x+v.offset[0],x=m.z+v.offset[1],_=null;for(let y=0;y<40&&!_;y++)for(let S=0;S<8+y*4&&!_;S++){let w=S/(8+y*4)*Math.PI*2,M=g+Math.cos(w)*y*8,b=x+Math.sin(w)*y*8,E=e.nearest(M,b,18,!1,T=>T.cars);if(!E||E.d<E.road.sidewalk+7||E.d>16||Kh(M,b)!==0||xt(a.cover,M,b,"sand")>.4||e.ground(M,b)<.8||!h(M,b,11)||e.nearest(M,b,6.5,!0))continue;let R=E.road.pts[E.seg];_={x:M,z:b,ang:Math.atan2(R.tz*E.side,-R.tx*E.side)}}_||(_={x:g,z:x,ang:0}),v.pos={x:_.x,z:_.z},v.heading=_.ang}for(let v of qi){let m=e.ground(v.pos.x,v.pos.z),g=new ht;g.position.set(v.pos.x,m,v.pos.z),g.rotation.y=v.heading,s.add(g);let[x,_,y,S,w,M]=v.kind==="cafe"?[9,8,4.2,15918022,"CAF\xC9 MAR LARGO","#7a3e1d"]:v.kind==="stand"?[16,12,6,15265008,"STAND ATL\xC2NTICO","#0e3a5c"]:[14,12,6.5,14209732,"ENTREGAS FOZ","#2f6b4a"],b=new Ee({color:S,roughness:.8});n(new Ge(x,y+3,_),b,0,(y-3)/2,0,g),n(new Ge(x-1.5,y*.6,.1),t.glass,0,y*.4,_/2+.06,g);let E=new Ze(new _i(x*.8,1.1),new Ee({map:mg(w,M,"#ffffff"),emissive:16777215,emissiveIntensity:0}));if(E.position.set(0,y+.6,_/2+.05),g.add(E),n(new Ge(x+.6,.3,_+.6),t.concrete,0,y+.05,0,g),v.kind==="cafe"){let R=new Gr(1.4,.5,8);for(let T=0;T<3;T++)n(new lt(.04,.04,2.3,5),t.metal,-3+T*3,1.15,_/2+3,g),n(R,new Ee({color:T%2?16052714:11740702,roughness:.8}),-3+T*3,2.4,_/2+3,g),n(new lt(.4,.4,.05,10),t.white,-3+T*3,.75,_/2+3,g)}i.add({kind:"box",x:v.pos.x,z:v.pos.z,hx:x/2,hz:_/2,angle:v.heading,y0:m-2,y1:m+y+1,id:v.id})}let u=[],p=po("relogio").pos,c=[];for(let[v,m]of e.nodes){let g=m.filter(S=>S.cars&&!S.bridge);if(g.length<3||!g.some(S=>S.def.kind==="avenida"))continue;let x=g[0],_=x.a===v?x.pts[0]:x.pts[x.pts.length-1];if(xt(a.cover,_.x,_.z,"paved")<.2)continue;let y=Math.hypot(_.x-p.x,_.z-p.z);y>2500||c.some(S=>Math.hypot(S.x-_.x,S.z-_.z)<120)||c.push({x:_.x,z:_.z,d:y,key:v})}c.sort((v,m)=>v.d-m.d);for(let v of c.slice(0,14)){let m=v.key,g=(e.nodes.get(m)??[]).filter(S=>S.cars&&!S.bridge).map(S=>{let w=S.a===m,M=w?S.pts[Math.min(2,S.pts.length-1)]:S.pts[Math.max(0,S.pts.length-3)],b=Math.hypot(M.x-v.x,M.z-v.z)||1;return{r:S,ux:(M.x-v.x)/b,uz:(M.z-v.z)/b,incoming:!S.def.oneway||!w}});if(!g.length)continue;let x=g[0].ux,_=g[0].uz,y=Math.max(...g.map(S=>S.r.halfW))+2.5;for(let S of g){if(!S.incoming)continue;let w=Math.abs(S.ux*x+S.uz*_)>Math.SQRT1_2?"a":"b",M=S.r.halfW+1.4,b=v.x+S.ux*y+S.uz*M,E=v.z+S.uz*y-S.ux*M;if(e.nearest(b,E,0,!1,L=>L.drivable&&L.def.kind!=="pedonal"))continue;let R=e.surface(b,E),T=new Ee({color:4194304,emissive:16719888,emissiveIntensity:0}),N=new Ee({color:4206592,emissive:16752640,emissiveIntensity:0}),F=new Ee({color:12288,emissive:2162528,emissiveIntensity:0});n(new lt(.07,.07,3.2,6),t.darkMetal,b,R+1.6,E);let I=new ht;I.position.set(b,R+3.5,E),I.rotation.y=Math.atan2(S.ux,S.uz);let U=L=>{L.castShadow=!1,I.add(L)};U(new Ze(new Ge(.32,.9,.25),t.darkMetal));let G=(L,j)=>{let B=new Ze(new Ut(.09,8,6),L);B.position.set(0,j,.13),U(B)};G(T,.28),G(N,0),G(F,-.28),s.add(I),u.push({x:v.x,z:v.z,key:m,axis:w,ax:x,az:_,stop:y,red:T,amber:N,green:F}),i.add({kind:"circle",x:b,z:E,r:.12,y0:R,y1:R+4})}}return{group:s,clockHands:o,lighthouseBeam:l,trafficLights:u}}var js=-300;function Eg(e,t,i){let r=new ht;r.name="interior_cafe";let a=new O(i.x,js,i.z);r.position.copy(a);let s=3.4,o=(()=>{let c=document.createElement("canvas");c.width=c.height=256;let f=c.getContext("2d");for(let m=0;m<8;m++)for(let g=0;g<8;g++)f.fillStyle=(m+g)%2?"#e9e4d8":"#2b2b2b",f.fillRect(m*32,g*32,32,32);let v=new ba(c);return v.wrapS=v.wrapT=br,v.repeat.set(6,4.5),v.colorSpace=kt,v})(),n=(()=>{let c=document.createElement("canvas");c.width=c.height=128;let f=c.getContext("2d");f.fillStyle="#f5f2ea",f.fillRect(0,0,128,128),f.strokeStyle="#2357a3",f.lineWidth=5;for(let m=0;m<4;m++)for(let g=0;g<4;g++)f.beginPath(),f.arc(16+m*32,16+g*32,9,0,Math.PI*2),f.stroke();let v=new ba(c);return v.wrapS=v.wrapT=br,v.repeat.set(10,1),v.colorSpace=kt,v})(),l=(c,f,v,m,g)=>{let x=new Ze(c,f);return x.position.set(v,m,g),x.receiveShadow=!0,x.castShadow=!0,r.add(x),x};l(new Ge(12,.2,9),new Ee({map:o,roughness:.4}),0,-.1,0),l(new Ge(12,.2,9),new Ee({color:15921128}),0,3.5,0);let d=new Ee({color:15853266,roughness:.9}),h=new Ee({map:n,roughness:.3});for(let[c,f,v,m]of[[0,-4.5,12,.2],[0,4.5,12,.2],[-6,0,.2,9],[6,0,.2,9]])l(new Ge(v,s,m),d,c,s/2,f),l(new Ge(v===.2?.22:v,1.2,m===.2?.22:m),h,c,.6,f),t.add({kind:"box",x:a.x+c,z:a.z+f,hx:Math.max(v/2,.15),hz:Math.max(m/2,.15),angle:0,y0:-301,y1:-296.6},"interior");let u=e.wood;l(new Ge(5,1.1,.8),u,2.5,.55,-2.8),l(new Ge(5.1,.06,.9),new Ee({color:15263976,roughness:.2,metalness:.1}),2.5,1.13,-2.8),l(new Ge(.7,.5,.45),e.metal,3.5,1.42,-3),l(new Ge(4,1.6,.3),u,2.5,1.8,-4.25),t.add({kind:"box",x:a.x+2.5,z:a.z-2.8,hx:2.5,hz:.45,angle:0,y0:-301,y1:-298.8},"interior");for(let[c,f]of[[-3.5,-1.5],[-3.5,1.8],[0,1.8],[3,1.8]]){l(new lt(.45,.45,.04,16),e.white,c,.75,f),l(new lt(.04,.05,.75,6),e.darkMetal,c,.37,f);for(let v of[-1,1])l(new Ge(.4,.45,.4),u,c+v*.7,.22,f);t.add({kind:"circle",x:a.x+c,z:a.z+f,r:.5,y0:-301,y1:-299},"interior")}l(new Ge(1.4,2.4,.1),new Ee({color:5978916}),-4,1.2,4.38);let p=[];for(let c of[-3,1,4]){let f=new nh(16769712,8,9,1.6);f.position.set(c,3,0),r.add(f),p.push(f),l(new Ut(.15,10,8),new Ee({emissive:16769712,emissiveIntensity:2,color:16777215}),c,3.1,0)}return r.visible=!1,{group:r,origin:a,counter:new O(a.x+2.5,js,a.z-1.9),exit:new O(a.x-4,js,a.z+4.5-1),lights:p,floorY:js}}function Ag(){let e=(i,r,a)=>{let s=new ms(new Uint8Array(i.buffer,i.byteOffset,i.byteLength),r,a,Tr);return s.magFilter=Jt,s.minFilter=wr,s.generateMipmaps=!0,s.wrapS=s.wrapT=mi,s.anisotropy=4,s.needsUpdate=!0,s};if(!N0()){let i=new Uint8Array([0,0,0,255]);return{a:e(i,1,1),b:e(i,1,1),c:e(i,1,1),bounds:new bt(0,0,1,1)}}let t=jt().cover;return{a:e(t.a,t.w,t.h),b:e(t.b,t.w,t.h),c:e(t.c,t.w,t.h),bounds:new bt(t.x0,t.z0,t.w*t.step,t.h*t.step)}}var Ot={uNight:{value:0},uWet:{value:0},uTime:{value:0}};function Fa(e,t){e.onBeforeCompile=i=>{i.uniforms.uWet=Ot.uWet,i.fragmentShader=`uniform float uWet;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.25, uWet);
diffuseColor.rgb *= 1.0 - 0.35 * uWet;`),t==null||t(i)}}var fo=null;function Rg(){if(fo)return fo;let e=cg(),t=new Ee({roughness:.82,metalness:0});t.onBeforeCompile=b=>{b.uniforms.facadeMap={value:e.map},b.uniforms.facadeMask={value:e.mask},b.uniforms.uNight=Ot.uNight,b.uniforms.uWet=Ot.uWet,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fuv;
attribute vec2 fcell;
attribute vec4 ftint;
varying vec2 vFuv;
varying vec2 vFcell;
varying vec4 vFtint;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vFuv = fuv; vFcell = fcell; vFtint = ftint;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D facadeMap; uniform sampler2D facadeMask; uniform float uNight; uniform float uWet;
varying vec2 vFuv; varying vec2 vFcell; varying vec4 vFtint;
float fGlass = 0.0;`).replace("#include <map_fragment>",`
vec2 fu = vFuv;
vec2 cellUv = (vFcell + clamp(fract(fu), 0.004, 0.996)) / 4.0;
vec2 gdx = dFdx(fu) / 4.0, gdy = dFdy(fu) / 4.0;
vec4 fc = textureGrad(facadeMap, cellUv, gdx, gdy);
vec4 fm = textureGrad(facadeMask, cellUv, gdx, gdy);
diffuseColor.rgb *= mix(fc.rgb, fc.rgb * vFtint.rgb, fm.g);
fGlass = fm.r;`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = mix(roughness, 0.06, fGlass);
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.4, uWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec2 wcell = floor(fu) + vec2(vFtint.a * 131.0, vFtint.a * 71.0);
float hsh = fract(sin(dot(wcell, vec2(12.9898, 78.233))) * 43758.5453);
float lit = step(hsh, 0.42) * uNight;
vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(0.85, 0.9, 1.0), step(0.33, hsh));
totalEmissiveRadiance += fGlass * lit * warm * (0.5 + hsh * 1.4);`)},t.customProgramCacheKey=()=>"facade-v1";let i=ug(),r=new Ee({map:i.map,normalMap:i.normal,roughness:.75});Fa(r);let a=Gs(256,[128,126,122]),s=new Ee({map:a.map,normalMap:a.normal,roughness:.9,color:12104876,vertexColors:!0}),o=og(),n=new Ee({map:o.map,normalMap:o.normal,roughness:.92,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Fa(n);let l=id(512,!1),d=new Ee({map:l.map,normalMap:l.normal,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Fa(d);let h=id(512,!0),u=new Ee({map:h.map,normalMap:h.normal,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Fa(u);let p=new Ee({color:13223613,roughness:.8}),c=new Ee({color:15921902,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),f=lg(),v=hg(),m=dg(),g=Gs(256,[150,146,138]),x=new Ee({roughness:.95,vertexColors:!1}),_=Ag();x.onBeforeCompile=b=>{b.uniforms.tSand={value:f.map},b.uniforms.tGrass={value:v.map},b.uniforms.tRock={value:m.map},b.uniforms.tPave={value:g.map},b.uniforms.tWalk={value:l.map},b.uniforms.tCovA={value:_.a},b.uniforms.tCovB={value:_.b},b.uniforms.tCovC={value:_.c},b.uniforms.uCB={value:_.bounds},b.uniforms.uWet=Ot.uWet,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 splat;
varying vec3 vSplat;
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tSand; uniform sampler2D tGrass; uniform sampler2D tRock; uniform sampler2D tPave; uniform sampler2D tWalk; uniform float uWet;
uniform sampler2D tCovA; uniform sampler2D tCovB; uniform sampler2D tCovC; uniform vec4 uCB;
varying vec3 vSplat; varying vec3 vWP;`).replace("#include <map_fragment>",`
vec2 wuv = vWP.xz / 9.0;
vec2 cuv = (vWP.xz - uCB.xy) / uCB.zw;
vec3 ca = texture2D(tCovA, cuv).rgb; // areia, floresta, relva
vec3 cb = texture2D(tCovB, cuv).rgb; // \xE1gua interior, mato, pavimento
vec3 cc = texture2D(tCovC, cuv).rgb; // agr\xEDcola, rocha, zona h\xFAmida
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
float wetMask = max(wetSand * sandW, 0.0);`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = mix(roughness, 0.35, max(wetMask, uWet * 0.6));
diffuseColor.rgb *= 1.0 - 0.3 * uWet;`)},x.customProgramCacheKey=()=>"terrain-v2";let y=Gs(256,[196,188,170]),S={facade:t,roofTiles:r,roofFlat:s,road:n,sidewalk:d,promenade:u,curb:p,marking:c,terrain:x,concrete:new Ee({map:a.map,normalMap:a.normal,roughness:.85,color:13683908}),white:new Ee({color:16052714,roughness:.7}),metal:new Ee({color:10133670,roughness:.35,metalness:.8}),darkMetal:new Ee({color:2830131,roughness:.5,metalness:.6}),glass:new Ee({color:2240576,roughness:.05,metalness:.2,transparent:!0,opacity:.55}),wood:new Ee({color:8016434,roughness:.8}),lampGlow:new Ee({color:16773584,emissive:16767392,emissiveIntensity:0,roughness:.4}),palmTrunk:new Ee({color:9073751,roughness:.95}),palmLeaf:new Ee({color:5208626,roughness:.8,side:2}),pineLeaf:new Ee({color:3100458,roughness:.9}),broadLeaf:new Ee({color:5074480,roughness:.9}),bark:new Ee({color:5915696,roughness:.95}),stone:new Ee({map:y.map,normalMap:y.normal,roughness:.85}),rail:new Ee({color:7037530,roughness:.4,metalness:.7}),clock:new Ee({map:fg(),roughness:.5,emissive:16777215,emissiveIntensity:0}),red:new Ee({color:11740702,roughness:.6}),balcony:new Ee({color:15328990,roughness:.7}),railingGlass:new Ee({color:10467528,roughness:.1,metalness:.1,transparent:!0,opacity:.35,depthWrite:!1})},w={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};S.eucaBark=new Ee({color:12168600,roughness:.9}),S.eucaLeaf=new Ee({color:7309922,roughness:.85}),S.bushLeaf=new Ee({color:5599290,roughness:.95});let M=Gs(256,[150,128,96]);return S.dirt=new Ee({map:M.map,normalMap:M.normal,roughness:1,color:13152400,...w}),S.boardwalk=new Ee({color:10123861,roughness:.85,...w}),S.ballast=new Ee({map:a.map,color:9077624,roughness:1,...w}),S.paving=new Ee({map:l.map,normalMap:l.normal,roughness:.85,color:14209220,...w}),Fa(S.paving),S.water=new Ee({color:2905440,roughness:.08,metalness:.1,transparent:!0,opacity:.88}),S.pool=new Ee({color:4174537,roughness:.05,metalness:0,transparent:!0,opacity:.9}),S.breakwater=new Ee({map:y.map,normalMap:y.normal,color:11052186,roughness:.95}),fo=S,S}var mo=class kd extends Ze{constructor(){let t=kd.SkyShader,i=new Xt({name:t.name,uniforms:cr.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new Ge(1,1,1),i),this.isSky=!0}};mo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Cg=class{constructor(e,t){D(this,"scene");D(this,"sky",new mo);D(this,"sun",new Fp(16777215,3));D(this,"hemi",new Np(12375295,7035461,.8));D(this,"cabinBoost",1);D(this,"stars");D(this,"clouds");D(this,"moon");D(this,"sunDir",new O);D(this,"hour",17.2);D(this,"dayLengthMin",96);D(this,"night",0);D(this,"pmrem");D(this,"envRT",null);D(this,"envScene",new dl);D(this,"envSky",new mo);D(this,"lastEnvHour",-99);D(this,"horizon",new Ue);D(this,"zenith",new Ue);D(this,"cloudUniforms",{uTime:Ot.uTime,uSun:{value:new O},uNight:Ot.uNight,uCover:{value:.45},uColor:{value:new Ue}});this.scene=e;for(let l of[this.sky,this.envSky]){let d=l.material;d.fragmentShader=d.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 24.0 ) ), 1.0 );"),d.needsUpdate=!0}this.sky.scale.setScalar(45e3),this.sky.name="ceu",e.add(this.sky),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,e.add(this.sun,this.sun.target,this.hemi);let i=this.sky.material.uniforms;i.turbidity.value=4,i.rayleigh.value=1.6,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.82,this.envSky.scale.setScalar(1e3);let r=this.envSky.material.uniforms;r.turbidity.value=4,r.rayleigh.value=1.6,r.mieCoefficient.value=.004,r.mieDirectionalG.value=.82,this.envScene.add(this.envSky),this.pmrem=new Kn(t);let a=2500,s=new Float32Array(a*3);for(let l=0;l<a;l++){let d=Math.random()*Math.PI*2,h=Math.acos(Math.random()*.95);s[l*3]=Math.sin(h)*Math.cos(d)*3e4,s[l*3+1]=Math.cos(h)*3e4,s[l*3+2]=Math.sin(h)*Math.sin(d)*3e4}let o=new wt;o.setAttribute("position",new ti(s,3)),this.stars=new Uc(o,new wl({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new Ze(new Ut(500,16,12),new kr({color:15265013,fog:!1})),e.add(this.moon);let n=new Xt({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,side:2,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uSun; uniform float uNight; uniform float uCover; uniform vec3 uColor; varying vec3 vP;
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
        }`});this.clouds=new Ze(new _i(5e4,5e4),n),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=1600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-1,e.add(this.clouds)}update(e,t,i,r,a,s){var u,p;this.hour=(this.hour+e*i*24/(this.dayLengthMin*60))%24;let o=(this.hour-6.3)/12.6*Math.PI;this.sunDir.set(Math.cos(o),Math.sin(o)*.92,Math.max(0,Math.sin(o))*.45+.05).normalize();let n=this.sky.material.uniforms;n.sunPosition.value.copy(this.sunDir),n.turbidity.value=4+s*10,n.rayleigh.value=1.6+s*1.5,this.night=1-Xi(-.12,.1,this.sunDir.y),Ot.uNight.value=Xi(.35,.9,this.night);let l=1-this.night,d=Xi(.35,.02,this.sunDir.y)*l;this.sun.color.setRGB(1,.96-d*.32,.9-d*.55),this.sun.intensity=3.4*Xi(-.02,.15,this.sunDir.y)*(1-s*.65);let h=this.sunDir.clone().multiplyScalar(-1);this.moon.position.copy(t).addScaledVector(h,28e3),this.moon.visible=h.y>-.05,this.sunDir.y<0?(this.sun.position.copy(t).addScaledVector(h,400),this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.25*Xi(0,.3,h.y)*(1-s*.6)):this.sun.position.copy(t).addScaledVector(this.sunDir,400),this.sun.target.position.copy(t),this.hemi.intensity=((.14+.3*l)*(1-s*.25)+.06)*this.cabinBoost,this.hemi.color.setRGB(.55+.35*l,.65+.28*l,1),this.hemi.groundColor.setRGB(.25+.2*l,.22+.15*l,.18+.1*l),this.stars.material.opacity=Lt(this.night*1.3-.3-s,0,1),this.stars.position.copy(t),this.horizon.setRGB(.72,.82,.92).lerp(new Ue(1,.62,.38),d*.8).lerp(new Ue(.03,.05,.09),this.night).lerp(new Ue(.55,.58,.62).multiplyScalar(l*.9+.1),s*.7),this.zenith.setRGB(.25,.45,.8).lerp(new Ue(.01,.02,.05),this.night).lerp(new Ue(.4,.42,.46).multiplyScalar(l+.1),s*.7),this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uCover.value=.4+s*.5,this.cloudUniforms.uColor.value.copy(this.horizon).lerp(new Ue(1,1,1),l*.55*(1-s*.5)),this.clouds.position.x=t.x,this.clouds.position.z=t.z,this.sky.position.copy(t),r&&Math.abs(this.hour-this.lastEnvHour)>.25?(this.lastEnvHour=this.hour,this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.turbidity.value=n.turbidity.value,(u=this.envRT)==null||u.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,.1,2e3),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.12+.26*l):!r&&this.scene.environment&&(this.scene.environment=null,(p=this.envRT)==null||p.dispose(),this.envRT=null,this.lastEnvHour=-99)}forceEnvRefresh(){this.lastEnvHour=-99}};function Pg(e=32){let t=Math.ceil((Tt.maxX-Tt.minX)/e),i=Math.ceil((Tt.maxZ-Tt.minZ)/e),r=new Uint8Array(t*i*4);for(let s=0;s<i;s++)for(let o=0;o<t;o++){let n=Tt.minX+(o+.5)*e,l=Tt.minZ+(s+.5)*e,d=Kr(n,l),h=(s*t+o)*4;r[h]=Math.max(0,Math.min(255,(d+20)/40*255)),r[h+1]=Kh(n,l)===2?255:0,r[h+2]=0,r[h+3]=255}let a=new ms(r,t,i,Tr);return a.magFilter=Jt,a.minFilter=Jt,a.wrapS=a.wrapT=mi,a.needsUpdate=!0,a}var nd=class{constructor(e,t=220){D(this,"mesh");D(this,"uniforms");let i=new _i(16e3,16e3,t,t);i.rotateX(-Math.PI/2);let r=i.getAttribute("position");for(let s=0;s<r.count;s++){let o=r.getX(s)/8e3,n=r.getZ(s)/8e3,l=d=>Math.sign(d)*Math.abs(d)**2.4*8e3;r.setX(s,l(o)),r.setZ(s,l(n))}this.uniforms=cr.merge([Ce.fog,{uDepth:{value:e},uBounds:{value:new bt(Tt.minX,Tt.minZ,Tt.maxX-Tt.minX,Tt.maxZ-Tt.minZ)},uSunDir:{value:new O(0,1,0)},uSunColor:{value:new Ue(1,1,1)},uHorizon:{value:new Ue},uZenith:{value:new Ue},uWave:{value:1},uNightW:{value:0}}]),this.uniforms.uTime=Ot.uTime;let a=new Xt({uniforms:this.uniforms,transparent:!0,fog:!0,vertexShader:`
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
          // espuma: rebenta\xE7\xE3o junto \xE0 costa e cristas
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
        }`});this.mesh=new Ze(i,a),this.mesh.name="oceano",this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}update(e,t,i,r,a,s,o){this.mesh.position.set(Math.round(e.x/40)*40,0,Math.round(e.z/40)*40),this.uniforms.uSunDir.value.copy(t),this.uniforms.uSunColor.value.copy(i),this.uniforms.uHorizon.value.copy(r),this.uniforms.uZenith.value.copy(a),this.uniforms.uNightW.value=s,this.uniforms.uWave.value=o}},Lg=class{constructor(e=6e3){D(this,"mesh");D(this,"intensity",0);D(this,"target",0);D(this,"pos");D(this,"count");this.count=e,this.pos=new Float32Array(e*6);for(let i=0;i<e;i++)this.respawn(i,0,0,0,!0);let t=new wt;t.setAttribute("position",new ti(this.pos,3)),this.mesh=new zc(t,new _l({color:11187392,transparent:!0,opacity:0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}respawn(e,t,i,r,a=!1){let s=t+(Math.random()-.5)*60,o=r+(Math.random()-.5)*60,n=i+(a?Math.random()*40-5:30+Math.random()*10),l=this.pos;l[e*6]=s,l[e*6+1]=n,l[e*6+2]=o,l[e*6+3]=s+.05,l[e*6+4]=n-.7,l[e*6+5]=o+.1}setCount(e){this.mesh.geometry.setDrawRange(0,Math.floor(this.count*e)*2)}update(e,t){this.intensity+=(this.target-this.intensity)*Math.min(1,e*.3),Ot.uWet.value+=(+(this.intensity>.15)*this.intensity-Ot.uWet.value)*Math.min(1,e*.08);let i=this.intensity>.02;if(this.mesh.visible=i,!i)return;this.mesh.material.opacity=.5*this.intensity;let r=this.pos,a=22*e;for(let s=0;s<this.count;s++)r[s*6+1]-=a,r[s*6+4]-=a,r[s*6]+=e*1.5,r[s*6+3]+=e*1.5,(r[s*6+1]<t.y-8||Math.abs(r[s*6]-t.x)>32||Math.abs(r[s*6+2]-t.z)>32)&&this.respawn(s,t.x,t.y,t.z);this.mesh.geometry.getAttribute("position").needsUpdate=!0}},vr={baixo:{id:"baixo",label:"Baixo",pixelRatio:.75,shadows:!1,shadowMap:512,shadowRange:40,sectorRadius:700,farClip:6e3,terrainLodBias:1,treeDensity:.25,detail:!1,envMap:!1,oceanSegments:110,rainFrac:.25,traffic:8,pedestrians:10,streetLights:0,bloom:!1},equilibrado:{id:"equilibrado",label:"Equilibrado",pixelRatio:1,shadows:!0,shadowMap:1024,shadowRange:70,sectorRadius:1100,farClip:9e3,terrainLodBias:0,treeDensity:.5,detail:!0,envMap:!0,oceanSegments:180,rainFrac:.5,traffic:14,pedestrians:18,streetLights:4,bloom:!1},alto:{id:"alto",label:"Alto",pixelRatio:1.5,shadows:!0,shadowMap:2048,shadowRange:110,sectorRadius:1600,farClip:14e3,terrainLodBias:0,treeDensity:.8,detail:!0,envMap:!0,oceanSegments:240,rainFrac:.8,traffic:22,pedestrians:28,streetLights:8,bloom:!0},ultra:{id:"ultra",label:"Ultra",pixelRatio:2,shadows:!0,shadowMap:4096,shadowRange:160,sectorRadius:2300,farClip:2e4,terrainLodBias:0,treeDensity:1,detail:!0,envMap:!0,oceanSegments:300,rainFrac:1,traffic:30,pedestrians:40,streetLights:12,bloom:!0}},Ys=["baixo","equilibrado","alto","ultra"];function Ig(e,t){return e?t!==void 0&&t<=3?"baixo":"equilibrado":t!==void 0&&t<=4?"alto":"ultra"}var od=["seguimento","primeira"],ld=["seguimento","exterior","capo","interior"],Ng={seguimento:"Seguimento",exterior:"Exterior",primeira:"Primeira pessoa",capo:"Cap\xF4",interior:"Interior"},Dg=class{constructor(e){D(this,"cam");D(this,"mode","seguimento");D(this,"yaw",0);D(this,"pitch",.18);D(this,"dist",6);D(this,"lookRel",0);D(this,"trans",1);D(this,"from",new O);D(this,"fromQ",new Qt);D(this,"idle",0);D(this,"headY",0);D(this,"lastPos",new O);D(this,"tmp",new O);D(this,"tmp2",new O);this.cam=e}setMode(e){e!==this.mode&&(this.from.copy(this.cam.position),this.fromQ.copy(this.cam.quaternion),this.trans=0,this.mode=e,(e==="primeira"||e==="interior"||e==="capo")&&(this.pitch=.02,this.lookRel=0))}cycle(e){let t=e?ld:od,i=t.indexOf(this.mode);this.setMode(t[(i+1)%t.length])}ensureValid(e){let t=e?ld:od;t.includes(this.mode)||this.setMode(t[0])}update(e,t,i,r,a,s){let o=this.mode==="primeira"||this.mode==="interior"||this.mode==="capo";this.yaw-=i.dx,this.pitch=Lt(this.pitch+i.dy,o?-1.2:-.35,o?1.2:1.25),i.dx!==0||i.dy!==0?this.idle=0:this.idle+=e,this.dist=Lt(this.dist+r*.8,2.5,18);let n=this.cam,l=this.tmp,d=this.tmp2;if(t.inVehicle&&(this.mode==="interior"||this.mode==="capo")&&t.local&&t.anchors){t.local(this.mode==="interior"?t.anchors.driverHead:t.anchors.hood,l),this.trans>=1&&Math.abs(l.y-this.headY)<.6?this.headY+=(l.y-this.headY)*(1-Math.exp(-14*e)):this.headY=l.y,l.y=this.headY,this.lookRel=Lt(this.lookRel-i.dx,-2.4,2.4),this.idle>1.2&&(this.lookRel*=Math.exp(-3*e),this.pitch+=(.04-this.pitch)*(1-Math.exp(-3*e)));let u=t.yaw+this.lookRel;this.yaw=u,d.set(l.x+Math.sin(u)*10,l.y-Math.sin(this.pitch)*10,l.z+Math.cos(u)*10),n.near=.05}else if(this.mode==="primeira"&&!t.inVehicle)l.set(t.pos.x,t.pos.y+1.62,t.pos.z),d.set(l.x+Math.sin(this.yaw)*Math.cos(this.pitch)*10,l.y-Math.sin(this.pitch)*10,l.z+Math.cos(this.yaw)*Math.cos(this.pitch)*10),n.near=.08;else{n.near=.2;let u=this.mode==="exterior",p=t.inVehicle?Math.max(5.5,t.length*1.25+1.5)*(u?2:1):this.dist,c=t.inVehicle?p+t.speed*(u?0:.05):p;t.inVehicle&&this.idle>(u?6:1.4)&&t.speed>1&&(this.yaw=Xh(this.yaw,t.yaw,u?.6:2.4,e));let f=new O(t.pos.x,t.pos.y+(t.inVehicle?t.height*.85+.5:1.55),t.pos.z),v=t.inVehicle&&!u?Math.max(this.pitch,.08):this.pitch,m=new O(-Math.sin(this.yaw)*Math.cos(v),Math.sin(v),-Math.cos(this.yaw)*Math.cos(v)),g=s.raycast(f.x,f.y,f.z,m.x,m.y,m.z,c+.5);for(let y=1;y<=8;y++){let S=y/8*c,w=f.x+m.x*S;if(f.y+m.y*S<a(w,f.z+m.z*S)+.4){g=Math.min(g,(y-1)/8*c/(c+.5));break}}let x=Math.max(t.inVehicle?1.2:.6,g*(c+.5)-.45);l.copy(f).addScaledVector(m,x);let _=a(l.x,l.z)+.35;l.y<_&&(l.y=_),d.copy(f)}if(this.trans<1){this.trans=Math.min(1,this.trans+e/.45);let u=this.trans*this.trans*(3-2*this.trans);n.position.copy(l),n.lookAt(d);let p=n.quaternion.clone();n.position.lerpVectors(this.from,l,u),n.quaternion.copy(this.fromQ).slerp(p,u)}else n.position.copy(l),n.lookAt(d);let h=t.inVehicle&&this.mode==="interior"?72:62;n.fov+=(h-n.fov)*Math.min(1,e*6),n.updateProjectionMatrix(),this.lastPos.copy(n.position)}};function Jr(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},o={},n=e[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=n;let d=0;for(let h=0;h<e.length;++h){let u=e[h],p=0,c=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(n!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==e[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),c++}if(c!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(i)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,f,h),d+=f}}if(i){let h=0,u=[];for(let p=0;p<e.length;++p){let c=e[p].index;for(let f=0;f<c.count;++f)u.push(c.getX(f)+h);h+=e[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=hd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let c=[];for(let v=0;v<o[h].length;++v)c.push(o[h][v][p]);let f=hd(c);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function hd(e){let t,i,r,a=-1,s=0;for(let d=0;d<e.length;++d){let h=e[d];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=h.itemSize),i!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=h.normalized),r!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*i}let o=new t(s),n=new ti(o,i,r),l=0;for(let d=0;d<e.length;++d){let h=e[d];if(h.isInterleavedBufferAttribute){let u=l/i;for(let p=0,c=h.count;p<c;p++)for(let f=0;f<i;f++){let v=h.getComponent(p,f);n.setComponent(p+u,f,v)}}else o.set(h.array,l);l+=h.count*i}return a!==void 0&&(n.gpuType=a),n}function zg(e,t=1e-4){t=Math.max(t,2**-52);let i={},r=e.getIndex(),a=e.getAttribute("position"),s=r?r.count:a.count,o=0,n=Object.keys(e.attributes),l=[],d=new Map,h=[],u=["getX","getY","getZ","getW"],p=t*.5,c=10**Math.log10(1/t),f=p*c;for(let m=0;m<s;m++){let g=r?r.getX(m):m,x="";for(let _=0,y=n.length;_<y;_++){let S=n[_],w=e.getAttribute(S),M=w.itemSize;for(let b=0;b<M;b++)x+=`${Math.trunc(w[u[b]](g)*c+f)},`}x in i?h.push(i[x]):(l.push(g),i[x]=o,h.push(o),o++)}let v=e.clone();for(let m in e.attributes)v.setAttribute(m,dd(e.attributes[m],l,d));for(let m in e.morphAttributes)v.morphAttributes[m]=e.morphAttributes[m].map(g=>dd(g,l,d));return v.setIndex(h),v}function dd(e,t,i=new Map){let r=e.isInterleavedBufferAttribute,a=r?e.data:e,s=r?a.stride:e.itemSize,o=r?i.get(a):void 0;if(o===void 0){let l=new a.array.constructor(t.length*s);for(let d=0;d<t.length;d++)for(let h=0;h<s;h++)l[d*s+h]=a.array[t[d]*s+h];o=r?new a.constructor(l,s,a.meshPerAttribute):new e.constructor(l,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(a.usage),r&&i.set(a,o)}let n=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return n.name=e.name,r||(n.gpuType=e.gpuType),n}var Ug=[15979187,15384730,14263420,13010498,10512447,9262372,7028514,16769220],Og=[2825486,4861984,1118481,9071162,12558442,10132122,7024154];function ud(e){let t=[2781147,13111342,3114330,15921906,2042167,16096779,8141549,949382,15325380,10169388,7048739,14202110],i=[1976635,3881787,4871528,8154971,1920728,2899536,12759680,5981750],r=o=>o[Math.floor(e()*o.length)%o.length],a=e()<.5?0:1,s=r(a?["comprido","rabo","curto","comprido"]:["curto","rapado","curto","curto","rapado","curto","careca","curto"]);return{skin:r(Ug),shirt:r(t),pants:r(i),hair:r(Og),shoes:r([2236962,3877402,15921906,5921370,8014378]),height:(a?.9:.95)+e()*.13,build:a,hairStyle:s,sleeves:e()<.6?"curtas":"compridas",legs:e()<.78?"calcas":"calcoes",glasses:e()<.18,eyes:r([3875858,5913114,3108751,4877114,2236962])}}var mt=(e,t=0,i=0,r=0,a=1,s=1,o=1,n=0,l=0,d=0)=>{let h=new Qe().compose(new O(t,i,r),new Qt().setFromEuler(new rr(n,l,d)),new O(a,s,o));return e.applyMatrix4(h)},ka=(e,t=18)=>new jl(e.map(([i,r])=>new le(Math.max(5e-4,i),r)),t),xr=(e,t,i,r=12)=>{let a=[];for(let o=0;o<=4;o++){let n=o/4*Math.PI/2;a.push([Math.sin(n)*t,-i-Math.cos(n)*t*.9])}a.reverse();let s=(e+t)/2*1.06;a.push([s,-i*.55],[e,-i*.08]);for(let o=0;o<=4;o++){let n=o/4*Math.PI/2;a.push([Math.cos(n)*e,Math.sin(n)*e*.9])}return ka(a,r)},cd=class{constructor(e){D(this,"root",new ht);D(this,"hips",new ht);D(this,"torso",new ht);D(this,"head",new ht);D(this,"armL",new ht);D(this,"armR",new ht);D(this,"foreL",new ht);D(this,"foreR",new ht);D(this,"legL",new ht);D(this,"legR",new ht);D(this,"shinL",new ht);D(this,"shinR",new ht);D(this,"phase",0);D(this,"mats",[]);D(this,"geos",[]);D(this,"blink",0);D(this,"lids",null);D(this,"idle",0);let t=(e.build??0)>.5,i=e.hairStyle??(t?"comprido":"curto"),r=(e.sleeves??"curtas")==="curtas",a=e.legs==="calcoes",s={skin:new Vi({color:e.skin,roughness:.55,sheen:.25,sheenColor:new Ue(16767168),sheenRoughness:.6}),shirt:new Vi({side:2,color:e.shirt,roughness:.85,sheen:.6,sheenRoughness:.75,sheenColor:new Ue(e.shirt).lerp(new Ue(16777215),.4)}),pants:new Vi({color:e.pants,roughness:.9,sheen:.5,sheenRoughness:.8,sheenColor:new Ue(e.pants).lerp(new Ue(16777215),.3)}),hair:new Vi({color:e.hair,roughness:.5,sheen:1,sheenRoughness:.35,sheenColor:new Ue(e.hair).lerp(new Ue(16777215),.35)}),shoes:new Ee({color:e.shoes,roughness:.45}),sole:new Ee({color:15262940,roughness:.8}),eyeW:new Ee({color:16052714,roughness:.2}),iris:new Ee({color:e.eyes??3875858,roughness:.1}),lips:new Ee({color:new Ue(e.skin).lerp(new Ue(10107707),.45),roughness:.4}),dark:new Ee({color:1381653,roughness:.3,metalness:.4})};this.mats.push(...Object.values(s));let o=new Map,n=(m,g,x)=>{let _=o.get(m);_||o.set(m,_=new Map);let y=_.get(g);y||_.set(g,y=[]),y.push(x)};this.root.add(this.hips),this.hips.position.y=.95,this.hips.add(this.torso,this.legL,this.legR);let l=t?1.12:1;n(this.hips,"pants",mt(new Ut(1,22,14),0,-.01,0,.165*l,.12,.115));for(let m of[-1,1])n(this.hips,"pants",mt(new Ut(1,16,12),m*.062*l,-.04,-.03,.08*l,.09,.058+(t?.008:0)));let d=mt(ka(t?[[0,-.04],[.15,-.02],[.142,.08],[.128,.17],[.14,.27],[.165,.36],[.168,.42],[.175,.5],[.15,.56],[.075,.62],[0,.63]]:[[0,-.04],[.15,-.02],[.152,.08],[.15,.18],[.165,.3],[.185,.4],[.2,.48],[.19,.54],[.16,.585],[.08,.625],[0,.635]],24),0,0,0,1,1,.64);n(this.torso,"shirt",d),n(this.torso,"shirt",mt(new Es(.062,.014,6,18),0,.615,.005,1,1,1,Math.PI/2+.2)),n(this.torso,"skin",mt(new lt(.048,.056,.13,12),0,.66,0)),this.torso.add(this.head),this.head.position.y=.72;let h=this.head;n(h,"skin",mt(ka([[0,-.118],[.05,-.112],[.078,-.085],[.09,-.04],[.098,.01],[.1,.05],[.092,.09],[.07,.118],[.035,.132],[0,.135]],22),0,.02,0,t?.95:1,1,1.08));for(let m of[-1,1])n(h,"skin",mt(new Ut(1,10,8),m*.098,.025,-.005,.014,.032,.022,0,m*.3));n(h,"skin",mt(new Gr(.013,.042,10),0,.018,.106,1,1,1.1,.4)),n(h,"skin",mt(new Ut(.0115,10,8),0,0,.112,1.3,.8,1));for(let m of[-1,1])n(h,"eyeW",mt(new Ut(.0155,12,10),m*.036,.04,.088)),n(h,"iris",mt(new Ut(.0085,10,8),m*.036,.04,.1015,1,1,.5)),n(h,"hair",mt(new Gi(.004,.026,2,6),m*.037,.064,.098,1,1,1,0,0,Math.PI/2+m*.12));let u=Jr([-1,1].map(m=>mt(new Ut(.0165,12,8,0,Math.PI*2,0,Math.PI/2),m*.036,.04,.088)));if(this.lids=new Ze(u,s.skin),this.lids.scale.y=.05,this.lids.position.y=0,h.add(this.lids),this.geos.push(u),n(h,"lips",mt(new Gi(.006,.03,3,8),0,-.032,.098,1,1,.8,0,0,Math.PI/2)),n(h,"lips",mt(new Gi(.0055,.026,3,8),0,-.042,.095,1,1,.8,0,0,Math.PI/2)),e.glasses){for(let m of[-1,1])n(h,"dark",mt(new Es(.02,.0025,5,16),m*.036,.04,.112));n(h,"dark",mt(new lt(.002,.002,.03,4),0,.045,.114,1,1,1,0,0,Math.PI/2));for(let m of[-1,1])n(h,"dark",mt(new lt(.002,.002,.11,4),m*.094,.045,.06,1,1,1,Math.PI/2))}let p=[[0,-.118],[.05,-.112],[.078,-.085],[.09,-.04],[.098,.01],[.1,.05],[.092,.09],[.07,.118],[.035,.132],[0,.135]],c=m=>{if(m<=p[0][1])return 0;for(let g=1;g<p.length;g++)if(m<=p[g][1]){let[x,_]=p[g-1],[y,S]=p[g];return x+(y-x)*(m-_)/(S-_)}return 0},f=(m,g,x,_,y=1.6)=>{let S=N=>{let F=Math.cos(N),I=Math.max(0,F),U=Math.max(0,-F),G=1-Math.abs(F);return(g*I*I+x*U*U+_*G)/(I*I+U*U+G)},w=t?.95:1,M=p[p.length-1][1],b=[],E=[];for(let N=0;N<=64;N++){let F=N/64*Math.PI*2,I=Math.sin(F),U=Math.cos(F),G=S(F),L=c(G)*.995;b.push(I*L*w,G-.004+.02,U*L*1.08);for(let j=0;j<=22;j++){let B=j/22,X=G+(M-G)*(1-(1-B)*(1-B)),K=m*(.35+.65*B**.6)*(1+(y-1)*B*B),re=j===22?0:c(Math.min(X,M-1e-4))*(1+K);b.push(I*re*w,X+.02+K*.06*B+(j===22?c(M-.012)*K*.5:0),U*re*1.08)}}for(let N=0;N<64;N++)for(let F=0;F<23;F++){let I=N*24+F,U=(N+1)*24+F;E.push(I,U,I+1,U,U+1,I+1)}let R=new wt;R.setAttribute("position",new Je(b,3)),R.setIndex(E);let T=zg(R);return R.dispose(),T.computeVertexNormals(),T};if(i==="curto")n(h,"hair",f(.09,.085,-.01,.045,1.5));else if(i==="rapado")n(h,"hair",f(.03,.1,-.01,.05));else if(i==="comprido"){n(h,"hair",f(.09,.095,-.12,-.04)),n(h,"hair",mt(ka([[0,-.17],[.07,-.16],[.1,-.08],[.105,0],[.1,.06],[0,.07]],18),0,0,-.035,1.08,1,.75));for(let m of[-1,1])n(h,"hair",mt(new Gi(.022,.12,3,8),m*.085,-.04,.01,1,1,.8))}else i==="rabo"&&(n(h,"hair",f(.07,.1,-.02,.04)),n(h,"hair",mt(new Gi(.028,.16,4,10),0,-.02,-.125,1,1,1,.35)));let v=t?.185:.215;for(let[m,g,x]of[[this.armL,this.foreL,1],[this.armR,this.foreR,-1]]){m.position.set(x*v,.52,0),this.torso.add(m),n(m,"shirt",mt(new Ut(1,14,10),0,0,0,.062,.06,.06)),r?(n(m,"shirt",mt(new lt(.06,.056,.17,14,1,!0),0,-.075,0)),n(m,"skin",mt(xr(.046,.04,.27),0,-.02,0))):n(m,"shirt",xr(.058,.045,.29)),g.position.y=-.3,m.add(g),n(g,r?"skin":"shirt",xr(.042,.032,.22)),r||n(g,"skin",mt(new lt(.031,.033,.03,10),0,-.235,0)),n(g,"skin",mt(new Ut(1,12,10),0,-.27,.004,.022,.045,.045*.95));for(let _=0;_<4;_++)n(g,"skin",mt(new Gi(.0085,.045-Math.abs(_-1.5)*.006,3,6),.002,-.33,-.028+_*.0185,1,1,1,.12));n(g,"skin",mt(new Gi(.01,.03,3,6),-x*.012,-.28200000000000003,.04,1,1,1,.7,0,-x*.35))}for(let[m,g,x]of[[this.legL,this.shinL,1],[this.legR,this.shinR,-1]])m.position.set(x*.095*l,-.05,0),a?(n(m,"pants",xr(.085,.07,.25)),n(m,"skin",mt(xr(.066,.056,.2),0,-.22,0))):n(m,"pants",xr(.085,.058,.44)),g.position.y=-.44,m.add(g),n(g,a?"skin":"pants",xr(.056,.04,.38)),n(g,a?"skin":"pants",mt(new Ut(1,12,8),0,-.13,-.008,.046,.09,.04)),n(g,"shoes",mt(ka([[0,-.05],[.035,-.05],[.045,-.035],[.047,-.01],[.04,.012],[.025,.025],[0,.028]],14),0,-.415,.045,1.05,1,2.6)),n(g,"sole",mt(new lt(1,1,1,14),0,-.462,.045,.05,.016,.125));for(let[m,g]of o)for(let[x,_]of g){let y=Jr(_.map(w=>{let M=w.index?w.toNonIndexed():w;for(let b of Object.keys(M.attributes))b!=="position"&&b!=="normal"&&M.deleteAttribute(b);return M}));for(let w of _)w.dispose();let S=new Ze(y,s[x]);S.castShadow=x!=="iris"&&x!=="eyeW"&&x!=="lips",m.add(S),this.geos.push(y)}this.root.scale.setScalar(e.height)}animate(e,t,i,r=!1){if(this.blink-=e,this.lids&&(this.blink<-.12&&(this.blink=2+Math.random()*4),this.lids.scale.y=this.blink<0?1:.05),r){this.legL.rotation.x=this.legR.rotation.x=-1.45,this.shinL.rotation.x=this.shinR.rotation.x=1.4,this.armL.rotation.x=this.armR.rotation.x=-.9,this.foreL.rotation.x=this.foreR.rotation.x=-.4,this.hips.position.y=.55,this.torso.rotation.x=-.05;return}this.hips.position.y=.95;let a=Math.min(1,t/5.5),s=t<.1?0:1.6+t*.9;this.phase+=e*s*Math.PI;let o=Math.sin(this.phase),n=Math.min(1,t/1.6)*(.55+a*.35);i?(this.legL.rotation.x=-.6,this.legR.rotation.x=.3,this.shinL.rotation.x=.9,this.shinR.rotation.x=.4,this.armL.rotation.x=-1.2,this.armR.rotation.x=-1):(this.legL.rotation.x=o*n,this.legR.rotation.x=-o*n,this.shinL.rotation.x=Math.max(0,-Math.cos(this.phase))*n*1.3+.05,this.shinR.rotation.x=Math.max(0,Math.cos(this.phase))*n*1.3+.05,this.armL.rotation.x=-o*n*.9,this.armR.rotation.x=o*n*.9,this.foreL.rotation.x=-.25-a*.9,this.foreR.rotation.x=-.25-a*.9,this.hips.position.y=.95+Math.abs(Math.cos(this.phase))*.04*n,this.hips.rotation.y=o*.08*n,this.torso.rotation.y=-o*.12*n,this.head.rotation.y=o*.05*n),t<.1&&!i&&(this.idle=(this.idle+e)%1e3,this.torso.scale.set(1,1+Math.sin(this.idle*1.6)*.008,1)),this.torso.rotation.x=a*.18,this.armL.rotation.z=.1,this.armR.rotation.z=-.1}dispose(){for(let e of this.mats)e.dispose();for(let e of this.geos)e.dispose()}},Fg=class{constructor(e){D(this,"model");D(this,"pos",new O);D(this,"vel",new O);D(this,"yaw",0);D(this,"grounded",!0);D(this,"speed",0);D(this,"radius",.35);D(this,"height",1.8);D(this,"visible",!0);this.model=new cd(e)}step(e,t,i,r,a,s,o,n,l=!0){let d=Math.sin(r),h=Math.cos(r),u=-h,p=d,c=d*i+u*t,f=h*i+p*t,v=Math.hypot(c,f);v>1&&(c/=v,f/=v);let m=a?6:1.9,g=c*m,x=f*m,_=this.grounded?12:2.5;this.vel.x+=(g-this.vel.x)*Math.min(1,_*e),this.vel.z+=(x-this.vel.z)*Math.min(1,_*e),v>.05&&(this.yaw=Xh(this.yaw,Math.atan2(c,f),12,e)),s&&this.grounded&&(this.vel.y=5.2,this.grounded=!1),this.vel.y-=18*e;let y=this.pos.x+this.vel.x*e,S=this.pos.z+this.vel.z*e,w=o(y,S,this.pos.y);l&&w<-.7?(this.vel.x=0,this.vel.z=0):w-this.pos.y>.6&&this.grounded?(this.vel.x*=.2,this.vel.z*=.2):(this.pos.x=y,this.pos.z=S);let M={x:this.pos.x,z:this.pos.z};n.resolveCircle(M,this.radius,this.pos.y,this.height),this.pos.x=M.x,this.pos.z=M.z,this.pos.y+=this.vel.y*e;let b=o(this.pos.x,this.pos.z,this.pos.y);this.pos.y<=b+.02?(this.pos.y=this.grounded?Zo.damp(this.pos.y,b,20,e):b,this.pos.y<b&&(this.pos.y=b),this.vel.y=0,this.grounded=!0):this.pos.y-b>.35?this.grounded=!1:(this.pos.y=Zo.damp(this.pos.y,b,20,e),this.grounded=!0,this.vel.y=Math.min(this.vel.y,0)),this.speed=Math.hypot(this.vel.x,this.vel.z)}sync(e){this.model.root.position.copy(this.pos),this.model.root.rotation.y=this.yaw,this.model.root.visible=this.visible,this.model.animate(e,this.speed,!this.grounded)}},Ba=new O;function pi(e,t,i,r,a,s){let o=2*Math.PI*a/4,n=Math.max(s-2*a,0),l=Math.PI/4;Ba.copy(t),Ba[r]=0,Ba.normalize();let d=.5*o/(o+n),h=1-Ba.angleTo(e)/l;return Math.sign(Ba[i])===1?h*d:n/(o+n)+d+d*(1-h)}var Yi=class Bd extends Ge{constructor(t=1,i=1,r=1,a=2,s=.1){let o=a*2+1;if(s=Math.min(t/2,i/2,r/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:s},o===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let l=new O,d=new O,h=new O(t,i,r).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,c=this.attributes.uv.array,f=u.length/6,v=new O,m=.5/o;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),d.copy(l),d.x-=Math.sign(d.x)*m,d.y-=Math.sign(d.y)*m,d.z-=Math.sign(d.z)*m,d.normalize(),u[g+0]=h.x*Math.sign(l.x)+d.x*s,u[g+1]=h.y*Math.sign(l.y)+d.y*s,u[g+2]=h.z*Math.sign(l.z)+d.z*s,p[g+0]=d.x,p[g+1]=d.y,p[g+2]=d.z,Math.floor(g/f)){case 0:v.set(1,0,0),c[x+0]=pi(v,d,"z","y",s,r),c[x+1]=1-pi(v,d,"y","z",s,i);break;case 1:v.set(-1,0,0),c[x+0]=1-pi(v,d,"z","y",s,r),c[x+1]=1-pi(v,d,"y","z",s,i);break;case 2:v.set(0,1,0),c[x+0]=1-pi(v,d,"x","z",s,t),c[x+1]=pi(v,d,"z","x",s,r);break;case 3:v.set(0,-1,0),c[x+0]=1-pi(v,d,"x","z",s,t),c[x+1]=1-pi(v,d,"z","x",s,r);break;case 4:v.set(0,0,1),c[x+0]=1-pi(v,d,"x","y",s,t),c[x+1]=1-pi(v,d,"y","x",s,i);break;case 5:v.set(0,0,-1),c[x+0]=pi(v,d,"x","y",s,t),c[x+1]=1-pi(v,d,"y","x",s,i)}}static fromJSON(t){return new Bd(t.width,t.height,t.depth,t.segments,t.radius)}},at={tire:new Ee({color:1842206,roughness:.82}),rim:new Ee({color:12567753,roughness:.25,metalness:.9}),glass:new Vi({color:3818571,roughness:.03,metalness:0,transparent:!0,opacity:.5,side:2,depthWrite:!1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,specularIntensity:1}),trim:new Ee({color:1382169,roughness:.6}),chrome:new Ee({color:14540253,roughness:.15,metalness:1}),interior:new Ee({color:2763566,roughness:.85}),seat:new Vi({color:3025704,roughness:.62,sheen:.6,sheenRoughness:.5,sheenColor:new Ue(6971994)}),seatIn:new Vi({color:5591114,roughness:.95,sheen:1,sheenRoughness:.8,sheenColor:new Ue(9077368)}),carpet:new Ee({color:1907999,roughness:1}),pillarIn:new Ee({color:3882047,roughness:.8}),headliner:new Ee({color:12170411,roughness:.95,side:2}),tub:new Ee({color:2500394,roughness:.9,side:2}),wheelGrip:new Ee({color:1118481,roughness:.55}),plate:new Ee({color:16119280,roughness:.5}),liner:new Ee({color:1118740,roughness:.95,side:2}),brake:new Ee({color:3816511,roughness:.45,metalness:.7,side:2}),caliper:new Ee({color:9116186,roughness:.4,metalness:.3}),mirror:new Ee({color:10465468,roughness:.05,metalness:1}),seam:new Ee({color:723981,roughness:.9})};function kg(e){let t=at.glass,i=e?.14:.5,r=e?10134440:3818571;t.opacity!==i&&(t.opacity=i,t.color.setHex(r))}var pd=new Map;function Ha(e){return new Ee({color:e,emissive:e,emissiveIntensity:.05,roughness:.2})}function $s(e,t,i=.06){let r=new Gn;r.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)r.lineTo(e[s][0],e[s][1]);r.closePath();let a=new ql(r,{depth:t-i*2,bevelEnabled:i>0,bevelThickness:i,bevelSize:i*.8,bevelSegments:3,curveSegments:4});return a.rotateY(-Math.PI/2),a.translate((t-i*2)/2,0,0),a.computeVertexNormals(),a}function Bg(e){let t=document.createElement("canvas");t.width=256,t.height=56;let i=t.getContext("2d");i.fillStyle="#f7f7f2",i.fillRect(0,0,256,56),i.fillStyle="#1f3fa0",i.fillRect(0,0,30,56),i.fillStyle="#f2c14e",i.fillRect(222,0,34,56),i.fillStyle="#111",i.font="bold 34px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText(e,128,30);let r=new ba(t);return r.colorSpace=kt,r}function Qr(e,t){if(t<=e[0][0])return e[0][1];for(let i=1;i<e.length;i++)if(t<=e[i][0]){let[r,a]=e[i-1],[s,o]=e[i];return a+(o-a)*(t-r)/Math.max(1e-6,s-r)}return e[e.length-1][1]}function _r(e,t,i,r,a,s){let o=e-(i-a),n=t+s-e;return o>0?r-a+Math.sqrt(Math.max(0,a*a-o*o)):n>0?r-s+Math.sqrt(Math.max(0,s*s-n*n)):r}function Hg(e,t,i){let r=Math.abs(e)-(t-i);return r>0?i-Math.sqrt(Math.max(0,i*i-r*r)):0}function Ga(e,t,i,r={}){let a=r.rings??44,s=r.segs??28,o=2/(r.n??6),n=r.tumble??.08,l=r.tuck??.06,d=[],h=[],u=(c,f)=>{let{hw:v,yb:m,yt:g}=i(c),x=(m+g)/2,_=Math.max(.001,(g-m)/2);for(let y=0;y<s;y++){let S=y/s*Math.PI*2,w=Math.cos(S),M=Math.sin(S),b=Math.sign(M)*Math.abs(M)**+o,E=Math.sign(w)*Math.abs(w)**+o*v;E*=1-n*Math.max(0,b)**2-l*Math.max(0,-b)**2,f.push(E,x+b*_,c)}};for(let c=0;c<=a;c++){let f=c/a;u(e+(t-e)*(.5-.5*Math.cos(Math.PI*f)),d)}for(let c=0;c<a;c++)for(let f=0;f<s;f++){let v=c*s+f,m=c*s+(f+1)%s,g=v+s,x=m+s;h.push(v,m,x,v,x,g)}if(r.hole){let{z0:c,z1:f,frac:v}=r.hole,m=[];for(let g=0;g<h.length;g+=3){let x=0,_=0,y=0;for(let b=0;b<3;b++)x+=d[h[g+b]*3],_+=d[h[g+b]*3+1],y+=d[h[g+b]*3+2];x/=3,_/=3,y/=3;let{hw:S,yb:w,yt:M}=i(y);y>c&&y<f&&_>M-(M-w)*.08&&Math.abs(x)<S*v||m.push(h[g],h[g+1],h[g+2])}h.length=0,h.push(...m)}for(let[c,f]of[[e,!0],[t,!1]]){let v=d.length/3,m=[];u(c,m);let g=0;for(let x=0;x<s;x++)g+=m[x*3+1];d.push(0,g/s,c),d.push(...m);for(let x=0;x<s;x++){let _=v+1+x,y=v+1+(x+1)%s;f?h.push(v,y,_):h.push(v,_,y)}}let p=new wt;return p.setAttribute("position",new Je(d,3)),p.setIndex(h),p.computeVertexNormals(),p}function Gg(e,t){let i=e*.64,r=Math.min(t*.32,e*.16),a=[];a.push(new le(i,-t/2+.01)),a.push(new le(i+(e-i)*.35,-t/2));for(let o=0;o<=6;o++){let n=-Math.PI/2+o/6*Math.PI/2;a.push(new le(e-r+Math.cos(n)*r,-t/2+r+Math.sin(n)*r))}a.push(new le(e+.004,0));for(let o=0;o<=6;o++){let n=o/6*Math.PI/2;a.push(new le(e-r+Math.cos(n)*r,t/2-r+Math.sin(n)*r))}a.push(new le(i+(e-i)*.35,t/2)),a.push(new le(i,t/2-.01));let s=new jl(a,36);return s.rotateZ(Math.PI/2),s}function Vg(e,t,i){let r=e*.64,a=[],s=[];a.push(new Es(r*.97,r*.05,8,36).rotateY(Math.PI/2).translate(t*.42,0,0)),s.push(new lt(r*.95,r*.95,t*.8,28,1,!0).rotateZ(Math.PI/2)),s.push(new lt(r*.72,r*.72,.025,28).rotateZ(Math.PI/2).translate(t*.05,0,0)),a.push(new lt(r*.2,r*.24,.06,16).rotateZ(Math.PI/2).translate(t*.4,0,0)),a.push(new Ut(r*.12,10,6,0,Math.PI*2,0,Math.PI/2).rotateZ(-Math.PI/2).translate(t*.43,0,0));for(let o=0;o<i;o++){let n=o/i*Math.PI*2,l=new Ge(.035,r*.78,r*.16);l.translate(0,r*.55,0),l.rotateZ(0);let d=l.getAttribute("position");for(let u=0;u<d.count;u++){let p=d.getY(u);d.setX(u,d.getX(u)+t*.4-p/r*.05);let c=d.getZ(u);d.setZ(u,c*(1-.35*(p-r*.2)/r))}l.computeVertexNormals(),l.rotateX(n),a.push(l);let h=n+Math.PI/i;a.push(new lt(.012,.012,.02,6).rotateZ(Math.PI/2).translate(t*.44,Math.cos(h)*r*.32,Math.sin(h)*r*.32))}return{rim:a,dark:s}}var fd=class{constructor(e,t,i="AA-00-FZ"){D(this,"def");D(this,"root",new ht);D(this,"body",new ht);D(this,"wheels",[]);D(this,"paint");D(this,"head");D(this,"tail");D(this,"rev");D(this,"indL");D(this,"indR");D(this,"door");D(this,"doorHole",null);D(this,"doorAngle",0);D(this,"doorTarget",0);D(this,"doorDeco",null);D(this,"steeringWheel");D(this,"dashCanvas",null);D(this,"dashTex",null);D(this,"hudMesh",null);D(this,"hudAt",new O);D(this,"dashT",1);D(this,"dashAt",new O);D(this,"dashMesh",null);D(this,"spots",[]);D(this,"drv",{x:0,eye:1,seat:.5,z:0,whY:.8,whZ:.5});D(this,"driver",null);D(this,"anchors",{driverHead:new O,hood:new O,doorOut:new O,exitSide:1});D(this,"belt");D(this,"rF",.3);D(this,"rR",.3);D(this,"boxy",!1);D(this,"damage",0);this.def=e;let r=e.length,a=e.width,s=e.height,o=e.wheelR*.55;this.paint=new Vi({color:t,roughness:.32,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),this.head=Ha(16774880),this.tail=Ha(13635600),this.rev=Ha(16777215),this.indL=Ha(16752640),this.indR=Ha(16752640);let n=e.profile,l=this.boxy=n==="van"||n==="bus"||n==="truck"||n==="camper",d=this.belt=n==="coupe"?.74:n==="bus"?1.05:n==="truck"?1.45:n==="camper"?1.25:n==="van"?1.12:.92,h=n==="coupe"?1.45:n==="bus"?.15:n==="truck"?.45:n==="camper"?.7:n==="van"?.75:n==="wagon"?1.1:.85,u=(H,ne,oe=this.body,be=!0)=>{let Pe=new Ze(H,ne);return Pe.castShadow=be,Pe.receiveShadow=!0,oe.add(Pe),Pe},p=r/2,c=-r/2,f=l?n==="van"||n==="camper"?.32:.16:Math.min(.5,a*.27),v=l?n==="van"||n==="camper"?.24:.14:Math.min(.46,a*.25);this.rF=f,this.rR=v;let m=l?[[c,d],[p-.04,d],[p,d-.06]]:[[c-.02,d-.16],[c+.12,d-.02],[c+.35,d+.02],[p-h,d],[p-h*.45,d-.04],[p-.18,o+.5],[p,o+.34]],g=l?[[c,o+.16],[c+.1,o],[p-.12,o],[p,o+.26]]:[[c-.02,o+.24],[c+.22,o],[p-.3,o],[p,o+.2]],x=n==="truck"||n==="bus"?[e.wheelbase/2,-e.wheelbase/2,...n==="truck"?[-e.wheelbase/2-1.3]:[]]:[e.wheelbase/2,-e.wheelbase/2],_=e.wheelR*1.13,y=H=>{let ne=-1/0;for(let oe of x){let be=H-oe;Math.abs(be)<_&&(ne=Math.max(ne,e.wheelR+Math.sqrt(_*_-be*be)))}return ne},S=p-h-.04,w=n==="bus"?c+.25:n==="hatch"?c+.32:n==="wagon"?c+.3:n==="coupe"?c+.75:c+.2;if(n!=="truck"){let H=a/2*.84,ne=o+.24,oe=d-.01,be=new wt,Pe=[-H,ne,w,H,ne,w,H,ne,S,-H,ne,w,H,ne,S,-H,ne,S,H,ne,w,H,oe,w,H,oe,S,H,ne,w,H,oe,S,H,ne,S,-H,ne,w,-H,oe,S,-H,oe,w,-H,ne,w,-H,ne,S,-H,oe,S,-H,ne,S,H,ne,S,H,oe,S,-H,ne,S,H,oe,S,-H,oe,S,-H,ne,w,H,oe,w,H,ne,w,-H,ne,w,-H,oe,w,H,oe,w];be.setAttribute("position",new Je(Pe,3)),be.computeVertexNormals(),u(be,at.tub,this.body,!1);for(let Le of[-1,1])u(new Yi(a/2*.2,.06,S-w+.04,2,.02).translate(Le*a/2*.91,d-.012,(S+w)/2),this.paint,this.body,!1)}let M=H=>Math.max(Qr(g,H),y(H));u(Ga(c,p,H=>({hw:_r(H,c,p,a/2,f,v),yb:Math.min(M(H),Qr(m,H)-.12),yt:Qr(m,H)}),{n:l?10:5,tumble:l?.03:.1,tuck:l?.02:.08,rings:96,hole:n==="truck"?void 0:{z0:w,z1:S,frac:.86}}),this.paint);let b=l?p-h-(n==="bus"?.05:.35):p-h-(n==="coupe"?.95:.8),E=n==="hatch"?c+.35:n==="wagon"?c+.15:n==="coupe"?c+1.05:c+.05,R=n==="hatch"?c+.15:n==="wagon"?c+.1:n==="coupe"?c+.45:c+.02,T=s-.06;if(n==="truck"){let H=2.1;u($s([[p-H,d],[p-.02,d],[p-.18,T],[p-H,T]],a*.96,.03),at.glass,this.body,!1),u($s([[p-H,T-.02],[p-.18,T-.02],[p-.2,T+.06],[p-H,T+.06]],a*.97,.02),this.paint),u(new Ge(.12,T-d,.12).translate(a*.47,(T+d)/2,p-.15),this.paint),u(new Ge(.12,T-d,.12).translate(-a*.47,(T+d)/2,p-.15),this.paint);let ne=new Ee({color:15659250,roughness:.6}),oe=e.wheelR+_+.04,be=r-H-.35;u(new Ge(+a,s+.1-oe,be).translate(0,(s+.1+oe)/2,c+be/2),ne);for(let Pe of[-1,1])u(new Ge(.14,.22,r-.4).translate(Pe*a*.3,o+.4,0),at.trim)}else{let H=n==="bus"?[[c+.08,d],[p-.05,d-.4],[p-.1,T],[c+.08,T]]:[[R,d],[p-h,d],[b,T],[E,T]],ne=n==="bus"||n==="camper"?.3:.07;if(l)u($s(H,a*.9,.02),at.glass,this.body,!1),u($s([[E-.02,T-.02],[b+.02,T-.02],[b-.05,T+ne],[E+.05,T+ne]],a*.99,.04),this.paint);else{let Le=[[R,d+.01],[E,T],[b,T],[p-h,d+.01]],me=Math.min(.32,(b-E)*.2);u(Ga(R,p-h,Te=>({hw:_r(Te,R,p-h,a*.445,.12,me),yb:d-.04,yt:Qr(Le,Te)}),{n:8,tumble:.16,tuck:0,rings:36,segs:24}),at.glass,this.body,!1),u(Ga(E-.04,b+.04,Te=>({hw:_r(Te,E-.04,b+.04,a*.39,.22,me),yb:T-.03,yt:T+ne-.01+.02*Math.cos(((Te-E)/Math.max(.1,b-E)-.5)*Math.PI)}),{n:4,tumble:.05,tuck:0,rings:24,segs:20}),this.paint)}let oe=(Le,me)=>l?a*.45:_r(Math.min(p-h-.12,Math.max(R+.12,Le)),R,p-h,a*.445,.12,Math.min(.32,(b-E)*.2))*(1-.16*me*me)+.004,be=(Le,me,Te,Ne,De,k,ge,pe,Ie=0,Ve=1)=>{for(let ze of[-1,1]){let tt=new O(ze*(oe(Le,Ie)-ge),me,Le),Ye=new O(ze*(oe(Te,Ve)-ge),Ne,Te),Mt=Ye.clone().sub(tt),rt=Mt.length(),_t=u(new Ge(k,rt+.04,De),pe,this.body,ge===0);_t.position.copy(tt).add(Ye).multiplyScalar(.5),_t.quaternion.setFromUnitVectors(new O(0,1,0),Mt.normalize())}},Pe=(Le,me,Te,Ne,De=.09)=>{be(Le,me,Te,Ne,De,.035,0,this.paint),be(Le,me,Te,Ne,De*1.15,.05,.045,at.pillarIn)};if(n!=="bus"){l&&(Pe(p-h-.04,d,b-.02,T,.08),Pe(R+.08,d,E+.06,T,.12));let Le=(b+E)/2+(n==="coupe"?.2:0);Pe(Le,d,Le,T,.12),l||(Pe(p-h-.03,d+.01,b+.02,T-.01,.08),Pe(R+.14,d+.01,E+.02,T-.01,n==="wagon"?.09:.11)),be(R+.08,d+.02,p-h-.06,d+.02,.05,.06,.04,at.pillarIn,0,0),be(E+.02,T-.03,b-.02,T-.03,.05,.05,.05,at.pillarIn,1,1),u(new Yi(oe((b+E)/2,1)*2-.1,.025,Math.max(.3,b-E-.04),2,.012).translate(0,T-.02,(b+E)/2),at.headliner,this.body,!1),u(new Yi(.16,.02,.09,2,.008).translate(0,T-.04,b-.25),at.pillarIn,this.body,!1),u(new Ge(oe(b,1)*2-.06,.05,.05).translate(0,T-.02,b),at.pillarIn,this.body,!1)}else for(let Le=0;Le<=5;Le++){let me=c+.1+Le*(r-.3)/5;Pe(me,d,me,T,.14)}if(n==="camper"){let Le=new Ee({color:15987178,roughness:.6});u(new Ge(a,s-d+.1,r*.62).translate(0,(s+d)/2,c+r*.31),Le),u(new Ge(a*.98,.7,1.2).translate(0,T-.1,b-.2),Le);let me=new Ee({color:949382,roughness:.5});u(new Ge(a+.01,.12,r*.62).translate(0,d+.25,c+r*.31),me);for(let Te of[c+1.2,c+3])for(let Ne of[-1,1])u(new Ge(.02,.5,.9).translate(Ne*(a/2+.005),d+.85,Te),at.glass,this.body,!1)}}let N=Math.max(p-f-.35,Math.max(...x)+_+.02),F=Math.min(c+v+.35,Math.min(...x)-_-.02);u(Ga(N,p+.025,H=>({hw:_r(H,c-.025,p+.025,a/2+.02,f+.02,v+.02),yb:o+.03,yt:o+.27}),{n:6,tumble:.04,tuck:.04,rings:16,segs:20}),at.trim),u(Ga(c-.025,F,H=>({hw:_r(H,c-.025,p+.025,a/2+.02,f+.02,v+.02),yb:o+.03,yt:o+.27}),{n:6,tumble:.04,tuck:.04,rings:16,segs:20}),at.trim),u(new Ge(a*.42,.14,.04).translate(0,o+.38,p+0-(l?0:.03)),at.trim);let I=new Ee({map:Bg(i),roughness:.5});u(new _i(.52,.12).translate(0,o+.15,p+.052),I,this.body,!1),u(new _i(.52,.12).rotateY(Math.PI).translate(0,o+.42,c-.012-(l?0:.01)),I,this.body,!1);let U=l?.32:.36;for(let H of[-1,1]){let ne=(me,Te,Ne,De,k,ge)=>{let pe=Ne?f:v,Ie=De>.15?4:1;for(let Ve=0;Ve<Ie;Ve++){let ze=me+(Ve+.5-Ie/2)*(De/Ie),tt=Hg(ze,a/2,pe),Ye=Math.abs(ze)-(a/2-pe),Mt=Ye>0?Math.asin(Math.min(1,Ye/pe)):0,rt=u(new Ge(De/Ie+.02,k,.05),ge,this.body,!1);rt.position.set(ze,Te,Ne?p-tt-.006:c+tt+.006),rt.rotation.y=(Ne?1:-1)*Math.sign(ze)*Mt;let _t=u(new Ge(De/Ie+.052,k+.032,.05),at.seam,this.body,!1),Rt=Ne?1:-1;_t.rotation.y=rt.rotation.y,_t.position.copy(rt.position),_t.position.x-=Rt*Math.sin(rt.rotation.y)*.014,_t.position.z-=Rt*Math.cos(rt.rotation.y)*.014}},oe=l?o+.45:Qr(m,p-.1)-.09;ne(H*(a/2-U/2-.06),oe,!0,U,.11,this.head),ne(H*(a/2-U*.4-.05),d-.18,!1,U*.8,.12,this.tail),ne(H*(a/2-.42),Math.max(d-.33,o+.36),!1,.12,.07,this.rev);let be=H>0?this.indL:this.indR;ne(H*(a/2-.07),l?o+.3:oe-.1,!0,.08,.06,be),ne(H*(a/2-.08),d-.3,!1,.08,.07,be);let Pe=l?p-h-.15:p-h-.1,Le=l?a/2:a/2*.9;u(new Yi(.12,.035,.06,2,.012).translate(H*(Le+.05),d+.06,Pe+.01),at.trim,this.body,!1),u(new Yi(.19,.12,.09,3,.035).translate(H*(Le+.15),d+.11,Pe),this.paint),u(new _i(.155,.088).rotateY(Math.PI).translate(H*(Le+.15),d+.11,Pe-.047),at.mirror,this.body,!1)}this.door=new ht;let G=Math.min(1.15,r*.28),L=l?p-h-.1:p-h-.05;this.door.position.set(a/2+.005,0,L);let j=new Ze(new Ge(.05,d-o-.08,G),this.paint);j.position.set(0,(d+o)/2,-G/2),j.castShadow=!0;let B=new Ze(new Ge(.02,(l?T:T-.05)-d-.05,G*.9),at.glass);B.position.set(-.02,(d+T)/2,-G/2);let X=new Ze(new Ge(.03,.03,.16),at.chrome);X.position.set(.03,d-.12,-G+.2);let K=new Ze(new Ge(.02,d-o-.14,G-.06),at.pillarIn);K.position.set(-.035,(d+o)/2+.03,-G/2);let re=l?T:T-.05,W=new Ze(new Ge(.035,.04,G*.92),this.paint);W.position.set(-.02,re-.02,-G/2);let J=new Ze(new Ge(.035,re-d,.04),this.paint);if(J.position.set(-.02,(re+d)/2,-G*.95),this.door.add(j,B,X,K,W,J),this.body.add(this.door),!this.boxy){let H=new Ze(new Ge(.012,d-o-.1,G-.04),at.trim);H.position.set(a/2+.006,(d+o)/2+.01,L-G/2),H.visible=!1,this.body.add(H),this.doorHole=H}{let H=2/(l?10:5),ne=l?.03:.1,oe=l?.02:.08,be=(Ne,De)=>{let k=_r(Ne,c,p,a/2,f,v),ge=Qr(m,Ne),pe=Math.min(M(Ne),ge-.12),Ie=(pe+ge)/2,Ve=Math.max(.001,(ge-pe)/2),ze=Lt((De-Ie)/Ve,-.999,.999),tt=Math.abs(ze)**(1/H);return Math.sqrt(Math.max(0,1-tt*tt))**+H*k*(1-ne*Math.max(0,ze)**2-oe*Math.max(0,-ze)**2)},Pe=[],Le=[],me=[];if(n!=="bus"&&n!=="truck"){let Ne=d-.07;for(let De of[-1,1]){let k=De>0&&!l?me:Pe;for(let Ie of[L-.01,L-G+.01]){let Ve=Math.max(M(Ie)+.06,o+.3);for(let ze=0;ze<10;ze++){let tt=Ve+(Ne-Ve)*ze/10,Ye=Ve+(Ne-Ve)*(ze+1)/10,Mt=be(Ie,tt)+.003,rt=be(Ie,Ye)+.003,_t=Math.hypot(rt-Mt,Ye-tt);k.push(new Ge(.005,_t+.003,.007).rotateZ(-De*Math.atan2(rt-Mt,Ye-tt)).translate(De*(Mt+rt)/2,(tt+Ye)/2,Ie))}}let ge=L-G+.24,pe=d-.13;(De>0&&!l?me:Le).push(new Yi(.026,.032,.15,2,.01).translate(De*(be(ge,pe)+.011),pe,ge))}for(let De of[-.2,.22])Pe.push(new Ge(.5,.014,.02).rotateY(.1).translate(De,d+.045,p-h-.07));l||Pe.push(new lt(.004,.007,.36,5).rotateX(-.55).translate(0,T+.22,E+.25))}Le.push(new lt(.032,.035,.2,12,1,!0).rotateX(Math.PI/2).translate(-a*.3,o+.09,c+.02)),Pe.push(new Pl(.028,12).rotateY(Math.PI).translate(-a*.3,o+.09,c-.075));let Te=Ne=>Jr(Ne.map(De=>De.index?De.toNonIndexed():De).map(De=>(De.deleteAttribute("uv"),De)));if(Pe.length){let Ne=Te(Pe);Ne&&u(Ne,at.seam,this.body,!1)}if(Le.length){let Ne=Te(Le);Ne&&u(Ne,at.chrome,this.body,!1)}if(me.length){let Ne=Te(me.slice(0,-1)),De=Te(me.slice(-1));this.doorDeco=new ht,Ne&&this.doorDeco.add(new Ze(Ne,at.seam)),De&&this.doorDeco.add(new Ze(De,at.chrome)),this.body.add(this.doorDeco)}}let ae=l?p-h-.35:p-h-.3,ve=Math.min(L-G*.65,ae-.88),he=a*.22,ee={seat:[],seatIn:[],interior:[],trim:[],chrome:[],carpet:[]},Se=(H,ne,oe,be,Pe,Le,me,Te=0,Ne=0,De=0)=>{let k=new Yi(H,ne,oe,2,Math.min(be,H/2-.001,ne/2-.001,oe/2-.001));return k.rotateX(Te),k.rotateY(Ne),k.rotateZ(De),k.translate(Pe,Le,me),k},We=Math.min(T-.11,d+.37),xe=Math.max(o+.33,We-.8),st=o+.24,se=Math.max(.35,Math.min(.62,T-xe-.3)),fe=(H,ne,oe=.5)=>{let be=xe;be-st>.2&&ee.trim.push(Se(oe*.7,be-st-.05,.4,.02,H,(be+st)/2-.03,ne)),ee.seat.push(Se(oe,.13,.5,.05,H,be,ne)),ee.seatIn.push(Se(oe*.62,.03,.42,.012,H,be+.07,ne+.01));for(let Te of[-1,1])ee.seat.push(Se(.08,.1,.46,.035,H+Te*(oe/2-.04),be+.08,ne,.05));let Pe=ne-.27,Le=be+.06+se/2;ee.seat.push(Se(oe,se,.12,.05,H,Le,Pe,-.2)),ee.seatIn.push(Se(oe*.6,se*.82,.02,.01,H,Le,Pe+.06+Math.sin(.2)*0,-.2));for(let Te of[-1,1])ee.seat.push(Se(.075,se*.85,.16,.035,H+Te*(oe/2-.035),Le-.02,Pe+.03,-.2));let me=Math.min(T-.14,be+.06+se+.13);if(me-(be+se)>.08){ee.seat.push(Se(oe*.52,.17,.09,.04,H,me,Pe-Math.sin(.2)*se*.6,-.12));for(let Te of[-1,1])ee.chrome.push(new lt(.007,.007,.08,6).translate(H+Te*.07,me-.11,Pe-Math.sin(.2)*se*.55))}ee.trim.push(Se(oe*.9,.06,.44,.02,H,be-.09,ne))};for(let H of[he,-he])fe(H,ve);let de=ve-.95;if((n==="hatch"||n==="wagon"||n==="camper")&&de-.35>c+.55&&fe(0,de,a*.78),n==="bus")for(let H=0;H<8;H++)for(let ne of[-.7,-.25,.7])ee.seat.push(Se(.42,.5,.45,.06,ne,o+.55,ve-1.2-H*1.05));ee.carpet.push(new Ge(a*.86,.03,Math.max(.6,L-.3-(de-.4))).translate(0,o+.2,(L-.3+(de-.4))/2)),ee.interior.push(Se(a*.86,.2,.45,.07,0,d-.08,ae)),ee.interior.push(Se(a*.8,.12,.3,.05,0,d-.24,ae-.1,.25));let we=Math.max(d+.02,We-.27);ee.interior.push(Se(.44,.045,.2,.02,he,we+.09,ae-.14,-.12)),ee.interior.push(Se(.44,Math.max(.04,we-d+.02),.1,.02,he,(we+d)/2-.02,ae-.17));for(let H of[-a*.36,-.07,.07,a*.36])ee.trim.push(Se(.1,.05,.02,.012,H,d-.06,ae-.23));ee.trim.push(Se(.34,.12,.02,.015,-he,d-.2,ae-.22,.25));let _e=Math.max(.5,ae-ve+.05),qe=xe+.13-st;ee.interior.push(Se(.22,qe,_e,.04,0,st+qe/2,ae-.2-_e/2)),ee.trim.push(Se(.24,.2,.06,.02,0,d-.2,ae-.24,.35)),ee.trim.push(Se(.2,.12,.02,.01,0,d+.02,ae-.23,-.15)),ee.chrome.push(new lt(.008,.01,.12,8).translate(0,xe+.19,ve+.32)),ee.trim.push(new Ut(.028,12,10).translate(0,xe+.26,ve+.32)),ee.trim.push(Se(.04,.035,.18,.015,0,xe+.16,ve+.02,-.25));for(let[H,ne]of[[he-.12,.05],[he,.08],[he+.12,.06]])ee.chrome.push(Se(ne,.08,.015,.006,H,o+.32,ae-.02,-.4));for(let H of[-1,1])ee.interior.push(Se(.04,d-o-.3,Math.max(.6,G*.9),.015,H*(a/2-.1),(d+o+.2)/2+.05,ve+.15)),ee.seat.push(Se(.07,.05,.4,.02,H*(a/2-.14),xe+.29,ve+.1));ee.trim.push(Se(.2,.06,.02,.012,0,T-.15,ae-.08));let ke={seat:at.seat,seatIn:at.seatIn,interior:at.interior,trim:at.trim,chrome:at.chrome,carpet:at.carpet};for(let H of Object.keys(ee)){if(!ee[H].length)continue;let ne=Jr(ee[H].map(oe=>oe.index?oe.toNonIndexed():oe).map(oe=>(oe.deleteAttribute("uv"),oe)));ee[H].forEach(oe=>oe.dispose()),ne&&u(ne,ke[H],this.body,!1)}this.steeringWheel=new ht;let et=new Ze(new Es(.18,.019,12,40),at.wheelGrip),z=new Ze(new lt(.06,.07,.05,16).rotateX(Math.PI/2),at.trim);this.steeringWheel.add(et,z);for(let H of[0,Math.PI,-Math.PI/2]){let ne=new Ze(new Ge(.13,.035,.018),at.trim);ne.position.set(Math.cos(H)*.11,Math.sin(H)*.11,0),ne.rotation.z=H,this.steeringWheel.add(ne)}let A=We-.43,P=ae-.3;this.steeringWheel.position.set(he,A,P),this.steeringWheel.rotation.x=-.35,this.body.add(this.steeringWheel),u(new lt(.03,.045,.3,10).rotateX(Math.PI/2-.35).translate(he,A-.05,P+.14),at.trim,this.body,!1),this.dashAt=new O(he,we,ae-.225),this.hudAt.set(he,we+.165,ae-.12),this.anchors.driverHead.set(he,We,ve+.05),this.drv={x:he,eye:We,seat:xe,z:ve,whY:A,whZ:P},this.anchors.hood.set(0,d+.35,l?p-.4:p-h+.25),this.anchors.doorOut.set(a/2+.75,0,ve);let ue=e.wheelR*.72,Z=e.profile==="truck"||e.profile==="bus",ye=Gg(e.wheelR,ue),te=Vg(e.wheelR,ue,Z?8:e.profile==="coupe"?10:5),q=Jr(te.rim.map(H=>H.index?H.toNonIndexed():H).map(H=>(H.deleteAttribute("uv"),H))),ie=Jr(te.dark.map(H=>H.index?H.toNonIndexed():H).map(H=>(H.deleteAttribute("uv"),H))),ce=new Ge(.06,e.wheelR*.32,e.wheelR*.22).translate(ue*.18,e.wheelR*.36,-e.wheelR*.12),Be=Z?[e.wheelbase/2,-e.wheelbase/2,...e.profile==="truck"?[-e.wheelbase/2-1.3]:[]]:[e.wheelbase/2,-e.wheelbase/2];for(let H of Be)for(let ne of[-1,1]){let oe=new ht,be=new ht;oe.position.set(ne*e.track/2,e.wheelR,H);let Pe=new Ze(ye,at.tire);Pe.castShadow=!0;let Le=new Ze(q,at.rim),me=new Ze(ie,at.brake);be.add(Pe,Le,me),be.scale.x=ne;let Te=new Ze(ce,at.caliper);Te.scale.x=ne,oe.add(Te),oe.add(be),this.root.add(oe),this.wheels.push({pivot:oe,spin:be,front:H>0})}for(let H of Be)u(new lt(_-.01,_-.01,a*.94,20,1,!0,0,Math.PI).rotateZ(Math.PI/2).translate(0,e.wheelR,H),at.liner,this.body,!1);this.root.add(this.body),this.root.traverse(H=>{H.userData.vehicle=this})}addDriver(e,t,i){let r=new ht,a=this.drv,s=(l,d=.8)=>{let h=`${l}:${d}`,u=pd.get(h);return u||pd.set(h,u=new Ee({color:l,roughness:d})),u},o=(l,d)=>{let h=new Ze(l,d);return r.add(h),h},n=a.eye-.22;o(new Yi(.4,.5,.22,2,.08).rotateX(-.12).translate(0,n-.2,a.z-.07),s(e)),o(new lt(.045,.05,.1,10).translate(0,n+.05,a.z-.03),s(t,.6)),o(new Ut(.1,16,12).scale(.92,1.1,1).translate(0,a.eye+.03,a.z),s(t,.6)),o(new Ut(.106,16,10,0,Math.PI*2,0,Math.PI*.42).rotateX(-.35).scale(.95,1.1,1.04).translate(0,a.eye+.045,a.z-.02),s(i,.7));for(let l of[-1,1]){let d=new O(l*.2,n-.04,a.z-.05),h=new O(l*.14,a.whY+.06,a.whZ-.04),u=d.clone().lerp(h,.5).add(new O(l*.06,-.12,0));for(let[p,c,f]of[[d,u,.045],[u,h,.04]]){let v=c.clone().sub(p),m=o(new Gi(f,v.length(),3,8),s(f>.042?e:t,.7));m.position.copy(p).add(c).multiplyScalar(.5),m.quaternion.setFromUnitVectors(new O(0,1,0),v.normalize())}}r.position.x=a.x,this.body.add(r),this.driver=r}addHeadlightSpots(){if(!this.spots.length)for(let e of[-1,1]){let t=new zp(16773853,0,60,.45,.5,1.5);t.position.set(e*(this.def.width/2-.3),this.def.wheelR*.55+.45,this.def.length/2),t.target.position.set(e*.5,0,this.def.length/2+20),this.body.add(t,t.target),this.spots.push(t)}}dent(e,t,i,r,a,s){if(s<=.004||this.damage>2.5)return;this.damage+=s;let o=.45+s*2.4,n=new O,l=new O,d=new Qe,h=new O,u=new Set([this.steeringWheel,...this.driver?[this.driver]:[],...this.hudMesh?[this.hudMesh]:[],...this.dashMesh?[this.dashMesh]:[]]);this.root.updateMatrixWorld(!0);let p=c=>{if(u.has(c))return;let f=c;if(f.isMesh&&f.geometry){let v=f.geometry.getAttribute("position");if(v){d.copy(f.matrixWorld).invert(),n.set(e,t,i).applyMatrix4(d),l.set(r,0,a).transformDirection(d);let m=f.matrixWorld.getMaxScaleOnAxis()||1,g=o/m,x=f.geometry;x.boundingSphere||x.computeBoundingSphere();let _=x.boundingSphere;if(_.center.distanceTo(n)<=_.radius+g){let y=!1;for(let S=0;S<v.count;S++){h.fromBufferAttribute(v,S);let w=h.distanceTo(n);if(w>=g)continue;let M=1-w/g,b=s/m*M*M*(.75+.5*Math.abs(Math.sin(S*12.9898)));v.setXYZ(S,h.x+l.x*b,h.y+l.y*b-b*.15,h.z+l.z*b),y=!0}y&&(v.needsUpdate=!0,x.computeVertexNormals(),x.boundingSphere=null)}}}for(let v of c.children)p(v)};p(this.body)}removeHeadlightSpots(){for(let e of this.spots)this.body.remove(e,e.target),e.dispose();this.spots=[]}update(e,t,i,r){this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(0,e.yaw,0),this.body.rotation.set(-e.pitch,0,e.roll);for(let n of this.wheels)n.spin.rotation.x=e.wheelSpin,n.front&&(n.pivot.rotation.y=-e.steer);this.steeringWheel.rotation.z=e.steer*5;let a=t*1.8;this.doorAngle+=Math.max(-a,Math.min(a,this.doorTarget-this.doorAngle));let s=this.doorAngle*this.doorAngle*(3-2*this.doorAngle);this.door.rotation.y=-s*1.05,this.door.visible=this.boxy||this.doorAngle>.015,this.doorHole&&(this.doorHole.visible=this.doorAngle>.05),this.doorDeco&&(this.doorDeco.visible=this.doorAngle<=.05);let o=Math.floor(i*2.6)%2==0;this.head.emissiveIntensity=r.lights?3:.05,this.tail.emissiveIntensity=e.braking?4:r.lights?1.4:.05,this.rev.emissiveIntensity=e.reversing?2.5:.02,this.indL.emissiveIntensity=(r.indL||r.hazard)&&o?4:.05,this.indR.emissiveIntensity=(r.indR||r.hazard)&&o?4:.05;for(let n of this.spots)n.intensity=r.lights?60:0;if(this.dashT+=t,r.dash&&!this.dashMesh){this.dashCanvas=document.createElement("canvas"),this.dashCanvas.width=512,this.dashCanvas.height=256,this.dashTex=new ba(this.dashCanvas),this.dashTex.colorSpace=kt;let n=new _i(.36,.135),l=n.getAttribute("uv");for(let u=0;u<l.count;u++)l.setY(u,l.getY(u)<.5?.25:1);this.dashMesh=new Ze(n,new kr({map:this.dashTex,toneMapped:!1})),this.dashMesh.position.copy(this.dashAt),this.dashMesh.rotation.y=Math.PI,this.dashMesh.rotation.x=.3,this.body.add(this.dashMesh);let d=new _i(.11,.08),h=d.getAttribute("uv");for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)<.5?.265625:.734375,h.getY(u)<.5?0:.25);d.scale(1.27*240/140,.57,1),this.hudMesh=new Ze(d,new kr({map:this.dashTex,toneMapped:!1,transparent:!0,opacity:.9})),this.hudMesh.position.copy(this.hudAt),this.hudMesh.rotation.y=Math.PI,this.hudMesh.rotation.x=.15,this.body.add(this.hudMesh),this.dashT=1}if(r.dash&&this.dashCanvas&&this.dashTex&&this.dashT>=1/15){this.dashT=0;let n=this.dashCanvas.getContext("2d"),l=r.lights,d=n.createLinearGradient(0,0,0,192);d.addColorStop(0,"#15181d"),d.addColorStop(1,"#07080a"),n.fillStyle=d,n.fillRect(0,0,512,192),n.clearRect(0,192,512,64);let h=l?"#ffd9a0":"#e8edf2",u=(v,m,g,x,_,y)=>{let S=Math.PI*.75,w=Math.PI*1.5,M=n.createRadialGradient(v,100,10,v,100,86);M.addColorStop(0,l?"rgba(255,170,80,0.18)":"rgba(120,170,255,0.10)"),M.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=M,n.beginPath(),n.arc(v,100,86,0,Math.PI*2),n.fill(),n.strokeStyle="#3b424c",n.lineWidth=3,n.beginPath(),n.arc(v,100,82,0,Math.PI*2),n.stroke(),y!==void 0&&(n.strokeStyle="#c0262b",n.lineWidth=7,n.beginPath(),n.arc(v,100,74,S+y/g*w,S+w),n.stroke()),n.textAlign="center",n.textBaseline="middle";for(let E=0;E<=g+1e-6;E+=x/2){let R=Math.abs(E/x-Math.round(E/x))<1e-6,T=S+E/g*w,N=78-(R?14:8);n.strokeStyle=h,n.lineWidth=R?3:1.5,n.beginPath(),n.moveTo(v+Math.cos(T)*78,100+Math.sin(T)*78),n.lineTo(v+Math.cos(T)*N,100+Math.sin(T)*N),n.stroke(),R&&(n.fillStyle=h,n.font="600 15px sans-serif",n.fillText(String(Math.round(E)),v+Math.cos(T)*50,100+Math.sin(T)*50))}n.fillStyle="#9aa4b0",n.font="12px sans-serif",n.fillText(_,v,140);let b=S+w*Math.max(0,Math.min(1.02,m/g));n.strokeStyle="#ff4a1c",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(v-Math.cos(b)*10,100-Math.sin(b)*10),n.lineTo(v+Math.cos(b)*72,100+Math.sin(b)*72),n.stroke(),n.fillStyle="#2a2f36",n.beginPath(),n.arc(v,100,9,0,Math.PI*2),n.fill()},p=Math.max(120,Math.ceil(this.def.maxSpeed*3.6/20)*20);u(110,e.speedKmh,p,p>160?40:20,"km/h");let c=this.def.engine.red/1e3,f=Math.max(c<5?6:8,Math.ceil(c+1));u(402,e.rpm/1e3,f,1,"x1000 rpm",c),n.fillStyle="#0d1a14",n.fillRect(206,40,100,112),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#9fe870",n.font="bold 48px sans-serif",n.fillText(e.gearLabel(),256,88),n.fillStyle="#9aa4b0",n.font="600 13px sans-serif",n.fillText("mudan\xE7a",256,128),n.fillStyle="rgba(8,12,16,0.85)",n.fillRect(136,192,240,64),n.fillStyle="#0d1a14",n.fillRect(300,196,70,56),n.fillStyle="#9fe870",n.font="bold 44px sans-serif",n.textAlign="center",n.fillText(e.gearLabel(),335,226),n.fillStyle="#ffffff",n.font="bold 46px sans-serif",n.textAlign="right",n.fillText(`${Math.round(e.speedKmh)}`,238,226),n.fillStyle="#9aa4b0",n.font="600 14px sans-serif",n.textAlign="left",n.fillText("km/h",244,236),n.textAlign="center",n.font="bold 26px sans-serif",n.fillStyle=(r.indL||r.hazard)&&o?"#36e05a":"#1d2a20",n.fillText("\u25C0",222,20),n.fillStyle=(r.indR||r.hazard)&&o?"#36e05a":"#1d2a20",n.fillText("\u25B6",290,20),n.fillStyle=r.lights?"#3d8bff":"#18202c",n.font="bold 16px sans-serif",n.fillText("\u2261D",256,20),this.dashTex.needsUpdate=!0}}dispose(){var e,t,i,r,a;this.removeHeadlightSpots(),this.root.traverse(s=>{s instanceof Ze&&s.geometry.dispose()});for(let s of[this.paint,this.head,this.tail,this.rev,this.indL,this.indR])s.dispose();(e=this.dashTex)==null||e.dispose(),(i=(t=this.dashMesh)==null?void 0:t.material)==null||i.dispose(),(a=(r=this.hudMesh)==null?void 0:r.material)==null||a.dispose()}},md=class{constructor(e){D(this,"def");D(this,"x",0);D(this,"z",0);D(this,"y",0);D(this,"yaw",0);D(this,"vF",0);D(this,"vL",0);D(this,"yawRate",0);D(this,"steer",0);D(this,"pitch",0);D(this,"roll",0);D(this,"wheelSpin",0);D(this,"automatic",!0);D(this,"gear",1);D(this,"shiftWait",0);D(this,"thrS",0);D(this,"rpm",800);D(this,"impact",0);D(this,"hitX",0);D(this,"hitZ",0);D(this,"hitNx",0);D(this,"hitNz",0);D(this,"inWater",!1);D(this,"braking",!1);D(this,"reversing",!1);this.def=e,this.rpm=e.engine.idle}gearMax(e){if(e<=0)return this.def.maxSpeed*.12;let t=this.def.gears,i=t===4?[.32,.56,.81,1]:t===5?[.25,.44,.65,.85,1]:[.22,.38,.55,.72,.87,1];return this.def.maxSpeed*(i[Math.min(t,Math.max(1,e))-1]??1)}shift(e){this.automatic||(this.gear=Lt(this.gear+e,-1,this.def.gears))}step(e,t,i){let r=this.def,a=Lt(t.throttle,0,1),s=Lt(t.brake,0,1);if(this.shiftWait=Math.max(0,this.shiftWait-e),this.automatic){if(this.gear===0&&(this.gear=1),this.gear===-1)if(a>.05&&this.vF>-.6)this.gear=1;else{let L=a;a=s,s=L}else if(s>.05&&this.vF<.6&&a<.05){this.gear=-1;let L=a;a=s,s=L}if(this.thrS+=(a-this.thrS)*Math.min(1,e*1.2),this.gear>0&&this.shiftWait<=0){let L=Math.abs(this.vF),j=.74+.18*this.thrS;this.gear<r.gears&&L>=this.gearMax(this.gear)*j?(this.gear++,this.shiftWait=1.4):this.gear>1&&(L<this.gearMax(this.gear-1)*.74-r.maxSpeed*.12||this.thrS>.9&&L<this.gearMax(this.gear-1)*.55)&&(this.gear--,this.shiftWait=L<2?.3:1.1)}Math.abs(this.vF)<.3&&a<.05&&s<.05&&this.gear===-1&&(this.gear=1)}let o=this.gear===-1?-1:1,n=this.gearMax(this.gear),l=Lt(Math.abs(this.vF)/Math.max(n,.1),0,1.05),d=this.gear===0?r.engine.idle+a*(r.engine.red-r.engine.idle)*.9:r.engine.idle+l*(r.engine.red-r.engine.idle)*(this.gear===-1?.55:1);this.rpm+=(Math.max(d,r.engine.idle)-this.rpm)*Math.min(1,e*8);let h=0;if(this.gear!==0){let L=.55+.9*l-.55*l*l,j=1.5-.5*(Math.max(1,this.gear)/r.gears),B=l>=1?0:1;h+=o*r.accel*a*L*j*B*(this.gear===-1?.6:1)}let u=Math.sign(this.vF);s>0&&(h-=u*r.brake*s),t.handbrake&&(h-=u*r.brake*.6);let p=r.accel*.95/(r.maxSpeed*r.maxSpeed);h-=p*this.vF*Math.abs(this.vF)+u*.25;let c=this.vF;this.vF+=h*e,c!==0&&Math.sign(this.vF)!==Math.sign(c)&&(s>0||t.handbrake||a===0)&&(this.vF=0),Math.abs(this.vF)<.03&&a===0&&(this.vF=0),this.braking=s>.05||t.handbrake&&Math.abs(this.vF)>.2,this.reversing=this.gear===-1;let f=1/(1+Math.abs(this.vF)*Math.abs(this.vF)/200),v=Lt(t.steer,-1,1)*r.steerMax*.85*f;this.steer+=(v-this.steer)*Math.min(1,e*2);let m=this.vF/r.wheelbase*Math.tan(this.steer),g=t.handbrake?2.2:r.grip;this.yawRate+=(m-this.yawRate)*Math.min(1,e*g),this.vL+=-this.yawRate*this.vF*.06*(t.handbrake?3:1)*e,this.vL*=Math.exp(-g*e),this.yaw=pr(this.yaw-this.yawRate*e);let x=Math.sin(this.yaw),_=Math.cos(this.yaw),y=-_,S=x;if(this.x+=(x*this.vF+y*this.vL)*e,this.z+=(_*this.vF+S*this.vL)*e,this.wheelSpin+=Wg(this.vF,e,r.wheelR),this.impact=0,i.colliders){let L=r.width*.5,j=Math.max(2,Math.round(r.length/r.width));for(let B=0;B<j;B++){let X=(B/(j-1)-.5)*(r.length-r.width),K={x:this.x+x*X,z:this.z+_*X},re=K.x,W=K.z,J=i.colliders.resolveCircle(K,L,this.y+.3,r.height);if(J){this.x+=K.x-re,this.z+=K.z-W;let ae=x*this.vF,ve=_*this.vF,he=ae*J.nx+ve*J.nz;if(he<0){-he>this.impact&&(this.hitX=K.x-J.nx*L,this.hitZ=K.z-J.nz*L,this.hitNx=J.nx,this.hitNz=J.nz),this.impact=Math.max(this.impact,-he);let ee=-he/Math.max(Math.abs(this.vF),1e-6);ee>.7||Math.abs(this.vF)<4?this.vF=he<-6?-Math.sign(this.vF)*Math.min(2,-he*.15):0:this.vF*=1-ee}}}}let w=r.track/2,M=r.wheelbase/2,b=this.y===0?void 0:this.y,E=(L,j)=>i.surface(this.x+y*L+x*j,this.z+S*L+_*j,b),R=E(-w,M),T=E(w,M),N=E(-w,-M),F=E(w,-M),I=(R+T+N+F)/4;this.y=this.y===0?I:this.y+(I-this.y)*Math.min(1,e*18);let U=Math.atan2((R+T)/2-(N+F)/2,r.wheelbase),G=Math.atan2((R+N)/2-(T+F)/2,r.track);this.pitch+=(U-this.pitch)*Math.min(1,e*10),this.roll+=(G-this.roll+Lt(this.yawRate*this.vF*.004,-.06,.06))*Math.min(1,e*10),this.inWater=I<-.9,this.inWater&&(this.vF*=Math.exp(-3*e),this.vL*=Math.exp(-3*e))}get speedKmh(){return Math.abs(this.vF)*3.6}gearLabel(){return this.gear===-1?"R":this.gear===0?"N":String(this.gear)}place(e,t,i,r=0){this.x=e,this.z=t,this.yaw=i,this.y=r,this.vF=0,this.vL=0,this.yawRate=0,this.gear=1,this.shiftWait=0}};function Wg(e,t,i){return e*t/i}var yr=e=>e/3.6,go=[{id:"lince",name:"Lince C1",category:"citadino",categoryLabel:"Citadino",length:3.7,width:1.68,height:1.48,wheelbase:2.4,wheelR:.3,track:1.42,maxSpeed:yr(160),accel:3.4,brake:9,steerMax:.62,grip:9,gears:5,engine:{idle:850,red:6200,base:38,harsh:.35},price:0,rentPerHour:0,free:!0,colors:[13111342,15921906,2781147,15906565],profile:"hatch",seats:4},{id:"atlantico",name:"Atl\xE2ntico Break",category:"familiar",categoryLabel:"Familiar",length:4.65,width:1.8,height:1.5,wheelbase:2.75,wheelR:.33,track:1.55,maxSpeed:yr(195),accel:3.8,brake:9.5,steerMax:.58,grip:9,gears:6,engine:{idle:800,red:5600,base:32,harsh:.25},price:18500,rentPerHour:2,colors:[3885658,9080724,998190,15131354],profile:"wagon",seats:5},{id:"vento",name:"Vento GT",category:"desportivo",categoryLabel:"Desportivo",length:4.45,width:1.92,height:1.22,wheelbase:2.6,wheelR:.34,track:1.62,maxSpeed:yr(270),accel:7,brake:11.5,steerMax:.55,grip:12,gears:6,engine:{idle:950,red:8e3,base:46,harsh:.6},price:68e3,rentPerHour:7,colors:[14897669,1052688,15921906,1920728],profile:"coupe",seats:2},{id:"mondego",name:"Mondego Van",category:"carrinha",categoryLabel:"Carrinha",length:5.1,width:1.98,height:2.3,wheelbase:3.2,wheelR:.36,track:1.7,maxSpeed:yr(155),accel:2.6,brake:8,steerMax:.55,grip:8,gears:6,engine:{idle:750,red:4600,base:28,harsh:.5},price:31e3,rentPerHour:3,colors:[16053492,10134443,1981066],profile:"van",seats:3},{id:"urbano",name:"Urbano 12",category:"autocarro",categoryLabel:"Autocarro",length:12,width:2.55,height:3.1,wheelbase:6.1,wheelR:.5,track:2.1,maxSpeed:yr(90),accel:1.4,brake:6,steerMax:.62,grip:7,gears:4,engine:{idle:600,red:2600,base:22,harsh:.7},price:235e3,rentPerHour:18,colors:[949382,15909198],profile:"bus",seats:30},{id:"serra",name:"Serra 18",category:"camiao",categoryLabel:"Cami\xE3o",length:8.2,width:2.5,height:3.4,wheelbase:4.6,wheelR:.52,track:2,maxSpeed:yr(100),accel:1.3,brake:5.5,steerMax:.55,grip:7,gears:6,engine:{idle:600,red:2500,base:20,harsh:.8},price:145e3,rentPerHour:12,colors:[12131356,2042167,16317180],profile:"truck",seats:2},{id:"nomada",name:"N\xF3mada 7",category:"autocaravana",categoryLabel:"Autocaravana",length:7.2,width:2.35,height:3.1,wheelbase:4,wheelR:.4,track:1.9,maxSpeed:yr(130),accel:1.8,brake:6.5,steerMax:.55,grip:7.5,gears:6,engine:{idle:700,red:4e3,base:25,harsh:.45},price:89e3,rentPerHour:8,colors:[16119280,15260864],profile:"camper",seats:4}],Mr=e=>go.find(t=>t.id===e),Xg={via:25,avenida:13,rua:9,servico:6,terra:7},qg=class{constructor(e,t){D(this,"net");D(this,"lights");D(this,"group",new ht);D(this,"lanes",[]);D(this,"cars",[]);D(this,"target",12);D(this,"lightTime",0);D(this,"junctions",[]);D(this,"byStart",new Map);D(this,"nodeHold",new Map);D(this,"carId",0);D(this,"R",ui(4242));this.net=e,this.lights=t,this.group.name="transito";let i=0;for(let a of e.roads){if(!a.cars||a.length<6)continue;let s=a.def.oneway?0:a.halfW*(a.def.kind==="avenida"||a.def.kind==="via"?.45:.5),o=(Xg[a.def.kind]??9)*(a.bridge?1.1:1);for(let n of a.def.oneway?[1]:[1,-1]){let l=n===1?a.pts:[...a.pts].reverse(),d=a.def.oneway?0:Math.max(s,Math.min(1.5,a.halfW-.45)),h=l.map(f=>{let v=f.tx*n,m=f.tz*n;return{x:f.x-m*d,z:f.z+v*d,y:f.y,s:0}}),u=0;h.forEach((f,v)=>{v&&(u+=Math.hypot(f.x-h[v-1].x,f.z-h[v-1].z)),f.s=u});let p={road:a,pts:h,length:u,speed:o,id:i++,start:n===1?a.a:a.b,end:n===1?a.b:a.a,dir:n};this.lanes.push(p);let c=this.byStart.get(p.start);c||this.byStart.set(p.start,c=[]),c.push(p)}}let r=new Set;for(let a of t){let s=`${Math.round(a.x)}_${Math.round(a.z)}`;r.has(s)||(r.add(s),this.junctions.push({x:a.x,z:a.z,key:a.key,ax:a.ax,az:a.az,stop:a.stop}))}}signal(e){let t=this.lightTime%34;return e==="a"?t<14?"verde":t<17?"amarelo":"vermelho":t>=17&&t<31?"verde":t>=31?"amarelo":"vermelho"}posOn(e,t){let i=e.pts,r=0,a=i.length-1;for(;a-r>1;){let l=r+a>>1;i[l].s<=t?r=l:a=l}let s=i[r],o=i[a],n=o.s>s.s?Math.max(0,Math.min(1,(t-s.s)/(o.s-s.s))):0;return{x:s.x+(o.x-s.x)*n,z:s.z+(o.z-s.z)*n,dx:o.x-s.x,dz:o.z-s.z}}wide(e){return e.road.def.oneway?e.road.halfW>=1.6:e.road.halfW>=3.4}nextLane(e,t=!1){let i=(this.byStart.get(e.end)??[]).filter(a=>a.road!==e.road);if(t){let a=i.filter(s=>this.wide(s));a.length&&(i=a)}if(i.length){let a=e.pts[e.pts.length-1],s=e.pts[Math.max(0,e.pts.length-3)],o=a.x-s.x,n=a.z-s.z,l=Math.hypot(o,n)||1,d=i.map(u=>{let p=u.pts[0],c=u.pts[Math.min(u.pts.length-1,2)],f=c.x-p.x,v=c.z-p.z,m=Math.hypot(f,v)||1;return{l:u,w:.4+Math.max(0,(o*f+n*v)/(l*m))*1.6+(u.road.def.kind===e.road.def.kind?.3:0)}}),h=this.R()*d.reduce((u,p)=>u+p.w,0);for(let u of d)if(h-=u.w,h<=0)return{lane:u.l,s:.5};return{lane:d[0].l,s:.5}}let r=this.lanes.find(a=>a.road===e.road&&a!==e);return{lane:r??e,s:+!!r}}spawn(e,t,i){let r=this.R()*Math.PI*2,a=110+this.R()*250,s=this.net.nearest(e+Math.cos(r)*a,t+Math.sin(r)*a,25,!0,_=>_.cars);if(!s)return;let o=this.lanes.filter(_=>_.road===s.road);if(!o.length)return;let n=o[Math.floor(this.R()*o.length)],l=n.dir===1?s.s:n.length-s.s;if(l<2||l>n.length-2)return;let d=this.posOn(n,l),h=Math.hypot(d.x-e,d.z-t);if(h<90||h>400||this.cars.some(_=>Math.hypot(_.phys.x-d.x,_.phys.z-d.z)<25))return;let u={s:l},p=go.filter(_=>(_.category!=="camiao"||this.R()<.4)&&(_.width<=2.1||this.wide(n))),c=p[Math.floor(this.R()*p.length)],f=new fd(c,c.colors[Math.floor(this.R()*c.colors.length)],`${String.fromCharCode(65+Math.floor(this.R()*26))}${String.fromCharCode(65+Math.floor(this.R()*26))}-${Math.floor(10+this.R()*89)}-${String.fromCharCode(65+Math.floor(this.R()*26))}${String.fromCharCode(65+Math.floor(this.R()*26))}`),v=_=>_[Math.floor(this.R()*_.length)];f.addDriver(v([2781147,15921906,1976635,12131356,1409085,7041664,15253626]),v([15845285,14724229,13011550,9263675,5912613]),v([1710618,3810836,7031339,10132122,12558442]));let m=new md(c),g=this.posOn(n,u.s),x=Math.atan2(g.dx,g.dz);m.place(g.x,g.z,x,this.net.surface(g.x,g.z)),this.cars.push({lane:n,s:u.s,v:n.speed*.6,model:f,phys:m,wait:0,yaw:x,next:null,holds:null,id:this.carId++}),i.add(f.root)}update(e,t,i,r,a,s,o){var l,d;this.lightTime+=e,this.target=o;for(let h of this.lights){let u=this.signal(h.axis);h.red.emissiveIntensity=u==="vermelho"?3:0,h.amber.emissiveIntensity=u==="amarelo"?3:0,h.green.emissiveIntensity=u==="verde"?3:0}for(let h=this.cars.length-1;h>=0;h--){let u=this.cars[h];(Math.hypot(u.phys.x-i,u.phys.z-r)>480||this.cars.length>this.target||u.wait>4&&Math.hypot(u.phys.x-i,u.phys.z-r)>60)&&(this.release(u),this.group.remove(u.model.root),u.model.root.removeFromParent(),u.model.dispose(),this.cars.splice(h,1))}this.cars.length<this.target&&this.R()<.5&&this.spawn(i,r,this.group);let n=new Map;for(let h of this.cars){let u=n.get(h.lane);u||n.set(h.lane,u=[]),u.push(h)}for(let h of n.values())h.sort((u,p)=>u.s-p.s);for(let h of this.cars){let u=Math.hypot(h.phys.x-i,h.phys.z-r)>250,p=this.posOn(h.lane,h.s),c=p.dx,f=p.dz,v=Math.hypot(c,f)||1,m=c/v,g=f/v,x=h.lane.speed,_=this.posOn(h.lane,h.s+18),y=Math.abs(pr(Math.atan2(_.dx,_.dz)-Math.atan2(c,f)));x*=1-Math.min(.6,y*.9);let S=h.phys.def.length,w=h.lane.length-h.s,M=h.phys.def.width>2.1;!h.next&&w<40&&(h.next=this.nextLane(h.lane,M));let b=1/0,E=0,R=(W,J)=>{W<b&&(b=W,E=J)},T=n.get(h.lane),N=T.indexOf(h);if(N+1<T.length){let W=T[N+1];R(W.s-h.s-(S+W.phys.def.length)/2,W.v)}if(h.next){for(let W of n.get(h.next.lane)??[]){R(w+W.s-(S+W.phys.def.length)/2,W.v);break}for(let W of this.cars){if(W===h||((l=W.next)==null?void 0:l.lane)!==h.next.lane||W.lane===h.lane)continue;let J=W.lane.length-W.s;(J<w||J===w&&W.id<h.id)&&R(w-2.5,0)}}let F=!1;for(let W of this.junctions){if(W.key!==h.lane.end)continue;let J=w-W.stop;if(J<-1||J>40)continue;let ae=h.lane.pts[h.lane.pts.length-1],ve=h.lane.pts[Math.max(0,h.lane.pts.length-3)],he=ae.x-ve.x,ee=ae.z-ve.z,Se=Math.hypot(he,ee)||1,We=Math.abs((he*W.ax+ee*W.az)/Se)>Math.SQRT1_2?"a":"b",xe=this.signal(We);(xe==="vermelho"||xe==="amarelo"&&J>h.v*h.v/7)&&(R(Math.max(0,J),0),F=!0)}let I=h.lane.end;if((((d=this.net.nodes.get(I))==null?void 0:d.length)??0)>=3&&w<16&&!F){let W=this.nodeHold.get(I);!W||W.car===h||!this.cars.includes(W.car)||this.lightTime-W.since>10?W&&W.car===h||(this.release(h),this.nodeHold.set(I,{car:h,since:this.lightTime}),h.holds=I):R(w-4,0)}let U=(W,J,ae,ve,he,ee)=>{let Se=W-h.phys.x,We=J-h.phys.z,xe=Se*m+We*g,st=Math.abs(-Se*g+We*m);if(xe<=0||xe>30)return;let se=ve*m+he*g<-.5;st<(se?.9:1.1)+ae&&R(xe-S/2-ae-1,se?0:ee)};for(let W of this.cars)W!==h&&U(W.phys.x,W.phys.z,W.phys.def.width/2+(W.lane===h.lane?0:.4),Math.sin(W.yaw),Math.cos(W.yaw),W.v);for(let W of a)U(W.x,W.z,W.r,0,0,0);let G=1.8,L=G*(1-(h.v/Math.max(.1,x))**4);if(b<1/0){let W=2.5+Math.max(0,h.v*1.3+h.v*(h.v-E)/(2*Math.sqrt(G*3)));L-=G*(W/Math.max(.3,b))**2}L=Math.max(-9,Math.min(G,L)),b<.8&&(L=-9,b<.3&&(h.v=0)),h.wait=b<.6&&h.v<.2?h.wait+e:0;let j=h.v+L;if(h.v=Math.max(0,h.v+L*e),h.s+=h.v*e,h.s>=h.lane.length-1){let W=h.next??this.nextLane(h.lane,M);h.lane=W.lane,h.s=W.s,h.next=null}h.holds&&h.holds!==h.lane.end&&h.s>10&&this.release(h);let B=this.posOn(h.lane,h.s),X=h.phys,K=Math.atan2(B.dx,B.dz);X.x+=(B.x-X.x)*Math.min(1,e*6),X.z+=(B.z-X.z)*Math.min(1,e*6),h.yaw+=pr(K-h.yaw)*Math.min(1,e*5);let re=X.yaw;X.yaw=h.yaw,X.vF=h.v,X.steer=Math.max(-.5,Math.min(.5,-pr(X.yaw-re)/Math.max(e,.001)*.6)),X.wheelSpin+=h.v*e/X.def.wheelR,X.y=this.net.surface(X.x,X.z),h.brakeT=j<h.v-.8||h.v<.2?.6:Math.max(0,(h.brakeT??0)-e),X.braking=(h.brakeT??0)>0,h.model.update(X,e,t,{lights:s,indL:!1,indR:!1,hazard:!1,dash:!1}),h.model.root.visible=!0,u&&h.model.body.rotation.set(0,0,0)}}release(e){if(e.holds){let t=this.nodeHold.get(e.holds);t&&t.car===e&&this.nodeHold.delete(e.holds),e.holds=null}}obstacleList(){return this.cars.map(e=>({x:e.phys.x,z:e.phys.z,r:e.phys.def.width/2,yaw:e.phys.yaw,len:e.phys.def.length,w:e.phys.def.width,v:e.phys.vF,model:e.model,phys:e.phys}))}clear(){this.nodeHold.clear();for(let e of this.cars)e.model.root.removeFromParent(),e.model.dispose();this.cars=[]}},ea=.32,jg=class{constructor(e){D(this,"net");D(this,"group",new ht);D(this,"peds",[]);D(this,"target",18);D(this,"R",ui(777));this.net=e,this.group.name="peoes"}onLane(e,t,i){let r=this.net.nearest(e,t,.5,!1,a=>a!==i&&a.drivable&&a.def.kind!=="pedonal"&&!a.tunnel);return!!r&&r.d<-.4}at(e,t,i){let r=e.pts,a=0,s=r.length-1;for(;s-a>1;){let d=a+s>>1;r[d].s<=t?a=d:s=d}let o=r[a],n=r[s],l=n.s>o.s?(t-o.s)/(n.s-o.s):0;return{x:o.x+(n.x-o.x)*l-o.tz*i,z:o.z+(n.z-o.z)*l+o.tx*i}}update(e,t,i,r,a=[],s){let o=[];this.target=r;for(let n=this.peds.length-1;n>=0;n--){let l=this.peds[n];(l.gone&&Math.hypot(l.x-t,l.z-i)>35||Math.hypot(l.x-t,l.z-i)>260||this.peds.length>this.target)&&(this.group.remove(l.model.root),l.model.dispose(),this.peds.splice(n,1))}if(this.peds.length<this.target){let n=this.R()*Math.PI*2,l=45+this.R()*170,d=this.net.nearest(t+Math.cos(n)*l,i+Math.sin(n)*l,20,!1,f=>f.sidewalk>1||f.def.kind==="pedonal"&&f.halfW>.9),h=d==null?void 0:d.road,u=(d==null?void 0:d.s)??0,p=h?h.pts[Math.min(h.pts.length-1,d.seg)]:{x:1e9,z:1e9},c=Math.hypot(p.x-t,p.z-i);if(h&&h.length>8&&c>40&&c<230){let f=new cd(ud(this.R));this.group.add(f.root);let v=h.def.promenade?h.def.promSide:0,m=h.def.kind==="pedonal"?0:v&&this.R()<.7?v:this.R()<.5?1:-1,g=m===0?0:(h.halfW+h.sidewalk*.5+(h.def.promenade&&m===h.def.promSide?4:0))*m,x=this.at(h,Math.max(2,Math.min(h.length-2,u)),g);this.onLane(x.x,x.z,h)?(this.group.remove(f.root),f.dispose()):this.peds.push({road:h,side:m,s:u,dir:this.R()<.5?1:-1,speed:1.1+this.R()*.6,model:f,x:p.x,z:p.z,pause:0,ox:0,oz:0,vx:0,vz:0,stumble:0,check:0,walkLane:0,gone:!1})}}for(let n of this.peds){let l=n.stumble>0;n.stumble>0&&(n.stumble-=e),n.pause>0||l?n.pause>0&&(n.pause-=e):(n.s+=n.dir*n.speed*e,(n.s<2||n.s>n.road.length-2)&&(n.dir*=-1,n.s=Math.max(2,Math.min(n.road.length-2,n.s))),this.R()<e*.02&&(n.pause=2+this.R()*5));let d=n.road.pts,h=0,u=d.length-1;for(;u-h>1;){let M=h+u>>1;d[M].s<=n.s?h=M:u=M}let p=d[h],c=d[u],f=c.s>p.s?(n.s-p.s)/(c.s-p.s):0,v=n.road.def.promenade&&n.side===n.road.def.promSide?4:0,m=n.side===0?n.dir>0?-.4:.4:(n.road.halfW+n.road.sidewalk*.5+v)*n.side,g=p.x+(c.x-p.x)*f,x=p.z+(c.z-p.z)*f;n.ox+=n.vx*e,n.oz+=n.vz*e;let _=Math.exp(-5*e);n.vx*=_,n.vz*=_;let y=Math.hypot(n.ox,n.oz);if(y>0&&Math.hypot(n.vx,n.vz)<.3&&!l){let M=Math.min(y,.6*e);n.ox-=n.ox/y*M,n.oz-=n.oz/y*M}y>6&&(n.ox*=6/y,n.oz*=6/y);let S=g-p.tz*m,w=x+p.tx*m;if(n.check-=e,n.check<=0&&!l){n.check=.25;let M=Math.min(n.road.length-2,Math.max(2,n.s+n.dir*1.5)),b=this.at(n.road,M,m);this.onLane(b.x,b.z,n.road)?(this.onLane(S,w,n.road)?(n.walkLane+=.25,n.walkLane>1.5&&(n.gone=!0)):n.walkLane=0,n.dir*=-1):n.walkLane=0}n.x=S+n.ox,n.z=w+n.oz,n.model.root.rotation.y=Math.atan2(p.tx*n.dir,p.tz*n.dir)}for(let n of this.peds)a.forEach((l,d)=>{if(l.box){let h=Math.sin(l.box.yaw),u=Math.cos(l.box.yaw),p=n.x-l.x,c=n.z-l.z,f=p*h+c*u,v=p*u-c*h,m=Math.hypot(l.vx,l.vz),g=l.vx*h+l.vz*u,x=Math.sign(g)*f;if(m>2.5&&x>l.box.len/2&&x<l.box.len/2+m*1.6&&Math.abs(v)<l.box.w/2+1.2&&n.stumble<=0){let S=v>=0?1:-1;n.vx+=u*S*9*e,n.vz-=h*S*9*e,n.pause=Math.max(n.pause,.6)}let _=l.box.w/2+ea-Math.abs(v),y=l.box.len/2+ea-Math.abs(f);if(_>0&&y>0){if(_<y){let S=Math.sign(v||1)*_;n.ox+=u*S,n.oz-=h*S,n.x+=u*S,n.z-=h*S}else{let S=Math.sign(f||1)*y;n.ox+=h*S,n.oz+=u*S,n.x+=h*S,n.z+=u*S}if(m>1.5){let S=_<y?u*Math.sign(v||1):h*Math.sign(f||1),w=_<y?-h*Math.sign(v||1):u*Math.sign(f||1),M=Math.min(6,m*.5);n.vx=l.vx*.4+S*M,n.vz=l.vz*.4+w*M,n.stumble<=0&&o.push({body:d,speed:m}),n.stumble=1.6}}}else{let h=(l.r??.35)+ea,u=n.x-l.x,p=n.z-l.z,c=Math.hypot(u,p);if(c<h&&c>1e-4){let f=(h-c)/c;n.ox+=u*f,n.oz+=p*f,n.x+=u*f,n.z+=p*f,n.pause=Math.max(n.pause,.8)}}});for(let n=0;n<this.peds.length;n++)for(let l=n+1;l<this.peds.length;l++){let d=this.peds[n],h=this.peds[l],u=h.x-d.x,p=h.z-d.z,c=Math.hypot(u,p);if(c<ea*2&&c>1e-4){let f=(ea*2-c)/c*.5;d.ox-=u*f,d.oz-=p*f,h.ox+=u*f,h.oz+=p*f,d.x-=u*f,d.z-=p*f,h.x+=u*f,h.z+=p*f}}for(let n of this.peds){let l=this.net.surface(n.x,n.z,n.model.root.position.y||void 0);if(s){let h={x:n.x,z:n.z};s.resolveCircle(h,ea,l,1.7)&&(n.ox+=h.x-n.x,n.oz+=h.z-n.z,n.x=h.x,n.z=h.z,n.vx*=.3,n.vz*=.3)}n.model.root.position.set(n.x,l,n.z);let d=n.pause<=0&&n.stumble<=0;n.model.root.rotation.x=n.stumble>0?-.25*Math.min(1,n.stumble):0,n.model.animate(e,d?n.speed:Math.min(2,Math.hypot(n.vx,n.vz)),!1)}return{hits:o}}obstacleList(){return this.peds.map(e=>({x:e.x,z:e.z,r:.5}))}clear(){for(let e of this.peds)this.group.remove(e.model.root),e.model.dispose();this.peds=[]}},Yg=class{constructor(){D(this,"ctx",null);D(this,"gains",{});D(this,"volumes",{master:.8,motor:.7,ambiente:.7,interface:.6});D(this,"muted",!1);D(this,"engine",null);D(this,"ocean",null);D(this,"wind",null);D(this,"rain",null);D(this,"city",null);D(this,"hornNode",null);D(this,"lastTick",0);D(this,"hiddenSuspended",!1)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,i=t.createGain();i.connect(t.destination),this.gains.master=i;for(let p of["motor","ambiente","interface"]){let c=t.createGain();c.connect(i),this.gains[p]=c}this.applyVolumes();let r=this.noiseBuffer(t),a=(p,c,f=.7)=>{let v=t.createBufferSource();v.buffer=r,v.loop=!0;let m=t.createBiquadFilter();m.type=p,m.frequency.value=c,m.Q.value=f;let g=t.createGain();return g.gain.value=0,v.connect(m).connect(g).connect(this.gains.ambiente),v.start(),{g,filt:m}};this.ocean=a("lowpass",500),this.wind=a("bandpass",400,.4),this.rain=a("highpass",2500),this.city=a("lowpass",220);let s=t.createOscillator();s.type="sawtooth";let o=t.createOscillator();o.type="square";let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=600;let l=t.createGain();l.gain.value=0;let d=t.createGain();d.gain.value=.35,s.connect(n),o.connect(d).connect(n),n.connect(l).connect(this.gains.motor),s.start(),o.start(),this.engine={osc:s,osc2:o,filt:n,g:l};let h=t.createGain();h.gain.value=0;for(let p of[392,494]){let c=t.createOscillator();c.type="square",c.frequency.value=p,c.connect(h),c.start()}let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=1800,h.connect(u).connect(this.gains.motor),this.hornNode={g:h}}noiseBuffer(e){let t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=t.getChannelData(0),r=0;for(let a=0;a<i.length;a++){let s=Math.random()*2-1;r=r*.6+s*.4,i[a]=r}return t}applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.gains.master.gain.setTargetAtTime(this.muted?0:this.volumes.master,e,.1);for(let t of["motor","ambiente","interface"])this.gains[t].gain.setTargetAtTime(this.volumes[t],e,.1)}setVisible(e){this.ctx&&(!e&&this.ctx.state==="running"?(this.ctx.suspend(),this.hiddenSuspended=!0):e&&this.hiddenSuspended&&(this.ctx.resume(),this.hiddenSuspended=!1))}click(){if(!this.ctx)return;let e=this.ctx,t=e.createOscillator(),i=e.createGain();t.frequency.value=880,t.type="triangle",i.gain.setValueAtTime(.18,e.currentTime),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.08),t.connect(i).connect(this.gains.interface),t.start(),t.stop(e.currentTime+.1)}chime(){if(!this.ctx)return;let e=this.ctx;[660,880,1175].forEach((t,i)=>{let r=e.createOscillator(),a=e.createGain();r.frequency.value=t,r.type="sine";let s=e.currentTime+i*.11;a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.2,s+.02),a.gain.exponentialRampToValueAtTime(1e-4,s+.5),r.connect(a).connect(this.gains.interface),r.start(s),r.stop(s+.55)})}thud(e){if(!this.ctx)return;let t=this.ctx,i=t.createOscillator(),r=t.createGain();i.frequency.setValueAtTime(120,t.currentTime),i.frequency.exponentialRampToValueAtTime(40,t.currentTime+.25),r.gain.setValueAtTime(Math.min(.6,e*.06),t.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.3),i.connect(r).connect(this.gains.motor),i.start(),i.stop(t.currentTime+.32)}door(){if(!this.ctx)return;let e=this.ctx,t=e.createOscillator(),i=e.createGain();t.type="square",t.frequency.setValueAtTime(90,e.currentTime),i.gain.setValueAtTime(.15,e.currentTime),i.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.12),t.connect(i).connect(this.gains.motor),t.start(),t.stop(e.currentTime+.14)}indicatorTick(e,t){if(!this.ctx||!e)return;let i=Math.floor(t*2.6*2);if(i===this.lastTick)return;this.lastTick=i;let r=this.ctx,a=r.createOscillator(),s=r.createGain();a.type="square",a.frequency.value=i%2?1800:1400,s.gain.setValueAtTime(.04,r.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+.03),a.connect(s).connect(this.gains.interface),a.start(),a.stop(r.currentTime+.04)}update(e){if(!this.ctx||!this.engine)return;let t=this.ctx.currentTime,i=this.engine,r=(e.rpm-e.idle)/Math.max(1,e.red-e.idle),a=e.base*(.6+r*3.2);i.osc.frequency.setTargetAtTime(a,t,.05),i.osc2.frequency.setTargetAtTime(a*.5,t,.05),i.filt.frequency.setTargetAtTime(300+r*1600+e.throttle*800*e.harsh,t,.08),i.g.gain.setTargetAtTime(e.engineOn?(.08+e.throttle*.12+r*.06)*(e.interior?.6:1):0,t,.15);let s=Math.max(0,1-Math.max(0,e.coast)/450)*(1-Math.min(1,e.height/150))*(e.interior?.25:1);this.ocean.g.gain.setTargetAtTime(s*(.18+.1*Math.sin(t*.35)),t,.4),this.wind.g.gain.setTargetAtTime((.02+Math.min(1,e.height/120)*.1+Math.min(.25,e.speed/150))*(e.interior?.3:1),t,.5),this.wind.filt.frequency.setTargetAtTime(300+e.speed*8,t,.5),this.rain.g.gain.setTargetAtTime(e.rain*.12*(e.interior?.5:1),t,.6),this.city.g.gain.setTargetAtTime(e.urban*.1*(e.interior?.3:1),t,.8),this.hornNode.g.gain.setTargetAtTime(e.horn?.12:0,t,.02)}},gd=class Hd{constructor(t=1500,i=()=>Date.now()){D(this,"now");D(this,"balance");D(this,"owned",new Set);D(this,"rentals",new Map);D(this,"history",[]);D(this,"seen",new Set);D(this,"seq",0);this.now=i,this.balance=t}newTxId(){return`tx-${this.now().toString(36)}-${(this.seq++).toString(36)}`}apply(t){return this.seen.has(t.id)?{ok:!1,error:"Transa\xE7\xE3o duplicada ignorada."}:Number.isFinite(t.amount)?this.balance+t.amount<0?{ok:!1,error:"Saldo insuficiente."}:(this.seen.add(t.id),this.balance=Math.round((this.balance+t.amount)*100)/100,this.history.push(t),this.history.length>200&&this.history.shift(),{ok:!0,tx:t}):{ok:!1,error:"Valor inv\xE1lido."}}reward(t,i,r=this.newTxId()){return this.apply({id:r,kind:"recompensa",amount:Math.abs(t),label:i,at:this.now()})}pay(t,i,r=this.newTxId()){return this.apply({id:r,kind:"servico",amount:-Math.abs(t),label:i,at:this.now()})}buy(t,i=this.newTxId()){if(this.owned.has(t.id))return{ok:!1,error:"J\xE1 possui este ve\xEDculo."};let r=this.apply({id:i,kind:"compra",amount:-t.price,label:`Compra: ${t.name}`,at:this.now(),ref:t.id});return r.ok&&(this.owned.add(t.id),this.rentals.delete(t.id)),r}rent(t,i,r=6e4,a=this.newTxId()){if(!Number.isInteger(i)||i<1||i>24)return{ok:!1,error:"Per\xEDodo de aluguer inv\xE1lido (1 a 24 h)."};if(this.owned.has(t.id))return{ok:!1,error:"J\xE1 possui este ve\xEDculo."};if(this.rentals.has(t.id))return{ok:!1,error:"J\xE1 tem um aluguer ativo deste ve\xEDculo."};let s=this.apply({id:a,kind:"aluguer",amount:-t.rentPerHour*i,label:`Aluguer ${i} h: ${t.name}`,at:this.now(),ref:t.id});return s.ok&&this.rentals.set(t.id,{vehicleId:t.id,until:this.now()+i*r,txId:a}),s}returnRental(t,i=6e4,r=this.newTxId()){let a=this.rentals.get(t.id);if(!a)return{ok:!1,error:"N\xE3o existe aluguer ativo."};let s=Math.max(0,Math.floor((a.until-this.now())/i));return this.rentals.delete(t.id),s===0?{ok:!0,tx:null}:this.apply({id:r,kind:"devolucao",amount:s*t.rentPerHour,label:`Devolu\xE7\xE3o: ${t.name} (${s} h)`,at:this.now(),ref:t.id})}tick(){let t=[];for(let[i,r]of this.rentals)r.until<=this.now()&&(this.rentals.delete(i),t.push(i));return t}canUse(t,i){return i||this.owned.has(t)||this.rentals.has(t)}serialize(){return{v:1,balance:this.balance,owned:[...this.owned],rentals:[...this.rentals.values()],seen:[...this.seen].slice(-500)}}static restore(t,i){if(!t||t.v!==1||!Number.isFinite(t.balance)||t.balance<0)throw Error("Grava\xE7\xE3o inv\xE1lida");let r=new Hd(t.balance,i);return t.owned.forEach(a=>r.owned.add(a)),t.rentals.forEach(a=>r.rentals.set(a.vehicleId,a)),t.seen.forEach(a=>r.seen.add(a)),r}},Kt=e=>`${e.toLocaleString("pt-PT",{minimumFractionDigits:0,maximumFractionDigits:2})} \u20AC`,vo={quality:"equilibrado",master:.8,motor:.7,ambiente:.7,interface:.6,muted:!1,sensitivity:1,invertY:!1,touchScale:1,touchOpacity:.6,lefty:!1,steerArrows:!0,arrowsRight:!1,dynRes:!1,dynResV2:!0,showPerf:!1,timeScale:1,autoGearbox:!0},Fe=(e,t="",i="")=>{let r=document.createElement(e);return t&&(r.className=t),i&&(r.innerHTML=i),r},$g=class{constructor(e,t,i,r,a){D(this,"h");D(this,"input");D(this,"root");D(this,"screen",null);D(this,"hud");D(this,"touch");D(this,"toasts");D(this,"promptEl");D(this,"mapEl",null);D(this,"fade");D(this,"minimapCanvas");D(this,"compassCanvas");D(this,"els",{});D(this,"settings");D(this,"state","loading");D(this,"returnTo","menu");D(this,"isTouch");D(this,"resetTouch",()=>{});this.h=t,this.input=i,this.root=e,this.settings=r,this.isTouch=a,a&&document.body.classList.add("touch"),this.hud=Fe("div"),this.hud.id="hud",this.hud.classList.add("hidden"),this.hud.innerHTML=`
      <div class="tl"><div class="chip"><span class="lbl">Saldo</span><span data-k="money"></span></div>
        <div class="chip"><span class="lbl">Hora</span><span data-k="clock"></span> <span class="lbl" data-k="weather"></span></div>
        <div class="chip" data-k="place"></div><div class="chip hidden" id="mission"></div><div id="perf" class="hidden"></div></div>
      <div class="tr"><button class="hud-btn" data-a="pause" aria-label="Pausa">\u275A\u275A Pausa</button><button class="hud-btn" data-a="map" aria-label="Mapa">\u{1F5FA} Mapa</button><div class="chip" data-k="cam"></div></div>
      <div id="compass"><canvas width="840" height="68"></canvas></div>
      <div id="minimap"><canvas width="380" height="380"></canvas></div>
      <div id="speedo" class="hidden"><div class="small" data-k="vname"></div><div class="v" data-k="speed">0</div><div class="u">km/h</div>
        <div class="g"><span class="ind" data-k="il">\u25C0</span><span>Mudan\xE7a <b data-k="gear">1</b> <span class="small" data-k="box"></span></span><span class="ind" data-k="ir">\u25B6</span></div>
        <div class="g small"><span data-k="lights">Luzes: desligadas</span><span data-k="hz"></span></div></div>
      <div id="prompt" class="hidden"></div>`,this.root.appendChild(this.hud),this.hud.querySelectorAll("[data-k]").forEach(s=>this.els[s.dataset.k]=s),this.hud.querySelector("[data-a=pause]").addEventListener("click",()=>{this.h.uiClick(),this.showPause()}),this.hud.querySelector("[data-a=map]").addEventListener("click",()=>{this.h.uiClick(),this.h.openMap()}),this.minimapCanvas=this.hud.querySelector("#minimap canvas"),this.compassCanvas=this.hud.querySelector("#compass canvas"),this.promptEl=this.hud.querySelector("#prompt"),this.toasts=Fe("div"),this.toasts.id="toasts",this.root.appendChild(this.toasts),this.fade=Fe("div"),this.fade.id="fade",this.root.appendChild(this.fade),this.touch=this.buildTouch(),this.applyCssSettings()}setScreen(e,t=!1){var i,r;if((i=this.screen)==null||i.remove(),this.screen=null,this.input.clearAll(),e){let a=Fe("div","screen"+(t?" clear":""));a.appendChild(e),this.root.appendChild(a),this.screen=a,(r=a.querySelector("button"))==null||r.focus({preventScroll:!0})}}showLoading(e,t){if(this.state="loading",!this.screen||!this.screen.querySelector("[data-loading]")){let i=Fe("div","panel",`<h1 class="title">Figueira <span>Open World</span></h1><p class="subtitle">A preparar a Figueira da Foz\u2026</p>
        <div class="progress" data-loading><div></div></div><div class="small" data-lt></div>`);this.setScreen(i)}this.screen.querySelector(".progress > div").style.width=`${Math.round(e*100)}%`,this.screen.querySelector("[data-lt]").textContent=t}showError(e){let t=Fe("div","panel",`<h2>N\xE3o foi poss\xEDvel iniciar</h2><p>${e}</p><p class="small">Como resolver: ative a acelera\xE7\xE3o de hardware nas defini\xE7\xF5es do navegador (no Chrome e no Edge: Defini\xE7\xF5es \u2192 Sistema \u2192 \xABUsar acelera\xE7\xE3o de gr\xE1ficos quando dispon\xEDvel\xBB) e reinicie o navegador; atualize o navegador e os controladores da placa gr\xE1fica; ou experimente outro navegador recente (Chrome, Edge ou Firefox). Requisitos: WebGL2 (Safari 15+, Chrome/Edge/Firefox atuais).</p>`),i=Fe("button","btn primary","Tentar novamente");i.onclick=()=>location.reload(),t.appendChild(i),this.setScreen(t)}showMenu(){this.state="menu",this.hud.classList.add("hidden"),this.touch.classList.add("hidden");let e=Fe("div","panel",'<h1 class="title">Figueira <span>Open World</span></h1><p class="subtitle">Explora\xE7\xE3o livre na Figueira da Foz \u2014 fase 1 (marginal, centro, Buarcos e Cabedelo)</p>'),t=Fe("div","menu-col"),i=(a,s,o="btn")=>{let n=Fe("button",o,a);return n.onclick=()=>{this.h.uiClick(),s()},t.appendChild(n),n};i("Jogar",()=>this.h.play(),"btn primary");let r=i("Continuar grava\xE7\xE3o",()=>{this.h.load()?this.h.play():this.toast("N\xE3o existe grava\xE7\xE3o v\xE1lida.","err")});r.disabled=!this.h.hasSave(),i("Defini\xE7\xF5es",()=>{this.returnTo="menu",this.showSettings()}),i("Ajuda e controlos",()=>{this.returnTo="menu",this.showHelp()}),i("Cr\xE9ditos e licen\xE7as",()=>{this.returnTo="menu",this.showCredits()}),e.appendChild(t),e.appendChild(Fe("p","small","Jogo original. Dinheiro exclusivamente virtual: euros do jogo, sem valor real. Sem compras reais, apostas ou publicidade. O progresso s\xF3 \xE9 gravado se escolher \u201CGravar\u201D.")),this.setScreen(e)}startPlaying(){var e;this.state="playing",this.setScreen(null),this.hud.classList.remove("hidden"),this.touch.classList.toggle("hidden",!this.isTouch),(e=this.mapEl)==null||e.remove(),this.mapEl=null}showPause(){var r;if(this.state!=="playing"&&this.state!=="map"&&this.state!=="catalog")return;(r=this.mapEl)==null||r.remove(),this.mapEl=null,this.state="paused",this.touch.classList.add("hidden");let e=Fe("div","panel","<h2>Pausa</h2>"),t=Fe("div","menu-col"),i=(a,s,o="btn")=>{let n=Fe("button",o,a);n.onclick=()=>{this.h.uiClick(),s()},t.appendChild(n)};i("Retomar",()=>this.h.resume(),"btn primary"),i("Mapa",()=>this.h.openMap()),i("Gravar progresso",()=>{this.h.save()}),i("Defini\xE7\xF5es",()=>{this.returnTo="pause",this.showSettings()}),i("Ajuda e controlos",()=>{this.returnTo="pause",this.showHelp()}),i("Sair para o menu principal",()=>this.confirm("Sair para o menu? O progresso n\xE3o gravado desta sess\xE3o perde-se.",()=>this.h.quitToMenu()),"btn danger"),e.appendChild(t),this.setScreen(e,!0)}back(){this.returnTo==="pause"?(this.state="playing",this.showPause()):this.showMenu()}showSettings(){this.state="dialog";let e=this.settings,t=Fe("div","panel","<h2>Defini\xE7\xF5es</h2>");t.appendChild(Fe("h3","","Gr\xE1ficos"));let i=Fe("div","seg");for(let c of Object.values(vr)){let f=Fe("button",e.quality===c.id?"on":"",c.label);f.onclick=()=>{this.h.uiClick(),e.quality=c.id,e.qualityManual=!0,i.querySelectorAll("button").forEach(v=>v.classList.remove("on")),f.classList.add("on"),this.h.settingsChanged(e,"quality")},i.appendChild(f)}t.appendChild(i),t.appendChild(Fe("p","small","Baixo: sem sombras, menor dist\xE2ncia e densidade de \xE1rvores. Ultra: sombras 4K, reflexos e m\xE1xima dist\xE2ncia. Edif\xEDcios e estradas existem em todos os perfis."));let r=(c,f,v,m,g)=>{let x=Fe("div","row");x.appendChild(Fe("label","",c));let _=Fe("input");_.type="range",_.min=String(v),_.max=String(m),_.step=String(g),_.value=String(e[f]),_.setAttribute("aria-label",c),_.oninput=()=>{e[f]=Number(_.value),this.applyCssSettings(),this.h.settingsChanged(e,f)},x.appendChild(_),t.appendChild(x)},a=(c,f)=>{let v=Fe("div","row");v.appendChild(Fe("label","",c));let m=Fe("input");m.type="checkbox",m.checked=!!e[f],m.setAttribute("aria-label",c),m.onchange=()=>{e[f]=m.checked,this.applyCssSettings(),this.h.settingsChanged(e,f)},v.appendChild(m),t.appendChild(v)};a("Mostrar desempenho (FPS, mem\xF3ria)","showPerf"),a("Modo desempenho (baixa a resolu\xE7\xE3o quando o jogo fica lento; desligado = gr\xE1ficos sempre n\xEDtidos)","dynRes"),t.appendChild(Fe("h3","","Som")),a("Sil\xEAncio","muted"),r("Volume geral","master",0,1,.05),r("Motor","motor",0,1,.05),r("Ambiente","ambiente",0,1,.05),r("Interface","interface",0,1,.05),t.appendChild(Fe("h3","","Controlos")),r("Sensibilidade da c\xE2mara","sensitivity",.1,2.5,.1),a("Inverter eixo vertical","invertY"),a("Caixa autom\xE1tica","autoGearbox"),r("Tamanho dos bot\xF5es t\xE1teis","touchScale",.7,1.5,.05),r("Opacidade dos bot\xF5es t\xE1teis","touchOpacity",.2,1,.05),a("Comandos t\xE1teis para canhotos","lefty"),a("Setas de dire\xE7\xE3o ao conduzir (em vez do joystick)","steerArrows"),a("Setas de dire\xE7\xE3o do lado direito (pedais \xE0 esquerda)","arrowsRight"),t.appendChild(Fe("h3","","Mundo")),r("Velocidade do tempo (dia/noite)","timeScale",0,10,.5);let s=Fe("div","row");s.appendChild(Fe("label","","Hora do dia"));let o=Fe("div","seg");for(let[c,f]of[["Manh\xE3",8.5],["Meio-dia",13],["P\xF4r do sol",18.45],["Noite",23]]){let v=Fe("button","",c);v.onclick=()=>{this.h.uiClick(),this.h.setTime(f),this.toast(`Hora alterada: ${c}`)},o.appendChild(v)}s.appendChild(o),t.appendChild(s);let n=Fe("div","row");n.appendChild(Fe("label","","Chuva"));let l=Fe("input");l.type="checkbox",l.checked=this.h.rainOn(),l.onchange=()=>this.h.setRain(l.checked),n.appendChild(l),t.appendChild(n),t.appendChild(Fe("h3","","Grava\xE7\xE3o"));let d=Fe("div","seg"),h=Fe("button","","Apagar grava\xE7\xE3o");h.onclick=()=>this.confirm("Apagar a grava\xE7\xE3o local?",()=>{this.h.deleteSave(),this.toast("Grava\xE7\xE3o apagada.")});let u=Fe("button","","Reiniciar todos os dados");u.onclick=()=>this.confirm("Reiniciar todos os dados do jogo? Apaga a grava\xE7\xE3o, o dinheiro, os ve\xEDculos e as defini\xE7\xF5es deste dispositivo. O jogo recome\xE7a do in\xEDcio.",()=>{this.h.resetAll()}),d.appendChild(h),d.appendChild(u),t.appendChild(d),t.appendChild(Fe("p","small","As defini\xE7\xF5es ficam guardadas neste dispositivo. O progresso de jogo s\xF3 \xE9 guardado quando escolhe \u201CGravar progresso\u201D."));let p=Fe("button","btn primary","Voltar");p.style.marginTop="16px",p.onclick=()=>{this.h.uiClick(),this.back()},t.appendChild(p),this.setScreen(t,this.returnTo==="pause")}showHelp(){this.state="dialog";let e=(r,a)=>`<div>${r.map(s=>`<span class="kbd">${s}</span>`).join("")} ${a}</div>`,t=Fe("div","panel wide",`<h2>Ajuda e controlos</h2>
      <h3>Teclado e rato</h3><div class="grid2">
      ${e(["W","A","S","D"],"Andar / conduzir (setas tamb\xE9m)")}${e(["Shift"],"Correr")}${e(["Espa\xE7o"],"Saltar / trav\xE3o de m\xE3o")}
      ${e(["E"],"Entrar/sair do ve\xEDculo, interagir")}${e(["C"],"Mudar c\xE2mara")}${e(["Rato"],"Arrastar para olhar \xB7 roda para zoom")}
      ${e(["H"],"Buzina")}${e(["L"],"Luzes")}${e(["I"],"Ligar/desligar o motor")}${e(["Z","X"],"Pisca esquerdo/direito")}${e(["V"],"Quatro piscas")}
      ${e(["G"],"Caixa autom\xE1tica/manual")}${e(["R","Q"],"Subir/descer mudan\xE7a (manual)")}${e(["M"],"Mapa")}${e(["K"],"Fotografia")}${e(["Esc","P"],"Pausa")}</div>
      <h3>iPad e ecr\xE3s t\xE1teis</h3><p class="small">Joystick \xE0 esquerda para andar/conduzir, arraste o lado direito para rodar a c\xE2mara. Bot\xF5es: Entrar, Saltar/Trav\xE3o de m\xE3o, Correr, C\xE2mara, Luzes, Motor (ligar/desligar), Buzina, os tr\xEAs piscas (esquerdo, quatro piscas, direito) e pedais (Acelerar/Travar) quando conduz. Ao conduzir, as setas \u25C0 \u25B6 viram o volante; nas Defini\xE7\xF5es pode troc\xE1-las de lado, voltar ao joystick e ajustar o tamanho e a opacidade dos bot\xF5es. A c\xE2mara interior (bot\xE3o C\xE2mara) mostra o carro por dentro, \xE0 altura dos olhos.</p>
      <h3>Objetivos</h3><p class="small">Descubra monumentos (recompensa em \u20AC), aceite entregas na Central de Entregas Foz, tome um caf\xE9 no Caf\xE9 Mar Largo e compre ou alugue ve\xEDculos no Stand Atl\xE2ntico. Tire fotografias com <span class="kbd">K</span>. Marque destinos no mapa.</p>
      <h3>Estado das regi\xF5es</h3>${qh.map(r=>`<div class="row"><span>${r.name}</span><span class="small">${r.estado}</span></div>`).join("")}`),i=Fe("button","btn primary","Voltar");i.style.marginTop="16px",i.onclick=()=>{this.h.uiClick(),this.back()},t.appendChild(i),this.setScreen(t,this.returnTo==="pause")}showCredits(){this.state="dialog";let e=Fe("div","panel",`<h2>Cr\xE9ditos e licen\xE7as</h2>
      <p>Figueira Open World \u2014 jogo original. C\xF3digo, modelos procedimentais, texturas e sons gerados pelo pr\xF3prio jogo.</p>
      <p class="small">Motor 3D: three.js (licen\xE7a MIT). C\xE9u: shader Sky dos exemplos three.js (MIT).</p>
      <p class="small">Geografia real: estradas, pegadas de edif\xEDcios, \xE1gua, uso e cobertura do solo, \xE1rvores, candeeiros e locais a partir do Overture Maps Foundation (lan\xE7amento 2026-11-18), que inclui dados \xA9 colaboradores OpenStreetMap, disponibilizados sob a Open Database License (ODbL). Relevo: modelo digital SRTM (NASA), em mosaicos Terrarium. Alturas e estilos dos edif\xEDcios s\xE3o estimados; n\xE3o \xE9 um levantamento cartogr\xE1fico e n\xE3o deve ser usado para navega\xE7\xE3o.</p>
      <p class="small">Exteriores p\xFAblicos estilizados; interiores e estabelecimentos s\xE3o fict\xEDcios. Nomes de ve\xEDculos e marcas s\xE3o fict\xEDcios. Moeda exclusivamente virtual.</p>`),t=Fe("button","btn primary","Voltar");t.onclick=()=>{this.h.uiClick(),this.back()},e.appendChild(t),this.setScreen(e)}confirm(e,t,i="Confirmar"){let r=Fe("div","confirm"),a=Fe("div","panel",`<p>${e}</p>`),s=Fe("div","seg"),o=Fe("button","btn primary",i),n=Fe("button","btn","Cancelar");o.onclick=()=>{this.h.uiClick(),r.remove(),t()},n.onclick=()=>{this.h.uiClick(),r.remove()},s.append(o,n),a.appendChild(s),r.appendChild(a),this.root.appendChild(r),o.focus()}showMap(){var l;this.state="map",this.setScreen(null),this.touch.classList.add("hidden"),(l=this.mapEl)==null||l.remove();let e=Fe("div");e.id="mapview",e.innerHTML=`<div class="bar"><h2 style="margin:0">Mapa \u2014 Figueira da Foz</h2><span class="small">Toque/clique para marcar destino \xB7 arraste para mover \xB7 roda/pin\xE7a para zoom</span>
      <span style="flex:1"></span><button class="btn" data-a="center">Centrar</button><button class="btn" data-a="clear">Limpar destino</button><button class="btn primary" data-a="close">Fechar (M)</button></div>
      <div class="wrap"><canvas></canvas><div class="side"></div><div class="attrib">Dados: \xA9 colaboradores OpenStreetMap (ODbL) via Overture Maps \xB7 relevo SRTM/Terrarium \xB7 n\xE3o usar para navega\xE7\xE3o</div></div>`,this.root.appendChild(e),this.mapEl=e;let t=e.querySelector("canvas"),i=e.querySelector(".side");i.innerHTML=`<b>Legenda</b>
      <div class="legend-i"><span class="dot" style="background:#f2b705"></span>Monumento / local a descobrir</div>
      <div class="legend-i"><span class="dot" style="background:#3fb950"></span>J\xE1 descoberto</div>
      <div class="legend-i"><span class="dot" style="background:#2bb3c0"></span>Caf\xE9, stand, entregas</div>
      <div class="legend-i"><span class="dot" style="background:#a855f7"></span>Destino marcado / miss\xE3o</div>
      <div class="legend-i"><span style="color:#2a5bd7;font-weight:800;width:14px;display:inline-block;text-align:center">\u27A4</span>Sentido \xFAnico (aproxime o mapa para ver as setas)</div>
      <h3>Regi\xF5es</h3>${qh.map(d=>`<div class="legend-i" style="justify-content:space-between"><span>${d.name}</span></div><div class="small" style="margin-bottom:6px">${d.estado}</div>`).join("")}`;let r=()=>{let d=t.getBoundingClientRect(),h=Math.min(2,window.devicePixelRatio||1);t.width=d.width*h,t.height=d.height*h,this.h.drawMap(t,!0)};requestAnimationFrame(r),e.querySelector("[data-a=close]").addEventListener("click",()=>{this.h.uiClick(),this.h.resume()}),e.querySelector("[data-a=center]").addEventListener("click",()=>{this.h.uiClick(),this.h.centerMap(),r()}),e.querySelector("[data-a=clear]").addEventListener("click",()=>{this.h.uiClick(),this.h.clearWaypoint(),r()});let a=new Map,s=0,o=0;t.addEventListener("pointerdown",d=>{if(t.setPointerCapture(d.pointerId),a.set(d.pointerId,{x:d.clientX,y:d.clientY}),s=0,a.size===2){let[h,u]=[...a.values()];o=Math.hypot(h.x-u.x,h.y-u.y)}}),t.addEventListener("pointermove",d=>{let h=a.get(d.pointerId);if(!h)return;let u=d.clientX-h.x,p=d.clientY-h.y;if(h.x=d.clientX,h.y=d.clientY,a.size===2){let[c,f]=[...a.values()],v=Math.hypot(c.x-f.x,c.y-f.y);o&&this.h.mapPan(0,0,v/o),o=v,s+=10}else s+=Math.abs(u)+Math.abs(p),this.h.mapPan(u,p,1);r()});let n=d=>{if(a.has(d.pointerId)&&a.size===1&&s<6&&d.type==="pointerup"){let h=t.getBoundingClientRect();this.h.mapClick(d.clientX-h.left,d.clientY-h.top,h.width,h.height),r()}a.delete(d.pointerId),a.size<2&&(o=0)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),t.addEventListener("wheel",d=>{d.preventDefault(),this.h.mapPan(0,0,d.deltaY>0?.85:1.18),r()},{passive:!1}),window.addEventListener("resize",r,{once:!0})}showCatalog(){this.state="catalog",this.touch.classList.add("hidden");let e=Fe("div","panel wide"),t=()=>{e.innerHTML=`<h2>Stand Atl\xE2ntico \u2014 cat\xE1logo de ve\xEDculos</h2><p class="small">Saldo: <b>${Kt(this.h.balance())}</b> \xB7 Moeda exclusivamente virtual. Aluguer: 1 h de jogo = 1 minuto real. Devolu\xE7\xE3o antecipada reembolsa as horas completas n\xE3o usadas.</p>`;let i=Fe("div","cards");for(let a of go)i.appendChild(this.vehicleCard(a,t));e.appendChild(i);let r=Fe("button","btn primary","Fechar");r.style.marginTop="16px",r.onclick=()=>{this.h.uiClick(),this.h.resume()},e.appendChild(r)};t(),this.setScreen(e,!0)}vehicleCard(e,t){let i=this.h.vehicleStatus(e.id),r=Fe("div","card");r.innerHTML=`<div class="nm">${e.name} ${i.owned?'<span class="badge">Seu</span>':i.rented?`<span class="badge">Alugado at\xE9 ${i.until}</span>`:i.free?'<span class="badge">Gratuito</span>':""}</div>
      <div class="ct">${e.categoryLabel} \xB7 ${e.seats} lugares</div>
      <div class="st"><span>Vel. m\xE1x.</span><span>${Math.round(e.maxSpeed*3.6)} km/h</span><span>Comprimento</span><span>${e.length.toFixed(1)} m</span><span>Acelera\xE7\xE3o</span><span>${"\u25CF".repeat(Math.round(e.accel/1.4))}</span><span>Mudan\xE7as</span><span>${e.gears}</span></div>
      <div class="pr">${i.free?"Gratuito":`${Kt(e.price)} \xB7 aluguer ${Kt(e.rentPerHour)}/h`}</div>`;let a=Fe("div","acts"),s=(o,n,l="btn")=>{let d=Fe("button",l,o);return d.onclick=()=>{this.h.uiClick(),n()},a.appendChild(d),d};if((i.free||i.owned||i.rented)&&s("Levantar ve\xEDculo",()=>this.h.spawn(e.id),"btn primary"),!i.free&&!i.owned)if(s("Comprar",()=>this.confirm(`Comprar <b>${e.name}</b> por <b>${Kt(e.price)}</b>? Saldo ap\xF3s compra: ${Kt(this.h.balance()-e.price)}.`,()=>{this.h.buy(e.id),t()},"Comprar")),i.rented)s("Devolver",()=>this.confirm(`Devolver <b>${e.name}</b> agora?`,()=>{this.h.returnRental(e.id),t()},"Devolver"));else{let o=Fe("select");o.setAttribute("aria-label","Horas de aluguer");for(let n of[1,2,4,8,24]){let l=Fe("option");l.value=String(n),l.textContent=`${n} h \xB7 ${Kt(n*e.rentPerHour)}`,o.appendChild(l)}a.appendChild(o),s("Alugar",()=>{let n=Number(o.value);this.confirm(`Alugar <b>${e.name}</b> durante <b>${n} h</b> por <b>${Kt(n*e.rentPerHour)}</b>?`,()=>{this.h.rent(e.id,n),t()},"Alugar")})}return r.appendChild(a),r}dialog(e,t,i){this.state="catalog",this.touch.classList.add("hidden");let r=Fe("div","panel",`<h2>${e}</h2><div>${t}</div>`),a=Fe("div","menu-col");a.style.marginTop="14px",i.length>6&&(a.style.maxHeight="52vh",a.style.overflowY="auto",a.style.touchAction="pan-y",a.style.paddingRight="6px");for(let o of i){let n=Fe("button",o.primary?"btn primary":"btn",o.label);n.onclick=()=>{this.h.uiClick(),o.fn()},a.appendChild(n)}let s=Fe("button","btn","Fechar");s.onclick=()=>{this.h.uiClick(),this.h.resume()},a.appendChild(s),r.appendChild(a),this.setScreen(r,!0)}toast(e,t=""){let i=Fe("div","toast "+t,e);for(this.toasts.appendChild(i),setTimeout(()=>i.remove(),3800);this.toasts.children.length>4;)this.toasts.firstChild.remove()}setPrompt(e){e?(this.promptEl.innerHTML=e,this.promptEl.classList.remove("hidden")):this.promptEl.classList.add("hidden")}updateHud(e){var a,s,o,n;let t=this.els;t.money.textContent=Kt(e.money),t.clock.textContent=e.clock,t.weather.textContent=e.weather,t.place.textContent=e.place,t.cam.textContent=`C\xE2mara: ${Ng[e.camMode]}`,this.hud.classList.toggle("cam-int",e.inVehicle&&e.camMode==="interior"),this.hud.querySelector("#speedo").classList.toggle("hidden",!e.inVehicle),e.inVehicle&&(t.speed.textContent=String(Math.round(e.speed)),t.gear.textContent=e.gear,t.box.textContent=e.auto?"auto":"manual",t.vname.textContent=e.vehicleName,t.il.classList.toggle("on",e.indL||e.hazard),t.ir.classList.toggle("on",e.indR||e.hazard),t.lights.textContent=`${e.engine?"":"Motor desligado \xB7 "}Luzes: ${e.lights?"ligadas":"desligadas"}`,t.hz.textContent=e.hazard?"4 piscas":"");let i=this.hud.querySelector("#mission");i.classList.toggle("hidden",!e.mission),e.mission&&(i.innerHTML=e.mission);let r=this.hud.querySelector("#perf");r.classList.toggle("hidden",!e.perf),e.perf&&(r.textContent=e.perf),this.touch.querySelectorAll("[data-car]").forEach(l=>l.classList.toggle("hidden",!e.inVehicle||l.dataset.arrow!==void 0&&!this.settings.steerArrows)),(a=this.touch.querySelector(".joy"))==null||a.classList.toggle("hidden",e.inVehicle&&this.settings.steerArrows),this.touch.querySelectorAll("[data-foot]").forEach(l=>l.classList.toggle("hidden",e.inVehicle)),(s=this.touch.querySelector("[data-t=lights]"))==null||s.classList.toggle("on",e.lights),(o=this.touch.querySelector("[data-t=engine]"))==null||o.classList.toggle("on",e.engine),(n=this.touch.querySelector("[data-t=hazard]"))==null||n.classList.toggle("on",e.hazard)}drawCompass(e,t){let i=this.compassCanvas,r=i.getContext("2d"),a=i.width,s=i.height;r.clearRect(0,0,a,s),r.font="bold 22px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle";let o=a/(Math.PI*1.2),n=[[0,"N"],[Math.PI/4,"NE"],[Math.PI/2,"E"],[3*Math.PI/4,"SE"],[Math.PI,"S"],[-3*Math.PI/4,"SO"],[-Math.PI/2,"O"],[-Math.PI/4,"NO"]];for(let[l,d]of n){let h=l-e;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;let u=a/2+h*o;r.fillStyle=d==="N"?"#f2b705":"#eef3f8",r.fillText(d,u,s/2)}for(let l of t){let d=l.angle-e;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;Math.abs(d)>Math.PI*.6||(r.fillStyle=l.color,r.beginPath(),r.arc(a/2+d*o,s-8,6,0,Math.PI*2),r.fill())}r.fillStyle="#fff",r.fillRect(a/2-1.5,0,3,10)}applyCssSettings(){let e=document.documentElement.style;e.setProperty("--touch-scale",String(this.settings.touchScale)),e.setProperty("--touch-opacity",String(this.settings.touchOpacity)),document.body.classList.toggle("lefty",this.settings.lefty),document.body.classList.toggle("steer-on",this.settings.steerArrows),document.body.classList.toggle("arrows-right",this.settings.arrowsRight)}buildTouch(){let e=Fe("div");e.id="touch",e.classList.add("hidden"),e.innerHTML=`<div class="zone-look"></div><div class="joy"><div class="knob"></div></div>
      <div class="tbtns">
        <div class="tb" data-t="interact">Entrar<br>Sair</div><div class="tb" data-t="jump">Saltar</div><div class="tb" data-t="camera">C\xE2mara</div>
        <div class="tb" data-t="sprint" data-foot>Correr</div><div class="tb hidden" data-t="horn" data-car>Buzina</div><div class="tb hidden" data-t="lights" data-car>Luzes</div><div class="tb hidden" data-t="engine" data-car>Motor</div><div class="tb" data-t="photo" data-foot>Foto</div>
        <div class="indrow"><div class="tb hidden" data-t="indL" data-car>\u25C0<br>Pisca</div><div class="tb hidden" data-t="hazard" data-car>4 piscas</div><div class="tb hidden" data-t="indR" data-car>Pisca<br>\u25B6</div></div>
      </div>
      <div class="steer"><div class="tb hidden" data-t="left" data-car data-arrow>\u25C0</div><div class="tb hidden" data-t="right" data-car data-arrow>\u25B6</div></div>
      <div class="pedals"><div class="tb hidden" data-t="brake" data-car>Travar<br>R\xE9</div><div class="tb hidden" data-t="throttle" data-car>Acelerar</div></div>`,this.root.appendChild(e);let t=[];e.querySelectorAll(".tb").forEach(m=>{let g=m.dataset.t,x=new Set,_=S=>{S.preventDefault(),S.stopPropagation(),x.add(S.pointerId);try{m.setPointerCapture(S.pointerId)}catch{}this.input.press(g),m.style.transform="scale(0.93)"},y=S=>{x.delete(S.pointerId)&&(x.size||(this.input.release(g),m.style.transform=""))};m.addEventListener("pointerdown",_),m.addEventListener("pointerup",y),m.addEventListener("pointercancel",y),m.addEventListener("lostpointercapture",y),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y),t.push(()=>{x.clear(),this.input.release(g),m.style.transform=""})});let i=e.querySelector(".joy"),r=i.querySelector(".knob"),a=-1,s=0,o=0,n=()=>{a=-1,this.input.joy.x=0,this.input.joy.y=0,this.input.joy.active=!1,r.style.transform=""};i.addEventListener("pointerdown",m=>{if(a!==-1)return;m.preventDefault(),a=m.pointerId;try{i.setPointerCapture(m.pointerId)}catch{}let g=i.getBoundingClientRect();s=g.left+g.width/2,o=g.top+g.height/2,this.input.joy.active=!0,l(m)});let l=m=>{if(m.pointerId!==a)return;let g=i.getBoundingClientRect().width/2,x=(m.clientX-s)/g,_=(m.clientY-o)/g,y=Math.hypot(x,_);y>1&&(x/=y,_/=y);let S=.18,w=M=>{let b=Math.abs(M);return b<S?0:Math.sign(M)*((b-S)/.8200000000000001)**1.6};this.input.joy.x=w(x),this.input.joy.y=-w(_),r.style.transform=`translate(${x*g*.6}px, ${_*g*.6}px)`};i.addEventListener("pointermove",l);let d=m=>{m.pointerId===a&&n()};i.addEventListener("pointerup",d),i.addEventListener("pointercancel",d),i.addEventListener("lostpointercapture",d),window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d);let h=e.querySelector(".zone-look"),u=-1,p=0,c=0;h.addEventListener("pointerdown",m=>{if(u===-1){m.preventDefault(),u=m.pointerId,p=m.clientX,c=m.clientY;try{h.setPointerCapture(m.pointerId)}catch{}}}),h.addEventListener("pointermove",m=>{if(m.pointerId!==u)return;let g=this.settings.sensitivity*.0016;this.input.look.dx+=(m.clientX-p)*g,this.input.look.dy+=(m.clientY-c)*g*(this.settings.invertY?-1:1),p=m.clientX,c=m.clientY});let f=m=>{m.pointerId===u&&(u=-1)};h.addEventListener("pointerup",f),h.addEventListener("pointercancel",f),h.addEventListener("lostpointercapture",f);let v=()=>{n(),u=-1,t.forEach(m=>m()),this.input.clearAll()};return window.addEventListener("blur",v),document.addEventListener("visibilitychange",v),window.addEventListener("orientationchange",v),this.resetTouch=v,e}};function Zg(e,t,i,r,a,s,o,n,l,d){let h=[[Math.sin(i),Math.cos(i)],[Math.cos(i),-Math.sin(i)]],u=[[Math.sin(n),Math.cos(n)],[Math.cos(n),-Math.sin(n)]],p=e-s,c=t-o,f=1/0,v=0,m=0;for(let[g,x]of[...h,...u]){let _=r*Math.abs(h[0][0]*g+h[0][1]*x)+a*Math.abs(h[1][0]*g+h[1][1]*x),y=l*Math.abs(u[0][0]*g+u[0][1]*x)+d*Math.abs(u[1][0]*g+u[1][1]*x),S=p*g+c*x,w=_+y-Math.abs(S);if(w<=0)return null;if(w<f){f=w;let M=S<0?-1:1;v=g*M,m=x*M}}return{x:v*f,z:m*f}}var $i=250,Kg=class{constructor(e,t){D(this,"base",null);D(this,"baseRect",{x:0,z:0,w:1,h:1});D(this,"bgrid",new Map);D(this,"rgrid",new Map);for(let i of t){let r=`${Math.floor(i.x/$i)},${Math.floor(i.z/$i)}`,a=this.bgrid.get(r);a||this.bgrid.set(r,a=[]),a.push(i)}for(let i of e.roads){let r=new Set;for(let a of i.pts){let s=`${Math.floor(a.x/$i)},${Math.floor(a.z/$i)}`;if(r.has(s))continue;r.add(s);let o=this.rgrid.get(s);o||this.rgrid.set(s,o=[]),o.push(i)}}try{this.makeBase()}catch{this.base=null}}makeBase(){if(typeof document>"u")return;let e=jt(),t=e.height,i=document.createElement("canvas");i.width=t.nx,i.height=t.nz;let r=i.getContext("2d"),a=r.createImageData(t.nx,t.nz),s=a.data,o=t.data;for(let n=0;n<t.nz;n++)for(let l=0;l<t.nx;l++){let d=n*t.nx+l,h=o[d],u=t.x0+l*t.step,p=t.z0+n*t.step,c,f,v;if(h<.05){let m=Math.min(1,-h/22);c=70-m*40,f=130-m*60,v=170-m*45}else{let m=xt(e.cover,u,p,"sand"),g=xt(e.cover,u,p,"forest"),x=xt(e.cover,u,p,"grass"),_=xt(e.cover,u,p,"paved"),y=xt(e.cover,u,p,"farm"),S=xt(e.cover,u,p,"pond"),w=xt(e.cover,u,p,"scrub");c=196,f=206,v=168;let M=(T,N)=>{c+=(T[0]-c)*N,f+=(T[1]-f)*N,v+=(T[2]-v)*N};M([214,206,160],y*.8),M([168,200,130],x),M([150,170,120],w*.8),M([118,150,100],g*.9),M([226,222,214],_*.8),M([238,222,176],m),M([90,150,185],S);let b=o[Math.min(t.nx*t.nz-1,d+1)]-o[Math.max(0,d-1)],E=o[Math.min(t.nx*t.nz-1,d+t.nx)]-o[Math.max(0,d-t.nx)],R=Math.max(.72,Math.min(1.15,1+(-b+E)*.035));c*=R,f*=R,v*=R}s[d*4]=c,s[d*4+1]=f,s[d*4+2]=v,s[d*4+3]=255}r.putImageData(a,0,0),this.base=i,this.baseRect={x:t.x0-t.step/2,z:t.z0-t.step/2,w:t.nx*t.step,h:t.nz*t.step}}draw(e,t,i,r,a,s,o,n,l={}){e.save(),e.fillStyle="#28567a",e.fillRect(0,0,t,i),e.translate(t/2,i/2),e.rotate(o),e.scale(s,s),e.translate(-r,-a),this.base&&(e.imageSmoothingEnabled=s<.2,e.drawImage(this.base,this.baseRect.x,this.baseRect.z,this.baseRect.w,this.baseRect.h),e.imageSmoothingEnabled=!0);let d=Math.hypot(t,i)/s/2+40,h=Math.floor((r-d)/$i),u=Math.floor((r+d)/$i),p=Math.floor((a-d)/$i),c=Math.floor((a+d)/$i);if(s>.18){e.fillStyle="#b9ab98",e.beginPath();for(let x=h;x<=u;x++)for(let _=p;_<=c;_++)for(let y of this.bgrid.get(`${x},${_}`)??[]){let S=y.poly;e.moveTo(S[0].x,S[0].z);for(let w=1;w<S.length;w++)e.lineTo(S[w].x,S[w].z);e.closePath()}e.fill()}let f=new Set;for(let x=h;x<=u;x++)for(let _=p;_<=c;_++)for(let y of this.rgrid.get(`${x},${_}`)??[])f.add(y);let v=s<.12;e.lineCap="round",e.lineJoin="round";for(let x of[0,1])for(let _ of f){let y=_.def.kind;if(y==="pedonal"&&(v||x===0)||(y==="terra"||y==="servico")&&v)continue;if(y==="ferrovia"){x===1&&(e.strokeStyle="#5b5550",e.setLineDash([10/s,8/s]),e.lineWidth=Math.max(2/s,3),this.stroke(e,_),e.setLineDash([]));continue}let S=y==="via"||y==="avenida";e.strokeStyle=x===0?"#7d7466":y==="via"?"#f7c45a":y==="avenida"?"#fff3c8":_.bridge?"#f2c14e":y==="terra"?"#d9c7a3":y==="pedonal"?"#efe6da":"#ffffff";let w=y==="pedonal"?1/s:(S?3.2:2)/s;e.lineWidth=Math.max(x===0?w+1.4/s:w,(_.halfW*2+(x===0?2.5:0))*(y==="pedonal"?.6:1)),this.stroke(e,_)}if(s>.35){let x=Math.max(28,90/s),_=Math.max(2.2,5/s);e.fillStyle="#2a5bd7";for(let y of f)if(!(!y.def.oneway||!y.drivable||y.length<12))for(let S=Math.min(x/2,y.length/2);S<y.length;S+=x){let w=y.pts,M=0;for(;M<w.length-2&&w[M+1].s<S;)M++;let b=w[M],E=w[M+1],R=E.s>b.s?(S-b.s)/(E.s-b.s):0,T=b.x+(E.x-b.x)*R,N=b.z+(E.z-b.z)*R,F=b.tx,I=b.tz;e.beginPath(),e.moveTo(T+F*_,N+I*_),e.lineTo(T-F*_*.8-I*_*.7,N-I*_*.8+F*_*.7),e.lineTo(T-F*_*.35,N-I*_*.35),e.lineTo(T-F*_*.8+I*_*.7,N-I*_*.8-F*_*.7),e.closePath(),e.fill()}}if(l.route&&l.route.length>1){let x=()=>{e.beginPath(),l.route.forEach((_,y)=>y?e.lineTo(_.x,_.z):e.moveTo(_.x,_.z))};e.strokeStyle="#3b0d6b",e.lineWidth=Math.max(7/s,9),x(),e.stroke(),e.strokeStyle="#b06cff",e.lineWidth=Math.max(4.5/s,6),x(),e.stroke()}e.restore();let m=(x,_)=>{let y=(x-r)*s,S=(_-a)*s,w=Math.cos(o),M=Math.sin(o);return{x:t/2+y*w-S*M,y:i/2+y*M+S*w}};if(l.labels){e.font="italic 600 11px system-ui, sans-serif",e.fillStyle="rgba(20,40,60,0.85)";for(let x of jt().places.labels){if(x.k!=="beach"&&x.k!=="park"&&x.k!=="viewpoint")continue;let _=m(x.p[0],x.p[1]);_.x<0||_.y<0||_.x>t||_.y>i||e.fillText(x.n,_.x+4,_.y)}}let g=[...oi.map(x=>({x:x.pos.x,z:x.pos.z,color:"#f2b705",label:x.name,kind:"landmark"})),...qi.map(x=>({x:x.pos.x,z:x.pos.z,color:"#2bb3c0",label:x.name,kind:"poi"})),...n];e.font="600 12px system-ui, sans-serif";for(let x of g){let _=m(x.x,x.z);if(_.x<-20||_.y<-20||_.x>t+20||_.y>i+20)continue;if(x.kind==="player"){e.save(),e.translate(_.x,_.y),e.rotate(o-(x.yaw??0)+Math.PI),e.fillStyle="#ffffff",e.strokeStyle="#0b1724",e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore();continue}if(x.kind==="car"){e.fillStyle=x.color,e.fillRect(_.x-2,_.y-2,4,4);continue}let y=x.kind==="waypoint"||x.kind==="mission"?7:5;if(e.beginPath(),e.arc(_.x,_.y,y,0,Math.PI*2),e.fillStyle=x.done?"#3fb950":x.color,e.fill(),e.lineWidth=2,e.strokeStyle="#0b1724",e.stroke(),l.labels&&x.label){e.fillStyle="rgba(8,16,26,0.75)";let S=e.measureText(x.label).width;e.fillRect(_.x+8,_.y-9,S+8,18),e.fillStyle="#fff",e.fillText(x.label,_.x+12,_.y+4)}}return m}stroke(e,t){e.beginPath();let i=t.pts;e.moveTo(i[0].x,i[0].z);for(let r=1;r<i.length;r++)e.lineTo(i[r].x,i[r].z);e.stroke()}},xo=e=>!!e.def.roundabout||/^rotunda\b/i.test(e.def.name)||e.def.oneway&&e.a===e.b,vd={via:1.6,avenida:1.3,rua:1,servico:.4,terra:.2,pedonal:1,ferrovia:0},Jg=class{constructor(){D(this,"a",[])}get size(){return this.a.length}push(e,t){let i=this.a;i.push([e,t]);let r=i.length-1;for(;r>0;){let a=r-1>>1;if(i[a][0]<=i[r][0])break;[i[a],i[r]]=[i[r],i[a]],r=a}}pop(){let e=this.a,t=e[0],i=e.pop();if(e.length){e[0]=i;let r=0;for(;;){let a=2*r+1,s=a+1,o=r;if(a<e.length&&e[a][0]<e[o][0]&&(o=a),s<e.length&&e[s][0]<e[o][0]&&(o=s),o===r)break;[e[o],e[r]]=[e[r],e[o]],r=o}}return t}},Qg=class{constructor(e){D(this,"net");D(this,"ids",new Map);D(this,"pos",[]);D(this,"adj",{carro:[],pe:[]});D(this,"splits",new Map);D(this,"reachTo",{carro:new Set,pe:new Set});D(this,"reachFrom",{carro:new Set,pe:new Set});D(this,"strict",{carro:new Set,pe:new Set});this.net=e;let t=a=>{let s=this.pos.length;return this.pos.push({x:a.x,z:a.z}),this.adj.carro.push([]),this.adj.pe.push([]),s},i=(a,s)=>{let o=this.ids.get(a);return o===void 0&&(o=t(s),this.ids.set(a,o)),o},r=e.roads.filter(a=>a.def.kind!=="ferrovia"&&a.pts.length>=2&&a.length>.5);for(let a of r)this.splits.set(a,[{s:0,id:i(a.a,a.pts[0])},{s:a.length,id:i(a.b,a.pts[a.pts.length-1])}]);for(let a of r)for(let s of[0,1]){let o=s?a.pts[a.pts.length-1]:a.pts[0],n=e.nearest(o.x,o.z,1,!0,h=>h!==a&&this.splits.has(h)&&(h.drivable===a.drivable||!h.drivable||!a.drivable));if(!n||n.d+n.road.halfW>Math.max(2,n.road.halfW+.5)||n.s<1||n.s>n.road.length-1)continue;let l=this.ids.get(s?a.b:a.a),d=this.splits.get(n.road);d.some(h=>h.id===l)||d.push({s:n.s,id:l})}for(let a of r){let s=this.splits.get(a);s.sort((o,n)=>o.s-n.s);for(let o=0;o+1<s.length;o++){let n=s[o],l=s[o+1];if(n.id===l.id||l.s-n.s<.01)continue;let d=l.s-n.s;if(a.drivable){let h=d/vd[a.def.kind];this.adj.carro[n.id].push({to:l.id,road:a,s0:n.s,s1:l.s,cost:h}),a.def.oneway||this.adj.carro[l.id].push({to:n.id,road:a,s0:l.s,s1:n.s,cost:h})}a.def.kind!=="via"&&(this.adj.pe[n.id].push({to:l.id,road:a,s0:n.s,s1:l.s,cost:d}),this.adj.pe[l.id].push({to:n.id,road:a,s0:l.s,s1:n.s,cost:d}))}}{let a=new Uint16Array(this.pos.length);for(let s=0;s<this.pos.length;s++)for(let o of this.adj.carro[s])a[s]++,a[o.to]++;for(let s=0;s<this.pos.length;s++)for(let o of this.adj.carro[s])a[o.to]>=5&&(o.cost+=25)}this.mainComponent("carro",r.filter(a=>a.drivable)),this.mainComponent("pe",r.filter(a=>a.def.kind!=="via"))}mainComponent(e,t){let i=this.adj[e],r=this.pos.length,a=t.filter(h=>h.def.kind==="avenida"&&h.drivable).sort((h,u)=>u.length-h.length)[0]??t[0],s=this.splits.get(a)[0].id,o=Array.from({length:r},()=>[]);for(let h=0;h<r;h++)for(let u of i[h])o[u.to].push(h);let n=h=>{let u=new Uint8Array(r),p=[s];for(u[s]=1;p.length;){let c=p.pop();for(let f of h(c))u[f]||(u[f]=1,p.push(f))}return u},l=n(h=>i[h].map(u=>u.to)),d=n(h=>o[h]);for(let h of t){let u=this.splits.get(h);u.some(p=>l[p.id])&&this.reachTo[e].add(h),u.some(p=>d[p.id])&&this.reachFrom[e].add(h),u.every(p=>l[p.id]&&d[p.id])&&this.strict[e].add(h)}}snap(e,t,i,r,a){let s=a===0?null:a===2?this.strict[i]:r==="to"?this.reachTo[i]:this.reachFrom[i],o=u=>(i==="carro"?u.drivable:u.def.kind!=="via")&&this.splits.has(u)&&(!s||s.size===0||s.has(u)),n=this.net.nearest(e,t,60,!0,o),l=n?{road:n.road,s:n.s}:(()=>{let u=this.net.nearestAny(e,t,!0,o);return{road:u.road,s:u.road.pts[u.seg].s}})(),d=this.splits.get(l.road),h=0;for(;h<d.length-2&&d[h+1].s<l.s;)h++;return{...l,lo:d[h],hi:d[h+1]}}slice(e,t,i){let r=[],a=s=>{let o=e.pts,n=0;for(;n<o.length-2&&o[n+1].s<s;)n++;let l=o[n],d=o[n+1],h=d.s>l.s?Math.min(1,Math.max(0,(s-l.s)/(d.s-l.s))):0;return{x:l.x+(d.x-l.x)*h,z:l.z+(d.z-l.z)*h}};if(r.push(a(t)),i>=t)for(let s of e.pts)s.s>t&&s.s<i&&r.push({x:s.x,z:s.z});else for(let s=e.pts.length-1;s>=0;s--){let o=e.pts[s];o.s<t&&o.s>i&&r.push({x:o.x,z:o.z})}return r.push(a(i)),r}find(e,t,i){let r=this.findOnce(e,t,i,0)??this.findOnce(e,t,i,1)??this.findOnce(e,t,i,2);if(r&&i==="carro"&&r.pts.length>2){let a=r.pts[r.pts.length-2],s=Math.hypot(a.x-t.x,a.z-t.z);if(s>40){let o=this.findOnce(a,t,"pe",0)??this.findOnce(a,t,"pe",2);o&&o.length<(s>150?s*4:s*2.5+30)&&(r=this.join(r,o))}}return r}join(e,t){let i=[...e.pts.slice(0,-1),...t.pts.slice(1)],r=[0];for(let s=1;s<i.length;s++)r.push(r[s-1]+Math.hypot(i[s].x-i[s-1].x,i[s].z-i[s-1].z));let a=r[e.pts.length-2]??e.length;return{pts:i,cum:r,length:r[r.length-1],steps:[...e.steps,...t.steps.map(s=>({...s,at:s.at+a}))],pieces:[...e.pieces,...t.pieces]}}findOnce(e,t,i,r){var g;let a=this.snap(e.x,e.z,i,"from",r),s=this.snap(t.x,t.z,i,"to",r),o=this.adj[i],n=x=>i==="carro"?vd[x.def.kind]:1,l=x=>i==="carro"&&x.def.oneway,d=[];if(a.road===s.road&&a.lo===s.lo&&(!l(a.road)||s.s>=a.s))d.push({road:a.road,s0:a.s,s1:s.s});else{let x=this.pos.length,_=x,y=x+1,S=new Float64Array(x+2).fill(1/0),w=new Int32Array(x+2).fill(-1),M=Array(x+2).fill(null),b=F=>{let I=F<x?this.pos[F]:t;return Math.hypot(I.x-t.x,I.z-t.z)/1.6},E=new Jg,R=(F,I)=>{S[F]+I.cost<S[I.to]&&(S[I.to]=S[F]+I.cost,w[I.to]=F,M[I.to]=I,E.push(S[I.to]+b(I.to),I.to))};S[_]=0,R(_,{to:a.hi.id,road:a.road,s0:a.s,s1:a.hi.s,cost:(a.hi.s-a.s)/n(a.road)}),l(a.road)||R(_,{to:a.lo.id,road:a.road,s0:a.s,s1:a.lo.s,cost:(a.s-a.lo.s)/n(a.road)});let T=new Map;for(T.set(s.lo.id,{to:y,road:s.road,s0:s.lo.s,s1:s.s,cost:(s.s-s.lo.s)/n(s.road)}),l(s.road)||T.set(s.hi.id,{to:y,road:s.road,s0:s.hi.s,s1:s.s,cost:(s.hi.s-s.s)/n(s.road)});E.size;){let[,F]=E.pop();if(F===y)break;if(F>=x)continue;let I=T.get(F);I&&R(F,I);for(let U of o[F])R(F,U)}if(S[y]===1/0)return null;let N=[];for(let F=y;F!==_&&F>=0;F=w[F]){let I=M[F];I&&N.push(I)}N.reverse(),d=N.map(F=>({road:F.road,s0:F.s0,s1:F.s1,to:F.to<x?F.to:void 0}))}let h=[{x:e.x,z:e.z}],u=[];for(let x of d)if(!(Math.abs(x.s1-x.s0)<.01&&d.length>1)){u.length&&u[u.length-1].road===x.road||u.push({idx:h.length,road:x.road,rbPieces:0}),xo(x.road)&&x.to!==void 0&&((g=this.adj.carro[x.to])!=null&&g.some(_=>!xo(_.road)))&&u[u.length-1].rbPieces++;for(let _ of this.slice(x.road,x.s0,x.s1)){let y=h[h.length-1];Math.hypot(_.x-y.x,_.z-y.z)>.3&&h.push(_)}}h.push({x:t.x,z:t.z});let p=[0];for(let x=1;x<h.length;x++)p.push(p[x-1]+Math.hypot(h[x].x-h[x-1].x,h[x].z-h[x-1].z));let c=[],f=(x,_)=>{let y=x,S=_?p[x]-15:p[x]+15;if(_)for(;y>0&&p[y]>S;)y--;else for(;y<h.length-1&&p[y]<S;)y++;let w=_?h[y]:h[x],M=_?h[x]:h[y],b=Math.hypot(M.x-w.x,M.z-w.z)||1;return{x:(M.x-w.x)/b,z:(M.z-w.z)/b}},v=0,m=-1;for(let x=1;x<u.length;x++){let _=u[x].idx;if(_<=0||_>=h.length-1)continue;if(xo(u[x].road)){m<0&&(m=p[_]),v+=u[x].rbPieces;continue}if(m>=0){c.push({name:u[x].road.def.name,at:m,turn:"rotunda",exit:Math.max(1,v)}),m=-1,v=0;continue}let y=f(_,!0),S=f(_,!1),w=y.x*S.z-y.z*S.x,M=y.x*S.x+y.z*S.z,b=Math.atan2(w,M)*180/Math.PI,E=u[x].road.def.name&&u[x].road.def.name===u[x-1].road.def.name,R=Math.abs(b);if(R<25||E&&R<60)continue;let T=b>0,N=R>150?"retorno":R<50?T?"ligeiramente \xE0 direita":"ligeiramente \xE0 esquerda":T?"direita":"esquerda";c.push({name:u[x].road.def.name,at:p[_],turn:N})}return{pts:h,cum:p,length:p[p.length-1],steps:c,pieces:d}}};function ev(e,t,i=0){let r={along:0,off:1/0,idx:0},a=Math.max(0,i-20),s=Math.min(e.pts.length-1,i+400);for(let o=a;o<s;o++){let n=e.pts[o],l=e.pts[o+1],d=l.x-n.x,h=l.z-n.z,u=d*d+h*h||1,p=Math.max(0,Math.min(1,((t.x-n.x)*d+(t.z-n.z)*h)/u)),c=Math.hypot(n.x+d*p-t.x,n.z+h*p-t.z);c<r.off&&(r={along:e.cum[o]+Math.sqrt(u)*p,off:c,idx:o})}return r}var Va="fow-save-v3",Zs="fow-settings-v2";function xd(e=[]){try{for(let t=localStorage.length-1;t>=0;t--){let i=localStorage.key(t);i&&i.startsWith("fow-")&&!e.includes(i)&&localStorage.removeItem(i)}}catch{}}xd([Va,Zs]);var _d=6e4,yd=new class{constructor(e,t){D(this,"canvas");D(this,"uiRoot");D(this,"lastHudT",-1);D(this,"gpsFail",null);D(this,"engineHintT",-10);D(this,"renderer");D(this,"scene",new dl);D(this,"camera",new ni(62,1,.2,9e3));D(this,"composer",null);D(this,"input",new b0);D(this,"loop",new S0(1/60,5));D(this,"net");D(this,"layout");D(this,"colliders",new Y0);D(this,"manifest");D(this,"loader");D(this,"terrain");D(this,"M");D(this,"sky");D(this,"ocean");D(this,"rain",new Lg(6e3));D(this,"rig",new Dg(this.camera));D(this,"player",new Fg({...ud(ui(12)),hair:3810836,hairStyle:"curto",build:0,glasses:!1,sleeves:"curtas",legs:"calcas",shirt:2781147,pants:1976635,shoes:15921906,skin:15384730,height:1}));D(this,"cars",[]);D(this,"driving",null);D(this,"traffic");D(this,"peds");D(this,"marks");D(this,"interior");D(this,"inInterior",!1);D(this,"audio",new Yg);D(this,"wallet",new gd(1500));D(this,"ui");D(this,"map");D(this,"settings");D(this,"q");D(this,"discovered",new Set);D(this,"photographed",new Set);D(this,"delivery",null);D(this,"waypoint",null);D(this,"router");D(this,"gps",null);D(this,"mapView",{x:0,z:0,scale:.35});D(this,"time",0);D(this,"paused",!0);D(this,"transition",null);D(this,"streetLights",[]);D(this,"lampOf",[]);D(this,"frameTimes",[]);D(this,"lastFrame",performance.now());D(this,"fps",0);D(this,"bloom",null);D(this,"lastMinimap",0);D(this,"interactCooldown",0);D(this,"contextLost",!1);D(this,"netFail",0);D(this,"netDelay",0);D(this,"hornHeld",!1);D(this,"started",!1);D(this,"spawnPoint",{x:0,z:0});D(this,"debugCam",null);D(this,"photoMode",!1);D(this,"lastPlace","");D(this,"spawnInfo",{px:0,pz:0,yaw:0,cx:0,cz:0,cyaw:0});D(this,"buildGate",Promise.resolve());D(this,"alpha",1);D(this,"playerPrev",{x:0,y:0,z:0,yaw:0,ok:!1});D(this,"dynScale",1);D(this,"dynT",0);D(this,"dynAcc",0);D(this,"dynN",0);this.canvas=e,this.uiRoot=t;let i=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,r=this.loadSettings(),a=Ig(i,navigator.deviceMemory);this.settings=r??{...vo,quality:a},r&&!r.qualityManual&&Ys.indexOf(r.quality)>Ys.indexOf(a)&&(this.settings.quality=a),r&&!/"dynResV2"/.test(localStorage.getItem(Zs)??"")&&(this.settings.dynRes=!1,this.settings.dynResV2=!0);let s=new URLSearchParams(location.search),o=s.get("qualidade");o&&o in vr&&(this.settings.quality=o),this.netFail=Number(s.get("falha")??0),this.netDelay=Number(s.get("lento")??0),this.q=vr[this.settings.quality],this.ui=new $g(t,this.uiHandlers(),this.input,this.settings,i)}async boot(){let e=async(s,o)=>{this.ui.showLoading(s,o),await new Promise(n=>setTimeout(n,0))};await e(.02,"A verificar WebGL2\u2026");let t=this.canvas.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})||this.canvas.getContext("webgl2",{antialias:!1,powerPreference:"default"})||this.canvas.getContext("webgl2",{antialias:!1,powerPreference:"low-power"});if(!t){this.ui.showError("Este computador ou navegador n\xE3o tem os gr\xE1ficos 3D (WebGL 2) ativos.");return}this.renderer=new p0({canvas:this.canvas,context:t,antialias:!0}),this.renderer.toneMapping=7,this.renderer.toneMappingExposure=.52,this.renderer.outputColorSpace=kt,this.renderer.shadowMap.type=1,this.canvas.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.contextLost=!0,this.ui.toast("Contexto gr\xE1fico perdido \u2014 a recuperar\u2026","err")}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.onContextRestored()}),this.scene.fog=new bc(11453658,900,16e3),this.scene.add(this.camera),await e(.04,"A descarregar dados reais da Figueira (relevo, edif\xEDcios, estradas)\u2026");try{let s=await z0(D0("./world/",{fail:this.netFail*.3,delay:this.netDelay}),(o,n)=>{this.ui.showLoading(.04+o*.08,`A descarregar dados reais: ${n}\u2026`)});I0(s),A0(s.places)}catch(s){console.error(s),this.ui.showError("N\xE3o foi poss\xEDvel carregar os dados do mapa. Verifique a liga\xE7\xE3o e recarregue a p\xE1gina.");return}await e(.13,"A tra\xE7ar 7300 estradas reais e pontes\u2026"),this.net=new F0,this.router=new Qg(this.net);{let s=oi.find(n=>n.id==="relogio"),o=s&&this.net.nearest(s.pos.x,s.pos.z,60,!1,n=>n.cars&&n.def.promenade);if(s&&o){let n=o.road.sidewalk+9-4.5,l=o.road.pts[o.seg],d=o.road.pts[Math.min(o.seg+1,o.road.pts.length-1)],h=l.x+(d.x-l.x)*o.t,u=l.z+(d.z-l.z)*o.t,p=h-s.pos.x,c=u-s.pos.z,f=Math.hypot(p,c);if(o.d>n&&f>1){let v=(o.d-n)/f;s.pos={x:s.pos.x+p*v,z:s.pos.z+c*v}}}}await e(.2,"A colocar 18 000 edif\xEDcios reais\u2026"),this.layout=X0(this.net);for(let s of this.layout.buildings)this.colliders.add({kind:"poly",x:s.x,z:s.z,r:Math.hypot(s.w,s.d)/2+3,pts:s.poly,y0:s.baseY-3,y1:s.topY+2});for(let s of this.layout.trees)this.colliders.add({kind:"circle",x:s.x,z:s.z,r:s.kind==="palm"?.3:.35,y0:-50,y1:400});for(let s of this.layout.lamps)this.colliders.add({kind:"circle",x:s.x,z:s.z,r:.15,y0:-50,y1:400});for(let s of this.layout.benches)this.colliders.add({kind:"box",x:s.x,z:s.z,hx:.85,hz:.25,angle:s.angle,y0:-50,y1:400});this.chooseSpawn(),await e(.3,"A validar manifesto de setores\u2026"),this.manifest=ag(this.layout.sectors);let i=sg(this.manifest);i.length&&console.warn("Manifesto com erros",i),await e(.36,"A gerar texturas (fachadas, azulejos, cal\xE7ada)\u2026"),this.M=Rg(),await e(.46,"A preparar c\xE9u e oceano\u2026"),this.sky=new Cg(this.scene,this.renderer),this.ocean=new nd(Pg(16),this.q.oceanSegments),this.scene.add(this.ocean.mesh,this.rain.mesh),await e(.56,"A modelar terreno\u2026"),this.terrain=new wg(this.net,this.M.terrain),this.scene.add(this.terrain.group),this.terrain.buildAllNear(mr.pos.x,mr.pos.z,this.q.terrainLodBias),await e(.7,"A construir estradas, ponte e marcos\u2026"),this.marks=Tg(this.net,this.M,this.colliders,this.layout.buildings),this.scene.add(this.marks.group),this.interior=Eg(this.M,this.colliders,qi.find(s=>s.kind==="cafe").pos),this.scene.add(this.interior.group),this.traffic=new qg(this.net,this.marks.trafficLights),this.peds=new jg(this.net),this.scene.add(this.traffic.group,this.peds.group),this.map=new Kg(this.net,this.layout.buildings),await e(.78,"A carregar a primeira zona\u2026"),this.loader=new ng(this.manifest,(s,o)=>this.loadSector(s.id,o),(s,o)=>{this.scene.remove(o.group),o.dispose(),this.colliders.removeOwner(`veg:${s}`)},{concurrency:2,maxAttempts:5,radius:this.q.sectorRadius,hysteresis:300,now:()=>performance.now()}),this.loader.update(mr.pos.x,mr.pos.z);let r=performance.now();for(;performance.now()-r<2e4;){let s=this.loader.stats,o=Math.max(1,s.loaded+s.loading+s.queued);if(await e(.78+.2*(s.loaded/o),`A carregar a primeira zona\u2026 ${s.loaded}/${o} setores`),s.loading===0&&s.queued===0)break;await new Promise(n=>setTimeout(n,30))}let a=this.spawnInfo;this.spawnPoint={x:a.px,z:a.pz},this.player.pos.set(a.px,this.net.surface(a.px,a.pz),a.pz),this.player.yaw=a.yaw,this.scene.add(this.player.model.root),this.spawnCar("lince",a.cx,a.cz,a.cyaw,!0),this.rig.yaw=this.player.yaw;for(let s=0;s<12;s++){let o=new nh(16766880,0,26,1.6);o.visible=!1,this.scene.add(o),this.streetLights.push(o)}w0(this.input,this.canvas,{sensitivity:()=>this.settings.sensitivity,invertY:()=>this.settings.invertY,onAnyGesture:()=>this.audio.unlock()}),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{this.audio.setVisible(!document.hidden),document.hidden&&this.ui.state==="playing"&&this.ui.showPause()}),window.addEventListener("pagehide",()=>this.audio.setVisible(!1)),this.uiRoot.addEventListener("pointerdown",()=>this.audio.unlock(),{capture:!0}),this.applyQuality(!0),this.resize();try{this.renderer.compile(this.scene,this.camera)}catch{}this.loader.opts.concurrency=1,await e(1,"Pronto."),this.ui.showMenu(),this.started=!0,this.renderer.setAnimationLoop(()=>this.frame()),window.__game=this}chooseSpawn(){let e=oi.find(l=>l.id==="relogio").pos,t=this.net.nearestAny(e.x,e.z,!1,l=>l.cars).road,i=1,r=1/0;for(let l of this.net.roads)if(l.def.promenade&&l.cars)for(let d=0;d<l.pts.length;d++){let h=Math.hypot(l.pts[d].x-e.x,l.pts[d].z-e.z);h<r&&(r=h,t=l,i=d)}r>400&&(i=this.net.nearestAny(e.x,e.z,!1,l=>l===t).seg),i=Math.max(1,Math.min(t.pts.length-2,i+5));let a=t.pts[i],s=t.def.promSide||-1,o=t.halfW+t.sidewalk+4,n=t.pts[Math.min(t.pts.length-1,i+3)];this.spawnInfo={px:a.x-a.tz*s*o,pz:a.z+a.tx*s*o,yaw:Math.atan2(a.tx,a.tz),cx:n.x-n.tz*s*(t.halfW-1.3),cz:n.z+n.tx*s*(t.halfW-1.3),cyaw:Math.atan2(n.tx,n.tz)},mr.pos={x:this.spawnInfo.px,z:this.spawnInfo.pz}}loadSector(e,t){let i=this.buildGate.then(()=>new Promise(r=>requestAnimationFrame(()=>r())));return this.buildGate=i.catch(()=>{}),new Promise((r,a)=>{let s=()=>{if(t.cancelled)a(Error("cancelado"));else if(this.netFail>0&&Math.random()<this.netFail)a(Error("falha simulada"));else try{let o=Mg(this.layout.sectors.get(e),this.M,this.net,{treeDensity:this.q.treeDensity,detail:this.q.detail});this.scene.add(o.group),this.colliders.removeOwner(`veg:${e}`);for(let n of o.veg)n.kind!=="bush"&&this.colliders.add({kind:"circle",x:n.x,z:n.z,r:.35,y0:-50,y1:400},`veg:${e}`);r(o)}catch(o){a(o)}};setTimeout(()=>{i.then(s)},this.netDelay+1)})}spawnCar(e,t,i,r,a=!1){let s=Mr(e),o=new fd(s,s.colors[0],`${s.id.slice(0,2).toUpperCase()}-26-FZ`),n=new md(s);n.place(t,i,r,this.net.surface(t,i)),n.automatic=this.settings.autoGearbox;let l={def:()=>s,id:e,model:o,phys:n,lights:!1,engine:!0,indL:!1,indR:!1,hazard:!1,free:a||!!s.free,waterTime:0};return this.scene.add(o.root),this.cars.push(l),o.update(n,0,0,{lights:!1,indL:!1,indR:!1,hazard:!1,dash:!1}),l}removeCar(e){this.driving!==e&&(this.scene.remove(e.model.root),e.model.dispose(),this.cars=this.cars.filter(t=>t!==e))}frame(){let e=performance.now(),t=Math.min(.1,(e-this.lastFrame)/1e3);if(this.lastFrame=e,this.frameTimes.push(t*1e3),this.frameTimes.length>240&&this.frameTimes.shift(),this.fps=this.fps*.95+1/Math.max(t,1e-4)*.05,this.contextLost)return;let i=this.ui.state==="playing";this.paused=!i,this.handleGlobalKeys();let r=!1;i&&(this.adaptResolution(t),this.alpha=this.loop.advance(t,a=>{this.savePrev(),this.tick(a),r=!0}).alpha),this.time+=t,Ot.uTime.value=this.time,this.updateWorld(t,i),this.render(),(r||!i)&&this.input.clearEdges()}handleGlobalKeys(){let e=this.ui.state;this.input.consume("pause")&&(this.audio.click(),e==="playing"?this.ui.showPause():(e==="paused"||e==="map"||e==="catalog")&&this.resume()),this.input.consume("map")&&(e==="playing"?this.openMap():e==="map"&&this.resume()),this.input.consume("help")&&e==="playing"&&this.ui.showPause()}savePrev(){for(let t of this.cars)t.prev={x:t.phys.x,y:t.phys.y,z:t.phys.z,yaw:t.phys.yaw};let e=this.player.pos;this.playerPrev={x:e.x,y:e.y,z:e.z,yaw:this.player.yaw,ok:!0}}applyInterpolation(){let e=this.paused?1:this.alpha;for(let r of this.cars){let a=r.prev;!a||Math.hypot(r.phys.x-a.x,r.phys.z-a.z)>5||(r.model.root.position.set(a.x+(r.phys.x-a.x)*e,a.y+(r.phys.y-a.y)*e,a.z+(r.phys.z-a.z)*e),r.model.root.rotation.y=a.yaw+pr(r.phys.yaw-a.yaw)*e)}let t=this.playerPrev,i=this.player.pos;t.ok&&Math.hypot(i.x-t.x,i.z-t.z)<3&&(this.player.model.root.position.set(t.x+(i.x-t.x)*e,t.y+(i.y-t.y)*e,t.z+(i.z-t.z)*e),this.player.model.root.rotation.y=t.yaw+pr(this.player.yaw-t.yaw)*e)}tick(e){var r;if(this.interactCooldown=Math.max(0,this.interactCooldown-e),this.transition){let a=this.transition;a.t+=e,this.ui.fade.style.opacity=String(Math.sin(Math.min(1,a.t/a.dur)*Math.PI)),!a.fired&&a.t>=a.dur/2&&(a.fired=!0,a.mid()),a.t>=a.dur&&(this.ui.fade.style.opacity="0",this.transition=null,(r=a.done)==null||r.call(a)),this.driving&&this.driving.phys.step(e,{throttle:0,brake:1,steer:0,handbrake:!0},{surface:(s,o,n)=>this.net.surface(s,o,n),colliders:this.colliders});return}let t=this.input;t.consume("camera")&&(this.rig.cycle(!!this.driving),this.audio.click()),t.consume("photo")&&this.takePhoto();let i=(a,s,o)=>this.inInterior?this.interior.floorY:this.net.surface(a,s,o);if(this.driving){let a=this.driving;t.consume("lights")&&(a.lights=!a.lights,this.audio.click()),t.consume("engine")&&(a.engine=!a.engine,this.audio.click(),this.ui.toast(a.engine?"Motor ligado.":"Motor desligado. Carregue em I (ou no bot\xE3o Motor) para voltar a ligar.")),t.consume("indL")&&(a.indL=!a.indL,a.indR=!1),t.consume("indR")&&(a.indR=!a.indR,a.indL=!1),t.consume("hazard")&&(a.hazard=!a.hazard),t.consume("gearbox")&&(a.phys.automatic=!a.phys.automatic,a.phys.automatic&&a.phys.gear===0&&(a.phys.gear=1),this.ui.toast(`Caixa ${a.phys.automatic?"autom\xE1tica":"manual"}`)),t.consume("gearUp")&&a.phys.shift(1),t.consume("gearDown")&&a.phys.shift(-1);let s=t.axisY(),o=Math.max(+!!t.isHeld("throttle"),s>0?s:0);a.engine||(o>.2&&this.time-this.engineHintT>4&&(this.engineHintT=this.time,this.ui.toast("O motor est\xE1 desligado: carregue em I ou no bot\xE3o Motor.")),o=0);let n=Math.max(+!!t.isHeld("brake"),s<0?-s:0);a.phys.step(e,{throttle:o,brake:n,steer:t.axisX(),handbrake:t.isHeld("jump")},{surface:i,colliders:this.colliders}),this.collideWithTraffic(a),a.phys.impact>3&&this.audio.thud(a.phys.impact),a.phys.impact>2.5&&this.dentCar(a.model,a.phys,a.phys.hitX,a.phys.hitZ,a.phys.hitNx,a.phys.hitNz,a.phys.impact),a.phys.inWater?(a.waterTime+=e,a.waterTime>2&&this.recoverVehicle(a)):a.waterTime=0,this.player.pos.set(a.phys.x,a.phys.y,a.phys.z),t.consume("interact")&&this.interactCooldown===0&&this.exitVehicle(),this.hornHeld=t.isHeld("horn")}else{this.hornHeld=!1,this.player.step(e,t.axisX(),t.axisY(),this.rig.yaw,t.isHeld("sprint"),t.consume("jump"),i,this.colliders,!this.inInterior);for(let a of this.carObstacles(null)){let s=Math.sin(a.yaw),o=Math.cos(a.yaw),n=this.player.pos.x-a.x,l=this.player.pos.z-a.z,d=n*s+l*o,h=n*o-l*s,u=a.w/2+.3-Math.abs(h),p=a.len/2+.3-Math.abs(d);if(u>0&&p>0)if(u<p){let c=Math.sign(h)*u;this.player.pos.x+=o*c,this.player.pos.z-=s*c}else{let c=Math.sign(d)*p;this.player.pos.x+=s*c,this.player.pos.z+=o*c}}t.consume("interact")&&this.interactCooldown===0&&this.interact()}this.checkDiscovery(),this.checkDelivery();for(let a of this.wallet.tick()){let s=Mr(a).name;this.ui.toast(`Aluguer terminado: ${s}. Devolva o ve\xEDculo ao sair.`,"err");let o=this.cars.find(n=>n.id===a&&n!==this.driving);o&&this.removeCar(o)}}carObstacles(e){let t=this.traffic.obstacleList();for(let i of this.cars)i!==e&&t.push({x:i.phys.x,z:i.phys.z,yaw:i.phys.yaw,len:i.phys.def.length,w:i.phys.def.width,model:i.model,phys:i.phys});return t}collideWithTraffic(e){let t=e.phys;for(let i of this.carObstacles(e)){let r=Zg(t.x,t.z,t.yaw,t.def.length/2,t.def.width/2,i.x,i.z,i.yaw,i.len/2,i.w/2);if(r){t.x+=r.x,t.z+=r.z;let a=Math.hypot(r.x,r.z)||1,s=r.x/a,o=r.z/a,n=Math.sin(t.yaw),l=Math.cos(t.yaw),d=(n*s+l*o)*t.vF;if(d<0){if(-d>2&&this.audio.thud(-d),-d>2.5){let u=t.x-s*(Math.abs(n*s+l*o)*t.def.length/2+Math.abs(l*s-n*o)*t.def.width/2),p=t.z-o*(Math.abs(n*s+l*o)*t.def.length/2+Math.abs(l*s-n*o)*t.def.width/2);this.dentCar(e.model,t,u,p,s,o,-d),i.model&&i.phys&&this.dentCar(i.model,i.phys,u,p,-s,-o,-d*.8)}let h=Math.abs(n*s+l*o);t.vF=h>.7?0:t.vF*(1-h)}}}}dentCar(e,t,i,r,a,s,o){let n=Math.min(.34,(o-2)*.04);e.root.position.set(t.x,t.y,t.z),e.root.rotation.set(0,t.yaw,0),e.dent(i,t.y+t.def.wheelR+.3,r,a,s,n)}recoverVehicle(e){let t=this.net.nearestAny(e.phys.x,e.phys.z),i=t.road.pts[t.seg];e.phys.place(i.x,i.z,Math.atan2(i.tx,i.tz),i.y),this.ui.toast("Ve\xEDculo recuperado para a estrada mais pr\xF3xima."),e.waterTime=0}nearestCar(){let e=null;for(let t of this.cars){let i=this.localToWorld(t,t.model.anchors.doorOut),r=Math.min(Math.hypot(i.x-this.player.pos.x,i.z-this.player.pos.z),Math.hypot(t.phys.x-this.player.pos.x,t.phys.z-this.player.pos.z)-t.def().length/2);r<3.2&&(!e||r<e.d)&&(e={car:t,d:r})}return e}localToWorld(e,t,i=new O){return e.model.root.updateMatrixWorld(),i.copy(t).applyMatrix4(e.model.root.matrixWorld)}nearestPoi(){for(let e of qi)if(Math.hypot(e.pos.x-this.player.pos.x,e.pos.z-this.player.pos.z)<9)return e;return null}interactionPrompt(){if(this.transition)return null;if(this.inInterior)return this.player.pos.distanceTo(this.interior.counter)<2.2?'<span class="kbd">E</span> Pedir um caf\xE9 (1,20 \u20AC)':this.player.pos.distanceTo(this.interior.exit)<2?'<span class="kbd">E</span> Sair do caf\xE9':null;if(this.driving)return this.driving.phys.speedKmh<6?'<span class="kbd">E</span> Sair do ve\xEDculo':null;let e=this.nearestCar();if(e)return this.wallet.canUse(e.car.id,e.car.free)?`<span class="kbd">E</span> Entrar \u2014 ${e.car.def().name}`:`${e.car.def().name} trancado \u2014 alugue ou compre no Stand Atl\xE2ntico`;let t=this.nearestPoi();return t?`<span class="kbd">E</span> ${t.kind==="cafe"?"Entrar no":"Abrir"} ${t.name}`:null}interact(){if(this.inInterior){if(this.player.pos.distanceTo(this.interior.counter)<2.2){let i=this.wallet.pay(1.2,"Caf\xE9 (bica)");this.ui.toast(i.ok?"Bica servida. Bom proveito! (-1,20 \u20AC)":i.error,i.ok?"ok":"err")}else this.player.pos.distanceTo(this.interior.exit)<2&&this.leaveInterior();return}let e=this.nearestCar();if(e){if(!this.wallet.canUse(e.car.id,e.car.free)){this.ui.toast("Ve\xEDculo trancado. Alugue-o ou compre-o no Stand Atl\xE2ntico.","err");return}this.enterVehicle(e.car);return}let t=this.nearestPoi();t&&(this.interactCooldown=.4,t.kind==="cafe"?this.enterInterior():t.kind==="stand"?this.ui.showCatalog():t.kind==="entregas"&&this.openDeliveries())}enterVehicle(e){this.interactCooldown=1.2,e.model.doorTarget=1,this.audio.door(),this.transition={t:0,dur:.9,fired:!1,mid:()=>{this.driving=e,this.player.visible=!1,e.model.addHeadlightSpots(),e.phys.automatic=this.settings.autoGearbox||e.phys.automatic,this.rig.ensureValid(!0),this.rig.yaw=e.phys.yaw},done:()=>{e.model.doorTarget=0,this.audio.door()}},this.ui.fade.style.opacity="0",this.transition.dur=.9}exitVehicle(){let e=this.driving;if(e.phys.speedKmh>6){this.ui.toast("Abrande para sair do ve\xEDculo.");return}this.interactCooldown=1;let t=[e.model.anchors.doorOut.clone(),e.model.anchors.doorOut.clone().setX(-e.model.anchors.doorOut.x),new O(0,0,-e.def().length/2-1.2)],i=null;for(let a of t){let s=this.localToWorld(e,a),o={x:s.x,z:s.z},n=this.colliders.resolveCircle(o,.4,e.phys.y,1.8);if(!n||n.depth<.15){i=s;break}}if(!i){this.ui.toast("Sem espa\xE7o para sair aqui.","err");return}e.model.doorTarget=1,this.audio.door(),e.phys.vF=0;let r=i;this.driving=null,e.model.removeHeadlightSpots(),this.player.pos.set(r.x,this.net.surface(r.x,r.z),r.z),this.player.vel.set(0,0,0),this.player.visible=!0,this.player.yaw=e.phys.yaw+Math.PI/2,this.rig.ensureValid(!1),setTimeout(()=>{e.model.doorTarget=0,this.audio.door()},700),this.wallet.canUse(e.id,e.free)||setTimeout(()=>this.removeCar(e),1500)}enterInterior(){this.transition={t:0,dur:.8,fired:!1,mid:()=>{this.inInterior=!0,this.interior.group.visible=!0,this.player.pos.set(this.interior.exit.x,this.interior.floorY,this.interior.exit.z-1),this.player.yaw=Math.PI,this.rig.yaw=Math.PI}}}leaveInterior(){let e=qi.find(t=>t.kind==="cafe");this.transition={t:0,dur:.8,fired:!1,mid:()=>{this.inInterior=!1,this.interior.group.visible=!1;let t=e.pos.x+Math.sin(e.heading)*7.5,i=e.pos.z+Math.cos(e.heading)*7.5;this.player.pos.set(t,this.net.surface(t,i),i)}}}openDeliveries(){if(this.delivery){this.ui.dialog("Central de Entregas Foz",`<p>J\xE1 tem uma entrega em curso para <b>${this.delivery.toName}</b>. Recompensa: <b>${Kt(this.delivery.reward)}</b>. Termine-a ou cancele-a antes de aceitar outra.</p>`,[{label:"Cancelar entrega",fn:()=>{this.delivery=null,this.waypoint=null,this.ui.toast("Entrega cancelada."),this.resume()}}]);return}let e=ui(Math.floor(this.time*1e3)),t=oi.filter(u=>u.id!=="estacao"&&u.id!=="ponte"),i=qi.find(u=>u.kind==="entregas").pos,r=t.map(u=>({name:u.name,pos:u.pos})),a=new Set(r.map(u=>u.name)),s=this.net.roads.filter(u=>u.cars&&!u.bridge&&!u.tunnel&&u.def.name&&u.length>60&&!a.has(u.def.name));for(let u=s.length-1;u>0;u--){let p=Math.floor(e()*(u+1));[s[u],s[p]]=[s[p],s[u]]}for(let u of s){if(r.length>=30)break;if(a.has(u.def.name))continue;a.add(u.def.name);let p=u.pts[u.pts.length>>1],c=Math.hypot(p.x-i.x,p.z-i.z);c<250||c>9e3||r.push({name:`${u.def.name}, n.\xBA ${1+Math.floor(e()*180)}`,pos:{x:p.x,z:p.z}})}let o=r.slice(0,30).sort((u,p)=>Math.hypot(u.pos.x-i.x,u.pos.z-i.z)-Math.hypot(p.pos.x-i.x,p.pos.z-i.z)),n=["past\xE9is de Tent\xFAgal","uma caixa de sardinhas","um bolo de anos","livros para a biblioteca","uma prancha de surf","medicamentos da farm\xE1cia","flores para um casamento","p\xE3o quente da padaria","uma bicicleta arranjada","pe\xE7as para um barco","um ramo de flores","queijadas e broas","um computador reparado","sal da Figueira","roupa da lavandaria","uma encomenda fr\xE1gil","vinho da Bairrada","fruta do mercado","um par de t\xE9nis","uma guitarra"],l=o.map((u,p)=>{let c=Math.hypot(u.pos.x-i.x,u.pos.z-i.z);return{dist:c,reward:Math.min(30,Math.round(3+c/1e3*3)),what:n[(p*7+Math.floor(e()*n.length))%n.length]}}),d=`<p>Ol\xE1! Temos <b>${o.length} encomendas</b> \xE0 espera de quem as leve. Escolha uma: o destino fica marcado no mapa a roxo.</p>`,h=o.map((u,p)=>{let{dist:c,reward:f,what:v}=l[p];return{label:`${u.name} \u2014 ${v} \u2014 ${(c/1e3).toFixed(1).replace(".",",")} km \u2014 ${Kt(f)}`,primary:!0,fn:()=>{this.delivery={from:"entregas",to:u.pos,toName:u.name,reward:f,started:this.time,picked:!0,pickup:i},this.waypoint={...u.pos},this.ui.toast(`Entrega aceite: ${v} para ${u.name}. Siga o destino no mapa.`,"ok"),this.resume()}}});h.unshift({label:"Saber mais: como funcionam as entregas",primary:!1,fn:()=>{this.ui.dialog("Como funcionam as entregas",`<p>1. Escolha uma encomenda na lista. Quanto mais longe, mais se ganha.</p>
        <p>2. V\xE1 at\xE9 ao destino a p\xE9, de carro, de mota ou de bicicleta. O ponto roxo no mapa e no minimapa mostra o caminho.</p>
        <p>3. Chegando a menos de 25 m, a entrega fica conclu\xEDda automaticamente.</p>
        <p>4. Paga-se como a um estafeta real: 3 \u20AC mais 3 \u20AC por quil\xF3metro, <b>no m\xE1ximo 30 \u20AC</b>. Se chegar em menos de 3 minutos recebe uma gorjeta de rapidez (at\xE9 ao m\xE1ximo de 30 \u20AC).</p>
        <p>5. S\xF3 pode ter uma entrega de cada vez. Para desistir, volte \xE0 Central e escolha \xABCancelar entrega\xBB.</p>
        <p class="small">Todo o dinheiro \xE9 virtual (euros do jogo). As encomendas e moradas s\xE3o fict\xEDcias, mas as ruas s\xE3o reais.</p>`,[{label:"Ver encomendas",primary:!0,fn:()=>this.openDeliveries()}])}}),this.ui.dialog("Central de Entregas Foz",d,h)}checkDelivery(){let e=this.delivery;if(e&&Math.hypot(this.player.pos.x-e.to.x,this.player.pos.z-e.to.z)<25){let t=this.time-e.started,i=t<180?Math.max(0,Math.min(Math.round(e.reward*.2),30-e.reward)):0;this.wallet.reward(e.reward+i,`Entrega: ${e.toName}`),this.ui.toast(`Entrega conclu\xEDda em ${Math.round(t)} s: +${Kt(e.reward+i)}${i?" (b\xF3nus de rapidez)":""}`,"ok"),this.audio.chime(),this.delivery=null,this.waypoint=null}}checkDiscovery(){for(let e of oi)this.discovered.has(e.id)||Math.hypot(this.player.pos.x-e.pos.x,this.player.pos.z-e.pos.z)<e.radius&&(this.discovered.add(e.id),this.wallet.reward(e.reward,`Descoberta: ${e.name}`,`disc-${e.id}`),this.ui.toast(`Descoberto: <b>${e.name}</b> (+${Kt(e.reward)})<br><span class="small">${e.desc}</span>`,"ok"),this.audio.chime())}takePhoto(){this.photoMode=!0,this.ui.hud.classList.add("hidden"),this.ui.touch.classList.add("hidden"),this.render();try{let t=this.canvas.toDataURL("image/jpeg",.92),i=document.createElement("a");i.href=t,i.download=`figueira-${new Date().toISOString().replace(/[:.]/g,"-")}.jpg`,i.click()}catch{}this.ui.hud.classList.remove("hidden"),this.ui.isTouch&&this.ui.touch.classList.remove("hidden"),this.photoMode=!1;let e=null;for(let t of oi)Math.hypot(this.player.pos.x-t.pos.x,this.player.pos.z-t.pos.z)<Math.max(150,t.radius*2)&&(e=t);e&&!this.photographed.has(e.id)?(this.photographed.add(e.id),this.wallet.reward(10,`Fotografia: ${e.name}`,`foto-${e.id}`),this.ui.toast(`Fotografia de ${e.name}: +${Kt(10)}`,"ok")):this.ui.toast("Fotografia guardada."),this.audio.click()}updateWorld(e,t){var h,u;let i=this.driving?new O(this.driving.phys.x,this.driving.phys.y,this.driving.phys.z):this.player.pos.clone();this.inInterior&&i.set(this.player.pos.x,this.net.surface(this.player.pos.x,this.player.pos.z),this.player.pos.z),this.player.sync(e),this.player.model.root.visible&&this.rig.mode==="primeira"&&!this.driving&&(this.player.model.root.visible=!1);for(let p of this.cars)p.model.update(p.phys,e,this.time,{lights:p.lights,indL:p.indL,indR:p.indR,hazard:p.hazard,dash:p===this.driving&&this.rig.mode==="interior"});kg(!!this.driving&&this.rig.mode==="interior"),this.applyInterpolation();let r=t?this.input.takeLook():{dx:0,dy:0},a=t?this.input.takeWheel():0,s=this.driving,o=s?{pos:s.model.root.position.clone(),yaw:s.model.root.rotation.y,inVehicle:!0,speed:Math.abs(s.phys.vF),height:s.def().height,length:s.def().length,local:(p,c)=>(s.model.body.updateWorldMatrix(!0,!1),c.copy(p).applyMatrix4(s.model.body.matrixWorld)),anchors:s.model.anchors}:{pos:this.player.model.root.position,yaw:this.player.yaw,inVehicle:!1,speed:this.player.speed,height:1.8,length:.5};if(this.ui.state!=="menu"&&this.ui.state!=="loading"){if(this.rig.update(e,o,r,a,(p,c)=>this.inInterior?this.interior.floorY:this.net.surface(p,c,o.pos.y+1.5),this.colliders),this.debugCam){let p=this.debugCam;this.camera.position.set(p.x,p.y,p.z),this.camera.lookAt(p.tx,p.ty,p.tz)}}else if(this.debugCam){let p=this.debugCam;this.camera.position.set(p.x,p.y,p.z),this.camera.lookAt(p.tx,p.ty,p.tz),(h=this.loader)==null||h.update(p.tx,p.tz),(u=this.terrain)==null||u.update(p.tx,p.tz,60,this.q.terrainLodBias)}else{let p=this.time*.05,c=new O(mr.pos.x-120,0,mr.pos.z-200);this.camera.position.set(c.x+Math.cos(p)*420,120,c.z+Math.sin(p)*420),this.camera.lookAt(c.x,10,c.z)}s&&this.audio.indicatorTick(s.indL||s.indR||s.hazard,this.time);let n=this.camera.position;this.sky.cabinBoost=this.driving&&this.rig.mode==="interior"?2.4:1,this.sky.update(t?e:e*.3,n,this.settings.timeScale,this.q.envMap,this.renderer,this.rain.intensity),this.ocean.update(n,this.sky.sunDir,this.sky.sun.color,this.sky.horizon,this.sky.zenith,this.sky.night,1+this.rain.intensity*.6),this.rain.update(e,n);let l=this.scene.fog;l.color.copy(this.sky.horizon),l.near=this.inInterior?50:700-this.rain.intensity*550,l.far=this.inInterior?200:this.q.farClip*1.6*(1-this.rain.intensity*.6),this.M.lampGlow.emissiveIntensity=Ot.uNight.value*3,this.M.clock.emissiveIntensity=Ot.uNight.value*.6;for(let p of this.marks.clockHands){let c=this.sky.hour;p.rotation.z=p.userData.kind==="h"?-(c%12/12)*Math.PI*2:-(c%1)*Math.PI*2}if(this.marks.lighthouseBeam&&(this.marks.lighthouseBeam.rotation.y=this.time*1.2,this.marks.lighthouseBeam.material.opacity=Ot.uNight.value*.18),this.q.shadows){let p=this.sky.sun.shadow,c=this.q.shadowRange,f=2*c/this.q.shadowMap,v=Math.round(i.x/f)*f,m=Math.round(i.z/f)*f,g=this.sky.sunDir.y>0?this.sky.sunDir:this.sky.sunDir.clone().multiplyScalar(-1);this.sky.sun.position.set(v+g.x*400,i.y+Math.max(g.y,.15)*400,m+g.z*400),this.sky.sun.target.position.set(v,i.y,m),p.camera.left=-c,p.camera.right=c,p.camera.top=c,p.camera.bottom=-c,p.camera.far=1200,p.camera.updateProjectionMatrix()}this.inInterior||this.debugCam&&!t||(this.loader.update(i.x,i.z),this.terrain.update(i.x,i.z,t?4:8,this.q.terrainLodBias));{let p=this.camera.position,c=this.q.sectorRadius,f=Math.max(320,c*.38)+280,v=c*.85+280;for(let m of this.loader.results.values())m.setLod(Math.hypot(p.x-m.cx,p.z-m.cz),f,v)}if(t&&!this.inInterior){let p=[{x:this.player.pos.x,z:this.player.pos.z,r:this.driving?this.driving.def().width/2:.5},...this.cars.filter(x=>x!==this.driving).map(x=>({x:x.phys.x,z:x.phys.z,r:x.def().length/2}))];this.traffic.update(e,this.time,i.x,i.z,[...p,...this.peds.obstacleList()],Ot.uNight.value>.3,this.q.traffic);let c=[],f=this.driving;f?c.push({x:f.phys.x,z:f.phys.z,vx:Math.sin(f.phys.yaw)*f.phys.vF,vz:Math.cos(f.phys.yaw)*f.phys.vF,box:{yaw:f.phys.yaw,len:f.def().length,w:f.def().width}}):c.push({x:this.player.pos.x,z:this.player.pos.z,vx:0,vz:0,r:.35});for(let x of this.traffic.obstacleList())c.push({x:x.x,z:x.z,vx:Math.sin(x.yaw)*(x.v??0),vz:Math.cos(x.yaw)*(x.v??0),box:{yaw:x.yaw,len:x.len,w:x.w}});for(let x of this.cars)x!==f&&c.push({x:x.phys.x,z:x.phys.z,vx:0,vz:0,box:{yaw:x.phys.yaw,len:x.def().length,w:x.def().width}});let v=this.sky.hour,m=v>=21||v<7?v>=21?Math.max(.25,1-(v-21)/3*.75):v<6?.25:.25+(v-6)*.75:1,{hits:g}=this.peds.update(e,i.x,i.z,Math.round(this.q.pedestrians*m),c,this.colliders);f&&g.some(x=>x.body===0)&&(this.audio.thud(Math.abs(f.phys.vF)*.5),f.phys.vF*=.55,this.ui.toast("Cuidado com os pe\xF5es!","err"))}if(this.traffic.group.visible=!this.inInterior,Ot.uNight.value>.2&&!this.inInterior&&this.q.streetLights>0){let p=Math.min(this.q.streetLights,this.streetLights.length),c=this.layout.lamps.filter(x=>Math.abs(x.x-i.x)<120&&Math.abs(x.z-i.z)<120).sort((x,_)=>Math.hypot(x.x-i.x,x.z-i.z)-Math.hypot(_.x-i.x,_.z-i.z)).slice(0,p),f=new Set(c),v=new Set(this.lampOf.slice(0,p).filter(x=>x&&f.has(x))),m=c.filter(x=>!v.has(x)),g=40*Ot.uNight.value;for(let x=0;x<this.streetLights.length;x++){let _=this.streetLights[x];if(x>=p){_.visible=!1,this.lampOf[x]=null;continue}_.visible=!0;let y=this.lampOf[x];if(y&&f.has(y))_.intensity=Math.min(g,_.intensity+g*e*2.5);else if(_.intensity=Math.max(0,_.intensity-g*e*2.5),_.intensity<=0){let S=m.shift()??null;this.lampOf[x]=S,S&&_.position.set(S.x+Math.sin(S.angle)*1.4,this.net.surface(S.x,S.z)+6.6,S.z+Math.cos(S.angle)*1.4)}}}else this.streetLights.forEach((p,c)=>{p.visible=!1,p.intensity=0,this.lampOf[c]=null});let d=.2+.8*Math.min(1,xt(jt().cover,i.x,i.z,"paved")*1.6);this.audio.update({engineOn:!!s&&s.engine,rpm:(s==null?void 0:s.phys.rpm)??0,idle:(s==null?void 0:s.def().engine.idle)??800,red:(s==null?void 0:s.def().engine.red)??6e3,throttle:s?Math.max(0,this.input.axisY(),+!!this.input.isHeld("throttle")):0,base:(s==null?void 0:s.def().engine.base)??30,harsh:(s==null?void 0:s.def().engine.harsh)??.3,coast:this.inInterior?9999:lo(i.x,i.z),height:i.y,speed:s?s.phys.speedKmh:this.player.speed*3.6,rain:this.rain.intensity,urban:this.paused?0:d,interior:this.inInterior||!!s&&this.rig.mode==="interior",horn:this.hornHeld&&t}),t&&this.updateHud(i)}gpsUpdate(e){var d;let t=((d=this.delivery)==null?void 0:d.to)??this.waypoint;if(!t)return this.gps=null,null;let i=!!this.driving,r=this.gps,a=!r||r.tx!==t.x||r.tz!==t.z||r.car!==i;if(!a&&r){let h=ev(r.route,e,r.hint);r.hint=h.idx,r.along=h.along,h.off>35&&this.time-r.checked>1&&(r=null)}if(a||!r){let h=this.gpsFail,u=h&&h.tx===t.x&&h.tz===t.z&&h.car===i&&this.time-h.t<2,p=u?null:this.router.find(e,t,i?"carro":"pe");if(!p)return u||(this.gpsFail={tx:t.x,tz:t.z,car:i,t:this.time}),this.gps=null,{pts:[{x:e.x,z:e.z},t],left:Math.hypot(t.x-e.x,t.z-e.z),next:null,nextIn:0,ahead:t};r=this.gps={route:p,tx:t.x,tz:t.z,car:i,hint:0,along:0,checked:this.time}}let s=r.route,o=[{x:e.x,z:e.z}];for(let h=r.hint+1;h<s.pts.length;h++)o.push(s.pts[h]);let n=s.steps.find(h=>h.at>r.along-5)??null,l=r.hint;for(;l<s.pts.length-1&&s.cum[l]<r.along+40;)l++;return{pts:o,left:Math.max(0,s.length-r.along),next:n,nextIn:n?Math.max(0,n.at-r.along):0,ahead:s.pts[l]}}gpsText(e){let t=r=>r>=1e3?`${(r/1e3).toFixed(1).replace(".",",")} km`:`${Math.max(10,Math.round(r/10)*10)} m`,i=e.next;return!i||e.left-e.nextIn<30?`\u{1F3C1} Destino a ${t(e.left)}`:`${i.turn==="rotunda"?"\u27F3":i.turn==="retorno"?"\u2B8C":i.turn.includes("direita")?"\u21B1":"\u21B0"} ${i.turn==="rotunda"?`Na rotunda, saia na ${i.exit}.\xAA sa\xEDda`:i.turn==="retorno"?"Inverta a marcha":`Vire ${i.turn.startsWith("ligeiramente")?i.turn:"\xE0 "+i.turn}`}${i.name?` para <b>${i.name}</b>`:""} dentro de ${t(e.nextIn)}<br><span class="small">Faltam ${t(e.left)}</span>`}updateHud(e){var l;let t=this.gpsUpdate(e),i=this.driving,r=this.sky.hour,a=new O;this.camera.getWorldDirection(a);let s=Math.atan2(a.x,-a.z);if(this.time-this.lastHudT>=1/12){this.lastHudT=this.time;let d;if(this.delivery){let p=Math.hypot(e.x-this.delivery.to.x,e.z-this.delivery.to.z);d=`\u{1F4E6} Entrega para <b>${this.delivery.toName}</b> \xB7 ${Kt(this.delivery.reward)}<br>${t?this.gpsText(t):`${(p/1e3).toFixed(2)} km`}`}else d=this.waypoint?t?`\u{1F4CD} ${this.gpsText(t)}`:`\u{1F4CD} Destino marcado: ${(Math.hypot(e.x-this.waypoint.x,e.z-this.waypoint.z)/1e3).toFixed(2)} km`:`\u{1F3DB} Descobertos: ${this.discovered.size}/${oi.length}`;let h=null;if(this.settings.showPerf){let p=[...this.frameTimes].sort((g,x)=>g-x),c=p[Math.floor(p.length*.95)]??0,f=this.renderer.info,v=performance.memory,m=T0(e.x,e.z);h=`FPS ${this.fps.toFixed(0)} \xB7 p95 ${c.toFixed(1)} ms
chamadas ${f.render.calls} \xB7 tri\xE2ngulos ${(f.render.triangles/1e3).toFixed(0)}k
geometrias ${f.memory.geometries} \xB7 texturas ${f.memory.textures}
setores ${this.loader.stats.loaded} (fila ${this.loader.stats.queued}, falhas ${this.loader.stats.failed}, repeti\xE7\xF5es ${this.loader.stats.retries})
terreno ${this.terrain.pendingCount} pend. \xB7 perfil ${this.q.label}
${m.lat.toFixed(5)}, ${m.lon.toFixed(5)}`}let u=this.placeName(e);u!==this.lastPlace&&(this.lastPlace=u),this.ui.updateHud({money:this.wallet.balance,clock:`${String(Math.floor(r)).padStart(2,"0")}:${String(Math.floor(r%1*60)).padStart(2,"0")}`,inVehicle:!!i,speed:(i==null?void 0:i.phys.speedKmh)??0,gear:(i==null?void 0:i.phys.gearLabel())??"",auto:(i==null?void 0:i.phys.automatic)??!0,rpmN:0,indL:!!(i!=null&&i.indL),indR:!!(i!=null&&i.indR),hazard:!!(i!=null&&i.hazard),lights:!!(i!=null&&i.lights),engine:!!(i!=null&&i.engine),camMode:this.rig.mode,vehicleName:(i==null?void 0:i.def().name)??"",heading:s,mission:d,perf:h,place:u,weather:this.rain.target>0?"\xB7 chuva":Ot.uNight.value>.5?"\xB7 noite":""})}let o=[],n=((l=this.delivery)==null?void 0:l.to)??this.waypoint;if(n){let d=(t==null?void 0:t.ahead)??n;o.push({angle:Math.atan2(d.x-e.x,-(d.z-e.z)),color:"#a855f7"})}for(let d of oi)!this.discovered.has(d.id)&&Math.hypot(d.pos.x-e.x,d.pos.z-e.z)<1200&&o.push({angle:Math.atan2(d.pos.x-e.x,-(d.pos.z-e.z)),color:"#f2b705"});if(this.ui.drawCompass(s,o),this.time-this.lastMinimap>.05){this.lastMinimap=this.time;let d=this.ui.minimapCanvas,h=this.driving?this.driving.phys.yaw:this.player.yaw;this.map.draw(d.getContext("2d"),d.width,d.height,e.x,e.z,this.driving?.9-Math.min(.5,this.driving.phys.speedKmh/250):1.6,-s,[...this.mapMarkers(),{x:e.x,z:e.z,color:"#fff",kind:"player",yaw:h-s+s}],{route:t==null?void 0:t.pts})}this.ui.setPrompt(this.interactionPrompt())}mapMarkers(){var i;let e=[];for(let r of oi)this.discovered.has(r.id)&&e.push({x:r.pos.x,z:r.pos.z,color:"#3fb950",label:r.name,kind:"landmark",done:!0});for(let r of this.traffic.cars)e.push({x:r.phys.x,z:r.phys.z,color:"#e5e7eb",kind:"car"});for(let r of this.cars)r!==this.driving&&e.push({x:r.phys.x,z:r.phys.z,color:"#f2b705",kind:"poi",label:r.def().name});let t=((i=this.delivery)==null?void 0:i.to)??this.waypoint;return t&&e.push({x:t.x,z:t.z,color:"#a855f7",kind:"waypoint",label:this.delivery?`Entrega: ${this.delivery.toName}`:"Destino"}),e}placeName(e){if(this.inInterior)return"Caf\xE9 Mar Largo (interior)";for(let r of oi)if(Math.hypot(e.x-r.pos.x,e.z-r.pos.z)<r.radius)return r.name;let t=this.net.nearest(e.x,e.z,12),i=j0(e.x,e.z);return t&&t.road.def.name?i?`${t.road.def.name} \xB7 ${i}`:t.road.def.name:lo(e.x,e.z)<0?"Oceano Atl\xE2ntico":xt(jt().cover,e.x,e.z,"sand")>.6?i?`Praia \xB7 ${i}`:"Praia":i??"Arredores da Figueira"}render(){if(this.composer&&this.q.bloom){if(this.bloom){let e=this.sky.night;this.bloom.threshold=14-12*e,this.bloom.strength=.06+.39*e}this.composer.render()}else this.renderer.render(this.scene,this.camera)}resize(){var r,a;let e=window.innerWidth,t=window.innerHeight,i=Math.min(window.devicePixelRatio||1,this.q.pixelRatio)*this.dynScale;this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),(r=this.composer)==null||r.setSize(e,t),(a=this.composer)==null||a.setPixelRatio(i)}adaptResolution(e){if(!this.settings.dynRes){this.dynScale!==1&&(this.dynScale=1,this.resize());return}if(this.dynT+=e,this.dynAcc+=e,this.dynN++,this.dynT<1)return;let t=this.dynAcc/this.dynN*1e3;this.dynT=0,this.dynAcc=0,this.dynN=0;let i=this.dynScale;t>22&&this.dynScale>.65?this.dynScale=Math.max(.65,this.dynScale-(t>34?.15:.1)):t<14&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.1)),i!==this.dynScale&&this.resize()}applyQuality(e=!1){let t=this.q=vr[this.settings.quality];if(this.renderer.shadowMap.enabled=t.shadows,this.sky.sun.castShadow=t.shadows,this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.sky.sun.shadow.mapSize.set(t.shadowMap,t.shadowMap),this.camera.far=t.farClip*1.6+3e4,this.camera.updateProjectionMatrix(),this.loader.opts.radius=t.sectorRadius,this.rain.setCount(t.rainFrac),!e){this.loader.unloadAll(),this.scene.remove(this.ocean.mesh),this.ocean.mesh.geometry.dispose();let i=this.ocean.uniforms.uDepth.value;this.ocean=new nd(i,t.oceanSegments),this.scene.add(this.ocean.mesh),this.scene.traverse(r=>{let a=r.material;a&&(a.needsUpdate=!0)}),this.sky.forceEnvRefresh()}t.bloom&&!this.composer&&(this.composer=new x0(this.renderer),this.composer.addPass(new _0(this.scene,this.camera)),this.bloom=new io(new le(512,512),.45,.4,2.4),this.composer.addPass(this.bloom),this.composer.addPass(new M0)),this.resize()}onContextRestored(){this.scene.traverse(t=>{let i=t.material;if(i){i.needsUpdate=!0;for(let r of["map","normalMap","emissiveMap"])i[r]&&(i[r].needsUpdate=!0)}}),this.sky.forceEnvRefresh();let e=Ys.indexOf(this.settings.quality);e>0?(this.settings.quality=Ys[e-1],this.saveSettings(),this.applyQuality(),this.ui.toast(`Contexto gr\xE1fico recuperado. Qualidade reduzida para \xAB${vr[this.settings.quality].label}\xBB para n\xE3o voltar a acontecer.`,"ok")):this.ui.toast("Contexto gr\xE1fico recuperado.","ok")}resume(){this.input.clearAll(),this.ui.resetTouch(),this.ui.startPlaying(),this.canvas.focus({preventScroll:!0})}openMap(){let e=this.driving?{x:this.driving.phys.x,z:this.driving.phys.z}:this.player.pos;this.mapView.x=e.x,this.mapView.z=e.z,this.ui.showMap()}uiHandlers(){let e=this;return{play(){e.audio.unlock(),e.resume(),e.discovered.size||e.ui.toast('Bem-vindo \xE0 Figueira da Foz! O seu Lince C1 est\xE1 estacionado na marginal. <span class="kbd">E</span> para entrar.')},resume(){e.resume()},quitToMenu(){e.input.clearAll(),e.ui.showMenu()},settingsChanged(t,i){e.saveSettings(),i==="quality"&&(e.applyQuality(),e.ui.toast(`Perfil gr\xE1fico: ${vr[t.quality].label}`)),["master","motor","ambiente","interface","muted"].includes(i)&&(e.audio.volumes={master:t.master,motor:t.motor,ambiente:t.ambiente,interface:t.interface},e.audio.muted=t.muted,e.audio.applyVolumes()),i==="autoGearbox"&&e.driving&&(e.driving.phys.automatic=t.autoGearbox)},save(){e.save()},load(){return e.load()},deleteSave(){localStorage.removeItem(Va)},resetAll(){xd(),location.reload()},hasSave(){return!!localStorage.getItem(Va)},buy(t){let i=Mr(t),r=e.wallet.buy({id:t,name:i.name,price:i.price,rentPerHour:i.rentPerHour,category:i.category});e.ui.toast(r.ok?`Comprou ${i.name}. Levante-o no cat\xE1logo.`:r.error,r.ok?"ok":"err")},rent(t,i){let r=Mr(t),a=e.wallet.rent({id:t,name:r.name,price:r.price,rentPerHour:r.rentPerHour,category:r.category},i,_d);e.ui.toast(a.ok?`Alugou ${r.name} por ${i} h.`:a.error,a.ok?"ok":"err")},returnRental(t){var a;let i=Mr(t);if(((a=e.driving)==null?void 0:a.id)===t){e.ui.toast("Saia do ve\xEDculo antes de o devolver.","err");return}let r=e.wallet.returnRental({id:t,name:i.name,price:i.price,rentPerHour:i.rentPerHour,category:i.category},_d);r.ok?(e.cars.filter(s=>s.id===t).forEach(s=>e.removeCar(s)),e.ui.toast(r.tx?`Devolvido. Reembolso ${Kt(r.tx.amount)}.`:"Devolvido (sem reembolso).","ok")):e.ui.toast(r.error,"err")},spawn(t){let i=qi.find(n=>n.kind==="stand"),r=e.cars.find(n=>n.id===t&&n!==e.driving);r&&e.removeCar(r);let a=e.net.nearestAny(i.pos.x,i.pos.z),s=a.road.pts[a.seg],o=a.road.halfW-1.4;e.spawnCar(t,s.x-s.tz*o,s.z+s.tx*o,Math.atan2(s.tx,s.tz)),e.ui.toast(`${Mr(t).name} estacionado junto ao Stand.`,"ok"),e.resume()},vehicleStatus(t){let i=e.wallet.rentals.get(t),r=!!Mr(t).free,a=i?new Date(i.until).toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"}):void 0;return{owned:e.wallet.owned.has(t),rented:!!i,until:a,free:r}},balance(){return e.wallet.balance},setTime(t){e.sky.hour=t,e.sky.forceEnvRefresh()},setRain(t){e.rain.target=+!!t},rainOn(){return e.rain.target>0},openMap(){e.openMap()},drawMap(t,i){let r=e.driving?{x:e.driving.phys.x,z:e.driving.phys.z}:e.player.pos,a=t.width/Math.max(1,t.getBoundingClientRect().width),s=t.getContext("2d");s.setTransform(1,0,0,1,0,0),s.scale(a,a);let o=t.width/a,n=t.height/a,l=e.gpsUpdate(r);e.map.draw(s,o,n,e.mapView.x,e.mapView.z,e.mapView.scale,0,[...e.mapMarkers(),{x:r.x,z:r.z,color:"#fff",kind:"player",yaw:e.driving?e.driving.phys.yaw:e.player.yaw}],{labels:i,route:l==null?void 0:l.pts})},mapPan(t,i,r){e.mapView.x-=t/e.mapView.scale,e.mapView.z-=i/e.mapView.scale,e.mapView.scale=Lt(e.mapView.scale*r,.04,4),e.mapView.x=Lt(e.mapView.x,Tt.minX,Tt.maxX),e.mapView.z=Lt(e.mapView.z,Tt.minZ,Tt.maxZ)},mapClick(t,i,r,a){let s=e.mapView.x+(t-r/2)/e.mapView.scale,o=e.mapView.z+(i-a/2)/e.mapView.scale;e.waypoint={x:s,z:o},e.ui.toast("Destino marcado.")},clearWaypoint(){e.waypoint=null},centerMap(){let t=e.driving?{x:e.driving.phys.x,z:e.driving.phys.z}:e.player.pos;e.mapView.x=t.x,e.mapView.z=t.z},uiClick(){e.audio.unlock(),e.audio.click()},photo(){e.takePhoto()}}}save(){let e={v:3,wallet:this.wallet.serialize(),discovered:[...this.discovered],photographed:[...this.photographed],pos:{x:this.player.pos.x,z:this.player.pos.z},hour:this.sky.hour,savedAt:Date.now()};try{localStorage.setItem(Va,JSON.stringify(e)),this.ui.toast("Progresso gravado neste dispositivo.","ok")}catch{this.ui.toast("N\xE3o foi poss\xEDvel gravar (armazenamento indispon\xEDvel).","err")}}load(){var e,t;try{let i=localStorage.getItem(Va);if(!i)return!1;let r=JSON.parse(i);if(r.v!==3)return!1;this.wallet=gd.restore(r.wallet),this.discovered=new Set(r.discovered),this.photographed=new Set(r.photographed??[]),this.driving&&(this.driving=null,this.player.visible=!0);let a=Number((e=r.pos)==null?void 0:e.x),s=Number((t=r.pos)==null?void 0:t.z);return Number.isFinite(a)&&Number.isFinite(s)&&a>Tt.minX&&a<Tt.maxX&&s>Tt.minZ&&s<Tt.maxZ&&this.player.pos.set(a,this.net.surface(a,s),s),Number.isFinite(r.hour)&&(this.sky.hour=r.hour),this.ui.toast("Grava\xE7\xE3o carregada.","ok"),!0}catch{return!1}}loadSettings(){try{let e=localStorage.getItem(Zs);if(!e)return null;let t={...vo,...JSON.parse(e)};return t.quality in vr||(t.quality=vo.quality),t}catch{return null}}saveSettings(){try{localStorage.setItem(Zs,JSON.stringify(this.settings))}catch{}}debugState(){var e,t;return{state:this.ui.state,mode:this.driving?"veiculo":"pe",pos:{x:this.player.pos.x,y:this.player.pos.y,z:this.player.pos.z},speed:((e=this.driving)==null?void 0:e.phys.speedKmh)??this.player.speed*3.6,cam:this.rig.mode,quality:this.q.id,fps:this.fps,sectors:{...this.loader.stats},money:this.wallet.balance,held:[...this.input.held],vehicle:((t=this.driving)==null?void 0:t.id)??null,interior:this.inInterior,calls:this.renderer.info.render.calls,tris:this.renderer.info.render.triangles,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures,frameP95:[...this.frameTimes].sort((i,r)=>i-r)[Math.floor(this.frameTimes.length*.95)]??0,hour:this.sky.hour,discovered:[...this.discovered],cars:this.cars.length,traffic:this.traffic.cars.length}}teleport(e,t){this.driving&&this.driving.phys.place(e,t,this.driving.phys.yaw,this.net.surface(e,t)),this.player.pos.set(e,this.net.surface(e,t),t)}nearestCarForTest(){return this.cars[0]}}(document.getElementById("game"),document.getElementById("ui"));yd.boot().catch(e=>{console.error(e),yd.ui.showError(`Erro ao iniciar: ${e instanceof Error?e.message:String(e)}`)});
