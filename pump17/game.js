(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pf=0,uh=1,mf=2;var fh=1,gf=2,ni=3,mi=0,ke=1,Ze=2,yi=0,rs=1,To=2,dh=3,ph=4,xf=5,Fi=100,vf=101,yf=102,_f=103,Mf=104,bf=200,wf=201,Sf=202,Tf=203,Da=204,La=205,Af=206,Ef=207,Cf=208,Rf=209,If=210,Pf=211,Df=212,Lf=213,Uf=214,ol=0,al=1,ll=2,os=3,cl=4,hl=5,ul=6,fl=7,mh=0,Nf=1,Ff=2,_i=0,zf=1,Of=2,Bf=3,kf=4,Vf=5,Gf=6,Hf=7;var gh=300,xs=301,vs=302,dl=303,pl=304,Ao=306,jn=1e3,Ni=1001,Ua=1002,on=1003,Wf=1004;var Eo=1005;var vn=1006,ml=1007;var Pn=1008;var ii=1009,xh=1010,vh=1011,gr=1012,gl=1013,Vi=1014,bn=1015,xr=1016,xl=1017,vl=1018,vr=1020,yh=35902,_h=35899,Mh=1021,bh=1022,cn=1023,rr=1026,yr=1027,yl=1028,_l=1029,wh=1030,Ml=1031;var bl=1033,Co=33776,Ro=33777,Io=33778,Po=33779,wl=35840,Sl=35841,Tl=35842,Al=35843,El=36196,Cl=37492,Rl=37496,Il=37808,Pl=37809,Dl=37810,Ll=37811,Ul=37812,Nl=37813,Fl=37814,zl=37815,Ol=37816,Bl=37817,kl=37818,Vl=37819,Gl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Jl=36285,$l=36286;var io=2300,Na=2301,Ia=2302,eh=2400,nh=2401,ih=2402;var Xf=3200,qf=3201;var Yf=0,Zf=1,Mi="",Be="srgb",as="srgb-linear",so="linear",pe="srgb";var is=7680;var sh=519,Jf=512,$f=513,Kf=514,Sh=515,jf=516,Qf=517,td=518,ed=519,rh=35044;var Th="300 es",Vn=2e3,ro=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Qr=Math.PI/180,or=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Ah(n,t){return(n%t+t)%t}function Zm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Jm(n,t,e){return n!==t?(e-n)/(t-n):0}function to(n,t,e){return(1-e)*n+e*t}function $m(n,t,e,i){return to(n,t,1-Math.exp(-e*i))}function Km(n,t=1){return t-Math.abs(Ah(n,t*2)-t)}function jm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function t0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function e0(n,t){return n+Math.random()*(t-n)}function n0(n){return n*(.5-Math.random())}function i0(n){n!==void 0&&(Hu=n);let t=Hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s0(n){return n*Qr}function r0(n){return n*or}function o0(n){return(n&n-1)===0&&n!==0}function a0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _r={DEG2RAD:Qr,RAD2DEG:or,generateUUID:ys,clamp:ee,euclideanModulo:Ah,mapLinear:Zm,inverseLerp:Jm,lerp:to,damp:$m,pingpong:Km,smoothstep:jm,smootherstep:Qm,randInt:t0,randFloat:e0,randFloatSpread:n0,seededRandom:i0,degToRad:s0,radToDeg:r0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:c0,normalize:en,denormalize:ir},Mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,p*b);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}let y=a*b;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new O,Wu=new Ue,jt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],v=s[4],y=s[7],S=s[2],E=s[5],T=s[8];return r[0]=o*x+a*b+l*S,r[3]=o*g+a*v+l*E,r[6]=o*p+a*y+l*T,r[1]=c*x+h*b+u*S,r[4]=c*g+h*v+u*E,r[7]=c*p+h*y+u*T,r[2]=f*x+d*b+m*S,r[5]=f*g+d*v+m*E,r[8]=f*p+d*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new jt;function Eh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nd(){let n=ar("canvas");return n.style.display="block",n}var Xu={};function lr(n){n in Xu||(Xu[n]=!0,console.warn(n))}function id(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var qu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:t,whitePoint:i,transfer:so,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}var le=h0();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hs,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=ar("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,Uc=new O,Ne=class n extends gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=vn,o=Pn,a=cn,l=ii,c=n.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ys(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=gh;Ne.DEFAULT_ANISOTROPY=1;var Me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,S=(p+1)/2,E=(h+f)/4,T=(u+x)/4,C=(m+g)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=C/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=C/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ne(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends za{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oo=class extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Ne{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),ca.subVectors(this.max,qr),Ws.subVectors(t.a,qr),Xs.subVectors(t.b,qr),qs.subVectors(t.c,qr),Ci.subVectors(Xs,Ws),Ri.subVectors(qs,Xs),Qi.subVectors(Ws,qs);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Qi.y,Qi.x,0];return!Nc(e,Ws,Xs,qs,ca)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Ws,Xs,qs,ca))?!1:(ha.crossVectors(Ci,Ri),e=[ha.x,ha.y,ha.z],Nc(e,Ws,Xs,qs,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new O,new O,new O,new O,new O,new O,new O,new O],On=new O,la=new In,Ws=new O,Xs=new O,qs=new O,Ci=new O,Ri=new O,Qi=new O,qr=new O,ca=new O,ha=new O,ts=new O;function Nc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ts.fromArray(n,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var d0=new In,Yr=new O,Fc=new O,zi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Fc)),this.expandByPoint(Yr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hi=new O,zc=new O,ua=new O,Ii=new O,Oc=new O,fa=new O,Bc=new O,Ba=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=Ii.dot(this.direction),l=-Ii.dot(ua),c=Ii.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(ua,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){Oc.subVectors(e,t),fa.subVectors(i,t),Bc.crossVectors(Oc,fa);let o=this.direction.dot(Bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(fa.crossVectors(Ii,fa));if(l<0)return null;let c=a*this.direction.dot(Oc.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(Bc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Pi.crossVectors(i,gn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Pi.crossVectors(i,gn)),Pi.normalize(),da.crossVectors(gn,Pi),s[0]=Pi.x,s[4]=da.x,s[8]=gn.x,s[1]=Pi.y,s[5]=da.y,s[9]=gn.y,s[2]=Pi.z,s[6]=da.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],v=i[7],y=i[11],S=i[15],E=s[0],T=s[4],C=s[8],_=s[12],M=s[1],R=s[5],P=s[9],N=s[13],z=s[2],U=s[6],F=s[10],Y=s[14],W=s[3],it=s[7],rt=s[11],ct=s[15];return r[0]=o*E+a*M+l*z+c*W,r[4]=o*T+a*R+l*U+c*it,r[8]=o*C+a*P+l*F+c*rt,r[12]=o*_+a*N+l*Y+c*ct,r[1]=h*E+u*M+f*z+d*W,r[5]=h*T+u*R+f*U+d*it,r[9]=h*C+u*P+f*F+d*rt,r[13]=h*_+u*N+f*Y+d*ct,r[2]=m*E+x*M+g*z+p*W,r[6]=m*T+x*R+g*U+p*it,r[10]=m*C+x*P+g*F+p*rt,r[14]=m*_+x*N+g*Y+p*ct,r[3]=b*E+v*M+y*z+S*W,r[7]=b*T+v*R+y*U+S*it,r[11]=b*C+v*P+y*F+S*rt,r[15]=b*_+v*N+y*Y+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,E=e*b+i*v+s*y+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=b*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=l*c,v=l*h,y=l*u,S=i.x,E=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+y)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+v)*T,s[9]=(g-b)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let c=1/r,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ro)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Vn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ro)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ys=new O,Bn=new Jt,p0=new O(0,0,0),m0=new O(1,1,1),Pi=new O,da=new O,gn=new O,Zu=new Jt,Ju=new Ue,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,$u=new O,Zs=new Ue,ui=new Jt,pa=new O,Zr=new O,x0=new O,v0=new Ue,Ku=new O(1,0,0),ju=new O(0,1,0),Qu=new O(0,0,1),tf={type:"added"},y0={type:"removed"},Js={type:"childadded",child:null},kc={type:"childremoved",child:null},an=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Qn,i=new Ue,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new jt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pa.copy(t):pa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Zr,pa,this.up):ui.lookAt(pa,Zr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(ui),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),Js.child=t,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y0),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,v0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new O(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new O,fi=new O,Vc=new O,di=new O,$s=new O,Ks=new O,ef=new O,Gc=new O,Hc=new O,Wc=new O,Xc=new Me,qc=new Me,Yc=new Me,Ui=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),fi.subVectors(i,e),Vc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(fi),l=kn.dot(Vc),c=fi.dot(fi),h=fi.dot(Vc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),fi.subVectors(t,e),kn.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),Ks.subVectors(r,i),Gc.subVectors(t,i);let l=$s.dot(Gc),c=Ks.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Hc.subVectors(t,s);let h=$s.dot(Hc),u=Ks.dot(Hc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector($s,o);Wc.subVectors(t,r);let d=$s.dot(Wc),m=Ks.dot(Wc);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ks,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ef.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ef,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector($s,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Ah(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(He.copy(this),t),Math.round(ee(He.r*255,0,255))*65536+Math.round(ee(He.g*255,0,255))*256+Math.round(ee(He.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(He.copy(this),e);let i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Be){le.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,s=He.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(ma);let i=to(Di.h,ma.h,e),s=to(Di.s,ma.s,e),r=to(Di.l,ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new ne;ne.NAMES=sd;var _0=0,ls=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=rs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==La&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xi=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new O,ga=new Mt,M0=0,Kt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ir(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var lo=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=0,Rn=new Jt,Jc=new an,js=new O,xn=new In,Jr=new In,De=new O,ve=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?co:lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(xn.min,Jr.min),xn.expandByPoint(De),De.addVectors(xn.max,Jr.max),xn.expandByPoint(De)):(xn.expandByPoint(Jr.min),xn.expandByPoint(Jr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),De.add(js)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let c=new O,h=new O,u=new O,f=new Mt,d=new Mt,m=new Mt,x=new O,g=new O;function p(C,_,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(x),a[_].add(x),a[M].add(x),l[C].add(g),l[_].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,_=b.length;C<_;++C){let M=b[C],R=M.start,P=M.count;for(let N=R,z=R+P;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new O,y=new O,S=new O,E=new O;function T(C){S.fromBufferAttribute(s,C),E.copy(S);let _=a[C];v.copy(_),v.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(E,_);let R=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,_=b.length;C<_;++C){let M=b[C],R=M.start,P=M.count;for(let N=R,z=R+P;N<z;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new Jt,es=new Ba,xa=new zi,sf=new O,va=new O,ya=new O,_a=new O,$c=new O,Ma=new O,rf=new O,ba=new O,Yt=class extends an{constructor(t=new ve,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),o?Ma.addScaledVector($c,h):Ma.addScaledVector($c.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(xa.containsPoint(es.origin)===!1&&(es.intersectSphere(xa,sf)===null||es.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),es.copy(t.ray).applyMatrix4(nf),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,S=v;y<S;y+=3){let E=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=wa(this,p,t,i,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=wa(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,S=v;y<S;y+=3){let E=y,T=y+1,C=y+2;s=wa(this,p,t,i,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,v=g+1,y=g+2;s=wa(this,o,t,i,c,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function w0(n,t,e,i,s,r,o,a){let l;if(t.side===ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===mi,a),l===null)return null;ba.copy(a),ba.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:n}}function wa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,va),n.getVertexPosition(l,ya),n.getVertexPosition(c,_a);let h=w0(n,t,e,i,va,ya,_a,rf);if(h){let u=new O;Ui.getBarycoord(rf,va,ya,_a,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,a,l,c,u,new Mt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,l,c,u,new Mt)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Ui.getNormal(va,ya,_a,f.normal),h.face=f,h.barycoord=u}return h}var ln=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(x,g,p,b,v,y,S,E,T,C,_){let M=y/T,R=S/C,P=y/2,N=S/2,z=E/2,U=T+1,F=C+1,Y=0,W=0,it=new O;for(let rt=0;rt<F;rt++){let ct=rt*R-N;for(let Rt=0;Rt<U;Rt++){let xt=Rt*M-P;it[x]=xt*b,it[g]=ct*v,it[p]=z,c.push(it.x,it.y,it.z),it[x]=0,it[g]=0,it[p]=E>0?1:-1,h.push(it.x,it.y,it.z),u.push(Rt/T),u.push(1-rt/C),Y+=1}}for(let rt=0;rt<C;rt++)for(let ct=0;ct<T;ct++){let Rt=f+ct+U*rt,xt=f+ct+U*(rt+1),Ft=f+(ct+1)+U*(rt+1),zt=f+(ct+1)+U*rt;l.push(Rt,xt,zt),l.push(xt,Ft,zt),W+=6}a.addGroup(d,W,_),d+=W,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function S0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var rd={clone:_s,merge:Je},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new O,of=new Mt,af=new Mt,Le=class extends cs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,of,af),e.subVectors(af,of)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qs=-90,tr=1,ka=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new Le(Qs,tr,t,e);r.layers=this.layers,this.add(r);let o=new Le(Qs,tr,t,e);o.layers=this.layers,this.add(o);let a=new Le(Qs,tr,t,e);a.layers=this.layers,this.add(a);let l=new Le(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new Le(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ho=class extends Ne{constructor(t=[],e=xs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:yi});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Pn&&(e.minFilter=vn),new ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Te=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var hs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oi=class extends Ne{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Kt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new Jt,lf=new Jt,Sa=[],cf=new In,C0=new Jt,$r=new Yt,Kr=new zi,ti=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),cf.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Kr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),lf.multiplyMatrices(i,er),$r.matrixWorld=lf,$r.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let l=Sa[o];l.instanceId=r,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,yl,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kc=new O,R0=new O,I0=new jt,Kn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kc.subVectors(i,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||I0.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new zi,P0=new Mt(.5,.5),Ta=new O,uo=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-m,S-b).normalize(),s[1].setComponents(c+o,d+h,p+m,S+b).normalize(),s[2].setComponents(c+a,d+u,p+x,S+v).normalize(),s[3].setComponents(c-a,d-u,p-x,S-v).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,S-y).normalize(),e===Vn)s[5].setComponents(c+l,d+f,p+g,S+y).normalize();else if(e===ro)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=P0.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yn=class extends Ne{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class extends Ne{constructor(t,e,i=Vi,s,r,o,a=on,l=on,c,h=rr,u=1){if(h!==rr&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fo=class extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var us=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qe=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function b(){let y=new O,S=new O,E=0,T=(e-t)/i;for(let C=0;C<=r;C++){let _=[],M=C/r,R=M*(e-t)+t;for(let P=0;P<=s;P++){let N=P/s,z=N*l+a,U=Math.sin(z),F=Math.cos(z);S.x=R*U,S.y=-M*i+g,S.z=R*F,u.push(S.x,S.y,S.z),y.set(U,T,F).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-M),_.push(m++)}x.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let M=x[_][C],R=x[_+1][C],P=x[_+1][C+1],N=x[_][C+1];(t>0||_!==0)&&(h.push(M,R,N),E+=3),(e>0||_!==r-1)&&(h.push(R,P,N),E+=3)}c.addGroup(p,E,0),p+=E}function v(y){let S=m,E=new Mt,T=new O,C=0,_=y===!0?t:e,M=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let z=P/s*l+a,U=Math.cos(z),F=Math.sin(z);T.x=_*F,T.y=g*M,T.z=_*U,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=U*.5+.5,E.y=F*.5*M+.5,d.push(E.x,E.y),m++}for(let P=0;P<s;P++){let N=S+P,z=R+P;y===!0?h.push(z,z+1,N):h.push(z+1,z,N),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class n extends qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Jt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends _n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends fr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Aa=new O,jc=new Rh,Qc=new Rh,th=new Rh,Ha=class extends _n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Aa.subVectors(s[0],s[1]).add(s[0]),c=Aa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),jc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),th.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jc.calc(l),Qc.calc(l),th.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function D0(n,t){let e=1-n;return e*e*t}function L0(n,t){return 2*(1-n)*n*t}function U0(n,t){return n*n*t}function eo(n,t,e,i){return D0(n,t)+L0(n,e)+U0(n,i)}function N0(n,t){let e=1-n;return e*e*e*t}function F0(n,t){let e=1-n;return 3*e*e*n*t}function z0(n,t){return 3*(1-n)*n*n*t}function O0(n,t){return n*n*n*t}function no(n,t,e,i,s){return N0(n,t)+F0(n,e)+z0(n,i)+O0(n,s)}var po=class extends _n{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends _n{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends _n{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends _n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends _n{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends _n{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(hf(a,l.x,c.x,h.x,u.x),hf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Ha,CubicBezierCurve:po,CubicBezierCurve3:Wa,EllipseCurve:fr,LineCurve:mo,LineCurve3:Xa,QuadraticBezierCurve:go,QuadraticBezierCurve3:qa,SplineCurve:xo}),Ya=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new oh[s.type]().fromJSON(s))}return this}},vo=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new mo(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new go(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new po(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new fr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dr=class extends vo{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new vo().fromJSON(s))}return this}};function B0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=od(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=W0(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return yo(r,o,e,a,l,c,0),o}function od(n,t,e,i,s){let r;if(s===eg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=uf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=uf(o/i|0,n[o],n[o+1],r);return r&&pr(r,r.next)&&(Mo(r),r=r.next),r}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pr(e,e.next)||Se(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&J0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?V0(n,i,s,r):k0(n)){t.push(l.i,n.i,c.i),Mo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=G0(ds(n),t),yo(n,t,e,i,s,r,2)):o===2&&H0(n,t,e,i,s,r):yo(ds(n),t,e,i,s,r,1);break}}}function k0(n){let t=n.prev,e=n,i=n.next;if(Se(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&jr(s,a,r,l,o,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function V0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=ah(d,m,t,e,i),b=ah(x,g,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&jr(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&jr(a,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&jr(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&jr(a,h,l,u,c,f,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!pr(i,s)&&ld(i,e,e.next,s)&&_o(i,s)&&_o(s,i)&&(t.push(i.i,e.i,s.i),Mo(e),Mo(e.next),e=n=s),e=e.next}while(e!==n);return ds(e)}function H0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j0(o,a)){let l=cd(o,a);o=ds(o,o.next),l=ds(l,l.next),yo(o,t,e,i,s,r,0),yo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function W0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=od(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(K0(c))}s.sort(X0);for(let r=0;r<s.length;r++)e=q0(s[r],e);return e}function X0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function q0(n,t){let e=Y0(n,t);if(!e)return t;let i=cd(e,n);return ds(i,i.next),ds(e,e.next)}function Y0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(pr(n,e))return e;do{if(pr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ad(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);_o(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Z0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Z0(n,t){return Se(n.prev,n,t.prev)<0&&Se(t.next,n,n.next)<0}function J0(n,t,e,i){let s=n;do s.z===0&&(s.z=ah(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function K0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ad(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function jr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ad(n,t,e,i,s,r,o,a)}function j0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Q0(n,t)&&(_o(n,t)&&_o(t,n)&&tg(n,t)&&(Se(n.prev,n,t.prev)||Se(n,t.prev,t))||pr(n,t)&&Se(n.prev,n,n.next)>0&&Se(t.prev,t,t.next)>0)}function Se(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pr(n,t){return n.x===t.x&&n.y===t.y}function ld(n,t,e,i){let s=Ca(Se(n,t,e)),r=Ca(Se(n,t,i)),o=Ca(Se(e,i,n)),a=Ca(Se(e,i,t));return!!(s!==r&&o!==a||s===0&&Ea(n,e,t)||r===0&&Ea(n,i,t)||o===0&&Ea(e,n,i)||a===0&&Ea(e,t,i))}function Ea(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ca(n){return n>0?1:n<0?-1:0}function Q0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _o(n,t){return Se(n.prev,n,n.next)<0?Se(n,t,n.next)>=0&&Se(n,n.prev,t)>=0:Se(n,t,n.prev)<0||Se(n,n.next,t)<0}function tg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cd(n,t){let e=lh(n.i,n.x,n.y),i=lh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function uf(n,t,e,i){let s=lh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ch=class{static triangulate(t,e,i=2){return B0(t,e,i)}},ss=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ff(t),df(i,t);let o=t.length;e.forEach(ff);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,df(i,e[l]);let a=ch.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function df(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bo=class n extends ve{constructor(t=new dr([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ng,v,y=!1,S,E,T,C;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,S=p.computeFrenetFrames(h,!1),E=new O,T=new O,C=new O),f||(g=0,d=0,m=0,x=0);let _=a.extractPoints(c),M=_.shape,R=_.holes;if(!ss.isClockWise(M)){M=M.reverse();for(let L=0,G=R.length;L<G;L++){let B=R[L];ss.isClockWise(B)&&(R[L]=B.reverse())}}function N(L){let B=10000000000000001e-36,V=L[0];for(let Z=1;Z<=L.length;Z++){let st=Z%L.length,tt=L[st],yt=tt.x-V.x,Et=tt.y-V.y,I=yt*yt+Et*Et,w=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(V.x),Math.abs(V.y)),q=B*w*w;if(I<=q){L.splice(st,1),Z--;continue}V=tt}}N(M),R.forEach(N);let z=R.length,U=M;for(let L=0;L<z;L++){let G=R[L];M=M.concat(G)}function F(L,G,B){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(G,B)}let Y=M.length;function W(L,G,B){let V,Z,st,tt=L.x-G.x,yt=L.y-G.y,Et=B.x-L.x,I=B.y-L.y,w=tt*tt+yt*yt,q=tt*I-yt*Et;if(Math.abs(q)>Number.EPSILON){let Q=Math.sqrt(w),lt=Math.sqrt(Et*Et+I*I),et=G.x-yt/Q,Ot=G.y+tt/Q,mt=B.x-I/lt,Lt=B.y+Et/lt,Ut=((mt-et)*I-(Lt-Ot)*Et)/(tt*I-yt*Et);V=et+tt*Ut-L.x,Z=Ot+yt*Ut-L.y;let ht=V*V+Z*Z;if(ht<=2)return new Mt(V,Z);st=Math.sqrt(ht/2)}else{let Q=!1;tt>Number.EPSILON?Et>Number.EPSILON&&(Q=!0):tt<-Number.EPSILON?Et<-Number.EPSILON&&(Q=!0):Math.sign(yt)===Math.sign(I)&&(Q=!0),Q?(V=-yt,Z=tt,st=Math.sqrt(w)):(V=tt,Z=yt,st=Math.sqrt(w/2))}return new Mt(V/st,Z/st)}let it=[];for(let L=0,G=U.length,B=G-1,V=L+1;L<G;L++,B++,V++)B===G&&(B=0),V===G&&(V=0),it[L]=W(U[L],U[B],U[V]);let rt=[],ct,Rt=it.concat();for(let L=0,G=z;L<G;L++){let B=R[L];ct=[];for(let V=0,Z=B.length,st=Z-1,tt=V+1;V<Z;V++,st++,tt++)st===Z&&(st=0),tt===Z&&(tt=0),ct[V]=W(B[V],B[st],B[tt]);rt.push(ct),Rt=Rt.concat(ct)}let xt;if(g===0)xt=ss.triangulateShape(U,R);else{let L=[],G=[];for(let B=0;B<g;B++){let V=B/g,Z=d*Math.cos(V*Math.PI/2),st=m*Math.sin(V*Math.PI/2)+x;for(let tt=0,yt=U.length;tt<yt;tt++){let Et=F(U[tt],it[tt],st);wt(Et.x,Et.y,-Z),V===0&&L.push(Et)}for(let tt=0,yt=z;tt<yt;tt++){let Et=R[tt];ct=rt[tt];let I=[];for(let w=0,q=Et.length;w<q;w++){let Q=F(Et[w],ct[w],st);wt(Q.x,Q.y,-Z),V===0&&I.push(Q)}V===0&&G.push(I)}}xt=ss.triangulateShape(L,G)}let Ft=xt.length,zt=m+x;for(let L=0;L<Y;L++){let G=f?F(M[L],Rt[L],zt):M[L];y?(T.copy(S.normals[0]).multiplyScalar(G.x),E.copy(S.binormals[0]).multiplyScalar(G.y),C.copy(v[0]).add(T).add(E),wt(C.x,C.y,C.z)):wt(G.x,G.y,0)}for(let L=1;L<=h;L++)for(let G=0;G<Y;G++){let B=f?F(M[G],Rt[G],zt):M[G];y?(T.copy(S.normals[L]).multiplyScalar(B.x),E.copy(S.binormals[L]).multiplyScalar(B.y),C.copy(v[L]).add(T).add(E),wt(C.x,C.y,C.z)):wt(B.x,B.y,u/h*L)}for(let L=g-1;L>=0;L--){let G=L/g,B=d*Math.cos(G*Math.PI/2),V=m*Math.sin(G*Math.PI/2)+x;for(let Z=0,st=U.length;Z<st;Z++){let tt=F(U[Z],it[Z],V);wt(tt.x,tt.y,u+B)}for(let Z=0,st=R.length;Z<st;Z++){let tt=R[Z];ct=rt[Z];for(let yt=0,Et=tt.length;yt<Et;yt++){let I=F(tt[yt],ct[yt],V);y?wt(I.x,I.y+v[h-1].y,v[h-1].x+B):wt(I.x,I.y,u+B)}}}$(),nt();function $(){let L=s.length/3;if(f){let G=0,B=Y*G;for(let V=0;V<Ft;V++){let Z=xt[V];_t(Z[2]+B,Z[1]+B,Z[0]+B)}G=h+g*2,B=Y*G;for(let V=0;V<Ft;V++){let Z=xt[V];_t(Z[0]+B,Z[1]+B,Z[2]+B)}}else{for(let G=0;G<Ft;G++){let B=xt[G];_t(B[2],B[1],B[0])}for(let G=0;G<Ft;G++){let B=xt[G];_t(B[0]+Y*h,B[1]+Y*h,B[2]+Y*h)}}i.addGroup(L,s.length/3-L,0)}function nt(){let L=s.length/3,G=0;pt(U,G),G+=U.length;for(let B=0,V=R.length;B<V;B++){let Z=R[B];pt(Z,G),G+=Z.length}i.addGroup(L,s.length/3-L,1)}function pt(L,G){let B=L.length;for(;--B>=0;){let V=B,Z=B-1;Z<0&&(Z=L.length-1);for(let st=0,tt=h+g*2;st<tt;st++){let yt=Y*st,Et=Y*(st+1),I=G+V+yt,w=G+Z+yt,q=G+Z+Et,Q=G+V+Et;kt(I,w,q,Q)}}}function wt(L,G,B){l.push(L),l.push(G),l.push(B)}function _t(L,G,B){$t(L),$t(G),$t(B);let V=s.length/3,Z=b.generateTopUV(i,s,V-3,V-2,V-1);D(Z[0]),D(Z[1]),D(Z[2])}function kt(L,G,B,V){$t(L),$t(G),$t(V),$t(G),$t(B),$t(V);let Z=s.length/3,st=b.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);D(st[0]),D(st[1]),D(st[3]),D(st[1]),D(st[2]),D(st[3])}function $t(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function D(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ig(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oh[s.type]().fromJSON(s)),new n(i,t.options)}},ng={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(f,1-m),new Mt(x,1-p)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(d,1-m),new Mt(g,1-p)]}};function ig(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ye=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-b,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,y=b+c*(p+1),S=b+1+c*(p+1),E=b+1+c*p;d.push(v,y,E),d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ei=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+y,1-v),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let v=h[p][b+1],y=h[p][b],S=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(v,y,E),(p!==i-1||l<Math.PI)&&d.push(y,S,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ps=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Za=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ra(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-i;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,l=2*i-e;break;case ih:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+b*o[c+S]+v*o[l+S]+y*o[u+S];return r}},Ka=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ja=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Na;var Bi=class extends Mn{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=io;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="color";var tl=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="number";var el=class extends ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Mn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=io;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Mn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},il=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hd=new il,mr=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,sl=class extends mr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=nr.get(o);u===void 0&&(u=[],nr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=ar("img");function l(){h(),e&&e(this);let u=nr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Pa.remove(`image:${t}`);let f=nr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var So=class extends mr{constructor(t){super(t)}load(t,e,i,s){let r=new Ne,o=new sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var gs=class extends cs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var rl=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ih="\\[\\]\\.:\\/",rg=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",og="[^"+Ih.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",Ph),lg=/(WCOD+)?/.source.replace("WCOD",og),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),ug=new RegExp("^"+ag+lg+cg+hg+"$"),fg=["material","materials","bones","map"],hh=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(t){let e=ug.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=hh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);function Dh(n,t,e,i){let s=dg(i);switch(e){case Mh:return n*t;case yl:return n*t/s.components*s.byteLength;case _l:return n*t/s.components*s.byteLength;case wh:return n*t*2/s.components*s.byteLength;case Ml:return n*t*2/s.components*s.byteLength;case bh:return n*t*3/s.components*s.byteLength;case cn:return n*t*4/s.components*s.byteLength;case bl:return n*t*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Al:return Math.max(n,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case El:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(n){switch(n){case ii:case xh:return{byteLength:1,components:1};case gr:case vh:case xr:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case Vi:case gl:case bn:return{byteLength:4,components:1};case yh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ud(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _g(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,d1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,y1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Kx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:wg,alphamap_pars_fragment:Sg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:Eg,aomap_pars_fragment:Cg,batching_pars_vertex:Rg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Dg,bsdfs:Lg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Bg,color_fragment:kg,color_pars_fragment:Vg,color_pars_vertex:Gg,color_vertex:Hg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:$g,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:_1,lights_fragment_maps:M1,lights_fragment_end:b1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:E1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:I1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:D1,morphinstance_vertex:L1,morphcolor_vertex:U1,morphnormal_vertex:N1,morphtarget_pars_vertex:F1,morphtarget_vertex:z1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:K1,dithering_fragment:j1,dithering_pars_fragment:Q1,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:vx,worldpos_vertex:yx,background_vert:_x,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:Tx,depth_vert:Ax,depth_frag:Ex,distanceRGBA_vert:Cx,distanceRGBA_frag:Rx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Dx,linedashed_frag:Lx,meshbasic_vert:Ux,meshbasic_frag:Nx,meshlambert_vert:Fx,meshlambert_frag:zx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:kx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:$x,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},si={basic:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Je([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Je([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Je([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Je([bt.common,bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Je([bt.lights,bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};si.physical={uniforms:Je([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Kl={r:0,b:0,g:0},Ms=new Qn,tv=new Jt;function ev(n,t,e,i,s,r,o){let a=new ne(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,S=m(v);S===null?p(a,l):S&&S.isColor&&(p(S,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===Ao)?(h===void 0&&(h=new Yt(new ln(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:_s(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Ms)),h.material.toneMapped=le.getTransfer(S.colorSpace)!==pe,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Yt(new Ye(2,2),new Xe({name:"BackgroundMaterial",uniforms:_s(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Kl,Ch(n)),i.buffers.color.setClear(Kl.r,Kl.g,Kl.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:b}}function nv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,R,P,N,z){let U=!1,F=u(N,P,R);r!==F&&(r=F,c(r.object)),U=d(M,N,P,z),U&&m(M,N,P,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(M,R,P,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,R,P){let N=P.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let U=z[R.id];U===void 0&&(U={},z[R.id]=U);let F=U[N];return F===void 0&&(F=f(l()),U[N]=F),F}function f(M){let R=[],P=[],N=[];for(let z=0;z<e;z++)R[z]=0,P[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,R,P,N){let z=r.attributes,U=R.attributes,F=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=z[W],ct=U[W];if(ct===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),rt===void 0||rt.attribute!==ct||ct&&rt.data!==ct.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function m(M,R,P,N){let z={},U=R.attributes,F=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=U[W];rt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let ct={};ct.attribute=rt,rt&&rt.data&&(ct.data=rt.data),z[W]=ct,F++}r.attributes=z,r.attributesNum=F,r.index=N}function x(){let M=r.newAttributes;for(let R=0,P=M.length;R<P;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){let P=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;P[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),z[M]!==R&&(n.vertexAttribDivisor(M,R),z[M]=R)}function b(){let M=r.newAttributes,R=r.enabledAttributes;for(let P=0,N=R.length;P<N;P++)R[P]!==M[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function v(M,R,P,N,z,U,F){F===!0?n.vertexAttribIPointer(M,R,P,z,U):n.vertexAttribPointer(M,R,P,N,z,U)}function y(M,R,P,N){x();let z=N.attributes,U=P.getAttributes(),F=R.defaultAttributeValues;for(let Y in U){let W=U[Y];if(W.location>=0){let it=z[Y];if(it===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){let rt=it.normalized,ct=it.itemSize,Rt=t.get(it);if(Rt===void 0)continue;let xt=Rt.buffer,Ft=Rt.type,zt=Rt.bytesPerElement,$=Ft===n.INT||Ft===n.UNSIGNED_INT||it.gpuType===gl;if(it.isInterleavedBufferAttribute){let nt=it.data,pt=nt.stride,wt=it.offset;if(nt.isInstancedInterleavedBuffer){for(let _t=0;_t<W.locationSize;_t++)p(W.location+_t,nt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let _t=0;_t<W.locationSize;_t++)v(W.location+_t,ct/W.locationSize,Ft,rt,pt*zt,(wt+ct/W.locationSize*_t)*zt,$)}else{if(it.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt,it.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let nt=0;nt<W.locationSize;nt++)v(W.location+nt,ct/W.locationSize,Ft,rt,ct*zt,ct/W.locationSize*nt*zt,$)}}else if(F!==void 0){let rt=F[Y];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(W.location,rt);break;case 3:n.vertexAttrib3fv(W.location,rt);break;case 4:n.vertexAttrib4fv(W.location,rt);break;default:n.vertexAttrib1fv(W.location,rt)}}}}b()}function S(){C();for(let M in i){let R=i[M];for(let P in R){let N=R[P];for(let z in N)h(N[z].object),delete N[z];delete R[P]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let P in R){let N=R[P];for(let z in N)h(N[z].object),delete N[z];delete R[P]}delete i[M.id]}function T(M){for(let R in i){let P=i[R];if(P[M.id]===void 0)continue;let N=P[M.id];for(let z in N)h(N[z].object),delete N[z];delete P[M.id]}}function C(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function iv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==cn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ii&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bn&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:E}}function rv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Kn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,v=b*4,y=p.clippingState||null;l.value=y,y=h(m,f,v,d);for(let S=0;S!==v;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function ov(n){let t=new WeakMap;function e(o,a){return a===dl?o.mapping=xs:a===pl&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dl||a===pl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Va(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var br=4,ud=[.125,.215,.35,.446,.526,.582],Ss=20,Lh=new gs,fd=new ne,Uh=null,Nh=0,Fh=0,zh=!1,ws=(1+Math.sqrt(5))/2,Mr=1/ws,dd=[new O(-ws,Mr,0),new O(ws,Mr,0),new O(-Mr,0,ws),new O(Mr,0,ws),new O(0,ws,-Mr),new O(0,ws,Mr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],av=new O,tc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=av}=r;Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uh,Nh,Fh),this._renderer.xr.enabled=zh,t.scissorTest=!1,jl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:xr,format:cn,colorSpace:as,depthBuffer:!1},s=pd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lv(r)),this._blurMaterial=cv(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Lh)}_sceneToCubeUV(t,e,i,s,r){let l=new Le(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(fd),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new xi({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new Yt(new ln,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(fd),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;jl(s,y*S,v>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===xs||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Lh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dd[(s-r-1)%dd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ss-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ss;g>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);let p=[],b=0;for(let T=0;T<Ss;++T){let C=T/x,_=Math.exp(-C*C/2);p.push(_),T===0?b+=_:T<g&&(b+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-br?s-v+br:0),E=4*(this._cubeSize-y);jl(e,S,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Lh)}};function lv(n){let t=[],e=[],i=[],s=n,r=n-br+1+ud.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-br?l=ud[o-n+br-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,C=E>2?0:-1,_=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(_,x*m*E),v.set(f,g*m*E);let M=[E,E,E,E,E,E];y.set(M,p*m*E)}let S=new ve;S.setAttribute("position",new Kt(b,x)),S.setAttribute("uv",new Kt(v,g)),S.setAttribute("faceIndex",new Kt(y,p)),t.push(S),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pd(n,t,e){let i=new We(n,t,e);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function cv(n,t,e){let i=new Float32Array(Ss),s=new O(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function md(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function gd(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dl||l===pl,h=l===xs||l===vs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new tc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new tc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function uv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,y=b.length;v<y;v+=3){let S=b[v+0],E=b[v+1],T=b[v+2];f.push(S,E,E,T,T,S)}}else if(m!==void 0){let b=m.array;x=m.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let S=v+0,E=v+1,T=v+2;f.push(S,E,E,T,T,S)}}else return;let g=new(Eh(f)?co:lo)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function dv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,t,e){let i=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*u),T=new oo(E,y,S,u);T.type=bn,T.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let R=g[M],P=p[M],N=b[M],z=y*S*4*M;for(let U=0;U<R.count;U++){let F=U*C;d===!0&&(s.fromBufferAttribute(R,U),E[z+F+0]=s.x,E[z+F+1]=s.y,E[z+F+2]=s.z,E[z+F+3]=0),m===!0&&(s.fromBufferAttribute(P,U),E[z+F+4]=s.x,E[z+F+5]=s.y,E[z+F+6]=s.z,E[z+F+7]=0),x===!0&&(s.fromBufferAttribute(N,U),E[z+F+8]=s.x,E[z+F+9]=s.y,E[z+F+10]=s.z,E[z+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Mt(y,S)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Nd=new Ne,xd=new vi(1,1),Fd=new oo,zd=new Oa,Od=new ho,vd=[],yd=[],_d=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nc(n,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),Pe(e,i)}}function bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),Pe(e,i)}}function wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),Pe(e,i)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=Sh,r=xd):r=Nd,e.setTexture2D(t||r,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zd,s)}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Od,s)}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fd,s)}function Fv(n){switch(n){case 5126:return xv;case 35664:return vv;case 35665:return yv;case 35666:return _v;case 35674:return Mv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Sv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function zv(n,t){n.uniform1fv(this.addr,t)}function Ov(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bv(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function kv(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function Vv(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gv(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hv(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wv(n,t){n.uniform1iv(this.addr,t)}function Xv(n,t){n.uniform2iv(this.addr,t)}function qv(n,t){n.uniform3iv(this.addr,t)}function Yv(n,t){n.uniform4iv(this.addr,t)}function Zv(n,t){n.uniform1uiv(this.addr,t)}function Jv(n,t){n.uniform2uiv(this.addr,t)}function $v(n,t){n.uniform3uiv(this.addr,t)}function Kv(n,t){n.uniform4uiv(this.addr,t)}function jv(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nd,r[o])}function Qv(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zd,r[o])}function ty(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Od,r[o])}function ey(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function ny(n){switch(n){case 5126:return zv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Jv;case 36295:return $v;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}var Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fv(e.type)}},kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function wd(n,t){n.seq.push(t),n.map[t.id]=t}function iy(n,t,e){let i=n.name,s=i.length;for(Oh.lastIndex=0;;){let r=Oh.exec(i),o=Oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wd(e,c===void 0?new Bh(a,n,t):new kh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Vh(a),wd(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);iy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sy=37297,ry=0;function oy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Td=new jt;function ay(n){le._getMatrix(Td,le.workingColorSpace,n);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case so:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ad(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+oy(n.getShaderSource(t),a)}else return r}function ly(n,t){let e=ay(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cy(n,t){let e;switch(t){case zf:e="Linear";break;case Of:e="Reinhard";break;case Bf:e="Cineon";break;case kf:e="ACESFilmic";break;case Gf:e="AgX";break;case Hf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new O;function hy(){le.getLuminanceCoefficients(Ql);let n=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function fy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Do(n){return n!==""}function Ed(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(n){return n.replace(py,gy)}var my=new Map;function gy(n,t){let e=te[t];if(e===void 0){let i=my.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gh(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(n){return n.replace(xy,vy)}function vy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function _y(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function My(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function by(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function wy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Sy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yy(e),c=_y(e),h=My(e),u=by(e),f=wy(e),d=uy(e),m=fy(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Do).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Do).join(`
`),p.length>0&&(p+=`
`)):(g=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?te.tonemapping_pars_fragment:"",e.toneMapping!==_i?cy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=Gh(o),o=Ed(o,e),o=Cd(o,e),a=Gh(a),a=Ed(a,e),a=Cd(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+g+o,y=b+p+a,S=Sd(s,s.VERTEX_SHADER,v),E=Sd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(E)||"",U=P.trim(),F=N.trim(),Y=z.trim(),W=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,E);else{let rt=Ad(s,S,"vertex"),ct=Ad(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+rt+`
`+ct)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||Y==="")&&(it=!1);it&&(R.diagnostics={runnable:W,programLog:U,vertexShader:{log:F,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(E),C=new wr(s,x),_=dy(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,sy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var Ty=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wh(t),e.set(t,i)),i}},Wh=class{constructor(t){this.id=Ty++,this.code=t,this.usedTimes=0}};function Ay(n,t,e,i,s,r,o){let a=new ao,l=new Hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,R,P,N){let z=P.fog,U=N.geometry,F=_.isMeshStandardMaterial?P.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),W=Y&&Y.mapping===Ao?Y.image.height:null,it=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=rt!==void 0?rt.length:0,Rt=0;U.morphAttributes.position!==void 0&&(Rt=1),U.morphAttributes.normal!==void 0&&(Rt=2),U.morphAttributes.color!==void 0&&(Rt=3);let xt,Ft,zt,$;if(it){let ue=si[it];xt=ue.vertexShader,Ft=ue.fragmentShader}else xt=_.vertexShader,Ft=_.fragmentShader,l.update(_),zt=l.getVertexShaderID(_),$=l.getFragmentShaderID(_);let nt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),wt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,kt=!!_.map,$t=!!_.matcap,D=!!Y,L=!!_.aoMap,G=!!_.lightMap,B=!!_.bumpMap,V=!!_.normalMap,Z=!!_.displacementMap,st=!!_.emissiveMap,tt=!!_.metalnessMap,yt=!!_.roughnessMap,Et=_.anisotropy>0,I=_.clearcoat>0,w=_.dispersion>0,q=_.iridescence>0,Q=_.sheen>0,lt=_.transmission>0,et=Et&&!!_.anisotropyMap,Ot=I&&!!_.clearcoatMap,mt=I&&!!_.clearcoatNormalMap,Lt=I&&!!_.clearcoatRoughnessMap,Ut=q&&!!_.iridescenceMap,ht=q&&!!_.iridescenceThicknessMap,Ct=Q&&!!_.sheenColorMap,Xt=Q&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,St=!!_.specularColorMap,Qt=!!_.specularIntensityMap,k=lt&&!!_.transmissionMap,dt=lt&&!!_.thicknessMap,vt=!!_.gradientMap,Pt=!!_.alphaMap,ut=_.alphaTest>0,at=!!_.alphaHash,Nt=!!_.extensions,Zt=_i;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let xe={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:xt,fragmentShader:Ft,defines:_.defines,customVertexShaderID:zt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:wt,instancingColor:wt&&N.instanceColor!==null,instancingMorph:wt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:as,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:$t,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:G,bumpMap:B,normalMap:V,displacementMap:f&&Z,emissiveMap:st,normalMapObjectSpace:V&&_.normalMapType===Zf,normalMapTangentSpace:V&&_.normalMapType===Yf,metalnessMap:tt,roughnessMap:yt,anisotropy:Et,anisotropyMap:et,clearcoat:I,clearcoatMap:Ot,clearcoatNormalMap:mt,clearcoatRoughnessMap:Lt,dispersion:w,iridescence:q,iridescenceMap:Ut,iridescenceThicknessMap:ht,sheen:Q,sheenColorMap:Ct,sheenRoughnessMap:Xt,specularMap:Bt,specularColorMap:St,specularIntensityMap:Qt,transmission:lt,transmissionMap:k,thicknessMap:dt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===rs&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ut,alphaHash:at,combine:_.combine,mapUv:kt&&x(_.map.channel),aoMapUv:L&&x(_.aoMap.channel),lightMapUv:G&&x(_.lightMap.channel),bumpMapUv:B&&x(_.bumpMap.channel),normalMapUv:V&&x(_.normalMap.channel),displacementMapUv:Z&&x(_.displacementMap.channel),emissiveMapUv:st&&x(_.emissiveMap.channel),metalnessMapUv:tt&&x(_.metalnessMap.channel),roughnessMapUv:yt&&x(_.roughnessMap.channel),anisotropyMapUv:et&&x(_.anisotropyMap.channel),clearcoatMapUv:Ot&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(_.sheenRoughnessMap.channel),specularMapUv:Bt&&x(_.specularMap.channel),specularColorMapUv:St&&x(_.specularColorMap.channel),specularIntensityMapUv:Qt&&x(_.specularIntensityMap.channel),transmissionMapUv:k&&x(_.transmissionMap.channel),thicknessMapUv:dt&&x(_.thicknessMap.channel),alphaMapUv:Pt&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(V||Et),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(kt||Pt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:st&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Nt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&_.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(b(M,_),v(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=m[_.type],R;if(M){let P=si[M];R=rd.clone(P.uniforms)}else R=_.uniforms;return R}function S(_,M){let R;for(let P=0,N=h.length;P<N;P++){let z=h[P];if(z.cacheKey===M){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Sy(n,M,_,r),h.push(R)),R}function E(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function Ey(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Cy),i.length>1&&i.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ry(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Dd,n.set(i,[o])):s>=r.length?(o=new Dd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ne};break;case"SpotLight":e={position:new O,direction:new O,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dy=0;function Ly(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Uy(n){let t=new Iy,e=Py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Jt,o=new Jt;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,v=0,y=0,S=0,E=0,T=0;c.sort(Ly);for(let _=0,M=c.length;_<M;_++){let R=c[_],P=R.color,N=R.intensity,z=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(R.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(R.sh.coefficients[F],N);T++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,W=e.get(R);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=R.shadow.matrix,b++}i.directional[d]=F,d++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(P).multiplyScalar(N),F.distance=z,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,i.spot[x]=F;let Y=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,Y.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=Y.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=U,y++}x++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(P).multiplyScalar(N),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=F,g++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let Y=R.shadow,W=e.get(R);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=R.shadow.matrix,v++}i.point[m]=F,m++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(N),F.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[p]=F,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=T,i.version=Dy++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ld(n){let t=new Uy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ny(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ld(n),t.set(s,[a])):r>=o.length?(a=new Ld(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Oy(n,t,e){let i=new uo,s=new Mt,r=new Mt,o=new Me,a=new Za({depthPacking:qf}),l=new Ja,c={},h=e.maxTextureSize,u={[mi]:ke,[ke]:mi,[Ze]:Ze},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Fy,fragmentShader:zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(E,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(yi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==ni&&this.type===ni,z=p===ni&&this.type!==ni;for(let U=0,F=E.length;U<F;U++){let Y=E[U],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||N===!0||z===!0){let ct=this.type!==ni?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new We(s.x,s.y,ct),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let rt=W.getViewportCount();for(let ct=0;ct<rt;ct++){let Rt=W.getViewport(ct);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),P.viewport(o),W.updateMatrices(Y,ct),i=W.getFrustum(),y(T,C,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ni&&b(W,C),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(_,M,R)};function b(E,T){let C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new We(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,C,d,x,null)}function v(E,T,C,_){let M=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=M.uuid,N=T.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let U=z[N];U===void 0&&(U=M.clone(),z[N]=U,T.addEventListener("dispose",S)),M=U}if(M.visible=T.visible,M.wireframe=T.wireframe,_===ni?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=C}return M}function y(E,T,C,_,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ni)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let N=t.update(E),z=E.material;if(Array.isArray(z)){let U=N.groups;for(let F=0,Y=U.length;F<Y;F++){let W=U[F],it=z[W.materialIndex];if(it&&it.visible){let rt=v(E,it,_,M);E.onBeforeShadow(n,E,T,C,N,rt,W),n.renderBufferDirect(C,null,N,rt,E,W),E.onAfterShadow(n,E,T,C,N,rt,W)}}}else if(z.visible){let U=v(E,z,_,M);E.onBeforeShadow(n,E,T,C,N,U,null),n.renderBufferDirect(C,null,N,U,E,null),E.onAfterShadow(n,E,T,C,N,U,null)}}let P=E.children;for(let N=0,z=P.length;N<z;N++)y(P[N],T,C,_,M)}function S(E){E.target.removeEventListener("dispose",S);for(let C in c){let _=c[C],M=E.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var By={[ol]:al,[ll]:ul,[cl]:fl,[os]:hl,[al]:ol,[ul]:ll,[fl]:cl,[hl]:os};function ky(n,t){function e(){let k=!1,dt=new Me,vt=null,Pt=new Me(0,0,0,0);return{setMask:function(ut){vt!==ut&&!k&&(n.colorMask(ut,ut,ut,ut),vt=ut)},setLocked:function(ut){k=ut},setClear:function(ut,at,Nt,Zt,xe){xe===!0&&(ut*=Zt,at*=Zt,Nt*=Zt),dt.set(ut,at,Nt,Zt),Pt.equals(dt)===!1&&(n.clearColor(ut,at,Nt,Zt),Pt.copy(dt))},reset:function(){k=!1,vt=null,Pt.set(-1,0,0,0)}}}function i(){let k=!1,dt=!1,vt=null,Pt=null,ut=null;return{setReversed:function(at){if(dt!==at){let Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),dt=at;let Zt=ut;ut=null,this.setClear(Zt)}},getReversed:function(){return dt},setTest:function(at){at?nt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(at){vt!==at&&!k&&(n.depthMask(at),vt=at)},setFunc:function(at){if(dt&&(at=By[at]),Pt!==at){switch(at){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=at}},setLocked:function(at){k=at},setClear:function(at){ut!==at&&(dt&&(at=1-at),n.clearDepth(at),ut=at)},reset:function(){k=!1,vt=null,Pt=null,ut=null,dt=!1}}}function s(){let k=!1,dt=null,vt=null,Pt=null,ut=null,at=null,Nt=null,Zt=null,xe=null;return{setTest:function(ue){k||(ue?nt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(ue){dt!==ue&&!k&&(n.stencilMask(ue),dt=ue)},setFunc:function(ue,li,$n){(vt!==ue||Pt!==li||ut!==$n)&&(n.stencilFunc(ue,li,$n),vt=ue,Pt=li,ut=$n)},setOp:function(ue,li,$n){(at!==ue||Nt!==li||Zt!==$n)&&(n.stencilOp(ue,li,$n),at=ue,Nt=li,Zt=$n)},setLocked:function(ue){k=ue},setClear:function(ue){xe!==ue&&(n.clearStencil(ue),xe=ue)},reset:function(){k=!1,dt=null,vt=null,Pt=null,ut=null,at=null,Nt=null,Zt=null,xe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,S=null,E=null,T=new ne(0,0,0),C=0,_=!1,M=null,R=null,P=null,N=null,z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=Y>=2);let it=null,rt={},ct=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),xt=new Me().fromArray(ct),Ft=new Me().fromArray(Rt);function zt(k,dt,vt,Pt){let ut=new Uint8Array(4),at=n.createTexture();n.bindTexture(k,at),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<vt;Nt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(dt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return at}let $={};$[n.TEXTURE_2D]=zt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(os),B(!1),V(uh),nt(n.CULL_FACE),L(yi);function nt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function pt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function wt(k,dt){return u[k]!==dt?(n.bindFramebuffer(k,dt),u[k]=dt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=dt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function _t(k,dt){let vt=d,Pt=!1;if(k){vt=f.get(dt),vt===void 0&&(vt=[],f.set(dt,vt));let ut=k.textures;if(vt.length!==ut.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Nt=ut.length;at<Nt;at++)vt[at]=n.COLOR_ATTACHMENT0+at;vt.length=ut.length,Pt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(vt)}function kt(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let $t={[Fi]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[yf]:n.FUNC_REVERSE_SUBTRACT};$t[_f]=n.MIN,$t[Mf]=n.MAX;let D={[bf]:n.ZERO,[wf]:n.ONE,[Sf]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[If]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[Af]:n.DST_ALPHA,[Tf]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[Df]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Uf]:n.ONE_MINUS_CONSTANT_ALPHA};function L(k,dt,vt,Pt,ut,at,Nt,Zt,xe,ue){if(k===yi){x===!0&&(pt(n.BLEND),x=!1);return}if(x===!1&&(nt(n.BLEND),x=!0),k!==xf){if(k!==g||ue!==_){if((p!==Fi||y!==Fi)&&(n.blendEquation(n.FUNC_ADD),p=Fi,y=Fi),ue)switch(k){case rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case To:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case To:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,S=null,E=null,T.set(0,0,0),C=0,g=k,_=ue}return}ut=ut||dt,at=at||vt,Nt=Nt||Pt,(dt!==p||ut!==y)&&(n.blendEquationSeparate($t[dt],$t[ut]),p=dt,y=ut),(vt!==b||Pt!==v||at!==S||Nt!==E)&&(n.blendFuncSeparate(D[vt],D[Pt],D[at],D[Nt]),b=vt,v=Pt,S=at,E=Nt),(Zt.equals(T)===!1||xe!==C)&&(n.blendColor(Zt.r,Zt.g,Zt.b,xe),T.copy(Zt),C=xe),g=k,_=!1}function G(k,dt){k.side===Ze?pt(n.CULL_FACE):nt(n.CULL_FACE);let vt=k.side===ke;dt&&(vt=!vt),B(vt),k.blending===rs&&k.transparent===!1?L(yi):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),st(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function B(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function V(k){k!==pf?(nt(n.CULL_FACE),k!==R&&(k===uh?n.cullFace(n.BACK):k===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),R=k}function Z(k){k!==P&&(F&&n.lineWidth(k),P=k)}function st(k,dt,vt){k?(nt(n.POLYGON_OFFSET_FILL),(N!==dt||z!==vt)&&(n.polygonOffset(dt,vt),N=dt,z=vt)):pt(n.POLYGON_OFFSET_FILL)}function tt(k){k?nt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function yt(k){k===void 0&&(k=n.TEXTURE0+U-1),it!==k&&(n.activeTexture(k),it=k)}function Et(k,dt,vt){vt===void 0&&(it===null?vt=n.TEXTURE0+U-1:vt=it);let Pt=rt[vt];Pt===void 0&&(Pt={type:void 0,texture:void 0},rt[vt]=Pt),(Pt.type!==k||Pt.texture!==dt)&&(it!==vt&&(n.activeTexture(vt),it=vt),n.bindTexture(k,dt||$[k]),Pt.type=k,Pt.texture=dt)}function I(){let k=rt[it];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(k){xt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),xt.copy(k))}function Xt(k){Ft.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Ft.copy(k))}function Bt(k,dt){let vt=c.get(dt);vt===void 0&&(vt=new WeakMap,c.set(dt,vt));let Pt=vt.get(k);Pt===void 0&&(Pt=n.getUniformBlockIndex(dt,k.name),vt.set(k,Pt))}function St(k,dt){let Pt=c.get(dt).get(k);l.get(dt)!==Pt&&(n.uniformBlockBinding(dt,Pt,k.__bindingPointIndex),l.set(dt,Pt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,rt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,S=null,E=null,T=new ne(0,0,0),C=0,_=!1,M=null,R=null,P=null,N=null,z=null,xt.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:wt,drawBuffers:_t,useProgram:kt,setBlending:L,setMaterial:G,setFlipSided:B,setCullFace:V,setLineWidth:Z,setPolygonOffset:st,setScissorTest:tt,activeTexture:yt,bindTexture:Et,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Ut,texImage3D:ht,updateUBOMapping:Bt,uniformBlockBinding:St,texStorage2D:mt,texStorage3D:Lt,texSubImage2D:Q,texSubImage3D:lt,compressedTexSubImage2D:et,compressedTexSubImage3D:Ot,scissor:Ct,viewport:Xt,reset:Qt}}function Vy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):ar("canvas")}function x(I,w,q){let Q=1,lt=Et(I);if((lt.width>q||lt.height>q)&&(Q=q/Math.max(lt.width,lt.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let et=Math.floor(Q*lt.width),Ot=Math.floor(Q*lt.height);u===void 0&&(u=m(et,Ot));let mt=w?m(et,Ot):u;return mt.width=et,mt.height=Ot,mt.getContext("2d").drawImage(I,0,0,et,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+et+"x"+Ot+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,w,q,Q,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let et=w;if(w===n.RED&&(q===n.FLOAT&&(et=n.R32F),q===n.HALF_FLOAT&&(et=n.R16F),q===n.UNSIGNED_BYTE&&(et=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.R8UI),q===n.UNSIGNED_SHORT&&(et=n.R16UI),q===n.UNSIGNED_INT&&(et=n.R32UI),q===n.BYTE&&(et=n.R8I),q===n.SHORT&&(et=n.R16I),q===n.INT&&(et=n.R32I)),w===n.RG&&(q===n.FLOAT&&(et=n.RG32F),q===n.HALF_FLOAT&&(et=n.RG16F),q===n.UNSIGNED_BYTE&&(et=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RG8UI),q===n.UNSIGNED_SHORT&&(et=n.RG16UI),q===n.UNSIGNED_INT&&(et=n.RG32UI),q===n.BYTE&&(et=n.RG8I),q===n.SHORT&&(et=n.RG16I),q===n.INT&&(et=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGB8UI),q===n.UNSIGNED_SHORT&&(et=n.RGB16UI),q===n.UNSIGNED_INT&&(et=n.RGB32UI),q===n.BYTE&&(et=n.RGB8I),q===n.SHORT&&(et=n.RGB16I),q===n.INT&&(et=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),q===n.UNSIGNED_INT&&(et=n.RGBA32UI),q===n.BYTE&&(et=n.RGBA8I),q===n.SHORT&&(et=n.RGBA16I),q===n.INT&&(et=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),w===n.RGBA){let Ot=lt?so:le.getTransfer(Q);q===n.FLOAT&&(et=n.RGBA32F),q===n.HALF_FLOAT&&(et=n.RGBA16F),q===n.UNSIGNED_BYTE&&(et=Ot===pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(I,w){let q;return I?w===null||w===Vi||w===vr?q=n.DEPTH24_STENCIL8:w===bn?q=n.DEPTH32F_STENCIL8:w===gr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===vr?q=n.DEPTH_COMPONENT24:w===bn?q=n.DEPTH_COMPONENT32F:w===gr&&(q=n.DEPTH_COMPONENT16),q}function S(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),M(w)}function C(I){let w=i.get(I);if(w.__webglInit===void 0)return;let q=I.source,Q=f.get(q);if(Q){let lt=Q[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&_(I),Object.keys(Q).length===0&&f.delete(q)}i.remove(I)}function _(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let q=I.source,Q=f.get(q);delete Q[w.__cacheKey],o.memory.textures--}function M(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let lt=0;lt<w.__webglFramebuffer[Q].length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[Q][lt]);else n.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[Q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=I.textures;for(let Q=0,lt=q.length;Q<lt;Q++){let et=i.get(q[Q]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(I)}let R=0;function P(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function U(I,w){let q=i.get(I);if(I.isVideoTexture&&tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function F(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){$(q,I,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function Y(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){$(q,I,w);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function W(I,w){let q=i.get(I);if(I.version>0&&q.__version!==I.version){nt(q,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let it={[jn]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},rt={[on]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},ct={[Jf]:n.NEVER,[ed]:n.ALWAYS,[$f]:n.LESS,[Sh]:n.LEQUAL,[Kf]:n.EQUAL,[td]:n.GEQUAL,[jf]:n.GREATER,[Qf]:n.NOTEQUAL};function Rt(I,w){if(w.type===bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===ml||w.magFilter===Eo||w.magFilter===Pn||w.minFilter===vn||w.minFilter===ml||w.minFilter===Eo||w.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,it[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,it[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,it[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,rt[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==Eo&&w.minFilter!==Pn||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function xt(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let Q=w.source,lt=f.get(Q);lt===void 0&&(lt={},f.set(Q,lt));let et=z(w);if(et!==I.__cacheKey){lt[et]===void 0&&(lt[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[et].usedTimes++;let Ot=lt[I.__cacheKey];Ot!==void 0&&(lt[I.__cacheKey].usedTimes--,Ot.usedTimes===0&&_(w)),I.__cacheKey=et,I.__webglTexture=lt[et].texture}return q}function Ft(I,w,q){return Math.floor(Math.floor(I/q)/w)}function zt(I,w,q,Q){let et=I.updateRanges;if(et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,Q,w.data);else{et.sort((ht,Ct)=>ht.start-Ct.start);let Ot=0;for(let ht=1;ht<et.length;ht++){let Ct=et[Ot],Xt=et[ht],Bt=Ct.start+Ct.count,St=Ft(Xt.start,w.width,4),Qt=Ft(Ct.start,w.width,4);Xt.start<=Bt+1&&St===Qt&&Ft(Xt.start+Xt.count-1,w.width,4)===St?Ct.count=Math.max(Ct.count,Xt.start+Xt.count-Ct.start):(++Ot,et[Ot]=Xt)}et.length=Ot+1;let mt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ht=0,Ct=et.length;ht<Ct;ht++){let Xt=et[ht],Bt=Math.floor(Xt.start/4),St=Math.ceil(Xt.count/4),Qt=Bt%w.width,k=Math.floor(Bt/w.width),dt=St,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,Qt,k,dt,vt,q,Q,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function $(I,w,q){let Q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=n.TEXTURE_3D);let lt=xt(I,w),et=w.source;e.bindTexture(Q,I.__webglTexture,n.TEXTURE0+q);let Ot=i.get(et);if(et.version!==Ot.__version||lt===!0){e.activeTexture(n.TEXTURE0+q);let mt=le.getPrimaries(le.workingColorSpace),Lt=w.colorSpace===Mi?null:le.getPrimaries(w.colorSpace),Ut=w.colorSpace===Mi||mt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ht=x(w.image,!1,s.maxTextureSize);ht=yt(w,ht);let Ct=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),Bt=v(w.internalFormat,Ct,Xt,w.colorSpace,w.isVideoTexture);Rt(Q,w);let St,Qt=w.mipmaps,k=w.isVideoTexture!==!0,dt=Ot.__version===void 0||lt===!0,vt=et.dataReady,Pt=S(w,ht);if(w.isDepthTexture)Bt=y(w.format===yr,w.type),dt&&(k?e.texStorage2D(n.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Ct,Xt,null));else if(w.isDataTexture)if(Qt.length>0){k&&dt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Qt[0].width,Qt[0].height);for(let ut=0,at=Qt.length;ut<at;ut++)St=Qt[ut],k?vt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,St.width,St.height,Ct,Xt,St.data):e.texImage2D(n.TEXTURE_2D,ut,Bt,St.width,St.height,0,Ct,Xt,St.data);w.generateMipmaps=!1}else k?(dt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ht.width,ht.height),vt&&zt(w,ht,Ct,Xt)):e.texImage2D(n.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Ct,Xt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,Qt[0].width,Qt[0].height,ht.depth);for(let ut=0,at=Qt.length;ut<at;ut++)if(St=Qt[ut],w.format!==cn)if(Ct!==null)if(k){if(vt)if(w.layerUpdates.size>0){let Nt=Dh(St.width,St.height,w.format,w.type);for(let Zt of w.layerUpdates){let xe=St.data.subarray(Zt*Nt/St.data.BYTES_PER_ELEMENT,(Zt+1)*Nt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Zt,St.width,St.height,1,Ct,xe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,Ct,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Bt,St.width,St.height,ht.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,St.width,St.height,ht.depth,Ct,Xt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Bt,St.width,St.height,ht.depth,0,Ct,Xt,St.data)}else{k&&dt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,Qt[0].width,Qt[0].height);for(let ut=0,at=Qt.length;ut<at;ut++)St=Qt[ut],w.format!==cn?Ct!==null?k?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,St.width,St.height,Ct,St.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Bt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?vt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,St.width,St.height,Ct,Xt,St.data):e.texImage2D(n.TEXTURE_2D,ut,Bt,St.width,St.height,0,Ct,Xt,St.data)}else if(w.isDataArrayTexture)if(k){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,ht.width,ht.height,ht.depth),vt)if(w.layerUpdates.size>0){let ut=Dh(ht.width,ht.height,w.format,w.type);for(let at of w.layerUpdates){let Nt=ht.data.subarray(at*ut/ht.data.BYTES_PER_ELEMENT,(at+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ht.width,ht.height,1,Ct,Xt,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Xt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,Ct,Xt,ht.data);else if(w.isData3DTexture)k?(dt&&e.texStorage3D(n.TEXTURE_3D,Pt,Bt,ht.width,ht.height,ht.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,Xt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,Ct,Xt,ht.data);else if(w.isFramebufferTexture){if(dt)if(k)e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ht.width,ht.height);else{let ut=ht.width,at=ht.height;for(let Nt=0;Nt<Pt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Bt,ut,at,0,Ct,Xt,null),ut>>=1,at>>=1}}else if(Qt.length>0){if(k&&dt){let ut=Et(Qt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ut.width,ut.height)}for(let ut=0,at=Qt.length;ut<at;ut++)St=Qt[ut],k?vt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Ct,Xt,St):e.texImage2D(n.TEXTURE_2D,ut,Bt,Ct,Xt,St);w.generateMipmaps=!1}else if(k){if(dt){let ut=Et(ht);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ut.width,ut.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Xt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Ct,Xt,ht);g(w)&&p(Q),Ot.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function nt(I,w,q){if(w.image.length!==6)return;let Q=xt(I,w),lt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);let et=i.get(lt);if(lt.version!==et.__version||Q===!0){e.activeTexture(n.TEXTURE0+q);let Ot=le.getPrimaries(le.workingColorSpace),mt=w.colorSpace===Mi?null:le.getPrimaries(w.colorSpace),Lt=w.colorSpace===Mi||Ot===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let at=0;at<6;at++)!Ut&&!ht?Ct[at]=x(w.image[at],!0,s.maxCubemapSize):Ct[at]=ht?w.image[at].image:w.image[at],Ct[at]=yt(w,Ct[at]);let Xt=Ct[0],Bt=r.convert(w.format,w.colorSpace),St=r.convert(w.type),Qt=v(w.internalFormat,Bt,St,w.colorSpace),k=w.isVideoTexture!==!0,dt=et.__version===void 0||Q===!0,vt=lt.dataReady,Pt=S(w,Xt);Rt(n.TEXTURE_CUBE_MAP,w);let ut;if(Ut){k&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Qt,Xt.width,Xt.height);for(let at=0;at<6;at++){ut=Ct[at].mipmaps;for(let Nt=0;Nt<ut.length;Nt++){let Zt=ut[Nt];w.format!==cn?Bt!==null?k?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Zt.width,Zt.height,Bt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,Qt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Zt.width,Zt.height,Bt,St,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,Qt,Zt.width,Zt.height,0,Bt,St,Zt.data)}}}else{if(ut=w.mipmaps,k&&dt){ut.length>0&&Pt++;let at=Et(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Qt,at.width,at.height)}for(let at=0;at<6;at++)if(ht){k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ct[at].width,Ct[at].height,Bt,St,Ct[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Qt,Ct[at].width,Ct[at].height,0,Bt,St,Ct[at].data);for(let Nt=0;Nt<ut.length;Nt++){let xe=ut[Nt].image[at].image;k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,xe.width,xe.height,Bt,St,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,Qt,xe.width,xe.height,0,Bt,St,xe.data)}}else{k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Bt,St,Ct[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Qt,Bt,St,Ct[at]);for(let Nt=0;Nt<ut.length;Nt++){let Zt=ut[Nt];k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,Bt,St,Zt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,Qt,Bt,St,Zt.image[at])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),et.__version=lt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pt(I,w,q,Q,lt,et){let Ot=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),Lt=v(q.internalFormat,Ot,mt,q.colorSpace),Ut=i.get(w),ht=i.get(q);if(ht.__renderTarget=w,!Ut.__hasExternalTextures){let Ct=Math.max(1,w.width>>et),Xt=Math.max(1,w.height>>et);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,et,Lt,Ct,Xt,w.depth,0,Ot,mt,null):e.texImage2D(lt,et,Lt,Ct,Xt,0,Ot,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,lt,ht.__webglTexture,0,Z(w)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,lt,ht.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(I,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Q=w.depthTexture,lt=Q&&Q.isDepthTexture?Q.type:null,et=y(w.stencilBuffer,lt),Ot=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=Z(w);st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,et,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,I)}else{let Q=w.textures;for(let lt=0;lt<Q.length;lt++){let et=Q[lt],Ot=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),Lt=v(et.internalFormat,Ot,mt,et.colorSpace),Ut=Z(w);q&&st(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Lt,w.width,w.height):st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let lt=Q.__webglTexture,et=Z(w);if(w.depthTexture.format===rr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(w.depthTexture.format===yr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function kt(I){let w=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",lt)};Q.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=I.texture.mipmaps;Q&&Q.length>0?_t(w.__webglFramebuffer[0],I):_t(w.__webglFramebuffer,I)}else if(q){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=n.createRenderbuffer(),wt(w.__webglDepthbuffer[Q],I,!1);else{let lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,et)}}else{let Q=I.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),wt(w.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,w,q){let Q=i.get(I);w!==void 0&&pt(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&kt(I)}function D(I){let w=I.texture,q=i.get(I),Q=i.get(w);I.addEventListener("dispose",T);let lt=I.textures,et=I.isWebGLCubeRenderTarget===!0,Ot=lt.length>1;if(Ot||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=w.version,o.memory.textures++),et){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Lt=0;Lt<w.mipmaps.length;Lt++)q.__webglFramebuffer[mt][Lt]=n.createFramebuffer()}else q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)q.__webglFramebuffer[mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let mt=0,Lt=lt.length;mt<Lt;mt++){let Ut=i.get(lt[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&st(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<lt.length;mt++){let Lt=lt[mt];q.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);let Ut=r.convert(Lt.format,Lt.colorSpace),ht=r.convert(Lt.type),Ct=v(Lt.internalFormat,Ut,ht,Lt.colorSpace,I.isXRRenderTarget===!0),Xt=Z(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Ct,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)pt(q.__webglFramebuffer[mt][Lt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt);else pt(q.__webglFramebuffer[mt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let mt=0,Lt=lt.length;mt<Lt;mt++){let Ut=lt[mt],ht=i.get(Ut),Ct=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ht.__webglTexture),Rt(Ct,Ut),pt(q.__webglFramebuffer,I,Ut,n.COLOR_ATTACHMENT0+mt,Ct,0),g(Ut)&&p(Ct)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),Rt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)pt(q.__webglFramebuffer[Lt],I,w,n.COLOR_ATTACHMENT0,mt,Lt);else pt(q.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,mt,0);g(w)&&p(mt),e.unbindTexture()}I.depthBuffer&&kt(I)}function L(I){let w=I.textures;for(let q=0,Q=w.length;q<Q;q++){let lt=w[q];if(g(lt)){let et=b(I),Ot=i.get(lt).__webglTexture;e.bindTexture(et,Ot),p(et),e.unbindTexture()}}}let G=[],B=[];function V(I){if(I.samples>0){if(st(I)===!1){let w=I.textures,q=I.width,Q=I.height,lt=n.COLOR_BUFFER_BIT,et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(I),mt=w.length>1;if(mt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Lt=I.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let ht=i.get(w[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,lt,n.NEAREST),l===!0&&(G.length=0,B.length=0,G.push(n.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(G.push(et),B.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let ht=i.get(w[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Z(I){return Math.min(s.maxSamples,I.samples)}function st(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function yt(I,w){let q=I.colorSpace,Q=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==as&&q!==Mi&&(le.getTransfer(q)===pe?(Q!==cn||lt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=$t,this.setupRenderTarget=D,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=st}function Gy(n,t){function e(i,s=Mi){let r,o=le.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return n.BYTE;if(i===vh)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===bh)return n.RGB;if(i===cn)return n.RGBA;if(i===rr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===yl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===wh)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Co||i===Ro||i===Io||i===Po)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===Sl||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Cl||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Cl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Il||i===Pl||i===Dl||i===Ll||i===Ul||i===Nl||i===Fl||i===zl||i===Ol||i===Bl||i===kl||i===Vl||i===Gl||i===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Zl||i===Jl||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xe({vertexShader:Hy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Xh,p={},b=e.getContextAttributes(),v=null,y=null,S=[],E=[],T=new Mt,C=null,_=new Le;_.viewport=new Me;let M=new Le;M.viewport=new Me;let R=[_,M],P=new rl,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=S[$];return nt===void 0&&(nt=new hr,S[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=S[$];return nt===void 0&&(nt=new hr,S[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=S[$];return nt===void 0&&(nt=new hr,S[$]=nt),nt.getHandSpace()};function U($){let nt=E.indexOf($.inputSource);if(nt===-1)return;let pt=S[nt];pt!==void 0&&(pt.update($.inputSource,$.frame,c||o),pt.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<S.length;$++){let nt=E[$];nt!==null&&(E[$]=null,S[$].disconnect(nt))}N=null,z=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,wt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=b.stencil?yr:rr,wt=b.stencil?vr:Vi);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new We(f.textureWidth,f.textureHeight,{format:cn,type:ii,depthTexture:new vi(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new We(d.framebufferWidth,d.framebufferHeight,{format:cn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let nt=0;nt<$.removed.length;nt++){let pt=$.removed[nt],wt=E.indexOf(pt);wt>=0&&(E[wt]=null,S[wt].disconnect(pt))}for(let nt=0;nt<$.added.length;nt++){let pt=$.added[nt],wt=E.indexOf(pt);if(wt===-1){for(let kt=0;kt<S.length;kt++)if(kt>=E.length){E.push(pt),wt=kt;break}else if(E[kt]===null){E[kt]=pt,wt=kt;break}if(wt===-1)break}let _t=S[wt];_t&&_t.connect(pt)}}let W=new O,it=new O;function rt($,nt,pt){W.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(pt.matrixWorld);let wt=W.distanceTo(it),_t=nt.projectionMatrix.elements,kt=pt.projectionMatrix.elements,$t=_t[14]/(_t[10]-1),D=_t[14]/(_t[10]+1),L=(_t[9]+1)/_t[5],G=(_t[9]-1)/_t[5],B=(_t[8]-1)/_t[0],V=(kt[8]+1)/kt[0],Z=$t*B,st=$t*V,tt=wt/(-B+V),yt=tt*-B;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(yt),$.translateZ(tt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_t[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Et=$t+tt,I=D+tt,w=Z-yt,q=st+(wt-yt),Q=L*D/I*Et,lt=G*D/I*Et;$.projectionMatrix.makePerspective(w,q,Q,lt,Et,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ct($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,pt=$.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),P.near=M.near=_.near=nt,P.far=M.far=_.far=pt,(N!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,z=P.far),P.layers.mask=$.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let wt=$.parent,_t=P.cameras;ct(P,wt);for(let kt=0;kt<_t.length;kt++)ct(_t[kt],wt);_t.length===2?rt(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),Rt($,P,wt)};function Rt($,nt,pt){pt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return p[$]};let xt=null;function Ft($,nt){if(h=nt.getViewerPose(c||o),m=nt,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let wt=!1;pt.length!==P.cameras.length&&(P.cameras.length=0,wt=!0);for(let D=0;D<pt.length;D++){let L=pt[D],G=null;if(d!==null)G=d.getViewport(L);else{let V=u.getViewSubImage(f,L);G=V.viewport,D===0&&(t.setRenderTargetTextures(y,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(y))}let B=R[D];B===void 0&&(B=new Le,B.layers.enable(D),B.viewport=new Me,R[D]=B),B.matrix.fromArray(L.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(L.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(G.x,G.y,G.width,G.height),D===0&&(P.matrix.copy(B.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),wt===!0&&P.cameras.push(B)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(pt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<pt.length;D++){let L=pt[D].camera;if(L){let G=p[L];G||(G=new fo,p[L]=G);let B=u.getCameraImage(L);G.sourceTexture=B}}}}for(let pt=0;pt<S.length;pt++){let wt=E[pt],_t=S[pt];wt!==null&&_t!==void 0&&_t.update(wt,nt,c||o)}xt&&xt($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let zt=new Ud;zt.setAnimationLoop(Ft),this.setAnimationLoop=function($){xt=$},this.dispose=function(){}}},bs=new Qn,Xy=new Jt;function qy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ch(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,y=b.envMapRotation;v&&(g.envMap.value=v,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(bs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(b,S);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let v=u();b.__bindingPointIndex=v;let y=n.createBuffer(),S=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],y=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,T=y.length;E<T;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,M=C.length;_<M;_++){let R=C[_];if(d(R,E,_,S)===!0){let P=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],z=0;for(let U=0;U<N.length;U++){let F=N[U],Y=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+z,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,y,S){let E=b.value,T=v+"_"+y;if(S[T]===void 0)return typeof E=="number"||typeof E=="boolean"?S[T]=E:S[T]=E.clone(),!0;{let C=S[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return S[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(b){let v=b.uniforms,y=0,S=16;for(let T=0,C=v.length;T<C;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,R=_.length;M<R;M++){let P=_[M],N=Array.isArray(P.value)?P.value:[P.value];for(let z=0,U=N.length;z<U;z++){let F=N[z],Y=x(F),W=y%S,it=W%Y.boundary,rt=W+it;y+=it,rt!==0&&S-rt<Y.storage&&(y+=S-rt),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=Y.storage}}}let E=y%S;return E>0&&(y+=S-E),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ec=class{constructor(t={}){let{canvas:e=nd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Be;let E=0,T=0,C=null,_=-1,M=null,R=new Me,P=new Me,N=null,z=new ne(0),U=0,F=e.width,Y=e.height,W=1,it=null,rt=null,ct=new Me(0,0,F,Y),Rt=new Me(0,0,F,Y),xt=!1,Ft=new uo,zt=!1,$=!1,nt=new Jt,pt=new O,wt=new Me,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function $t(){return C===null?W:1}let D=i;function L(A,H){return e.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){let H="webgl2";if(D=L(H,A),D===null)throw L(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let G,B,V,Z,st,tt,yt,Et,I,w,q,Q,lt,et,Ot,mt,Lt,Ut,ht,Ct,Xt,Bt,St,Qt;function k(){G=new uv(D),G.init(),Bt=new Gy(D,G),B=new sv(D,G,t,Bt),V=new ky(D,G),B.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),Z=new pv(D),st=new Ey,tt=new Vy(D,G,V,st,B,Bt,Z),yt=new ov(y),Et=new hv(y),I=new _g(D),St=new nv(D,I),w=new fv(D,I,Z,St),q=new gv(D,w,I,Z),ht=new mv(D,B,tt),mt=new rv(st),Q=new Ay(y,yt,Et,G,B,St,mt),lt=new qy(y,st),et=new Ry,Ot=new Ny(G),Ut=new ev(y,yt,Et,V,q,d,l),Lt=new Oy(y,q,B),Qt=new Yy(D,Z,B,V),Ct=new iv(D,G,Z),Xt=new dv(D,G,Z),Z.programs=Q.programs,y.capabilities=B,y.extensions=G,y.properties=st,y.renderLists=et,y.shadowMap=Lt,y.state=V,y.info=Z}k();let dt=new qh(y,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=G.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=G.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(F,Y,!1))},this.getSize=function(A){return A.set(F,Y)},this.setSize=function(A,H,K=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,Y=H,e.width=Math.floor(A*W),e.height=Math.floor(H*W),K===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(F*W,Y*W).floor()},this.setDrawingBufferSize=function(A,H,K){F=A,Y=H,W=K,e.width=Math.floor(A*K),e.height=Math.floor(H*K),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,H,K,j){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,H,K,j),V.viewport(R.copy(ct).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Rt)},this.setScissor=function(A,H,K,j){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,H,K,j),V.scissor(P.copy(Rt).multiplyScalar(W).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){V.setScissorTest(xt=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,K=!0){let j=0;if(A){let X=!1;if(C!==null){let ft=C.texture.format;X=ft===bl||ft===Ml||ft===_l}if(X){let ft=C.texture.type,Tt=ft===ii||ft===Vi||ft===gr||ft===vr||ft===xl||ft===vl,Dt=Ut.getClearColor(),It=Ut.getClearAlpha(),Wt=Dt.r,qt=Dt.g,Vt=Dt.b;Tt?(m[0]=Wt,m[1]=qt,m[2]=Vt,m[3]=It,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Wt,x[1]=qt,x[2]=Vt,x[3]=It,D.clearBufferiv(D.COLOR,0,x))}else j|=D.COLOR_BUFFER_BIT}H&&(j|=D.DEPTH_BUFFER_BIT),K&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ut.dispose(),et.dispose(),Ot.dispose(),st.dispose(),yt.dispose(),Et.dispose(),q.dispose(),St.dispose(),Qt.dispose(),Q.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",$n),dt.removeEventListener("sessionend",zu),Ki.stop()};function vt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=Z.autoReset,H=Lt.enabled,K=Lt.autoUpdate,j=Lt.needsUpdate,X=Lt.type;k(),Z.autoReset=A,Lt.enabled=H,Lt.autoUpdate=K,Lt.needsUpdate=j,Lt.type=X}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let H=A.target;H.removeEventListener("dispose",at),Nt(H)}function Nt(A){Zt(A),st.remove(A)}function Zt(A){let H=st.get(A).programs;H!==void 0&&(H.forEach(function(K){Q.releaseProgram(K)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,K,j,X,ft){H===null&&(H=_t);let Tt=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Gm(A,H,K,j,X);V.setMaterial(j,Tt);let It=K.index,Wt=1;if(j.wireframe===!0){if(It=w.getWireframeAttribute(K),It===void 0)return;Wt=2}let qt=K.drawRange,Vt=K.attributes.position,ie=qt.start*Wt,me=(qt.start+qt.count)*Wt;ft!==null&&(ie=Math.max(ie,ft.start*Wt),me=Math.min(me,(ft.start+ft.count)*Wt)),It!==null?(ie=Math.max(ie,0),me=Math.min(me,It.count)):Vt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Vt.count));let Ae=me-ie;if(Ae<0||Ae===1/0)return;St.setup(X,j,Dt,K,It);let ye,ge=Ct;if(It!==null&&(ye=I.get(It),ge=Xt,ge.setIndex(ye)),X.isMesh)j.wireframe===!0?(V.setLineWidth(j.wireframeLinewidth*$t()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(X.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),V.setLineWidth(Gt*$t()),X.isLineSegments?ge.setMode(D.LINES):X.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else X.isPoints?ge.setMode(D.POINTS):X.isSprite&&ge.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gt=X._multiDrawStarts,be=X._multiDrawCounts,ce=X._multiDrawCount,pn=It?I.get(It).bytesPerElement:1,Gs=st.get(j).currentProgram.getUniforms();for(let mn=0;mn<ce;mn++)Gs.setValue(D,"_gl_DrawID",mn),ge.render(Gt[mn]/pn,be[mn])}else if(X.isInstancedMesh)ge.renderInstances(ie,Ae,X.count);else if(K.isInstancedBufferGeometry){let Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,Gt);ge.renderInstances(ie,Ae,be)}else ge.render(ie,Ae)};function xe(A,H,K){A.transparent===!0&&A.side===Ze&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,aa(A,H,K),A.side=mi,A.needsUpdate=!0,aa(A,H,K),A.side=Ze):aa(A,H,K)}this.compile=function(A,H,K=null){K===null&&(K=A),p=Ot.get(K),p.init(H),v.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let Dt=ft[Tt];xe(Dt,K,X),j.add(Dt)}else xe(ft,K,X),j.add(ft)}),p=v.pop(),j},this.compileAsync=function(A,H,K=null){let j=this.compile(A,H,K);return new Promise(X=>{function ft(){if(j.forEach(function(Tt){st.get(Tt).currentProgram.isReady()&&j.delete(Tt)}),j.size===0){X(A);return}setTimeout(ft,10)}G.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ue=null;function li(A){ue&&ue(A)}function $n(){Ki.stop()}function zu(){Ki.start()}let Ki=new Ud;Ki.setAnimationLoop(li),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(A){ue=A,dt.setAnimationLoop(A),A===null?Ki.stop():Ki.start()},dt.addEventListener("sessionstart",$n),dt.addEventListener("sessionend",zu),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,H,C),p=Ot.get(A,v.length),p.init(H),v.push(p),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ft.setFromProjectionMatrix(nt,Vn,H.reversedDepth),$=this.localClippingEnabled,zt=mt.init(this.clippingPlanes,$),g=et.get(A,b.length),g.init(),b.push(g),dt.enabled===!0&&dt.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&Rc(ft,H,-1/0,y.sortObjects)}Rc(A,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(it,rt),kt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,kt&&Ut.addToRenderList(g,A),this.info.render.frame++,zt===!0&&mt.beginShadows();let K=p.state.shadowsArray;Lt.render(K,A,H),zt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(p.setupLights(),H.isArrayCamera){let ft=H.cameras;if(X.length>0)for(let Tt=0,Dt=ft.length;Tt<Dt;Tt++){let It=ft[Tt];Bu(j,X,A,It)}kt&&Ut.render(A);for(let Tt=0,Dt=ft.length;Tt<Dt;Tt++){let It=ft[Tt];Ou(g,A,It,It.viewport)}}else X.length>0&&Bu(j,X,A,H),kt&&Ut.render(A),Ou(g,A,H);C!==null&&T===0&&(tt.updateMultisampleRenderTarget(C),tt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,H),St.resetDefaultState(),_=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],zt===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Rc(A,H,K,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ft.intersectsSprite(A)){j&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);let Tt=q.update(A),Dt=A.material;Dt.visible&&g.push(A,Tt,Dt,K,wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ft.intersectsObject(A))){let Tt=q.update(A),Dt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),wt.copy(Tt.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Dt)){let It=Tt.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){let Vt=It[Wt],ie=Dt[Vt.materialIndex];ie&&ie.visible&&g.push(A,Tt,ie,K,wt.z,Vt)}}else Dt.visible&&g.push(A,Tt,Dt,K,wt.z,null)}}let ft=A.children;for(let Tt=0,Dt=ft.length;Tt<Dt;Tt++)Rc(ft[Tt],H,K,j)}function Ou(A,H,K,j){let X=A.opaque,ft=A.transmissive,Tt=A.transparent;p.setupLightsView(K),zt===!0&&mt.setGlobalState(y.clippingPlanes,K),j&&V.viewport(R.copy(j)),X.length>0&&oa(X,H,K),ft.length>0&&oa(ft,H,K),Tt.length>0&&oa(Tt,H,K),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Bu(A,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new We(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?xr:ii,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ft=p.state.transmissionRenderTarget[j.id],Tt=j.viewport||R;ft.setSize(Tt.z*y.transmissionResolutionScale,Tt.w*y.transmissionResolutionScale);let Dt=y.getRenderTarget(),It=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(ft),y.getClearColor(z),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),kt&&Ut.render(K);let qt=y.toneMapping;y.toneMapping=_i;let Vt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),zt===!0&&mt.setGlobalState(y.clippingPlanes,j),oa(A,K,j),tt.updateMultisampleRenderTarget(ft),tt.updateRenderTargetMipmap(ft),G.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let me=0,Ae=H.length;me<Ae;me++){let ye=H[me],ge=ye.object,Gt=ye.geometry,be=ye.material,ce=ye.group;if(be.side===Ze&&ge.layers.test(j.layers)){let pn=be.side;be.side=ke,be.needsUpdate=!0,ku(ge,K,j,Gt,be,ce),be.side=pn,be.needsUpdate=!0,ie=!0}}ie===!0&&(tt.updateMultisampleRenderTarget(ft),tt.updateRenderTargetMipmap(ft))}y.setRenderTarget(Dt,It,Wt),y.setClearColor(z,U),Vt!==void 0&&(j.viewport=Vt),y.toneMapping=qt}function oa(A,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let X=0,ft=A.length;X<ft;X++){let Tt=A[X],Dt=Tt.object,It=Tt.geometry,Wt=Tt.group,qt=Tt.material;qt.allowOverride===!0&&j!==null&&(qt=j),Dt.layers.test(K.layers)&&ku(Dt,H,K,It,qt,Wt)}}function ku(A,H,K,j,X,ft){A.onBeforeRender(y,H,K,j,X,ft),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(y,H,K,j,A,ft),X.transparent===!0&&X.side===Ze&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,y.renderBufferDirect(K,H,j,X,A,ft),X.side=mi,X.needsUpdate=!0,y.renderBufferDirect(K,H,j,X,A,ft),X.side=Ze):y.renderBufferDirect(K,H,j,X,A,ft),A.onAfterRender(y,H,K,j,X,ft)}function aa(A,H,K){H.isScene!==!0&&(H=_t);let j=st.get(A),X=p.state.lights,ft=p.state.shadowsArray,Tt=X.state.version,Dt=Q.getParameters(A,X.state,ft,H,K),It=Q.getProgramCacheKey(Dt),Wt=j.programs;j.environment=A.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(A.isMeshStandardMaterial?Et:yt).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",at),Wt=new Map,j.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===Tt)return Gu(A,Dt),qt}else Dt.uniforms=Q.getUniforms(A),A.onBeforeCompile(Dt,y),qt=Q.acquireProgram(Dt,It),Wt.set(It,qt),j.uniforms=Dt.uniforms;let Vt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),Gu(A,Dt),j.needsLights=Wm(A),j.lightsStateVersion=Tt,j.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=qt,j.uniformsList=null,qt}function Vu(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=wr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Gu(A,H){let K=st.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Gm(A,H,K,j,X){H.isScene!==!0&&(H=_t),tt.resetTextureUnits();let ft=H.fog,Tt=j.isMeshStandardMaterial?H.environment:null,Dt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:as,It=(j.isMeshStandardMaterial?Et:yt).get(j.envMap||Tt),Wt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,me=!!K.morphAttributes.color,Ae=_i;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ge=ye!==void 0?ye.length:0,Gt=st.get(j),be=p.state.lights;if(zt===!0&&($===!0||A!==M)){let tn=A===M&&j.id===_;mt.setState(j,A,tn)}let ce=!1;j.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==be.state.version||Gt.outputColorSpace!==Dt||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==It||j.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==qt||Gt.morphTargets!==Vt||Gt.morphNormals!==ie||Gt.morphColors!==me||Gt.toneMapping!==Ae||Gt.morphTargetsCount!==ge)&&(ce=!0):(ce=!0,Gt.__version=j.version);let pn=Gt.currentProgram;ce===!0&&(pn=aa(j,H,X));let Gs=!1,mn=!1,Xr=!1,we=pn.getUniforms(),En=Gt.uniforms;if(V.useProgram(pn.program)&&(Gs=!0,mn=!0,Xr=!0),j.id!==_&&(_=j.id,mn=!0),Gs||M!==A){V.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",A.projectionMatrix),we.setValue(D,"viewMatrix",A.matrixWorldInverse);let rn=we.map.cameraPosition;rn!==void 0&&rn.setValue(D,pt.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,mn=!0,Xr=!0)}if(X.isSkinnedMesh){we.setOptional(D,X,"bindMatrix"),we.setOptional(D,X,"bindMatrixInverse");let tn=X.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(D,"boneTexture",tn.boneTexture,tt))}X.isBatchedMesh&&(we.setOptional(D,X,"batchingTexture"),we.setValue(D,"batchingTexture",X._matricesTexture,tt),we.setOptional(D,X,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",X._indirectTexture,tt),we.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",X._colorsTexture,tt));let Cn=K.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ht.update(X,K,pn),(mn||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,we.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(En.envMap.value=It,En.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),mn&&(we.setValue(D,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Hm(En,Xr),ft&&j.fog===!0&&lt.refreshFogUniforms(En,ft),lt.refreshMaterialUniforms(En,j,W,Y,p.state.transmissionRenderTarget[A.id]),wr.upload(D,Vu(Gt),En,tt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wr.upload(D,Vu(Gt),En,tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(D,"center",X.center),we.setValue(D,"modelViewMatrix",X.modelViewMatrix),we.setValue(D,"normalMatrix",X.normalMatrix),we.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let tn=j.uniformsGroups;for(let rn=0,Ic=tn.length;rn<Ic;rn++){let ji=tn[rn];Qt.update(ji,pn),Qt.bind(ji,pn)}}return pn}function Hm(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Wm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,H,K){let j=st.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=H,st.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let K=st.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let Xm=D.createFramebuffer();this.setRenderTarget=function(A,H=0,K=0){C=A,E=H,T=K;let j=!0,X=null,ft=!1,Tt=!1;if(A){let It=st.get(A);if(It.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(It.__webglFramebuffer===void 0)tt.setupRenderTarget(A);else if(It.__hasExternalTextures)tt.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(It.__boundDepthTexture!==Vt){if(Vt!==null&&st.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(A)}}let Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);let qt=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?X=qt[H][K]:X=qt[H],ft=!0):A.samples>0&&tt.useMultisampledRTT(A)===!1?X=st.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[K]:X=qt,R.copy(A.viewport),P.copy(A.scissor),N=A.scissorTest}else R.copy(ct).multiplyScalar(W).floor(),P.copy(Rt).multiplyScalar(W).floor(),N=xt;if(K!==0&&(X=Xm),V.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&V.drawBuffers(A,X),V.viewport(R),V.scissor(P),V.setScissorTest(N),ft){let It=st.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,K)}else if(Tt){let It=H;for(let Wt=0;Wt<A.textures.length;Wt++){let qt=st.get(A.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,K,It)}}else if(A!==null&&K!==0){let It=st.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(A,H,K,j,X,ft,Tt,Dt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){V.bindFramebuffer(D.FRAMEBUFFER,It);try{let Wt=A.textures[Dt],qt=Wt.format,Vt=Wt.type;if(!B.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&K>=0&&K<=A.height-X&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(H,K,j,X,Bt.convert(qt),Bt.convert(Vt),ft))}finally{let Wt=C!==null?st.get(C).__webglFramebuffer:null;V.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,j,X,ft,Tt,Dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It)if(H>=0&&H<=A.width-j&&K>=0&&K<=A.height-X){V.bindFramebuffer(D.FRAMEBUFFER,It);let Wt=A.textures[Dt],qt=Wt.format,Vt=Wt.type;if(!B.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(H,K,j,X,Bt.convert(qt),Bt.convert(Vt),0);let me=C!==null?st.get(C).__webglFramebuffer:null;V.bindFramebuffer(D.FRAMEBUFFER,me);let Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await id(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(ie),D.deleteSync(Ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,K=0){let j=Math.pow(2,-K),X=Math.floor(A.image.width*j),ft=Math.floor(A.image.height*j),Tt=H!==null?H.x:0,Dt=H!==null?H.y:0;tt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Tt,Dt,X,ft),V.unbindTexture()};let qm=D.createFramebuffer(),Ym=D.createFramebuffer();this.copyTextureToTexture=function(A,H,K=null,j=null,X=0,ft=null){ft===null&&(X!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=X,X=0):ft=0);let Tt,Dt,It,Wt,qt,Vt,ie,me,Ae,ye=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(K!==null)Tt=K.max.x-K.min.x,Dt=K.max.y-K.min.y,It=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,qt=K.min.y,Vt=K.isBox3?K.min.z:0;else{let Cn=Math.pow(2,-X);Tt=Math.floor(ye.width*Cn),Dt=Math.floor(ye.height*Cn),A.isDataArrayTexture?It=ye.depth:A.isData3DTexture?It=Math.floor(ye.depth*Cn):It=1,Wt=0,qt=0,Vt=0}j!==null?(ie=j.x,me=j.y,Ae=j.z):(ie=0,me=0,Ae=0);let ge=Bt.convert(H.format),Gt=Bt.convert(H.type),be;H.isData3DTexture?(tt.setTexture3D(H,0),be=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(tt.setTexture2DArray(H,0),be=D.TEXTURE_2D_ARRAY):(tt.setTexture2D(H,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let ce=D.getParameter(D.UNPACK_ROW_LENGTH),pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Gs=D.getParameter(D.UNPACK_SKIP_PIXELS),mn=D.getParameter(D.UNPACK_SKIP_ROWS),Xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vt);let we=A.isDataArrayTexture||A.isData3DTexture,En=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Cn=st.get(A),tn=st.get(H),rn=st.get(Cn.__renderTarget),Ic=st.get(tn.__renderTarget);V.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let ji=0;ji<It;ji++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(A).__webglTexture,X,Vt+ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(H).__webglTexture,ft,Ae+ji)),D.blitFramebuffer(Wt,qt,Tt,Dt,ie,me,Tt,Dt,D.DEPTH_BUFFER_BIT,D.NEAREST);V.bindFramebuffer(D.READ_FRAMEBUFFER,null),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||st.has(A)){let Cn=st.get(A),tn=st.get(H);V.bindFramebuffer(D.READ_FRAMEBUFFER,qm),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ym);for(let rn=0;rn<It;rn++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Cn.__webglTexture,X,Vt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Cn.__webglTexture,X),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ft,Ae+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ft),X!==0?D.blitFramebuffer(Wt,qt,Tt,Dt,ie,me,Tt,Dt,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(be,ft,ie,me,Ae+rn,Wt,qt,Tt,Dt):D.copyTexSubImage2D(be,ft,ie,me,Wt,qt,Tt,Dt);V.bindFramebuffer(D.READ_FRAMEBUFFER,null),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(be,ft,ie,me,Ae,Tt,Dt,It,ge,Gt,ye.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(be,ft,ie,me,Ae,Tt,Dt,It,ge,ye.data):D.texSubImage3D(be,ft,ie,me,Ae,Tt,Dt,It,ge,Gt,ye):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,ie,me,Tt,Dt,ge,Gt,ye.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,ie,me,ye.width,ye.height,ge,ye.data):D.texSubImage2D(D.TEXTURE_2D,ft,ie,me,Tt,Dt,ge,Gt,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gs),D.pixelStorei(D.UNPACK_SKIP_ROWS,mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xr),ft===0&&H.generateMipmaps&&D.generateMipmap(be),V.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&tt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?tt.setTextureCube(A,0):A.isData3DTexture?tt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?tt.setTexture2DArray(A,0):tt.setTexture2D(A,0),V.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,V.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Hn=n=>({value:n}),nn={sunDepth:Hn(null),sunTransform:Hn(new Jt),sunPixel:Hn(0),castDepth:Hn(null),castTransform:Hn(new Jt),castPixel:Hn(0),castSoft:Hn(3)},Bd=`
uniform sampler2D sunDepth,castDepth;
uniform mat4 sunTransform,castTransform;
uniform float sunPixel,castPixel,castSoft;
uniform float rough,metal;
float daylight(vec3 p){
 if(sunPixel==0.)return 1.;
 vec3 uv=(sunTransform*vec4(p,1.)).xyz*.5+.5;
 if(max(abs(uv.x-.5),abs(uv.y-.5))>.497)return 1.;
 float s=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  float z=textureLod(sunDepth,uv.xy+vec2(float(i),float(j))*sunPixel,0.).x;
  s+=smoothstep(-.00035,.00035,z-uv.z+.00068);
 }
 return s/9.;
}
// Shoppers, Bucky and the car, redrawn from the main light each frame.
float castShade(vec3 p,vec3 n){
 if(castPixel==0.)return 1.;
 vec3 uv=(castTransform*vec4(p+n*.03,1.)).xyz*.5+.5;
 vec2 edge=abs(uv.xy-.5);
 if(max(edge.x,edge.y)>.49||uv.z>1.)return 1.;
 float s=0.,turn=6.2832*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 for(int i=0;i<10;i++){
  float a=float(i)*2.39996+turn,d=sqrt((float(i)+.5)/10.)*castSoft;
  s+=step(uv.z-.0016,textureLod(castDepth,uv.xy+vec2(cos(a),sin(a))*d*castPixel,0.).x);
 }
 return mix(s*.1,1.,smoothstep(.38,.49,max(edge.x,edge.y)));
}
float sq(vec2 pt){return dot(pt,pt);}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
// What a surface mirrors: the ceiling strips and dark aisles, or the open sky.
vec3 surroundings(vec3 p,vec3 r,float blur,float outside,float night){
 vec3 room=mix(vec3(.17,.155,.135),vec3(.34,.33,.31),smoothstep(-.4,-.95,r.y));
 if(r.y>.02){
  float h=5.72+max(0.,floor(p.y/6.))*6.-p.y,t=h/max(r.y,.02);
  vec2 q=(p.xz+r.xz*t)/vec2(4.,3.)+vec2(.5,0.),d=abs(fract(q)-.5);
  vec2 w=vec2(.02)+blur*vec2(.55,.7)*min(t*.16,1.)+min(fwidth(q)*.6,vec2(.4));
  vec2 k=1.-smoothstep(max(vec2(0.),vec2(.155,.49)-w),vec2(.155,.49)+w,d);
  vec3 roof=vec3(.37,.365,.345)+vec3(5.2,5.35,5.)*mix(k.x*k.y,.3,smoothstep(.78,.95,blur))*exp(-.012*t);
  room=mix(room,roof,smoothstep(.02,.02+.1+blur*.3,r.y));
 }
 room=mix(room,room*vec3(.13,.2,.2),night);
 float up=smoothstep(-.03-blur*.4,.05+blur*.4,r.y);
 vec3 sky=mix(vec3(.72,.78,.82),vec3(.16,.32,.58),sqrt(max(r.y,0.)));
 sky+=vec3(3.4,2.5,1.5)*pow(max(dot(r,normalize(vec3(-.68,.81,.62))),0.),mix(420.,12.,blur));
 vec3 open=mix(vec3(.15,.15,.15),sky,up);
 open=mix(open,mix(vec3(.01,.014,.019),vec3(.02,.03,.05),up),night);
 return mix(room,open,outside);
}
// Filmic response fitted to the desktop renderer's output curve.
vec3 film(vec3 x){x*=.76;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
`,kd=`
 float outdoors=smoothstep(-.55,.3,P.z);
 vec2 bay=mod(P.xz+vec2(0.,-26.+8.5),vec2(8.,17.))-vec2(4.,8.5);
 vec2 islands=vec2(bay.x,abs(bay.y)-3.);
 float under=smoothstep(18.,21.,P.z)*(1.-smoothstep(4.85,6.25,abs(bay.y)))*(1.-smoothstep(5.4,6.,P.y));
 float canopy=under*(.11+.89*exp(-.135*sq(islands)));
 float porch=exp(-.32*sq(vec2(mod(P.x+3.,6.)-3.,P.z-1.7)))*(1.-smoothstep(3.,4.,P.y));
 float sconce=exp(-.08*sq(vec2(mod(P.x+4.,8.)-4.,P.z-3.4)));
 vec2 grid=mod(P.xz+vec2(2.,0.),vec2(4.,3.))-vec2(2.,1.5);
 float pool=exp(-.41*sq(grid*vec2(1.,.72)));
 float bank=.5+.5*cos(P.z*.54+P.x*.16)*cos(P.x*.61);
 float voltage=mix(.88,1.,bank);
 float ceiling=5.69+max(0.,floor(P.y/6.))*6.;
 vec2 offset=grid*(1.-smoothstep(vec2(.75,.6),vec2(2.,1.5),abs(grid)));
 vec3 local=normalize(vec3(-offset.x,abs(ceiling-P.y)+.65,-offset.y));
 vec3 sun=normalize(vec3(-.68,.81,.62));
 vec3 key=normalize(mix(local,sun,outdoors));
 float sky=.5+.5*n.y;
 vec3 base=lin(ink.rgb);
 float shade=castShade(P,n);
 float ndl=max(0.,dot(n,sun));
 float sunlit=outdoors>.01&&panic<.98?daylight(P)*mix(1.,shade,step(.5,outdoors)):0.;
 #ifdef CABIN
 sunlit*=smoothstep(.45,.95,cover);
 #endif

 // Day, in linear light. Broad ceiling banks, floor bounce and window spill.
 vec3 lamps=vec3(1.,.962,.875)*voltage*(.80+.27*pool);
 vec3 indoor=lamps*(1.16*max(dot(local,n),0.)*mix(.52,1.,shade)+.50*sky)
  +vec3(.42,.365,.29)*(1.-.62*sky)*mix(.72,1.,shade);
 float spill=exp(-.16*abs(P.z))*(1.-abs(n.x)*.4);
 indoor+=vec3(.26,.33,.40)*spill*max(0.,.35+.65*n.z);
 // Shape on upright surfaces that would otherwise face an even ceiling.
 indoor*=1.+.15*dot(n,normalize(vec3(-.62,0.,.52)));
 vec3 outdoor=vec3(1.62,1.31,.93)*ndl*sunlit
  +vec3(.27,.36,.50)*(.3+.7*sky)*(1.-.52*under)
  +vec3(.23,.20,.165)*(1.-sky)*(1.-.3*under);
 outdoor+=vec3(.33,.34,.33)*canopy*(.45+.55*max(0.,n.y))*smoothstep(-.4,.3,n.y);
 outdoor+=vec3(.20,.18,.14)*under*max(0.,-n.y);

 // Panic keeps its authored levels, converted to the same linear space.
 float direct=max(0.,dot(n,normalize(mix(vec3(-.69,.75,.49),sun,outdoors))));
 float broken=.24+.76*smoothstep(-.56,.58,sin(P.x*.74+P.z*.35)*cos(P.z*.31)+.26*sin(P.z*.68));
 vec3 nightInside=vec3(.085,.135,.15)+vec3(.40,.59,.55)*(.12+.88*pool)*(.42+.58*sky)*broken*mix(.6,1.,shade)+vec3(.12,.14,.15)*direct;
 vec3 lampDir=normalize(vec3(-bay.x,abs(5.36-P.y)+.5,(3.-abs(bay.y))*sign(bay.y)));
 vec3 nightOutside=vec3(.064,.107,.147)*(.54+.7*sky);
 nightOutside+=vec3(.60,.80,.80)*canopy*(.52+.48*max(0.,dot(lampDir,n)))*mix(.6,1.,shade);
 nightOutside+=vec3(.98,.71,.42)*(porch+.24*sconce);
 nightInside=pow(nightInside,vec3(1.75))*1.45;nightOutside=pow(nightOutside,vec3(1.75))*1.75;
 float falloff=clamp(1.-r*.075,0.,1.);
 float beam=smoothstep(.83,.98,dot(-v,aim));
 // Linear light fades late, so let the dark arrive as early as it used to.
 vec3 li=mix(mix(indoor,outdoor,outdoors),mix(nightInside,nightOutside,outdoors),panic*(2.-panic));
 li+=vec3(1.,.9,.72)*((.03+2.1*lamp*beam)*falloff*falloff+flash)*(.42+.58*max(dot(n,v),0.));
 li+=flame*vec3(2.6,.82,.17)/(1.+.09*dot(P-firePos,P-firePos));
 float ao=mix(.56+.44*smoothstep(0.,.62,abs(P.y)),1.,smoothstep(.71,.92,n.y));
 // Inside a gondola the boards shade everything behind the front edge.
 float range=abs(P.x);
 float shelf=abs(mod(range-.75,3.5)-1.75);
 float edge=min(abs(P.z+15.2)-5.2,abs(P.z+43.75)-5.75);
 if(range>8.)edge=min(edge,abs(P.z+29.85)-4.85);
 #ifdef FACE
 // The face sheet keeps the teeth and tongue in one corner and the eye beside it.
 float mouth=step(tc.x,.205)*step(.63,tc.y),eye=step(.205,tc.x)*step(tc.x,.36)*step(.835,tc.y);
 ao*=mix(1.,.5,mouth);
 // Light bleeds a little through skin at the edge of a shadow.
 float bleed=1.-abs(dot(n,key));
 li+=vec3(.085,.026,.012)*bleed*bleed*(1.-mouth-eye)*(1.-.8*panic);
 #endif
 #if defined(PACK)||defined(CABIN)
 ao=cover;
 #elif !defined(CAST) && !defined(SUIT) && !defined(HAND)
 float inside=(1.-smoothstep(-.12,.02,edge))*(1.-outdoors)*smoothstep(.12,.3,P.y)*(1.-smoothstep(1.72,1.8,P.y));
 ao*=1.-.72*inside*(1.-smoothstep(.12,.5,shelf));
 #endif
 #if defined(GROUND)
 li*=mix(.62,1.,outdoors);
 #endif
 #ifdef CABIN
 // Broad skylight through the windshield onto the padded cowl.
 li+=vec3(5.4,5.3,5.1)*cover*cover*(.25+.75*max(n.y,0.))*(1.-.95*panic);
 #endif
 #ifdef HAND
 li+=seated*vec3(1.05,1.,.93)*(.45+.55*max(n.y,0.))*(1.-.93*panic);
 #endif
 #ifdef SUIT
 li+=vec3(.10,.08,.06)*max(dot(n,vec3(.7,.1,.62)),0.)*(1.-panic);
 #endif
 vec3 c=base*li*ao*(1.-metal*.85);
 #ifdef SMOKED
 vec3 cuts=floor(P*vec3(247.,384.,205.));
 float pepper=fract(52.982*fract(dot(cuts,vec3(.06711,.005837,.0392))));
 float grain=sin(tc.x*68.+3.*sin(tc.y*17.)+2.*sin(P.y*105.));
 c*=.8+.14*grain+.37*pepper;
 c+=li*vec3(.30,.17,.07)*smoothstep(.953,1.,pepper);
 #endif
 #ifdef GOODS
 // Distant walls of stock keep the printed sheet. Give each packet a fold.
 vec2 pack=tc*vec2(15.,5.);
 float close=1.-smoothstep(.04,.36,fwidth(pack.x));
 vec2 bag=fract(pack);
 float roll=(bag.x-.5)*1.65+.09*sin(bag.y*21.+floor(pack.x));
 float spec=max(0.,1.-abs(roll-.32*dot(v,vec3(n.z,0.,-n.x))+.28)*4.);
 float crimp=smoothstep(.06,.36,bag.y)*(1.-smoothstep(.75,.9,bag.y));
 c*=1.-close*(.32*(1.-smoothstep(0.,.18,bag.y))+.23*roll*roll*crimp);
 c+=li*(.10*spec*spec*crimp*close);
 #endif
 #ifdef GROUND
 float contact=(1.-smoothstep(-.25,.55,edge))*(1.-smoothstep(.39,1.13,shelf));
 c*=1.-.6*contact*(1.-outdoors)*step(abs(P.y),.16);
 #endif
 // One reflection model for wax, foil, chrome, paint and screens.
 vec3 R=reflect(-v,n);
 float gl=clamp(rough,.04,1.);
 #ifdef FACE
 gl=mix(gl,.16,eye);
 #endif
 float facing=clamp(dot(n,v),0.,1.);
 vec3 f0=mix(vec3(.04),base,metal);
 vec3 fres=f0+(max(vec3(1.-gl),f0)-f0)*pow(1.-facing,5.);
 #ifdef FACE
 // Skin is too rough to mirror each ceiling light.
 vec3 env=surroundings(P,R,mix(.95,gl,eye),outdoors,panic);
 #else
 vec3 env=surroundings(P,R,gl,outdoors,panic);
 #endif
 float open=mix(1.,ao,.8)*mix(mix(.55,1.,shade),1.,.5);
 #ifdef GROUND
 // Terrazzo has a clear wax coat. Tarmac only shines at a glancing angle.
 fres=mix(vec3(.045)+.42*pow(1.-facing,5.),vec3(.02)+.08*pow(1.-facing,5.),outdoors);
 open*=1.-.7*contact*(1.-outdoors);
 #endif
 #if defined(CAST) || defined(HAND)
 fres*=.55;
 #endif
 #ifdef FACE
 fres*=1.-.93*mouth;
 #endif
 #ifdef HAIR
 fres=min(fres,vec3(.05))*.6;
 #endif
 c+=env*fres*open*(1.-.55*gl);
 vec3 H=normalize(v+key);
 float shine=exp2(9.5-8.5*gl);
 float hit=pow(max(dot(n,H),0.),shine)*(shine+8.)*.04*max(dot(n,key),0.);
 vec3 lampColor=mix(vec3(.42)*(1.-panic),vec3(1.5,1.2,.85)*sunlit*(1.-panic),outdoors);
 c+=fres*hit*lampColor*open;
 c+=fres*lamp*beam*falloff*2.*pow(facing,mix(60.,6.,gl));
 #ifdef SUIT
 float rim=pow(1.-facing,3.);
 c+=(base*.55+vec3(.03,.045,.05))*rim*(.5+.5*panic)*sky*max(li,vec3(.12));
 #endif
 float on=mix(1.,.64+.36*smoothstep(.14,.57,sin(P.z*.5+P.x*.3+time*.85)),panic);
 #ifdef DIFFUSER
 float edgeLight=smoothstep(.0,.085,min(min(tc.x,1.-tc.x),min(tc.y,1.-tc.y)));
 float ballast=.965+.024*sin(P.x*.86+P.z*.38);
 vec3 porcelain=mix(vec3(.784,.826,.808),vec3(1.,1.,.985),edgeLight);
 c=porcelain*ballast*mix(.45,1.,abs(n.y))*on;
 #else
 c+=base*min(2.2,emission*.62)*on;
 c=pow(film(c),vec3(1./2.2));
 #endif
 float mist=1.-exp(-haze*max(0.,r-6.)*(.42+.008*r));
 c=mix(c,fogTint,clamp(mist,0.,1.));
`,ic=class{constructor(){this.sun=new gs(-68,68,58,-58,.5,220),this.sun.position.set(-68,81,87),this.sun.lookAt(0,0,25),this.sun.updateMatrixWorld(),nn.sunTransform.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse),this.key=new gs(-11,11,11,-11,.5,40),this.depth=new xi({side:Ze,colorWrite:!1}),this.post=new hs,this.camera=new cs,this.filter=new Xe({depthTest:!1,depthWrite:!1,uniforms:{screen:Hn(null),depth:Hn(null),pixel:Hn(new Mt),high:Hn(0)},vertexShader:"varying vec2 q; void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 q; uniform vec2 pixel;uniform sampler2D screen,depth;uniform float high;
    float z(vec2 uv){return .035/(1.-textureLod(depth,uv,0.).r*(1.-.035/400.));}
    float shade(float a,float b,float scale){
      float d=(a-b)/scale;
      return smoothstep(.05,.63,d)*(1.-smoothstep(1.2,3.7,d));
    }
    void main(){
     float center=z(q);
     vec3 c=texture2D(screen,q).rgb;
     float ao=0.;
     float reach=clamp(.15/(pixel.y*max(.6,center)),2.,24.);
     vec2 uv;
     if(center<42.){
      for(int j=0;j<6;j++){
       float a=float(j)*2.39996;
       vec2 dir=vec2(cos(a),sin(a));
       float px=mix(1.5,reach,(float(j)+.5)/6.);
       vec2 off=pixel*px*dir;
       float delta=px*pixel.y*center*1.42;
       float d1=z(q+off),d2=z(q-off);
       // A flat tilted surface has opposing slopes. Only darken a depth crease.
       float corner=clamp((2.*center-d1-d2)/max(.001,delta),0.,1.);
       ao+=corner*(shade(center,d1,delta)+shade(center,d2,delta));
      }
     }
     c*=max(.66,1.-ao*.084);
     vec3 halo=vec3(0.);
     for(int j=0;j<8;j++){
      float a=float(j)*.785398;
      vec2 dir=vec2(cos(a),sin(a));
      halo+=max(vec3(0.),textureLod(screen,q+pixel*dir*3.5,2.).rgb-.72);
      if(high>.5)halo+=max(vec3(0.),textureLod(screen,q+pixel*dir*10.,3.).rgb-.69)*.76;
     }
     c+=halo*.045;
     
     c*=1.-.18*dot(q-.5,q-.5);
     gl_FragColor=vec4(c,1.);
    }`}),this.post.add(new Yt(new Ye(2,2),this.filter))}reset(){this.atlas?.dispose(),this.atlas=null,nn.sunPixel.value=0,nn.sunDepth.value=null,this.target?.dispose(),this.target=null,this.moving?.dispose(),this.moving=null,nn.castPixel.value=0,nn.castDepth.value=null}people(t){let e=t.tier===2?1024:640,i=t.cam.position.z>.2,s=t.phase<3;this.moving||(this.moving=new We(e,e,{depthTexture:new vi(e,e)}));let r=i?13:9,o=this.key;o.left=o.bottom=-r,o.right=o.top=r,o.updateProjectionMatrix();let a=t.cam.getWorldDirection(new O);a.y=0,a.normalize().multiplyScalar(r*.68);let l=t.cam.position.x+a.x,c=t.cam.position.z+a.z,h=t.cam.position.y-1.55,u=i&&s?[-.68,.81,.62]:[.1,1,.13],f=2*r/e;o.position.set(Math.round(l/f)*f+u[0]*18,h+u[1]*18,Math.round(c/f)*f+u[2]*18),o.up.set(0,0,-1),o.lookAt(o.position.x-u[0]*18,h,o.position.z-u[2]*18),o.updateMatrixWorld();let d=[];for(let x of t.scene.children)x.visible&&!(x.userData.casts||x.material?.defines?.SUIT)&&(x.visible=!1,d.push(x));let m=[];t.scene.traverseVisible(x=>{x.userData.blob&&m.push(x)});for(let x of m)x.visible=!1;nn.castPixel.value=0,nn.castDepth.value=null;try{t.gpu.setRenderTarget(this.moving),t.gpu.clear(),t.gpu.render(t.scene,o)}finally{for(let x of d)x.visible=!0;for(let x of m)x.visible=!0}nn.castTransform.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),nn.castDepth.value=this.moving.depthTexture,nn.castPixel.value=1/e,nn.castSoft.value=(i&&s?.045:.2)/f}bake(t){let e=t.tier===2?2048:1024;this.atlas||(this.atlas=new We(e,e,{depthTexture:new vi(e,e)}),nn.sunDepth.value=this.atlas.depthTexture,nn.sunPixel.value=1/e);let i=[];for(let r of t.scene.children)r.visible&&(r===t.sky||r.isGroup||r===t.cam||r.material?.transparent||r.material?.defines?.SUIT)&&(r.visible=!1,i.push(r));let s=t.scene.overrideMaterial;try{t.scene.overrideMaterial=this.depth,t.gpu.setRenderTarget(this.atlas),t.gpu.render(t.scene,this.sun)}finally{t.scene.overrideMaterial=s;for(let r of i)r.visible=!0}this.phase=t.phase}draw(t){let e=t.gpu;if(t.tier!==this.tier&&(this.reset(),this.tier=t.tier),!t.tier){e.setRenderTarget(null),e.render(t.scene,t.cam);return}(!this.atlas||this.phase!==t.phase)&&this.bake(t),this.people(t);let{width:i,height:s}=e.domElement;this.target||(this.target=new We(i,s,{depthTexture:new vi(i,s),generateMipmaps:!0,minFilter:Pn,samples:t.tier===2?2:0}),this.target.texture.colorSpace=Be,this.filter.uniforms.screen.value=this.target.texture,this.filter.uniforms.depth.value=this.target.depthTexture,this.filter.uniforms.high.value=t.tier===2?1:0),this.target.setSize(i,s),this.filter.uniforms.pixel.value.set(1/i,1/s),e.setRenderTarget(this.target),e.render(t.scene,t.cam),e.setRenderTarget(null),e.render(this.post,this.camera)}};var Zh=1/409600,Zy=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),sc=(n,t,e)=>(e=ot((e-n)/(t-n)),e*e*(3-2*e)),Ts={open:0,wide:0,round:0,seal:0,bite:0};function Jy(n){let t=new DataView(n),e=[],i=8;for(let s=t.getUint32(4,!0);s>0;s--){let r=[0,4,8].map(c=>t.getFloat32(i+c,!0)),o=t.getUint32(i+12,!0),a=t.getUint32(i+16,!0);i+=20;let l=new Uint16Array(n.slice(i,i+a*2));i+=a*2,e.push({first:r,count:o,index:l,delta:new Int16Array(n.slice(i,i+a*120))}),i+=a*120}return e}function Vd(n,t){let e=2.68+t*1.73%2.18,i=(n+.53+t*1.99)%e;return sc(0,.069,i)*(1-sc(.094,.206,i))}var rc=class{constructor(t,e){let i=Jy(e);this.people=new Map;for(let[s,r]of Object.entries(t.actors)){let o=[];for(let a of r.children){if(!/^cast_.*_(head|opacity)$/.test(a.userData.part||""))continue;let{position:l,normal:c}=a.geometry.attributes,[h,u,f]=[l.getX(0)*100,l.getY(0)*100,-l.getZ(0)*100],d=i.find(m=>m.count===l.count&&Math.hypot(m.first[0]-f,m.first[1]-h,m.first[2]-u)<.03);d&&o.push({position:l,normal:c,pose:d,rest:l.array.slice(),shade:c.array.slice()})}o.length&&this.people.set(+s,{parts:o,now:new Float32Array(10),shown:new Float32Array(10)})}}weights(t,e,i){let s=t.time,r=e.id,o=t.s.speaker===e,a=o?t.s.mouth:Ts,l=e===t.clerk&&t.sale?.t>.3,c=e.afraid>s||e.flee||l||!!e.fall,h=Math.max(l?.85:0,e.yell?sc(0,.05,s-e.yell)*(1-sc(.42,.8,s-e.yell)):0)*(o?0:1),u=Math.max(a.open*(1-a.seal)*(1-.66*a.bite),h*(.9+.1*Math.sin(s*31)),c&&!o?.2:0),f=a.wide*(1-.76*a.round)*(1-.84*a.seal),d=a.round*(1-.86*a.seal),m=ot(u*.74+a.bite*.3+f*.32),x=e.dead?1:c?Vd(s*.6,r)*.9:Vd(s,r),g=e.greeted&&s-e.greeted<2.6?.75:0;i[0]=u,i[1]=f,i[2]=d,i[3]=a.seal,i[4]=a.bite*(1-a.seal),i[5]=Math.max(g,.42*f+.16*m),i[6]=(c?.55:0)+(c?.5:.55)*m*(.73+.26*Math.sin(s*4+r)),i[7]=x,i[8]=(1-x)*(c?0:.34*m+.3*g),i[9]=.47*m*Math.sin(s*4.3+r*.91)}update(t){let e=ot(t.time-(this.at??t.time),0,.1),i=t.w.tier?15:9;this.at=t.time;for(let s of t.people){let r=this.people.get(s.id);if(!r||!s.o.visible)continue;let o=s.o.position,a=gt(o,t.p),l=t.s.speaker===s;if(a>(l?26:i)||a>1.4&&Math.abs(Zy(t.yaw,Math.atan2(o.x-t.p.x,t.p.z-o.z)))>1.25)continue;let{now:c,shown:h}=r,u=this.want??=new Float32Array(10);this.weights(t,s,u);let f=0;for(let d=0;d<10;d++)c[d]=d<5&&l||d===7?u[d]:c[d]+(u[d]-c[d])*(1-Math.exp(-e*(d<5?22:9))),f=Math.max(f,Math.abs(c[d]-h[d]));if(f>.004){h.set(c);for(let d of r.parts)$y(d,h)}}}};function $y({position:n,normal:t,pose:{index:e,delta:i},rest:s,shade:r},o){let a=n.array,l=t.array,c=[];for(let h=0;h<10;h++)Math.abs(o[h])>.001&&c.push(h);for(let h=0;h<e.length;h++){let u=e[h]*3,f=0,d=0,m=0,x=0,g=0,p=0;for(let b of c){let v=h*60+b*6,y=o[b];f+=i[v]*y,d+=i[v+1]*y,m+=i[v+2]*y,x+=i[v+3]*y,g+=i[v+4]*y,p+=i[v+5]*y}a[u]=s[u]+d*Zh,a[u+1]=s[u+1]+m*Zh,a[u+2]=s[u+2]-f*Zh,l[u]=r[u]+g/4096,l[u+1]=r[u+1]+p/4096,l[u+2]=r[u+2]-x/4096}n.needsUpdate=t.needsUpdate=!0}var oc=class{constructor(t){let e=new DataView(t).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e)));this.tracks=new Map;let s=8+e;for(let[r,o]of Object.entries(i))this.tracks.set(r,new Uint8Array(t,s,o*5)),s+=o*5}has(t){return this.tracks.has(String(t))}count(t){let e=0;for(;this.has(t+e);)e++;return e}at(t,e,i){let s=this.tracks.get(String(t)),r=e*200,o=Math.floor(r);if(!s||o<0||o*5>=s.length)return Object.assign(i,Ts);let a=u=>{let f=s[o*5+u],d=s[o*5+5+u]||0;return(f+(d-f)*(r-o))/255},l=a(0),c=a(1),h=a(2);return i.open=l*(1.64-.5*l),i.wide=c*(1.45-.36*c)*(1-.26*h),i.round=h*(1.52-.42*h),i.seal=Math.min(1,a(3)*1.24),i.bite=Math.min(1,a(4)*1.2),i}};var Ky=[[12.932,73.9,9.234,68.85,11.046,73.1,10.592,73.1,4.95,5.4,4.7],[11.852,73.25,10.718,68.25,9.899,72.48,9.506,72.48,4.89,5.35,4.3],[12.28,72.97,9.302,68.1,10.763,71.95,9.019,71.95,4.85,5.23,4.5],[11.369,72.99,8.947,67.95,10.653,72.12,8.729,72.12,5.04,5.41,4.2],[13.206,76.8,10.9,72.15,11.577,76.04,10.438,76.04,4.8,5.05,4.4],[13.544,79.98,9.882,76.11,8.353,80.3,8.531,80.3,5.7,2.52,6.1],[11.225,80.08,10.945,79.54,8.392,78.67,8.408,78.67,3.9,2.82,3.9],[10.098,80.23,9.604,79.64,7.796,78.42,7.699,78.42,3.68,2.63,3.6],[8.084,81.27,7.693,80.69,6.2,80.5,6.174,80.5,2.85,2.2,2.9],[8.605,74.62,7.863,74.11,7.706,73.8,7.716,73.8,1.48,1.65,1.8],[4.634,76.03,4.918,75.48,4.435,75.26,4.42,75.26,1.12,1.62,1.2],[9.608,74.85,9.494,74.38,7.622,74.14,7.608,74.14,1.19,.75,2.4]],bi=(n,t,e)=>(e=ot((e-n)/(t-n)),e*e*(3-2*e)),Jh=(n,t,e)=>n+(t-n)*e;function Gd(n,t){let[e,i,s,r,o,a,l,c,h,u,f]=Ky[n-1],d=t.count,m=Array.from({length:4},()=>new Int16Array(d*4)),x=n<=6,g=(i+r)/2,p=i-r,b=x?p*.5+h*1.06:h*1.28,v=x?p*.5+.76*u:u*.9;for(let y=0;y<d;y++){let S=-t.getZ(y)*100,E=t.getY(y)*100,T=t.getX(y)*100/h,C=Math.abs(T);if(C>1.85)continue;let _=bi(.06,1.08,C),M=E-Jh(g,T<0?a:c,_);if(M<-b||M>v)continue;let R=1-bi(-.28*h,.08*h,M),P=Jh(Jh(e,s,R),T<0?o:l,_),N=bi(-f,-.09*f,S-P)*(1-bi(.9,1.82,C))*bi(-b,-b*.48,M)*(1-bi(v*.41,v,M));if(N<.001)continue;let z=1-bi(.16,1.16,C),U=x?1-bi(-.32*p,.06*p,M):R,F=1-bi(.25*h+.29*p,.86*h+.37*p,Math.abs(M)),Y=N*(x?1:1.24)*h,W=U*(.16+.41*z),it=Math.min(.27,p/(h*2.6));[-.23*W,.04*T,.055*(1-R)-W,-.096*F*_,.295*T*F,.164*F*_-.035*R,.305*F*(.48+.52*z),-.317*T*F,-.055*_,.115*F,-.074*T*F,it*(2*U-1)*F,-.175*U*F,.053*T*F,.18*U*F].forEach((rt,ct)=>{let Rt=Math.floor(ct/3)*3+[2,0,1][ct%3];m[Rt>>2][y*4+(Rt&3)]=Math.round(ot((ct%3?rt:-rt)*Y/8,-1,1)*32767)})}return m.map(y=>new Kt(y,4,!0))}var ac={eco:["base_asphalt.webp","base_brick.webp","base_ceiling.webp","base_concrete.webp","base_stucco.webp","base_tile.webp","base_wood.webp","cast_f001_body.webp","cast_f001_head.webp","cast_f001_opacity.webp","cast_f006_body.webp","cast_f006_head.webp","cast_f006_opacity.webp","cast_f008_body.webp","cast_f008_head.webp","cast_f008_opacity.webp","cast_f110_body.webp","cast_f110_head.webp","cast_m002_body.webp","cast_m002_head.webp","cast_m002_opacity.webp","cast_m007_body.webp","cast_m007_head.webp","cast_m011_body.webp","cast_m011_head.webp","cast_m011_opacity.webp","cast_m012_body.webp","cast_m012_head.webp","cast_m022_body.webp","cast_m022_head.webp","cast_m112_body.webp","cast_m112_head.webp","cast_pile.webp","catalog.webp","catalog2.webp","exInterior.webp","exLeafSpray.webp","exPoster.webp","exPrices.webp","exPumpFace.webp","exPumpSign.webp","exPumpSteel.webp","exWordmark.webp","island_tree_01_leaves_diff_1k.webp","ix_bbq.webp","ix_chips.webp","ix_cold.webp","ix_goods0.webp","ix_goods1.webp","ix_goods2.webp","ix_goods3.webp","ix_ice.webp","ix_jerky.webp","ix_logo.webp","ix_menu.webp","ix_rail.webp","ix_rest.webp","ix_slots.webp","ix_sweet.webp","ix_tills.webp","leafy_grass_diff_1k.webp","posOperator.webp","posReceipt.webp","posScanner.webp","posWelcome.webp","tree_small_02_leaves_diff_1k.webp"],hd:["base_asphalt.webp","base_brick.webp","base_ceiling.webp","base_concrete.webp","base_stucco.webp","base_tile.webp","base_wood.webp","cast_f001_body.webp","cast_f001_head.webp","cast_f001_opacity.webp","cast_f006_body.webp","cast_f006_head.webp","cast_f006_opacity.webp","cast_f008_body.webp","cast_f008_head.webp","cast_f008_opacity.webp","cast_f110_body.webp","cast_f110_head.webp","cast_m002_body.webp","cast_m002_head.webp","cast_m002_opacity.webp","cast_m007_body.webp","cast_m007_head.webp","cast_m011_body.webp","cast_m011_head.webp","cast_m011_opacity.webp","cast_m012_body.webp","cast_m012_head.webp","cast_m022_body.webp","cast_m022_head.webp","cast_m112_body.webp","cast_m112_head.webp","cast_pile.webp","catalog.webp","catalog2.webp","exInterior.webp","exPoster.webp","exPrices.webp","exPumpFace.webp","exWordmark.webp","ix_cold.webp","ix_goods0.webp","ix_goods1.webp","ix_goods2.webp","ix_goods3.webp","ix_jerky.webp","ix_logo.webp","ix_rail.webp","ix_slots.webp"],normal:["asphalt","brick","ceiling","concrete","stucco","tile","wood","cast_f001_body","cast_f001_head","cast_f006_body","cast_f006_head","cast_f008_body","cast_f008_head","cast_f110_body","cast_f110_head","cast_m002_body","cast_m002_head","cast_m007_body","cast_m007_head","cast_m011_body","cast_m011_head","cast_m012_body","cast_m012_head","cast_m022_body","cast_m022_head","cast_m112_body","cast_m112_head"]};var wn=Uint8Array,Tr=Uint16Array,Qy=Int32Array,Hd=new wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wd=new wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),t_=new wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xd=function(n,t){for(var e=new Tr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Qy(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},qd=Xd(Hd,2),Yd=qd.b,e_=qd.r;Yd[28]=258,e_[258]=28;var Zd=Xd(Wd,0),n_=Zd.b,Ew=Zd.r,jh=new Tr(32768);for(he=0;he<32768;++he)wi=(he&43690)>>1|(he&21845)<<1,wi=(wi&52428)>>2|(wi&13107)<<2,wi=(wi&61680)>>4|(wi&3855)<<4,jh[he]=((wi&65280)>>8|(wi&255)<<8)>>1;var wi,he,Lo=(function(n,t,e){for(var i=n.length,s=0,r=new Tr(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new Tr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Tr(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[jh[u]>>l]=c}else for(a=new Tr(i),s=0;s<i;++s)n[s]&&(a[s]=jh[o[n[s]-1]++]>>15-n[s]);return a}),Uo=new wn(288);for(he=0;he<144;++he)Uo[he]=8;var he;for(he=144;he<256;++he)Uo[he]=9;var he;for(he=256;he<280;++he)Uo[he]=7;var he;for(he=280;he<288;++he)Uo[he]=8;var he,Jd=new wn(32);for(he=0;he<32;++he)Jd[he]=5;var he;var i_=Lo(Uo,9,1);var s_=Lo(Jd,5,1),$h=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Wn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Kh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},r_=function(n){return(n+7)/8|0},o_=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new wn(n.subarray(t,e))};var a_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Xn=function(n,t,e){var i=new Error(t||a_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Xn),!e)throw i;return i},l_=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new wn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new wn(s*3));var c=function(kt){var $t=e.length;if(kt>$t){var D=new wn(Math.max($t*2,kt));D.set(e),e=D}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,x=t.m,g=t.n,p=s*8;do{if(!d){h=Wn(n,u,1);var b=Wn(n,u+1,3);if(u+=3,b)if(b==1)d=i_,m=s_,x=9,g=5;else if(b==2){var E=Wn(n,u,31)+257,T=Wn(n,u+10,15)+4,C=E+Wn(n,u+5,31)+1;u+=14;for(var _=new wn(C),M=new wn(19),R=0;R<T;++R)M[t_[R]]=Wn(n,u+R*3,7);u+=T*3;for(var P=$h(M),N=(1<<P)-1,z=Lo(M,P,1),R=0;R<C;){var U=z[Wn(n,u,N)];u+=U&15;var v=U>>4;if(v<16)_[R++]=v;else{var F=0,Y=0;for(v==16?(Y=3+Wn(n,u,3),u+=2,F=_[R-1]):v==17?(Y=3+Wn(n,u,7),u+=3):v==18&&(Y=11+Wn(n,u,127),u+=7);Y--;)_[R++]=F}}var W=_.subarray(0,E),it=_.subarray(E);x=$h(W),g=$h(it),d=Lo(W,x,1),m=Lo(it,g,1)}else Xn(1);else{var v=r_(u)+4,y=n[v-4]|n[v-3]<<8,S=v+y;if(S>s){l&&Xn(0);break}a&&c(f+y),e.set(n.subarray(v,S),f),t.b=f+=y,t.p=u=S*8,t.f=h;continue}if(u>p){l&&Xn(0);break}}a&&c(f+131072);for(var rt=(1<<x)-1,ct=(1<<g)-1,Rt=u;;Rt=u){var F=d[Kh(n,u)&rt],xt=F>>4;if(u+=F&15,u>p){l&&Xn(0);break}if(F||Xn(2),xt<256)e[f++]=xt;else if(xt==256){Rt=u,d=null;break}else{var Ft=xt-254;if(xt>264){var R=xt-257,zt=Hd[R];Ft=Wn(n,u,(1<<zt)-1)+Yd[R],u+=zt}var $=m[Kh(n,u)&ct],nt=$>>4;$||Xn(3),u+=$&15;var it=n_[nt];if(nt>3){var zt=Wd[nt];it+=Kh(n,u)&(1<<zt)-1,u+=zt}if(u>p){l&&Xn(0);break}a&&c(f+131072);var pt=f+Ft;if(f<it){var wt=r-it,_t=Math.min(it,pt);for(wt+f<0&&Xn(3);f<_t;++f)e[f]=i[wt+f]}for(;f<pt;++f)e[f]=e[f-it]}}t.l=d,t.p=Rt,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=g)}while(!h);return f!=e.length&&o?o_(e,0,f):e.subarray(0,f)};var c_=new wn(0);var h_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Xn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},u_=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function $d(n,t){var e=h_(n);return e+8>n.length&&Xn(6,"invalid gzip data"),l_(n.subarray(e,-8),{i:2},t&&t.out||new wn(u_(n)),t&&t.dictionary)}var f_=typeof TextDecoder<"u"&&new TextDecoder,d_=0;try{f_.decode(c_,{stream:!0}),d_=1}catch{}var p_=n=>new Promise(t=>setTimeout(t,n));async function Qh(n,t){let e;for(let i=0;i<3;i++)try{return await t()}catch(s){e=s,i<2&&await p_(320*(i+1))}throw Error(n+" \xB7 "+(e?.message||"download failed"))}async function Kd(n){let t=await fetch(n);if(!t.ok)throw Error("HTTP "+t.status);return t}var jd=()=>Qh("Subtitles",async()=>(await Kd("art/lines.json?v=voices1")).json());function m_(n){let t=new Uint8Array(n);if(t[0]!==31||t[1]!==139)return n;let e=$d(t);return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}function ri(n){let t="art/"+n+".bin"+(n==="world"?"?v=checkout2":"");return Qh(t,async()=>{let e=m_(await(await Kd(t)).arrayBuffer());if(n==="world"){if(new Uint8Array(e)[0]!==123)throw Error("unexpected scene data")}else if(n==="stride"){if(new DataView(e).getUint32(0,!0)!==827607367)throw Error("invalid walk clips")}else if(n==="faces"){if(new DataView(e).getUint32(0,!0)!==827934027)throw Error("invalid face shapes")}else if(n==="lips"){if(new DataView(e).getUint32(0,!0)!==827345228)throw Error("invalid lip tracks")}else if(n==="stock"){if(new DataView(e).getUint32(0,!0)!==827020371)throw Error("invalid shelf stock")}else if(n==="wrists"){let i=new DataView(e),s=0;for(let r=0;r<2;r++){let o=i.getUint32(s,!0),a=i.getUint32(s+4,!0);if(!o||!a)throw Error("empty hand mesh");s+=8+o*16+a*2}if(s!==e.byteLength)throw Error("incomplete hands")}else{let[i,s]=new Uint32Array(e,0,2);if(!i||!s||8+i*29+s*4!==e.byteLength)throw Error("incomplete model")}return e})}function Qd(n){let t=n.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),i=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):"",s=matchMedia("(pointer: coarse)").matches,r=navigator.deviceMemory||0,o=navigator.hardwareConcurrency||4,a=navigator.connection?.saveData||s||r>0&&r<=4||o<=4||n.capabilities.maxTextureSize<4096||/SwiftShader|llvmpipe|Intel.*UHD|Adreno|Mali/i.test(i),l=!a&&o>=8&&/NVIDIA|GeForce|Radeon RX|Apple M[2-9]|Intel.*Arc/i.test(i);return{start:a?0:l?2:1,max:a?0:2}}var g_=new So;async function As(n,t){return Qh(n,async()=>{let e=await g_.loadAsync(n);return e.flipY=!1,e.wrapT=e.wrapS=jn,e.anisotropy=[1,4,8][t]||1,e.name=n,e})}function tp(n,t){return t===0&&ac.eco.includes(n)?"eco/"+n:t===2&&ac.hd.includes(n)?"hd/"+n:n}var ep=n=>ac.normal.includes(n);async function tu(n,t,e){let i=0;await Promise.all(Array.from({length:t},async()=>{for(;i<n.length;){let s=i++;await e(n[s],s)}}))}function Ar(n){n&&(n.dispose(),n.image?.close?.())}var eu=["Lite","Balanced","High"];function nu(n,t){let e=0,i=0,s=0;return(r,o,a)=>s>0?(s--,o):(e=r<27||a<.84&&r<39?e+1:0,i=a>.95&&r>53?i+1:0,e>=2&&o>0?(e=0,s=3,o-1):i>=6&&o<t?(i=0,s=5,o+1):o)}var Gi=(n,t,e)=>_r.smoothstep(e,n,t),iu=_r.lerp;async function np(n,t,e){let[i,s,r,o]=await Promise.all([ri("wrists"),...["hand_skin","hand_normal","cast_pile"].map(_=>As("art/"+_+".webp",e))]),a=new DataView(i),l=0;function c(){let _=a.getUint32(l,!0),M=a.getUint32(l+4,!0);l+=8;let R=new ve;for(let[P,N,z]of[["position",3,9e4],["normal",3,32767],["uv",2,32767]]){let U=new Int16Array(i,l,N*_);l+=_*N*2,R.setAttribute(P,new Kt(Float32Array.from(U,F=>F/z),N))}return R.setIndex(new Kt(new Uint16Array(i,l,M),1)),l+=M*2,R}let h=c(),u=c(),f=h.attributes.position;for(let _=0;_<f.count;_++){let M=f.getZ(_);if(M>0){let R=1-.68*Gi(.002,.042,M);f.setXYZ(_,f.getX(_)*R,f.getY(_)*R,M*.51)}}function d(_,M,R){let P=t([M,R,0],_,"HAND");return P.uniforms.extend={value:0},P.uniforms.seated={value:0},P}let m=d(o,5399911,.81),x=[-1,1].map(_=>{let M=new Te;M.scale.x=_,n.add(M);let R=d(s,15853778,.51);R.uniforms.detail.value=r,R.uniforms.reliefWeight.value=.46;let P=new Yt(h,R),N=new Yt(u,m);return M.add(P,N),{root:M,palm:P,sleeve:N,side:_}}),g=new Te,p=d(null,3752774,.32);function b(_,M,R,P,N,z,U){let F=new Yt(new qe(N,z,P,24),U);F.rotation.x=-Math.PI*.5,F.position.set(_,M,R),g.add(F)}b(0,0,0,.216,.026,.026,p),b(0,0,-.107,.049,.043,.026,p),b(0,0,-.14,.024,.042,.042,p);for(let _=0;_<6;_++)b(0,0,.047+_*.01,.005,.028,.028,p);b(0,0,-.153,.004,.036,.036,d(null,16772516,.3));let v=new Yt(new ei(.011,12,8),d(null,14367257,.65));v.position.set(0,.024,-.062),g.add(v),x[1].root.add(g);let y=new O,S=new Ue,E=(_,M,R)=>Gi(_,M,R);function T(_,M,R,P,N){let z=_.w.cabin,U=_.time-z.clock,F=M>0,Y=Math.PI/6;y.set(M*.18*Math.cos(Y),.18*Math.sin(Y),0),z.wheel.updateMatrix(),y.applyMatrix4(z.wheel.matrix);let W=F?E(.6,1.06,U)*(1-E(1.42,1.81,U)):0,it=F?0:E(0,.36,U)*(1-E(.86,1.26,U));F?y.lerp(C.set(-.2,.84,-.45),W):y.lerp(C.set(-.74,.76,-.22),it);let rt=Math.PI/180,ct=13+77*it-35*W,Rt=71+27*W+8*it;P.rotation.set(9*rt,ct*rt,-Rt*rt,"YXZ"),N.rotation.copy(P.rotation),N.scale.set(1,1,2.12),P.material.uniforms.extend.value=0,C.set(0,-.036,-.115).applyEuler(P.rotation),C.x*=M,y.sub(C),z.root.localToWorld(y),n.worldToLocal(y),R.position.copy(y),R.quaternion.copy(n.quaternion).invert().multiply(S.copy(z.root.quaternion))}let C=new O;return _=>{let M=_.time-_.strikeAt,R=Gi(0,.065,M)*(1-Gi(.064,.139,M)),P=Gi(.047,.151,M)*(1-Gi(.18,.384,M)),N=Gi(0,.14,_.time-_.reachAt)*(1-Gi(.155,.39,_.time-_.reachAt)),z=Math.min(1,n.aspect/1.48);for(let{side:U,root:F,palm:Y,sleeve:W}of x){let it=U>0,rt=it&&_.lit,ct=_.swingSide===0||_.swingSide===U,Rt=P*(ct?1:.12),xt=R*(ct?1:.2),Ft=it?N:0,zt=Math.max(Ft,Rt),$=U*Math.sin(_.foot*.75)*_.walk,nt=Math.sin(_.time*1.9),pt=_.dread*.003*Math.sin(_.time*31+U)+_.jolt*.025*Math.sin(_.time*52),wt=(rt?.286:.222)-$*.014+xt*.016,_t=(rt?-.158:-.243)+$*.013+.003*nt+pt+_.dread*.017-.018*xt,kt=(rt?-.409:-.293)-$*.026+xt*.041,$t=_.swingSide===0?.093:.075;wt=iu(wt,Ft>Rt?.117:$t,zt)*z,_t=iu(_t,Ft>Rt?-.104:-.092,zt),kt=iu(kt,Ft>Rt?-.422:-.488,zt);let D=rt?1.5:.81+$*.083+.05*nt,L=rt?.11:.092+$*.065+_.dread*.14,G=rt?.122:.28+.037*$;if(Y.material.uniforms.seated.value=W.material.uniforms.seated.value=_.driving?1:0,_.driving){T(_,U,F,Y,W),it&&(g.visible=!1);continue}F.quaternion.identity(),F.position.set(U*wt,_t,kt);let B=zt;Y.rotation.set(L+B*(rt?.05:.47),rt?1.21:G-B*.13,-D*(1-.78*B*(rt?0:1)),"YXZ"),Y.material.uniforms.extend.value=rt?-1:B,W.rotation.set(L+B*.38,G+B*.13,-D*.55,"YXZ"),W.scale.z=1+B*.64,it&&(g.visible=rt,g.position.set(-.136,.003,-.013),g.rotation.set(L,G,0,"YXZ"))}}}var lc=Math.PI/180,x_=[0,3,4,5,7,8,11,12,15,1,2,10,6,9,13,14,0,3],su=(n,t,e)=>{let i=ot((e-n)/(t-n));return i*i*(3-2*i)},sp=n=>n[3]===3&&String(n[4]).startsWith("ix_goods")&&Math.abs(n[12])===90&&n[8]<1&&n[10]===1.6&&n[9]>1;function v_(n){return n|=0,(t,e)=>(n=Math.imul(n,196314165)+907633515|0,t+(e-t)*((n>>>9)/8388608))}function y_(n){let t=new DataView(n),e=8;if(t.getUint32(0,!0)!==827020371)throw Error("invalid stock");return Array.from({length:t.getUint32(4,!0)},()=>[0,1].map(()=>{let i=t.getUint32(e,!0),s=t.getUint32(e+4,!0);e+=8;let r=new Int16Array(n,e,i*3);e+=i*6;let o=new Int16Array(n,e,i*3);e+=i*6;let a=new Int16Array(n,e,i*2);e+=i*4;let l=new Uint16Array(n,e,s);e+=s*2;let c=1e9,h=-1e9,u=1e9,f=-1e9,d=1e9,m=-1e9;for(let x=0;x<i;x++){let g=r[x*3],p=r[x*3+1],b=r[x*3+2];c=Math.min(c,b),h=Math.max(h,b),u=Math.min(u,p),f=Math.max(f,p),d=Math.min(d,g),m=Math.max(m,g)}return{n:i,t:s,pos:r,norm:o,uv:a,idx:l,height:(h-c)/800,width:(f-u)/800,depth:(m-d)/800}}))}var ip=["stock0","stock1"],rp={stock0:["#ffffff",.3,0,0,"catalog.webp",0],stock1:["#ffffff",.3,0,0,"catalog2.webp",0]},cc=class{async load(t,e){this.w=t,this.items=y_(await ri("stock")),this.bays=[],this.queue=[],this.cards=[],this.last=new O(1e9,0,0);let i=0;for(let s of e){let[r,o,,,,,a,l,c,h,,,u]=s,f={l:r,h:o,x:l,z:-a,y:c-.8,width:h*100,seed:i++>>1,yaw:u*lc,gone:new Set,mesh:null,level:-1};f.columns=Math.max(1,Math.floor(f.width/19)),f.nx=-Math.sin(f.yaw),f.nz=Math.cos(f.yaw);let d=a*100,m=l*100,x=Math.round(ot((Math.abs(m)-246)/350,0,8)),g=d>2180?Math.floor(d/1230):0;f.depart=(x_[m<0?x:x+9]+g*3)%16,m>0&&m<235&&d>1070&&d<1180&&(f.depart=10),f.page=0;let p=Math.abs(Math.round((d-1130)/260))%4;f.depart!==9&&p%2&&(f.page=1,f.depart===3&&p===3&&(f.depart=9)),f.rack=t.rackAt(f.x,f.z),f.rack&&!r&&(f.rack.bays||=[]).push(f),this.bays.push(f)}this.far()}id(t,e){return t.page*96+t.depart*6+(Math.floor(e/t.columns)+Math.floor(e%t.columns/3)+t.seed)%6}anchor(t,e){return[-11,t.width*((e%t.columns+.5)/t.columns-.5),.95+32*Math.floor(e/t.columns)]}place(t,e,i,s,r,o,a=!1){let l=Math.cos(t.yaw),c=Math.sin(t.yaw),h=e*l-i*c,u=i*l+e*c;a?(r[o]=u,r[o+1]=s,r[o+2]=-h):(r[o]=t.x+u*.01,r[o+1]=t.y+s*.01,r[o+2]=t.z-h*.01)}far(){let t=new Map;for(let e of this.bays){let i=[e.l,e.h,e.page].join("/");t.has(i)||t.set(i,[]),t.get(i).push(e)}for(let e of t.values()){let[i]=e,s=e.reduce((d,m)=>d+m.columns*5,0),r=new Float32Array(s*12),o=new Float32Array(s*12),a=new Float32Array(s*8),l=new Float32Array(s*4),c=new Uint32Array(s*6),h=0;for(let d of e){d.card={start:h*4,count:d.columns*20,shade:l};for(let m=0;m<d.columns*5;m++,h++){let x=this.id(d,m),[g,p,b]=this.anchor(d,m),v=this.items[x][0],y=x%96,S=Math.min(18.4,Math.max(v.width*1.12,9)),E=Math.min(29,v.height*1.08);for(let T=0;T<4;T++){let C=T>=2?1:0,_=T===1||T===2?1:0,M=h*4+T;this.place(d,g-1,p+(C-.5)*S,b+(1-_)*E,r,M*3),this.place(d,-1,0,0,o,M*3,!0),a[M*2]=(y%12+.02+C*.96)/12,a[M*2+1]=(Math.floor(y/12)+.02+_*.96)/8,l[M]=(_?.92:.66)*this.shelf(d,m)}c.set([h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3],h*6)}}let u=new ve;u.setAttribute("position",new Kt(r,3)),u.setAttribute("normal",new Kt(o,3)),u.setAttribute("uv",new Kt(a,2)),u.setAttribute("shade",new Kt(l,1)),u.setIndex(new Kt(c,1));let f=new Yt(u,this.w.materials[ip[i.page]]);f.matrixAutoUpdate=!1;for(let d of e)d.card.attr=u.attributes.shade,d.card.keep=l.slice(d.card.start,d.card.start+d.card.count);this.w.scene.add(f),this.w.nodes.push([f,i.l,i.h])}}shelf(t,e){return[.74,.8,.86,.93,1.12][Math.floor(e/t.columns)]}showCard(t,e){let{attr:i,start:s,count:r,keep:o}=t.card;t.card.off!==!e&&(t.card.off=!e,e?i.array.set(o,s):i.array.fill(-1,s,s+r),i.addUpdateRange(s,r),i.needsUpdate=!0)}build(t,e){let i=[],s=0,r=0;for(let m=0;m<t.columns*5;m++){if(t.gone.has(m))continue;let x=this.id(t,m),g=this.items[x][e],p=(t.depart<6||t.depart===10)&&(m+3*t.seed)%13!==4&&x%96<80;i.push([m,x,g,p]),s+=g.n+(p?10:0),r+=g.t+(p?24:0)}let o=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s*2),c=new Float32Array(s),h=s>65535?new Uint32Array(r):new Uint16Array(r),u=0,f=0;for(let[m,x,g,p]of i){let b=this.anchor(t,m),v=v_(t.seed*233+m*17),y=this.shelf(t,m);b[0]+=v(-1.8,2.1);let S=v(-3.35,4.75)*lc,E=v(-9.1,9.1)*lc,T=v(-2.8,2.8)*lc,C=v(.91,1.02),_=v(.93,1),M=v(.93,1.012),R=Math.sin(S),P=Math.cos(S),N=Math.sin(E),z=Math.cos(E),U=Math.sin(T),F=Math.cos(T),Y=[P*z,P*N,R,U*R*z-F*N,U*R*N+F*z,-U*P,-(F*R*z+U*N),z*U-F*R*N,F*P];for(let xt=0;xt<g.n;xt++){let Ft=g.pos[xt*3]/800,zt=g.pos[xt*3+1]/800,$=g.pos[xt*3+2]/800,nt=Ft*C,pt=zt*_,wt=$*M;this.place(t,b[0]+nt*Y[0]+pt*Y[3]+wt*Y[6],b[1]+nt*Y[1]+pt*Y[4]+wt*Y[7],b[2]+nt*Y[2]+pt*Y[5]+wt*Y[8],o,(u+xt)*3);let _t=g.norm[xt*3]/32767,kt=g.norm[xt*3+1]/32767,$t=g.norm[xt*3+2]/32767;this.place(t,_t*Y[0]+kt*Y[3]+$t*Y[6],_t*Y[1]+kt*Y[4]+$t*Y[7],_t*Y[2]+kt*Y[5]+$t*Y[8],a,(u+xt)*3,!0),l[(u+xt)*2]=g.uv[xt*2]/32767,l[(u+xt)*2+1]=g.uv[xt*2+1]/32767,c[u+xt]=y*(.62+.38*su(0,5,$))*(1-.36*su(14,31,$)*(m<t.columns*4?1:0))*(1-.45*su(-1,5,Ft))}for(let xt=0;xt<g.t;xt++)h[f++]=u+g.idx[xt];if(u+=g.n,!p)continue;let W=g.height*(.948+.015*((m+t.seed)%7)),it=Math.min(18,g.width),rt=Math.min(11,g.depth),ct=x%96,Rt=this.anchor(t,m);Rt[0]+=5.8+rt,Rt[1]+=((m+t.seed)%3-1)*1.2;for(let xt=0;xt<5;xt++)for(let Ft=0;Ft<2;Ft++){let zt=xt*.5-1,$=u+xt*2+Ft;if(this.place(t,Rt[0]+(zt*zt-.82)*rt*.46,Rt[1]+it*.495*zt+Ft*.65,Rt[2]+Ft*W,o,$*3),this.place(t,-.8,zt*.6,.1,a,$*3,!0),l[$*2]=(ct%12+.032+xt*.25*.936)/12,l[$*2+1]=(Math.floor(ct/12)+.928-Ft*.902)/8,c[$]=y*(Ft?.3:.42),xt&&Ft){let nt=u+xt*2;h.set([nt-2,nt,nt+1,nt-2,nt+1,nt-1],f),f+=6}}u+=10}let d=new ve;d.setAttribute("position",new Kt(o,3)),d.setAttribute("normal",new Kt(a,3)),d.setAttribute("uv",new Kt(l,2)),d.setAttribute("shade",new Kt(c,1)),d.setIndex(new Kt(h,1)),d.computeBoundingSphere(),t.mesh?(t.mesh.geometry.dispose(),t.mesh.geometry=d):(t.mesh=new Yt(d,this.w.materials[ip[t.page]]),t.mesh.matrixAutoUpdate=!1,this.w.scene.add(t.mesh),t.pivot&&t.mesh.matrix.copy(t.pivot)),t.level=e,this.showCard(t,!1)}drop(t){t.mesh&&(this.w.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,t.level=-1,this.showCard(t,!0))}update(t,e=!1){let i=this.w,s=i.tier;if(e||t.distanceToSquared(this.last)>.8||i.phase!==this.phase||s!==this.tier){this.last.copy(t),this.phase=i.phase,this.tier=s,this.queue.length=0;let o=[1.9,3.4,4.6][s],a=[4.6,9,13][s];for(let l of this.bays){let c=-1;if(i.phase>=l.l&&i.phase<=l.h){let h=t.x-l.x,u=t.z-l.z,f=Math.abs(h*l.nz-u*l.nx),d=h*l.nx+u*l.nz,m=Math.hypot(Math.max(0,f-l.width*.005),d);(l.pivot||d>-1.2&&m<a&&Math.abs(t.y-l.y)<4)&&(c=m<o?0:1)}c<0?this.drop(l):l.level!==c&&this.queue.push([Math.hypot(t.x-l.x,t.z-l.z)+(l.mesh?3:0),l,c])}this.queue.sort((l,c)=>l[0]-c[0])}let r=performance.now()+(e?1e6:s?2.4:1.4);for(;this.queue.length&&performance.now()<r;){let[,o,a]=this.queue.shift();this.build(o,a)}}tilt(t,e){for(let i of t.bays||[])i.pivot=e?e.clone():null,!i.mesh&&e&&this.build(i,1),i.mesh&&i.mesh.matrix.copy(e||new Jt)}take(t,e){let i=null,s=2.4,r=Math.sin(e),o=-Math.cos(e),a=[0,0,0];for(let l of this.bays)if(!(l.pivot||this.w.phase<l.l||this.w.phase>l.h||Math.hypot(l.x-t.x,l.z-t.z)>3.2))for(let c=l.columns*2;c<l.columns*5;c++){if(l.gone.has(c))continue;let h=this.anchor(l,c);this.place(l,...h,a,0);let u=a[0]-t.x,f=a[2]-t.z,d=Math.hypot(u,f),m=(u*r+f*o)/(d||1),x=d+(1-m)*1.6+Math.abs(a[1]+.1-1.15)*.7;x<s&&(s=x,i=[l,c])}i&&(i[0].gone.add(i[1]),i[0].mesh&&this.build(i[0],i[0].level))}reset(){for(let t of this.bays)t.gone.size&&(t.gone.clear(),t.mesh&&this.build(t,t.level))}};var ot=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),hn=(n,t,e)=>n+(t-n)*e,gt=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),J=(n=0,t=0,e=0)=>new O(n,t,e),Cr=Math.PI/180,Rr=[[-7.5,7.1,0,0],[10.5,7.1,1,2],[-13.5,7.1,0,3],[13.5,7.1,0,4],[-25.5,7.1,0,5],[28.5,7.1,0,0],[-6.1,26,1,1],[10,26,0,2],[-18.1,26,0,3],[6.1,43,0,4],[-10,43,1,5],[18,43,1,0]],__=["#b7b6ae","#475466","#a23325","#2a3434","#e9e9df","#182435"],ru="art/",M_=`
varying vec3 P,N; varying vec2 tc;
#ifdef USE_INSTANCING_COLOR
varying vec3 coat;
#endif
#if defined(PACK)||defined(CABIN)
attribute float shade;varying float cover;
#endif
uniform float time;
#ifdef SUIT
attribute vec3 before,after;
attribute float sleeve;
attribute vec4 lip0,lip1,lip2,lip3;
uniform float delta,pace,form,jaw,flinch,bite;
uniform vec4 lips;
#endif
#ifdef CAST
uniform float stride,weight,gaze,recoil;
uniform sampler2D cycle;
attribute float walkOffset;
attribute vec3 binding;
uniform mat4 bones[10];
uniform bool physical,posed;
uniform vec2 lift;
#endif
#ifdef HAND
uniform float extend,seated;
#endif
#ifdef CAST
vec3 frameAt(int i){return texelFetch(cycle,ivec2(i%1024,i/1024),0).xyz;}
#endif
void main(){
 vec3 p=position,n=normal;
 #if defined(PACK)||defined(CABIN)
 cover=shade;
 #endif
 #ifdef HAND
 // Uncurl the fingertips as the wrist opens for contact.
 float finger=max(0.,-p.z-.112);
 float arc=finger*max(0.,extend)*10.3;
 p.y+=.48*arc*finger;
 p.z-=.012*arc*arc;
 n.yz=mat2(cos(arc),sin(arc),-sin(arc),cos(arc))*n.yz;
 if(extend<0.){
  float curl=clamp((-p.z-.129-p.y*.42)*21.,0.,1.76);
  mat2 grip=mat2(cos(curl),-sin(curl),sin(curl),cos(curl));
  vec2 pivot=vec2(-.044,-.13);
  p.yz=pivot+grip*(p.yz-pivot);n.yz=grip*n.yz;
 }
 #endif
 #ifdef SUIT
 p+=delta<0.?before*(-delta):after*delta;
 float hand=sleeve;
 float foot=(1.-smoothstep(.05,.41,p.y))*(1.-hand);
 float side=sign(p.x);
 float s=sin(pace)*side;
 float body=smoothstep(.28,.79,p.y);
 p.z-=s*(foot*.111-hand*.105)*min(1.,flinch+.12);
 p.y+=max(0.,s)*foot*.078*flinch;
 p.y+=body*(.005*sin(time*3.)+.011*sin(pace*2.)*flinch);
 p.y+=hand*(.037*sin(time*2.+side)+form*.21*(sin(time*4.+side)*.55+.6));
 p.x+=hand*side*(.04+form*.095);
 p.z-=body*body*(form*.14+.012*sin(time*2.1));
 p.x+=body*body*form*(.045*sin(time*2.4)+.015*sin(time*12.));
 // Drop, spread, round, press and tuck. Packed offsets of up to 8 cm in 100.
 p+=.08*(lip0.xyz*jaw+vec3(lip0.w,lip1.xy)*lips.x+vec3(lip1.zw,lip2.x)*lips.y+lip2.yzw*lips.z+lip3.xyz*lips.w);
 float muzzle=(1.-smoothstep(.038,.173,length((p.xy-vec2(0.,.748))*vec2(.85,1.11))))*smoothstep(.035,.13,-p.z);
 p.y-=bite*muzzle*(.12-.139*smoothstep(.736,.8,p.y));
 p.x*=1.+bite*muzzle*.26;
 #endif
 #ifdef CAST
 if(physical){
 mat4 bone=bones[int(binding.x)]*(1.-binding.z)+bones[int(binding.y)]*binding.z;
 p=(bone*vec4(p,1.)).xyz;
 n=mat3(bone)*n;
 }else{
 // An arm that is reaching or carrying takes no swing from the walk.
 vec2 owner=vec2(binding.x>1.5&&binding.x<5.5?(binding.x<3.5?lift.x:lift.y):0.,binding.y>1.5&&binding.y<5.5?(binding.y<3.5?lift.x:lift.y):0.);
 float swing=weight*(posed?1.-mix(owner.x,owner.y,binding.z):1.);
 if(walkOffset>=1.&&swing>0.){
  int i=int(walkOffset)-1;
  p+=mix(frameAt(i+int(stride)),frameAt(i+(int(stride)+1)%24),fract(stride))*swing;
 }else if(walkOffset<0.&&swing>0.){
 float amt=sin(stride*.261799)*sign(p.x)*swing;
 float feet=1.-smoothstep(.05,.88,p.y);
 p.z+=amt*feet*.21;
 p.y+=max(0.,amt)*feet*.075;
 p.z-=smoothstep(.14,.31,abs(p.x))*(1.-smoothstep(.98,1.55,p.y))*amt*.15;
 }
 if(posed){
  mat4 bone=bones[int(binding.x)]*(1.-binding.z)+bones[int(binding.y)]*binding.z;
  p=(bone*vec4(p,1.)).xyz;n=mat3(bone)*n;
 }
 float look=gaze*smoothstep(1.34,1.58,position.y);
 float upper=smoothstep(.88,1.4,p.y);
 p.y+=upper*(.004*sin(time*2.5+modelMatrix[3].x)-.064*recoil);
 if(recoil>0.){
  float arm=smoothstep(.142,.235,abs(p.x))*(1.-smoothstep(1.05,1.48,p.y))*smoothstep(.54,.78,p.y);
  p.x+=arm*sign(p.x)*recoil*.18;
  p.y+=recoil*arm*.11;
  p.z-=recoil*arm*.17;
 }
 mat2 swivel=mat2(cos(look),-sin(look),sin(look),cos(look));
 p.xz=swivel*p.xz;n.xz=swivel*n.xz;
 }
 #endif
 #ifdef USE_INSTANCING
 #ifdef USE_INSTANCING_COLOR
 coat=instanceColor;
 #endif
 p=(instanceMatrix*vec4(p,1.)).xyz;
 n=normalize(mat3(instanceMatrix)*n);
 #endif
 P=(modelMatrix*vec4(p,1.)).xyz;N=normalize(mat3(modelMatrix)*n);tc=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 #ifdef PACK
 if(shade<0.)gl_Position=vec4(2.,2.,2.,1.);
 #endif
 #ifdef HAND
 // Compress just the view model's depth so a shelf cannot cut off a wrist.
 gl_Position.z-=.22*(1.-seated)*gl_Position.w;
 #endif
}`,b_=`
varying vec3 P,N;varying vec2 tc;
#ifdef USE_COLOR
varying vec3 coat;
#endif
#if defined(PACK)||defined(CABIN)
varying float cover;
#endif
uniform vec3 tint,aim,fogTint,firePos;
uniform float tile,emission,panic,lamp,time,flash,flame,haze,fade;
uniform sampler2D sheet,detail;
uniform float reliefWeight;
#ifdef HAND
uniform float seated;
#endif
${Bd}
void main(){
 vec3 n=normalize(N),v=cameraPosition-P;
 float r=max(length(v),.01);v/=r;
 #if (defined(CAST) && !defined(HAIR)) || defined(SUIT)
 #else
 if(dot(n,v)<0.)n=-n;
 #endif
 vec2 uvv=tc;
 vec3 axis=abs(n);
 if(tile>0.)uvv=(axis.y>.6?P.xz:axis.x>.6?vec2(P.z,-P.y):vec2(P.x,-P.y))/tile;
 vec4 ink=vec4(tint,1.);
 #ifdef USE_COLOR
 ink.rgb=coat;
 #endif
 #ifdef MAP
 ink*=texture2D(sheet,uvv);
 if(ink.a<.39)discard;
 #endif
 if(reliefWeight>0.){
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec2 a=dFdx(uvv),b=dFdy(uvv);
  vec3 U=cross(dy,n),V=cross(n,dx);
  vec3 tangent=U*a.x+V*b.x,bitangent=U*a.y+V*b.y;
  float norm=inversesqrt(max(1.e-12,max(dot(tangent,tangent),dot(bitangent,bitangent))));
  vec3 bump=texture2D(detail,uvv).xyz*2.-1.;
  n=normalize(n+(bump.x*tangent-bump.y*bitangent)*norm*reliefWeight);
 }
 #ifdef SUIT
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 if(fade>=0.?grain>=fade:grain<1.+fade)discard;
 #endif
 ${kd}
 #ifdef MIRROR
 c=ink.rgb;
 #endif
 gl_FragColor=vec4(c,1.);
 #ifdef GLASS
 float sheen=.04+.96*pow(1.-abs(dot(n,v)),5.);
 gl_FragColor=vec4(pow(film(env*1.1+vec3(.02,.03,.03)),vec3(1./2.2)),clamp(.07+sheen*.8,0.,.85));
 #endif
}`,ae=n=>({value:n}),qn={...nn,aim:ae(J()),fogTint:ae(J()),time:ae(0),lamp:ae(0),panic:ae(0),flash:ae(0),haze:ae(.008),flame:ae(0),firePos:ae(J())};function Ve(n,t,e=""){let[i,s,r,o,,a]=n,l={};t&&(l.MAP=1),e&&(l[e]=1);let c=e==="GLASS",h=new Xe({vertexShader:M_,fragmentShader:b_,defines:l,side:Ze,transparent:c,depthWrite:!c,uniforms:{...qn,tint:ae(new ne(i).convertLinearToSRGB()),tile:ae(a||0),sheet:ae(t),detail:ae(null),reliefWeight:ae(0),emission:ae(o||0),rough:ae(s),metal:ae(r||0),stride:ae(0),delta:ae(0),jaw:ae(0),pace:ae(0),form:ae(0),fade:ae(1),flinch:ae(0)}});return e==="SUIT"&&(h.uniforms.bite=ae(0),h.uniforms.lips=ae(new Me)),h}var lp=Array.from({length:10},()=>new Jt);function w_(n,t,e,i,s){if(!s.defines?.CAST)return;let r=this.parent.userData;s.uniforms.physical.value=!!r.bones,s.uniforms.bones.value=r.bones||r.pose||lp,s.uniforms.posed.value=!r.bones&&!!r.pose,r.lift&&s.uniforms.lift.value.fromArray(r.lift),s.uniforms.stride.value=r.stride||0,s.uniforms.weight.value=r.weight||0,s.uniforms.gaze.value=r.gaze||0,s.uniforms.recoil.value=r.recoil||0,s.uniformsNeedUpdate=!0}var ou=[new ln,new ei(.5,10,7),new qe(.5,.5,1,10),new Ye];function op(n){let t=[],e=[],i=[];for(let r=0;r<5;r++){let o=t.length/3;for(let a=0;a<=10;a++){let l=a/10,c=n*33+r*13+a*17,h=(r%2-.5)*.396+.063*Math.sin(c*.38)+(r===4?.22:0),u=-.334+r*.155+.049*Math.sin(.81*c),f=(l-.5)*(.8+.136*Math.sin(r*83+n))+.027*Math.cos(r*28),d=(.2+.048*Math.cos(c))*(.72+.28*Math.sin(Math.PI*l));for(let m=0;m<6;m++){let x=m*Math.PI/3,g=Math.cos(x)*d;if(t.push(h+g,u+.093*Math.sin(x)+g*.18*Math.sin(r*27+a),f),e.push(m/5,l),!a)continue;let p=o+a*6+m,b=o+a*6+(m+1)%6;i.push(p-6,b-6,p,p,b-6,b)}}for(let a of[o,o+60])for(let l=1;l<5;l++)i.push(a,a+l,a+l+1)}let s=new ve;return s.setAttribute("position",new oe(t,3)),s.setAttribute("uv",new oe(e,2)),s.setIndex(i),s.computeVertexNormals(),s}ou.push(null,op(1),op(2));ou[3].setAttribute("uv",new oe([0,0,1,0,0,1,1,1],2));var Er=new an;function S_(n,t,e,i=0){return new O(t,e,-n)}function ap(n){let[,,,t,,,e,i,s,r,o,a,l,c,h]=n;return Er.position.set(i,s,-e),Er.rotation.set(c*Cr,-l*Cr,h*Cr,"YXZ"),t===3?Er.scale.set(r,o,1):Er.scale.set(o,a,r),Er.updateMatrix(),Er.matrix}function T_(n){let t=new DataView(n),e=new Map,i=t.getUint32(4,!0),s=t.getUint32(8,!0);if(s!==24)throw Error("incorrect stride length");let r=new Float32Array(Math.ceil((n.byteLength-12-i*8)/6144)*4096),o=12,a=0;for(let c=0;c<i;c++){let h=t.getUint32(o,!0),u=t.getUint32(o+4,!0);o+=8;let f=new Int16Array(n,o,u*s*3);o+=f.byteLength,e.set(h,a/4);for(let d=0;d<u;d++)for(let m=0;m<s;m++){let x=3*(u*m+d);r[a++]=f[x+1]*.001,r[a++]=f[x+2]*.001,r[a++]=-f[x]*.001,a++}}let l=new Oi(r,1024,r.length/4096,cn,bn);return l.needsUpdate=!0,{map:l,offsets:e}}function A_(n,t){let e=[],i=[],s=[],r=[],o=[];for(let[,,,,l,c,h,u,f]of n){let d=e.length/3;o.push([d,d+l.length/3,f]);for(let m=0;m<l.length;m+=3)e.push(l[m+1],l[m+2],-l[m]),i.push(h[m+1],h[m+2],-h[m]);for(let m of c)r.push(m+d);for(let m of u)s.push(m)}let a=new ve;if(t){let l=new Float32Array(e.length/3);o.some(c=>c[2])||l.fill(-1);for(let[c,h,u]of o)if(u)for(let f=c;f<h;f++)l[f]=1+t.offsets.get(u)+(f-c)*24;a.setAttribute("walkOffset",new Kt(l,1))}return a.setAttribute("position",new oe(e,3)),a.setAttribute("normal",new oe(i,3)),a.setAttribute("uv",new oe(s,2)),a.setIndex(r),a.userData.panels=o,a}var hc=class{constructor(t,e=-1){this.gpu=new ec({canvas:t,powerPreference:e===0?"default":"high-performance",antialias:e!==0,alpha:!1}),this.gpu.setClearColor(2700089),this.lighting=new ic,this.profile=Qd(this.gpu),this.tier=e<0?this.profile.start:e,this.textures=new Map,this.retryAfter={},this.base={},this.generation=0,this.nextWarm=0,this.scene=new hs,this.cam=new Le(60,1,.035,400),this.scene.add(this.cam),this.nodes=[],this.walls=[],this.actors={},this.materials={},this.phase=-1,this.forms=[],this.loading=new Map;let i=new Yt(new ei(330,40,18),new Xe({side:ke,depthWrite:!1,uniforms:qn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 fogTint; uniform float panic,time;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.31,71.5)))*18352.92);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec2 p=v.xz*2./(.16+h)+time*.006;float cloud=noise(p)*.55+noise(p*2.7)*.3+noise(p*7.)*.15;
    cloud+=.078*(noise(p*16.)-.5)+.043*(noise(p*36.)-.5)+.02*(noise(p*75.)-.5);
    vec3 tone=mix(vec3(.23,.41,.58),vec3(.014,.022,.048),panic);
    vec3 c=mix(fogTint,tone,sqrt(h));
    c=mix(c,mix(vec3(.90,.89,.875),vec3(.145,.174,.226),panic),smoothstep(.365,.795,cloud)*smoothstep(0.,.18,h));
    c+=vec3(.96,.77,.52)*pow(max(0.,dot(v,normalize(vec3(-.54,.34,.68)))),22.)*(1.-panic)*.74;gl_FragColor=vec4(c,1.);}`}));i.renderOrder=-10,this.sky=i,this.scene.add(i)}async load(t){let[e,i]=await Promise.all([ri("world"),ri("stride")]),s=JSON.parse(new TextDecoder().decode(e)),r=T_(i);this.descriptions=Object.assign(s.m,rp);let o=s.h.filter(m=>!m[2]&&sp(m)),a=new Set(o),l=Object.entries(s.m),c=0;await tu(l,6,async([m,x])=>{let g=x[4]?await this.texture(x[4],this.tier):null;this.base[m]=g;let p=m==="glass"?"GLASS":m.startsWith("cast_")?"CAST":m.startsWith("stock")?"PACK":m==="tile"||m==="asphalt"?"GROUND":m.startsWith("ix_goods")?"GOODS":m==="ix_strip"||m==="exCool"?"DIFFUSER":"";this.materials[m]=Ve(x,g,p),m.endsWith("_head")&&(this.materials[m].defines.FACE=1),m.endsWith("_opacity")&&(this.materials[m].defines.HAIR=1),t(++c/l.length)});for(let[m,[x,g,p,b]]of Object.entries(s.a)){let v=new Te;v.position.copy(S_(x,g,p)),v.rotation.y=-b*Cr,this.scene.add(v),this.actors[m]=v,v.userData.home=v.position.clone(),v.userData.casts=+m>=2374}let h=(m,x,g,p)=>{(this.actors[p]||this.scene).add(m),p||this.nodes.push([m,x,g])};this.collision(s.h);let u=new Map;for(let m of[...s.h,...s.u]){if(a.has(m))continue;let[x,g,p,b,v]=m,y=typeof b=="number",S=y?v:b,T=b===1&&m[8]===1.164&&m[9]===.48&&(S==="ix_glaze"||S==="ix_cabinet")?S==="ix_glaze"?5:6:y?b:4,C=[p?0:x,p?6:S==="exId"?2:g,p,T,S].join("/");u.has(C)||u.set(C,[]),u.get(C).push(m)}for(let[m,x]of u){let[g,p,b,v,y]=m.split("/"),S=+v>=5?Ve([+v==5?8665372:5646097,.44,.045],null,"SMOKED"):this.materials[y];if(+v==4){let E=new Yt(A_(x,S.defines.CAST?r:null),S);y==="ix_rail"&&x.forEach((T,C)=>{let _=this.rackAt(T[4][1],-T[4][0]);_&&(_.rail={geom:E.geometry,range:E.geometry.userData.panels[C]})}),S.defines.CAST&&Object.assign(S.uniforms,{cycle:ae(r.map),weight:ae(0),gaze:ae(0),recoil:ae(0),physical:ae(!1),posed:ae(!1),lift:ae(new Mt),bones:ae(lp)}),+b>2374&&S.defines.CAST&&(E.onBeforeRender=w_,E.userData.part=y,x.some(T=>T[8])&&(this.actors[b].userData.walker=!0),E.geometry.setAttribute("binding",new Kt(new Float32Array(E.geometry.attributes.position.count*3),3))),h(E,+g,+p,+b)}else{let E=new ti(ou[+v],S,x.length);x.forEach((T,C)=>{if(E.setMatrixAt(C,ap(T)),!T[2]&&T[8]>0&&T[8]<2.21){let _=this.rackAt(T[7],-T[6]);_&&_.parts.push({mesh:E,i:C,e:T})}}),E.computeBoundingSphere(),h(E,+g,+p,+b)}}this.lot();let[f,d]=await Promise.all(["faces","lips"].map(m=>ri(m).catch(x=>(console.warn("Faces unavailable",x),null))));f&&(this.faces=new rc(this,f)),d&&(this.lipTracks=new oc(d)),this.stock=new cc,await this.stock.load(this,o),this.setPhase(0),await Promise.all([this.form(1),np(this.cam,Ve,this.tier).then(m=>this.hands=m)]),this.quality(this.tier)}lot(){let t=new Jt,e=new Jt;for(let i of[...this.actors[2374].children]){let s=i.isInstancedMesh?i.count:1,r=new ti(i.geometry,i.material,s*Rr.length),o=i.material===this.materials.cAuto0;Rr.forEach(([a,l,c,h],u)=>{t.makeRotationY(c?Math.PI:0).setPosition(a,0,l);for(let f=0;f<s;f++)i.isInstancedMesh?i.getMatrixAt(f,e):e.identity(),r.setMatrixAt(u*s+f,e.premultiply(t)),o&&r.setColorAt(u*s+f,new ne(__[h]).convertLinearToSRGB())}),r.computeBoundingSphere(),this.scene.add(r),this.nodes.push([r,0,3])}}async texture(t,e){let i=tp(t,e);return this.textures.has(i)||this.textures.set(i,As(ru+i,e).catch(s=>{if(this.textures.delete(i),i!==t)return this.texture(t,1);throw s})),this.textures.get(i)}async quality(t){this.tier=t;let e=++this.generation;if(this.nextWarm=0,await tu(Object.entries(this.descriptions),3,async([s,r])=>{if(!r[4]||e!==this.generation)return;let o=this.materials[s].uniforms;try{let a=await this.texture(r[4],t);if(e!==this.generation)return;if(o.sheet.value===this.base[s]&&(o.sheet.value=a),this.base[s]=a,ep(s)){let l=t===2?await this.texture("hd/norm_"+s+".webp",2):null;if(e!==this.generation)return;o.detail.value=l,o.reliefWeight.value=l?s.startsWith("cast_")?.7:.85:0}}catch{}}),e!==this.generation)return;let i=new Set([...Object.values(this.base),...Object.values(this.materials).map(s=>s.uniforms.detail.value)]);for(let[s,r]of this.textures){let o=await r.catch(()=>null);if(e!==this.generation)return;i.has(o)||(this.textures.delete(s),Ar(o))}}collision(t){this.walls=[],this.racks=[],this.fallen=[];for(let[e,i,s,,r,o,a,l,c,h,u,f,d,m]of t){if(s||!o||c+f*.5<.25||c-f*.5>2.08||Math.abs(m)>4)continue;let x=Math.abs(Math.sin(Cr*d)),g=Math.abs(Math.cos(Cr*d));if(this.walls.push({l:e,h:i,x:l,z:-a,w:(u*g+h*x)*.5,d:(h*g+u*x)*.5,top:c+f*.5,low:c-f*.5,clear:r==="glass"}),r==="ix_frame"&&h>8&&f>1.5){let p=this.walls.at(-1);p.parts=[],this.racks.push(p)}}for(let[e,i]of Rr)this.walls.push({l:0,h:3,x:e,z:i,w:.92,d:2.28,top:1.4,low:0})}rackAt(t,e){return this.racks.find(i=>Math.abs(t-i.x)<.78&&Math.abs(e-i.z)<=i.d+.12)}tip(t,e,i){let s=null,r=9;for(let a of this.racks){if(a.fall||this.phase<a.l||this.phase>a.h)continue;let l=Math.hypot(t.x-a.x,Math.max(0,Math.abs(t.z-a.z)-a.d));l<r&&(r=l,s=a)}if(!s)return;let o=s.x>e.x?1:-1;return s.fall={side:o,at:i,amount:0},this.fallen.push(s),s}tiltRack(t,e){let i=t.fall.side,s=e*e*(3-2*e),r=-i*s*(1.49+.056*Math.sin(e*14)*(1-e)),o=new Jt().makeTranslation(t.x+i*.46*s,.64*s,0).multiply(new Jt().makeRotationZ(r)).multiply(new Jt().makeTranslation(-t.x,0,0));for(let{mesh:a,i:l,e:c}of t.parts)a.setMatrixAt(l,ap(c).premultiply(o)),a.instanceMatrix.needsUpdate=!0;if(t.rail){let{geom:a,range:[l,c]}=t.rail,{position:h,normal:u}=a.attributes,f=J();t.rail.pos||(t.rail.pos=h.array.slice(l*3,c*3),t.rail.norm=u.array.slice(l*3,c*3));for(let d=l;d<c;d++)f.fromArray(t.rail.pos,(d-l)*3).applyMatrix4(o).toArray(h.array,d*3),f.fromArray(t.rail.norm,(d-l)*3).transformDirection(o).toArray(u.array,d*3);h.needsUpdate=u.needsUpdate=!0}t.fall.amount=s,this.stock?.tilt(t,s?o:null)}topple(t){for(let e of this.fallen)e.fall.amount<1&&this.tiltRack(e,ot((t-e.fall.at)/.66))}resetRacks(){for(let t of this.fallen)this.tiltRack(t,0),t.fall=null;this.fallen.length=0}setPhase(t){if(this.phase!==t){this.phase=t;for(let[e,i,s]of this.nodes)e.visible=t>=i&&t<=s;this.grid=new Map;for(let e of this.walls)if(!(t<e.l||t>e.h))for(let i=Math.floor((e.x-e.w-1)/4);i<=Math.floor((e.x+e.w+1)/4);i++)for(let s=Math.floor((e.z-e.d-1)/4);s<=Math.floor((e.z+e.d+1)/4);s++){let r=i+1e3*s;this.grid.has(r)||this.grid.set(r,[]),this.grid.get(r).push(e)}}}blocked(t,e,i=.26){if(this.phase<3&&Math.abs(e+25.28)<.065+i&&Math.abs(t-6.71)<.78+i&&Math.abs(t-6.71)+i>.76*(this.tastingOpen||0))return!0;for(let r of this.fallen){let{amount:o,side:a}=r.fall;if(Math.abs(e-r.z)<r.d+i&&Math.abs(t-r.x-a*1.25*o)<r.w+.51*o+i)return!0}return this.grid.get(Math.floor(t/4)+1e3*Math.floor(e/4))?.some(r=>!r.fall&&Math.abs(t-r.x)<r.w+i&&Math.abs(e-r.z)<r.d+i)||!1}covers(t,e,i){return this.grid.get(Math.floor(t/4)+1e3*Math.floor(e/4))?.some(s=>!s.clear&&!s.fall&&s.top>i&&s.low<i-.9&&Math.abs(t-s.x)<s.w&&Math.abs(e-s.z)<s.d)||!1}release(t){let e=this.forms[t];e&&(this.scene.remove(e),e.geometry.dispose(),Ar(e.material.uniforms.sheet.value),Ar(e.material.uniforms.detail.value),e.material.dispose(),this.forms[t]=null)}warm(t){let e=performance.now();if(e<this.nextWarm||this.loading.size)return;this.nextWarm=e+180;let i=Math.floor(t),s=i===12?11:i+1,r=t-i>.55?[s,i]:[i,s],o=r.find(a=>this.forms[a]?.userData.tier!==this.tier&&!(this.retryAfter[a]>e));if(o&&this.form(o).catch(()=>{this.retryAfter[o]=performance.now()+12e3}),this.forms[i]||this.forms[s])for(let a=1;a<=12;a++)r.includes(a)||this.release(a);else if(this.forms.filter(Boolean).length>2){let a=this.forms.map((l,c)=>l?c:null).filter(Boolean).sort((l,c)=>Math.abs(l-t)-Math.abs(c-t));for(let l of a.slice(2))this.release(l)}}async form(t){if(t<1||t>12)return;if(this.loading.has(t))return this.loading.get(t);let e=this.tier,i=["eco/","","hd/"][e],s=(async()=>{let r="form"+t,[o,a,l]=await Promise.all([ri((e===0?"eco/":"")+r).catch(m=>{if(e===0)return ri(r);throw m}),As(ru+i+r+".jpg",e).catch(m=>{if(i)return As(ru+r+".jpg",1);throw m}),e===2?As("art/hd/relief"+t+".jpg",2).catch(()=>null):null]);if(e!==this.tier&&this.forms.some(Boolean)){Ar(a),Ar(l);return}let[c,h]=new Uint32Array(o,0,2),u=new ve,f=8;for(let[m,x,g]of[["position",3,16e3],["normal",3,32767],["uv",2,32767],["before",3,16e3],["after",3,16e3]]){let p=new Int16Array(o,f,c*x);f+=c*x*2,u.setAttribute(m,new Kt(Float32Array.from(p,b=>b/g),x))}u.setAttribute("sleeve",new Kt(new Uint8Array(o,f,c).slice(),1,!0)),f+=c,u.setIndex(new Kt(new Uint32Array(o.slice(f),0,h),1)),Gd(t,u.attributes.position).forEach((m,x)=>u.setAttribute("lip"+x,m));let d=new Yt(u,Ve(["#ffffff",.44,.1],a,"SUIT"));return d.material.uniforms.detail.value=l,d.material.uniforms.reliefWeight.value=l?.73:0,this.release(t),d.userData.tier=e,d.visible=!1,d.frustumCulled=!1,this.scene.add(d),this.forms[t]=d,d})();this.loading.set(t,s);try{return await s}finally{this.loading.delete(t)}}pose(t,e,i,s,r,o,a,l,c=0,h=0){l&&this.warm(i);for(let p of this.forms)p&&(p.visible=!1);if(!l)return;let u=Math.floor(i),f=this.forms[u+1],d=f?i-u:0,m=this.forms[u]||this.forms.filter(Boolean).sort((p,b)=>Math.abs(this.forms.indexOf(p)-u)-Math.abs(this.forms.indexOf(b)-u))[0],x=(p,b,v)=>{if(!p)return;p.position.copy(t),p.rotation.set(c,-e,0,"YXZ"),p.scale.setScalar(s),p.visible=!0;let y=p.material.uniforms;y.delta.value=b,y.fade.value=v,y.jaw.value=a,y.pace.value=o,y.flinch.value=r,y.form.value=(i-1)/11,y.bite.value=h;let S=this.lips;y.lips.value.set(S?.wide||0,S?.round||0,S?.seal||0,S?.bite||0)},g=ot((d-.27)/.46);!f||g===0||m===f?x(m,d,1):g===1?x(f,d-1,1):(x(m,d,1-g),x(f,d-1,-g))}view(t,e,i,s=0){this.cam.position.copy(t),this.cam.rotation.set(i,-e,-s,"YXZ"),this.cam.updateMatrixWorld()}draw(t,e,i,s,r,o,a,l,c,h=0){this.view(t,e,i,h),this.sky.position.copy(t),this.cam.getWorldDirection(qn.aim.value),qn.time.value=s,qn.lamp.value=o,qn.panic.value=r,qn.flash.value=a,qn.flame.value=l,c&&qn.firePos.value.copy(c),qn.haze.value=hn(.004,.017,r),qn.fogTint.value.copy(J(.81,.84,.82)).lerp(J(.048,.086,.108),r),this.clock=s,this.stock?.update(t),this.cabin?.reflect(this),this.lighting.draw(this)}};var cp=n=>/_chat/.test(n);function dp(n){if(n?.layers)for(let t of n.layers)t.src.stop();else n?.src.stop()}function hp(n,t,e=.16){if(!t?.g||!n)return dp(t);let i=n.currentTime,{gain:s}=t.g;s.cancelScheduledValues(i),s.setValueAtTime(s.value,i),s.linearRampToValueAtTime(0,i+e);for(let{src:r}of t.layers||[t])r.stop(i+e+.02)}var E_="step0 step1 step2 step3 lash contact0 contact1 contact2 contact3 grab feast breath snap scan door chime cart shudder sting3 change crash payment heartbeat checkout_run".split(" "),C_={tile:[7200,1],asphalt:[1500,1.25],stairs:[4200,1.35]},R_=(n,t)=>{let e=n.createBiquadFilter();return e.type="lowpass",e.frequency.value=t,e.Q.value=.4,e};function up(n,t,e){let i;try{i=n.createStereoPanner()}catch{return t.connect(e),null}return t.connect(i),i.connect(e),i}function fp(n,t,e,i=!1){let s=ot((6-t)/5),r=ot((t-6)/6),o=[s,1-s-r,r];for(let{src:a,volume:l,i:c}of n.layers){let h=n.layers.length===1?1:o[c],u=1-.012*(t-1);i?(l.gain.value=h,a.playbackRate.value=u):(l.gain.setTargetAtTime(h,e,.035),a.playbackRate.setTargetAtTime(u,e,.08))}}var uc=class{constructor(t){this.settings=t,this.bank=new Map,this.voiced=0,this.tracks=new Map,this.index=0,this.placed=new Set,this.lips=null,this.mouth={...Ts},this.speaker=null}unlock(){if(this.ctx){this.transport("resume");return}try{this.ctx=new AudioContext,this.connect(this.ctx),this.mix(0),this.transport("resume");for(let t of E_)this.buffer(t)}catch(t){this.disable(t)}}transport(t){try{this.ctx?.[t]().catch(e=>console.warn("Audio "+t,e))}catch(e){console.warn("Audio "+t,e)}}disable(t){console.warn("Continuing without sound",t),this.transport("close"),this.ctx=null,this.index++,this.tracks.clear(),this.bank.clear(),this.placed.clear(),this.voice=null,this.send=null,this.current=void 0,this.talking=!1,this.jaw=0,this.analyser=null,this.wet=null,this.speaker=null,Object.assign(this.mouth,Ts)}connect(t){let e=()=>t.createGain();this.main=e(),this.fx=e(),this.speech=e(),this.music=e();let i=t.createDynamicsCompressor();i.threshold.value=-9,i.knee.value=8,i.ratio.value=8,this.main.connect(i),i.connect(t.destination);for(let s of[this.fx,this.music,this.speech])s.connect(this.main);try{let s=t.createConvolver(),r=t.sampleRate,o=t.createBuffer(2,Math.floor(r*1.9),r);for(let c=0;c<2;c++){let h=o.getChannelData(c),u=0;for(let f=Math.floor(r*(.014+.004*c));f<h.length;f++){let d=f/h.length;u+=(Math.random()-.5-u)*(.62*Math.pow(1-d,2)+.05),h[f]=u*Math.pow(1-d,3)*1.7}}s.buffer=o;let a=e(),l=e();a.gain.value=.075,l.gain.value=0,this.speech.connect(s),this.fx.connect(l),l.connect(s),s.connect(a),a.connect(this.main),this.wet=a,this.send=l}catch(s){console.warn("Reverb unavailable",s)}try{let s=t.createAnalyser();s.fftSize=128,this.speech.connect(s),this.wave=new Uint8Array(128),this.analyser=s}catch(s){console.warn("Voice analyser unavailable",s)}}async buffer(t){if(!this.bank.has(t)){let e=fetch("art/"+t+".mp3").then(i=>{if(!i.ok)throw Error(t);return i.arrayBuffer()}).then(i=>this.ctx.decodeAudioData(i)).catch(()=>(this.bank.delete(t),null));this.bank.set(t,e)}return this.bank.get(t)}emit(...t){return this.playClip(...t).catch(e=>console.warn("Audio clip unavailable",e))}step(t,e,i){if(!this.ctx)return;let[s,r]=C_[t];this.emit("step"+(this.foot=(this.foot??0)+1+(Math.random()*3|0))%4,e*r,i,null,!1,this.fx,s)}async playClip(t,e=1,i=1,s=null,r=!1,o=this.fx,a=0){let l=this.ctx;if(!l)return;let c=await this.buffer(t);if(!c||l!==this.ctx)return;let h=l.createBufferSource(),u=l.createGain(),f=null,d=o;if(s||a)try{f=R_(l,a||16e3),f.connect(o),d=f}catch{}let m=up(l,u,d);h.buffer=c,h.loop=r,h.playbackRate.value=i,u.gain.value=e,h.connect(u);let x={src:h,g:u,pan:m,gain:e,where:s,air:f,fx:o===this.fx};return this.pan(x),h.start(),s&&x.fx&&(this.placed.add(x),h.onended=()=>this.placed.delete(x)),x}pan(t){if(!t?.where||!this.listener)return;let e=gt(t.where,this.listener);t.g.gain.value=t.gain*(t.fx?ot(1/(1+Math.pow(e/5.5,1.7)),.03,1):ot(5.5/(e+1.5),t.host?.45:.15,1)),t.air&&(t.air.frequency.value=(t.fx?900:3500)+12500*Math.exp(-e/9)),t.pan&&(t.pan.pan.value=.78*ot(((t.where.x-this.listener.x)*Math.cos(this.yaw)+(t.where.z-this.listener.z)*Math.sin(this.yaw))/(e+.01),-1,1))}async reply(t,e,i,s){let r=this.ctx,o=["","v6","v12"].map(m=>"line"+t+m),a=await Promise.all(o.map(m=>this.buffer(m)));for(let m of o)this.bank.delete(m);if(s!==this.index||!a.some(Boolean))return;let l=r.createGain(),c=up(r,l,this.speech),h=[];l.gain.value=1.22;let u=a.every(m=>m?.length===a[0]?.length);for(let m=0;m<3;m++){if(!a[m]||!u&&h.length)continue;let x=r.createBufferSource(),g=r.createGain();x.buffer=a[m],x.connect(g),g.connect(l),h.push({src:x,volume:g,i:m})}let f={src:h[0].src,layers:h,g:l,pan:c,gain:1.22,where:i};this.pan(f),fp(f,e,r.currentTime,!0);let d=r.currentTime+.012;for(let{src:m}of h)m.start(d);return f}get busy(){return this.talking&&!cp(this.asked)}async line(t,e=1,i=null,s=!1,r=null){if(!this.ctx||!s&&(cp(t)?this.talking:this.busy))return;let o=++this.index;this.stopVoice(),this.talking=!0,this.asked=t;let a=t>=13&&t<=34||t>=84&&t<106,l=a&&(t<=20||t>=27)?e>9?"v12":e>4?"v6":"":"",c=a?1-Math.min(.14,(e-1)*.012):1,u=t===27||t===28||t>=84&&t<106?await this.reply(t,e,i,o).catch(f=>console.warn("Voice unavailable",f)):await this.emit("line"+t+l,1.22,c,i,!1,this.speech);if(o!==this.index){dp(u);return}if(!u){this.talking=!1;return}this.voice=u,this.hostLine=u.host=a,this.speaker=r,this.spoken=0,this.heardAt=this.ctx.currentTime,this.current=t,u.src.onended=()=>{o===this.index&&this.quiet()}}stopVoice(){hp(this.ctx,this.voice,.06),this.quiet()}quiet(){this.talking=!1,this.voice=null,this.current=void 0,this.speaker=null,this.jaw=0,Object.assign(this.mouth,Ts)}speak(){let t=this.ctx.currentTime,e=Math.min(.25,this.ctx.outputLatency||this.ctx.baseLatency||0);this.spoken+=(t-this.heardAt)*this.voice.src.playbackRate.value,this.heardAt=t,this.lips?.has(this.current)?this.lips.at(this.current,this.spoken-e,this.mouth):(Object.assign(this.mouth,Ts),this.analyser&&(this.analyser.getByteTimeDomainData(this.wave),this.mouth.open=ot(Math.max(...this.wave)/32-4))),this.hostLine&&(this.jaw=ot(this.mouth.open*.92))}silenceVoice(){++this.index,this.stopVoice()}silence(t=.35){++this.index,this.stopVoice();for(let e of this.tracks.values())e&&hp(this.ctx,e,t);this.tracks.clear()}outro(t){this.bed(t?"wind":"blind_mile",t?.3:.62,t?.7:1)}mix(t,e=0){if(!this.ctx)return;let i=this.settings,s=this.ctx.currentTime;for(let[r,o]of[[this.main,i.master*.83],[this.speech,i.voice],[this.music,i.music*(this.talking?.22:.77)],[this.fx,i.effects],[this.wet,.075+.235*t],[this.send,e]])r?.gain.setTargetAtTime(o,s,this.talking?.045:.26);this.pan(this.voice);for(let r of this.placed)this.pan(r);this.jaw=0,this.voice&&this.current!==void 0&&this.speak()}bed(t,e,i=1){if(!this.ctx)return;if(!this.tracks.has(t)){if(e<.001)return;this.tracks.set(t,null),this.emit(t,0,i,null,!0,["score0","cold_storage","checkout_run","blacktop","dead_signal","blind_mile"].includes(t)?this.music:this.fx).then(r=>{if(!r||!this.tracks.has(t)){r?.src.stop();return}this.tracks.set(t,r),r.g.gain.setTargetAtTime(e,this.ctx.currentTime,.37)})}let s=this.tracks.get(t);s&&(s.g.gain.setTargetAtTime(e,this.ctx.currentTime,.37),s.src.playbackRate.setTargetAtTime(i,this.ctx.currentTime,.2),!e&&s.g.gain.value<5e-4&&(s.src.stop(),this.tracks.delete(t)))}update(t){this.listener=t.p,this.yaw=t.yaw,this.mix(t.dark,t.p.z>0?.05:t.stair>=0?.95:.5),this.voice?.layers&&fp(this.voice,t.level,this.ctx.currentTime);let e=t.p.z>0,i=t.state==="hunt",s=t.driving,r=t.state==="lot",o=i||r;this.bed("lot",e?.38:0),this.bed("store",e||o?0:.38),this.bed("score0",!e&&t.stage===0?.56:0),this.bed("cold_storage",!e&&t.stage>0&&!i?.47:0);let a=o?ot(1-gt(t.b,t.p)/15):0;this.bed("checkout_run",i?.6+.4*a:0,1+t.dread*.06),this.bed("blacktop",s?.85:0),this.bed("dead_signal",r&&!s?.48+.27*a:0),this.bed("heartbeat",o?.66*ot(1-gt(t.b,t.p)/16):0,1+t.dread*.3),this.bed("cabin_engine",s?.32:0,.77+Math.abs(t.speed)*.045)}};var No=new O;function Dn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;No.copy(t),No[i]=0,No.normalize();let c=.5*o/(o+a),h=1-No.angleTo(n)/l;return Math.sign(No[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Yn=class n extends ln{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new O,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[b+0]=Dn(x,c,"z","y",r,i),d[b+1]=1-Dn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[b+0]=1-Dn(x,c,"z","y",r,i),d[b+1]=1-Dn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[b+0]=1-Dn(x,c,"x","z",r,t),d[b+1]=Dn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[b+0]=1-Dn(x,c,"x","z",r,t),d[b+1]=1-Dn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[b+0]=1-Dn(x,c,"x","y",r,t),d[b+1]=1-Dn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[b+0]=Dn(x,c,"x","y",r,t),d[b+1]=1-Dn(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function fc(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=pp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function pp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Kt(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $e=(...n)=>new O(...n),I_=$e(0,1,0),zo=(n,t,e)=>_r.smoothstep(e,n,t),Ln=(n,t)=>n.clone().sub(t),P_=(n,t)=>{let e=n.cross(t).normalize();return new Ue().setFromRotationMatrix(new Jt().makeBasis(Ln(t,$e()).cross(e),t,e))},Oo=(n,t,e)=>Math.max(t,Math.min(n,e));function au(n){let t=n.children.filter(f=>f.userData.part),i=t.find(f=>f.userData.part.endsWith("_head")).geometry.attributes.position,s=0;for(let f=0;f<i.count;f++)s=Math.max(s,i.getY(f));let r=s,o=zo(1.72,1.78,r),a=[$e(0,r*.515,0),$e(0,r*.839,-.01),$e(0,r*.93,-.02)],l=t.find(f=>f.userData.part.endsWith("_body")).geometry,c=l.attributes.position,h=new Int8Array(c.count).fill(-1);if(l.userData.panels.length>1)for(let[f,d]of l.userData.panels){let m=0,x=2,g=0;for(let p=f;p<d;p++)m+=c.getX(p),x=Math.min(x,c.getY(p)),g=Math.max(g,c.getY(p));(x<.2||Math.abs(m/(d-f))>.1)&&h.fill((m>0?1:0)+(g<1.18?2:0),f,d)}let u=[];for(let f=0;f<4;f++){let d=f%2?1:-1,m=f<2,x=m?$e(d*(.17+.035*o),.8*r,.018):$e(d*.092,.509*r,0),g=$e(),p=0;for(let S=0;S<c.count;S++){let E=$e().fromBufferAttribute(c,S);if(h[S]>=0&&h[S]!==f||E.x*d<.018||(m?E.y<.58||E.y>x.y+.12||E.distanceTo(x)<.27||h[S]<0&&E.z>-.2&&E.x*d<.175:E.y>.13))continue;let T=m?E.z<-.21?4:E.y<.88?2:1:1;g.addScaledVector(E,T),p+=T}p>8?g.divideScalar(p):g.copy(x).add($e(d*.045,m?-.58:-.82,-.025)),m||(g.z+=.05,g.y=.092);let b=Ln(g,x).normalize(),v=(m?$e(.28*d,-.68,1):$e(.1*d,0,-1)).projectOnPlane(b).normalize(),y=x.clone().lerp(g,.5).addScaledVector(v,Oo(Math.sqrt(Math.max(0,(r*(m?.17:.24))**2-.25*x.distanceToSquared(g))),.032,m?.19:.112));u.push({base:x,bend:y,tip:g,axis:b,upper:Ln(y,x).normalize()}),a.push(x,y,g)}for(let f of t){let d=f.geometry,m=d.attributes.binding,x=d.attributes.position,g=d!==l;for(let p=0;p<x.count;p++){let b=$e().fromBufferAttribute(x,p),v=b.y,y=0,S=0,E=0;if(g||v>a[1].y+.03)S=1,E=zo(a[1].y-.058,a[1].y+.066,v);else{let T=b.x>0?1:0,C=h[p];if(C<0&&l.userData.panels.length===1){let _=u[T],M=(P,N)=>{let z=Ln(N,P),U=Ln(b,P);return U.addScaledVector(z,-Oo(z.dot(U)/z.lengthSq(),0,1)).length()},R=Math.min(M(_.base,_.bend),M(_.bend,_.tip));v>.57&&(Math.abs(b.x)>Math.abs(_.base.x)-.039||b.z<-.17)&&R<.177?C=T:v<a[0].y+.02&&(C=T+2)}if(C>=0){let _=u[C],M=Ln(b,_.base).dot(_.upper),R=Ln(b,_.bend).dot(_.axis);S=2+2*C,E=zo(.008,C<2?.16:.19,M),R>-.094&&M>.13&&(y=S++,E=zo(-.094,.094,R))}}m.setXYZ(p,y,S,E)}m.needsUpdate=!0}return{rest:a,panels:t}}var Fo=$e(),D_=$e(1,1,1);function L_([n,t,e,i,s]){Fo.subVectors(t.p,n.p);let r=Fo.length();r<1e-5||r>=e&&r<=i||(Fo.multiplyScalar(s*(r-Oo(r,e,i))/(r*(n.mass+t.mass))),n.p.addScaledVector(Fo,n.mass),t.p.addScaledVector(Fo,-t.mass))}var dc=class{constructor(t,e,i,s,r,o,a,l=!1,c=!1){this.actor=t,this.world=e,this.signal=a,this.controlled=l,this.fatal=c,this.still=!1;let{rest:h,panels:u}=t.userData.rig??=au(t);this.rest=h,this.panels=u,this.age=0,this.thump=0,this.landed=!1,this.yaw=t.rotation.y,this.frames=t.userData.bones=Array.from({length:10},()=>new Jt),this.attachments=t.children.filter(p=>!p.userData.part&&!p.userData.prop&&p!==t.userData.shadow);for(let p of[...u,...this.attachments])p.frustumCulled=!1;t.rotation.set(0,this.yaw,0),t.position.y=0;let f=$e(-i.z,0,i.x),d=l?r*.48+(Math.random()-.5)*.42:r*2.6+(Math.random()-.5)*1.4,m=l?Oo(1.52+(o-1.07)*.63,1.1,2.16):Oo((o-1.07)*4.6,-2.9,2.9);this.points=h.map((p,b)=>{let v=b>=3,y=b>=3&&b<9,S=v&&(b-3)%3!==0,E=Math.floor((b-3)/3)%2?1:-1,T=p.clone().applyQuaternion(t.quaternion).add(t.position),C=l?1.25+5.65*s:3+6.55*s,_=i.clone().multiplyScalar(C+m*(p.y-.95)*(l?1:1.85)+(y?E*d:0));return _.y=(l?.3+1.69*s:3.1+3.2*s)+(S?(Math.random()-.4)*(l?.45:2.8):0)+d*p.x,_.addScaledVector(f,d*(p.y-.8)+(S?E*(l?.28:.7+Math.random()*1.9):0)),{p:T,old:T.clone(),v:_,mass:S?2.9:b===2?1.15:1,r:b===0?.172:b===1?.14:b===2?.131:y?.076:.098}}),this.safe=t.position.clone(),this.constraints=[];let x=(p,b,v,y=v,S=1)=>{let E=h[p].distanceTo(h[b]);this.constraints.push([this.points[p],this.points[b],v??E,y??E,S])},g=[0,1,3,6,9,12];for(let p=1;p<g.length;p++)for(let b=0;b<p;b++)x(g[p],g[b]);x(1,2),x(0,2,h[0].distanceTo(h[2])*.949,1,.93);for(let p of[3,6,9,12]){x(p,p+1),x(p+1,p+2);let b=h[p].distanceTo(h[p+1])+h[p+1].distanceTo(h[p+2]);x(p,p+2,(l?p<9?.58:.73:.42)*b,b*.999,.8),x(p+2,p<9?1:0,.23,3),x(p+1,p<9?0:1,.23,3),x(p+2,2,.207,3)}x(10,13,.19,2),x(11,14,.18,1.39),x(4,7,.24,1.45),x(2,3,.219,.38),x(2,6,.219,.38),this.apply(0)}collide(t){let{p:e,old:i,r:s}=t;e.y<s&&(e.y=s,t.floor=!0),e.y>5.35-s&&(e.y=5.35-s,t.wall=!0);let r=this.world.grid.get(Math.floor(e.x/4)+1e3*Math.floor(e.z/4));if(r)for(let o of r){let a=o.w+s-Math.abs(e.x-o.x),l=o.d+s-Math.abs(e.z-o.z);a<=0||l<=0||e.y-s>o.top||e.y+s<o.low||(i.y>=o.top+s-.018||e.y>o.top&&o.top+s-e.y<Math.min(a,l)?(e.y=o.top+s,t.floor=!0):a<l?(e.x+=Math.sign(e.x-o.x||1)*a,t.wall=!0):(e.z+=Math.sign(e.z-o.z||1)*l,t.wall=!0))}}advance(t){let e=0,i=0;for(let r of this.points)r.old.copy(r.p),r.v.y-=11.6*t,r.v.multiplyScalar(1-.24*t),r.p.addScaledVector(r.v,t),r.floor=r.wall=!1;for(let r=0;r<6;r++){for(let o of this.constraints)L_(o);for(let o of this.points)this.collide(o)}for(let r of this.points){let o=r.v.y,a=Math.hypot(r.v.x,r.v.z);if(r.v.subVectors(r.p,r.old).divideScalar(t).clampLength(0,this.controlled?8.5:18),r.floor){e=Math.max(e,-o),r.v.y=o<-1.6?-(this.controlled?.08:.245)*o:0;let l=Math.max(0,1-t*12);r.v.x*=l,r.v.z*=l}r.wall&&(i=Math.max(i,a),r.v.multiplyScalar(.47)),this.landed&&this.controlled&&r.v.multiplyScalar(Math.exp(-t*2.3))}this.age>this.thump&&Math.max(e,i)>1.65&&(this.signal(i>e?1:this.landed?3:2,Math.min(1,Math.max(e,i)*.112)),this.thump=this.age+.125,e>i&&(this.landed=!0));let s=this.points[0].p;this.world.blocked(s.x,s.z,.25)||this.safe.set(s.x,0,s.z)}apply(t){let e=this.points.map(f=>f.p),i=e[0],s=this.actor;s.rotation.set(0,0,0),s.position.set(i.x,0,i.z).lerp(this.safe,t);let r=Ln(e[1],i).normalize(),o=P_(Ln(e[6],e[3]),r),a=new Ue().setFromAxisAngle(I_,this.yaw),l=this.rest,c=(f,d,m)=>{let x=m.clone().slerp(a,t),g=Ln(e[d],s.position).lerp(l[d].clone().applyQuaternion(a),t);g.sub(l[d].clone().applyQuaternion(x)),this.frames[f].compose(g,x,D_)},h=(f,d)=>{let m=Ln(l[d+1],l[d]).applyQuaternion(o).normalize(),x=Ln(e[d+1],e[d]).normalize();c(f,d,new Ue().setFromUnitVectors(m,x).multiply(o))};c(0,0,o),h(1,1);for(let f=0;f<4;f++)h(2+f*2,3+f*3),h(3+f*2,4+f*3);for(let f of this.attachments)f.matrixAutoUpdate=!1,f.matrix.copy(this.frames[s.userData.phones?1:5]),f.matrixWorldNeedsUpdate=!0;let u=s.userData.shadow;if(u){let f=(1-t)*(1-Math.min(1,Math.abs(r.y)));u.scale.set(1.2+f*1.5,.93+.34*f,1),u.rotation.set(-Math.PI/2,Math.atan2(-r.z,r.x)*f,0,"YXZ"),u.material.opacity=1-Math.min(.84,Math.max(0,i.y-.93)*.52)*(1-t)}}tick(t){if(this.still)return!1;if(this.age+=t,this.age<2.45)for(this.acc=(this.acc||0)+t;this.acc>=1/120;)this.advance(1/120),this.acc-=1/120;let e=this.fatal?0:zo(2.41,3.28,this.age);return this.apply(e),this.fatal&&this.age>=2.45&&(this.still=!0,this.points=[],this.constraints=[]),e<1?!1:(this.stop(),!0)}stop(){let t=this.actor;t.userData.bones=null,t.rotation.set(0,this.yaw,0),t.position.copy(this.safe);for(let i of[...this.panels,...this.attachments])i.frustumCulled=!0;for(let i of this.attachments)i.matrixAutoUpdate=!0,i.updateMatrix();let e=t.userData.shadow;e&&(e.scale.set(1.2,.93,1),e.material.opacity=1,e.rotation.set(-Math.PI/2,0,0))}};var U_={3:2460,5:2460,11:2423,35:2396,37:2396},mp=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),lu=(n,t)=>n.people.find(e=>e.id===U_[t]&&!e.dead&&!e.consumed&&!e.gone)||null;function Es(n,t,e){let i="npc"+t.id+"_"+e,s=n.s.lips?.count(i)||0;if(s)return t.said??={},i+(t.said[e]=(t.said[e]??-1)+1)%s}function xp(n){n.chatAt=7;for(let t of n.people)t.said=null,t.chatted=-100,t.yell=0}var gp=n=>n.o.visible&&!n.fall&&!n.stumble&&!n.dead&&!n.flee&&!n.scripted&&!n.gone&&!n.tasting;function N_(n,t){let e=gt(n.p,t);for(let i=.3;i<e-.3;i+=.15)if(n.w.covers?.(n.p.x+(t.x-n.p.x)*i/e,n.p.z+(t.z-n.p.z)*i/e,1.5))return!1;return!0}function vp(n,t){let e=n.s.speaker;if(e&&gp(e)&&gt(e.o.position,n.p)<6){let a=e.o.userData,l=e.o.position,c=ot(mp(e.o.rotation.y,Math.atan2(l.x-n.p.x,l.z-n.p.z)),-.95,.95);a.gaze+=(c-a.gaze)*ot(t*11)}if(!(n.state==="arrive"||n.state==="sample"||n.state==="pay"||n.state==="checkout"||n.state==="shift"||n.state==="hall")||n.driving||n.s.talking||n.time<n.chatAt)return;let s=null,r=2.7;for(let a of n.people){let l=a.o.position,c=gt(n.p,l);c>r||c<.4||!gp(a)||n.time-a.chatted<70||a.act==="pay"||Math.abs(mp(n.yaw,Math.atan2(l.x-n.p.x,n.p.z-l.z)))>.75||!N_(n,l)||(s=a,r=c)}if(!s)return;let o=Es(n,s,"chat");s.chatted=n.time,n.chatAt=n.time+9+Math.random()*8,o&&n.say(o,!1,s.o.position,s)}var Bo=(n,t,e)=>{let i=ot((e-n)/(t-n));return i*i*(3-2*i)},yp=n=>J(Math.sin(n),0,-Math.cos(n)),F_=n=>43+(n.female?2:0)+(n.take^=1);function _p(n,t,e,i,s){t.yell=n.time,n.fx("hunt"+((t.female?16:12)+e),i,s*(.93+t.id*37%17/110),t.o.position)}function Mp(n){n.fall?.stop(),n.fall=null,n.stumble=null,n.returning=!1,n.nextCry=Math.floor(Math.random()*4),Object.assign(n,{dead:!1,hits:0,chain:0,pushedAt:-100,tasting:!1,consumed:!1,scripted:!1}),n.o.scale.setScalar(1),n.o.userData.shadow&&(n.o.userData.shadow.visible=!0),n.o.rotation.set(0,n.yaw,0),n.o.visible=!0,n.o.position.copy(n.home),n.female=n.o.children.some(t=>t.userData.part?.startsWith("cast_f")),n.take=Math.random()<.5?0:1,n.o.userData.phones=n.id===2423,n.o.userData.stride=n.o.userData.recoil=0}function bp(n,t){let e=gt(n.p,t);for(let i=.12;i<e-.21;i+=.105){let s=i/e;if(n.w.blocked(n.p.x+(t.x-n.p.x)*s,n.p.z+(t.z-n.p.z)*s,.018))return!1}return!0}function wp(n){let t=yp(n.yaw),e=null,i=1/0;function s(r,o,a,l,c){let h=o.x-n.p.x,u=o.z-n.p.z,f=h*t.x+u*t.z,d=-h*t.z+u*t.x;if(f<.035||f>a)return;let m=1.55+n.p.y-o.y+Math.tan(n.pitch)*f,x=Math.hypot(d,m-ot(m,.36,c));x>l+f*.076||f+x*1.65>=i||!bp(n,o)||(e={a:r,dir:t,height:m,side:ot(-d*2,-1,1)},i=f+x*1.65)}n.alive&&n.kill<0&&s(null,n.b,2.89,.64+n.dread*.65,n.size);for(let r of n.people)r.o.visible&&!r.fall&&!r.dead&&!r.scripted&&r.id!==2464&&s(r,r.o.position,n.time-r.pushedAt<1.4?2.73:2.16,.48,1.71);return e}function Sp(n){if(n.driving||n.bump>0||n.state==="attack")return;n.strikeAt=n.time,n.bump=.36,n.contact=!0;let t=wp(n);n.swingSide=t?.a&&t.a===n.comboTarget&&n.time-n.lastBlow<1.05&&n.combo===2?0:n.swingSide===-1?1:-1,n.fx("lash",.29,1.14+Math.random()*.11)}function cu(n,t,e,i){n.fx("contact"+e,(e===3?.45:.88)*(.26+.74*Math.sqrt(i)),1.045-Math.random()*.105-i*.08,t.o.position.clone())}function Tp(n,t,e,i,s,r,o=!1){t.stumble&&(t.o.rotation.y=t.hitYaw),t.stumble=null,t.o.userData.recoil=0,t.fall=new dc(t.o,n.w,e,i,s,r,(a,l)=>cu(n,t,a,l),o&&Math.random()>=.01,o&&t.hits>=9),t.dead=t.fall.fatal,t.returning=!0,cu(n,t,0,i),t.nextCry=(t.nextCry+1+Math.floor(Math.random()*3))%4,n.s.speaker===t&&n.s.silenceVoice(),_p(n,t,t.nextCry,.79,.97+Math.random()*.06)}function Ap(n){if(n.driving||n.state==="attack"){n.contact=!1;return}if(!n.contact||n.time-n.strikeAt<.133)return;n.contact=!1;let t=wp(n);if(!t)return;let{a:e,dir:i,side:s,height:r}=t;if(!e){let l=n.state!=="hunt"&&n.state!=="lot"&&n.state!=="free";if(n.knocks.terror&&n.timer<1.96)return;let c=n.knocks.at;if(n.knocks.hit(n),n.fx("grab",.54,1.05-.025*n.level,n.b.clone()),n.shoves++,n.jolt=.105,l){n.knocks.react(n,i,c);return}if(n.knocks.terror&&n.time-n.knocks.repel<3.2||n.stun>=1)return;n.knocks.repel=n.time,n.stun=n.knocks.terror?.52:1.4,n.catch=0;for(let h=0;h<8&&!(n.w.blocked(n.b.x+i.x*.16,n.b.z+i.z*.16,.28)&&n.stair<0);h++)n.b.addScaledVector(i,.16);return}if(e.hits++,e.chain=n.time-e.pushedAt<1.4?e.chain+1:1,e.pushedAt=n.time,n.combo=e.chain,n.comboTarget=e,n.lastBlow=n.time,n.jolt=.046*n.combo,e.chain>=(e.hits<4?3:e.hits<7?2:1)){Tp(n,e,i,ot(.22+.088*(e.hits-3),.22,.85),s,r,!0),e.chain=n.combo=0,n.comboTarget=null;return}let o=e.o.position.clone();o.y=0;let a=0;for(let l=0;l<Math.min(16,4+2*e.hits)&&!n.w.blocked(o.x+i.x*(a+.04),o.z+i.z*(a+.04),.235);l++)a+=.04;e.stumble||(e.hitYaw=e.o.rotation.y),e.stumble={start:o,dir:i,distance:a,when:n.time,force:n.combo,side:s},cu(n,e,0,.16*n.combo),n.combo===1&&!n.s.busy?n.say(Es(n,e,"shove")??F_(e),!1,e.o.position,e):n.combo===1&&_p(n,e,e.nextCry%2,.54,1.07)}function Ep(n,t){let e=Math.abs(n.speed);if(e<2.5||n.stage>=3||gt(t,n.p)>3)return;let i=yp(n.heading).multiplyScalar(Math.sign(n.speed));for(let s of n.people){if(s.fall||s.dead||s.scripted||!s.o.visible)continue;let r=s.o.position.clone().sub(n.p),o=r.dot(i),a=r.z*i.x-r.x*i.z;o<1.33-e/60||o>2.54||Math.abs(a)>1.13||!bp(n,s.o.position)||(Tp(n,s,i,ot(.25+e*.043,.35,1.36),a,.62),n.jolt=.14,n.speed*=.947)}}function Cp(n,t,e){let i=t.o;if(t.fall)return t.fall.tick(e)&&(t.fall=null),!0;if(!t.stumble)return!1;let{start:s,dir:r,distance:o,when:a,force:l,side:c}=t.stumble,h=n.time-a,u=Bo(0,.081,h)*(1-Bo(.132,.56,h)),f=o*Bo(0,.22,h)*(1-.12*Bo(.44,.86,h));return i.position.copy(s).addScaledVector(r,f),i.rotation.set(0,t.hitYaw,0),i.rotateOnWorldAxis(J(r.z,0,-r.x),(.052+.039*l)*u),i.userData.weight=.78*u,i.userData.stride=Bo(0,.5,h)*23,i.rotateY(c*u*.21),i.userData.recoil=u*(.54+.19*l),h>.85&&(t.stumble=null,t.returning=!0),!0}var Cs=Math.PI,pc=(n,t,e)=>(e=ot((e-n)/(t-n)),e*e*(3-2*e)),z_=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pp=J(1,1,1),hu=new Ue,uu=new Ue,O_=J(1,0,0),du=J(2.12,0,-3.12);function Dp(n){n.walls.push({x:du.x,z:du.z,w:.24,d:.33,low:0,top:.78,l:0,h:2})}var fu=(n,t=.5,e=0)=>Ve([n,t,e,0]),Hi=(n,t,e,i,s,r,o=.012)=>new Yn(n,t,e,1,Math.min(o,n/2.1,t/2.1,e/2.1)).translate(i,s,r),pu=(n,t)=>new Yt(fc(n.map(e=>e.index?e.toNonIndexed():e)),t),oi,B_=n=>n===2402||n===2468||n===2471,Rp=n=>(n.paid||n.id===2402)&&!n.flee;function Lp(n=!0){let t=new Te,e=[],i=.42,s=.29,r=.21;for(let o of[-1,1]){e.push(Hi(i,.022,.018,0,r,o*s/2),Hi(.018,.022,s,o*i/2,r,0));for(let a=0;a<4;a++)e.push(Hi(i*.94,.02,.009,0,.035+a*.044,o*s*.47),Hi(.009,.02,s*.94,o*i*.47,.035+a*.044,0));for(let a=0;a<8;a++)e.push(Hi(.011,r,.01,(a-3.5)*i*.13,r/2,o*s*.475));for(let a=0;a<5;a++)e.push(Hi(.01,r,.011,o*i*.475,r/2,(a-2)*s*.23))}if(e.push(Hi(i*.94,.014,s*.94,0,.012,0)),t.add(pu(e,oi.red)),n){let o=new ps(.178,.0085,7,22,Cs).applyMatrix4(new Jt().makeScale(1,.98,1)).translate(0,r,0);t.add(pu([o,new qe(.016,.016,.12,10).rotateZ(Cs/2).translate(0,r+.174,0)],oi.dark))}return t}function k_(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=176;let s=i.getContext("2d");return s.fillStyle=t,s.fillRect(0,0,128,176),s.fillStyle=n,s.fillRect(0,0,128,46),s.fillRect(0,150,128,26),s.fillStyle="#fff2cf",s.beginPath(),s.ellipse(64,98,46,34,0,0,7),s.fill(),s.fillStyle=t,s.textAlign="center",s.font="bold 25px Georgia",s.fillText("BUCKY\u2019S",64,31,116),s.fillStyle="#581410",s.font="bold 24px Georgia",s.fillText(e,64,106,84),new yn(i)}function V_(n){if(oi||!n.scene)return oi;oi={red:fu(11015963,.38),dark:fu(2367775,.5),screen:Ve([12575999,.2,0,.55]),card:fu(13870652,.3,.2)},oi.goods=[["#7c1713","#b7352a","JERKY"],["#143f36","#2f7a55","NUTS"],["#5b3512","#c98224","NUGGETS"],["#1b2f5e","#3f66b0","CHIPS"]].map(([i,s,r])=>({mat:Ve([16777215,.42,.05],k_(i,s,r)),geo:new Yn(.15,.21,.055,2,.021)}));for(let[i,s]of Object.entries({2402:2485,2398:2485,2468:2485,2471:2417,2464:2516,2462:2505,2400:2499})){let r=l=>l?.children.find(c=>c.userData.part?.endsWith("_body")),o=r(n.actors[i]),a=r(n.actors[s]);o&&a&&o.userData.part===a.userData.part&&(o.geometry=a.geometry)}let t=n.actors[2468];if(t){let i=t.children.filter(r=>!r.userData.part&&r!==t.userData.shadow&&!r.userData.prop),s=new In;for(let r of i)r.geometry.computeBoundingBox(),r.isInstancedMesh||s.union(r.geometry.boundingBox);oi.bag=()=>{let r=new Te,o=new Te;for(let a of i){let l=a.isInstancedMesh?new ti(a.geometry,a.material,a.count):new Yt(a.geometry,a.material);a.isInstancedMesh&&l.instanceMatrix.copy(a.instanceMatrix),o.add(l)}return o.position.set(-(s.min.x+s.max.x)/2,-s.max.y+.015,-(s.min.z+s.max.z)/2),r.add(o),r}}let e=new Te;for(let i=0;i<7;i++){let s=Lp(!1);s.position.y=.06+i*.062,s.rotation.y=Cs/2+.02*Math.sin(i*9),e.add(s)}return e.add(pu([Hi(.38,.05,.52,0,.03,0)],oi.dark)),e.position.copy(du),n.scene.add(e),oi.pile=e,oi}function G_(n){return n.userData.rig?n.userData.rig:!n.children.some(t=>t.userData.part?.endsWith("_head"))||!n.children.some(t=>t.userData.part?.endsWith("_body"))?null:n.userData.rig=au(n)}function H_(n,t,e){if(n.props??={},!n.props[t]){let i=n.props[t]=e();i.userData.prop=!0,i.visible=!1,n.o.add(i)}return n.props[t]}function Ip(n,t,e,i,s,r,o,a,l){let c=e[i],h=e[i+1],u=e[i+2],f=c.clone().add(s),d=c.distanceTo(h),m=h.distanceTo(u),x=r.clone().sub(f),g=ot(x.length(),Math.abs(d-m)+.05,(d+m)*.996);x.normalize();let p=a?J(l*.42,-.8,.42):J(l*.12,0,-1);p.addScaledVector(x,-p.dot(x)).normalize();let b=(d*d-m*m+g*g)/(2*g),v=Math.sqrt(Math.max(0,d*d-b*b)),y=f.clone().addScaledVector(x,b).addScaledVector(p,v),S=f.clone().addScaledVector(x,g);y.lerpVectors(h.clone().add(s),y,o),S.lerpVectors(u.clone().add(s),S,o);let E=(T,C,_,M,R)=>{uu.setFromUnitVectors(C.clone().sub(_).normalize(),M.clone().sub(R).normalize()),n[T].compose(M.clone().sub(C.clone().applyQuaternion(uu)),uu,Pp)};return E(t,c,h,f,y),E(t+1,h,u,y,S),S}function W_(n,t,e){let i=t.o,s=i.position,r=t.acting||0,o=t.full||6,a=null,l={left:a,right:a,nod:0,drop:0,lean:0,item:"",grip:0},c=t.id,h=n.time+c*.37,u=.012*Math.sin(h*1.7),f=t.o.userData.weight>.3,d=c===2462||c===2464||c===2466||c===2460,m=gt(s,n.b);if(n.alive&&!t.flee&&n.stage<3&&(n.level>3.1&&m<6.5||n.state==="attack"&&n.sale?.t>0&&m<13)&&n.clerk!==t&&(t.afraid=n.time+1.6),t.flee){let p=t.travel*2*Cs,b=Math.sin(p);return l.left=J(-.25,1.13+.12*b,-.2-.17*b),l.right=J(.25,1.13-.12*b,-.2+.17*b),l.lean=-.13,l}if(t.afraid>n.time){l.left=J(-.2,1.36+.02*Math.sin(h*23),-.33),l.right=J(.21,1.4+.02*Math.sin(h*21+1),-.31),l.lean=.05,t.o.userData.recoil=Math.min(.55,(t.o.userData.recoil||0)+e*2.4);let p=z_(Math.atan2(s.x-n.b.x,s.z-n.b.z)-i.rotation.y);return i.userData.gaze+=(ot(p,-1,1)-i.userData.gaze)*ot(e*8),t.o.userData.weight<.1&&(i.rotation.y+=p*ot(e*3)),l}if(i.userData.recoil&&!t.stumble&&t!==n.clerk&&(i.userData.recoil=Math.max(0,i.userData.recoil-e*1.6)),d){if(t.scripted||n.state==="attack"&&t===n.clerk)return l;(c===2462||c===2464)&&(l.left=J(-.19,1.07+u*.3,-.33),l.right=J(.19,1.07+u*.3,-.33));let p=c===2462?n.lanes[-1][0]:c===2464?n.lanes[1][0]:null,b=p&&p.act==="pay"&&p.acting>.5,v=gt(n.p,s)<3.6;if(v&&!t.greeted&&(t.greeted=n.time,t.nextWave=n.time+45),!v&&n.time>(t.nextWave||0)&&(t.greeted=0),t.greeted&&n.time-t.greeted<2.1&&!b){let S=Math.sin((n.time-t.greeted)*9.5);return l.right=J(.31+.075*S,1.57,-.2),l.grip=1,l}if(b){let S=p.acting*1.15%1,E=pc(.05,.75,S);return p.acting<3.4?(l.right=J(.32-.5*E,1.13+.07*Math.sin(E*Cs),-.39),l.left=J(-.27+.05*Math.sin(h*3),1.1,-.33),l.item=S<.8?"hand":"",l.nod=.24):(l.right=J(.12,1.17,-.52),l.left=J(-.12,1.17,-.52),l.nod=.05),l}let y=(h*.11+t.id*.13)%1;if(c===2460){if(y<.5){let S=Math.sin(h*6.4);l.right=J(.16,1.12+.035*S,-.35-.05*S),l.left=J(-.13,1.1,-.36),l.nod=.3}else y<.72?(l.right=J(.16+.15*Math.sin(h*4.1),1.08,-.38),l.nod=.2):gt(n.p,s)<6&&(l.right=J(.08,1.2+u,-.55),l.grip=1);return l}return y<.28?(l.right=J(.1+.025*Math.sin(h*13),1.13+.014*Math.sin(h*17),-.37),l.left=J(-.09+.02*Math.sin(h*11),1.13+.014*Math.cos(h*15),-.37),l.nod=.26):y>.62&&y<.76&&(l.right=J(.1,1.53,-.12),l.nod=.09),l}if(!t.trip?.length&&t.till<0){let p=(h*.052+c*.21)%1;return p<.34?(l.right=J(.07,1.24+u,-.31),l.nod=.36,l.item="phone"):p>.55&&p<.66&&(l.left=J(-.05,1.28,-.28),l.nod=.34),l}let g=t.roll||0;if(t.act==="shelf"){let p=g<.36,b=g>.7,v=p?1.43:b?.62:1.12,y=g*7%1<.7,S=o-1.75;l.nod=b?.3:p?-.06:.14;let E=b?pc(.1,.9,r)*(1-pc(1.6,2.4,r)):0;l.drop=.36*E,r>.25&&r<1.45?(l.right=J(.12+.05*Math.sin(c),v,-.7),l.lean=-.045,l.grip=1):r>=1.45&&r<S?(l.right=J(.075,1.2+u,-.31),t.basket||(l.left=J(-.075,1.19+u,-.31)),l.nod=.37,l.item="hand"):r>=S&&r<S+1.05&&(y&&t.basket?(l.right=J(-.19,.93,-.24),l.nod=.3,l.item=r<S+.62?"hand":""):(l.right=J(.14,v<.8?1.12:v,-.7),l.lean=-.045,l.item=r<S+.68?"hand":""))}else if(t.act==="basket")r>.15&&r<1.25&&(l.left=J(-.1,.76,-.5),l.nod=.28,l.lean=-.07,l.drop=.07);else if(t.act==="taste")r>.4&&r<1.35?(l.right=J(.08,1.17,-.58),l.lean=-.05,l.nod=.16):r>=1.35&&r<2.5?(l.right=J(.035,1.46,-.17),l.nod=-.03):r<4&&(l.nod=.05*Math.sin(r*10));else if(t.act==="pay")r<1.15?(l.left=J(-.12,1.08,-.5),l.nod=.2):r<2?(l.right=J(.17,.98,.08),l.nod=.1):r<3.35?(l.right=J(.15,1.15,-.55),l.item="card",l.nod=.2,l.grip=1):r<4.4&&(l.left=J(-.12,1.12,-.5),l.nod=.12);else if(t.act==="wait"){let p=(h*.083+c*.17)%1;p<.2&&!t.basket?(l.left=J(-.04,1.29,-.28),l.nod=.35):p>.46&&p<.74&&(l.right=J(.075,1.24+u,-.31),l.nod=.38,l.item="phone")}else t.act==="puzzled"?r>.5&&r<2.1?(l.right=J(.1,1.15,-.6),l.grip=1):r>2.5&&r<4.4&&(l.right=J(.13,1.6,-.02)):t.act==="music"?(l.nod=.12+.11*Math.sin(h*7.6),l.right=J(.2,1.12+.05*Math.sin(h*7.6),-.3),l.left=J(-.2,1.12-.05*Math.sin(h*7.6),-.3)):f&&t.phase!=="pay"&&!t.basket&&!t.paid&&(h*.045+c*.31)%1<.3&&(l.right=J(.08,1.23+u,-.31),l.nod=.33,l.item="phone");return l}function Up(n,t){let e=V_(n.w);if(e){e.pile.visible=n.stage<3;for(let i of n.people){let s=i.o,r=s.userData;if(!s.visible||i.fall||i.stumble||i.dead){if(i.props)for(let v of Object.values(i.props))v.visible=!1;r.pose=null,i.hands=null;continue}let o=G_(s);if(!o||gt(n.p,s.position)>52)continue;let{rest:a}=o,l=W_(n,i,t),c=i.hands??={arms:[0,1].map(v=>({p:a[5+3*v].clone(),w:0})),nod:0,drop:0,lean:0,item:0},h=1-Math.exp(-t*8.5);(i.basket||Rp(i))&&!l.left&&(l.left=i.basket?J(-.29,.87,-.13):a[5].clone().add(J(-.03,.05,-.01)));for(let[v,y]of[l.left,l.right].entries()){let S=c.arms[v];y&&(S.w<.02&&S.p.copy(a[5+3*v]),S.p.lerp(y,h)),S.w+=((y?1:0)-S.w)*(1-Math.exp(-t*(y?9:6))),!y&&S.w<.004&&(S.w=0)}for(let v of["nod","drop","lean"])c[v]+=(l[v]-c[v])*h;if(i.scripted||(s.rotation.x+=c.lean),!(c.arms[0].w||c.arms[1].w||Math.abs(c.nod)>.003||c.drop>.003))r.pose=null;else{let v=c.bones??=Array.from({length:10},()=>new Jt),y=J(0,-c.drop,c.drop*.22);v[0].makeTranslation(y.x,y.y,y.z),hu.setFromAxisAngle(O_,-c.nod),v[1].compose(a[1].clone().add(y).sub(a[1].clone().applyQuaternion(hu)),hu,Pp);for(let S of[0,1])c.arms[S].end=Ip(v,2+2*S,a,3+3*S,y,c.arms[S].p,c.arms[S].w,!0,S?1:-1);for(let S of[0,1])c.drop<.003?(v[6+2*S].identity(),v[7+2*S].identity()):Ip(v,6+2*S,a,9+3*S,y,a[11+3*S],pc(0,.05,c.drop),!1,S?1:-1);r.pose=v,r.lift=[c.arms[0].w,c.arms[1].w]}let d=c.arms[0].end||a[5],m=c.arms[1].end||a[8];for(let v of s.children)!v.userData.part&&!v.userData.prop&&v!==r.shadow&&B_(i.id)&&(v.visible=!1);let x=(v,y,S,E,T=0,C=0)=>{if(!y){i.props?.[v]&&(i.props[v].visible=!1);return}let _=H_(i,v,S);_.visible=!0,_.position.copy(E),_.rotation.set(T-s.rotation.x,C,-s.rotation.z)},g=.05*Math.sin((r.stride||0)*Cs/12)*(r.weight||0);x("basket",i.basket,Lp,d.clone().add(J(-.02,-.42,-.03)),g,.12+Cs/2),e.bag&&x("bag",!i.basket&&Rp(i),e.bag,d.clone().add(J(-.01,-.03,-.01)),g*1.4);let p=(i.id*7+(i.visits||0)*3+(i.stop||0))%4,b=l.item;x("item"+p,b==="hand",()=>new Yt(e.goods[p].geo,e.goods[p].mat),m.clone().add(J(-.035,.05,-.055)),-.32,.12);for(let v=0;v<4;v++)v!==p&&i.props?.["item"+v]&&(i.props["item"+v].visible=!1);x("phone",b==="phone",()=>{let v=new Te;v.add(new Yt(new Yn(.074,.15,.01,2,.004),e.dark));let y=new Yt(new Ye(.066,.138),e.screen);return y.position.z=.006,v.add(y),v},m.clone().add(J(-.02,.045,-.04)),-.55),x("card",b==="card",()=>new Yt(new Yn(.086,.003,.054,1,.001),e.card),m.clone().add(J(-.01,.02,-.07)))}}}var ai=Math.PI,gu=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Np=(n,t)=>Math.atan2(n.x-t.x,n.z-t.z),Is=38.6,Wi=1.35,Bp=[[.61,2.3],[.61,-1.9]],kp=[[-.65,-1.9],[-.65,1.45]],xu=[-11.2,-7.72,-4.2,-.85,.85,4.2,7.72,11.2],Fp=n=>n[Math.floor(Math.random()*n.length)],Ps=(n,t)=>n+Math.random()*(t-n);function Rs(n,t,e,i=Math.random()<.5?-1:1){let s=t;for(;Math.abs(s-t)<1.6&&!n.blocked(s+i*.04,e,.47);)s+=i*.04;return[s,e,Ps(5.6,8.2),i<0?ai/2:-ai/2,"shelf"]}function yu(n,t=Fp(xu),e=1+Math.floor(Math.random()*2)){let i=[],s=t,r=!0;for(let o=0;o<e;o++){let a=Ps(-11.6,-14.2),l=Ps(-15.8,-19);i.push([s,r?-8.6:-22.3]);for(let h of r?[a,l]:[l,a])Math.random()<.8&&i.push(Rs(n,s,h));Math.random()<.6?(r=!r,i.push([s,r?-8.6:-22.3])):i.push([s,r?-8.6:-22.3]);let c=xu.filter(h=>Math.abs(h-s)>1&&Math.abs(h-s)<8);s=Fp(c)}if(!r){Math.random()<.65&&i.push([Ps(-.8,.8),-23.25,4.6,0,"taste"]);let o=Math.abs(s)<1?4.2:s;i.push([o,-22.3],[o,-8.6])}return i}function _u(n){let t=Math.random()<.5?-1:1;return n.leaving=!0,[[t*12,Wi],[t*Is,Wi],[t*Is,-9],[t*Is,-46]]}function Ke(n,t,e){n.phase=t,n.trip=e,n.stop=0,n.wait=0,n.way=null,n.path=[],n.stalled=0}function Ir(n,t,e){Ke(t,"browse",yu(n.w,e))}function Vp(n,t){return t<0?!0:n.stage===0&&!n.sale&&!n.clerk?.consumed&&!n.clerk?.dead&&!(n.state==="pay"&&n.p.z>-9.5&&n.p.x>1)}function Mu(n,t){let e=Vp(n,1)&&n.lanes[1].length<=n.lanes[-1].length+(t.o.position.x>0?1:-1)?1:-1;return n.lanes[e].length>3?!1:(Ke(t,"pay",[]),t.lane=e,n.lanes[e].push(t),!0)}function Vo(n,t){for(let e of[n.lanes[1],n.lanes[-1]]){let i=e.indexOf(t);i>=0&&e.splice(i,1)}t.lane=0}function zp(n,t){let e=t.lane||Math.sign(t.o.position.x)||1;if(Vo(n,t),n.stage>0){t.paid=!0,Ke(t,"browse",[[e*7,-3.1],[Ps(-1.1,1.1),-1.5,5,ai,"puzzled"],[e*3.4,-3.1],...yu(n.w)]);return}Ke(t,"leave",[[e*7,-3.04],[e*1.9,-2.5],...kp,..._u(t)])}var Gp={2405:[-10.4,Wi],2411:[-.8,14.4],2417:[-5.2,17.6],2423:[-.94,-16],2468:[7,-5.52],2471:[-1.05,-22.6],2479:[-7.7,-10.3],2485:[4.1,-8.3],2499:[-11.3,-9],2505:[11.2,-23.6],2516:[4.3,-12.5],2522:[-14.6,-27]},X_=n=>n.o.position;function Hp(n,t){let e=Gp[n.id];if(Object.assign(n,{stop:0,wait:0,pace:0,travel:0,stalled:0,path:[],way:null,till:-1,trip:null,phase:"",lane:0,gone:!1,unseen:0,back:0,leaving:!1,flee:!1,paid:n.id===2468,basket:!1,act:"",acting:0,visits:0}),n.rate=.94+Math.random()*.27,n.o.userData.weight=n.o.userData.gaze=0,!e)return;X_(n).set(e[0],0,e[1]),n.basket=e[1]<-6;let i=[...Bp,[1.42,-3.12,1.9,-ai/2,"basket"]];n.id===2405?Ke(n,"arrive",[[-4,Wi],...i]):n.id===2411?Ke(n,"arrive",[[.63,6.35],...i]):n.id===2417?Ke(n,"arrive",[[-2.4,8.4],[.2,5],...i]):n.id===2423?Ke(n,"browse",[Rs(t.w,-.85,-17.6,-1),[-.9,-13.2,6,0,"music"],Rs(t.w,-.85,-12,-1)]):n.id===2468?(n.basket=!1,Ke(n,"leave",[[7,-5.52,2.2,ai/2,"pay"],[7,-3.04],[1.9,-2.5],...kp,..._u(n)])):n.id===2485?Mu(t,n)||Ir(t,n):n.id===2505?Ke(n,"browse",[[11.2,-24.2],[8.62,-23.6],Rs(t.w,8.62,-29.5,1),[8.62,-23.2],[7.72,-22.3],[7.72,-8.6]]):n.id===2522?Ke(n,"browse",[[-14.7,-23.4],[-11.2,-22.3],Rs(t.w,-11.2,-16.4),[-11.2,-8.6]]):n.id===2471?Ke(n,"browse",[[-.6,-23.25,4.4,0,"taste"],[-4.2,-22.3],Rs(t.w,-4.2,-17),[-4.2,-8.6]]):Ke(n,"browse",[Rs(t.w,Math.round(e[0]/3.5)*3.5*1.1,e[1]-2.4),...yu(t.w,xu.reduce((s,r)=>Math.abs(r-e[0])<Math.abs(s-e[0])?r:s))])}function Pr(n,t,e=.55,i=1.82){let s=t.x-n.p.x,r=t.z-n.p.z,o=Math.hypot(s,r);if(o<4.5||Math.abs(n.p.y-(t.y||0))>5)return Math.abs(n.p.y-(t.y||0))>5;let a=Math.atan(.7133*(n.w.cam?.aspect||1.78))+.21+Math.atan(e/o);if(Math.abs(gu(n.yaw,Math.atan2(s,-r)))>a)return!0;let l=n.p.y+1.62;for(let c of[-e,0,e]){let h=t.x-r/o*c,u=t.z+s/o*c,f=h-n.p.x,d=u-n.p.z,m=Math.ceil(o/.22),x=!1;for(let g=2;g<m&&!x;g++){let p=g/m;x=n.w.covers(n.p.x+f*p,n.p.z+d*p,l+(i-l)*p)}if(!x)return!1}return!0}function q_(n,t){if(!t.trip&&!Gp[t.id]){if(!Pr(n,t.home)&&gt(n.p,t.home)<24)return;t.gone=!1,t.o.position.copy(t.home),t.o.rotation.set(0,t.yaw,0);return}if(n.stage>0||n.time<t.back||n.time<n.arrival||n.driving)return;let e=Math.random()<.5?-1:1;for(let i of[J(e*20,0,Wi),J(e*Is,0,Wi),J(e*Is,0,-9)])if(!(!Pr(n,i,.8)||n.people.some(s=>s!==t&&!s.gone&&gt(s.o.position,i)<1.6))){t.gone=t.leaving=t.paid=t.basket=!1,t.unseen=0,t.visits++,t.o.position.copy(i),t.o.rotation.y=e*ai/2,Ke(t,"arrive",[[e*Is,Wi],[e*4,Wi],...Bp,[1.42,-3.12,1.9,-ai/2,"basket"]].slice(i.z>0?1:0)),n.arrival=n.time+Ps(5,10);return}}function mc(n,t){Vo(n,t),t.gone=!0,t.flee=!1,t.o.visible=!1,t.back=n.time+Ps(12,30),t.fall?.stop(),t.fall=null,t.stumble=null}var Y_=[[-14.7,-22.6],[14.7,-22.6],[-25.2,-8.4],[25.2,-8.4],[-29,-23],[29,-23],[-21.7,-36.6],[21.7,-36.6],[-8.6,-36.6],[8.6,-36.6]];function Z_(n,t){if(!t.flee){Vo(n,t),t.flee=!0,t.basket=!1,t.rate=2.9+Math.random()*.7,t.unseen=0,t.fled=0;let e=t.o.position,i=Y_.map(s=>J(s[0],0,s[1])).map(s=>({q:s,s:gt(s,n.b)*1.3-gt(s,e)*.8-(gt(s,n.p)<5?20:0)+Math.random()*6})).sort((s,r)=>r.s-s.s)[0].q;Ke(t,"flee",[e.z>0?[Math.sign(e.x||1)*Is,Math.max(3,e.z)]:[i.x,i.z]])}}function ko(n,t,e,i=.24){let s=Math.ceil(gt(t,e)/.16);for(let r=1;r<=s;r++)if(n.blocked(t.x+(e.x-t.x)*r/s,t.z+(e.z-t.z)*r/s,r*.16<.5?.206:i))return!1;return!0}function vu(n,t,e){let i=[{p:t,g:0,f:0}],s=new Set;for(let r=0;r<1350&&i.length;r++){let o=0;for(let h=1;h<i.length;h++)i[h].f<i[o].f&&(o=h);let a=i[o];i[o]=i[i.length-1],i.pop();let l=a.p,c=Math.round(l.x*2)+1024*Math.round(l.z*2);if(!s.has(c)){if(s.add(c),gt(l,e)<.72&&ko(n,l,e)){let h=[e];for(;a.prev;a=a.prev)ko(n,a.prev.p,h[0])||h.unshift(a.p);return h}for(let[h,u]of[[.5,0],[-.5,0],[0,.5],[0,-.5]]){if(s.has(c+h*2+2048*u))continue;let f=J(l.x+h,0,l.z+u);ko(n,l,f)&&i.push({prev:a,p:f,g:a.g+.5,f:a.g+.5+gt(f,e)})}}}return[]}function gc(n,t,e){let i=[];for(let s of e){let r=i.at(-1)||t,o=ko(n,r,s)?[]:vu(n,r,s);o.length?i.push(...o):i.push(s)}return i}function mu(n,t,e){let i=n.o,s=i.userData;n.travel+=t/(1.206+.29*ot((n.pace||0)-1.4,0,1.8)),s.stride=n.travel%1*24,s.weight+=(ot(t/Math.max(.001,e)/.66)-s.weight)*(1-Math.exp(-e*19)),s.weight<.002&&(s.weight=0);let r=n.travel*2*ai;i.position.y=.005*s.weight*(1-Math.cos(r*2)),i.rotation.order="YXZ",i.rotation.x=-.009*s.weight,i.rotation.z=.012*s.weight*Math.sin(r)}function Op(n,t){if(t.stop++,t.way=null,t.stalled=0,t.path=[],t.wait=0,!(t.stop<t.trip.length)&&(t.stop=0,!t.tasting)){if(t.phase==="flee"){t.flee=!1;return}if(t.phase==="leave"){t.stop=t.trip.length-1;return}if(t.phase==="arrive"){Ir(n,t);return}t.id===2423&&Math.random()<.7||(n.stage>0&&t.paid?Ir(n,t):Mu(n,t)||Ir(n,t))}}function J_(n,t,e,i){let s=t.o,r=s.position,o=s.userData;i!==-1&&t.lane&&(Vo(n,t),t.till=-1,t.way=null,t.path=[],t.wait=0),t.lane===1&&!Vp(n,1)&&(Vo(n,t),Mu(n,t)||Ir(n,t));let a=t.lane?n.lanes[t.lane].indexOf(t):-1,l=t.lane||1,c=i!==-1?i:a,h=c!==-1;t.till!==c&&(t.till===0&&!h&&t.phase!=="leave"&&!t.paid&&(t.paid=!0,t.basket=!1,zp(n,t)),t.way=null,t.wait=0,t.till=c,t.path=[]);let u=!t.trip?.length&&!h,[f,d,m,x,g]=u?[t.home.x,t.home.z,0,t.yaw]:h?[l*7,-5.52-1.03*c,0,c===0?l*ai/2:ai,c?"wait":"pay"]:t.trip[t.stop];if(!u&&!h&&!t.flee&&n.stage>0&&(r.z<0&&d>0||r.z>0&&d<0&&Math.abs(r.x)<36)){r.z<0?Ir(n,t):Ke(t,"leave",_u(t)),mu(t,0,e);return}t.way||(t.way=J(f,0,d),gt(r,t.way)>.2&&!ko(n.w,r,t.way)&&(t.path=vu(n.w,r,t.way))),t.path.length&&gt(r,t.path[0])<.21&&t.path.shift();let p=t.path[0]||t.way,b=gt(r,p),v=b<.12||t.wait>0,y=v?x??s.rotation.y:Np(r,p),S=gu(s.rotation.y,y),E=e*(t.flee?6.4:3.16);s.rotation.y+=ot(S,-E,E);let T=gt(n.p,r)<2.6?ot(gu(s.rotation.y,Np(r,n.p)),-.51,.51):ot(S*.48,-.32,.32);if(o.gaze+=(T+.084*Math.sin(n.time*1.89+t.id)-o.gaze)*e*5.6,v){t.pace=0,mu(t,0,e),t.returning=!1;let U=g||"";if(t.act!==U&&(t.act=U,t.acting=0,t.roll=Math.random()),t.acting+=e,a===0&&i===-1){t.acting>3.7&&!t.paid&&(t.paid=!0),t.acting>1.1&&(t.basket=!1),t.acting>5.1&&zp(n,t);return}if(a>0&&i===-1){let F=n.lanes[t.lane],Y=F[a-1].o.position;Math.hypot(Y.x-f,Y.z-d)>3.2&&(F[a]=F[a-1],F[a-1]=t)}if(h||u)return;t.wait||(t.wait=t.full=m||e),t.wait-=e,t.act==="basket"&&t.acting>.85&&(t.basket=!0),t.wait<=0&&(t.wait=0,Op(n,t));return}t.act="",t.acting=0;let C=t.rate*Math.min(1,b*3.6)*ot(Math.cos(S)*1.45),_=0,M=-Math.sin(s.rotation.y),R=-Math.cos(s.rotation.y);function P(U,F,Y){let W=U.x-r.x,it=U.z-r.z,rt=M*W+R*it,ct=M*it-R*W;rt<0||rt>F*2.1||Math.abs(ct)>F||(_+=Math.sign(-ct||1)*ot((F-Math.abs(ct))*2)*ot((2.1*F-rt)/F),Y&&(C*=ot((rt-F*.79)/F,.12,1)))}if(!(n.time<t.push))for(let U of n.people)U!==t&&U.o.visible&&!U.fall&&P(U.o.position,.57,U.id<t.id||U.pace<.2);P(n.p,.585,!0),P(n.b,.67,!0),t.pace+=ot(C-t.pace,-e*4.8,e*(t.flee?7:2.7));let N=Math.min(b,e*t.pace),z=0;for(let[U,F,Y]of[[ot(_,-1.4,1.4),1,1],[0,1,1],[0,1,0],[0,0,1]]){let W=N/Math.hypot(1,U),it=r.x+(M-U*R)*W*F,rt=r.z+(R+U*M)*W*Y;if(!n.w.blocked(it,rt,.204)){z=Math.hypot(it-r.x,rt-r.z),r.x=it,r.z=rt;break}}mu(t,z,e),t.mark?.at!==p||b<t.mark.d-.12?t.mark={at:p,d:b,t:n.time}:n.time-t.mark.t>2.4&&(t.push=n.time+1.5,t.mark=null,t.stalled=2),t.stalled=z<.1*e?t.stalled+e:t.stalled===2?2:0,t.stalled>1.1&&(t.path=vu(n.w,r,t.way),t.stalled=0,!t.path.length&&!h&&!u&&Op(n,t))}function bu(n,t){if((n.state==="checkout"||n.state==="shift")&&(!n.line||n.line.slice(n.shift).some(i=>i.dead||i.consumed))){let i=J(7,0,-5.52),s=n.line?.slice(0,n.shift)||[];n.line=s.concat(n.people.filter(r=>r.trip&&!r.dead&&!r.gone&&!r.flee&&!r.tasting&&!s.includes(r)&&r.o.position.z<-.7&&r.id!==2423).sort((r,o)=>gt(r.o.position,i)-gt(o.o.position,i))).slice(0,3)}let e=n.line||[];for(let i of n.people){let s=i.o;if(!i.consumed&&!i.scripted){if(i.gone)n.stage<3&&q_(n,i);else if((n.stage>=3||i.leaving||i.dead)&&(n.stage>=3&&!i.dead&&!i.fall&&Z_(n,i),n.time>=(i.look||0))){i.look=n.time+.12;let a=Pr(n,s.position)&&(n.stage>=3||i.leaving&&Math.abs(s.position.x)>11);i.unseen=a?i.unseen+.12:0,i.unseen>.45&&mc(n,i)}}if(s.visible=!i.consumed&&!i.gone,i.scripted||i.gone||i.dead&&i.fall?.still)continue;if(!s.visible){i.fall&&(i.fall.stop(),i.fall=null),i.stumble=null;continue}if(Cp(n,i,t)){i.stumble||(s.userData.weight=0),i.basket=!1,i.act="",i.acting=0;continue}let r=e.indexOf(i),o=(n.state==="shift"||n.state==="checkout")&&r>=n.shift?r-n.shift:-1;i.returning&&(i.path=[],i.way=null,i.wait=0,i.pace=0,i.returning=!1),J_(n,i,t,o)}Up(n,t)}var Sn=J(6.71,0,-25.26),Ho=J(6.71,0,-28.69),Go=J(5.1,0,-5.5),Wo=J(-2.5,1.13,-9.58),Wp=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z),wu=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n));function Re(n,t,e){let i=ot((e-n)/(t-n));return i*i*(3-2*i)}function Xp(n){let t=(e,i,s,r,o=3.12)=>n.walls.push({x:e,z:i,w:s/2,d:r/2,low:0,top:o,l:0,h:2});for(let e of[5.14,8.28])t(e,-27.51,.1,4.62);for(let e of[5.52,7.9])t(e,-25.28,.86,.16);t(6.71,-29.74,3.14,.14),t(6.71,-28.97,3.04,.83,1.02),t(-2.5,-9.58,.94,.67,1.08)}function qp(n){n.visit={opened:0,called:!1,guests:[],show:0,waiver:0,callAt:0},n.w.tastingOpen=0,n.clerk=n.people.find(t=>t.id===2464),n.sale=null,n.bite=0,n.exitPath=null}function Yp(n,t){let e=n.visit,i=n.p;if(n.stage>=3)return;if(!e.called&&n.state==="sample"&&i.z<-5.2&&Math.abs(i.x)<11){e.called=!0,e.guests=n.people.filter(a=>a.trip&&!a.dead&&!a.fall&&!a.stumble&&a.o.position.z<-9&&a.id!==2423).sort((a,l)=>gt(a.o.position,Sn)-gt(l.o.position,Sn)).slice(0,2);for(let[a,l]of e.guests.entries())l.tasting=!0,l.wait=0,l.stop=0,l.path=[],l.way=null,l.trip=[[6.71+a*.94,-23.69,3600,0]];e.callAt=n.time}e.called&&!e.announced&&i.z<-15.5&&(e.announced=!0,n.say(35,!0),n.msg("Private tastings   \u2192   Right of the jerky counter",3.6));for(let a of e.guests)a.tasting&&!a.scripted&&n.time-e.callAt>36&&(a.tasting=!1,a.trip=[[4.15,-22.48],[4.15,-13,3],[4.15,-8.1],[.76,-8.1],[.76,-22.5]],a.stop=0,a.path=[],a.way=null,a.wait=0);let s=e.guests.find(a=>a.tasting&&!a.consumed&&!a.dead),r=!1;if(s){let a=s.o.position;if(s.trip[0][0]!==6.71&&(s.trip=[[6.71,-23.69,3600,0]],s.way=null,s.wait=0,s.path=[]),s.scripted||a.z<-23.22&&a.z>-24.92&&Math.abs(a.x-6.71)<.54&&!s.fall&&!s.stumble){s.scripted=!0,e.show||(e.show=n.time,n.fx("door",.57,.85,Sn),s===e.guests[0]&&n.say(Es(n,s,"taste")??36,!1,a,s)),r=n.time-e.show<4.8;let c=a.z;e.opened>.93&&(a.z=Math.max(-27.58,a.z-t*1.48)),a.x+=(6.71-a.x)*ot(t*6);let h=s.o;h.rotation.y+=wu(h.rotation.y,0)*ot(t*7),h.userData.weight=a.z<c?1:0,h.userData.stride=(h.userData.stride+(c-a.z)*20)%24,!r&&e.opened===0&&(s.consumed=!0,s.o.visible=!1,e.show=0,n.fx("scan",.48,.7,Sn),n.fx("shudder",.27,.64,Ho))}}!e.warned&&gt(i,Sn)<2.3&&(n.state==="pay"||n.state==="sample")&&(e.warned=!0,n.say(37,!0)),!s&&n.state==="hall"&&(r=gt(i,Sn)<3.05||i.z<-25&&i.x>5.1&&i.x<8.3&&i.z>-29.8);let o=e.opened;e.opened=ot(o+(r?1:-1)*t*1.92),o===1&&!r&&n.fx("door",.5,.69,Sn),!s&&o===0&&r&&n.fx("door",.52,.86,Sn),n.w.tastingOpen=e.opened}function Zp(n){n.enter("attack",1),n.knocks.until=-1,n.knocks.back.length=0,n.contact=!1,n.knocks.pending=-1,n.knocks.echo=1/0,n.knocks.lean=0;let t=gc(n.w,n.b,[J(0,0,-8.15),J(4.52,0,-8.15),J(4.62,0,-6.62)]);n.sale={path:t,t:-1,focus:Go.clone(),mouth:J(),grab:0,fold:0,view:J(n.p.x>6?7.36:3.69,0,-3.99)},n.clerk&&(n.clerk.scripted=!0),n.say(15,!0,n.b),n.fx("payment"),n.msg("The printer is still running.",2.6)}function Jp(n,t){let e=n.sale,i=n.clerk?.o,s=n.b,r=(c,h)=>{n.ang+=wu(n.ang,Wp(s,c))*ot(t*h)};if(e.t<0){let c=e.path[0],h=gt(c,s);r(c,10),s.lerp(c,Math.min(1,t*6.7/(h||1))),n.pace+=11*t,n.knocks.stride=.94,h<.12&&e.path.shift(),e.path.length||(e.t=0,n.say(8,!0,Go),n.fx("sting3",.55,.82,s))}else{let c=e.t+=t;n.knocks.stride=0,r(Go,12);let h=Re(.02,1.24,c)*(1-Re(2.52,3.85,c));n.level=1.36+3.53*h,n.size=2.02+.7*h,n.bite=Re(.46,1.17,c)*(1-Re(2.01,2.28,c)),e.grab=Re(.73,2.12,c),e.fold=Re(1.12,1.99,c);let u=.045*Math.sin(n.time*2.4)+.015*Math.sin(n.time*12);e.mouth.copy(s).addScaledVector(J(Math.sin(n.ang),0,-Math.cos(n.ang)),n.size*(.166+.044*h+.012*Math.sin(n.time*2.1))),e.mouth.addScaledVector(J(Math.cos(n.ang),0,Math.sin(n.ang)),u*n.size*(n.level-1)/11),e.mouth.y=n.size*(.723-.06*n.bite+.005*Math.sin(n.time*3));let f=(d,m,x,g)=>{c>=d&&c-t<d&&n.fx(m,x,g,s)};if(f(.46,"lash",.69,.69),f(.88,"grab",.86,.83),f(1.93,"feast",.9,.82),f(2.01,"cart",.27,.7),c>=2.08&&c-t<2.08&&(n.jolt=.23,n.flicker=.3),i){let d=e.grab;i.userData.recoil=Re(0,.39,c),i.rotation.set(-d*1.29,n.clerk.yaw+1.83*Re(0,.64,c),d*.41,"YXZ");let m=1-.996*Re(1.29,2.09,c);i.scale.set(m*(1-.22*d),m,m),i.position.copy(Go).lerp(e.mouth,d),i.position.addScaledVector(J(0,.96,0).applyQuaternion(i.quaternion),-m*d),i.position.y+=Math.sin(Math.PI*d)*.36,i.userData.shadow&&(i.userData.shadow.visible=c<.89),c>=2.12&&(n.clerk.consumed=!0)}e.focus.copy(Go).lerp(e.mouth,.56*Re(.32,1.5,c)),c>3.88&&(n.bite=0,n.enter("checkout"),n.idle=n.time+8,n.say(4,!0),n.msg("The apron fell behind the counter.",3.2))}let o=e.focus,a=Re(.2,1.1,n.timer)*(1-Re(3.05,3.85,e.t));if(e.t<.52&&n.walk<.1){let c=n.p.clone().lerp(e.view,ot(t*2.4));n.stepTo(c.x,n.p.z),n.stepTo(n.p.x,c.z)}n.yaw+=wu(n.yaw,Wp(n.p,o))*ot(t*4*a);let l=1.33+.38*e.grab-1.25*Re(2.12,3.28,e.t);n.pitch+=(Math.atan2(l-1.59,Math.max(.6,gt(n.p,o)))-n.pitch)*ot(t*4*a)}var sn=(n,t=.65,e=0,i=0)=>Ve([n,t,e,i]);function Un(n,t,e,i=0,s=0,r=0){let o=new Yt(t,e);return o.position.set(i,s,r),n.add(o),o}function Xo(n,t,e,i,s,r,o,a,l){return Un(n,new Yn(s,r,o,2,a),l,t,e,i)}function Xi(n){let t=new Map;for(let e of n.children)if(e.isMesh){let i=t.get(e.material)||[];i.push(e),t.set(e.material,i)}for(let[e,i]of t)if(i.length>1){let s=i.map(r=>(r.updateMatrix(),n.remove(r),(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(r.matrix)));Un(n,fc(s),e);for(let r of s)r.dispose()}}function Zn(n,t,e,i,s,r,o,a="",l="#76120e",c="#fff3cb"){let h=document.createElement("canvas");h.width=768,h.height=Math.max(148,Math.round(768*r/s));let u=h.getContext("2d"),f=h.height;u.fillStyle=l,u.fillRect(0,0,768,f),u.strokeStyle=c,u.lineWidth=4,u.strokeRect(10,10,748,f-20),u.lineWidth=1,u.strokeRect(16,16,736,f-32),u.textAlign="center",u.textBaseline="middle",u.fillStyle=c,u.font="bold "+f*(a?.52:.65)+"px Georgia",u.fillText(o,384,f*(a?.4:.53),693),a&&(u.font="bold "+f*.191+"px Arial",u.fillText(a,384,f*.776,680));let d=new yn(h);return d.anisotropy=4,Un(n,new Ye(s,r),Ve([16777215,.52,0,.065],d),t,e,i)}function $p(n,{group:t}){let e=t(n.scene,-1.878,1.079,-15.3),{ix_frame:i,ix_glow:s}=n.materials,r=sn(2896438,.34,.5),o=sn(12172732,.24,.3),a=sn(15315988,.42),l=t(e,0,.033,0);l.rotation.y=.17;let c=(u,f,d,m,x)=>{Un(l,new qe(m,d,f,28),x,0,0,u).rotation.x=Math.PI/2};c(-.112,.012,.017,.0205,i),c(-.095,.022,.0205,.0205,r),c(-.081,.006,.0212,.0212,a);for(let u=0;u<9;u++)c(-.0735+u*.0105,.006,.0208,.0208,r),c(-.0682+u*.0105,.0046,.0193,.0193,i);c(.036,.03,.0205,.0205,r),c(.061,.022,.0205,.0315,r),c(.086,.03,.0315,.033,r),c(.104,.007,.0335,.0335,o),c(.1082,.002,.0275,.0275,s),Un(l,new Yn(.013,.007,.021,2,.003),a,0,.0218,.036),Xi(l);let h=Zn(e,.083,-.02,0,.21,.062,"POCKET LIGHT","AISLE 17     \u2022     $4.99","#f5dfb5","#721610");return h.rotation.y=Math.PI/2,e}var xc=["#c4161c","#f0b400","#1d8a4a","#2456b8","#f26411","#efeee6","#6d2c91","#17181a","#19a3b5"];function $_(){let n=document.createElement("canvas");n.width=xc.length*16,n.height=16;let t=n.getContext("2d");xc.forEach((p,b)=>{t.fillStyle=p,t.fillRect(b*16,0,16,16)});let e=Ve([16777215,.24,0,.04],new yn(n)),i=sn(13224906,.2,.42),s=sn(1776154,.5),r=sn(11736335,.36),o=(p,b,v,y)=>{let S=new dr,E=20;for(let C=0;C<E;C++){let _=C*2*Math.PI/E,M=Math.cos(_),R=Math.sin(_);S[C?"lineTo":"moveTo"](Math.sign(M)*Math.pow(Math.abs(M),.72)*(p/2-y),Math.sign(R)*Math.pow(Math.abs(R),.72)*(b/2-y))}return new bo(S,{depth:v-2*y,bevelEnabled:!0,bevelSize:y,bevelThickness:y,bevelSegments:2,curveSegments:1}).rotateX(-Math.PI/2).translate(0,y,0)},a=o(.036,.019,.084,.0022),l=o(.0368,.0198,.005,.001),c=o(.0352,.0186,.02,.0012),h=new qe(.0068,.0068,.009,18).rotateX(Math.PI/2),u=new qe(.0074,.0074,.0022,18).rotateX(Math.PI/2),f=new Yn(.013,.0048,.0125,2,.0016),d=new ln(.0022,.0085,4e-4),m=new qe(.0022,.0026,.006,10),x=xc.map((p,b)=>{let v=a.clone(),y=v.attributes.uv;for(let S=0;S<y.count;S++)y.setXY(S,(b+.5)/xc.length,.5);return v});return{put:(p,b,v,y,S,E)=>{let T=(C,_,M,R,P=0,N=0)=>{Un(p,C,_,v+M*Math.cos(E)+P*Math.sin(E),y+R,S-M*Math.sin(E)+P*Math.cos(E)).rotation.set(0,E,N)};T(x[b],e,0,0),T(l,s,0,.083),T(c,i,-2e-4,.0872);for(let C=0;C<3;C++)for(let _ of[-1,1])T(d,s,-.0125+C*.0038,.0975,.0094*_);T(m,s,-.0085,.1075),T(h,s,.0035,.1105),T(u,i,.0035,.1105,.0056),T(u,i,.0035,.1105,-.0056),T(f,r,.0132,.1085,0,-.2)}}}function Kp(n,{group:t,block:e,shadow:i}){let{scene:s,materials:r}=n,{wood:o,metal:a,chrome:l,ix_frame:c,ix_amber:h,ix_glow:u}=r,f=sn(9509655),d=sn(15391419),m=sn(2104860),x=t(s,Sn.x,0,-25.28),g=[],p=document.createElement("canvas");p.width=p.height=256;let b=p.getContext("2d");b.fillStyle="#878579",b.fillRect(0,0,256,256);for(let P=0;P<4;P++)for(let N=0;N<4;N++)b.fillStyle=["#cac7b9","#d8d4c4","#d4d1c3"][(P*7+N*5+P*N)%3],b.fillRect(P*64+1,N*64+1,62,62),b.fillStyle="#ede8d7",b.fillRect(P*64+1,N*64+1,62,1);let v=new yn(p);v.wrapS=v.wrapT=jn;let y=Ve([16777215,.48,0,0,0,.81],v);for(let P of[-1,1]){e(x,P*1.57,1.56,-2.23,.1,3.12,4.62,y),e(x,P*1.19,1.56,0,.86,3.12,.16,o),e(x,P*1.19,1.63,.098,.86,.092,.04,h),e(x,P*1.19,.155,.092,.86,.28,.04,c),e(x,P*.799,1.17,.113,.079,2.34,.09,l),e(x,P*1.505,1.7,-2.19,.048,.116,4.31,f),e(x,P*1.455,.18,-2.19,.147,.35,4.31,a);let N=t(x,P*.38,0,-.107);g.push(N),e(N,0,1.14,0,.757,2.28,.066,a),e(N,0,1.46,.04,.29,.55,.04,l),Xo(N,0,1.46,.066,.247,.511,.033,.016,m);for(let z=-1;z<=1;z++)e(N,.061*z,1.46,.084,.009,.477,.01,c);e(N,0,.294,.038,.7,.53,.023,l),e(N,0,1.06,.062,.736,.067,.079,c),e(N,-P*.368,1.14,0,.027,2.28,.084,m),Xi(N);for(let z=0;z<2;z++)e(x,P*1.186,1.1,-1.2-z*1.78,.04,2.18,.04,l);for(let z=0;z<5;z++){let U=.35+z*.415;e(x,P*1.35,U,-2.1,.377,.049,1.81,l);for(let F=0;F<3;F++){let Y=-1.53-F*.56;e(x,P*1.36,U+.071,Y,.301,.094,.46,a),e(x,P*1.36,U+.119,Y,.253,.009,.423,c)}}}e(x,0,1.56,-4.46,3.14,3.12,.14,y),e(x,0,3.13,-2.19,3.25,.12,4.62,c),e(x,0,3.046,-2.35,.36,.063,2.2,u),e(x,0,2.705,0,3.25,.856,.224,c),e(x,0,2.71,.146,3.08,.724,.09,h),Zn(x,0,2.71,.199,3.03,.68,"PRIVATE TASTINGS","B U C K Y \u2019 S     \u2022     F I R S T   C U T     \u2022     N \xBA  1 7"),e(x,0,2.33,.163,1.82,.031,.13,u),Zn(x,-1.19,1.32,.121,.59,.35,"PLEASE WAIT","FOR YOUR NUMBER","#f5dfb5","#75141a"),e(x,1.2,1.39,.108,.47,.298,.108,m),Zn(x,1.2,1.39,.168,.42,.25,"17","","#22181b","#ff542f"),e(x,0,.51,-3.69,3.04,1.02,.83,a),e(x,0,1.01,-3.69,3.04,.044,.89,l),e(x,0,1.044,-3.54,.58,.02,.392,m);for(let P of[-1,1]){e(x,.13*P,1.06,-3.54,.251,.023,.355,d);for(let N=0;N<9;N++)e(x,.13*P,1.073,-3.67+N*.032,.217,.001,.002,c)}for(let P=0;P<2;P++)e(x,.13,1.075,-3.67+P*.032,.19,.002,.009,f).rotation.y=.062;e(x,.36,1.04,-3.52,.015,.015,.184,m).rotation.y=-.27,Zn(x,0,1.84,-4.38,1.81,.53,"GUEST REGISTER","SIGN ONCE     \u2022     ONE SAMPLE PER GUEST"),Xi(x);let S=t(s,0,0,-24.69);e(S,0,1.93,-3.49,3.44,1.44,.074,o),e(S,0,2.56,-3.44,3.35,.039,.084,h),e(S,0,2.52,-3.438,3.26,.024,.079,u);for(let[P,N]of["ORIGINAL","PEPPERED","HICKORY"].entries()){let z=(P-1)*1.075;Zn(S,z,2.228,-3.441,1.023,.435,N,"HOUSE SMOKED     \u2022     $3.00","#2b211b"),e(S,z,1.882,-3.422,.98,.035,.08,l);for(let U=0;U<8;U++){let F=z+(U-3.5)*.114;e(S,F,1.635,-3.42,.072,.42+.054*Math.cos(32*U+P),.039,U%3?f:c).rotation.z=.051*Math.sin(U),e(S,F,1.848,-3.42,.022,.075,.023,h)}}for(let P=0;P<12;P++){let N=(P-5.5)*.75;Math.abs(N)<.6||(e(S,N,1.112,-.299,.733,.066,.031,h),e(S,N,1.121,-.28,.716,.045,.01,c))}for(let P of[-1,1])e(S,.47*P,.94,-.13,.075,.336,.28,c);Xo(S,0,1.07,0,1.18,.071,.51,.028,l),e(S,0,1.111,0,1.11,.018,.454,m);let E=[6760214,10438960,9122588].map(P=>sn(P));for(let P=0;P<14;P++){let N=-.29+P%7*.08,z=(P<7?.094:-.089)+Math.sin(P*33)*.023;e(S,N,1.135,z,.058,.036,.123,E[P%3]).rotation.y=Math.sin(P)*.36,e(S,N,1.185,z,.005,.082,.005,d).rotation.z=Math.cos(P)*.23}Zn(S,0,.996,.261,.93,.142,"FREE SAMPLES"),Zn(S,2.44,2.89,-.43,2.34,.352,"PRIVATE TASTINGS    \u2192"),e(S,2.44,2.89,-.49,2.4,.39,.112,c);let T=t(S,.368,1.283,-.021);Xo(T,0,0,0,.216,.309,.106,.037,f);for(let P of[-1,1])e(T,0,.156*P,0,.23,.032,.043,h);Zn(T,0,0,.054,.193,.102,"JERKY","CRACKED PEPPER"),Xi(S);let C=t(s,Wo.x,0,Wo.z);e(C,0,.534,0,.92,1.068,.635,o),e(C,0,.09,0,.96,.164,.663,c),Xo(C,0,1.05,0,.975,.066,.682,.023,c),e(C,0,1.33,-.292,.926,.6,.034,f),Xo(C,0,1.634,-.288,.95,.028,.054,.01,h),Zn(C,0,1.5,-.272,.89,.222,"LIGHTERS","$1.99  EACH     \u2022     ALL  COLORS"),Zn(C,0,.693,.321,.778,.31,"FIRE STARTERS","WINDPROOF     \u2022     REFILLABLE","#f5dfb5","#721610");let{put:_}=$_();for(let P=0;P<4;P++){let N=1.083+P*.058,z=.223-P*.097;e(C,0,N+.014,z,.79,.028,.093,c),e(C,0,N+.026,z+.049,.79,.034,.006,d);for(let U=0;U<4;U++)e(C,(U-1.5)*.196,N+.026,z+.0525,.052,.02,.001,U%2?f:h);for(let U=0;U<9;U++)!P&&U===4||(U*7+P*5)%17!==3&&_(C,U,(U-4)*.084,N+.028,z,.13*Math.sin(U*23+P*41))}for(let P of[-1,1])e(C,.403*P,1.19,.078,.014,.215,.39,c),e(C,.403*P,1.302,.078,.02,.012,.4,h);let M=t(C,0,1.111,.223);M.rotation.y=-.12,_(M,4,0,0,0,0),Xi(C),Xi(M),i(C,1.79,1.39);let R=K_(n,{group:t,block:e,shadow:i},d);return P=>{x.visible=C.visible=S.visible=P.stage<3,g[0].position.x=-.38-.76*P.visit.opened,g[1].position.x=-g[0].position.x,M.visible=!P.lighter,T.visible=!P.sample,R(P)}}function K_(n,{group:t,block:e,shadow:i},s){let r=t(n.scene,0,0,0),o=new Ye(.47,.83,22,24),a=o.attributes.position,l=a.array.slice(),c=sn(6031882),h=document.createElement("canvas");h.width=384,h.height=640;let u=h.getContext("2d");u.fillStyle="#a01516",u.fillRect(0,0,384,640),u.save(),u.translate(384,0),u.scale(-1,1),u.fillStyle="#ffdc99",u.font="bold 59px Georgia",u.textAlign="center",u.fillText("BUCKY\u2019S",192,156),u.font="bold 22px Georgia",u.fillText("T R A V E L    C E N T E R",192,199),u.fillStyle="#811013",u.fillRect(42,301,300,164),u.strokeStyle="#f2b57e",u.lineWidth=3,u.setLineDash([6,3]),u.strokeRect(9,9,366,622),u.strokeRect(49,312,286,146),u.strokeRect(193,312,1,146),u.fillStyle="#ffdc99",u.font="bold 52px Georgia",u.fillText("17",263,415),u.restore();for(let T=0;T<640;T+=3)u.fillStyle="#40101323",u.fillRect(0,T,384,1);Un(r,o,Ve([16777215,.89,0],new yn(h)));let f=t(r,0,0,0);for(let T of[-1,1])e(f,.105*T,.424,.065,.034,.021,.183,c).rotation.x=-.49,e(f,.159*T,.114,.179,.025,.037,.235,c);let d=i(n.scene,.93,.73),m=t(n.scene,4.92,.044,-5.28),x=sn(5770250,.26);for(let T=0;T<36;T++){let C=T*2.39996,_=.088+T*.021,M=.006+.026*Math.pow(1-T/38,2),R=Un(m,new us(M,9),x,Math.sin(C)*_*.7,T*2e-5,Math.cos(C)*_);R.rotation.set(-Math.PI/2,0,C),R.scale.y=1.62}Xi(m);let g=t(n.scene,0,0,0),p=sn(2098951),b=sn(7149586,.41),v=new ei(1,20,14);Un(g,v,p).scale.set(.337,.301,.241),Un(g,new ps(.317,.046,9,36),b,0,0,-.055).scale.y=.895;for(let T of[-1,1])for(let C=-4;C<=4;C++){let _=C*.281,M=Un(g,new fs(.041,.115+.014*(C%3),8),s,.273*Math.sin(_),T*.232*Math.cos(_),-.152);M.rotation.z=(T===1?Math.PI:0)-T*_,M.rotation.x=.19*T}Xi(g);let y=sn(4792353,.32),S=[];for(let T of[-1,1]){let C=new qe(1,1,1,9,22,!0),_=Un(n.scene,C,y);_.frustumCulled=!1,S.push({side:T,o:_,geo:C,rest:C.attributes.position.array.slice()})}let E=-1;return T=>{let C=T.sale,_=C?.t??-1,M=C?.fold||0,R=T.clerk?.o;if(m.visible=T.stage<3&&_>1.52,m.visible&&m.scale.setScalar(Re(1.52,1.93,_)),r.visible=T.stage<3&&!T.apron&&!!R&&(R.visible||M>0),d.visible=r.visible&&M>.8,r.visible){let U=Re(0,.85,M),F=J(0,.973,-.143).applyQuaternion(R.quaternion).add(R.position),Y=F.y;r.position.copy(F).lerp(J(4.89,.079,-5.067),U),r.position.y=Y*(1-M)+.079*M,r.rotation.set(-.22*U+R.rotation.x*(1-U)+M*1.791,R.rotation.y*(1-U)-.54*U,-.48*Math.sin(Math.PI*M),"YXZ"),d.position.set(4.89,.041,-5.067),f.visible=M<.07}if(r.visible&&E!==M){E=M;for(let U=0;U<a.count;U++){let F=l[U*3],Y=l[U*3+1],W=Re(.15,-.38,Y),it=.011*Math.sin(F*43+W*2)+.006*Math.sin(F*76+Y*7),rt=Math.sin(Y*23+F*4)*.024+it;a.setXYZ(U,F*(1-.45*Re(.12,.24,Y))*(1-.18*M),Y*(1-.33*M),(F*F*2.06-.061*W+it*(.25+W))*(1-M)+rt*M+.076*Math.sin(M*Math.PI)*Math.cos(Y*11))}a.needsUpdate=!0,o.computeVertexNormals()}let P=T.state==="attack"&&_>0,N=T.fate?.mouth;g.visible=(P||!!N)&&T.bite>.03,g.visible&&(g.position.copy(N||C.mouth),g.rotation.y=-T.ang,g.scale.set(.58+.42*T.bite,T.bite,T.bite),N&&(g.position.y-=.055*T.size*(1-T.bite),g.scale.x=.3+.7*T.bite,g.scale.multiplyScalar(Math.min(1.12,T.size/2.6))));let z=P?Re(.16,.82,_)*(1-Re(1.83,2.34,_)):0;for(let{o:U,geo:F,rest:Y,side:W}of S){if(U.visible=z>.02,!U.visible)continue;let it=J(Math.cos(T.ang),0,Math.sin(T.ang)),rt=J(Math.sin(T.ang),0,-Math.cos(T.ang)),ct=T.b.clone().addScaledVector(it,.34*W);ct.y=T.size*.54;let xt=(R?J(0,.98,0).applyQuaternion(R.quaternion).multiplyScalar(R.scale.y).add(R.position):C.mouth).clone().sub(ct),Ft=F.attributes.position;for(let zt=0;zt<Ft.count;zt++){let $=zt*3,nt=Y[$+1]+.5,pt=nt*z,wt=(1-nt*.87)*.089*z,_t=W*(.39*Math.sin(pt*4.63)+.15*Math.sin(pt*9.2+_*4)*pt),kt=.2*Math.sin(pt*Math.PI*2.52)+pt*.26,$t=Y[$]*wt+_t,D=kt+Y[$+2]*wt*.46;Ft.setXYZ(zt,ct.x+xt.x*pt+it.x*$t+rt.x*D,ct.y+xt.y*pt+.27*Math.sin(pt*(6.14+W)+W*_*3.3)*pt+Y[$+2]*wt,ct.z+xt.z*pt+it.z*$t+rt.z*D)}Ft.needsUpdate=!0,F.computeVertexNormals()}}}var{sin:Dr,cos:qo,abs:jp,PI:Lr}=Math,Fe=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],qi=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Qp=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],j_=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function Ur(n,t,e,i,s,r=1,o=0){let a=qi(Fe(e,t,-1)),l=jp(a[1])>.78?[1,0,0]:[0,1,0],c=qi(Fe(l,a,-j_(a,l))),h=Qp(a,c),u=n.p.length;for(let f=0;f<=10;f++){let d=f*.1,m=1+(r-1)*d,x=Fe(Fe(t,Fe(e,t,-1),d),h,o*4*d*(1-d));for(let g=0;g<24;g++){let p=g*Lr/12,b=qo(p),v=Dr(p);n.v(Fe(Fe(x,c,m*i*b),h,m*s*v),qi(Fe(Fe([0,0,0],c,b/i),h,v/s)),g/24,d*5)}}n.grid(u,11,24,!0)}function tm(n){for(let t of[-1,0,1]){let e=t===0,i=e?[44.5,0,136]:[60,t*102,102],s=(e?-18:t*(t<0?27:34))*Lr/180,r=e?11.7:11.8,o=e?3.34:6.36,a=e?.5:t<0?.826:.174,l=(u,f)=>Math.sign(u)*Math.pow(jp(u),f),c=u=>{let f=l(qo(u),e?.295:.66),d=l(Dr(u),e?.42:.65);return e||(d=d*(.937+.063*t*f)+.092*t*f,f=f*(1-.052*d*d)+t*.042*(d*d-.6)),[0,f*r,d*o]},h=u=>{let f=qi(Fe(c(u+.001),c(u-.001),-1));return[0,f[2],-f[1]]};n({side:t,part(u,f){let d=Fe(i,f,-1),m=T=>[T[0]*qo(s)-T[1]*Dr(s),T[0]*Dr(s)+T[1]*qo(s),T[2]],x={glass:u(f),rubber:u(f),edge:u(f),cap:u(f),liner:u(f)},g=(T,C,_,M,R)=>T.v(Fe(d,m(C)),m(_),M,R),p=80;for(let T=0;T<=8;T++){let C=T/8;for(let _=0;_<p;_++){let M=c(_*2*Lr/p).map(N=>N*C);M[0]=.28*C*C;let R=M[1]/r,P=M[2]/o;g(x.glass,M,qi([-1,.0038*M[1],.012*M[2]]),a-R*(e?.304:.168)*(1-.022*C*C),1-((e?.345:.436)-P*(e?.193:.18)))}}x.glass.grid(0,9,p,!0);let b=(T,C,_,M,R)=>{let P=T.p.length;for(let N=0;N<2;N++)for(let z=0;z<p;z++){let U=z*2*Lr/p,F=h(U),Y=qi(Fe([M-C,0,0],F,R-_)),W=Fe(c(U),F,N?R:_);W[0]=N?M:C,g(T,W,qi(Qp([0,-F[2],F[1]],Y)),z/p,N)}T.grid(P,2,p,!0)};b(x.rubber,.36,-.05,-.26,.075),b(x.edge,-.26,.075,-.32,.208),b(x.rubber,-.32,.206,-.29,.58),b(x.rubber,-.29,.58,-.105,.79),b(x.rubber,-.105,.79,.26,.914),b(x.rubber,.26,.914,1.09,.94),b(x.edge,1.09,.94,1.22,.94);let v=e?x.rubber:x.cap,y=v.p.length;for(let T=0;T<=14;T++){let C=T*Lr/28,_=qo(C);for(let M=0;M<p;M++){let R=M*2*Lr/p,P=h(R),N=Fe(c(R),P,.94).map(z=>z*_);N[0]=1.22+(e?2.15:8.17)*Dr(C),g(v,N,qi(Fe(P.map(z=>z*_),[1,0,0],Dr(C))),M/p,T/14)}}if(v.grid(y,15,p,!0),e)return x;let S=(T,C,_,...M)=>Ur(T,Fe(C,f,-1),Fe(_,f,-1),...M),E=t;return S(x.rubber,[73,E*79,89],[66,E*100,98],5.33,3.2,.55,-.77),S(x.rubber,[73,E*79,87],[74,E*82,94],9,5,.45),S(x.liner,[-50,E*81,90.2],[106,E*81,90.9],4.24,2.71,.87,.47),S(x.liner,[-50,E*82,92],[106,E*82,92.7],1.2,1.12,.91,.37),S(x.edge,[-50,E*77.2,89.6],[105,E*77.2,90.3],.59,.38,1,.48),x}})}}var un=Math.PI/180,{sin:ze,cos:Fn,abs:Nn,min:Yo,max:ES,exp:Su,PI:Ns}=Math,Ht=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],Oe=(n,t)=>Ht(n,t,-1),fn=(n,t)=>n.map(e=>e*t),Ds=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Zo=n=>Math.hypot(...n),Yi=n=>{let t=Zo(n)||1;return[n[0]/t,n[1]/t,n[2]/t]},Nr=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],je=(n,t,e)=>{let i=ot((e-n)/(t-n));return i*i*(3-2*i)},Ls=[1,0,0],Jo=[0,1,0],vc=[0,0,1],Q_=[Ls,Jo,vc],nm=new O(-.35,1.23,.08);function tM(n){let t=Yi(n);if(Math.hypot(t[0],t[1])<1e-4)return[t,Jo,[-Math.sign(t[2]),0,0]];let e=Yi(Nr(vc,t));return[t,e,Nr(t,e)]}var em=n=>[[Fn(n*un),0,ze(n*un)],Jo,[-ze(n*un),0,Fn(n*un)]],eM=(n,t,e)=>ot(.2+.8*je(25,86,n)*je(58,98,e)+.42*je(84,92,e)*je(66,80,Nn(t))),Us=class{constructor(t=[0,0,0]){this.at=t,this.p=[],this.n=[],this.uv=[],this.i=[]}v(t,e,i=0,s=0){return this.p.push(t),this.n.push(e),this.uv.push(i,s),this.p.length-1}tri(t,e,i){let s=Nr(Oe(this.p[e],this.p[t]),Oe(this.p[i],this.p[t]));Ds(s,this.n[t])>0?this.i.push(t,i,e):this.i.push(t,e,i)}quad(t,e,i,s,r){let o=Yi(Nr(Oe(s,t),Oe(e,t)));Ds(o,r)<0&&(o=fn(o,-1));let a=Zo(Oe(e,t))*.12,l=Zo(Oe(s,t))*.12,c=this.v(t,o,0,0);this.v(e,o,a,0),this.v(i,o,a,l),this.v(s,o,0,l),this.tri(c,c+1,c+2),this.tri(c,c+2,c+3)}box(t,e,i=Q_){let s=i.map((r,o)=>fn(r,e[o]*.5));for(let r=0;r<3;r++)for(let o of[-1,1]){let a=fn(s[r],o),l=s[(r+1)%3],c=s[(r+2)%3],h=Ht(t,a);this.quad(Oe(Oe(h,l),c),Oe(Ht(h,l),c),Ht(Ht(h,l),c),Ht(Oe(h,l),c),a)}}line(t,e,i,s=0){this.box(fn(Ht(t,e),.5),[Zo(Oe(t,e))+i*.12,i,s||i],tM(Oe(e,t)))}dial(t,e,i,s=48){let r=Ht(t,[0,0,e]);for(let o=1;o<=s;o++){let a=2*Ns*o/s,l=Ht(t,[0,ze(a)*e,Fn(a)*e]);this.line(r,l,i),r=l}}number(t,e,i){let s=[63,6,91,79,102,109,125,7,127,111][e%10],r=.23*i;for(let o=0;o<7;o++)if(s&1<<o){let a=o===0||o===3||o===6,l=a?0:(o===1||o===2?1:-1)*r,c=o===0?2*r:o===3?-2*r:o===6?0:o===1||o===5?r:-r;this.box(Ht(t,[0,l,c]),[.046,a?r*1.76:r*.37,a?r*.37:r*1.74])}}mold(t,e,i,s=!1){let r=s?Ls:Jo,o=s?Jo:vc,a=s?vc:[-1,0,0],l=Nn(Ds(e,r))*.5,c=Nn(Ds(e,o))*.5,h=Nn(Ds(e,a))*.5,u=Yo(i,l,c),f=Yo(u*.59,h*.75,.61),d=this.v(Ht(t,a,h),a,l*.12,c*.12);for(let m=0;m<32;m++){let x=m>>3,g=(x+m%8/7)*Ns*.5,p=Ht(fn(r,Fn(g)),o,ze(g)),b=Ht(fn(r,x===0||x===3?l-u:u-l),o,x<2?c-u:u-c);for(let v=0;v<=4;v++){let y=v?(v-1)*Ns/6:0,S=Ht(Ht(b,p,u-f+f*Fn(y)),a,v?h-f+f*ze(y):-h);this.v(Ht(t,S),Ht(fn(p,Fn(y)),a,ze(y)),(l+Ds(S,r))*.12,(c+Ds(S,o))*.12)}}for(let m=0;m<32;m++){let x=d+1+m*5,g=d+1+(m+1)%32*5;this.tri(d,x+4,g+4);for(let p=0;p<4;p++)this.tri(x+p,g+p,g+p+1),this.tri(x+p,g+p+1,x+p+1)}}grid(t,e,i,s=!1){for(let r=0;r<e-1;r++)for(let o=0;o<i-(s?0:1);o++){let a=t+r*i+o,l=t+r*i+(o+1)%i;this.tri(a,l,l+i),this.tri(a,l+i,a+i)}}mesh(t,e=eM){let i=new ve,s=this.p.length,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s),l=this.at;return this.p.forEach((c,h)=>{r.set([c[1]*.01,c[2]*.01,-c[0]*.01],h*3);let u=this.n[h];o.set([u[1],u[2],-u[0]],h*3),a[h]=e(c[0]+l[0],c[1]+l[1],c[2]+l[2])}),i.setAttribute("position",new Kt(r,3)),i.setAttribute("normal",new Kt(o,3)),i.setAttribute("uv",new oe(this.uv,2)),i.setAttribute("shade",new Kt(a,1)),i.setIndex(this.i),new Yt(i,t)}};function nM(){let t=Array.from({length:24},()=>[]),e=[],i=717,s=()=>(i=Math.imul(i,196314165)+907633515|0,(i>>>9)/8388608);for(let o of t)for(let a=0;a<16;a++)o.push([s(),s()]);for(let o=0;o<128;o++)for(let a=0;a<128;a++){let l=a*16/128,c=o*24/128,h=10,u=10;for(let f=(c|0)-1;f<=(c|0)+1;f++)for(let d=(l|0)-1;d<=(l|0)+1;d++){let m=t[(f+24)%24][(d+16)%16],x=(m[0]+d-l)**2+(m[1]+f-c)**2;x<h?(u=h,h=x):x<u&&(u=x)}e.push(je(0,.24,u-h)*.68+s()*.32)}let r=(o,a)=>e[(128+a)%128*128+(128+o)%128];return[0,1].map(o=>{let a=new Uint8Array(65536);for(let c=0;c<128;c++)for(let h=0;h<128;h++){let u=(c*128+h)*4,f=163+73*r(h,c);a.set(o?[126+39*(r(h-1,c)-r(h+1,c)),126+38*(r(h,c-1)-r(h,c+1)),255,255]:[f,f,f,255],u)}let l=new Oi(a,128,128);return l.wrapS=l.wrapT=jn,l.magFilter=vn,l.minFilter=Pn,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l})}function im(n){let t=new Te;t.visible=!1,n.scene.add(t);let e=(L,G,B=0,V=0,Z=null)=>Ve([new ne().setRGB(...L),G,B,V],Z,"CABIN"),[i,s]=nM(),r={black:e([.037,.039,.045],.62,.016,0,i),thread:e([.31,.23,.164],.64),trim:e([.32,.35,.37],.33,.71),ink:e([.79,.87,.74],.41,0,1.15),rubber:e([.008,.011,.014],.56),steel:e([.084,.093,.104],.39,.27),red:e([.78,.038,.012],.45,0,1.2),ice:e([.35,.83,.92],.36,0,1.6),needle:e([1,.072,.011],.42,0,2),enamel:e([.39,.034,.015],.35,.15),body:e([.473,.468,.423],.23,.37),liner:e([.038,.042,.044],.71),edge:e([.245,.27,.29],.25,.78),cap:e([.473,.468,.423],.24,.37)};r.black.uniforms.detail.value=s,r.black.uniforms.reliefWeight.value=.5;let o=(L,G=t)=>{let B=new Te;return B.position.set(L[1]*.01,L[2]*.01,-L[0]*.01),G.add(B),B},a=(L,G)=>{for(let[B,V]of Object.entries(G))V.i.length&&L.add(V.mesh(r[B]))},l=L=>new Proxy({},{get:(G,B)=>G[B]||(G[B]=new Us(L))}),c=o([46,-35,91]),h=l([46,-35,91]);{let L=h.black,G=L.p.length;for(let B=0;B<=112;B++){let V=B*2*Ns/112,Z=[0,ze(V),Fn(V)],st=[0,Z[2],-Z[1]],tt=1.76+.37*Su(-(((Z[2]-.51)*6)**2));for(let Et=0;Et<=16;Et++){let I=Et*2*Ns/16,w=Ht(fn(Z,Fn(I)),Ls,ze(I));L.v(Ht(fn(Z,18),w,tt),w,V*2.2,I*.204)}if(B===112)break;let yt=Ht(fn(Z,18-tt*.43),Ls,-tt*.904);h.thread.line(Ht(Ht(yt,st,-.32),Z,-.12),Ht(Ht(yt,st,.35),Z,.11),.094),B%28===14&&h.trim.line(Ht(fn(Z,16.06),Ls,-1.86),Ht(fn(Z,8),Ls,-1.86),.41)}L.grid(G,113,17),h.trim.dial([-2.62,0,0],5.88,.21),L.mold([0,0,0],[5,15,15],7.5);for(let B of[-1.68,1.68,Ns])L.box([0,11*ze(B),11*Fn(B)],[3,4,14],[Ls,[0,Fn(B),-ze(B)],[0,ze(B),Fn(B)]]);h.trim.box([-2.7,0,0],[.4,5,1]),a(c,h)}let{black:u,thread:f,trim:d,ink:m,rubber:x,steel:g,red:p,ice:b,body:v,liner:y,edge:S,cap:E}=T(l());function T(L){return Object.fromEntries(["black","thread","trim","ink","rubber","steel","red","ice","body","liner","edge","cap"].map(G=>[G,L[G]]))}let C=[[89,32],[71,45],[64,55],[61,64],[59,75],[57,83],[55.7,88],[55.1,91],[55,93],[55.3,95],[56.4,96.7],[58.2,97.8],[61,98.3],[67,98.6],[76,98.1],[89,95.5],[100,92],[108,88],[110,48]],_=C.length,M=(L,G)=>{let[B,V]=C[ot(G,0,_-1)],Z=(L/81)**2,st=je(85,98,V)*(1-je(64,94,B)),tt=(10-.009*(L+35)**2)*(1-je(13,21,Nn(L+35))),yt=2.7*(1-je(10,20,Nn(L)));return[B-3.7*Z-st*(.12*tt+yt),L,V+st*(tt+yt)-1.5*Z]};for(let L=0;L<=164;L++){let G=L-82,B=0;for(let V=0;V<_;V++){let Z=M(G,V),st=Yi(Oe(M(G+.1,V),M(G-.1,V))),tt=Ht(V?Yi(Oe(Z,M(G,V-1))):[0,0,0],V<_-1?Yi(Oe(M(G,V+1),Z)):[0,0,0]);B+=V?Zo(Oe(Z,M(G,V-1))):0,u.v(Z,Yi(Nr(tt,st)),G*.12,B*.12)}if(L===164)break;for(let V of[10,11])f.line(Ht(M(G,V),[-.052,0,.056]),Ht(M(G+.66,V),[-.052,0,.056]),.079);d.line(M(G,6),M(G+1,6),.58,.34),x.line(M(G,5),M(G+1,5),.24)}u.n[80*_+8][0]>0&&(u.n=u.n.map(G=>fn(G,-1))),u.grid(0,165,_),x.mold([56,-35,97.6],[7,37,17.7],7.8),g.mold([52.6,-35,97.6],[1.1,35.7,16.4],7.1),x.mold([52.1,-35,97.6],[.55,35,15.9],6.9);let R=L=>[0,ze(L*un),Fn(L*un)],P=[];for(let L=0;L<3;L++){let G=L===1,B=G?6.36:4.72,V=[51.2,-35+(L-1)*11.5,G?98:97.3];d.mold(Ht(V,[.3,0,0]),[.8,B*2,B*2],B),x.mold(Ht(V,[.05,0,0]),[.59,B*2-.45,B*2-.45],B);let Z=Ht(V,[-.34,0,0]),st=G?50:L?8:32;for(let tt=0;tt<=st;tt++){let yt=R(-130+260*tt/st),Et=tt%(G?5:4)===0,I=!L&&tt>=26||L===2&&tt<2?p:m;if(I.line(Ht(Z,yt,B-.55),Ht(Z,yt,B-(Et?1.42:.93)),Et?.143:.074,.065),G&&tt%10===0){let w=Ht(Z,yt,B-2.26);tt&&m.number(Ht(w,[0,tt===50?-.61:-.31,0]),tt===50?1:tt/5,1.05),tt===50&&m.number(w,0,1.05),m.number(Ht(w,[0,tt===50?.61:tt?.31:0,0]),0,1.05)}else!L&&Et&&I.number(Ht(Z,yt,B-2.08),tt/4,.83)}if(d.mold(Ht(V,[-.7,0,0]),[.52,1.22,1.22],.61),x.mold(Ht(V,[-.98,0,0]),[.22,.86,.86],.43),L<2){let tt=Ht(V,[-.56,0,0]),yt=o(tt),Et=new Us(tt);Et.quad([0,-.16,-.95],[0,.16,-.95],[0,.057,B-.72],[0,-.057,B-.72],[-1,0,0]),yt.add(Et.mesh(r.needle)),P.push(yt)}else{p.line(Z,Ht(Z,R(55),3.87),.16);for(let tt of[-1,1]){let yt=Ht(Z,[0,tt*2.12,-1.8]);m.line(Ht(yt,[0,-.28,-.47]),Ht(yt,[0,-.28,.47]),.095);for(let Et of[-.47,0,.47])(tt<0||Et>=0)&&m.line(Ht(yt,[0,-.28,Et]),Ht(yt,[0,.28,Et]),.095)}}}g.mold([50.86,-35,94.55],[.35,5.4,1.53],.3);for(let L=0;L<6;L++)b.number([50.6,-36.75+.7*L,94.55],L===4?1:L===5?7:0,.89);for(let L of[-66,-8,8,66]){let G=Nn(L)>30,B=G?51.7:51.4,V=G?91.8:96.75;g.mold([B+2,L,V],[6,13.28,6.55],2.1),x.mold([B-.82,L,V],[.9,12.6,5.9],1.76);for(let Z=-2;Z<=2;Z++)g.mold([B-1.27,L,V+Z],[.82,11.83-.36*Z*Z,.32],.16);d.mold([B-1.93,L,V],[.76,2.8,.95],.28),x.line([B-2.34,L-1.02,V],[B-2.34,L+1.02,V],.13)}p.mold([50,0,96.75],[1.8,2.37,3.6],.67),m.line([49,0,97.46],[49,-.66,96.16],.1),m.line([49,0,97.46],[49,.66,96.16],.1),m.line([49,-.66,96.16],[49,.66,96.16],.1),u.mold([59,38,75.6],[8,40,20],4.1),x.mold([55,38,81.2],[1.16,10.2,3.6],1.4),d.mold([54.4,38,82.1],[.94,8.9,1.26],.61),u.mold([55,0,78],[16,31,42],6.9),g.mold([48,0,82.8],[3.3,28.7,21.5],3.2),x.mold([46.5,0,82.8],[1.14,27.7,20.6],2.84),g.mold([45.7,0,89.3],[.7,16.2,4.8],.82),x.mold([45.36,0,89.3],[.46,15.64,4.32],.72);for(let L=0;L<4;L++)b.number([45,-5.78+1.82*L+(L===3?.47:0),89.3],L===3?7:L===1?0:1,2.54);b.box([45,-1.02,88.26],[.12,.25,.25]);for(let L=0;L<9;L++){let G=.39+1.52*ze(L*.81)**2;b.box([45,2.76+.43*L,88.37+G*.5],[.082,.22,G])}for(let L=0;L<6;L++){let G=-9.5+3.8*L;g.mold([45.55,G,84.83],[1.18,3.56,1.92],.53),m.number([44.86,G,84.83],L+1,.89)}for(let L=0;L<5;L++){let G=L<3,B=G?(L-1)*8.55:L===3?-10.57:10.57,V=G?78.26:89.14,Z=G?2.86:1.83;d.mold([45.36,B,V],[1.81,2*Z,2*Z],Z),g.mold([44.38,B,V],[2,2*Z-.51,2*Z-.51],Z),x.mold([43.61,B,V],[.96,2*Z-.9,2*Z-.9],Z);let st=R(L*72-96);if(m.line(Ht([43,B,V],st,Z-.53),Ht([43,B,V],st,Z-1.27),.19),G)for(let tt=-6;tt<=6;tt++){let yt=R(19*tt);(L===2?tt>0?p:b:m).line(Ht([45.82,B,V],yt,3.21),Ht([45.82,B,V],yt,3.61),.146)}}d.line([49,-21,84],[58,-27,84],2.2),d.dial([50,-20,84],1.78,.36,24),u.box([-12,0,29],[235,171,6]),u.box([-117,0,64],[9,171,79]),u.mold([-14,0,43],[148,26,24],6,!0),u.mold([14,0,52],[76,25,19],7.2,!0),g.mold([22,0,61.3],[32,19,1.9],5,!0),d.mold([22,0,62.2],[26,13,.83],4.3,!0),x.mold([22,0,62.66],[25,12,.6],4,!0),g.mold([22,-1.46,63],[20,2.67,.38],1.32,!0);for(let L=0;L<4;L++)(L===3?b:m).box([29-4.35*L,3.38,63.12],[1.1,.66,.13]);d.line([17,-1.46,63],[15,-1.46,73.2],1.68),d.mold([15,-1.46,73],[6,5.28,5.34],2.56),u.mold([14.6,-1.46,74],[6.87,5.62,5.54],2.75,!0),f.line([11.52,-1.46,75.81],[17.68,-1.46,75.81],.125),g.mold([-1,0,61.55],[10,10,1.11],5,!0),x.mold([-1,0,62.1],[8.97,8.97,.29],4.48,!0);for(let L of[-1,1]){u.box([-14,43*L,47],[62,54,14],em(6)),u.box([-43,43*L,81],[13,55,72],em(10));for(let G of[-1,1])u.box([-14,43*L+G*22,54],[61,9,10]),f.line([-41,43*L+G*19,59.2],[14,43*L+G*19,59.2],.22)}u.line([-47,-72,138],[-47,-81,83],9),u.box([21,84,65],[170,10,52]),d.box([28,82,91],[153,2,.8]),x.line([101,21,96],[107,59,97],1.9,1.1),x.line([102,14,97],[104,67,97],1.1,1.2),u.box([8,0,149],[88,151,8]),x.box([48,0,140],[3,2,13]);let N=[95,-84,0],z=o(N),U=l(N);U.black.box([-75,0,65],[166,9,52]),U.black.line([-139,2,91],[-136,14,143],6),U.black.line([-136,14,143],[-70,15,144],5),U.black.box([-77,8,73],[49,7,6]),U.trim.line([-150,5,91],[4,5,91],1.4),U.trim.line([-86,11,73],[-62,11,80],1.45),U.trim.box([-51,7,83],[15,1.1,1.8]);let F=new We(16,8);F.texture.generateMipmaps=!1;let Y=Ve([new ne().setRGB(.72,.8,.84),.1,0,0],F.texture,"CABIN");Y.defines.MIRROR=1,tm(({part:L,at:G,side:B})=>{let V=B<0,Z=V?z:t,st=V?N:[0,0,0];for(let[tt,yt]of Object.entries(L(Et=>new Us(Et),st)))yt.i.length&&Z.add(yt.mesh(tt==="glass"?Y:r[tt]))}),Ur(y,[107,80,89],[19,68,150],5.72,4.16,.68,1.09),Ur(y,[107,-80,89],[19,-68,150],5.72,4.16,.68,1.09);for(let L of[-1,1])Ur(x,[105,L*77,91],[21,L*66,149],2,1.83,.79,.7),Ur(x,[102,L*82,89],[16,L*70,149],1.31,1.96,.71,1.2);a(t,{black:u,thread:f,trim:d,ink:m,rubber:x,steel:g,red:p,ice:b,liner:y,edge:S,cap:E}),a(z,U);let W=new Us;{let[L,G,B,V]=[7.77,3.56,44.43,88.62],Z=W.v([B,-L,V+G],[-1,0,0],1,1);W.v([B,L,V+G],[-1,0,0],0,1),W.v([B,L,V-G],[-1,0,0],0,0),W.v([B,-L,V-G],[-1,0,0],1,0),W.tri(Z,Z+1,Z+2),W.tri(Z,Z+2,Z+3)}let it=W.mesh(Y);it.visible=!1,t.add(it);let rt=o([48,-20,84]),ct=l([48,-20,84]);ct.trim.box([1,0,0],[5,.62,1.3]),ct.trim.dial([-2.4,0,-2.7],1.34,.23,22),ct.trim.line([-2.4,0,-3.8],[-2.4,0,-5.6],.24),ct.trim.number([-2.9,-.57,-7.5],1,1.8),ct.trim.number([-2.9,.57,-7.5],7,1.8),ct.black.box([-2.4,0,0],[3.8,3.3,3.7]),ct.enamel.box([-2.4,0,-7.5],[.84,3,5.4]),a(rt,ct);let Rt=o([-12,-70,123]),xt=l([-12,-70,123]);xt.black.box([0,0,-41],[.48,4.63,82]),xt.trim.box([0,0,-81],[.93,5.15,3.6]),a(Rt,xt);let Ft=null,zt=-1;function $(L){zt=L,Ft&&(t.remove(Ft),Ft.geometry.dispose());let G=new Us,B=(V,Z)=>{let st=100+V*128,tt=je(0,.82,V)*Su(-(((Z+.19)*1.49)**2)),yt=Su(-(((Nn(Z)-.73)*18)**2)),Et=L*tt*(11+5*ze(21*V+Z*4)+6*Nn(ze(18*Z-8*V)));return[st-L*V*V*(9+6*ze(Z*7)),Z*(82-5*V*V),88-9*V+3*yt-3*Z*Z+Et]};for(let V=0;V<=14;V++)for(let Z=0;Z<=56;Z++){let st=V/14,tt=Z/28-1,yt=B(st,tt),Et=Nr(Oe(B(st+.01,tt),yt),Oe(B(st,tt+.01),yt));G.v(yt,Yi(Et[2]<0?fn(Et,-1):Et))}G.grid(0,15,57),Ft=G.mesh(r.body,()=>1),t.add(Ft)}$(0);let nt=new Le(69.6,512/240,.1,400);t.add(nt),nt.position.set(0,1.3,2.31),nt.rotation.set(-7*un,Ns,0,"YXZ");let pt=new O(0,-1,0),wt=new O,_t=-1,kt=0,$t=!1,D=0;return{root:t,wheel:c,get clock(){return _t},update(L){if(t.visible=L.driving,!L.driving){$t=!1,_t=-1;return}$t||($t=!0,_t=L.time,kt=0,D=0);let G=L.time-_t,B=Yo(100,Nn(L.speed)*2.23694);t.position.copy(L.p),t.rotation.y=-L.heading,t.updateMatrixWorld(),D=L.steer*64*un,c.rotation.set(-14*un,0,-D,"XYZ");let V=je(0,.27,G)*(1-je(.63,1.04,G)),Z=je(1,1.28,G)*(1-je(1.33,1.56,G));z.rotation.y=-64*V*un;let st=Yo(Nn(L.speed)*.3,6)*ze(L.time*7)*un;rt.rotation.set(st,0,-33*Z*un-st);let tt=je(1.18,1.61,G)*(.79+B*.026+B%16*.128+.035*ze(L.time*4));P[1].rotation.z=(130-B*2.6)*un,P[0].rotation.z=(130-tt*32.5)*un;let yt=je(.7,1.2,G);wt.set(60*yt,-70+10*yt,-23*yt).multiplyScalar(.01),Rt.scale.y=wt.length()/.82,Rt.quaternion.setFromUnitVectors(pt,wt.normalize());let Et=Yo(3,L.hits)/3;Nn(Et-zt)>.001&&$(Et),it.visible=L.speed<-.1},reflect(L){if(!t.visible||L.clock<kt&&L.clock>kt-1)return;kt=L.clock+[.4,.2,.13][L.tier];let[G,B]=[[256,120],[384,180],[640,300]][L.tier];F.setSize(G,B);let V=L.cam.visible;t.visible=L.cam.visible=!1;try{L.gpu.setRenderTarget(F),L.gpu.clear(),L.gpu.render(L.scene,nt)}finally{t.visible=!0,L.cam.visible=V,L.gpu.setRenderTarget(null)}}}}function Ko(n,t){let e=new xi({color:n,...t});return e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},e}var iM=new ln,sm=new Ye;function Si(n,t,e,i,s,r,o,a){let l=new Yt(iM,a.isMaterial?a:Ko(a));return l.scale.set(s,r,o),l.position.set(t,e,i),n.add(l),l}function Ti(n,t,e,i){let s=new Te;return s.position.set(t,e,i),n.add(s),s}function Fr(n,t,e,i,s,r,o,a="#60120f",l=84){let c=document.createElement("canvas");c.width=512,c.height=144;let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,512,144),h.strokeStyle="#ffffea",h.lineWidth=6,h.strokeRect(6,6,500,132),h.fillStyle="#ffffea",h.font="bold "+l+"px Arial",h.textAlign="center",h.textBaseline="middle",h.fillText(t,256,77,458);let u=new yn(c);u.colorSpace=Be;let f=new Yt(sm,Ko("white",{map:u,side:Ze}));return f.position.set(e,i,s),f.scale.set(r,o,1),n.add(f),f}function $o(n,t,e){let i=document.createElement("canvas");i.width=i.height=96;let s=i.getContext("2d"),r=s.createRadialGradient(48,48,4,48,48,47);r.addColorStop(0,"#010406ce"),r.addColorStop(1,"#00000000"),s.fillStyle=r,s.fillRect(0,0,96,96);let o=new Yt(sm,Ko("white",{map:new yn(i),transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI*.5,o.scale.set(t,e,1),o.position.y=.044,o.userData.blob=!0,n.add(o),o}function rm(n){let t=n.scene,e=Kp(n,{group:Ti,block:Si,shadow:$o}),i=$p(n,{group:Ti}),s=Ti(t,0,1.06,-58.5);Si(s,0,-.55,0,.54,1.1,.54,3685947),Si(s,0,.18,0,.36,.36,.12,15262156),Fr(s,"17",0,.22,.064,.28,.14,"#173032");let r=Ti(t,-4.25,24,-101.62);Si(r,0,1.51,0,2.48,3.02,.16,674423);for(let v of[-1.24,0,1.24])Si(r,v,1.51,.085,.069,3.06,.09,7987711);Si(r,0,1.12,.16,2.2,.085,.07,13026209),Fr(r,"EXIT",0,3.18,.17,1.24,.4,"#0b6282");for(let v=0;v<4;v++){let y=Ti(t,v%2?4.25:-4.25,v*6,-38-16*v);for(let S of[-1.24,1.24])Si(y,S,.55,.05,.11,1.1,.12,6478591);for(let S=0;S<12;S++)Si(y,0,.174+.5*S,.015-S,2.32,.042,.049,4439512);Fr(y,v===3?"\u2190  EXIT":"LEVEL 0"+(v+1),0,7.8,-14.98,2.2,.62,"#0b6282"),y.visible=!1,y.name="flight"+v}let o=Ti(t,0,0,-.08);Si(o,0,1.6,0,3.2,3.21,.14,2962996),Fr(o,"CLOSED",0,1.75,-.08,1.4,.44).rotation.y=Math.PI;let a=Ti(t,0,0,0),l=[],c=new fs(1,1,8),h=new Yt(new us(1,48),Ko(2431763,{transparent:!0,opacity:.8}));h.rotation.x=-Math.PI/2,h.position.y=.048,h.scale.set(2.65,2.08,1),a.add(h);for(let v=0;v<34;v++){let y=v*2.4,S=Math.sqrt(v/34)*2.3,E=new Yt(c,Ko(v%3?16536593:16763714,{transparent:!0,opacity:.74,blending:To,depthWrite:!1}));E.position.set(Math.cos(y)*S,0,Math.sin(y)*S),a.add(E),l.push(E)}let u=$o(t,1,1);for(let[v,y]of Object.entries(n.actors))+v>2374&&(y.userData.shadow=$o(y,1.2,.93));$o(n.actors[2374],2.65,5.2);let f=n.cabin=im(n),d=$o(t,1,1),m=new ti(d.geometry,d.material,Rr.length);t.remove(d),Rr.forEach(([v,y],S)=>m.setMatrixAt(S,new Jt().compose(J(v,.042,y),d.quaternion,J(2.65,5.2,1)))),m.userData.blob=!0,t.add(m);let x=Ti(t,0,0,0);x.visible=!1;let g=[];for(let v=0;v<4;v++)for(let y=-4;y<=4;y++){let S=17+(v-2)*100+y+3,E=Ti(x,4+y*8,0,26+v*17),T=Fr(E,String(S),0,2.78,-.44,1.16,.43,S<0?"#1a4653":"#681512");T.rotation.y=Math.PI,Fr(E,String(S),0,2.78,.44,1.16,.43,S<0?"#1a4653":"#681512"),g.push({p:E.position,n:S})}let p=Array.from({length:4},(v,y)=>t.getObjectByName("flight"+y)),b=0;return{stations:g,update(v){let y=v.state==="lot"||v.state==="free";x.visible=y,m.visible=v.stage<4,f.update(v),n.hands(v),i.visible=!v.light&&v.stage<3,e(v),s.visible=v.state==="hall";for(let C=0;C<4;C++)p[C].visible=v.stage>=3+C;r.visible=v.stage===6,o.visible=v.stage>0&&!y;let S=1-Math.exp(-11*ot(v.time-b,0,.2));b=v.time;let E=!o.visible&&(gt(v.p,J())<4||v.people.some(C=>C.o.visible&&gt(C.o.position,J())<2.5))?1.36:0;for(let C=0;C<2;C++){let _=n.actors[1506+C];_.position.x+=((C?1:-1)*(.75+E)-_.position.x)*S}let T=n.actors[2374];T.visible=!v.driving,T.position.copy(v.car),T.rotation.y=-v.heading,u.visible=!0,u.scale.set(v.size*1.12,v.size*.82,1),u.position.copy(v.b),u.position.y+=.046,a.visible=!!v.fuel,v.fuel&&a.position.copy(v.fuel);for(let C=0;C<l.length;C++){let _=l[C];_.visible=v.burning>0;let M=(1.12+.7*Math.sin(v.time*9+C))*ot(v.burning,0,1);_.position.y=M*.5,_.scale.set(.41,M,.41),_.rotation.z=.25*Math.sin(v.time*7+C)}}}}var Zi=n=>(n=ot(n),n*n*(3-2*n)),Tu=n=>Math.atan2(n.x,-n.z),om=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),yc=class{constructor(){this.at=-100,this.from=0,this.peak=0,this.pending=-1,this.heard=0,this.echo=1/0,this.heat=0,this.until=-1,this.terror=!1,this.pursuing=!1,this.bite=!1,this.lean=0,this.stride=0,this.back=[],this.run=J(),this.foot=0,this.repel=-10,this.spills=0}height(t){let e=t-this.at,i=Zi(e/(this.terror?.78:.24)),s=4.5+.18*Math.max(0,this.heat-1);return Math.max(0,this.from+(this.peak-this.from)*i-Math.max(0,e-s)*1.4)}hit(t){this.from=(t.level-1)*2,this.peak=Math.min(24,Math.max(this.from,t.time-this.at<4.5?this.peak:this.height(t.time))+1),this.at=t.time,this.pending=Math.min(23,Math.floor(this.peak+.001)-1),t.idle=Math.max(t.idle,t.time+8),this.pending>=6&&(this.pending===6||Math.random()<.38)&&(this.echo=t.time+.196+Math.random()*.1)}level(t,e){let i=this.bite&&e<this.until?2.64*Zi((e-this.at-.39)/.68):0;return Math.min(12,Math.max(t,1+this.height(e)*.5+i))}react(t,e,i,s=Math.random(),r=Math.random()){this.heat=t.time-i<12?this.heat+1:1,this.peak<this.heat&&(this.peak=this.heat,this.pending=this.heat-1);let o=e.x*Math.sin(t.ang)-e.z*Math.cos(t.ang)>.22,a=Math.max(this.heat/12,this.peak/22);this.terror=this.heat>=12||this.peak>=22,this.pursuing=!this.terror&&a>=.33&&s<(.12+.67*a)*(o?.63:1),this.bite=this.pursuing&&r<.18+.68*a,this.until=t.time+(this.pursuing?4+.15*(t.level-1):1.65+Math.random()*.65),this.push=e.clone().multiplyScalar((o?.62:.32)*(1-.04*(t.level-1))),this.turnAt=0,this.foot=0,t.stun=t.catch=0,(this.pursuing||this.terror)&&t.fx("shudder",.8,.86-.016*t.level,t.b.clone()),this.terror&&(this.peak=24,this.pending=23,this.until=-1,this.back.length=0,t.hunt(!0))}clear(t,e,i){return i<-.3&&i>-65&&Math.abs(e)<31&&!t.w.blocked(e,i,.32)}room(t,e,i){for(let s=.2;s<i;s+=.2)if(!this.clear(t,t.b.x+s*e.x,t.b.z+s*e.z))return s-.2;return this.clear(t,t.b.x+i*e.x,t.b.z+i*e.z)?i:Math.max(0,i-.2)}wander(t,e,i){if(t.catch=0,this.lean*=Math.exp(-i*12),this.stride*=Math.exp(-i*9),t.stun>0)return;if(this.back.length){let a=gt(t.b,e);for(this.room(t,e.clone().sub(t.b).normalize(),a)>=a&&(this.back.length=0);this.back.length&&gt(this.back.at(-1),t.b)<.12;)this.back.pop();this.back.length&&(e=this.back.at(-1))}let s=e.clone().sub(t.b),r=Math.min(i*1.46,s.length());s.normalize(),t.b.addScaledVector(s,r),t.pace+=r*3.85,this.stride+=ot(i*9)*.64*ot(r/(i*1.46||1));let o=gt(t.b,t.p)<4.9||r<.002?t.p.clone().sub(t.b):s;t.ang+=om(t.ang,Tu(o))*ot(i*4)}tick(t,e,i){if(t.time>=this.until||t.driving){this.wander(t,i,e);return}let s=t.time-this.at,r=t.p.clone().sub(t.b),o=r.length();r.normalize();let a=Zi((s-.2)/.25)*Zi((this.until-t.time)/.65);if(this.pursuing)this.run.copy(r);else if(t.time>=this.turnAt){let d=this.turnAt?this.run.clone().sub(r).normalize():r.clone().negate(),m=-1/0;for(let x=0;x<16;x++){let g=Tu(d)+x*Math.PI/8,p=J(Math.sin(g),0,-Math.cos(g)),b=this.room(t,p,5.45)+p.dot(d)*1.7-p.dot(r)*.86;b>m&&(m=b,this.run.copy(p))}this.turnAt=t.time+.47}let l=t.stun>0?0:this.pursuing?Math.min(Math.max(0,o-1.12),e*a*(3.35+.173*(t.level-1))):5.1*a*e,c=this.push.clone().multiplyScalar(Zi(s/.19)-Zi((s-e)/.19)).addScaledVector(this.run,l),h=t.b.clone();this.clear(t,t.b.x+c.x,t.b.z)&&(t.b.x+=c.x),this.clear(t,t.b.x,t.b.z+c.z)&&(t.b.z+=c.z),(!this.back.length||gt(this.back.at(-1),h)>.32)&&this.back.push(h);let u=gt(h,t.b);t.pace+=u*2.18,this.foot+=u;let f=Zi(s/.15)*(1-Zi((s-.15)/.23));this.lean=.19*f-.13*a,this.stride+=(ot(u/(e*3.8||1))-this.stride)*ot(e*15),this.foot>1.02&&(this.foot-=1.02,t.fx("step"+(Math.random()*4|0),.5,.98-.022*t.level,t.b.clone())),t.ang+=om(t.ang,Tu(s<.15?r:this.run))*(1-Math.exp(-14*e)),this.bite&&s>.84&&o<1.48+.085*t.level&&t.stun<=0&&this.room(t,r,o)>=o?(t.catch||t.fx("snap",.79,.74,t.b.clone()),t.catch+=e,t.dmg=ot(t.catch),t.catch>1.62-.085*(t.level-1)&&(t.spare()||t.seize(-1))):t.catch=0}wreck(t){if(this.spills<2&&t.timer>.32+.49*this.spills){let e=t.w.tip(t.b,t.p,t.timer);e&&(t.fx("crash",.86,.78+.08*this.spills,J(e.x,.7,e.z)),t.jolt=.27),this.spills++}t.timer<1.75&&t.w.topple(t.timer)}speak(t){if(t.kill>=0||t.ended||!t.alive){this.pending=-1,this.echo=1/0;return}if(t.time>=this.echo&&(this.echo=1/0,t.fx("contact1",.32,.94-.032*t.level,t.b.clone())),this.pending<0||t.s.busy)return;let e=this.pending;if(this.pending=-1,!(t.time-this.at>4.5||t.driving||t.b.distanceTo(t.p)>13)){for(let i=0;i<=3;i++)for(let s of[e+i,e-i])if(!(s<0||s>=24||this.heard&1<<s)){this.heard|=1<<s,t.s.line(s<2?27+s:84+s-2,t.level,t.b);return}}}};var Au=Math.PI,Ai=n=>(n=ot(n),n*n*(3-2*n)),am=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Fs=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));function cm(n){Object.assign(n,{vx:0,vz:0,tired:0,winded:-10,fate:null,veil:1,veilRate:1,roll:0,dip:0,zoom:0,tread:0,tramp:0,lastSpeed:0})}function hm(n,t,e,i){let s=e.sprint&&i;return n.tired=s?0:n.tired+t,s?n.stamina=Math.max(0,n.stamina-t/(n.state==="hunt"?22:15)):n.tired>.6&&(n.stamina=Math.min(1,n.stamina+t/(i?8:5))),s&&n.stamina<.22&&n.time-n.winded>1.7&&(n.winded=n.time,n.fx("breath",.34+.3*(.22-n.stamina)/.22,1.12)),s?hn(5.05,6.28,Ai(n.stamina/.25)):3.65}function um(n,t,e,i){let s=e||i?13:17;n.vx=Fs(n.vx,e,s,t),n.vz=Fs(n.vz,i,s,t),Math.hypot(n.vx,n.vz)<.02&&!e&&!i&&(n.vx=n.vz=0)}function fm(n,t,e,i){if(n.foot+=e*2.4,n.foot-n.step<Au)return;n.step+=Au*Math.floor((n.foot-n.step)/Au);let s=n.stair>=0?"stairs":n.p.z>0?"asphalt":"tile";n.s.step?.(s,i?.42:.25,(i?1.08:.95)+(Math.random()-.5)*.09),n.dip=Math.max(n.dip,i?.016:.007)}function dm(n,t){n.tramp+=t;let e=.62+.24*n.size;if(n.tramp<e)return;n.tramp%=e;let i=gt(n.b,n.p),s=ot(1-i/11);n.fx("step"+(Math.random()*4|0),1.15,.68-.03*n.size,n.b.clone()),n.driving||(n.dip=Math.max(n.dip,.03*s*s))}function pm(n,t){n.fate||n.ended||(n.fate={code:t,at:n.time,p:n.p.clone(),b:n.b.clone(),level:n.level},n.vx=n.vz=n.walk=0,n.strikeAt=-2,n.use=null,n.prompt=n.hint="",n.contact=!1,t===-1&&(n.fx("grab",1,.72),n.jolt=.3))}var lm=[.745,.745,.745,.74,.755,.81,.817,.83,.85,.775,.79,.8,.8],sM=n=>{let t=Math.floor(n)-1;return hn(lm[t],lm[t+1],n%1)};function mm(n,t){let e=n.fate,i=n.time-e.at;if(n.dmg=0,n.stun=0,e.code===-2){n.flash=.72*(1-Ai(i/1.1)),n.p.y=e.p.y-1.12*Ai(i/.62),n.roll=.62*Ai(i/.7),n.veil=Ai((i-.45)/.8),i>1.65&&n.end(e.code);return}let s=Ai(i/.42),r=n.size*sM(n.level),o=n.driving?1.22:1.59,a=e.p.clone().sub(e.b);a.y=0,a.length()<.05&&a.set(Math.sin(n.ang),0,-Math.cos(n.ang)),a.normalize();let l=hn(Math.max(gt(e.p,e.b),.4),n.size*.17+.68,s)-.34*Ai((i-.66)/.3);n.p.set(e.b.x+a.x*l,hn(e.p.y,e.b.y+r-o-.02,s),e.b.z+a.z*l),n.ang+=am(n.ang,Math.atan2(a.x,-a.z))*(1-Math.exp(-20*t));let c=Math.atan2(-a.x,a.z);n.yaw+=am(n.yaw,c)*(1-Math.exp(-15*t)),n.pitch=Fs(n.pitch,-.03,12,t),n.roll=.09*Math.sin(i*9)*s,n.bite=Ai((i-.34)/.4),i>=.86&&i-t<.86&&(n.fx("feast",1),n.jolt=.4);let h=n.size*(n.level>10?.25:.2);e.mouth=J(e.b.x+a.x*h,e.b.y+r,e.b.z+a.z*h),n.veil=Ai((i-.93)/.13),i>2.1&&n.end(e.code)}function gm(n,t=1){let e=n.time,i=ot(e-(n.seen??e),0,.1);n.seen=e;let s=Math.hypot(n.vx,n.vz),r=n.vx*Math.cos(n.yaw)+n.vz*Math.sin(n.yaw);if(n.dip*=Math.exp(-i*9),n.driving){let h=ot((n.speed-n.lastSpeed)/Math.max(i,.001),-24,24);i>0&&(n.lastSpeed=n.speed),n.tread=Fs(n.tread,h*.0011,6,i)}else n.tread=Fs(n.tread,0,8,i),n.lastSpeed=0;n.fate||(n.roll=Fs(n.roll,n.driving?ot(n.steer*n.speed*.0011,-.03,.03):r*.0032,7,i)),n.zoom=Fs(n.zoom,n.fate?-7:n.driving?ot(Math.abs(n.speed)/34)*9:ot((s-3.8)/2.4)*5,5,i);let o=t*n.jolt,a=o*(.6*Math.sin(e*58)+.4*Math.sin(e*91+2)),l=t*n.walk*(n.driving?0:1),c=ot(s/6);return{y:l*(-Math.cos(n.foot*2)*(.011+.013*c))-t*n.dip+t*.0022*Math.sin(e*1.7),x:l*Math.sin(n.foot)*(.007+.011*c),yaw:a*.11,pitch:o*.1*Math.sin(e*67+1)+t*n.tread-t*n.dip*.35,roll:(n.fate?1:t)*n.roll+l*Math.sin(n.foot)*.0022*c+a*.05,zoom:t*n.zoom}}var xm=["light","lit","lighter","apron","slip","lenSaid","snacks","cash","sample","heard","shift","heading","started","laps","driving","hits"];function jo(n){let t={state:n.state,stage:n.stage,road:n.road,terror:n.knocks.terror,yaw:n.yaw};for(let e of xm)t[e]=n[e];for(let e of["p","b","car"])t[e]=n[e].clone();n.saved=t}function vm(n){let t=n.saved;if(n.reset(),!t)return!1;for(let e of xm)n[e]=t[e];if(n.p.copy(t.p),n.car.copy(t.car),n.yaw=t.yaw,n.pitch=0,t.stage>0){let{clerk:e}=n;e&&(e.scripted=e.consumed=!0,e.o.visible=!1),n.sale={path:[],t:99,fold:1,grab:1,focus:J(5.1,0,-5.5),mouth:J(),view:J()}}return t.state==="hunt"?(t.terror&&Object.assign(n.knocks,{terror:!0,heat:12,peak:24,from:22,at:n.time}),n.hunt(t.terror),t.terror&&n.b.copy(t.b)):t.state==="lot"?(n.hits=0,n.speed=0,n.lot(t.road),t.road&&(n.p.copy(t.p),n.yaw=n.heading=t.heading)):(n.driving=!1,n.enter(t.state,t.stage),t.stage>1?n.b.set(0,0,-54):gt(n.b,n.p)<5&&n.b.set(0,0,n.p.z>-14?-19:-12)),n.saved=t,n.dark=t.stage===6?.8:t.stage*.134,n.stun=Math.max(n.stun,2),n.ui(),!0}var zs=Math.PI,rM=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Eu=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z),_c=(n,t,e,i)=>Math.hypot(n.x-t,n.z-e)<i,Cu=(n,t,e)=>{let i=n.distanceTo(t);return n.lerp(t,Math.min(1,e/(i||1))),i},Tn=[J(0,0,0),J(0,0,-24.6),J(5.22,0,-5.5),J(0,0,-58.5),J(-1.8,0,-15.3),Wo],zr=[["Employee of the month","Pump 17 takes your thumbprint instead of a card. Your first shift started twenty-seven years ago."],["Private tasting","When the door clicks shut, someone in the next aisle says you taste just like the original."],["Regular unleaded","The lights die one island at a time. The smell follows you all the way home."],["Roadkill","The hood is folded in two. Under the wiper, a clean receipt for three full tanks."],["No service","The road finally bends. For a few miles you can still hear the store music through the tires."],["Pay at the pump","The printer gives you his name tag. Inside, a little boy in a red cap points at you and waves."],["Exact change","Pump 17 returns your five minutes. This time you keep driving."]],Mc=class{constructor(t,e,i,s){this.w=t,this.s=e,this.props=i,this.finish=s,Xp(t),Dp(t),t.phase=-1,this.motion=1,this.fov=t.cam?.fov,this.widen=0,this.people=Object.entries(t.actors).filter(([r])=>+r>2374).map(([r,o])=>({id:+r,o,home:o.position.clone(),yaw:o.rotation.y})),this.reset()}reset(){this.knocks=new yc,this.w.resetRacks(),this.w.stock?.reset(),Object.assign(this,{time:0,timer:0,state:"arrive",stage:0,dark:.01,dread:0,flash:0,dmg:0,yaw:-.028,pitch:.076,p:J(.55,0,21.6),b:J(0,0,-13),ang:zs,form:1,level:1,size:2,pace:0,walk:0,alive:!0,light:!1,lit:!1,lighter:!1,apron:!1,slip:!1,lenSaid:!1,snacks:0,cash:300,shift:0,line:null,next:0,bump:0,stun:0,stuck:0,car:J(1.8,0,26),heading:0,driving:!1,speed:0,steer:0,laps:0,hits:0,ramTimer:0,driven:0,fuel:null,burning:0,explosion:-1,dead:!1,kill:-1,burnt:!1,catch:0,run:0,foot:0,step:0,trail:[],sample:!1,stair:-1,road:!1,target:null,goal:"",prompt:"",use:null,hint:"",text:"",until:0,sign:Math.random()>.5?1:-1,ended:!1,idle:0,shopWarn:0,fallen:0,landed:!1,stamina:1,jolt:0,heard:!1,shoves:0,look:0,heardCashier:!1,assist:!1,started:!1,flicker:0}),this.w.setPhase(0),Object.assign(this,{strikeAt:-2,reachAt:-2,swingSide:1,contact:!1,lastBlow:-2,combo:0,comboTarget:null}),this.lanes={1:[],[-1]:[]},this.arrival=22,qp(this),this.people.forEach(t=>{Mp(t),Hp(t,this)}),xp(this),cm(this),this.saved=null,this.s.silence(),this.ui()}msg(t,e=3){this.text=t,this.until=this.time+e}fx(t,e=.72,i=1,s=null){this.s.emit(t,e,i,s)}say(t,e=!1,i=null,s=lu(this,t)){let r=t>=13&&t<=34;this.s.line(t,r?this.level:1,i||(r?this.b:t===5?null:s?.o.position)||null,e,s)}phase(t){this.stage=t,this.w.setPhase(t)}enter(t,e=this.stage){this.state=t,this.timer=0,this.phase(e),["sample","pay","hall"].includes(t)&&jo(this)}retry(){return vm(this)}seize(t){pm(this,t)}end(t){this.ended||(this.ended=!0,this.s.silence(),this.finish(t))}handle(t){this.ended||this.fate||(t==="KeyE"&&this.state!=="attack"&&(this.ui(),this.use?(this.reachAt=this.time,this.use()):this.msg(this.goal,1.8)),t==="KeyF"&&(this.light?(this.lit=!this.lit,this.fx("scan",.24,1.5)):this.msg("A pocket light is on the left in aisle 17.")),t==="KeyQ"&&(this.snacks?(this.snacks--,this.stamina=1,this.catch=0,this.stun=Math.max(this.stun,1.6),this.fx("snap"),this.msg("One bite. You catch your breath."),this.stage<2&&this.say(21,!0)):this.msg("Look for snacks on the low shelves.")),t==="Space"&&Sp(this))}ui(){let t=this.p,e=this.timer,i=this.state;this.use=null,this.hint="",this.prompt="",this.target=null;let s=(o,a=null)=>{this.goal=o,this.target=a},r=(o,a)=>{this.prompt=o,this.use=a};if(i==="attack"){s("Stay by the register");return}if(i==="arrive"&&(s("Go inside Bucky\u2019s",Tn[0]),_c(t,4,26,2.7)&&r("Print gas receipt",()=>{this.say(0,!0),this.fx("payment"),this.msg("PUMP 17    /    SEE CASHIER")})),i==="sample"||i==="pay"){let o=i==="pay";s(o?"Pay at the red register":"Try the peppered jerky at the deli",Tn[o?2:1]),o&&t.z<-9.1&&(this.target=J(0,0,-8)),gt(t,Sn)<3.1&&(this.hint="Guests only \xB7 Come back after checkout"),o&&gt(t,Tn[2])<2.55?r("Check out \xB7 $"+(3+this.snacks*2),()=>{this.cash-=3+this.snacks*2,Zp(this)}):!o&&gt(t,Tn[1])<2.65&&r("Try a sample and take a $3 bag",()=>{this.fx("snap"),this.say(3,!0),this.sample=!0,this.enter("pay"),this.msg("PEPPERED JERKY     /     $3.00")})}if(i==="checkout"&&(s("Follow the printed number to the back",J(0,0,-8.8)),this.hint="Optional \xB7 Take the abandoned apron to work a shift",t.x<5.58&&_c(t,4.89,-5.07,2.15)&&r("Put on the apron",()=>{this.apron=!0,this.enter("shift"),this.fx("cart"),this.say(19,!0),this.next=2,this.msg("Ring up three customers or walk away.")}),t.x>5.58&&gt(t,Tn[2])<3.4?this.hint="Optional shift \xB7 The apron is on the cashier\u2019s side":e>1&&gt(t,Tn[2])<2.32&&(this.hint="Optional shift \xB7 Walk away to follow the receipt")),i==="shift"){let o=this.line?.[this.shift],a=o&&(o.fall||o.stumble||!_c(o.o.position,7,-5.52,.56));s("Cover the register \xB7 "+this.shift+" of 3",Tn[2]),this.slip?(s("Take the closing slip to the printer in back",J(0,0,-8.8)),this.hint="Keep the apron on. Staff get one warning."):!o&&this.shift<3?this.hint="No customers left \xB7 Walk away to continue":a?this.hint="Waiting for the next customer \xB7 Walk away to leave":gt(t,Tn[2])<2.8&&e>this.next?r(this.shift===3?"Take your pay and the closing slip":"Scan the next purchase",()=>{if(this.shift>=3){this.slip=!0,this.cash+=17,this.fx("payment"),this.msg("$17.00     /     LAST ONE OUT CLOSES PUMP 17",5);return}this.say(Es(this,o,"pay")??38+this.shift,!0,o.o.position,o),this.fx("scan"),this.shift++,this.next=e+3.3,this.msg(this.shift===3?"The register prints one more slip.":"Payment accepted.")}):this.hint="Walk away to leave the shift"}if(i==="hall")if(s("Find the receipt printer past the deli",Tn[3]),t.z>-20.8?this.target=J(0,0,-22.7):t.z>-31&&Math.abs(t.x)<5.65?this.target=J(-6.8,0,-23):t.z>-35.55?this.target=J(t.x>5.65?8.65:-6.86,0,-36.6):t.z>-37.85&&Math.abs(t.x)>1.6&&(this.target=J(0,0,-36.6)),gt(t,Tn[3])<2.9&&r(this.slip?"File the closing slip and pull the receipt":"Pull the receipt",()=>this.hunt()),_c(t,0,-24.6,3.4)&&(this.hint="Private tastings are to the right of the counter"),gt(t,Sn)<3.05&&t.z>=-25.3&&(this.hint=this.visit.opened<.94?"Private tasting \xB7 Wait for the doors":"Optional \xB7 Investigate the tasting room"),t.z<-25.3&&t.z>-29.8&&t.x>5.1&&t.x<8.3){if(s("Inspect the guest register",Ho),this.hint="Leave through the sliding doors to continue",gt(t,Ho)<1.82){let o=this.visit.waiver>this.time;r(o?"Sign for the private tasting \xB7 End this run":"Read the guest register",()=>{if(o){this.visit.waiver-this.time<10&&this.end(1);return}this.visit.waiver=this.time+12,this.fx("snap"),this.say(6,!0,Ho),this.msg("Two names crossed out. Your name is already on the next line.",5)})}}else this.visit.waiver=0;if(i==="hunt"){let o=this.stair,a=-t.z;if(o<0)s("Run to the blue stairs",J(-4.25,0,-38.4)),a<7.15?this.target=J(t.x,0,-7.8):a<9&&Math.abs(t.x)>1.55?this.target=J(0,0,-7.8):a<20.8?this.target=J(t.x,0,-22.7):a<31&&Math.abs(t.x)<5.65?this.target=J(-7.76,0,-22.9):a<35.55?this.target=J(t.x>5.65?8.65:-7.76,0,-36.6):a>52.95&&Math.abs(t.x)<2.3?this.target=J(0,0,-51.5):a>49.8&&Math.abs(t.x+7.77)>1.1?this.target=J(-7.77,0,-51.8):a>37.35?this.target=J(-7.77,0,-36.6):Math.abs(t.x+4.25)>1.05&&(this.target=J(-4.25,0,-36.6));else{let l=o%2?4.25:-4.25,c=50+o*16;a<c-.08?s("Climb \xB7 Flight "+(o+1)+" of 4",J(l,6*(o+1),-c-1.5)):o===3?(s("Go through the blue exit",J(-4.25,24,-101.62)),gt(t,this.target)<2.45&&r("Open the blue door",()=>this.lot(!1))):s("Cross the landing",J(-l,6*(o+1),-c-3.3))}this.hint="Run \xB7 Shove him if he gets close"}if(i==="lot"||i==="free"){let a=this.props.stations.reduce((c,h)=>gt(c.p,t)<gt(h.p,t)?c:h);i==="free"?(s("Your car is waiting. Drive away.",this.car),this.hint="Or finish paying at Pump 17"):this.burning>0?s("Get clear of the fire",this.car):this.fuel?(s("Draw him into the gasoline",this.fuel),this.hint="Ignite from a safe distance. Keep moving.",gt(this.fuel,t)<12&&r("Ignite trail",()=>{this.burning=8,this.fx("crash"),this.flash=.29,this.explosion=this.time+3,this.msg("The pump is cooking off. Back away!",2.7)})):(s("Use fuel or hit Bucky with your car",this.lighter?a.p:this.car),this.hint="Pump numbers change by 1 across, 100 between rows",gt(t,a.p)<3.32&&this.lighter&&r("Spray gasoline",()=>{this.fuel=t.clone(),this.fx("empty"),this.stun=2.6,this.msg("Trail laid. Move away and press Use to ignite.")}));let l=this.slip&&this.apron&&this.alive;l&&this.burning<=0&&!this.fuel&&(this.hint="Or close out your shift at Pump 17"),gt(t,a.p)<2.4&&a.n===17&&r(l?"Clock out \xB7 Pump 17":"Settle up \xB7 Pump 17",()=>this.end(l?0:this.alive?5:6))}this.stage<3&&!this.driving&&!this.use&&(!this.light&&gt(t,Tn[4])<2.15?r("Pick up pocket light",()=>{this.light=!0,this.lit=!0,this.fx("scan",.38),this.msg("F   /   Toggle light")}):!this.lighter&&gt(t,Tn[5])<1.95&&t.z>-10.38?r("Take the orange lighter",()=>{this.lighter=!0,this.fx("snap"),this.msg("Keep it for the pumps.")}):t.z<-9.5&&t.z>-20.6&&this.snacks<3&&Math.abs(t.x)<28&&Math.abs(t.x)>.86?r("Grab nuggets",()=>{this.snacks++,this.w.stock?.take(this.p,this.yaw),this.fx("cart",.64),this.msg("Q   /   Eat to buy a little time"),this.say(this.snacks===3?23:22,!0)}):gt(this.b,t)<2.8&&r("Talk to Bucky",()=>this.say([13,14,15,16,29,30][Math.min(5,Math.floor(Math.random()*3)+(this.stage?3:0))]))),!this.driving&&(i==="arrive"||i==="sample"||i==="pay"||i==="lot"||i==="free")&&gt(t,this.car)<3.8&&r("Get in the car",()=>this.drive()),this.driving&&(s(i==="lot"?"Hit him at speed \xB7 "+this.hits+" of 3":i==="free"?"Drive past the last lights":"Follow the road beside the store \xB7 "+this.laps+" / 6",i==="lot"&&this.alive?this.b:null),this.hint=Math.round(Math.abs(this.speed)*2.237)+" mph   /   W gas \xB7 S reverse \xB7 Space brake",this.use=null,this.prompt="",Math.abs(this.speed)<5&&r("Park and get out",()=>this.park()))}hunt(t=!1){if(t){this.enter("hunt",6),this.fx("sting3"),this.flash=.19,this.trail=[this.p.clone()],this.stun=3.25,this.catch=0,this.msg("Run. Find the blue stairs.",3.25),jo(this);return}(Pr(this,this.b,.9,2.2)||gt(this.b,this.p)<6)&&this.b.copy(J(0,0,-68)),this.enter("hunt",3),this.say(17,!0),this.fx("sting3"),this.flash=.41,this.trail=[this.p.clone()],this.stun=4.5,this.msg("He\u2019s behind you. Find the blue lights.",3.65),this.yaw=Eu(this.p,J(-7.7,0,-49.7)),this.pitch=.01,this.level=4,jo(this)}lot(t){this.knocks.terror=!1,this.enter("lot",6),this.road=t,this.dark=.84,this.stair=-1,this.alive=!0,t||(this.p.set(0,0,3.2),this.yaw=zs,this.pitch=0,this.car.set(1.8,0,26),this.heading=zs);for(let e of this.people)e.consumed||mc(this,e);this.ambush(),this.fx("door"),this.say(18,!0),this.flash=.19,this.catch=0,this.stun=t?5:3.6,this.size=4.7,this.level=11.9,t||(this.vx=this.vz=0,this.veil=1,this.veilRate=1.1),jo(this)}ambush(){let t=Math.atan(.7133*(this.w.cam?.aspect||1.78)),e=1/0;for(let i of[31,36,41])for(let s of[-1,1])for(let r of[.36,.52,.72,1]){let o=this.yaw+s*(t+r),a=this.p.x+Math.sin(o)*i,l=this.p.z-Math.cos(o)*i,c=J(a,0,l),h=r*9+Math.abs(i-34);l<4||l>82||h>=e||this.w.blocked(a,l,.8)||!Pr(this,c,1.5,4.8)||(e=h,this.b.copy(c))}e===1/0&&this.b.set(this.p.x-Math.sin(this.yaw)*33,0,ot(this.p.z+Math.cos(this.yaw)*33,4,82)),this.ang=Eu(this.b,this.p)}drive(){this.driving=!0,this.fx("cabin_start"),this.p.copy(this.car),this.assist=!this.started&&this.state!=="free"&&this.state!=="lot",this.started=!0,this.yaw=this.heading,this.pitch=.014,this.speed=0,this.look=0,this.msg("Steer into the open lane between the store and the pumps.",4)}park(){let t=this.p;for(let e of[-1,1,0,2]){let i=this.heading+e*zs*.5,s=t.x+Math.sin(i)*2.35,r=t.z-Math.cos(i)*2.35;if(r>.6&&!this.w.blocked(s,r)){this.driving=!1,this.p.set(s,0,r),this.speed=0,this.fx("cabin_door"),this.state==="arrive"&&this.phase(0);return}}this.msg("Pull forward to make room for the door.")}carTick(t,e){this.steer=hn(this.steer,e.x,ot(t*7));let i=e.brake;this.speed=ot(this.speed+t*(e.z*(this.speed*e.z<0?22:12)),-11,34),this.speed*=Math.exp(-t*(i?5.8:e.z?.085:.65)),(Math.abs(e.x)>.1||e.z<0)&&(this.assist=!1),this.assist&&this.p.z<20?(this.heading=Math.min(zs*.5,this.heading+t*Math.max(0,this.speed)/5.5),this.heading===zs*.5&&(this.assist=!1)):this.heading+=this.steer*t*1.93*ot(this.speed/5,-1,1),this.yaw=this.heading+this.look,this.look*=Math.exp(-t*3);let s=this.p.clone(),r=this.p.clone().addScaledVector(J(Math.sin(this.heading),0,-Math.cos(this.heading)),this.speed*t),o=this.state!=="lot"&&this.state!=="free",a=o?44:78;if(this.state==="free"&&(this.driven+=Math.abs(this.speed)*t,this.driven>42)){this.end(this.kill);return}if(r.z<2.7||r.z>(o?55:85)||this.w.blocked(r.x,r.z,.75)?(this.speed*=-.21,this.fx("cabin_glass",.26),this.jolt=.17):this.p.copy(r),Math.abs(this.p.x)>a&&(this.p.x-=Math.sign(this.p.x)*2*a,o)){if(this.laps++,this.phase(this.laps),this.stage>=3)for(let l of this.people)!l.consumed&&!l.gone&&mc(this,l);this.msg(["","Same prices. Same cars.","The trees are gone.","How many floors were there?","Do not stop.","One more time.","There he is."][this.laps]),this.laps===2&&this.say(30,!0),this.laps===6&&this.lot(!0)}Ep(this,s),this.car.copy(this.p)}climb(t,e){let i=this.stair,s=-e,r=38+16*i;if(i<0)return s>=37.98&&s<38.7&&Math.abs(t+4.25)<1.12&&-this.p.z<38.72?(this.stair=0,this.p.set(t,Math.max(0,(s-38)*.5),e),this.say(32),!0):!1;let o=i%2?4.25:-4.25;if(s<r+12){if(Math.abs(t-o)>1.14)return!0;s<r?(this.stair--,this.p.y=i*6):this.p.y=i*6+(s-r)*.5}else if(s<=r+15.81){if(this.p.y=(i+1)*6,Math.abs(t)>10.8)return!0;i<3&&this.stage<4+i&&(this.phase(4+i),this.fx("change",.65),this.flash=.12,i===1&&this.say(33),i===2&&this.say(34))}else if(i<3&&Math.abs(t+o)<1.1)this.stair++,this.p.y=(i+1)*6;else return!0;return this.p.x=t,this.p.z=e,!0}stepTo(t,e){if(this.state==="hunt"&&this.climb(t,e)||this.w.blocked(t,e)||e>0&&["attack","checkout","shift","hall","hunt"].includes(this.state)||this.state==="attack"&&Math.hypot(t-5.1,e+5.5)>3.85||this.stage<3&&(this.state!=="hall"||this.visit.show)&&t>5.14&&t<8.28&&e<-24.92&&e>-25.65||(this.state==="lot"||this.state==="free")&&e<.48)return;let i=this.stage>=3?75:35;Math.abs(t)>i&&Math.abs(t)>=Math.abs(this.p.x)||e>(this.stage>=3?85:57)||e<-108||(this.p.x=t,this.p.z=e)}walkTick(t,e){let i=Math.min(1,Math.hypot(e.x,e.z)),s=i>.1,r=e.sprint&&s,o=hm(this,t,e,s)/Math.max(1,Math.hypot(e.x,e.z)),a=(Math.sin(this.yaw)*e.z+Math.cos(this.yaw)*e.x)*o,l=(-Math.cos(this.yaw)*e.z+Math.sin(this.yaw)*e.x)*o,c=this.p.x,h=this.p.z;um(this,t,s?a:0,s?l:0),this.stepTo(c+this.vx*t,h),this.stepTo(this.p.x,h+this.vz*t);let u=Math.hypot(this.p.x-c,this.p.z-h);this.p.x===c&&(this.vx=0),this.p.z===h&&(this.vz=0),fm(this,t,u,r),this.walk=hn(this.walk,u>.2*t?1:0,Math.min(1,t*10))}story(t){let e=this.state,i=this.p,s=this.timer;if(e==="arrive"&&i.z<-.3&&(this.enter(this.sample?"pay":"sample"),this.fx("chime"),this.say(13,!0),this.msg("The first sample is always free.")),(e==="sample"||e==="pay")&&i.z>1.5&&this.enter("arrive"),e==="sample"&&i.z<-6.2&&!this.heard&&(this.heard=!0,this.say(14),this.msg("Camping supplies on your left. Deli straight ahead.",4)),Yp(this,t),e==="attack"){Jp(this,t),bu(this,t);return}if((e==="checkout"||e==="shift")&&(i.z<-8.5||gt(i,Tn[2])>6)&&(this.enter("hall",2),this.say(5,!0),this.fx("change"),this.flash=.22,this.exitPath=gc(this.w,this.b,[J(4.2,0,-8.1),J(0,0,-8.1),J(0,0,-22.64),J(-7.72,0,-22.64),J(-7.72,0,-36.6),J(0,0,-36.6),J(0,0,-66)]),this.msg("The cashier is gone. The printer is still running.",3.6)),e==="hall"&&i.z<-37&&!this.run&&(this.run=1,this.fx("chime",.4,.68)),this.state==="hunt"){let a=this.trail.at(-1);(!a||a.distanceTo(i)>.42)&&this.trail.push(i.clone()),this.trail.length>550&&this.trail.shift()}if(this.state==="hunt"||this.state==="lot")this.danger(t);else if(this.state!=="free"){this.exitPath?.length&&gt(this.b,this.exitPath[0])<.12&&this.exitPath.shift();let a=this.state==="hall"?this.exitPath?.[0]||J(0,0,-66):this.state==="shift"?J(4.8,0,-3.66):this.state==="checkout"?J(3.9,0,-8.16):J(.95*Math.sin(this.time*.54),0,-14+5.1*Math.sin(this.time*.225));this.knocks.tick(this,t,a);let l=this.stage===0?1.08:this.stage===1?1.7:3;this.form=hn(this.form,l,t*.72),this.level=this.knocks.level(ot(this.form+Math.sin(this.time*.67)*(.079+this.stage*.27),1,5),this.time),this.size=2.02+.1*(this.level-1),this.timer>11&&this.time>this.idle&&gt(i,this.b)<9&&(this.say([14,15,29,30,31][Math.min(4,this.stage*2+Math.floor(Math.random()*2))]),this.idle=this.time+16+Math.random()*9)}let r=this.stage===6?.88:this.stage*.134;this.dark=hn(this.dark,r,ot(t*1.38)),bu(this,t);let o=lu(this,11);this.state==="hall"&&o&&!this.lenSaid&&!this.s.busy&&gt(o.o.position,i)<4.4&&(this.lenSaid=!0,this.say(11)),vp(this,t)}danger(t){let e=this.state==="lot",i=this.p,s=this.b,r=this.timer,o=this.knocks.terror&&!e;if(this.dread=e?1:ot(r/(o?.78:39)),o&&this.knocks.wreck(this),this.kill>=0){let u=ot((this.time-this.deathTime)/3.6),f=ot((this.time-this.deathTime-.5)/1.5);this.fallen=f*f*(3-2*f)*(1+.05*Math.sin(f*zs)*Math.sin(f*16)),this.level=12-11*u,this.size=hn(4.7,2.02,u),s.y=this.size*(.155-.04*u)*ot(this.fallen),f===1&&!this.landed&&(this.landed=!0,this.jolt=.2,this.fx("contact3",.9,.6,s)),u===1&&(this.alive=!1,this.enter("free",6),this.driven=0,this.msg("Keep driving. Or find the missing pump.",6));return}let a=e?11.7+.32*Math.sin(r*2):4+8*this.dread+.37*Math.sin(r*1.84);this.level=this.knocks.level(o?r>=.78?12:1:ot(a,1,12),this.time),this.size=e?4.88+.14*Math.sin(r*1.4):o?hn(2.02+.05*this.knocks.from,4.08,this.dread):2.12+1.96*this.dread;let l=s.clone();if(this.stun<=0){if(e){let u=s.distanceTo(i),f=this.driving?7.2:hn(3.82,8.6,ot((u-13)/6));Cu(s,i,f*t)}else{let u=(3.98+1.81*this.dread)*t;for(;this.trail.length&&u>0;){let f=Cu(s,this.trail[0],u);if(f>u)break;u-=f,this.trail.shift()}this.trail.length||Cu(s,i,u)}this.pace+=t*(e?4:7.4),dm(this,gt(l,s))}this.ang+=rM(this.ang,Eu(s,i))*ot(t*6);let c=s.distanceTo(i);if(c<12&&this.stun<=0&&this.time>this.next&&(this.fx("shudder",.5,.78,s),this.next=this.time+4.6),e&&this.burning>0){if(this.burning=Math.max(0,this.burning-t),gt(s,this.fuel)<4.13&&(this.burnt=!0),this.time>=this.explosion){if(this.flash=.72,this.jolt=.34,this.fx("crash",.9,.67),this.explosion=1/0,gt(i,this.fuel)<3.4){this.seize(-2);return}if(gt(s,this.fuel)<9||this.burnt){this.defeat(2);return}this.msg("He missed the blast. Try another island.")}this.burning<=0&&(this.fuel=null)}if(this.driving&&c<3.8&&this.ramTimer<=0&&Math.abs(this.speed)>=8){this.fx("crash"),this.ramTimer=1.8,this.jolt=.31,this.hits++,this.stun=3.2,this.speed*=.62,s.x+=Math.sin(this.heading)*Math.sign(this.speed)*6,s.z-=Math.cos(this.heading)*Math.sign(this.speed)*6,this.hits>=3?this.defeat(this.road?4:3):this.msg("Impact "+this.hits+" / 3   \xB7   Make another pass.");return}c<(e?2.08:1.38)&&this.stun<=0?(this.catch+=t,this.dmg=ot(this.catch*1.42),this.catch>.84&&(this.spare()||this.seize(-1))):this.catch=Math.max(0,this.catch-t*3)}spare(){return!this.slip||!this.apron?!1:(this.apron=!1,this.saved&&(this.saved.apron=!1),this.fx("feast",.95),this.catch=0,this.dmg=.5,this.stun=3.4,this.stamina=1,this.flash=.3,this.jolt=.3,this.msg("He tears off the apron instead. Run!",3.4),!0)}defeat(t){this.kill=t,this.deathTime=this.time,this.stun=5,this.flash=.55,this.fx("feast",.8,.65),this.msg("It\u2019s quiet. Even the pumps have stopped.",3.8)}tick(t,e){if(!this.ended){this.time+=t,this.timer+=t;for(let i of["stun","bump","flash","dmg","ramTimer","jolt","flicker"])this[i]=Math.max(0,this[i]-t);if(this.veil=Math.max(0,this.veil-t*this.veilRate),this.fate){mm(this,t);return}this.driving?this.carTick(t,e):this.walkTick(t,e),Ap(this),this.story(t),this.knocks.speak(this),this.ui()}}render(){let t=gm(this,this.motion),e=this.p.clone();this.driving?e.add(nm.clone().applyAxisAngle(J(0,1,0),-this.heading)):e.y+=1.59,e.y+=t.y,e.x+=Math.cos(this.yaw)*t.x,e.z+=Math.sin(this.yaw)*t.x;let{cam:i}=this.w,s=this.fov+this.widen+t.zoom;Math.abs(i.fov-s)>.02&&(i.fov=s,i.updateProjectionMatrix()),this.w.view(e,this.yaw+t.yaw,this.pitch+t.pitch,t.roll),this.props.update(this);let r=this.kill>=0?this.fallen:0,o=this.state!=="hunt"&&this.state!=="lot"&&this.state!=="free",a=this.stun>0?0:o?this.knocks.stride:1;this.w.lips=this.s.mouth&&this.s.hostLine?this.s.mouth:null,this.w.pose(this.b,this.ang,this.level,this.size,a,this.pace,this.s.jaw||0,!0,r?1.5*r:o?this.knocks.lean:0,this.bite),this.w.faces?.update(this),this.w.draw(e,this.yaw+t.yaw,this.pitch+t.pitch,this.time,ot(this.dark+.72*Math.sin(this.flicker*1.366)),this.lit?1:0,this.flash,this.burning?1:0,this.fuel,t.roll)}};var oM=["exWordmark","exPumpSign","exPoster","exPrices","ix_logo"],aM=["chime","shudder","snap","warning"];async function _m(n,t){let e=await fetch(n,{cache:"no-store",credentials:"omit",mode:"same-origin",redirect:"error",signal:AbortSignal.timeout(6500)});if(!e.ok||Number(e.headers.get("content-length"))>t)throw Error("feed unavailable");let i=e.body.getReader(),s=[],r=0;for(;;){let{value:o,done:a}=await i.read();if(a)break;if(r+=o.length,r>t)throw await i.cancel(),Error("oversize");s.push(o)}return new Blob(s)}async function lM(n){if(!/^[a-z0-9_-]{1,80}\.(png|jpg|webp)$/.test(n)||typeof n!="string")throw Error("bad art name");let t=await _m("updates/"+n,4194304),e=await createImageBitmap(t);if(e.width>3072||e.height>3072)throw e.close(),Error("too large");let i=new Ne(e);return i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0,i}function ym(n){n.dispose(),n.image.close()}function Mm(n,t,e){let i={},s=n.base;for(let l of oM){let c=n.materials[l]?.uniforms.sheet;c?.value&&(i[l]=c)}let r=-1,o=0;async function a(){let l={};try{if(document.hidden)return;let c=JSON.parse(await(await _m("live.json",4096)).text());if(!Number.isSafeInteger(c.revision)||c.revision<=r)return;let h=Object.entries(c.signs||{});if(h.some(([f])=>!Object.hasOwn(i,f)))throw Error("unknown surface");for(let[f,d]of h)l[f]=await lM(d);for(let[f,d]of Object.entries(i))d.value!==s[f]&&ym(d.value),d.value=l[f]||s[f];let u=r>=0&&e();r=c.revision,o=0,u&&aM.includes(c.cue)&&t.fx(c.cue,.66),u&&c.event==="brownout"&&(t.flicker=2.3)}catch{for(let c of Object.values(l))ym(c);o=Math.min(o+1,5)}finally{setTimeout(a,document.hidden?15e3:3e3*2**o)}}a()}var se=n=>document.getElementById(n),zn=se("game");var fe=(n,t="")=>{se(n).textContent!==t&&(se(n).textContent=t)},Os=(n,t)=>se(n).hidden=!t,cM=()=>{try{return JSON.parse(localStorage.getItem("pump17-browser-v1")||"{}")}catch{return{}}},re={master:.82,voice:.95,effects:.74,music:.51,scale:1,mouse:1,motion:1,fov:0,invert:!1,marker:!0,lang:0,seen:[],auto:!0,quality:-1,...cM()};[-1,0,1,2].includes(re.quality)||(re.quality=-1);var Sc=()=>{try{localStorage.setItem("pump17-browser-v1",JSON.stringify(re))}catch{}};function Em(n){["English","Espa\xF1ol","Portugu\xEAs (BR)","Fran\xE7ais","Off"].forEach((t,e)=>n.add(new Option(t,e))),n.value=re.lang,n.classList.add("language"),n.onchange=()=>{re.lang=+n.value;for(let t of document.querySelectorAll(".language"))t.value=n.value;Sc()}}Em(se("language"));var de,At,Qe,dn="title",Ji=1,Wr=!1,na=!1,Ei=!1,Or=[],Qo=0,ta=0,wc=0,ea=!1,bc=0,bm=0,Cm={},$i={},Jn={x:0,y:0},Vr=-1,Gr=-1,Iu,Pu,Ee=()=>dn==="play",An=(n,t)=>se(n).onclick=t,Lu,Hr=!0,ia=location.hash==="#lite",Tc=!1,Rm=!1,kr=()=>ia?0:re.quality,Du=[se("graphics"),se("graphicsPause")];function Im(){for(let n of Du)n.options[0].text="Auto \xB7 "+eu[de.tier],n.value=String(kr())}function Ac(n){de.tier!==n&&(de.quality(n),Hr=!0),Im(),sa()}for(let n of Du)["Auto",...eu].forEach((t,e)=>n.add(new Option(t,e-1))),n.value=String(kr()),n.onchange=()=>{ia=!1,location.hash==="#lite"&&(location.hash=""),re.quality=+n.value,Sc();for(let t of Du)t.value=n.value;Wr&&(Lu=nu(de.profile.start,de.profile.max),Ji=1,Ac(re.quality===-1?de.profile.start:re.quality))};var Pm=()=>{fe("count",re.seen.length+" of "+zr.length+" endings"),fe("collection",zr.map(([n],t)=>t+1+" \xB7 "+(re.seen.includes(t)?n:"Locked")).join("   /   "))};Pm();function sa(){if(!de)return;let n=Math.max(1,innerWidth),t=Math.max(1,innerHeight),e=[720,1080,1800][de.tier],i=Math.min(Math.max(devicePixelRatio,de.tier===2?1.35:1),e*16/9/n,e/t)*re.scale*Ji;de.cam.aspect=n/t,de.cam.updateProjectionMatrix(),de.gpu.setSize(n*i,t*i,!1)}addEventListener("resize",()=>{Hr=!0,sa()});for(let[n,t,e]of[["Subtitles","lang"],["Guide","marker"],["Volume","master",1],["Voices","voice",1],["Music","music",1],["Effects","effects",1],["Sensitivity","mouse",3.5],["Camera motion","motion",1],["Field of view","fov",18],["Invert look","invert"],["Resolution","scale",1.15],["Auto resolution","auto"]]){let i=document.createElement("label"),s=document.createElement(t==="lang"?"select":"input");if(i.textContent=n,i.append(s),se("prefs").append(i),t==="lang"){Em(s);continue}s.type=e?"range":"checkbox",s.name=t,e?(s.min=t==="mouse"?.12:t==="scale"?.55:t==="fov"?-8:0,s.max=e,s.step=.01,s.value=re[t]):s.checked=re[t],s.oninput=()=>{re[t]=e?+s.value:s.checked,Sc(),Dm(),(t==="scale"||t==="auto")&&(Ji=1,sa())}}function Dm(){At&&(At.motion=re.motion,At.widen=re.fov)}function Uu(n,t=0){let e=se("veil").style;e.transitionDuration=t+"s",e.opacity=n}function Bs(n){dn=n,$i={},Jn={x:0,y:0},Gr=Vr=-1,na=!1,se("pad").firstElementChild.style.transform="";for(let[t,e]of Object.entries({cover:"title",hud:"play",lens:"play",menu:"pause",finish:"end"}))Os(t,n===e);if(Ee())Qe.unlock(),zn.focus(),Ei||Nu();else{try{document.pointerLockElement&&document.exitPointerLock()}catch{}n==="pause"&&Qe?.transport("suspend"),n==="title"&&Uu(0)}}var Br=!1,Lm=!1,Um=-1e4,wm=0;function Nu(n=!0){let t=()=>{clearTimeout(wm),n&&(wm=setTimeout(()=>{Ee()&&!Br&&!Ei&&Nu(!1)},1300))};try{zn.requestPointerLock?.()?.catch(t)}catch{t()}}function ks(n=!1){if(!(!Wr||Tc))try{Dm(),n===!0?At.retry():At.reset(),Hr=!0,Cc(),Bm(),Bs("play"),n!==!0&&(Qe.emit("chime",.5),Qe.line(0)),Qe.ctx||At.msg("Audio unavailable \xB7 Playing without sound",4),Qo=0,wc=ta=performance.now()}catch(t){ra(t)}}function Vs(){if(!Ee()&&dn!=="title")return;let n=Ee();fe("heading",n?"Paused":"Options"),fe("resume",n?"Resume":"Done"),fe("objective",n?At.goal:"Choose your language and controls. Settings save on this device."),Os("leave",n),Bs("pause"),se("resume").focus()}function Ec(){dn==="pause"&&(Bs(se("leave").hidden?"title":"play"),wc=ta=performance.now(),Qo=0)}function Nm(){Qe?.silence(.6),Bs("title"),se("start").focus()}function hM(n){let t=n<0,e=t?.35:1.5;dn="outro",$i={},na=!1,Os("hud",!1),Uu(1,t?.1:e*.8),Qe.outro(t),setTimeout(()=>{dn==="outro"&&uM(n)},e*1e3)}var Sm={hunt:"Keep moving toward the blue stairs. Shove him when he is close, and eat a snack to get your breath back.",lot:"Stay behind the pumps, or get in the car. Three fast hits will stop him.",shop:"He keeps count of every shove. Back away when his voice changes."};function uM(n){let t=n<0;Bs("end"),!t&&!re.seen.includes(n)&&(re.seen.push(n),Sc(),Pm()),fe("result",t?"SHIFT TERMINATED":"ENDING "+(n+1)+" / "+zr.length+"   \xB7   "+re.seen.length+" FOUND"),fe("outcome",t?n===-2?"Too close.":"Freshly made.":zr[n][0]),fe("epilogue",t?n===-2?"Give the pump more room before it blows.":Sm[At.state]||Sm.shop:zr[n][1]);let e=t&&!!At.saved;fe("again",e?"Try again":"Play again"),Os("fresh",e),An("again",()=>ks(e)),se("again").focus()}async function Fm(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{fe("status","Use the fullscreen button on the game frame.")}}An("start",ks);An("fresh",ks);An("settings",Vs);An("resume",Ec);An("pause",Vs);An("leave",Nm);An("back",Nm);An("full",Fm);An("screen",Fm);addEventListener("keydown",n=>{if((n.code==="Escape"||n.code==="KeyP")&&!n.repeat){if(performance.now()-Um<350)return;Ee()?Vs():dn==="pause"&&Ec();return}if(!Ee()){n.code==="Enter"&&dn==="title"&&document.activeElement===document.body&&ks();return}n.ctrlKey||n.metaKey||n.altKey||n.code!=="Tab"&&(n.preventDefault(),$i[n.code]=!0,ea=!1,n.repeat||At.handle(n.code))});addEventListener("keyup",n=>{$i[n.code]=!1});addEventListener("blur",()=>{Ee()&&Vs()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ee()&&Vs()});var Fu=(n,t)=>{Ee()&&(At.driving?At.look=ot(At.look+n,-1.46,1.46):At.yaw+=n,At.pitch=ot(At.pitch-t*(re.invert?-1:1),-1.29,1.29))};zn.oncontextmenu=n=>n.preventDefault();zn.onmousedown=n=>{!Ee()||Ei||(ea=!1,na=!0,!(!Br&&(Nu(),Lm))&&(n.button===0||n.button===2)&&At.handle(n.button===2?"KeyE":"Space"))};addEventListener("mouseup",()=>na=!1);var zm=1/0;document.addEventListener("pointerlockchange",()=>{let n=Br;Br=document.pointerLockElement===zn,zm=Br?performance.now():1/0,Br?(Lm=!0,Ee()||document.exitPointerLock()):n&&Ee()&&(Um=performance.now(),Vs())});var Tm=0;addEventListener("mousemove",n=>{if(document.pointerLockElement===zn&&!(performance.now()-zm>120))return;let t=Math.abs(n.movementX)>220&&Math.abs(Tm)<40;Tm=n.movementX,!t&&Ee()&&!Ei&&(document.pointerLockElement===zn||na)&&Fu(n.movementX*re.mouse*.0026,n.movementY*re.mouse*.0026)});addEventListener("pointerdown",n=>{Ei=n.pointerType==="touch",Os("touch",Ei)},!0);for(let n of document.querySelectorAll("[data-code]"))n.onpointerdown=t=>{t.preventDefault(),At.handle(n.dataset.code)};function Om(n){let t=se("pad").getBoundingClientRect();Jn.x=ot((n.clientX-t.left)/t.width*2-1,-1,1),Jn.y=ot(1-(n.clientY-t.top)/t.height*2,-1,1),se("pad").firstElementChild.style.transform="translate("+Jn.x*82+"%,"+-Jn.y*82+"%)"}se("pad").onpointerdown=n=>{Gr=n.pointerId,se("pad").setPointerCapture(Gr),Om(n)};zn.onpointerdown=n=>{Ei&&(Vr=n.pointerId,Iu=n.clientX,Pu=n.clientY,zn.setPointerCapture(Vr))};addEventListener("pointermove",n=>{n.pointerId===Gr&&Om(n),n.pointerId===Vr&&(Fu((n.clientX-Iu)*.005*re.mouse,(n.clientY-Pu)*.005*re.mouse),Iu=n.clientX,Pu=n.clientY)});for(let n of["pointerup","pointercancel"])addEventListener(n,t=>{t.pointerId===Gr&&(Gr=-1,Jn.x=Jn.y=0,se("pad").firstElementChild.style.transform=""),t.pointerId===Vr&&(Vr=-1)});var fM=n=>Math.abs(n)>.16?Math.sign(n)*(Math.abs(n)-.16)/.84:0;function dM(n,t){let i=[...se({title:"cover",pause:"menu",end:"finish"}[dn]).querySelectorAll("button,select,input")].filter(h=>!h.disabled&&h.offsetParent),s=i.indexOf(document.activeElement),r=i[s];if(t(0)){r?.type==="checkbox"||r?.tagName==="BUTTON"?r.click():s<0&&i[0]?.focus();return}if(t(1)){dn==="pause"&&Ec();return}let o=(n.buttons[13]?.pressed?1:0)-(n.buttons[12]?.pressed?1:0)||(Math.abs(n.axes[1])>.55?Math.sign(n.axes[1]):0),a=(n.buttons[15]?.pressed?1:0)-(n.buttons[14]?.pressed?1:0)||(Math.abs(n.axes[0])>.55?Math.sign(n.axes[0]):0);if(!a&&!o){bc=0;return}let l=performance.now();if(l<bc)return;if(bc=l+(bc?130:330),a&&r?.type==="range"){r.valueAsNumber+=a*(r.max-r.min)/20,r.dispatchEvent(new Event("input"));return}if(a&&r?.tagName==="SELECT"){r.selectedIndex=ot(r.selectedIndex+a,0,r.options.length-1),r.dispatchEvent(new Event("change"));return}let c=i[(s+(o||a)+i.length)%i.length]||i[0];c?.focus(),c?.scrollIntoView({block:"nearest"})}function pM(n){let t;try{t=navigator.getGamepads?.()[0]}catch{}if(t){let s=r=>t.buttons[r]?.pressed&&!Or[r];if((t.buttons.some(r=>r.pressed)||t.axes.some(r=>Math.abs(r)>.3))&&(ea=!0),s(9))Ee()?Vs():dn==="pause"?Ec():dn==="title"&&ks();else if(Ee())for(let[r,o]of["KeyE","KeyQ","Space","KeyF"].entries())s(r)&&At.handle(o);else dn!=="outro"&&dM(t,s);if(Ee()&&At.jolt>bm+.04)try{t.vibrationActuator?.playEffect("dual-rumble",{duration:90+At.jolt*600,strongMagnitude:ot(At.jolt*2.6*re.motion),weakMagnitude:ot(At.jolt*1.7*re.motion)})?.catch(()=>{})}catch{}bm=At?.jolt||0,Or=t.buttons.map(r=>r.pressed)}else Or=[];let e=s=>$i[s]?1:0,i=s=>fM(t?.axes[s]||0);return Fu((i(2)*re.mouse+e("ArrowRight")-e("ArrowLeft"))*2.4*n,(i(3)*re.mouse+e("ArrowDown")-e("ArrowUp"))*1.95*n),{x:ot(e("KeyD")-e("KeyA")+Jn.x+i(0),-1,1),z:ot(e("KeyW")-e("KeyS")+Jn.y-i(1),-1,1),sprint:$i.ShiftLeft||$i.ShiftRight||Or[4]||Or[10]||Math.hypot(Jn.x,Jn.y)>.8,brake:$i.Space||Or[2]}}var Ru=0;function Bm(){if(se("hud").classList.toggle("held",!!At.fate),se("task").textContent!==At.goal){fe("task",At.goal);let s=se("top");s.classList.remove("fresh"),s.offsetWidth,s.classList.add("fresh")}fe("info",At.hint);let n=At.time<At.until?At.text:"";n&&fe("msg",n),se("msg").classList.toggle("on",!!n),fe("caption",Cm[Qe.current]?.[re.lang]||""),se("caption").classList.toggle("his",!!Qe.hostLine),fe("keycap",Ei?"Use":ea?"A":"E"),fe("verb",At.prompt),Os("action",!!At.prompt),se("dot").classList.toggle("ready",!!At.prompt),At.time<.1&&At.state==="arrive"?Ru=0:At.walk>.5&&(Ru+=.016),fe("controls",At.state==="arrive"&&At.time<30&&Ru<2.5&&!Ei?ea?"Sticks  Move and look    \xB7    A  Use    \xB7    X  Shove    \xB7    Left shoulder  Run":"WASD  Move    \xB7    Mouse  Look    \xB7    Shift  Run    \xB7    E  Use    \xB7    Click  Shove":""),fe("bag",At.driving?"":[At.stage<3?"$"+At.cash:"",At.snacks?"Nuggets \xD7"+At.snacks:"",At.light?At.lit?"Light on":"Light off":"",At.lighter?"Lighter":"",At.apron?"Apron":""].filter(Boolean).join("     "));let t=!At.driving&&At.stamina<.995;se("breath").classList.toggle("on",t),se("breath").firstElementChild.style.transform="scaleX("+At.stamina.toFixed(3)+")",Uu(At.veil.toFixed(3)),se("lens").style.setProperty("--hit",At.dmg>0?"rgba(190,10,0,"+At.dmg+")":"transparent");let e=se("marker"),i=At.target;if(e.hidden=!re.marker||!i||At.p.distanceTo(i)<2.1,!e.hidden){let s=i.clone();s.y+=1.5,s.project(de.cam);let r=s.x,o=-s.y,a=i.clone().sub(At.p);a.x*Math.sin(At.yaw)-a.z*Math.cos(At.yaw)<=0&&(r=a.x*Math.cos(At.yaw)+a.z*Math.sin(At.yaw)>=0?1.3:-1.3,o=.09);let c=Math.max(1,Math.abs(r)/.84,Math.abs(o)/.64);e.classList.toggle("off",c>1),se("arrow").style.transform=c===1?"rotate(45deg)":"rotate("+Math.atan2(r*innerWidth,-o*innerHeight)+"rad)",e.style.left=50+r/c*50+"%",e.style.top=50+o/c*50+"%",fe("metres",Math.round(At.p.distanceTo(i))+" m")}}function Am(){let n=de.gpu.getContext();if(n.isContextLost())throw Error("Graphics context lost");let t=new Uint8Array(4);for(let[e,i]of[[.5,.5],[.22,.78],[.74,.32]]){try{n.readPixels(Math.floor(e*n.drawingBufferWidth),Math.floor(i*n.drawingBufferHeight),1,1,n.RGBA,n.UNSIGNED_BYTE,t)}catch{return}if(t[0]+t[1]+t[2]>6)return}throw Error("Empty graphics frame")}function km(){ia=!0,Ji=1,Hr=!0,de.gpu.setRenderTarget(null),de.lighting.reset(),Ac(0)}function Cc(){try{At.render(),Hr&&Am()}catch(n){if(!de.tier||de.gpu.getContext().isContextLost())throw n;console.warn("Switching to Lite graphics",n),km(),At.render(),Am(),Ee()&&At.msg("Switched to Lite graphics",3)}Hr=!1}function ra(n){console.warn("Game paused",n),Wr=!1,Qe?.transport("suspend"),Bs("title"),fe("status",de?At?Tc?"Graphics interrupted. Waiting for the browser to reconnect\u2026":"Game interrupted \xB7 "+String(n.message||n).slice(0,85):"Loading failed \xB7 "+String(n.message||n).slice(0,100):"WebGL 2 unavailable. Try enabling graphics acceleration or another browser."),se("start").disabled=!1,fe("start",ia?"Reload":"Retry in Lite"),An("start",()=>{location.hash="lite",location.reload()})}function mM(n){n.preventDefault(),Tc=!0,Rm=Ee()||dn==="pause"&&!se("leave").hidden,ra(Error("Graphics context lost"))}function gM(){if(Tc=!1,!!At)try{km(),Cc(),Wr=!0,An("start",ks),fe("start","Start game"),fe("status","Graphics restored in Lite mode."),Rm&&(fe("heading","Graphics restored"),fe("objective","Resume in Lite mode \xB7 "+At.goal),Os("leave",!0),fe("resume","Resume"),Bs("pause"),se("resume").focus())}catch(n){ra(n)}}function Vm(n){if(requestAnimationFrame(Vm),!!Wr)try{xM(n)}catch(t){ra(t)}}function xM(n){let t=Math.min(.125,Math.max(0,(n-wc)/1e3));wc=n;let e=pM(t);if(Ee()){if((re.auto||re.quality===-1)&&++Qo>6&&n-ta>2800){let i=Qo*1e3/(n-ta),s=re.auto?ot(Ji+(i<34?-.09:i>55?.04:0),.55,1):1;if(kr()===-1){let r=Lu(i,de.tier,Ji);r!==de.tier&&Ac(r)}s!==Ji&&(Ji=s,sa()),ta=n,Qo=0}for(;t>0;){let i=Math.min(t,.016666666666666666);At.tick(i,e),t-=i}if(Ee()){if(Qe.ctx)try{Qe.update(At)}catch(i){Qe.disable(i)}Cc(),Bm()}}}async function vM(){try{de=new hc(zn,kr()),sa(),Qe=new uc(re),Im(),zn.addEventListener("webglcontextlost",mM),zn.addEventListener("webglcontextrestored",gM),Lu=nu(de.profile.start,de.profile.max),Cm=await jd(),await de.load(n=>fe("status",n===1?"Getting Bucky ready\u2026":"Stocking shelves\u2026 "+Math.round(n*100)+"%")),Ac(kr()===-1?de.profile.start:kr()),Qe.lips=de.lipTracks,At=new Mc(de,Qe,rm(de),hM),Mm(de,At,Ee),requestAnimationFrame(Vm),fe("status","Checking graphics\u2026"),Cc(),fe("status",ia?"Lite graphics active \xB7 WASD to move \xB7 E to interact":"WASD to move \xB7 Mouse or arrow keys to look \xB7 E to interact"),An("start",ks),Wr=!0,se("start").disabled=!1,fe("start","Start game")}catch(n){ra(n)}}vM();})();
