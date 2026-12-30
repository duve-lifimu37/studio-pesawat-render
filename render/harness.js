(()=>{var Pf=0,Eu=1,kf=2;var fs=1,Cf=2,mr=3,Oa=0,Un=1,Ct=2,ds=0,Ba=1,Ao=2,Su=3,Tu=4,If=5;var ps=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,Of=201,Bf=202,Hf=203,wu=204,Au=205,Gf=206,zf=207,Vf=208,Wf=209,Xf=210,Kf=211,jf=212,qf=213,Yf=214,Hl=0,Gl=1,zl=2,Zs=3,Vl=4,Wl=5,Xl=6,Kl=7,Ru=0,Jf=1,Zf=2,$i=0,Pu=1,ku=2,Cu=3,Ro=4,Iu=5,Lu=6,Du=7;var Nu=300,ya=301,Ha=302,Po=303,ko=304,Ia=1e3,zi=1001,jl=1002,fn=1003,vc=1004;var Uu=1005;var Kn=1006,$f=1007;var ms=1008;var ti=1009,Fu=1010,Ou=1011,gr=1012,Ec=1013,Di=1014,Jn=1015,Ni=1016,Sc=1017,Tc=1018,gs=1020,Bu=35902,Hu=35899,Gu=1021,zu=1022,Ui=1023,Xi=1026,Qi=1027,wc=1028,Ac=1029,Ga=1030,Rc=1031;var Pc=1033,Co=33776,Io=33777,Lo=33778,Do=33779,kc=35840,Cc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,No=37490,Bc=37491,Hc=37808,Gc=37809,zc=37810,Vc=37811,Wc=37812,Xc=37813,Kc=37814,jc=37815,qc=37816,Yc=37817,Jc=37818,Zc=37819,$c=37820,Qc=37821,e0=36492,t0=36494,n0=36495,i0=36283,a0=36284,Uo=36285,s0=36286;var qr=2300,ql=2301,Ol=2302,fu=2303,du=2400,pu=2401,mu=2402;var Qf=3200;var r0=0,ed=1,_a="",Dn="srgb",Yr="srgb-linear",Jr="linear",Kt="srgb";var Bl=7680;var td=519,nd=512,id=513,ad=514,Vu=515,sd=516,rd=517,Wu=518,Xu=519,Ku=35044;var ju="300 es",_i=2e3,$s=2001;function Jp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function $p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){let n=Zr("canvas");return n.style.display="block",n}var Hh={},Qs=null;function $r(...n){let e="THREE."+n.shift();Qs?Qs("log",e,...n):console.log(e,...n)}function ld(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=ld(n);let e="THREE."+n.shift();if(Qs)Qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=ld(n);let e="THREE."+n.shift();if(Qs)Qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vi(...n){let e=n.join(" ");e in Hh||(Hh[e]=!0,ft(...n))}function cd(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var ud={[Hl]:Hl,[zl]:Xl,[Vl]:Vl,[Zs]:Wl,[Gl]:Gl,[Xl]:zl,[Kl]:Kl,[Wl]:Zs},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,Wr=Math.PI/180,er=180/Math.PI;function Ma(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function qu(n,e){return(n%e+e)%e}function Qp(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function em(n,e,t){return n!==e?(t-n)/(e-n):0}function Xr(n,e,t){return(1-t)*n+t*e}function tm(n,e,t,i){return Xr(n,e,1-Math.exp(-t*i))}function nm(n,e=1){return e-Math.abs(qu(n,e*2)-e)}function im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function am(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rm(n,e){return n+Math.random()*(e-n)}function om(n){return n*(.5-Math.random())}function lm(n){n!==void 0&&(Gh=n);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(n){return n*Wr}function um(n){return n*er}function hm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Fo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dm(n,e,t,i,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),u=s((e+i)/2),c=r((e+i)/2),m=s((e-i)/2),f=r((e-i)/2),p=s((i-e)/2),h=r((i-e)/2);switch(a){case"XYX":n.set(o*c,l*m,l*f,o*u);break;case"YZY":n.set(l*f,o*c,l*m,o*u);break;case"ZXZ":n.set(l*m,l*f,o*c,o*u);break;case"XZX":n.set(o*c,l*h,l*p,o*u);break;case"YXY":n.set(l*p,o*c,l*h,o*u);break;case"ZYZ":n.set(l*h,l*p,o*c,o*u);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function o0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=o0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ju(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=o0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var va={DEG2RAD:Wr,RAD2DEG:er,generateUUID:Ma,clamp:At,euclideanModulo:qu,mapLinear:Qp,inverseLerp:em,lerp:Xr,damp:tm,pingpong:nm,smoothstep:im,smootherstep:am,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:lm,degToRad:cm,radToDeg:um,isPowerOfTwo:hm,ceilPowerOfTwo:fm,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:dm,normalize:Ju,denormalize:Yu},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],u=i[a+1],c=i[a+2],m=i[a+3],f=s[r+0],p=s[r+1],h=s[r+2],g=s[r+3];if(m!==g||l!==f||u!==p||c!==h){let b=l*f+u*p+c*h+m*g;b<0&&(f=-f,p=-p,h=-h,g=-g,b=-b);let x=1-o;if(b<.9995){let y=Math.acos(b),S=Math.sin(y);x=Math.sin(x*y)/S,o=Math.sin(o*y)/S,l=l*x+f*o,u=u*x+p*o,c=c*x+h*o,m=m*x+g*o}else{l=l*x+f*o,u=u*x+p*o,c=c*x+h*o,m=m*x+g*o;let y=1/Math.sqrt(l*l+u*u+c*c+m*m);l*=y,u*=y,c*=y,m*=y}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,a,s,r){let o=i[a],l=i[a+1],u=i[a+2],c=i[a+3],m=s[r],f=s[r+1],p=s[r+2],h=s[r+3];return e[t]=o*h+c*m+l*p-u*f,e[t+1]=l*h+c*f+u*m-o*p,e[t+2]=u*h+c*p+o*f-l*m,e[t+3]=c*h-o*m-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(a/2),m=o(s/2),f=l(i/2),p=l(a/2),h=l(s/2);switch(r){case"XYZ":this._x=f*c*m+u*p*h,this._y=u*p*m-f*c*h,this._z=u*c*h+f*p*m,this._w=u*c*m-f*p*h;break;case"YXZ":this._x=f*c*m+u*p*h,this._y=u*p*m-f*c*h,this._z=u*c*h-f*p*m,this._w=u*c*m+f*p*h;break;case"ZXY":this._x=f*c*m-u*p*h,this._y=u*p*m+f*c*h,this._z=u*c*h+f*p*m,this._w=u*c*m-f*p*h;break;case"ZYX":this._x=f*c*m-u*p*h,this._y=u*p*m+f*c*h,this._z=u*c*h-f*p*m,this._w=u*c*m+f*p*h;break;case"YZX":this._x=f*c*m+u*p*h,this._y=u*p*m+f*c*h,this._z=u*c*h-f*p*m,this._w=u*c*m-f*p*h;break;case"XZY":this._x=f*c*m-u*p*h,this._y=u*p*m-f*c*h,this._z=u*c*h+f*p*m,this._w=u*c*m+f*p*h;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],c=t[6],m=t[10],f=i+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(r-a)*p}else if(i>o&&i>m){let p=2*Math.sqrt(1+i-o-m);this._w=(c-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+u)/p}else if(o>m){let p=2*Math.sqrt(1+o-i-m);this._w=(s-u)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+m-i-o);this._w=(r-a)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*o+a*u-s*l,this._y=a*c+r*l+s*o-i*u,this._z=s*c+r*u+i*l-a*o,this._w=r*c-i*o-a*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*a-o*i),c=2*(o*t-s*a),m=2*(s*i-r*t);return this.x=t+l*u+r*m-o*c,this.y=i+l*c+o*u-s*m,this.z=a+l*m+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return B0.copy(this).projectOnVector(e),this.sub(B0)}reflect(e){return this.sub(B0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},B0=new O,zh=new Gn,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,u)}set(e,t,i,a,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=a,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],c=i[4],m=i[7],f=i[2],p=i[5],h=i[8],g=a[0],b=a[3],x=a[6],y=a[1],S=a[4],M=a[7],T=a[2],v=a[5],E=a[8];return s[0]=r*g+o*y+l*T,s[3]=r*b+o*S+l*v,s[6]=r*x+o*M+l*E,s[1]=u*g+c*y+m*T,s[4]=u*b+c*S+m*v,s[7]=u*x+c*M+m*E,s[2]=f*g+p*y+h*T,s[5]=f*b+p*S+h*v,s[8]=f*x+p*M+h*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*o*u-i*s*c+i*o*l+a*s*u-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],m=c*r-o*u,f=o*l-c*s,p=u*s-r*l,h=t*m+i*f+a*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/h;return e[0]=m*g,e[1]=(a*u-c*i)*g,e[2]=(o*i-a*r)*g,e[3]=f*g,e[4]=(c*t-a*l)*g,e[5]=(a*s-o*t)*g,e[6]=p*g,e[7]=(i*l-u*t)*g,e[8]=(r*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*r+u*o)+r+e,-a*u,a*l,-a*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(H0.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(H0.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(H0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},H0=new _t,Vh=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let n={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Kt&&(a.r=ma(a.r),a.g=ma(a.g),a.b=ma(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Kt&&(a.r=Js(a.r),a.g=Js(a.g),a.b=Js(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===_a?Jr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yr]:{primaries:e,whitePoint:i,transfer:Jr,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Lt=pm();function ma(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=Zr("canvas")),Is.width=e.width,Is.height=e.height;let a=Is.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ma(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ma(t[i]/255)*255):t[i]=ma(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(G0(a[r].image)):s.push(G0(a[r]))}else s=G0(a);i.url=s}return t||(e.images[this.uuid]=i),i}};function G0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var gm=0,z0=new O,jn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,a=zi,s=Kn,r=ms,o=Ui,l=ti,u=n.DEFAULT_ANISOTROPY,c=_a){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ma(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(z0).x}get height(){return this.source.getSize(z0).y}get depth(){return this.source.getSize(z0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Nu;jn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s,l=e.elements,u=l[0],c=l[4],m=l[8],f=l[1],p=l[5],h=l[9],g=l[2],b=l[6],x=l[10];if(Math.abs(c-f)<.01&&Math.abs(m-g)<.01&&Math.abs(h-b)<.01){if(Math.abs(c+f)<.1&&Math.abs(m+g)<.1&&Math.abs(h+b)<.1&&Math.abs(u+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(u+1)/2,M=(p+1)/2,T=(x+1)/2,v=(c+f)/4,E=(m+g)/4,w=(h+b)/4;return S>M&&S>T?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=v/i,s=E/i):M>T?M<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(M),i=v/a,s=w/a):T<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(T),i=E/s,a=w/s),this.set(i,a,s,t),this}let y=Math.sqrt((b-h)*(b-h)+(m-g)*(m-g)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(b-h)/y,this.y=(m-g)/y,this.z=(f-c)/y,this.w=Math.acos((u+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=new jn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qr=class extends jn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=fn,this.minFilter=fn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends jn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=fn,this.minFilter=fn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,s,r,o,l,u,c,m,f,p,h,g,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,u,c,m,f,p,h,g,b)}set(e,t,i,a,s,r,o,l,u,c,m,f,p,h,g,b){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=a,x[1]=s,x[5]=r,x[9]=o,x[13]=l,x[2]=u,x[6]=c,x[10]=m,x[14]=f,x[3]=p,x[7]=h,x[11]=g,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),r=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),c=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let f=r*c,p=r*m,h=o*c,g=o*m;t[0]=l*c,t[4]=-l*m,t[8]=u,t[1]=p+h*u,t[5]=f-g*u,t[9]=-o*l,t[2]=g-f*u,t[6]=h+p*u,t[10]=r*l}else if(e.order==="YXZ"){let f=l*c,p=l*m,h=u*c,g=u*m;t[0]=f+g*o,t[4]=h*o-p,t[8]=r*u,t[1]=r*m,t[5]=r*c,t[9]=-o,t[2]=p*o-h,t[6]=g+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*c,p=l*m,h=u*c,g=u*m;t[0]=f-g*o,t[4]=-r*m,t[8]=h+p*o,t[1]=p+h*o,t[5]=r*c,t[9]=g-f*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*c,p=r*m,h=o*c,g=o*m;t[0]=l*c,t[4]=h*u-p,t[8]=f*u+g,t[1]=l*m,t[5]=g*u+f,t[9]=p*u-h,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,p=r*u,h=o*l,g=o*u;t[0]=l*c,t[4]=g-f*m,t[8]=h*m+p,t[1]=m,t[5]=r*c,t[9]=-o*c,t[2]=-u*c,t[6]=p*m+h,t[10]=f-g*m}else if(e.order==="XZY"){let f=r*l,p=r*u,h=o*l,g=o*u;t[0]=l*c,t[4]=-m,t[8]=u*c,t[1]=f*m+g,t[5]=r*c,t[9]=p*m-h,t[2]=h*m-p,t[6]=o*c,t[10]=g*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,xm)}lookAt(e,t,i){let a=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ra.crossVectors(i,oi),Ra.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ra.crossVectors(i,oi)),Ra.normalize(),sl.crossVectors(oi,Ra),a[0]=Ra.x,a[4]=sl.x,a[8]=oi.x,a[1]=Ra.y,a[5]=sl.y,a[9]=oi.y,a[2]=Ra.z,a[6]=sl.z,a[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],c=i[1],m=i[5],f=i[9],p=i[13],h=i[2],g=i[6],b=i[10],x=i[14],y=i[3],S=i[7],M=i[11],T=i[15],v=a[0],E=a[4],w=a[8],C=a[12],R=a[1],I=a[5],N=a[9],D=a[13],V=a[2],K=a[6],B=a[10],G=a[14],ne=a[3],Z=a[7],se=a[11],Ee=a[15];return s[0]=r*v+o*R+l*V+u*ne,s[4]=r*E+o*I+l*K+u*Z,s[8]=r*w+o*N+l*B+u*se,s[12]=r*C+o*D+l*G+u*Ee,s[1]=c*v+m*R+f*V+p*ne,s[5]=c*E+m*I+f*K+p*Z,s[9]=c*w+m*N+f*B+p*se,s[13]=c*C+m*D+f*G+p*Ee,s[2]=h*v+g*R+b*V+x*ne,s[6]=h*E+g*I+b*K+x*Z,s[10]=h*w+g*N+b*B+x*se,s[14]=h*C+g*D+b*G+x*Ee,s[3]=y*v+S*R+M*V+T*ne,s[7]=y*E+S*I+M*K+T*Z,s[11]=y*w+S*N+M*B+T*se,s[15]=y*C+S*D+M*G+T*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],m=e[6],f=e[10],p=e[14],h=e[3],g=e[7],b=e[11],x=e[15],y=l*p-u*f,S=o*p-u*m,M=o*f-l*m,T=r*p-u*c,v=r*f-l*c,E=r*m-o*c;return t*(g*y-b*S+x*M)-i*(h*y-b*T+x*v)+a*(h*S-g*T+x*E)-s*(h*M-g*v+b*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-o*u)-i*(s*c-o*l)+a*(s*u-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],m=e[9],f=e[10],p=e[11],h=e[12],g=e[13],b=e[14],x=e[15],y=t*o-i*r,S=t*l-a*r,M=t*u-s*r,T=i*l-a*o,v=i*u-s*o,E=a*u-s*l,w=c*g-m*h,C=c*b-f*h,R=c*x-p*h,I=m*b-f*g,N=m*x-p*g,D=f*x-p*b,V=y*D-S*N+M*I+T*R-v*C+E*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return e[0]=(o*D-l*N+u*I)*K,e[1]=(a*N-i*D-s*I)*K,e[2]=(g*E-b*v+x*T)*K,e[3]=(f*v-m*E-p*T)*K,e[4]=(l*R-r*D-u*C)*K,e[5]=(t*D-a*R+s*C)*K,e[6]=(b*M-h*E-x*S)*K,e[7]=(c*E-f*M+p*S)*K,e[8]=(r*N-o*R+u*w)*K,e[9]=(i*R-t*N-s*w)*K,e[10]=(h*v-g*M+x*y)*K,e[11]=(m*M-c*v-p*y)*K,e[12]=(o*C-r*I-l*w)*K,e[13]=(t*I-i*C+a*w)*K,e[14]=(g*S-h*T-b*y)*K,e[15]=(c*T-m*S+f*y)*K,this}scale(e){let t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+i,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+i,c*l-a*r,0,u*l-a*o,c*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,u=s+s,c=r+r,m=o+o,f=s*u,p=s*c,h=s*m,g=r*c,b=r*m,x=o*m,y=l*u,S=l*c,M=l*m,T=i.x,v=i.y,E=i.z;return a[0]=(1-(g+x))*T,a[1]=(p+M)*T,a[2]=(h-S)*T,a[3]=0,a[4]=(p-M)*v,a[5]=(1-(f+x))*v,a[6]=(b+y)*v,a[7]=0,a[8]=(h+S)*E,a[9]=(b-y)*E,a[10]=(1-(f+g))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=Ls.set(a[0],a[1],a[2]).length(),o=Ls.set(a[4],a[5],a[6]).length(),l=Ls.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Ri.copy(this);let u=1/r,c=1/o,m=1/l;return Ri.elements[0]*=u,Ri.elements[1]*=u,Ri.elements[2]*=u,Ri.elements[4]*=c,Ri.elements[5]*=c,Ri.elements[6]*=c,Ri.elements[8]*=m,Ri.elements[9]*=m,Ri.elements[10]*=m,t.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,s,r,o=_i,l=!1){let u=this.elements,c=2*s/(t-e),m=2*s/(i-a),f=(t+e)/(t-e),p=(i+a)/(i-a),h,g;if(l)h=s/(r-s),g=r*s/(r-s);else if(o===_i)h=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===$s)h=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=_i,l=!1){let u=this.elements,c=2/(t-e),m=2/(i-a),f=-(t+e)/(t-e),p=-(i+a)/(i-a),h,g;if(l)h=1/(r-s),g=r/(r-s);else if(o===_i)h=-2/(r-s),g=-(r+s)/(r-s);else if(o===$s)h=-1/(r-s),g=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=h,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ls=new O,Ri=new jt,bm=new O(0,0,0),xm=new O(1,1,1),Ra=new O,sl=new O,oi=new O,Xh=new jt,Kh=new Gn,ga=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],u=a[5],c=a[9],m=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-At(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ga.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,jh=new O,Ds=new Gn,ua=new jt,rl=new O,Lr=new O,_m=new O,Mm=new Gn,qh=new O(1,0,0),Yh=new O(0,1,0),Jh=new O(0,0,1),Zh={type:"added"},vm={type:"removed"},Ns={type:"childadded",child:null},V0={type:"childremoved",child:null},W0=!0,X0=!0,Rn=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new ga,i=new Gn,a=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new jt},normalMatrix:{value:new _t}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=W0,this.matrixWorldAutoUpdate=X0,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ua.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rl.copy(e):rl.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ua.lookAt(Lr,rl,this.up):ua.lookAt(rl,Lr,this.up),this.quaternion.setFromRotationMatrix(ua),a&&(ua.extractRotation(a.matrixWorld),Ds.setFromRotationMatrix(ua),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),V0.child=e,this.dispatchEvent(V0),V0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let m=l[u];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),m=r(e.shapes),f=r(e.skeletons),p=r(e.animations),h=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=a,i;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),X0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),X0=e}};Rn.DEFAULT_UP=new O(0,1,0);var J=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let g of e.hand.values()){let b=t.getJointPose(g,i),x=this._getHandJoint(u,g);b!==null&&(x.matrix.fromArray(b.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=b.radius),x.visible=b!==null}let c=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=c.position.distanceTo(m.position),p=.02,h=.005;u.inputState.pinching&&f>p+h?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-h&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new J;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},is={h:0,s:0,l:0};function K0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Lt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Lt.workingColorSpace){if(e=qu(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=K0(r,s,e+1/3),this.g=K0(r,s,e),this.b=K0(r,s,e-1/3)}return Lt.colorSpaceToWorking(this,a),this}setStyle(e,t=Dn){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let i=hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Lt.workingToColorSpace(Hn.copy(this),e),Math.round(At(Hn.r*255,0,255))*65536+Math.round(At(Hn.g*255,0,255))*256+Math.round(At(Hn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,a=Hn.g,s=Hn.b,r=Math.max(i,a,s),o=Math.min(i,a,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let m=r-o;switch(u=c<=.5?m/(r+o):m/(2-r-o),r){case i:l=(a-s)/m+(a<s?6:0);break;case a:l=(s-i)/m+2;break;case s:l=(i-a)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Dn){Lt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,a=Hn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(is),Pi.s===0&&(Pi.h=is.h),is.s===0&&(is.h=Pi.h);let i=Xr(Pi.h,is.h,t),a=Xr(Pi.s,is.s,t),s=Xr(Pi.l,is.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new ct;ct.NAMES=hd;var to=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ei=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ga,this.environmentIntensity=1,this.environmentRotation=new ga,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new O,ha=new O,j0=new O,fa=new O,Us=new O,Fs=new O,$h=new O,q0=new O,Y0=new O,J0=new O,Z0=new Jt,$0=new Jt,Q0=new Jt,ir=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),ki.subVectors(e,t),a.cross(ki);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){ki.subVectors(a,t),ha.subVectors(i,t),j0.subVectors(e,t);let r=ki.dot(ki),o=ki.dot(ha),l=ki.dot(j0),u=ha.dot(ha),c=ha.dot(j0),m=r*u-o*o;if(m===0)return s.set(0,0,0),null;let f=1/m,p=(u*l-o*c)*f,h=(r*c-o*l)*f;return s.set(1-p-h,h,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,fa)===null?!1:fa.x>=0&&fa.y>=0&&fa.x+fa.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,fa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fa.x),l.addScaledVector(r,fa.y),l.addScaledVector(o,fa.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return Z0.setScalar(0),$0.setScalar(0),Q0.setScalar(0),Z0.fromBufferAttribute(e,t),$0.fromBufferAttribute(e,i),Q0.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Z0,s.x),r.addScaledVector($0,s.y),r.addScaledVector(Q0,s.z),r}static isFrontFacing(e,t,i,a){return ki.subVectors(i,t),ha.subVectors(e,t),ki.cross(ha).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),ki.cross(ha).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,s=this.c,r,o;Us.subVectors(a,i),Fs.subVectors(s,i),q0.subVectors(e,i);let l=Us.dot(q0),u=Fs.dot(q0);if(l<=0&&u<=0)return t.copy(i);Y0.subVectors(e,a);let c=Us.dot(Y0),m=Fs.dot(Y0);if(c>=0&&m<=c)return t.copy(a);let f=l*m-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(i).addScaledVector(Us,r);J0.subVectors(e,s);let p=Us.dot(J0),h=Fs.dot(J0);if(h>=0&&p<=h)return t.copy(s);let g=p*u-l*h;if(g<=0&&u>=0&&h<=0)return o=u/(u-h),t.copy(i).addScaledVector(Fs,o);let b=c*h-p*m;if(b<=0&&m-c>=0&&p-h>=0)return $h.subVectors(s,a),o=(m-c)/(m-c+(p-h)),t.copy(a).addScaledVector($h,o);let x=1/(b+g+f);return r=g*x,o=f*x,t.copy(i).addScaledVector(Us,r).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Ci):Ci.fromBufferAttribute(s,r),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Dr),ll.subVectors(this.max,Dr),Os.subVectors(e.a,Dr),Bs.subVectors(e.b,Dr),Hs.subVectors(e.c,Dr),!eu(Sm,Os,Bs,Hs,ll)))return!1;Pa.subVectors(Bs,Os),ka.subVectors(Hs,Bs),as.subVectors(Os,Hs);let t=[0,-Pa.z,Pa.y,0,-ka.z,ka.y,0,-as.z,as.y,Pa.z,0,-Pa.x,ka.z,0,-ka.x,as.z,0,-as.x,-Pa.y,Pa.x,0,-ka.y,ka.x,0,-as.y,as.x,0];return eu(t,Os,Bs,Hs,ll)?(cl.crossVectors(Pa,ka),t=[cl.x,cl.y,cl.z],eu(t,Os,Bs,Hs,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new O,new O,new O,new O,new O,new O,new O,new O],Ci=new O,ol=new ji,Os=new O,Bs=new O,Hs=new O,Pa=new O,ka=new O,as=new O,Dr=new O,ll=new O,cl=new O,ss=new O,Sm=[1,0,0,0,1,0,0,0,1];function eu(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){ss.fromArray(n,s);let o=a.x*Math.abs(ss.x)+a.y*Math.abs(ss.y)+a.z*Math.abs(ss.z),l=e.dot(ss),u=t.dot(ss),c=i.dot(ss);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var yn=new O,ul=new xe,Tm=0,Qn=class extends Ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?o0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.array)}};var ar=class extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sr=class extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},wm=new ji,Nr=new O,tu=new O,ba=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wm.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Nr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(tu)),this.expandByPoint(Nr.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,yi=new jt,nu=new Rn,Gs=new O,li=new ji,Ur=new ji,Hi=new O,hl=new O,fl=new O,cn=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?sr:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new _t().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let s=t[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,li.min),fl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(hl.addVectors(li.min,Ur.min),fl.addVectors(li.max,Ur.max),li.expandByPoint(hl),li.expandByPoint(fl)):(li.expandByPoint(Ur.min),li.expandByPoint(Ur.max))}li.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Hi.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Hi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Hi.fromBufferAttribute(o,u),l&&(Gs.fromBufferAttribute(e,u),Hi.add(Gs)),a=Math.max(a,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let c=new O,m=new O,f=new O,p=new xe,h=new xe,g=new xe,b=new O,x=new O;function y(C,R,I){u[C]=u[R]=u[I]=1,c.fromBufferAttribute(i,C),m.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,C),h.fromBufferAttribute(s,R),g.fromBufferAttribute(s,I),m.sub(c),f.sub(c),h.sub(p),g.sub(p);let N=1/(h.x*g.y-g.x*h.y);isFinite(N)&&(b.copy(m).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(N),x.copy(f).multiplyScalar(h.x).addScaledVector(m,-g.x).multiplyScalar(N),o[C].add(b),o[R].add(b),o[I].add(b),l[C].add(x),l[R].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let I=S[C],N=I.start,D=I.count;for(let V=N,K=Math.min(e.count,N+D);V<K;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new O,T=new O,v=new O,E=new O;function w(C){v.fromBufferAttribute(a,C),E.copy(v);let R=o[C];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(E.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(E,M).normalize()),T.crossVectors(E,R);let N=T.dot(l[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,R=i.count;C<R;++C)u[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let a=new O,s=new O,r=new O,o=new O,l=new O,u=new O,c=new O,m=new O;if(e)for(let f=0,p=e.count;f<p;f+=3){let h=e.getX(f+0),g=e.getX(f+1),b=e.getX(f+2);a.fromBufferAttribute(t,h),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),c.subVectors(r,s),m.subVectors(a,s),c.cross(m),o.fromBufferAttribute(i,h),l.fromBufferAttribute(i,g),u.fromBufferAttribute(i,b),o.add(c),l.add(c),u.add(c),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(b,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),m.subVectors(a,s),c.cross(m),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,m=o.normalized,f=new u.constructor(l.length*c),p=0,h=0;for(let g=0,b=l.length;g<b;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*c;for(let x=0;x<c;x++)f[h++]=u[p++]}return new Qn(f,c,m)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=e(l,i);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,m=u.length;c<m;c++){let f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let m=0,f=u.length;m<f;m++){let p=u[m];c.push(p.toJSON(e.data))}c.length>0&&(a[l]=c,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(t))}let s=e.morphAttributes;for(let u in s){let c=[],m=s[u];for(let f=0,p=m.length;f<p;f++)c.push(m[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let m=r[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ma()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Qh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ma()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Xn=new O,rr=class n{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a,this._normalizationScale=e!==void 0?o0(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.data.array)}},iu=new O,Rm=new O,Pm=new _t,Ii=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=iu.subVectors(i,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(iu),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pm.getNormalMatrix(e),a=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},km=0,qi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ma(),this.name="",this.type="Material",this.blending=Ba,this.side=Oa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Au,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bl,this.stencilZFail=Bl,this.stencilZPass=Bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},or=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zs,Fr=new O,Vs=new O,Ws=new O,Xs=new xe,Or=new xe,fd=new jt,dl=new O,Br=new O,pl=new O,ef=new xe,au=new xe,tf=new xe,io=class extends Rn{constructor(e=new or){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new cn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new no(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new rr(i,3,0,!1)),zs.setAttribute("uv",new rr(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);let i=this.material.rotation,a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));let r=this.center;ml(dl.set(-.5,-.5,0),Ws,r,Vs,a,s),ml(Br.set(.5,-.5,0),Ws,r,Vs,a,s),ml(pl.set(.5,.5,0),Ws,r,Vs,a,s),ef.set(0,0),au.set(1,0),tf.set(1,1);let o=e.ray.intersectTriangle(dl,Br,pl,!1,Fr);if(o===null&&(ml(Br.set(-.5,.5,0),Ws,r,Vs,a,s),au.set(0,1),o=e.ray.intersectTriangle(dl,pl,Br,!1,Fr),o===null))return;let l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:ir.getInterpolation(Fr,dl,Br,pl,ef,au,tf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ml(n,e,t,i,a,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(Or.x=s*Xs.x-a*Xs.y,Or.y=a*Xs.x+s*Xs.y):Or.copy(Xs),n.copy(e),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(fd)}var pa=new O,su=new O,gl=new O,bl=new O,ao=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pa.copy(this.origin).addScaledVector(this.direction,t),pa.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){su.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(su);let s=e.distanceTo(t)*.5,r=-this.direction.dot(gl),o=bl.dot(this.direction),l=-bl.dot(gl),u=bl.lengthSq(),c=Math.abs(1-r*r),m,f,p,h;if(c>0)if(m=r*l-o,f=r*o-l,h=s*c,m>=0)if(f>=-h)if(f<=h){let g=1/c;m*=g,f*=g,p=m*(m+r*f+2*o)+f*(r*m+f+2*l)+u}else f=s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*l)+u;else f=-s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*l)+u;else f<=-h?(m=Math.max(0,-(-r*s+o)),f=m>0?-s:Math.min(Math.max(-s,-l),s),p=-m*m+f*(f+2*l)+u):f<=h?(m=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(m=Math.max(0,-(r*s+o)),f=m>0?s:Math.min(Math.max(-s,-l),s),p=-m*m+f*(f+2*l)+u);else f=r>0?-s:s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(su).addScaledVector(gl,f),p}intersectSphere(e,t){if(e.radius<0)return null;pa.subVectors(e.center,this.origin);let i=pa.dot(this.direction),a=pa.dot(pa)-i*i,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,a=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,a=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,pa)!==null}intersectTriangle(e,t,i,a,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,m=e.x-r.x,f=e.y-r.y,p=e.z-r.z,h=t.x-r.x,g=t.y-r.y,b=t.z-r.z,x=i.x-r.x,y=i.y-r.y,S=i.z-r.z,M=Math.abs(l),T=Math.abs(u),v=Math.abs(c),E,w,C,R,I,N,D,V,K,B,G,ne;if(M>=T&&M>=v?(C=l,N=m,K=h,ne=x,l>=0?(E=u,w=c,R=f,I=p,D=g,V=b,B=y,G=S):(E=c,w=u,R=p,I=f,D=b,V=g,B=S,G=y)):T>=v?(C=u,N=f,K=g,ne=y,u>=0?(E=c,w=l,R=p,I=m,D=b,V=h,B=S,G=x):(E=l,w=c,R=m,I=p,D=h,V=b,B=x,G=S)):(C=c,N=p,K=b,ne=S,c>=0?(E=l,w=u,R=m,I=f,D=h,V=g,B=x,G=y):(E=u,w=l,R=f,I=m,D=g,V=h,B=y,G=x)),C===0)return null;let Z=E/C,se=w/C,Ee=1/C,Le=R-Z*N,Ge=I-se*N,le=D-Z*K,Pe=V-se*K,Oe=B-Z*ne,Ze=G-se*ne,$=Oe*Pe-Ze*le,ve=Le*Ze-Ge*Oe,Ve=le*Ge-Pe*Le;if(a){if($<0||ve<0||Ve<0)return null}else if(($<0||ve<0||Ve<0)&&($>0||ve>0||Ve>0))return null;let He=$+ve+Ve;if(He===0)return null;let tt=Ee*($*N+ve*K+Ve*ne);return(He>0?tt<0:tt>0)?null:this.at(tt/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ga,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new jt,rs=new ao,xl=new ba,af=new O,yl=new O,_l=new O,Ml=new O,sf=new O,rf=new O,of=new O,vl=new xe,El=new xe,Sl=new xe,ru=new Jt,Tl=new Jt,lf=new O,wl=new O,Vt=class extends Rn{constructor(e=new cn,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Tl.setScalar(0);for(let u=0,c=r.length;u<c;u++){let m=l[u];m!==0&&(ru.fromBufferAttribute(r[u],t),o?Tl.addScaledVector(ru,m):Tl.addScaledVector(ru.sub(i),m))}i.add(Tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!(xl.containsPoint(rs.origin)===!1&&(rs.intersectSphere(xl,af)===null||rs.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(nf.copy(s).invert(),rs.copy(e.ray).applyMatrix4(nf),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,m=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let h=0,g=f.length;h<g;h++){let b=f[h],x=r[b.materialIndex],y=Math.max(b.start,p.start),S=Math.min(o.count,Math.min(b.start+b.count,p.start+p.count));for(let M=y,T=S;M<T;M+=3){let v=o.getX(M),E=o.getX(M+1),w=o.getX(M+2);a=Al(this,x,e,i,u,c,m,v,E,w),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let b=h,x=g;b<x;b+=3){let y=o.getX(b),S=o.getX(b+1),M=o.getX(b+2);a=Al(this,r,e,i,u,c,m,y,S,M),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let h=0,g=f.length;h<g;h++){let b=f[h],x=r[b.materialIndex],y=Math.max(b.start,p.start),S=Math.min(l.count,Math.min(b.start+b.count,p.start+p.count));for(let M=y,T=S;M<T;M+=3){let v=M,E=M+1,w=M+2;a=Al(this,x,e,i,u,c,m,v,E,w),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let b=h,x=g;b<x;b+=3){let y=b,S=b+1,M=b+2;a=Al(this,r,e,i,u,c,m,y,S,M),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}}};function Cm(n,e,t,i,a,s,r,o){let l;if(e.side===Un?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===Oa,o),l===null)return null;wl.copy(o),wl.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(wl);return u<t.near||u>t.far?null:{distance:u,point:wl.clone(),object:n}}function Al(n,e,t,i,a,s,r,o,l,u){n.getVertexAttribute("position",o,yl),n.getVertexAttribute("position",l,_l),n.getVertexAttribute("position",u,Ml);let c=Cm(n,e,t,i,yl,_l,Ml,lf);if(c){let m=new O;ir.getBarycoord(lf,yl,_l,Ml,m),a&&(n.getVertexAttribute("uv",o,vl),n.getVertexAttribute("uv",l,El),n.getVertexAttribute("uv",u,Sl),c.uv=new xe().addScaledVector(vl,m.x).addScaledVector(El,m.y).addScaledVector(Sl,m.z)),s&&(n.getVertexAttribute("uv1",o,vl),n.getVertexAttribute("uv1",l,El),n.getVertexAttribute("uv1",u,Sl),c.uv1=new xe().addScaledVector(vl,m.x).addScaledVector(El,m.y).addScaledVector(Sl,m.z)),r&&(n.getVertexAttribute("normal",o,sf),n.getVertexAttribute("normal",l,rf),n.getVertexAttribute("normal",u,of),c.normal=new O().addScaledVector(sf,m.x).addScaledVector(rf,m.y).addScaledVector(of,m.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new O,materialIndex:0};ir.getNormal(yl,_l,Ml,f.normal),c.face=f,c.barycoord=m}return c}var so=class extends jn{constructor(e=null,t=1,i=1,a,s,r,o,l,u=fn,c=fn,m,f){super(null,r,o,l,u,c,a,s,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Qn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new jt,cf=new jt,Rl=[],uf=new ji,Im=new jt,Hr=new Vt,Gr=new ba,cr=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),uf.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Gr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Ks),cf.multiplyMatrices(i,Ks),Hr.matrixWorld=cf,Hr.raycast(e,Rl);for(let r=0,o=Rl.length;r<o;r++){let l=Rl[r];l.instanceId=s,l.object=this,t.push(l)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(a*this.count),a,this.count,wc,Jn));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<i.length;u++)r+=i[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new ba,Lm=new xe(.5,.5),Pl=new O,La=class{constructor(e=new Ii,t=new Ii,i=new Ii,a=new Ii,s=new Ii,r=new Ii){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],m=s[5],f=s[6],p=s[7],h=s[8],g=s[9],b=s[10],x=s[11],y=s[12],S=s[13],M=s[14],T=s[15];if(a[0].setComponents(u-r,p-c,x-h,T-y).normalize(),a[1].setComponents(u+r,p+c,x+h,T+y).normalize(),a[2].setComponents(u+o,p+m,x+g,T+S).normalize(),a[3].setComponents(u-o,p-m,x-g,T-S).normalize(),i)a[4].setComponents(l,f,b,M).normalize(),a[5].setComponents(u-l,p-f,x-b,T-M).normalize();else if(a[4].setComponents(u-l,p-f,x-b,T-M).normalize(),t===_i)a[5].setComponents(u+l,p+f,x+b,T+M).normalize();else if(t===$s)a[5].setComponents(l,f,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Lm.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Pl.x=a.normal.x>0?e.max.x:e.min.x,Pl.y=a.normal.y>0?e.max.y:e.min.y,Pl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new jt,$l=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];hf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new La),i[a].setFromProjectionMatrix(hf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new La),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ur=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new O,ec=new O,ff=new jt,zr=new ao,kl=new ba,ou=new O,df=new O,tc=class extends Rn{constructor(e=new cn,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Ql.fromBufferAttribute(t,a-1),ec.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ql.distanceTo(ec);e.setAttribute("lineDistance",new St(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(a),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;ff.copy(a).invert(),zr.copy(e.ray).applyMatrix4(ff);let o=s/a.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let g=p,b=h-1;g<b;g+=u){let x=c.getX(g),y=c.getX(g+1),S=Cl(this,e,zr,l,x,y,g);S&&t.push(S)}if(this.isLineLoop){let g=c.getX(h-1),b=c.getX(p),x=Cl(this,e,zr,l,g,b,h-1);x&&t.push(x)}}else{let p=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let g=p,b=h-1;g<b;g+=u){let x=Cl(this,e,zr,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Cl(this,e,zr,l,h-1,p,h-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Cl(n,e,t,i,a,s,r){let o=n.geometry.attributes.position;if(Ql.fromBufferAttribute(o,a),ec.fromBufferAttribute(o,s),t.distanceSqToSegment(Ql,ec,ou,df)>i)return;ou.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ou);if(!(u<e.near||u>e.far))return{distance:u,point:df.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var pf=new O,mf=new O,ro=class extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)pf.fromBufferAttribute(t,a),mf.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+pf.distanceTo(mf);e.setAttribute("lineDistance",new St(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends jn{constructor(e=[],t=ya,i,a,s,r,o,l,u,c){super(e,t,i,a,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends jn{constructor(e,t,i,a,s,r,o,l,u){super(e,t,i,a,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xa=class extends jn{constructor(e,t,i=Di,a,s,r,o=fn,l=fn,u,c=Xi,m=1){if(c!==Xi&&c!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,a,s,r,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends xa{constructor(e,t=Di,i=ya,a,s,r=fn,o=fn,l,u=Xi){let c={width:e,height:e,depth:1},m=[c,c,c,c,c,c];super(e,e,t,i,a,s,r,o,l,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class n extends cn{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],m=[],f=0,p=0;h("z","y","x",-1,-1,i,t,e,r,s,0),h("z","y","x",1,-1,i,t,-e,r,s,1),h("x","z","y",1,1,e,i,t,a,r,2),h("x","z","y",1,-1,e,i,-t,a,r,3),h("x","y","z",1,-1,e,t,i,a,s,4),h("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(m,2));function h(g,b,x,y,S,M,T,v,E,w,C){let R=M/E,I=T/w,N=M/2,D=T/2,V=v/2,K=E+1,B=w+1,G=0,ne=0,Z=new O;for(let se=0;se<B;se++){let Ee=se*I-D;for(let Le=0;Le<K;Le++){let Ge=Le*R-N;Z[g]=Ge*y,Z[b]=Ee*S,Z[x]=V,u.push(Z.x,Z.y,Z.z),Z[g]=0,Z[b]=0,Z[x]=v>0?1:-1,c.push(Z.x,Z.y,Z.z),m.push(Le/E),m.push(1-se/w),G+=1}}for(let se=0;se<w;se++)for(let Ee=0;Ee<E;Ee++){let Le=f+Ee+K*se,Ge=f+Ee+K*(se+1),le=f+(Ee+1)+K*(se+1),Pe=f+(Ee+1)+K*se;l.push(Le,Ge,Pe),l.push(Ge,le,Pe),ne+=6}o.addGroup(p,ne,C),p+=ne,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Mi=class n extends cn{constructor(e=1,t=1,i=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:a,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let r=[],o=[],l=[],u=[],c=t/2,m=Math.PI/2*e,f=t,p=2*m+f,h=i*2+s,g=a+1,b=new O,x=new O;for(let y=0;y<=h;y++){let S=0,M=0,T=0,v=0;if(y<=i){let C=y/i,R=C*Math.PI/2;M=-c-e*Math.cos(R),T=e*Math.sin(R),v=-e*Math.cos(R),S=C*m}else if(y<=i+s){let C=(y-i)/s;M=-c+C*t,T=e,v=0,S=m+C*f}else{let C=(y-i-s)/i,R=C*Math.PI/2;M=c+e*Math.sin(R),T=e*Math.cos(R),v=e*Math.sin(R),S=m+f+C*m}let E=Math.max(0,Math.min(1,S/p)),w=0;y===0?w=-.5/a:y===h&&(w=.5/a);for(let C=0;C<=a;C++){let R=C/a,I=R*Math.PI*2,N=Math.sin(I),D=Math.cos(I);x.x=-T*D,x.y=M,x.z=T*N,o.push(x.x,x.y,x.z),b.set(-T*D,v,T*N),b.normalize(),l.push(b.x,b.y,b.z),u.push(R+w,E)}if(y>0){let C=(y-1)*g;for(let R=0;R<a;R++){let I=C+R,N=C+R+1,D=y*g+R,V=y*g+R+1;r.push(I,N,D),r.push(N,V,D)}}}this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Yi=class n extends cn{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],l=[],u=new O,c=new xe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let p=i+m/t*a;u.x=e*Math.cos(p),u.y=e*Math.sin(p),r.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,l.push(c.x,c.y)}for(let m=1;m<=t;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class n extends cn{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;a=Math.floor(a),s=Math.floor(s);let c=[],m=[],f=[],p=[],h=0,g=[],b=i/2,x=0;y(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function y(){let M=new O,T=new O,v=0,E=(t-e)/i;for(let w=0;w<=s;w++){let C=[],R=w/s,I=R*(t-e)+e;for(let N=0;N<=a;N++){let D=N/a,V=D*l+o,K=Math.sin(V),B=Math.cos(V);T.x=I*K,T.y=-R*i+b,T.z=I*B,m.push(T.x,T.y,T.z),M.set(K,E,B).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-R),C.push(h++)}g.push(C)}for(let w=0;w<a;w++)for(let C=0;C<s;C++){let R=g[C][w],I=g[C+1][w],N=g[C+1][w+1],D=g[C][w+1];(e>0||C!==0)&&(c.push(R,I,D),v+=3),(t>0||C!==s-1)&&(c.push(I,N,D),v+=3)}u.addGroup(x,v,0),x+=v}function S(M){let T=h,v=new xe,E=new O,w=0,C=M===!0?e:t,R=M===!0?1:-1;for(let N=1;N<=a;N++)m.push(0,b*R,0),f.push(0,R,0),p.push(.5,.5),h++;let I=h;for(let N=0;N<=a;N++){let V=N/a*l+o,K=Math.cos(V),B=Math.sin(V);E.x=C*B,E.y=b*R,E.z=C*K,m.push(E.x,E.y,E.z),f.push(0,R,0),v.x=K*.5+.5,v.y=B*.5*R+.5,p.push(v.x,v.y),h++}for(let N=0;N<a;N++){let D=T+N,V=I+N;M===!0?c.push(V,V+1,D):c.push(V+1,V,D),w+=3}u.addGroup(x,w,M===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ht=class n extends Dt{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=class n extends cn{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let s=[],r=[];o(a),u(i),c(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new O,M=new O,T=new O;for(let v=0;v<t.length;v+=3)p(t[v+0],S),p(t[v+1],M),p(t[v+2],T),l(S,M,T,y)}function l(y,S,M,T){let v=T+1,E=[];for(let w=0;w<=v;w++){E[w]=[];let C=y.clone().lerp(M,w/v),R=S.clone().lerp(M,w/v),I=v-w;for(let N=0;N<=I;N++)N===0&&w===v?E[w][N]=C:E[w][N]=C.clone().lerp(R,N/I)}for(let w=0;w<v;w++)for(let C=0;C<2*(v-w)-1;C++){let R=Math.floor(C/2);C%2===0?(f(E[w][R+1]),f(E[w+1][R]),f(E[w][R])):(f(E[w][R+1]),f(E[w+1][R+1]),f(E[w+1][R]))}}function u(y){let S=new O;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(y),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function c(){let y=new O;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let M=b(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;r.push(M,1-T)}h(),m()}function m(){for(let y=0;y<r.length;y+=6){let S=r[y+0],M=r[y+2],T=r[y+4],v=Math.max(S,M,T),E=Math.min(S,M,T);v>.9&&E<.1&&(S<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function p(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function h(){let y=new O,S=new O,M=new O,T=new O,v=new xe,E=new xe,w=new xe;for(let C=0,R=0;C<s.length;C+=9,R+=6){y.set(s[C+0],s[C+1],s[C+2]),S.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),v.set(r[R+0],r[R+1]),E.set(r[R+2],r[R+3]),w.set(r[R+4],r[R+5]),T.copy(y).add(S).add(M).divideScalar(3);let I=b(T);g(v,R+0,y,I),g(E,R+2,S,I),g(w,R+4,M,I)}}function g(y,S,M,T){T<0&&y.x===1&&(r[S]=y.x-1),M.x===0&&M.z===0&&(r[S]=T/2/Math.PI+.5)}function b(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},uo=class n extends nc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(a),t.push(s),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),a=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,l=s-1,u;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),u=i[a]-r,u<0)o=a+1;else if(u>0)l=a-1;else{l=a;break}if(a=l,i[a]===r)return a/(s-1);let c=i[a],f=i[a+1]-c,p=(r-c)/f;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),l=t||(r.isVector2?new xe:new O);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,a=[],s=[],r=[],o=new O,l=new jt;for(let p=0;p<=e;p++){let h=p/e;a[p]=this.getTangentAt(h,new O)}s[0]=new O,r[0]=new O;let u=Number.MAX_VALUE,c=Math.abs(a[0].x),m=Math.abs(a[0].y),f=Math.abs(a[0].z);c<=u&&(u=c,i.set(1,0,0)),m<=u&&(u=m,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(At(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,h))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(At(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let h=1;h<=e;h++)s[h].applyMatrix4(l.makeRotationAxis(a[h],p*h)),r[h].crossVectors(a[h],s[h])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends ui{constructor(e=0,t=0,i=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let i=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*m+this.aX,u=f*m+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends hr{constructor(e,t,i,a,s,r){super(e,t,i,i,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let n=0,e=0,t=0,i=0;function a(s,r,o,l){n=s,e=o,t=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,u){a(r,o,u*(o-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,u,c,m){let f=(r-s)/u-(o-s)/(u+c)+(o-r)/c,p=(o-r)/c-(l-r)/(c+m)+(l-o)/m;f*=c,p*=c,a(r,o,f,p)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+i*o}}}var gf=new O,bf=new O,lu=new Zu,cu=new Zu,uu=new Zu,Ji=class extends ui{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new O){let i=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,c;this.closed||o>0?u=a[(o-1)%s]:(bf.subVectors(a[0],a[1]).add(a[0]),u=bf);let m=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?c=a[(o+2)%s]:(gf.subVectors(a[s-1],a[s-2]).add(a[s-1]),c=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(u.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(c),p);g<1e-4&&(g=1),h<1e-4&&(h=g),b<1e-4&&(b=g),lu.initNonuniformCatmullRom(u.x,m.x,f.x,c.x,h,g,b),cu.initNonuniformCatmullRom(u.y,m.y,f.y,c.y,h,g,b),uu.initNonuniformCatmullRom(u.z,m.z,f.z,c.z,h,g,b)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(u.x,m.x,f.x,c.x,this.tension),cu.initCatmullRom(u.y,m.y,f.y,c.y,this.tension),uu.initCatmullRom(u.z,m.z,f.z,c.z,this.tension));return i.set(lu.calc(l),cu.calc(l),uu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new O().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(n,e,t,i,a){let s=(i-e)*.5,r=(a-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+r)*l+(-3*t+3*i-2*s-r)*o+s*n+t}function Dm(n,e){let t=1-n;return t*t*e}function Nm(n,e){return 2*(1-n)*n*e}function Um(n,e){return n*n*e}function Kr(n,e,t,i){return Dm(n,e)+Nm(n,t)+Um(n,i)}function Fm(n,e){let t=1-n;return t*t*t*e}function Om(n,e){let t=1-n;return 3*t*t*n*e}function Bm(n,e){return 3*(1-n)*n*n*e}function Hm(n,e){return n*n*n*e}function jr(n,e,t,i,a){return Fm(n,e)+Om(n,t)+Bm(n,i)+Hm(n,a)}var ho=class extends ui{constructor(e=new xe,t=new xe,i=new xe,a=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new xe){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(jr(e,a.x,s.x,r.x,o.x),jr(e,a.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends ui{constructor(e=new O,t=new O,i=new O,a=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new O){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(jr(e,a.x,s.x,r.x,o.x),jr(e,a.y,s.y,r.y,o.y),jr(e,a.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends ui{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends ui{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends ui{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(Kr(e,a.x,s.x,r.x),Kr(e,a.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends ui{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(Kr(e,a.x,s.x,r.x),Kr(e,a.y,s.y,r.y),Kr(e,a.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],u=a[r],c=a[r>a.length-2?a.length-1:r+1],m=a[r>a.length-3?a.length-1:r+2];return i.set(xf(o,l.x,u.x,c.x,m.x),xf(o,l.y,u.y,c.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new xe().fromArray(a))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:Ji,CubicBezierCurve:ho,CubicBezierCurve3:ac,EllipseCurve:hr,LineCurve:fo,LineCurve3:sc,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),oc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=i){let r=a[s]-i,o=this.curves[s],l=o.getLength(),u=l===0?0:1-r/l;return o.getPointAt(u,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new rc[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},bo=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let s=new po(this.currentPoint.clone(),new xe(e,t),new xe(i,a));return this.curves.push(s),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,s,r){let o=new ho(this.currentPoint.clone(),new xe(e,t),new xe(i,a),new xe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,a,s,r),this}absarc(e,t,i,a,s,r){return this.absellipse(e,t,i,i,a,s,r),this}ellipse(e,t,i,a,s,r,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,a,s,r,o,l),this}absellipse(e,t,i,a,s,r,o,l){let u=new hr(e,t,i,a,s,r,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends bo{constructor(e){super(e),this.uuid=Ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new bo().fromJSON(a))}return this}};function Gm(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,s=dd(n,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,l,u;if(i&&(s=Km(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let c=o,m=l;for(let f=t;f<a;f+=t){let p=n[f],h=n[f+1];p<o&&(o=p),h<l&&(l=h),p>c&&(c=p),h>m&&(m=h)}u=Math.max(c-o,m-l),u=u!==0?32767/u:0}return xo(s,r,t,o,l,u,0),r}function dd(n,e,t,i,a){let s;if(a===i1(n,e,t,i)>0)for(let r=e;r<t;r+=i)s=yf(r/i|0,n[r],n[r+1],s);else for(let r=t-i;r>=e;r-=i)s=yf(r/i|0,n[r],n[r+1],s);return s&&fr(s,s.next)&&(_o(s),s=s.next),s}function cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(fr(t,t.next)||hn(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,a,s,r){if(!n)return;!r&&s&&Zm(n,i,a,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,u=n.next;if(s?Vm(n,i,a,s):zm(n)){e.push(l.i,n.i,u.i),_o(n),n=u.next,o=u.next;continue}if(n=u,n===o){r?r===1?(n=Wm(cs(n),e),xo(n,e,t,i,a,s,2)):r===2&&Xm(n,e,t,i,a,s):xo(cs(n),e,t,i,a,s,1);break}}}function zm(n){let e=n.prev,t=n,i=n.next;if(hn(e,t,i)>=0)return!1;let a=e.x,s=t.x,r=i.x,o=e.y,l=t.y,u=i.y,c=Math.min(a,s,r),m=Math.min(o,l,u),f=Math.max(a,s,r),p=Math.max(o,l,u),h=i.next;for(;h!==e;){if(h.x>=c&&h.x<=f&&h.y>=m&&h.y<=p&&Vr(a,o,s,l,r,u,h.x,h.y)&&hn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Vm(n,e,t,i){let a=n.prev,s=n,r=n.next;if(hn(a,s,r)>=0)return!1;let o=a.x,l=s.x,u=r.x,c=a.y,m=s.y,f=r.y,p=Math.min(o,l,u),h=Math.min(c,m,f),g=Math.max(o,l,u),b=Math.max(c,m,f),x=gu(p,h,e,t,i),y=gu(g,b,e,t,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=p&&S.x<=g&&S.y>=h&&S.y<=b&&S!==a&&S!==r&&Vr(o,c,l,m,u,f,S.x,S.y)&&hn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=g&&M.y>=h&&M.y<=b&&M!==a&&M!==r&&Vr(o,c,l,m,u,f,M.x,M.y)&&hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=p&&S.x<=g&&S.y>=h&&S.y<=b&&S!==a&&S!==r&&Vr(o,c,l,m,u,f,S.x,S.y)&&hn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=g&&M.y>=h&&M.y<=b&&M!==a&&M!==r&&Vr(o,c,l,m,u,f,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wm(n,e){let t=n;do{let i=t.prev,a=t.next.next;!fr(i,a)&&md(i,t,t.next,a)&&yo(i,a)&&yo(a,i)&&(e.push(i.i,t.i,a.i),_o(t),_o(t.next),t=n=a),t=t.next}while(t!==n);return cs(t)}function Xm(n,e,t,i,a,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&e1(r,o)){let l=gd(r,o);r=cs(r,r.next),l=cs(l,l.next),xo(r,e,t,i,a,s,0),xo(l,e,t,i,a,s,0);return}o=o.next}r=r.next}while(r!==n)}function Km(n,e,t,i){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*i,l=s<r-1?e[s+1]*i:n.length,u=dd(n,o,l,i,!1);u===u.next&&(u.steiner=!0),a.push(Qm(u))}a.sort(jm);for(let s=0;s<a.length;s++)t=qm(a[s],t);return t}function jm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function qm(n,e){let t=Ym(n,e);if(!t)return e;let i=gd(t,n);return cs(i,i.next),cs(t,t.next)}function Ym(n,e){let t=e,i=n.x,a=n.y,s=-1/0,r;if(fr(n,t))return t;do{if(fr(n,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>s&&(s=m,r=t.x<t.next.x?t:t.next,m===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,u=r.y,c=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&pd(a<u?i:s,a,l,u,a<u?s:i,a,t.x,t.y)){let m=Math.abs(a-t.y)/(i-t.x);yo(t,n)&&(m<c||m===c&&(t.x>r.x||t.x===r.x&&Jm(r,t)))&&(r=t,c=m)}t=t.next}while(t!==o);return r}function Jm(n,e){return hn(n.prev,n,e.prev)<0&&hn(e.next,n,n.next)<0}function Zm(n,e,t,i){let a=n;do a.z===0&&(a.z=gu(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,$m(a)}function $m(n){let e,t=1;do{let i=n,a;n=null;let s=null;for(e=0;i;){e++;let r=i,o=0;for(let u=0;u<t&&(o++,r=r.nextZ,!!r);u++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:n=a,a.prevZ=s,s=a;i=r}s.nextZ=null,t*=2}while(e>1);return n}function gu(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Qm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function pd(n,e,t,i,a,s,r,o){return(a-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(i-o)}function Vr(n,e,t,i,a,s,r,o){return!(n===r&&e===o)&&pd(n,e,t,i,a,s,r,o)}function e1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!t1(n,e)&&(yo(n,e)&&yo(e,n)&&n1(n,e)&&(hn(n.prev,n,e.prev)||hn(n,e.prev,e))||fr(n,e)&&hn(n.prev,n,n.next)>0&&hn(e.prev,e,e.next)>0)}function hn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fr(n,e){return n.x===e.x&&n.y===e.y}function md(n,e,t,i){let a=Ll(hn(n,e,t)),s=Ll(hn(n,e,i)),r=Ll(hn(t,i,n)),o=Ll(hn(t,i,e));return!!(a!==s&&r!==o||a===0&&Il(n,t,e)||s===0&&Il(n,i,e)||r===0&&Il(t,n,i)||o===0&&Il(t,e,i))}function Il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ll(n){return n>0?1:n<0?-1:0}function t1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function yo(n,e){return hn(n.prev,n,n.next)<0?hn(n,e,n.next)>=0&&hn(n,n.prev,e)>=0:hn(n,e,n.prev)<0||hn(n,n.next,e)<0}function n1(n,e){let t=n,i=!1,a=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function gd(n,e){let t=bu(n.i,n.x,n.y),i=bu(e.i,e.x,e.y),a=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function yf(n,e,t,i){let a=bu(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(n,e,t,i){let a=0;for(let s=e,r=t-i;s<t;s+=i)a+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return a}var xu=class{static triangulate(e,t,i=2){return Gm(e,t,i)}},Wi=class n{static area(e){let t=e.length,i=0;for(let a=t-1,s=0;s<t;a=s++)i+=e[a].x*e[s].y-e[s].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],s=[];_f(e),Mf(i,e);let r=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)a.push(r),r+=t[l].length,Mf(i,t[l]);let o=xu.triangulate(i,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function _f(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Li=class n extends cn{constructor(e=new Yn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],s=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];r(u)}this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:a1,S,M=!1,T,v,E,w;if(x){S=x.getSpacedPoints(c),M=!0,f=!1;let fe=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(c,fe),v=new O,E=new O,w=new O}f||(b=0,p=0,h=0,g=0);let C=o.extractPoints(u),R=C.shape,I=C.holes;!Wi.isClockWise(R)&&(R=R.reverse());for(let fe=0,Me=I.length;fe<Me;fe++){let de=I[fe];Wi.isClockWise(de)&&(I[fe]=de.reverse())}function D(fe){let de=10000000000000001e-36,Be=fe[0];for(let Ae=1;Ae<=fe.length;Ae++){let rt=Ae%fe.length,Je=fe[rt],pt=Je.x-Be.x,vt=Je.y-Be.y,Mt=pt*pt+vt*vt,X=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Be.x),Math.abs(Be.y)),$t=de*X*X;if(Mt<=$t){fe.splice(rt,1),Ae--;continue}Be=Je}}D(R),I.forEach(D);let V=I.length,K=R;for(let fe=0;fe<V;fe++){let Me=I[fe];R=R.concat(Me)}function B(fe,Me,de){return Me||dt("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(Me,de)}let G=R.length;function ne(fe,Me,de){let Be,Ae,rt,Je=fe.x-Me.x,pt=fe.y-Me.y,vt=de.x-fe.x,Mt=de.y-fe.y,X=Je*Je+pt*pt,$t=Je*Mt-pt*vt;if(Math.abs($t)>Number.EPSILON){let Et=Math.sqrt(X),Ft=Math.sqrt(vt*vt+Mt*Mt),Ce=Me.x-pt/Et,Gt=Me.y+Je/Et,j=de.x-Mt/Ft,ue=de.y+vt/Ft,P=((j-Ce)*Mt-(ue-Gt)*vt)/(Je*Mt-pt*vt);Be=Ce+Je*P-fe.x,Ae=Gt+pt*P-fe.y;let A=Be*Be+Ae*Ae;if(A<=2)return new xe(Be,Ae);rt=Math.sqrt(A/2)}else{let Et=!1;Je>Number.EPSILON?vt>Number.EPSILON&&(Et=!0):Je<-Number.EPSILON?vt<-Number.EPSILON&&(Et=!0):Math.sign(pt)===Math.sign(Mt)&&(Et=!0),Et?(Be=-pt,Ae=Je,rt=Math.sqrt(X)):(Be=Je,Ae=pt,rt=Math.sqrt(X/2))}return new xe(Be/rt,Ae/rt)}let Z=[];for(let fe=0,Me=K.length,de=Me-1,Be=fe+1;fe<Me;fe++,de++,Be++)de===Me&&(de=0),Be===Me&&(Be=0),Z[fe]=ne(K[fe],K[de],K[Be]);let se=[],Ee,Le=Z.concat();for(let fe=0,Me=V;fe<Me;fe++){let de=I[fe];Ee=[];for(let Be=0,Ae=de.length,rt=Ae-1,Je=Be+1;Be<Ae;Be++,rt++,Je++)rt===Ae&&(rt=0),Je===Ae&&(Je=0),Ee[Be]=ne(de[Be],de[rt],de[Je]);se.push(Ee),Le=Le.concat(Ee)}let Ge;if(b===0)Ge=Wi.triangulateShape(K,I);else{let fe=[],Me=[];for(let de=0;de<b;de++){let Be=de/b,Ae=p*Math.cos(Be*Math.PI/2),rt=h*Math.sin(Be*Math.PI/2)+g;for(let Je=0,pt=K.length;Je<pt;Je++){let vt=B(K[Je],Z[Je],rt);ve(vt.x,vt.y,-Ae),Be===0&&fe.push(vt)}for(let Je=0,pt=V;Je<pt;Je++){let vt=I[Je];Ee=se[Je];let Mt=[];for(let X=0,$t=vt.length;X<$t;X++){let Et=B(vt[X],Ee[X],rt);ve(Et.x,Et.y,-Ae),Be===0&&Mt.push(Et)}Be===0&&Me.push(Mt)}}Ge=Wi.triangulateShape(fe,Me)}let le=Ge.length,Pe=h+g;for(let fe=0;fe<G;fe++){let Me=f?B(R[fe],Le[fe],Pe):R[fe];M?(E.copy(T.normals[0]).multiplyScalar(Me.x),v.copy(T.binormals[0]).multiplyScalar(Me.y),w.copy(S[0]).add(E).add(v),ve(w.x,w.y,w.z)):ve(Me.x,Me.y,0)}for(let fe=1;fe<=c;fe++)for(let Me=0;Me<G;Me++){let de=f?B(R[Me],Le[Me],Pe):R[Me];M?(E.copy(T.normals[fe]).multiplyScalar(de.x),v.copy(T.binormals[fe]).multiplyScalar(de.y),w.copy(S[fe]).add(E).add(v),ve(w.x,w.y,w.z)):ve(de.x,de.y,m/c*fe)}for(let fe=b-1;fe>=0;fe--){let Me=fe/b,de=p*Math.cos(Me*Math.PI/2),Be=h*Math.sin(Me*Math.PI/2)+g;for(let Ae=0,rt=K.length;Ae<rt;Ae++){let Je=B(K[Ae],Z[Ae],Be);ve(Je.x,Je.y,m+de)}for(let Ae=0,rt=I.length;Ae<rt;Ae++){let Je=I[Ae];Ee=se[Ae];for(let pt=0,vt=Je.length;pt<vt;pt++){let Mt=B(Je[pt],Ee[pt],Be);M?ve(Mt.x,Mt.y+S[c-1].y,S[c-1].x+de):ve(Mt.x,Mt.y,m+de)}}}Oe(),Ze();function Oe(){let fe=a.length/3;if(f){let Me=0,de=G*Me;for(let Be=0;Be<le;Be++){let Ae=Ge[Be];Ve(Ae[2]+de,Ae[1]+de,Ae[0]+de)}Me=c+b*2,de=G*Me;for(let Be=0;Be<le;Be++){let Ae=Ge[Be];Ve(Ae[0]+de,Ae[1]+de,Ae[2]+de)}}else{for(let Me=0;Me<le;Me++){let de=Ge[Me];Ve(de[2],de[1],de[0])}for(let Me=0;Me<le;Me++){let de=Ge[Me];Ve(de[0]+G*c,de[1]+G*c,de[2]+G*c)}}i.addGroup(fe,a.length/3-fe,0)}function Ze(){let fe=a.length/3,Me=0;$(K,Me),Me+=K.length;for(let de=0,Be=I.length;de<Be;de++){let Ae=I[de];$(Ae,Me),Me+=Ae.length}i.addGroup(fe,a.length/3-fe,1)}function $(fe,Me){let de=fe.length;for(;--de>=0;){let Be=de,Ae=de-1;Ae<0&&(Ae=fe.length-1);for(let rt=0,Je=c+b*2;rt<Je;rt++){let pt=G*rt,vt=G*(rt+1),Mt=Me+Be+pt,X=Me+Ae+pt,$t=Me+Ae+vt,Et=Me+Be+vt;He(Mt,X,$t,Et)}}}function ve(fe,Me,de){l.push(fe),l.push(Me),l.push(de)}function Ve(fe,Me,de){tt(fe),tt(Me),tt(de);let Be=a.length/3,Ae=y.generateTopUV(i,a,Be-3,Be-2,Be-1);gt(Ae[0]),gt(Ae[1]),gt(Ae[2])}function He(fe,Me,de,Be){tt(fe),tt(Me),tt(Be),tt(Me),tt(de),tt(Be);let Ae=a.length/3,rt=y.generateSideWallUV(i,a,Ae-6,Ae-3,Ae-2,Ae-1);gt(rt[0]),gt(rt[1]),gt(rt[3]),gt(rt[1]),gt(rt[2]),gt(rt[3])}function tt(fe){a.push(l[fe*3+0]),a.push(l[fe*3+1]),a.push(l[fe*3+2])}function gt(fe){s.push(fe.x),s.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return s1(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new rc[a.type]().fromJSON(a)),new n(i,e.options)}},a1={generateTopUV:function(n,e,t,i,a){let s=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],u=e[a*3],c=e[a*3+1];return[new xe(s,r),new xe(o,l),new xe(u,c)]},generateSideWallUV:function(n,e,t,i,a,s){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],m=e[i*3+2],f=e[a*3],p=e[a*3+1],h=e[a*3+2],g=e[s*3],b=e[s*3+1],x=e[s*3+2];return Math.abs(o-c)<Math.abs(r-u)?[new xe(r,1-l),new xe(u,1-m),new xe(f,1-h),new xe(g,1-x)]:[new xe(o,1-l),new xe(c,1-m),new xe(p,1-h),new xe(b,1-x)]}};function s1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Da=class n extends cn{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=At(a,0,Math.PI*2);let s=[],r=[],o=[],l=[],u=[],c=1/t,m=new O,f=new xe,p=new O,h=new O,g=new O,b=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:b=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,p.x=x*1,p.y=-b,p.z=x*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:b=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,p.x=x*1,p.y=-b,p.z=x*0,h.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(h)}for(let y=0;y<=t;y++){let S=i+y*c*a,M=Math.sin(S),T=Math.cos(S);for(let v=0;v<=e.length-1;v++){m.x=e[v].x*M,m.y=e[v].y,m.z=e[v].x*T,r.push(m.x,m.y,m.z),f.x=y/t,f.y=v/(e.length-1),o.push(f.x,f.y);let E=l[3*v+0]*M,w=l[3*v+1],C=l[3*v+0]*T;u.push(E,w,C)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,T=M,v=M+e.length,E=M+e.length+1,w=M+1;s.push(T,v,w),s.push(E,w,v)}this.setIndex(s),this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var at=class n extends cn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),u=o+1,c=l+1,m=e/o,f=t/l,p=[],h=[],g=[],b=[];for(let x=0;x<c;x++){let y=x*f-r;for(let S=0;S<u;S++){let M=S*m-s;h.push(M,-y,0),g.push(0,0,1),b.push(S/o),b.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let S=y+u*x,M=y+u*(x+1),T=y+1+u*(x+1),v=y+1+u*x;p.push(S,M,v),p.push(M,T,v)}this.setIndex(p),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var dr=class n extends cn{constructor(e=new Yn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],a=[],s=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(s,3)),this.setAttribute("uv",new St(r,2));function u(c){let m=a.length/3,f=c.extractPoints(t),p=f.shape,h=f.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let b=0,x=h.length;b<x;b++){let y=h[b];Wi.isClockWise(y)===!0&&(h[b]=y.reverse())}let g=Wi.triangulateShape(p,h);for(let b=0,x=h.length;b<x;b++){let y=h[b];p=p.concat(y)}for(let b=0,x=p.length;b<x;b++){let y=p[b];a.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let b=0,x=g.length;b<x;b++){let y=g[b],S=y[0]+m,M=y[1]+m,T=y[2]+m;i.push(S,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r1(t,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let r=t[e.shapes[a]];i.push(r)}return new n(i,e.curveSegments)}};function r1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let a=n[t];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e}var Bt=class n extends cn{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),u=0,c=[],m=new O,f=new O,p=[],h=[],g=[],b=[];for(let x=0;x<=i;x++){let y=[],S=x/i,M=r+S*o,T=e*Math.cos(M),v=Math.sqrt(e*e-T*T),E=0;x===0&&r===0?E=.5/t:x===i&&l===Math.PI&&(E=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=a+C*s;m.x=-v*Math.cos(R),m.y=T,m.z=v*Math.sin(R),h.push(m.x,m.y,m.z),f.copy(m).normalize(),g.push(f.x,f.y,f.z),b.push(C+E,1-S),y.push(u++)}c.push(y)}for(let x=0;x<i;x++)for(let y=0;y<t;y++){let S=c[x][y+1],M=c[x][y],T=c[x+1][y],v=c[x+1][y+1];(x!==0||r>0)&&p.push(S,M,v),(x!==i-1||l<Math.PI)&&p.push(M,T,v)}this.setIndex(p),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qe=class n extends cn{constructor(e=1,t=.4,i=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),a=Math.floor(a);let l=[],u=[],c=[],m=[],f=new O,p=new O,h=new O;for(let g=0;g<=i;g++){let b=r+g/i*o;for(let x=0;x<=a;x++){let y=x/a*s;p.x=(e+t*Math.cos(b))*Math.cos(y),p.y=(e+t*Math.cos(b))*Math.sin(y),p.z=t*Math.sin(b),u.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),h.subVectors(p,f).normalize(),c.push(h.x,h.y,h.z),m.push(x/a),m.push(g/i)}}for(let g=1;g<=i;g++)for(let b=1;b<=a;b++){let x=(a+1)*g+b-1,y=(a+1)*(g-1)+b-1,S=(a+1)*(g-1)+b,M=(a+1)*g+b;l.push(x,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Mo=class n extends cn{constructor(e=new mo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:a,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new O,l=new O,u=new xe,c=new O,m=[],f=[],p=[],h=[];g(),this.setIndex(h),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function g(){for(let S=0;S<t;S++)b(S);b(s===!1?t:0),y(),x()}function b(S){c=e.getPointAt(S/t,c);let M=r.normals[S],T=r.binormals[S];for(let v=0;v<=a;v++){let E=v/a*Math.PI*2,w=Math.sin(E),C=-Math.cos(E);l.x=C*M.x+w*T.x,l.y=C*M.y+w*T.y,l.z=C*M.z+w*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,m.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=t;S++)for(let M=1;M<=a;M++){let T=(a+1)*(S-1)+(M-1),v=(a+1)*S+(M-1),E=(a+1)*S+M,w=(a+1)*(S-1)+M;h.push(T,v,w),h.push(v,E,w)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=a;M++)u.x=S/t,u.y=M/a,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(vf(a))a.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(vf(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let a in i)e[a]=i[a]}return e}function vf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $u(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var bd={clone:bs,merge:zn},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=o1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(a.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(a.value);break;case"v3":this.uniforms[i].value=new O().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new _t().fromArray(a.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yt=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=r0,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ga,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cc=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Na=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],s=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Na{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(e,t,i){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case pu:s=e,o=2*t-i;break;case mu:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:r=e,l=2*i-t;break;case mu:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(i-t)/(a-t),g=h*h,b=g*h,x=-f*b+2*f*g-f*h,y=(1+f)*b+(-1.5-2*f)*g+(-.5+f)*h+1,S=(-1-p)*b+(1.5+p)*g+.5*h,M=p*b-p*g;for(let T=0;T!==o;++T)s[T]=x*r[c+T]+y*r[u+T]+S*r[l+T]+M*r[m+T];return s}},fc=class extends Na{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(a-t),m=1-c;for(let f=0;f!==o;++f)s[f]=r[u+f]*m+r[l+f]*c;return s}},dc=class extends Na{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends Na{interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,m=this.outTangents;if(!c||!m){let h=(i-t)/(a-t),g=1-h;for(let b=0;b!==o;++b)s[b]=r[u+b]*g+r[l+b]*h;return s}let f=o*2,p=e-1;for(let h=0;h!==o;++h){let g=r[u+h],b=r[l+h],x=p*f+h*2,y=m[x],S=m[x+1],M=e*f+h*2,T=c[M],v=c[M+1],E=h1(i,t,y,T,a);s[h]=xd(E,g,S,v,b)}return s}};function xd(n,e,t,i,a){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function u1(n,e,t,i,a){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function h1(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){let o=xd(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=u1(s,e,t,i,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var hi=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Dl(e.settings)&&(i.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break;case fu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Ol;case this.InterpolantFactoryMethodBezier:return fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Dl(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Dl(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){dt("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&$p(a))for(let o=0,l=a.length;o!==l;++o){let u=a[o];if(isNaN(u)){dt("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Ol,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(a)l=!0;else{let m=o*i,f=m-i,p=m+i;for(let h=0;h!==i;++h){let g=t[m+h];if(g!==t[f+h]||g!==t[p+h]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let m=o*i,f=r*i;for(let p=0;p!==i;++p)t[f+p]=t[m+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,u=0;u!==i;++u)t[l+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Dl(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Ef(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Sf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ql;var Ua=class extends hi{constructor(e,t,i){super(e,t,i)}};Ua.prototype.ValueTypeName="bool";Ua.prototype.ValueBufferType=Array;Ua.prototype.DefaultInterpolation=qr;Ua.prototype.InterpolantFactoryMethodLinear=void 0;Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};mc.prototype.ValueTypeName="color";var gc=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};gc.prototype.ValueTypeName="number";var bc=class extends Na{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),u=e*o;for(let c=u+o;u!==c;u+=4)Gn.slerpFlat(s,0,r,u-o,r,u,l);return s}},vo=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends hi{constructor(e,t,i){super(e,t,i)}};Fa.prototype.ValueTypeName="string";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=qr;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends hi{constructor(e,t,i,a){super(e,t,i,a)}};xc.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,i){let a=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&a.onStart!==void 0&&a.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,a.onProgress!==void 0&&a.onProgress(c,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,m){return u.push(c,m),this},this.removeHandler=function(c){let m=u.indexOf(c);return m!==-1&&u.splice(m,2),this},this.getHandler=function(c){for(let m=0,f=u.length;m<f;m+=2){let p=u[m],h=u[m+1];if(p.global&&(p.lastIndex=0),p.test(c))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new yc,_c=class{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fi=class extends us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hu=new jt,Tf=new O,wf=new O,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,u=a?a.y/s.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nl=new O,Ul=new Gn,Gi=new O,So=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Ul,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Ul,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Nl,Ul,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Ul,Gi.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Ca=new O,Af=new xe,Rf=new xe,mn=class extends So{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ca.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ca.x,Ca.y).multiplyScalar(-e/Ca.z),Ca.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ca.x,Ca.y).multiplyScalar(-e/Ca.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/u,a*=r.width/l,i*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yu=class extends Eo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},hs=class extends us{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},To=class extends So{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends Eo{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nn=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wo=class extends us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var qs=-90,Ys=1,pr=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new mn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let s=new mn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new mn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new mn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let l=new mn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let u=new mn(qs,Ys,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(let u of t)this.remove(u);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(m,f,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},Mc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qu="\\[\\]\\.:\\/",f1=new RegExp("["+Qu+"]","g"),eh="[^"+Qu+"]",d1="[^"+Qu.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",eh),m1=/(WCOD+)?/.source.replace("WCOD",d1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),x1=new RegExp("^"+p1+m1+g1+b1+"$"),y1=["material","materials","bones","map"],Fl=["__proto__","constructor","prototype"],Mu=class{constructor(e,t,i){let a=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f1,"")}static parseTrackName(e){let t=x1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);y1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fl.includes(i)||Fl.includes(t.objectIndex)||Fl.includes(a)||Fl.includes(s)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[a];if(r===void 0){let u=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Mu;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=a,this}};function th(n,e,t,i){let a=_1(i);switch(t){case Gu:return n*e;case wc:return n*e/a.components*a.byteLength;case Ac:return n*e/a.components*a.byteLength;case Ga:return n*e*2/a.components*a.byteLength;case Rc:return n*e*2/a.components*a.byteLength;case zu:return n*e*3/a.components*a.byteLength;case Ui:return n*e*4/a.components*a.byteLength;case Pc:return n*e*4/a.components*a.byteLength;case Co:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Lc:return Math.max(n,16)*Math.max(e,8)/4;case kc:case Ic:return Math.max(n,8)*Math.max(e,8)/2;case Dc:case Nc:case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uc:case No:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case e0:case t0:case n0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case i0:case a0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uo:case s0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _1(n){switch(n){case ti:case Fu:return{byteLength:1,components:1};case gr:case Ou:case Ni:return{byteLength:2,components:1};case Sc:case Tc:return{byteLength:2,components:4};case Di:case Ec:case Jn:return{byteLength:4,components:1};case Bu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gd(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function T1(n){let e=new WeakMap;function t(l,u){let c=l.array,m=l.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,c,m),l.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,u,c){let m=u.array,f=u.updateRanges;if(n.bindBuffer(c,l),f.length===0)n.bufferSubData(c,0,m);else{f.sort(a);let p=0;for(let h=1;h<f.length;h++){let g=f[p],b=f[h];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++p,f[p]=b)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let b=f[h];n.bufferSubData(c,b.start*m.BYTES_PER_ELEMENT,m,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:s,remove:r,update:o}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,R1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y1=`#define PI 3.141592653589793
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
} // validated`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Sg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f2=`#ifdef USE_SKINNING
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
#endif`,d2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,m2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w2=`uniform sampler2D t2D;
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
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,L2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#define LAMBERT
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
}`,z2=`#define LAMBERT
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
}`,V2=`#define MATCAP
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
}`,W2=`#define MATCAP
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
}`,X2=`#define NORMAL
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
}`,K2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,q2=`#define PHONG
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
}`,Y2=`#define STANDARD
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
}`,J2=`#define STANDARD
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
}`,Z2=`#define TOON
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
}`,$2=`#define TOON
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
}`,Q2=`uniform float size;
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#include <common>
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
}`,nb=`uniform vec3 color;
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
}`,ib=`uniform float rotation;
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
}`,ab=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:w1,alphahash_pars_fragment:A1,alphamap_fragment:R1,alphamap_pars_fragment:P1,alphatest_fragment:k1,alphatest_pars_fragment:C1,aomap_fragment:I1,aomap_pars_fragment:L1,batching_pars_vertex:D1,batching_vertex:N1,begin_vertex:U1,beginnormal_vertex:F1,bsdfs:O1,iridescence_fragment:B1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:W1,color_fragment:X1,color_pars_fragment:K1,color_pars_vertex:j1,color_vertex:q1,common:Y1,defaultnormal_vertex:J1,displacementmap_pars_vertex:Z1,displacementmap_vertex:$1,emissivemap_fragment:Q1,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:ag,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:bg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:ug,fog_pars_fragment:hg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:yg,lights_phong_fragment:_g,lights_phong_pars_fragment:Mg,lights_physical_fragment:vg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Sg,lights_fragment_maps:Tg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Cg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Gg,morphtarget_vertex:zg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:Kg,normal_vertex:jg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:$g,opaque_fragment:Qg,packing:e2,premultiplied_alpha_fragment:t2,project_vertex:n2,dithering_fragment:i2,dithering_pars_fragment:a2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:o2,shadowmap_pars_vertex:l2,shadowmap_vertex:c2,shadowmask_pars_fragment:u2,skinbase_vertex:h2,skinning_pars_vertex:f2,skinning_vertex:d2,skinnormal_vertex:p2,specularmap_fragment:m2,specularmap_pars_fragment:g2,tonemapping_fragment:b2,tonemapping_pars_fragment:x2,transmission_fragment:y2,transmission_pars_fragment:_2,uv_pars_fragment:M2,uv_pars_vertex:v2,uv_vertex:E2,worldpos_vertex:S2,background_vert:T2,background_frag:w2,backgroundCube_vert:A2,backgroundCube_frag:R2,cube_vert:P2,cube_frag:k2,depth_vert:C2,depth_frag:I2,distance_vert:L2,distance_frag:D2,equirect_vert:N2,equirect_frag:U2,linedashed_vert:F2,linedashed_frag:O2,meshbasic_vert:B2,meshbasic_frag:H2,meshlambert_vert:G2,meshlambert_frag:z2,meshmatcap_vert:V2,meshmatcap_frag:W2,meshnormal_vert:X2,meshnormal_frag:K2,meshphong_vert:j2,meshphong_frag:q2,meshphysical_vert:Y2,meshphysical_frag:J2,meshtoon_vert:Z2,meshtoon_frag:$2,points_vert:Q2,points_frag:eb,shadow_vert:tb,shadow_frag:nb,sprite_vert:ib,sprite_frag:ab},Ho=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new oo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new _n(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:ds});s.uniforms.tEquirect.value=t;let r=new Vt(a,s),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=Kn),new pr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}},u0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Vt(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ya||e.mapping===Ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function h0(n,e,t){return new Ho(n,{minFilter:ms,generateMipmaps:e,type:Ni,colorSpace:Yr,depthBuffer:t})}function xr(n,e,t){return new Zi({name:n,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Un,blending:ds,depthTest:!1,depthWrite:!1})}function _d(n){return xr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(n){return xr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sb=256,vd=256,rb=512,ah=class{constructor(e){this._cubeMapGenerator=new u0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(Fo(6/s),16),sb),o=Math.min(2*r,vd),l=2/o,u=2/r,c=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=h0(r,!1,!1),i.texture.minFilter=Kn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ob());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===ya||e.mapping===Ha?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Fo(a),vd),rb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=h0(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ob(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},ta={basic:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:zn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:zn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:zn([ze.points,ze.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:zn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:zn([ze.common,ze.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:zn([ze.sprite,ze.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:zn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:zn([ze.lights,ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ta.physical={uniforms:zn([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var l0={r:0,b:0,g:0},lb=new jt,zd=new _t;zd.set(-1,0,0,0,1,0,0,0,1);function cb(n,e,t,i,a,s){let r=new ct(0),o=a===!0?0:1,l,u,c=null,m=0,f=null,p=new WeakMap,h=null;function g(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let E=v.mapping;(E===ya||E===Ha||E===Po||E===ko)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=b(T):v=e.get(v)}return v}function b(T){let v=T.background,E=p.get(T);E===void 0&&(E={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){E.texture.removeEventListener("dispose",E.onTextureDispose),E.texture=null,E.renderTarget.dispose(),E.renderTarget=null}},p.set(T,E));let w=T.backgroundBlurriness;if(E.texture!==v||E.version!==v.pmremVersion||E.blurriness!==w){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;h===null&&(h=new ah(n)),E.renderTarget=h.fromTexture(v,w,E.renderTarget),E.texture!==v&&(E.texture!==null&&E.texture.removeEventListener("dispose",E.onTextureDispose),v.addEventListener("dispose",E.onTextureDispose),E.texture=v),E.version=v.pmremVersion,E.blurriness=w}return E.renderTarget.texture}function x(T){let v=!1,E=g(T);E===null?S(r,o):E&&E.isColor&&(S(E,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,v){let E=g(v);E&&E.isCubeTexture?(u===void 0&&(u=new Vt(new _n(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:bs(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=E,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(v.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(zd),u.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Kt,(c!==E||m!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=E,m=E.version,f=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Vt(new at(2,2),new Zi({name:"BackgroundMaterial",uniforms:bs(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:Oa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Kt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(c!==E||m!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=E,m=E.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,v){T.getRGB(l0,$u(n)),t.buffers.color.setClear(l0.r,l0.g,l0.b,v,s)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return r},setClearColor:function(T,v=1){r.set(T),o=v,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(r,o)},render:x,addToRenderList:y,dispose:M}}function ub(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null),s=a,r=!1;function o(I,N,D,V,K){let B=!1,G=m(I,V,D,N);s!==G&&(s=G,u(s.object)),B=p(I,V,D,K),B&&h(I,V,D,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(I,N,D,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function m(I,N,D,V){let K=V.wireframe===!0,B=i[N.id];B===void 0&&(B={},i[N.id]=B);let G=I.isInstancedMesh===!0?I.id:0,ne=B[G];ne===void 0&&(ne={},B[G]=ne);let Z=ne[D.id];Z===void 0&&(Z={},ne[D.id]=Z);let se=Z[K];return se===void 0&&(se=f(l()),Z[K]=se),se}function f(I){let N=[],D=[],V=[];for(let K=0;K<t;K++)N[K]=0,D[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:V,object:I,attributes:{},index:null}}function p(I,N,D,V){let K=s.attributes,B=N.attributes,G=0,ne=D.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let Ee=K[Z],Le=B[Z];if(Le===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Le=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Le=I.instanceColor)),Ee===void 0||Ee.attribute!==Le||Le&&Ee.data!==Le.data)return!0;G++}return s.attributesNum!==G||s.index!==V}function h(I,N,D,V){let K={},B=N.attributes,G=0,ne=D.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let Ee=B[Z];Ee===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Ee=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Ee=I.instanceColor));let Le={};Le.attribute=Ee,Ee&&Ee.data&&(Le.data=Ee.data),K[Z]=Le,G++}s.attributes=K,s.attributesNum=G,s.index=V}function g(){let I=s.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function b(I){x(I,0)}function x(I,N){let D=s.newAttributes,V=s.enabledAttributes,K=s.attributeDivisors;D[I]=1,V[I]===0&&(n.enableVertexAttribArray(I),V[I]=1),K[I]!==N&&(n.vertexAttribDivisor(I,N),K[I]=N)}function y(){let I=s.newAttributes,N=s.enabledAttributes;for(let D=0,V=N.length;D<V;D++)N[D]!==I[D]&&(n.disableVertexAttribArray(D),N[D]=0)}function S(I,N,D,V,K,B,G){G===!0?n.vertexAttribIPointer(I,N,D,K,B):n.vertexAttribPointer(I,N,D,V,K,B)}function M(I,N,D,V){g();let K=V.attributes,B=D.getAttributes(),G=N.defaultAttributeValues;for(let ne in B){let Z=B[ne];if(Z.location>=0){let se=K[ne];if(se===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),se!==void 0){let Ee=se.normalized,Le=se.itemSize,Ge=e.get(se);if(Ge===void 0)continue;let le=Ge.buffer,Pe=Ge.type,Oe=Ge.bytesPerElement,Ze=Pe===n.INT||Pe===n.UNSIGNED_INT||se.gpuType===Ec;if(se.isInterleavedBufferAttribute){let $=se.data,ve=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Ve=se.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let He=0;He<Z.locationSize;He++)x(Z.location+He,$.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let He=0;He<Z.locationSize;He++)b(Z.location+He);n.bindBuffer(n.ARRAY_BUFFER,le);for(let He=0;He<Z.locationSize;He++)S(Z.location+He,Le/Z.locationSize,Pe,Ee,ve*Oe,(Ve+Le/Z.locationSize*He)*Oe,Ze)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<Z.locationSize;$++)x(Z.location+$,se.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<Z.locationSize;$++)b(Z.location+$);n.bindBuffer(n.ARRAY_BUFFER,le);for(let $=0;$<Z.locationSize;$++)S(Z.location+$,Le/Z.locationSize,Pe,Ee,Le*Oe,Le/Z.locationSize*$*Oe,Ze)}}else if(G!==void 0){let Ee=G[ne];if(Ee!==void 0)switch(Ee.length){case 2:n.vertexAttrib2fv(Z.location,Ee);break;case 3:n.vertexAttrib3fv(Z.location,Ee);break;case 4:n.vertexAttrib4fv(Z.location,Ee);break;default:n.vertexAttrib1fv(Z.location,Ee)}}}}y()}function T(){C();for(let I in i){let N=i[I];for(let D in N){let V=N[D];for(let K in V){let B=V[K];for(let G in B)c(B[G].object),delete B[G];delete V[K]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let D in N){let V=N[D];for(let K in V){let B=V[K];for(let G in B)c(B[G].object),delete B[G];delete V[K]}}delete i[I.id]}function E(I){for(let N in i){let D=i[N];for(let V in D){let K=D[V];if(K[I.id]===void 0)continue;let B=K[I.id];for(let G in B)c(B[G].object),delete B[G];delete K[I.id]}}}function w(I){for(let N in i){let D=i[N],V=I.isInstancedMesh===!0?I.id:0,K=D[V];if(K!==void 0){for(let B in K){let G=K[B];for(let ne in G)c(G[ne].object),delete G[ne];delete K[B]}delete D[V],Object.keys(D).length===0&&delete i[N]}}}function C(){R(),r=!0,s!==a&&(s=a,u(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:b,disableUnusedAttributes:y}}function hb(n,e,t){let i;function a(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function fb(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(E){return!(E!==Ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ti&&E!==Jn&&!w&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(ft("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),b=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:v}}function db(n){let e=this,t=null,i=0,a=!1,s=!1,r=new Ii,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||i!==0||a;return a=f,i=m.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,f){t=c(m,f,0)},this.setState=function(m,f,p){let h=m.clippingPlanes,g=m.clipIntersection,b=m.clipShadows,x=n.get(m);if(!a||h===null||h.length===0||s&&!b)s?c(null):u();else{let y=s?0:i,S=y*4,M=x.clippingState||null;l.value=M,M=c(h,f,S,p);for(let T=0;T!==S;++T)M[T]=t[T];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(m,f,p,h){let g=m!==null?m.length:0,b=null;if(g!==0){if(b=l.value,h!==!0||b===null){let x=p+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(b===null||b.length<x)&&(b=new Float32Array(x));for(let S=0,M=p;S!==g;++S,M+=4)r.copy(m[S]).applyMatrix4(y,o),r.normal.toArray(b,M),b[M+3]=r.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,b}}var Ed=256,pb=3,mb=20,Vd=256,Wd=16,gb=3,bb=new O,xb=new ct,f0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new u0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){let{size:r=256,position:o=bb}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(xb));let b=new pr(i,a,c);return b.position.copy(o),b.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=h,e.background=g,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,Fo(e))}_fromTexture(e,t){e.mapping===ya||e.mapping===Ha?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=h0(e,!1,!1),i=Math.log2(e)-pb;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=h0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yb(),this._integrationMaterial=_b());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wd);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-gb)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mb());let i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function yb(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function _b(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function Mb(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mb}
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
	`)}function vb(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,p=!1){return f==null?null:p?r(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Po||p===ko)if(e.has(f)){let h=e.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let g=new Ho(h.height);return g.fromEquirectangularTexture(n,f),e.set(f,g),f.addEventListener("dispose",u),o(g.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===Po||p===ko,g=p===ya||p===Ha;if(h||g){let b=t.get(f),x=b!==void 0?b.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new f0(n)),b=h?i.fromEquirectangular(f,b):i.fromCubemap(f,b),b.texture.pmremVersion=f.pmremVersion,t.set(f,b),b.texture;if(b!==void 0)return b.texture;{let y=f.image;return h&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new f0(n)),b=h?i.fromEquirectangular(f):i.fromCubemap(f),b.texture.pmremVersion=f.pmremVersion,t.set(f,b),f.addEventListener("dispose",c),b.texture):null}}}return f}function o(f,p){return p===Po?f.mapping=ya:p===ko&&(f.mapping=Ha),f}function l(f){let p=0,h=6;for(let g=0;g<h;g++)f[g]!==void 0&&p++;return p===h}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function c(f){let p=f.target;p.removeEventListener("dispose",c);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:m}}function Eb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Vi("WebGLRenderer: "+i+" extension not supported."),a}}}function Sb(n,e,t,i){let a={},s=new WeakMap,r=new FinalizationRegistry(h=>delete a[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let b in h.attributes)e.remove(h.attributes[b]);h.removeEventListener("dispose",o),delete a[h.id],r.unregister(h);let g=s.get(h);g&&(e.remove(g),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function u(h,g){return a[g.id]!==void 0||(g.addEventListener("dispose",o),a[g.id]=new WeakRef(g),r.register(g,g.id,g),t.memory.geometries++),g}function c(h){let g=h.attributes;for(let b in g)e.update(g[b],n.ARRAY_BUFFER)}function m(h){let g=h.index,b=h.attributes.position,x=0;if(b===void 0)return;let y=g!==null?g.count:b.count-1,S=b.count>=65535?sr:ar,M=new S(Math.ceil(y/3)*6,1),T=M.array;if(g!==null){let E=g.array;x=g.version;for(let w=0,C=0;w<y;w+=3){let R=E[w+0],I=E[w+1],N=E[w+2];T[C++]=R,T[C++]=I,T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=R}}else{x=b.version;for(let E=0,w=0;E<y;E+=3){let C=E+0,R=E+1,I=E+2;T[w++]=C,T[w++]=R,T[w++]=R,T[w++]=I,T[w++]=I,T[w++]=C}}M.version=x;let v=s.get(h);v&&e.remove(v),s.set(h,M)}function f(h){let g=s.get(h);if(g){let b=h.index;b!==null&&g.version<b.version&&m(h)}else m(h);return s.get(h)}function p(){for(let h in a){let g=a[h].deref();g!==void 0&&l(g)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function Tb(n,e,t){let i;function a(m){i=m}let s,r;function o(m){s=m.type,r=m.bytesPerElement}function l(m,f){n.drawElements(i,f,s,m*r),t.update(f,i,1)}function u(m,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,m*r,p),t.update(f,i,p))}function c(m,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,m,0,p);let g=0;for(let b=0;b<p;b++)g+=f[b];t.update(g,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function wb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Ab(n,e,t){let i=new WeakMap,a=new Jt;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==m){let C=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),h===!0&&(S=2),g===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*T*4*m),E=new Qr(v,M,T,m);E.type=Jn,E.needsUpdate=!0;let w=S*4;for(let R=0;R<m;R++){let I=b[R],N=x[R],D=y[R],V=M*T*4*R;for(let K=0;K<I.count;K++){let B=K*w;p===!0&&(a.fromBufferAttribute(I,K),v[V+B+0]=a.x,v[V+B+1]=a.y,v[V+B+2]=a.z,v[V+B+3]=0),h===!0&&(a.fromBufferAttribute(N,K),v[V+B+4]=a.x,v[V+B+5]=a.y,v[V+B+6]=a.z,v[V+B+7]=0),g===!0&&(a.fromBufferAttribute(D,K),v[V+B+8]=a.x,v[V+B+9]=a.y,v[V+B+10]=a.z,v[V+B+11]=D.itemSize===4?a.w:1)}}f={count:m,texture:E,size:new xe(M,T)},i.set(o,f),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let g=0;g<u.length;g++)p+=u[g];let h=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Rb(n,e,t,i,a){let s=new WeakMap;function r(u){let c=a.render.frame,m=u.geometry,f=e.get(u,m);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Pb={[Pu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function kb(n,e,t,i,a,s){let r=new ci(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new cn;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));let m=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(c,m),p=new To(-1,1,1,-1,0,1),h=null,g=null,b=!1,x,y=null,S=[],M=!1,T=performance.now();this.setSize=function(v,E){r.setSize(v,E),o!==null&&o.setSize(v,E),l!==null&&l.setSize(v,E);for(let w=0;w<S.length;w++){let C=S[w];C.setSize&&C.setSize(v,E)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let E=r.width,w=r.height;S.length>0&&o===null&&(o=new ci(E,w,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new ci(E,w,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let C=a===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&u===null&&(u=new xa(E,w),s===!0&&(u.format=Qi,u.type=gs)),r.dispose(),r.depthTexture=C?u:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let I=S[R];I.setSize&&I.setSize(E,w),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(v,E){if(b||v.toneMapping===$i&&S.length===0)return!1;if(y=E,E!==null){let w=E.width,C=E.height;(r.width!==w||r.height!==C)&&this.setSize(w,C)}return M===!1&&v.setRenderTarget(r),x=v.toneMapping,v.toneMapping=$i,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=x,b=!0;let E=performance.now(),w=(E-T)/1e3;T=E;let C=r,R=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(v,R,C,w),N.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(h!==v.outputColorSpace||g!==v.toneMapping){h=v.outputColorSpace,g=v.toneMapping,m.defines={},Lt.getTransfer(h)===Kt&&(m.defines.SRGB_TRANSFER="");let I=Pb[g];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(y),v.render(f,p),y=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),m.dispose()}}var Xd=new jn,Kd=new xa(1,1),jd=new lo(1),qd=new Qr,Yd=new Zl,Jd=new oo,Sd=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,s=Sd[a];if(s===void 0&&(s=new Float32Array(a),Sd[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function p0(n,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function Nb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),Sn(t,i)}}function Ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),Sn(t,i)}}function Fb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(En(t,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),Sn(t,i)}}function Ob(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function m0(n){return n.version===0&&(n.compareFunction=Xu,n.needsUpdate=!0),n}function Kb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=m0(Kd):s=Xd,t.setTexture2D(e||s,a)}function jb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Yd,a)}function qb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=m0(jd):s=Jd,t.setTextureCube(e||s,a)}function Yb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||qd,a)}function Jb(n){switch(n){case 5126:return Cb;case 35664:return Ib;case 35665:return Lb;case 35666:return Db;case 35674:return Nb;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return zb;case 36294:return Vb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}function Zb(n,e){n.uniform1fv(this.addr,e)}function $b(n,e){let t=yr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qb(n,e){let t=yr(e,this.size,3);n.uniform3fv(this.addr,t)}function ex(n,e){let t=yr(e,this.size,4);n.uniform4fv(this.addr,t)}function tx(n,e){let t=yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nx(n,e){let t=yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ix(n,e){let t=yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ax(n,e){n.uniform1iv(this.addr,e)}function sx(n,e){n.uniform2iv(this.addr,e)}function rx(n,e){n.uniform3iv(this.addr,e)}function ox(n,e){n.uniform4iv(this.addr,e)}function lx(n,e){n.uniform1uiv(this.addr,e)}function cx(n,e){n.uniform2uiv(this.addr,e)}function ux(n,e){n.uniform3uiv(this.addr,e)}function hx(n,e){n.uniform4uiv(this.addr,e)}function fx(n,e,t){let i=this.cache,a=e.length,s=p0(t,a);En(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=m0(Kd):r=Xd;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function dx(n,e,t){let i=this.cache,a=e.length,s=p0(t,a);En(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Yd,s[r])}function px(n,e,t){let i=this.cache,a=e.length,s=p0(t,a);En(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=m0(jd):r=Jd;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function mx(n,e,t){let i=this.cache,a=e.length,s=p0(t,a);En(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||qd,s[r])}function gx(n){switch(n){case 5126:return Zb;case 35664:return $b;case 35665:return Qb;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return ax;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jb(t.type)}},rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Pd(n,e){n.seq.push(e),n.map[e.id]=e}function bx(n,e,t){let i=n.name,a=i.length;for(nh.lastIndex=0;;){let s=nh.exec(i),r=nh.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===a){Pd(t,u===void 0?new sh(o,n,e):new rh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new oh(o),Pd(t,m)),t=m}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);bx(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){let s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xx=37297,yx=0;function _x(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Cd=new _t;function Mx(n){Lt._getMatrix(Cd,Lt.workingColorSpace,n);let e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(n)){case Jr:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Id(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_x(n.getShaderSource(e),o)}else return s}function vx(n,e){let t=Mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ex={[Pu]:"Linear",[ku]:"Reinhard",[Cu]:"Cineon",[Ro]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};function Sx(n,e){let t=Ex[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var c0=new O;function Tx(){Lt.getLuminanceCoefficients(c0);let n=c0.x.toFixed(4),e=c0.y.toFixed(4),t=c0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Ax(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let s=n.getActiveAttrib(e,a),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Bo(n){return n!==""}function Ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(n){return n.replace(Px,kx)}function kx(n,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lh(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(Cx,Ix)}function Ix(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Ud(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Lx={[fs]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Dx(n){return Lx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nx={[Ha]:"ENVMAP_MODE_REFRACTION"};function Ux(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fx={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function Ox(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[n.combine]||"ENVMAP_BLENDING_NONE"}function Bx(n,e,t,i){let a=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Dx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Ux(t),m=Ox(t),f=wx(t),p=Ax(s),h=a.createProgram(),g,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bo).join(`
`),g.length>0&&(g+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bo).join(`
`),b.length>0&&(b+=`
`)):(g=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),b=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Rt.tonemapping_pars_fragment:"",t.toneMapping!==$i?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),r=lh(r),r=Ld(r,t),r=Dd(r,t),o=lh(o),o=Ld(o,t),o=Dd(o,t),r=Nd(r),o=Nd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,b=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let y=x+g+r,S=x+b+o,M=kd(a,a.VERTEX_SHADER,y),T=kd(a,a.FRAGMENT_SHADER,S);a.attachShader(h,M),a.attachShader(h,T),t.index0AttributeName!==void 0?a.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,"position"),a.linkProgram(h);function v(R){if(n.debug.checkShaderErrors){let I=a.getProgramInfoLog(h)||"",N=a.getShaderInfoLog(M)||"",D=a.getShaderInfoLog(T)||"",V=I.trim(),K=N.trim(),B=D.trim(),G=!0,ne=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,h,M,T);else{let Z=Id(a,M,"vertex"),se=Id(a,T,"fragment");dt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Z+`
`+se)}else V!==""?ft("WebGLProgram: Program Info Log:",V):(K===""||B==="")&&(ne=!1);ne&&(R.diagnostics={runnable:G,programLog:V,vertexShader:{log:K,prefix:g},fragmentShader:{log:B,prefix:b}})}a.deleteShader(M),a.deleteShader(T),E=new br(a,h),w=Rx(a,h)}let E;this.getUniforms=function(){return E===void 0&&v(this),E};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(h,xx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=T,this}var Hx=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}},uh=class{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}};function Gx(n){return n===Ga||n===No||n===Uo}function zx(n,e,t,i,a,s){let r=new eo,o=new ch,l=new Set,u=[],c=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(E){return l.add(E),E===0?"uv":`uv${E}`}function h(E,w,C,R,I,N){let D=R.fog,V=I.geometry,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?R.environment:null,B=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,G=e.get(E.envMap||K,B),ne=f[E.type],Z=i.precision;E.precision!==null&&(Z=i.getMaxPrecision(E.precision),Z!==E.precision&&ft("WebGLProgram.getParameters:",E.precision,"not supported, using",Z,"instead."));let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ee=se!==void 0?se.length:0,Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let Ge,le,Pe,Oe;if(ne){let ye=ta[ne];Ge=ye.vertexShader,le=ye.fragmentShader}else{Ge=E.vertexShader,le=E.fragmentShader;let ye=o.getVertexShaderStage(E),De=o.getFragmentShaderStage(E);o.update(E,ye,De),Pe=ye.id,Oe=De.id}let Ze=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ve=I.isInstancedMesh===!0,Ve=I.isBatchedMesh===!0,He=!!E.map,tt=!!E.matcap,gt=!!G,fe=gt&&G.isPMREMTexture===!0,Me=!!E.aoMap,de=!!E.lightMap,Be=!!E.bumpMap&&E.wireframe===!1,Ae=!!E.normalMap,rt=!!E.displacementMap,Je=!!E.emissiveMap,pt=!!E.metalnessMap,vt=!!E.roughnessMap,Mt=E.anisotropy>0,X=E.clearcoat>0,$t=E.diffuseRoughness>0,Et=E.dispersion>0,Ft=E.retroreflectivity>0,Ce=E.iridescence>0,Gt=E.sheen>0,j=E.transmission>0,ue=Mt&&!!E.anisotropyMap,P=X&&!!E.clearcoatMap,A=X&&!!E.clearcoatNormalMap,Y=X&&!!E.clearcoatRoughnessMap,be=$t&&!!E.diffuseRoughnessMap,z=Ce&&!!E.iridescenceMap,L=Ce&&!!E.iridescenceThicknessMap,he=Gt&&!!E.sheenColorMap,W=Gt&&!!E.sheenRoughnessMap,U=!!E.specularMap,re=!!E.specularColorMap,Ne=!!E.specularIntensityMap,F=j&&!!E.transmissionMap,ie=j&&!!E.thicknessMap,me=!!E.gradientMap,Te=!!E.alphaMap,Ie=E.alphaTest>0,ke=!!E.alphaHash,Xe=!!E.extensions,ce=$i;E.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(ce=n.toneMapping);let lt=fe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ke={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:Ge,fragmentShader:le,defines:E.defines,customVertexShaderID:Pe,customFragmentShaderID:Oe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Z,batching:Ve,batchingColor:Ve&&I._colorsTexture!==null,instancing:ve,instancingColor:ve&&I.instanceColor!==null,instancingMorph:ve&&I.morphTexture!==null,outputColorSpace:Ze===null?n.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:He,matcap:tt,envMap:gt,envMapMode:gt&&G.mapping,envMapPMREM:fe,envMapMaxLod:fe?lt.length-1:null,envMapSize:fe?lt[0].width:null,aoMap:Me,lightMap:de,bumpMap:Be,normalMap:Ae,displacementMap:rt,emissiveMap:Je,normalMapObjectSpace:Ae&&E.normalMapType===ed,normalMapTangentSpace:Ae&&E.normalMapType===r0,packedNormalMap:Ae&&E.normalMapType===r0&&Gx(E.normalMap.format),metalnessMap:pt,roughnessMap:vt,anisotropy:Mt,anisotropyMap:ue,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:$t,diffuseRoughnessMap:be,dispersion:Et,retroreflection:Ft,iridescence:Ce,iridescenceMap:z,iridescenceThicknessMap:L,sheen:Gt,sheenColorMap:he,sheenRoughnessMap:W,specularMap:U,specularColorMap:re,specularIntensityMap:Ne,transmission:j,transmissionMap:F,thicknessMap:ie,gradientMap:me,opaque:E.transparent===!1&&E.blending===Ba&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ie,alphaHash:ke,combine:E.combine,mapUv:He&&p(E.map.channel),aoMapUv:Me&&p(E.aoMap.channel),lightMapUv:de&&p(E.lightMap.channel),bumpMapUv:Be&&p(E.bumpMap.channel),normalMapUv:Ae&&p(E.normalMap.channel),displacementMapUv:rt&&p(E.displacementMap.channel),emissiveMapUv:Je&&p(E.emissiveMap.channel),metalnessMapUv:pt&&p(E.metalnessMap.channel),roughnessMapUv:vt&&p(E.roughnessMap.channel),anisotropyMapUv:ue&&p(E.anisotropyMap.channel),clearcoatMapUv:P&&p(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(E.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(E.iridescenceMap.channel),iridescenceThicknessMapUv:L&&p(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(E.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(E.sheenRoughnessMap.channel),specularMapUv:U&&p(E.specularMap.channel),specularColorMapUv:re&&p(E.specularColorMap.channel),specularIntensityMapUv:Ne&&p(E.specularIntensityMap.channel),transmissionMapUv:F&&p(E.transmissionMap.channel),thicknessMapUv:ie&&p(E.thicknessMap.channel),alphaMapUv:Te&&p(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ae||Mt),vertexNormals:!!V.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(He||Te),fog:!!D,useFog:E.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||V.attributes.normal===void 0&&Ae===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:He&&E.map.isVideoTexture===!0&&Lt.getTransfer(E.map.colorSpace)===Kt,decodeVideoTextureEmissive:Je&&E.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(E.emissiveMap.colorSpace)===Kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ct,flipSided:E.side===Un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xe&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&E.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function g(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)w.push(C),w.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(b(w,E),x(w,E)),w.push(E.customProgramCacheKey),w.join()}function b(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapPMREM),E.push(w.envMapMaxLod),E.push(w.envMapSize),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.diffuseRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.numSunLights),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numSunLightShadows),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbeGrids),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function x(E,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function y(E){let w=f[E.type],C;if(w){let R=ta[w];C=bd.clone(R.uniforms)}else C=E.uniforms;return C}function S(E,w){let C=c.get(w);return C!==void 0?++C.usedTimes:(C=new Bx(n,w,E,a),u.push(C),c.set(w,C)),C}function M(E){if(--E.usedTimes===0){let w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),c.delete(E.cacheKey),E.destroy()}}function T(E){o.remove(E)}function v(){o.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:v}}function Vx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Wx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){let n=[],e=0,t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,h,g,b,x){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:h,materialVariant:r(f),groupOrder:g,renderOrder:f.renderOrder,z:b,group:x},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=h,y.materialVariant=r(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=b,y.group=x),e++,y}function l(f,p,h,g,b,x,y){y.reversedDepth===!0&&(b=-b);let S=o(f,p,h,g,b,x);h.transmission>0?i.push(S):h.transparent===!0?a.push(S):t.push(S)}function u(f,p,h,g,b,x){let y=o(f,p,h,g,b,x);h.transmission>0?i.unshift(y):h.transparent===!0?a.unshift(y):t.unshift(y)}function c(f,p){t.length>1&&t.sort(f||Wx),i.length>1&&i.sort(p||Fd),a.length>1&&a.sort(p||Fd)}function m(){for(let f=e,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:u,finish:m,sort:c}}function Xx(){let n=new WeakMap;function e(i,a){let s=n.get(i),r;return s===void 0?(r=new Od,n.set(i,[r])):a>=s.length?(r=new Od,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ct};break;case"SpotLight":t={position:new O,direction:new O,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qx=0;function Yx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jx(n){let e=new Kx,t=jx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new O,s=new jt,r=new jt;function o(u){let c=0,m=0,f=0,p=0,h=0,g=0,b=0,x=0,y=0,S=0,M=0,T=0,v=0,E=0,w=0,C=0;u.sort(Yx);for(let I=0,N=u.length;I<N;I++){let D=u[I],V=D.color,K=D.intensity,B=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ga?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=V.r*K,m+=V.g*K,f+=V.b*K;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,se=t.get(D);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[h]=se,i.sunShadowMap[h]=G;let Ee=Z.getViewportCount();for(let Le=0;Le<Ee;Le++)i.sunShadowMatrix[g+Le]=Z.getMatrix(Le),i.sunShadowCascade[g+Le]=Z._cascadeData[Le];g+=Ee,h++}i.sun[p]=ne,p++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,se=t.get(D);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,i.directionalShadow[b]=se,i.directionalShadowMap[b]=G,i.directionalShadowMatrix[b]=D.shadow.matrix,T++}i.directional[b]=ne,b++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(V).multiplyScalar(K),ne.distance=B,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[y]=ne;let Z=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,Z.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=Z.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=G,E++}y++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(V).multiplyScalar(K),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=ne,S++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let Z=D.shadow,se=t.get(D);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,se.shadowCameraNear=Z.camera.near,se.shadowCameraFar=Z.camera.far,i.pointShadow[x]=se,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=D.shadow.matrix,v++}i.point[x]=ne,x++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(K),ne.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[M]=ne,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=m,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==b||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==h||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==E||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=b,i.spot.length=y,i.rectArea.length=S,i.point.length=x,i.hemi.length=M,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=b,R.pointLength=x,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=h,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=E,R.numSpotMaps=w,i.version=qx++)}function l(u,c){let m=0,f=0,p=0,h=0,g=0,b=0,x=c.matrixWorldInverse;for(let y=0,S=u.length;y<S;y++){let M=u[y];if(M.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),m++}else if(M.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),f++}else if(M.isSpotLight){let T=i.spot[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),h++}else if(M.isRectAreaLight){let T=i.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),r.identity(),s.copy(M.matrixWorld),s.premultiply(x),r.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){let T=i.hemi[b];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),b++}}}return{setup:o,setupView:l,state:i}}function Bd(n){let e=new Jx(n),t=[],i=[],a=[];function s(m){c.camera=m,t.length=0,i.length=0,a.length=0}function r(m){m.isLightProbeGrid?a.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),a.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function u(m){e.setupView(t,m)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function Zx(n){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Bd(n),e.set(a,[o])):s>=r.length?(o=new Bd(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ey=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ty=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Hd=new jt,Oo=new O,ih=new O;function ny(n,e,t){let i=new La,a=new xe,s=new xe,r=new Jt,o=new cc,l=new uc,u={},c=t.maxTextureSize,m={[Oa]:Un,[Un]:Oa,[Ct]:Ct},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:$x,fragmentShader:Qx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new cn;h.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Vt(h,f),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let x=this.type;this.render=function(v,E,w){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||v.length===0)return;this.type===Cf&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&E.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=v.length;V<K;V++){let B=v[V],G=B.shadow;if(G===void 0){ft("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let ne=G.getFrameExtents();a.multiply(ne),s.copy(G.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/ne.x),a.x=s.x*ne.x,G.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/ne.y),a.y=s.y*ne.y,G.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mr){if(B.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ci(a.x,a.y,{format:Ga,type:Ni,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new xa(a.x,a.y,Jn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn}else B.isPointLight?(G.map=new Ho(a.x),G.map.depthTexture=new lo(a.x,Di)):(G.map=new ci(a.x,a.y),G.map.depthTexture=new xa(a.x,a.y,Di)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Xi,this.type===fs?(G.map.depthTexture.compareFunction=Z?Wu:Vu,G.map.depthTexture.minFilter=Kn,G.map.depthTexture.magFilter=Kn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let se=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,w);let Ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Le=0;Le<se;Le++){let Ge=G.getCamera(Le);if(B.isPointLight){let le=G.camera,Pe=G.matrix,Oe=B.distance||le.far;Oe!==le.far&&(le.far=Oe,le.updateProjectionMatrix()),Oo.setFromMatrixPosition(B.matrixWorld),le.position.copy(Oo),ih.copy(le.position),ih.add(ey[Le]),le.up.copy(ty[Le]),le.lookAt(ih),le.updateMatrixWorld(),Pe.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Hd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Hd,le.coordinateSystem,le.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(G.map),n.clear());let le=G.getViewport(Le);r.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),N.viewport(r)}i=G.getFrustum(Le),M(E,w,Ge,B,Ee,this.type)}G.isPointLightShadow!==!0&&this.type===mr&&y(G,w),G.needsUpdate=!1}x=this.type,b.needsUpdate=!1,n.setRenderTarget(C,R,I)};function y(v,E){let w=e.update(g);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new ci(a.x,a.y,{format:Ga,type:Ni}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(E,null,w,f,g,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(E,null,w,p,g,null)}function S(v,E,w,C){let R=null,I=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=R.uuid,D=E.uuid,V=u[N];V===void 0&&(V={},u[N]=V);let K=V[D];K===void 0&&(K=R.clone(),V[D]=K,E.addEventListener("dispose",T)),R=K}if(R.visible=E.visible,R.wireframe=E.wireframe,C===mr?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:m[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=w}return R}function M(v,E,w,C,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===mr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let V=e.update(v),K=v.material;if(Array.isArray(K)){let B=V.groups;for(let G=0,ne=B.length;G<ne;G++){let Z=B[G],se=K[Z.materialIndex];if(se&&se.visible){let Ee=S(v,se,C,I);v.onBeforeShadow(n,v,E,w,V,Ee,Z),n.renderBufferDirect(w,null,V,Ee,v,Z),v.onAfterShadow(n,v,E,w,V,Ee,Z)}}}else if(K.visible){let B=S(v,K,C,I);v.onBeforeShadow(n,v,E,w,V,B,null),n.renderBufferDirect(w,null,V,B,v,null),v.onAfterShadow(n,v,E,w,V,B,null)}}let D=v.children;for(let V=0,K=D.length;V<K;V++)M(D[V],E,w,C,R,I)}function T(v){v.target.removeEventListener("dispose",T);for(let w in u){let C=u[w],R=v.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function iy(n,e){function t(){let F=!1,ie=new Jt,me=null,Te=new Jt(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!F&&(n.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,ke,Xe,ce,lt){lt===!0&&(Ie*=ce,ke*=ce,Xe*=ce),ie.set(Ie,ke,Xe,ce),Te.equals(ie)===!1&&(n.clearColor(Ie,ke,Xe,ce),Te.copy(ie))},reset:function(){F=!1,me=null,Te.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,me=null,Te=null,Ie=null;return{setReversed:function(ke){if(ie!==ke){let Xe=e.get("EXT_clip_control");ke?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ie=ke;let ce=Ie;Ie=null,this.setClear(ce)}},getReversed:function(){return ie},setTest:function(ke){ke?$(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ke){me!==ke&&!F&&(n.depthMask(ke),me=ke)},setFunc:function(ke){if(ie&&(ke=ud[ke]),Te!==ke){switch(ke){case Hl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=ke}},setLocked:function(ke){F=ke},setClear:function(ke){Ie!==ke&&(Ie=ke,ie&&(ke=1-ke),n.clearDepth(ke))},reset:function(){F=!1,me=null,Te=null,Ie=null,ie=!1}}}function a(){let F=!1,ie=null,me=null,Te=null,Ie=null,ke=null,Xe=null,ce=null,lt=null;return{setTest:function(Ke){F||(Ke?$(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Ke){ie!==Ke&&!F&&(n.stencilMask(Ke),ie=Ke)},setFunc:function(Ke,ye,De){(me!==Ke||Te!==ye||Ie!==De)&&(n.stencilFunc(Ke,ye,De),me=Ke,Te=ye,Ie=De)},setOp:function(Ke,ye,De){(ke!==Ke||Xe!==ye||ce!==De)&&(n.stencilOp(Ke,ye,De),ke=Ke,Xe=ye,ce=De)},setLocked:function(Ke){F=Ke},setClear:function(Ke){lt!==Ke&&(n.clearStencil(Ke),lt=Ke)},reset:function(){F=!1,ie=null,me=null,Te=null,Ie=null,ke=null,Xe=null,ce=null,lt=null}}}let s=new t,r=new i,o=new a,l={},u=new WeakMap,c={},m={},f={},p=new WeakMap,h=[],g=null,b=!1,x=null,y=null,S=null,M=null,T=null,v=null,E=null,w=new ct(0,0,0),C=0,R=!1,I=null,N=null,D=null,V=null,K=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=ne>=2);let se=null,Ee={},Le=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),le=new Jt().fromArray(Le),Pe=new Jt().fromArray(Ge);function Oe(F,ie,me,Te){let Ie=new Uint8Array(4),ke=n.createTexture();n.bindTexture(F,ke),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<me;Xe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(ie+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return ke}let Ze={};Ze[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ze[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ze[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(n.DEPTH_TEST),r.setFunc(Zs),Ae(!1),rt(Eu),$(n.CULL_FACE),de(ds);function $(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function ve(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function Ve(F,ie){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ie&&f[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),f[n.DRAW_FRAMEBUFFER]=ie,f[n.READ_FRAMEBUFFER]=ie,!0):f[F]===ie?!1:(n.bindFramebuffer(F,ie),f[F]=ie,!0)}function He(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function tt(F,ie){let me=h,Te=!1;if(F){me=p.get(ie),me===void 0&&(me=[],p.set(ie,me));let Ie=F.textures;if(me.length!==Ie.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ke=0,Xe=Ie.length;ke<Xe;ke++)me[ke]=n.COLOR_ATTACHMENT0+ke;me.length=Ie.length,Te=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Te=!0);Te&&n.drawBuffers(me)}function gt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let fe={[ps]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};fe[Nf]=n.MIN,fe[Uf]=n.MAX;let Me={[Ff]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Xf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[Gf]:n.DST_ALPHA,[Hf]:n.ONE_MINUS_SRC_COLOR,[Au]:n.ONE_MINUS_SRC_ALPHA,[Wf]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[jf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function de(F,ie,me,Te,Ie,ke,Xe,ce,lt,Ke){if(F===ds){b===!0&&(ve(n.BLEND),b=!1);return}if(b===!1&&($(n.BLEND),b=!0),F!==If){if(F!==x||Ke!==R){if((y!==ps||T!==ps)&&(n.blendEquation(n.FUNC_ADD),y=ps,T=ps),Ke)switch(F){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}S=null,M=null,v=null,E=null,w.set(0,0,0),C=0,x=F,R=Ke}return}Ie=Ie||ie,ke=ke||me,Xe=Xe||Te,(ie!==y||Ie!==T)&&(n.blendEquationSeparate(fe[ie],fe[Ie]),y=ie,T=Ie),(me!==S||Te!==M||ke!==v||Xe!==E)&&(n.blendFuncSeparate(Me[me],Me[Te],Me[ke],Me[Xe]),S=me,M=Te,v=ke,E=Xe),(ce.equals(w)===!1||lt!==C)&&(n.blendColor(ce.r,ce.g,ce.b,lt),w.copy(ce),C=lt),x=F,R=!1}function Be(F,ie){F.side===Ct?ve(n.CULL_FACE):$(n.CULL_FACE);let me=F.side===Un;ie&&(me=!me),Ae(me),F.blending===Ba&&F.transparent===!1?de(ds):de(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let Te=F.stencilWrite;o.setTest(Te),Te&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function rt(F){F!==Pf?($(n.CULL_FACE),F!==N&&(F===Eu?n.cullFace(n.BACK):F===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),N=F}function Je(F){F!==D&&(G&&n.lineWidth(F),D=F)}function pt(F,ie,me){F?($(n.POLYGON_OFFSET_FILL),(V!==ie||K!==me)&&(V=ie,K=me,r.getReversed()&&(ie=-ie,me=-me),n.polygonOffset(ie,me))):ve(n.POLYGON_OFFSET_FILL)}function vt(F){F?$(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Mt(F){F===void 0&&(F=n.TEXTURE0+B-1),se!==F&&(n.activeTexture(F),se=F)}function X(F,ie,me){me===void 0&&(se===null?me=n.TEXTURE0+B-1:me=se);let Te=Ee[me];Te===void 0&&(Te={type:void 0,texture:void 0},Ee[me]=Te),(Te.type!==F||Te.texture!==ie)&&(se!==me&&(n.activeTexture(me),se=me),n.bindTexture(F,ie||Ze[F]),Te.type=F,Te.texture=ie)}function $t(){let F=Ee[se];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ce(){try{n.texSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Y(){try{n.texImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function be(){try{n.texImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function z(F){return m[F]!==void 0?m[F]:n.getParameter(F)}function L(F,ie){m[F]!==ie&&(n.pixelStorei(F,ie),m[F]=ie)}function he(F){le.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),le.copy(F))}function W(F){Pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Pe.copy(F))}function U(F,ie){let me=u.get(ie);me===void 0&&(me=new WeakMap,u.set(ie,me));let Te=me.get(F);Te===void 0&&(Te=n.getUniformBlockIndex(ie,F.name),n.uniformBlockBinding(ie,Te,Te),me.set(F,Te))}function re(F,ie,me){let Ie=u.get(ie).get(F);l[Ie]!==me&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ie,me),l[Ie]=me)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},m={},se=null,Ee={},f={},l={},p=new WeakMap,h=[],g=null,b=!1,x=null,y=null,S=null,M=null,T=null,v=null,E=null,w=new ct(0,0,0),C=0,R=!1,I=null,N=null,D=null,V=null,K=null,le.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:ve,bindFramebuffer:Ve,getBoundFramebuffer:He,drawBuffers:tt,useProgram:gt,setBlending:de,setMaterial:Be,setFlipSided:Ae,setCullFace:rt,setLineWidth:Je,setPolygonOffset:pt,setScissorTest:vt,activeTexture:Mt,bindTexture:X,unbindTexture:$t,compressedTexImage2D:Et,compressedTexImage3D:Ft,texImage2D:Y,texImage3D:be,pixelStorei:L,getParameter:z,updateUBOMapping:U,uniformBlockBinding:re,texStorage2D:P,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:Gt,compressedTexSubImage2D:j,compressedTexSubImage3D:ue,scissor:he,viewport:W,reset:Ne}}function ay(n,e,t,i,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new xe,c=new WeakMap,m=new Set,f,p=new WeakMap,h=new Set,g=new FinalizationRegistry(P=>h.delete(P)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return b?new OffscreenCanvas(P,A):Zr("canvas")}function y(P,A,Y){let be=1,z=ue(P);if((z.width>Y||z.height>Y)&&(be=Y/Math.max(z.width,z.height)),be<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let L=Math.floor(be*z.width),he=Math.floor(be*z.height);f===void 0&&(f=x(L,he));let W=A?x(L,he):f;return W.width=L,W.height=he,W.getContext("2d").drawImage(P,0,0,L,he),ft("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+L+"x"+he+")."),W}else return"data"in P&&ft("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),P;return P}function S(P){return P.type===Jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,A,Y,be,z,L=!1){if(P!==null){if(n[P]!==void 0)return n[P];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he;be&&(he=e.get("EXT_texture_norm16"),he||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=A;if(A===n.RED&&(Y===n.FLOAT&&(W=n.R32F),Y===n.HALF_FLOAT&&(W=n.R16F),Y===n.UNSIGNED_BYTE&&(W=n.R8),Y===n.UNSIGNED_SHORT&&he&&(W=he.R16_EXT),Y===n.SHORT&&he&&(W=he.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(W=n.R8UI),Y===n.UNSIGNED_SHORT&&(W=n.R16UI),Y===n.UNSIGNED_INT&&(W=n.R32UI),Y===n.BYTE&&(W=n.R8I),Y===n.SHORT&&(W=n.R16I),Y===n.INT&&(W=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(W=n.RG32F),Y===n.HALF_FLOAT&&(W=n.RG16F),Y===n.UNSIGNED_BYTE&&(W=n.RG8),Y===n.UNSIGNED_SHORT&&he&&(W=he.RG16_EXT),Y===n.SHORT&&he&&(W=he.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(W=n.RG8UI),Y===n.UNSIGNED_SHORT&&(W=n.RG16UI),Y===n.UNSIGNED_INT&&(W=n.RG32UI),Y===n.BYTE&&(W=n.RG8I),Y===n.SHORT&&(W=n.RG16I),Y===n.INT&&(W=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(W=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(W=n.RGB16UI),Y===n.UNSIGNED_INT&&(W=n.RGB32UI),Y===n.BYTE&&(W=n.RGB8I),Y===n.SHORT&&(W=n.RGB16I),Y===n.INT&&(W=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),Y===n.UNSIGNED_INT&&(W=n.RGBA32UI),Y===n.BYTE&&(W=n.RGBA8I),Y===n.SHORT&&(W=n.RGBA16I),Y===n.INT&&(W=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_SHORT&&he&&(W=he.RGB16_EXT),Y===n.SHORT&&he&&(W=he.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),A===n.RGBA){let U=L?Jr:Lt.getTransfer(z);Y===n.FLOAT&&(W=n.RGBA32F),Y===n.HALF_FLOAT&&(W=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(W=U===Kt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&he&&(W=he.RGBA16_EXT),Y===n.SHORT&&he&&(W=he.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function E(P,A){let Y;return P?A===null||A===Di||A===gs?Y=n.DEPTH24_STENCIL8:A===Jn?Y=n.DEPTH32F_STENCIL8:A===gr&&(Y=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Di||A===gs?Y=n.DEPTH_COMPONENT24:A===Jn?Y=n.DEPTH_COMPONENT32F:A===gr&&(Y=n.DEPTH_COMPONENT16),Y}function w(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==Kn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);i.get(P).__ref=A,h.add(A),g.register(P,A,A)}function R(P){let A=i.get(P).__ref;A!==void 0&&(h.delete(A),g.unregister(A))}function I(P){D(P.target)}function N(P){V(P.target)}function D(P){P.removeEventListener("dispose",I),R(P),B(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&m.delete(P)}function V(P){P.removeEventListener("dispose",N),R(P),ne(P)}function K(){for(let P of h){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):D(A))}h.clear(),m.clear()}function B(P){let A=i.get(P);if(A.__webglInit===void 0)return;let Y=P.source,be=p.get(Y);if(be){let z=be[A.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(P),Object.keys(be).length===0&&p.delete(Y)}i.remove(P)}function G(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let Y=P.source,be=p.get(Y);delete be[A.__cacheKey],r.memory.textures--}function ne(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&D(Y),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(A.__webglFramebuffer[z]))for(let L=0;L<A.__webglFramebuffer[z].length;L++)n.deleteFramebuffer(A.__webglFramebuffer[z][L]);else n.deleteFramebuffer(A.__webglFramebuffer[z]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[z])}else{if(Array.isArray(A.__webglFramebuffer))for(let z=0;z<A.__webglFramebuffer.length;z++)n.deleteFramebuffer(A.__webglFramebuffer[z]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let z=0;z<A.__webglColorRenderbuffer.length;z++)A.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[z]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let be=P.textures;for(let z=0,L=be.length;z<L;z++){let he=i.get(be[z]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(be[z])}i.remove(P)}let Z=0;function se(){Z=0}function Ee(){return Z}function Le(P){Z=P}function Ge(){let P=Z;return P>=a.maxTextures&&ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),Z+=1,P}function le(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Pe(P,A){let Y=i.get(P);if(P.isVideoTexture&&Gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let be=P.image;if(be===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{de(Y,P,A);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function Oe(P,A){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){de(Y,P,A);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function Ze(P,A){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){de(Y,P,A);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function $(P,A){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Be(Y,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let ve={[Ia]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},Ve={[fn]:n.NEAREST,[vc]:n.NEAREST_MIPMAP_NEAREST,[Uu]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[$f]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},He={[nd]:n.NEVER,[Xu]:n.ALWAYS,[id]:n.LESS,[Vu]:n.LEQUAL,[ad]:n.EQUAL,[Wu]:n.GEQUAL,[sd]:n.GREATER,[rd]:n.NOTEQUAL};function tt(P,A){let Y=A.magFilter,be=A.minFilter;if(A.type===Jn&&A.format!==Xi&&A.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((Y!==fn||be!==fn&&be!==vc)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=fn,be=be!==fn&&be!==Kn&&A.mipmaps.length>0?vc:fn),n.texParameteri(P,n.TEXTURE_WRAP_S,ve[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ve[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ve[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ve[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ve[be]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==Uu&&A.minFilter!==ms||A.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function gt(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I),C(A));let be=A.source,z=p.get(be);z===void 0&&(z={},p.set(be,z));let L=le(A);if(L!==P.__cacheKey){z[L]===void 0&&(z[L]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),z[L].usedTimes++;let he=z[P.__cacheKey];he!==void 0&&(z[P.__cacheKey].usedTimes--,he.usedTimes===0&&G(A)),P.__cacheKey=L,P.__webglTexture=z[L].texture}return Y}function fe(P,A,Y){return Math.floor(Math.floor(P/Y)/A)}function Me(P,A,Y,be){let L=P.updateRanges;if(L.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,be,A.data);else{L.sort((Ne,F)=>Ne.start-F.start);let he=0;for(let Ne=1;Ne<L.length;Ne++){let F=L[he],ie=L[Ne],me=F.start+F.count,Te=fe(ie.start,A.width,4),Ie=fe(F.start,A.width,4);ie.start<=me+1&&Te===Ie&&fe(ie.start+ie.count-1,A.width,4)===Te?F.count=Math.max(F.count,ie.start+ie.count-F.start):(++he,L[he]=ie)}L.length=he+1;let W=t.getParameter(n.UNPACK_ROW_LENGTH),U=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ne=0,F=L.length;Ne<F;Ne++){let ie=L[Ne],me=Math.floor(ie.start/4),Te=Math.ceil(ie.count/4),Ie=me%A.width,ke=Math.floor(me/A.width),Xe=Te,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,Ie,ke,Xe,ce,Y,be,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function de(P,A,Y){let be=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(be=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(be=n.TEXTURE_3D);let z=gt(P,A),L=A.source;t.bindTexture(be,P.__webglTexture,n.TEXTURE0+Y);let he=i.get(L);if(L.version!==he.__version||z===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ce=Lt.getPrimaries(Lt.workingColorSpace),lt=A.colorSpace===_a?null:Lt.getPrimaries(A.colorSpace),Ke=A.colorSpace===_a||ce===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let U=y(A.image,!1,a.maxTextureSize);U=j(A,U);let re=s.convert(A.format,A.colorSpace),Ne=s.convert(A.type),F=v(A.internalFormat,re,Ne,A.normalized,A.colorSpace,A.isVideoTexture);tt(be,A);let ie,me=A.mipmaps,Te=A.isVideoTexture!==!0,Ie=he.__version===void 0||z===!0,ke=L.dataReady,Xe=w(A,U);if(A.isDepthTexture)F=E(A.format===Qi,A.type),Ie&&(Te?t.texStorage2D(n.TEXTURE_2D,1,F,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,F,U.width,U.height,0,re,Ne,null));else if(A.isDataTexture)if(me.length>0){Te&&Ie&&t.texStorage2D(n.TEXTURE_2D,Xe,F,me[0].width,me[0].height);for(let ce=0,lt=me.length;ce<lt;ce++)ie=me[ce],Te?ke&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ie.width,ie.height,re,Ne,ie.data):t.texImage2D(n.TEXTURE_2D,ce,F,ie.width,ie.height,0,re,Ne,ie.data);A.generateMipmaps=!1}else Te?(Ie&&t.texStorage2D(n.TEXTURE_2D,Xe,F,U.width,U.height),ke&&Me(A,U,re,Ne)):t.texImage2D(n.TEXTURE_2D,0,F,U.width,U.height,0,re,Ne,U.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,F,me[0].width,me[0].height,U.depth);for(let ce=0,lt=me.length;ce<lt;ce++)if(ie=me[ce],A.format!==Ui)if(re!==null)if(Te){if(ke)if(A.layerUpdates.size>0){let Ke=th(ie.width,ie.height,A.format,A.type);for(let ye of A.layerUpdates){let De=ie.data.subarray(ye*Ke/ie.data.BYTES_PER_ELEMENT,(ye+1)*Ke/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,ye,ie.width,ie.height,1,re,De)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ie.width,ie.height,U.depth,re,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,F,ie.width,ie.height,U.depth,0,ie.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ie.width,ie.height,U.depth,re,Ne,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,F,ie.width,ie.height,U.depth,0,re,Ne,ie.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&Ie&&t.texStorage2D(n.TEXTURE_2D,Xe,F,me[0].width,me[0].height);for(let ce=0,lt=me.length;ce<lt;ce++)ie=me[ce],A.format!==Ui?re!==null?Te?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ie.width,ie.height,re,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,F,ie.width,ie.height,0,ie.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?ke&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ie.width,ie.height,re,Ne,ie.data):t.texImage2D(n.TEXTURE_2D,ce,F,ie.width,ie.height,0,re,Ne,ie.data)}else if(A.isDataArrayTexture)if(Te){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,F,U.width,U.height,U.depth),ke)if(A.layerUpdates.size>0){let ce=th(U.width,U.height,A.format,A.type);for(let lt of A.layerUpdates){let Ke=U.data.subarray(lt*ce/U.data.BYTES_PER_ELEMENT,(lt+1)*ce/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,U.width,U.height,1,re,Ne,Ke)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,re,Ne,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,U.width,U.height,U.depth,0,re,Ne,U.data);else if(A.isData3DTexture)Te?(Ie&&t.texStorage3D(n.TEXTURE_3D,Xe,F,U.width,U.height,U.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,re,Ne,U.data)):t.texImage3D(n.TEXTURE_3D,0,F,U.width,U.height,U.depth,0,re,Ne,U.data);else if(A.isFramebufferTexture){if(Ie)if(Te)t.texStorage2D(n.TEXTURE_2D,Xe,F,U.width,U.height);else{let ce=U.width,lt=U.height;for(let Ke=0;Ke<Xe;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,F,ce,lt,0,re,Ne,null),ce>>=1,lt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),U.hasAttribute("drawable")||U.setAttribute("drawable",""),U.parentNode!==ce){ce.appendChild(U),m.add(A),ce.onpaint=De=>{let ot=De.changedElements;for(let Ht of m)ot.includes(Ht.image)&&(Ht.needsUpdate=!0)},ce.requestPaint();return}let lt;try{lt=ce.getElementImageDefaultSize(U)}catch(De){if(De.name!=="InvalidStateError")throw De;ce.requestPaint();return}let Ke=Math.ceil(lt.width),ye=Math.ceil(lt.height);if(Ke===0||ye===0)return;(Ie||P.__width!==Ke||P.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ke,P.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,U,{width:Ke,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(Te&&Ie){let ce=ue(me[0]);t.texStorage2D(n.TEXTURE_2D,Xe,F,ce.width,ce.height)}for(let ce=0,lt=me.length;ce<lt;ce++)ie=me[ce],Te?ke&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,re,Ne,ie):t.texImage2D(n.TEXTURE_2D,ce,F,re,Ne,ie);A.generateMipmaps=!1}else if(Te){if(Ie){let ce=ue(U);t.texStorage2D(n.TEXTURE_2D,Xe,F,ce.width,ce.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,Ne,U)}else t.texImage2D(n.TEXTURE_2D,0,F,re,Ne,U);S(A)&&A.mipmapsAutoUpdate===!0&&M(be),he.__version=L.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Be(P,A,Y){if(A.image.length!==6)return;let be=gt(P,A),z=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let L=i.get(z);if(z.version!==L.__version||be===!0){t.activeTexture(n.TEXTURE0+Y);let he=Lt.getPrimaries(Lt.workingColorSpace),W=A.colorSpace===_a?null:Lt.getPrimaries(A.colorSpace),U=A.colorSpace===_a||he===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let re=A.isCompressedTexture||A.image[0].isCompressedTexture,Ne=A.image[0]&&A.image[0].isDataTexture,F=[];for(let ye=0;ye<6;ye++)!re&&!Ne?F[ye]=y(A.image[ye],!0,a.maxCubemapSize):F[ye]=Ne?A.image[ye].image:A.image[ye],F[ye]=j(A,F[ye]);let ie=F[0],me=s.convert(A.format,A.colorSpace),Te=s.convert(A.type),Ie=v(A.internalFormat,me,Te,A.normalized,A.colorSpace),ke=A.isVideoTexture!==!0,Xe=L.__version===void 0||be===!0,ce=z.dataReady,lt=w(A,ie);tt(n.TEXTURE_CUBE_MAP,A);let Ke;if(A.isDepthTexture){if(Ie=E(A.format===Qi,A.type),Xe)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ie,ie.width,ie.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ie,ie.width,ie.height,0,me,Te,null)}else if(re){ke&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ie,ie.width,ie.height);for(let ye=0;ye<6;ye++){Ke=F[ye].mipmaps;for(let De=0;De<Ke.length;De++){let ot=Ke[De];A.format!==Ui?me!==null?ke?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,0,0,ot.width,ot.height,me,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,Ie,ot.width,ot.height,0,ot.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,0,0,ot.width,ot.height,me,Te,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De,Ie,ot.width,ot.height,0,me,Te,ot.data)}}}else{if(Ke=A.mipmaps,ke&&Xe){Ke.length>0&&lt++;let ye=ue(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ie,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ne){ke?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,F[ye].width,F[ye].height,me,Te,F[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ie,F[ye].width,F[ye].height,0,me,Te,F[ye].data);for(let De=0;De<Ke.length;De++){let Ht=Ke[De].image[ye].image;ke?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,0,0,Ht.width,Ht.height,me,Te,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,Ie,Ht.width,Ht.height,0,me,Te,Ht.data)}}else{ke?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,me,Te,F[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ie,me,Te,F[ye]);for(let De=0;De<Ke.length;De++){let ot=Ke[De];ke?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,0,0,me,Te,ot.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De+1,Ie,me,Te,ot.image[ye])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),L.__version=z.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ae(P,A,Y,be,z,L){let he=s.convert(Y.format,Y.colorSpace),W=s.convert(Y.type),U=v(Y.internalFormat,he,W,Y.normalized,Y.colorSpace),re=i.get(A),Ne=i.get(Y);if(Ne.__renderTarget=A,!re.__hasExternalTextures){let F=Math.max(1,A.width>>L),ie=Math.max(1,A.height>>L);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,L,U,F,ie,A.depth,0,he,W,null):t.texImage2D(z,L,U,F,ie,0,he,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,z,Ne.__webglTexture,0,Ft(A)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,be,z,Ne.__webglTexture,L),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let be=A.depthTexture,z=be&&be.isDepthTexture?be.type:null,L=E(A.stencilBuffer,z),he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),L,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),L,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,P)}else{let be=A.textures;for(let z=0;z<be.length;z++){let L=be[z],he=s.convert(L.format,L.colorSpace),W=s.convert(L.type),U=v(L.internalFormat,he,W,L.normalized,L.colorSpace);Ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),U,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),U,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,U,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(P,A,Y){let be=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(A.depthTexture);z.__renderTarget=A;let L=be?A.depthTexture.image[0]:A.depthTexture.image;(!z.__webglTexture||L.width!==A.width||L.height!==A.height)&&(L.width=A.width,L.height=A.height,A.depthTexture.needsUpdate=!0),be?$(A.depthTexture,0):Pe(A.depthTexture,0);let he=z.__webglTexture,W=Ft(A),U=be?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,re=A.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,U,he,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,re,U,he,0);else if(A.depthTexture.format===Qi)Ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,U,he,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,re,U,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(P){let A=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let be=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),be){let z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,be.removeEventListener("dispose",z)};be.addEventListener("dispose",z),A.__depthDisposeCallback=z}A.__boundDepthTexture=be}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let be=0;be<6;be++)Je(A.__webglFramebuffer[be],P,be);else P.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],P,0):Je(A.__webglFramebuffer,P,0);else if(Y){A.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[be]),A.__webglDepthbuffer[be]===void 0)A.__webglDepthbuffer[be]=n.createRenderbuffer(),rt(A.__webglDepthbuffer[be],P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer[be];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,L)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),rt(A.__webglDepthbuffer,P,!1);else{let z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,L)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(P,A,Y){let be=i.get(P);A!==void 0&&Ae(be.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&pt(P)}function Mt(P){let A=P.texture,Y=i.get(P),be=i.get(A);P.addEventListener("dispose",N),C(P);let z=P.textures,L=P.isWebGLCubeRenderTarget===!0,he=z.length>1;if(he||(be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture()),be.__version=A.version,r.memory.textures++),L){Y.__webglFramebuffer=[];for(let W=0;W<6;W++)if(A.mipmaps.length>0){Y.__webglFramebuffer[W]=[];for(let U=0;U<A.mipmaps.length;U++)Y.__webglFramebuffer[W][U]=n.createFramebuffer()}else Y.__webglFramebuffer[W]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let W=0;W<A.mipmaps.length;W++)Y.__webglFramebuffer[W]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(he)for(let W=0,U=z.length;W<U;W++){let re=i.get(z[W]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),r.memory.textures++)}if(P.samples>0&&Ce(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let W=0;W<z.length;W++){let U=z[W];Y.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[W]);let re=s.convert(U.format,U.colorSpace),Ne=s.convert(U.type),F=v(U.internalFormat,re,Ne,U.normalized,U.colorSpace,P.isXRRenderTarget===!0),ie=Ft(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,Y.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){t.bindTexture(n.TEXTURE_CUBE_MAP,be.__webglTexture),tt(n.TEXTURE_CUBE_MAP,A);for(let W=0;W<6;W++)if(A.mipmaps.length>0)for(let U=0;U<A.mipmaps.length;U++)Ae(Y.__webglFramebuffer[W][U],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,U);else Ae(Y.__webglFramebuffer[W],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(he){for(let W=0,U=z.length;W<U;W++){let re=z[W],Ne=i.get(re),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ne.__webglTexture),tt(F,re),Ae(Y.__webglFramebuffer,P,re,n.COLOR_ATTACHMENT0+W,F,0),S(re)&&M(F)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(W=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,be.__webglTexture),tt(W,A),A.mipmaps.length>0)for(let U=0;U<A.mipmaps.length;U++)Ae(Y.__webglFramebuffer[U],P,A,n.COLOR_ATTACHMENT0,W,U);else Ae(Y.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,W,0);S(A)?M(W):A.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&pt(P)}function X(P){let A=P.textures;for(let Y=0,be=A.length;Y<be;Y++){let z=A[Y];if(S(z)&&z.mipmapsAutoUpdate===!0){let L=T(P),he=i.get(z).__webglTexture;t.bindTexture(L,he),M(L),t.unbindTexture()}}}let $t=[];function Et(P){if(P.samples>0){if(Ce(P)===!1){let A=P.textures,Y=P.width,be=P.height,z=n.COLOR_BUFFER_BIT,L=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(P),W=A.length>1;if(W)for(let re=0;re<A.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let re=0;re<A.length;re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let Ne=i.get(A[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,Y,be,0,0,Y,be,z,n.NEAREST),l===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$t.push(L),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let re=0;re<A.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,he.__webglColorRenderbuffer[re]);let Ne=i.get(A[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ft(P){return Math.min(a.maxSamples,P.samples)}function Ce(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Gt(P){let A=r.render.frame;c.get(P)!==A&&(c.set(P,A),P.update())}function j(P,A){let Y=P.colorSpace,be=P.format,z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Yr&&Y!==_a&&(Lt.getTransfer(Y)===Kt?(be!==Ui||z!==ti)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",Y)),A}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ge,this.resetTextureUnits=se,this.getTextureUnits=Ee,this.setTextureUnits=Le,this.setTexture2D=Pe,this.setTexture2DArray=Oe,this.setTexture3D=Ze,this.setTextureCube=$,this.rebindTextures=vt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ce,this.dispose=K}function sy(n,e){function t(i,a=_a){let s,r=Lt.getTransfer(a);if(i===ti)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===zu)return n.RGB;if(i===Ui)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===wc)return n.RED;if(i===Ac)return n.RED_INTEGER;if(i===Ga)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Co||i===Io||i===Lo||i===Do)if(r===Kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Cc||i===Ic||i===Lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===No||i===Bc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dc||i===Nc)return r===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return s.COMPRESSED_R11_EAC;if(i===Oc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===No)return s.COMPRESSED_RG11_EAC;if(i===Bc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hc||i===Gc||i===zc||i===Vc||i===Wc||i===Xc||i===Kc||i===jc||i===qc||i===Yc||i===Jc||i===Zc||i===$c||i===Qc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return r===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===e0||i===t0||i===n0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===e0)return r===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===t0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===n0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===i0||i===a0||i===Uo||i===s0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===i0)return s.COMPRESSED_RED_RGTC1_EXT;if(i===a0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===s0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zi({vertexShader:ry,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new at(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Ki{constructor(e,t){super();let i=this,a=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,m=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<"u",b=new hh,x={},y=t.getContextAttributes(),S=null,M=null,T=[],v=[],E=new xe,w=null,C=null,R=new mn;R.viewport=new Jt;let I=new mn;I.viewport=new Jt;let N=[R,I],D=new Mc,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Pe=T[le];return Pe===void 0&&(Pe=new nr,T[le]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(le){let Pe=T[le];return Pe===void 0&&(Pe=new nr,T[le]=Pe),Pe.getGripSpace()},this.getHand=function(le){let Pe=T[le];return Pe===void 0&&(Pe=new nr,T[le]=Pe),Pe.getHandSpace()};function B(le){let Pe=v.indexOf(le.inputSource);if(Pe===-1)return;let Oe=T[Pe];Oe!==void 0&&(Oe.update(le.inputSource,le.frame,u||r),Oe.dispatchEvent({type:le.type,data:le.inputSource}))}function G(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",ne);for(let le=0;le<T.length;le++){let Pe=v[le];Pe!==null&&(v[le]=null,T[le].disconnect(Pe))}V=null,K=null,b.reset();for(let le in x)delete x[le];if(e.setRenderTarget(S),p=null,f=null,m=null,a=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),C!==null){let le=C.camera;le.fov=C.fov,le.zoom=C.zoom,le.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(le){u=le},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&g&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(le){if(a=le,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",G),a.addEventListener("inputsourceschange",ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ze=null,$=null;y.depth&&($=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=y.stencil?Qi:Xi,Ze=y.stencil?gs:Di);let ve={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};m=this.getBinding(),f=m.createProjectionLayer(ve),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ci(f.textureWidth,f.textureHeight,{format:Ui,type:ti,depthTexture:new xa(f.textureWidth,f.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,Oe),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ci(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await a.requestReferenceSpace(o),Ge.setContext(a),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ne(le){for(let Pe=0;Pe<le.removed.length;Pe++){let Oe=le.removed[Pe],Ze=v.indexOf(Oe);Ze>=0&&(v[Ze]=null,T[Ze].disconnect(Oe))}for(let Pe=0;Pe<le.added.length;Pe++){let Oe=le.added[Pe],Ze=v.indexOf(Oe);if(Ze===-1){for(let ve=0;ve<T.length;ve++)if(ve>=v.length){v.push(Oe),Ze=ve;break}else if(v[ve]===null){v[ve]=Oe,Ze=ve;break}if(Ze===-1)break}let $=T[Ze];$&&$.connect(Oe)}}function Z(le,Pe){Pe===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Pe.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(a===null)return;let Pe=le.near,Oe=le.far;b.texture!==null&&(b.depthNear>0&&(Pe=b.depthNear),b.depthFar>0&&(Oe=b.depthFar)),D.near=I.near=R.near=Pe,D.far=I.far=R.far=Oe,(V!==D.near||K!==D.far)&&(a.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,K=D.far),D.layers.mask=le.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ze=le.parent,$=D.cameras;Z(D,Ze);for(let ve=0;ve<$.length;ve++)Z($[ve],Ze);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&le.isPerspectiveCamera&&(C={camera:le,fov:le.fov,zoom:le.zoom}),se(le,D,Ze)};function se(le,Pe,Oe){Oe===null?le.matrix.copy(Pe.matrixWorld):(le.matrix.copy(Oe.matrixWorld),le.matrix.invert(),le.matrix.multiply(Pe.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Pe.projectionMatrix),le.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=er*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(le){l=le,f!==null&&(f.fixedFoveation=le),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=le)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(D)},this.getCameraTexture=function(le){return x[le]};let Ee=null;function Le(le,Pe){if(c=Pe.getViewerPose(u||r),h=Pe,c!==null){let Oe=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ze=!1;Oe.length!==D.cameras.length&&(D.cameras.length=0,Ze=!0);for(let He=0;He<Oe.length;He++){let tt=Oe[He],gt=null;if(p!==null)gt=p.getViewport(tt);else{let Me=m.getViewSubImage(f,tt);gt=Me.viewport,He===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let fe=N[He];fe===void 0&&(fe=new mn,fe.layers.enable(He),fe.viewport=new Jt,N[He]=fe),fe.matrix.fromArray(tt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(tt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(gt.x,gt.y,gt.width,gt.height),He===0&&(D.matrix.copy(fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ze===!0&&D.cameras.push(fe)}let $=a.enabledFeatures;if($&&$.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&g){m=i.getBinding();let He=m.getDepthInformation(Oe[0]);He&&He.isValid&&He.texture&&b.init(He,a.renderState)}if($&&$.includes("camera-access")&&g){e.state.unbindTexture(),m=i.getBinding();for(let He=0;He<Oe.length;He++){let tt=Oe[He].camera;if(tt){let gt=x[tt];gt||(gt=new co,x[tt]=gt);let fe=m.getCameraImage(tt);gt.sourceTexture=fe}}}}for(let Oe=0;Oe<T.length;Oe++){let Ze=v[Oe],$=T[Oe];Ze!==null&&$!==void 0&&$.update(Ze,Pe,u||r)}Ee&&Ee(le,Pe),Pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Pe}),h=null}let Ge=new Gd;Ge.setAnimationLoop(Le),this.setAnimationLoop=function(le){Ee=le},this.dispose=function(){}}},ly=new jt,Zd=new _t;Zd.set(-1,0,0,0,1,0,0,0,1);function cy(n,e){function t(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function i(b,x){x.color.getRGB(b.fogColor.value,$u(n)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function a(b,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(b,x):x.isMeshLambertMaterial?(s(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(b,x),m(b,x)):x.isMeshPhongMaterial?(s(b,x),c(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(b,x),f(b,x),x.isMeshPhysicalMaterial&&p(b,x,M)):x.isMeshMatcapMaterial?(s(b,x),h(b,x)):x.isMeshDepthMaterial?s(b,x):x.isMeshDistanceMaterial?(s(b,x),g(b,x)):x.isMeshNormalMaterial?s(b,x):x.isLineBasicMaterial?(r(b,x),x.isLineDashedMaterial&&o(b,x)):x.isPointsMaterial?l(b,x,y,S):x.isSpriteMaterial?u(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,t(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===Un&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,t(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===Un&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,t(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,t(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let y=e.get(x),S=y.envMap,M=y.envMapRotation;S&&(b.envMap.value=S,b.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Zd),b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap&&(b.lightMap.value=x.lightMap,b.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,b.lightMapTransform)),x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,b.aoMapTransform))}function r(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform))}function o(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function l(b,x,y,S){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*y,b.scale.value=S*.5,x.map&&(b.map.value=x.map,t(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function u(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,t(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,t(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function c(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function m(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function f(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,b.roughnessMapTransform)),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function p(b,x,y){b.ior.value=x.ior,x.diffuseRoughness>0&&(b.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Un&&b.clearcoatNormalScale.value.negate())),x.dispersion>0&&(b.dispersion.value=x.dispersion),x.retroreflectivity>0&&(b.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=y.texture,b.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,b.specularIntensityMapTransform))}function h(b,x){x.matcap&&(b.matcap.value=x.matcap)}function g(b,x){let y=e.get(x).light;b.referencePosition.value.setFromMatrixPosition(y.matrixWorld),b.nearDistance.value=y.shadow.camera.near,b.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function uy(n,e,t,i){let a={},s={};function r(y,S){let M=S.program;i.uniformBlockBinding(y,M,a[y.id])}function o(y,S){let M=a[y.id];M===void 0&&(h(y),M=l(y),a[y.id]=M,y.addEventListener("dispose",b));let T=S.program;i.updateUBOMapping(y,T);let v=e.render.frame;s[y.id]!==v&&(u(y),s[y.id]=v)}function l(y){let S=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(y){let S=a[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,E=M.length;v<E;v++){let w=M[v];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)c(w[C],v,C,T);else c(w,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(y,S,M,T){if(f(y,S,M,T)===!0){let v=y.__offset,E=y.value;if(Array.isArray(E)){let w=0;for(let C=0;C<E.length;C++){let R=E[C],I=g(R,!0);m(R,y.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(E,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function m(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,T){let v=y.value,E=S+"_"+M;if(Array.isArray(v)){T[E]===void 0&&(T[E]=[]);let w=T[E],C=!1;for(let R=0;R<v.length;R++)p(v[R],w,R)===!0&&(C=!0);return C}return p(v,T,E)}function p(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let T=S[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function h(y){let S=y.uniforms,M=0,T=16;for(let E=0,w=S.length;E<w;E++){let C=Array.isArray(S[E])?S[E]:[S[E]];for(let R=0,I=C.length;R<I;R++){let N=C[R],D=Array.isArray(N.value)?N.value:[N.value],V=Array.isArray(S[E])||Array.isArray(N.value),K=M;for(let G=0,ne=D.length;G<ne;G++){let Z=D[G],se=g(Z,V),Ee=M%T,Le=Ee%se.boundary,Ge=Ee+Le;M+=Le,Ge!==0&&T-Ge<se.storage&&(M+=T-Ge),G===0&&(K=M),M+=se.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((M-K)/Float32Array.BYTES_PER_ELEMENT),N.__offset=K}}let v=M%T;return v>0&&(M+=T-v),y.__size=M,y.__cache={},this}function g(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function b(y){let S=y.target;S.removeEventListener("dispose",b),n.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function x(){for(let y in a)n.deleteBuffer(a[y]);a={},s={}}return{bind:r,update:o,dispose:x}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ea=null;function fy(){return ea===null&&(ea=new so(hy,16,16,Ga,Ni),ea.name="DFG_LUT",ea.minFilter=Kn,ea.magFilter=Kn,ea.wrapS=zi,ea.wrapT=zi,ea.generateMipmaps=!1,ea.needsUpdate=!0),ea}var d0=class{constructor(e={}){let{canvas:t=od(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;let g=p,b=new Set([Pc,Rc,Ac]),x=new Set([ti,Di,gr,gs,Sc,Tc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,E=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,D=null,V=null,K=null;this._outputColorSpace=Dn;let B=0,G=0,ne=null,Z=-1,se=null,Ee=new Jt,Le=new Jt,Ge=null,le=new ct(0),Pe=0,Oe=t.width,Ze=t.height,$=1,ve=null,Ve=null,He=new Jt(0,0,Oe,Ze),tt=new Jt(0,0,Oe,Ze),gt=!1,fe=new La,Me=new $l,de=!1,Be=!1,Ae=new jt,rt=new O,Je=new Jt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Mt(){return ne===null?$:1}let X=i;function $t(k,q){return t.getContext(k,q)}let Et,Ft,Ce,Gt,j,ue,P,A,Y,be,z,L,he,W,U,re,Ne,F,ie,me,Te,Ie,ke;try{let k={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ye,!1),X===null){let q="webgl2";if(X=$t(q,k),X===null)throw $t(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(k){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),dt("WebGLRenderer: "+k.message),k}function Xe(){Et=new Eb(X),Et.init(),Te=new sy(X,Et),Ft=new fb(X,Et,e,Te),Ce=new iy(X,Et),Ft.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),D=X.createFramebuffer(),V=X.createFramebuffer(),K=X.createFramebuffer(),Gt=new wb(X),j=new Vx,ue=new ay(X,Et,Ce,j,Ft,Te,Gt),P=new vb(R),A=new T1(X),Ie=new ub(X,A),Y=new Sb(X,A,Gt,Ie),be=new Rb(X,Y,A,Ie,Gt),F=new Ab(X,Ft,ue),U=new db(j),z=new zx(R,P,Et,Ft,Ie,U),L=new cy(R,j),he=new Xx,W=new Zx(Et),Ne=new cb(R,P,Ce,be,h,l),re=new ny(R,be,Ft),ke=new uy(X,Gt,Ft,Ce),ie=new hb(X,Et,Gt),me=new Tb(X,Et,Gt),Gt.programs=z.programs,R.capabilities=Ft,R.extensions=Et,R.properties=j,R.renderLists=he,R.shadowMap=re,R.state=Ce,R.info=Gt}g!==ti&&(C=new kb(g,t.width,t.height,o,a,s));let ce=new fh(R,X);this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let k=Et.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Et.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(k){k===void 0||k===$||($=k,this.setSize(Oe,Ze,!1))},this.getSize=function(k){return k.set(Oe,Ze)},this.setSize=function(k,q,oe=!0){if(ce.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=k,Ze=q,t.width=Math.floor(k*$),t.height=Math.floor(q*$),oe===!0&&(t.style.width=k+"px",t.style.height=q+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,k,q)},this.getDrawingBufferSize=function(k){return k.set(Oe*$,Ze*$).floor()},this.setDrawingBufferSize=function(k,q,oe){Oe=k,Ze=q,$=oe,t.width=Math.floor(k*oe),t.height=Math.floor(q*oe),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,k,q)},this.setEffects=function(k){if(g===ti){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let q=0;q<k.length;q++)if(k[q].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(Ee)},this.getViewport=function(k){return k.copy(He)},this.setViewport=function(k,q,oe,te){k.isVector4?He.set(k.x,k.y,k.z,k.w):He.set(k,q,oe,te),Ce.viewport(Ee.copy(He).multiplyScalar(Mt()).round())},this.getScissor=function(k){return k.copy(tt)},this.setScissor=function(k,q,oe,te){k.isVector4?tt.set(k.x,k.y,k.z,k.w):tt.set(k,q,oe,te),Ce.scissor(Le.copy(tt).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(k){Ce.setScissorTest(gt=k)},this.setOpaqueSort=function(k){ve=k},this.setTransparentSort=function(k){Ve=k},this.getClearColor=function(k){return k.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(k=!0,q=!0,oe=!0){let te=0;if(k){let ae=!1;if(ne!==null){let Ue=ne.texture.format;ae=b.has(Ue)}if(ae){let Ue=ne.texture.type,$e=x.has(Ue),Fe=Ne.getClearColor(),We=Ne.getClearAlpha(),ut=Fe.r,bt=Fe.g,It=Fe.b;$e?(y[0]=ut,y[1]=bt,y[2]=It,y[3]=We,X.clearBufferuiv(X.COLOR,0,y)):(S[0]=ut,S[1]=bt,S[2]=It,S[3]=We,X.clearBufferiv(X.COLOR,0,S))}else te|=X.COLOR_BUFFER_BIT}q&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),N=k},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Ne.dispose(),he.dispose(),W.dispose(),ue.dispose(),j.dispose(),P.dispose(),be.dispose(),Y.dispose(),Ie.dispose(),ke.dispose(),z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ri),ce.removeEventListener("sessionend",es),ge.stop()};function lt(k){k.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function Ke(){$r("WebGLRenderer: Context Restored."),I=!1;let k=Gt.autoReset,q=re.enabled,oe=re.autoUpdate,te=re.needsUpdate,ae=re.type;Xe(),Gt.autoReset=k,re.enabled=q,re.autoUpdate=oe,re.needsUpdate=te,re.type=ae}function ye(k){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function De(k){let q=k.target;q.removeEventListener("dispose",De),ot(q)}function ot(k){Ht(k),j.remove(k)}function Ht(k){let q=j.get(k).programs;q!==void 0&&(q.forEach(function(oe){z.releaseProgram(oe)}),(k.isShaderMaterial||k.isNodeMaterial)&&z.releaseShaderCache(k))}this.renderBufferDirect=function(k,q,oe,te,ae,Ue){q===null&&(q=pt);let $e=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Fe=Mn(k,q,oe,te,ae);Ce.setMaterial(te,$e);let We=oe.index,ut=1;if(te.wireframe===!0){if(We=Y.getWireframeAttribute(oe),We===void 0)return;ut=2}let bt=oe.drawRange,It=oe.attributes.position,nt=bt.start*ut,kt=(bt.start+bt.count)*ut;Ue!==null&&(nt=Math.max(nt,Ue.start*ut),kt=Math.min(kt,(Ue.start+Ue.count)*ut)),We!==null?(nt=Math.max(nt,0),kt=Math.min(kt,We.count)):It!=null&&(nt=Math.max(nt,0),kt=Math.min(kt,It.count));let pn=kt-nt;if(pn<0||pn===1/0)return;Ie.setup(ae,te,Fe,oe,We);let Qt,Yt=ie;if(We!==null&&(Qt=A.get(We),Yt=me,Yt.setIndex(Qt)),ae.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*Mt()),Yt.setMode(X.LINES)):Yt.setMode(X.TRIANGLES);else if(ae.isLine){let Fn=te.linewidth;Fn===void 0&&(Fn=1),Ce.setLineWidth(Fn*Mt()),ae.isLineSegments?Yt.setMode(X.LINES):ae.isLineLoop?Yt.setMode(X.LINE_LOOP):Yt.setMode(X.LINE_STRIP)}else ae.isPoints?Yt.setMode(X.POINTS):ae.isSprite&&Yt.setMode(X.TRIANGLES);if(ae.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Fn=ae._multiDrawStarts,Qe=ae._multiDrawCounts,Wn=ae._multiDrawCount,zt=We?A.get(We).bytesPerElement:1,ts=j.get(te).currentProgram.getUniforms();for(let On=0;On<Wn;On++)ts.setValue(X,"_gl_DrawID",On),Yt.render(Fn[On]/zt,Qe[On])}else if(ae.isInstancedMesh)Yt.renderInstances(nt,pn,ae.count);else if(oe.isInstancedBufferGeometry){let Fn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Qe=Math.min(oe.instanceCount,Fn);Yt.renderInstances(nt,pn,Qe)}else Yt.render(nt,pn)};function Nt(k,q,oe,te){N!==null&&k.isNodeMaterial&&N.setObject(te,k),de===!0&&U.setState(k,oe,!1),k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=Un,k.needsUpdate=!0,xn(k,q,te),k.side=Oa,k.needsUpdate=!0,xn(k,q,te),k.side=Ct):xn(k,q,te)}this.compile=function(k,q,oe=null){oe===null&&(oe=k),N!==null&&N.renderStart(k,q,oe),v=W.get(oe),v.init(q),w.push(v),oe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(v.pushLight(ae),ae.castShadow&&v.pushShadow(ae))}),k!==oe&&k.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(v.pushLight(ae),ae.castShadow&&v.pushShadow(ae))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),Be=this.localClippingEnabled,de=U.init(this.clippingPlanes,Be),de===!0&&U.setGlobalState(this.clippingPlanes,q),N!==null&&re.render(v.state.shadowsArray,oe,q);let te=new Set;return k.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ue=ae.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let Fe=Ue[$e];Nt(Fe,oe,q,ae),te.add(Fe)}else Nt(Ue,oe,q,ae),te.add(Ue)}),v=w.pop(),N!==null&&N.renderEnd(),te},this.compileAsync=function(k,q,oe=null){let te=this.compile(k,q,oe);return new Promise(ae=>{function Ue(){if(te.forEach(function($e){let We=j.get($e).currentProgram;(We===void 0||We.isReady())&&te.delete($e)}),te.size===0){ae(k);return}setTimeout(Ue,10)}Et.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ln=null;function bi(k){Ln&&Ln(k)}function ri(){ge.stop()}function es(){ge.start()}let ge=new Gd;ge.setAnimationLoop(bi),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(k){Ln=k,ce.setAnimationLoop(k),k===null?ge.stop():ge.start()},ce.addEventListener("sessionstart",ri),ce.addEventListener("sessionend",es),this.render=function(k,q){if(q!==void 0&&q.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(k,q);let oe=ce.enabled===!0&&ce.isPresenting===!0,te=C!==null&&(ne===null||oe)&&C.begin(R,ne);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),k.isScene===!0&&k.onBeforeRender(R,k,q,ne),v=W.get(k,w.length),v.init(q),v.state.textureUnits=ue.getTextureUnits(),w.push(v),Ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Me.setFromArrayCamera(q):fe.setFromProjectionMatrix(Ae,_i,q.reversedDepth),Be=this.localClippingEnabled,de=U.init(this.clippingPlanes,Be),T=he.get(k,E.length),T.init(),E.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let $e=R.xr.getDepthSensingMesh();$e!==null&&Re($e,q,-1/0,R.sortObjects)}Re(k,q,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(ve,Ve),vt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,vt&&Ne.addToRenderList(T,k),this.info.autoReset===!0&&this.info.reset(),de===!0&&U.beginShadows();let ae=v.state.shadowsArray;if(re.render(ae,k,q),de===!0&&U.endShadows(),(te&&C.hasRenderPass())===!1){let $e=T.opaque,Fe=T.transmissive;if(v.setupLights(),q.isArrayCamera){let We=q.cameras;if(Fe.length>0)for(let ut=0,bt=We.length;ut<bt;ut++){let It=We[ut];je($e,Fe,k,It)}vt&&Ne.render(k);for(let ut=0,bt=We.length;ut<bt;ut++){let It=We[ut];_e(T,k,It,It.viewport)}}else Fe.length>0&&je($e,Fe,k,q),vt&&Ne.render(k),_e(T,k,q)}ne!==null&&G===0&&(ue.updateMultisampleRenderTarget(ne),ue.updateRenderTargetMipmap(ne)),te&&C.end(R),k.isScene===!0&&k.onAfterRender(R,k,q),Ie.resetDefaultState(),Z=-1,se=null,w.pop(),w.length>0?(v=w[w.length-1],ue.setTextureUnits(v.state.textureUnits),de===!0&&U.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?T=E[E.length-1]:T=null,N!==null&&N.renderEnd()};function Re(k,q,oe,te){if(k.visible===!1)return;if(k.layers.test(q.layers)){if(k.isGroup)oe=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(q);else if(k.isLight)v.pushLight(k),k.castShadow&&v.pushShadow(k);else if(k.isSprite){let $e=q.isArrayCamera?Me:fe;if(!k.frustumCulled||k.intersectsFrustum($e)){te&&Je.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Ae);let Fe=be.update(k),We=k.material;We.visible&&T.push(k,Fe,We,oe,Je.z,null,q)}}else if(k.isMesh||k.isLine||k.isPoints){let $e=q.isArrayCamera?Me:fe;if(!k.frustumCulled||k.intersectsFrustum($e)){let Fe=be.update(k),We=k.material;if(te&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Je.copy(k.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Je.copy(Fe.boundingSphere.center)),Je.applyMatrix4(k.matrixWorld).applyMatrix4(Ae)),Array.isArray(We)){let ut=Fe.groups;for(let bt=0,It=ut.length;bt<It;bt++){let nt=ut[bt],kt=We[nt.materialIndex];kt&&kt.visible&&T.push(k,Fe,kt,oe,Je.z,nt,q)}}else We.visible&&T.push(k,Fe,We,oe,Je.z,null,q)}}}let Ue=k.children;for(let $e=0,Fe=Ue.length;$e<Fe;$e++)Re(Ue[$e],q,oe,te)}function _e(k,q,oe,te){let{opaque:ae,transmissive:Ue,transparent:$e}=k;v.setupLightsView(oe),de===!0&&U.setGlobalState(R.clippingPlanes,oe),te&&Ce.viewport(Ee.copy(te)),ae.length>0&&et(ae,q,oe),Ue.length>0&&et(Ue,q,oe),$e.length>0&&et($e,q,oe),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function je(k,q,oe,te){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[te.id]===void 0){let nt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[te.id]=new ci(1,1,{generateMipmaps:!0,type:nt?Ni:ti,minFilter:ms,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Ue=v.state.transmissionRenderTarget[te.id],$e=te.viewport||Ee;Ue.setSize($e.z*R.transmissionResolutionScale,$e.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),We=R.getActiveCubeFace(),ut=R.getActiveMipmapLevel();R.setRenderTarget(Ue),R.getClearColor(le),Pe=R.getClearAlpha(),Pe<1&&R.setClearColor(16777215,.5),R.clear(),vt&&Ne.render(oe);let bt=R.toneMapping;R.toneMapping=$i;let It=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),v.setupLightsView(te),de===!0&&U.setGlobalState(R.clippingPlanes,te),et(k,oe,te),ue.updateMultisampleRenderTarget(Ue),ue.updateRenderTargetMipmap(Ue),Et.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let kt=0,pn=q.length;kt<pn;kt++){let Qt=q[kt],{object:Yt,geometry:Fn,material:Qe,group:Wn}=Qt;if(Qe.side===Ct&&Yt.layers.test(te.layers)){let zt=Qe.side;Qe.side=Un,Qe.needsUpdate=!0,Xt(Yt,oe,te,Fn,Qe,Wn),Qe.side=zt,Qe.needsUpdate=!0,nt=!0}}nt===!0&&(ue.updateMultisampleRenderTarget(Ue),ue.updateRenderTargetMipmap(Ue))}R.setRenderTarget(Fe,We,ut),R.setClearColor(le,Pe),It!==void 0&&(te.viewport=It),R.toneMapping=bt}function et(k,q,oe){let te=q.isScene===!0?q.overrideMaterial:null;for(let ae=0,Ue=k.length;ae<Ue;ae++){let $e=k[ae],{object:Fe,geometry:We,group:ut}=$e,bt=$e.material;bt.allowOverride===!0&&te!==null&&(bt=te),Fe.layers.test(oe.layers)&&Xt(Fe,q,oe,We,bt,ut)}}function Xt(k,q,oe,te,ae,Ue){N!==null&&ae.isNodeMaterial&&N.setObject(k,ae),k.onBeforeRender(R,q,oe,te,ae,Ue),k.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ae.onBeforeRender(R,q,oe,te,k,Ue),ae.transparent===!0&&ae.side===Ct&&ae.forceSinglePass===!1?(ae.side=Un,ae.needsUpdate=!0,R.renderBufferDirect(oe,q,te,ae,k,Ue),ae.side=Oa,ae.needsUpdate=!0,R.renderBufferDirect(oe,q,te,ae,k,Ue),ae.side=Ct):R.renderBufferDirect(oe,q,te,ae,k,Ue),k.onAfterRender(R,q,oe,te,ae,Ue)}function nn(k){let q=0;for(let oe of k)oe.texture!==null&&q++;return q}function xn(k,q,oe){q.isScene!==!0&&(q=pt);let te=j.get(k),ae=v.state.lights,Ue=v.state.shadowsArray,$e=ae.state.version,Fe=z.getParameters(k,ae.state,Ue,q,oe,v.state.lightProbeGridArray),We=z.getProgramCacheKey(Fe),ut=te.programs;te.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;te.envMap=P.get(k.envMap||te.environment,bt),te.envMapRotation=te.environment!==null&&k.envMap===null?q.environmentRotation:k.envMapRotation,ut===void 0&&(k.addEventListener("dispose",De),ut=new Map,te.programs=ut,te.programVariants=new Map);let It=ut.get(We);if(It!==void 0){if(te.currentProgram===It&&te.lightsStateVersion===$e)return an(k,Fe),It}else Fe.uniforms=z.getUniforms(k),N!==null&&k.isNodeMaterial&&N.build(k,oe,Fe),k.onBeforeCompile(Fe,R),It=z.acquireProgram(Fe,We),ut.set(We,It),te.uniforms=Fe.uniforms;let nt=te.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(nt.clippingPlanes=U.uniform),an(k,Fe),te.needsLights=ca(k),te.lightsStateVersion=$e,te.needsLights&&(nt.ambientLightColor.value=ae.state.ambient,nt.sunLights.value=ae.state.sun,nt.sunLightShadows.value=ae.state.sunShadow,nt.directionalLights.value=ae.state.directional,nt.directionalLightShadows.value=ae.state.directionalShadow,nt.spotLights.value=ae.state.spot,nt.spotLightShadows.value=ae.state.spotShadow,nt.rectAreaLights.value=ae.state.rectArea,nt.ltc_1.value=ae.state.rectAreaLTC1,nt.ltc_2.value=ae.state.rectAreaLTC2,nt.pointLights.value=ae.state.point,nt.pointLightShadows.value=ae.state.pointShadow,nt.hemisphereLights.value=ae.state.hemi,nt.sunShadowMatrix.value=ae.state.sunShadowMatrix,nt.sunShadowCascade.value=ae.state.sunShadowCascade,nt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,nt.spotLightMatrix.value=ae.state.spotLightMatrix,nt.spotLightMap.value=ae.state.spotLightMap,nt.pointShadowMatrix.value=ae.state.pointShadowMatrix),te.numLightProbeGrids=nn(v.state.lightProbeGridArray),te.currentProgram=It,te.uniformsList=null,It}function qt(k,q,oe,te,ae){let Ue=j.get(k),$e=Ue.currentProgram.id+","+te+","+ae,Fe=Ue.programVariants.get($e);return Fe===void 0?(Fe=xn(k,q,oe),Ue.programVariants.set($e,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=te,Ue.toneMapping=ae),Fe}function Pt(k){if(k.uniformsList===null){let q=k.currentProgram.getUniforms();k.uniformsList=br.seqWithValue(q.seq,k.uniforms)}return k.uniformsList}function an(k,q){let oe=j.get(k);oe.outputColorSpace=q.outputColorSpace,oe.batching=q.batching,oe.batchingColor=q.batchingColor,oe.instancing=q.instancing,oe.instancingColor=q.instancingColor,oe.instancingMorph=q.instancingMorph,oe.skinning=q.skinning,oe.morphTargets=q.morphTargets,oe.morphNormals=q.morphNormals,oe.morphColors=q.morphColors,oe.morphTargetsCount=q.morphTargetsCount,oe.numClippingPlanes=q.numClippingPlanes,oe.numIntersection=q.numClipIntersection,oe.vertexAlphas=q.vertexAlphas,oe.vertexTangents=q.vertexTangents,oe.toneMapping=q.toneMapping}function Mn(k,q,oe,te,ae){q.isScene!==!0&&(q=pt),ue.resetTextureUnits();let Ue=q.fog,$e=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Fe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Lt.workingColorSpace,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,ut=P.get(te.envMap||$e,We),bt=te.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,It=!!oe.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),nt=!!oe.morphAttributes.position,kt=!!oe.morphAttributes.normal,pn=!!oe.morphAttributes.color,Qt=$i;te.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Qt=R.toneMapping);let Yt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Fn=Yt!==void 0?Yt.length:0,Qe=j.get(te),Wn=v.state.lights;if(de===!0&&(Be===!0||k!==se)){let sn=k===se&&te.id===Z;U.setState(te,k,sn)}let zt=!1,ts=!1;te.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Wn.state.version||ae.isBatchedMesh&&Qe.batching===!1||!ae.isBatchedMesh&&Qe.batching===!0||ae.isBatchedMesh&&Qe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Qe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Qe.instancing===!1||!ae.isInstancedMesh&&Qe.instancing===!0||ae.isSkinnedMesh&&Qe.skinning===!1||!ae.isSkinnedMesh&&Qe.skinning===!0||ae.isInstancedMesh&&Qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Qe.instancingMorph===!1&&ae.morphTexture!==null||Qe.envMap!==ut||te.fog===!0&&Qe.fog!==Ue||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==U.numPlanes||Qe.numIntersection!==U.numIntersection)||Qe.vertexAlphas!==bt||Qe.vertexTangents!==It||Qe.morphTargets!==nt||Qe.morphNormals!==kt||Qe.morphColors!==pn||Qe.morphTargetsCount!==Fn||Qe.numLightProbeGrids!==nn(v.state.lightProbeGridArray)?zt=!0:(Qe.outputColorSpace!==Fe||Qe.toneMapping!==Qt)&&(ts=!0):(zt=!0,Qe.__version=te.version);let On=Qe.currentProgram;(zt===!0||ts===!0)&&(On=ts===!0?qt(te,q,ae,Fe,Qt):xn(te,q,ae),N&&te.isNodeMaterial&&N.onUpdateProgram(te,On,Qe));let al=!1,Aa=!1,ns=!1,Ot=On.getUniforms(),An=Qe.uniforms;if(Ce.useProgram(On.program)&&(al=!0,Aa=!0,ns=!0),te.id!==Z&&(Z=te.id,Aa=!0),al||se!==k){Ce.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ot.setValue(X,"projectionMatrix",k.projectionMatrix),Ot.setValue(X,"viewMatrix",k.matrixWorldInverse);let vn=Ot.map.cameraPosition;vn!==void 0&&vn.setValue(X,rt.setFromMatrixPosition(k.matrixWorld)),Ft.logarithmicDepthBuffer&&Ot.setValue(X,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(X,"isOrthographic",k.isOrthographicCamera===!0),se!==k&&(se=k,Aa=!0,ns=!0)}if(Qe.needsLights&&(Wn.state.sunShadowMap.length>0&&Ot.setValue(X,"sunShadowMap",Wn.state.sunShadowMap,ue),Wn.state.directionalShadowMap.length>0&&Ot.setValue(X,"directionalShadowMap",Wn.state.directionalShadowMap,ue),Wn.state.spotShadowMap.length>0&&Ot.setValue(X,"spotShadowMap",Wn.state.spotShadowMap,ue),Wn.state.pointShadowMap.length>0&&Ot.setValue(X,"pointShadowMap",Wn.state.pointShadowMap,ue)),ae.isSkinnedMesh){Ot.setOptional(X,ae,"bindMatrix"),Ot.setOptional(X,ae,"bindMatrixInverse");let sn=ae.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ot.setValue(X,"boneTexture",sn.boneTexture,ue))}ae.isBatchedMesh&&(Ot.setOptional(X,ae,"batchingTexture"),Ot.setValue(X,"batchingTexture",ae._matricesTexture,ue),Ot.setOptional(X,ae,"batchingIdTexture"),Ot.setValue(X,"batchingIdTexture",ae._indirectTexture,ue),Ot.setOptional(X,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Ot.setValue(X,"batchingColorTexture",ae._colorsTexture,ue));let Ai=oe.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&F.update(ae,oe,On),(Aa||Qe.receiveShadow!==ae.receiveShadow)&&(Qe.receiveShadow=ae.receiveShadow,Ot.setValue(X,"receiveShadow",ae.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(An.envMapIntensity.value=q.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=fy()),Aa){if(Ot.setValue(X,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&xi(An,ns),Ue&&te.fog===!0&&L.refreshFogUniforms(An,Ue),L.refreshMaterialUniforms(An,te,$,Ze,v.state.transmissionRenderTarget[k.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let sn=M,vn=0;for(let Bi of v.state.lightProbeGridArray)Bi.texture!==null&&(sn.textures[vn]=Bi.texture,sn.min[vn]=Bi.boundingBox.min,sn.max[vn]=Bi.boundingBox.max,sn.resolution[vn]=Bi.resolution,sn.intensity[vn]=Bi.intensity,vn++);for(let Bi in sn)sn[Bi].length=vn;An.probesSH.value=sn.textures,An.probesMin.value=sn.min,An.probesMax.value=sn.max,An.probesResolution.value=sn.resolution,An.probesIntensity.value=sn.intensity}br.upload(X,Pt(Qe),An,ue)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(br.upload(X,Pt(Qe),An,ue),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(X,"center",ae.center),Ot.setValue(X,"modelViewMatrix",ae.modelViewMatrix),Ot.setValue(X,"normalMatrix",ae.normalMatrix),Ot.setValue(X,"modelMatrix",ae.matrixWorld),te.uniformsGroups!==void 0){let sn=te.uniformsGroups;for(let vn=0,Bi=sn.length;vn<Bi;vn++){let Bh=sn[vn];ke.update(Bh,On),ke.bind(Bh,On)}}return On}function xi(k,q){k.ambientLightColor.needsUpdate=q,k.sunLights.needsUpdate=q,k.sunLightShadows.needsUpdate=q,k.directionalLights.needsUpdate=q,k.directionalLightShadows.needsUpdate=q,k.pointLights.needsUpdate=q,k.pointLightShadows.needsUpdate=q,k.spotLights.needsUpdate=q,k.spotLightShadows.needsUpdate=q,k.rectAreaLights.needsUpdate=q,k.hemisphereLights.needsUpdate=q}function ca(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(k,q,oe){let te=j.get(k);te.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),j.get(k.texture).__webglTexture=q,j.get(k.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:oe,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,q){let oe=j.get(k);oe.__webglFramebuffer=q,oe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(k,q=0,oe=0){ne=k,B=q,G=oe;let te=null,ae=!1,Ue=!1;if(k){let Fe=j.get(k);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(X.FRAMEBUFFER,Fe.__webglFramebuffer),Ee.copy(k.viewport),Le.copy(k.scissor),Ge=k.scissorTest,Ce.viewport(Ee),Ce.scissor(Le),Ce.setScissorTest(Ge),Z=-1;return}else if(Fe.__webglFramebuffer===void 0)ue.setupRenderTarget(k);else if(Fe.__hasExternalTextures)ue.rebindTextures(k,j.get(k.texture).__webglTexture,j.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let bt=k.depthTexture;if(Fe.__boundDepthTexture!==bt){if(bt!==null&&j.has(bt)&&(k.width!==bt.image.width||k.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(k)}}let We=k.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let ut=j.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(ut[q])?te=ut[q][oe]:te=ut[q],ae=!0):k.samples>0&&ue.useMultisampledRTT(k)===!1?te=j.get(k).__webglMultisampledFramebuffer:Array.isArray(ut)?te=ut[oe]:te=ut,Ee.copy(k.viewport),Le.copy(k.scissor),Ge=k.scissorTest}else Ee.copy(He).multiplyScalar($).round(),Le.copy(tt).multiplyScalar($).round(),Ge=gt;if(oe!==0&&(te=D),Ce.bindFramebuffer(X.FRAMEBUFFER,te)&&Ce.drawBuffers(k,te),Ce.viewport(Ee),Ce.scissor(Le),Ce.setScissorTest(Ge),ae){let Fe=j.get(k.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,oe)}else if(Ue){let Fe=q;for(let We=0;We<k.textures.length;We++){let ut=j.get(k.textures[We]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+We,ut.__webglTexture,oe,Fe)}}else if(k!==null&&oe!==0){let Fe=j.get(k.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Fe.__webglTexture,oe)}Z=-1};function Oh(k){let q=j.get(k);return(q.__readFormat!==k.format||q.__readType!==k.type)&&(q.__readFormat=k.format,q.__readType=k.type,q.__formatReadable=Ft.textureFormatReadable(k.format),q.__typeReadable=Ft.textureTypeReadable(k.type)),q}this.readRenderTargetPixels=function(k,q,oe,te,ae,Ue,$e,Fe=0){if(!(k&&k.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=j.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We){let ut=Ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,We);try{let bt=k.textures[Fe],It=bt.format,nt=bt.type;k.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Fe);let kt=Oh(bt);if(kt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=k.width-te&&oe>=0&&oe<=k.height-ae&&X.readPixels(q,oe,te,ae,Te.convert(It),Te.convert(nt),Ue)}finally{Ce.bindFramebuffer(X.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(k,q,oe,te,ae,Ue,$e,Fe=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=j.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We)if(q>=0&&q<=k.width-te&&oe>=0&&oe<=k.height-ae){let ut=Ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,We);let bt=k.textures[Fe],It=bt.format,nt=bt.type;k.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Fe);let kt=Oh(bt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.bufferData(X.PIXEL_PACK_BUFFER,Ue.byteLength,X.STREAM_READ),X.readPixels(q,oe,te,ae,Te.convert(It),Te.convert(nt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(X.READ_FRAMEBUFFER,ut);let Qt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cd(X,Qt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ue),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(pn),X.deleteSync(Qt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,q=null,oe=0){let te=Math.pow(2,-oe),ae=Math.floor(k.image.width*te),Ue=Math.floor(k.image.height*te),$e=q!==null?q.x:0,Fe=q!==null?q.y:0;ue.setTexture2D(k,0),Ce.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,oe,0,0,$e,Fe,ae,Ue),Ce.unbindTexture()},this.copyTextureToTexture=function(k,q,oe=null,te=null,ae=0,Ue=0){let $e,Fe,We,ut,bt,It,nt,kt,pn,Qt=k.isCompressedTexture?k.mipmaps[Ue]:k.image;if(oe!==null)$e=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,ut=oe.min.x,bt=oe.min.y,It=oe.isBox3?oe.min.z:0;else{let Ot=Math.pow(2,-ae);$e=Math.floor(k.width*Ot),Fe=Math.floor(k.height*Ot),k.isDataArrayTexture?We=Qt.depth:k.isData3DTexture?We=Math.floor(Qt.depth*Ot):We=1,ut=0,bt=0,It=0}te!==null?(nt=te.x,kt=te.y,pn=te.z):(nt=0,kt=0,pn=0);let Yt=Te.convert(q.format),Fn=Te.convert(q.type),Qe;q.isData3DTexture?(ue.setTexture3D(q,0),Qe=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ue.setTexture2DArray(q,0),Qe=X.TEXTURE_2D_ARRAY):(ue.setTexture2D(q,0),Qe=X.TEXTURE_2D),Ce.activeTexture(X.TEXTURE0),Ce.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Ce.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ce.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Wn=Ce.getParameter(X.UNPACK_ROW_LENGTH),zt=Ce.getParameter(X.UNPACK_IMAGE_HEIGHT),ts=Ce.getParameter(X.UNPACK_SKIP_PIXELS),On=Ce.getParameter(X.UNPACK_SKIP_ROWS),al=Ce.getParameter(X.UNPACK_SKIP_IMAGES);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,Qt.width),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Qt.height),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,ut),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,bt),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,It);let Aa=k.isDataArrayTexture||k.isData3DTexture,ns=q.isDataArrayTexture||q.isData3DTexture;if(k.isDepthTexture){let Ot=j.get(k),An=j.get(q),Ai=j.get(Ot.__renderTarget),sn=j.get(An.__renderTarget);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,Ai.__webglFramebuffer),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let vn=0;vn<We;vn++)Aa&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,j.get(k).__webglTexture,ae,It+vn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,j.get(q).__webglTexture,Ue,pn+vn)),X.blitFramebuffer(ut,bt,ut+$e,bt+Fe,nt,kt,nt+$e,kt+Fe,X.DEPTH_BUFFER_BIT,X.NEAREST);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ae!==0||k.isRenderTargetTexture||j.has(k)){let Ot=j.get(k),An=j.get(q);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,V),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,K);for(let Ai=0;Ai<We;Ai++)Aa?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.__webglTexture,ae,It+Ai):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ot.__webglTexture,ae),ns?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,An.__webglTexture,Ue,pn+Ai):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,An.__webglTexture,Ue),ae!==0?X.blitFramebuffer(ut,bt,ut+$e,bt+Fe,nt,kt,nt+$e,kt+Fe,X.COLOR_BUFFER_BIT,X.NEAREST):ns?X.copyTexSubImage3D(Qe,Ue,nt,kt,pn+Ai,ut,bt,$e,Fe):X.copyTexSubImage2D(Qe,Ue,nt,kt,ut,bt,$e,Fe);Ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ns?k.isDataTexture||k.isData3DTexture?X.texSubImage3D(Qe,Ue,nt,kt,pn,$e,Fe,We,Yt,Fn,Qt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Qe,Ue,nt,kt,pn,Qt.width,Qt.height,We,Yt,Qt.data):X.texSubImage3D(Qe,Ue,nt,kt,pn,$e,Fe,We,Yt,Fn,Qt):k.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ue,nt,kt,$e,Fe,Yt,Fn,Qt.data):k.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ue,nt,kt,Qt.width,Qt.height,Yt,Qt.data):X.texSubImage2D(X.TEXTURE_2D,Ue,nt,kt,$e,Fe,Yt,Fn,Qt);Ce.pixelStorei(X.UNPACK_ROW_LENGTH,Wn),Ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,zt),Ce.pixelStorei(X.UNPACK_SKIP_PIXELS,ts),Ce.pixelStorei(X.UNPACK_SKIP_ROWS,On),Ce.pixelStorei(X.UNPACK_SKIP_IMAGES,al),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Qe),Ce.unbindTexture()},this.initRenderTarget=function(k){j.get(k).__webglFramebuffer===void 0&&ue.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ue.setTextureCube(k,0):k.isData3DTexture?ue.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ue.setTexture2DArray(k,0):ue.setTexture2D(k,0),Ce.unbindTexture()},this.resetState=function(){B=0,G=0,ne=null,Ce.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function Qd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,l=new cn;l.morphTargetsRelative=o;let u=0;for(let c=0;c<n.length;++c){let m=n[c],f=0,p=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in m.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(m.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in m.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[h].length!==n[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(m.morphAttributes[h]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let h;if(t)h=m.index.count;else if(m.attributes.position!==void 0)h=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,h,c),u+=h}}if(t){let c=0,m=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let h=0;h<p.count;++h)m.push(p.getX(h)+c);c+=n[f].attributes.position.count}l.setIndex(m)}for(let c in s){let m=$d(s[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,m)}for(let c in r){let m=r[c][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<m;++f){let p=[];for(let g=0;g<r[c].length;++g)p.push(r[c][g][f]);let h=$d(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(h)}}}return l}function $d(n){let e,t,i,a=-1,s=0;for(let u=0;u<n.length;++u){let c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=c.isInterleavedBufferAttribute?Jn:c.gpuType;if(a===-1&&(a=m),a!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new Qn(r,t,i),l=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let m=l/t;for(let f=0,p=c.count;f<p;f++)for(let h=0;h<t;h++){let g=c.getComponent(f,h);o.setComponent(f+m,h,g)}}else r.set(c.array,l);l+=c.count*t}return a!==void 0&&(o.gpuType=a),o}var dy=new Float64Array(1),cM=new Int32Array(dy.buffer);var Ea=n=>()=>(n=n*16807%2147483647,(n-1)/2147483646),Tt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),xt=n=>(n=Tt(n),n*n*(3-2*n)),Se=(n,e,t)=>n+(e-n)*t,ep=new Map;function d(n,e=.75,t,i=1,a=0){let s=n+e+t+i+a,r=ep.get(s);return r||(r=new yt({color:n,roughness:e,metalness:a}),t&&(r.emissive=new ct(t),r.emissiveIntensity=i),ep.set(s,r)),r}function ee(n,e,t=0,i=0,a=0,s,r=!0){let o=new Vt(n,e);return o.position.set(t,i,a),o.castShadow=r,o.receiveShadow=!0,s?.add(o),o}var _=(n,e,t,i,a,s,r,o)=>ee(new _n(n,e,t),i,a,s,r,o),H=(n,e,t,i,a,s,r,o,l=16)=>ee(new Dt(n,e,t,l),i,a,s,r,o),Q=(n,e,t,i,a,s,r=20)=>ee(new Bt(n,r,Math.max(8,r*.7)),e,t,i,a,s);function Ye(n,e,t,i,a=16){let s=new Ji(n.map(r=>new O(...r)));return ee(new Mo(s,a,e,8),t,0,0,0,i)}function un(n,e,t,i){let a=document.createElement("canvas");a.width=n,a.height=e,t(a.getContext("2d"),n,e);let s=new ls(a);return s.colorSpace=Dn,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Ia,s.repeat.set(...i)),s}var gn=(n,e=.85)=>new yt({map:n,roughness:e});function _r(n,e,t,i,a,s="bold 90px Georgia, serif"){let r=un(512,Math.round(512*t/e),(l,u,c)=>{a&&(l.fillStyle=a,l.fillRect(0,0,u,c)),l.fillStyle=i,l.font=s,l.textAlign="center",l.textBaseline="middle",l.fillText(n,u/2,c/2,u*.94)}),o=new yt({map:r,transparent:!a,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2});return new Vt(new at(e,t),o)}var tp=null;function bn(n,e,t=.6){tp??=un(128,128,a=>{let s=a.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=s,a.fillRect(0,0,128,128)});let i=new io(new or({map:tp,color:n,transparent:!0,opacity:t,depthWrite:!1,blending:Ao}));return i.scale.setScalar(e),i}function di(n,e,t,i,a=60,s=0,r=3){let o=un(2048,1024,(u,c,m)=>{let f=u.createLinearGradient(0,0,0,m);f.addColorStop(.415,n),f.addColorStop(.465,e),f.addColorStop(.52,t),u.fillStyle=f,u.fillRect(0,0,c,m);let p=Ea(r*97+11);u.fillStyle="#fff";for(let h=0;h<s;h++)u.globalAlpha=.2+p()*.8,u.beginPath(),u.arc(p()*c,m*.3+p()*m*.2,p()*1.4,0,7),u.fill();u.globalAlpha=1,u.globalAlpha=.42;for(let h=0;h<a*.7;h++){let g=p()*c,b=m*(.36+p()*.13),x=10+p()*20;for(let y=0;y<16;y++){let S=g+(p()-.5)*x*5,M=b+(p()-.5)*x*.9,T=x*(.4+p()*.8),v=u.createRadialGradient(S,M,0,S,M,T);v.addColorStop(0,i),v.addColorStop(1,i.slice(0,7)+"00"),u.fillStyle=v,u.fillRect(S-T,M-T,T*2,T*2)}}}),l=new Vt(new Bt(400,48,32),new qn({map:o,side:Un,fog:!1,toneMapped:!1}));return l.renderOrder=-10,l.userData.noHolo=!0,l}function np(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[];return n.traverse(a=>{let s=a;if(!s.isMesh||s.isInstancedMesh||s.userData.keep||Array.isArray(s.material))return;let r=s.geometry.clone();r.index&&(r=r.toNonIndexed());for(let l of Object.keys(r.attributes))["position","normal","uv"].includes(l)||r.deleteAttribute(l);r.applyMatrix4(e.clone().multiply(s.matrixWorld));let o=t.get(s.material);o||t.set(s.material,o={g:[],cast:!1}),o.g.push(r),o.cast||=s.castShadow,i.push(s)}),i.forEach(a=>a.removeFromParent()),t.forEach((a,s)=>{let r=Qd(a.g,!1);if(!r)return;let o=new Vt(r,s);o.castShadow=a.cast,o.receiveShadow=!0,n.add(o)}),n}var py=["Pendek Rapi","Belah Samping","Belah Tengah","Klimis Sisir Belakang","Cepak","Botak","Spike Anime","Mohawk","Keriting Pendek","Afro","Jambul Pompadour","Undercut","Poni Rata","Poni Miring","Bob Pendek","Bob Keriting","Lurus Sebahu","Lurus Panjang","Panjang Bergelombang","Keriting Panjang","Ekor Kuda Tinggi","Ekor Kuda Rendah","Ekor Samping","Kuncir Dua","Kepang Satu","Kepang Dua","Cepol Atas","Cepol Dua","Cepol Rendah","Gimbal Dreadlock","Shaggy Acak","Mullet","Jamur (Bowl)","Gondrong Pria","Samurai Top Knot","Pixie Cut","Hime Cut","Hijab Segi Empat","Hijab Panjang","Hijab Syar'i"],b0=[["Hitam Pekat","#17110f"],["Cokelat Tua","#35200f"],["Cokelat Madu","#8a5526"],["Cokelat Kayu","#6b3a1f"],["Pirang Emas","#d9a93f"],["Pirang Platinum","#efe3b8"],["Merah Tembaga","#b0481c"],["Merah Marun","#741a24"],["Merah Api","#e0302a"],["Oranye Senja","#f08030"],["Uban Putih","#eceae4"],["Abu Perak","#a9adb8"],["Abu Arang","#4c4f5a"],["Biru Malam","#1c2f6e"],["Biru Langit","#46a6e8"],["Tosca","#1aa79c"],["Hijau Zamrud","#1d8a4e"],["Hijau Mint","#8fd9b0"],["Ungu Anggur","#5b2a86"],["Lavender","#b59ae0"],["Pink Sakura","#f4a0c0"],["Magenta","#d0268a"],["Rose Gold","#d89a8a"],["Kuning Lemon","#f3d63a"],["Krem Mocca","#bfa083"]],dM=py.length*b0.length;var x0=[["Kuning Langsat","#e8b890"],["Sawo Matang","#c4906a"],["Cokelat","#a06a44"],["Gelap","#70462e"],["Cerah","#f2cfb0"],["Zaitun","#cfa274"]];var Sa={name:"Budi",gender:"pria",skin:1,hairStyle:6,hairColor:0,outfit:"kemeja",top:"#2f6fd0",bottom:"#26304a",hat:"none",tool:"none",glasses:!1,mustache:!1},xs={name:"Sari",gender:"wanita",skin:0,hairStyle:20,hairColor:1,outfit:"dress",top:"#e0567a",bottom:"#7a2f55",hat:"none",tool:"none",glasses:!1,mustache:!1},y0={name:"Joni",gender:"pria",skin:2,hairStyle:30,hairColor:12,outfit:"kaos",top:"#2b2b30",bottom:"#18181c",hat:"ninja",tool:"kantong",glasses:!1,mustache:!0};function ys(n){let e=Math.abs(Math.floor(n))%2147483646+1,t=()=>(e=e*16807%2147483647,(e-1)/2147483646);return t(),t(),t}var g0=["#2f6fd0","#d04a3a","#2e9a62","#e6a12c","#8a4fc0","#28a0b0","#e8e4da","#4a4f66","#c95c8c","#7a5230"];function dh(n,e){let t=ys(n*131+7),i=e??(t()>.5?"pria":"wanita"),a=[12,13,14,16,17,18,20,22,23,25,26,27,35,36,37,38],s=[0,1,2,3,4,6,8,10,11,30,32,33],r=i==="wanita"?a:i==="pria"?s:[...s,...a.slice(0,8)];return{name:"Warga",gender:i,skin:Math.floor(t()*x0.length),hairStyle:r[Math.floor(t()*r.length)],hairColor:Math.floor(t()*4),outfit:i==="wanita"?t()>.5?"dress":"kemeja":t()>.5?"kaos":"kemeja",top:g0[Math.floor(t()*g0.length)],bottom:g0[Math.floor(t()*g0.length)],hat:"none",tool:"none",glasses:t()>.85,mustache:!1}}var ph=[["rumah","Rumah","\u{1F3E0}"],["rumahMewah","Rumah Mewah","\u{1F3F0}"],["ruko","Ruko","\u{1F3EA}"],["gedung","Gedung Perkantoran","\u{1F3E2}"],["sekolah","Sekolah & Ruang Kelas","\u{1F3EB}"],["kepsek","Kantor Kepala Sekolah","\u{1F393}"],["polisi","Kantor Polisi","\u{1F693}"],["penjara","Penjara","\u26D3\uFE0F"],["rumahSakit","Rumah Sakit","\u{1F3E5}"],["bengkel","Bengkel","\u{1F527}"],["pasar","Pasar","\u{1F9FA}"],["kota","Jalan Kota","\u{1F3D9}\uFE0F"],["restoran","Restoran & Dapur","\u{1F35C}"],["bank","Bank","\u{1F3E6}"],["istana","Istana","\u{1F451}"],["pabrik","Pabrik","\u{1F3ED}"],["pelabuhan","Pelabuhan","\u2693"],["bandara","Bandara","\u{1F6EB}"],["pantai","Pantai","\u{1F3D6}\uFE0F"],["sawah","Sawah & Desa","\u{1F33E}"],["hutan","Hutan","\u{1F332}"],["stadion","Stadion","\u{1F3DF}\uFE0F"],["studio","Studio & Panggung","\u{1F3AC}"],["lab","Laboratorium","\u{1F9EA}"],["angker","Rumah Tua Angker","\u{1F47B}"]],my=["Modern","Klasik Eropa","Mewah Emas","Nusantara","Minimalis"],gy=["Pagi Cerah","Sore Biru Lembut","Malam Berlampu","Malam Biru Lembut"],mM=ph.length*my.length*gy.length*2;function _0(n){return ph.findIndex(t=>t[0]===n.type)*40+n.style*8+n.mood*2+(n.inside?1:0)+1}var ip=n=>ph.find(e=>e[0]===n)[1];var ap=[["Keamanan & Hukum",`Polisi|seragam|#7a6a48|#3f3626|polisi|borgol|polisi
Polisi Lalu Lintas|rompi|#d6e02a|#3f3626|polisi|tongkat|kota
Detektif|jas|#6b5a40|#2e2a24|koboi|senter|polisi
Tentara|seragam|#4a6a34|#34482a|baret|teropong|hutan
Pilot Jet Tempur|overall|#56663a|#56663a|balap|peta|bandara
Marinir|seragam|#2e4a6a|#1e2e44|baret|teropong|pelabuhan
Satpam|seragam|#e8e4da|#1c2440|polisi|tongkat|bank
Hakim|jubah|#17151c|#17151c|none|palu|gedung
Jaksa|jubah|#2a1f2e|#141018|none|buku|gedung
Pengacara|jas|#1f2538|#1f2538|none|koper|gedung
Sipir Penjara|seragam|#38485e|#222a38|polisi|tongkat|penjara
Pemadam Kebakaran|overall|#c8541e|#8a3410|pemadam|selang|kota
Tim SAR|rompi|#f26a1a|#22304a|proyek|senter|pantai
Penjaga Pantai|olahraga|#e0301e|#e0301e|bisbol|teropong|pantai
Petugas Imigrasi|seragam|#2a3a5a|#1a2438|polisi|buku|bandara
Petugas Bea Cukai|seragam|#23406a|#182a48|polisi|tablet|pelabuhan
Polisi Hutan|seragam|#5c6e38|#3a4424|jerami|teropong|hutan
Agen Rahasia|jas|#101014|#101014|none|tablet|studio
Pawang Anjing Polisi|seragam|#5a5040|#332d24|bisbol|tongkat|polisi
Penjinak Bom|zirah|#4c5640|#343a2c|balap|kunci|kota`],["Pendidikan",`Guru SD|kemeja|#e8d9b0|#5a4630|none|kapur|sekolah
Guru Matematika|kemeja|#4a7ac0|#2a3450|none|kapur|sekolah
Guru Olahraga|olahraga|#e8402a|#20242e|bisbol|bola|stadion
Guru Mengaji|gamis|#f4f0e4|#d8d0bc|peci|buku|sekolah
Guru Seni|apron|#8a5ac0|#3a2a4a|none|kuas|studio
Kepala Sekolah|jas|#3a3040|#231c2a|none|buku|kepsek
Dosen|jas|#5a4a3a|#2e2620|none|laptop|sekolah
Profesor|jubah|#1a2a5a|#10183a|toga|buku|lab
Murid SD|seragam|#f4f4f0|#b8202a|none|buku|sekolah
Murid SMP|seragam|#f4f4f0|#1e3a8a|none|buku|sekolah
Murid SMA|seragam|#f4f4f0|#8a8e98|none|buku|sekolah
Mahasiswa|kaos|#e0a020|#2c3a58|none|laptop|sekolah
Wisudawan|jubah|#17151c|#17151c|toga|buku|sekolah
Pustakawan|kemeja|#7a8a6a|#3a4434|none|buku|sekolah
Guru TK|apron|#f27aa0|#4a6ac0|none|buku|sekolah
Pelatih Pramuka|seragam|#a8804a|#5a3e22|baret|tongkat|hutan
Instruktur Mengemudi|rompi|#3a80c0|#2a2e38|bisbol|tablet|kota
Penjaga Sekolah|kaos|#6a7a50|#3a3a30|bisbol|sapu|sekolah
Guru Bahasa|kemeja|#c04a5a|#2a2430|none|kapur|sekolah
Guru Komputer|kemeja|#28908a|#24303a|none|laptop|lab`],["Kesehatan",`Dokter|jubah|#f6f6f4|#3a5a8a|none|stetoskop|rumahSakit
Dokter Bedah|overall|#2a9a8a|#2a9a8a|perawat|suntik|rumahSakit
Dokter Gigi|jubah|#e8f4f8|#4a7a9a|none|suntik|rumahSakit
Dokter Anak|jubah|#f6f6f4|#c05a8a|none|stetoskop|rumahSakit
Dokter Hewan|jubah|#eef6ea|#4a6a3a|none|stetoskop|rumahSakit
Perawat|seragam|#f4f8fa|#e8eef2|perawat|suntik|rumahSakit
Bidan|seragam|#f0c4d4|#e8aec4|perawat|stetoskop|rumahSakit
Apoteker|jubah|#f4f4f0|#2a6a5a|none|kantong|ruko
Paramedis Ambulans|rompi|#e8e020|#1e3a5a|bisbol|koper|kota
Ahli Gizi|jubah|#f6f6f4|#6a9a3a|none|tablet|restoran
Fisioterapis|olahraga|#38a0c8|#26344a|none|tablet|rumahSakit
Psikolog|jas|#8a7aa0|#4a4058|none|buku|gedung
Ahli Radiologi|jubah|#dfe8f4|#3a4a6a|none|tablet|rumahSakit
Petugas Lab Medis|jubah|#f6f6f4|#5a5a6a|perawat|suntik|lab
Terapis Pijat|seragam|#6a9a8a|#3a5a50|none|nampan|ruko
Optometris|jubah|#f4f6fa|#2a3a6a|none|senter|ruko
Relawan PMI|rompi|#d8202a|#2a2a30|bisbol|koper|kota
Dukun Pijat Kampung|kaos|#7a5a3a|#3a2a1a|blangkon|nampan|rumah
Tukang Jamu|dress|#3a8a4a|#6a3a1a|caping|nampan|pasar
Peneliti Vaksin|jubah|#eef4fa|#1a5a7a|perawat|suntik|lab`],["Kuliner & Dagang",`Tukang Bakso|apron|#e8e0d0|#3a3a40|peci|spatula|kota
Penjual Es|apron|#48b0e0|#2a3a5a|bisbol|nampan|kota
Penjual Es Gerobak|kaos|#e86a3a|#3a3028|caping|nampan|kota
Penjual Nasi Goreng|apron|#c83a2a|#242428|bisbol|spatula|kota
Penjual Sate|kaos|#f4f0e0|#2a2a2a|peci|spatula|pasar
Penjual Siomay|apron|#2a8a5a|#2a2a30|bisbol|nampan|sekolah
Chef Hotel|seragam|#f8f8f6|#2a2a30|koki|spatula|restoran
Pembuat Roti|apron|#d8a860|#5a3a1a|koki|nampan|ruko
Barista|apron|#5a3a2a|#24201c|bisbol|nampan|restoran
Pelayan Restoran|rompi|#181820|#181820|none|nampan|restoran
Pedagang Sayur|dress|#4a8a3a|#5a4a2a|caping|kantong|pasar
Pedagang Buah|kemeja|#e8a020|#3a4a2a|jerami|kantong|pasar
Pedagang Ikan|apron|#2a6a9a|#1e2e3a|bisbol|pancing|pelabuhan
Tukang Daging|apron|#a82a2a|#2a2a30|peci|nampan|pasar
Pemilik Toko|kemeja|#3a6ab0|#2e2a28|none|uang|ruko
Kasir|seragam|#e02a2a|#20242e|bisbol|uang|ruko
Pedagang Kain|gamis|#8a3a8a|#4a1a4a|none|uang|pasar
Penjual Mainan|kaos|#f2c020|#3a5aa0|bisbol|bola|pasar
Penjual Jamu Gendong|dress|#c87a2a|#5a2a1a|caping|nampan|sawah
Pedagang Asongan|kaos|#6a6a72|#3a3a40|jerami|kantong|kota
Juragan Sembako|kemeja|#5a7a4a|#3a3024|peci|uang|ruko
Pedagang Emas|jas|#c8a030|#2a2418|none|uang|ruko
Penjual Bunga|apron|#e85a8a|#4a6a3a|jerami|gunting|ruko
Penjual Martabak|apron|#f0a828|#2a2a34|peci|spatula|kota
Peracik Kopi Keliling|kaos|#4a2e1e|#26201a|bisbol|nampan|kota`],["Teknik & Industri",`Montir Mobil|overall|#2a4a7a|#2a4a7a|bisbol|kunci|bengkel
Montir Motor|overall|#3a3a44|#3a3a44|none|kunci|bengkel
Tukang Las|overall|#4a4a3a|#3a3a2e|balap|palu|bengkel
Insinyur Sipil|rompi|#f2a01a|#3a4250|proyek|peta|gedung
Arsitek|kemeja|#e8e8e4|#2a2e3a|proyek|peta|gedung
Mandor Proyek|rompi|#e8e020|#5a4a32|proyek|tablet|gedung
Tukang Bangunan|kaos|#8a8a80|#4a3e2e|proyek|palu|rumah
Tukang Kayu|apron|#a86a30|#3a2a1a|none|palu|bengkel
Tukang Cat|overall|#e8e4da|#e8e4da|bisbol|kuas|rumah
Teknisi Listrik|overall|#e0a81a|#3a3a40|proyek|kunci|pabrik
Tukang Ledeng|overall|#2a6ab0|#2a6ab0|bisbol|kunci|rumah
Operator Pabrik|seragam|#5a8ab0|#2a3a52|proyek|tablet|pabrik
Insinyur Mesin|rompi|#d85a1a|#2a2e36|proyek|kunci|pabrik
Penambang|overall|#6a5a40|#4a3e2c|proyek|cangkul|hutan
Teknisi Komputer|kemeja|#3a3a4a|#202028|none|laptop|ruko
Tukang AC|rompi|#38b0d0|#24344a|bisbol|kunci|gedung
Pandai Besi|apron|#3a2a22|#241a14|none|palu|bengkel
Tukang Sepatu|apron|#7a4a22|#3a2a1a|peci|palu|ruko
Penjahit|apron|#c04a7a|#3a2a3a|none|gunting|ruko
Teknisi Pesawat|overall|#d8d8d0|#d8d8d0|bisbol|kunci|bandara`],["Transportasi",`Pilot|seragam|#f4f4f0|#18243c|pilot|peta|bandara
Pramugari|seragam|#b81e3a|#701024|pelaut|nampan|bandara
Pramugara|jas|#1e3a6a|#142848|none|nampan|bandara
Nakhoda Kapal|jas|#f4f4f0|#18243c|pelaut|teropong|pelabuhan
Pelaut|seragam|#e8eef8|#1e2e6a|pelaut|teropong|pelabuhan
Masinis|seragam|#2a3a5a|#1c2638|polisi|senter|kota
Sopir Bus|kemeja|#4a7ab0|#2a3040|bisbol|peta|kota
Sopir Truk|kaos|#a84a2a|#3a3430|bisbol|peta|pabrik
Sopir Taksi|kemeja|#48a0d0|#20304a|polisi|uang|kota
Ojek Online|rompi|#1d8a4a|#24282e|balap|tablet|kota
Tukang Becak|kaos|#c83a2a|#4a3a22|caping|uang|pasar
Kusir Delman|kemeja|#6a4a2a|#2a2018|blangkon|tongkat|sawah
Pembalap|overall|#d81e1e|#d81e1e|balap|none|stadion
Pilot Helikopter|overall|#38486a|#38486a|balap|peta|bandara
Petugas ATC|kemeja|#e8e4da|#24344a|none|teropong|bandara
Kurir Paket|seragam|#f08a1a|#2a2e38|bisbol|koper|kota
Awak Tank|overall|#5a6238|#5a6238|balap|peta|hutan
Penyelam|overall|#101a2a|#101a2a|balap|senter|pantai
Astronot|astronot|#eef0f4|#dfe2ea|astronot|tablet|lab
Porter Bandara|seragam|#3a6a4a|#26382c|bisbol|koper|bandara`],["Seni & Hiburan",`Aktor Film|jas|#2a1a22|#18101a|none|buku|studio
Aktris Film|dress|#c81e4a|#8a1030|none|buku|studio
Sutradara|rompi|#4a4038|#22201e|bisbol|mikrofon|studio
Kameramen|kaos|#24242a|#3a3a42|bisbol|kamera|studio
Fotografer|rompi|#8a7a58|#2a2a30|none|kamera|kota
Penyanyi|dress|#8a2ac0|#4a1070|none|mikrofon|studio
Gitaris|kaos|#18181c|#2a3a5a|none|gitar|studio
Penari Tradisional|dress|#d8a020|#a81e1e|mahkota|none|istana
Pelukis|apron|#5a8ac0|#3a2e28|baret|kuas|studio
Pematung|apron|#8a8a84|#3a3a36|none|palu|studio
Komedian|jas|#e8d020|#3a2a6a|none|mikrofon|studio
Pesulap|jas|#1a0e2a|#100820|penyihir|tongkat|studio
Badut|overall|#e83a8a|#30a0e0|penyihir|bola|kota
Penulis|kemeja|#7a5a8a|#2e2638|none|laptop|rumah
Wartawan|rompi|#6a6a4a|#2a2a24|none|mikrofon|kota
Penyiar TV|jas|#2a4a8a|#1a2a52|none|mikrofon|studio
YouTuber|kaos|#e01e1e|#222228|bisbol|kamera|rumah
Desainer Busana|dress|#181820|#2a2a34|none|gunting|ruko
Penata Rias|apron|#e8a0b8|#3a2a3a|none|kuas|studio
Dalang Wayang|jubah|#3a1e10|#24120a|blangkon|tongkat|studio`],["Olahraga",`Pemain Sepak Bola|olahraga|#e02a2a|#f4f4f0|none|bola|stadion
Kiper|olahraga|#e0d020|#1a1a20|bisbol|bola|stadion
Wasit|olahraga|#18181c|#18181c|none|buku|stadion
Pemain Basket|olahraga|#f08a1a|#2a1a5a|none|bola|stadion
Pemain Badminton|olahraga|#1e6ad0|#f4f4f0|none|tongkat|stadion
Pelari|olahraga|#20c0a0|#1a2a3a|none|none|stadion
Perenang|olahraga|#1a8ae0|#10306a|balap|none|pantai
Petinju|olahraga|#c01e1e|#10101a|none|none|studio
Pesilat|jubah|#141418|#141418|blangkon|none|hutan
Atlet Karate|jubah|#f4f4f0|#e8e8e0|none|none|studio
Pemanah|rompi|#3a7a3a|#3a2e20|bisbol|tongkat|stadion
Pembalap Sepeda|olahraga|#d0e020|#18181c|balap|none|kota
Pendaki Gunung|rompi|#c85a1a|#3a4434|bisbol|peta|hutan
Peselancar|olahraga|#30d0d8|#1a4a6a|none|none|pantai
Pelatih Bola|jas|#24344a|#18222e|none|tablet|stadion`],["Alam & Pertanian",`Petani|kaos|#5a6a3a|#3a2e1e|caping|cangkul|sawah
Peternak|overall|#3a6a9a|#3a6a9a|jerami|tongkat|sawah
Nelayan|kaos|#2a5a7a|#2a2a24|caping|pancing|pantai
Tukang Kebun|apron|#4a8a3a|#3a3020|jerami|gunting|rumahMewah
Pencari Kayu|kaos|#7a5030|#2e241a|caping|palu|hutan
Koboi Peternakan|rompi|#6a3a1a|#3a4a6a|koboi|tongkat|sawah
Ahli Botani|rompi|#8aa050|#4a3a24|jerami|buku|hutan
Penjaga Kebun Binatang|seragam|#a89058|#5a4a2a|jerami|nampan|hutan
Ahli Kelautan|overall|#1a6a8a|#10405a|bisbol|teropong|pantai
Ahli Gunung Api|zirah|#8a8a90|#4a4a52|proyek|tablet|hutan
Pawang Hujan|jubah|#2a3a2a|#18241a|blangkon|tongkat|sawah
Pemetik Teh|dress|#2a7a5a|#6a3a2a|caping|kantong|sawah
Penyadap Karet|kaos|#8a7a5a|#3a3424|caping|kantong|hutan
Petani Garam|kaos|#c8c0a8|#4a5a6a|caping|cangkul|pantai
Pemburu Harta Karun|rompi|#9a7a40|#3a2e1a|koboi|peta|hutan`],["Bisnis & Kantor",`Direktur Perusahaan|jas|#141a2a|#141a2a|none|koper|gedung
Manajer|jas|#3a4050|#282c38|none|tablet|gedung
Sekretaris|dress|#2a3a6a|#1a2444|none|buku|gedung
Akuntan|kemeja|#d8e4f0|#2a3040|none|laptop|gedung
Teller Bank|seragam|#0e4a8a|#0a2e5a|none|uang|bank
Bankir|jas|#1a2a22|#101a14|none|koper|bank
Programmer|kaos|#202830|#384050|none|laptop|gedung
Data Analis|kemeja|#4a9a9a|#283444|none|laptop|gedung
Marketing|kemeja|#e06a2a|#2a2a34|none|tablet|gedung
Resepsionis|seragam|#7a1e3a|#4a1024|none|buku|gedung
Office Boy|seragam|#4a90c0|#22303e|none|sapu|gedung
Petugas Kebersihan|overall|#e07a1a|#e07a1a|caping|sapu|kota
Pemulung|kaos|#6a604a|#3a342a|jerami|kantong|kota
Pengusaha Muda|jas|#2a5a8a|#1e3a5a|none|tablet|gedung
Makelar Rumah|jas|#8a2a2a|#2a1a1a|none|koper|rumahMewah
Customer Service|seragam|#2aa06a|#1c4a34|none|tablet|bank
Pegawai Pos|seragam|#e86a10|#3a2a1a|bisbol|kantong|ruko
Notaris|jas|#4a3a2a|#2a2018|none|buku|gedung
Konsultan|jas|#5a5a68|#34343e|none|laptop|gedung
Petugas Sensus|rompi|#2a8ab0|#2a2a34|bisbol|buku|rumah`],["Kerajaan & Fantasi",`Raja|jubah|#a81e2a|#4a0e14|mahkota|pedang|istana
Ratu|dress|#6a1e9a|#3a0e5a|mahkota|none|istana
Pangeran|zirah|#c8a838|#2a3a8a|mahkota|pedang|istana
Putri|dress|#f07ab0|#c04a80|mahkota|none|istana
Ksatria|zirah|#a8b0bc|#4a5260|balap|pedang|istana
Penyihir|jubah|#2a1a5a|#180e3a|penyihir|tongkat|angker
Ninja|jubah|#141420|#141420|ninja|pedang|hutan
Samurai|zirah|#7a1a1a|#1a1a22|blangkon|pedang|istana
Bajak Laut|rompi|#5a1a1a|#24180e|pelaut|pedang|pelabuhan
Superhero|olahraga|#1e50d0|#d01e2a|none|none|kota
Pemburu Hantu|overall|#5a5a3a|#5a5a3a|bisbol|senter|angker
Pelayan Istana|rompi|#2a2030|#18121e|peci|nampan|istana
Pengawal Istana|zirah|#c0a040|#8a1a1a|baret|tongkat|istana
Penasihat Kerajaan|jubah|#1a5a4a|#0e3a2e|sorban|buku|istana
Pertapa Sakti|jubah|#e8e0cc|#c8bc9c|sorban|tongkat|hutan`]],na=ap.flatMap(([n,e])=>e.split(`
`).map(t=>{let[i,a,s,r,o,l,u]=t.split("|");return{id:0,name:i,category:n,outfit:a,top:s,bottom:r,hat:o,tool:l,place:u}})).map((n,e)=>({...n,id:e})),xM=ap.map(n=>n[0]),Ta=n=>na.find(e=>e.name===n)??na[0];function M0(n,e){return{...n,outfit:e.outfit,top:e.top,bottom:e.bottom,hat:e.hat,tool:e.tool}}function v0(n){let e=ys(n.id*77+5),t=/Pramugari|Aktris|Bidan|Ratu|Putri|Sekretaris|Jamu|Penyanyi|Penari|Perawat|Guru TK|Pemetik|Desainer|Penata|Kain|Sayur/.test(n.name),i=/Murid/.test(n.name)?"anak":t?"wanita":"pria",a=t?[14,16,17,20,24,26,37,38]:[0,1,3,4,10,11];return M0({name:n.name,gender:i,skin:Math.floor(e()*6),hairStyle:a[Math.floor(e()*a.length)],hairColor:Math.floor(e()*4),outfit:"kemeja",top:"#fff",bottom:"#000",hat:"none",tool:"none",glasses:e()>.82,mustache:!t&&i!=="anak"&&e()>.82},n)}var aa=8,za=88,ia=[{title:"Dituduh Mencuri",vehicle:"mobilPolisi",beats:`establish|T|Pagi yang tenang sebelum badai datang||
work|W|{hero} bekerja sebagai {job} dengan jujur|h|Semangat! Rezeki halal hari ini.
crime|ruko|Diam-diam, {villain} mengambil dompet emas|v|Tidak ada yang lihat...
accuse|T|Warga malah menuduh {hero}!|c|Itu dia pencurinya!
sad|polisi|{hero} dibawa ke kantor polisi|h|Saya bersumpah, bukan saya!
help|polisi|{friend} datang membawa bukti|f|Lihat rekaman kamera ini!
investigate|ruko|Jejak baru ditemukan|f|Pelakunya meninggalkan sidik jari.
chase|T|Pengejaran dimulai!|h|Berhenti, {villain}!
arrest|T|{villain} akhirnya tertangkap|v|Ampun, saya menyesal!
praise|T|Warga meminta maaf dan memuji {hero}|c|Maafkan kami. Kamu hebat!
ending|W|Kebenaran selalu menemukan jalannya|h|Jangan mudah menuduh, ya!`},{title:"Pahlawan yang Dipuji",vehicle:"ambulans",beats:`establish|T|Sebuah kota yang sibuk||
work|W|{hero} menjalani hari sebagai {job}|h|Kerja sepenuh hati.
discover|T|Tiba-tiba terdengar teriakan minta tolong|c|Tolong! Tolong!
chase|T|{hero} berlari secepat angin|h|Bertahan, saya datang!
help|T|Dengan berani ia menolong warga|h|Pegang tangan saya!
drive|T|Meluncur ke rumah sakit|f|Cepat, kita hampir sampai!
talk|rumahSakit|Di rumah sakit, semua selamat|f|Kalau tidak ada kamu, entah bagaimana.
praise|T|Seluruh kota memuji keberaniannya|c|Hidup {hero}! Pahlawan kita!
praise|gedung|Penghargaan dari wali kota|c|Teladan untuk kita semua.
celebrate|rumahMewah|Pesta syukuran yang meriah|f|Kamu pantas mendapatkannya.
ending|T|Pahlawan adalah yang mau peduli|h|Terima kasih, semuanya!`},{title:"Dibantu Orang Asing",vehicle:"motor",beats:`establish|sawah|Jauh dari kampung halaman||
drive|sawah|Perjalanan {hero} menuju kota|h|Kota, aku datang!
sad|T|Tas dan uangnya hilang di jalan|h|Ya Tuhan, habis semuanya...
talk|T|Semua orang hanya berlalu|c|Maaf, saya buru-buru.
help|M|{friend} menawarkan sepiring makanan|f|Makanlah dulu. Kita cari jalan keluar.
work|W|{friend} mengajari {hero} menjadi {job}|f|Pelan-pelan, pasti bisa.
work|W|Hari demi hari ia makin mahir|h|Aku tidak akan menyerah.
praise|W|Pelanggan pertama sangat puas|c|Bagus sekali kerjanya!
discover|T|Tas yang hilang ditemukan kembali|f|Bukankah ini milikmu?
help|H|Kini giliran {hero} membantu yang lain|h|Ayo, saya bantu.
ending|H|Kebaikan akan terus berputar|h|Terima kasih, {friend}.`},{title:"Penjahat yang Bertobat",vehicle:"mobil",beats:`establish|angker|Markas gelap di pinggir kota||
talk|angker|{hero} terjebak bergaul dengan komplotan jahat|v|Ikut kami, uangnya gampang!
crime|bank|Malam itu mereka menyusup ke bank|v|Cepat, ambil semuanya!
drive|T|Kabur dengan mobil di malam hari|h|Ini salah... ini salah!
sad|H|Hati kecilnya tidak tenang|h|Ibu pasti kecewa melihatku.
confront|angker|{hero} melawan {villain}|h|Kembalikan uang itu sekarang!
chase|T|{villain} mencoba melarikan diri|v|Dasar pengkhianat!
arrest|T|Polisi datang tepat waktu|c|Angkat tangan!
apologize|polisi|{hero} menyerahkan diri dan minta maaf|h|Saya siap bertanggung jawab.
work|W|Hidup baru sebagai {job}|h|Sekarang hidupku halal.
ending|W|Tak ada kata terlambat untuk berubah|h|Mulai lagi dari nol.`},{title:"Polisi Menangkap Penjahat",job:"Polisi",vehicle:"mobilPolisi",beats:`establish|polisi|Markas kepolisian pukul tujuh pagi||
talk|polisi|Laporan perampokan masuk|f|Komandan, ada perampokan di bank!
drive|T|Sirene meraung membelah kota|h|Semua unit, meluncur!
crime|bank|{villain} membobol brankas|v|Kaya raya aku sekarang!
investigate|bank|{hero} mencari petunjuk|h|Dia belum jauh.
discover|ruko|Persembunyian ditemukan|f|Itu dia, di sana!
chase|T|Kejar-kejaran di jalanan|h|Berhenti! Polisi!
confront|pabrik|Terpojok di gudang tua|v|Jangan mendekat!
arrest|pabrik|Borgol terpasang|h|Anda kami tahan.
praise|polisi|Kenaikan pangkat untuk {hero}|c|Kerja luar biasa!
ending|T|Kota kembali aman|h|Kami siap melayani.`},{title:"Hari Pertama Menjadi Murid",job:"Murid SD",vehicle:"bus",beats:`establish|H|Pagi pertama tahun ajaran baru||
talk|H|Ibu menyiapkan bekal|f|Sarapan dulu, {hero}.
drive|T|Naik bus ke sekolah|h|Deg-degan sekali!
arrive|sekolah|Gerbang sekolah terbuka lebar|h|Wah, besar sekali!
study|sekolah|Duduk di kelas bersama teman-teman|c|Selamat pagi, Bu Guru!
accuse|sekolah|Pensil hilang, {hero} dituduh|v|Pasti dia yang ambil!
sad|sekolah|{hero} hampir menangis|h|Aku tidak mengambilnya...
help|sekolah|{friend} menemukan pensil di bawah meja|f|Ini dia, jatuh di bawah meja!
apologize|sekolah|{villain} meminta maaf|v|Maaf ya, aku salah sangka.
praise|sekolah|Nilai seratus di hari pertama|c|Hebat, {hero}!
ending|sekolah|Teman baru, semangat baru|h|Sampai besok, semuanya!`},{title:"Guru Mengajar di Kelas",job:"Guru SD",vehicle:"sepeda",beats:`establish|sekolah|Bel sekolah berbunyi||
drive|T|{hero} mengayuh sepeda ke sekolah|h|Anak-anak sudah menunggu.
arrive|sekolah|Kelas penuh dengan murid|c|Selamat pagi, Guru!
teach|sekolah|Pelajaran dimulai di papan tulis|h|Siapa tahu, tujuh kali delapan?
study|sekolah|Murid-murid menyimak dengan serius|c|Lima puluh enam!
confront|sekolah|{villain} membuat keributan|v|Ah, pelajaran membosankan!
talk|kepsek|{hero} mendengarkan keluhannya|h|Ceritakan, ada masalah apa?
help|sekolah|Les tambahan sepulang sekolah|h|Kita belajar bersama, ya.
praise|sekolah|{villain} mendapat nilai terbaik|c|Wah, luar biasa!
apologize|sekolah|Murid berterima kasih kepada gurunya|v|Terima kasih sudah sabar, Guru.
ending|sekolah|Guru adalah pelita dalam gelap|h|Teruslah bermimpi, anak-anak!`},{title:"Menjadi Kepala Sekolah",job:"Kepala Sekolah",vehicle:"mobil",beats:`establish|sekolah|Sekolah yang hampir ditutup||
arrive|kepsek|{hero} resmi menjadi kepala sekolah|c|Selamat datang, Bapak Kepala!
investigate|sekolah|Atap bocor dan kursi patah|h|Ini harus diperbaiki.
talk|kepsek|Rapat bersama para guru|f|Dananya tidak cukup.
discover|kepsek|Dana sekolah ternyata digelapkan|h|Ada yang tidak beres di laporan ini.
confront|kepsek|{hero} menegur {villain}|v|Itu bukan urusan Anda!
arrest|sekolah|Pelaku korupsi diamankan|c|Ikut kami sekarang.
work|sekolah|Gotong royong membangun kelas|h|Ayo, semangat!
teach|sekolah|Kelas baru, harapan baru|h|Belajarlah dengan nyaman.
praise|sekolah|Sekolah menjadi juara|c|Terima kasih, Kepala Sekolah!
ending|sekolah|Pemimpin yang jujur mengubah segalanya|h|Untuk masa depan mereka.`},{title:"Pedagang Pantang Menyerah",job:"Pemilik Toko",vehicle:"truk",beats:`establish|M|Pasar mulai ramai sejak subuh||
work|M|{hero} membuka lapak dagangan|h|Ayo dibeli, segar-segar!
sad|M|Seharian tidak ada pembeli|h|Sabar... rezeki sudah diatur.
confront|M|Preman {villain} meminta setoran|v|Mana uang keamanan?!
help|M|Para pedagang bersatu membela|f|Kami tidak takut lagi!
arrest|M|{villain} diserahkan ke polisi|c|Jangan ganggu pasar kami!
drive|T|Stok baru datang dengan truk|f|Barang segar sudah tiba!
sell|M|Pembeli antre panjang|c|Saya beli tiga, ya!
work|ruko|Kini punya ruko sendiri|h|Mimpi jadi kenyataan.
celebrate|rumahMewah|Dari lapak kecil menjadi juragan|f|Kamu berhasil!
ending|ruko|Usaha tidak mengkhianati hasil|h|Toko buka, silakan mampir!`},{title:"Membuka Bengkel",job:"Montir Motor",vehicle:"motor",beats:`establish|T|Di sudut jalan ada ruko kosong||
talk|ruko|{hero} ingin membuka bengkel|h|Di sini bengkelku akan berdiri.
work|bengkel|Menata alat satu per satu|f|Kunci pas sudah lengkap!
repair|bengkel|Pelanggan pertama datang|c|Motor saya mogok, Mas.
repair|bengkel|{hero} membongkar mesin dengan teliti|h|Ketemu, businya rusak.
drive|T|Motor kembali melaju kencang|c|Wah, seperti baru!
accuse|bengkel|{villain} menyebar fitnah|v|Bengkel ini tukang tipu!
sad|bengkel|Bengkel mendadak sepi|h|Kenapa mereka percaya?
help|bengkel|Pelanggan lama membela|f|Dia montir paling jujur!
praise|bengkel|Bengkel ramai lagi|c|Langganan kami selamanya!
ending|bengkel|Kejujuran adalah modal utama|h|Servis? Silakan masuk!`},{title:"Penjual Es yang Ceria",job:"Penjual Es",vehicle:"sepeda",beats:`establish|T|Matahari terik di atas kota||
work|H|{hero} membuat es sejak pagi|h|Gula asli, buah asli!
drive|T|Berkeliling mencari pembeli|h|Es! Es segar!
sell|sekolah|Anak-anak sekolah berkerumun|c|Saya mau es cokelat!
talk|T|{friend} memberi ide rasa baru|f|Coba tambah rasa mangga.
crime|T|{villain} mencuri kotak uang|v|Hehe, punyaku sekarang!
chase|T|Kejar pencuri itu!|h|Kembalikan uang saya!
arrest|T|Warga membantu menangkapnya|c|Kena kamu!
help|T|{hero} malah memberi es pada {villain}|h|Minumlah. Kamu haus, kan?
apologize|T|{villain} menyesal dan ingin bekerja|v|Izinkan saya membantu.
ending|T|Manisnya es, manisnya memaafkan|h|Es segar, siapa mau?`},{title:"Es Gerobak Impian",job:"Penjual Es Gerobak",vehicle:"becak",beats:`establish|H|Sebuah rumah sederhana||
talk|H|Ibu sakit, uang obat belum ada|f|Jangan paksakan dirimu.
repair|bengkel|{hero} merakit gerobak bekas|h|Gerobak ini akan jadi rezeki.
work|T|Mendorong gerobak es di terik siang|h|Es dawet, es campur!
sell|M|Pembeli mulai berdatangan|c|Segar sekali!
discover|M|Seorang juragan mencicipi esnya|c|Ini es terenak yang pernah saya minum!
drive|T|Undangan ke pesta besar|f|Kita diundang juragan!
sell|rumahMewah|Melayani tamu di rumah mewah|c|Tambah lagi, dong!
help|rumahSakit|Biaya pengobatan ibu terbayar|h|Ibu harus sehat.
celebrate|ruko|Gerobak menjadi kedai besar|f|Lihat, antreannya panjang!
ending|ruko|Mimpi besar bisa dimulai dari gerobak|h|Terima kasih, Ibu.`},{title:"Bakso Legendaris",job:"Tukang Bakso",vehicle:"motor",beats:`establish|T|Senja turun, aroma kuah menguar||
work|H|{hero} meracik bumbu rahasia|h|Resep warisan kakek.
sell|T|Ting ting ting! Bakso lewat|c|Bang, bakso dua mangkok!
talk|T|{friend} selalu jadi pelanggan setia|f|Kuahnya juara!
accuse|T|Fitnah bahwa baksonya berbahaya|v|Jangan beli! Baksonya palsu!
sad|H|Gerobak tak lagi laku|h|Apa salah saya?
investigate|lab|Bakso diuji di laboratorium|f|Hasilnya bersih dan sehat!
confront|T|Kebohongan {villain} terbongkar|h|Kenapa kamu memfitnah?
apologize|T|{villain} mengaku iri|v|Maaf, saya iri daganganmu laris.
sell|restoran|Kini membuka restoran bakso|c|Antreannya sampai ujung jalan!
ending|restoran|Rasa jujur tidak bisa dipalsukan|h|Silakan, masih hangat!`},{title:"Penyelamatan di Samudra",job:"Nakhoda Kapal",vehicle:"kapalFerry",beats:`establish|pelabuhan|Peluit kapal berbunyi panjang||
arrive|pelabuhan|Penumpang naik ke kapal|h|Selamat datang di kapal kami!
drive|pelabuhan|Kapal membelah lautan biru|f|Indah sekali lautnya.
cabin|pelabuhan|Di anjungan, kapten mengawasi|h|Jaga haluan.
discover|pelabuhan|Radar menangkap sinyal darurat|f|Kapten, ada perahu tenggelam!
drive|pelabuhan|Putar haluan, penuh tenaga|h|Kita selamatkan mereka!
help|pantai|Korban ditarik ke tempat aman|h|Pegang pelampungnya!
cabin|pelabuhan|Korban dirawat di kabin|c|Terima kasih, Kapten.
praise|pelabuhan|Disambut meriah di dermaga|c|Kapten pahlawan!
celebrate|pantai|Syukuran di tepi pantai|f|Semua selamat!
ending|pelabuhan|Laut luas, hati lebih luas|h|Sampai pelayaran berikutnya.`},{title:"Misi Udara Rahasia",job:"Pilot Jet Tempur",vehicle:"jetTempur",beats:`establish|bandara|Pangkalan udara dalam siaga||
talk|bandara|Perintah misi diterima|f|Waktu kita hanya satu jam.
arrive|bandara|{hero} berjalan menuju pesawat|h|Saya siap.
cabin|bandara|Mesin dinyalakan di kokpit|h|Menara, minta izin lepas landas.
drive|bandara|Melesat menembus awan|f|Target terdeteksi!
confront|bandara|{villain} menghadang di udara|v|Kamu tidak akan lewat!
drive|hutan|Manuver berbahaya di atas hutan|h|Pegang erat!
help|hutan|Sandera berhasil dievakuasi|h|Ayo, helikopter sudah menunggu.
arrest|bandara|{villain} ditangkap saat mendarat|c|Permainan selesai.
praise|bandara|Medali kehormatan|c|Misi sukses, Penerbang!
ending|bandara|Langit kembali damai|h|Pulang ke rumah.`},{title:"Misteri Rumah Angker",vehicle:"mobil",beats:`establish|angker|Rumah tua yang ditakuti warga||
talk|T|Warga bercerita tentang suara aneh|c|Jangan ke sana, angker!
drive|angker|{hero} dan {friend} tetap datang|f|Aku merinding...
arrive|angker|Pintu berderit terbuka|h|Halo? Ada orang?
investigate|angker|Senter menyapu lorong gelap|h|Jejak kaki ini masih baru.
discover|angker|Bayangan putih melintas!|f|Han... hantuuu!
chase|angker|Mereka mengejar bayangan itu|h|Tunggu!
confront|angker|Ternyata {villain} yang menyamar|v|Rumah ini milikku!
arrest|angker|Penipu harta warisan tertangkap|c|Sandiwaramu selesai.
praise|T|Warga lega dan berterima kasih|c|Kalian pemberani!
ending|angker|Yang paling seram adalah keserakahan|f|Tapi... tadi itu siapa lagi?`},{title:"Dari Miskin Menjadi Kaya",vehicle:"mobilMewah",beats:`establish|sawah|Gubuk kecil di tepi sawah||
sad|H|Atap bocor, beras habis|h|Besok kita harus bisa makan.
talk|H|Pesan ibu selalu diingat|f|Jujur itu harta, Nak.
work|W|Bekerja keras sebagai {job}|h|Tidak ada jalan pintas.
accuse|W|Diremehkan dan dihina|v|Orang miskin mana bisa sukses!
discover|T|Menemukan koper penuh uang|h|Ini bukan milik saya.
help|R|Ia mengembalikannya pada pemiliknya|f|Kamu jujur sekali!
praise|gedung|Diangkat menjadi orang kepercayaan|c|Selamat, Pak Direktur!
drive|T|Pulang dengan mobil mewah|h|Ibu, lihat aku sekarang.
apologize|R|{villain} datang meminta pekerjaan|v|Maafkan kesombongan saya.
ending|R|Roda kehidupan terus berputar|h|Tetaplah rendah hati.`},{title:"Persahabatan Sejati",vehicle:"sepeda",beats:`establish|sekolah|Dua sahabat sejak kecil||
talk|T|Berjanji selalu bersama|f|Sahabat selamanya?
drive|sawah|Bersepeda menyusuri desa|h|Selamanya!
work|W|Dewasa, {hero} menjadi {job}|h|Aku sudah sampai di sini.
confront|T|Salah paham memisahkan mereka|f|Kamu sudah berubah!
sad|H|Hari-hari terasa sepi|h|Aku rindu sahabatku.
discover|rumahSakit|Kabar: {friend} jatuh sakit|c|Dia butuh bantuan.
chase|T|{hero} berlari tanpa pikir panjang|h|Tunggu aku!
help|rumahSakit|Menemani sampai sembuh|h|Aku di sini.
celebrate|pantai|Tertawa bersama di pantai|f|Terima kasih sudah kembali.
ending|pantai|Sahabat tidak pernah benar-benar pergi|h|Selamanya.`},{title:"Juara Lomba",vehicle:"bus",beats:`establish|stadion|Turnamen tahunan akan dimulai||
talk|H|{hero} bertekad ikut|h|Aku akan bawa pulang piala.
work|stadion|Latihan tanpa kenal lelah|f|Sekali lagi, kamu bisa!
confront|stadion|{villain} meremehkan|v|Kamu? Menang? Mimpi!
sad|stadion|Kaki terkilir saat latihan|h|Sakit... apa sudah berakhir?
help|stadion|{friend} membalut kakinya|f|Istirahat, lalu bangkit.
drive|T|Berangkat ke arena final|c|Semangat!
chase|stadion|Perlombaan sengit!|c|Ayo {hero}, ayo!
praise|stadion|Juara pertama!|c|Juara! Juara!
apologize|stadion|{villain} memberi selamat|v|Kamu memang hebat.
ending|stadion|Menang adalah bangkit sekali lagi|h|Piala ini untuk kalian!`},{title:"Si Jago Merah",job:"Pemadam Kebakaran",vehicle:"pemadam",beats:`establish|T|Malam yang tampak biasa||
talk|polisi|Alarm kebakaran meraung|f|Ruko di pusat kota terbakar!
drive|T|Mobil pemadam meluncur|h|Buka jalan!
discover|ruko|Api membumbung tinggi|c|Masih ada orang di dalam!
arrive|ruko|{hero} masuk menembus asap|h|Saya masuk sekarang.
help|ruko|Menggendong korban keluar|h|Tahan napas, pegang saya.
investigate|ruko|Ada bekas bensin di lantai|f|Ini disengaja.
chase|T|Pelaku pembakaran kabur|h|Jangan lari!
arrest|T|{villain} diamankan|v|Saya disuruh orang...
praise|T|Warga memberi hormat|c|Terima kasih, pahlawan api!
ending|T|Keberanian adalah takut yang tetap melangkah|h|Siaga 24 jam.`},{title:"Pelayaran Pulang Kampung",vehicle:"kapalPesiar",beats:`establish|gedung|Lima tahun merantau di kota||
work|W|{hero} menabung sebagai {job}|h|Sedikit lagi cukup.
talk|H|Telepon dari kampung|f|Ibu rindu, pulanglah.
drive|T|Menuju pelabuhan|h|Akhirnya pulang!
arrive|pelabuhan|Kapal besar sudah menanti|c|Naik, naik!
drive|pelabuhan|Berlayar di bawah langit luas|h|Angin laut ini...
cabin|pelabuhan|Di dalam kapal, mengenang masa kecil|f|Apa kabar rumah, ya?
help|pelabuhan|Membantu nenek membawa barang|h|Sini saya bawakan, Nek.
arrive|sawah|Sawah hijau menyambut|h|Aku pulang!
celebrate|H|Pelukan hangat keluarga|c|Selamat datang di rumah!
ending|sawah|Sejauh apa pun, rumah selalu memanggil|h|Aku tak akan lupa.`},{title:"Pengkhianatan di Kantor",vehicle:"mobilMewah",beats:`establish|gedung|Menara kaca di jantung kota||
work|gedung|{hero} bersinar di perusahaan|h|Proyek ini harus sempurna.
talk|gedung|{villain} pura-pura menjadi teman|v|Percayakan saja padaku.
crime|gedung|Dokumen rahasia dicuri|v|Selamat tinggal kariermu.
accuse|gedung|{hero} dituduh membocorkan data|c|Kamu dipecat!
sad|T|Berjalan sendirian di tengah kota|h|Semua kerja kerasku...
help|H|{friend} menemukan salinan bukti|f|Aku simpan semua rekamannya.
confront|gedung|Kebenaran dibuka di ruang rapat|h|Lihat siapa pelakunya!
arrest|gedung|{villain} digiring keluar|v|Ini belum berakhir!
praise|gedung|{hero} diangkat menjadi pemimpin|c|Kami minta maaf, Pak Pimpinan.
ending|gedung|Integritas tidak bisa dibeli|h|Kita mulai lagi, dengan jujur.`},{title:"Anak yang Hilang",vehicle:"helikopter",beats:`establish|M|Pasar penuh sesak||
talk|M|Sekejap saja, anak itu hilang|f|Anakku! Di mana anakku?
help|polisi|{hero} memimpin pencarian|h|Tenang, kami akan menemukannya.
investigate|M|Sandal kecil tertinggal|h|Dia ke arah sana.
drive|hutan|Pencarian dari udara|f|Lihat ke tepi hutan!
investigate|hutan|Menyusuri hutan dengan senter|h|Dik! Di mana kamu?
confront|angker|{villain} ternyata menyembunyikannya|v|Pergi dari sini!
arrest|angker|Penculik dibekuk|c|Jangan bergerak!
help|angker|Anak itu ditemukan selamat|h|Sudah aman sekarang.
celebrate|H|Pelukan haru ibu dan anak|f|Terima kasih banyak!
ending|H|Jaga mereka, karena mereka dunia kita|h|Tetap waspada, ya.`},{title:"Perburuan Harta Karun",vehicle:"kapalBajakLaut",beats:`establish|pantai|Sebuah peta kuno ditemukan||
discover|H|Peta menunjuk pulau misterius|h|Ini peta harta karun!
talk|pelabuhan|Membentuk awak kapal|f|Aku ikut berlayar!
drive|pantai|Layar terkembang|h|Menuju pulau!
crime|pantai|{villain} merebut peta|v|Hartanya milikku!
chase|hutan|Berkejaran di hutan pulau|f|Dia ke arah gua!
investigate|hutan|Teka-teki batu dipecahkan|h|Tiga langkah ke timur.
confront|angker|Duel di reruntuhan|v|Serahkan petinya!
discover|istana|Peti emas terbuka!|f|Luar biasa...
help|sawah|Harta dipakai membangun desa|h|Untuk kita semua.
ending|pantai|Harta sejati adalah kebersamaan|h|Petualangan berikutnya menanti!`},{title:"Perang Demi Perdamaian",job:"Tentara",vehicle:"tank",beats:`establish|hutan|Perbatasan dalam bahaya||
talk|H|Berpamitan pada keluarga|f|Kembalilah dengan selamat.
arrive|pelabuhan|Armada bersiap di dermaga|h|Untuk negeri!
drive|hutan|Tank bergerak maju|c|Maju bersama!
investigate|hutan|Mengintai posisi lawan|h|Mereka menawan warga.
confront|pabrik|Berhadapan dengan {villain}|v|Kalian tak akan menang!
chase|pabrik|Serbuan penyelamatan|h|Lindungi warga!
help|pabrik|Tawanan dibebaskan|h|Ikuti saya, kalian aman.
arrest|pabrik|Pemimpin penyerang menyerah|v|Aku menyerah.
praise|T|Parade kemenangan damai|c|Selamat datang, pahlawan!
ending|H|Perdamaian adalah kemenangan sejati|h|Aku sudah pulang.`},{title:"Hantu Penjaga Warung",job:"Satpam",vehicle:"sepeda",beats:`talk|ruko|Bunyi aneh dari dapur warung|h|Suara apa itu... jangan-jangan hantu!
talk|T|{friend} menitipkan warung teh|f|Bimo, malam ini jaga warung ya!
teach|ruko|Rencana menjaga warung semalam|f|Kalau ada bunyi, jangan panik dulu.
discover|ruko|Gagal 1: lari kesandung kursi|h|Aduh! Kursinya yang nakal!
repair|ruko|Gagal 2: senter jatuh dan mati|h|Yah... senternya jatuh!
confront|ruko|Gagal 3: pintu terkunci, warga membantu|v|Tenang Bimo, kami temani.
investigate|ruko|Memeriksa dapur langkah demi langkah|h|Aku periksa pelan-pelan...
sad|T|{hero} hampir menyerah di depan warung|h|Aku sudah tidak kuat lagi...
teach|ruko|{friend} menulis 3 langkah di papan warung|f|Dengarkan, nyalakan lampu, buka pelan.
celebrate|ruko|Ternyata kucing menjatuhkan panci!|c|Hahaha, hantunya kucing warung!
ending|T|Terima kasih, warga lorong!|h|Terima kasih, warga lorong! Jangan lupa subscribe!`},{title:"Satpam Patroli dan Kunci yang Hilang",job:"Satpam",vehicle:"sepeda",beats:`discover|kota|Gerbang pos roboh sendiri tengah malam|h|Astaga! Gerbangnya roboh sendiri!
talk|kota|{friend} datang membawa teh|f|Dodi, minum teh dulu, jangan panik!
teach|kota|{villain} memberi rencana patroli|v|Patroli semua gerbang, periksa satu-satu!
investigate|kota|Gagal 1: kunci pos hilang|h|Aduh... kuncinya hilang ke mana?
help|kota|Gagal 2: pagar terkunci, warga memberi tangga|c|Pakai tangga ini, Dodi, pelan-pelan!
repair|kota|Gagal 3: senter mati saat patroli|h|Yah... senternya mati lagi!
work|kota|Memperbaiki engsel dan rantai gerbang|h|Engsel kukencangkan, rantai kupasang.
sad|kota|{hero} merasa gagal menjaga kampung|h|Aku gagal menjaga kampung ini...
teach|kota|{villain} menulis 3 langkah di papan pos|v|Periksa, kunci, lalu catat. Ingat ya!
celebrate|kota|Kunci ketemu di kantong jaket sendiri|c|Hahaha! Kuncinya di kantongmu sendiri!
ending|kota|Terima kasih, warga kampung!|h|Terima kasih semuanya! Jangan lupa subscribe!`}];var sp=["Drama Hangat","Thriller Seram"],by=ia.length*na.length*sp.length,vM=ia.map(n=>n.title);function rp(n){let e=Math.max(0,Math.min(by-1,Math.floor(n)-1)),t=e%ia.length,i=Math.floor(e/ia.length),a=ia[t],s=Math.floor(i/na.length),r=na[i%na.length],o=a.job?Ta(a.job):r,l=a.job&&r.name!==a.job?` (bersama ${r.name})`:"";return{number:e+1,plot:t,nuance:s,profession:r,vehicle:a.vehicle,title:`${a.title} \u2014 ${o.name}${l} \xB7 ${sp[s]}`}}var E0=(n,e,t)=>t*na.length*ia.length+e*ia.length+n+1;function mh(n){let e=ia[n.plot].job;return e?Ta(e):n.profession}function op(n,e,t,i){let a=ys(n.number*13+3),s=t??Math.floor(a()*5),r=mh(n),o=n.nuance===1,l=c=>c.replace(/\{hero\}/g,e.hero).replace(/\{friend\}/g,e.friend).replace(/\{villain\}/g,e.villain).replace(/\{job\}/g,r.name);return ia[n.plot].beats.split(`
`).map((c,m)=>{let[f,p,h,g,b]=c.split("|"),x=p==="H"?"rumah":p==="R"?"rumahMewah":p==="M"?"pasar":p==="T"?"kota":p==="W"?r.place:p,y=["talk","teach","study","work","repair","sad","discover","investigate","apologize"],S=["kota","pasar","pantai","sawah","hutan","pelabuhan","bandara","stadion"],M=f!=="establish"&&f!=="drive"&&f!=="arrive"&&y.includes(f)&&!S.includes(x),T=x==="sekolah"&&["study","teach","accuse","sad","help","apologize","praise","confront"].includes(f),v=m<3?0:m<9?2:0;return o&&(v=2),n.plot===25&&(v=2),n.plot===26&&(v=2),x==="angker"&&(v=o?3:2),{action:f,place:{type:x,style:s,mood:v,inside:M||T||x==="kepsek"},caption:l(h),speaker:g||"",line:l(b||""),vehicle:i??ia[n.plot].vehicle}})}var st=.4,xy=new O(0,1,0),_s=(n,e,t,i,a,s,r)=>ee(new Mi(n,e,4,10),t,i,a,s,r);function yy(n,e,t){let i=d(t,.7),a=d("#e6b04a",.5),s=Ea(e*31+3),r=(h=1.25,g=-.5,b=1.05)=>{let x=ee(new Bt(st*b,28,14,0,Math.PI*2,0,h),i,0,0,0,n);return x.rotation.x=g,x},o=(h,g,b,x)=>Q(x,i,h,g,b,n,10),l=(h,g=st*1.1)=>{let b=i.clone();b.side=Ct,ee(new Dt(st*1.05,g,h,24,1,!0,Math.PI*.55,Math.PI*.9),b,0,-h/2+.05,-.02,n)},u=(h=0,g=7,b=.14)=>{for(let x=0;x<g;x++){let y=x/(g-1)-.5;_s(.045,b+h*y*.25,i,y*.56,.27-h*y*.08,Math.cos(y*1.6)*st*.95,n).rotation.set(-.35,0,h*.6)}},c=(h,g,b=1.15)=>{for(let x=0;x<h;x++){let y=s()*b,S=s()*6.28,M=new O(Math.sin(y)*Math.sin(S),Math.cos(y),Math.sin(y)*Math.cos(S)).applyAxisAngle(new O(1,0,0),-.45);ee(new ht(.07,g,6),i,M.x*st*1.04,M.y*st*1.04,M.z*st*1.04,n).quaternion.setFromUnitVectors(xy,M.clone().add(new O(s()-.5,-.3,.3)).normalize())}},m=(h,g,b=st*1.02,x=0)=>{for(let y=0;y<h;y++){let S=1-y/h*1.5,M=Math.sqrt(Math.max(0,1-S*S)),T=y*2.399,v=Math.sin(T)*M,E=Math.cos(T)*M;E>.55&&S<.62||S<x||o(v*b,S*b,E*b,g)}},f=(h,g,b,x)=>{let y=new Ji(h.map(S=>new O(...S)));for(let S=0;S<g;S++){let M=S/(g-1),T=y.getPoint(M);o(T.x,T.y,T.z,b+(x-b)*M)}},p=(h,g,b)=>{for(let x=0;x<9;x++)o(h+(x%2?.03:-.03),-.12-x*(b/9),g,.095-x*.005);o(h,-.14-b,g,.04),Q(.05,a,h,-.09-b,g,n,8)};switch(e){case 0:r(),c(14,.1,.7);break;case 1:r();{let h=o(.13,.33,.17,.2);h.scale.set(1.5,.6,1),h.rotation.z=-.3}break;case 2:r(),[-1,1].forEach(h=>{let g=o(h*.19,.3,.2,.18);g.scale.set(1.1,.65,1),g.rotation.z=-h*.5});break;case 3:r(1.3,-.75,1.07),o(0,.3,-.12,.32).scale.set(1.1,.7,1.15);break;case 4:r(1.15,-.45,1.015);break;case 5:break;case 6:r(),c(60,.24);break;case 7:for(let h=0;h<11;h++){let g=-.6+h*.25,b=ee(new ht(.075,.28,6),i,0,Math.cos(g)*st*1.12,-Math.sin(g)*st*1.12,n);b.rotation.x=-g}r(1,-.4,1.01);break;case 8:r(),m(90,.075);break;case 9:m(150,.14,st*1.28,-.3),r(1.2);break;case 10:r(),o(0,.4,.2,.24).scale.set(1.2,.85,1),o(0,.47,.3,.13);break;case 11:{let h=r(1.2,-.45,1.01);h.material=d(t,1),o(.04,.37,.05,.26).scale.set(1.15,.65,1.3)}break;case 12:r(),u(0,8),l(.35);break;case 13:r(),u(1,7),l(.3);break;case 14:r(1.35),u(0,7,.1),l(.45,st*1.2),[-1,1].forEach(h=>f([[h*.38,.1,.1],[h*.43,-.2,.08],[h*.33,-.34,.14]],5,.11,.08));break;case 15:r(),m(100,.095,st*1.12,-.6),[-1,1].forEach(h=>f([[h*.4,0,.1],[h*.45,-.32,.05]],4,.12,.11));break;case 16:r(1.3),l(.7),[-1,1].forEach(h=>_s(.07,.45,i,h*.4,-.2,.05,n));break;case 17:r(1.3),l(1.15,st*1.2),[-1,1].forEach(h=>_s(.07,.8,i,h*.41,-.35,.02,n));break;case 18:r(1.3),l(.85),[-1,0,1].forEach(h=>f([[h*.36,0,h?-.05:-.42],[h*.47,-.3,h?-.12:-.5],[h*.36,-.55,h?-.05:-.42],[h*.46,-.85,h?-.12:-.5]],13,.13,.08));break;case 19:r(1.3),m(80,.11,st*1.1);for(let h=0;h<70;h++){let g=Math.PI*.45+s()*Math.PI*1.1;o(Math.sin(g)*(.4+s()*.14),-s()*.8,Math.cos(g)*.42,.11)}break;case 20:r(1.3),u(1,6),f([[0,.3,-.36],[0,.42,-.6],[0,.05,-.68],[0,-.45,-.58]],14,.15,.05),Q(.08,a,0,.32,-.4,n,8);break;case 21:r(1.35),u(.6,6),f([[0,-.18,-.38],[0,-.5,-.46],[0,-.85,-.38]],10,.15,.05),Q(.08,a,0,-.17,-.4,n,8);break;case 22:r(1.3),u(-1,6),f([[.36,.2,-.12],[.58,.05,-.05],[.54,-.4,.05],[.45,-.65,.1]],13,.14,.05),Q(.08,a,.4,.19,-.1,n,8);break;case 23:r(1.3),u(0,7),[-1,1].forEach(h=>{f([[h*.38,.12,-.1],[h*.56,-.05,-.08],[h*.52,-.55,-.04]],10,.14,.05),Q(.07,a,h*.41,.1,-.1,n,8)});break;case 24:r(1.3),u(.8,6),p(.28,-.32,.75);break;case 25:r(1.3),u(0,7),p(-.4,-.06,.65),p(.4,-.06,.65);break;case 26:r(),u(.7,6),o(0,.53,-.06,.19);{let h=ee(new qe(.12,.03,8,20),a,0,.42,-.05,n);h.rotation.x=Math.PI/2}break;case 27:r(),u(0,7),[-1,1].forEach(h=>{o(h*.34,.4,-.04,.17),Q(.05,a,h*.3,.3,.06,n,8)});break;case 28:r(1.35),u(-.7,6),o(0,-.22,-.44,.22);break;case 29:r(1.2);for(let h=0;h<30;h++){let g=Math.PI*.4+h/30*Math.PI*1.2,b=Math.sin(g),x=Math.cos(g);Ye([[b*.22,.38,x*.22],[b*.47,.12,x*.47],[b*(.48+s()*.08),-.25-s()*.35,x*.48]],.038,i,n,8)}break;case 30:r(),c(45,.3,1.5),u(1,5,.2);break;case 31:r(1.2),c(16,.18,.8),l(.6,st*.9);break;case 32:r(1.45,-.3,1.12),u(0,9,.1);break;case 33:r(1.35),l(.55,st*1.15),[-1,1].forEach(h=>f([[h*.2,.38,.2],[h*.42,.1,.15],[h*.42,-.35,.05]],8,.1,.08));break;case 34:r(1.2),o(0,.48,-.14,.13),Q(.06,d("#b02020"),0,.43,-.12,n,8);{let h=ee(new ht(.07,.3,8),i,0,.62,-.26,n);h.rotation.x=-.9}break;case 35:r(1.15,-.35,1.06),u(1,9,.09),c(10,.12,.6);break;case 36:r(1.3),u(0,9,.13),l(1),[-1,1].forEach(h=>_(.13,.42,.14,i,h*.39,-.12,.16,n));break;case 37:case 38:case 39:{let h=d(t,.85).clone();h.side=Ct;let g=ee(new Bt(st*1.13,32,20,Math.PI*.5+1,Math.PI*2-2),h,0,.01,-.01,n);ee(new Bt(st*1.14,32,10,0,Math.PI*2,0,.95),h,0,.01,-.01,n).rotation.x=-.12;let b=ee(new qe(st*.88,.075,10,32),h,0,-.03,st*.6,n);b.scale.y=1.08;let x=e===37?.34:e===38?.65:1.05;if(ee(new Dt(st*.82,st*(1.2+x*.45),x,28,1,!0),h,0,-.3-x/2,-.04,n),e===37){let y=ee(new ht(.16,.34,4),h,.05,-.55,.42,n);y.rotation.x=Math.PI-.2}Q(.035,a,0,-.4,st*.92,n,8);break}}}function lp(n,e,t){let i=new J;n.add(i);let a=(o,l=1.14,u=1.25,c=.6)=>{let m=ee(new Bt(st*l,28,12,0,Math.PI*2,0,u),d(o,c),0,.03,0,i);return m.rotation.x=-.2,m},s=(o,l,u,c,m=0,f=l)=>H(f,l,u,d(o,.6),0,c,m,i,28),r=o=>{let l=s(o,.27,.035,.27,.36);l.scale.z=.7,l.rotation.x=.1};switch(e){case"polisi":s("#1c2440",.4,.16,.36,0,.47),s("#1c2440",.47,.06,.47),s("#d8b040",.41,.04,.3),r("#101018"),Q(.05,d("#e8c040",.3,void 0,1,.8),0,.39,.43,i,8);break;case"baret":{let o=s("#8a1a1a",.43,.12,.37);o.rotation.z=.2,Q(.06,d("#e8c040",.3),.18,.4,.34,i,8)}break;case"proyek":a("#f2c01a"),s("#f2c01a",.52,.04,.22),_(.08,.08,.7,d("#f2c01a"),0,.49,-.04,i);break;case"koki":s("#fafaf6",.34,.3,.48),[-.2,0,.2].forEach(o=>Q(.21,d("#fafaf6"),o,.68+(o?0:.06),0,i,14));break;case"perawat":_(.46,.18,.2,d("#fafaf8"),0,.43,.12,i),_(.12,.035,.02,d("#d81e2a"),0,.44,.23,i),_(.035,.12,.02,d("#d81e2a"),0,.44,.23,i);break;case"peci":s("#141216",.35,.24,.42,-.02,.33);break;case"caping":ee(new ht(.85,.36,28),d("#d0a850",.9),0,.5,0,i);break;case"koboi":s("#8a5428",.72,.05,.32),s("#8a5428",.4,.34,.5,0,.3),s("#3d2210",.41,.07,.37);break;case"pemadam":a("#c81e1a",1.17,1.3,.35),s("#c81e1a",.55,.05,.16,-.08),_(.14,.2,.05,d("#f2c01a"),0,.33,.44,i);break;case"pilot":s("#f4f4f0",.4,.14,.38,0,.45),s("#18243c",.41,.07,.3),r("#101018"),_(.2,.05,.02,d("#e8c040",.3),0,.4,.44,i);break;case"astronot":{let o=new yt({color:"#bfe4ff",transparent:!0,opacity:.22,roughness:.05,metalness:.4});ee(new Bt(.6,28,20),o,0,0,.02,i,!1);let l=ee(new qe(.34,.08,10,28),d("#dfe2ea",.4),0,-.47,0,i);l.rotation.x=Math.PI/2;break}case"bisbol":a(t,1.13,1.1),r(t),Q(.035,d("#fff"),0,.49,-.1,i,8);break;case"pelaut":s("#f4f4f0",.36,.17,.43,0,.42),s("#1e2e6a",.37,.05,.34);break;case"toga":a("#17151c",1.1,.9),_(.75,.05,.75,d("#17151c"),0,.48,0,i),Ye([[0,.52,0],[.34,.52,.3],[.38,.2,.33]],.015,d("#f2c01a"),i);break;case"mahkota":{let o=d("#f2c438",.25,"#7a5a00",.3,.8);H(.3,.3,.14,o,0,.44,0,i,20);for(let l=0;l<8;l++){let u=l/8*6.283;ee(new ht(.06,.18,8),o,Math.sin(u)*.27,.59,Math.cos(u)*.27,i),Q(.035,d(l%2?"#d01e3a":"#1e60d0",.2),Math.sin(u)*.31,.45,Math.cos(u)*.31,i,8)}}break;case"balap":a(t,1.2,1.45,.25);{let o=ee(new qe(st*1.17,.05,8,40),d("#e8efe8",.3),0,.17,-.05,i);o.rotation.x=Math.PI/2-.2}break;case"blangkon":a("#4a2a14",1.11,1.15,.9),Q(.12,d("#4a2a14"),0,.02,-.47,i,10);{let o=ee(new qe(st*1.04,.05,8,40),d("#c89838"),0,.25,-.03,i);o.rotation.x=Math.PI/2-.2}break;case"sorban":for(let o=0;o<3;o++){let l=ee(new qe(.33-o*.07,.1,10,28),d("#f4f0e4"),0,.3+o*.1,-.02,i);l.rotation.x=Math.PI/2-.1+o%2*.12}break;case"ninja":a("#111118",1.12,1.35);{let o=ee(new Dt(st*1.04,st*.9,.24,28,1,!0),d("#111118"),0,-.22,0,i);o.material=d("#111118").clone(),o.material.side=Ct}break;case"penyihir":s("#24144a",.68,.04,.32),ee(new ht(.38,.8,24),d("#24144a"),0,.72,-.02,i),s("#f2c01a",.37,.06,.38);break;case"jerami":s("#d9b566",.66,.05,.33),s("#d9b566",.38,.24,.45,0,.32),s("#b0302a",.39,.06,.37);break}}function _y(n){let e=new J,t=d("#b8c0cc",.3,void 0,1,.7),i=d("#8a5a2a"),a=d("#18181c",.5),s=d("#f4f4f0");switch(n){case"stetoskop":{let r=ee(new qe(.07,.014,6,20),a,0,0,0,e);Q(.05,t,0,-.1,0,e,10)}break;case"buku":_(.24,.3,.07,d("#b0302a"),0,0,.05,e),_(.22,.28,.072,s,.02,0,.05,e);break;case"kapur":_(.04,.16,.04,s,0,.04,.03,e);break;case"tongkat":H(.025,.03,.8,a,0,-.15,.03,e);break;case"borgol":[-.07,.07].forEach(r=>ee(new qe(.065,.014,6,20),t,r,-.05,.03,e));break;case"palu":H(.022,.022,.4,i,0,.08,.03,e),_(.2,.09,.09,t,0,.3,.03,e);break;case"kunci":_(.05,.36,.03,t,0,.08,.04,e),ee(new qe(.065,.025,6,16,4.6),t,0,.3,.04,e);break;case"sapu":H(.022,.022,1.3,i,0,-.15,.05,e),ee(new ht(.17,.35,10),d("#c8a040"),0,-.82,.05,e);break;case"spatula":H(.018,.018,.32,i,0,.06,.06,e),_(.13,.15,.015,t,0,.28,.06,e);break;case"kamera":_(.28,.18,.12,a,0,.02,.1,e),H(.065,.065,.1,t,0,.02,.2,e).rotation.x=Math.PI/2;break;case"mikrofon":H(.025,.035,.2,a,0,.06,.05,e),Q(.065,t,0,.2,.05,e,10);break;case"laptop":_(.36,.02,.26,t,0,0,.14,e);{let r=_(.36,.25,.02,a,0,.12,.27,e);r.rotation.x=.2}break;case"gitar":{let r=Q(.2,i,-.2,-.05,.14,e,16);r.scale.z=.35;let o=_(.55,.05,.04,d("#3a2210"),.16,.08,.14,e);o.rotation.z=.35,Q(.06,a,-.2,-.05,.2,e,10).scale.z=.2}break;case"bola":Q(.16,s,0,-.04,.1,e,16);for(let r=0;r<6;r++)Q(.045,a,Math.sin(r*1.05)*.14,-.04+Math.cos(r*1.05)*.14,.14,e,6);break;case"pancing":Ye([[0,-.2,0],[.2,.5,.2],[.5,1,.45]],.015,i,e),H(.004,.004,.9,s,.5,.55,.45,e,4);break;case"cangkul":H(.025,.025,1.1,i,0,0,.05,e),_(.26,.2,.04,t,0,.56,.12,e).rotation.x=.7;break;case"koper":_(.42,.3,.13,d("#4a2a14"),0,-.22,0,e),_(.16,.05,.05,a,0,-.05,0,e);break;case"selang":Ye([[0,0,0],[.05,0,.3],[0,-.5,.2],[-.3,-.7,0]],.04,d("#c8a838"),e),H(.03,.06,.2,t,0,0,.12,e).rotation.x=Math.PI/2;break;case"gunting":[-1,1].forEach(r=>{let o=_(.03,.24,.015,t,0,.08,.05,e);o.rotation.z=r*.3,ee(new qe(.04,.012,6,14),a,r*.05,-.07,.05,e)});break;case"kuas":H(.015,.015,.36,i,0,.08,.05,e),Q(.04,d("#e0302a"),0,.28,.05,e,8).scale.y=1.8;break;case"suntik":H(.035,.035,.2,d("#cfe8ff",.1),0,.04,.05,e),H(.004,.004,.14,t,0,.2,.05,e,4);break;case"nampan":H(.27,.27,.025,t,0,.03,.14,e),[-.1,.1].forEach(r=>{H(.065,.05,.14,d(r<0?"#e8702a":"#7a3a1a",.3),r,.11,.14,e)});break;case"teropong":[-.05,.05].forEach(r=>H(.045,.055,.2,a,r,.03,.1,e).rotation.x=Math.PI/2);break;case"senter":H(.05,.035,.24,a,0,0,.12,e).rotation.x=Math.PI/2,Q(.04,d("#fff6c0",.2,"#ffe870",2),0,0,.25,e,8);break;case"uang":for(let r=0;r<4;r++)_(.22,.012,.12,d(r%2?"#c83a4a":"#3a7ad0"),r*.012,r*.016,.08,e).rotation.y=r*.12;break;case"kantong":Q(.19,d("#8a6a3a",.95),0,-.16,.02,e,14),H(.06,.1,.1,d("#8a6a3a"),0,.02,.02,e);break;case"peta":_(.4,.28,.01,d("#e8d4a0"),0,.05,.12,e),Ye([[-.12,-.02,.13],[0,.1,.13],[.12,.05,.13]],.008,d("#c02020"),e,8);break;case"pedang":_(.06,.75,.02,t,0,.46,.04,e),_(.24,.05,.05,d("#c8a030"),0,.08,.04,e),H(.028,.028,.16,a,0,-.02,.04,e);break;case"tablet":_(.26,.34,.025,a,0,.04,.1,e),_(.22,.29,.027,d("#4ab0f0",.2,"#1a6ac0",.6),0,.04,.1,e);break}return e}function Mr(n){let e=new J,t=new J;e.add(t);let i={},a=d(x0[n.skin%x0.length][1],.62),s=d(n.top,.72),r=d(n.bottom,.78),o=d("#1a120e",.5),l=d("#ffffff",.35,"#666666",.35),u=d("#e8c040",.3,void 0,1,.7),c=n.outfit,m=n.gender==="wanita",f=c==="dress"||c==="gamis"||m&&c==="seragam",p=c==="olahraga",h=[],g=[-1,1].map($=>{let ve=new J;ve.position.set($*.14,1,0),t.add(ve),_s(.1,.32,c==="gamis"?d(n.bottom):r,0,-.23,0,ve);let Ve=new J;Ve.position.y=-.46,ve.add(Ve),h.push(Ve),_s(.085,.3,p?a:r,0,-.2,0,Ve);let He=c==="zirah"||c==="astronot"||n.hat==="pemadam";return Q(.12,d(c==="astronot"?"#c8ccd6":c==="olahraga"?"#f4f4f0":"#221814",.4),0,-.45,.06,Ve,14).scale.set(.95,He?.95:.65,1.45),ve}),b=($,ve,Ve=t)=>{let He=ee(new Da($.map(([tt,gt])=>new xe(tt,gt)),24),ve,0,0,0,Ve);return He.scale.z=.74,He},x=m?.9:1;b([[0,.93],[.27*x,.95],[.27*x,1.1],[.24*x,1.24],[.31*x,1.46],[.32*x,1.6],[.22,1.7],[.09,1.74],[0,1.74]],s),H(.265*x,.27*x,.14,r,0,1,0,t,24).scale.z=.76,H(.095,.1,.14,a,0,1.76,0,t,12);let y=($,ve,Ve,He,tt=0,gt=.235)=>_($,ve,.025,Ve,tt,He,gt,t),S=($,ve=0)=>{for(let Ve=0;Ve<4;Ve++)Q(.022,$,ve,1.56-Ve*.13,.245-(Ve>1?.035:0),t,8)},M=($,ve)=>{let Ve=ee(new Dt(.26,ve,1.12-$,28,1,!0),(c==="gamis"||c==="jubah"?s:r).clone(),0,(1.12+$)/2,0,t);Ve.material.side=Ct,Ve.scale.z=.82};if(c==="dress"?M(.45,.52):c==="gamis"?M(.12,.46):f&&M(.55,.36),c==="kemeja"||c==="seragam")[-1,1].forEach($=>{y(.13,.07,l,1.66,$*.08,.215).rotation.set(-.35,0,-$*.5)}),S(c==="seragam"?u:l),H(.275*x,.275*x,.06,o,0,1.06,0,t,24).scale.z=.78,c==="seragam"&&([-1,1].forEach($=>{_(.2,.04,.14,d(n.bottom),$*.25,1.69,0,t),y(.12,.1,d(n.top,.9),1.44,$*.15,.24)}),Q(.035,u,-.15,1.52,.26,t,8),n.gender==="anak"&&y(.07,.22,r,1.52,0,.255));else if(c==="jas")y(.17,.4,l,1.51,0,.228),y(.06,.32,d("#a81e2a"),1.47,0,.247),[-1,1].forEach($=>y(.08,.4,d(n.top,.5),1.49,$*.11,.25).rotation.z=-$*.22),S(o,0);else if(c==="kaos"){let $=ee(new qe(.1,.025,8,24),d(n.bottom),0,1.73,0,t);$.rotation.x=Math.PI/2}else if(c==="jubah")M(.35,.44),y(.14,.62,l,1.4,0,.228),[-1,1].forEach($=>y(.1,.75,s,1.32,$*.14,.245));else if(c==="overall")y(.32,.3,r,1.3,0,.235),[-1,1].forEach($=>y(.06,.34,r,1.57,$*.13,.23).rotation.x=-.2),S(u);else if(c==="rompi"){let $=d(n.top,.6,n.top,.12);[-1,1].forEach(ve=>y(.17,.52,$,1.38,ve*.16,.245)),y(.52,.05,d("#e8efe8",.3,"#aaaaaa",.6),1.3,0,.262),y(.12,.5,l,1.42,0,.228)}else if(c==="apron")y(.34,.34,l,1.34,0,.245),_(.46,.55,.03,l,0,.9,.27,t),y(.5,.05,d(n.bottom),1.17,0,.27);else if(c==="zirah"){let $=d(n.top,.25,void 0,1,.75);b([[.29,1.08],[.34,1.42],[.35,1.6],[.2,1.71]],$).scale.z=.8,[-1,1].forEach(ve=>Q(.15,$,ve*.36,1.64,0,t,14)),Q(.07,u,0,1.45,.29,t,10),_(.4,.4,.04,r,0,.86,.22,t)}else c==="astronot"?(b([[0,.92],[.33,.98],[.33,1.2],[.38,1.5],[.33,1.68],[.1,1.76]],s),y(.28,.2,d("#8a909c",.4),1.4,0,.29),["#e0302a","#30c060","#3080e0"].forEach(($,ve)=>Q(.025,d($,.3,$,.8),-.07+ve*.07,1.4,.31,t,8)),_(.46,.6,.24,d("#c8ccd6"),0,1.42,-.32,t)):c==="olahraga"&&(y(.2,.2,l,1.44,0,.245),y(.1,.12,s,1.44,0,.258),[-1,1].forEach($=>_(.03,.55,.05,l,$*.3*x,1.34,.02,t)));let T=[],v=["jas","jubah","gamis","astronot","seragam","overall","zirah"].includes(c)||n.hairStyle>=37,E=c==="rompi"||c==="apron"?d(n.bottom,.8):s,w=[-1,1].map($=>{let ve=new J;ve.position.set($*.37*x,1.6,0),t.add(ve),_s(.085,.22,E,$*.02,-.17,0,ve);let Ve=new J;return Ve.position.set($*.03,-.34,0),ve.add(Ve),T.push(Ve),_s(.07,.22,v?E:a,0,-.15,0,Ve),Q(.085,c==="astronot"?d("#c8ccd6"):a,0,-.36,0,Ve,12),ve});if(n.tool!=="none"){let $=_y(n.tool);$.position.set(0,-.38,.04),T[1].add($),i.tool=$,T[1].rotation.x=-.7}let C=new J;C.position.y=2.12,t.add(C),Q(st,a,0,0,0,C,36),[-1,1].forEach($=>Q(.08,a,$*(st-.01),-.03,0,C,12).scale.set(.6,1,.8)),Q(.045,a,0,-.06,st+.005,C,10),[-1,1].forEach($=>{Q(.055,d("#e88a80",.9),$*.22,-.11,st*.86,C,8).scale.set(1,.6,.3)});let R={},I=$=>{let ve=new J;return C.add(ve),R[$]=ve,ve},N=d(["#3a1e10","#1a1210","#2a4a2a","#1a2a5a"][n.skin%4],.25),D=($,ve,Ve=.013,He=o)=>Ye(ve,Ve,He,$,10),V=($,ve=1)=>{[-1,1].forEach(Ve=>{Q(.085*ve,l,Ve*.14,.04,st-.035,$,16).scale.set(1,1.15,.5),Q(.048,N,Ve*.135,.035,st+.004,$,12).scale.z=.4,Q(.016,l,Ve*.118,.058,st+.022,$,6),m&&D($,[[Ve*.07,.13,st],[Ve*.16,.145,st-.01],[Ve*.24,.11,st-.06]],.012)})},K=($,ve,Ve)=>[-1,1].forEach(He=>D($,[[He*.06,ve,st-.01],[He*.23,Ve,st-.05]],.016)),B=d(m?"#c23a4a":"#7a3228",.5),G=$=>D($,[[-.08,-.165,st-.025],[0,-.2,st-.022],[.08,-.165,st-.025]],.016,B),ne=($,ve,Ve)=>{Q(.072,d("#4a0f0c"),0,-.19,st-.04,$,14).scale.set(ve,Ve,.45)};V(I("normal")),K(R.normal,.19,.185),G(R.normal),V(I("talk")),K(R.talk,.2,.19),ne(R.talk,1,.7),V(I("wow"),1.15),K(R.wow,.25,.22),ne(R.wow,.75,1.1);let Z=I("happy");[-1,1].forEach($=>D(Z,[[$*.07,.02,st],[$*.14,.08,st+.005],[$*.21,.02,st-.025]],.018)),K(Z,.19,.18),ne(Z,1.3,.75);let se=I("squint");[-1,1].forEach($=>D(se,[[$*.22,.09,st-.03],[$*.08,.03,st+.008],[$*.22,-.02,st-.03]],.018)),K(se,.19,.14),G(se),V(I("angry")),K(R.angry,.11,.21),D(R.angry,[[-.08,-.2,st-.03],[0,-.17,st-.015],[.08,-.2,st-.03]],.016,B);let Ee=b0[n.hairColor%b0.length][1],Le=new J;if(C.add(Le),!["astronot","ninja"].includes(n.hat)){let $=[6,7,9,10,26,27,34];yy(Le,n.hat!=="none"&&$.includes(n.hairStyle)?0:n.hairStyle,Ee)}if(n.hat!=="none"&&n.hairStyle<37&&lp(C,n.hat,n.top),n.hat!=="none"&&n.hairStyle>=37&&["polisi","perawat","proyek","bisbol","toga","pilot"].includes(n.hat)){let $=new J;$.position.y=.06,C.add($),lp($,n.hat,n.top)}let le=($,ve)=>{let Ve=new J;return ve.add(Ve),i[$]=Ve,Ve},Pe=le("glasses",C);[-1,1].forEach($=>ee(new qe(.1,.014,8,24),o,$*.14,.04,st+.035,Pe)),_(.08,.015,.015,o,0,.05,st+.04,Pe);let Oe=le("mustache",C);[-1,1].forEach($=>Ye([[0,-.11,st+.01],[$*.1,-.14,st],[$*.2,-.11,st-.05]],.03,d(Ee),Oe)),Pe.visible=n.glasses,Oe.visible=n.mustache,["goggB","hat","scarf","bare","jacket","gogg","goggH"].forEach($=>le($,$==="goggH"?C:t));let Ze=$=>{Object.keys(R).forEach(ve=>R[ve].visible=ve===$)};return Ze("normal"),n.gender==="anak"&&C.scale.setScalar(1.12),{root:e,body:t,head:C,arms:w,legs:g,elbows:T,knees:h,parts:i,face:Ze,look:n}}var pi=(n,e=0,t=0,i=0,a=0)=>{let s=new J;return s.position.set(e,t,i),s.rotation.y=a,n.add(s),s};function Va(n,e,t,i,a,s,r,o="#fff",l="#1c2a4a"){let u=_r(e,t,i,o,l,`bold ${Math.round(Math.min(110,512*i/t*.6))}px Arial, sans-serif`);return u.position.set(a,s,r),u.userData.keep=!0,n.add(u),u}var T0=()=>d("#a8713a",.7),vi=()=>d("#5c3a20",.7),Vn=()=>d("#9aa4b4",.35,void 0,1,.7),vr=()=>d("#1a1a20",.6),S0=()=>d("#f4f2ec",.8),Go=()=>d("#e0b848",.3,void 0,1,.8);function en(n,e,t,i=1.6,a=.8,s=.95,r=T0(),o=0){let l=pi(n,e,0,t,o);return _(i,.09,a,r,0,s,0,l),[-1,1].forEach(u=>[-1,1].forEach(c=>_(.08,s,.08,vi(),u*(i/2-.08),s/2,c*(a/2-.08),l))),l}function tn(n,e,t,i=0,a="#7a4a24"){let s=pi(n,e,0,t,i),r=d(a,.7);return _(.55,.08,.52,r,0,.55,0,s),_(.55,.62,.08,r,0,.95,-.24,s),[-1,1].forEach(o=>[-1,1].forEach(l=>_(.06,.53,.06,vi(),o*.22,.27,l*.2,s))),s}function Wa(n,e,t,i,a=0,s=2.6){let r=pi(n,e,0,t,a),o=d(i,.85);_(s,.42,.9,o,0,.36,0,r),_(s,.75,.25,o,0,.88,-.35,r),[-1,1].forEach(l=>_(.25,.68,.9,o,l*s/2,.55,0,r));for(let l=0;l<3;l++)_(.55,.4,.14,Go(),-s/3+l*s/3,.82,-.18,r).rotation.x=-.15}function Ms(n,e,t,i,a=0){let s=pi(n,e,0,t,a);_(1.6,.45,2.6,vi(),0,.25,0,s),_(1.5,.22,2.5,S0(),0,.57,0,s),_(1.54,.12,1.6,d(i),0,.68,.45,s),_(1,.18,.45,S0(),0,.76,-.95,s),_(1.7,1.1,.12,vi(),0,.8,-1.35,s)}function Zn(n,e,t,i=2,a=4,s=0,r=["#c0392b","#2980b9","#27ae60","#f39c12","#8e44ad"]){let o=pi(n,e,0,t,s);_(i,a*.62,.08,vi(),0,a*.31,-.22,o),[-1,1].forEach(l=>_(.08,a*.62,.45,vi(),l*i/2,a*.31,0,o));for(let l=0;l<a;l++){_(i,.05,.45,T0(),0,l*.62+.08,0,o);let u=-i/2+.16,c=l*3;for(;u<i/2-.12;){let m=.24+c*7%5*.045;_(.13,m,.22,d(r[c%r.length]),u,l*.62+.11+m/2,0,o),u+=.18,c++}}}function Xa(n,e,t,i,a,s,r=0){let o=pi(n,e,0,t,r);_(i,1.05,.7,d(a),0,.53,0,o),_(i+.15,.09,.85,T0(),0,1.1,0,o),s&&Va(o,s,Math.min(i*.8,2.4),.4,0,.6,.37)}function sa(n,e,t,i,a=0){let s=pi(n,e,t,i,a);_(.62,.4,.04,vr(),0,.34,0,s),_(.56,.34,.045,d("#3aa0e8",.3,"#1a60b0",.7),0,.34,0,s),H(.03,.03,.14,Vn(),0,.08,0,s),_(.24,.03,.18,Vn(),0,.02,0,s),_(.5,.025,.18,vr(),0,.02,.32,s)}function w0(n,e,t,i,a,s=!1){_(5.2,2,.08,vi(),e,t,i,n);let r=un(1024,384,(l,u,c)=>{l.fillStyle=s?"#f4f6f8":"#1f4a36",l.fillRect(0,0,u,c),l.fillStyle=s?"#1a3a8a":"#eef4ea",l.textAlign="center",l.font="bold 76px 'Comic Sans MS', cursive",l.fillText(a,u/2,100,u-40),l.font="56px 'Comic Sans MS', cursive",l.fillText("7 \xD7 8 = 56     12 + 29 = 41",u/2,210),l.fillText("Jujur \u2022 Disiplin \u2022 Berani Bermimpi",u/2,310,u-60)}),o=ee(new at(5,1.82),new yt({map:r,roughness:.9}),e,t,i+.05,n,!1);o.userData.keep=!0}function kn(n,e,t,i=1){H(.22*i,.16*i,.4*i,d("#b05a30"),e,.2*i,t,n,10);for(let a=0;a<7;a++)Q(.19*i,d(a%2?"#2e7a3a":"#3f9a48",.9),e+Math.sin(a*2.4)*.16*i,(.6+a%3*.17)*i,t+Math.cos(a*2.4)*.16*i,n,8)}function zo(n,e,t,i=1,a="#2f8a45"){H(.14*i,.22*i,1.5*i,d("#5a3a22"),e,.75*i,t,n,8),[[0,2.1,0,.85],[-.55,1.8,.1,.55],[.55,1.85,-.1,.6],[0,2.7,0,.55]].forEach(([s,r,o,l])=>Q(l*i,d(a,.95),e+s*i,r*i,t+o*i,n,10))}function A0(n,e,t,i=1){let a=d("#2a2026",1);Ye([[e,0,t],[e+.1*i,1.4*i,t],[e-.1*i,2.8*i,t]],.12*i,a,n),Ye([[e,1.5*i,t],[e+.8*i,2.2*i,t],[e+1*i,2.9*i,t+.1]],.05*i,a,n),Ye([[e,2*i,t],[e-.7*i,2.5*i,t],[e-1.2*i,2.5*i,t+.1]],.04*i,a,n)}function Vo(n,e,t,i=1){Ye([[e,0,t],[e+.25*i,1.6*i,t],[e+.1*i,3.2*i,t]],.13*i,d("#8a6a40"),n);for(let a=0;a<7;a++){let s=a/7*6.283;Ye([[e+.1*i,3.2*i,t],[e+(.1+Math.cos(s)*.8)*i,3.45*i,t+Math.sin(s)*.8*i],[e+(.1+Math.cos(s)*1.5)*i,2.8*i,t+Math.sin(s)*1.5*i]],.09*i,d("#2e8a3a"),n)}[-.15,.2].forEach(a=>Q(.14*i,d("#6a4a20"),e+a*i,3.05*i,t+.1,n,8))}function up(n,e,t,i,a=!1){if(H(.06,.09,3.6,a?vr():Vn(),e,1.8,t,n,8),Q(.18,d("#fff4c8",.3,"#ffdc80",i?2.2:.2),e,3.72,t,n,12),a&&ee(new ht(.28,.22,6),vr(),e,3.98,t,n),i){let s=bn("#ffd880",2.2,.55);s.position.set(e,3.72,t),n.add(s)}}function R0(n,e,t,i,a){H(.04,.04,2.4,Vn(),e,1.2,t,n,8);for(let s=0;s<8;s++){let r=d(s%2?i:a,.7).clone();r.side=Ct,ee(new ht(1.15,.45,3,1,!0,s*Math.PI/4,Math.PI/4),r,e,2.45,t,n)}}function cp(n,e,t,i,a){let s=ee(new qe(a,a*.16,8,24),vr(),e,t,i,n);H(a*.18,a*.18,.1,Vn(),e,t,i,n,10).rotation.x=Math.PI/2;for(let r=0;r<4;r++)_(a*1.8,.02,.02,Vn(),e,t,i,n).rotation.z=r*Math.PI/4}function hp(n,e,t,i,a=0){let s=pi(n,e,0,t,a),r=i==="es"?"#2a9ad8":i==="bakso"?"#c8332a":"#2e8a52";_(2,.65,.9,d(r),0,.85,0,s),_(2.15,.08,1,T0(),0,1.21,0,s),Va(s,i==="es"?"ES SEGAR":i==="bakso"?"BAKSO URAT":"JAJANAN",1.6,.38,0,.86,.46,"#fff8d8",r),cp(s,-.65,.4,.5,.36),cp(s,.65,.4,.5,.36),[-.95,.95].forEach(o=>_(.06,1.3,.06,vi(),o,1.9,-.35,s)),_(2.3,.1,1.1,d(i==="es"?"#f4f8ff":"#f2c82a"),0,2.58,-.1,s);for(let o=0;o<9;o++)_(.22,.2,.05,d(o%2?r:"#f8f4e8"),-.96+o*.24,2.45,.46,s);if(Ye([[-1.05,1,-.2],[-1.45,1.15,-.2],[-1.45,1.15,.2],[-1.05,1,.2]],.035,Vn(),s),i==="es")["#ff5a8a","#ffb020","#4ad060","#9a50e0"].forEach((o,l)=>{H(.13,.13,.4,d(o,.15,o,.25),-.7+l*.34,1.46,-.15,s),H(.14,.14,.05,Vn(),-.7+l*.34,1.68,-.15,s),H(.07,.05,.18,d(o,.2),-.7+l*.34,1.34,.25,s)}),_(.45,.25,.4,d("#cfeeff",.1),.72,1.38,0,s);else if(i==="bakso"){[-.55,.15].forEach(o=>{H(.29,.27,.4,Vn(),o,1.45,-.1,s,20),H(.27,.27,.02,d("#c89040",.2),o,1.655,-.1,s,20);for(let l=0;l<6;l++)Q(.07,d("#9a7a66",.8),o+Math.sin(l*1.05)*.15,1.66,-.1+Math.cos(l*1.05)*.15,s,8)});for(let o=0;o<4;o++)H(.13,.08,.1,S0(),.55+o%2*.26,1.3+Math.floor(o/2)*.1,.1,s)}else for(let o=0;o<10;o++)Q(.11,d(["#e8a02a","#c85a2a","#e8d060"][o%3]),-.8+o*.18,1.36,o%2*.2-.1,s,8);return s}function P0(n,e,t,i,a=!0){let s=ee(new qe(.34,.13,10,24),vr(),e,t,i,n);a&&(s.rotation.x=Math.PI/2)}function k0(n,e,t,i){_(3.4,1.7,.06,d("#c89048"),e,t,i,n);for(let a=0;a<9;a++){let s=e-1.45+a*.36;_(.06,.55,.04,Vn(),s,t+.25,i+.06,n),ee(new qe(.08,.03,6,14,4.6),Vn(),s,t+.56,i+.06,n),_(.08,.3,.05,d(a%2?"#d02a2a":"#2a2a30"),s,t-.42,i+.06,n),_(.2,.09,.07,Vn(),s,t-.24,i+.06,n)}}function Wo(n,e,t,i=1){let a=pi(n,e,0,t);a.scale.setScalar(i),_(1.6,1.3,1,d("#3a7a8a",.5),0,.65,0,a),H(.35,.35,.8,Vn(),-.3,1.7,0,a),H(.1,.1,1.4,Vn(),.5,1.9,0,a);for(let r=0;r<4;r++)Q(.06,d(["#e03030","#30d060","#f0c020","#3080f0"][r],.3,["#e03030","#30d060","#f0c020","#3080f0"][r],1),-.5+r*.22,1.05,.52,a,8);let s=ee(new qe(.25,.09,6,10),d("#f0b020",.4),.45,.6,.53,a)}function mi(n,e,t,i,a=.7,s="#b07a3a"){_(a,a,a,d(s),e,t+a/2,i,n),_(a*1.04,.07,a*1.04,vi(),e,t+a*.82,i,n),_(a*1.04,.07,a*1.04,vi(),e,t+a*.18,i,n)}function Xo(n,e,t,i,a,s=0){let r=pi(n,e,t,i,s);_(3.2,1.35,1.35,d(a,.6),0,.68,0,r);for(let o=0;o<12;o++)_(.07,1.25,1.4,d(a,.4),-1.45+o*.26,.68,0,r)}function gh(n,e,t,i){en(n,e,t,1.7,.9,.8),_(1.6,.14,.8,vi(),e,.9,t,n);for(let a=0;a<28;a++)Q(.11,d(i,.6),e-.66+a%7*.22,1.02+(a>20?.14:0),t-.27+Math.floor(a%21/7)*.26,n,8)}function bh(n,e,t,i,a=3.4){for(let s=0;s<=i/.28;s++)H(.035,.035,a,Vn(),e-i/2+s*.28,a/2,t,n,6);[.15,a*.55,a-.1].forEach(s=>_(i,.1,.1,Vn(),e,s,t,n))}function xh(n,e,t,i){H(.02,.02,.9,Go(),e,t+.5,i,n,4);let a=ee(new qe(.6,.035,8,32),Go(),e,t,i,n);a.rotation.x=Math.PI/2;for(let r=0;r<10;r++){let o=r/10*6.283;H(.025,.025,.16,S0(),e+Math.cos(o)*.6,t+.1,i+Math.sin(o)*.6,n,6),Q(.05,d("#fff0b0",.2,"#ffd060",2),e+Math.cos(o)*.6,t+.23,i+Math.sin(o)*.6,n,6),Q(.04,d("#dff0ff",.05,"#90b0e0",.5),e+Math.cos(o)*.45,t-.2,i+Math.sin(o)*.45,n,6)}let s=bn("#ffd080",3,.35);s.position.set(e,t,i),n.add(s)}function Er(n,e,t,i,a=1,s=0){let r=[];for(let l=0;l<=5;l++){let u=l/5*(Math.PI/2);r.push(new O(0,0,0),new O(Math.cos(u)*a,-Math.sin(u)*a,0))}for(let l=.25;l<=1;l+=.25)for(let u=0;u<5;u++){let c=u/5*(Math.PI/2),m=(u+1)/5*(Math.PI/2);r.push(new O(Math.cos(c)*a*l,-Math.sin(c)*a*l,0),new O(Math.cos(m)*a*l,-Math.sin(m)*a*l,0))}let o=new ro(new cn().setFromPoints(r),new ur({color:"#d8d8e8",transparent:!0,opacity:.55}));o.position.set(e,t,i),o.rotation.y=s,n.add(o)}function Ko(n,e,t,i){H(.12,.14,.1,vi(),e,t+.05,i,n),H(.025,.025,.14,Go(),e,t+.17,i,n),H(.15,.05,.22,Go(),e,t+.34,i,n)}var My=[["kapalPesiar","Kapal Pesiar","\u{1F6F3}\uFE0F","air"],["kapalFerry","Kapal Ferry Penumpang","\u26F4\uFE0F","air"],["kapalPerang","Kapal Perang","\u{1F6A2}","air"],["perahu","Perahu Nelayan","\u26F5","air"],["speedboat","Speedboat","\u{1F6A4}","air"],["kapalBajakLaut","Kapal Layar Bajak Laut","\u{1F3F4}\u200D\u2620\uFE0F","air"],["pesawat","Pesawat Penumpang","\u2708\uFE0F","udara"],["jetTempur","Jet Tempur","\u{1F6E9}\uFE0F","udara"],["helikopter","Helikopter","\u{1F681}","udara"],["balonUdara","Balon Udara","\u{1F388}","udara"],["mobil","Mobil Sedan","\u{1F697}","darat"],["mobilMewah","Mobil Sport Mewah","\u{1F3CE}\uFE0F","darat"],["mobilPolisi","Mobil Polisi","\u{1F693}","darat"],["ambulans","Ambulans","\u{1F691}","darat"],["pemadam","Mobil Pemadam","\u{1F692}","darat"],["bus","Bus","\u{1F68C}","darat"],["truk","Truk","\u{1F69A}","darat"],["tank","Tank","\u{1FA96}","darat"],["motor","Motor","\u{1F3CD}\uFE0F","darat"],["sepeda","Sepeda","\u{1F6B2}","darat"],["becak","Becak","\u{1F6FA}","darat"],["kereta","Kereta Api","\u{1F686}","darat"]],yh=n=>{let e=My.find(t=>t[0]===n);return{kind:e[0],name:e[1],icon:e[2],medium:e[3]}};var wa=new yt({color:"#a8d8ff",transparent:!0,opacity:.22,roughness:.05,metalness:.3,depthWrite:!1}),dn=Math.PI/2,mt=(n,e,t,i=.62,a=!0,s=dn-.5)=>({p:[n,e,t],ry:s,s:i,sit:a});function gi(n,e,t,i,a=0){let s=new Yn(n.map(([o,l])=>new xe(o,l))),r=new Li(s,{depth:e,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return r.translate(0,0,-e/2),ee(r,t,0,0,a,i)}function ra(n,e,t,i,a,s,r="#fff"){let o=_r(e,t,t*.16,r,null,"bold 62px Arial, sans-serif");o.position.set(i,a,s),n.add(o)}function ni(n,e){let t=new J,i=[],a=[],s=[],r=[],o=[],l=5,u=d("#1c1c22",.6),c=d("#a8b2c0",.3,void 0,1,.7),m=d("#f2f4f6",.45),f=M=>d(e??M,.3,void 0,1,.25),p=d("#8a5a2e",.75),h=d("#5a3418",.75),g=(M,T,v,E=!1)=>{let w=new J;if(w.position.set(M,v,T),t.add(w),E){ee(new qe(v*.92,v*.08,8,30),u,0,0,0,w);for(let C=0;C<6;C++)_(v*1.75,.018,.018,c,0,0,0,w).rotation.z=C*Math.PI/6}else H(v,v,.3,u,0,0,0,w,22).rotation.x=dn,H(v*.5,v*.5,.33,c,0,0,0,w,12).rotation.x=dn,_(v*.9,v*.14,.35,u,0,0,0,w);i.push(w)},b=(M,T,v)=>{let E=Q(.14,d(v,.2,v,1.6),M,T,0,t,10);r.push(E)},x=(M,T,v,E)=>{_(T-M,.05,.05,c,(M+T)/2,v+.45,E,t);for(let w=M;w<=T+.01;w+=.7)_(.04,.45,.04,c,w,v+.22,E,t)},y=(M,T={})=>{let v=f(M);gi([[-2.2,.45],[2.2,.45],[2.3,.85],[1.9,1.08],[1,1.22],[-1.6,1.22],[-2.2,1.05]],1.7,v,t);let E=T.sporty?1.85:2.05;gi([[-1.25,E],[.45,E],[.45,E+.06],[-1.25,E+.06]],1.6,v,t),[-.82,.82].forEach(w=>{Ye([[-1.55,1.2,w],[-1.25,E,w]],.055,v,t,2),Ye([[1.05,1.2,w],[.45,E,w]],.055,v,t,2),Ye([[-.35,1.2,w],[-.35,E,w]],.045,v,t,2);let C=new Yn([[-1.55,1.22],[1.02,1.22],[.45,E],[-1.25,E]].map(([R,I])=>new xe(R,I)));ee(new dr(C),wa,0,0,w,t,!1)}),T.stripe&&[-.95,.95].forEach(w=>_(4.1,.16,.03,d(T.stripe),0,.82,w,t)),T.text&&ra(t,T.text,1.9,0,.82,.985,"#ffffff"),_(.08,.16,1.3,d("#fff6c0",.2,"#fff0a0",1.2),2.3,.82,0,t),_(.08,.14,1.3,d("#e02020",.3,"#a00000",.8),-2.28,.9,0,t),[-1.45,1.45].forEach(w=>[-.9,.9].forEach(C=>g(w,C,T.sporty?.47:.45))),T.lights?.forEach((w,C)=>b(-.65+C*.5,E+.2,w)),o=[mt(.05,.18,.3,.63),mt(-.95,.18,.3,.63),mt(.05,.18,-.35,.63),mt(-.95,.18,-.35,.63)],l=4.8},S=(M,T,v)=>{gi([[-v/2,1.5],[v/2+1.1,1.5],[v/2-.3,-.15],[-v/2+.3,-.15]],2.6,f(M),t),_(v,.12,2.75,T,.1,1.56,0,t),_(v+.1,.2,2.84,d("#c02a2a"),0,.15,0,t),l=v+2};switch(n){case"mobil":y("#d8342a");break;case"mobilMewah":y("#141418",{sporty:!0,stripe:"#e0b848"});break;case"mobilPolisi":y("#f4f4f4",{lights:["#ff2020","#2040ff"],text:"POLISI",stripe:"#1a2a7a"});break;case"ambulans":y("#f6f6f6",{lights:["#ff2020","#ff2020"],text:"AMBULANS",stripe:"#e02a2a"}),_(.1,.45,.04,d("#e02a2a"),-1.8,1,.95,t),_(.45,.1,.04,d("#e02a2a"),-1.8,1,.95,t);break;case"pemadam":{let M=f("#c81e18");_(3.4,1.2,1.8,M,-.9,1.15,0,t),_(1.6,.7,1.8,M,1.75,.9,0,t),_(1.55,.08,1.8,M,1.7,2.35,0,t),[1,2.45].forEach(T=>[-.85,.85].forEach(v=>_(.09,1.1,.09,M,T,1.8,v,t))),_(1.4,1.05,.03,wa,1.72,1.8,.88,t),[-.35,.35].forEach(T=>_(4,.08,.08,c,-.5,2,T,t));for(let T=0;T<12;T++)_(.06,.06,.75,c,-2.3+T*.33,2,0,t);ra(t,"PEMADAM KEBAKARAN",2.8,-.9,1.2,.93),[-1.9,-.9,1.8].forEach(T=>[-.95,.95].forEach(v=>g(T,v,.5))),b(1.5,2.55,"#ff2020"),b(2,2.55,"#ffb020"),o=[mt(1.75,.55,.3),mt(1.3,.55,-.3),mt(-1.6,1.75,0,.62,!1),mt(-.4,1.75,0,.62,!1)],l=5.5;break}case"bus":{let M=f("#f0a81e");_(6.4,1,2,M,0,.95,0,t),_(6.4,.3,2,M,0,2.65,0,t);for(let T=-3.15;T<=3.2;T+=1.05)[-.97,.97].forEach(v=>_(.12,1.1,.08,M,T,1.97,v,t));[-.99,.99].forEach(T=>_(6.3,1.05,.02,wa,0,1.97,T,t)),ra(t,"BUS NUSANTARA",2.6,0,1,1.02,"#3a2000"),[-2.1,2.1].forEach(T=>[-1,1].forEach(v=>g(T,v,.5))),o=[2.6,.5,-.55,-1.6,1.55,-2.65].map(T=>mt(T,.6,.35)),l=6.8;break}case"truk":{let M=f("#2a7ac8");_(1.5,.75,1.9,M,2.1,.95,0,t),_(1.5,.1,1.9,M,2.1,2.35,0,t),[1.4,2.8].forEach(T=>[-.9,.9].forEach(v=>_(.1,1.1,.1,M,T,1.8,v,t))),_(1.4,1,.03,wa,2.1,1.8,.93,t),_(4,.2,2,u,-.8,.75,0,t),[-.95,.95].forEach(T=>_(4,.55,.1,M,-.8,1.1,T,t)),_(.1,.55,2,M,-2.75,1.1,0,t),[-2.2,-1.5,-.6].forEach((T,v)=>_(.6,.6,.8,d("#b07a3a"),T,1.15,v%2?-.3:.2,t)),[-1.9,-.7,2.1].forEach(T=>[-.95,.95].forEach(v=>g(T,v,.5))),o=[mt(2.2,.55,.3),mt(1.8,.55,-.3),mt(.5,.85,.2,.65,!1)],l=6.2;break}case"tank":{let M=f("#5a6a34"),T=d("#3a4424",.8);gi([[-2.4,.55],[2,.55],[2.6,.95],[1.8,1.35],[-2.4,1.35]],2.2,M,t),[-1.2,1.2].forEach(v=>{gi([[-2.5,.08],[2.3,.08],[2.75,.55],[2.35,.98],[-2.55,.98],[-2.8,.55]],.42,T,t,v);for(let E=-2.1;E<=2.2;E+=.72)g(E,v*1.2,.34)}),H(.95,1.15,.65,M,-.3,1.68,0,t,24),H(.13,.15,2.9,T,1.95,1.72,0,t,14).rotation.z=dn,H(.2,.2,.35,T,3.3,1.72,0,t,14).rotation.z=dn,H(.45,.45,.15,T,-.6,2.06,0,t,20),Ye([[-1.1,2,-.5],[-1.5,3.4,-.5]],.015,u,t,2),Q(.3,d("#f4f4f4"),0,1,1.42,t,12).scale.z=.05,o=[mt(-.6,.85,0,.65,!1),mt(1.45,.35,.2,.6,!1)],l=6.4;break}case"motor":{let M=f("#1e50d0");g(-.85,0,.45),g(.95,0,.45),gi([[-.95,.7],[.25,.55],[.75,.75],[.62,1.1],[.15,1.12],[-.1,.95],[-1.05,.98]],.34,M,t),_(.85,.12,.34,u,-.55,1.05,0,t),Ye([[.95,.45,0],[.68,1.35,0]],.06,c,t,2),Ye([[.62,1.38,-.45],[.68,1.33,0],[.62,1.38,.45]],.035,u,t,4),Q(.15,d("#fff6c0",.2,"#fff0a0",1),.82,1.18,0,t,10),Ye([[.1,.42,.2],[-1.15,.45,.25]],.07,c,t,2),o=[mt(-.15,.4,0,.72,!0,dn),mt(-.7,.45,0,.66,!0,dn)],l=3;break}case"sepeda":{let M=f("#1a9a6a");g(-.8,0,.52,!0),g(.85,0,.52,!0),[[[-.8,.52],[-.05,.45]],[[-.05,.45],[-.35,1.15]],[[-.35,1.15],[-.8,.52]],[[-.3,1.05],[.6,1.1]],[[-.05,.45],[.62,1.05]],[[.85,.52],[.55,1.35]]].forEach(([T,v])=>Ye([[T[0],T[1],0],[v[0],v[1],0]],.035,M,t,2)),_(.34,.08,.18,u,-.38,1.22,0,t),Ye([[.5,1.4,-.35],[.55,1.38,0],[.5,1.4,.35]],.03,u,t,4),o=[mt(-.25,.55,0,.72,!0,dn)],l=2.8;break}case"becak":{let M=f("#d82a2a");g(-1,0,.5,!0),[-.75,.75].forEach(T=>g(.8,T,.5,!0)),_(1.2,.35,1.3,M,.8,.8,0,t),_(.2,.9,1.3,M,.25,1.35,0,t),_(1.3,.08,1.45,d("#f2c82a"),.65,2.45,0,t),[-.65,.65].forEach(T=>_(.05,1.1,.05,c,.2,1.95,T,t)),Ye([[-1,.5,0],[-.55,1.15,0],[.2,.9,0]],.045,M,t,6),Ye([[-.5,1.3,-.35],[-.45,1.3,.35]],.03,u,t,2),o=[mt(-.85,.45,0,.68,!0,dn),mt(.75,.4,.2,.62),mt(.75,.4,-.3,.62)],l=3.4;break}case"kereta":{let M=f("#2a4a8a");_(2.8,1.5,1.9,d("#e8722a",.4),2.6,1.55,0,t),H(.95,.95,1.9,d("#e8722a",.4),4,1.55,0,t,24).rotation.x=dn,_(1.2,.6,.02,wa,3.2,1.9,.98,t),_(5.6,.9,1.9,M,-1.9,1.15,0,t),_(5.6,.25,1.9,M,-1.9,2.65,0,t);for(let T=-4.65;T<=.9;T+=1.1)_(.14,1,1.9,M,T,2.05,0,t);[-.96,.96].forEach(T=>_(5.5,.95,.02,wa,-1.9,2.05,T,t)),ra(t,"KERETA NUSANTARA",3,-1.9,1.2,.97);for(let T=-4;T<=3.6;T+=1.25)[-.85,.85].forEach(v=>g(T,v,.38));o=[-.2,-1.3,-2.4,-3.5].map(T=>mt(T,.75,.3)).concat([mt(3.1,.85,.35)]),l=10;break}case"kapalPesiar":{S("#1a2a5a",m,9),[[6.2,.9,2.1,-.6],[4.8,.85,1.9,-.9]].forEach(([M,T,v,E],w)=>{let C=1.62+w*.9+T/2;_(M,T,v,m,E,C,-.25,t);for(let R=0;R<Math.floor(M/.55);R++)_(.32,.36,.04,d("#7ac8f0",.1,"#2a6a9a",.6),E-M/2+.4+R*.55,C+.05,-.25+v/2+.02,t)}),[-2.3,-.6].forEach(M=>{H(.34,.42,1.2,d("#e0402a"),M,4,-.3,t,18),H(.36,.36,.2,u,M,4.65,-.3,t,18)}),x(-4.3,5.2,1.6,1.3),ra(t,"KM NUSANTARA JAYA",3.6,.5,.85,1.42),Q(.01,u,0,0,0,t),o=[mt(3.2,1.62,.95,.66,!1,.4),mt(4.2,1.62,.85,.66,!1,.2),mt(-3.6,1.62,1,.66,!1,-.2),mt(1.9,1.62,1.05,.66,!1,0)];break}case"kapalFerry":{S("#e8e8ea",d("#4a6a8a"),8),_(5,1.3,2,m,-1,2.25,-.3,t);for(let M=-3;M<=1;M+=.8)_(.5,.55,.04,d("#4ab0e8",.1,"#1a5a8a",.6),M,2.4,.72,t);_(2.2,.85,1.6,m,-1.4,3.3,-.3,t),_(2,.4,.04,d("#20303a",.1),-1.4,3.4,.52,t),H(.3,.36,.9,d("#2a6ab0"),-2.9,3.35,-.3,t,16),x(-3.9,4.6,1.6,1.3);for(let M=-3;M<=3;M+=2)ee(new qe(.2,.07,8,20),d("#f06a1a"),M,1,1.44,t);ra(t,"KMP BAHARI",2.6,1.6,.6,1.46,"#1a3a6a"),o=[mt(2.6,1.62,.9,.66,!1,.3),mt(3.7,1.62,.7,.66,!1,.2),mt(-.5,1.62,1,.66,!1,0),mt(1.1,1.62,.9,.66,!1,0)];break}case"kapalPerang":{S("#6a7480",d("#4a525c"),10),_(3.6,.9,1.9,d("#7a8490"),-.8,2.05,-.2,t),_(2.2,.8,1.5,d("#8a949e"),-1,2.9,-.2,t),_(1.9,.3,.04,d("#20303a",.1,"#103050",.6),-1,3,.57,t),Ye([[-1.4,3.3,-.2],[-1.4,5.4,-.2]],.06,c,t,2),_(1.5,.05,.05,c,-1.4,4.7,-.2,t);{let M=new J;M.position.set(-1.4,5.5,-.2),t.add(M),_(1.3,.3,.08,c,0,0,0,M),a.push(M)}[[3,1],[-3.8,-1]].forEach(([M,T])=>{H(.55,.65,.45,d("#5a646e"),M,1.85,0,t,18),[-.18,.18].forEach(v=>H(.07,.08,1.7,u,M+T*1,1.98,v,t,10).rotation.z=dn)}),H(.35,.45,1,d("#5a646e"),.8,2.95,-.3,t,14);for(let M=0;M<4;M++)_(.3,.5,.3,d("#3a424c"),.2+M*.4,2.7,-.7,t);x(-4.8,5.6,1.6,1.32),ra(t,"KRI GARUDA 301",3,2.4,.8,1.42),o=[mt(1.8,1.62,.95,.66,!1,.3),mt(4.4,1.62,.6,.66,!1,.3),mt(-2.6,1.62,1,.66,!1,0),mt(.6,1.62,1.05,.66,!1,0)];break}case"perahu":{gi([[-2.4,.8],[2.9,.95],[1.9,0],[-1.8,0]],1.4,f("#2a8ac8"),t),_(4.6,.08,1.5,p,0,.82,0,t),_(4.7,.14,1.56,d("#f4f4f0"),.1,.55,0,t),Ye([[-.3,.8,0],[-.3,3.8,0]],.06,h,t,2);{let M=new Yn([[0,0],[1.9,.2],[0,2.5]].map(([v,E])=>new xe(v,E))),T=d("#f8ecd0",.9).clone();T.side=Ct,ee(new dr(M),T,-.25,1.3,-.1,t)}Ye([[1.6,.9,.5],[2.2,1.5,.9],[3.2,1.6,1]],.015,p,t,6),o=[mt(1.2,.86,.3,.66,!1,.3),mt(-1.4,.86,.25,.66,!1,.1),mt(.4,.86,.2,.62,!1,0)],l=5.6;break}case"speedboat":{gi([[-2.4,.85],[1.6,.85],[3.1,.72],[2,.05],[-2.2,.05]],1.6,f("#e8eaf0"),t),_(4,.18,1.72,d("#e02a3a"),-.3,.55,0,t),gi([[.35,.9],[1,.9],[.45,1.45],[.3,1.45]],1.4,wa,t),_(.5,.9,.5,u,-2.65,.6,0,t),ra(t,"ELANG LAUT",1.8,-.4,.56,.95),o=[mt(-.15,.3,.2,.66,!0,dn-.4),mt(-1.3,.3,.2,.66,!0,dn-.6)],l=5.8;break}case"kapalBajakLaut":{S("#6a3a1a",p,7.5),_(1.8,.9,2.5,h,-3.2,2,0,t);for(let M=-3.8;M<=-2.6;M+=.6)_(.3,.34,.04,d("#ffd080",.3,"#ffa030",.8),M,2,1.27,t);[-1,1.8].forEach((M,T)=>{Ye([[M,1.6,-.4],[M,6.4-T*.7,-.4]],.1,h,t,2),[3.3,5].forEach((v,E)=>{let w=2.3-E*.6,C=new Dt(w*.8,w*.8,1.4-E*.3,20,1,!0,-.55,1.1),R=d("#f0e6c8",.95).clone();R.side=Ct,ee(C,R,M,v-T*.45,-.4-w*.6,t),_(w,.07,.07,h,M,v+.7-E*.15-T*.45,-.3,t)})}),_(.95,.6,.02,u,-.5,6.15,-.4,t),Q(.14,m,-.5,6.18,-.38,t,8),Ye([[3.6,1.6,0],[5.6,2.6,0]],.08,h,t,2);for(let M=-1.8;M<=2.4;M+=1.4)H(.16,.16,.1,u,M,1,1.42,t,12).rotation.x=dn;x(-2.2,4,1.6,1.3),o=[mt(2.8,1.62,.8,.66,!1,.4),mt(.4,1.62,.95,.66,!1,0),mt(-3.1,2.46,.6,.66,!1,.2),mt(-1.9,1.62,1,.66,!1,0)];break}case"pesawat":{let M=f("#f4f6f8").clone();M.side=Ct;let T=(v,E,w=0,C=Math.PI*2)=>{let R=ee(new Dt(1,1,E,40,1,!0,w,C),M,v,1.9,0,t);R.rotation.z=dn};T(2.8,.8),T(-2.8,.8),T(0,4.8,.85,Math.PI*2-1.05),[-3.2,3.2].forEach(v=>Q(1,M,v,1.9,0,t,32)),_(4.8,.08,1.7,d("#2a4a8a"),0,1.38,0,t);for(let v=-2.4;v<=2.45;v+=1.2)_(.08,1,.08,M,v,2.2,.82,t);[-2.85,2.75].forEach(v=>_(.3,.36,.05,d("#3a90d8",.1,"#1a4a80",.6),v,2.15,.99,t)),_(7.6,.12,.05,d("#e02a2a"),0,1.6,1,t),ra(t,"NUSANTARA AIR",3.4,-.2,1.3,1.04,"#14306a"),_(.7,.42,.05,d("#14202a",.1),3.6,2.3,.78,t),[-1,1].forEach(v=>{let E=gi([[-.8,0],[.9,0],[-.6,3.6],[-1.3,3.6]],.1,d("#d0d6de",.35),t);E.rotation.x=v*dn,E.position.set(0,1.5,v*.7),H(.36,.42,1.2,d("#8a94a4",.3,void 0,1,.6),.1,1.05,v*2.1,t,20).rotation.z=dn,_(1,.08,1.6,d("#d0d6de"),-3.7,2.1,v*1,t)}),gi([[-4.3,2.4],[-3,2.6],[-3.9,4.6],[-4.5,4.6]],.14,d("#e02a2a",.3),t),[[2.6,0],[-.6,-.55],[-.6,.55]].forEach(([v,E])=>{_(.1,.7,.1,c,v,.75,E,t),g(v,E,.3)}),o=[1.8,.6,-.6,-1.8].map(v=>mt(v,1.42,.45,.55,!0,.3)),l=9.6;break}case"jetTempur":{let M=f("#7a8694"),T=ee(new Dt(.5,.65,4.6,20),M,-.2,1.5,0,t);T.rotation.z=-dn,ee(new ht(.5,1.8,20),M,3,1.5,0,t).rotation.z=-dn,[-1,1].forEach(E=>{let w=gi([[-1.6,0],[1.3,0],[-1.2,2.4],[-1.7,2.4]],.08,M,t);w.rotation.x=E*dn,w.position.set(0,1.4,E*.45)}),[-.35,.35].forEach(E=>{let w=gi([[-2.5,1.9],[-1.3,1.9],[-2.2,3.2],[-2.7,3.2]],.07,M,t,E)}),Q(.62,wa,.9,1.95,0,t,24).scale.set(1.8,.95,.75);let v=bn("#ff8a30",1.6,.9);v.position.set(-2.8,1.5,0),t.add(v),[[1.8,0],[-1,-.45],[-1,.45]].forEach(([E,w])=>{_(.08,.6,.08,c,E,.7,w,t),g(E,w,.26)}),ra(t,"TNI AU \u2605",1.4,-.8,1.5,.64),o=[mt(.95,1.18,0,.56,!0,dn-.3)],l=6.6;break}case"helikopter":{let M=f("#2a6a3a");_(2.4,.55,1.5,M,.1,1,0,t),_(2,.25,1.5,M,0,2.45,0,t),_(.9,1.5,1.5,M,-1.2,1.75,0,t),Q(.95,wa,1.15,1.75,0,t,28).scale.set(.95,.85,.8),[-.72,.72].forEach(T=>_(.1,1.2,.1,M,.3,1.85,T,t)),Ye([[-1.5,1.9,0],[-4,2.15,0]],.18,M,t,4),_(.5,1,.08,M,-4.05,2.5,0,t);{let T=new J;T.position.set(-4.05,2.4,.16),t.add(T),_(1.1,.09,.03,u,0,0,0,T),_(.09,1.1,.03,u,0,0,0,T),s.push(T)}H(.1,.1,.55,c,-.1,2.8,0,t);{let T=new J;T.position.set(-.1,3.1,0),t.add(T),_(6.6,.04,.24,u,0,0,0,T),_(.24,.04,6.6,u,0,0,0,T),a.push(T)}[-.8,.8].forEach(T=>{Ye([[-1.4,.15,T],[1.4,.15,T],[1.8,.35,T]],.06,c,t,6),[-.7,.7].forEach(v=>Ye([[v,.15,T],[v*.8,.8,T*.7]],.04,c,t,2))}),o=[mt(.95,.65,.1,.62,!0,dn-.6),mt(-.15,.65,.3,.62,!0,.2)],l=6.8;break}case"balonUdara":{for(let T=0;T<12;T++)ee(new Bt(2.3,6,20,T*Math.PI/6,Math.PI/6),d(T%2?"#f4d030":e??"#e03a4a",.7),0,5.6,0,t);ee(new Dt(1.15,.45,1.3,24,1,!0),d("#e03a4a"),0,3.3,0,t),[-.8,.8].forEach(T=>[-.55,.55].forEach(v=>Ye([[T,1,v],[T*.55,2.8,v*.55]],.015,u,t,2))),[-.6,.6].forEach(T=>_(1.8,.95,.1,p,0,.55,T,t)),[-.9,.9].forEach(T=>_(.1,.95,1.2,p,T,.55,0,t)),_(1.8,.08,1.2,h,0,.08,0,t);let M=bn("#ffa030",1,.9);M.position.set(0,2.5,0),t.add(M),o=[mt(.35,.1,.15,.62,!1,.2),mt(-.4,.1,.1,.62,!1,-.2)],l=6;break}}return{root:t,seats:o,length:l,update(M,T){T&&i.forEach(v=>v.rotation.z=-M*9),a.forEach(v=>v.rotation.y=M*(n==="helikopter"?22:2)),s.forEach(v=>v.rotation.z=M*25),r.forEach((v,E)=>v.visible=Math.floor(M*6+E)%2===0)}}}var fp=n=>[di("#2a6ac8","#7ab4f0","#d8ecff","#ffffffcc",90,0,7),di("#33548f","#7fa8d8","#d6e6f5","#eef4facc",80,120,8),di("#050a22","#14204a","#34407a","#3a4a80aa",50,900,9),di("#0a1430","#1c2c54","#3a4e7e","#46587eaa",90,700,10)][n];function dp(n,e){n.add(new fi(["#bcd8ff","#e8a8a0","#6a80d0","#6a8a80"][e],["#6a5a4a","#4a3450","#2a2040","#1a1820"][e],[1.2,1.1,1.7,1.7][e]));let t=new Nn(["#fff2dc","#dfeaff","#a8c0ff","#b8ccff"][e],[2.1,2.2,1.8,1.6][e]);t.position.set(6,12,10),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.normalBias=.03,Object.assign(t.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:60}),n.add(t)}function pp(n,e){let{medium:t}=yh(n),i=new ei;dp(i,e),i.add(fp(e));let a=Ea(n.length*97+e+3),s=[],r=(c,m,f,p=60)=>{i.add(c),s.push({o:c,x:m,speed:f,span:p})},o=(c,m,f=.9)=>{let p=ee(new at(400,400),d(c,f),0,m,0,i,!1);p.rotation.x=-Math.PI/2},l=0;if(t==="darat"){o(e===3?"#26342a":"#4a8a3e",-.02);let c=ee(new at(400,5.5),d("#44464e"),0,0,0,i,!1);c.rotation.x=-Math.PI/2;for(let m=0;m<24;m++)r(_(1.1,.02,.14,d("#f4e8b0"),0,.02,2.2),m*2.5,9);for(let m=0;m<26;m++){let f=new J;if(f.position.z=-5.5-a()*14,m%3)H(.15,.2,1.4,d("#5a3a22"),0,.7,0,f,8),Q(.8+a()*.4,d(m%2?"#2f8a45":"#3a9a3a",.95),0,1.9,0,f,10);else{let p=2+a()*4;_(2.2,p,2,d(["#d8a878","#8aa8c8","#e8d8b8"][m%9===0?0:m%2?1:2]),0,p/2,0,f);for(let h=.8;h<p-.4;h+=.9)_(1.7,.4,2.04,d("#ffe8a0",.3,"#ffb040",e>1?1:.1),0,h,0,f)}r(f,m*2.6,6,68)}}else if(t==="air"){o(["#1e86c0","#8a5a7a","#10305a","#1e3a40"][e],.02,.2);for(let c=0;c<90;c++){let m=_(.6+a()*1.4,.03,.1,d("#e0f4ff",.4,"#5080a0",.4),0,.06,-18+a()*26);r(m,a()*60,4+a()*2)}for(let c=0;c<3;c++)r(ee(new ht(5,3+a()*3,9),d("#3a6a4a",1),0,1,-40-c*4),c*30,.8,90);l=-.1}else{o(e===3?"#1e2a24":"#3a7a4a",-18);for(let c=0;c<34;c++){let m=new J;m.position.set(0,-6-a()*4,-22+a()*30),c%2&&m.position.set(0,-2+a()*10,-12-a()*20);for(let f=0;f<5;f++)Q(.5+a()*.7,d(e>1?"#5a648a":"#ffffff",1,"#8090a0",.3),f*.6-1.2,a()*.4,a()*.5,m,10).castShadow=!1;r(m,a()*60,5+a()*4)}for(let c=0;c<20;c++)r(ee(new ht(2+a()*3,3+a()*5,8),d("#4a6a5a",1),0,-16,-40+a()*40,void 0,!1),a()*90,3,90);l=1.2}let u=c=>{s.forEach(({o:m,x:f,speed:p,span:h})=>m.position.x=((f-c*p)%h+h)%h-h/2)};return u(0),{scene:i,baseY:l,medium:t,update:u}}function mp(n,e){let{medium:t}=yh(n),i=new ei;dp(i,e),i.add(fp(e));let a=new hs("#ffe8c8",e>1?18:9,20);a.position.set(0,4,3),i.add(a);let s=new J;i.add(s);let r=[],o=[],l=d("#1a1c24",.6),u=d("#8a94a4",.35,void 0,1,.6),c=Ea(9),m=[],f=t==="udara"?-5:t==="air"?-1.2:-.6,p=ee(new at(300,200),d(t==="air"?"#1e86c0":"#4a8a3e",t==="air"?.2:.9),0,f,-108,i,!1);p.rotation.x=-Math.PI/2;for(let y=0;y<26;y++){let S=t==="udara"?Q(.7+c(),d("#fff",1,"#8090a0",.3),0,c()*5-1,-10-c()*14,i,10):t==="air"?_(1+c()*2,.05,.14,d("#e0f4ff",.4,"#5080a0",.4),0,f+.05,-9-c()*20,i):ee(new ht(.8,2+c()*2,8),d("#2a6a38",1),0,f+1.2,-10-c()*14,i);S.userData.x=c()*50,m.push(S)}o.push(y=>m.forEach(S=>S.position.x=((S.userData.x-y*(t==="air"?2:6))%50+50)%50-25));let h=(y,S,M=4.4)=>{let T=d(y,.7);_(12,.3,11,d(t==="air"?"#7a4a2a":"#3a3e4a",.8),0,-.15,.5,s),[-6,6].forEach(C=>_(.3,M,11,T,C,M/2,.5,s));let v=S==="slit"?2.6:S==="wide"?1.5:1.8,E=S==="slit"?2.9:S==="wide"?3.8:3.1;_(12,v,.25,T,0,v/2,-3.6,s),_(12,M-E,.25,T,0,E+(M-E)/2,-3.6,s);let w=S==="wide"?3:S==="slit"?2:5;for(let C=0;C<=w;C++)_(S==="wide"?.3:S==="slit"?2.4:1,E-v,.25,T,-6+12/w*C,(v+E)/2,-3.6,s);if(S==="port"||S==="row")for(let C=0;C<w;C++){let R=ee(new qe(.72,.13,10,28),S==="port"?d("#c89838",.3,void 0,1,.8):d("#e8ecf0"),-6+12/w*(C+.5),(v+E)/2,-3.45,s);S==="row"&&R.scale.set(.95,1.05,1)}_(12,.18,4,T,0,M,-1.8,s),[-3,0,3].forEach(C=>_(1.6,.08,.3,d("#fff8e0",.3,"#fff0c0",1.3),C,M-.12,-1.6,s))},g=(y,S,M,T=0)=>{let v=new J;v.position.set(y,0,S),v.rotation.y=T,s.add(v),_(.95,.22,.85,d(M),0,.55,0,v),_(.95,1.2,.22,d(M),0,1.2,-.45,v),_(.5,.3,.2,d("#f4f4f0"),0,1.95,-.42,v),_(.4,.5,.4,l,0,.25,0,v),[-.53,.53].forEach(E=>_(.1,.12,.75,l,E,.9,0,v))},b=(y,S,M=0,T=.92)=>r.push({p:[y,.02,S+.05],ry:M,s:T,sit:!0}),x=(y,S,M)=>{_(M,.6,.7,l,0,y,S,s);let T=[];for(let v=0;v<Math.floor(M/.75);v++){let E=["#30e080","#40b0ff","#ffb030"][v%3];T.push(_(.5,.32,.04,d(E,.2,E,.8),-M/2+.45+v*.75,y+.05,S+.37,s))}for(let v=0;v<M*6;v++)Q(.035,d(v%3?"#e0e4e8":"#ff4040",.3,v%3?"#405060":"#ff2020",.8),-M/2+.12+v*.165,y-.22,S+.37,s,6);o.push(v=>T.forEach((E,w)=>E.scale.y=.75+Math.abs(Math.sin(v*2+w))*.25))};if(["mobil","mobilMewah","mobilPolisi","ambulans","pemadam","truk","motor","sepeda","becak","balonUdara"].includes(n)){let y=n==="mobilMewah";h(y?"#241a14":"#2e323e","wide",4.1),x(1.25,-2.9,9);let S=ee(new qe(.55,.075,10,32),l,-2.2,1.45,-1.7,s);S.rotation.x=-.35,_(1,.07,.07,l,-2.2,1.45,-1.7,s),o.push(M=>S.rotation.z=Math.sin(M*1.3)*.25),[-2.2,2.2].forEach(M=>{g(M,-.7,y?"#8a1e2a":"#4a3a30"),b(M,-.7)}),[-3.4,3.4].forEach(M=>{g(M,1.2,y?"#8a1e2a":"#4a3a30"),b(M,1.2,0,.88)}),_(.5,.2,.1,u,0,3.6,-3.3,s)}else if(n==="pesawat"||n==="bus"||n==="kereta"||n==="kapalPesiar"||n==="kapalFerry"){let y=t==="air";h(n==="pesawat"?"#e4e8ee":y?"#efe4d0":n==="bus"?"#d8b060":"#3a5a7a",y?"port":"row");let S=n==="pesawat"?"#1e50a0":y?"#1a7a8a":"#a82a3a";for(let M of[-2.2,-.2,1.8])for(let T of[-4.4,-2.8,2.8,4.4])g(T,M,S);[[-2.8,1.8],[2.8,1.8],[-4.4,-.2],[4.4,-.2]].forEach(([M,T])=>b(M,T,0,.9)),_(1.5,.02,10,d("#8a1e2a"),0,.02,.5,s),r.unshift({p:[0,0,-.6],ry:0,s:.95,sit:!1}),y?ee(new qe(.4,.12,10,24),d("#f06a1a"),0,3.6,-3.4,s):[-5.2,5.2].forEach(M=>_(1.2,.6,9,d("#c8ccd4",.4),M,3.9,0,s))}else if(n==="kapalPerang"||n==="speedboat"){h("#5a6470","wide"),x(1.3,-2.8,10);let y=new J;y.position.set(-4.2,2.2,-2.3),s.add(y),ee(new Yi(.65,32),d("#0a3a20",.3,"#0a5030",.8),0,0,0,y);let S=new J;y.add(S),_(.6,.03,.02,d("#60ff90",.2,"#40ff80",1.5),.3,0,.02,S),o.push(T=>S.rotation.z=-T*3);let M=ee(new qe(.6,.07,10,32),d("#c89838",.3,void 0,1,.8),0,1.7,-1.9,s);for(let T=0;T<4;T++)_(1.5,.05,.05,d("#8a5a2a"),0,0,0,M).rotation.z=T*Math.PI/4;o.push(T=>M.rotation.z=Math.sin(T)*.5),g(3.6,-.6,"#26344a"),b(3.6,-.6),r.unshift({p:[0,0,-1.2],ry:0,s:.95,sit:!1}),r.push({p:[-2.4,0,-.4],ry:.4,s:.95,sit:!1},{p:[2,0,.6],ry:-.4,s:.95,sit:!1})}else if(n==="perahu"||n==="kapalBajakLaut"){h("#6a4222","port");for(let S=.3;S<4.4;S+=.45)_(12,.03,.02,d("#3a2210"),0,S>1.7&&S<3.2?1.7:S,-3.45,s);_(2.6,.1,1.4,d("#8a5a2e"),0,1,-1.6,s),_(2,.02,1,d("#e8d4a0"),0,1.07,-1.6,s),[-1.1,1.1].forEach(S=>_(.12,1,.12,d("#5a3418"),S,.5,-1.6,s)),[-4.8,-4,4.6].forEach(S=>{H(.42,.42,1,d("#96602c"),S,.5,-2.4,s,14)});let y=bn("#ffb040",2,.6);y.position.set(2.8,3.3,-2.6),s.add(y),r.push({p:[-2.2,0,-1.2],ry:.4,s:.95,sit:!1},{p:[2.2,0,-1.2],ry:-.4,s:.95,sit:!1},{p:[3.8,0,.2],ry:-.5,s:.95,sit:!1},{p:[-3.8,0,.2],ry:.5,s:.95,sit:!1})}else if(n==="tank"){h("#4a5434","slit",3.6);for(let y=0;y<12;y++)H(.14,.14,.9,d("#c8a040",.3,void 0,1,.8),-5.4+y%6*.36,.45+Math.floor(y/6)*.95,-3,s,12);x(1.5,-3,4),H(.14,.14,1.4,u,1.8,3,-1.8,s),_(.5,.3,.4,l,1.8,2.3,-1.7,s),H(.3,.3,3,l,4.6,2.2,-1,s,16).rotation.x=dn,[-2.4,2.4].forEach(y=>{g(y,-.8,"#3a3424"),b(y,-.8)})}else{h("#2a2e3a","wide",4.2),x(1.35,-2.8,8),x(3.95,-2.6,5);let y=H(.06,.06,.9,l,0,1,-1.2,s);Q(.13,d("#c82020"),0,.45,0,y,10),o.push(S=>y.rotation.z=Math.sin(S*2)*.18),[-2,2].forEach(S=>{g(S,-.7,"#32382a"),b(S,-.7)})}return{scene:i,seats:r,update:y=>o.forEach(S=>S(y))}}var vy=[[["#e8eef4","#2e3a4e","#46546a","#2a8ad0"],["#d8e4e8","#1e4a5a","#2a5a6a","#7a9ab0"]],[["#efe0c0","#8a6a48","#6e5a4c","#546a7a"],["#e4cfae","#6a5238","#5a6a78","#2a4a7a"]],[["#f8f4ea","#7d94a8","#4a5a72","#8aa4b8"],["#f4ecdc","#7d94a8","#1e3a5a","#8aa4b8"]],[["#b8a58e","#5a3218","#6a5a4e","#8aa48a"],["#e8d4a8","#6a3a1a","#5e5248","#2a7a4a"]],[["#d8d6d0","#3a3a3e","#5a5a60","#c8884a"],["#f0eee8","#54585e","#2e3034","#6a9a7a"]]];function on(n,e,t=300,i=300,a=0,s=0,r=0){let o=typeof e=="string"?d(e,.95):gn(e,.85),l=ee(new at(t,i),o,a,r,s,n.scene,!1);return l.rotation.x=-Math.PI/2,l}var Es=(n,e,t,i=!1)=>un(256,256,a=>{if(a.fillStyle=n,a.fillRect(0,0,256,256),a.fillStyle=e,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128),i){a.strokeStyle="rgba(0,0,0,.18)",a.lineWidth=3;for(let s=0;s<=256;s+=128)a.strokeRect(s,0,128,128),a.strokeRect(s,128,128,128)}},[t,t]),vs=(n,e,t)=>un(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let a=Ea(31);for(let s=0;s<1400;s++)i.fillStyle=e[s%e.length],i.fillRect(a()*512,a()*512,a()*6+2,a()*4+2)},[t,t]);function _h(n){return n.night||n.spooky?d("#ffd890",.4,"#ffb060",n.spooky?.6:.9):d("#8ac4ec",.1,"#1a4a70",.35,.4)}function Zt(n,e,t,i,a,s="",r={}){let o=pi(n.s,e,0,t),l=n.spec.style,u=d(r.wall??n.wall,l===2?.45:.85),c=d(n.trim,.6),m=d(n.roof,.7),f=1.7,p=r.d??3,h=a*f+.3,g=_h(n);_(i,h,p,u,0,h/2,0,o);let b=Math.max(2,Math.floor(i/(l===4?2:1.35)));for(let x=0;x<a;x++){let y=x*f;for(let S=0;S<b;S++){let M=-i/2+i/b*(S+.5);if(x===0&&r.door!==!1&&S===Math.floor(b/2))continue;let T=i/b*(l===0?.92:l===4?.8:.55);_(T,f*.6,.06,g,M,y+f*.55,p/2,o),l!==0?(_(T+.12,.09,.16,c,M,y+f*.22,p/2,o),_(.05,f*.6,.09,c,M,y+f*.55,p/2,o),_(T+.12,.09,.12,c,M,y+f*.87,p/2,o)):_(.04,f*.6,.09,c,M,y+f*.55,p/2,o)}_(i+.16,.09,p+.16,c,0,y+f,0,o)}if(r.door!==!1){let x=-i/2+i/b*(Math.floor(b/2)+.5);_(1.15,1.55,.1,c,x,.78,p/2,o),_(.92,1.42,.12,d(n.spooky?"#140e0c":n.accent,.5),x,.72,p/2+.01,o),Q(.05,d("#f0d060",.3),x+.28,.72,p/2+.1,o,8),_(1.8,.12,.7,c,x,.06,p/2+.35,o)}if(l===1||l===2){let x=d(l===2?n.trim:"#f4ead4",l===2?.3:.7),y=Math.max(3,Math.round(i/2.2));for(let S=0;S<=y;S++){let M=-i/2+.2+(i-.4)/y*S;H(.11,.14,h-.2,x,M,h/2,p/2+.45,o,12),_(.36,.14,.36,x,M,h-.05,p/2+.45,o)}if(_(i+.4,.3,p+1.1,x,0,h+.15,.3,o),l===1){let S=ee(new Dt(1,1,.5,3),m,0,h+.3+.5,p/2+.3,o);S.rotation.x=-Math.PI/2,S.scale.set(i*.4,1,1)}else Q(Math.min(1.6,i*.2),d("#8aa4b8",.25,"#6a4a00",.25,.8),0,h+.3,0,o,24),H(.05,.05,1.2,d("#8aa4b8",.3),0,h+.3+Math.min(1.6,i*.2)+.4,0,o,8)}else if(l===3){let x=(y,S,M)=>{let T=ee(new Dt(.28,.72,M,4,1),m,0,y+M/2,0,o);T.rotation.y=Math.PI/4,T.scale.set(i*S,1,(p+.8)*S)};x(h,1.12,.8),x(h+.75,.6,.9),_(i*.25,.12,.2,d(n.accent),0,h+1.72,0,o);for(let y=0;y<=4;y++)_(.16,1.7,.16,c,-i/2+i/4*y,.85,p/2+.6,o);_(i+.3,.12,1,m,0,1.75,p/2+.4,o)}else if(_(i+.3,.22,p+.3,m,0,h+.11,0,o),l===4)_(i*.07,h*.98,.14,d(n.accent,.8),-i*.47,h/2,p/2+.05,o);else for(let x=0;x<3;x++)_(.5,.35,.5,d("#8a94a4",.4),-i/4+x*i/4,h+.4,0,o);if(s){let x=Math.min(i*.8,6);Va(o,s,x,x*.14,0,Math.min(h-.2,f*1.02),p/2+(l===1||l===2?.7:l===3?.95:.14),"#fff6d8",n.accent)}if(n.spooky){Er(o,-i/2,h,p/2+.7,1.2);for(let x=0;x<6;x++)_(.5,.07,.04,d("#2a1c14"),(n.r()-.5)*i*.8,.5+n.r()*h*.8,p/2+.12,o).rotation.z=(n.r()-.5)*1.4}return o}function Ey(n,e,t=14,i=9){let a=_h(n);for(let s=0;s<t;s++){let r=-34+68/t*s+n.r()*2,o=3+n.r()*i,l=2.4+n.r()*2;_(l,o,2.5,d(["#6a7a94","#8a8a9a","#a8988a","#5a6a80"][s%4],.9),r,o/2,e-n.r()*6,n.s);for(let u=1;u<o-.5;u+=1)_(l*.82,.38,2.55,a,r,u,n.s.children[n.s.children.length-1].position.z+.01,n.s)}}function Sr(n,e){for(let t=0;t<8;t++){let i=8+n.r()*10,a=ee(new ht(i*.85,i,9),d(n.spooky?"#2a3430":t%2?"#4a7a5a":"#5a8a78",1),-56+t*16+n.r()*6,i/2-1,e-n.r()*10,n.s,!1)}}function gp(n,e,t,i=.02){on(n,d(n.spooky?"#1e3a40":n.night?"#10305a":"#1e86c0",.2).color.getStyle(),300,t,0,e-t/2,i);let a=[];for(let s=0;s<40;s++){let r=_(1.2+n.r(),.02,.1,d("#d8f0ff",.4,"#406080",.4),(n.r()-.5)*50,i+.03,e-n.r()*t*.7,n.scene);r.castShadow=!1,a.push(r)}n.updates.push(s=>a.forEach((r,o)=>{r.position.x+=Math.sin(s*1.3+o)*.004,r.scale.x=.7+Math.sin(s*2+o*1.7)*.3}))}function Sy(n,e=-4,t=3.4){on(n,n.spooky?"#26242a":"#44464e",300,t,0,e,.012);for(let i=-20;i<=20;i++)_(.9,.01,.1,d("#f4e8b0"),i*2,.02,e,n.s);_(120,.1,.2,d("#c8c4bc"),0,.05,e+t/2+.1,n.s)}var Ty=(n,e=-1.8)=>[-7,7].forEach(t=>up(n.s,t,e,n.night||n.spooky,n.spec.style===1||n.spec.style===2));function wy(n,e){let t=n.s,i=vs(n.spooky?"#2e3a2a":"#4a8a3e",n.spooky?["#22301e","#3a4632"]:["#3f7a34","#5aa048","#6ab04e"],40),a=Es("#b8b0a4","#aaa296",90,!0),s=()=>[-9.5,9.5].forEach(o=>n.spooky?A0(t,o,-6,1.3):zo(t,o,-6,1.2)),r=()=>{on(n,a),Sy(n),Ey(n,-18),Ty(n)};switch(n.work=[1.6,0],e){case"rumah":on(n,i),Zt(n,0,-8,6.4,1,"",{}),Zt(n,-10,-10,4.5,1),Zt(n,10,-10,4.5,2);for(let o=-7;o<=7;o+=.55)Math.abs(o)>1.4&&_(.12,.8,.08,d("#f4f0e8"),o,.4,-4,t);_(1.6,.02,5,d("#c8bca8"),0,.015,-4,t),s(),Sr(n,-45);break;case"rumahMewah":on(n,i),Zt(n,0,-10,13,2,""),Zt(n,-9,-9,4,1),Zt(n,9,-9,4,1),on(n,"#d8ccb8",3.4,10,0,-3,.015),H(1.5,1.7,.45,d("#e8e4dc"),-5,.22,-3,t,28),H(1.35,1.35,.05,d("#40b0e0",.1,"#1060a0",.4),-5,.47,-3,t,28),H(.15,.25,1.4,d("#e8e4dc"),-5,.9,-3,t);{let o=ni("mobilMewah");o.root.position.set(4.8,0,-3.4),o.root.rotation.y=-.5,n.scene.add(o.root)}[-7.5,7.5,-3,3].forEach(o=>Vo(t,o,-6.5,1.1)),Sr(n,-50);break;case"ruko":r(),["TOKO MAJU JAYA","APOTEK SEHAT","WARUNG BERKAH","FOTOKOPI"].forEach((o,l)=>Zt(n,-9+l*6,-8.5,5.6,2+l%2,o,{wall:[n.wall,"#e8b878","#b8d8c8",n.wall][l]})),mi(t,-5.4,0,-6.2),kn(t,5.4,-6.2);break;case"gedung":r(),Zt(n,0,-10,10,5,"MENARA NUSANTARA"),Zt(n,-10,-11,5,4),Zt(n,10,-11,5,6),kn(t,-3.4,-6.5,1.3),kn(t,3.4,-6.5,1.3);break;case"sekolah":case"kepsek":on(n,i),on(n,"#c8b89c",14,8,0,-2,.012),Zt(n,0,-9.5,14,2,e==="kepsek"?"KANTOR KEPALA SEKOLAH":"SDN HARAPAN BANGSA"),H(.05,.05,4.4,d("#c8ccd4",.3),-5.2,2.2,-5,t,8),_(1.2,.36,.04,d("#d8202a"),-4.58,4.2,-5,t),_(1.2,.36,.04,d("#f8f8f8"),-4.58,3.84,-5,t),s(),Sr(n,-45);break;case"polisi":r(),Zt(n,0,-9,11,2,"KANTOR POLISI");{let o=ni("mobilPolisi");o.root.position.set(5.5,0,-5.2),n.scene.add(o.root),n.updates.push(l=>o.update(l,!1))}Q(.25,d("#2060ff",.2,"#2060ff",1.5),0,4.2,-7.4,t);break;case"penjara":on(n,"#8a8478"),Zt(n,0,-10,13,2,"LEMBAGA PEMASYARAKATAN",{wall:"#8a8a86"});for(let o=-12;o<=12;o+=.4)H(.03,.03,2.4,d("#4a4e56",.4),o,1.2,-5.5,t,5);_(24,.12,.12,d("#4a4e56"),0,2.35,-5.5,t),[-11,11].forEach(o=>{_(1.6,5,1.6,d("#7a766e"),o,2.5,-8,t),_(2.2,1.1,2.2,d("#4a4a50"),o,5.5,-8,t)});break;case"rumahSakit":r(),Zt(n,0,-9.5,12,3,"RUMAH SAKIT SEHAT SENTOSA",{wall:"#f0f4f4"}),_(.4,1.3,.1,d("#e0202a",.5,"#a00010",.6),0,4.4,-7.3,t),_(1.3,.4,.1,d("#e0202a",.5,"#a00010",.6),0,4.4,-7.3,t);{let o=ni("ambulans");o.root.position.set(-5.4,0,-5.2),n.scene.add(o.root),n.updates.push(l=>o.update(l,!1))}break;case"bengkel":r(),Zt(n,0,-9,10,1,"BENGKEL BERKAH MOTOR",{door:!1}),_(6,2.1,.2,d("#1c1a1e"),0,1.05,-7.45,t),k0(t,0,1.3,-7.3),[0,1,2].forEach(o=>P0(t,-4.2,.14+o*.26,-5.6)),P0(t,-3.3,.14,-5.2);{let o=ni("motor");o.root.position.set(3.4,0,-.6),o.root.rotation.y=-.4,n.scene.add(o.root)}mi(t,4.6,0,-5.6,.8,"#c83a2a"),n.work=[2.4,.2];break;case"pasar":on(n,vs("#9a8a70",["#8a7a60","#aa9a80","#6a7a40"],40)),Zt(n,-8,-11,7,2,"PASAR RAKYAT"),Zt(n,1,-11,8,1),Zt(n,10,-11,7,2),[["#d8332a","#f4f0e0","#e8402a"],["#2a8a5a","#f4f0e0","#5aa030"],["#e8a020","#f4f0e0","#f0a020"],["#2a6ac0","#f4f0e0","#8a3a9a"]].forEach(([o,l,u],c)=>{let m=[-6.6,-2.4,2.4,6.6][c];R0(t,m,-4.8,o,l),gh(t,m,-3.8,u),mi(t,m+1.1,0,-4.6)}),n.work=[2.4,-1.6];break;case"kota":r(),[-10,-3.5,3.5,10].forEach((o,l)=>Zt(n,o,-9.5-l%2,5.6,2+(l+n.spec.style)%3,["HOTEL","KAFE KOTA","PERPUSTAKAAN","SWALAYAN"][l],{wall:l%2?"#c8a890":void 0})),zo(t,-6.8,-6.2,.9),zo(t,6.8,-6.2,.9),_(1.6,.1,.5,d("#8a5a2a"),-4.6,.55,-1.8,t),_(1.6,.5,.08,d("#8a5a2a"),-4.6,.95,-2.04,t);break;case"restoran":r(),Zt(n,0,-9,10,2,"RESTORAN SELERA"),[-4.5,4.5].forEach(o=>{R0(t,o,-5.6,n.accent,"#f8f4e8"),en(t,o,-5.6,1.1,1.1),tn(t,o-.9,-5.6,Math.PI/2),tn(t,o+.9,-5.6,-Math.PI/2)});break;case"bank":r(),Zt(n,0,-9.5,11,3,"BANK NUSANTARA");for(let o=0;o<3;o++)_(5-o*.6,.16,1.6-o*.4,d("#d8d4cc"),0,.08+o*.16,-7.4-o*.1,t);break;case"istana":on(n,Es("#d8ccb0","#c8b898",80,!0)),Zt(n,0,-13,14,3,""),[-9.5,9.5].forEach(o=>{H(1.6,1.8,9,d(n.wall),o,4.5,-12,t,20),ee(new ht(2.1,2.8,20),d(n.roof),o,10.4,-12,t)}),on(n,"#a81e2a",2.6,14,0,-3,.015),[-3,3].forEach(o=>[-7,-3].forEach(l=>{H(.07,.07,3,d("#8aa4b8",.3),o,1.5,l,t,8),_(.7,1.2,.04,d(n.accent),o+.4,2.3,l,t)})),Sr(n,-55);break;case"pabrik":r(),Zt(n,-3,-10,11,2,"PABRIK MAKMUR"),[4.5,6.5,8.5].forEach((o,l)=>{H(.5,.65,8+l,d("#9a5a48"),o,4+l/2,-11,t,14)}),Xo(t,6.5,0,-6.4,"#c8442a"),Xo(t,6.8,1.35,-6.4,"#2a6ab0"),Wo(t,-7,-5.4);{let o=Array.from({length:12},(l,u)=>{let c=bn("#c8c8d0",2,.4);return c.material.blending=Ba,n.scene.add(c),[c,u]});n.updates.push(l=>o.forEach(([u,c])=>{let m=(l*.2+c/4)%1,f=c%3;u.position.set(4.5+f*2+m*2,8+f/2+m*4,-11),u.scale.setScalar(1+m*2.5),u.material.opacity=.5*(1-m)}))}break;case"pelabuhan":on(n,Es("#8a8a88","#80807e",80,!0),300,160,0,74),gp(n,-6,140,.03),_(60,.5,.6,d("#5a5048"),0,.1,-6,t);{let o=ni("kapalPesiar");o.root.position.set(4,0,-13),n.scene.add(o.root),n.updates.push(l=>{o.update(l,!1),o.root.position.y=Math.sin(l*1.2)*.06})}Xo(t,-8,0,-4.4,"#c8442a"),Xo(t,-8,1.35,-4.4,"#2a8a5a"),mi(t,7,0,-4.6),mi(t,7.8,0,-4.4),_(.4,9,.4,d("#f0b020"),-12,4.5,-8,t),_(7,.4,.4,d("#f0b020"),-9.5,9,-8,t),H(.02,.02,4,d("#222"),-6.4,7,-8,t),[-4,-1,2].forEach(o=>H(.14,.18,.5,d("#2a2a30"),o,.25,-5.3,t));break;case"bandara":on(n,"#6a6e76");for(let o=-12;o<=12;o++)_(1.6,.01,.18,d("#f4f4f4"),o*3,.02,-7,t);{let o=ni(n.r()>.5?"pesawat":"jetTempur");o.root.position.set(1,0,-9),o.root.rotation.y=.35,n.scene.add(o.root)}Zt(n,-12,-15,7,2,"TERMINAL"),_(1.6,8,1.6,d(n.wall),12,4,-15,t),_(3,1.4,3,_h(n),12,8.7,-15,t),_(3.4,.3,3.4,d(n.roof),12,9.6,-15,t),Sr(n,-55);break;case"pantai":on(n,vs("#e8d09a",["#d8c088","#f4e0b0"],50),300,160,0,73),gp(n,-7,150,.03),[-8,-5.5,6,9].forEach((o,l)=>Vo(t,o,-5-l%2,1.1)),R0(t,5,-2.8,n.accent,"#f8f4e8"),_(1.4,.04,.8,d("#e84a7a"),5,.03,-2.2,t);{let o=ni("perahu");o.root.position.set(-5,0,-12),n.scene.add(o.root),n.updates.push(l=>{o.root.position.y=Math.sin(l*1.5)*.08,o.root.rotation.z=Math.sin(l)*.04})}break;case"sawah":{on(n,vs("#a88a5a",["#987a4a","#b89a6a"],40));let o=d(n.spooky?"#4a5a2a":"#7ac030",.9);for(let u=-18;u<=18;u+=.55)for(let c=-16;c<=-4.5;c+=.8)ee(new ht(.14,.45+n.r()*.2,4),o,u+n.r()*.2,.22,c,t,!1);let l=pi(t,-5.5,0,-3.4);[-1,1].forEach(u=>[-1,1].forEach(c=>H(.07,.07,1.9,d("#6a4a26"),u,.95,c*.7,l))),_(2.3,.1,1.7,d("#9a6a36"),0,.55,0,l),ee(new ht(1.9,.9,4),d("#a87838"),0,2.35,0,l).rotation.y=Math.PI/4,Vo(t,7,-5,1.1),Vo(t,9.5,-8,1.3),Zt(n,10,-15,5,1),Sr(n,-40);break}case"hutan":on(n,vs(n.spooky?"#222a1c":"#4a6a32",["#3a5226","#5a7a3a","#6a5232"],40)),on(n,"#8a6a48",2.6,16,0,-4,.012);for(let o=0;o<46;o++){let l=(n.r()-.5)*34,u=-4.5-n.r()*16;Math.abs(l)<1.8||(n.spooky&&o%3===0?A0(t,l,u,1+n.r()*.5):zo(t,l,u,.9+n.r()*.7,["#2a6a34","#3a8a3e","#1e5a32"][o%3]))}for(let o=0;o<12;o++)Q(.2+n.r()*.35,d("#7a7a76",1),(n.r()-.5)*16,.1,-3-n.r()*3,t,8);break;case"stadion":on(n,Es("#3a9a3e","#348c38",45)),_(24,.01,.1,d("#fff"),0,.02,-2.4,t);for(let o=0;o<6;o++){_(40,.6,1,d(o%2?"#9aa0ac":"#7a808c"),0,.3+o*.6,-9-o,t);for(let l=0;l<80;l++)Q(.2,d(["#e04030","#f0c020","#3070e0","#f4f4f4","#30a050"][Math.floor(n.r()*5)]),-19.5+l*.5,.9+o*.6,-9-o,t,6)}[-1,1].forEach(o=>{H(.07,.07,1.9,d("#fff"),o*2.4,.95,-6,t),_(.6,9,.6,d("#8a909c"),o*14,4.5,-12,t),_(2.2,1,.4,d("#fff8d0",.3,"#fff0a0",n.night?2:.3),o*14,9.4,-12,t)}),_(4.9,.14,.14,d("#fff"),0,1.9,-6,t);break;case"studio":on(n,"#2a2630"),_(12,.35,4,d("#6a3a22"),0,.17,-5.4,t),_(13,6,.3,d("#2a1a40"),0,3,-8,t);for(let o=0;o<24;o++)H(.26,.26,4.8,d(o%2?"#a81e2a":"#8a1420",.9),o<12?-6.3+o*.3:3+(o-12)*.3,2.7,-6.9+o%2*.2,t,10);Va(t,"PANGGUNG UTAMA",5.4,.8,0,4.6,-7.8,"#ffe070","#3a1a5a"),[-4,0,4].forEach((o,l)=>{let u=bn(["#ff50a0","#50c0ff","#ffd050"][l],3.4,.45);n.scene.add(u),n.updates.push(c=>u.position.set(o+Math.sin(c*1.4+l*2)*1.6,4.6,-5))});for(let o of[-5.4,5.4])_(.9,1.4,.7,d("#141418"),o,.9,-4.2,t),H(.27,.27,.1,d("#3a3a44"),o,1,-3.82,t).rotation.x=Math.PI/2;break;case"lab":r(),Zt(n,0,-9.5,11,2,"PUSAT RISET & LABORATORIUM",{wall:"#e8f0f4"}),Q(1.4,d("#a8d8e8",.1,"#2a6a8a",.4,.5),3.6,3.9,-10,t,24),H(.04,.04,2,d("#888"),-3,4.8,-9.5,t);break;case"angker":on(n,vs("#2a2a22",["#1e1e16","#3a362a"],40)),Zt(n,0,-9,9,2,"",{wall:"#4a4450"}),ee(new ht(1.3,2.6,4),d("#1e1824"),-3,5,-9,t),ee(new ht(1,2,4),d("#1e1824"),3.2,4.8,-9,t),[-7.5,-5.5,6,8.5].forEach((o,l)=>A0(t,o,-5.5-l%2*2,1.2));for(let o=0;o<9;o++){let l=o<5?-7+o:2+(o-5)*1.3,u=-3.4-o%2;_(.45,.7,.14,d("#7a7a80"),l,.35,u,t).rotation.z=(n.r()-.5)*.3,H(.225,.225,.14,d("#7a7a80"),l,.7,u,t).rotation.x=Math.PI/2}{let o=Q(2.2,d("#f4f0d8",1,"#e8e0b0",.8),14,18,-60,n.scene,24);o.castShadow=!1,o.material=new qn({color:"#f4f0d0",fog:!1})}break}}function Ay(n,e){let t=n.s,i=n.spec.style,a=i===2||e==="rumahMewah"||e==="istana",s=e==="penjara"||e==="bengkel"||e==="pabrik"?vs("#7a7670",["#6a665e","#8a8680"],6):a?Es("#f4eee0","#d8c8a0",9,!0):i===3||e==="sawah"?Es("#8a5a30","#7a4c26",12,!0):Es("#d8d4cc","#c4bcb0",11,!0);on(n,"#2a2620",300,300,0,0,-.02),on(n,s,16,16,0,-.5);let r=e==="penjara"?"#6a6a66":e==="rumahSakit"||e==="lab"?"#d8ecec":e==="angker"?"#4a404a":e==="studio"?"#2e2440":e==="hutan"?"#4a3e32":e==="sawah"?"#a87a48":n.wall,o=d(r,.9),l=d(n.trim,.6);_(16.4,10,.3,o,0,5,-8.1,t),[-1,1].forEach(h=>_(.3,10,15.8,o,h*8.1,5,-.3,t));let u=ee(new at(16,10),d(r,.9),0,5,7.5,t,!1);if(u.rotation.y=Math.PI,_(16,.25,.1,l,0,.12,-7.9,t),_(16,.18,.14,l,0,5.2,-7.9,t),[-1,1].forEach(h=>_(.1,.25,15.8,l,h*7.9,.12,-.3,t)),(i===1||i===2)&&[-7.6,-4.2,4.2,7.6].forEach(h=>{H(.2,.24,5.2,d(i===2?"#e0c068":"#f0e4cc",.4),h,2.6,-7.6,t,14),_(.6,.18,.6,l,h,5.2,-7.6,t)}),i===3)for(let h=-7;h<=7;h+=2)_(.14,5.2,.12,d("#5a3218"),h,2.6,-7.9,t);a&&["rumah","rumahMewah","istana","bank","restoran","gedung","kepsek","kota","ruko"].includes(e)&&(xh(t,-3.4,4.4,-3),xh(t,3.4,4.4,-3),on(n,"#4a5a72",4,7,0,-2.5,.01));let m=(h,g=2.8)=>h.forEach(b=>{let x=n.night||n.spooky?d("#1a2a5a",.3,"#0a1440",.8):d("#a8dcff",.3,"#60b0f0",.6);_(2,2,.08,l,b,g,-7.94,t),_(1.8,1.8,.09,x,b,g,-7.93,t),_(.07,1.8,.12,l,b,g,-7.92,t),_(1.8,.07,.12,l,b,g,-7.92,t),[-1.2,1.2].forEach(y=>_(.35,2.4,.14,d(n.accent,.9),b+y,g,-7.85,t))}),f=(h,g=4.4)=>Va(t,h,5,.6,0,g,-7.9,"#fff6d8",n.accent),p=(h,g=2.9)=>{_(1.3,1,.08,d("#8aa4b8",.3),h,g,-7.9,t),_(1.1,.8,.09,d("#4a90c0"),h,g,-7.89,t),ee(new ht(.35,.45,4),d("#3a7a4a"),h-.15,g-.17,-7.84,t),Q(.1,d("#f8d040"),h+.3,g+.18,-7.84,t,8)};switch(n.work=[2.6,-1.4],e){case"rumah":m([-4.5,4.5]),p(0),Wa(t,-3.6,-5.8,n.accent),en(t,-3.6,-3.9,1.3,.7,.5),Zn(t,6.4,-7.4,2),kn(t,-7.1,-6.8,1.3),en(t,4.6,-3,1.8,1.1),tn(t,4.6,-4,0),tn(t,6,-3,-Math.PI/2),H(.2,.14,.16,d("#fff"),4.6,1.08,-3,t);break;case"rumahMewah":m([-5.8,5.8],3),p(0,3.3),Wa(t,-4,-5.6,n.accent,.25,3),Wa(t,4,-5.6,n.accent,-.25,3),en(t,0,-5.4,1.8,.9,.5,d("#f4f0e8",.2)),kn(t,-7.2,-6.8,1.8),kn(t,7.2,-6.8,1.8),Ko(t,0,.55,-5.4);for(let h=0;h<12;h++)_(2,.22,.45,d("#f4eee0"),-6.9,.11+h*.22,1-h*.45,t);break;case"ruko":f("TOKO SERBA ADA"),Zn(t,-5.6,-7.4,3),Zn(t,-2.2,-7.4,3),Zn(t,2.2,-7.4,3),Zn(t,5.6,-7.4,3),Xa(t,3.8,-2.6,2.8,n.accent,"KASIR"),sa(t,4.6,1.14,-2.6),mi(t,-6.4,0,-3),mi(t,-5.6,0,-2.6,.6);break;case"gedung":m([-5.4,-2,2,5.4],2.6),f("PT NUSANTARA MAJU"),[-5,5].forEach(h=>{en(t,h,-4.6,2.2,1),sa(t,h,1,-4.7),tn(t,h,-5.6,0,"#26263a")}),en(t,0,-5.6,3.6,1.3),[-1.2,0,1.2].forEach(h=>tn(t,h,-6.7,0,"#26263a")),kn(t,-7.3,-6.8,1.5);break;case"sekolah":{w0(t,0,2.7,-7.85,"Pelajaran Hari Ini",i===0||i===4),en(t,-4.4,-5.6,2,.9),tn(t,-4.4,-6.6,0);for(let h=0;h<4;h++)_(.5,.07,.36,d(["#c0392b","#2980b9","#27ae60","#f39c12"][h]),-4.9,1.04+h*.075,-5.6,t);Q(.22,d("#2a7ac8"),-3.8,1.22,-5.6,t);for(let h=0;h<3;h++)for(let g of[-4.8,-1.7,1.7,4.8]){let b=-2.6+h*2.1;en(t,g,b-.6,1.25,.65,.85),tn(t,g,b+.1,Math.PI,n.spec.style===0?"#2a6ab0":"#7a4a24"),_(.34,.03,.26,d("#f8f8f4"),g-.2,.92,b-.55,t),n.seats.push([g,b])}p(-6),p(6),H(.4,.4,.06,d("#fff"),4,4.4,-7.9,t,24).rotation.x=Math.PI/2,_(.04,.26,.04,d("#111"),4,4.5,-7.84,t),n.work=[1.6,-5.6];break}case"kepsek":m([-4.6,4.6]),f("RUANG KEPALA SEKOLAH"),en(t,0,-5.2,2.8,1.2,.95,d("#5a2e18",.4)),tn(t,0,-6.4,0,"#3a1a1a"),sa(t,.8,1,-5.3),Va(t,"KEPALA SEKOLAH",1.2,.24,-.4,.62,-4.55),Zn(t,-6.6,-7.4,2),Zn(t,6.6,-7.4,2),Ko(t,-.9,1,-5.1),tn(t,-1.3,-3.6,Math.PI),tn(t,1.3,-3.6,Math.PI);break;case"polisi":f("POLRES \u2014 SIAGA 24 JAM"),m([-5.4,5.4]),Xa(t,-4,-4,3.4,"#3a4a6a","PELAYANAN"),sa(t,-4.4,1.14,-4),en(t,4.2,-4.4,2.2,1.1),tn(t,4.2,-5.5,0),tn(t,4.2,-3.2,Math.PI),_(3,1.8,.06,d("#c89858"),0,2.6,-7.9,t);for(let h=0;h<6;h++)_(.55,.65,.07,d("#f4f0e4"),-1+h%3,3-Math.floor(h/3)*.8,-7.86,t);Ye([[-1,3,-7.8],[0,2.2,-7.8],[1,3,-7.8]],.012,d("#d02020"),t);break;case"penjara":for(let h=0;h<8;h++)for(let g=0;g<14;g++)_(1.02,.34,.04,d((h+g)%3?"#6e6c66":"#62605a",1),-7+h*2+g%2*.5,.2+g*.4,-7.92,t);_(.3,3.4,4,o,-3.2,1.7,-6,t),_(.3,3.4,4,o,3.2,1.7,-6,t),bh(t,-5.6,-4,4.4),bh(t,5.6,-4,4.4),Ms(t,-5.8,-6.4,"#5a6a5a",Math.PI/2),Ms(t,5.8,-6.4,"#5a6a5a",-Math.PI/2),_(1.2,.8,.1,d("#a8d0f0",.3,"#4080b0",.6),0,3.6,-7.86,t);for(let h=-.45;h<=.45;h+=.22)H(.025,.025,.85,d("#333"),h,3.6,-7.78,t,6);break;case"rumahSakit":m([-4.6,4.6]),f("RUANG PERAWATAN"),Ms(t,-4.4,-5.4,"#48a8c8"),Ms(t,4.4,-5.4,"#48a8c8"),[-2.9,2.9].forEach(h=>{H(.03,.03,2.2,d("#c8ccd4",.3),h,1.1,-6.2,t),_(.22,.34,.1,d("#d8f0ff",.1),h,2.1,-6.2,t)}),sa(t,-6.6,1.5,-6.8),_(.7,1.45,.6,d("#e8ecf0"),-6.6,.73,-6.8,t),kn(t,7.2,-6.8),_(.2,.7,.05,d("#e0202a"),0,3,-7.9,t),_(.7,.2,.05,d("#e0202a"),0,3,-7.9,t);break;case"bengkel":{f("BENGKEL \u2014 SERVIS & GANTI OLI"),k0(t,-3,2.4,-7.85),k0(t,3,2.4,-7.85),[0,1,2,3].forEach(b=>P0(t,-6.8,.14+b*.26,-5.8)),Wo(t,6.2,-6.2),en(t,-3.6,-6.2,2.4,.9,.9,d("#6a6e78",.4)),mi(t,-6.6,0,-3,.7,"#c83a2a");let h=ni("mobil");h.root.position.set(-4.4,.55,-3.4),h.root.rotation.y=.3,h.root.scale.setScalar(.85),n.scene.add(h.root),[-5.6,-3.2].forEach(b=>_(.2,.9,1.6,d("#e8a020"),b,.45,-3.4,t));let g=ni("motor");g.root.position.set(4.6,0,-2.4),g.root.rotation.y=-.25,n.scene.add(g.root);break}case"pasar":f("PASAR RAKYAT \u2014 BLOK A"),[-5.6,-1.9,1.9,5.6].forEach((h,g)=>{gh(t,h,-5.6,["#e8402a","#5aa030","#f0a020","#8a3a9a"][g]),Zn(t,h,-7.5,2.6,3),Va(t,["CABAI","SAYUR","BUAH","BUMBU"][g],1.2,.32,h,2.45,-7.2)});for(let h=-6;h<=6;h+=3)_(.16,.16,15,d("#5a5a62"),h,5.3,-.4,t);break;case"kota":case"bank":if(m([-5.4,5.4],2.6),f(e==="bank"?"BANK NUSANTARA":"LOBI UTAMA"),Xa(t,0,-5.6,6,e==="bank"?"#1e4a7a":n.accent,e==="bank"?"TELLER":"RESEPSIONIS"),[-1.8,0,1.8].forEach(h=>sa(t,h,1.14,-5.6,Math.PI)),e==="bank"){H(1.1,1.1,.3,d("#8a92a0",.25,void 0,1,.8),-6,2.2,-7.8,t,28).rotation.x=Math.PI/2,ee(new qe(.55,.07,8,24),d("#8aa4b8",.3),-6,2.2,-7.6,t);for(let h=0;h<18;h++)_(.3,.14,.18,d("#f0c438",.25,"#6a4a00",.3,.8),5.6+h%4*.34,.07+Math.floor(h/4)*.15,-6.6,t)}else Wa(t,-5.4,-3.2,n.accent,Math.PI/2),kn(t,6.8,-6,1.6);break;case"restoran":f("DAPUR & RUANG MAKAN"),m([-5.6,5.6]),_(7,1,.9,d("#c8ccd4",.3),0,.5,-6.8,t),[-2.4,-.8,.8,2.4].forEach(h=>{H(.3,.26,.32,d("#8a909c",.3),h,1.18,-6.8,t),Q(.05,d("#ff8020",.3,"#ff5000",2),h,1.02,-6.34,t,8)}),_(7.2,.5,1,d("#a8b0bc",.3),0,3.3,-7.4,t),[-5.2,5.2].forEach(h=>[-3.6,-.6].forEach(g=>{en(t,h,g,1.3,1.3,.9,d("#f4f0e8")),tn(t,h-1.05,g,Math.PI/2),tn(t,h+1.05,g,-Math.PI/2),H(.22,.14,.14,d("#fff"),h,1,g,t)}));break;case"istana":[-5.4,-3,3,5.4].forEach(h=>{_(1.1,3,.08,d(n.accent),h,3,-7.85,t),Q(.22,d("#8aa4b8",.3),h,3.2,-7.8,t,10)}),on(n,"#a81e2a",2.4,12,0,-1.5,.02);for(let h=0;h<3;h++)_(5-h*.9,.24,2.6-h*.5,d("#d8ccb0"),0,.12+h*.24,-6.6-h*.2,t);{let h=d("#8aa4b8",.25,"#6a4a00",.25,.8);_(1.2,.3,.9,h,0,1.05,-7,t),_(1.3,2.2,.25,h,0,2.1,-7.45,t),_(.9,1.5,.05,d("#a81e2a"),0,2.2,-7.3,t),Q(.2,h,0,3.35,-7.45,t),[-1,1].forEach(g=>_(.2,.55,.9,h,g*.68,1.35,-7,t))}n.work=[2.8,-3];break;case"pabrik":f("LINI PRODUKSI 1"),[-5.4,0,5.4].forEach(h=>Wo(t,h,-6.4,1.3)),_(12,.2,1,d("#3a3a42"),0,.9,-3.8,t);for(let h=-5.6;h<=5.6;h+=1.6)_(.1,.8,.8,d("#8a909c"),h,.4,-3.8,t);{let h=Array.from({length:8},()=>_(.5,.45,.6,d("#c8964a"),0,1.24,-3.8,n.scene));n.updates.push(g=>h.forEach((b,x)=>b.position.x=(g*.9+x*1.5)%12-6))}break;case"pelabuhan":case"bandara":f(e==="bandara"?"TERMINAL KEBERANGKATAN":"TERMINAL PENUMPANG"),_(12,3,.06,n.night?d("#1a2a5a",.3,"#0a1440",.8):d("#a8dcff",.2,"#60b0f0",.6),0,2.4,-7.92,t);for(let h=-6;h<=6;h+=2)_(.1,3,.12,l,h,2.4,-7.86,t);{let h=ni(e==="bandara"?"pesawat":"kapalFerry");h.root.position.set(-1,1.5,-7.7),h.root.scale.setScalar(.26),h.root.scale.z=.02,n.scene.add(h.root)}for(let h of[-5.6,-4.5,-3.4,3.4,4.5,5.6])tn(t,h,-4.6,0,n.accent);for(let h=0;h<5;h++)_(.55,.7,.3,d(["#c83a2a","#2a6ab0","#3a8a4a","#e8a020","#5a3a7a"][h]),-6.4+h*.7,.35,-2.6,t);break;case"pantai":case"sawah":case"hutan":if(e==="hutan"){for(let h=0;h<30;h++)ee(new uo(.8+n.r()),d("#5a4c3e",1),-8+n.r()*16,n.r()*4.5,-8,t);for(let h=0;h<14;h++)ee(new ht(.25,1+n.r(),6),d("#6a5a4a"),-7+h,5.3,-6-n.r(),t).rotation.x=Math.PI}else{m([-4,4]);for(let h=-7.6;h<=7.6;h+=.8)_(.08,6,.06,d("#7a5228"),h,3,-7.93,t)}e==="pantai"&&(f("SAUNG PANTAI"),ee(new qe(.45,.13,10,24),d("#f05a2a"),0,2.8,-7.8,t)),en(t,-4.6,-5,1.8,1,.55),tn(t,-6,-5,Math.PI/2),mi(t,5.6,0,-5.6,1),mi(t,6.6,0,-5,.8);{let h=bn("#ffa040",2.6,.5);h.position.set(-4.6,1,-5),n.scene.add(h),n.updates.push(g=>h.scale.setScalar(2.4+Math.sin(g*9)*.3)),Q(.14,d("#ffb040",.3,"#ff7000",2),-4.6,.75,-5,t)}break;case"stadion":f("RUANG GANTI PEMAIN");for(let h=-6.6;h<=6.6;h+=1.2)_(1.1,2.6,.5,d(n.accent,.5),h,1.3,-7.6,t),_(.06,.3,.06,d("#e8e8e8"),h+.3,1.4,-7.32,t);[-4.5,4.5].forEach(h=>_(3.6,.14,.6,d("#a8713a"),h,.55,-4.8,t)),Ko(t,6.6,2.62,-7.5),Ko(t,-6.6,2.62,-7.5);break;case"studio":{f("STUDIO 1 \u2014 SHOOTING"),_(8,4,.1,d("#28a850",1),0,2,-7.85,t),[-4.8,4.8].forEach(h=>{H(.05,.05,2.6,d("#222"),h,1.3,-4,t),_(.9,.7,.3,d("#1a1a20"),h,2.8,-4,t),_(.75,.55,.05,d("#fff8e0",.3,"#fff0c0",1.6),h,2.8,-3.83,t)}),_(.6,.45,.9,d("#1a1a20"),6,1.6,-2,t),H(.16,.2,.3,d("#333"),6,1.6,-2.55,t).rotation.x=Math.PI/2,H(.04,.04,1.4,d("#555"),6,.7,-2,t),tn(t,-5.8,-2.2,.5,"#a81e2a");break}case"lab":f("LABORATORIUM RISET"),m([-5.6,5.6]),[-3.6,3.6].forEach(h=>{en(t,h,-5.4,3,1,.95,d("#e8ecf0",.3));for(let g=0;g<5;g++){let b=["#30e080","#ff5090","#40b0ff","#ffd030","#b060ff"][g];ee(new ht(.14,.34,12),d(b,.1,b,.6),h-1.1+g*.5,1.17,-5.4,t),H(.04,.04,.18,d("#dff",.1),h-1.1+g*.5,1.4,-5.4,t)}}),sa(t,0,2,-7.6),Wo(t,0,-6.6);break;case"angker":p(-4),p(4),Er(t,-7.9,5.3,-7.8,2.2),Er(t,7.9,5.3,-7.8,2.2,Math.PI),Zn(t,6.4,-7.4,2,4,0,["#3a2a2a","#2a2a3a"]),Wa(t,-4.6,-5.6,"#3a2030",.2),en(t,4,-4,1.6,.9,.8,d("#2a1a14")),[3.5,4.5].forEach(h=>{H(.04,.04,.3,d("#e8e0c8"),h,1,-4,t);let g=bn("#ff9020",.9,.8);g.position.set(h,1.25,-4),n.scene.add(g),n.updates.push(b=>g.scale.setScalar(.8+Math.sin(b*13+h)*.2))});break}n.spooky&&e!=="angker"&&(Er(t,-7.9,5.3,-7.8,1.8),Er(t,7.9,5.3,-7.8,1.8,Math.PI))}function bp(n){let{mood:e,inside:t}=n,i=e===2,a=e===3,s=new ei,r=_0(n),o=Ea(r*11+5),l=vy[n.style][Math.floor((r-1)/40)%2],u=[{sun:"#fff2dc",si:2.1,hs:"#bcd8ff",hg:"#7a6a52",hi:1.15,sky:["#2a6ac8","#7ab4f0","#d8ecff","#ffffffcc"],stars:0},{sun:"#dfeaff",si:1.9,hs:"#bcd4f5",hg:"#5a6a72",hi:1.1,sky:["#33548f","#7fa8d8","#d6e6f5","#eef4facc"],stars:120},{sun:"#cfe0ff",si:2.35,hs:"#b9cdf5",hg:"#6a5a72",hi:2.05,sky:["#24477e","#46689f","#8fb0d4","#a8c2deaa"],stars:500},{sun:"#cfe0ff",si:2.1,hs:"#b0c4ee",hg:"#5a6072",hi:1.9,sky:["#2a4472","#46608e","#7d9cc0","#93aecbaa"],stars:500}][e],c=t&&(i||a)?1.35:1;s.add(new fi(u.hs,u.hg,u.hi*c));let m=new Nn(u.sun,u.si);if(t?m.position.set(3,10,6):m.position.set(e===1?-12:7,e===1?6:12,9),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),m.shadow.bias=-5e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:60}),s.add(m),t&&(i||a)){let h=new hs("#ffdcb0",28,22);h.position.set(0,4.5,-2),s.add(h)}if(i||a){let h=new Nn("#dfeaff",.85);h.position.set(-4,7,14),s.add(h),s.add(new wo("#aFC4e8",.35))}s.add(di(u.sky[0],u.sky[1],u.sky[2],u.sky[3],a?110:55,u.stars,r%17+1)),a&&(s.fog=new to("#2c3e5e",t?14:12,t?40:46));let f=new J;s.add(f);let p={s:f,scene:s,spec:n,r:o,wall:a?new ct(l[0]).multiplyScalar(.55).getStyle():l[0],trim:l[1],roof:l[2],accent:l[3],night:i,spooky:a,seats:[],work:[1.6,0],updates:[]};if(t?Ay(p,n.type):wy(p,n.type),np(f),a){let h=Array.from({length:16},(g,b)=>{let x=bn(b%2?"#bcd4ff":"#ffe2b8",.45+o()*.5,.55);return s.add(x),[x,(o()-.5)*14,.4+o()*3,-2-o()*5]});p.updates.push(g=>h.forEach(([b,x,y,S],M)=>b.position.set(x+Math.sin(g*.7+M)*.8,y+Math.sin(g*1.3+M*2)*.3,S)))}return s.userData.label=ip(n.type),{scene:s,spec:n,seats:p.seats,work:p.work,update:h=>p.updates.forEach(g=>g(h))}}function jo(n){n.traverse(e=>{let t=e;t.geometry?.dispose();let i=t.material;i&&!Array.isArray(i)&&i.map&&!e.isSprite&&(i.map.dispose(),i.dispose());let a=e;a.isDirectionalLight&&a.shadow.dispose()})}var xp={idea:E0(0,Ta("Tukang Bakso").id,0),hero:Sa,friend:xs,villain:y0},Ry=n=>n.look.gender==="anak"?.76:1;function pe(n,e,t,i=0,a=0,s=1){return n.root.visible=!0,n.root.position.set(e,a,t),n.root.rotation.set(0,i,0),n.root.scale.setScalar(s*Ry(n)),n}function vh(n,e,t=0){n.root.visible=!1;let i=Math.sin(e*1.9+t*1.7);n.body.position.set(Math.sin(e*.8+t)*.015,i*.022,0),n.body.rotation.set(i*.012,Math.sin(e*.6+t*2)*.04,Math.sin(e*.9+t)*.025),n.head.rotation.set(Math.sin(e*1.1+t)*.045,Math.sin(e*.55+t*2.3)*.16,Math.sin(e*1.3+t)*.04),n.arms.forEach((a,s)=>a.rotation.set(Math.sin(e*1.9+t+s*2.1)*.06,0,(s?1:-1)*.1+Math.sin(e*1.6+t+s)*.045)),n.elbows.forEach((a,s)=>a.rotation.set((s===1&&n.look.tool!=="none"?-.7:-.16)+Math.sin(e*1.9+t+s)*.05,0,0)),n.legs.forEach((a,s)=>a.rotation.set(Math.sin(e*.8+t+s*Math.PI)*.02,0,(s?1:-1)*.02)),n.knees.forEach(a=>a.rotation.set(.03+Math.max(0,i)*.02,0,0)),n.face((e*.31+t*.37)%1>.965?"happy":"normal")}function Cn(n,e,t=7,i=.5){let a=e*t;n.legs.forEach((s,r)=>s.rotation.x=Math.sin(a+r*Math.PI)*i),n.knees.forEach((s,r)=>s.rotation.x=Math.pow(Math.max(0,-Math.cos(a+r*Math.PI)),1.4)*i*1.6),n.arms.forEach((s,r)=>{s.rotation.x=-Math.sin(a+r*Math.PI)*i*.85,s.rotation.z=(r?1:-1)*.08}),n.elbows.forEach((s,r)=>s.rotation.x=-.35-Math.max(0,Math.sin(a+r*Math.PI))*.35),n.body.position.y+=Math.abs(Math.cos(a))*.055*i*2,n.body.position.x=Math.sin(a)*.03,n.body.rotation.set(.04+Math.sin(a*2)*.015,Math.sin(a)*.07,Math.sin(a)*.05),n.head.rotation.set(Math.sin(a*2)*.03,Math.sin(a*.5)*.06,Math.sin(a)*.03)}function Ka(n,e=.36,t=0){let i=Math.sin(t*1.9);n.body.position.y=-e+i*.018,n.body.rotation.set(i*.015,Math.sin(t*.7)*.05,Math.sin(t*1.1)*.03),n.head.rotation.set(Math.sin(t*1.2)*.05,Math.sin(t*.6)*.18,Math.sin(t*1.4)*.04),n.legs.forEach((a,s)=>a.rotation.set(-1.5+Math.sin(t*2.2+s*Math.PI)*.04,(s?1:-1)*.08,0)),n.knees.forEach((a,s)=>a.rotation.x=1.5+Math.max(0,Math.sin(t*3.1+s*Math.PI))*.12),n.arms.forEach((a,s)=>a.rotation.set(-.55+Math.sin(t*2.4+s*2)*.12,0,(s?1:-1)*.12)),n.elbows.forEach((a,s)=>a.rotation.x=-.7+Math.sin(t*2.8+s*1.6)*.14)}function oa(n,e,t=0){n.arms[0].rotation.set(0,0,-2.5-Math.sin(e*8+t)*.25),n.arms[1].rotation.set(0,0,2.5+Math.sin(e*8+t)*.25),n.body.position.y=Math.abs(Math.sin(e*6+t))*.16,n.face("happy")}function ii(n,e,t=0){let i=Math.abs(Math.sin(e*9+t));n.arms.forEach((a,s)=>a.rotation.set(-1.1,0,(s?-1:1)*(.1+i*.3))),n.elbows.forEach(a=>a.rotation.x=-.7),n.face("happy")}function Tn(n,e){n.arms[1].rotation.set(-1.45+Math.sin(e*7)*.08,0,0),n.elbows[1].rotation.x=0}function $n(n,e){n.face(Math.sin(e*11)+Math.sin(e*5.3)>.2?"talk":"normal"),n.arms[0].rotation.set(-.55-Math.sin(e*2.7)*.32,0,-.18-Math.sin(e*1.9)*.1),n.elbows[0].rotation.x=-.85-Math.sin(e*3.9)*.3,n.arms[1].rotation.set(-.45-Math.sin(e*2.7+2.4)*.28,0,.18+Math.cos(e*2.2)*.1),n.elbows[1].rotation.x=-.8-Math.cos(e*3.4)*.28,n.head.rotation.set(Math.sin(e*3.1)*.05,Math.sin(e*1.7)*.12,Math.sin(e*2.3)*.04),n.body.position.y+=Math.sin(e*3.4)*.012,n.body.rotation.z=Math.sin(e*1.8)*.03}function Ss(n,e){n.head.rotation.x=.42+Math.sin(e*1.6)*.04,n.body.position.y+=Math.sin(e*1.6)*.015,n.arms.forEach((t,i)=>t.rotation.x=-.25+Math.sin(e*1.6+i)*.05),n.head.rotation.z=Math.sin(e*1.5)*.06,n.face("squint")}function Mh(n,e){n.arms[1].rotation.set(-.9-Math.max(0,Math.sin(e*6))*.6,0,0),n.elbows[1].rotation.x=-.8+Math.sin(e*6)*.5,n.arms[0].rotation.set(-.6,0,.1),n.elbows[0].rotation.x=-.8}var Tr=(n,e,t,i)=>Math.atan2(t-n,i-e);function yp(n,e){let t=rp(e.idea),i=mh(t),a={hero:e.hero.name,friend:e.friend.name,villain:e.villain.name},s=op(t,a,e.style,e.vehicle);if(t.plot===26){let z=[["kota",0,!1],["ruko",3,!0],["rumah",3,!1],["sawah",3,!1],["rumah",0,!1],["hutan",3,!1],["bengkel",4,!1],["rumah",1,!0],["gedung",1,!1],["kota",2,!1],["stadion",0,!1]];s.forEach((L,he)=>{let[W,U,re]=z[he];L.place={type:W,style:U,mood:2,inside:re}})}let r=new mn(38,16/9,.1,900);n.shadowMap.enabled=!0;let o=new J,l=z=>{let L=Mr(z);return o.add(L.root),L},u={...e.hero},c=l(i.name.startsWith("Murid")?{...M0(u,i),gender:"anak"}:M0(u,i)),m=c.look.gender==="anak",f=l(m?{...e.friend,gender:"anak",outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a"}:e.friend),p=l(m?{...e.villain,gender:"anak",outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a",hat:"none",tool:"none",mustache:!1}:e.villain),h=[l(v0(Ta("Polisi"))),l(v0(na[1]))],g=Array.from({length:8},(z,L)=>l(dh(t.number*31+L))),b=Array.from({length:11},(z,L)=>{let he=dh(t.number*57+L,"anak");return l({...he,outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a"})}),x=l(v0(Ta("Guru SD"))),y=[c,f,p,...h,...g,...b,x],S=new J;o.add(S);let M=/Es/.test(i.name)?"es":/Bakso/.test(i.name)?"bakso":"makanan",T=hp(S,0,0,M),v=new J;S.add(v),en(v,0,0,2.2,.9,.95),sa(v,-.5,.99,0,Math.PI),mi(v,.55,.99,0,.35);let E=ni(t.vehicle==="sepeda"?"sepeda":"motor");S.add(E.root);let w=new J;S.add(w),_(.8,.5,.35,d("#6a3a1a"),0,.3,0,w),_(.82,.07,.37,d("#e8b840",.3,"#7a5a00",.5,.8),0,.45,0,w);let C=bn("#ffd860",1.8,.7);C.position.y=.5,w.add(C);let R=new J;S.add(R),_(.36,.3,.3,d("#e03a5a"),0,0,0,R),_(.38,.07,.32,d("#f8d850"),0,.02,0,R),_(.07,.32,.32,d("#f8d850"),0,0,0,R);let I=new J;S.add(I),_(.7,.55,.6,d("#8a5a2a"),0,.275,0,I);let N=["#ff2030","#2050ff"].map(z=>{let L=bn(z,3,.8);return S.add(L),L}),D=new J;S.add(D);let V=d("#3a5a7a",.5,void 0,1,.6);_(.14,2.6,.14,V,-1.7,1.3,0,D),_(.14,2.6,.14,V,1.7,1.3,0,D);let K=new J;K.position.set(-1.7,0,0),D.add(K);for(let z=0;z<7;z++)_(.07,2.2,.07,V,.3+z*.48,1.15,0,K);_(3.4,.1,.09,V,1.7,2.25,0,K),_(3.4,.1,.09,V,1.7,.25,0,K),_(3.4,.08,.08,V,1.7,1.25,0,K);let B=bn("#ffe9b0",2.6,.75);B.position.set(0,3.1,.3),D.add(B),_(.09,3.1,.09,V,0,1.55,.3,D),Q(.16,d("#fff2c8",.3,"#ffdf8a",2.2),0,3.15,.3,D,12);let G=new J;S.add(G);let ne=new Vt(new Dt(.07,.09,.42,12),d("#c8a028",.4,void 0,1,.7));ne.rotation.z=Math.PI/2,G.add(ne);let Z=bn("#fff0b8",1.5,.85);Z.position.set(.35,0,0),G.add(Z);let se=un(512,640,(z,L,he)=>{z.fillStyle="#f4ecd8",z.fillRect(0,0,L,he),z.strokeStyle="#6a4a2a",z.lineWidth=18,z.strokeRect(9,9,L-18,he-18),z.fillStyle="#24304a",z.textAlign="center",z.font="900 64px Arial, sans-serif",z.fillText("3 LANGKAH",L/2,110),z.font="800 72px Arial, sans-serif",z.fillText("1. PERIKSA",L/2,250),z.fillText("2. KUNCI",L/2,380),z.fillText("3. CATAT",L/2,510)}),Ee=new J;S.add(Ee);let Le=new Vt(new at(1.5,1.9),gn(se));Le.position.y=1.55,Ee.add(Le),_(1.6,2,.08,d("#6a4a2a"),0,1.55,-.05,Ee),_(.1,.7,.1,d("#6a4a2a"),-.6,.3,-.05,Ee),_(.1,.7,.1,d("#6a4a2a"),.6,.3,-.05,Ee);let Ge=new J;S.add(Ge);let le=new Vt(new ht(.16,.62,4),d("#ffffff",.9));le.rotation.x=Math.PI/2,le.scale.set(1.6,1,.35),Ge.add(le);let Pe=new Vt(new qe(1,.035,10,48),new qn({color:"#ffe9a8",transparent:!0,opacity:.8}));Pe.rotation.x=Math.PI/2,S.add(Pe);let Oe=(z,L,he)=>{let W=new J;return he(W),W.position.set(0,-.38,.05),W.visible=!1,z.elbows[L].add(W),W},Ze=z=>{H(.09,.07,.13,d("#f4f4f0",.35),0,.02,.06,z),H(.082,.082,.015,d("#7a3a1a",.25),0,.085,.06,z);let L=new Vt(new qe(.05,.014,8,18),d("#d83a4a",.4));L.position.set(.1,.02,.06),z.add(L),H(.12,.09,.02,d("#d83a4a",.4),0,-.05,.06,z)},$=Oe(f,1,Ze),ve=Oe(c,0,Ze),Ve=Oe(c,0,z=>{let L=d("#e8b840",.3,"#7a5a00",.4,.8),he=new Vt(new qe(.07,.02,8,20),L);he.position.set(0,.1,.06),z.add(he),_(.035,.22,.03,L,0,-.06,.06,z),_(.09,.035,.03,L,.04,-.15,.06,z)}),He=Oe(c,1,z=>{let L=d("#b8c0cc",.3,void 0,1,.7);H(.025,.03,.42,L,0,.08,.05,z);let he=new Vt(new qe(.075,.03,8,18,4.4),L);he.position.set(0,.33,.05),he.rotation.z=.8,z.add(he)}),tt=bn("#fff0b8",1.35,.85);tt.position.set(0,0,.34),c.parts.tool?.add(tt);let gt=new J;S.add(gt),[-.26,.26].forEach(z=>_(.07,2.7,.07,d("#9a6a36",.8),z,1.35,0,gt));for(let z=0;z<6;z++)H(.03,.03,.52,d("#b8843e",.8),0,.35+z*.42,0,gt).rotation.z=Math.PI/2;let fe=new J;K.add(fe);for(let z=0;z<9;z++){let L=new Vt(new qe(.07,.02,6,14),d("#8a94a4",.35,void 0,1,.7));L.position.set(2.75+Math.cos(z/8*Math.PI*2)*.34,1.15+Math.sin(z/8*Math.PI*2)*.3,.1),L.rotation.y=z*.7,fe.add(L)}fe.visible=!1;let Me=new J;S.add(Me),_(.62,.3,.34,d("#c83a2a",.5),0,.15,0,Me),_(.4,.06,.08,d("#7a2018",.5),0,.36,0,Me);let de=260,Be=Array.from({length:de*3},(z,L)=>Math.sin(L*127.1+311.7)*43758.5453%1).map(Math.abs),Ae=new cr(new at(.11,.07),new qn({side:Ct}),de),rt=["#ff3a5a","#ffd030","#30c8ff","#60e070","#c070ff"];for(let z=0;z<de;z++)Ae.setColorAt(z,new ct(rt[z%rt.length]));Ae.frustumCulled=!1;let Je=new cr(new _n(.012,.32,.012),new qn({color:"#a8c0ff",transparent:!0,opacity:.5}),de);Je.frustumCulled=!1;let pt=Array.from({length:10},()=>{let z=Q(.035,d("#ffd060",.3,"#ffa000",3),0,0,0,S,6);return z.castShadow=!1,z});S.add(Ae,Je);let vt=new Rn,Mt=(z,L,he,W)=>{z.visible=!0;for(let U=0;U<de;U++){let re=6-(Be[U*3+1]*6+L*he*(.7+Be[U*3]*.6))%6;vt.position.set((Be[U*3]-.5)*14,re,(Be[U*3+2]-.5)*10),vt.rotation.set(W?L*3+U:0,W?U:0,W?L*2+U*2:0),vt.updateMatrix(),z.setMatrixAt(U,vt.matrix)}z.instanceMatrix.needsUpdate=!0},X=new Map,$t=new Map,Et=new Map,Ft=z=>{let L=_0(z.place),he=X.get(L);return he||X.set(L,he=bp(z.place)),he},Ce=!1,Gt=0,j=(z,L,he,W=0,U=.12,re=36)=>{W+=Math.sin(Gt*.35)*.035,U+=Math.sin(Gt*.27+1)*.012,r.fov=re;let Ne=Math.tan(va.degToRad(re/2)),F=Ce?L*.66:L,ie=Math.max(he/(2*Ne),F/(2*Ne*r.aspect)),me=Gt%8/8,Te=me*me*(3-2*me);return Gt<8||Gt>=80?ie*=.88+Te*.24:ie*=1.06-Te*.12,r.position.set(z[0]+Math.sin(W)*Math.cos(U)*ie,Math.max(.35,z[1]+Math.sin(U)*ie),z[2]+Math.cos(W)*Math.cos(U)*ie),r.lookAt(...z),r.updateProjectionMatrix(),ie},ue=(z,L,he,W,U=0)=>{z.visible=!0,z.position.set(L,he,W),z.rotation.set(0,U,0)},P=z=>Math.min(s.length-1,Math.floor(z/aa));function A(z){let L=Tt(z,0,za-.001),he=P(L),W=s[he],U=L-he*aa,re=xt(U/aa),Ne=U>=3.2,F=xt((U-3.2)/3.6);Gt=L;let ie=U>1.6&&U<6.8;Ce=r.aspect<1,y.forEach((ge,Re)=>vh(ge,L,Re)),S.children.forEach(ge=>ge.visible=!1),pt.forEach(ge=>ge.visible=!1);let me=()=>{ie&&(W.speaker==="h"?$n(c,L):W.speaker==="f"?$n(f,L):W.speaker==="v"?$n(p,L):W.speaker==="c"&&g.concat(b).forEach((ge,Re)=>ge.root.visible&&ge.face(Math.sin(L*14+Re)>0?"talk":"happy")))},Te=W.speaker==="f"?f:W.speaker==="v"?p:c,Ie=(ge,Re)=>{let _e=ge.root.position;return j([_e.x,_e.y+1.85*ge.root.scale.y,_e.z],2.35,1.65,Re,.06)};if(W.action==="drive"||W.action==="cabin"){let ge=W.vehicle+W.place.mood,Re=[c,f,...W.speaker==="v"?[p]:[],g[0],g[1]],_e,je=10;if(W.action==="drive"){let et=$t.get(ge);if(!et){let Pt=pp(W.vehicle,W.place.mood),an=ni(W.vehicle);Pt.scene.add(an.root),$t.set(ge,et={...Pt,v:an})}_e=et.scene,et.update(L),et.v.update(L,!0);let Xt=et.medium==="air"?Math.sin(L*1.8)*.08:et.medium==="udara"?Math.sin(L*1.2)*.25:Math.sin(L*14)*.012,nn=Se(-1.2,.8,re);et.v.root.position.set(nn,et.baseY+Xt,0),et.v.root.rotation.set(et.medium==="air"?Math.sin(L*1.3)*.02:0,0,et.medium!=="darat"?Math.sin(L*1.5)*.02:0),_e.add(o);let xn=et.v.seats;Re.slice(0,xn.length).forEach((Pt,an)=>{let Mn=xn[an];pe(Pt,nn+Mn.p[0],Mn.p[2],Mn.ry,et.baseY+Xt+Mn.p[1],Mn.s),Mn.sit&&Ka(Pt,.36,L),an>0&&!Mn.sit&&W.vehicle.startsWith("kapal")&&(Pt.arms[1].rotation.z=2.3+Math.sin(L*5+an)*.3)}),me();let qt=et.v.length;if(!Ne)je=j([nn,et.baseY+1.8,0],qt*1.35,5.5,Se(.55,.15,xt(U/4.2)),Se(.26,.14,re),36);else{let Pt=Re[0].root.position;je=j([Pt.x,Pt.y+1.1,Pt.z],4.6,3,Se(-.2,.3,F),.12)}}else{let et=Et.get(ge);if(et||Et.set(ge,et=mp(W.vehicle,W.place.mood)),_e=et.scene,et.update(L),_e.add(o),Re.slice(0,et.seats.length).forEach((Xt,nn)=>{let xn=et.seats[nn];pe(Xt,xn.p[0],xn.p[2],xn.ry,xn.p[1],xn.s),xn.sit&&Ka(Xt,.36,L),Xt.head.rotation.y+=Math.sin(L*.8+nn)*.25}),me(),!Ne)je=j([0,1.7,-.8],10,4.2,Se(-.14,.14,re),.12,42);else{let Xt=Re.indexOf(Te);je=Ie(Re[Xt<0||Xt>=et.seats.length?0:Xt],Se(.3,.05,F))}}_e.fog&&Object.assign(_e.fog,{near:je,far:je+40}),n.render(_e,r);return}let ke=Ft(W),Xe=ke.scene;ke.update(L),Xe.add(o);let ce=ke.spec.type==="sekolah"&&ke.spec.inside,[lt,Ke]=ke.work,ye=[0,1.4,0],De=[8,4.4],ot=Se(-.22,.12,re),Ht=.16,Nt=Te,Ln=(ge=[])=>{let Re=ke.seats.map((_e,je)=>[_e,je]).filter(([,_e])=>!ge.includes(_e));b.forEach((_e,je)=>{let et=Re[je];et&&(pe(_e,et[0][0],et[0][1]+.12,Math.PI),Ka(_e,.3,L),_e.head.rotation.y=Math.sin(L*.8+je*2)*.2,je%4===1&&Math.sin(L*.9+je)>.6&&_e.arms[1].rotation.set(0,0,2.7))})},bi=(ge,Re=-2.6,_e=1.35)=>g.slice(0,ge).map((je,et)=>{let Xt=(et-(ge-1)/2)*_e;return pe(je,Xt,Re-et%2*.8,Tr(Xt,Re,0,.5)),je});if(t.plot===26){let Re=[0,2,4,6,9];Re.includes(he)&&ue(D,0,0,-2.2),K.rotation.x=0,B.material.opacity=.8,fe.visible=he>=6&&Re.includes(he),[$,ve,Ve,He].forEach(qt=>qt.visible=!1),c.parts.tool&&(c.parts.tool.visible=!0),tt.material.opacity=.85;let _e=(qt,Pt,an=.4)=>{let Mn=Se(qt,Pt,xt(U/7)),xi=Math.sign(Pt-qt)||1;return pe(c,Mn,an,xi>0?Math.PI/2:-Math.PI/2),Cn(c,L,6.8,.5),c.arms[1].rotation.set(-.95+Math.sin(L*2.1)*.1,0,.12),c.elbows[1].rotation.x=-.35,c.head.rotation.y=Math.sin(L*.9)*.3,Mn},je=(qt,Pt=-.6)=>bi(qt,Pt,1.5),et=[f,c,f,f,p,f,p,f,c,c,f];switch(he){case 0:{let qt=xt(U/1.1);K.rotation.x=-qt*1.25+Math.sin(Math.max(0,U-1.1)*9)*Math.exp(-Math.max(0,U-1.1)*2.2)*.08,pe(c,-.6,.6,.3),c.face("wow"),c.body.position.y+=Math.exp(-U*3)*.22,c.arms.forEach((an,Mn)=>an.rotation.z=(Mn?1:-1)*(.9+Math.sin(L*10)*.15)),c.parts.tool&&(c.parts.tool.visible=!1);let Pt=xt(U/3);ue(G,Se(-.1,.85,Pt),.12,1.1),G.rotation.set(0,0,-Pt*9),Z.material.opacity=.9,pt.forEach((an,Mn)=>{let xi=Tt(U/2.2);an.visible=U<2.6,an.scale.setScalar(2.2+xi*3),an.position.set(Math.cos(Mn*2.4)*(.5+xi*1.8),.25+xi*.8,-2.2+.6+Math.sin(Mn*2.4)*xi)}),ye=U<3?[-.6,1.7,.6]:[0,1.6,-.6],De=U<3?[3,2.3]:[8.5,4.6],ot=Se(-.15,.25,re),Ht=Se(.05,.24,re),Nt=c;break}case 1:{ue(I,-1.2,0,.35),pe(c,-1.2,.5,.7),Ka(c,.3,L),U<1.4&&(c.parts.tool&&(c.parts.tool.visible=!1),ue(G,-.55,.12,1.05),G.rotation.set(0,.6,0),c.body.rotation.x=.45*Math.sin(Tt(U/1.4)*Math.PI),c.arms[1].rotation.set(-1.15,0,.1));let qt=Se(4.2,.9,xt(U/3));pe(f,qt,.5,U<3?-Math.PI/2:-.85),U<3&&Cn(f,L),f.arms[1].rotation.set(-.85,0,.15),f.elbows[1].rotation.x=-.55,U<4.6?$.visible=!0:(ve.visible=!0,c.arms[0].rotation.set(-.85,0,-.15),c.elbows[0].rotation.x=-.6,c.face("happy")),pe(g[1],2.9,-.7,-.5),ii(g[1],L,1),ye=[0,1.45,.2],De=[5.4,3.3],ot=Se(-.3,.2,re),Nt=f;break}case 2:{K.rotation.x=-1.25,pe(p,1.6,.3,-.85),Tn(p,L),_e(-3,-.1,-.7),pe(f,-3.4,.5,.8),pe(g[2],3.3,-.5,-.6),ye=[0,1.5,-.2],De=[7.2,4],ot=Se(.35,-.2,re),Nt=p;break}case 3:{_e(-2.8,1.6,.5),c.face(U>4?"wow":"normal"),c.head.rotation.x=.3,pe(f,2.9,-.4,-.7),f.face("wow"),je(3,-1.4),ye=[0,1.4,-.2],De=[7.6,4.1],ot=Se(-.4,.3,re),Nt=c;break}case 4:{K.rotation.x=-.12+Math.sin(L*14)*.02*(U<2?1:0),_e(2.2,-.6,.7),ue(gt,1.55,0,-1.15),gt.rotation.x=-.3,pe(g[0],2.45,-.35,-.75),g[0].arms[1].rotation.set(-1.05,0,.35),g[0].elbows[1].rotation.x=-.25,pe(f,3.7,.5,-.7),pe(p,-3.1,-.3,.8),ye=[.4,1.45,-.2],De=[7.6,4.1],ot=Se(.3,-.3,re),Nt=g[0];break}case 5:{_e(-2.6,1.8,.5);let qt=U<3?Math.sin(L*22)>0?.9:.08:.03;tt.material.opacity=qt,c.face(U>3.2?"wow":"normal"),pe(f,3,-.5,-.7),f.face("wow"),pe(p,-3.4,-.6,.7),je(2,-1.6),ye=[0,1.4,-.2],De=[7.6,4.1],ot=Se(-.35,.35,re),Nt=c;break}case 6:{K.rotation.x=Se(-.9,-.05,xt(U/6)),pe(c,-1.9,-1.1,.55),c.parts.tool&&(c.parts.tool.visible=!1),He.visible=!0,Mh(c,L),c.head.rotation.x=.25,ue(Me,-1.15,0,-.55,.4),pe(f,1.5,-.4,-.7),f.face("happy"),pe(p,2.8,-1,-.9),pe(g[0],-3.4,-.2,.8),ii(g[0],L,2),pt.slice(0,6).forEach((qt,Pt)=>{let an=(L*1.8+Pt/6)%1;qt.visible=!0,qt.scale.setScalar(1),qt.position.set(-1.7+Math.cos(Pt*2.3)*an*.5,1.1+an*.5-an*an,-2.2+.35)}),ye=[-.6,1.35,-.9],De=[6,3.6],ot=Se(.45,-.1,re),Ht=.2,Nt=c;break}case 7:{tt.material.opacity=.3,ue(I,-.4,0,.35),pe(c,-.4,.5,.35),Ka(c,.3,L),Ss(c,L),pe(f,1.2,.4,-.8),f.arms[0].rotation.set(-.7,0,-.5),f.face("squint"),pe(p,3,-.8,-.6),ye=[.1,1.3,.2],De=[Se(6,3.8,re),3.1],ot=Se(.45,-.1,re),Nt=c;break}case 8:{ue(Ee,-1.7,0,-1.3,.25),pe(p,.1,-.8,-.4),Tn(p,L),pe(c,1.7,.1,-.8),c.head.rotation.x=Math.sin(L*2.2)*.12,pe(f,3,-.5,-.7),ii(f,L,1),je(3,-2),ye=U<2?[-1.3,1.6,-1.1]:[0,1.5,-.5],De=U<2?[3.2,2.7]:[6.8,3.9],ot=Se(.2,-.25,re),Nt=p;break}case 9:{K.rotation.x=0,B.material.opacity=1,pe(c,0,.5,.1),c.face("happy"),Ve.visible=!0,c.arms[0].rotation.set(0,0,-2.45+Math.sin(L*7)*.15),c.elbows[0].rotation.x=-.15,U>2&&(c.body.position.y+=Math.abs(Math.sin(L*6))*.13),[f,p].forEach((qt,Pt)=>{pe(qt,Pt?1.9:-1.9,.2,Pt?-.5:.5),ii(qt,L,Pt)}),g.slice(0,5).forEach((qt,Pt)=>{pe(qt,-3.4+Pt*1.7,-.9-Pt%2*.5,Math.sin(Pt)*.25),Pt%2?oa(qt,L,Pt):ii(qt,L,Pt)}),Mt(Ae,L,1.2,!0),ye=[0,1.6,-.4],De=[Se(6.4,9.2,re),4.4],ot=Se(-.35,.3,re),Ht=.18,Nt=g[0];break}default:{let qt=[c,f,p,g[0],g[1],g[2]],Pt=[0,-1.3,1.3,-2.6,2.6,-3.9];qt.forEach((xi,ca)=>{pe(xi,Pt[ca],.3-Math.abs(Pt[ca])*.18,-Pt[ca]*.05),xi.face("happy"),U>2&&ca>0&&xi.arms[ca%2].rotation.set(0,0,(ca%2?1:-1)*(2.4+Math.sin(L*7+ca)*.3))}),c.arms[0].rotation.set(0,0,-2.4+Math.sin(L*7)*.25);let an=U%4/4;ue(Pe,0,.25,.2),Pe.scale.setScalar(.6+an*3.4),Pe.material.opacity=.75*(1-an);let Mn=Se(-5,5.5,xt(U/7));ue(Ge,Mn,3.1+Math.sin(U*1.8)*.35,-.8),Ge.rotation.set(Math.sin(U*2)*.25,Math.PI/2,Math.sin(U*2.6)*.4),Mt(Ae,L,.7,!0),ye=[0,1.55+re*.5,-.3],De=[Se(5.2,10.5,xt((U-2)/5)),Se(3.4,5.8,xt((U-2)/5))],ot=Se(.15,0,re),Ht=Se(.06,.24,re),Nt=c;break}}me(),W.speaker==="c"&&ie&&$n(g[0],L);let Xt=Math.min(3,Math.floor(U/2)),nn,xn=et[he];Xt===1&&Nt.root.visible&&he!==0?nn=Ie(Nt,Tt(Nt.root.rotation.y*.45,-.55,.55)+Se(-.1,.1,F)):Xt===2&&xn.root.visible&&xn!==Nt&&![9,10].includes(he)?nn=Ie(xn,Tt(xn.root.rotation.y*.45,-.55,.55)+Se(.1,-.1,F)):Xt===3&&![0,10].includes(he)?nn=j(ye,De[0]*.78,De[1]*.9,-ot*.9,Ht+.05):nn=j(ye,De[0],De[1],ot,Ht),Xe.fog&&Object.assign(Xe.fog,{near:nn+1,far:nn+34}),n.render(Xe,r);return}switch(W.action){case"establish":{let ge=Se(-6,-.8,xt(U/6));pe(c,ge,.6,U<6?Math.PI/2:0),U<6&&Cn(c,L),g.slice(0,4).forEach((Re,_e)=>{let je=_e%2?1:-1,et=((_e*4+L*je*.9)%18+18)%18-9;pe(Re,et,-1.6+_e%3*.5,je*Math.PI/2),Cn(Re,L+_e,5.5,.4)}),ce&&Ln(),ye=[0,Se(2.8,2,re),-3],De=[Se(17,11,re),Se(9,6.4,re)],Ht=Se(.34,.1,re),ot=Se(-.45,.05,re),Nt=c;break}case"arrive":{let ge=xt(U/4.5),Re=ce?0:-.4,_e=ce?-5.4:0,je=Se(-6.5,Re,ge),et=Se(ce?-5.4:2,_e,ge);pe(c,je,et,ge<.98?Tr(-6.5,ce?-5.4:2,Re,_e):0),ge<.98?Cn(c,L):c.arms[0].rotation.z=-2.3-Math.sin(L*7)*.3,pe(f,Re+2,_e+(ce?.3:-.3),Tr(Re+2,_e,Re,_e)),ce?Ln():bi(3,-3),ye=[Re,1.4,_e],De=[9,4.6];break}case"talk":{let ge=ce?-4.6:.2;pe(c,-1.15,ge,1),pe(f,1.15,ge,-1),W.speaker==="c"&&bi(4),W.speaker==="v"&&pe(p,2.3,ge-.7,-1.1),W.speaker==="h"&&(f.head.rotation.x=Math.sin(L*3)*.08),ye=[0,1.55,ge],De=[5.6,3.3],ot=Se(-.25,.2,re);break}case"work":{["es","bakso","makanan"].includes(M)&&/Penjual|Tukang Bakso|Peracik/.test(i.name)&&!ke.spec.inside?(ue(T,lt-.4,0,Ke+.5),pe(c,lt-.4,Ke-.4,0)):(ue(v,lt-.2,0,Ke+.7),pe(c,lt-.2,Ke-.1,0)),Mh(c,L),c.face("happy"),c.head.rotation.x=.15+Math.sin(L*2)*.08,pe(f,lt-2.6,Ke+.4,Tr(lt-2.6,Ke,lt,Ke)),W.speaker==="f"&&Tn(f,L),ce&&Ln(),pt.slice(0,6).forEach((Re,_e)=>{let je=(L*1.5+_e/6)%1;Re.visible=!0,Re.position.set(lt-.2+Math.cos(_e*2.3)*je*.8,1.15+je*.7-je*je,Ke+.7+Math.sin(_e*2.3)*je*.4)}),ye=[lt-.9,1.35,Ke],De=[6,3.6],ot=Se(.45,-.1,re);break}case"teach":{let ge=ce?-6.2:-1.5,Re=-1.2+Math.sin(L*.7)*1.2;pe(c,Re,ge,.15),c.arms[0].rotation.set(0,0,-2-Math.sin(L*3)*.3),ce?Ln():g.slice(0,6).forEach((_e,je)=>{pe(_e,-3.5+je*1.4,1.2+je%2*.7,Math.PI)}),ye=[0,1.5,ce?-3:-.4],De=[11,5.4],Ht=.3,ot=Se(.3,-.2,re),Nt=c;break}case"study":{if(pe(x,-.6,ce?-6.2:-2,.2),x.arms[0].rotation.z=-2-Math.sin(L*2.5)*.3,ce){let ge=[6,5,7];[c,f,p].forEach((Re,_e)=>{let je=ke.seats[ge[_e]];pe(Re,je[0],je[1]+.12,Math.PI),Ka(Re,.3,L)}),Ln(ge),c.arms[1].rotation.set(0,0,U>3?2.7:.1),c.face("happy"),ye=[-.4,1.3,-2.6],De=[10,5],Ht=.3}else[c,f,p].forEach((ge,Re)=>pe(ge,-1.4+Re*1.4,.6,Math.PI)),ye=[0,1.4,0],De=[6,3.8];ot=Se(-.35,.15,re);break}case"sell":{let ge=ce?0:-1.2;ue(T,ge,0,.3,0),pe(c,ge,-.6,.35),c.face("happy"),Tn(c,L),c.arms[1].rotation.x=-.9-Math.sin(L*3)*.35,(ke.spec.type==="sekolah"?b:g).slice(0,4).forEach((_e,je)=>{let et=ge+1.9+je*1.05,Xt=xt((U-je*.4)/3),nn=Se(et+6,et,Xt);pe(_e,nn,.7+je%2*.3,-Math.PI/2+(Xt>.98?.45:0)),Xt<.98?Cn(_e,L+je,6,.4):je===0&&(Tn(_e,L),_e.face("happy"))}),ye=[ge+1.3,1.5,.2],De=[7.6,3.8];break}case"repair":{ue(E.root,.2,0,.2,.15),E.update(L,!1),pe(c,-.3,-.7,.3),Ka(c,.45,L),Mh(c,L),c.head.rotation.x=.3,pe(f,2.4,.4,-1.1),pe(g[0],-2.6,.4,1.1),W.speaker==="c"&&$n(g[0],L),U>5.5&&c.face("happy"),pt.forEach((ge,Re)=>{let _e=(L*2+Re/10)%1;ge.visible=Math.sin(L*6)>-.3,ge.position.set(.1+Math.cos(Re*1.9)*_e,.9+_e*.6-_e*_e*1.3,.5+Math.sin(Re*1.9)*_e*.5)}),ye=[0,1.2,0],De=[6,3.4],Nt=W.speaker==="c"?g[0]:Te;break}case"accuse":{pe(c,0,ce?-4.6:.6,0),c.face(U<3?"wow":"squint"),c.head.rotation.y=Math.sin(L*4)*.45,c.arms.forEach((Re,_e)=>Re.rotation.z=(_e?1:-1)*.7);let ge=ce?-4.6:.6;[...g.slice(0,5)].forEach((Re,_e)=>{let je=-2.1+_e*1.05,et=Math.sin(je)*3.1,Xt=ge-Math.cos(je)*2.2,nn=ce?b[_e]:Re;pe(nn,et,Xt,Tr(et,Xt,0,ge)),Tn(nn,L+_e),nn.face("angry")}),pe(p,3.6,ge+.8,-1.2),p.face("happy"),ke.spec.inside||Mt(Je,L,9,!1),ye=[0,1.4,ge-.5],De=[Se(10,7,re),4.6],ot=Se(-.4,.3,re),Nt=c;break}case"sad":{let ge=ce?-4.6:.5;ue(I,0,0,ge-.15),pe(c,0,ge,.2),Ka(c,.3,L),Ss(c,L),c.arms.forEach((Re,_e)=>Re.rotation.set(-.9,0,(_e?-1:1)*.15)),ke.spec.inside||Mt(Je,L,8,!1),ye=[0,1.3,ge],De=[Se(7,4,re),3.2],ot=Se(.5,-.15,re),Nt=c;break}case"help":{let ge=ce?-4.6:.4,Re=xt(U/3);pe(c,-.8,ge,.9);let _e=Se(5.5,.8,Re);pe(f,_e,ge,Re<.98?-Math.PI/2:-.9),Re<.98?(Cn(f,L),Ss(c,L)):(Tn(f,0),f.arms[1].rotation.x=-1.2,f.face("happy"),U>4.5?(Tn(c,0),c.arms[1].rotation.x=-1.1,c.face("happy")):c.face("wow")),ue(R,Se(_e-.5,-.1,xt((U-4)/1.5)),1.3,ge+.35),ce&&Ln(),ye=[0,1.45,ge],De=[6,3.5];break}case"praise":{let ge=ce?-4.6:.3;pe(c,0,ge,0),c.face("happy"),U>3&&oa(c,L),(ce?b:g).slice(0,7).forEach((_e,je)=>{let et=-2.2+je*.73,Xt=Math.sin(et)*3.6,nn=ge-Math.cos(et)*2.4;pe(_e,Xt,nn,Tr(Xt,nn,0,ge)*.6),je%2?ii(_e,L,je):oa(_e,L,je)}),pe(f,-1.7,ge+.5,.5),ii(f,L),Mt(Ae,L,1.4,!0),ye=[0,1.6,ge-.4],De=[Se(7,10,re),4.4],ot=Se(.35,-.25,re),Ht=.2,Nt=c;break}case"crime":{ue(w,.6,0,-.4);let ge=xt(U/3.2),Re=xt((U-4.6)/2.6),_e=U<4.6?Se(-5.5,-.2,ge):Se(-.2,7,Re);pe(p,_e,-.4,U<4.6?Math.PI/2-(ge>.98?.8:0):Math.PI/2),p.body.rotation.x=U<4.6?.28:.15,p.face("angry"),U<3.2?(Cn(p,L,4,.35),p.head.rotation.y=Math.sin(L*3)*.8):U<4.6?(Tn(p,L),p.arms[1].rotation.x=-1,p.face("happy")):(Cn(p,L,11,.8),ue(w,_e-.3,.9,-.1)),ye=[U<4.6?0:Se(0,3,Re),1.3,-.4],De=[6.4,3.6],ot=.15,Nt=p;break}case"chase":{let ge=-7+U*1.7;pe(p,ge+3.1,.2,Math.PI/2),Cn(p,L,12,.85),p.body.rotation.x=.2,p.head.rotation.y=Math.sin(L*2)>.4?-1.2:0,p.face("wow"),pe(c,ge,.5,Math.PI/2),Cn(c,L+.3,12,.85),c.body.rotation.x=.2,c.face("angry"),pe(f,ge-1.8,-.4,Math.PI/2),Cn(f,L+.7,11,.75),bi(5,-3.2,2.6).forEach(Re=>Re.face("wow")),ye=[ge+1.3,1.3,.2],De=[7.5,4],ot=Ne?Se(.9,.6,F):Se(-.2,.1,re),Ht=.12;break}case"arrest":{let ge=ce?-4.6:.3;pe(p,.2,ge,-.15),p.arms.forEach((_e,je)=>_e.rotation.set(.65,0,(je?-1:1)*.1)),Ss(p,L);let Re=h[0];pe(Re,Se(4.5,1.35,xt(U/2.2)),ge-.2,-.8),U<2.2?Cn(Re,L):(Tn(Re,0),Re.arms[1].rotation.x=-.8),pe(h[1],3.1,ge-1.2,-.5),pe(c,-1.7,ge+.2,.7),U>2.5&&Tn(c,L),c.face(U>5?"happy":"angry"),bi(4,-3.2,1.6),N.forEach((_e,je)=>{_e.visible=Math.floor(L*5+je)%2===0,_e.position.set(je?4.5:-4.5,2.6,-2.5)}),ye=[.2,1.5,ge],De=[6.6,3.8],Nt=W.speaker==="v"?p:W.speaker==="h"?c:Re;break}case"investigate":{let ge=-2.5+xt(U/5)*2.6;pe(c,ge,.2,U<5?1.2:.4),U<5&&Cn(c,L,3.5,.3),c.body.rotation.x=.22,c.arms[1].rotation.set(-1.1,Math.sin(L*2)*.4,0),c.head.rotation.y=Math.sin(L*1.7)*.5,pe(f,ge-1.5,-.6,1),f.face(U>5?"wow":"normal"),W.speaker==="f"&&Tn(f,L),ue(w,2.2,-.25,.3,.4);let Re=pt[0];Re.visible=!0,Re.scale.setScalar(2+Math.sin(L*8)*.6),Re.position.set(ge+1.2+Math.sin(L*2)*.5,.06,.5),ye=[ge+.6,1.2,0],De=[6,3.6],ot=Se(-.5,.2,re);break}case"discover":{let ge=ce?-4.6:.2;ue(w,.3,0,ge+.3),pe(c,-.9,ge,.8),pe(f,1.6,ge-.2,-.8),U>1.2?(c.face("wow"),f.face("wow"),c.arms.forEach((Re,_e)=>Re.rotation.z=(_e?1:-1)*.9),Tn(f,L)):c.head.rotation.x=.3,pt.forEach((Re,_e)=>{let je=(L*.7+_e/10)%1;Re.visible=U>1.2,Re.position.set(.3+Math.cos(_e*2.1+L)*.6,.5+je*1.6,ge+.3+Math.sin(_e*2.1+L)*.4)}),W.speaker==="c"&&bi(3),ce&&Ln(),ye=[.2,1.3,ge],De=[Se(7,4.6,re),3.4];break}case"confront":{let ge=ce?-4.6:.3,Re=xt(U/5);pe(c,Se(-3,-1.1,Re),ge,Math.PI/2-.35),pe(p,Se(3,1.1,Re),ge,-Math.PI/2+.35),c.face("angry"),p.face("angry"),U<5&&(Cn(c,L,3.5,.25),Cn(p,L+1,3.5,.25)),W.speaker==="v"?Tn(p,L):Tn(c,L),ce?Ln():bi(5,-3.4,1.7).forEach(_e=>_e.face("wow")),ye=[0,1.45,ge],De=[Se(8,5,re),3.2],Ht=.02,ot=Se(.35,-.3,re);break}case"apologize":{let ge=ce?-4.6:.3;pe(c,-.85,ge,.9),pe(p,.85,ge,-.9);let Re=Math.sin(Tt((U-.6)/3)*Math.PI)*.55,_e=W.speaker==="h"?c:p,je=_e===c?p:c;_e.body.rotation.x=Re,_e.face("squint"),U>4?[c,p].forEach(et=>{Tn(et,0),et.arms[1].rotation.x=-1.15,et.face("happy")}):je.face("normal"),ce?Ln():(pe(f,-2.6,ge-.4,.6),U>4&&ii(f,L)),ye=[0,1.45,ge],De=[5.6,3.4],Nt=_e;break}case"celebrate":{let ge=ce?-4.6:0;[c,f,p].forEach((Re,_e)=>{pe(Re,[0,-1.6,1.6][_e],ge+.4,0),oa(Re,L,_e*2)}),g.slice(0,6).forEach((Re,_e)=>{pe(Re,-4+_e*1.6,ge-1.6-_e%2*.6,Math.sin(_e)*.3),_e%3?oa(Re,L,_e):ii(Re,L,_e)}),Mt(Ae,L,1.6,!0),N.forEach((Re,_e)=>{let je=(L*.6+_e*.5)%1;Re.visible=!0,Re.position.set(_e?4:-4,3+je*2.5,-4),Re.scale.setScalar(.5+je*4),Re.material.opacity=1-je}),ye=[0,1.7,ge-.4],De=[Se(8,11,re),4.6],ot=Se(-.4,.35,re),Ht=.2,Nt=c;break}case"ending":{let ge=ce?-4.6:.3,Re=[c,f,p,h[0],x,g[0],g[1]],_e=[0,-1.3,1.3,-2.6,2.6,-3.9,3.9];Re.forEach((je,et)=>{pe(je,_e[et],ge-Math.abs(_e[et])*.2,-_e[et]*.05),je.face("happy"),U>2&&je.arms[et%2].rotation.set(0,0,(et%2?1:-1)*(2.4+Math.sin(L*7+et)*.3))}),Mt(Ae,L,.8,!0),ye=[0,1.5+re*.6,ge-.5],De=[Se(5,12,xt((U-3)/5)),Se(3.4,6.5,xt((U-3)/5))],ot=Se(.1,0,re),Ht=Se(.06,.26,re),Nt=c;break}}me();let ri;Ne&&U<6.8&&!["chase","establish","ending","celebrate","teach"].includes(W.action)&&Nt.root.visible?ri=Ie(Nt,Tt(-Nt.root.rotation.y*-.45,-.55,.55)+Se(-.08,.08,F)):ri=j(ye,De[0],De[1],ot,Ht),Xe.fog&&Object.assign(Xe.fog,{near:ri+1,far:ri+34}),n.render(Xe,r)}function Y(z,L){let he=Tt(L,0,za),{width:W,height:U}=z.canvas,re=P(Math.min(he,za-.001)),Ne=s[re],F=he-re*aa,ie=Math.min(W,U)/720;if(z.clearRect(0,0,W,U),!Ne.line||F<1.6||F>7.4)return;let me=Ne.line.split(" "),Te=40,Ie=`800 ${Math.round(Te*ie)}px Arial, sans-serif`;z.font=Ie,z.textAlign="left",z.textBaseline="middle";let ke=W*.88,Xe=[[]],ce=0,lt=z.measureText(" ").width;for(let ot of me){let Ht=z.measureText(ot).width;ce+Ht>ke&&Xe[Xe.length-1].length&&(Xe.push([]),ce=0),Xe[Xe.length-1].push(ot),ce+=Ht+lt}let Ke=Math.floor(Tt((F-1.6)/4.6)*me.length),ye=U-(Xe.length*Te*1.3+54)*ie,De=0;Xe.forEach((ot,Ht)=>{let Nt=ot.reduce((ri,es)=>ri+z.measureText(es).width,0)+lt*(ot.length-1),Ln=(W-Nt)/2,bi=ye+Ht*Te*1.3*ie;for(let ri of ot){let es=z.measureText(ri).width;z.lineWidth=8*ie,z.lineJoin="round",z.strokeStyle="rgba(0,0,0,.88)",z.strokeText(ri,Ln,bi),z.fillStyle=De===Ke?"#ffd83d":"#ffffff",z.fillText(ri,Ln,bi),Ln+=es+lt,De++}})}return{render:A,overlay:Y,setSize:(z,L)=>{n.setSize(z,L,!1),r.aspect=z/L,r.updateProjectionMatrix()},beats:s,idea:t,job:i,names:a,dispose(){X.forEach(z=>jo(z.scene)),$t.forEach(z=>jo(z.scene)),Et.forEach(z=>jo(z.scene)),jo(o)}}}function wr(n,e,t,i){let a=document.createElement("canvas");a.width=n,a.height=e,t(a.getContext("2d"),n,e);let s=new ls(a);return s.colorSpace=Dn,s.anisotropy=8,i&&(s.wrapS=s.wrapT=Ia,s.repeat.set(...i)),s}function Py(n,e,t,i,a,s){n.save(),n.translate(e,t),n.rotate(i),n.beginPath(),n.ellipse(a*.6,0,a*.5,s,0,0,Math.PI*2),n.stroke(),n.restore()}function Fi(n,e,t,i,a){n.fillStyle=a,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}var qo=(n,e,t,i=[4,2])=>wr(256,256,a=>{a.fillStyle=n,a.fillRect(0,0,256,256),a.lineWidth=5;let s=(r,o)=>{a.strokeStyle=e;for(let l=0;l<4;l++)Py(a,r,o,Math.PI/4+l*Math.PI/2,46,13);Fi(a,r,o,7,t)};[[64,64],[192,192]].forEach(([r,o])=>s(r,o)),[[192,64],[64,192]].forEach(([r,o])=>{a.strokeStyle=t,a.lineWidth=4,a.beginPath(),a.moveTo(r,o-20),a.lineTo(r+18,o+12),a.lineTo(r-18,o+12),a.closePath(),a.stroke(),a.lineWidth=5});for(let r=0;r<8;r++)Fi(a,r*32+16,0,4,e),Fi(a,r*32+16,128,4,e),Fi(a,0,r*32+16,4,e),Fi(a,128,r*32+16,4,e)},i),Yo=(n,e,t,i=[4,2])=>wr(256,256,a=>{a.fillStyle=n,a.fillRect(0,0,256,256);let s=(r,o,l,u)=>{a.strokeStyle=u,a.lineWidth=6,a.lineCap="round";for(let c=0;c<6;c++){let m=c*Math.PI/3;a.beginPath(),a.moveTo(r,o),a.lineTo(r+Math.cos(m)*l,o+Math.sin(m)*l),a.stroke()}Fi(a,r,o,5,t)};s(48,56,20,e),s(176,120,20,"#e8a9a0"),s(92,200,18,e),s(220,228,14,e)},i),_p=()=>wr(256,256,n=>{n.fillStyle="#4a2414",n.fillRect(0,0,256,256),n.save(),n.translate(128,128),n.rotate(-Math.PI/4);for(let e=-256;e<256;e+=48){n.fillStyle="#b87a3c",n.fillRect(-256,e,512,7),n.fillStyle="#1f0e08",n.fillRect(-256,e+9,512,12);for(let t=-256;t<256;t+=24)Fi(n,t,e+34,5,"#e3b87a"),Fi(n,t+12,e+41,2.5,"#c98a4a")}n.restore()},[3,2]),Mp=()=>wr(128,128,n=>{n.fillStyle="#f1dcc4",n.fillRect(0,0,128,128),n.fillStyle="rgba(214,98,45,0.65)",n.fillRect(0,0,128,44),n.fillRect(0,0,44,128),n.fillStyle="rgba(60,50,60,0.55)",n.fillRect(0,80,128,8),n.fillRect(80,0,8,128),n.fillRect(0,102,128,4),n.fillRect(102,0,4,128)},[5,3]);function Jo(n,e,t,i,a,s){return wr(n,e,r=>{r.fillStyle=t,r.fillRect(0,0,n,e),r.fillStyle=i,r.textAlign="center",r.textBaseline="middle",r.font=`900 ${s}px Arial, sans-serif`,a.forEach((o,l)=>r.fillText(o,n/2,e/2+(l-(a.length-1)/2)*s*1.05))})}var vp=()=>wr(128,192,n=>{n.fillStyle="#e8c4e4",n.fillRect(0,0,128,192),n.fillStyle="#4a2a63",n.font="900 24px Arial",n.textAlign="center",n.fillText("GLOWING",64,34),Fi(n,64,80,28,"#f8e6d0"),Fi(n,64,70,18,"#3a2418"),Fi(n,64,86,17,"#d89a72"),n.fillStyle="#4a2a63",n.font="900 26px Arial",n.fillText("KOK",64,140),n.fillText("DITOLAK",64,168)});var Zo=new O;function Ei(n,e,t,i,a,s){let r=2*Math.PI*a/4,o=Math.max(s-2*a,0),l=Math.PI/4;Zo.copy(e),Zo[i]=0,Zo.normalize();let u=.5*r/(r+o),c=1-Zo.angleTo(n)/l;return Math.sign(Zo[t])===1?c*u:o/(r+o)+u+u*(1-c)}var I0=class n extends _n{constructor(e=1,t=1,i=1,a=2,s=.1){let r=a*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:a,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,u=new O,c=new O(e,t,i).divideScalar(2).subScalar(s),m=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,h=m.length/6,g=new O,b=.5/r;for(let x=0,y=0;x<m.length;x+=3,y+=2)switch(l.fromArray(m,x),u.copy(l),u.x-=Math.sign(u.x)*b,u.y-=Math.sign(u.y)*b,u.z-=Math.sign(u.z)*b,u.normalize(),m[x+0]=c.x*Math.sign(l.x)+u.x*s,m[x+1]=c.y*Math.sign(l.y)+u.y*s,m[x+2]=c.z*Math.sign(l.z)+u.z*s,f[x+0]=u.x,f[x+1]=u.y,f[x+2]=u.z,Math.floor(x/h)){case 0:g.set(1,0,0),p[y+0]=Ei(g,u,"z","y",s,i),p[y+1]=1-Ei(g,u,"y","z",s,t);break;case 1:g.set(-1,0,0),p[y+0]=1-Ei(g,u,"z","y",s,i),p[y+1]=1-Ei(g,u,"y","z",s,t);break;case 2:g.set(0,1,0),p[y+0]=1-Ei(g,u,"x","z",s,e),p[y+1]=Ei(g,u,"z","x",s,i);break;case 3:g.set(0,-1,0),p[y+0]=1-Ei(g,u,"x","z",s,e),p[y+1]=1-Ei(g,u,"z","x",s,i);break;case 4:g.set(0,0,1),p[y+0]=1-Ei(g,u,"x","y",s,e),p[y+1]=1-Ei(g,u,"y","x",s,t);break;case 5:g.set(0,0,-1),p[y+0]=Ei(g,u,"x","y",s,e),p[y+1]=1-Ei(g,u,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ja=(n,e,t,i,a,s)=>wt(new I0(n,e,t,3,i),a,s),Ar=()=>new yt({color:"#e8b23e",roughness:.28,metalness:.55});function ky(){let n=new J,e=it("#d9aee0",.45),t=it("#ffffff",.45,vp());for(let i of[-.14,.14]){let a=wt(new _n(.26,.38,.14),e,[i,.22,0]);a.material=[e,e,e,e,t,e],n.add(a),n.add(wt(new qe(.06,.02,8,20),it("#c0345a"),[i*.4,.45,0],[1.2,.75,1]))}return n.add(ja(.66,.07,.34,.025,Ar())),n}function Ep(n){let e=new J;if(n==="ring")e.add(ja(.22,.13,.14,.02,it("#8e1b33",.4))),e.add(wt(new _n(.225,.012,.145),Ar(),[0,.02,0]));else if(n==="lapis"){e.add(ja(.6,.22,.28,.02,it("#1c5a3a",.45)));let t=wt(new at(.46,.17),it("#fff",.5,Jo(256,96,"#1c5a3a","#f3d68a",["LAPIS","HARAPAN"],34)),[0,0,.142]);e.add(t),e.add(ja(.68,.05,.34,.02,Ar(),[0,-.13,0]));for(let i of[-.07,.07])e.add(wt(new qe(.065,.022,8,20),Ar(),[i,.16,0]))}else if(n==="cake"){e.add(ja(.48,.1,.24,.02,it("#c3405a",.45),[0,-.02,0])),e.add(ja(.38,.09,.2,.02,it("#f6d9c6",.45),[0,.07,0])),e.add(ja(.58,.05,.3,.02,Ar(),[0,-.09,0]));for(let t of[-.06,.06])e.add(wt(new qe(.055,.018,8,20),Ar(),[t,.16,0]))}else if(n==="glowing"){let t=ky();t.position.y=-.06,e.add(t)}else if(n==="phone"){e.add(ja(.19,.36,.035,.016,it("#17161c",.25)));for(let t of[.13,.07])e.add(Ut(.022,it("#9aa4b0",.15),[-.05,t,-.022],[1,1,.4]));for(let t of[.13,.07])e.add(Ut(.022,it("#9aa4b0",.15),[.05,t,.022],[1,1,.3]))}else if(n==="mic")e.add(wt(new Dt(.025,.02,.24,14),it("#2b2b30",.35),[0,0,0])),e.add(Ut(.055,new yt({color:"#c9ced6",roughness:.35,metalness:.7}),[0,.15,0]));else if(n==="bloom"){let t=it("#fffdf4",.5);for(let i=0;i<6;i++){let a=i*Math.PI/3;e.add(Ut(.045,t,[Math.cos(a)*.055,Math.sin(a)*.055,0],[1.2,.75,.35],[0,0,a]))}e.add(Ut(.028,it("#e9b73a"),[0,0,.018]))}else if(n==="helmetBlue"){let t=new yt({color:"#5b86a8",roughness:.12,metalness:.15,side:Ct});e.add(wt(new Bt(.29,36,20,0,Math.PI*2,0,Math.PI*.62),t))}else if(n==="helmet"){let t=new yt({color:"#d81f26",roughness:.12,metalness:.15,side:Ct});e.add(wt(new Bt(.33,36,20,0,Math.PI*2,0,Math.PI*.62),t)),e.add(wt(new at(.34,.17),it("#fff",.3,Jo(256,128,"#d81f26","#ffffff",["PANTANG","MUNDUR"],48)),[0,.07,.335]));let i=it("#17151a",.6);e.add(wt(new qe(.22,.018,8,24,Math.PI),i,[0,-.08,.14],[1,1,1],[Math.PI,0,0]))}return e}var it=(n,e=.55,t)=>new yt({color:n,roughness:e,map:t??null,metalness:0});function wt(n,e,t,i,a){let s=new Vt(n,e);return t&&s.position.set(...t),i&&s.scale.set(...i),a&&s.rotation.set(...a),s.castShadow=!0,s.receiveShadow=!0,s}var wp=new Bt(1,36,24),Ut=(n,e,t,i=[1,1,1],a)=>wt(wp,e,t,[n*i[0],n*i[1],n*i[2]],a),Eh=null;function Cy(n){if(!Eh){let e=it("#22202a",.6),t=it("#3b2119",.35),i=it("#c9963f",.45),a=it("#ffffff",.6,_p()),s=(o,l=e,u=t,c={})=>({top:o,bottom:l,shin:l,shoe:u,...c}),r=it("#465a78",.75);Eh={green:s(it("#ffffff",.45,qo("#13806a","#d6d88a","#f0b95a"))),jacket:s(it("#2c3a55",.4)),maroon:s(it("#ffffff",.45,qo("#8c1f40","#e59aa0","#f2c87a",[5,3]))),brown:s(it("#ffffff",.5,qo("#5c3317","#d9a55c","#f3dca0"))),navy:s(it("#ffffff",.5,qo("#23406b","#9fc3e0","#e8d9a0"))),plaid:s(it("#ffffff",.55,Mp()),r,it("#e8e1d4",.5)),kebayaG:s(it("#ffffff",.38,Yo("#14806a","#f1ead0","#f2b84b")),e,i,{skirt:a}),kebayaM:s(it("#ffffff",.38,Yo("#7a1c41","#f0c8a0","#f2b84b")),e,it("#a9542f",.4),{skirt:a}),kebayaC:s(it("#ffffff",.45,Yo("#d9715a","#fbe6c8","#ffd36b")),e,i,{skirt:a}),mustard:s(it("#ffffff",.5,Yo("#c99330","#fbeec2","#fff")),e,i,{skirt:a}),casual:{top:it("#f1efe8",.6),fore:n,bottom:it("#263a63",.7),shin:n,shoe:n}}}return Eh}var Sp=new O(0,-1,0);function Tp(n,e,t,i,a){let s=e.clone().sub(n),r=va.clamp(s.length(),Math.abs(t-i)+.02,t+i-.002);s.normalize();let o=va.clamp((t*t+r*r-i*i)/(2*t*r),-1,1),l=a.clone().addScaledVector(s,-a.dot(s)).normalize(),u=s.clone().multiplyScalar(t*o).addScaledVector(l,t*Math.sqrt(1-o*o)),c=s.clone().multiplyScalar(r),m=new Gn().setFromUnitVectors(Sp,u.clone().normalize()),f=c.sub(u).normalize(),p=new Gn().setFromUnitVectors(Sp,f).premultiply(m.clone().invert());return[m,p]}var qa=class{root=new J;body=new J;torso=new J;head=new J;get headGroup(){return this.head}arms=[];legs=[];torsoMesh;skirt;eyes=[];brows=[];mouths={};helmets={};flower;tears=new J;props=new Map;skinMat;spec;outfit="";constructor(e){this.spec=e,this.skinMat=it(e.skin,.52);let t=this.skinMat;this.root.add(this.body),this.root.rotation.order="YXZ",this.torso.position.y=.9,this.body.add(this.torso);let i=(e.female?[[0,-.14],[.27,-.12],[.28,.04],[.23,.22],[.27,.42],[.25,.56],[.14,.65],[.085,.68]]:[[0,-.05],[.25,-.02],[.31,.14],[.31,.32],[.29,.48],[.25,.59],[.14,.66],[.085,.69]]).map(([s,r])=>new xe(s,r));this.torsoMesh=wt(new Da(i,40),t,[0,0,0],[1.02,1,.82]),this.torso.add(this.torsoMesh),this.torso.add(wt(new Dt(.09,.1,.16,20),t,[0,.7,0])),this.torso.add(wt(new qe(.105,.026,10,28),it("#e5cd8c",.5),[0,.66,.005],[1,1,1],[Math.PI/2+.15,0,0]));let a=it("#f2e3ad",.3);if(e.female){let s=new yt({color:"#f0c04a",roughness:.25,metalness:.5});for(let r of[-1,1])this.torso.add(wt(new Dt(.009,.009,.4,8),s,[r*.042,.46,.225],[1,1,1],[.04,0,r*.19]));this.torso.add(Ut(.035,s,[0,.27,.215],[1,1.4,.6]))}else for(let s=0;s<4;s++)this.torso.add(Ut(.018,a,[0,.54-s*.14,.247+(s>1?.012:-.002)]));for(let s of[1,-1]){let r=new J;r.position.set(s*.275,.53,0);let o=new J;o.position.y=-.31;let l=wt(new Mi(.09,.27,6,18),t,[0,-.15,0]),u=wt(new Mi(.075,.24,6,18),t,[0,-.13,0]),c=wt(new Dt(.082,.082,.05,18),it("#e5cd8c",.6),[0,-.25,0]),m=new J;m.position.y=-.33,m.add(Ut(.07,t,[0,-.015,0],[.9,1.15,.72])),m.add(Ut(.028,t,[-s*.052,.01,.028],[1,1.5,1],[0,0,s*.5]));for(let f=-1;f<=1;f++)m.add(Ut(.022,t,[f*.033,-.082,0],[1,1.7,1]));o.add(u,c,m),r.add(l,o),this.torso.add(r),this.arms.push({s:r,e:o,side:s,upper:l,fore:u,cuff:c})}for(let s of[1,-1]){let r=new J;r.position.set(s*.135,.9,0);let o=new J;o.position.y=-.42;let l=wt(new Dt(.135,.105,.42,20),t,[0,-.21,0]),u=wt(new Dt(.105,e.female?.07:.102,.42,20),t,[0,-.21,0]);o.add(Ut(.105,t,[0,0,0]));let c=new J;c.position.y=-.42,c.add(Ut(.11,t,[0,0,.055],[1,.72,1.55])),c.add(Ut(.112,it("#d8c9b0",.6),[0,-.042,.055],[1.02,.3,1.56])),o.add(u,c),r.add(l,o),this.body.add(r),this.legs.push({h:r,k:o,side:s,thigh:l,shin:u,shoe:c})}if(e.female){let s=[[.17,.12],[.2,.14],[.215,.4],[.25,.7],[.27,.86],[.24,.98]].map(([r,o])=>new xe(r,o));this.skirt=wt(new Da(s,40),t,[0,0,0],[1.05,1,.85]),this.body.add(this.skirt)}this.buildHead(),this.head.position.y=1.09,this.torso.add(this.head),this.root.scale.setScalar(e.scale??1),this.setOutfit(e.outfit),this.root.visible=!1}buildHead(){let e=this.spec,t=this.skinMat,i=.47,a=this.head;a.add(Ut(i,t,[0,0,0],[1.02,.95,.95]));let s=(v,E,w=0)=>{let C=1-(v/(i*1.02))**2-(E/(i*.95))**2;return i*.95*Math.sqrt(Math.max(0,C))+w},r=it("#fbf7f0",.25),o=it("#6a3a1f",.2),l=it("#160c08",.2),u=new qn({color:"#ffffff"});for(let v of[-1,1]){let E=v*.168,w=.005,C=new J;C.position.set(E,w,s(E,w,-.022)),C.rotation.y=Math.asin(E/i)*.75;let R=new J;R.add(Ut(.098,r,[0,0,0],[1.08,.88,.38]));let I=new J;I.add(Ut(.054,o,[0,0,.032],[1,1,.3])),I.add(Ut(.032,l,[0,0,.045],[1,1,.25])),I.add(wt(wp,u,[.018,.02,.055],[.012,.012,.006])),R.add(I);let N=wt(new Bt(.1,30,16,0,Math.PI*2,0,Math.PI/2),t,[0,0,0],[1.12,.93,.62]);R.add(N);let D=wt(new qe(.068,.014,8,20,Math.PI),l,[0,-.02,.045]);C.add(R,D),a.add(C),this.eyes.push({g:C,iris:I,lid:N,open:R,closed:D});let V=wt(new qe(.11,e.female?.014:.022,8,18,1.5),it(e.hairStyle==="gray"?"#4a4446":"#1c1210",.6),[E,.045,s(E,.145,.012)],[1,1,1],[0,Math.asin(E/i)*.8,Math.PI/2-.75]);a.add(V),this.brows.push(V),a.add(Ut(.095,t,[v*.475,-.04,-.03],[.55,1.15,.85])),a.add(Ut(.045,it("#b96a48",.6),[v*.515,-.04,-.005],[.35,1.1,.8]));let K=new Vt(new Yi(.075,24),new qn({color:"#d9443a",transparent:!0,opacity:e.female?.2:.1,depthWrite:!1}));if(K.position.set(v*.27,-.13,s(v*.27,-.13,.008)),K.rotation.set(.25,v*.62,0),a.add(K),e.freckles)for(let[G,ne]of[[.25,-.1],[.31,-.14],[.27,-.17]])a.add(Ut(.014,it("#c2463a",.5),[v*G,ne,s(G,ne,.002)],[1,1,.6]));let B=Ut(.026,new yt({color:"#d9f2ff",roughness:.05,emissive:"#6a8a9a"}),[v*.2,-.15,s(.2,-.15,.02)],[.8,1.4,.7]);this.tears.add(B),e.female&&a.add(Ut(.03,it("#fff8ee",.15),[v*.5,-.17,.01]))}a.add(this.tears),a.add(Ut(.072,it(new ct(e.skin).multiplyScalar(.93).getStyle(),.45),[0,-.105,s(0,-.1,.015)],[1.05,.95,.9]));let c=it("#7a2320",.45),m=it("#4a1210",.6),f=it("#fffaf0",.3),p=-.232,h=s(0,p,.004),g=()=>{let v=new J;return v.position.set(0,p,h),v.rotation.x=.42,a.add(v),v},b=g();b.add(wt(new qe(.085,.013,8,24,1.9),c,[0,.055,0],[1,1,1],[0,0,-Math.PI/2-.95]));let x=v=>new Yi(v,28,Math.PI,Math.PI),y=g();y.add(wt(x(.092),m,[0,.022,.006],[1,.72,1]));for(let v of[-1,1])y.add(wt(new _n(.042,.038,.008),f,[v*.023,.002,.012]));y.add(wt(new qe(.092,.009,8,24,Math.PI),c,[0,.022,.008],[1,.72,1],[0,0,Math.PI]));let S=g();S.add(wt(x(.072),m,[0,.022,.008])),S.add(wt(new _n(.085,.02,.008),f,[0,.01,.012])),S.add(Ut(.035,it("#c4524a"),[0,-.035,.002],[1.1,.5,.25]));let M=g();M.add(Ut(.035,m,[0,0,0],[1,1.1,.35]));let T=g();if(T.add(wt(new Mi(.011,.085,4,8),c,[0,0,.004],[1,1,1],[0,0,Math.PI/2])),this.mouths={smile:b,grin:y,open:S,o:M,flat:T},e.mustache)for(let v of[-1,1])a.add(Ut(.055,it("#2a1c18",.8),[v*.052,-.18,s(.05,-.18,.008)],[1.4,.45,.6],[0,0,-v*.3]));if(e.glasses){let v=it("#3a1c12",.3);for(let E of[-1,1])a.add(wt(new qe(.125,.015,8,32),v,[E*.172,0,.485],[1,.95,1],[0,E*.2,0])),a.add(wt(new _n(.015,.018,.46),v,[E*.475,.03,.22],[1,1,1],[0,E*.38,0]));a.add(wt(new _n(.09,.016,.016),v,[0,.025,.505]))}this.buildHair()}buildHair(){let e=this.spec,t=e.hairStyle==="none",i=this.head,a=new yt({color:e.hair,roughness:e.hairStyle==="gray"?.55:.27,metalness:.08}),s=(c,m,f,p,h=[1,1,1],g=a)=>{let b=new Bt(c,48,28,Math.PI/2+m,Math.PI*2-m*2,0,f),x=wt(b,g,p,h);return g.side=Ct,x},r=(c,m,f,p,h=[1,1,1],g=a)=>wt(new Bt(c,48,20,0,Math.PI*2,0,m),g,f,h,[p,0,0]),o=(c,m,f,p)=>i.add(Ut(c,a,m,f,p));if(!t){if(e.hairStyle==="swoop"||e.hairStyle==="short")i.add(s(.497,1.45,Math.PI*.6,[0,.02,-.035])),i.add(r(.5,Math.PI*.34,[0,.035,-.015],-.18,[1.03,1,1])),o(.27,[-.14,.36,.14],[1.55,.72,1.3],[.22,.2,.28]),o(.25,[.22,.35,.15],[1.2,.72,1.3],[.22,-.25,-.5]),o(.24,[.02,.45,-.02],[1.45,.75,1.35],[0,0,.1]);else if(e.hairStyle==="long"){i.add(s(.53,1.12,Math.PI*.72,[0,.015,-.05])),i.add(r(.515,Math.PI*.3,[0,.04,-.01],-.1)),o(.26,[-.2,.34,.14],[1.35,.68,1.3],[.2,.2,.55]),o(.26,[.22,.33,.13],[1.3,.68,1.3],[.2,-.2,-.55]);for(let c of[-1,1])o(.21,[c*.4,-.27,-.13],[.82,1.9,1],[.05,0,c*.1]);o(.4,[0,-.2,-.22],[1.15,1.25,.65],[0,0,0])}else if(e.hairStyle==="bun")i.add(s(.51,1.25,Math.PI*.67,[0,.02,-.035])),i.add(r(.505,Math.PI*.32,[0,.04,-.01],-.14)),o(.29,[-.13,.34,.12],[1.5,.7,1.3],[.2,.2,.3]),o(.23,[.25,.33,.12],[1.15,.72,1.3],[.2,-.2,-.55]),o(.25,[0,.12,-.47],[1.2,1,.9],[0,0,0]);else if(e.hairStyle==="gray"||e.hairStyle==="curly"){i.add(s(.5,1.4,Math.PI*.62,[0,.02,-.035])),i.add(r(.49,Math.PI*.33,[0,.05,-.02],-.2));let c=e.hairStyle==="curly"?34:30;for(let m=0;m<c;m++){let f=(m+.5)/c,p=Math.acos(1-f*.75),h=m*2.39996,g=.46,b=Math.sin(p)*Math.cos(h)*g,x=Math.sin(p)*Math.sin(h)*g*.95-.03,y=Math.cos(p)*g+.06;x>.22&&y<.3&&(y=.31),i.add(Ut(e.hairStyle==="curly"?.14:.125,a,[b,y,x],[1,.82,1]))}e.hairStyle==="curly"&&o(.2,[0,.46,.2],[1.6,.85,1.1],[.2,0,0])}else if(e.hairStyle==="hijab"){let c=it("#f2e3c4",.65);i.add(s(.54,1.02,Math.PI*.8,[0,.02,-.03],[1,1.02,1],c)),i.add(r(.525,Math.PI*.26,[0,.04,0],.02,[1.03,1,1.02],c)),i.add(wt(new Dt(.25,.42,.3,28),c,[0,-.48,-.03]))}}if(e.peci&&i.add(wt(new Dt(.34,.39,.25,36),it("#141216",.75),[0,.53,-.04],[1,1,1.05],[-.08,0,0])),e.pins){let c=new yt({color:"#f3c34f",roughness:.25,metalness:.6});for(let[m,f,p]of[[-.46,.2,.25],[-.49,.08,.2]]){for(let h=0;h<6;h++)i.add(Ut(.027,c,[m,f+Math.sin(h*Math.PI/3)*.045,p+Math.cos(h*Math.PI/3)*.045]));i.add(Ut(.025,c,[m-.02,f,p]))}}let l=new J,u=it("#fffdf4",.5);for(let c=0;c<6;c++){let m=c*Math.PI/3;l.add(Ut(.052,u,[Math.cos(m)*.065,Math.sin(m)*.065,0],[1.2,.75,.35],[0,0,m]))}l.add(Ut(.032,it("#e9b73a"),[0,0,.022])),l.position.set(-.47,.11,.27),l.rotation.y=-.85,i.add(l),this.flower=l;for(let[c,m]of[["red","#d81f26"],["blue","#2563c9"]]){let f=new J,p=new yt({color:m,roughness:.12,metalness:.15,side:Ct});f.add(r(.6,Math.PI*.44,[0,.07,-.02],-.16,[1.02,1,1.04],p)),f.add(s(.6,1.2,Math.PI*.6,[0,.07,-.02],[1.02,1,1.02],p));let h=it("#17151a",.6);for(let g of[-1,1]){let b=wt(new Mi(.016,.3,4,8),h,[g*.43,-.22,.1],[1,1,1],[.25,0,g*.18]);f.add(b)}if(f.add(Ut(.045,h,[0,-.43,.2],[1.3,.6,.8])),c==="red"){let g=Jo(256,128,"#d81f26","#ffffff",["PANTANG","MUNDUR"],48),b=wt(new Dt(.605,.622,.17,24,1,!0,-.5,1),new yt({map:g,roughness:.2}),[0,.36,-.08]);b.scale.set(1,1,1),f.add(b)}i.add(f),this.helmets[c]=f}}setOutfit(e){if(this.outfit===e)return;this.outfit=e;let t=Cy(this.skinMat)[e],i=e==="casual";this.torsoMesh.material=t.top;for(let a of this.arms)a.upper.material=t.top,a.fore.material=i?this.skinMat:t.top,a.cuff.visible=!i;for(let a of this.legs)a.thigh.material=t.bottom,a.shin.material=i?this.skinMat:t.shin,a.k.children[0].material=i?this.skinMat:t.shin,a.shoe.children[0].material=i?this.skinMat:t.shoe,a.shoe.children[1].visible=!i,a.thigh.visible=a.shin.visible=!t.skirt,a.k.children[0].visible=!t.skirt;this.skirt&&t.skirt&&(this.skirt.material=t.skirt)}pose(e,t){this.root.visible=!0,this.setOutfit(e.outfit??this.spec.outfit);let i=e.p??[0,0,0];this.root.position.set(...i),this.root.rotation.set(e.rx??0,e.ry??0,e.rz??0);let a=this.spec.skin.charCodeAt(2)+(i[0]+i[2])*3,s=Math.sin(t*2.1+a)*.006,r=e.hipY??.9;this.torso.position.y=r+s,this.torso.rotation.x=e.lean??0;let o=e.talk??0,l=e.head??[0,0,0];this.head.rotation.set(l[0]+Math.sin(t*7)*.035*o,l[1]+Math.sin(t*.9+a)*.03,l[2]+Math.sin(t*1.3+a)*.018);let u=[];for(let g of this.arms){let b=(g.side===1?e.l:e.r)??[g.side*.42,-.05,.03],x=new O(...b),y=e.armScale??1;g.s.scale.setScalar(y);let S=x.clone().sub(g.s.position).divideScalar(y).add(g.s.position),M=va.smoothstep(x.y,.3,.6),T=new O(g.side*(.9-M*.6),-.1-M*1.4,-.7+M*.3),[v,E]=Tp(g.s.position,S,.31,.33,T);g.s.quaternion.copy(v),g.e.quaternion.copy(E),u.push(x)}for(let g of this.legs){g.h.position.y=r;let b=(g.side===1?e.lf:e.rf)??[g.side*.15,.075,0],[x,y]=Tp(g.h.position,new O(...b),.42,.42,e.legPole?new O(...e.legPole):new O(g.side*.1,0,1));g.h.quaternion.copy(x),g.k.quaternion.copy(y);let S=x.clone().multiply(y);g.shoe.quaternion.copy(e.rx?new Gn:S.invert())}this.skirt&&(this.skirt.position.y=r-.9);let c=e.mouth??"smile";o&&(c=Math.sin(t*17)+Math.sin(t*9.3)>.1?"open":c==="open"?"smile":c),Object.keys(this.mouths).forEach(g=>this.mouths[g].visible=g===c);let f=(t+a*.37)%3.7<.13?1:e.lids??.08,p=e.look??[0,0];for(let g of this.eyes)g.open.visible=f<.9,g.closed.visible=f>=.9,g.lid.rotation.x=va.lerp(-.95,1.05,f),g.iris.position.set(p[0]*.036,p[1]*.025,0);let h=e.brow??0;if(this.brows.forEach((g,b)=>{let x=b===0?-1:1;g.position.y=.05+Math.max(0,h)*.035,g.rotation.z=Math.PI/2-.75+x*h*-.22}),this.helmets.red.visible=e.helmet==="red",this.helmets.blue.visible=e.helmet==="blue",e.helmet==="lap"&&(this.helmets.red.visible=!1),this.flower.visible=!!e.flower,this.tears.visible=!!e.tear,this.props.forEach(g=>g.visible=!1),e.hold){let g=this.props.get(e.hold);g||(g=Ep(e.hold),this.props.set(e.hold,g),this.torso.add(g)),g.visible=!0,e.holdAt?g.position.set(...e.holdAt):e.hold==="phone"||e.hold==="mic"||e.hold==="bloom"?g.position.copy(u[1]).add(new O(.01,.07,.07)):(g.position.copy(u[0]).add(u[1]).multiplyScalar(.5),g.position.z+=.07,g.position.y+=.03)}}};var we=(n,e,t,i=.3,a=1,s=0,r=0,o=!1)=>[n,e,t,i,a,s,r,o],Iy=[we("Buzz Cut Militer","cowok","buzz",.05,.92),we("Crew Cut Klasik","cowok","cap",.12,.98),we("Ivy League Rapi","cowok","sidepart",.15,1,.3),we("Side Part Gentleman","cowok","sidepart",.2,1.05,.6),we("Slick Back Klimis","cowok","cap",.35,1.02),we("Undercut Fade Fringe","cowok","undercut",.15,1.05,.5,.4),we("Undercut Quiff Tinggi","cowok","quiff",.15,1.15,0,.3),we("Pompadour Klasik","cowok","pompadour",.2,1.2),we("Pompadour Modern Fade","cowok","pompadour",.12,1.1,0,.2,!0),we("Quiff Berantakan Keren","cowok","quiff",.18,1.12,.4,.5),we("Spike Anime Runcing","cowok","spike",.15,1.1),we("Spike Pendek Santai","cowok","spike",.1,.95),we("Faux Hawk Tipis","cowok","mohawk",.15,.95),we("Mohawk Punk Tinggi","cowok","mohawk",.2,1.25,0,0,!0),we("Curtain Belah Tengah","cowok","curtain",.35,1.05),we("Curtain Korea Lembut","cowok","curtain",.45,1.1,.2),we("Bowl Cut Jamur","cowok","bowl",.3,1.08),we("French Crop Poni Rata","cowok","undercut",.1,1,0,0),we("Textured Crop Acak","cowok","spike",.12,1.02,.6,.6),we("Caesar Cut Pendek","cowok","cap",.1,1,.1),we("Keriting Pendek Rapi","cowok","curls",.15,1.05),we("Keriting Tebal Mengembang","cowok","curls",.25,1.25),we("Afro Bulat Klasik","cowok","afro",.2,1.2),we("Afro Besar Retro","cowok","afro",.25,1.35),we("Dreadlock Pendek","cowok","dread",.45,1.05),we("Dreadlock Panjang","cowok","dread",.9,1.1),we("Man Bun Atas","cowok","bun",.4,1.05),we("Top Knot Samurai","cowok","topknot",.3,1),we("Mullet Modern","cowok","mullet",.65,1.05,.3),we("Mullet Retro Panjang","cowok","mullet",.95,1.1,.5),we("Gondrong Lurus Bahu","cowok","long",.85,1.05),we("Gondrong Bergelombang","cowok","wavy",.95,1.12),we("Wavy Medium Santai","cowok","wavy",.5,1.08,.4),we("Shaggy Acak Medium","cowok","wavy",.55,1.15,.7,.5),we("Side Swept Poni Miring","cowok","sidepart",.3,1.08,1,.6),we("Asymmetric Undercut","cowok","undercut",.25,1.08,.8,1,!0),we("Two Block Korea","cowok","cap",.3,1.12,.2),we("Comma Hair Korea","cowok","curtain",.3,1.05,.8,.7),we("Spike Two Tone","cowok","spike",.18,1.12,0,.3,!0),we("Quiff Two Tone","cowok","quiff",.15,1.15,0,.4,!0),we("Pixie Cut Manis","cewek","cap",.18,1,.5,.3),we("Pixie Asimetris","cewek","undercut",.2,1.05,.9,1),we("Bob Pendek Rata","cewek","bob",.45,1.08),we("Bob Panjang Sebahu","cewek","bob",.7,1.1),we("Bob Keriting Mengembang","cewek","curls",.55,1.2),we("Bob Asimetris Miring","cewek","bob",.6,1.1,.6,.8),we("Poni Rata Klasik","cewek","long",.8,1.08,0),we("Poni Miring Manis","cewek","long",.85,1.08,1,.4),we("Curtain Bangs Cewek","cewek","curtain",.75,1.12),we("Layer Medium Berlapis","cewek","wavy",.75,1.15,.3),we("Shaggy Wolf Cut","cewek","wavy",.8,1.2,.6,.5),we("Keriting Medium Ceria","cewek","curls",.6,1.22),we("Afro Cewek Bulat","cewek","afro",.3,1.28),we("Cepol Atas Santai","cewek","bun",.35,1.05),we("Cepol Rendah Anggun","cewek","bun",.5,1),we("Space Buns Dua Cepol","cewek","spacebuns",.35,1.1,.2),we("Ekor Kuda Tinggi","cewek","ponytail",.85,1.08),we("Ekor Kuda Rendah","cewek","ponytail",.95,1.02),we("Kuncir Dua Ceria","cewek","twintail",.8,1.1),we("Kuncir Samping Manis","cewek","ponytail",.85,1.05,.5,.8),we("Lurus Panjang Berkilau","cewek","long",1.15,1.1),we("Lurus Sebahu Rapi","cewek","long",.75,1.05,.3),we("Bergelombang Panjang","cewek","wavy",1.15,1.18),we("Keriting Panjang Mengembang","cewek","curls",1,1.28),we("Kepang Satu Belakang","cewek","braid",.95,1.05),we("Kepang Dua Kanan Kiri","cewek","braid",.85,1.08,0,.5),we("Kepang Samping Anggun","cewek","braid",.9,1.05,.4,1),we("Hime Cut Jepang","cewek","long",1.05,1.12,0),we("Twin Tail Panjang Anime","cewek","twintail",1.15,1.15,.2),we("Ponytail Keriting","cewek","ponytail",.9,1.2),we("Bun Kepang Elegan","cewek","bun",.45,1.12,.2),we("Half Up Half Down","cewek","long",1,1.12,.3),we("Hijab Segi Empat Rapi","cewek","hijab",.4,1.08),we("Hijab Panjang Anggun","cewek","hijab",.8,1.12),we("Hijab Syari Lebar","cewek","hijab",1.15,1.18),we("Hijab Pastel Lembut","cewek","hijab",.65,1.1,0,0,!0),we("Dreadlock Cewek Panjang","cewek","dread",1,1.12),we("Mullet Cewek Keren","cewek","mullet",.8,1.12,.7,.6),we("Undercut Cewek Berani","cewek","undercut",.55,1.1,.8,1,!0),we("Bob Two Tone","cewek","bob",.6,1.12,.3,.3,!0),we("Spike Mohawk Mini","unisex","mohawk",.18,1.05,.3),we("Curtain Two Tone","unisex","curtain",.5,1.1,.2,.2,!0),we("Curly Fringe Santai","unisex","curls",.35,1.15,.4),we("Wavy Undercut","unisex","undercut",.4,1.12,.6,.5),we("Bowl Two Tone","unisex","bowl",.35,1.1,0,0,!0),we("Man Bun Keriting","unisex","bun",.5,1.18),we("Top Knot Keriting","unisex","topknot",.4,1.15),we("Ponytail Tinggi Sporty","unisex","ponytail",.75,1.05),we("Braid Mohawk","unisex","mohawk",.7,1.1,0,0,!0),we("Afro Puff Dua","unisex","spacebuns",.3,1.25),we("Shaggy Two Tone","unisex","wavy",.65,1.18,.8,.6,!0),we("Quiff Keriting","unisex","quiff",.25,1.2,.3),we("Pompadour Keriting","unisex","pompadour",.25,1.25),we("Side Part Keriting","unisex","sidepart",.3,1.15,.7),we("Long Layer Two Tone","unisex","long",1.05,1.15,.4,.2,!0),we("Bob Keriting Two Tone","unisex","curls",.65,1.25,.3,.2,!0),we("Buzz Line Design","unisex","buzz",.06,.95,0,.6,!0),we("Undercut Line Art","unisex","undercut",.2,1.05,.4,.8,!0),we("Spike Pelangi Aksen","unisex","spike",.22,1.18,.2,.4,!0),we("Mahkota Kepang","unisex","braid",.6,1.15,.2)],Ly=Iy.map(([n,e,t,i,a,s,r,o],l)=>({id:l+1,name:n,gender:e,top:t,len:i,vol:a,fringe:s,asym:r,accent:o})),Dy=n=>Ly[Math.max(1,Math.min(100,Math.round(n)))-1],wn=.4;function Ts(n,e,t="#17110f",i="#2e9a6a"){let a=Dy(e),s=n.head,r=new J;s.add(r);let o=d(t,.62),l=d(i,.55),u=d("#e6b04a",.5),c=a.vol,m=a.id*7919,f=()=>(m=m*16807%2147483647)/2147483647,p=(v=1.28,E=-.48,w=1.06,C=o)=>{let R=ee(new Bt(wn*w*c,28,14,0,Math.PI*2,0,v),C,0,.01,0,r);return R.rotation.x=E,R},h=(v,E,w,C,R=o)=>Q(C,R,v,E,w,r,12),g=(v,E=1.12,w=o)=>{if(v<.08)return;let C=w.clone();C.side=Ct,ee(new Dt(wn*1.06*c,wn*E*c,v,24,1,!0,Math.PI*.52,Math.PI*.96),C,0,-v/2+.06,-.02,r)},b=(v,E=7,w=.15,C=o)=>{for(let R=0;R<E;R++){let I=R/(E-1)-.5;ee(new Mi(.048,w+v*I*.22,4,8),C,I*.58*c,.28-v*I*.1,Math.cos(I*1.55)*wn*.97,r).rotation.set(-.32,0,v*.55)}},x=(v,E,w=o,C=!1)=>{for(let R=0;R<v;R++){let I=C?.25+f()*.5:f()*1.05,N=C?(R/v-.5)*2.4:f()*Math.PI*2,D=new O(C?(f()-.5)*.16:Math.sin(I)*Math.sin(N),Math.cos(I),C?-Math.sin(N)*.95:Math.sin(I)*Math.cos(N)).applyAxisAngle(new O(1,0,0),-.4).normalize();ee(new ht(.07*c,E*c,7),R%5===0&&a.accent?l:w,D.x*wn*1.05*c,D.y*wn*1.05*c,D.z*wn*1.05*c,r).quaternion.setFromUnitVectors(new O(0,1,0),D)}},y=(v,E,w=1.04,C=0)=>{for(let R=0;R<v;R++){let I=1-R/v*(1.45+C),N=Math.sqrt(Math.max(0,1-Math.min(1,I*I))),D=R*2.399,V=Math.sin(D)*N,K=Math.cos(D)*N;K>.55&&I<.6||h(V*wn*w*c,I*wn*w*c,K*wn*w*c,E*c,R%7===0&&a.accent?l:o)}},S=(v,E,w,C,R=o)=>{let I=new Ji(v.map(N=>new O(...N)));for(let N=0;N<E;N++){let D=N/(E-1),V=I.getPoint(D);h(V.x,V.y,V.z,w+(C-w)*D,R)}},M=(v,E,w)=>{for(let C=0;C<10;C++)h(v+(C%2?.035:-.035),-.1-C*(w/10),E,.095-C*.005,C%4===0&&a.accent?l:o);Q(.05,u,v,-.12-w,E,r,8)},T=()=>{if(!a.accent)return;let v=h(.2*c,.34*c,.24,.13,l);v.scale.set(.7,.5,1.5),v.rotation.set(-.5,.3,-.4)};switch(a.top){case"buzz":p(1.32,-.42,1.015),a.accent&&Ye([[.3,.28,.18],[.38,.05,.1],[.36,-.2,-.05]],.018,l,r,8);break;case"cap":p(),b(a.fringe,7,.1),g(a.len*.7),T();break;case"sidepart":{p(1.3,-.55,1.07);let v=h(.1,.36*c,.16,.24);v.scale.set(1.45,.55,1.05),v.rotation.z=-.28-a.fringe*.2,b(a.fringe,6,.12),g(a.len*.7),T();break}case"undercut":{p(1.18,-.5,1.09);let v=h(a.asym*.1,.4*c,.08,.27);v.scale.set(1.25,.62,1.3),v.rotation.z=-a.asym*.35,b(a.fringe,7,.16);let E=ee(new Dt(wn*1.02,wn*1,.22,28,1,!0,Math.PI*.15,Math.PI*1.7),d(t,.9).clone(),0,-.08,0,r);E.material.side=Ct,g(a.len*.9),T();break}case"spike":p(1.22),x(34,.26),b(a.fringe,5,.12),g(a.len*.6);break;case"mohawk":p(1.3,-.45,1),x(22,.34,o,!0),g(a.len);break;case"pompadour":{p(1.25,-.55,1.06);let v=h(0,.42*c,.14,.3);v.scale.set(1.05,.78,1.35),v.rotation.x=-.35,h(0,.34*c,-.14,.26).scale.set(1.1,.65,1.2),g(a.len*.7),T();break}case"quiff":{p(1.22,-.5,1.06);let v=h(.03,.44*c,.22,.24);v.scale.set(1.1,.85,1.1),v.rotation.set(-.55,0,-a.asym*.3),b(a.fringe,5,.1),g(a.len*.7),T();break}case"curtain":{p(1.32,-.5,1.08),[-1,1].forEach(v=>{let E=h(v*.2*c,.3*c,.3,.19);E.scale.set(.95,1.25,.8),E.rotation.z=v*.35,S([[v*.4,.08,.12],[v*.45,-.25,.08],[v*.4,-.25-a.len*.5,.1]],6,.11,.08)}),g(a.len),T();break}case"bowl":p(1.5,-.28,1.13),b(0,9,.09),g(.32),T();break;case"mullet":p(1.25),x(16,.16),b(a.fringe,6,.13),g(a.len,1.18);break;case"curls":p(1.25),y(85,.085,1.06,a.len*.55),b(a.fringe,5,.1),g(a.len*.8);break;case"afro":p(1.2),y(120,.13,1.22*c,.1);break;case"dread":{p(1.28);for(let v=0;v<26;v++){let E=Math.PI*.35+v/26*Math.PI*1.3,w=Math.sin(E),C=Math.cos(E);Ye([[w*.2,.4,C*.2],[w*.48*c,.12,C*.48*c],[w*(.5+f()*.08)*c,-.15-a.len*(.6+f()*.5),C*.5*c]],.04,v%6===0&&a.accent?l:o,r,8)}break}case"bun":{p(1.32),b(a.fringe,6,.1),g(a.len*.8),h(0,.55*c,-.1,.19*c);let v=ee(new qe(.12,.032,8,20),u,0,.44*c,-.08,r);v.rotation.x=Math.PI/2,T();break}case"topknot":{p(1.3,-.5,1.03),g(a.len*.7),h(0,.52*c,-.16,.14*c);let v=ee(new ht(.07,.3,8),o,0,.68*c,-.3,r);v.rotation.x=-.95,Q(.06,d("#b02020",.5),0,.47*c,-.14,r,8);break}case"ponytail":{p(1.32),b(a.fringe,6,.11);let v=a.asym*.34;S([[v,.34,-.34],[v*1.4,.45,-.58],[v*1.3,.02,-.66],[v,-a.len*.75,-.56]],15,.15,.05),Q(.08,u,v,.36,-.38,r,8),g(a.len*.35),T();break}case"twintail":{p(1.32),b(a.fringe,7,.11),[-1,1].forEach(v=>{S([[v*.38,.18,-.1],[v*.6,.02,-.06],[v*.56,-a.len*.6,0],[v*.48,-a.len*.95,.04]],14,.14,.05),Q(.07,u,v*.42,.16,-.08,r,8)}),g(a.len*.4);break}case"spacebuns":{p(1.32),b(a.fringe,7,.1),g(a.len*.7),[-1,1].forEach(v=>{h(v*.36*c,.44*c,-.04,.18*c,a.accent&&v>0?l:o),Q(.05,u,v*.32,.32,.05,r,8)});break}case"bob":{p(1.38),b(a.fringe,7,.11),g(a.len,1.16),[-1,1].forEach(v=>{let E=_(.14,a.len*.95,.16,o,v*.41*c,-a.len*.32,.14,r);E.rotation.z=v*a.asym*.12}),T();break}case"long":{p(1.34),b(a.fringe,7,.12),g(a.len,1.18),[-1,1].forEach(v=>S([[v*.4,.05,.1],[v*.46,-a.len*.45,.06],[v*.42,-a.len*.85,.1]],8,.11,.07)),T();break}case"wavy":{p(1.32),b(a.fringe,6,.12),g(a.len,1.2),[-1,0,1].forEach(v=>S([[v*.34,.05,v?.05:-.42],[v*.47,-a.len*.35,v?-.05:-.5],[v*.36,-a.len*.65,v?.05:-.42],[v*.46,-a.len*.95,v?-.02:-.48]],13,.12,.07)),T();break}case"braid":{if(p(1.34),b(a.fringe,6,.11),g(a.len*.45),a.asym>.75?M(.34,-.18,a.len):a.asym>.3?(M(-.4,-.06,a.len*.9),M(.4,-.06,a.len*.9)):M(0,-.42,a.len),a.id===100){let v=ee(new qe(.34,.075,10,32),o,0,.34,0,r);v.rotation.x=Math.PI/2-.25}break}case"hijab":{let v=d(t,.85).clone();v.side=Ct,ee(new Bt(wn*1.14*c,32,20,Math.PI*.5+1,Math.PI*2-2),v,0,.01,-.01,r),ee(new Bt(wn*1.15*c,32,10,0,Math.PI*2,0,.95),v,0,.01,-.01,r).rotation.x=-.12;let E=ee(new qe(wn*.9,.075,10,32),a.accent?l:v,0,-.03,wn*.6,r);E.scale.y=1.08,ee(new Dt(wn*.84,wn*(1.2+a.len*.45),a.len,28,1,!0),v,0,-.3-a.len/2,-.04,r),Q(.035,u,0,-.4,wn*.94,r,8);break}}return r}var Wt=(n,e,t)=>new O(n,e,t);function L0(n,e,t,i){let a=new Yn(n.map(([r,o])=>new xe(r,o))),s=new Li(a,{depth:e,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});return s.translate(0,0,-e/2),ee(s,t,0,0,0,i)}function ws(n="#2563c9"){let e=new J,t=d(n,.32,void 0,1,.15),i=d("#f2ead8",.4),a=d("#22242a",.55),s=d("#c8d2dc",.25,void 0,1,.8),r=[],o=.36,l=M=>{let T=new J;T.position.set(M,o,0),e.add(T),ee(new qe(.285,.075,12,36),a,0,0,0,T),H(.09,.09,.11,s,0,0,0,T,16).rotation.x=Math.PI/2;for(let v=0;v<5;v++){let E=_(.53,.04,.04,s,0,0,0,T);E.rotation.z=v*Math.PI/5}return r.push(T),T};l(-.82),l(.88),L0([[-1.08,.48],[-1.04,.86],[-.55,.94],[.08,.9],[.34,.66],[.34,.38],[-.32,.32],[-.92,.36]],.34,t,e),[-.165,.165].forEach(M=>{Q(.32,t,-.66,.66,M,e,18).scale.set(1.25,.78,.22);let v=_(.68,.06,.025,i,-.66,.6,M*1.32,e);v.rotation.z=.08}),_(1.15,.13,.42,a,-.22,.915,0,e),_(.5,.15,.4,a,-.58,.985,0,e),Q(.2,a,.34,.92,0,e,16).scale.set(.85,.38,.95),_(.26,.035,.34,s,-1.02,.95,0,e),_(.07,.13,.18,d("#c23a30",.3,"#7a1408",.7),-1.1,.8,0,e);let c=[Wt(-.8,1.14,.3),Wt(-.8,1.14,-.3)];c.forEach(M=>{Ye([[M.x+.16,.96,M.z*.72],[M.x+.1,M.y,M.z],[M.x-.14,M.y,M.z],[M.x-.2,.96,M.z*.72]],.026,s,e,10)}),_(.52,.06,.56,a,.36,.4,0,e),L0([[.14,.36],[.62,.36],[.58,.68],[.24,.76]],.24,t,e),L0([[.52,.32],[.82,.44],[.8,1.05],[.66,1.2],[.52,.98]],.38,i,e);let m=_(.045,.6,.09,t,.8,.8,0,e);m.rotation.z=-.1;let f=ee(new qe(.42,.06,10,24,Math.PI*.85),t,.88,o,0,e);f.rotation.z=Math.PI*.08,f.scale.z=1.5;let p=ee(new qe(.42,.055,10,24,Math.PI*.7),t,-.82,o,0,e);p.rotation.z=Math.PI*.45,p.scale.z=1.4,Ye([[.88,o,0],[.52,1.2,0]],.05,s,e,4),Ye([[.3,1.3,-.32],[.38,1.33,-.13],[.41,1.32,0],[.38,1.33,.13],[.3,1.3,.32]],.03,s,e,16);let h=[Wt(.33,1.31,.31),Wt(.33,1.31,-.31)];h.forEach(M=>{let T=H(.042,.042,.15,a,M.x,M.y,M.z,e,12);T.rotation.x=Math.PI/2}),[-1,1].forEach(M=>{Ye([[.38,1.33,M*.16],[.3,1.54,M*.36]],.016,s,e,4),Q(.075,s,.28,1.58,M*.38,e,14).scale.set(.45,1,1.25),Q(.032,d("#e8a13a",.3,"#a85e08",.8),.8,1.04,M*.24,e,8)});let g=H(.13,.15,.14,t,.7,1.18,0,e,20);g.rotation.z=Math.PI/2-.25;let b=Q(.11,d("#fff3cf",.15,"#ffe9a8",1.1),.77,1.2,0,e,16);b.scale.x=.45,_(.48,.3,.34,d("#3a3f47",.5,void 0,1,.4),-.18,.38,0,e),Ye([[.02,.3,.2],[-.55,.27,.25],[-.95,.32,.27]],.05,s,e,10);let x=H(.08,.095,.44,s,-.92,.34,.27,e,16);x.rotation.z=Math.PI/2-.08;let y=[Wt(-.34,.6,.36),Wt(-.34,.6,-.36)];y.forEach(M=>{let T=H(.035,.035,.18,a,M.x,.525,M.z*.94,e,10);T.rotation.x=Math.PI/2});let S=new J;return S.position.set(-.28,.36,.2),e.add(S),Ye([[0,0,0],[-.12,-.34,.16]],.026,a,S,2),S.rotation.x=-1.15,{root:e,wheels:r,grips:h,grabRails:c,pegs:y,kickstand:S,floorboards:[Wt(.3,.52,.26),Wt(.3,.52,-.26)],driverSeat:Wt(-.04,.535,0),passengerSeat:Wt(-.7,.638,0),exhaustTip:Wt(-1.16,.36,.27),update(M,T,v){r.forEach(w=>w.rotation.z=-M/o);let E=Tt(T,0,1)*.005;e.position.y=Math.sin(v*43)*E,e.rotation.x=Math.sin(v*1.7)*.01*Tt(T,0,1)}}}function Sh(n,e){let t=new J;n.head.add(t);let i=d(e,.22,void 0,1,.1),a=ee(new Bt(.46,32,18,0,Math.PI*2,0,1.5),i,0,.07,-.01,t);a.rotation.x=-.16;let s=ee(new qe(.45,.028,10,36),d("#f2ead8",.4),0,.07,-.01,t);s.rotation.x=Math.PI/2-.16,s.position.y=-.01;let r=_(.34,.03,.2,i,0,.2,.46,t);return r.rotation.x=.22,[-1,1].forEach(o=>Ye([[o*.4,-.05,.05],[o*.34,-.34,.12],[0,-.44,.16]],.02,d("#2a2c33",.6),t,6)),t}var Ny=()=>un(256,256,(n,e,t)=>{n.fillStyle="#a96a52",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=32){n.fillStyle=i%64?"#9d5f49":"#b4765c",n.fillRect(0,i,e,30),n.strokeStyle="rgba(70,35,20,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,i+31),n.lineTo(e,i+31),n.stroke();for(let a=i%64?16:0;a<e;a+=32)n.beginPath(),n.moveTo(a,i),n.lineTo(a,i+31),n.stroke()}},[5,2]),Uy=()=>un(256,256,(n,e,t)=>{n.fillStyle="#e6d9bd",n.fillRect(0,0,e,t),n.strokeStyle="rgba(120,95,60,.5)",n.lineWidth=3;for(let i=0;i<=e;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke(),n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke()},[6,3]);function Si(n=1,e=0){let t=new J;H(.13*n,.19*n,1.7*n,d("#6a4630",.9),0,.85*n,0,t,10);let i=["#3f9e4d","#57b25e","#2f8a45","#6cbf6a"];return[[0,2.5,0,.95],[-.75,2.15,.15,.7],[.75,2.2,-.1,.72],[-.4,2.95,-.2,.66],[.45,3,.15,.62],[0,2.1,.55,.6],[.1,3.35,0,.55]].forEach(([s,r,o,l],u)=>Q(l*n,d(i[(u+e)%i.length],.95),s*n,r*n,o*n,t,16)),t}function $o(n={}){let e=new J,t=d(n.wall??"#f0e3c8",.85),i=d("#fbf7ec",.7),a=d("#1e7a5c",.5,void 0,1,.3),s=n.gateX??0;_(7.4,3.1,3.4,t,0,1.55,-1.2,e),[-3.68,3.68].forEach(g=>{let b=L0([[-1.7,3.1],[1.7,3.1],[0,4.35]],.12,t,e);b.rotation.y=Math.PI/2,b.position.set(g,0,-1.2)});let r=gn(Ny(),.85);[-1,1].forEach(g=>{let b=_(8.1,.14,2.75,r,0,3.78,-1.2+g*1.02,e);b.rotation.x=g*.62}),_(8.15,.16,.34,d("#8a5340",.85),0,4.42,-1.2,e),_(7.7,.18,.24,i,0,3.08,.62,e),_(4.6,.12,1.5,d("#cbb490",.8),-.6,2.62,1.05,e),[-2.7,1.5].forEach(g=>H(.09,.11,2.6,i,g,1.3,1.65,e,12));let o=d(n.door??"#7a4a30",.6);_(1.06,2.15,.1,i,-.6,1.08,.52,e),_(.92,2,.12,o,-.6,1,.55,e),_(.62,.7,.05,d("#9fd0e8",.15,"#3a6a8a",.35,.4),-.6,1.55,.62,e),Q(.045,d("#d8b040",.3,void 0,1,.8),-.28,1,.64,e,8);let l=(g,b,x=1.25,y=1.35)=>{_(x+.14,y+.14,.09,i,g,b,.52,e),_(x,y,.11,d("#a8d4ec",.12,"#3a6a8a",.4,.4),g,b,.54,e),_(.05,y,.13,i,g,b,.55,e),_(x,.05,.13,i,g,b,.55,e),_(x+.3,.09,.22,i,g,b-y/2-.1,.58,e)};l(-2.55,1.75),l(1.65,1.75),l(3,1.75,.95,1.15),_(.16,.26,.16,d("#2e3238",.5),.25,2.15,.62,e),Q(.07,d("#ffe9b0",.3,"#ffca60",1.2),.25,2.15,.68,e,10);let u=ee(new at(8.6,3.4),gn(Uy(),.9),0,.02,2.2,e,!1);u.rotation.x=-Math.PI/2,_(1.7,.14,.7,i,-.6,.07,.95,e);let c=3.85,m=(g,b)=>{let x=b-g;if(!(x<=.05)){_(x,.62,.18,t,(g+b)/2,.31,c,e),_(x,.09,.26,i,(g+b)/2,.66,c,e);for(let y=g+.18;y<b-.05;y+=.34)_(.045,.85,.045,a,y,1.1,c,e);_(x,.06,.06,a,(g+b)/2,1.52,c,e)}};m(-4.3,s-1.15),m(s+1.15,4.3),[-1.15,1.15].forEach(g=>{_(.34,1.75,.34,t,s+g,.87,c,e),_(.46,.14,.46,d("#a96a52",.8),s+g,1.82,c,e),Q(.11,i,s+g,2,c,e,10)});let f=(g,b,x)=>{let y=new J;y.position.set(g,0,c),y.rotation.y=x,e.add(y);for(let S=0;S<=5;S++)_(.045,1.45,.045,a,b*(.12+S*.19),.78,0,y);[.18,.82,1.46].forEach(S=>_(1.05,.06,.06,a,b*.55,S,0,y))};f(s-1,1,-.85),f(s+1,-1,.12);let p=Si(1.15,n.seed??0);p.position.set(-4.9,0,2.6),e.add(p);let h=Si(.95,(n.seed??0)+2);return h.position.set(4.8,0,2.2),e.add(h),[-3.4,2.6,3.6].forEach((g,b)=>{Q(.42,d(b%2?"#57b25e":"#3f9e4d",.95),g,.34,.95,e,12).scale.y=.75;for(let x=0;x<5;x++)Q(.055,d(["#f2a7c3","#ffffff","#f6c453"][x%3],.7),g-.3+x*.15,.55+x%2*.12,1.28,e,8)}),e}function Ap(){let n=new ei;n.background=new ct("#8ac8f2"),n.add(di("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",70,0,7)),n.add(new fi("#cfe6ff","#7a6a52",1.35));let e=new Nn("#fff2dc",2.4);e.position.set(7,13,9),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:60}),n.add(e);let t=new Nn("#dcefff",.55);t.position.set(-6,5,10),n.add(t);let i=ee(new at(160,60),d("#69b45e",.95),0,-.03,-8,n,!1);i.rotation.x=-Math.PI/2;let a=ee(new at(160,7.5),d("#565a63",.9),0,0,1.6,n,!1);a.rotation.x=-Math.PI/2;for(let R=-40;R<40;R+=2.4)_(1.15,.02,.15,d("#f4ecd2",.8),R,.015,.4,n);let s=ee(new at(160,1.5),d("#e2d5b8",.92),0,.012,-2.15,n,!1);s.rotation.x=-Math.PI/2,_(160,.09,.18,d("#cfc0a0",.9),0,.045,-1.42,n);let r=["#f0e3c8","#e8f0e2","#f6e8d8","#eef0e4","#f0e3c8"];[-27,-18,-9,.6,10].forEach((R,I)=>{let N=$o({wall:r[I],gateX:I===3?0:I%2?1.6:-1.6,seed:I});N.position.set(R,0,-6.4),n.add(N)}),[-22.5,-13.5,-4.5,5.5].forEach((R,I)=>{let N=Si(1.25,I+1);N.position.set(R,0,-3.4),n.add(N)});for(let R=0;R<7;R++){let I=new J;I.position.set(-26+R*9,12.5+R%3,-30-R%2*6),n.add(I);for(let N=0;N<5;N++)Q(1+N%3*.45,d("#ffffff",1),N*1.15-2.2,N%2*.35,0,I,12).castShadow=!1}let o=ws();n.add(o.root);let l=new qa({skin:"#c98052",hair:"#17110f",hairStyle:"none",outfit:"plaid"}),u=new qa({skin:"#eaa878",hair:"#35200f",hairStyle:"none",outfit:"green"}),c=(R,I,N)=>{let D=R.headGroup.children.length;Ts({head:R.headGroup},I,N);let V=R.headGroup.children[D];V.scale.setScalar(1.13),V.position.y=.03};c(l,1,"#17110f"),c(u,15,"#2a1a12");let m=.78,f=.74;l.root.scale.setScalar(m),u.root.scale.setScalar(f),o.root.add(l.root,u.root);let p=[];for(let R=0;R<14;R++){let I=new yt({color:"#eef2f4",transparent:!0,opacity:.35,roughness:1}),N=ee(new Bt(.09,10,8),I,0,-10,0,n,!1);p.push(N)}let h=new mn(42,720/1280,.1,300),g=-15.5,b=.6,x=2.1,y=12.8,S=R=>Se(g,b,xt(Tt((R-x)/(y-x)))),M=R=>Math.abs(S(Math.min(y,R+.05))-S(Math.max(x,R-.05)))/(2*.05),T=.62,v=(R,I,N)=>{let D=R.clone().sub(I);return Wt(-D.z/N,D.y/N,D.x/N)},E=(R,I,N,D,V)=>{let K=v(R,I,N);K.y-=V;let B=Math.cos(-D),G=Math.sin(-D);return[K.x,K.y*B-K.z*G,K.y*G+K.z*B]},w=(R,I,N)=>{let D=v(R,I,N);return[D.x,D.y,D.z]},C=R=>{let I=S(R),N=M(R),D=xt(Tt((R-12.2)/1.1));o.root.position.x=I,o.root.position.z=.4,o.root.rotation.y=Math.sin(Tt(R/y)*Math.PI)*.02,o.update(I-g,Tt(N/1.6,0,1),R);let V=R<2.1?1:D;o.kickstand.rotation.x=Se(-1.15,0,V),o.root.rotation.x+=V*.03;let K=.07+Tt(N/1.6,0,1)*.02,B=o.driverSeat,G=o.grips.map(de=>Wt(de.x-.01,de.y+.07,de.z));l.pose({p:[B.x,B.y+Math.sin(R*2.2)*.006,B.z],ry:Math.PI/2,hipY:T,lean:K,l:E(G[1],B,m,K,T),r:E(G[0],B,m,K,T),lf:w(o.floorboards[1],B,m),rf:w(o.floorboards[0],B,m),head:[.02,D*.5+Math.sin(R*.9)*.04,0],mouth:R>13?"grin":"smile",helmet:"blue"},R);let ne=xt(Tt(R/1.8)),Z=xt(Tt((R-13.4)/1.6)),se=ne*(1-Z),Ee=Wt(-.98,0,.92),Le=o.passengerSeat,Ge=Ee.clone().lerp(Le,se);Ge.y+=Math.sin(se*Math.PI)*.16;let le=Se(.9,T,se),Pe=.03*se,Oe=o.grabRails.map(de=>Wt(de.x,de.y+.06,de.z)),Ze=xt(Tt((R-15.1)/.5)),$=Wt(Ge.x+.28,2.1+Math.sin(R*7)*.07,Ge.z+.5),ve=Wt(Ge.x+.05,.78,Ge.z+.36).lerp(Oe[0],se).lerp($,Ze),Ve=Wt(Ge.x+.05,.78,Ge.z-.36).lerp(Oe[1],se),He=Wt(-.9,.075,1.08).lerp(o.pegs[0],se),tt=Wt(-1.06,.075,.76).lerp(o.pegs[1],se);u.pose({p:[Ge.x,Ge.y+Math.sin(R*2.5+1.3)*.006*se,Ge.z],ry:Math.PI/2,hipY:le,lean:Pe,l:E(Ve,Ge,f,Pe,le),r:E(ve,Ge,f,Pe,le),lf:w(tt,Ge,f),rf:w(He,Ge,f),head:[Math.sin(R*2.4+1)*.02,(1-se)*.35+Math.sin(R*1.1+2)*.05,0],mouth:R>6?"grin":"smile"},R),p.forEach((de,Be)=>{let Ae=(R*2.2+Be/p.length)%1,rt=N>.12;de.visible=rt,rt&&(de.position.set(I+o.exhaustTip.x-Ae*(1.2+N),o.exhaustTip.y+Ae*.55,.4+o.exhaustTip.z+Math.sin(Be*7+R*3)*.05*Ae),de.scale.setScalar(.5+Ae*1.7),de.material.opacity=.32*(1-Ae))});let gt=Wt(I,1.15,.4),fe,Me=gt.clone();if(R<4.2){let de=xt(R/4.2);fe=Wt(I+Se(2.2,2.4,de),Se(2,1.85,de),Se(6.4,3.6,de)),Me=Wt(I-.35,1.35,.4)}else if(R<7.6)fe=Wt(I+.15,1.6,7),Me=Wt(I-.1,1.2,.4);else if(R<10.2){let de=xt((R-7.6)/2.6);fe=Wt(I+Se(-4,-3.2,de),Se(2.4,2.05,de),Se(5.2,4.5,de)),Me=Wt(I+.3,1.3,.4)}else if(R<12.8)fe=Wt(I+4.2,1.75,4.8),Me=Wt(I-.2,1.25,.4);else{let de=xt((R-12.8)/3.2);fe=Wt(I+Se(3.6,2.9,de),Se(2.1,1.9,de),Se(6.8,5.9,de)),Me=Wt(I-.15,1.3,.2)}h.position.copy(fe),h.lookAt(Me),e.position.set(I+7,13,9),e.target.position.set(I,0,0),e.target.updateMatrixWorld()};return C(0),{scene:n,camera:h,duration:16,update:C}}var Fy="#eedfbe",Oy="#4a8ac8",By="#2e6aa8",Hy="#fbf7ec",Gy="#a96a4a",Rp="#a8d4ec";function zy(){return un(512,512,(n,e,t)=>{n.fillStyle="#d8cbb2",n.fillRect(0,0,e,t);let i=64;for(let a=0;a<t/i;a++)for(let s=0;s<e/i;s++)n.fillStyle=(s+a)%2?"#e2d6bd":"#d2c2a4",n.fillRect(s*i+2,a*i+2,i-4,i-4)},[10,10])}function Vy(){return un(256,256,(n,e,t)=>{n.fillStyle=Gy,n.fillRect(0,0,e,t);for(let i=0;i<8;i++)for(let a=0;a<8;a++)n.fillStyle=(a+i)%2?"#b57a56":"#9c5f40",n.beginPath(),n.arc(a*32+16,i*32+30,17,Math.PI,0),n.fill()},[6,2])}function D0(){let n=new J,e=d(Fy,.85),t=d(Oy,.6),i=d(By,.6),a=d(Hy,.7),s=gn(Vy(),.85),r=ee(new at(30,26),gn(zy(),.95),0,0,2,n,!1);r.rotation.x=-Math.PI/2;let o=ee(new at(90,60),d("#69b45e",.95),0,-.04,-6,n,!1);o.rotation.x=-Math.PI/2;let l=new J;l.position.set(0,0,-10),n.add(l),_(17,3.1,3.6,e,0,1.55,0,l),_(17,2.9,3.6,e,0,4.55,0,l),_(17.3,.28,3.9,t,0,3.18,0,l),_(17.3,.24,3.9,t,0,6.05,0,l),[-1,1].forEach(B=>{let G=_(18.2,.16,3.1,s,0,6.95,B*1.15,l);G.rotation.x=B*.58}),_(18.3,.2,.4,d("#8a5340",.85),0,7.75,0,l);let u=new Yn([new xe(-2.2,6),new xe(2.2,6),new xe(0,7.6)]),c=ee(new Li(u,{depth:.25,bevelEnabled:!1}),e,0,0,1.7,l),m=H(.42,.42,.1,i,0,6.55,2,l,24);m.rotation.x=Math.PI/2,Q(.16,d("#f4ecd2",.5),0,6.6,2.08,l,12).scale.z=.4;let f=(B,G,ne=1.7,Z=1.5)=>{_(ne+.16,Z+.16,.1,a,B,G,1.82,l),_(ne,Z,.12,d(Rp,.15,"#3a6a8a",.35,.4),B,G,1.84,l),_(.06,Z,.14,a,B,G,1.85,l),_(ne,.06,.14,a,B,G,1.85,l),_(ne+.3,.1,.26,t,B,G-Z/2-.12,1.88,l)};[-6.8,-4.4,4.4,6.8].forEach(B=>{f(B,1.8),f(B,4.8)}),f(-2.2,4.8,1.3,1.4),f(2.2,4.8,1.3,1.4),[-5.6,5.6].forEach(B=>{_(1,2.2,.12,d("#7a4a30",.6),B,1.1,1.84,l),Q(.05,d("#d8b040",.3),B+.32,1.05,1.94,l,8)}),_(2.2,2.6,.14,d("#6a4028",.55),0,1.3,1.86,l),_(.08,2.6,.16,a,0,1.3,1.87,l),[-.55,.55].forEach(B=>_(.8,1.1,.16,d(Rp,.15,"#3a6a8a",.3),B,1.85,1.87,l)),_(5.4,.18,1.9,a,0,3.05,2.6,l),[-2.4,-.8,.8,2.4].forEach(B=>{H(.14,.16,3,a,B,1.5,3.3,l,12),_(.36,.5,.36,t,B,.25,3.3,l)});for(let B=0;B<3;B++)_(4.6-B*0,.14,.5,d("#e6dcc4",.9),0,.07+B*.14,4.1-B*.42,l);_(15.5,.16,1.25,a,0,3.32,2.35,l),_(15.5,.55,.1,t,0,3.85,2.95,l),_(15.5,.09,.16,a,0,4.16,2.95,l);for(let B=-7.4;B<=7.4;B+=.74)_(.09,.5,.12,a,B,3.85,2.96,l);[-7.2,-3.6,3.6,7.2].forEach(B=>_(.3,2.7,.3,t,B,4.7,2.85,l)),[-6,-3,3,6].forEach(B=>kn(l,B,2.55,.75));let p=new J;p.position.set(-9.6,0,-6.4),n.add(p);for(let B=0;B<11;B++)_(1.5,.14,.42,d("#e6dcc4",.9),0,.3+B*.3,2.2-B*.42,p);let h=_(.08,.08,5.4,i,-.8,2.6,.1,p);h.rotation.x=.62;let g=_(.08,.08,5.4,i,.8,2.6,.1,p);g.rotation.x=.62,_(.12,3.4,.12,t,-.8,1.7,-2,p),_(.12,3.4,.12,t,.8,1.7,-2,p);let b=new J;b.position.set(3.1,0,-3.6),n.add(b),H(2.05,2.2,.22,d("#cfd8dc",.8),0,.11,0,b,36),H(1.8,1.8,.3,d("#3f8a45",.95),0,.2,0,b,36);for(let B=0;B<26;B++){let G=B/26*Math.PI*2;Q(.09,d(["#f2a7c3","#ffffff","#e88bb0"][B%3],.7),Math.cos(G)*1.62,.42,Math.sin(G)*1.62,b,8),Q(.16,d("#57b25e",.95),Math.cos(G+.12)*1.45,.38,Math.sin(G+.12)*1.45,b,8).scale.y=.7}H(.55,.7,.35,a,0,.35,0,b,24),H(.045,.06,7.6,d("#e8ecef",.3,void 0,1,.7),0,4.1,0,b,10),Q(.11,d("#d8b040",.3,void 0,1,.8),0,7.98,0,b,10);let x=new at(1.9,1.15,18,8),y=un(256,160,(B,G,ne)=>{B.fillStyle="#d43a2e",B.fillRect(0,0,G,ne/2),B.fillStyle="#ffffff",B.fillRect(0,ne/2,G,ne/2)}),S=new Vt(x,new yt({map:y,side:Ct,roughness:.8}));S.position.set(.98,7.25,0),S.castShadow=!0,b.add(S);let M=x.attributes.position,T=M.array.slice(),v=new J;v.position.set(0,0,8.6),n.add(v);let E=B=>{_(.95,2.5,.95,e,B,1.25,0,v),_(1.15,.22,1.15,t,B,2.58,0,v),_(1,.4,1,i,B,.2,0,v),H(.09,.13,.22,d("#2e3238",.5),B,2.8,0,v,10),Q(.3,d("#ffffff",.35,"#fff2cc",.55),B,3.18,0,v,18)};E(-3.4),E(3.4);let w=(B,G)=>{let ne=Math.abs(G-B),Z=(B+G)/2,se=d("#23262c",.45,void 0,1,.4);_(ne,.55,.22,e,Z,.28,0,v);for(let Ee=Math.min(B,G)+.16;Ee<Math.max(B,G);Ee+=.32)_(.045,1.35,.045,se,Ee,1.2,0,v),ee(new ht(.05,.16,6),d("#c89838",.4,void 0,1,.6),Ee,1.95,0,v);_(ne,.06,.06,se,Z,1.82,0,v),_(ne,.06,.06,se,Z,.68,0,v)};w(-11,-3.9),w(3.9,11);let C=(B,G,ne)=>{let Z=new J;Z.position.set(B,0,0),Z.rotation.y=ne,v.add(Z);let se=d("#23262c",.45,void 0,1,.4);for(let Ee=0;Ee<=7;Ee++)_(.045,1.8,.045,se,G*(.15+Ee*.36),1.05,0,Z);[.25,1.05,1.85].forEach(Ee=>_(2.75,.07,.07,se,G*1.42,Ee,0,Z))};C(-2.9,1,-.95),C(2.9,-1,.55),[[-6.6,-4.6,1.25],[6.8,-4.8,1.15],[-8.6,1.5,1],[8.8,2.5,1.05]].forEach(([B,G,ne],Z)=>{let se=Si(ne,Z);se.position.set(B,0,G),n.add(se)}),[[-3.6,-5.2],[6.2,.6]].forEach(([B,G])=>{_(1.9,.12,.55,d("#cfd8dc",.8),B,.5,G,n),[-.75,.75].forEach(ne=>_(.18,.5,.5,d("#b8c4cc",.8),B+ne,.25,G,n))});let R=(B,G,ne)=>{_(ne,.3,.9,d("#3f8a45",.95),B,.15,G,n).scale.y=1;for(let Z=0;Z<Math.floor(ne*4);Z++)Q(.09,d(["#f2a7c3","#ffffff","#e88bb0","#f6c453"][Z%4],.7),B-ne/2+.25+Z*.24,.38,G+(Z%3-1)*.24,n,8)};R(-5.4,7.6,3.4),R(5.6,7.6,3.4),R(-5.8,-6.2,4.2),R(6,-6.2,4.2),[[-2.6,-1.2],[6.4,-1.4]].forEach(([B,G])=>{H(.05,.07,2.6,d("#2e3238",.5),B,1.3,G,n,8),Q(.17,d("#ffffff",.35,"#fff2cc",.6),B,2.75,G,n,12)});let I=new J;I.position.set(8.6,0,1.8),I.rotation.y=-Math.PI/2,n.add(I),_(6.4,2.7,2.6,e,0,1.35,-1.1,I),_(6.8,.16,3.4,d("#e8e2d2",.8),0,2.85,-.8,I);let N=_(6.4,.09,1.7,i,0,2.45,1.15,I);N.rotation.x=.28,Xa(I,-1.3,.55,3.6,"#a8713a");for(let B=0;B<4;B++)H(.26,.26,.09,d(["#5b9bd5","#e88bb0","#57b25e","#5b9bd5"][B],.6),-2.6+B*.85,.78,1.45,I,14),H(.05,.05,.75,d("#2e3238",.5),-2.6+B*.85,.38,1.45,I,8);Zn(I,2.15,.1,1.7,3,0,["#5b9bd5","#e88bb0","#57b25e","#f6c453","#8e6cc8"]),kn(I,-3.1,1.3,.9),kn(I,3.1,1.3,.9);let D=new J;D.position.set(-8.8,0,2.2),n.add(D);let V=_(3.2,.1,6.4,d("#cfd8dc",.5,void 0,1,.4),0,2.7,0,D);V.rotation.z=.1,[[-1.4,-3],[1.4,-3],[-1.4,3],[1.4,3]].forEach(([B,G])=>H(.06,.06,2.7,i,B,1.35,G,D,8)),["#2563c9","#2563c9","#2563c9"].forEach((B,G)=>{let ne=ws(B);ne.root.scale.setScalar(.92),ne.root.position.set(-.5+G%2*1,0,-2.1+G*2),ne.root.rotation.y=Math.PI/2+(G-1)*.06,D.add(ne.root)});for(let B=-3.2;B<=3.2;B+=.5)_(.05,.8,.05,i,1.85,.4,B,D);_(.06,.06,6.6,i,1.85,.82,0,D);let K=B=>{for(let G=0;G<M.count;G++){let ne=T[G*3],Z=T[G*3+1],se=(ne+.95)/1.9;M.setZ(G,Math.sin(B*5.2-se*5.5+Z*1.2)*.16*se),M.setY(G,Z+Math.sin(B*4.1-se*4)*.05*se)}M.needsUpdate=!0,x.computeVertexNormals()};return K(0),{root:n,update:K}}var Th=[{start:1.6,dur:2.7,speaker:"roy",text:"Astaga\u2026 cincin janjiku jatuh menggelinding!"},{start:9.6,dur:4,speaker:"ibu",text:"Roy, tenang. Ibu bantu, kita siapkan baik-baik."},{start:17.6,dur:3.9,speaker:"guru",text:"Di sekolah fokus belajar. Janji serius, sampaikan sopan."},{start:25.6,dur:2.8,speaker:"dimas",text:"Roy, kotaknya tertukar sama kotak bekal!"},{start:33.6,dur:2.8,speaker:"sinta",text:"Hujan gerimis\u2026 buketnya kubantu pegang, Roy."},{start:41.6,dur:3.9,speaker:"ibu",text:"Mikrofon mati? Pakai suara lantang, Nak, Ibu temani."},{start:49.6,dur:3.2,speaker:"roy",text:"Seserahan kususun, kata-kataku kulatih pelan-pelan."},{start:57.6,dur:3.5,speaker:"roy",text:"Aku takut ditolak\u2026 aku hampir menyerah."},{start:65.6,dur:3.5,speaker:"guru",text:"Ingat tiga langkah: tenang, jujur, berani."},{start:73.4,dur:3.6,speaker:"roy",text:"Sinta, setelah lulus nanti, maukah kamu serius denganku?"},{start:77.3,dur:3.6,speaker:"sinta",text:"Mau, Roy! Kita belajar dulu, janji setelah lulus."},{start:81.6,dur:2.6,speaker:"dimas",text:"Terima kasih semuanya! Jangan lupa subscribe, ya!"}],kp=Th.map(n=>({caption:"",speaker:n.speaker,line:n.text,action:"lamaran-roy"}));function Wy(){let n=new J;_(.34,.16,.3,d("#7a4a6a",.45),0,0,0,n),_(.36,.04,.32,d("#e8c040",.3,void 0,1,.7),0,.09,0,n),_(.28,.05,.24,d("#f6e8f0",.8),0,.1,0,n);let e=ee(new qe(.085,.022,10,24),d("#e8c040",.22,void 0,1,.85),0,.2,0,n);Q(.04,d("#bfe4ff",.15,"#7ac0e8",.9),0,.29,0,n,10);let t=new J;return t.position.set(0,.1,-.15),n.add(t),_(.34,.07,.3,d("#8a5a7a",.45),0,.035,.15,t),t.rotation.x=-1.9,{g:n,lid:t,ring:e}}function Cp(){let n=new J,e=ee(new ht(.24,.5,14,1,!0),d("#f2d8e4",.8),0,.05,0,n);e.rotation.x=Math.PI,e.material=e.material.clone(),e.material.side=Ct,H(.035,.045,.3,d("#3f8a45",.8),0,-.18,0,n,8);let t=["#f2a7c3","#ffffff","#e88bb0","#f6c453","#c9a7e8"];for(let i=0;i<9;i++){let a=i/9*Math.PI*2,s=i===8?0:.15;Q(.085,d(t[i%t.length],.65),Math.cos(a)*s,.34+i%3*.05,Math.sin(a)*s,n,10),Q(.035,d("#f6c453",.6),Math.cos(a)*s,.4+i%3*.05,Math.sin(a)*s+.05,n,8)}return n}function Pp(){let n=new J;H(.42,.36,.05,d("#c89838",.35,void 0,1,.6),0,0,0,n,24),_(.4,.22,.3,d("#5b9bd5",.55),-.12,.14,0,n),_(.42,.05,.32,d("#f2a7c3",.6),-.12,.27,0,n);let e=H(.16,.18,.16,d("#f6d9c6",.6),.24,.11,.05,n,18);Q(.05,d("#e88bb0",.6),.24,.22,.05,n,8);for(let t=0;t<5;t++)Q(.045,d("#f2a7c3",.65),-.3+t*.15,.05,.3,n,8);return n}function Xy(){let n=new J;return H(.028,.035,.34,d("#2b2b30",.4),0,.05,0,n,10),Q(.085,d("#c9ced6",.35,void 0,1,.6),0,.3,0,n,12),n}function Ky(){let n=new J;H(.02,.02,1.15,d("#5a4632",.6),0,.45,0,n,8);let e=ee(new Bt(1.05,24,10,0,Math.PI*2,0,Math.PI*.42),d("#5b9bd5",.55),0,.98,0,n);return e.material=e.material.clone(),e.material.side=Ct,Q(.05,d("#f4ecd2",.5),0,1.48,0,n,8),n}function jy(){let n=new J;return _(.42,.2,.32,d("#57b25e",.55),0,0,0,n),_(.44,.06,.34,d("#f4ecd2",.6),0,.13,0,n),Q(.09,d("#f6c453",.6),-.1,.2,0,n,10),n}function N0(n,e){let t=new J;t.position.set(0,1.32,-.34),n.body.add(t),_(.52,.68,.26,d(e,.75),0,0,0,t),_(.4,.3,.08,d("#f4ecd2",.7),0,-.12,-.16,t),_(.54,.1,.28,d("#2e3238",.6),0,.36,0,t),[-1,1].forEach(i=>Ye([[i*.2,.3,.1],[i*.34,.05,.3],[i*.3,-.3,.12]],.035,d(e,.8),t,8))}function qy(n){_(.09,.42,.03,d("#3a4a6a",.6),0,1.42,.26,n.body).rotation.x=.06,Q(.035,d("#5b9bd5",.4),-.17,1.52,.25,n.body,8)}function As(n,e){let t=new J,i=ee(new at(26,20),d(e,.95),0,0,2,t,!1);return i.rotation.x=-Math.PI/2,_(18,7.5,.3,d(n,.9),0,3.75,-3.6,t),_(18,.5,.34,d("#5b9bd5",.7),0,.25,-3.58,t),t}function Rs(n,e,t,i=1.9,a=2,s=!1){_(i+.18,a+.18,.12,d("#fbf7ec",.7),e,t,-3.42,n),_(i,a,.14,d(s?"#7ab8e8":"#a8d4ec",.15,"#3a6a8a",s?.55:.4),e,t,-3.4,n),_(.07,a,.16,d("#fbf7ec",.7),e,t,-3.39,n),_(i,.07,.16,d("#fbf7ec",.7),e,t,-3.39,n),s&&(Q(.17,d("#fff6d8",.4,"#ffe9a0",1.2),e+i*.28,t+a*.3,-3.3,n,12).scale.z=.3)}function Qo(n,e,t){en(n,e,t,2.6,1,.95,d("#fbf7ec",.8)),["#5b9bd5","#f2a7c3","#57b25e","#c9a7e8"].forEach((s,r)=>{let o=e-.95+r*.63;_(.5,.34,.42,d(s,.55),o,1.17,t,n),_(.52,.06,.44,d("#f4ecd2",.6),o,1.37,t,n),Q(.07,d("#f2a7c3",.65),o,1.46,t,n,8)});let a=Cp();a.position.set(e+1.15,1.15,t),a.scale.setScalar(.9),n.add(a)}function el(n,e,t,i=7){let a=["#f2a7c3","#ffffff","#5b9bd5","#f6c453","#57b25e"];for(let s=0;s<=22;s++){let r=-i/2+s/22*i;Q(.09,d(a[s%a.length],.65),r,e-Math.sin(s/22*Math.PI)*.55,t,n,8)}}function Ip(){let n=new ei;n.background=new ct("#8ac8f2"),n.add(di("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",60,0,5)),n.add(new fi("#dff0ff","#8a7a5e",1.5));let e=new Nn("#fff2dc",2.5);e.position.set(7,13,10),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.5,far:60}),n.add(e),n.add(e.target);let t=new Nn("#dcefff",.65);t.position.set(-6,5,10),n.add(t);for(let j=0;j<6;j++){let ue=new J;ue.position.set(-22+j*9,12+j%3,-34-j%2*6),n.add(ue);for(let P=0;P<5;P++)Q(1+P%3*.45,d("#ffffff",1),P*1.15-2.2,P%2*.35,0,ue,12).castShadow=!1}let i=D0();n.add(i.root);let a=[],s=As("#f3ead2","#d8c8a8");Rs(s,-3.4,3.4),Rs(s,3.6,3.4,1.5,1.7),Wa(s,-2.6,-2.2,"#5b9bd5",0,3),Qo(s,2.2,-1.6),kn(s,4.6,-2.4,1.2),el(s,5.6,-3.3,8),n.add(s),a[1]=s;let r=j=>{let ue=As("#eef2e2","#d8cbb2");if(Rs(ue,-4.6,3.6,1.6,2.2),Rs(ue,4.6,3.6,1.6,2.2),j){_(5.6,2.5,.1,d("#5c3a20",.7),0,3.3,-3.4,ue);let P=un(1024,460,(A,Y,be)=>{A.fillStyle="#1f4a36",A.fillRect(0,0,Y,be),A.fillStyle="#eef4ea",A.textAlign="center",A.font="bold 92px Arial, sans-serif",A.fillText("1. TENANG",Y/2,130),A.fillText("2. JUJUR",Y/2,260),A.fillText("3. BERANI",Y/2,390)});ee(new at(5.35,2.28),new yt({map:P,roughness:.9}),0,3.3,-3.33,ue,!1)}else w0(ue,0,3.3,-3.4,"Belajar Sopan Santun");return en(ue,0,-1.9,2.2,.9,.95),[-2.9,-1.45,1.45,2.9].forEach((P,A)=>{en(ue,P,1.7+A%2*1.5,1.25,.7,.82,d("#a8713a",.7)),tn(ue,P,2.35+A%2*1.5,Math.PI,"#5b9bd5"),_(.34,.05,.26,d(["#f2a7c3","#5b9bd5","#57b25e","#f6c453"][A],.6),P-.25,.9,1.7+A%2*1.5,ue)}),kn(ue,5.2,-2.6,1.1),n.add(ue),ue};a[2]=r(null),a[8]=r("steps");let o=As("#f6ecd8","#e2d6bd");Rs(o,4.4,3.6,1.7,2);let l=_(8.6,.1,2,d("#3a7ab8",.6),-.6,4.6,-2.7,o);l.rotation.x=.3,Xa(o,-.6,-2.3,6.4,"#a8713a");for(let j=0;j<7;j++)H(.2,.16,.3,d(["#f2a7c3","#57b25e","#f6c453","#5b9bd5"][j%4],.55),-3.2+j*.85,1.32,-2.3,o,12),Q(.11,d("#ffffff",.6),-3.2+j*.85,1.52,-2.3,o,8);[-2.7,2.7].forEach(j=>{en(o,j,1.6,1.7,.95,.85),tn(o,j-.6,2.5,Math.PI,"#e88bb0"),tn(o,j+.6,2.5,Math.PI,"#5b9bd5")}),kn(o,5.4,-1.8,1.2),n.add(o),a[3]=o;let u=new J,c=$o({wall:"#eef0e4",gateX:2.6,seed:3});c.position.set(0,0,-5.4),u.add(c);let m=ee(new at(40,24),d("#9db8a8",.55),0,-.02,3,u,!1);m.rotation.x=-Math.PI/2;let f=[];for(let j=0;j<130;j++){let ue=H(.008,.008,.42,d("#cfe8ff",.3,"#9fd0ff",.5),Math.sin(j*37.7)*7,0,Math.cos(j*23.3)*3.5,u,4);ue.rotation.z=.16,ue.castShadow=!1,f.push(ue)}n.add(u),a[4]=u;let p=As("#f0e8f2","#d8cbb2");[-4.2,-1.4,1.4,4.2].forEach((j,ue)=>_(2.4,6.4,.16,d(ue%2?"#c9d8f2":"#f2d8e4",.9),j,3.4,-3.35,p)),el(p,6.3,-3.15,9),Qo(p,3.1,-1.9),[-3.4,-2.2,2.2,3.4].forEach(j=>tn(p,j,1.9,Math.PI,"#5b9bd5")),H(.035,.05,1.5,d("#2e3238",.5),-2.5,.75,-.6,p,8),Q(.09,d("#c9ced6",.35,void 0,1,.6),-2.5,1.58,-.6,p,10),n.add(p),a[5]=p;let h=As("#e8eef4","#cbb894");Zn(h,-3.6,-3,3.4,4,0,["#5b9bd5","#e88bb0","#57b25e","#f6c453","#8e6cc8"]),Zn(h,3.6,-3,3.4,4,0,["#57b25e","#5b9bd5","#f6c453","#e88bb0","#3a7ab8"]),Rs(h,0,4.4,1.7,1.8),Qo(h,0,-.9),en(h,-3.2,1.8,1.8,.95,.85),tn(h,-3.2,2.7,Math.PI,"#57b25e"),el(h,5.9,-3.25,7),n.add(h),a[6]=h;let g=As("#dfe9f4","#b8c4d4");Rs(g,3.2,3.6,1.9,2.2,!0),Ms(g,-3.1,-1.2,"#5b9bd5",.25),en(g,2.9,-2.2,1.9,.85,.9),H(.05,.09,.55,d("#2e3238",.5),2.3,1.2,-2.3,g,8),ee(new ht(.3,.34,16,1,!0),d("#f6d9a0",.6,"#ffca60",.9),2.3,1.6,-2.3,g);let b=bn("#ffd890",1.6,.5);b.position.set(2.3,1.55,-2.1),g.add(b),_(1.5,1.9,.06,d("#f2d8e4",.85),-.6,3.9,-3.4,g),Q(.34,d("#f6c453",.7),-.6,4.25,-3.34,g,14).scale.z=.25,n.add(g),a[7]=g;let x=As("#f4ecf0","#e2d6bd");[-3.6,3.6].forEach(j=>_(3.2,6.6,.16,d("#f2d8e4",.9),j,3.5,-3.35,x)),_(4.2,6.6,.14,d("#fdf6ec",.9),0,3.5,-3.38,x);let y=ee(new qe(2.15,.11,10,40,Math.PI),d("#c89838",.35,void 0,1,.6),0,2.5,-2.9,x);for(let j=0;j<=16;j++){let ue=j/16*Math.PI;Q(.13,d(["#f2a7c3","#ffffff","#e88bb0"][j%3],.65),Math.cos(ue)*2.15,2.5+Math.sin(ue)*2.15,-2.82,x,8)}let S=ee(new at(2.4,7.5),d("#3a8a8a",.95),0,.02,.6,x,!1);S.rotation.x=-Math.PI/2,Qo(x,-3.3,-1.7),Qo(x,3.3,-1.7),[-3.6,-2.5,2.5,3.6].forEach(j=>tn(x,j,2.1,Math.PI,"#c9a7e8")),el(x,6.5,-3.1,9),n.add(x),a[9]=x;let M=new J,T=new J;T.position.set(0,.35,-3.6),M.add(T),[-2.5,2.5].forEach(j=>H(.04,.04,3.1,d("#8a5a2a",.7),j,1.55,0,T,8));let v=_r("TERIMA KASIH",4.3,.85,"#1c4a7a","#fdf6ec","bold 96px Arial, sans-serif");v.position.set(0,2.55,.03),T.add(v),el(T,3.25,.06,5),n.add(M);let E=new J;n.add(E),ee(new qe(.12,.032,10,28),d("#e8c040",.22,void 0,1,.85),0,0,0,E),Q(.055,d("#bfe4ff",.15,"#7ac0e8",1),0,.14,0,E,10);let w=[];for(let j=0;j<70;j++){let ue=_(.09,.14,.015,d(["#f2a7c3","#5b9bd5","#57b25e","#f6c453","#c9a7e8"][j%5],.6),0,-10,0,n);ue.castShadow=!1,w.push(ue)}let C=(j,ue,P)=>({...Sa,name:j,gender:ue,skin:P,hairStyle:5,hairColor:0,outfit:"seragam",top:"#f7f7f2",bottom:"#6a7280",hat:"none",tool:"none",glasses:!1,mustache:!1}),R=new J;n.add(R);let I=(j,ue,P,A)=>{let Y=Mr(j);return Ts(Y,ue,P,A),R.add(Y.root),Y},N=I(C("Roy","pria",1),37,"#17110f"),D=I(C("Sinta","wanita",0),49,"#35200f"),V=I(C("Dimas","pria",2),21,"#17110f"),K=I(C("Teman","wanita",4),59,"#35200f"),B=I({...Sa,name:"Pak Guru",gender:"pria",skin:2,hairStyle:5,hairColor:11,outfit:"kemeja",top:"#1e8a6a",bottom:"#3a4452",hat:"none",tool:"none",glasses:!0,mustache:!0},4,"#4c4f5a"),G=I({...xs,name:"Ibu",gender:"wanita",skin:1,hairStyle:5,hairColor:0,outfit:"dress",top:"#2e9a8a",bottom:"#1e6a5e",hat:"none",tool:"none",glasses:!1,mustache:!1},55,"#17110f"),ne=I({...Sa,name:"Papa Sinta",gender:"pria",skin:2,hairStyle:5,hairColor:11,outfit:"kemeja",top:"#3a6ab8",bottom:"#2e3444",hat:"peci",tool:"none",glasses:!0,mustache:!0},2,"#a9adb8"),Z=I({...xs,name:"Tante",gender:"wanita",skin:0,hairStyle:5,hairColor:0,outfit:"dress",top:"#c97ab8",bottom:"#8a4a7a",hat:"none",tool:"none",glasses:!1,mustache:!1},73,"#f2a7c3"),se=I({...Sa,name:"Warga",gender:"pria",skin:3,hairStyle:5,hairColor:0,outfit:"kaos",top:"#e88a4a",bottom:"#3c5a86",hat:"none",tool:"none",glasses:!1,mustache:!1},8,"#17110f"),Ee=[N,D,V,K,B,G,ne,Z,se];[N,D,V,K].forEach(qy),N0(N,"#2e4a7a"),N0(D,"#e88bb0"),N0(V,"#2e7a4a"),N0(K,"#7a5aa8");let Le=(j,ue,P=0,A=-.4,Y=.06)=>(ue.position.set(P,A,Y),j.elbows[1].add(ue),ue),Ge=Wy();Le(N,Ge.g);let le=Cp();Le(N,le,0,-.34,.1);let Pe=Pp();Pe.rotation.x=.95,Le(N,Pe,-.1,-.42,.22);let Oe=jy();Le(V,Oe);let Ze=Xy();Le(V,Ze,0,-.36,.05);let $=Ky();Le(D,$,0,-.42,.05);let ve=Pp();ve.rotation.x=.95,Le(G,ve,-.1,-.42,.22);let Ve=[Ge.g,le,Pe,Oe,Ze,$,ve],He=(j,ue)=>{j.arms[0].rotation.set(-.95+Math.sin(ue*2.2)*.04,0,-.38),j.arms[1].rotation.set(-.95+Math.cos(ue*2.2)*.04,0,.38),j.elbows.forEach(P=>P.rotation.x=-.45)},tt=(j,ue)=>{j.arms[1].rotation.set(-1.05+Math.sin(ue*2.4)*.05,0,.22),j.elbows[1].rotation.x=-.35},gt=(j,ue)=>{j.body.position.y=-.58+Math.sin(ue*2)*.015,j.body.rotation.x=.1,j.legs[0].rotation.x=-1.45,j.knees[0].rotation.x=1.5,j.legs[1].rotation.x=.25,j.knees[1].rotation.x=2.15,He(j,ue),j.head.rotation.x=-.18},fe=(j,ue,P,A,Y,be,z=.94)=>{let L=xt(Tt(Y/2.4)),he=Se(ue,P,L),W=P>=ue?Math.PI/2:-Math.PI/2;pe(j,he,A,L<.92?W:Se(W,0,(L-.92)/.08),0,z),L<.98&&Cn(j,be,7.5,.5*(1-L*.4))},Me=ws("#2563c9");Me.root.visible=!1,n.add(Me.root);let de=new qa({skin:"#c98052",hair:"#17110f",hairStyle:"none",outfit:"casual"}),Be=new qa({skin:"#eaa878",hair:"#35200f",hairStyle:"none",outfit:"casual",female:!0}),Ae=(j,ue,P)=>{let A=j.headGroup.children.length;Ts({head:j.headGroup},ue,P);let Y=j.headGroup.children[A];Y.scale.setScalar(.47/.4),Y.position.y=-.015};Ae(de,1,"#17110f"),Ae(Be,43,"#35200f");let rt=.78,Je=.74,pt=.62;de.root.scale.setScalar(rt),Be.root.scale.setScalar(Je),Me.root.add(de.root,Be.root);let vt=(j,ue,P)=>{let A=j.clone().sub(ue);return new O(-A.z/P,A.y/P,A.x/P)},Mt=(j,ue,P,A)=>{let Y=vt(j,ue,P);Y.y-=pt;let be=Math.cos(-A),z=Math.sin(-A);return[Y.x,Y.y*be-Y.z*z,Y.y*z+Y.z*be]},X=(j,ue,P)=>{let A=vt(j,ue,P);return[A.x,A.y,A.z]},$t=(j,ue)=>{let A=Me.driverSeat,Y=Me.passengerSeat,be=Me.grips.map(L=>new O(L.x-.01,L.y+.07,L.z));de.pose({p:[A.x,A.y+Math.sin(j*2.2)*.006,A.z],ry:Math.PI/2,hipY:pt,lean:.07,l:Mt(be[1],A,rt,.07),r:Mt(be[0],A,rt,.07),lf:X(Me.floorboards[1],A,rt),rf:X(Me.floorboards[0],A,rt),head:[.02,Math.sin(j*.9)*.04,0],mouth:"grin",helmet:"blue"},j);let z=Me.grabRails.map(L=>new O(L.x,L.y+.06,L.z));Be.pose({p:[Y.x,Y.y+Math.sin(j*2.5+1.3)*.006,Y.z],ry:Math.PI/2,hipY:pt,lean:.03,l:Mt(z[1],Y,Je,.03),r:Mt(z[0],Y,Je,.03),lf:X(Me.pegs[1],Y,Je),rf:X(Me.pegs[0],Y,Je),head:[0,.35,0],mouth:"grin",helmet:"blue"},j),Me.update(ue,.8,j),Me.kickstand.rotation.x=-1.15},Et=[[{pos:[.9,2.2,5.6],look:[-.6,1.6,.6]},{pos:[2.9,1.3,6],look:[.2,.8,1.2]},{pos:[0,2.6,8.6],look:[0,1.5,-1]}],[{pos:[2.2,2.2,5.4],look:[-.4,1.6,-.4]},{pos:[-1.8,2.1,4.4],look:[-.7,1.7,-.4]},{pos:[.6,2.5,7.4],look:[.4,1.5,-1]}],[{pos:[0,2.6,8.2],look:[0,1.8,-1.6]},{pos:[-2,2.2,4.6],look:[-.8,1.8,-1.2]},{pos:[2,2.1,4.4],look:[1.1,1.7,-.4]}],[{pos:[-2.2,2.2,5.2],look:[-.8,1.6,-.2]},{pos:[1.9,2.1,4.5],look:[.9,1.7,-.2]},{pos:[0,2.5,7.6],look:[0,1.5,-.6]}],[{pos:[2.3,2.2,5.6],look:[.2,1.7,.4]},{pos:[-1.9,2.1,4.6],look:[-.5,1.8,.4]},{pos:[0,2.7,8.8],look:[0,1.6,0]}],[{pos:[0,2.6,8.4],look:[0,1.7,-1]},{pos:[2,2.1,4.6],look:[.9,1.8,-.4]},{pos:[-2,2.2,5],look:[-.9,1.7,-.4]}],[{pos:[-2.1,2.2,5.2],look:[-.7,1.6,-.6]},{pos:[.4,2,4.3],look:[0,1.6,-.8]},{pos:[2.2,2.3,5.6],look:[.8,1.6,-.8]}],[{pos:[1.6,2,4.4],look:[.2,1.5,-.6]},{pos:[-1.4,1.9,3.9],look:[0,1.6,-.6]},{pos:[.8,2.3,6.2],look:[0,1.4,-1]}],[{pos:[0,2.7,8.4],look:[0,2,-2]},{pos:[-2.2,2.3,5],look:[-1.2,2.2,-2.2]},{pos:[1.9,2.1,4.5],look:[1,1.7,-.4]}],[{pos:[-2.4,2,5.4],look:[-.5,1.4,-.4]},{pos:[.9,1.9,4.6],look:[-.1,1.35,-.5]},{pos:[0,2.7,8.8],look:[0,1.6,-.8]}],[{pos:[0,2.8,9.6],look:[0,1.8,-1.4]},{pos:[2.3,2.2,5.8],look:[1,1.7,-.6]},{pos:[0,3.4,11.5],look:[0,1.9,-2]}]],Ft=new mn(42,720/1280,.1,300),Ce=j=>{let ue=Math.min(10,Math.floor(j/8)),P=j-ue*8;switch(i.root.visible=ue===0||ue===10,Me.root.visible=!1,M.visible=ue===10,a.forEach((W,U)=>{W&&(W.visible=U===ue)}),i.update(j),Ve.forEach(W=>W.visible=!1),E.visible=ue===0,w.forEach(W=>W.visible=ue===9&&P>5.4),ue===4&&f.forEach((W,U)=>{W.position.y=5.5-(j*3.4+U*.37)%5.5,W.position.x+=Math.sin(U)*6e-4}),ue===9&&P>5.4&&w.forEach((W,U)=>{let re=((P-5.4)*.55+U*.13)%1;W.position.set(Math.sin(U*2.7)*3.4,5.2-re*5,-.6+Math.cos(U*1.9)*1.6),W.rotation.set(j*(2+U%4),j*3+U,U)}),Ee.forEach((W,U)=>vh(W,j,U*1.31)),ue){case 0:{pe(N,-.85,1.2,.35,0,.94),Ge.g.visible=!0,tt(N,j),N.face("wow"),N.head.rotation.x=.35,N.body.rotation.x=.16,N.arms[0].rotation.set(-.7,0,-.7);let W=Tt(P/.45),U=xt(Tt((P-.45)/3.6));E.position.set(Se(-.35,1.85,U),P<.45?Se(1.75,.2,W*W):.2+Math.abs(Math.sin(P*7))*.05*(1-U),Se(1.75,2.5,U)),E.rotation.set(.3,.5,-U*9),pe(D,1.15,.2,-.4,0,.92),D.face("wow"),pe(V,-2.3,-.4,.5,0,.94),V.face("wow"),V.arms[1].rotation.z=2.2,pe(K,2.5,-.7,-.5,0,.92),K.face("wow"),pe(B,-3.6,-2.2,.4,0,1),B.face("squint"),P>1.6&&P<4.4&&($n(N,j),N.face("wow"),tt(N,j));break}case 1:{pe(N,.7,-.3,-.3,0,.94),N.face("squint"),Ss(N,j),fe(G,-3.4,-.9,-.2,P,j,.98),P>=2.4&&(pe(G,-.9,-.2,.35,0,.98),$n(G,j),ve.visible=P>4.5,P>4.5&&He(G,j)),pe(V,2.6,-1.4,-.5,0,.94),V.face("happy");break}case 2:{pe(B,-1.15,-1.15,.25,0,1),$n(B,j),Tn(B,j),pe(N,1.15,.15,-.35,0,.94),N.face("normal"),pe(D,2.5,.7,-.5,0,.92),D.face("happy"),pe(V,-.1,.9,.1,0,.94),pe(K,-2.6,.8,.45,0,.92),K.face("happy");break}case 3:{pe(N,-1,.1,.4,0,.94),N.face("wow"),Ge.g.visible=P>4.2,P>4.2&&tt(N,j),fe(V,3.6,.95,0,P,j,.94),P>=2.4&&(pe(V,.95,0,-.4,0,.94),$n(V,j),Oe.visible=!0,tt(V,j)),pe(K,-2.7,1.5,.5,0,.92),K.face("happy"),ii(K,j,1),pe(se,2.9,-1.5,-.4,0,1),se.face("happy");break}case 4:{pe(N,-.75,1.1,.45,0,.94),le.visible=!0,He(N,j),N.face("squint"),pe(D,.85,1,-.45,0,.92),$.visible=!0,D.arms[1].rotation.set(-2.5,0,.55),D.elbows[1].rotation.x=-.25,P>1.6&&P<4.6&&($n(D,j),D.arms[1].rotation.set(-2.5,0,.55),D.elbows[1].rotation.x=-.25),pe(ne,2.7,-.6,-.5,0,1),ne.face("normal"),pe(G,-2.7,-.4,.5,0,.98),G.face("happy");break}case 5:{pe(N,-.9,-.5,.3,0,.94),N.face("wow"),Ze.visible=!0,pe(V,-2.5,.35,.2,0,.94),tt(V,j),V.face("squint"),fe(G,3.8,1.05,-.4,P,j,.98),P>=2.4&&(pe(G,1.05,-.4,-.3,0,.98),$n(G,j)),pe(Z,2.8,.9,-.5,0,.98),Z.face("happy"),pe(se,-3.7,1.2,.5,0,1);break}case 6:{pe(N,-.55,.35,.3,0,.94),Pe.visible=P<4.6,P<4.6?He(N,j):($n(N,j),Ge.g.visible=!0,tt(N,j)),pe(G,1.35,.1,-.4,0,.98),G.face("happy"),ii(G,j,2),pe(V,-2.5,-.2,.5,0,.94),V.face("happy"),pe(K,2.9,.9,-.5,0,.92),K.face("happy");break}case 7:{pe(N,.1,-.5,.12,0,.94),Ss(N,j),Ge.g.visible=!0,He(N,j),N.head.rotation.x=.45,P>1.6&&P<5.2&&N.face("squint");break}case 8:{pe(B,-1.7,-1.5,.3,0,1),$n(B,j),Tn(B,j),B.head.rotation.y=Math.sin(j*.9)*.25,pe(N,1.05,0,-.3,0,.94),N.face(P>5?"happy":"normal"),P>5&&oa(N,j,.5),pe(D,2.45,.8,-.5,0,.92),D.face("happy"),pe(V,-.2,1,.15,0,.94),V.face("happy");break}case 9:{pe(N,-.85,.15,Math.PI/2-.35,0,.94),Ge.g.visible=!0,gt(N,j),P>1.4&&P<5.1&&N.face(Math.sin(j*11)>.2?"talk":"normal"),pe(D,.95,-.35,-Math.PI/2+.35,0,.92),P>5.3?(D.face("happy"),oa(D,j,1.2)):(D.face("wow"),D.arms.forEach((U,re)=>U.rotation.set(-.8,0,(re?1:-1)*.25)),D.elbows.forEach(U=>U.rotation.x=-.9)),[[G,-2.9,-1.5,.55],[ne,2.9,-1.6,-.55],[B,-3.7,.2,.8],[Z,3.7,.1,-.8],[V,-2.5,1.5,.45],[K,2.5,1.6,-.45],[se,.1,-2.5,0]].forEach(([U,re,Ne,F],ie)=>{pe(U,re,Ne,F,0,U===V||U===K?.93:.99),P>5.4?(ie%2?oa:ii)(U,j,ie*1.3):U.face("happy")});break}case 10:{if([[B,-3.3,-.9],[G,-2.2,-.5],[N,-.75,.1],[D,.65,.1],[V,1.95,-.3],[K,3.1,-.8],[ne,-4.3,-1.7],[Z,4.2,-1.6]].forEach(([U,re,Ne],F)=>{pe(U,re,Ne,Math.sin(F*2.1)*.18,0,[N,D,V,K].includes(U)?.93:.99),U===V&&P>1.6&&P<4.4?($n(V,j),Ze.visible=!0,tt(V,j)):F%2?oa(U,j,F):ii(U,j,F*1.7)}),Ge.g.visible=!0,tt(N,j),N.face("happy"),P>=5.3){N.root.visible=!1,D.root.visible=!1,Me.root.visible=!0;let U=Se(-5.2,5.2,xt(Tt((P-5.3)/2.7)));Me.root.position.set(U,0,2.7),$t(j,U+5.2)}break}}let A=P<2.7?0:P<5.3?1:2,Y=Et[ue][A],be=A===0?P/2.7:A===1?(P-2.7)/2.6:(P-5.3)/2.7,z=1-xt(Tt(be))*.13,L=new O(...Y.look),he=new O(...Y.pos).sub(L).multiplyScalar(z).add(L);he.x+=Math.sin(j*.7)*.05,he.y+=Math.sin(j*.9+1)*.03,Ft.position.copy(he),Ft.lookAt(L),e.position.set(he.x+7,13,10)},Gt=(j,ue)=>{let{width:P,height:A}=j.canvas;j.clearRect(0,0,P,A);let Y=Th.find(ie=>ue>=ie.start-.05&&ue<=ie.start+ie.dur+.55);if(!Y)return;let be=Y.text.split(" "),z=41;j.font=`800 ${z}px Arial, sans-serif`,j.textAlign="left",j.textBaseline="middle";let L=P*.88,he=j.measureText(" ").width,W=[[]],U=0;for(let ie of be){let me=j.measureText(ie).width;U+me>L&&W[W.length-1].length&&(W.push([]),U=0),W[W.length-1].push(ie),U+=me+he}let re=Math.floor(Tt((ue-Y.start)/Y.dur)*be.length),Ne=A-(W.length*z*1.3+56),F=0;W.forEach((ie,me)=>{let Te=ie.reduce((Xe,ce)=>Xe+j.measureText(ce).width,0)+he*(ie.length-1),Ie=(P-Te)/2,ke=Ne+me*z*1.3;for(let Xe of ie){let ce=j.measureText(Xe).width;j.lineWidth=8,j.lineJoin="round",j.strokeStyle="rgba(0,0,0,.88)",j.strokeText(Xe,Ie,ke),j.fillStyle=F===re?"#ffd83d":"#ffffff",j.fillText(Xe,Ie,ke),Ie+=ce+he,F++}})};return Ce(0),{scene:n,camera:Ft,duration:88,update:Ce,overlay:Gt,lines:Th}}var Yy=[["Dokter","wanita","jas","#f4f6f8","#3a5a7a","none","suntik",43,["stetoskop","nameTag"],"#3a7ab8"],["Perawat","wanita","seragam","#eaf4f8","#7ab0c8","perawat","tablet",57,["nameTag","jamTangan"],"#4a9ab8"],["Petani","pria","kemeja","#7a9a5a","#6a5a42","caping","cangkul",4,["syal"],"#c8a85a"],["Guru","wanita","kemeja","#5a7aa8","#3a4258","none","buku",61,["kacamataHitam","nameTag"],"#e8c87a"],["Polisi","pria","seragam","#2e4468","#22304a","polisi","borgol",1,["badge","ikatPinggangAlat"],"#d8b040"],["Satpam","pria","seragam","#3a5a7a","#2e3238","bisbol","senter",6,["badge","rompiReflektif"],"#c8d2da"],["Pemadam Kebakaran","pria","seragam","#8a4a42","#3a3230","pemadam","selang",2,["rompiReflektif","sarungTangan"],"#e8c87a"],["Pilot","pria","jas","#26344e","#26344e","pilot","koper",8,["badge","dasi"],"#d8b040"],["Pramugari","wanita","dress","#3a6a96","#2e4a6e","none","koper",65,["syal","nameTag"],"#e88bb0"],["Nakhoda","pria","jas","#f0f2f4","#26344e","pelaut","teropong",12,["badge","dasi"],"#d8b040"],["Masinis","pria","seragam","#3a6a5e","#2e3a36","bisbol","kunci",15,["nameTag","sarungTangan"],"#e8c87a"],["Sopir","pria","kemeja","#6a8ab0","#3a4258","bisbol","kunci",18,["jamTangan"],"#d8b040"],["Kurir","pria","kaos","#2e9a7a","#2e3a36","bisbol","none",11,["paket","tasSelempang"],"#e8b45a"],["Tukang Bakso","pria","apron","#e8e2d2","#5a4a3a","bisbol","none",20,["mangkok","celemekExtra"],"#b06a48"],["Pedagang","wanita","kemeja","#c88a5a","#6a4a3a","jerami","kantong",44,["tasSelempang"],"#7a9a5a"],["Koki","pria","seragam","#fafaf6","#3a3f48","koki","spatula",24,["syal","celemekExtra"],"#b85a52"],["Pelayan","wanita","apron","#f4f0e8","#3a3230","none","nampan",46,["dasiKupu","nameTag"],"#8a4a52"],["Barista","wanita","apron","#5a4a3e","#3a3230","bisbol","none",48,["mangkok","nameTag"],"#c8a06a"],["Kasir","wanita","seragam","#4a8ab8","#2e3a4a","none","uang",50,["nameTag","kalungId"],"#e8c87a"],["Bankir","pria","jas","#2e3a52","#2e3a52","none","koper",26,["dasi","jamTangan"],"#7a4a6a"],["Pengacara","wanita","jas","#3a3a44","#3a3a44","none","koper",52,["kalungId","nameTag"],"#b8c0cc"],["Hakim","pria","jubah","#26222e","#26222e","toga","palu",28,["medali"],"#c8a85a"],["Arsitek","wanita","kemeja","#e8e2d2","#5a5a6a","proyek","peta",54,["kalungId"],"#e8b45a"],["Insinyur","pria","rompi","#e8a83a","#3a4258","proyek","tablet",30,["rompiReflektif","ikatPinggangAlat"],"#c8d2da"],["Programmer","pria","kaos","#3a4a6a","#2e3238","none","laptop",32,["headset","ransel"],"#4ab0f0"],["Fotografer","wanita","rompi","#5a6a5a","#3a3a32","bisbol","kamera",56,["tasSelempang"],"#3a3f48"],["Wartawan","pria","kemeja","#8ab0c8","#4a4f5e","none","mikrofon",34,["kalungId","tasSelempang"],"#b85a52"],["Penyanyi","wanita","dress","#8a5aa8","#5a3a72","none","mikrofon",58,["medali"],"#e8c87a"],["Atlet","pria","olahraga","#2e8ab8","#26344e","none","bola",36,["medali","jamTangan"],"#e8c87a"],["Nelayan","pria","kaos","#5a8aa8","#4a5a52","jerami","pancing",38,["rompiReflektif"],"#e8b45a"],["Peternak","pria","kemeja","#a87a52","#5a4a3a","koboi","kantong",40,["syal","ikatPinggangAlat"],"#7a4a34"],["Tukang Kayu","pria","overall","#8a6a4a","#5a6a7a","bisbol","palu",42,["ikatPinggangAlat","sarungTangan"],"#c8a06a"],["Montir","pria","overall","#4a5a6e","#3a4250","bisbol","kunci",45,["nameTag","sarungTangan"],"#e88a5a"],["Tukang Listrik","pria","rompi","#e8b45a","#3a4258","proyek","gunting",47,["rompiReflektif","ikatPinggangAlat","sarungTangan"],"#c8d2da"],["Tukang Ledeng","pria","overall","#3a7a8a","#2e4a52","bisbol","kunci",49,["ikatPinggangAlat"],"#8ac8d8"],["Penjahit","wanita","dress","#b87a9a","#7a4a62","none","gunting",60,["syal"],"#e8c8d8"],["Tukang Cukur","pria","apron","#e8e2d2","#3a3230","none","gunting",51,["celemekExtra","nameTag"],"#4a6a8a"],["Tentara","pria","seragam","#4a6a4e","#3a523e","baret","ransel",3,["ransel","badge","ikatPinggangAlat"],"#c8b88a"],["Dokter Hewan","wanita","jas","#eaf2ea","#4a7a62","none","stetoskop",62,["stetoskop","nameTag"],"#57a86a"],["Apoteker","wanita","jas","#f4f8f4","#3a6a62","none","suntik",64,["nameTag","kalungId"],"#3a9a8a"],["Pustakawan","wanita","kemeja","#7a6a8a","#4a4258","none","buku",73,["kacamataHitam","kalungId"],"#c8b8d8"],["Penjaga Toko","wanita","apron","#7ab0a0","#3a4a44","none","kantong",66,["nameTag","celemekExtra"],"#e8c87a"],["Tukang Kebun","pria","overall","#6a9a5e","#4a6a42","jerami","sapu",53,["sarungTangan","ikatPinggangAlat"],"#8ac87a"],["Petugas Kebersihan","pria","seragam","#e88a4a","#4a4a42","bisbol","sapu",55,["rompiReflektif","sarungTangan"],"#c8d2da"],["Tukang Pos","pria","seragam","#4a7ab8","#2e4468","bisbol","none",59,["tasSelempang","paket","badge"],"#e8c87a"],["Pemandu Wisata","wanita","kemeja","#e8b45a","#5a6a7a","jerami","none",68,["benderaPemandu","kalungId","ransel"],"#b85a52"],["Pengusaha","pria","jas","#33404e","#33404e","none","tablet",22,["dasi","jamTangan","kacamataHitam"],"#c8a85a"],["Siswa SMA","anak","seragam","#f4f6f8","#3a5a8a","none","buku",14,["ransel","dasi"],"#3a5a8a"],["Siswi SMA","anak","seragam","#f4f6f8","#3a5a8a","none","buku",70,["ransel","dasi"],"#3a5a8a"],["Marinir","pria","seragam","#2e4a62","#22384a","pelaut","teropong",5,["badge","ikatPinggangAlat"],"#d8b040"]],Lp=["#17110f","#35200f","#6b3a1f","#8a5526","#4c4f5a","#2a2018"],Ya=Yy.map(([n,e,t,i,a,s,r,o,l,u],c)=>({nama:n,gender:e,outfit:t,atas:i,bawah:a,hat:s,tool:r==="ransel"?"none":r,rambut:o,warnaRambut:Lp[c%Lp.length],aksesoris:l,aksen:u,kacamata:["Guru","Pustakawan","Programmer","Bankir"].includes(n),kumis:["Nakhoda","Peternak","Tukang Bakso"].includes(n)}));if(Ya.length!==50)throw new Error(`Profesi harus tepat 50, dapat ${Ya.length}`);if(new Set(Ya.map(n=>n.nama)).size!==50)throw new Error("Nama profesi tidak unik");if(new Set(Ya.map(n=>n.rambut)).size!==50)throw new Error("Model rambut profesi harus beda-beda");var Jy=n=>Ya.find(e=>e.nama.toLowerCase()===n.toLowerCase())??Ya[0];function Zy(n,e){let t=n.body,i=n.head,a=d(e.aksen,.55),s=d("#d8b040",.3,void 0,1,.7),r=d("#2e3238",.55);for(let o of e.aksesoris)switch(o){case"stetoskop":{Ye([[-.17,1.72,.13],[-.2,1.38,.27],[0,1.24,.3],[.2,1.38,.27],[.17,1.72,.13]],.022,r,t,20);let l=H(.075,.075,.04,d("#b8c0cc",.3,void 0,1,.7),.13,1.3,.3,t,16);l.rotation.x=Math.PI/2,H(.045,.045,.045,a,.13,1.3,.315,t,12).rotation.x=Math.PI/2;break}case"badge":{let l=H(.065,.065,.03,s,-.16,1.52,.26,t,14);l.rotation.x=Math.PI/2,Q(.028,a,-.16,1.52,.285,t,8);break}case"nameTag":_(.17,.07,.025,d("#ffffff",.5),.16,1.54,.255,t),_(.13,.025,.028,a,.16,1.54,.256,t);break;case"dasi":_(.09,.1,.04,a,0,1.66,.25,t),_(.11,.42,.03,a,0,1.4,.265,t);break;case"dasiKupu":[-1,1].forEach(l=>{let u=ee(new ht(.07,.14,4),a,l*.08,1.68,.24,t);u.rotation.z=l*Math.PI/2}),Q(.035,a,0,1.68,.25,t,8);break;case"syal":{let l=ee(new qe(.17,.065,10,22),a,0,1.72,.02,t);l.rotation.x=Math.PI/2-.25,_(.13,.34,.04,a,.1,1.42,.26,t).rotation.z=.12;break}case"rompiReflektif":[-1,1].forEach(l=>{_(.2,.56,.035,d("#e8a83a",.75,"#c87a1a",.25),l*.17,1.36,.245,t),_(.2,.07,.04,d("#eef2f4",.3,"#c8d2da",.7),l*.17,1.28,.25,t),_(.2,.07,.04,d("#eef2f4",.3,"#c8d2da",.7),l*.17,1.52,.25,t)});break;case"ransel":_(.52,.68,.3,a,0,1.32,-.36,t),_(.4,.34,.12,d(e.aksen,.7),0,1.18,-.54,t),[-1,1].forEach(l=>Ye([[l*.2,1.66,-.18],[l*.3,1.5,.16],[l*.24,1.14,.22]],.035,a,t,10));break;case"tasSelempang":Ye([[-.26,1.68,.2],[0,1.34,.29],[.34,1.06,.18]],.032,r,t,12),_(.42,.4,.18,a,.42,.88,.1,t),_(.44,.16,.2,d(e.aksen,.65),.42,1.06,.1,t);break;case"headset":{let l=ee(new qe(.43,.035,8,24,Math.PI),r,0,.06,0,i);l.rotation.z=0,[-1,1].forEach(u=>H(.11,.11,.08,r,u*.42,.02,0,i,14).rotation.z=Math.PI/2),Ye([[.42,-.04,.05],[.4,-.26,.3],[.18,-.3,.42]],.018,r,i,10),Q(.04,a,.16,-.3,.43,i,8);break}case"medali":Ye([[-.13,1.74,.14],[0,1.34,.3],[.13,1.74,.14]],.028,a,t,14),H(.09,.09,.035,s,0,1.3,.3,t,18).rotation.x=Math.PI/2,Q(.04,d("#e8c87a",.3,"#c89838",.6),0,1.3,.325,t,10);break;case"ikatPinggangAlat":H(.29,.3,.11,r,0,1.04,0,t,20).scale.z=.78,[-.24,.24].forEach(l=>_(.15,.2,.1,a,l,.94,.16,t)),_(.12,.09,.04,s,0,1.04,.24,t);break;case"kacamataHitam":e.kacamata||([-1,1].forEach(l=>_(.17,.11,.04,r,l*.14,.05,.4,i)),_(.1,.03,.03,r,0,.07,.4,i));break;case"sarungTangan":n.elbows.forEach(l=>Q(.098,a,0,-.36,0,l,12));break;case"mangkok":{let l=n.elbows[1],u=H(.17,.09,.13,d("#ffffff",.4),0,-.3,.14,l,18);Q(.13,d("#e8c88a",.85),0,-.23,.14,l,12).scale.y=.55,Q(.06,d("#7ab05e",.9),.06,-.2,.18,l,8),n.elbows[1].rotation.x=-.85;break}case"paket":{let l=n.elbows[1];_(.44,.34,.34,d("#c8a06a",.9),0,-.34,.2,l),_(.46,.07,.36,d("#a87a52",.9),0,-.24,.2,l),_(.2,.13,.02,d("#ffffff",.7),0,-.34,.38,l),n.elbows[1].rotation.x=-.95;break}case"benderaPemandu":{let l=n.elbows[1];H(.018,.018,.95,d("#8a909c",.4,void 0,1,.6),0,.05,.05,l,8);let u=_(.42,.28,.03,a,.22,.38,.05,l);u.rotation.y=.15,Q(.05,d("#ffffff",.6),.22,.38,.08,l,8).scale.z=.5,n.elbows[1].rotation.x=-.55;break}case"celemekExtra":_(.46,.62,.035,d("#f6f2e8",.92),0,1.02,.27,t),_(.46,.07,.04,a,0,1.3,.275,t);break;case"kalungId":Ye([[-.12,1.74,.15],[0,1.4,.29],[.12,1.74,.15]],.016,a,t,12),_(.15,.21,.025,d("#ffffff",.5),0,1.28,.29,t),_(.11,.07,.028,a,0,1.33,.292,t);break;case"jamTangan":{let l=n.elbows[0],u=ee(new qe(.085,.028,8,18),r,0,-.3,0,l);u.rotation.x=Math.PI/2,H(.05,.05,.03,s,0,-.3,.085,l,12).rotation.x=Math.PI/2;break}case"topiRansel":break}}function Rr(n,e=0,t={}){let i=typeof n=="number"?Ya[(n%50+50)%50]:Jy(n),a=Ya.indexOf(i),s={name:i.nama,gender:i.gender,skin:(a+e)%6,hairStyle:5,hairColor:0,outfit:i.outfit,top:i.atas,bottom:i.bawah,hat:i.hat,tool:t.tanpaTool?"none":i.tool,glasses:!!i.kacamata,mustache:!!i.kumis},r=Mr(s),o=t.rambutOverride??(i.hat!=="none"&&i.rambut>40?(i.rambut-1)%24+1:i.rambut);return Ts(r,o,i.warnaRambut,i.aksen),Zy(r,t.tanpaRansel?{...i,aksesoris:i.aksesoris.filter(l=>l!=="ransel")}:i),i.gender==="anak"&&r.root.scale.setScalar(.92),{actor:r,def:i}}function tl(n,e,t=0,i=!1){let a=Math.sin(e*2.1+t);n.body.position.y=a*.018,n.body.rotation.z=Math.sin(e*1.3+t)*.022,n.head.rotation.y=Math.sin(e*.8+t*1.7)*.32,n.head.rotation.x=Math.sin(e*1.6+t)*.05,n.arms[0].rotation.x=Math.sin(e*1.9+t)*.14-.05,n.arms[0].rotation.z=.14+a*.03,n.elbows[0].rotation.x=-.32+Math.sin(e*2.3+t)*.12,i?(n.arms[1].rotation.z=2.55,n.arms[1].rotation.x=-.15,n.elbows[1].rotation.z=Math.sin(e*7+t)*.55,n.elbows[1].rotation.x=-.25,n.face(Math.sin(e*.9+t)>0?"happy":"normal")):(n.arms[1].rotation.z=-.14-a*.03,(!n.look.tool||n.look.tool==="none")&&(n.arms[1].rotation.x=Math.sin(e*1.9+t+Math.PI)*.14-.05,n.elbows[1].rotation.x=-.32+Math.cos(e*2.1+t)*.12),n.face(Math.sin(e*.7+t*2.1)>.55?"happy":"normal"))}function wh(n,e,t=1){let i=Math.sin(e),a=Math.cos(e);n.body.position.y=Math.abs(a)*.055*t,n.body.rotation.x=.06*t,n.body.rotation.z=i*.035,n.head.rotation.y=i*.08,n.head.rotation.x=-.04,n.legs[0].rotation.x=-i*.62*t,n.legs[1].rotation.x=i*.62*t,n.knees[0].rotation.x=Math.max(0,-a)*.85*t+.06,n.knees[1].rotation.x=Math.max(0,a)*.85*t+.06,n.arms[0].rotation.x=i*.5*t,n.arms[0].rotation.z=.13,n.elbows[0].rotation.x=-.45-Math.max(0,i)*.35,(!n.look.tool||n.look.tool==="none")&&(n.arms[1].rotation.x=-i*.5*t,n.elbows[1].rotation.x=-.45-Math.max(0,-i)*.35),n.arms[1].rotation.z=-.13,n.face("normal")}function Ah(n){n.legs.forEach(e=>e.rotation.x=0),n.knees.forEach(e=>e.rotation.x=.04),n.body.rotation.x=0}var $y="#2e6fd8";function Qy(){return ws($y)}var Ps=(n,e,t)=>new O(n,e,t);function Dp(n,e){n.quaternion.setFromUnitVectors(Ps(0,-1,0),e.clone().normalize())}function Np(n,e,t,i,a,s,r){let o=i.clone().sub(t),l=Tt(o.length(),.15,(a+s)*.995),u=o.normalize(),c=(a*a-s*s+l*l)/(2*l),m=Math.sqrt(Math.max(0,a*a-c*c)),f=r.clone().sub(u.clone().multiplyScalar(r.dot(u))).normalize(),p=t.clone().add(u.clone().multiplyScalar(c)).add(f.multiplyScalar(m)),h=t.clone().add(u.multiplyScalar(l));Dp(n,p.clone().sub(t));let g=new Gn;Dp({quaternion:g},h.clone().sub(p)),e.quaternion.copy(n.quaternion.clone().invert().multiply(g))}function Up(n,e,t,i){let a=n.clone().sub(e),s=Ps(-a.z/t,a.y/t,a.x/t),r=Math.cos(-i),o=Math.sin(-i);return Ps(s.x,s.y*r-s.z*o,s.y*o+s.z*r)}function Fp(n="Siswa SMA",e="Siswi SMA",t=0){let i=Qy(),{actor:a}=Rr(n,t,{tanpaTool:!0,tanpaRansel:!0,rambutOverride:1}),{actor:s}=Rr(e,t+2,{tanpaTool:!0,tanpaRansel:!0,rambutOverride:43});Sh(a,"#2e6fd8"),Sh(s,"#7ab0e8");let r=.74,o=.72,l=i.driverSeat.clone();l.x-=.045;let u=i.passengerSeat.clone();u.x-=.02,a.root.scale.setScalar(r),s.root.scale.setScalar(o),a.root.rotation.y=Math.PI/2,s.root.rotation.y=Math.PI/2,a.root.position.copy(l),s.root.position.copy(u),i.root.add(a.root,s.root);let c=(m,f,p,h,g,b,x)=>{m.body.rotation.x=h,m.head.rotation.x=-h*.7,m.arms.forEach((y,S)=>{let M=S===0?-.37:.37;Np(y,m.elbows[S],Ps(M,1.6,0),Up(g[S],f,p,h),.34,.36,Ps(M*2.4,-.75,x))}),m.legs.forEach((y,S)=>{let M=S===0?-.14:.14;Np(y,m.knees[S],Ps(M,1,0),Up(b[S],f,p,h),.46,.46,Ps(M*3.2,.25,1))}),m.face("happy")};return c(a,l,r,.07,[i.grips[0],i.grips[1]],[i.floorboards[0],i.floorboards[1]],-.3),c(s,u,o,.02,[i.grabRails[0],i.grabRails[1]],[i.pegs[0],i.pegs[1]],-.55),{motor:i,pengemudi:a,penumpang:s}}var In=(n,e=()=>{},t=[])=>({root:n,update:e,pintu:t}),ln=(n,e=0)=>n[(e%n.length+n.length)%n.length],Ti=(n="#a8d4ec")=>new yt({color:n,roughness:.12,metalness:.45,emissive:"#2a4a66",emissiveIntensity:.35});function Bp(n,e,t,i=8,a=10){return un(512,512,(s,r,o)=>{s.fillStyle=n,s.fillRect(0,0,r,o);let l=r/i,u=o/a,c=12345,m=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<a;f++)for(let p=0;p<i;p++){let h=s.createLinearGradient(0,f*u,0,(f+1)*u);h.addColorStop(0,e),h.addColorStop(1,t),s.fillStyle=m()>.82?"#ffe9b8":h,s.fillRect(p*l+5,f*u+6,l-10,u-12),s.fillStyle="rgba(255,255,255,0.35)",s.fillRect(p*l+5,f*u+6,l-10,5)}},[1,1])}function Pr(n,e,t=8){return un(512,512,(i,a,s)=>{let r=a/t;for(let o=0;o<t;o++)for(let l=0;l<t;l++)i.fillStyle=(l+o)%2?n:e,i.fillRect(l*r,o*r,r,r)},[6,6])}function U0(n=1.05,e=2.3,t="#7a4a30",i="#d8b040"){let a=new J,s=new J;return s.position.x=n/2,a.add(s),_(n,e,.07,d(t,.55),0,e/2,0,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.72,.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.28,.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.72,-.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.28,-.045,s),[1,-1].forEach(r=>{H(.035,.035,.05,d(i,.3,void 0,1,.7),n/2-.13,1.05,r*.055,s,10).rotation.x=Math.PI/2;let o=_(.2,.035,.035,d(i,.3,void 0,1,.7),n/2-.22,1.05,r*.09,s);o.rotation.y=r*.15}),[.35,e-.35].forEach(r=>H(.03,.03,.22,d("#8a909c",.35,void 0,1,.7),0,r,0,a,8)),{pivot:a,lebar:n,tinggi:e,setOpen:r=>{a.rotation.y=Tt(r)*1.83}}}function e_(n,e,t="#f4ecd8",i=.22){let a=new J;return _(.12,e+.1,i+.06,d(t,.6),-n/2-.05,(e+.1)/2,0,a),_(.12,e+.1,i+.06,d(t,.6),n/2+.05,(e+.1)/2,0,a),_(n+.34,.14,i+.06,d(t,.6),0,e+.12,0,a),a}function ks(n="#3a6a8a",e=2.2){let t=new J,i=d(n,.9),a=d(n,.95);_(e,.42,.95,i,0,.42,0,t),_(e,.75,.24,i,0,.85,-.38,t),[-1,1].forEach(r=>_(.26,.62,.95,i,r*(e/2-.13),.68,0,t));let s=Math.max(2,Math.round(e/.75));for(let r=0;r<s;r++){let o=-e/2+.42+r*(e-.84)/Math.max(1,s-1),l=_(.62,.16,.72,a,o,.68,.06,t);l.rotation.x=-.06;let u=_(.6,.5,.16,a,o,.98,-.26,t);u.rotation.x=-.16}return[-1,1].forEach(r=>[-1,1].forEach(o=>H(.035,.045,.22,d("#5a4028",.5),r*(e/2-.18),.11,o*.36,t,8))),t}function Ja(n=1.4,e=.8,t=.74,i="#8a5f3a"){let a=new J;return _(n,.07,e,d(i,.5),0,t,0,a),[-1,1].forEach(s=>[-1,1].forEach(r=>_(.07,t,.07,d(i,.6),s*(n/2-.08),t/2,r*(e/2-.08),a))),a}function Cs(n="#a8713a",e=!0){let t=new J;return _(.48,.07,.46,d(n,.6),0,.46,0,t),[-1,1].forEach(i=>[-1,1].forEach(a=>H(.028,.028,.46,d("#5a4028",.5),i*.19,.23,a*.18,t,8))),e&&(_(.48,.55,.06,d(n,.6),0,.82,-.21,t),_(.38,.34,.03,d("#f0e4cc",.85),0,.84,-.17,t)),t}function F0(n="#2e3a4a"){let e=new J;_(.55,.09,.52,d(n,.85),0,.52,0,e);let t=_(.52,.72,.09,d(n,.85),0,1.02,-.27,e);t.rotation.x=-.1,H(.04,.04,.42,d("#8a909c",.35,void 0,1,.7),0,.28,0,e,10);for(let i=0;i<5;i++){let a=i/5*Math.PI*2,s=_(.34,.04,.06,d("#3a3f48",.5),Math.sin(a)*.2,.07,Math.cos(a)*.2,e);s.rotation.y=a,Q(.045,d("#22262e",.5),Math.sin(a)*.36,.045,Math.cos(a)*.36,e,8)}return e}function Hp(n="#7ab0d8",e="#3a6a9a",t=1.7){let i=new J;return _(t,.32,2.3,d("#7a5230",.6),0,.28,0,i),_(t,.95,.14,d("#7a5230",.6),0,.75,-1.12,i),_(t-.1,.24,2.18,d("#f6f2e8",.95),0,.55,0,i),_(t-.06,.13,1.5,d(e,.95),0,.66,.32,i),_(t-.06,.05,.34,d(n,.95),0,.71,-.4,i),[-1,1].forEach(a=>{let s=_(t/2-.22,.16,.44,d("#ffffff",.95),a*(t/4),.72,-.82,i);s.rotation.x=-.18}),i}function t_(n="#8a5f3a",e=1.5,t=2.3){let i=new J;return _(e,t,.58,d(n,.55),0,t/2,0,i),[-1,1].forEach(a=>{_(e/2-.08,t-.18,.04,d(n,.45),a*e/4,t/2,.3,i),Q(.04,d("#d8b040",.3,void 0,1,.7),a*.09,t/2,.34,i,8)}),_(e+.1,.1,.64,d(n,.5),0,t+.05,0,i),i}var Za=["#5b9bd5","#e88bb0","#57b25e","#e8b45a","#8e6cc8","#4ab0a8","#d88a5a","#7a9ac8"];function il(n=1.6,e=2.1,t="#7a5230",i=1){let a=new J;_(.07,e,.36,d(t,.6),-n/2,e/2,0,a),_(.07,e,.36,d(t,.6),n/2,e/2,0,a),_(n+.07,.07,.36,d(t,.6),0,e,0,a),_(n,e,.04,d(t,.8),0,e/2,-.17,a);let s=i*977+13,r=()=>(s=s*16807%2147483647)/2147483647,o=Math.floor(e/.52);for(let l=0;l<o;l++){let u=.08+l*.52;_(n,.05,.34,d(t,.6),0,u,0,a);let c=-n/2+.1;for(;c<n/2-.16;){let m=.05+r()*.05,f=.3+r()*.13;r()>.12&&_(m,f,.24,d(Za[Math.floor(r()*Za.length)],.8),c+m/2,u+.03+f/2,.02,a),c+=m+.012}}return a}function kr(n="#e8c87a",e=1){let t=new J;H(.02,.02,.7,d("#8a7a4a",.4,void 0,1,.6),0,.35,0,t,8),Q(.14,d(n,.3,"#ffdf9a",1.6),0,-.05,0,t,14);for(let i=0;i<8;i++){let a=i/8*Math.PI*2;Ye([[0,.05,0],[Math.sin(a)*.42,-.12,Math.cos(a)*.42],[Math.sin(a)*.5,.08,Math.cos(a)*.5]],.018,d("#c8a85a",.35,void 0,1,.7),t,10),Q(.055,d("#fff2cc",.25,"#ffe9a8",2),Math.sin(a)*.5,.16,Math.cos(a)*.5,t,10),Q(.035,d("#e8f0f8",.15,"#cfe4ff",.8),Math.sin(a)*.34,-.24,Math.cos(a)*.34,t,8)}return t.scale.setScalar(e),t}function wi(n=1,e="#b06a48"){let t=new J;return H(.24,.17,.42,d(e,.85),0,.21,0,t,14),H(.26,.26,.08,d(e,.8),0,.44,0,t,14),H(.035,.05,.55,d("#5a7a3a",.9),0,.72,0,t,8),[[0,1.25,0,.42],[.3,1.05,.1,.3],[-.3,1.08,-.08,.32],[.08,1.5,-.12,.3],[-.12,1.45,.18,.28]].forEach(([i,a,s,r])=>Q(r,d("#4e9a4e",.95),i,a,s,t,12)),t.scale.setScalar(n),t}function Ph(n=1.3,e=.95,t="#7ab0d8",i="#c8a85a"){let a=new J;_(n+.12,e+.12,.06,d(i,.4,void 0,1,.5),0,0,0,a);let s=un(256,192,(o,l,u)=>{let c=o.createLinearGradient(0,0,0,u);c.addColorStop(0,t),c.addColorStop(1,"#eaf4e2"),o.fillStyle=c,o.fillRect(0,0,l,u),o.fillStyle="#fff3c8",o.beginPath(),o.arc(l*.78,u*.26,22,0,7),o.fill(),o.fillStyle="#5a9a5e",o.beginPath(),o.moveTo(0,u),o.quadraticCurveTo(l*.3,u*.45,l*.62,u),o.fill(),o.fillStyle="#47854e",o.beginPath(),o.moveTo(l*.35,u),o.quadraticCurveTo(l*.72,u*.5,l,u),o.fill()}),r=ee(new at(n,e),gn(s,.7),0,0,.04,a,!1);return a}function $a(n=3.4,e=2.4,t="#7a4a6a",i="#e8d8b8"){let a=new J,s=un(256,192,(o,l,u)=>{o.fillStyle=t,o.fillRect(0,0,l,u),o.strokeStyle=i,o.lineWidth=7,o.strokeRect(14,14,l-28,u-28),o.lineWidth=3,o.strokeRect(30,30,l-60,u-60),o.fillStyle=i;for(let c=0;c<5;c++)for(let m=0;m<3;m++){let f=52+c*38,p=48+m*48;o.beginPath(),o.moveTo(f,p-13),o.lineTo(f+13,p),o.lineTo(f,p+13),o.lineTo(f-13,p),o.fill()}}),r=ee(new at(n,e),gn(s,.98),0,.015,0,a,!1);return r.rotation.x=-Math.PI/2,a}function Gp(n="#4a7ab8"){let e=new J,t=d(n,.32,void 0,1,.35),i=_(3.6,.62,1.62,t,0,.62,0,e);_(3.7,.3,1.66,t,0,.42,0,e);let a=_(1.9,.58,1.46,Ti("#9fd0ea"),-.12,1.18,0,e);return _(2,.09,1.52,t,-.12,1.5,0,e),[-1.18,1.18].forEach(s=>[-.78,.78].forEach(r=>{let o=H(.34,.34,.24,d("#22262e",.85),s,.34,r,e,18);o.rotation.x=Math.PI/2;let l=H(.17,.17,.26,d("#c8ccd6",.3,void 0,1,.7),s,.34,r,e,12);l.rotation.x=Math.PI/2})),[-.55,.55].forEach(s=>{Q(.11,d("#fff2cc",.25,"#ffe9a8",1.4),1.83,.66,s,e,10).scale.x=.5,_(.05,.12,.34,d("#c85a5a",.4,"#a83a3a",.5),-1.84,.68,s,e)}),_(.06,.22,1.1,d("#2e3238",.5),1.86,.5,0,e),e}function Rh(n=16,e=2,t=3){let i=new J,a=ee(new at(n,e*5.6+2),d("#5c6068",.95),0,.01,0,i,!1);a.rotation.x=-Math.PI/2;let s=["#4a7ab8","#e8e4da","#3a3f48","#7ab0a0","#c88a6a","#8a6ab8","#5a9a6a","#d8d2c4"],r=t*331+7,o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<e;l++){let u=-((e-1)*5.6)/2+l*5.6;for(let c=-n/2+1.4;c<n/2-1;c+=2.8)if(_(.12,.02,4.6,d("#f4ecd2",.8),c-1.4,.03,u,i),o()>.22){let m=Gp(s[Math.floor(o()*s.length)]);m.position.set(c,0,u+(l%2?.1:-.1)),m.rotation.y=Math.PI/2+(l%2?Math.PI:0),i.add(m)}}return i}function la(n=10,e=4.2,t=6,i="#f2ead8",a="#e2d4b8",s="#d4c2a2"){let r=new J,o=ee(new at(n,t),gn(Pr(a,s),.9),0,0,0,r,!1);return o.rotation.x=-Math.PI/2,_(n,e,.22,d(i,.92),0,e/2,-t/2,r),[-1,1].forEach(l=>_(.22,e,t*.55,d(i,.92),l*n/2,e/2,-t/2+t*.275,r)),_(n,.18,t*.5,d("#faf6ec",.9),0,e,-t/4,r),_(n,.16,.1,d("#ffffff",.7),0,.08,-t/2+.16,r),r}function Cr(n=1.6,e=1.9,t="#7ab0d8"){let i=new J;return _(n+.16,e+.16,.1,d("#ffffff",.6),0,0,0,i),_(n,e,.12,Ti("#bfe2f6"),0,0,.01,i),_(.06,e,.14,d("#ffffff",.6),0,0,.02,i),_(n,.06,.14,d("#ffffff",.6),0,0,.02,i),[-1,1].forEach(a=>{let s=_(.34,e+.25,.08,d(t,.95),a*(n/2+.1),.02,.09,i);s.rotation.z=a*.04}),H(.03,.03,n+.7,d("#c8a85a",.4,void 0,1,.6),0,e/2+.22,.1,i,8).rotation.z=Math.PI/2,i}function kh(n={}){let e=D0(),t=new J;return t.add(e.root),n.skala&&t.scale.setScalar(n.skala),In(t,e.update)}function n_(n=0){let t=ln([{dinding:"#f2ead8",aksen:"#5b9bd5"},{dinding:"#e8f2e4",aksen:"#57a86a"},{dinding:"#f6ecdd",aksen:"#c88a5a"}],n),i=new J;i.add(la(10.5,4.2,6.4,t.dinding)),_(4.6,1.9,.1,d("#8a5f3a",.6),-1.2,2.35,-3.05,i),_(4.35,1.68,.12,d("#2e5a4a",.85),-1.2,2.35,-3.04,i);for(let m=0;m<4;m++)_(2.6-m*.35,.05,.02,d("#eaf4ee",.9),-1.9,2.85-m*.34,-2.96,i);_(.5,.5,.02,d("#eaf4ee",.9),.35,2.5,-2.96,i);let a=H(.34,.34,.07,d("#ffffff",.5),2.6,3.35,-3.05,i,24);a.rotation.x=Math.PI/2,_(.04,.24,.02,d("#2e3238"),2.6,3.45,-3,i);let s=_(.035,.19,.02,d("#2e3238"),2.68,3.3,-3,i);s.rotation.z=-.9,[3.9,-4.35].forEach((m,f)=>{let p=Ph(1,1.3,f?"#8ec8a8":"#7ab0d8","#ffffff");p.position.set(m,2.4,-3.05),i.add(p)}),[-2.6,.2].forEach(m=>{let f=Cr(1.5,1.9,t.aksen);f.position.set(m+4.6,2.45,-3.08),f.scale.setScalar(.85),i.add(f)});let r=Ja(1.7,.8,.76,"#8a5f3a");r.position.set(-1.2,0,-1.9),i.add(r);let o=F0("#3a5a7a");o.position.set(-1.2,0,-2.55),i.add(o),_(.34,.07,.26,d("#5b9bd5",.8),-1.65,.83,-1.9,i),_(.3,.06,.24,d("#e88bb0",.8),-1.62,.9,-1.88,i),H(.07,.09,.22,d("#7ab0d8",.4),-.62,.9,-1.95,i,12),Q(.11,d("#e88bb0",.9),-.62,1.12,-1.95,i,10),Q(.09,d("#f2c8d8",.9),-.5,1.05,-1.88,i,10);let l=["#d8b88a","#c8d8e8","#e8d0b8"];for(let m=0;m<3;m++)for(let f=0;f<4;f++){let p=-3.6+f*2.35+(f>1?.5:0),h=-.55+m*1.45,g=Ja(1.15,.62,.72,l[(m+f)%3]);g.position.set(p,0,h),i.add(g),[-.3,.3].forEach(b=>{let x=Cs(t.aksen);x.position.set(p+b,0,h+.58),x.rotation.y=Math.PI,i.add(x)}),_(.3,.05,.22,d(Za[(m*4+f)%Za.length],.8),p-.25,.78,h,i),H(.05,.05,.2,d("#7ab0d8",.4),p+.38,.85,h-.12,i,10)}let u=il(1.5,2,"#8a5f3a",n+2);u.position.set(-4.55,0,-2.2),u.rotation.y=Math.PI/2,i.add(u);let c=wi(.9);return c.position.set(4.6,0,-2.5),i.add(c),In(i)}function i_(n=0){let e=new J;e.add(la(10.5,4.4,6.4,ln(["#f2ead8","#eaf0e6","#f6eedd"],n),"#d8c8a8","#cbb894"));for(let a=0;a<4;a++){let s=il(1.9,2.9,ln(["#7a5230","#5a6a7a","#8a6a48"],n+a),a+n*3+1);s.position.set(-3.9+a*2.6,0,-2.75),e.add(s)}[-3.4,3.4].forEach((a,s)=>{let r=il(2.4,2.2,"#7a5230",s+7);r.position.set(a,0,-.4),r.rotation.y=a<0?Math.PI/2:-Math.PI/2,e.add(r)}),[-1.6,1.6].forEach(a=>{let s=Ja(2.6,1,.76,"#8a5f3a");s.position.set(a,0,1.15),e.add(s),[-.85,0,.85].forEach(r=>{let o=Cs("#5a7a9a");o.position.set(a+r,0,1.95),o.rotation.y=Math.PI,e.add(o);let l=Cs("#5a7a9a");l.position.set(a+r,0,.35),e.add(l),_(.36,.05,.27,d(Za[Math.abs(Math.round(r*10))%Za.length],.8),a+r,.82,1.15,e)}),H(.03,.05,.42,d("#3a5a4a",.5),a,1,1.15,e,8),ee(new ht(.2,.22,16,1,!0),d("#3a7a5a",.6,"#ffe9a8",.7),a,1.28,1.15,e)});let t=ks("#7a9a6a",2);t.position.set(0,0,2.9),t.rotation.y=Math.PI,e.add(t);let i=$a(3.6,1.6,"#5a6a8a");return i.position.set(0,0,2.2),e.add(i),In(e)}function a_(n=0){let e=ln(["#5b9bd5","#57a86a","#e0a05a"],n),t=new J;t.add(la(10.5,4,6.4,"#f6efe0")),[-3.1,0,3.1].forEach((a,s)=>{_(2.7,1.05,.9,d(ln(["#a8713a","#7a9a6a","#5a7a9a"],s+n),.6),a,.53,-2.35,t),_(2.7,.08,.95,d("#f4ecd8",.5),a,1.09,-2.35,t),_(2.3,.62,.55,Ti("#cfe8f6"),a,1.44,-2.5,t);for(let r=0;r<4;r++)Q(.13,d(Za[(s+r)%Za.length],.85),a-.8+r*.52,1.28,-2.5,t,10).scale.y=.65;_(2.4,.75,.07,d(e,.7),a,2.85,-3.05,t);for(let r=0;r<3;r++)_(1.9-r*.4,.09,.02,d("#ffffff",.85),a-.15,3.05-r*.22,-3,t);H(.24,.24,.3,d("#b8c0cc",.3,void 0,1,.7),a+1.05,1.28,-2.2,t,16),H(.25,.25,.05,d("#8a909c",.35,void 0,1,.7),a+1.05,1.45,-2.2,t,16)});let i=["#e88bb0","#5b9bd5","#57b25e","#e8b45a"];for(let a=0;a<6;a++){let s=-3.9+a%3*3.9,r=-.5+Math.floor(a/3)*2.3;H(.62,.62,.07,d("#f4ecd8",.5),s,.74,r,t,20),H(.06,.08,.72,d("#8a909c",.4,void 0,1,.6),s,.37,r,t,10);for(let o=0;o<4;o++){let l=o*Math.PI/2+.4,u=Cs(i[(a+o)%4]);u.position.set(s+Math.sin(l)*.95,0,r+Math.cos(l)*.95),u.rotation.y=l+Math.PI,t.add(u)}H(.16,.12,.06,d("#ffffff",.4),s-.25,.8,r+.15,t,14),H(.16,.12,.06,d("#ffffff",.4),s+.28,.8,r-.12,t,14),H(.05,.04,.16,d("#e88a5a",.4),s+.05,.85,r+.3,t,10)}return In(t)}var s_=[{dinding:"#f4ecd8",aksen:"#8a6a48",atap:"#7a5a48",pintu:"#5a3d28"},{dinding:"#eef0ea",aksen:"#4a5a6a",atap:"#4e5a68",pintu:"#33404e"},{dinding:"#f6e8d8",aksen:"#9a7a5a",atap:"#96685a",pintu:"#6a4434"}];function Ch(n={}){let e=ln(s_,n.gaya??0),t=n.warna??e.dinding,i=n.aksen??e.aksen,a=new J,s=ee(new at(34,26),d("#69b45e",.95),0,-.03,2,a,!1);s.rotation.x=-Math.PI/2;let r=ee(new at(3.6,13),gn(Pr("#ddd0b4","#cfc0a0"),.95),0,.01,4.5,a,!1);r.rotation.x=-Math.PI/2;let o=new J;o.position.z=-3.4,a.add(o),_(12.5,3.4,6,d(t,.85),0,1.7,0,o),_(12.5,3.1,6,d(t,.85),0,4.95,0,o),_(12.9,.3,6.4,d(i,.6),0,3.5,0,o),_(12.9,.34,6.4,d(i,.6),0,6.6,0,o);let l=ee(new ht(8.6,2.5,4),d(e.atap,.85),0,8,0,o);l.rotation.y=Math.PI/4,l.scale.set(1.06,1,.62),_(3.2,.28,1.1,d(e.atap,.85),0,9.3,0,o),_(4.4,2.9,5.4,d(t,.85),8.2,1.45,.2,o);let u=ee(new ht(3.6,1.5,4),d(e.atap,.85),8.2,3.65,.2,o);u.rotation.y=Math.PI/4,u.scale.set(1,1,.95),_(3.4,2.3,.14,d("#e8e2d2",.6),8.2,1.15,2.95,o);for(let y=0;y<4;y++)_(3.4,.06,.05,d("#b8b0a0",.6),8.2,.5+y*.55,3.03,o);[-2.7,-.9,.9,2.7].forEach(y=>{H(.3,.34,6.2,d("#fbf7ec",.55),y,3.1,4.1,o,16),_(.85,.32,.85,d(i,.6),y,6.35,4.1,o),_(.85,.3,.85,d(i,.6),y,.15,4.1,o)}),_(7.4,.4,2.2,d("#fbf7ec",.6),0,6.65,3.7,o);let c=ee(new Li(new Yn([new xe(-3.7,0),new xe(3.7,0),new xe(0,1.5)]),{depth:.5,bevelEnabled:!1}),d(t,.8),0,6.85,4.35,o),m=H(.4,.4,.1,d("#c8a85a",.35,void 0,1,.6),0,7.35,4.9,o,20);m.rotation.x=Math.PI/2;for(let y=0;y<3;y++)_(5.6-y*.7,.18,.62,d("#e8dfc8",.8),0,.09+y*.17,5.15-y*.55,o);_(2.5,3.1,.18,d("#fbf7ec",.6),0,2.05,3.02,o);let f=U0(.92,2.85,e.pintu);f.pivot.position.set(-.95,.52,3.12),f.pivot.rotation.y=Math.PI,o.add(f.pivot);let p=U0(.92,2.85,e.pintu);p.pivot.position.set(.03,.52,3.12),o.add(p.pivot);let h=(y,S,M=1.7,T=2)=>{_(M+.2,T+.2,.12,d("#fbf7ec",.6),y,S,3.02,o),_(M,T,.14,new yt({color:"#ffe2b0",roughness:.2,emissive:"#e8a85a",emissiveIntensity:.55}),y,S,3.04,o),_(.07,T,.16,d("#fbf7ec",.6),y,S,3.05,o),_(M,.07,.16,d("#fbf7ec",.6),y,S,3.05,o)};[-5.1,-3.6,3.6,5.1].forEach(y=>{h(y,1.95),h(y,5.05,1.5,1.8)}),h(0,5.15,2.2,1.9),_(8.6,.18,1.15,d("#e8dfc8",.75),0,3.62,3.55,o);for(let y=-4.15;y<=4.16;y+=.42)H(.028,.028,.85,d("#3a3f48",.5),y,4.12,4.05,o,6);_(8.6,.07,.09,d("#3a3f48",.5),0,4.58,4.05,o);let g=new J;g.position.set(-9.6,0,1.6),a.add(g),_(5.6,.5,8.4,d("#d8cbb2",.9),0,.25,0,g);let b=ee(new at(4.7,7.5),new yt({color:"#4ab8d8",roughness:.1,metalness:.3,emissive:"#1a6a8a",emissiveIntensity:.4}),0,.52,0,g,!1);b.rotation.x=-Math.PI/2,_(.5,.08,1.6,d("#e8f0f4",.4),0,.62,-4.6,g),[-2.2,2.2].forEach(y=>{H(.05,.05,2.1,d("#f4ecd8",.6),y,1.05,4.9,g,8),ee(new ht(1.25,.55,12),d("#e8f0e4",.9),y,2.25,4.9,g),_(.65,.16,1.7,d("#f4ecd8",.85),y,.42,4.9,g)}),[[-7.5,6.5],[7.8,5.5],[-13,-2],[13.5,0],[5.5,8.5]].forEach(([y,S],M)=>{let T=Si(1.35,M+3);T.position.set(y,0,S),a.add(T)}),[-3.4,3.4].forEach(y=>{_(2.6,.4,1.1,d("#7a5a48",.9),y,.2,7.6,a);for(let S=0;S<9;S++)Q(.17,d(["#e88bb0","#f2c8d8","#b8d88a","#e8b45a"][S%4],.95),y-1.05+S%5*.52,.55,7.6+(S>4?.28:-.28),a,10);H(.045,.045,1.7,d("#3a3f48",.5),y*1.45,.85,5.6,a,8),Q(.17,d("#fff2cc",.3,"#ffe9a8",1.8),y*1.45,1.82,5.6,a,12)}),[-1,1].forEach(y=>{for(let S=2.6;S<15;S+=.55)H(.03,.03,1.5,d("#3a4a42",.55),y*S,.75,10.6,a,6);_(12.6,.07,.07,d("#3a4a42",.55),y*8.7,1.48,10.6,a),_(.62,2.1,.62,d(t,.8),y*2.25,1.05,10.6,a),Q(.3,d("#fff2cc",.3,"#ffe9a8",1.6),y*2.25,2.38,10.6,a,14)});let x=Gp(ln(["#3a3f48","#e8e4da","#4a6a8a"],n.gaya??0));return x.position.set(5.6,0,3.4),x.rotation.y=-Math.PI/2,a.add(x),n.skala&&a.scale.setScalar(n.skala),In(a,()=>{},[p])}function Ih(n=0){let e=ln([{dinding:"#f4ecd8",sofa:"#5a7a9a",karpet:"#6a4a6a",aksen:"#c8a85a"},{dinding:"#eef0ea",sofa:"#7a9a7a",karpet:"#4a5a6a",aksen:"#b8c0cc"},{dinding:"#f6ecdd",sofa:"#a87a6a",karpet:"#7a5a48",aksen:"#d8b878"}],n),t=new J;t.add(la(12,6.4,7.5,e.dinding,"#e8dcc2","#dcc9a8")),[-4.6,4.6].forEach(p=>{H(.32,.36,6.4,d("#fbf7ec",.55),p,3.2,-1.2,t,16),_(.9,.3,.9,d(e.aksen,.5,void 0,1,.4),p,6.15,-1.2,t)});let i=kr("#e8c87a",1.9);i.position.set(-.6,5.55,-.6),t.add(i),[-3.4,.4].forEach(p=>{let h=Cr(2.3,3.6,"#c8b8d8");h.position.set(p,3.1,-3.62),t.add(h)});let a=new J;a.position.set(3.1,0,-2.9),t.add(a);for(let p=0;p<11;p++){let h=p/10,g=-.5+h*1.5,b=Math.sin(g)*2.5,x=2.6-h*2.2+Math.cos(g)*.4,y=_(1.7,.16,.62,d("#e8dfc8",.65),b,.22+p*.34,x,a);y.rotation.y=-g*.55;let S=_(1.05,.05,.58,d(e.karpet,.95),b,.33+p*.34,x,a);S.rotation.y=-g*.55,H(.03,.03,.85,d("#3a3f48",.5),b-.78,.65+p*.34,x,a,6)}Ye([[-1.9,1.25,2.75],[-.6,2.4,1.9],[.7,3.6,1],[1.75,4.75,.55]],.05,d(e.aksen,.4,void 0,1,.5),a,24),_(3.4,.2,1.6,d("#e8dfc8",.7),4.15,4.05,-3,t);let s=$a(5.2,3.6,e.karpet);s.position.set(-1.1,0,.7),t.add(s);let r=ks(e.sofa,3.1);r.position.set(-1.1,0,-.75),t.add(r),[-3.35,1.15].forEach(p=>{let h=ks(e.sofa,1.25);h.position.set(p,0,.75),h.rotation.y=p<-1?Math.PI/2:-Math.PI/2,t.add(h)}),_(1.7,.12,.95,d("#f4f0e8",.25,void 0,1,.2),-1.1,.5,.75,t),_(1.45,.42,.7,d(e.aksen,.4,void 0,1,.5),-1.1,.24,.75,t),H(.09,.12,.34,d("#7ab0d8",.3),-1.5,.73,.75,t,12),Q(.17,d("#e88bb0",.9),-1.5,1.02,.75,t,12),Q(.13,d("#f2c8d8",.9),-1.32,.95,.85,t,10),_(.44,.06,.32,d("#5a4a6a",.8),-.62,.59,.8,t),_(1.9,1.7,.5,d("#e8dfc8",.7),-5.15,.85,-1.6,t),_(1.15,1,.54,d("#3a3230",.9),-5.15,.62,-1.58,t);let o=Q(.34,d("#f2a85a",.6,"#e87a2a",2.2),-5.15,.45,-1.35,t,12);o.scale.set(1.25,.85,.6),_(2.15,.14,.66,d(e.aksen,.45,void 0,1,.4),-5.15,1.78,-1.6,t);let l=Ph(1.7,1.25,"#7ab0d8");l.position.set(-5.15,2.85,-1.82),t.add(l);let u=new J;u.position.set(1.9,0,2.15),u.rotation.y=-.5,t.add(u),_(1.5,.32,1.15,d("#22222a",.3,void 0,1,.4),0,.78,0,u),_(1.35,.07,.34,d("#f6f2e8",.5),0,.72,.68,u);let c=_(1.45,.06,1.05,d("#22222a",.3),-.1,1.28,-.25,u);c.rotation.z=.42,[[-.62,.45],[.62,.45],[.55,-.45]].forEach(([p,h])=>H(.05,.06,.66,d("#22222a",.4),p,.33,h,u,8));let m=wi(1.25);m.position.set(-5.2,0,1.6),t.add(m);let f=wi(1.05,"#8a9a7a");return f.position.set(5.3,0,1.9),t.add(f),In(t,p=>{o.scale.y=.85+Math.sin(p*7)*.1})}function r_(n=0){let e=ln(["#3a5a6a","#5a7a5a","#7a6a8a"],n),t=new J;t.add(la(10.5,4.2,6.4,"#f4eee0","#e8e0cc","#ddd0b4")),_(7.6,.92,.78,d(e,.55),-.9,.46,-2.75,t),_(7.8,.09,.86,d("#f4f0e8",.3,void 0,1,.2),-.9,.97,-2.75,t),_(5.6,1.05,.5,d(e,.55),-1.9,3.05,-2.95,t);for(let a=0;a<5;a++)_(.05,.5,.04,d("#d8b040",.35,void 0,1,.6),-3.9+a*1.35,.55,-2.34,t);_(1.05,.06,.68,d("#22262e",.4),-2.6,1.04,-2.75,t),[-.26,.26].forEach(a=>[-.17,.17].forEach(s=>H(.13,.13,.03,d("#3a3f48",.5),-2.6+a,1.08,-2.75+s,t,16))),H(.19,.19,.2,d("#b8c0cc",.3,void 0,1,.7),-2.86,1.2,-2.92,t,16),_(.95,.75,.06,d("#2e3238",.35,void 0,1,.4),-2.6,.5,-2.34,t),_(1.25,2.25,.85,d("#c8ccd6",.3,void 0,1,.65),3.55,1.13,-2.7,t),_(.05,1.5,.05,d("#8a909c",.35,void 0,1,.7),3.32,1.25,-2.24,t),_(.05,1.5,.05,d("#8a909c",.35,void 0,1,.7),3.78,1.25,-2.24,t),_(.95,.16,.55,d("#9aa2ae",.35,void 0,1,.6),.35,.99,-2.75,t),Ye([[.35,1.02,-3.05],[.35,1.5,-3.05],[.35,1.58,-2.72]],.035,d("#b8c0cc",.3,void 0,1,.7),t,12),_(3.3,.95,1.25,d(e,.55),-.5,.48,.35,t),_(3.6,.1,1.5,d("#f4f0e8",.3,void 0,1,.2),-.5,1,.35,t),[-1.55,-.5,.55].forEach(a=>{H(.3,.3,.09,d("#a8713a",.6),a,.78,1.55,t,16),H(.04,.04,.74,d("#3a3f48",.5),a,.38,1.55,t,8);let s=kr("#e8c87a",.55);s.position.set(a,3.15,.35),t.add(s)}),H(.34,.22,.16,d("#7ab0d8",.4),-.5,1.13,.35,t,16),[["#e8a05a",-.62,.28],["#a8c86a",-.42,.42],["#e88bb0",-.52,.22]].forEach(([a,s,r])=>Q(.11,d(a,.7),s,1.26,r,t,12));let i=Ja(2.2,1.1,.76,"#8a5f3a");return i.position.set(3.35,0,1.15),i.rotation.y=Math.PI/2,t.add(i),[-.7,0,.7].forEach(a=>[-1,1].forEach(s=>{let r=Cs("#c8a87a");r.position.set(3.35+s*.85,0,1.15+a),r.rotation.y=s>0?-Math.PI/2:Math.PI/2,t.add(r)})),In(t)}function zp(n=0){let e=ln([{dinding:"#eef0f4",seprei:"#b8cfe8",selimut:"#5a7aa8",sofa:"#8aa8c8"},{dinding:"#f6eee8",seprei:"#f0d8c8",selimut:"#b88a7a",sofa:"#c8a894"},{dinding:"#ecf2ea",seprei:"#c8e0c8",selimut:"#6a9a72",sofa:"#94b894"}],n),t=new J;t.add(la(10.5,4.3,6.4,e.dinding,"#e2d4bc","#d4c2a2"));let i=$a(4.6,3.4,e.selimut);i.position.set(-1.4,0,.2),t.add(i);let a=Hp(e.seprei,e.selimut,2.1);a.position.set(-1.4,0,-1.55),t.add(a),_(3.1,2.3,.12,d(e.sofa,.9),-1.4,1.65,-3.08,t),[-3.35,.55].forEach(p=>{let h=Ja(.62,.5,.58,"#8a5f3a");h.position.set(p,0,-2.55),t.add(h),H(.05,.07,.34,d("#c8a85a",.4,void 0,1,.5),p,.78,-2.55,t,10),ee(new ht(.21,.26,16,1,!0),d("#f6ecd8",.8,"#ffe9a8",.9),p,1.06,-2.55,t)});let s=t_("#7a5f48",2.2,2.6);s.position.set(3.9,0,-2.8),t.add(s);let r=Ja(1.5,.55,.76,"#f0e6d4");r.position.set(3.9,0,-.9),t.add(r);let o=H(.42,.42,.05,d("#cfe4f2",.12,"#9ac8e8",.5,.6),3.9,1.55,-1.12,t,24);o.rotation.x=Math.PI/2,o.scale.y=1,o.scale.x=.82;let l=Cs(e.sofa);l.position.set(3.9,0,-.25),l.rotation.y=Math.PI,t.add(l);let u=ks(e.sofa,1.9);u.position.set(2.9,0,1.95),u.rotation.y=Math.PI+.35,t.add(u);let c=Cr(2,2.5,e.sofa);c.position.set(-4.35,2.5,-3.08),t.add(c);let m=kr("#e8c87a",.9);m.position.set(-.6,3.55,.4),t.add(m);let f=wi(1);return f.position.set(-4.7,0,1.8),t.add(f),In(t)}function o_(n=0){let e=ln(["#7ab0c8","#8ab89a","#b8a8c8"],n),t=new J;t.add(la(9.5,4,6,"#eef4f6","#dfe9ec","#cddde2"));let i=new J;i.position.set(-2.7,0,-1.2),i.rotation.y=.25,t.add(i),H(.85,.62,.72,d("#ffffff",.3),0,.44,0,i,24).scale.set(1.45,1,.82),H(.76,.76,.06,new yt({color:"#8ad0e8",roughness:.1,emissive:"#3a8ab0",emissiveIntensity:.35}),0,.76,0,i,24).scale.set(1.45,1,.82),Ye([[1.35,.1,0],[1.35,1.15,0],[1,1.28,0]],.04,d("#b8c0cc",.3,void 0,1,.7),i,12),_(1.9,2.6,.06,new yt({color:"#cfe8f2",transparent:!0,opacity:.35,roughness:.1}),3.55,1.3,-1.55,t),_(.06,2.6,1.7,new yt({color:"#cfe8f2",transparent:!0,opacity:.35,roughness:.1}),2.62,1.3,-2.35,t),H(.04,.04,1.1,d("#b8c0cc",.3,void 0,1,.7),4.25,2.35,-2.85,t,8),H(.24,.24,.05,d("#b8c0cc",.3,void 0,1,.7),4.25,2.92,-2.85,t,18),_(1.9,.12,1.7,d("#dfe9ec",.6),3.55,.06,-2.35,t),_(2.9,.85,.72,d("#7a5f48",.55),-.2,.55,-2.72,t),_(3.05,.09,.8,d("#f4f0e8",.3),-.2,1.02,-2.72,t),[-.95,.55].forEach(l=>{H(.3,.22,.18,d("#ffffff",.3),l,1.13,-2.72,t,18),Ye([[l,1.06,-3],[l,1.42,-3],[l,1.48,-2.78]],.03,d("#b8c0cc",.3,void 0,1,.7),t,10);let u=H(.44,.44,.05,d("#cfe4f2",.12,"#9ac8e8",.5,.6),l,2.05,-3.05,t,24);u.rotation.x=Math.PI/2;let c=ee(new qe(.46,.03,8,28),d("#c8a85a",.4,void 0,1,.5),l,2.05,-3.02,t)}),H(.03,.03,1.1,d("#b8c0cc",.35,void 0,1,.7),-4.35,1.75,-2.2,t,8).rotation.z=Math.PI/2,_(.5,1.05,.07,d(e,.98),-4.6,1.22,-2.2,t),_(.5,.9,.07,d("#f4f0e8",.98),-4.05,1.3,-2.2,t);let r=wi(.95,"#e8e2d2");r.position.set(4.35,0,1.4),t.add(r);let o=$a(2.6,1.5,e,"#ffffff");return o.position.set(-1.2,0,.9),t.add(o),In(t)}function nl(n=0){let e=ln([{dinding:"#eef2f6",meja:"#e8e2d2",kursi:"#2e4a6a",aksen:"#4a8ab8"},{dinding:"#f2f0e8",meja:"#d8c8a8",kursi:"#3a6a5a",aksen:"#57a86a"},{dinding:"#f0eef4",meja:"#e2dce8",kursi:"#5a4a7a",aksen:"#8a6ab8"}],n),t=new J;t.add(la(12,4.4,7,e.dinding,"#d8dde2","#c8cfd6")),_(11.4,2.9,.1,Ti("#bfe0f2"),0,2.55,-3.42,t);for(let c=0;c<9;c++)_(.09,2.9,.13,d("#8a909c",.45),-5.4+c*1.35,2.55,-3.4,t);let i=new J;i.position.z=-7.5,t.add(i),[[-5,3.4],[-3.2,4.6],[-1.2,2.8],[.9,5.2],[3,3.6],[4.9,4.4]].forEach(([c,m],f)=>{let p=_(1.5,m,1.2,gn(Bp("#9ab8cc","#cfe8f6","#7aa8c8",4,8),.6),c,m/2,-f*.4,i)});let a=new J;a.position.set(-4.15,0,1.9),a.rotation.y=.5,t.add(a),_(2.5,1.08,.8,d(e.aksen,.5),0,.54,0,a),_(2.65,.09,.95,d("#f4f0e8",.35),0,1.12,0,a),_(1.7,.5,.05,d("#f4f0e8",.6),0,.62,.42,a);let s=H(.42,.42,.07,d(e.aksen,.4,e.aksen,.35),-4.9,3.15,-3.38,t,24);s.rotation.x=Math.PI/2,Q(.18,d("#ffffff",.5),-4.9,3.15,-3.32,t,12).scale.z=.4;let r=["#4ab0f0","#57c8a8","#e8b45a","#b88ad8"];for(let c=0;c<2;c++)for(let m=0;m<3;m++){let f=-2.9+m*2.85,p=-1.55+c*2.15,h=Ja(2.3,.95,.76,e.meja);h.position.set(f,0,p),t.add(h),[-.58,.58].forEach((g,b)=>{_(.72,.46,.05,d("#22262e",.4),f+g,1.18,p-.22,t),_(.64,.38,.055,d(r[(c+m+b)%4],.25,r[(c+m+b)%4],.55),f+g,1.18,p-.21,t),_(.09,.3,.09,d("#3a3f48",.5),f+g,.92,p-.24,t),_(.52,.035,.2,d("#e8e8e8",.6),f+g,.81,p+.12,t);let x=F0(e.kursi);x.position.set(f+g,0,p+.78),x.rotation.y=Math.PI+(b?.18:-.14),t.add(x)}),H(.06,.05,.14,d("#e88a5a",.5),f+1,.86,p+.25,t,10)}let o=new J;o.position.set(4.55,0,2.05),o.rotation.y=-.32,t.add(o),_(3.1,2.7,.06,new yt({color:"#cfe8f2",transparent:!0,opacity:.32,roughness:.12}),0,1.35,-1.15,o),H(1.05,1.05,.09,d("#8a5f3a",.5),0,.76,0,o,24).scale.set(1.35,1,.8),H(.14,.2,.72,d("#5a4028",.55),0,.37,0,o,12);for(let c=0;c<6;c++){let m=c/6*Math.PI*2,f=F0(e.kursi);f.position.set(Math.sin(m)*1.55,0,Math.cos(m)*1.05),f.rotation.y=m+Math.PI,o.add(f)}_(1.7,1,.06,d("#22262e",.4),0,1.95,-1.45,o),_(1.56,.86,.065,d("#eaf4fc",.3,"#bfe0f2",.5),0,1.95,-1.44,o),[.35,.6,.45,.8].forEach((c,m)=>_(.2,c*.7,.02,d(r[m],.6),-.55+m*.36,1.62+c*.35,-1.4,o)),[[-5.5,-2.6],[5.6,-2.6],[-5.6,3]].forEach(([c,m])=>{let f=wi(1.05);f.position.set(c,0,m),t.add(f)}),_(.42,1.05,.42,d("#e8ecef",.5),5.65,.53,.4,t),H(.17,.19,.42,new yt({color:"#8ac8e8",transparent:!0,opacity:.75,roughness:.2}),5.65,1.28,.4,t,14);let u=il(1.7,2.2,"#8a909c",n+4);return u.position.set(-5.55,0,-.6),u.rotation.y=Math.PI/2,t.add(u),[-3.5,0,3.5].forEach(c=>_(2,.07,.5,d("#ffffff",.4,"#fff2cc",1.1),c,4.32,-.4,t)),In(t)}var Vp=[{nama:"Studio Biru Laut",dinding:"#e6f0f8",aksen:"#3a7ab8",sofa:"#4a8ac8",seprei:"#b8d8f0",selimut:"#3a6a9a"},{nama:"Hangat Terakota",dinding:"#f8ece0",aksen:"#c87a52",sofa:"#d89a72",seprei:"#f0d8c0",selimut:"#b06a48"},{nama:"Hijau Segar",dinding:"#eaf4e6",aksen:"#4a9a5e",sofa:"#6ab87a",seprei:"#c8e8c8",selimut:"#4a8a58"},{nama:"Lavender Lembut",dinding:"#f0eaf8",aksen:"#8a6ab8",sofa:"#a88ad0",seprei:"#ddd0f2",selimut:"#7a5aa8"},{nama:"Kuning Mentega",dinding:"#faf3dc",aksen:"#d8a83a",sofa:"#e8c86a",seprei:"#f6e8b8",selimut:"#c89838"},{nama:"Pink Sakura",dinding:"#fbeaf0",aksen:"#d87a9a",sofa:"#e89ab8",seprei:"#f8d8e4",selimut:"#c86a8a"}];function Wp(n=0,e=3.6,t=4.6,i=3.1){let a=ln(Vp,n),s=new J,r=ee(new at(e,t),gn(Pr("#e2d4b8","#d4c2a2"),.9),0,0,-t/2,s,!1);r.rotation.x=-Math.PI/2,_(e,i,.18,d(a.dinding,.92),0,i/2,-t,s),[-1,1].forEach(x=>_(.16,i,t,d(a.dinding,.92),x*e/2,i/2,-t/2,s)),_(e,.14,t,d("#faf6ec",.9),0,i,-t/2,s);let o=Cr(1.5,1.7,a.aksen);o.position.set(-e/4,1.95,-t+.12),s.add(o);let l=Ph(.95,.72,a.aksen);l.position.set(e/4+.25,2.05,-t+.12),s.add(l);let u=Hp(a.seprei,a.selimut,1.35);u.position.set(-e/2+.85,0,-t+1.25),s.add(u);let c=ks(a.sofa,1.65);c.position.set(e/2-.62,0,-2.5),c.rotation.y=-Math.PI/2,s.add(c);let m=$a(1.9,2.4,a.aksen);m.position.set(.25,0,-2.7),s.add(m),_(1.5,.88,.62,d(a.aksen,.6),e/2-.85,.44,-t+.42,s),_(1.56,.07,.68,d("#f4f0e8",.4),e/2-.85,.92,-t+.42,s),H(.16,.16,.05,d("#22262e",.5),e/2-1.15,.98,-t+.42,s,14),_(.62,1.35,.6,d("#e8ecef",.4),e/2-.42,.68,-t+1.25,s);let f=Ja(1.25,.6,.74,"#a87a52");f.position.set(-e/2+.72,0,-1.15),f.rotation.y=Math.PI/2,s.add(f),_(.55,.36,.04,d("#22262e",.4),-e/2+.55,1.05,-1.15,s).rotation.y=Math.PI/2,_(.49,.3,.045,d(a.aksen,.3,a.aksen,.5),-e/2+.56,1.05,-1.15,s).rotation.y=Math.PI/2;let p=F0(a.aksen);p.position.set(-e/2+1.25,0,-1.15),p.rotation.y=-Math.PI/2,s.add(p),_(1.25,.72,.06,d("#22262e",.4),e/2-.12,1.85,-2.5,s).rotation.y=-Math.PI/2,_(1.14,.62,.065,d("#7ab8e8",.3,"#4a8ac8",.6),e/2-.13,1.85,-2.5,s).rotation.y=-Math.PI/2;let h=il(1,1.7,"#8a6a48",n+1);h.position.set(-e/2+.32,0,-3.1),h.rotation.y=Math.PI/2,s.add(h);let g=wi(.8);g.position.set(e/2-.45,0,-.55),s.add(g);let b=kr("#e8c87a",.6);return b.position.set(0,i-.62,-2.3),s.add(b),In(s)}function Lh(n={}){let r=["#3a7ab8","#c87a52","#4a9a5e","#8a6ab8","#d8a83a","#d87a9a"],o=new J,l=ee(new at(14.4+3,4.6),gn(Pr("#ddd2ba","#cfc0a2"),.92),0,0,2.3,o,!1);l.rotation.x=-Math.PI/2;let u=$a(14.4-1,1.7,ln(["#5a6a8a","#7a5a6a","#4a7a6a"],n.gaya??0));u.position.set(0,0,1.75),o.add(u),_(14.4+3,.16,2.6,d("#faf6ec",.9),0,3.2+.55,1,o);for(let g=0;g<4;g++){let b=-7.2+3.6*(g+.5);Q(.16,d("#fff2cc",.3,"#ffe9a8",1.7),b,3.2+.32,1.5,o,12),H(.025,.025,.24,d("#8a7a4a",.5),b,3.2+.5,1.5,o,6)}let c=[],m=[],f=1.08,p=2.32;for(let g=0;g<4;g++){let b=-7.2+3.6*(g+.5);m.push(b);let x=(n.gaya??0)+g,y=Wp(x,3.6-.12,4.6,3.2);y.root.position.set(b,0,-.11),o.add(y.root);let S=(3.6-f)/2;_(S,3.2,.22,d("#f2ead8",.92),b-f/2-S/2,3.2/2,0,o),_(S,3.2,.22,d("#f2ead8",.92),b+f/2+S/2,3.2/2,0,o),_(f,3.2-p,.22,d("#f2ead8",.92),b,p+(3.2-p)/2,0,o),_(3.6-.1,.22,.06,d(ln(r,x),.7),b,3.2-.28,.13,o);let M=H(.17,.17,.05,d(ln(r,x),.5),b+f/2+.42,2,.14,o,18);M.rotation.x=Math.PI/2,Q(.07,d("#ffffff",.5),b+f/2+.42,2,.18,o,10).scale.z=.45;let T=$a(1.25,.62,ln(r,x),"#f4ecd8");T.position.set(b,0,.55),o.add(T);let v=e_(f,p,"#fbf7ec",.22);v.position.set(b,0,0),o.add(v);let E=U0(f-.04,p-.03,ln(r,x));if(E.pivot.position.set(b-f/2+.02,.015,0),o.add(E.pivot),c.push(E),g<3){let w=wi(.85);w.position.set(b+3.6/2,0,.62),o.add(w)}}let h=Cr(1.7,2.2,"#7ab0d8");return h.position.set(-14.4/2-1.45,2,.9),h.rotation.y=Math.PI/2,o.add(h),_(.22,3.2+.6,4.6,d("#f2ead8",.92),-14.4/2-1.55,(3.2+.6)/2,2.3,o),_(.22,3.2+.6,4.6,d("#f2ead8",.92),14.4/2+1.55,(3.2+.6)/2,2.3,o),n.skala&&o.scale.setScalar(n.skala),{...In(o,()=>{},c),kamarX:m,dindingZ:0}}function O0(n={}){let e=ln([{dinding:"#7aa8c8",kaca:"#cfe8f6",dalam:"#5a8ab0",aksen:"#3a6a96"},{dinding:"#8ab8a8",kaca:"#d8f2e4",dalam:"#5a9880",aksen:"#3a7a62"},{dinding:"#a8a8c8",kaca:"#e4e0f6",dalam:"#7a7ab0",aksen:"#5a5a96"}],n.gaya??0),t=new J,i=ee(new at(40,30),d("#69b45e",.95),0,-.03,3,t,!1);i.rotation.x=-Math.PI/2;let a=new J;a.position.set(-1.5,0,-6),t.add(a);let s=17,r=_(10.5,s,7.5,gn(Bp(n.warna??e.dinding,e.kaca,e.dalam,9,14),.35),0,s/2+1.6,0,a);for(let m=0;m<7;m++)_(.22,s,.3,d("#eef2f4",.5),-4.8+m*1.6,s/2+1.6,3.82,a);_(11.1,.5,8.1,d(e.aksen,.55),0,s+1.85,0,a),_(4.2,1.1,3.4,d(e.aksen,.6),0,s+2.6,0,a),H(.05,.05,2.6,d("#8a909c",.4,void 0,1,.6),1.6,s+4.2,0,a,6),Q(.13,d("#e88a7a",.4,"#d86a5a",1.2),1.6,s+5.55,0,a,10),_(13.5,3.4,9,d("#eef2f4",.7),-1.5,1.7,-5.2,t),_(12.6,2.7,.16,Ti("#bfe2f6"),-1.5,1.62,-.62,t);for(let m=0;m<8;m++)_(.14,2.7,.2,d("#8a909c",.45),-7.2+m*1.62,1.62,-.6,t);_(7.5,.28,2.6,d(e.aksen,.5),-1.5,3.35,.55,t),[-4.9,1.9].forEach(m=>H(.17,.19,3.2,d("#dfe6ea",.45),m,1.6,1.65,t,12));let o=new J;o.position.set(-1.5,0,-.55),t.add(o),H(1.05,1.05,.16,d(e.aksen,.5),0,2.62,0,o,24);let l=new J;o.add(l);for(let m=0;m<3;m++){let f=m/3*Math.PI*2,p=_(.95,2.45,.05,new yt({color:"#cfe8f2",transparent:!0,opacity:.55,roughness:.15}),Math.sin(f)*.48,1.28,Math.cos(f)*.48,l);p.rotation.y=f}H(.07,.07,2.55,d("#8a909c",.4,void 0,1,.6),0,1.28,0,l,10);for(let m=0;m<3;m++)_(6.4-m*.8,.16,.6,d("#d8dee2",.8),-1.5,.08+m*.15,1.35-m*.5,t);let u=ee(new at(15,7),gn(Pr("#ddd6c4","#cfc4ac"),.95),-1.5,.01,4.6,t,!1);u.rotation.x=-Math.PI/2,H(1.5,1.65,.55,d("#d8dee2",.7),-6.8,.28,5.2,t,22),H(1.32,1.32,.08,new yt({color:"#6ac2e2",roughness:.12,emissive:"#2a7aa2",emissiveIntensity:.4}),-6.8,.56,5.2,t,22),H(.16,.24,.9,d("#d8dee2",.7),-6.8,.95,5.2,t,12),Q(.3,d("#bfe8f8",.2,"#8ad0f0",.8),-6.8,1.62,5.2,t,12).scale.y=1.35,[[-8.6,1.2],[5.6,1.2],[-8.6,7.6],[5.6,7.6]].forEach(([m,f],p)=>{let h=Si(1.2,p+8);h.position.set(m,0,f),t.add(h)});let c=Rh(11,2,(n.gaya??0)+5);return c.position.set(11.8,0,3.4),c.rotation.y=Math.PI/2,t.add(c),n.skala&&t.scale.setScalar(n.skala),In(t,m=>{l.rotation.y=m*.55})}function Dh(n={}){let e=ln([{dinding:"#e2e6ea",atap:"#5a7a96",aksen:"#3a7ab8",tangki:"#c8d2da"},{dinding:"#eae4d8",atap:"#7a8a6a",aksen:"#57a86a",tangki:"#d8d2c4"},{dinding:"#e4e8f0",atap:"#6a6a96",aksen:"#7a6ab8",tangki:"#ccd2e2"}],n.gaya??0),t=new J,i=ee(new at(42,30),d("#b8c4a8",.97),0,-.03,2,t,!1);i.rotation.x=-Math.PI/2;let a=ee(new at(30,17),gn(Pr("#c9cdd2","#bcc1c8",6),.95),0,.01,.5,t,!1);a.rotation.x=-Math.PI/2;let s=new J;s.position.set(-3.4,0,-5.2),t.add(s),_(15,4.6,7,d(n.warna??e.dinding,.8),0,2.3,0,s);for(let y=0;y<4;y++){let S=_(3.9,.16,7.4,d(e.atap,.7),-5.7+y*3.8,5.35,0,s);S.rotation.z=.34,_(.14,1.25,7,Ti("#bfe2f6"),-3.95+y*3.8,5.15,0,s)}_(15.3,.35,7.3,d(e.aksen,.6),0,4.72,0,s),[-4.6,.2].forEach(y=>{_(3.3,3.5,.16,d("#9aa6b2",.55,void 0,1,.4),y,1.75,3.55,s);for(let S=0;S<6;S++)_(3.3,.07,.05,d("#7c8894",.55),y,.45+S*.55,3.65,s);_(3.6,.32,.3,d(e.aksen,.6),y,3.72,3.6,s)});for(let y=0;y<5;y++)_(1.7,1.15,.12,d("#ffffff",.6),-6.2+y*3.1,3.85,3.53,s),_(1.5,.95,.14,Ti("#a8d4ec"),-6.2+y*3.1,3.85,3.54,s);let r=new J;r.position.set(6.4,0,-7.6),t.add(r),H(.85,1.25,12.5,d("#d8c8b8",.85),0,6.25,0,r,20),H(.92,.92,.7,d(e.aksen,.6),0,12.15,0,r,20),H(.88,.98,.55,d("#f4f0e8",.7),0,10.9,0,r,20),H(1.55,1.75,.8,d("#b8bcc2",.85),0,.4,0,r,20);let o=[];for(let y=0;y<16;y++){let S=new yt({color:"#f2f4f6",transparent:!0,opacity:.32,roughness:1}),M=ee(new Bt(.55,12,10),S,0,13,0,r,!1);o.push(M)}[9.8,12.3].forEach((y,S)=>{H(1.25,1.25,5.6,d(e.tangki,.4,void 0,1,.45),y,3.1,-6.4,t,22),ee(new ht(1.38,1,22),d(e.aksen,.55),y,6.4,-6.4,t),[-.85,.85].forEach(M=>[-.85,.85].forEach(T=>H(.09,.09,.75,d("#6a727c",.6),y+M,.38,-6.4+T,t,8))),Ye([[y,4.9,-6.4],[y-1.6,5.3,-5.6],[4.6,5.1,-5.2]],.17,d("#9aa6b2",.4,void 0,1,.55),t,16)}),Ye([[6.4,2.2,-7.6],[6.4,1.1,-4.6],[4.2,1.1,-3.4]],.24,d("#8a96a2",.45,void 0,1,.5),t,16);let l=new J;l.position.set(1.8,0,.4),l.rotation.y=-.22,t.add(l);let u=_(6.4,.16,.95,d("#3a3f48",.8),0,1.55,0,l);u.rotation.z=-.3,[-.52,.52].forEach(y=>{let S=_(6.4,.22,.07,d(e.aksen,.55),0,1.72,y,l);S.rotation.z=-.3}),[[-2.7,2.35],[0,1.55],[2.7,.75]].forEach(([y,S])=>{[-.42,.42].forEach(M=>H(.06,.06,S,d("#6a727c",.55),y,S/2,M,l,8))});let c=[];for(let y=0;y<4;y++){let S=_(.62,.52,.62,d("#c8a06a",.9),0,0,0,l);c.push(S)}let m=new J;m.position.set(6.9,0,1.9),m.rotation.y=-.22,t.add(m),_(4.6,2.3,2,d("#f4f6f8",.55),-.7,1.75,0,m),_(4.65,.4,2.05,d(e.aksen,.55),-.7,2.75,0,m),_(1.5,1.55,1.95,d(e.aksen,.45),2.35,1.18,0,m),_(.08,.72,1.7,Ti("#9fd0ea"),3.12,1.55,0,m),[[-2.2,.95],[-2.2,-.95],[2.3,.95],[2.3,-.95]].forEach(([y,S])=>{let M=H(.46,.46,.3,d("#22262e",.85),y,.46,S,m,18);M.rotation.x=Math.PI/2;let T=H(.22,.22,.32,d("#c8ccd6",.35,void 0,1,.6),y,.46,S,m,12);T.rotation.x=Math.PI/2});let f=new J;f.position.set(-7.6,0,1.6),f.rotation.y=.65,t.add(f),_(1.9,.85,1.05,d("#e8b45a",.55),0,.72,0,f),_(1.15,.12,1,d("#3a3f48",.6),-.25,2.05,0,f),[[-.75,.44],[-.75,-.44],[.28,.44],[.28,-.44]].forEach(([y,S])=>H(.045,.045,1,d("#3a3f48",.6),y,1.55,S,f,8)),[-.44,.44].forEach(y=>_(.09,2.3,.09,d("#3a3f48",.6),1.05,1.15,y,f)),_(.09,.09,.95,d("#3a3f48",.6),1.05,2.28,0,f),[-.3,.3].forEach(y=>_(1.15,.06,.16,d("#8a909c",.4,void 0,1,.6),1.62,.32,y,f)),_(.95,.85,.95,d("#c8a06a",.9),1.62,.82,0,f),[[-.62,.55],[-.62,-.55],[.68,.55],[.68,-.55]].forEach(([y,S])=>{let M=H(.34,.34,.24,d("#22262e",.85),y,.34,S,f,16);M.rotation.x=Math.PI/2}),[[-10.6,-.6],[-10.6,.65],[-9.4,.05]].forEach(([y,S],M)=>{_(1.15,.14,1.15,d("#a87a52",.9),y,.08,S,t),_(1,.8,1,d("#c8a06a",.9),y,.56,S,t),M===2&&_(.85,.7,.85,d("#b8905c",.9),y,1.32,S,t)}),[[11.8,-1.6],[12.7,-1.2],[12.25,-.5]].forEach(([y,S],M)=>H(.36,.36,.95,d(ln(["#4a8ab8","#57a86a","#8a9ab0"],M),.55),y,.48,S,t,16));let p=(y,S,M,T)=>{let v=new J;v.position.set(y,0,S),v.rotation.y=T,t.add(v);for(let E=-M/2;E<=M/2;E+=.62)H(.028,.028,1.7,d("#5a6a62",.55),E,.85,0,v,6);_(M,.07,.07,d("#5a6a62",.55),0,1.68,0,v),_(M,.07,.07,d("#5a6a62",.55),0,.5,0,v)};p(-9.2,8.6,13.5,0),p(9.6,8.6,12.5,0),p(-16,.5,16.5,Math.PI/2),p(16,.5,16.5,Math.PI/2);let h=new J;h.position.set(2.15,0,7.7),t.add(h),_(1.7,2.5,1.7,d("#f2ead8",.85),0,1.25,0,h),_(1.35,.95,.1,Ti("#a8d4ec"),0,1.72,.87,h),_(.1,.95,1.1,Ti("#a8d4ec"),-.87,1.72,0,h);let g=ee(new ht(1.75,.85,4),d(e.aksen,.7),0,2.95,0,h);g.rotation.y=Math.PI/4,_(.72,1.85,.09,d("#5a4028",.6),.45,.93,.87,h);let b=new J;b.position.set(-1.9,0,8.6),t.add(b),_(.42,1.05,.42,d(e.aksen,.6),0,.53,0,b);let x=new J;x.position.set(0,1,0),x.rotation.z=1.15,b.add(x);for(let y=0;y<5;y++)_(.72,.13,.13,d(y%2?"#f4f0e8":"#d88a6a",.6),.4+y*.72,0,0,x);return n.skala&&t.scale.setScalar(n.skala),In(t,y=>{o.forEach((S,M)=>{let T=(y*.14+M/o.length)%1;S.position.set(Math.sin(T*5+M)*.35+T*2.4,12.9+T*4.6,Math.cos(T*4+M)*.25);let v=.55+T*1.7;S.scale.setScalar(v),S.material.opacity=.34*(1-T)+.04}),c.forEach((S,M)=>{let v=-2.9+(y*.11+M/c.length)%1*5.8;S.position.set(v,1.55-Math.tan(.3)*v+.36,0),S.rotation.z=-.3})})}function Nh(n={}){let e=ln([{dinding:"#f4ecd8",aksen:"#8a6a48",kaca:"#a8d4ec",atap:"#6a5a4a"},{dinding:"#eef2f4",aksen:"#4a6a8a",kaca:"#bfe2f6",atap:"#4e5a68"},{dinding:"#f6ecdd",aksen:"#9a7a6a",kaca:"#c8e2f0",atap:"#7a6258"}],n.gaya??0),t=new J,i=ee(new at(46,34),d("#69b45e",.95),0,-.03,4,t,!1);i.rotation.x=-Math.PI/2;let a=new J;a.position.z=-7.5,t.add(a),_(17,13.5,7,d(n.warna??e.dinding,.85),0,6.75,0,a),_(17.5,.45,7.5,d(e.aksen,.6),0,13.7,0,a);let s=ee(new ht(11.5,2.6,4),d(e.atap,.85),0,15.2,0,a);s.rotation.y=Math.PI/4,s.scale.set(1.08,1,.5),_(5.5,9,6.4,d(n.warna??e.dinding,.85),-11.2,4.5,.3,a),_(5.5,9,6.4,d(n.warna??e.dinding,.85),11.2,4.5,.3,a),[-11.2,11.2].forEach(g=>{let b=ee(new ht(4.6,1.9,4),d(e.atap,.85),g,9.95,.3,a);b.rotation.y=Math.PI/4,b.scale.set(1,1,.85)});for(let g=0;g<4;g++){let b=4.6+g*2.55;_(17.2,.22,7.2,d(e.aksen,.65),0,b-1.28,0,a);for(let x=0;x<7;x++){let y=-7.2+x*2.4;_(1.55,1.95,.14,d("#fbf7ec",.6),y,b,3.53,a),_(1.35,1.78,.16,new yt({color:(x+g)%3?e.kaca:"#ffe2b0",roughness:.18,emissive:(x+g)%3?"#3a6a8a":"#e8a85a",emissiveIntensity:.4}),y,b,3.55,a),_(1.8,.12,.75,d("#e8dfc8",.75),y,b-1.05,3.85,a);for(let S=0;S<5;S++)H(.022,.022,.62,d("#3a3f48",.55),y-.8+S*.4,b-.68,4.18,a,6);_(1.8,.06,.07,d("#3a3f48",.55),y,b-.35,4.18,a)}[-11.2,11.2].forEach(x=>[-1.3,1.3].forEach(y=>{g>2||(_(1.35,1.8,.14,d("#fbf7ec",.6),x+y,b,3.53,a),_(1.16,1.64,.16,Ti(e.kaca),x+y,b,3.55,a))}))}_(11,3.1,.18,Ti("#cfe8f6"),0,1.62,3.55,a);for(let g=0;g<7;g++)_(.15,3.1,.22,d(e.aksen,.55),-5.4+g*1.8,1.62,3.56,a);_(9.5,.42,4.6,d(e.aksen,.55),0,3.85,5.6,a),_(9.9,.22,5,d("#fbf7ec",.6),0,4.16,5.6,a),[-4.2,-1.4,1.4,4.2].forEach(g=>{H(.3,.34,3.7,d("#fbf7ec",.55),g,1.85,7.5,a,16),_(.85,.3,.85,d(e.aksen,.6),g,3.72,7.5,a)});let r=ee(new at(3.2,6.5),d("#a85a62",.97),0,.03,6.4,a,!1);r.rotation.x=-Math.PI/2;let o=U0(1.15,2.7,"#5a3d28");o.pivot.position.set(-.58,.05,3.68),a.add(o.pivot);let l=new J;l.position.set(0,0,5.6),t.add(l);let u=ee(new Yi(5.6,36),d("#5c6068",.95),0,.01,0,l,!1);u.rotation.x=-Math.PI/2,H(2.1,2.3,.6,d("#e8dfc8",.75),0,.3,0,l,26),H(1.88,1.88,.09,new yt({color:"#5ab8dc",roughness:.12,emissive:"#2a7aa2",emissiveIntensity:.45}),0,.62,0,l,26),H(.28,.42,1.15,d("#e8dfc8",.75),0,1.1,0,l,14),H(.85,.65,.24,d("#e8dfc8",.75),0,1.78,0,l,20),Q(.42,d("#bfe8f8",.2,"#8ad0f0",.9),0,2.35,0,l,14).scale.y=1.5,[-7.6,7.6].forEach((g,b)=>{H(.06,.08,6.4,d("#c8ccd6",.4,void 0,1,.6),g,3.2,1.2,t,10);let x=_(1.5,.85,.04,d(ln(["#4a8ac8","#57a86a","#c8a85a"],(n.gaya??0)+b),.9),g+.78,5.85,1.2,t);x.rotation.y=.18});let c=Rh(13,2,(n.gaya??0)+9);c.position.set(-12.6,0,7.5),t.add(c);let m=Rh(13,2,(n.gaya??0)+13);m.position.set(12.6,0,10.5),t.add(m);let f=new J;f.position.set(13.2,0,-1.5),t.add(f),_(8.6,.45,6.4,d("#e8dfc8",.9),0,.23,0,f);let p=ee(new at(7.6,5.4),new yt({color:"#45b5dc",roughness:.1,metalness:.25,emissive:"#1a6a8a",emissiveIntensity:.45}),0,.48,0,f,!1);p.rotation.x=-Math.PI/2,[-2.8,0,2.8].forEach(g=>{H(.045,.045,2,d("#f4ecd8",.6),g,1,3.9,f,8),ee(new ht(1.3,.55,12),d("#f2e8d8",.9),g,2.15,3.9,f),_(.66,.16,1.75,d("#f4ecd8",.85),g,.4,3.9,f)});let h=(g,b,x=1)=>{let y=new J;y.position.set(g,0,b),y.scale.setScalar(x),t.add(y);let S=H(.13,.2,3.6,d("#8a6a4a",.9),0,1.8,0,y,10);S.rotation.z=.07;for(let M=0;M<8;M++){let T=M/8*Math.PI*2;Ye([[.25,3.65,0],[.25+Math.sin(T)*1.15,4.25,Math.cos(T)*1.15],[.25+Math.sin(T)*2,3.55,Math.cos(T)*2]],.07,d("#4e9a4e",.95),y,10)}Q(.17,d("#7a5a34",.9),.12,3.5,.14,y,10),Q(.15,d("#7a5a34",.9),.38,3.46,-.1,y,10)};return h(-8.8,3.2,1.15),h(8.8,3.2,1.05),h(-9.4,-2.5,.95),h(18.6,3.4,1.1),h(-18.6,12,1),[[-6.2,10.8],[6.2,10.8]].forEach(([g,b],x)=>{let y=Si(1.25,x+14);y.position.set(g,0,b),t.add(y)}),n.skala&&t.scale.setScalar(n.skala),In(t,()=>{},[o])}function l_(n=0){let e=ln([{dinding:"#f4ecd8",sofa:"#7a5a7a",karpet:"#8a4a52",aksen:"#c8a85a"},{dinding:"#eef2f4",sofa:"#4a6a8a",karpet:"#4a5a7a",aksen:"#b8c0cc"},{dinding:"#f6ecdd",sofa:"#6a8a6a",karpet:"#6a5a48",aksen:"#d8b878"}],n),t=new J;t.add(la(13,6.2,8,e.dinding,"#e8dcc2","#dcc9a8")),[-5.2,5.2].forEach(m=>{H(.36,.4,6.2,d("#fbf7ec",.55),m,3.1,-1.4,t,18),_(1,.32,1,d(e.aksen,.5,void 0,1,.4),m,5.95,-1.4,t),_(1,.3,1,d(e.aksen,.5,void 0,1,.4),m,.15,-1.4,t)});let i=kr("#e8c87a",2.1);i.position.set(0,5.35,-.5),t.add(i),_(5.6,1.18,.95,d("#6a4a34",.5),0,.59,-2.9,t),_(5.85,.1,1.1,d("#f4f0e8",.3,void 0,1,.2),0,1.23,-2.9,t),_(4.4,.62,.06,d(e.aksen,.45,void 0,1,.45),0,.66,-2.4,t),_(6.4,3.1,.14,d(e.sofa,.85),0,3.35,-3.85,t),[-1.9,0,1.9].forEach((m,f)=>{let p=H(.4,.4,.08,d("#ffffff",.5),m,3.6,-3.76,t,22);p.rotation.x=Math.PI/2;let h=_(.045,.28,.02,d("#2e3238"),m,3.72,-3.7,t);h.rotation.z=-.7-f*.9});let a=H(.55,.55,.09,d(e.aksen,.35,e.aksen,.5,.5),0,5.15,-3.82,t,26);a.rotation.x=Math.PI/2;let s=$a(6.4,3.8,e.karpet);s.position.set(0,0,1.15),t.add(s);let r=ks(e.sofa,3.4);r.position.set(-2.9,0,1.15),r.rotation.y=Math.PI/2,t.add(r);let o=ks(e.sofa,3.4);o.position.set(2.9,0,1.15),o.rotation.y=-Math.PI/2,t.add(o),H(.85,.85,.09,d("#f4f0e8",.3,void 0,1,.2),0,.55,1.15,t,24),H(.14,.2,.52,d(e.aksen,.45,void 0,1,.45),0,.27,1.15,t,12),H(.11,.14,.4,d("#7ab0d8",.3),0,.8,1.15,t,12),Q(.24,d("#e88bb0",.9),0,1.16,1.15,t,14),Q(.18,d("#f2c8d8",.9),.2,1.05,1.28,t,12),Q(.16,d("#b8d88a",.9),-.2,1.06,1.02,t,12);for(let m=0;m<9;m++)_(1.9,.17,.58,d("#e8dfc8",.65),-5.35,.24+m*.36,2.6-m*.56,t);Ye([[-4.35,1.2,2.9],[-4.35,2.5,.6],[-4.35,3.8,-1.7]],.05,d(e.aksen,.4,void 0,1,.5),t,16);let l=new J;l.position.set(4.9,0,2.5),l.rotation.y=-.4,t.add(l),_(1.15,.09,.7,d("#a85a52",.85),0,.32,0,l),[-.52,.52].forEach(m=>[-.3,.3].forEach(f=>{H(.035,.035,1.65,d("#c8a85a",.35,void 0,1,.65),m,1.15,f,l,8),Q(.09,d("#3a3f48",.6),m,.09,f,l,10)})),_(1.15,.07,.7,d("#c8a85a",.4,void 0,1,.6),0,1.98,0,l),_(.72,.95,.34,d("#4a6a8a",.7),-.12,.86,0,l),_(.6,.42,.3,d("#c87a52",.7),.18,1.55,.05,l);let u=wi(1.3);u.position.set(-5.6,0,-3.1),t.add(u);let c=wi(1.3,"#8a9a7a");return c.position.set(5.6,0,-3.1),t.add(c),In(t)}function c_(n=0){let e=zp(n),t=e.root;return H(.34,.34,.04,d("#c8ccd6",.35,void 0,1,.6),-1.9,.82,-.75,t,18),H(.09,.07,.12,d("#ffffff",.4),-2.02,.9,-.82,t,12),H(.13,.1,.07,d("#e8b45a",.7),-1.74,.88,-.66,t,12),Q(.2,d("#ffffff",.95),-.85,.82,-.7,t,14).scale.set(1.25,.75,.9),Ye([[-.68,.9,-.7],[-.6,1.18,-.7],[-.72,1.3,-.7]],.055,d("#ffffff",.95),t,10),_(.85,1.05,.62,d("#6a4a34",.55),5.05,.53,-.9,t),_(.68,.62,.05,d("#2e3238",.4),5.05,.52,-.57,t),In(t,e.update)}function u_(n=0){let e=ln(["#8a5a6a","#4a6a8a","#6a8a5a"],n),t=new J;t.add(la(12,4.6,7.5,"#f6efe2","#e2d4bc","#d4c2a2")),[-3.6,0,3.6].forEach(r=>{let o=Cr(2.1,2.7,e);o.position.set(r,2.55,-3.62),t.add(o);let l=kr("#e8c87a",.8);l.position.set(r,3.95,.4),t.add(l)}),_(7.6,.98,.85,d("#6a4a34",.55),0,.49,-2.85,t),_(7.85,.09,.98,d("#f4f0e8",.35),0,1.02,-2.85,t);for(let r=0;r<6;r++){let o=-3.1+r*1.24;H(.34,.34,.16,d("#c8ccd6",.3,void 0,1,.65),o,1.15,-2.85,t,18),Q(.3,d("#dfe6ea",.25,void 0,1,.7),o,1.24,-2.85,t,16).scale.y=.62,Q(.05,d("#8a909c",.4),o,1.47,-2.85,t,8)}[[-4.1,-.4],[-1.4,.15],[1.4,-.4],[4.1,.15],[-2.7,2.35],[0,2.6],[2.7,2.35]].forEach(([r,o],l)=>{H(.78,.62,.78,d("#fbf7ec",.95),r,.39,o,t,22),H(.82,.82,.06,d("#ffffff",.9),r,.8,o,t,22);for(let u=0;u<4;u++){let c=u*Math.PI/2+l*.35,m=Cs(e);m.position.set(r+Math.sin(c)*1.18,0,o+Math.cos(c)*1.18),m.rotation.y=c+Math.PI,t.add(m),H(.15,.11,.04,d("#ffffff",.4),r+Math.sin(c)*.52,.85,o+Math.cos(c)*.52,t,14)}H(.035,.045,.22,d("#f6ecd8",.7),r,.94,o,t,8),Q(.045,d("#ffdf9a",.4,"#e8a85a",2),r,1.1,o,t,8).scale.y=1.6,Q(.13,d("#e88bb0",.9),r+.3,.92,o+.18,t,10)});let a=wi(1.15);a.position.set(-5.5,0,2.9),t.add(a);let s=wi(1.15,"#8a9a7a");return s.position.set(5.5,0,2.9),t.add(s),In(t)}var Op=[{id:"sekolah-sma",nama:"Sekolah SMA",deskripsi:"Gedung 2 lantai krem-biru, genteng cokelat, tiang bendera, gerbang pilar, kantin + perpustakaan kanan, parkir motor kiri (makeSekolahSMA).",variasi:["Krem-Biru patokan","Interior kelas hijau","Interior kelas terakota"],buat:n=>kh(n),interior:[{nama:"Ruang Kelas",buat:n=>n_(n)},{nama:"Perpustakaan",buat:n=>i_(n)},{nama:"Kantin Sekolah",buat:n=>a_(n)}]},{id:"rumah-mewah",nama:"Rumah Mewah",deskripsi:"Portico 4 pilar, balkon, garasi, kolam renang, taman, pagar + gerbang, pintu utama bisa dibuka; interior megah tangga melengkung + chandelier, dapur, kamar, kamar mandi.",variasi:["Krem-Cokelat Klasik","Putih-Abu Modern","Krem-Terakota Hangat"],buat:n=>Ch(n),interior:[{nama:"Ruang Tamu Megah",buat:n=>Ih(n)},{nama:"Dapur Mewah",buat:n=>r_(n)},{nama:"Kamar Tidur Mewah",buat:n=>zp(n)},{nama:"Kamar Mandi Mewah",buat:n=>o_(n)}]},{id:"gedung-kantor-interior",nama:"Gedung + Interior Kantor",deskripsi:"Meja kerja berkomputer, kursi kantor, ruang rapat kaca, resepsionis, pemandangan kota dari jendela.",variasi:["Biru Korporat","Hijau Segar","Ungu Kreatif"],buat:n=>nl(n?.gaya??0),interior:[{nama:"Kantor Terbuka + Ruang Rapat",buat:n=>nl(n)}]},{id:"apartemen",nama:"Apartemen Kamar-Kamar",deskripsi:"Lorong 4 kamar, PINTU BERENGSEL bisa dibuka/tutup, karakter bisa masuk tanpa tembus, interior BERBEDA tiap kamar (biru laut, terakota, hijau, lavender; gaya 4-5 kuning mentega & pink sakura).",variasi:["Mulai Biru Laut","Mulai Terakota","Mulai Hijau Segar","Mulai Lavender"],buat:n=>Lh(n),interior:Vp.map((n,e)=>({nama:`Kamar ${n.nama}`,buat:()=>Wp(e)}))},{id:"gedung-kantor-kaca",nama:"Gedung Kantor Bertingkat Kaca",deskripsi:"Menara kaca 5+ lantai, podium lobi kaca, pintu putar berputar, plaza air mancur, parkiran samping.",variasi:["Kaca Biru","Kaca Hijau","Kaca Ungu"],buat:n=>O0(n),interior:[{nama:"Interior Kantor",buat:n=>nl(n)}]},{id:"pabrik",nama:"Pabrik",deskripsi:"Gudang atap gergaji, cerobong asap tinggi berasap halus, tangki silo + pipa, conveyor kotak berjalan, truk, forklift, pagar + pos satpam + palang gerbang.",variasi:["Biru Industri","Hijau Industri","Ungu Industri"],buat:n=>Dh(n),interior:[]},{id:"hotel-mewah",nama:"Hotel Mewah Parkiran Luas",deskripsi:"Hotel 5 lantai balkon, porte-cochere berpilar, bundaran air mancur, parkiran luas dua sisi mobil rapi, kolam renang + palem; lobi megah, kamar hotel, restoran.",variasi:["Krem-Emas Klasik","Putih-Biru Modern","Krem-Terakota"],buat:n=>Nh(n),interior:[{nama:"Lobi Megah",buat:n=>l_(n)},{nama:"Kamar Hotel",buat:n=>c_(n)},{nama:"Restoran Hotel",buat:n=>u_(n)}]}];if(Op.length!==7)throw new Error(`Katalog bangunan harus 7, dapat ${Op.length}`);function Xp(){let n=new ei;n.background=new ct("#8ac8f2"),n.add(new fi("#dff0ff","#8a7a5e",1.5));let e=new Nn("#fff2dc",2.5);e.position.set(9,15,11),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:70}),n.add(e);let t=new Nn("#dcefff",.65);t.position.set(-7,6,12),n.add(t);let i=()=>di("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",60,0,11),a=(f,p,h,g,b=0,x=1)=>{let{actor:y}=Rr(p);return y.root.position.set(h,0,g),y.root.rotation.y=b,y.root.scale.multiplyScalar(x),f.add(y.root),y},s=(f,p=[])=>(h,g)=>{f.forEach((b,x)=>tl(b,g,x*1.37,p.includes(x)))},r=[],o=0,l=f=>{r.push({...f,mulai:o}),o+=f.durasi,f.grup.visible=!1,n.add(f.grup)};{let f=new J;f.add(i());let p=kh();f.add(p.root);let h=a(f,"Siswa SMA",-1.7,5.6,.25),g=a(f,"Siswi SMA",.15,6.1,-.15),b=a(f,"Guru",1.95,5.4,-.35);l({durasi:3,grup:f,bg:"#8ac8f2",fov:52,camDari:[-3.4,3.4,16.5],camKe:[2.6,2.9,14.2],lihatDari:[-.6,2.6,-4],lihatKe:[.4,2.4,-2],animasi:(x,y)=>{p.update(y),s([h,g,b],[1])(x,y)}})}{let f=new J;f.add(i());let p=Ch({gaya:0});f.add(p.root);let h=a(f,"Pengusaha",-.95,6.4,.3),g=a(f,"Penyanyi",.55,6.9,-.2);l({durasi:2.5,grup:f,bg:"#8ac8f2",fov:52,camDari:[4.6,3.6,17.5],camKe:[1.2,3,14.6],lihatDari:[.6,3,-3],lihatKe:[0,2.7,-1],animasi:(b,x)=>{p.pintu[0]?.setOpen(xt(Tt((b-.35)/.9))*.92),s([h,g],[1])(b,x)}})}{let f=new J,p=Ih(0);f.add(p.root);let h=a(f,"Pengusaha",-2.5,2.35,.35),g=a(f,"Pelayan",.9,2.5,-.3);l({durasi:2.5,grup:f,bg:"#f2e6d2",fov:55,camDari:[-2.2,2.9,10.6],camKe:[.6,2.6,8.9],lihatDari:[-.8,2.2,-1],lihatKe:[-.2,2.1,-1],animasi:(b,x)=>{p.update(x),s([h,g])(b,x)}})}{let f=new J,p=nl(0);f.add(p.root);let h=a(f,"Bankir",-1.75,2.9,.3),g=a(f,"Programmer",.35,3.25,-.1),b=a(f,"Kasir",2.25,2.85,-.4);l({durasi:2.5,grup:f,bg:"#e8eef4",fov:55,camDari:[3.1,3,10.8],camKe:[.4,2.7,9.2],lihatDari:[.6,1.9,-1],lihatKe:[.1,1.85,-1],animasi:s([h,g,b],[2])})}{let f=new J,p=Lh({gaya:0});f.add(p.root),p.pintu[0].setOpen(.5),p.pintu[3].setOpen(.34);let h=(()=>{let{actor:b}=Rr("Programmer",0,{tanpaTool:!0,rambutOverride:15});return b.root.position.set(-1.5,0,1.75),b.root.rotation.y=Math.PI/2,f.add(b.root),b})(),g=p.kamarX[2];l({durasi:4.5,grup:f,bg:"#f2ead8",fov:54,camDari:[-1.7,2.75,9.4],camKe:[1.55,2.45,7.6],lihatDari:[-.4,1.55,-.6],lihatKe:[1.7,1.5,-1.1],animasi:(b,x)=>{let y=h;if(b<.35)y.root.position.set(-1.5,0,1.75),y.root.rotation.y=Math.PI/2,tl(y,x,.4,!1);else if(b<2.15){let S=xt(Tt((b-.35)/1.8)),M=Se(-1.5,g,S);y.root.position.set(M,0,1.75),y.root.rotation.y=Math.PI/2,wh(y,(M+1.5)/.52)}else if(b<2.75){let S=xt(Tt((b-2.15)/.6));y.root.position.set(g,0,Se(1.75,1.05,S)),y.root.rotation.y=Se(Math.PI/2,Math.PI,S),Ah(y),tl(y,x,.4,!1),p.pintu[2].setOpen(xt(Tt((b-2.3)/.75)))}else if(b<3.95){p.pintu[2].setOpen(1);let S=xt(Tt((b-2.75)/1.2)),M=Se(1.05,-1.95,S);y.root.position.set(g,0,M),y.root.rotation.y=Math.PI,wh(y,(1.05-M)/.52+6.3)}else{let S=xt(Tt((b-3.95)/.45));y.root.position.set(g,0,-1.95),y.root.rotation.y=Se(Math.PI,Math.PI*2,S),Ah(y),tl(y,x,.4,S>.6),p.pintu[2].setOpen(1-S*.72)}}})}{let f=new J;f.add(i());let p=O0({gaya:0});f.add(p.root);let h=a(f,"Pengacara",-2.3,6.3,.3),g=a(f,"Arsitek",-.45,6.8,-.15);l({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[5.4,4.2,19.5],camKe:[1.6,3.4,16.4],lihatDari:[-.6,4.6,-4],lihatKe:[-1.2,4,-3],animasi:(b,x)=>{p.update(x),s([h,g],[1])(b,x)}})}{let f=new J;f.add(i());let p=Dh({gaya:0});f.add(p.root);let h=a(f,"Insinyur",-2.1,5.9,.3),g=a(f,"Satpam",-.25,6.4,-.2);l({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[-5.6,4,19],camKe:[-1.4,3.4,16.2],lihatDari:[.4,3.6,-4],lihatKe:[.8,3.2,-3],animasi:(b,x)=>{p.update(x),s([h,g])(b,x)}})}{let f=new J;f.add(i());let p=Nh({gaya:0});f.add(p.root);let h=a(f,"Pramugari",-1.65,8.6,.25),g=a(f,"Pilot",.4,9.1,-.15),b=a(f,"Pelayan",2.35,8.5,-.4);l({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[6.4,4.4,22.5],camKe:[2.2,3.6,18.6],lihatDari:[.4,4.4,-5],lihatKe:[0,3.9,-4],animasi:(x,y)=>{p.pintu[0]?.setOpen(xt(Tt((x-.4)/.9))*.85),s([h,g,b],[0])(x,y)}})}{let f=new J;f.add(i());let p=ee(new at(60,30),d("#69b45e",.95),0,-.03,-4,f,!1);p.rotation.x=-Math.PI/2;let h=ee(new at(60,4.6),d("#565a63",.92),0,0,1.4,f,!1);h.rotation.x=-Math.PI/2;for(let x=-24;x<24;x+=2.4){let y=ee(new at(1.15,.16),d("#f4ecd2",.85),x,.015,1.4,f,!1);y.rotation.x=-Math.PI/2}[-13.5,-4.5,4.5,13.5].forEach((x,y)=>{let S=$o({wall:["#f0e3c8","#e8f0e2","#f6e8d8","#eef0e4"][y],seed:y});S.position.set(x,0,-5.6),f.add(S);let M=Si(1.25,y+31);M.position.set(x+4.2,0,-2.7),f.add(M)});let{motor:g}=Fp("Siswa SMA","Siswi SMA",1),b=new J;b.add(g.root),b.position.set(-5.2,0,1.4),f.add(b),l({durasi:3,grup:f,bg:"#8ac8f2",fov:50,camDari:[-4.4,2.1,8.8],camKe:[2.6,1.95,8.2],lihatDari:[-4.6,1.25,.8],lihatKe:[2.4,1.2,.8],animasi:(x,y)=>{let S=xt(Tt(x/3)),M=Se(-5.2,3.1,S);b.position.x=M,b.position.y=Math.abs(Math.sin(y*9))*.012,g.update(M+5.2,.85,y)}})}let u=(f,p)=>{let h=new J;h.add(i());let g=ee(new at(40,26),d("#8ac47e",.95),0,-.02,1,h,!1);g.rotation.x=-Math.PI/2;let b=ee(new at(11.5,5.4),d("#e2d6ba",.95),0,.01,.6,h,!1);b.rotation.x=-Math.PI/2;let x=O0({gaya:1});x.root.scale.setScalar(.52),x.root.position.set(0,0,-13.5),h.add(x.root),[-5.6,5.6].forEach((S,M)=>{let T=Si(1.3,M+21);T.position.set(S,0,-2.6),h.add(T)});let y=f.map((S,M)=>a(h,S,-3.25+M*1.3,M%2*.35,(M-2.5)*.07));l({durasi:2,grup:h,bg:"#8ac8f2",fov:50,camDari:[-1.4,2.5,9.6],camKe:[.7,2.3,8.8],lihatDari:[-.3,1.55,0],lihatKe:[.25,1.5,0],animasi:(S,M)=>{x.update(M),s(y,p)(S,M)}})};u(["Dokter","Petani","Polisi","Pemadam Kebakaran","Koki","Guru"],[0,2,5]),u(["Perawat","Nelayan","Tentara","Siswa SMA","Siswi SMA","Marinir"],[0,3,4,5]);let c=new mn(52,720/1280,.1,400),m=o;return{scene:n,camera:c,duration:m,update(f){let p=Tt(f,0,m-.001),h=r.find(x=>p>=x.mulai&&p<x.mulai+x.durasi)??r[r.length-1];r.forEach(x=>x.grup.visible=x===h),n.background=new ct(h.bg);let g=p-h.mulai,b=xt(Tt(g/h.durasi));c.fov=h.fov,c.updateProjectionMatrix(),c.position.set(Se(h.camDari[0],h.camKe[0],b),Se(h.camDari[1],h.camKe[1],b),Se(h.camDari[2],h.camKe[2],b)),c.lookAt(Se(h.lihatDari[0],h.lihatKe[0],b),Se(h.lihatDari[1],h.lihatKe[1],b),Se(h.lihatDari[2],h.lihatKe[2],b)),h.animasi(g,p)}}}async function Kp(n,e){let i=new OfflineAudioContext(2,24e3*za,24e3),a=i.createDynamicsCompressor();a.connect(i.destination);let s=ys(e+99),r=i.createBuffer(1,24e3*2,24e3),o=r.getChannelData(0);for(let p=0;p<o.length;p++)o[p]=s()*2-1;let l=(p,h,g,b,x="triangle",y=.02,S=0)=>{let M=i.createOscillator(),T=i.createGain(),v=i.createStereoPanner();return M.type=x,M.frequency.value=p,v.pan.value=S,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(b,h+y),T.gain.exponentialRampToValueAtTime(1e-4,h+g),M.connect(T).connect(v).connect(a),M.start(h),M.stop(h+g+.05),M},u=(p,h,g,b,x=1,y="bandpass")=>{let S=i.createBufferSource();S.buffer=r,S.loop=!0;let M=i.createBiquadFilter();M.type=y,M.frequency.value=b,M.Q.value=x;let T=i.createGain();T.gain.setValueAtTime(1e-4,p),T.gain.exponentialRampToValueAtTime(g,p+Math.min(.3,h/3)),T.gain.exponentialRampToValueAtTime(1e-4,p+h),S.connect(M).connect(T).connect(a),S.start(p),S.stop(p+h+.05)},c=(p,h=.5)=>{l(120,p,.22,h,"sine",.005).frequency.exponentialRampToValueAtTime(45,p+.2)},m=196*Math.pow(2,Math.floor(s()*5)/12),f=p=>m*Math.pow(2,p/12);return n.forEach((p,h)=>{let g=h*aa,b=["accuse","crime","chase","confront","investigate","arrest"].includes(p.action),x=p.action==="sad"||p.action==="apologize",y=["praise","celebrate","ending"].includes(p.action),S=b?[[0,3,7],[-1,2,8],[0,3,6],[-2,3,7]]:x?[[0,3,7],[-4,0,3],[-7,-4,0],[-5,-1,2]]:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]];for(let T=0;T<4;T++){let v=g+T*2;S[T].forEach((E,w)=>l(f(E),v,2.3,.045,"sine",.5,(w-1)*.5)),l(f(S[T][0]-24),v,1.9,.13,"triangle",.05)}let M=p.action==="chase"?.2:b?.4:x?1:.5;for(let T=0,v=0;T<aa-.05;T+=M,v++){let w=S[Math.floor(T/2)][v*(y?2:1)%3]+(y||s()>.6?12:0);l(f(w),g+T,M*1.6,x?.07:.05,b?"square":"triangle",.01,Math.sin(v)*.6)}if(p.action==="chase"||y||p.action==="drive"||p.action==="sell"){let T=p.action==="chase"?.4:.5;for(let v=0;v<aa;v+=T)c(g+v,p.action==="chase"?.45:.25),u(g+v+T/2,.07,.06,6e3,1,"highpass")}if(p.action==="accuse"||p.action==="investigate")for(let T=0;T<aa;T+=1)c(g+T,.3),c(g+T+.22,.2);if(p.action==="arrest"||p.action==="drive"&&["mobilPolisi","ambulans","pemadam"].includes(p.vehicle))for(let T=0;T<6;T+=.5)l(T%1?660:880,g+T+.5,.48,.045,"sawtooth",.05);if(p.action==="praise"||p.action==="celebrate"){u(g+1,5.5,.07,1500,.6);for(let T=0;T<50;T++)u(g+1+s()*5.5,.04,.09,2500+s()*1500,2)}if(p.action==="drive"||p.action==="cabin"){let T=["pesawat","jetTempur","helikopter"].includes(p.vehicle);if(p.vehicle.startsWith("kapal")||p.vehicle==="perahu"||p.vehicle==="speedboat")for(let E=0;E<8;E+=2)u(g+E,2.2,.12,500,.5,"lowpass");else u(g,7.9,T?.16:.08,T?700:220,.7,"lowpass");if(p.vehicle==="helikopter")for(let E=0;E<8;E+=.13)u(g+E,.09,.16,180,1,"lowpass");p.vehicle.startsWith("kapal")&&(l(98,g+.2,1.6,.14,"sawtooth",.2),l(123,g+.2,1.6,.08,"sawtooth",.2))}if(p.action==="sell")for(let T=.6;T<3;T+=.45)l(1760,g+T,.3,.07,"sine",.005);if(p.action==="repair"||p.action==="work")for(let T=.3;T<7.5;T+=1.047)l(2100,g+T,.12,.05,"square",.002),u(g+T,.08,.1,3e3,3);p.place.mood===3&&(u(g,7.9,.07,380,8),l(f(1)/4,g,7.8,.08,"sawtooth",2)),u(g,.5,.08,900,.8)}),i.startRendering()}function jp(n){let e=document.createElement("canvas");e.className="absolute inset-0 h-full w-full object-contain";let t=new d0({canvas:e,antialias:!0,preserveDrawingBuffer:!0});return t.shadowMap.enabled=!0,t.shadowMap.type=fs,t.toneMapping=Ro,t.toneMappingExposure=1.72,n.prepend(e),{renderer:t,canvas:e,release(){t.dispose(),t.forceContextLoss(),e.remove()}}}var Yp=new URLSearchParams(location.search),Uh=Yp.get("mode")||"film",h_=E0(26,Ta("Satpam").id,0),f_=Number(Yp.get("idea")||h_),ai=720,si=1280,Fh=document.getElementById("stage");Fh.style.width=`${ai}px`;Fh.style.height=`${si}px`;var Qa=jp(Fh);Qa.renderer.setSize(ai,si,!1);var Ir=document.createElement("canvas");Ir.width=ai;Ir.height=si;var Oi=Ir.getContext("2d"),qp=()=>(Oi.fillStyle="#000",Oi.fillRect(0,0,ai,si),Oi.drawImage(Qa.canvas,0,0,ai,si),Ir.toDataURL("image/jpeg",.9).split(",")[1]);if(Uh==="pustaka"){let n=Xp();window.__film={idea:{number:0},title:"Pustaka Aset Lamaran \u2014 Bangunan + 50 Profesi (uji)",beats:[],duration:n.duration,frame(e){return n.update(e),Qa.renderer.render(n.scene,n.camera),qp()},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else if(Uh==="motor"){let n=Ap();window.__film={idea:{number:0},title:"Karakter Naik Motor \u2014 Latar Rumah (uji)",beats:[],duration:n.duration,frame(e){return n.update(e),Qa.renderer.render(n.scene,n.camera),qp()},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else if(Uh==="lamaran-roy"){let n=Ip(),e=document.createElement("canvas");e.width=ai,e.height=si;let t=e.getContext("2d");window.__film={idea:{number:0},title:"Roy Anak SMA \u2014 Janji Setelah Lulus",beats:kp,duration:n.duration,frame(i){return n.update(i),Qa.renderer.render(n.scene,n.camera),n.overlay(t,i),Oi.fillStyle="#000",Oi.fillRect(0,0,ai,si),Oi.drawImage(Qa.canvas,0,0,ai,si),Oi.drawImage(e,0,0,ai,si),Ir.toDataURL("image/jpeg",.87).split(",")[1]},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else{let n={...xp,idea:f_,hero:{...Sa,name:"Dodi",outfit:"seragam",top:"#2e6fd8",bottom:"#26304a",hat:"polisi",hairStyle:0,hairColor:0,skin:1,tool:"senter"},friend:{...xs,name:"Bu Sari",outfit:"dress",top:"#f0568a",bottom:"#8a2f5e",hairStyle:26,hairColor:1,skin:0,tool:"none"},villain:{...y0,name:"Pak RT",outfit:"kemeja",top:"#2e9a6a",bottom:"#4a4f66",hat:"peci",hairStyle:4,hairColor:11,skin:2,tool:"none",glasses:!0,mustache:!0}},e=yp(Qa.renderer,n);e.setSize(ai,si);let t=document.createElement("canvas");t.width=ai,t.height=si;let i=t.getContext("2d"),a=null;window.__film={idea:e.idea,title:e.idea.title,beats:e.beats.map(s=>({caption:s.caption,speaker:s.speaker,line:s.line,action:s.action})),duration:za,frame(s){return e.render(s),e.overlay(i,s),Oi.fillStyle="#000",Oi.fillRect(0,0,ai,si),Oi.drawImage(Qa.canvas,0,0,ai,si),Oi.drawImage(t,0,0,ai,si),Ir.toDataURL("image/jpeg",.87).split(",")[1]},async makeScore(){return a=await Kp(e.beats,n.idea),{rate:a.sampleRate,length:a.length,channels:a.numberOfChannels,duration:a.duration}},scoreChunk(s,r){if(!a)throw new Error("score not rendered yet");let o=Math.min(r,a.length-s),l=new Float32Array(o*2),u=a.getChannelData(0),c=a.numberOfChannels>1?a.getChannelData(1):u;for(let p=0;p<o;p++)l[p*2]=u[s+p],l[p*2+1]=c[s+p];let m=new Uint8Array(l.buffer),f="";for(let p=0;p<m.length;p+=32768)f+=String.fromCharCode(...m.subarray(p,p+32768));return btoa(f)}}}window.__ready=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
