(()=>{var fd=0,uu=1,pd=2;var is=1,md=2,sr=3,ka=0,kn=1,Ft=2,as=0,Ca=1,mo=2,hu=3,du=4,gd=5;var ss=100,bd=101,xd=102,_d=103,yd=104,Md=200,vd=201,Ed=202,Sd=203,fu=204,pu=205,Td=206,wd=207,Ad=208,Rd=209,Pd=210,kd=211,Cd=212,Id=213,Ld=214,wc=0,Ac=1,Rc=2,Hs=3,Pc=4,kc=5,Cc=6,Ic=7,mu=0,Dd=1,Nd=2,Ki=0,gu=1,bu=2,xu=3,go=4,_u=5,yu=6,Mu=7;var vu=300,fa=301,Ia=302,bo=303,xo=304,Gs=1e3,Ui=1001,Lc=1002,ln=1003,cl=1004;var Eu=1005;var Hn=1006,Ud=1007;var rs=1008;var Jn=1009,Su=1010,Tu=1011,rr=1012,ll=1013,Ri=1014,Vn=1015,Pi=1016,ul=1017,hl=1018,os=1020,wu=35902,Au=35899,Ru=1021,Pu=1022,ki=1023,Bi=1026,qi=1027,dl=1028,fl=1029,La=1030,pl=1031;var ml=1033,_o=33776,yo=33777,Mo=33778,vo=33779,gl=35840,bl=35841,xl=35842,_l=35843,yl=36196,Ml=37492,vl=37496,El=37488,Sl=37489,Eo=37490,Tl=37491,wl=37808,Al=37809,Rl=37810,Pl=37811,kl=37812,Cl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,Hl=36492,Gl=36494,zl=36495,Vl=36283,Wl=36284,So=36285,Xl=36286;var Dr=2300,Dc=2301,Sc=2302,Q0=2303,eu=2400,tu=2401,nu=2402;var Fd=3200;var Kl=0,Od=1,pa="",Bn="srgb",Nr="srgb-linear",Ur="linear",Gt="srgb";var Tc=7680;var Bd=519,Hd=512,Gd=513,zd=514,ku=515,Vd=516,Wd=517,Cu=518,Iu=519,Lu=35044;var Du="300 es",mi=2e3,zs=2001;function Cp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){let n=Fr("canvas");return n.style.display="block",n}var Th={},Vs=null;function Or(...n){let e="THREE."+n.shift();Vs?Vs("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function gt(...n){n=Kd(n);let e="THREE."+n.shift();if(Vs)Vs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=Kd(n);let e="THREE."+n.shift();if(Vs)Vs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fi(...n){let e=n.join(" ");e in Th||(Th[e]=!0,gt(...n))}function qd(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var jd={[wc]:wc,[Rc]:Cc,[Pc]:Pc,[Hs]:kc,[Ac]:Ac,[Cc]:Rc,[Ic]:Ic,[kc]:Hs},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,kr=Math.PI/180,Ws=180/Math.PI;function ma(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function Dp(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function Np(n,e,t){return n!==e?(t-n)/(e-n):0}function Cr(n,e,t){return(1-t)*n+t*e}function Up(n,e,t,i){return Cr(n,e,1-Math.exp(-t*i))}function Fp(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function Op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gp(n,e){return n+Math.random()*(e-n)}function zp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&(wh=n);let e=wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(n){return n*kr}function Xp(n){return n*Ws}function Kp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function To(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jp(n,e,t,i,a){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),u=s((e+i)/2),l=r((e+i)/2),m=s((e-i)/2),f=r((e-i)/2),p=s((i-e)/2),h=r((i-e)/2);switch(a){case"XYX":n.set(o*l,c*m,c*f,o*u);break;case"YZY":n.set(c*f,o*l,c*m,o*u);break;case"ZXZ":n.set(c*m,c*f,o*l,o*u);break;case"XZX":n.set(o*l,c*h,c*p,o*u);break;case"YXY":n.set(c*p,o*l,c*h,o*u);break;case"ZYZ":n.set(c*h,c*p,o*l,o*u);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ql(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Fu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var jl={DEG2RAD:kr,RAD2DEG:Ws,generateUUID:ma,clamp:wt,euclideanModulo:Nu,mapLinear:Dp,inverseLerp:Np,lerp:Cr,damp:Up,pingpong:Fp,smoothstep:Op,smootherstep:Bp,randInt:Hp,randFloat:Gp,randFloatSpread:zp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:Kp,ceilPowerOfTwo:qp,floorPowerOfTwo:To,setQuaternionFromProperEuler:jp,normalize:Fu,denormalize:Uu},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let c=i[a+0],u=i[a+1],l=i[a+2],m=i[a+3],f=s[r+0],p=s[r+1],h=s[r+2],x=s[r+3];if(m!==x||c!==f||u!==p||l!==h){let g=c*f+u*p+l*h+m*x;g<0&&(f=-f,p=-p,h=-h,x=-x,g=-g);let b=1-o;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);b=Math.sin(b*y)/T,o=Math.sin(o*y)/T,c=c*b+f*o,u=u*b+p*o,l=l*b+h*o,m=m*b+x*o}else{c=c*b+f*o,u=u*b+p*o,l=l*b+h*o,m=m*b+x*o;let y=1/Math.sqrt(c*c+u*u+l*l+m*m);c*=y,u*=y,l*=y,m*=y}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,a,s,r){let o=i[a],c=i[a+1],u=i[a+2],l=i[a+3],m=s[r],f=s[r+1],p=s[r+2],h=s[r+3];return e[t]=o*h+l*m+c*p-u*f,e[t+1]=c*h+l*f+u*m-o*p,e[t+2]=u*h+l*p+o*f-c*m,e[t+3]=l*h-o*m-c*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,u=o(i/2),l=o(a/2),m=o(s/2),f=c(i/2),p=c(a/2),h=c(s/2);switch(r){case"XYZ":this._x=f*l*m+u*p*h,this._y=u*p*m-f*l*h,this._z=u*l*h+f*p*m,this._w=u*l*m-f*p*h;break;case"YXZ":this._x=f*l*m+u*p*h,this._y=u*p*m-f*l*h,this._z=u*l*h-f*p*m,this._w=u*l*m+f*p*h;break;case"ZXY":this._x=f*l*m-u*p*h,this._y=u*p*m+f*l*h,this._z=u*l*h+f*p*m,this._w=u*l*m-f*p*h;break;case"ZYX":this._x=f*l*m-u*p*h,this._y=u*p*m+f*l*h,this._z=u*l*h-f*p*m,this._w=u*l*m+f*p*h;break;case"YZX":this._x=f*l*m+u*p*h,this._y=u*p*m+f*l*h,this._z=u*l*h-f*p*m,this._w=u*l*m-f*p*h;break;case"XZY":this._x=f*l*m-u*p*h,this._y=u*p*m-f*l*h,this._z=u*l*h+f*p*m,this._w=u*l*m+f*p*h;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],u=t[2],l=t[6],m=t[10],f=i+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-u)*p,this._z=(r-a)*p}else if(i>o&&i>m){let p=2*Math.sqrt(1+i-o-m);this._w=(l-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+u)/p}else if(o>m){let p=2*Math.sqrt(1+o-i-m);this._w=(s-u)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+m-i-o);this._w=(r-a)/p,this._x=(s+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,u=t._z,l=t._w;return this._x=i*l+r*o+a*u-s*c,this._y=a*l+r*c+s*o-i*u,this._z=s*l+r*u+i*c-a*o,this._w=r*l-i*o-a*c-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,u=2*(r*a-o*i),l=2*(o*t-s*a),m=2*(s*i-r*t);return this.x=t+c*u+r*m-o*l,this.y=i+c*l+o*u-s*m,this.z=a+c*m+s*l-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-i*c,this.z=i*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return w0.copy(this).projectOnVector(e),this.sub(w0)}reflect(e){return this.sub(w0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},w0=new B,Ah=new jn,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,s,r,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,u)}set(e,t,i,a,s,r,o,c,u){let l=this.elements;return l[0]=e,l[1]=a,l[2]=o,l[3]=t,l[4]=s,l[5]=c,l[6]=i,l[7]=r,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],c=i[6],u=i[1],l=i[4],m=i[7],f=i[2],p=i[5],h=i[8],x=a[0],g=a[3],b=a[6],y=a[1],T=a[4],v=a[7],S=a[2],E=a[5],M=a[8];return s[0]=r*x+o*y+c*S,s[3]=r*g+o*T+c*E,s[6]=r*b+o*v+c*M,s[1]=u*x+l*y+m*S,s[4]=u*g+l*T+m*E,s[7]=u*b+l*v+m*M,s[2]=f*x+p*y+h*S,s[5]=f*g+p*T+h*E,s[8]=f*b+p*v+h*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],u=e[7],l=e[8];return t*r*l-t*o*u-i*s*l+i*o*c+a*s*u-a*r*c}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],u=e[7],l=e[8],m=l*r-o*u,f=o*c-l*s,p=u*s-r*c,h=t*m+i*f+a*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/h;return e[0]=m*x,e[1]=(a*u-l*i)*x,e[2]=(o*i-a*r)*x,e[3]=f*x,e[4]=(l*t-a*c)*x,e[5]=(a*s-o*t)*x,e[6]=p*x,e[7]=(i*c-u*t)*x,e[8]=(r*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){let c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*r+u*o)+r+e,-a*u,a*c,-a*(-u*r+c*o)+o+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(A0.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(A0.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(A0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},A0=new Mt,Rh=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Gt&&(a.r=la(a.r),a.g=la(a.g),a.b=la(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Gt&&(a.r=Bs(a.r),a.g=Bs(a.g),a.b=Bs(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===pa?Ur:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var Ct=Yp();function la(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Fr("canvas")),Ms.width=e.width,Ms.height=e.height;let a=Ms.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=la(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(la(t[i]/255)*255):t[i]=la(t[i]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(R0(a[r].image)):s.push(R0(a[r]))}else s=R0(a);i.url=s}return t||(e.images[this.uuid]=i),i}};function R0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var Zp=0,P0=new B,Gn=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,a=Ui,s=Hn,r=rs,o=ki,c=Jn,u=n.DEFAULT_ANISOTROPY,l=pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ma(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(P0).x}get height(){return this.source.getSize(P0).y}get depth(){return this.source.getSize(P0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=vu;Gn.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s,c=e.elements,u=c[0],l=c[4],m=c[8],f=c[1],p=c[5],h=c[9],x=c[2],g=c[6],b=c[10];if(Math.abs(l-f)<.01&&Math.abs(m-x)<.01&&Math.abs(h-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(m+x)<.1&&Math.abs(h+g)<.1&&Math.abs(u+p+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,v=(p+1)/2,S=(b+1)/2,E=(l+f)/4,M=(m+x)/4,w=(h+g)/4;return T>v&&T>S?T<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(T),a=E/i,s=M/i):v>S?v<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),i=E/a,s=w/a):S<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(S),i=M/s,a=w/s),this.set(i,a,s,t),this}let y=Math.sqrt((g-h)*(g-h)+(m-x)*(m-x)+(f-l)*(f-l));return Math.abs(y)<.001&&(y=1),this.x=(g-h)/y,this.y=(m-x)/y,this.z=(f-l)/y,this.w=Math.acos((u+p+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Br=class extends Gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends Gn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,a,s,r,o,c,u,l,m,f,p,h,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,u,l,m,f,p,h,x,g)}set(e,t,i,a,s,r,o,c,u,l,m,f,p,h,x,g){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=a,b[1]=s,b[5]=r,b[9]=o,b[13]=c,b[2]=u,b[6]=l,b[10]=m,b[14]=f,b[3]=p,b[7]=h,b[11]=x,b[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),r=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(a),u=Math.sin(a),l=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let f=r*l,p=r*m,h=o*l,x=o*m;t[0]=c*l,t[4]=-c*m,t[8]=u,t[1]=p+h*u,t[5]=f-x*u,t[9]=-o*c,t[2]=x-f*u,t[6]=h+p*u,t[10]=r*c}else if(e.order==="YXZ"){let f=c*l,p=c*m,h=u*l,x=u*m;t[0]=f+x*o,t[4]=h*o-p,t[8]=r*u,t[1]=r*m,t[5]=r*l,t[9]=-o,t[2]=p*o-h,t[6]=x+f*o,t[10]=r*c}else if(e.order==="ZXY"){let f=c*l,p=c*m,h=u*l,x=u*m;t[0]=f-x*o,t[4]=-r*m,t[8]=h+p*o,t[1]=p+h*o,t[5]=r*l,t[9]=x-f*o,t[2]=-r*u,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let f=r*l,p=r*m,h=o*l,x=o*m;t[0]=c*l,t[4]=h*u-p,t[8]=f*u+x,t[1]=c*m,t[5]=x*u+f,t[9]=p*u-h,t[2]=-u,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,p=r*u,h=o*c,x=o*u;t[0]=c*l,t[4]=x-f*m,t[8]=h*m+p,t[1]=m,t[5]=r*l,t[9]=-o*l,t[2]=-u*l,t[6]=p*m+h,t[10]=f-x*m}else if(e.order==="XZY"){let f=r*c,p=r*u,h=o*c,x=o*u;t[0]=c*l,t[4]=-m,t[8]=u*l,t[1]=f*m+x,t[5]=r*l,t[9]=p*m-h,t[2]=h*m-p,t[6]=o*l,t[10]=x*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($p,e,Qp)}lookAt(e,t,i){let a=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),va.crossVectors(i,ni),va.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),va.crossVectors(i,ni)),va.normalize(),Xo.crossVectors(ni,va),a[0]=va.x,a[4]=Xo.x,a[8]=ni.x,a[1]=va.y,a[5]=Xo.y,a[9]=ni.y,a[2]=va.z,a[6]=Xo.z,a[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],c=i[8],u=i[12],l=i[1],m=i[5],f=i[9],p=i[13],h=i[2],x=i[6],g=i[10],b=i[14],y=i[3],T=i[7],v=i[11],S=i[15],E=a[0],M=a[4],w=a[8],k=a[12],P=a[1],D=a[5],O=a[9],L=a[13],V=a[2],K=a[6],F=a[10],H=a[14],ee=a[3],q=a[7],re=a[11],Me=a[15];return s[0]=r*E+o*P+c*V+u*ee,s[4]=r*M+o*D+c*K+u*q,s[8]=r*w+o*O+c*F+u*re,s[12]=r*k+o*L+c*H+u*Me,s[1]=l*E+m*P+f*V+p*ee,s[5]=l*M+m*D+f*K+p*q,s[9]=l*w+m*O+f*F+p*re,s[13]=l*k+m*L+f*H+p*Me,s[2]=h*E+x*P+g*V+b*ee,s[6]=h*M+x*D+g*K+b*q,s[10]=h*w+x*O+g*F+b*re,s[14]=h*k+x*L+g*H+b*Me,s[3]=y*E+T*P+v*V+S*ee,s[7]=y*M+T*D+v*K+S*q,s[11]=y*w+T*O+v*F+S*re,s[15]=y*k+T*L+v*H+S*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],u=e[13],l=e[2],m=e[6],f=e[10],p=e[14],h=e[3],x=e[7],g=e[11],b=e[15],y=c*p-u*f,T=o*p-u*m,v=o*f-c*m,S=r*p-u*l,E=r*f-c*l,M=r*m-o*l;return t*(x*y-g*T+b*v)-i*(h*y-g*S+b*E)+a*(h*T-x*S+b*M)-s*(h*v-x*E+g*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],u=e[6],l=e[10];return t*(r*l-o*u)-i*(s*l-o*c)+a*(s*u-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],u=e[7],l=e[8],m=e[9],f=e[10],p=e[11],h=e[12],x=e[13],g=e[14],b=e[15],y=t*o-i*r,T=t*c-a*r,v=t*u-s*r,S=i*c-a*o,E=i*u-s*o,M=a*u-s*c,w=l*x-m*h,k=l*g-f*h,P=l*b-p*h,D=m*g-f*x,O=m*b-p*x,L=f*b-p*g,V=y*L-T*O+v*D+S*P-E*k+M*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return e[0]=(o*L-c*O+u*D)*K,e[1]=(a*O-i*L-s*D)*K,e[2]=(x*M-g*E+b*S)*K,e[3]=(f*E-m*M-p*S)*K,e[4]=(c*P-r*L-u*k)*K,e[5]=(t*L-a*P+s*k)*K,e[6]=(g*v-h*M-b*T)*K,e[7]=(l*M-f*v+p*T)*K,e[8]=(r*O-o*P+u*w)*K,e[9]=(i*P-t*O-s*w)*K,e[10]=(h*E-x*v+b*y)*K,e[11]=(m*v-l*E-p*y)*K,e[12]=(o*k-r*D-c*w)*K,e[13]=(t*D-i*k+a*w)*K,e[14]=(x*T-h*S-g*y)*K,e[15]=(l*S-m*T+f*y)*K,this}scale(e){let t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,c=e.z,u=s*r,l=s*o;return this.set(u*r+i,u*o-a*c,u*c+a*o,0,u*o+a*c,l*o+i,l*c-a*r,0,u*c-a*o,l*c+a*r,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,u=s+s,l=r+r,m=o+o,f=s*u,p=s*l,h=s*m,x=r*l,g=r*m,b=o*m,y=c*u,T=c*l,v=c*m,S=i.x,E=i.y,M=i.z;return a[0]=(1-(x+b))*S,a[1]=(p+v)*S,a[2]=(h-T)*S,a[3]=0,a[4]=(p-v)*E,a[5]=(1-(f+b))*E,a[6]=(g+y)*E,a[7]=0,a[8]=(h+T)*M,a[9]=(g-y)*M,a[10]=(1-(f+x))*M,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=vs.set(a[0],a[1],a[2]).length(),o=vs.set(a[4],a[5],a[6]).length(),c=vs.set(a[8],a[9],a[10]).length();s<0&&(r=-r),vi.copy(this);let u=1/r,l=1/o,m=1/c;return vi.elements[0]*=u,vi.elements[1]*=u,vi.elements[2]*=u,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=m,vi.elements[9]*=m,vi.elements[10]*=m,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,a,s,r,o=mi,c=!1){let u=this.elements,l=2*s/(t-e),m=2*s/(i-a),f=(t+e)/(t-e),p=(i+a)/(i-a),h,x;if(c)h=s/(r-s),x=r*s/(r-s);else if(o===mi)h=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===zs)h=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=mi,c=!1){let u=this.elements,l=2/(t-e),m=2/(i-a),f=-(t+e)/(t-e),p=-(i+a)/(i-a),h,x;if(c)h=1/(r-s),x=r/(r-s);else if(o===mi)h=-2/(r-s),x=-(r+s)/(r-s);else if(o===zs)h=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=h,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new B,vi=new zt,$p=new B(0,0,0),Qp=new B(1,1,1),va=new B,Xo=new B,ni=new B,kh=new zt,Ch=new jn,ua=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],u=a[5],l=a[9],m=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-wt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ua.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,Ih=new B,Es=new jn,aa=new zt,Ko=new B,_r=new B,tm=new B,nm=new jn,Lh=new B(1,0,0),Dh=new B(0,1,0),Nh=new B(0,0,1),Uh={type:"added"},im={type:"removed"},Ss={type:"childadded",child:null},k0={type:"childremoved",child:null},C0=!0,I0=!0,Sn=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ua,i=new jn,a=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new zt},normalMatrix:{value:new Mt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=C0,this.matrixWorldAutoUpdate=I0,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ko.copy(e):Ko.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(_r,Ko,this.up):aa.lookAt(Ko,_r,this.up),this.quaternion.setFromRotationMatrix(aa),a&&(aa.extractRotation(a.matrixWorld),Es.setFromRotationMatrix(aa),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),k0.child=e,this.dispatchEvent(k0),k0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let m=c[u];s(e.shapes,m)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),u=r(e.textures),l=r(e.images),m=r(e.shapes),f=r(e.skeletons),p=r(e.animations),h=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),l.length>0&&(i.images=l),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=a,i;function r(o){let c=[];for(let u in o){let l=o[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),C0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),C0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),I0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),I0=e}};Sn.DEFAULT_UP=new B(0,1,0);var ne=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),b=this._getHandJoint(u,x);g!==null&&(b.matrix.fromArray(g.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=g.radius),b.visible=g!==null}let l=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=l.position.distanceTo(m.position),p=.02,h=.005;u.inputState.pinching&&f>p+h?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-h&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},qa={h:0,s:0,l:0};function L0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Ct.workingColorSpace){if(e=Nu(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=L0(r,s,e+1/3),this.g=L0(r,s,e),this.b=L0(r,s,e-1/3)}return Ct.colorSpaceToWorking(this,a),this}setStyle(e,t=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let i=Yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Ct.workingToColorSpace(Dn.copy(this),e),Math.round(wt(Dn.r*255,0,255))*65536+Math.round(wt(Dn.g*255,0,255))*256+Math.round(wt(Dn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,a=Dn.g,s=Dn.b,r=Math.max(i,a,s),o=Math.min(i,a,s),c,u,l=(o+r)/2;if(o===r)c=0,u=0;else{let m=r-o;switch(u=l<=.5?m/(r+o):m/(2-r-o),r){case i:c=(a-s)/m+(a<s?6:0);break;case a:c=(s-i)/m+2;break;case s:c=(i-a)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Bn){Ct.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,a=Dn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(qa),Ei.s===0&&(Ei.h=qa.h),qa.s===0&&(qa.h=Ei.h);let i=Cr(Ei.h,qa.h,t),a=Cr(Ei.s,qa.s,t),s=Cr(Ei.l,qa.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new pt;pt.NAMES=Yd;var Gr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ua,this.environmentIntensity=1,this.environmentRotation=new ua,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new B,sa=new B,D0=new B,ra=new B,Ts=new B,ws=new B,Fh=new B,N0=new B,U0=new B,F0=new B,O0=new Kt,B0=new Kt,H0=new Kt,qs=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Si.subVectors(e,t),a.cross(Si);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){Si.subVectors(a,t),sa.subVectors(i,t),D0.subVectors(e,t);let r=Si.dot(Si),o=Si.dot(sa),c=Si.dot(D0),u=sa.dot(sa),l=sa.dot(D0),m=r*u-o*o;if(m===0)return s.set(0,0,0),null;let f=1/m,p=(u*c-o*l)*f,h=(r*l-o*c)*f;return s.set(1-p-h,h,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,ra)===null?!1:ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,i,a,s,r,o,c){return this.getBarycoord(e,t,i,a,ra)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ra.x),c.addScaledVector(r,ra.y),c.addScaledVector(o,ra.z),c)}static getInterpolatedAttribute(e,t,i,a,s,r){return O0.setScalar(0),B0.setScalar(0),H0.setScalar(0),O0.fromBufferAttribute(e,t),B0.fromBufferAttribute(e,i),H0.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(O0,s.x),r.addScaledVector(B0,s.y),r.addScaledVector(H0,s.z),r}static isFrontFacing(e,t,i,a){return Si.subVectors(i,t),sa.subVectors(e,t),Si.cross(sa).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),Si.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,s=this.c,r,o;Ts.subVectors(a,i),ws.subVectors(s,i),N0.subVectors(e,i);let c=Ts.dot(N0),u=ws.dot(N0);if(c<=0&&u<=0)return t.copy(i);U0.subVectors(e,a);let l=Ts.dot(U0),m=ws.dot(U0);if(l>=0&&m<=l)return t.copy(a);let f=c*m-l*u;if(f<=0&&c>=0&&l<=0&&c-l>0)return r=c/(c-l),t.copy(i).addScaledVector(Ts,r);F0.subVectors(e,s);let p=Ts.dot(F0),h=ws.dot(F0);if(h>=0&&p<=h)return t.copy(s);let x=p*u-c*h;if(x<=0&&u>=0&&h<=0)return o=u/(u-h),t.copy(i).addScaledVector(ws,o);let g=l*h-p*m;if(g<=0&&m-l>=0&&p-h>=0)return Fh.subVectors(s,a),o=(m-l)/(m-l+(p-h)),t.copy(a).addScaledVector(Fh,o);let b=1/(g+x+f);return r=x*b,o=f*b,t.copy(i).addScaledVector(Ts,r).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Ti):Ti.fromBufferAttribute(s,r),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yr),jo.subVectors(this.max,yr),As.subVectors(e.a,yr),Rs.subVectors(e.b,yr),Ps.subVectors(e.c,yr),!G0(sm,As,Rs,Ps,jo)))return!1;Ea.subVectors(Rs,As),Sa.subVectors(Ps,Rs),ja.subVectors(As,Ps);let t=[0,-Ea.z,Ea.y,0,-Sa.z,Sa.y,0,-ja.z,ja.y,Ea.z,0,-Ea.x,Sa.z,0,-Sa.x,ja.z,0,-ja.x,-Ea.y,Ea.x,0,-Sa.y,Sa.x,0,-ja.y,ja.x,0];return G0(t,As,Rs,Ps,jo)?(Yo.crossVectors(Ea,Sa),t=[Yo.x,Yo.y,Yo.z],G0(t,As,Rs,Ps,jo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new B,new B,new B,new B,new B,new B,new B,new B],Ti=new B,qo=new Gi,As=new B,Rs=new B,Ps=new B,Ea=new B,Sa=new B,ja=new B,yr=new B,jo=new B,Yo=new B,Ya=new B,sm=[1,0,0,0,1,0,0,0,1];function G0(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){Ya.fromArray(n,s);let o=a.x*Math.abs(Ya.x)+a.y*Math.abs(Ya.y)+a.z*Math.abs(Ya.z),c=e.dot(Ya),u=t.dot(Ya),l=i.dot(Ya);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}var gn=new B,Jo=new be,rm=0,qn=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var js=class extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ys=class extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},om=new Gi,Mr=new B,z0=new B,ha=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):om.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Mr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(z0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(z0)),this.expandByPoint(Mr.copy(e.center).sub(z0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cm=0,pi=new zt,V0=new Sn,ks=new B,ii=new Gi,vr=new Gi,Di=new B,Zo=new B,$o=new B,rn=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?Ys:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Mt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return V0.lookAt(e),V0.updateMatrix(),this.applyMatrix4(V0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,ii.min),$o.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zo.addVectors(ii.min,vr.min),$o.addVectors(ii.max,vr.max),ii.expandByPoint(Zo),ii.expandByPoint($o)):(ii.expandByPoint(vr.min),ii.expandByPoint(vr.max))}ii.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Di.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Di));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Di.fromBufferAttribute(o,u),c&&(ks.fromBufferAttribute(e,u),Di.add(ks)),a=Math.max(a,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],c=[],u=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new B,c[k]=new B;let l=new B,m=new B,f=new B,p=new be,h=new be,x=new be,g=new B,b=new B;function y(k,P,D){u[k]=u[P]=u[D]=1,l.fromBufferAttribute(i,k),m.fromBufferAttribute(i,P),f.fromBufferAttribute(i,D),p.fromBufferAttribute(s,k),h.fromBufferAttribute(s,P),x.fromBufferAttribute(s,D),m.sub(l),f.sub(l),h.sub(p),x.sub(p);let O=1/(h.x*x.y-x.x*h.y);isFinite(O)&&(g.copy(m).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(O),b.copy(f).multiplyScalar(h.x).addScaledVector(m,-x.x).multiplyScalar(O),o[k].add(g),o[P].add(g),o[D].add(g),c[k].add(b),c[P].add(b),c[D].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,P=T.length;k<P;++k){let D=T[k],O=D.start,L=D.count;for(let V=O,K=Math.min(e.count,O+L);V<K;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new B,S=new B,E=new B,M=new B;function w(k){E.fromBufferAttribute(a,k),M.copy(E);let P=o[k];v.copy(P),v.sub(E.multiplyScalar(E.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(M.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(M,v).normalize()),S.crossVectors(M,P);let O=S.dot(c[k])<0?-1:1;r.setXYZW(k,v.x,v.y,v.z,O)}for(let k=0,P=i.count;k<P;++k)u[k]&&w(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let a=new B,s=new B,r=new B,o=new B,c=new B,u=new B,l=new B,m=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let h=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);a.fromBufferAttribute(t,h),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),l.subVectors(r,s),m.subVectors(a,s),l.cross(m),o.fromBufferAttribute(i,h),c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),o.add(l),c.add(l),u.add(l),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),l.subVectors(r,s),m.subVectors(a,s),l.cross(m),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,c){let u=o.array,l=o.itemSize,m=o.normalized,f=new u.constructor(c.length*l),p=0,h=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*l;for(let b=0;b<l;b++)f[h++]=u[p++]}return new qn(f,l,m)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let c=a[o],u=e(c,i);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let c=[],u=s[o];for(let l=0,m=u.length;l<m;l++){let f=u[l],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let u=i[c];e.data.attributes[c]=u.toJSON(e.data)}let a={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let m=0,f=u.length;m<f;m++){let p=u[m];l.push(p.toJSON(e.data))}l.length>0&&(a[c]=l,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let u in a){let l=a[u];this.setAttribute(u,l.clone(t))}let s=e.morphAttributes;for(let u in s){let l=[],m=s[u];for(let f=0,p=m.length;f<p;f++)l.push(m[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,l=r.length;u<l;u++){let m=r[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=ma()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Oh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ma()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var On=new B,Js=class n{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},W0=new B,lm=new B,um=new Mt,wi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=W0.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(W0),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||um.getNormalMatrix(e),a=this.coplanarPoint(W0).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hm=0,zi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=Ca,this.side=ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tc,this.stencilZFail=Tc,this.stencilZPass=Tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zs=class extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cs,Er=new B,Is=new B,Ls=new B,Ds=new be,Sr=new be,Jd=new zt,Qo=new B,Tr=new B,ec=new B,Bh=new be,X0=new be,Hh=new be,Vr=class extends Sn{constructor(e=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new rn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zr(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Js(i,3,0,!1)),Cs.setAttribute("uv",new Js(i,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let i=this.material.rotation,a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));let r=this.center;tc(Qo.set(-.5,-.5,0),Ls,r,Is,a,s),tc(Tr.set(.5,-.5,0),Ls,r,Is,a,s),tc(ec.set(.5,.5,0),Ls,r,Is,a,s),Bh.set(0,0),X0.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(Qo,Tr,ec,!1,Er);if(o===null&&(tc(Tr.set(-.5,.5,0),Ls,r,Is,a,s),X0.set(0,1),o=e.ray.intersectTriangle(Qo,ec,Tr,!1,Er),o===null))return;let c=e.ray.origin.distanceTo(Er);c<e.near||c>e.far||t.push({distance:c,point:Er.clone(),uv:qs.getInterpolation(Er,Qo,Tr,ec,Bh,X0,Hh,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function tc(n,e,t,i,a,s){Ds.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(Sr.x=s*Ds.x-a*Ds.y,Sr.y=a*Ds.x+s*Ds.y):Sr.copy(Ds),n.copy(e),n.x+=Sr.x,n.y+=Sr.y,n.applyMatrix4(Jd)}var ca=new B,K0=new B,nc=new B,ic=new B,Wr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ca)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ca.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ca.copy(this.origin).addScaledVector(this.direction,t),ca.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){K0.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),ic.copy(this.origin).sub(K0);let s=e.distanceTo(t)*.5,r=-this.direction.dot(nc),o=ic.dot(this.direction),c=-ic.dot(nc),u=ic.lengthSq(),l=Math.abs(1-r*r),m,f,p,h;if(l>0)if(m=r*c-o,f=r*o-c,h=s*l,m>=0)if(f>=-h)if(f<=h){let x=1/l;m*=x,f*=x,p=m*(m+r*f+2*o)+f*(r*m+f+2*c)+u}else f=s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*c)+u;else f=-s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*c)+u;else f<=-h?(m=Math.max(0,-(-r*s+o)),f=m>0?-s:Math.min(Math.max(-s,-c),s),p=-m*m+f*(f+2*c)+u):f<=h?(m=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+u):(m=Math.max(0,-(r*s+o)),f=m>0?s:Math.min(Math.max(-s,-c),s),p=-m*m+f*(f+2*c)+u);else f=r>0?-s:s,m=Math.max(0,-(r*f+o)),p=-m*m+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(K0).addScaledVector(nc,f),p}intersectSphere(e,t){if(e.radius<0)return null;ca.subVectors(e.center,this.origin);let i=ca.dot(this.direction),a=ca.dot(ca)-i*i,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,c,u=1/this.direction.x,l=1/this.direction.y,m=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,a=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,a=(e.min.x-f.x)*u),l>=0?(s=(e.min.y-f.y)*l,r=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,r=(e.min.y-f.y)*l),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),m>=0?(o=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),i>c||o>a)||((o>i||i!==i)&&(i=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ca)!==null}intersectTriangle(e,t,i,a,s){let r=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,m=e.x-r.x,f=e.y-r.y,p=e.z-r.z,h=t.x-r.x,x=t.y-r.y,g=t.z-r.z,b=i.x-r.x,y=i.y-r.y,T=i.z-r.z,v=Math.abs(c),S=Math.abs(u),E=Math.abs(l),M,w,k,P,D,O,L,V,K,F,H,ee;if(v>=S&&v>=E?(k=c,O=m,K=h,ee=b,c>=0?(M=u,w=l,P=f,D=p,L=x,V=g,F=y,H=T):(M=l,w=u,P=p,D=f,L=g,V=x,F=T,H=y)):S>=E?(k=u,O=f,K=x,ee=y,u>=0?(M=l,w=c,P=p,D=m,L=g,V=h,F=T,H=b):(M=c,w=l,P=m,D=p,L=h,V=g,F=b,H=T)):(k=l,O=p,K=g,ee=T,l>=0?(M=c,w=u,P=m,D=f,L=h,V=x,F=b,H=y):(M=u,w=c,P=f,D=m,L=x,V=h,F=y,H=b)),k===0)return null;let q=M/k,re=w/k,Me=1/k,Le=P-q*O,at=D-re*O,oe=L-q*K,Pe=V-re*K,Oe=F-q*ee,Qe=H-re*ee,Z=Oe*Pe-Qe*oe,ve=Le*Qe-at*Oe,Xe=oe*at-Pe*Le;if(a){if(Z<0||ve<0||Xe<0)return null}else if((Z<0||ve<0||Xe<0)&&(Z>0||ve>0||Xe>0))return null;let Ge=Z+ve+Xe;if(Ge===0)return null;let rt=Me*(Z*O+ve*K+Xe*ee);return(Ge>0?rt<0:rt>0)?null:this.at(rt/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ua,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new zt,Ja=new Wr,ac=new ha,zh=new B,sc=new B,rc=new B,oc=new B,Vh=new B,Wh=new B,Xh=new B,cc=new be,lc=new be,uc=new be,q0=new Kt,hc=new Kt,Kh=new B,dc=new B,Wt=class extends Sn{constructor(e=new rn,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){hc.setScalar(0);for(let u=0,l=r.length;u<l;u++){let m=c[u];m!==0&&(q0.fromBufferAttribute(r[u],t),o?hc.addScaledVector(q0,m):hc.addScaledVector(q0.sub(i),m))}i.add(hc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),Ja.copy(e.ray).recast(e.near),!(ac.containsPoint(Ja.origin)===!1&&(Ja.intersectSphere(ac,zh)===null||Ja.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Gh.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Ja.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ja)))}_computeIntersections(e,t,i){let a,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,u=s.attributes.uv,l=s.attributes.uv1,m=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let h=0,x=f.length;h<x;h++){let g=f[h],b=r[g.materialIndex],y=Math.max(g.start,p.start),T=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,S=T;v<S;v+=3){let E=o.getX(v),M=o.getX(v+1),w=o.getX(v+2);a=fc(this,b,e,i,u,l,m,E,M,w),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=h,b=x;g<b;g+=3){let y=o.getX(g),T=o.getX(g+1),v=o.getX(g+2);a=fc(this,r,e,i,u,l,m,y,T,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let h=0,x=f.length;h<x;h++){let g=f[h],b=r[g.materialIndex],y=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,S=T;v<S;v+=3){let E=v,M=v+1,w=v+2;a=fc(this,b,e,i,u,l,m,E,M,w),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let h=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=h,b=x;g<b;g+=3){let y=g,T=g+1,v=g+2;a=fc(this,r,e,i,u,l,m,y,T,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function dm(n,e,t,i,a,s,r,o){let c;if(e.side===kn?c=i.intersectTriangle(r,s,a,!0,o):c=i.intersectTriangle(a,s,r,e.side===ka,o),c===null)return null;dc.copy(o),dc.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(dc);return u<t.near||u>t.far?null:{distance:u,point:dc.clone(),object:n}}function fc(n,e,t,i,a,s,r,o,c,u){n.getVertexAttribute("position",o,sc),n.getVertexAttribute("position",c,rc),n.getVertexAttribute("position",u,oc);let l=dm(n,e,t,i,sc,rc,oc,Kh);if(l){let m=new B;qs.getBarycoord(Kh,sc,rc,oc,m),a&&(n.getVertexAttribute("uv",o,cc),n.getVertexAttribute("uv",c,lc),n.getVertexAttribute("uv",u,uc),l.uv=new be().addScaledVector(cc,m.x).addScaledVector(lc,m.y).addScaledVector(uc,m.z)),s&&(n.getVertexAttribute("uv1",o,cc),n.getVertexAttribute("uv1",c,lc),n.getVertexAttribute("uv1",u,uc),l.uv1=new be().addScaledVector(cc,m.x).addScaledVector(lc,m.y).addScaledVector(uc,m.z)),r&&(n.getVertexAttribute("normal",o,Vh),n.getVertexAttribute("normal",c,Wh),n.getVertexAttribute("normal",u,Xh),l.normal=new B().addScaledVector(Vh,m.x).addScaledVector(Wh,m.y).addScaledVector(Xh,m.z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:c,c:u,normal:new B,materialIndex:0};qs.getNormal(sc,rc,oc,f.normal),l.face=f,l.barycoord=m}return l}var Xr=class extends Gn{constructor(e=null,t=1,i=1,a,s,r,o,c,u=ln,l=ln,m,f){super(null,r,o,c,u,l,a,s,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends qn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new zt,qh=new zt,pc=[],jh=new Gi,fm=new zt,wr=new Wt,Ar=new ha,Qs=class extends Wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),jh.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ha),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),Ar.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(i),e.ray.intersectsSphere(Ar)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Ns),qh.multiplyMatrices(i,Ns),wr.matrixWorld=qh,wr.raycast(e,pc);for(let r=0,o=pc.length;r<o;r++){let c=pc[r];c.instanceId=s,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(a*this.count),a,this.count,dl,Vn));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<i.length;u++)r+=i[u];let o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Za=new ha,pm=new be(.5,.5),mc=new B,wa=class{constructor(e=new wi,t=new wi,i=new wi,a=new wi,s=new wi,r=new wi){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],u=s[3],l=s[4],m=s[5],f=s[6],p=s[7],h=s[8],x=s[9],g=s[10],b=s[11],y=s[12],T=s[13],v=s[14],S=s[15];if(a[0].setComponents(u-r,p-l,b-h,S-y).normalize(),a[1].setComponents(u+r,p+l,b+h,S+y).normalize(),a[2].setComponents(u+o,p+m,b+x,S+T).normalize(),a[3].setComponents(u-o,p-m,b-x,S-T).normalize(),i)a[4].setComponents(c,f,g,v).normalize(),a[5].setComponents(u-c,p-f,b-g,S-v).normalize();else if(a[4].setComponents(u-c,p-f,b-g,S-v).normalize(),t===mi)a[5].setComponents(u+c,p+f,b+g,S+v).normalize();else if(t===zs)a[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Za.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Za)}intersectsSprite(e){Za.center.set(0,0,0);let t=pm.distanceTo(e.center);return Za.radius=.7071067811865476+t,Za.applyMatrix4(e.matrixWorld),this.intersectsSphere(Za)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(mc.x=a.normal.x>0?e.max.x:e.min.x,mc.y=a.normal.y>0?e.max.y:e.min.y,mc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new zt,Oc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Yh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new wa),i[a].setFromProjectionMatrix(Yh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new wa),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var er=class extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new B,Hc=new B,Jh=new zt,Rr=new Wr,gc=new ha,j0=new B,Zh=new B,Gc=class extends Sn{constructor(e=new rn,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Bc.fromBufferAttribute(t,a-1),Hc.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Bc.distanceTo(Hc);e.setAttribute("lineDistance",new Et(i,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(a),gc.radius+=s,e.ray.intersectsSphere(gc)===!1)return;Jh.copy(a).invert(),Rr.copy(e.ray).applyMatrix4(Jh);let o=s/a.getMaxScaleOnAxis(),c=o*o,u=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let x=p,g=h-1;x<g;x+=u){let b=l.getX(x),y=l.getX(x+1),T=bc(this,e,Rr,c,b,y,x);T&&t.push(T)}if(this.isLineLoop){let x=l.getX(h-1),g=l.getX(p),b=bc(this,e,Rr,c,x,g,h-1);b&&t.push(b)}}else{let p=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let x=p,g=h-1;x<g;x+=u){let b=bc(this,e,Rr,c,x,x+1,x);b&&t.push(b)}if(this.isLineLoop){let x=bc(this,e,Rr,c,h-1,p,h-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function bc(n,e,t,i,a,s,r){let o=n.geometry.attributes.position;if(Bc.fromBufferAttribute(o,a),Hc.fromBufferAttribute(o,s),t.distanceSqToSegment(Bc,Hc,j0,Zh)>i)return;j0.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(j0);if(!(u<e.near||u>e.far))return{distance:u,point:Zh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var $h=new B,Qh=new B,Kr=class extends Gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)$h.fromBufferAttribute(t,a),Qh.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+$h.distanceTo(Qh);e.setAttribute("lineDistance",new Et(i,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends Gn{constructor(e=[],t=fa,i,a,s,r,o,c,u,l){super(e,t,i,a,s,r,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jr=class extends Gn{constructor(e,t,i,a,s,r,o,c,u){super(e,t,i,a,s,r,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var da=class extends Gn{constructor(e,t,i=Ri,a,s,r,o=ln,c=ln,u,l=Bi,m=1){if(l!==Bi&&l!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,a,s,r,o,c,l,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yr=class extends da{constructor(e,t=Ri,i=fa,a,s,r=ln,o=ln,c,u=Bi){let l={width:e,height:e,depth:1},m=[l,l,l,l,l,l];super(e,e,t,i,a,s,r,o,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class n extends rn{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let c=[],u=[],l=[],m=[],f=0,p=0;h("z","y","x",-1,-1,i,t,e,r,s,0),h("z","y","x",1,-1,i,t,-e,r,s,1),h("x","z","y",1,1,e,i,t,a,r,2),h("x","z","y",1,-1,e,i,-t,a,r,3),h("x","y","z",1,-1,e,t,i,a,s,4),h("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(m,2));function h(x,g,b,y,T,v,S,E,M,w,k){let P=v/M,D=S/w,O=v/2,L=S/2,V=E/2,K=M+1,F=w+1,H=0,ee=0,q=new B;for(let re=0;re<F;re++){let Me=re*D-L;for(let Le=0;Le<K;Le++){let at=Le*P-O;q[x]=at*y,q[g]=Me*T,q[b]=V,u.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[b]=E>0?1:-1,l.push(q.x,q.y,q.z),m.push(Le/M),m.push(1-re/w),H+=1}}for(let re=0;re<w;re++)for(let Me=0;Me<M;Me++){let Le=f+Me+K*re,at=f+Me+K*(re+1),oe=f+(Me+1)+K*(re+1),Pe=f+(Me+1)+K*re;c.push(Le,at,Pe),c.push(at,oe,Pe),ee+=6}o.addGroup(p,ee,k),p+=ee,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$a=class n extends rn{constructor(e=1,t=1,i=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:a,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let r=[],o=[],c=[],u=[],l=t/2,m=Math.PI/2*e,f=t,p=2*m+f,h=i*2+s,x=a+1,g=new B,b=new B;for(let y=0;y<=h;y++){let T=0,v=0,S=0,E=0;if(y<=i){let k=y/i,P=k*Math.PI/2;v=-l-e*Math.cos(P),S=e*Math.sin(P),E=-e*Math.cos(P),T=k*m}else if(y<=i+s){let k=(y-i)/s;v=-l+k*t,S=e,E=0,T=m+k*f}else{let k=(y-i-s)/i,P=k*Math.PI/2;v=l+e*Math.sin(P),S=e*Math.cos(P),E=e*Math.sin(P),T=m+f+k*m}let M=Math.max(0,Math.min(1,T/p)),w=0;y===0?w=-.5/a:y===h&&(w=.5/a);for(let k=0;k<=a;k++){let P=k/a,D=P*Math.PI*2,O=Math.sin(D),L=Math.cos(D);b.x=-S*L,b.y=v,b.z=S*O,o.push(b.x,b.y,b.z),g.set(-S*L,E,S*O),g.normalize(),c.push(g.x,g.y,g.z),u.push(P+w,M)}if(y>0){let k=(y-1)*x;for(let P=0;P<a;P++){let D=k+P,O=k+P+1,L=y*x+P,V=y*x+P+1;r.push(D,O,L),r.push(O,V,L)}}}this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qa=class n extends rn{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],c=[],u=new B,l=new be;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let p=i+m/t*a;u.x=e*Math.cos(p),u.y=e*Math.sin(p),r.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(r[f]/e+1)/2,l.y=(r[f+1]/e+1)/2,c.push(l.x,l.y)}for(let m=1;m<=t;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class n extends rn{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};let u=this;a=Math.floor(a),s=Math.floor(s);let l=[],m=[],f=[],p=[],h=0,x=[],g=i/2,b=0;y(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function y(){let v=new B,S=new B,E=0,M=(t-e)/i;for(let w=0;w<=s;w++){let k=[],P=w/s,D=P*(t-e)+e;for(let O=0;O<=a;O++){let L=O/a,V=L*c+o,K=Math.sin(V),F=Math.cos(V);S.x=D*K,S.y=-P*i+g,S.z=D*F,m.push(S.x,S.y,S.z),v.set(K,M,F).normalize(),f.push(v.x,v.y,v.z),p.push(L,1-P),k.push(h++)}x.push(k)}for(let w=0;w<a;w++)for(let k=0;k<s;k++){let P=x[k][w],D=x[k+1][w],O=x[k+1][w+1],L=x[k][w+1];(e>0||k!==0)&&(l.push(P,D,L),E+=3),(t>0||k!==s-1)&&(l.push(D,O,L),E+=3)}u.addGroup(b,E,0),b+=E}function T(v){let S=h,E=new be,M=new B,w=0,k=v===!0?e:t,P=v===!0?1:-1;for(let O=1;O<=a;O++)m.push(0,g*P,0),f.push(0,P,0),p.push(.5,.5),h++;let D=h;for(let O=0;O<=a;O++){let V=O/a*c+o,K=Math.cos(V),F=Math.sin(V);M.x=k*F,M.y=g*P,M.z=k*K,m.push(M.x,M.y,M.z),f.push(0,P,0),E.x=K*.5+.5,E.y=F*.5*P+.5,p.push(E.x,E.y),h++}for(let O=0;O<a;O++){let L=S+O,V=D+O;v===!0?l.push(V,V+1,L):l.push(V+1,V,L),w+=3}u.addGroup(b,w,v===!0?1:2),b+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class n extends tn{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zc=class n extends rn{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let s=[],r=[];o(a),u(i),l(),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(s.slice(),3)),this.setAttribute("uv",new Et(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new B,v=new B,S=new B;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],v),p(t[E+2],S),c(T,v,S,y)}function c(y,T,v,S){let E=S+1,M=[];for(let w=0;w<=E;w++){M[w]=[];let k=y.clone().lerp(v,w/E),P=T.clone().lerp(v,w/E),D=E-w;for(let O=0;O<=D;O++)O===0&&w===E?M[w][O]=k:M[w][O]=k.clone().lerp(P,O/D)}for(let w=0;w<E;w++)for(let k=0;k<2*(E-w)-1;k++){let P=Math.floor(k/2);k%2===0?(f(M[w][P+1]),f(M[w+1][P]),f(M[w][P])):(f(M[w][P+1]),f(M[w+1][P+1]),f(M[w+1][P]))}}function u(y){let T=new B;for(let v=0;v<s.length;v+=3)T.x=s[v+0],T.y=s[v+1],T.z=s[v+2],T.normalize().multiplyScalar(y),s[v+0]=T.x,s[v+1]=T.y,s[v+2]=T.z}function l(){let y=new B;for(let T=0;T<s.length;T+=3){y.x=s[T+0],y.y=s[T+1],y.z=s[T+2];let v=g(y)/2/Math.PI+.5,S=b(y)/Math.PI+.5;r.push(v,1-S)}h(),m()}function m(){for(let y=0;y<r.length;y+=6){let T=r[y+0],v=r[y+2],S=r[y+4],E=Math.max(T,v,S),M=Math.min(T,v,S);E>.9&&M<.1&&(T<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),S<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function p(y,T){let v=y*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function h(){let y=new B,T=new B,v=new B,S=new B,E=new be,M=new be,w=new be;for(let k=0,P=0;k<s.length;k+=9,P+=6){y.set(s[k+0],s[k+1],s[k+2]),T.set(s[k+3],s[k+4],s[k+5]),v.set(s[k+6],s[k+7],s[k+8]),E.set(r[P+0],r[P+1]),M.set(r[P+2],r[P+3]),w.set(r[P+4],r[P+5]),S.copy(y).add(T).add(v).divideScalar(3);let D=g(S);x(E,P+0,y,D),x(M,P+2,T,D),x(w,P+4,v,D)}}function x(y,T,v,S){S<0&&y.x===1&&(r[T]=y.x-1),v.x===0&&v.z===0&&(r[T]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function b(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Zr=class n extends zc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(a),t.push(s),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),a=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,c=s-1,u;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),u=i[a]-r,u<0)o=a+1;else if(u>0)c=a-1;else{c=a;break}if(a=c,i[a]===r)return a/(s-1);let l=i[a],f=i[a+1]-l,p=(r-l)/f;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);let r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new be:new B);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,a=[],s=[],r=[],o=new B,c=new zt;for(let p=0;p<=e;p++){let h=p/e;a[p]=this.getTangentAt(h,new B)}s[0]=new B,r[0]=new B;let u=Number.MAX_VALUE,l=Math.abs(a[0].x),m=Math.abs(a[0].y),f=Math.abs(a[0].z);l<=u&&(u=l,i.set(1,0,0)),m<=u&&(u=m,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(wt(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,h))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(wt(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let h=1;h<=e;h++)s[h].applyMatrix4(c.makeRotationAxis(a[h],p*h)),r[h].crossVectors(a[h],s[h])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends si{constructor(e=0,t=0,i=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){let i=t,a=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=c-this.aX,p=u-this.aY;c=f*l-p*m+this.aX,u=f*m+p*l+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends tr{constructor(e,t,i,a,s,r){super(e,t,i,i,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let n=0,e=0,t=0,i=0;function a(s,r,o,c){n=s,e=o,t=-3*s+3*r-2*o-c,i=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,u){a(r,o,u*(o-s),u*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,u,l,m){let f=(r-s)/u-(o-s)/(u+l)+(o-r)/l,p=(o-r)/l-(c-r)/(l+m)+(c-o)/m;f*=l,p*=l,a(r,o,f,p)},calc:function(s){let r=s*s,o=r*s;return n+e*s+t*r+i*o}}}var ed=new B,td=new B,Y0=new Ou,J0=new Ou,Z0=new Ou,Wi=class extends si{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new B){let i=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let u,l;this.closed||o>0?u=a[(o-1)%s]:(td.subVectors(a[0],a[1]).add(a[0]),u=td);let m=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?l=a[(o+2)%s]:(ed.subVectors(a[s-1],a[s-2]).add(a[s-1]),l=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(u.distanceToSquared(m),p),x=Math.pow(m.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(l),p);x<1e-4&&(x=1),h<1e-4&&(h=x),g<1e-4&&(g=x),Y0.initNonuniformCatmullRom(u.x,m.x,f.x,l.x,h,x,g),J0.initNonuniformCatmullRom(u.y,m.y,f.y,l.y,h,x,g),Z0.initNonuniformCatmullRom(u.z,m.z,f.z,l.z,h,x,g)}else this.curveType==="catmullrom"&&(Y0.initCatmullRom(u.x,m.x,f.x,l.x,this.tension),J0.initCatmullRom(u.y,m.y,f.y,l.y,this.tension),Z0.initCatmullRom(u.z,m.z,f.z,l.z,this.tension));return i.set(Y0.calc(c),J0.calc(c),Z0.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new B().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(n,e,t,i,a){let s=(i-e)*.5,r=(a-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+r)*c+(-3*t+3*i-2*s-r)*o+s*n+t}function mm(n,e){let t=1-n;return t*t*e}function gm(n,e){return 2*(1-n)*n*e}function bm(n,e){return n*n*e}function Ir(n,e,t,i){return mm(n,e)+gm(n,t)+bm(n,i)}function xm(n,e){let t=1-n;return t*t*t*e}function _m(n,e){let t=1-n;return 3*t*t*n*e}function ym(n,e){return 3*(1-n)*n*n*e}function Mm(n,e){return n*n*n*e}function Lr(n,e,t,i,a){return xm(n,e)+_m(n,t)+ym(n,i)+Mm(n,a)}var $r=class extends si{constructor(e=new be,t=new be,i=new be,a=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new be){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Lr(e,a.x,s.x,r.x,o.x),Lr(e,a.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends si{constructor(e=new B,t=new B,i=new B,a=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new B){let i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Lr(e,a.x,s.x,r.x,o.x),Lr(e,a.y,s.y,r.y,o.y),Lr(e,a.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends si{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends si{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends si{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(Ir(e,a.x,s.x,r.x),Ir(e,a.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends si{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(Ir(e,a.x,s.x,r.x),Ir(e,a.y,s.y,r.y),Ir(e,a.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],u=a[r],l=a[r>a.length-2?a.length-1:r+1],m=a[r>a.length-3?a.length-1:r+2];return i.set(nd(o,c.x,u.x,l.x,m.x),nd(o,c.y,u.y,l.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new be().fromArray(a))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Wi,CubicBezierCurve:$r,CubicBezierCurve3:Wc,EllipseCurve:tr,LineCurve:Qr,LineCurve3:Xc,QuadraticBezierCurve:eo,QuadraticBezierCurve3:to,SplineCurve:no}),qc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),s=0;for(;s<a.length;){if(a[s]>=i){let r=a[s]-i,o=this.curves[s],c=o.getLength(),u=c===0?0:1-r/c;return o.getPointAt(u,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,s=this.curves;a<s.length;a++){let r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let u=0;u<c.length;u++){let l=c[u];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Kc[a.type]().fromJSON(a))}return this.cacheLengths=null,this}},io=class extends qc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qr(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let s=new eo(this.currentPoint.clone(),new be(e,t),new be(i,a));return this.curves.push(s),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,s,r){let o=new $r(this.currentPoint.clone(),new be(e,t),new be(i,a),new be(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,s,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,a,s,r),this}absarc(e,t,i,a,s,r){return this.absellipse(e,t,i,i,a,s,r),this}ellipse(e,t,i,a,s,r,o,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,i,a,s,r,o,c),this}absellipse(e,t,i,a,s,r,o,c){let u=new tr(e,t,i,a,s,r,o,c);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zn=class extends io{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new io().fromJSON(a))}return this}};function vm(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,s=Zd(n,0,a,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,c,u;if(i&&(s=Am(n,e,s,t)),n.length>80*t){o=n[0],c=n[1];let l=o,m=c;for(let f=t;f<a;f+=t){let p=n[f],h=n[f+1];p<o&&(o=p),h<c&&(c=h),p>l&&(l=p),h>m&&(m=h)}u=Math.max(l-o,m-c),u=u!==0?32767/u:0}return ao(s,r,t,o,c,u,0),r}function Zd(n,e,t,i,a){let s;if(a===Om(n,e,t,i)>0)for(let r=e;r<t;r+=i)s=id(r/i|0,n[r],n[r+1],s);else for(let r=t-i;r>=e;r-=i)s=id(r/i|0,n[r],n[r+1],s);return s&&nr(s,s.next)&&(ro(s),s=s.next),s}function es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(nr(t,t.next)||cn(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ao(n,e,t,i,a,s,r){if(!n)return;!r&&s&&Im(n,i,a,s);let o=n;for(;n.prev!==n.next;){let c=n.prev,u=n.next;if(s?Sm(n,i,a,s):Em(n)){e.push(c.i,n.i,u.i),ro(n),n=u.next,o=u.next;continue}if(n=u,n===o){r?r===1?(n=Tm(es(n),e),ao(n,e,t,i,a,s,2)):r===2&&wm(n,e,t,i,a,s):ao(es(n),e,t,i,a,s,1);break}}}function Em(n){let e=n.prev,t=n,i=n.next;if(cn(e,t,i)>=0)return!1;let a=e.x,s=t.x,r=i.x,o=e.y,c=t.y,u=i.y,l=Math.min(a,s,r),m=Math.min(o,c,u),f=Math.max(a,s,r),p=Math.max(o,c,u),h=i.next;for(;h!==e;){if(h.x>=l&&h.x<=f&&h.y>=m&&h.y<=p&&Pr(a,o,s,c,r,u,h.x,h.y)&&cn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Sm(n,e,t,i){let a=n.prev,s=n,r=n.next;if(cn(a,s,r)>=0)return!1;let o=a.x,c=s.x,u=r.x,l=a.y,m=s.y,f=r.y,p=Math.min(o,c,u),h=Math.min(l,m,f),x=Math.max(o,c,u),g=Math.max(l,m,f),b=iu(p,h,e,t,i),y=iu(x,g,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=b&&v&&v.z<=y;){if(T.x>=p&&T.x<=x&&T.y>=h&&T.y<=g&&T!==a&&T!==r&&Pr(o,l,c,m,u,f,T.x,T.y)&&cn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=x&&v.y>=h&&v.y<=g&&v!==a&&v!==r&&Pr(o,l,c,m,u,f,v.x,v.y)&&cn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=b;){if(T.x>=p&&T.x<=x&&T.y>=h&&T.y<=g&&T!==a&&T!==r&&Pr(o,l,c,m,u,f,T.x,T.y)&&cn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=h&&v.y<=g&&v!==a&&v!==r&&Pr(o,l,c,m,u,f,v.x,v.y)&&cn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tm(n,e){let t=n;do{let i=t.prev,a=t.next.next;!nr(i,a)&&Qd(i,t,t.next,a)&&so(i,a)&&so(a,i)&&(e.push(i.i,t.i,a.i),ro(t),ro(t.next),t=n=a),t=t.next}while(t!==n);return es(t)}function wm(n,e,t,i,a,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Nm(r,o)){let c=ef(r,o);r=es(r,r.next),c=es(c,c.next),ao(r,e,t,i,a,s,0),ao(c,e,t,i,a,s,0);return}o=o.next}r=r.next}while(r!==n)}function Am(n,e,t,i){let a=[];for(let s=0,r=e.length;s<r;s++){let o=e[s]*i,c=s<r-1?e[s+1]*i:n.length,u=Zd(n,o,c,i,!1);u===u.next&&(u.steiner=!0),a.push(Dm(u))}a.sort(Rm);for(let s=0;s<a.length;s++)t=Pm(a[s],t);return t}function Rm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function Pm(n,e){let t=km(n,e);if(!t)return e;let i=ef(t,n);return es(i,i.next),es(t,t.next)}function km(n,e){let t=e,i=n.x,a=n.y,s=-1/0,r;if(nr(n,t))return t;do{if(nr(n,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>s&&(s=m,r=t.x<t.next.x?t:t.next,m===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,u=r.y,l=1/0;t=r;do{if(i>=t.x&&t.x>=c&&i!==t.x&&$d(a<u?i:s,a,c,u,a<u?s:i,a,t.x,t.y)){let m=Math.abs(a-t.y)/(i-t.x);so(t,n)&&(m<l||m===l&&(t.x>r.x||t.x===r.x&&Cm(r,t)))&&(r=t,l=m)}t=t.next}while(t!==o);return r}function Cm(n,e){return cn(n.prev,n,e.prev)<0&&cn(e.next,n,n.next)<0}function Im(n,e,t,i){let a=n;do a.z===0&&(a.z=iu(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,Lm(a)}function Lm(n){let e,t=1;do{let i=n,a;n=null;let s=null;for(e=0;i;){e++;let r=i,o=0;for(let u=0;u<t&&(o++,r=r.nextZ,!!r);u++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:n=a,a.prevZ=s,s=a;i=r}s.nextZ=null,t*=2}while(e>1);return n}function iu(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $d(n,e,t,i,a,s,r,o){return(a-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(i-o)}function Pr(n,e,t,i,a,s,r,o){return!(n===r&&e===o)&&$d(n,e,t,i,a,s,r,o)}function Nm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Um(n,e)&&(so(n,e)&&so(e,n)&&Fm(n,e)&&(cn(n.prev,n,e.prev)||cn(n,e.prev,e))||nr(n,e)&&cn(n.prev,n,n.next)>0&&cn(e.prev,e,e.next)>0)}function cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function nr(n,e){return n.x===e.x&&n.y===e.y}function Qd(n,e,t,i){let a=_c(cn(n,e,t)),s=_c(cn(n,e,i)),r=_c(cn(t,i,n)),o=_c(cn(t,i,e));return!!(a!==s&&r!==o||a===0&&xc(n,t,e)||s===0&&xc(n,i,e)||r===0&&xc(t,n,i)||o===0&&xc(t,e,i))}function xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _c(n){return n>0?1:n<0?-1:0}function Um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function so(n,e){return cn(n.prev,n,n.next)<0?cn(n,e,n.next)>=0&&cn(n,n.prev,e)>=0:cn(n,e,n.prev)<0||cn(n,n.next,e)<0}function Fm(n,e){let t=n,i=!1,a=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ef(n,e){let t=au(n.i,n.x,n.y),i=au(e.i,e.x,e.y),a=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function id(n,e,t,i){let a=au(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function au(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(n,e,t,i){let a=0;for(let s=e,r=t-i;s<t;s+=i)a+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return a}var su=class{static triangulate(e,t,i=2){return vm(e,t,i)}},Oi=class n{static area(e){let t=e.length,i=0;for(let a=t-1,s=0;s<t;a=s++)i+=e[a].x*e[s].y-e[s].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],s=[];ad(e),sd(i,e);let r=e.length;t.forEach(ad);for(let c=0;c<t.length;c++)a.push(r),r+=t[c].length,sd(i,t[c]);let o=su.triangulate(i,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function ad(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ai=class n extends rn{constructor(e=new zn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],s=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];r(u)}this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(s,2)),this.computeVertexNormals();function r(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Bm,T,v=!1,S,E,M,w;if(b){T=b.getSpacedPoints(l),v=!0,f=!1;let de=b.isCatmullRomCurve3?b.closed:!1;S=b.computeFrenetFrames(l,de),E=new B,M=new B,w=new B}f||(g=0,p=0,h=0,x=0);let k=o.extractPoints(u),P=k.shape,D=k.holes;!Oi.isClockWise(P)&&(P=P.reverse());for(let de=0,Ce=D.length;de<Ce;de++){let Re=D[de];Oi.isClockWise(Re)&&(D[de]=Re.reverse())}function L(de){let Re=10000000000000001e-36,ze=de[0];for(let ke=1;ke<=de.length;ke++){let Y=ke%de.length,he=de[Y],ye=he.x-ze.x,Je=he.y-ze.y,it=ye*ye+Je*Je,W=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(ze.x),Math.abs(ze.y)),Nt=Re*W*W;if(it<=Nt){de.splice(Y,1),ke--;continue}ze=he}}L(P),D.forEach(L);let V=D.length,K=P;for(let de=0;de<V;de++){let Ce=D[de];P=P.concat(Ce)}function F(de,Ce,Re){return Ce||bt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Ce,Re)}let H=P.length;function ee(de,Ce,Re){let ze,ke,Y,he=de.x-Ce.x,ye=de.y-Ce.y,Je=Re.x-de.x,it=Re.y-de.y,W=he*he+ye*ye,Nt=he*it-ye*Je;if(Math.abs(Nt)>Number.EPSILON){let dt=Math.sqrt(W),Tt=Math.sqrt(Je*Je+it*it),me=Ce.x-ye/dt,Ze=Ce.y+he/dt,je=Re.x-it/Tt,Ve=Re.y+Je/Tt,C=((je-me)*it-(Ve-Ze)*Je)/(he*it-ye*Je);ze=me+he*C-de.x,ke=Ze+ye*C-de.y;let A=ze*ze+ke*ke;if(A<=2)return new be(ze,ke);Y=Math.sqrt(A/2)}else{let dt=!1;he>Number.EPSILON?Je>Number.EPSILON&&(dt=!0):he<-Number.EPSILON?Je<-Number.EPSILON&&(dt=!0):Math.sign(ye)===Math.sign(it)&&(dt=!0),dt?(ze=-ye,ke=he,Y=Math.sqrt(W)):(ze=he,ke=ye,Y=Math.sqrt(W/2))}return new be(ze/Y,ke/Y)}let q=[];for(let de=0,Ce=K.length,Re=Ce-1,ze=de+1;de<Ce;de++,Re++,ze++)Re===Ce&&(Re=0),ze===Ce&&(ze=0),q[de]=ee(K[de],K[Re],K[ze]);let re=[],Me,Le=q.concat();for(let de=0,Ce=V;de<Ce;de++){let Re=D[de];Me=[];for(let ze=0,ke=Re.length,Y=ke-1,he=ze+1;ze<ke;ze++,Y++,he++)Y===ke&&(Y=0),he===ke&&(he=0),Me[ze]=ee(Re[ze],Re[Y],Re[he]);re.push(Me),Le=Le.concat(Me)}let at;if(g===0)at=Oi.triangulateShape(K,D);else{let de=[],Ce=[];for(let Re=0;Re<g;Re++){let ze=Re/g,ke=p*Math.cos(ze*Math.PI/2),Y=h*Math.sin(ze*Math.PI/2)+x;for(let he=0,ye=K.length;he<ye;he++){let Je=F(K[he],q[he],Y);ve(Je.x,Je.y,-ke),ze===0&&de.push(Je)}for(let he=0,ye=V;he<ye;he++){let Je=D[he];Me=re[he];let it=[];for(let W=0,Nt=Je.length;W<Nt;W++){let dt=F(Je[W],Me[W],Y);ve(dt.x,dt.y,-ke),ze===0&&it.push(dt)}ze===0&&Ce.push(it)}}at=Oi.triangulateShape(de,Ce)}let oe=at.length,Pe=h+x;for(let de=0;de<H;de++){let Ce=f?F(P[de],Le[de],Pe):P[de];v?(M.copy(S.normals[0]).multiplyScalar(Ce.x),E.copy(S.binormals[0]).multiplyScalar(Ce.y),w.copy(T[0]).add(M).add(E),ve(w.x,w.y,w.z)):ve(Ce.x,Ce.y,0)}for(let de=1;de<=l;de++)for(let Ce=0;Ce<H;Ce++){let Re=f?F(P[Ce],Le[Ce],Pe):P[Ce];v?(M.copy(S.normals[de]).multiplyScalar(Re.x),E.copy(S.binormals[de]).multiplyScalar(Re.y),w.copy(T[de]).add(M).add(E),ve(w.x,w.y,w.z)):ve(Re.x,Re.y,m/l*de)}for(let de=g-1;de>=0;de--){let Ce=de/g,Re=p*Math.cos(Ce*Math.PI/2),ze=h*Math.sin(Ce*Math.PI/2)+x;for(let ke=0,Y=K.length;ke<Y;ke++){let he=F(K[ke],q[ke],ze);ve(he.x,he.y,m+Re)}for(let ke=0,Y=D.length;ke<Y;ke++){let he=D[ke];Me=re[ke];for(let ye=0,Je=he.length;ye<Je;ye++){let it=F(he[ye],Me[ye],ze);v?ve(it.x,it.y+T[l-1].y,T[l-1].x+Re):ve(it.x,it.y,m+Re)}}}Oe(),Qe();function Oe(){let de=a.length/3;if(f){let Ce=0,Re=H*Ce;for(let ze=0;ze<oe;ze++){let ke=at[ze];Xe(ke[2]+Re,ke[1]+Re,ke[0]+Re)}Ce=l+g*2,Re=H*Ce;for(let ze=0;ze<oe;ze++){let ke=at[ze];Xe(ke[0]+Re,ke[1]+Re,ke[2]+Re)}}else{for(let Ce=0;Ce<oe;Ce++){let Re=at[Ce];Xe(Re[2],Re[1],Re[0])}for(let Ce=0;Ce<oe;Ce++){let Re=at[Ce];Xe(Re[0]+H*l,Re[1]+H*l,Re[2]+H*l)}}i.addGroup(de,a.length/3-de,0)}function Qe(){let de=a.length/3,Ce=0;Z(K,Ce),Ce+=K.length;for(let Re=0,ze=D.length;Re<ze;Re++){let ke=D[Re];Z(ke,Ce),Ce+=ke.length}i.addGroup(de,a.length/3-de,1)}function Z(de,Ce){let Re=de.length;for(;--Re>=0;){let ze=Re,ke=Re-1;ke<0&&(ke=de.length-1);for(let Y=0,he=l+g*2;Y<he;Y++){let ye=H*Y,Je=H*(Y+1),it=Ce+ze+ye,W=Ce+ke+ye,Nt=Ce+ke+Je,dt=Ce+ze+Je;Ge(it,W,Nt,dt)}}}function ve(de,Ce,Re){c.push(de),c.push(Ce),c.push(Re)}function Xe(de,Ce,Re){rt(de),rt(Ce),rt(Re);let ze=a.length/3,ke=y.generateTopUV(i,a,ze-3,ze-2,ze-1);yt(ke[0]),yt(ke[1]),yt(ke[2])}function Ge(de,Ce,Re,ze){rt(de),rt(Ce),rt(ze),rt(Ce),rt(Re),rt(ze);let ke=a.length/3,Y=y.generateSideWallUV(i,a,ke-6,ke-3,ke-2,ke-1);yt(Y[0]),yt(Y[1]),yt(Y[3]),yt(Y[1]),yt(Y[2]),yt(Y[3])}function rt(de){a.push(c[de*3+0]),a.push(c[de*3+1]),a.push(c[de*3+2])}function yt(de){s.push(de.x),s.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hm(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Kc[a.type]().fromJSON(a)),new n(i,e.options)}},Bm={generateTopUV:function(n,e,t,i,a){let s=e[t*3],r=e[t*3+1],o=e[i*3],c=e[i*3+1],u=e[a*3],l=e[a*3+1];return[new be(s,r),new be(o,c),new be(u,l)]},generateSideWallUV:function(n,e,t,i,a,s){let r=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[i*3],l=e[i*3+1],m=e[i*3+2],f=e[a*3],p=e[a*3+1],h=e[a*3+2],x=e[s*3],g=e[s*3+1],b=e[s*3+2];return Math.abs(o-l)<Math.abs(r-u)?[new be(r,1-c),new be(u,1-m),new be(f,1-h),new be(x,1-b)]:[new be(o,1-c),new be(l,1-m),new be(p,1-h),new be(g,1-b)]}};function Hm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oo=class n extends rn{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=wt(a,0,Math.PI*2);let s=[],r=[],o=[],c=[],u=[],l=1/t,m=new B,f=new be,p=new B,h=new B,x=new B,g=0,b=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,p.x=b*1,p.y=-g,p.z=b*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,b=e[y+1].y-e[y].y,p.x=b*1,p.y=-g,p.z=b*0,h.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(h)}for(let y=0;y<=t;y++){let T=i+y*l*a,v=Math.sin(T),S=Math.cos(T);for(let E=0;E<=e.length-1;E++){m.x=e[E].x*v,m.y=e[E].y,m.z=e[E].x*S,r.push(m.x,m.y,m.z),f.x=y/t,f.y=E/(e.length-1),o.push(f.x,f.y);let M=c[3*E+0]*v,w=c[3*E+1],k=c[3*E+0]*S;u.push(M,w,k)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let v=T+y*e.length,S=v,E=v+e.length,M=v+e.length+1,w=v+1;s.push(S,E,w),s.push(M,w,E)}this.setIndex(s),this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ut=class n extends rn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(i),c=Math.floor(a),u=o+1,l=c+1,m=e/o,f=t/c,p=[],h=[],x=[],g=[];for(let b=0;b<l;b++){let y=b*f-r;for(let T=0;T<u;T++){let v=T*m-s;h.push(v,-y,0),x.push(0,0,1),g.push(T/o),g.push(1-b/c)}}for(let b=0;b<c;b++)for(let y=0;y<o;y++){let T=y+u*b,v=y+u*(b+1),S=y+1+u*(b+1),E=y+1+u*b;p.push(T,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class n extends rn{constructor(e=new zn([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],a=[],s=[],r=[],o=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(o,c,l),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(r,2));function u(l){let m=a.length/3,f=l.extractPoints(t),p=f.shape,h=f.holes;Oi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,b=h.length;g<b;g++){let y=h[g];Oi.isClockWise(y)===!0&&(h[g]=y.reverse())}let x=Oi.triangulateShape(p,h);for(let g=0,b=h.length;g<b;g++){let y=h[g];p=p.concat(y)}for(let g=0,b=p.length;g<b;g++){let y=p[g];a.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let g=0,b=x.length;g<b;g++){let y=x[g],T=y[0]+m,v=y[1]+m,S=y[2]+m;i.push(T,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Gm(t,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let r=t[e.shapes[a]];i.push(r)}return new n(i,e.curveSegments)}};function Gm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let a=n[t];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e}var nn=class n extends rn{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+o,Math.PI),u=0,l=[],m=new B,f=new B,p=[],h=[],x=[],g=[];for(let b=0;b<=i;b++){let y=[],T=b/i,v=r+T*o,S=e*Math.cos(v),E=Math.sqrt(e*e-S*S),M=0;b===0&&r===0?M=.5/t:b===i&&c===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let k=w/t,P=a+k*s;m.x=-E*Math.cos(P),m.y=S,m.z=E*Math.sin(P),h.push(m.x,m.y,m.z),f.copy(m).normalize(),x.push(f.x,f.y,f.z),g.push(k+M,1-T),y.push(u++)}l.push(y)}for(let b=0;b<i;b++)for(let y=0;y<t;y++){let T=l[b][y+1],v=l[b][y],S=l[b+1][y],E=l[b+1][y+1];(b!==0||r>0)&&p.push(T,v,E),(b!==i-1||c<Math.PI)&&p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ct=class n extends rn{constructor(e=1,t=.4,i=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),a=Math.floor(a);let c=[],u=[],l=[],m=[],f=new B,p=new B,h=new B;for(let x=0;x<=i;x++){let g=r+x/i*o;for(let b=0;b<=a;b++){let y=b/a*s;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),h.subVectors(p,f).normalize(),l.push(h.x,h.y,h.z),m.push(b/a),m.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=a;g++){let b=(a+1)*x+g-1,y=(a+1)*(x-1)+g-1,T=(a+1)*(x-1)+g,v=(a+1)*x+g;c.push(b,y,v),c.push(y,T,v)}this.setIndex(c),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var co=class n extends rn{constructor(e=new to(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:a,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new B,c=new B,u=new be,l=new B,m=[],f=[],p=[],h=[];x(),this.setIndex(h),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(p,2));function x(){for(let T=0;T<t;T++)g(T);g(s===!1?t:0),y(),b()}function g(T){l=e.getPointAt(T/t,l);let v=r.normals[T],S=r.binormals[T];for(let E=0;E<=a;E++){let M=E/a*Math.PI*2,w=Math.sin(M),k=-Math.cos(M);c.x=k*v.x+w*S.x,c.y=k*v.y+w*S.y,c.z=k*v.z+w*S.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,m.push(o.x,o.y,o.z)}}function b(){for(let T=1;T<=t;T++)for(let v=1;v<=a;v++){let S=(a+1)*(T-1)+(v-1),E=(a+1)*T+(v-1),M=(a+1)*T+v,w=(a+1)*(T-1)+v;h.push(S,E,w),h.push(E,M,w)}}function y(){for(let T=0;T<=t;T++)for(let v=0;v<=a;v++)u.x=T/t,u.y=v/a,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(rd(a))a.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(rd(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let a in i)e[a]=i[a]}return e}function rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var tf={clone:cs,merge:Nn},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new pt().setHex(a.value);break;case"v2":this.uniforms[i].value=new be().fromArray(a.value);break;case"v3":this.uniforms[i].value=new B().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Mt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends Xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ua,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jc=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Aa=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],s=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(a=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends Aa{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,i){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case tu:s=e,o=2*t-i;break;case nu:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:r=e,c=2*i-t;break;case nu:r=1,c=i+a[1]-a[0];break;default:r=e-1,c=t}let u=(i-t)*.5,l=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-i),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(i-t)/(a-t),x=h*h,g=x*h,b=-f*g+2*f*x-f*h,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*h+1,T=(-1-p)*g+(1.5+p)*x+.5*h,v=p*g-p*x;for(let S=0;S!==o;++S)s[S]=b*r[l+S]+y*r[u+S]+T*r[c+S]+v*r[m+S];return s}},$c=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=(i-t)/(a-t),m=1-l;for(let f=0;f!==o;++f)s[f]=r[u+f]*m+r[c+f]*l;return s}},Qc=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends Aa{interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this.inTangents,m=this.outTangents;if(!l||!m){let h=(i-t)/(a-t),x=1-h;for(let g=0;g!==o;++g)s[g]=r[u+g]*x+r[c+g]*h;return s}let f=o*2,p=e-1;for(let h=0;h!==o;++h){let x=r[u+h],g=r[c+h],b=p*f+h*2,y=m[b],T=m[b+1],v=e*f+h*2,S=l[v],E=l[v+1],M=Km(i,t,y,S,a);s[h]=nf(M,x,T,E,g)}return s}};function nf(n,e,t,i,a){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function Xm(n,e,t,i,a){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function Km(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){let o=nf(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let c=Xm(s,e,t,i,a);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ri=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),yc(e.settings)&&(i.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Dc:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break;case Q0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return gt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return Q0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;yc(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;yc(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(bt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){bt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){bt("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(a!==void 0&&Lp(a))for(let o=0,c=a.length;o!==c;++o){let u=a[o];if(isNaN(u)){bt("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Sc,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,u=e[o],l=e[o+1];if(u!==l&&(o!==1||u!==e[0]))if(a)c=!0;else{let m=o*i,f=m-i,p=m+i;for(let h=0;h!==i;++h){let x=t[m+h];if(x!==t[f+h]||x!==t[p+h]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let m=o*i,f=r*i;for(let p=0;p!==i;++p)t[f+p]=t[m+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,c=r*i,u=0;u!==i;++u)t[c+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,yc(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Dc;var Ra=class extends ri{constructor(e,t,i){super(e,t,i)}};Ra.prototype.ValueTypeName="bool";Ra.prototype.ValueBufferType=Array;Ra.prototype.DefaultInterpolation=Dr;Ra.prototype.InterpolantFactoryMethodLinear=void 0;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ri{constructor(e,t,i,a){super(e,t,i,a)}};tl.prototype.ValueTypeName="color";var nl=class extends ri{constructor(e,t,i,a){super(e,t,i,a)}};nl.prototype.ValueTypeName="number";var il=class extends Aa{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(a-t),u=e*o;for(let l=u+o;u!==l;u+=4)jn.slerpFlat(s,0,r,u-o,r,u,c);return s}},lo=class extends ri{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends ri{constructor(e,t,i){super(e,t,i)}};Pa.prototype.ValueTypeName="string";Pa.prototype.ValueBufferType=Array;Pa.prototype.DefaultInterpolation=Dr;Pa.prototype.InterpolantFactoryMethodLinear=void 0;Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ri{constructor(e,t,i,a){super(e,t,i,a)}};al.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let a=this,s=!1,r=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,s===!1&&a.onStart!==void 0&&a.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,a.onProgress!==void 0&&a.onProgress(l,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(l){a.onError!==void 0&&a.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,m){return u.push(l,m),this},this.removeHandler=function(l){let m=u.indexOf(l);return m!==-1&&u.splice(m,2),this},this.getHandler=function(l){for(let m=0,f=u.length;m<f;m+=2){let p=u[m],h=u[m+1];if(p.global&&(p.lastIndex=0),p.test(l))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oi=class extends ts{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$0=new zt,ld=new B,ud=new B,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){$0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($0,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,u=a?a.y/s.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply($0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new B,vc=new jn,Ni=new B,ho=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,vc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,vc,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Mc,vc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,vc,Ni.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Ta=new B,hd=new be,dd=new be,dn=class extends ho{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z),Ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*i/u,a*=r.width/c,i*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ru=class extends uo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends ts{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fo=class extends ho{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-e,r=i+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends uo{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pn=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},po=class extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Fs=-90,Os=1,ar=class extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new dn(Fs,Os,e,t);a.layers=this.layers,this.add(a);let s=new dn(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new dn(Fs,Os,e,t);r.layers=this.layers,this.add(r);let o=new dn(Fs,Os,e,t);o.layers=this.layers,this.add(o);let c=new dn(Fs,Os,e,t);c.layers=this.layers,this.add(c);let u=new dn(Fs,Os,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,c]=t;for(let u of t)this.remove(u);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,u,l]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(m,f,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},ol=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",qm=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",jm="[^"+Hu.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Gu),Jm=/(WCOD+)?/.source.replace("WCOD",jm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Qm=new RegExp("^"+Ym+Jm+Zm+$m+"$"),eg=["material","materials","bones","map"],Ec=["__proto__","constructor","prototype"],cu=class{constructor(e,t,i){let a=i||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},en=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);eg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ec.includes(i)||Ec.includes(t.objectIndex)||Ec.includes(a)||Ec.includes(s)){bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[a];if(r===void 0){let u=t.nodeName;bt("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=cu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X_=new Float32Array(1);var lu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=a,this}};function zu(n,e,t,i){let a=tg(i);switch(t){case Ru:return n*e;case dl:return n*e/a.components*a.byteLength;case fl:return n*e/a.components*a.byteLength;case La:return n*e*2/a.components*a.byteLength;case pl:return n*e*2/a.components*a.byteLength;case Pu:return n*e*3/a.components*a.byteLength;case ki:return n*e*4/a.components*a.byteLength;case ml:return n*e*4/a.components*a.byteLength;case _o:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bl:case _l:return Math.max(n,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(n,8)*Math.max(e,8)/2;case yl:case Ml:case El:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case Eo:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Gl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(n){switch(n){case Jn:case Su:return{byteLength:1,components:1};case rr:case Tu:case Pi:return{byteLength:2,components:1};case ul:case hl:return{byteLength:2,components:4};case Ri:case ll:case Vn:return{byteLength:4,components:1};case wu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wf(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rg(n){let e=new WeakMap;function t(c,u){let l=c.array,m=c.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,l,m),c.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,u,l){let m=u.array,f=u.updateRanges;if(n.bindBuffer(l,c),f.length===0)n.bufferSubData(l,0,m);else{f.sort(a);let p=0;for(let h=1;h<f.length;h++){let x=f[p],g=f[h];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let h=0,x=f.length;h<x;h++){let g=f[h];n.bufferSubData(l,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(n.deleteBuffer(u.buffer),e.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,u),l.version=c.version}}return{get:s,remove:r,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,a1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e2=`#ifdef USE_TRANSMISSION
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
#endif`,t2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o2=`uniform sampler2D t2D;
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform float backgroundBlurriness;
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`#include <common>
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
}`,f2=`#if DEPTH_PACKING == 3200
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
}`,p2=`#define DISTANCE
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
}`,m2=`#define DISTANCE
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`uniform float scale;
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
}`,_2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,M2=`uniform vec3 diffuse;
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
}`,v2=`#define LAMBERT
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
}`,E2=`#define LAMBERT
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
}`,S2=`#define MATCAP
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
}`,T2=`#define MATCAP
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
}`,w2=`#define NORMAL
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
}`,A2=`#define NORMAL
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
}`,R2=`#define PHONG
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
}`,P2=`#define PHONG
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
}`,k2=`#define STANDARD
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
}`,C2=`#define STANDARD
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
}`,I2=`#define TOON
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
}`,L2=`#define TOON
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
}`,D2=`uniform float size;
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
}`,N2=`uniform vec3 diffuse;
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
}`,U2=`#include <common>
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
}`,F2=`uniform vec3 color;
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
}`,O2=`uniform float rotation;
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
}`,B2=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:og,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:ug,alphatest_fragment:hg,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:bg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:wg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Pg,common:kg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Hg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:$g,envmap_vertex:zg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:Kg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:jg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Zg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:a1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:d1,map_fragment:f1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:x1,morphinstance_vertex:_1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:v1,morphtarget_vertex:E1,normal_fragment_begin:S1,normal_fragment_maps:T1,normal_pars_fragment:w1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:z1,shadowmap_pars_vertex:V1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:K1,skinning_pars_vertex:q1,skinning_vertex:j1,skinnormal_vertex:Y1,specularmap_fragment:J1,specularmap_pars_fragment:Z1,tonemapping_fragment:$1,tonemapping_pars_fragment:Q1,transmission_fragment:e2,transmission_pars_fragment:t2,uv_pars_fragment:n2,uv_pars_vertex:i2,uv_vertex:a2,worldpos_vertex:s2,background_vert:r2,background_frag:o2,backgroundCube_vert:c2,backgroundCube_frag:l2,cube_vert:u2,cube_frag:h2,depth_vert:d2,depth_frag:f2,distance_vert:p2,distance_frag:m2,equirect_vert:g2,equirect_frag:b2,linedashed_vert:x2,linedashed_frag:_2,meshbasic_vert:y2,meshbasic_frag:M2,meshlambert_vert:v2,meshlambert_frag:E2,meshmatcap_vert:S2,meshmatcap_frag:T2,meshnormal_vert:w2,meshnormal_frag:A2,meshphong_vert:R2,meshphong_frag:P2,meshphysical_vert:k2,meshphysical_frag:C2,meshtoon_vert:I2,meshtoon_frag:L2,points_vert:D2,points_frag:N2,shadow_vert:U2,shadow_frag:F2,sprite_vert:O2,sprite_frag:B2},Ro=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new qr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Vi(5,5,5),s=new Xi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:as});s.uniforms.tEquirect.value=t;let r=new Wt(a,s),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=Hn),new ar(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}},Zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Wt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fa||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(n,e,t){return new Ro(n,{minFilter:rs,generateMipmaps:e,type:Pi,colorSpace:Nr,depthBuffer:t})}function cr(n,e,t){return new Xi({name:n,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:kn,blending:as,depthTest:!1,depthWrite:!1})}function sf(n){return cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(n){return cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H2=256,of=256,G2=512,Xu=class{constructor(e){this._cubeMapGenerator=new Zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(To(6/s),16),H2),o=Math.min(2*r,of),c=2/o,u=2/r,l=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=$l(r,!1,!1),i.texture.minFilter=Hn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=z2());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===fa||e.mapping===Ia?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(To(a),of),G2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function z2(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Yi={basic:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Nn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Nn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new pt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Nn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Nn([He.points,He.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Nn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Nn([He.common,He.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Nn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Nn([He.sprite,He.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Nn([He.common,He.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Nn([He.lights,He.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Yi.physical={uniforms:Nn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Yl={r:0,b:0,g:0},V2=new zt,Af=new Mt;Af.set(-1,0,0,0,1,0,0,0,1);function W2(n,e,t,i,a,s){let r=new pt(0),o=a===!0?0:1,c,u,l=null,m=0,f=null,p=new WeakMap,h=null;function x(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let M=E.mapping;(M===fa||M===Ia||M===bo||M===xo)&&S.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(S):E=e.get(E)}return E}function g(S){let E=S.background,M=p.get(S);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},p.set(S,M));let w=S.backgroundBlurriness;if(M.texture!==E||M.version!==E.pmremVersion||M.blurriness!==w){let k=E.image;if(!(k&&(E.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;h===null&&(h=new Xu(n)),M.renderTarget=h.fromTexture(E,w,M.renderTarget),M.texture!==E&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),E.addEventListener("dispose",M.onTextureDispose),M.texture=E),M.version=E.pmremVersion,M.blurriness=w}return M.renderTarget.texture}function b(S){let E=!1,M=x(S);M===null?T(r,o):M&&M.isColor&&(T(M,1),E=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,E){let M=x(E);M&&M.isCubeTexture?(u===void 0&&(u=new Wt(new Vi(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:cs(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V2.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Af),u.material.toneMapped=Ct.getTransfer(M.colorSpace)!==Gt,(l!==M||m!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,l=M,m=M.version,f=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Wt(new ut(2,2),new Xi({name:"BackgroundMaterial",uniforms:cs(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(M.colorSpace)!==Gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||m!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,l=M,m=M.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function T(S,E){S.getRGB(Yl,Bu(n)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,E,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return r},setClearColor:function(S,E=1){r.set(S),o=E,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(r,o)},render:b,addToRenderList:y,dispose:v}}function X2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null),s=a,r=!1;function o(D,O,L,V,K){let F=!1,H=m(D,V,L,O);s!==H&&(s=H,u(s.object)),F=p(D,V,L,K),F&&h(D,V,L,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,v(D,O,L,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function u(D){return n.bindVertexArray(D)}function l(D){return n.deleteVertexArray(D)}function m(D,O,L,V){let K=V.wireframe===!0,F=i[O.id];F===void 0&&(F={},i[O.id]=F);let H=D.isInstancedMesh===!0?D.id:0,ee=F[H];ee===void 0&&(ee={},F[H]=ee);let q=ee[L.id];q===void 0&&(q={},ee[L.id]=q);let re=q[K];return re===void 0&&(re=f(c()),q[K]=re),re}function f(D){let O=[],L=[],V=[];for(let K=0;K<t;K++)O[K]=0,L[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:V,object:D,attributes:{},index:null}}function p(D,O,L,V){let K=s.attributes,F=O.attributes,H=0,ee=L.getAttributes();for(let q in ee)if(ee[q].location>=0){let Me=K[q],Le=F[q];if(Le===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Le=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Le=D.instanceColor)),Me===void 0||Me.attribute!==Le||Le&&Me.data!==Le.data)return!0;H++}return s.attributesNum!==H||s.index!==V}function h(D,O,L,V){let K={},F=O.attributes,H=0,ee=L.getAttributes();for(let q in ee)if(ee[q].location>=0){let Me=F[q];Me===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor));let Le={};Le.attribute=Me,Me&&Me.data&&(Le.data=Me.data),K[q]=Le,H++}s.attributes=K,s.attributesNum=H,s.index=V}function x(){let D=s.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function g(D){b(D,0)}function b(D,O){let L=s.newAttributes,V=s.enabledAttributes,K=s.attributeDivisors;L[D]=1,V[D]===0&&(n.enableVertexAttribArray(D),V[D]=1),K[D]!==O&&(n.vertexAttribDivisor(D,O),K[D]=O)}function y(){let D=s.newAttributes,O=s.enabledAttributes;for(let L=0,V=O.length;L<V;L++)O[L]!==D[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function T(D,O,L,V,K,F,H){H===!0?n.vertexAttribIPointer(D,O,L,K,F):n.vertexAttribPointer(D,O,L,V,K,F)}function v(D,O,L,V){x();let K=V.attributes,F=L.getAttributes(),H=O.defaultAttributeValues;for(let ee in F){let q=F[ee];if(q.location>=0){let re=K[ee];if(re===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let Me=re.normalized,Le=re.itemSize,at=e.get(re);if(at===void 0)continue;let oe=at.buffer,Pe=at.type,Oe=at.bytesPerElement,Qe=Pe===n.INT||Pe===n.UNSIGNED_INT||re.gpuType===ll;if(re.isInterleavedBufferAttribute){let Z=re.data,ve=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Xe=re.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let Ge=0;Ge<q.locationSize;Ge++)b(q.location+Ge,Z.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ge=0;Ge<q.locationSize;Ge++)g(q.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Ge=0;Ge<q.locationSize;Ge++)T(q.location+Ge,Le/q.locationSize,Pe,Me,ve*Oe,(Xe+Le/q.locationSize*Ge)*Oe,Qe)}else{if(re.isInstancedBufferAttribute){for(let Z=0;Z<q.locationSize;Z++)b(q.location+Z,re.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Z=0;Z<q.locationSize;Z++)g(q.location+Z);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Z=0;Z<q.locationSize;Z++)T(q.location+Z,Le/q.locationSize,Pe,Me,Le*Oe,Le/q.locationSize*Z*Oe,Qe)}}else if(H!==void 0){let Me=H[ee];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(q.location,Me);break;case 3:n.vertexAttrib3fv(q.location,Me);break;case 4:n.vertexAttrib4fv(q.location,Me);break;default:n.vertexAttrib1fv(q.location,Me)}}}}y()}function S(){k();for(let D in i){let O=i[D];for(let L in O){let V=O[L];for(let K in V){let F=V[K];for(let H in F)l(F[H].object),delete F[H];delete V[K]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let L in O){let V=O[L];for(let K in V){let F=V[K];for(let H in F)l(F[H].object),delete F[H];delete V[K]}}delete i[D.id]}function M(D){for(let O in i){let L=i[O];for(let V in L){let K=L[V];if(K[D.id]===void 0)continue;let F=K[D.id];for(let H in F)l(F[H].object),delete F[H];delete K[D.id]}}}function w(D){for(let O in i){let L=i[O],V=D.isInstancedMesh===!0?D.id:0,K=L[V];if(K!==void 0){for(let F in K){let H=K[F];for(let ee in H)l(H[ee].object),delete H[ee];delete K[F]}delete L[V],Object.keys(L).length===0&&delete i[O]}}}function k(){P(),r=!0,s!==a&&(s=a,u(s.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:k,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function K2(n,e,t){let i;function a(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,l){l!==0&&(n.drawArraysInstanced(i,c,u,l),t.update(u,i,l))}function o(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,l);let f=0;for(let p=0;p<l;p++)f+=u[p];t.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function q2(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(M){return!(M!==ki&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let w=M===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Jn&&M!==Vn&&!w&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=c(u);l!==u&&(gt("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:g,maxAttributes:b,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:S,samples:E}}function j2(n){let e=this,t=null,i=0,a=!1,s=!1,r=new wi,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||i!==0||a;return a=f,i=m.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,f){t=l(m,f,0)},this.setState=function(m,f,p){let h=m.clippingPlanes,x=m.clipIntersection,g=m.clipShadows,b=n.get(m);if(!a||h===null||h.length===0||s&&!g)s?l(null):u();else{let y=s?0:i,T=y*4,v=b.clippingState||null;c.value=v,v=l(h,f,T,p);for(let S=0;S!==T;++S)v[S]=t[S];b.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(m,f,p,h){let x=m!==null?m.length:0,g=null;if(x!==0){if(g=c.value,h!==!0||g===null){let b=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<b)&&(g=new Float32Array(b));for(let T=0,v=p;T!==x;++T,v+=4)r.copy(m[T]).applyMatrix4(y,o),r.normal.toArray(g,v),g[v+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var cf=256,Y2=3,J2=20,Rf=256,Pf=16,Z2=3,$2=new B,Q2=new pt,Ql=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){let{size:r=256,position:o=$2}=s,c=this._renderer;this._setSize(r);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,h=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Q2));let g=new ar(i,a,l);return g.position.copy(o),g.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=h,e.background=x,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,To(e))}_fromTexture(e,t){e.mapping===fa||e.mapping===Ia?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$l(e,!1,!1),i=Math.log2(e)-Y2;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eb(),this._integrationMaterial=tb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Pf);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Z2)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nb());let i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function eb(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function tb(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function nb(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J2}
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
	`)}function ib(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,p=!1){return f==null?null:p?r(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===bo||p===xo)if(e.has(f)){let h=e.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let x=new Ro(h.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),o(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===bo||p===xo,x=p===fa||p===Ia;if(h||x){let g=t.get(f),b=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==b)return i===null&&(i=new Ql(n)),g=h?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return h&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Ql(n)),g=h?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",l),g.texture):null}}}return f}function o(f,p){return p===bo?f.mapping=fa:p===xo&&(f.mapping=Ia),f}function c(f){let p=0,h=6;for(let x=0;x<h;x++)f[x]!==void 0&&p++;return p===h}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function l(f){let p=f.target;p.removeEventListener("dispose",l);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:m}}function ab(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Fi("WebGLRenderer: "+i+" extension not supported."),a}}}function sb(n,e,t,i){let a={},s=new WeakMap,r=new FinalizationRegistry(h=>delete a[h]);function o(h){c(h.target)}function c(h){h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete a[h.id],r.unregister(h);let x=s.get(h);x&&(e.remove(x),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function u(h,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function l(h){let x=h.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function m(h){let x=h.index,g=h.attributes.position,b=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,T=g.count>=65535?Ys:js,v=new T(Math.ceil(y/3)*6,1),S=v.array;if(x!==null){let M=x.array;b=x.version;for(let w=0,k=0;w<y;w+=3){let P=M[w+0],D=M[w+1],O=M[w+2];S[k++]=P,S[k++]=D,S[k++]=D,S[k++]=O,S[k++]=O,S[k++]=P}}else{b=g.version;for(let M=0,w=0;M<y;M+=3){let k=M+0,P=M+1,D=M+2;S[w++]=k,S[w++]=P,S[w++]=P,S[w++]=D,S[w++]=D,S[w++]=k}}v.version=b;let E=s.get(h);E&&e.remove(E),s.set(h,v)}function f(h){let x=s.get(h);if(x){let g=h.index;g!==null&&x.version<g.version&&m(h)}else m(h);return s.get(h)}function p(){for(let h in a){let x=a[h].deref();x!==void 0&&c(x)}}return{get:u,update:l,getWireframeAttribute:f,dispose:p}}function rb(n,e,t){let i;function a(m){i=m}let s,r;function o(m){s=m.type,r=m.bytesPerElement}function c(m,f){n.drawElements(i,f,s,m*r),t.update(f,i,1)}function u(m,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,m*r,p),t.update(f,i,p))}function l(m,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,m,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,i,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function ob(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:bt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function cb(n,e,t){let i=new WeakMap,a=new Kt;function s(r,o,c){let u=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=l!==void 0?l.length:0,f=i.get(o);if(f===void 0||f.count!==m){let k=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;p===!0&&(T=1),h===!0&&(T=2),x===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*S*4*m),M=new Br(E,v,S,m);M.type=Vn,M.needsUpdate=!0;let w=T*4;for(let P=0;P<m;P++){let D=g[P],O=b[P],L=y[P],V=v*S*4*P;for(let K=0;K<D.count;K++){let F=K*w;p===!0&&(a.fromBufferAttribute(D,K),E[V+F+0]=a.x,E[V+F+1]=a.y,E[V+F+2]=a.z,E[V+F+3]=0),h===!0&&(a.fromBufferAttribute(O,K),E[V+F+4]=a.x,E[V+F+5]=a.y,E[V+F+6]=a.z,E[V+F+7]=0),x===!0&&(a.fromBufferAttribute(L,K),E[V+F+8]=a.x,E[V+F+9]=a.y,E[V+F+10]=a.z,E[V+F+11]=L.itemSize===4?a.w:1)}}f={count:m,texture:M,size:new be(v,S)},i.set(o,f),o.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];let h=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",h),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function lb(n,e,t,i,a){let s=new WeakMap;function r(u){let l=a.render.frame,m=u.geometry,f=e.get(u,m);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function c(u){let l=u.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ub={[gu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function hb(n,e,t,i,a,s){let r=new ai(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=null,l=new rn;l.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Et([0,2,0,0,2,0],2));let m=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(l,m),p=new fo(-1,1,1,-1,0,1),h=null,x=null,g=!1,b,y=null,T=[],v=!1,S=performance.now();this.setSize=function(E,M){r.setSize(E,M),o!==null&&o.setSize(E,M),c!==null&&c.setSize(E,M);for(let w=0;w<T.length;w++){let k=T[w];k.setSize&&k.setSize(E,M)}},this.setEffects=function(E){T=E,v=T.length>0&&T[0].isRenderPass===!0;let M=r.width,w=r.height;T.length>0&&o===null&&(o=new ai(M,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),c=new ai(M,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let k=a===!0&&T.some(P=>P.needsDepthTexture===!0);k!==(r.depthTexture!==null)&&(k===!0&&u===null&&(u=new da(M,w),s===!0&&(u.format=qi,u.type=os)),r.dispose(),r.depthTexture=k?u:null,r.resolveDepthBuffer=k,r.storeMultisampledDepthBuffer=k);for(let P=0;P<T.length;P++){let D=T[P];D.setSize&&D.setSize(M,w),k&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(u)}},this.begin=function(E,M){if(g||E.toneMapping===Ki&&T.length===0)return!1;if(y=M,M!==null){let w=M.width,k=M.height;(r.width!==w||r.height!==k)&&this.setSize(w,k)}return v===!1&&E.setRenderTarget(r),b=E.toneMapping,E.toneMapping=Ki,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=b,g=!0;let M=performance.now(),w=(M-S)/1e3;S=M;let k=r,P=o;for(let D=0;D<T.length;D++){let O=T[D];O.enabled!==!1&&(O.render(E,P,k,w),O.needsSwap!==!1&&(k=P,P=P===o?c:o))}if(h!==E.outputColorSpace||x!==E.toneMapping){h=E.outputColorSpace,x=E.toneMapping,m.defines={},Ct.getTransfer(h)===Gt&&(m.defines.SRGB_TRANSFER="");let D=ub[x];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=k.texture,E.setRenderTarget(y),E.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),m.dispose()}}var kf=new Gn,Cf=new da(1,1),If=new Yr(1),Lf=new Br,Df=new Fc,Nf=new qr,lf=[],uf=[],hf=new Float32Array(16),df=new Float32Array(9),ff=new Float32Array(4);function lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,s=lf[a];if(s===void 0&&(s=new Float32Array(a),lf[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function t0(n,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function gb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;ff.set(i),n.uniformMatrix2fv(this.addr,!1,ff),yn(t,i)}}function bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),yn(t,i)}}function xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;hf.set(i),n.uniformMatrix4fv(this.addr,!1,hf),yn(t,i)}}function _b(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function n0(n){return n.version===0&&(n.compareFunction=Iu,n.needsUpdate=!0),n}function Ab(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=n0(Cf):s=kf,t.setTexture2D(e||s,a)}function Rb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Df,a)}function Pb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=n0(If):s=Nf,t.setTextureCube(e||s,a)}function kb(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Lf,a)}function Cb(n){switch(n){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return bb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return yb;case 35668:case 35672:return Mb;case 35669:case 35673:return vb;case 5125:return Eb;case 36294:return Sb;case 36295:return Tb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return kb}}function Ib(n,e){n.uniform1fv(this.addr,e)}function Lb(n,e){let t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Db(n,e){let t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Nb(n,e){let t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ub(n,e){let t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fb(n,e){let t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ob(n,e){let t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bb(n,e){n.uniform1iv(this.addr,e)}function Hb(n,e){n.uniform2iv(this.addr,e)}function Gb(n,e){n.uniform3iv(this.addr,e)}function zb(n,e){n.uniform4iv(this.addr,e)}function Vb(n,e){n.uniform1uiv(this.addr,e)}function Wb(n,e){n.uniform2uiv(this.addr,e)}function Xb(n,e){n.uniform3uiv(this.addr,e)}function Kb(n,e){n.uniform4uiv(this.addr,e)}function qb(n,e,t){let i=this.cache,a=e.length,s=t0(t,a);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=n0(Cf):r=kf;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function jb(n,e,t){let i=this.cache,a=e.length,s=t0(t,a);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Df,s[r])}function Yb(n,e,t){let i=this.cache,a=e.length,s=t0(t,a);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=n0(If):r=Nf;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Jb(n,e,t){let i=this.cache,a=e.length,s=t0(t,a);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Lf,s[r])}function Zb(n){switch(n){case 5126:return Ib;case 35664:return Lb;case 35665:return Db;case 35666:return Nb;case 35674:return Ub;case 35675:return Fb;case 35676:return Ob;case 5124:case 35670:return Bb;case 35667:case 35671:return Hb;case 35668:case 35672:return Gb;case 35669:case 35673:return zb;case 5125:return Vb;case 36294:return Wb;case 36295:return Xb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Jb}}var Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zb(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function pf(n,e){n.seq.push(e),n.map[e.id]=e}function $b(n,e,t){let i=n.name,a=i.length;for(Vu.lastIndex=0;;){let s=Vu.exec(i),r=Vu.lastIndex,o=s[1],c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&r+2===a){pf(t,u===void 0?new Ku(o,n,e):new qu(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new ju(o),pf(t,m)),t=m}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);$b(o,c,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){let s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qb=37297,ex=0;function tx(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var gf=new Mt;function nx(n){Ct._getMatrix(gf,Ct.workingColorSpace,n);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+tx(n.getShaderSource(e),o)}else return s}function ix(n,e){let t=nx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ax={[gu]:"Linear",[bu]:"Reinhard",[xu]:"Cineon",[go]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[_u]:"Custom"};function sx(n,e){let t=ax[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new B;function rx(){Ct.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function cx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let s=n.getActiveAttrib(e,a),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ao(n){return n!==""}function xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(ux,hx)}function hx(n,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(n){return n.replace(dx,fx)}function fx(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var px={[is]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function mx(n){return px[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gx={[Ia]:"ENVMAP_MODE_REFRACTION"};function bx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[mu]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function _x(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xx[n.combine]||"ENVMAP_BLENDING_NONE"}function yx(n,e,t,i){let a=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=mx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=bx(t),m=_x(t),f=ox(t),p=cx(s),h=a.createProgram(),x,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ao).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ao).join(`
`),g.length>0&&(g+=`
`)):(x=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),g=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?At.tonemapping_pars_fragment:"",t.toneMapping!==Ki?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),r=Yu(r),r=xf(r,t),r=_f(r,t),o=Yu(o),o=xf(o,t),o=_f(o,t),r=yf(r),o=yf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=b+x+r,T=b+g+o,v=mf(a,a.VERTEX_SHADER,y),S=mf(a,a.FRAGMENT_SHADER,T);a.attachShader(h,v),a.attachShader(h,S),t.index0AttributeName!==void 0?a.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,"position"),a.linkProgram(h);function E(P){if(n.debug.checkShaderErrors){let D=a.getProgramInfoLog(h)||"",O=a.getShaderInfoLog(v)||"",L=a.getShaderInfoLog(S)||"",V=D.trim(),K=O.trim(),F=L.trim(),H=!0,ee=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,h,v,S);else{let q=bf(a,v,"vertex"),re=bf(a,S,"fragment");bt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+q+`
`+re)}else V!==""?gt("WebGLProgram: Program Info Log:",V):(K===""||F==="")&&(ee=!1);ee&&(P.diagnostics={runnable:H,programLog:V,vertexShader:{log:K,prefix:x},fragmentShader:{log:F,prefix:g}})}a.deleteShader(v),a.deleteShader(S),M=new or(a,h),w=lx(a,h)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=a.getProgramParameter(h,Qb)),k},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=v,this.fragmentShader=S,this}var Mx=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zu(e),t.set(e,i)),i}},Zu=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function vx(n){return n===La||n===Eo||n===So}function Ex(n,e,t,i,a,s){let r=new Hr,o=new Ju,c=new Set,u=[],l=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function h(M,w,k,P,D,O){let L=P.fog,V=D.geometry,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=e.get(M.envMap||K,F),ee=f[M.type],q=i.precision;M.precision!==null&&(q=i.getMaxPrecision(M.precision),q!==M.precision&&gt("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=re!==void 0?re.length:0,Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let at,oe,Pe,Oe;if(ee){let ge=Yi[ee];at=ge.vertexShader,oe=ge.fragmentShader}else{at=M.vertexShader,oe=M.fragmentShader;let ge=o.getVertexShaderStage(M),Ne=o.getFragmentShaderStage(M);o.update(M,ge,Ne),Pe=ge.id,Oe=Ne.id}let Qe=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ve=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,Ge=!!M.map,rt=!!M.matcap,yt=!!H,de=yt&&H.isPMREMTexture===!0,Ce=!!M.aoMap,Re=!!M.lightMap,ze=!!M.bumpMap&&M.wireframe===!1,ke=!!M.normalMap,Y=!!M.displacementMap,he=!!M.emissiveMap,ye=!!M.metalnessMap,Je=!!M.roughnessMap,it=M.anisotropy>0,W=M.clearcoat>0,Nt=M.diffuseRoughness>0,dt=M.dispersion>0,Tt=M.retroreflectivity>0,me=M.iridescence>0,Ze=M.sheen>0,je=M.transmission>0,Ve=it&&!!M.anisotropyMap,C=W&&!!M.clearcoatMap,A=W&&!!M.clearcoatNormalMap,$=W&&!!M.clearcoatRoughnessMap,Ee=Nt&&!!M.diffuseRoughnessMap,z=me&&!!M.iridescenceMap,I=me&&!!M.iridescenceThicknessMap,ue=Ze&&!!M.sheenColorMap,j=Ze&&!!M.sheenRoughnessMap,G=!!M.specularMap,ce=!!M.specularColorMap,Be=!!M.specularIntensityMap,N=je&&!!M.transmissionMap,ae=je&&!!M.thicknessMap,xe=!!M.gradientMap,Te=!!M.alphaMap,De=M.alphaTest>0,Ie=!!M.alphaHash,$e=!!M.extensions,le=Ki;M.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(le=n.toneMapping);let ht=de?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ke={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:at,fragmentShader:oe,defines:M.defines,customVertexShaderID:Pe,customFragmentShaderID:Oe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:ve,instancingColor:ve&&D.instanceColor!==null,instancingMorph:ve&&D.morphTexture!==null,outputColorSpace:Qe===null?n.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:rt,envMap:yt,envMapMode:yt&&H.mapping,envMapPMREM:de,envMapMaxLod:de?ht.length-1:null,envMapSize:de?ht[0].width:null,aoMap:Ce,lightMap:Re,bumpMap:ze,normalMap:ke,displacementMap:Y,emissiveMap:he,normalMapObjectSpace:ke&&M.normalMapType===Od,normalMapTangentSpace:ke&&M.normalMapType===Kl,packedNormalMap:ke&&M.normalMapType===Kl&&vx(M.normalMap.format),metalnessMap:ye,roughnessMap:Je,anisotropy:it,anisotropyMap:Ve,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Nt,diffuseRoughnessMap:Ee,dispersion:dt,retroreflection:Tt,iridescence:me,iridescenceMap:z,iridescenceThicknessMap:I,sheen:Ze,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:G,specularColorMap:ce,specularIntensityMap:Be,transmission:je,transmissionMap:N,thicknessMap:ae,gradientMap:xe,opaque:M.transparent===!1&&M.blending===Ca&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:Ie,combine:M.combine,mapUv:Ge&&p(M.map.channel),aoMapUv:Ce&&p(M.aoMap.channel),lightMapUv:Re&&p(M.lightMap.channel),bumpMapUv:ze&&p(M.bumpMap.channel),normalMapUv:ke&&p(M.normalMap.channel),displacementMapUv:Y&&p(M.displacementMap.channel),emissiveMapUv:he&&p(M.emissiveMap.channel),metalnessMapUv:ye&&p(M.metalnessMap.channel),roughnessMapUv:Je&&p(M.roughnessMap.channel),anisotropyMapUv:Ve&&p(M.anisotropyMap.channel),clearcoatMapUv:C&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:I&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(M.sheenRoughnessMap.channel),specularMapUv:G&&p(M.specularMap.channel),specularColorMapUv:ce&&p(M.specularColorMap.channel),specularIntensityMapUv:Be&&p(M.specularIntensityMap.channel),transmissionMapUv:N&&p(M.transmissionMap.channel),thicknessMapUv:ae&&p(M.thicknessMap.channel),alphaMapUv:Te&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ke||it),vertexNormals:!!V.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Ge||Te),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&ke===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===Gt,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===Gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ft,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$e&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&M.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function x(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)w.push(k),w.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(g(w,M),b(w,M)),w.push(M.customProgramCacheKey),w.join()}function g(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function b(M,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let w=f[M.type],k;if(w){let P=Yi[w];k=tf.clone(P.uniforms)}else k=M.uniforms;return k}function T(M,w){let k=l.get(w);return k!==void 0?++k.usedTimes:(k=new yx(n,w,M,a),u.push(k),l.set(w,k)),k}function v(M){if(--M.usedTimes===0){let w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),l.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function E(){o.dispose()}return{getParameters:h,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:S,programs:u,dispose:E}}function Sx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Tx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){let n=[],e=0,t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,h,x,g,b){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:h,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:b},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=h,y.materialVariant=r(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=b),e++,y}function c(f,p,h,x,g,b,y){y.reversedDepth===!0&&(g=-g);let T=o(f,p,h,x,g,b);h.transmission>0?i.push(T):h.transparent===!0?a.push(T):t.push(T)}function u(f,p,h,x,g,b){let y=o(f,p,h,x,g,b);h.transmission>0?i.unshift(y):h.transparent===!0?a.unshift(y):t.unshift(y)}function l(f,p){t.length>1&&t.sort(f||Tx),i.length>1&&i.sort(p||vf),a.length>1&&a.sort(p||vf)}function m(){for(let f=e,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:u,finish:m,sort:l}}function wx(){let n=new WeakMap;function e(i,a){let s=n.get(i),r;return s===void 0?(r=new Ef,n.set(i,[r])):a>=s.length?(r=new Ef,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new pt};break;case"SpotLight":t={position:new B,direction:new B,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Rx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Px=0;function kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cx(n){let e=new Ax,t=Rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new B,s=new zt,r=new zt;function o(u){let l=0,m=0,f=0,p=0,h=0,x=0,g=0,b=0,y=0,T=0,v=0,S=0,E=0,M=0,w=0,k=0;u.sort(kx);for(let D=0,O=u.length;D<O;D++){let L=u[D],V=L.color,K=L.intensity,F=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===La?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=V.r*K,m+=V.g*K,f+=V.b*K;else if(L.isSunLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,re=t.get(L);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[h]=re,i.sunShadowMap[h]=H;let Me=q.getViewportCount();for(let Le=0;Le<Me;Le++)i.sunShadowMatrix[x+Le]=q.getMatrix(Le),i.sunShadowCascade[x+Le]=q._cascadeData[Le];x+=Me,h++}i.sun[p]=ee,p++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,re=t.get(L);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=L.shadow.matrix,S++}i.directional[g]=ee,g++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(V).multiplyScalar(K),ee.distance=F,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,i.spot[y]=ee;let q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,q.updateMatrices(L),L.castShadow&&k++),i.spotLightMatrix[y]=q.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.spotShadow[y]=re,i.spotShadowMap[y]=H,M++}y++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(V).multiplyScalar(K),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=ee,T++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let q=L.shadow,re=t.get(L);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,re.shadowCameraNear=q.camera.near,re.shadowCameraFar=q.camera.far,i.pointShadow[b]=re,i.pointShadowMap[b]=H,i.pointShadowMatrix[b]=L.shadow.matrix,E++}i.point[b]=ee,b++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(K),ee.groundColor.copy(L.groundColor).multiplyScalar(K),i.hemi[v]=ee,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=m,i.ambient[2]=f;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==b||P.spotLength!==y||P.rectAreaLength!==T||P.hemiLength!==v||P.numSunShadows!==h||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==M||P.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=g,i.spot.length=y,i.rectArea.length=T,i.point.length=b,i.hemi.length=v,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-k,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=k,P.sunLength=p,P.directionalLength=g,P.pointLength=b,P.spotLength=y,P.rectAreaLength=T,P.hemiLength=v,P.numSunShadows=h,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=M,P.numSpotMaps=w,i.version=Px++)}function c(u,l){let m=0,f=0,p=0,h=0,x=0,g=0,b=l.matrixWorldInverse;for(let y=0,T=u.length;y<T;y++){let v=u[y];if(v.isSunLight){let S=i.sun[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(b),m++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(b),f++}else if(v.isSpotLight){let S=i.spot[h];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(b),S.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(b),h++}else if(v.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(b),r.identity(),s.copy(v.matrixWorld),s.premultiply(b),r.extractRotation(s),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(b),p++}else if(v.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(b),g++}}}return{setup:o,setupView:c,state:i}}function Sf(n){let e=new Cx(n),t=[],i=[],a=[];function s(m){l.camera=m,t.length=0,i.length=0,a.length=0}function r(m){m.isLightProbeGrid?a.push(m):t.push(m)}function o(m){i.push(m)}function c(){e.setup(t),a.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function u(m){e.setupView(t,m)}let l={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:c,setupLightsView:u,pushLight:r,pushShadow:o}}function Ix(n){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new Sf(n),e.set(a,[o])):s>=r.length?(o=new Sf(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`,Nx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ux=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Tf=new zt,wo=new B,Wu=new B;function Fx(n,e,t){let i=new wa,a=new be,s=new be,r=new Kt,o=new Yc,c=new Jc,u={},l=t.maxTextureSize,m={[ka]:kn,[kn]:ka,[Ft]:Ft},f=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new rn;h.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(h,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let b=this.type;this.render=function(E,M,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===md&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let k=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(as),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=b!==this.type;L&&M.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=E.length;V<K;V++){let F=E[V],H=F.shadow;if(H===void 0){gt("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let ee=H.getFrameExtents();a.multiply(ee),s.copy(H.mapSize),(a.x>l||a.y>l)&&(a.x>l&&(s.x=Math.floor(l/ee.x),a.x=s.x*ee.x,H.mapSize.x=s.x),a.y>l&&(s.y=Math.floor(l/ee.y),a.y=s.y*ee.y,H.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===sr){if(F.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ai(a.x,a.y,{format:La,type:Pi,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new da(a.x,a.y,Vn),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=Bi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln}else F.isPointLight?(H.map=new Ro(a.x),H.map.depthTexture=new Yr(a.x,Ri)):(H.map=new ai(a.x,a.y),H.map.depthTexture=new da(a.x,a.y,Ri)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=Bi,this.type===is?(H.map.depthTexture.compareFunction=q?Cu:ku,H.map.depthTexture.minFilter=Hn,H.map.depthTexture.magFilter=Hn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let re=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,w);let Me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Le=0;Le<re;Le++){let at=H.getCamera(Le);if(F.isPointLight){let oe=H.camera,Pe=H.matrix,Oe=F.distance||oe.far;Oe!==oe.far&&(oe.far=Oe,oe.updateProjectionMatrix()),wo.setFromMatrixPosition(F.matrixWorld),oe.position.copy(wo),Wu.copy(oe.position),Wu.add(Nx[Le]),oe.up.copy(Ux[Le]),oe.lookAt(Wu),oe.updateMatrixWorld(),Pe.makeTranslation(-wo.x,-wo.y,-wo.z),Tf.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Tf,oe.coordinateSystem,oe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(H.map),n.clear());let oe=H.getViewport(Le);r.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),O.viewport(r)}i=H.getFrustum(Le),v(M,w,at,F,Me,this.type)}H.isPointLightShadow!==!0&&this.type===sr&&y(H,w),H.needsUpdate=!1}b=this.type,g.needsUpdate=!1,n.setRenderTarget(k,P,D)};function y(E,M){let w=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ai(a.x,a.y,{format:La,type:Pi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,w,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,w,p,x,null)}function T(E,M,w,k){let P=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?c:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=P.uuid,L=M.uuid,V=u[O];V===void 0&&(V={},u[O]=V);let K=V[L];K===void 0&&(K=P.clone(),V[L]=K,M.addEventListener("dispose",S)),P=K}if(P.visible=M.visible,P.wireframe=M.wireframe,k===sr?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:m[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=w}return P}function v(E,M,w,k,P,D){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===sr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let V=e.update(E),K=E.material;if(Array.isArray(K)){let F=V.groups;for(let H=0,ee=F.length;H<ee;H++){let q=F[H],re=K[q.materialIndex];if(re&&re.visible){let Me=T(E,re,k,D);E.onBeforeShadow(n,E,M,w,V,Me,q),n.renderBufferDirect(w,null,V,Me,E,q),E.onAfterShadow(n,E,M,w,V,Me,q)}}}else if(K.visible){let F=T(E,K,k,D);E.onBeforeShadow(n,E,M,w,V,F,null),n.renderBufferDirect(w,null,V,F,E,null),E.onAfterShadow(n,E,M,w,V,F,null)}}let L=E.children;for(let V=0,K=L.length;V<K;V++)v(L[V],M,w,k,P,D)}function S(E){E.target.removeEventListener("dispose",S);for(let w in u){let k=u[w],P=E.target.uuid;P in k&&(k[P].dispose(),delete k[P])}}}function Ox(n,e){function t(){let N=!1,ae=new Kt,xe=null,Te=new Kt(0,0,0,0);return{setMask:function(De){xe!==De&&!N&&(n.colorMask(De,De,De,De),xe=De)},setLocked:function(De){N=De},setClear:function(De,Ie,$e,le,ht){ht===!0&&(De*=le,Ie*=le,$e*=le),ae.set(De,Ie,$e,le),Te.equals(ae)===!1&&(n.clearColor(De,Ie,$e,le),Te.copy(ae))},reset:function(){N=!1,xe=null,Te.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,xe=null,Te=null,De=null;return{setReversed:function(Ie){if(ae!==Ie){let $e=e.get("EXT_clip_control");Ie?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ae=Ie;let le=De;De=null,this.setClear(le)}},getReversed:function(){return ae},setTest:function(Ie){Ie?Z(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Ie){xe!==Ie&&!N&&(n.depthMask(Ie),xe=Ie)},setFunc:function(Ie){if(ae&&(Ie=jd[Ie]),Te!==Ie){switch(Ie){case wc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case kc:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Ie}},setLocked:function(Ie){N=Ie},setClear:function(Ie){De!==Ie&&(De=Ie,ae&&(Ie=1-Ie),n.clearDepth(Ie))},reset:function(){N=!1,xe=null,Te=null,De=null,ae=!1}}}function a(){let N=!1,ae=null,xe=null,Te=null,De=null,Ie=null,$e=null,le=null,ht=null;return{setTest:function(Ke){N||(Ke?Z(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Ke){ae!==Ke&&!N&&(n.stencilMask(Ke),ae=Ke)},setFunc:function(Ke,ge,Ne){(xe!==Ke||Te!==ge||De!==Ne)&&(n.stencilFunc(Ke,ge,Ne),xe=Ke,Te=ge,De=Ne)},setOp:function(Ke,ge,Ne){(Ie!==Ke||$e!==ge||le!==Ne)&&(n.stencilOp(Ke,ge,Ne),Ie=Ke,$e=ge,le=Ne)},setLocked:function(Ke){N=Ke},setClear:function(Ke){ht!==Ke&&(n.clearStencil(Ke),ht=Ke)},reset:function(){N=!1,ae=null,xe=null,Te=null,De=null,Ie=null,$e=null,le=null,ht=null}}}let s=new t,r=new i,o=new a,c={},u=new WeakMap,l={},m={},f={},p=new WeakMap,h=[],x=null,g=!1,b=null,y=null,T=null,v=null,S=null,E=null,M=null,w=new pt(0,0,0),k=0,P=!1,D=null,O=null,L=null,V=null,K=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ee>=2);let re=null,Me={},Le=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),oe=new Kt().fromArray(Le),Pe=new Kt().fromArray(at);function Oe(N,ae,xe,Te){let De=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(N,Ie),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<xe;$e++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ae+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ie}let Qe={};Qe[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Qe[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qe[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),r.setFunc(Hs),ke(!1),Y(uu),Z(n.CULL_FACE),Re(as);function Z(N){l[N]!==!0&&(n.enable(N),l[N]=!0)}function ve(N){l[N]!==!1&&(n.disable(N),l[N]=!1)}function Xe(N,ae){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ae&&f[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),f[n.DRAW_FRAMEBUFFER]=ae,f[n.READ_FRAMEBUFFER]=ae,!0):f[N]===ae?!1:(n.bindFramebuffer(N,ae),f[N]=ae,!0)}function Ge(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function rt(N,ae){let xe=h,Te=!1;if(N){xe=p.get(ae),xe===void 0&&(xe=[],p.set(ae,xe));let De=N.textures;if(xe.length!==De.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,$e=De.length;Ie<$e;Ie++)xe[Ie]=n.COLOR_ATTACHMENT0+Ie;xe.length=De.length,Te=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(xe)}function yt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let de={[ss]:n.FUNC_ADD,[bd]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};de[_d]=n.MIN,de[yd]=n.MAX;let Ce={[Md]:n.ZERO,[vd]:n.ONE,[Ed]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[Pd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Td]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[Rd]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[kd]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Id]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(N,ae,xe,Te,De,Ie,$e,le,ht,Ke){if(N===as){g===!0&&(ve(n.BLEND),g=!1);return}if(g===!1&&(Z(n.BLEND),g=!0),N!==gd){if(N!==b||Ke!==P){if((y!==ss||S!==ss)&&(n.blendEquation(n.FUNC_ADD),y=ss,S=ss),Ke)switch(N){case Ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.ONE,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hu:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",N);break}T=null,v=null,E=null,M=null,w.set(0,0,0),k=0,b=N,P=Ke}return}De=De||ae,Ie=Ie||xe,$e=$e||Te,(ae!==y||De!==S)&&(n.blendEquationSeparate(de[ae],de[De]),y=ae,S=De),(xe!==T||Te!==v||Ie!==E||$e!==M)&&(n.blendFuncSeparate(Ce[xe],Ce[Te],Ce[Ie],Ce[$e]),T=xe,v=Te,E=Ie,M=$e),(le.equals(w)===!1||ht!==k)&&(n.blendColor(le.r,le.g,le.b,ht),w.copy(le),k=ht),b=N,P=!1}function ze(N,ae){N.side===Ft?ve(n.CULL_FACE):Z(n.CULL_FACE);let xe=N.side===kn;ae&&(xe=!xe),ke(xe),N.blending===Ca&&N.transparent===!1?Re(as):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);let Te=N.stencilWrite;o.setTest(Te),Te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Y(N){N!==fd?(Z(n.CULL_FACE),N!==O&&(N===uu?n.cullFace(n.BACK):N===pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),O=N}function he(N){N!==L&&(H&&n.lineWidth(N),L=N)}function ye(N,ae,xe){N?(Z(n.POLYGON_OFFSET_FILL),(V!==ae||K!==xe)&&(V=ae,K=xe,r.getReversed()&&(ae=-ae,xe=-xe),n.polygonOffset(ae,xe))):ve(n.POLYGON_OFFSET_FILL)}function Je(N){N?Z(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function it(N){N===void 0&&(N=n.TEXTURE0+F-1),re!==N&&(n.activeTexture(N),re=N)}function W(N,ae,xe){xe===void 0&&(re===null?xe=n.TEXTURE0+F-1:xe=re);let Te=Me[xe];Te===void 0&&(Te={type:void 0,texture:void 0},Me[xe]=Te),(Te.type!==N||Te.texture!==ae)&&(re!==xe&&(n.activeTexture(xe),re=xe),n.bindTexture(N,ae||Qe[N]),Te.type=N,Te.texture=ae)}function Nt(){let N=Me[re];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function me(){try{n.texSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function A(){try{n.texStorage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function $(){try{n.texImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Ee(){try{n.texImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function z(N){return m[N]!==void 0?m[N]:n.getParameter(N)}function I(N,ae){m[N]!==ae&&(n.pixelStorei(N,ae),m[N]=ae)}function ue(N){oe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),oe.copy(N))}function j(N){Pe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Pe.copy(N))}function G(N,ae){let xe=u.get(ae);xe===void 0&&(xe=new WeakMap,u.set(ae,xe));let Te=xe.get(N);Te===void 0&&(Te=n.getUniformBlockIndex(ae,N.name),n.uniformBlockBinding(ae,Te,Te),xe.set(N,Te))}function ce(N,ae,xe){let De=u.get(ae).get(N);c[De]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,De,xe),c[De]=xe)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},m={},re=null,Me={},f={},c={},p=new WeakMap,h=[],x=null,g=!1,b=null,y=null,T=null,v=null,S=null,E=null,M=null,w=new pt(0,0,0),k=0,P=!1,D=null,O=null,L=null,V=null,K=null,oe.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Z,disable:ve,bindFramebuffer:Xe,getBoundFramebuffer:Ge,drawBuffers:rt,useProgram:yt,setBlending:Re,setMaterial:ze,setFlipSided:ke,setCullFace:Y,setLineWidth:he,setPolygonOffset:ye,setScissorTest:Je,activeTexture:it,bindTexture:W,unbindTexture:Nt,compressedTexImage2D:dt,compressedTexImage3D:Tt,texImage2D:$,texImage3D:Ee,pixelStorei:I,getParameter:z,updateUBOMapping:G,uniformBlockBinding:ce,texStorage2D:C,texStorage3D:A,texSubImage2D:me,texSubImage3D:Ze,compressedTexSubImage2D:je,compressedTexSubImage3D:Ve,scissor:ue,viewport:j,reset:Be}}function Bx(n,e,t,i,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new be,l=new WeakMap,m=new Set,f,p=new WeakMap,h=new Set,x=new FinalizationRegistry(C=>h.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,A){return g?new OffscreenCanvas(C,A):Fr("canvas")}function y(C,A,$){let Ee=1,z=Ve(C);if((z.width>$||z.height>$)&&(Ee=$/Math.max(z.width,z.height)),Ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let I=Math.floor(Ee*z.width),ue=Math.floor(Ee*z.height);f===void 0&&(f=b(I,ue));let j=A?b(I,ue):f;return j.width=I,j.height=ue,j.getContext("2d").drawImage(C,0,0,I,ue),gt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+I+"x"+ue+")."),j}else return"data"in C&&gt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),C;return C}function T(C){return C.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,A,$,Ee,z,I=!1){if(C!==null){if(n[C]!==void 0)return n[C];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;Ee&&(ue=e.get("EXT_texture_norm16"),ue||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===n.RED&&($===n.FLOAT&&(j=n.R32F),$===n.HALF_FLOAT&&(j=n.R16F),$===n.UNSIGNED_BYTE&&(j=n.R8),$===n.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),$===n.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),A===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.R8UI),$===n.UNSIGNED_SHORT&&(j=n.R16UI),$===n.UNSIGNED_INT&&(j=n.R32UI),$===n.BYTE&&(j=n.R8I),$===n.SHORT&&(j=n.R16I),$===n.INT&&(j=n.R32I)),A===n.RG&&($===n.FLOAT&&(j=n.RG32F),$===n.HALF_FLOAT&&(j=n.RG16F),$===n.UNSIGNED_BYTE&&(j=n.RG8),$===n.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),$===n.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),A===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RG8UI),$===n.UNSIGNED_SHORT&&(j=n.RG16UI),$===n.UNSIGNED_INT&&(j=n.RG32UI),$===n.BYTE&&(j=n.RG8I),$===n.SHORT&&(j=n.RG16I),$===n.INT&&(j=n.RG32I)),A===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RGB8UI),$===n.UNSIGNED_SHORT&&(j=n.RGB16UI),$===n.UNSIGNED_INT&&(j=n.RGB32UI),$===n.BYTE&&(j=n.RGB8I),$===n.SHORT&&(j=n.RGB16I),$===n.INT&&(j=n.RGB32I)),A===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),$===n.UNSIGNED_INT&&(j=n.RGBA32UI),$===n.BYTE&&(j=n.RGBA8I),$===n.SHORT&&(j=n.RGBA16I),$===n.INT&&(j=n.RGBA32I)),A===n.RGB&&($===n.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),$===n.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),A===n.RGBA){let G=I?Ur:Ct.getTransfer(z);$===n.FLOAT&&(j=n.RGBA32F),$===n.HALF_FLOAT&&(j=n.RGBA16F),$===n.UNSIGNED_BYTE&&(j=G===Gt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),$===n.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(C,A){let $;return C?A===null||A===Ri||A===os?$=n.DEPTH24_STENCIL8:A===Vn?$=n.DEPTH32F_STENCIL8:A===rr&&($=n.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ri||A===os?$=n.DEPTH_COMPONENT24:A===Vn?$=n.DEPTH_COMPONENT32F:A===rr&&($=n.DEPTH_COMPONENT16),$}function w(C,A){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Hn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function k(C){let A=new WeakRef(C);i.get(C).__ref=A,h.add(A),x.register(C,A,A)}function P(C){let A=i.get(C).__ref;A!==void 0&&(h.delete(A),x.unregister(A))}function D(C){L(C.target)}function O(C){V(C.target)}function L(C){C.removeEventListener("dispose",D),P(C),F(C),C.isVideoTexture&&l.delete(C),C.isHTMLTexture&&m.delete(C)}function V(C){C.removeEventListener("dispose",O),P(C),ee(C)}function K(){for(let C of h){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):L(A))}h.clear(),m.clear()}function F(C){let A=i.get(C);if(A.__webglInit===void 0)return;let $=C.source,Ee=p.get($);if(Ee){let z=Ee[A.__cacheKey];z.usedTimes--,z.usedTimes===0&&H(C),Object.keys(Ee).length===0&&p.delete($)}i.remove(C)}function H(C){let A=i.get(C);n.deleteTexture(A.__webglTexture);let $=C.source,Ee=p.get($);delete Ee[A.__cacheKey],r.memory.textures--}function ee(C){let A=i.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&L($),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(A.__webglFramebuffer[z]))for(let I=0;I<A.__webglFramebuffer[z].length;I++)n.deleteFramebuffer(A.__webglFramebuffer[z][I]);else n.deleteFramebuffer(A.__webglFramebuffer[z]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[z])}else{if(Array.isArray(A.__webglFramebuffer))for(let z=0;z<A.__webglFramebuffer.length;z++)n.deleteFramebuffer(A.__webglFramebuffer[z]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let z=0;z<A.__webglColorRenderbuffer.length;z++)A.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[z]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ee=C.textures;for(let z=0,I=Ee.length;z<I;z++){let ue=i.get(Ee[z]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),r.memory.textures--),i.remove(Ee[z])}i.remove(C)}let q=0;function re(){q=0}function Me(){return q}function Le(C){q=C}function at(){let C=q;return C>=a.maxTextures&&gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),q+=1,C}function oe(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function Pe(C,A){let $=i.get(C);if(C.isVideoTexture&&Ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let Ee=C.image;if(Ee===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re($,C,A);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+A)}function Oe(C,A){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Re($,C,A);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+A)}function Qe(C,A){let $=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Re($,C,A);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+A)}function Z(C,A){let $=i.get(C);if(C.version>0&&$.__version!==C.version){ze($,C,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+A)}let ve={[Gs]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},Xe={[ln]:n.NEAREST,[cl]:n.NEAREST_MIPMAP_NEAREST,[Eu]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Ud]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Ge={[Hd]:n.NEVER,[Iu]:n.ALWAYS,[Gd]:n.LESS,[ku]:n.LEQUAL,[zd]:n.EQUAL,[Cu]:n.GEQUAL,[Vd]:n.GREATER,[Wd]:n.NOTEQUAL};function rt(C,A){let $=A.magFilter,Ee=A.minFilter;if(A.type===Vn&&A.format!==Bi&&A.format!==qi&&e.has("OES_texture_float_linear")===!1&&(($!==ln||Ee!==ln&&Ee!==cl)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=ln,Ee=Ee!==ln&&Ee!==Hn&&A.mipmaps.length>0?cl:ln),n.texParameteri(C,n.TEXTURE_WRAP_S,ve[A.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ve[A.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ve[A.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Xe[$]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Xe[Ee]),A.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ln||A.minFilter!==Eu&&A.minFilter!==rs||A.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function yt(C,A){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",D),k(A));let Ee=A.source,z=p.get(Ee);z===void 0&&(z={},p.set(Ee,z));let I=oe(A);if(I!==C.__cacheKey){z[I]===void 0&&(z[I]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,$=!0),z[I].usedTimes++;let ue=z[C.__cacheKey];ue!==void 0&&(z[C.__cacheKey].usedTimes--,ue.usedTimes===0&&H(A)),C.__cacheKey=I,C.__webglTexture=z[I].texture}return $}function de(C,A,$){return Math.floor(Math.floor(C/$)/A)}function Ce(C,A,$,Ee){let I=C.updateRanges;if(I.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,$,Ee,A.data);else{I.sort((Be,N)=>Be.start-N.start);let ue=0;for(let Be=1;Be<I.length;Be++){let N=I[ue],ae=I[Be],xe=N.start+N.count,Te=de(ae.start,A.width,4),De=de(N.start,A.width,4);ae.start<=xe+1&&Te===De&&de(ae.start+ae.count-1,A.width,4)===Te?N.count=Math.max(N.count,ae.start+ae.count-N.start):(++ue,I[ue]=ae)}I.length=ue+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),G=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Be=0,N=I.length;Be<N;Be++){let ae=I[Be],xe=Math.floor(ae.start/4),Te=Math.ceil(ae.count/4),De=xe%A.width,Ie=Math.floor(xe/A.width),$e=Te,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,De),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,De,Ie,$e,le,$,Ee,A.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Re(C,A,$){let Ee=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ee=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ee=n.TEXTURE_3D);let z=yt(C,A),I=A.source;t.bindTexture(Ee,C.__webglTexture,n.TEXTURE0+$);let ue=i.get(I);if(I.version!==ue.__version||z===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let le=Ct.getPrimaries(Ct.workingColorSpace),ht=A.colorSpace===pa?null:Ct.getPrimaries(A.colorSpace),Ke=A.colorSpace===pa||le===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let G=y(A.image,!1,a.maxTextureSize);G=je(A,G);let ce=s.convert(A.format,A.colorSpace),Be=s.convert(A.type),N=E(A.internalFormat,ce,Be,A.normalized,A.colorSpace,A.isVideoTexture);rt(Ee,A);let ae,xe=A.mipmaps,Te=A.isVideoTexture!==!0,De=ue.__version===void 0||z===!0,Ie=I.dataReady,$e=w(A,G);if(A.isDepthTexture)N=M(A.format===qi,A.type),De&&(Te?t.texStorage2D(n.TEXTURE_2D,1,N,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,N,G.width,G.height,0,ce,Be,null));else if(A.isDataTexture)if(xe.length>0){Te&&De&&t.texStorage2D(n.TEXTURE_2D,$e,N,xe[0].width,xe[0].height);for(let le=0,ht=xe.length;le<ht;le++)ae=xe[le],Te?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ae.width,ae.height,ce,Be,ae.data):t.texImage2D(n.TEXTURE_2D,le,N,ae.width,ae.height,0,ce,Be,ae.data);A.generateMipmaps=!1}else Te?(De&&t.texStorage2D(n.TEXTURE_2D,$e,N,G.width,G.height),Ie&&Ce(A,G,ce,Be)):t.texImage2D(n.TEXTURE_2D,0,N,G.width,G.height,0,ce,Be,G.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,N,xe[0].width,xe[0].height,G.depth);for(let le=0,ht=xe.length;le<ht;le++)if(ae=xe[le],A.format!==ki)if(ce!==null)if(Te){if(Ie)if(A.layerUpdates.size>0){let Ke=zu(ae.width,ae.height,A.format,A.type);for(let ge of A.layerUpdates){let Ne=ae.data.subarray(ge*Ke/ae.data.BYTES_PER_ELEMENT,(ge+1)*Ke/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,ge,ae.width,ae.height,1,ce,Ne)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ae.width,ae.height,G.depth,ce,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,N,ae.width,ae.height,G.depth,0,ae.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ae.width,ae.height,G.depth,ce,Be,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,N,ae.width,ae.height,G.depth,0,ce,Be,ae.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(n.TEXTURE_2D,$e,N,xe[0].width,xe[0].height);for(let le=0,ht=xe.length;le<ht;le++)ae=xe[le],A.format!==ki?ce!==null?Te?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,le,N,ae.width,ae.height,0,ae.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ae.width,ae.height,ce,Be,ae.data):t.texImage2D(n.TEXTURE_2D,le,N,ae.width,ae.height,0,ce,Be,ae.data)}else if(A.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,N,G.width,G.height,G.depth),Ie)if(A.layerUpdates.size>0){let le=zu(G.width,G.height,A.format,A.type);for(let ht of A.layerUpdates){let Ke=G.data.subarray(ht*le/G.data.BYTES_PER_ELEMENT,(ht+1)*le/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,G.width,G.height,1,ce,Be,Ke)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,ce,Be,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,G.width,G.height,G.depth,0,ce,Be,G.data);else if(A.isData3DTexture)Te?(De&&t.texStorage3D(n.TEXTURE_3D,$e,N,G.width,G.height,G.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,ce,Be,G.data)):t.texImage3D(n.TEXTURE_3D,0,N,G.width,G.height,G.depth,0,ce,Be,G.data);else if(A.isFramebufferTexture){if(De)if(Te)t.texStorage2D(n.TEXTURE_2D,$e,N,G.width,G.height);else{let le=G.width,ht=G.height;for(let Ke=0;Ke<$e;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,N,le,ht,0,ce,Be,null),le>>=1,ht>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==le){le.appendChild(G),m.add(A),le.onpaint=Ne=>{let lt=Ne.changedElements;for(let Ut of m)lt.includes(Ut.image)&&(Ut.needsUpdate=!0)},le.requestPaint();return}let ht;try{ht=le.getElementImageDefaultSize(G)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;le.requestPaint();return}let Ke=Math.ceil(ht.width),ge=Math.ceil(ht.height);if(Ke===0||ge===0)return;(De||C.__width!==Ke||C.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ke,C.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,G,{width:Ke,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Te&&De){let le=Ve(xe[0]);t.texStorage2D(n.TEXTURE_2D,$e,N,le.width,le.height)}for(let le=0,ht=xe.length;le<ht;le++)ae=xe[le],Te?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ce,Be,ae):t.texImage2D(n.TEXTURE_2D,le,N,ce,Be,ae);A.generateMipmaps=!1}else if(Te){if(De){let le=Ve(G);t.texStorage2D(n.TEXTURE_2D,$e,N,le.width,le.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Be,G)}else t.texImage2D(n.TEXTURE_2D,0,N,ce,Be,G);T(A)&&A.mipmapsAutoUpdate===!0&&v(Ee),ue.__version=I.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ze(C,A,$){if(A.image.length!==6)return;let Ee=yt(C,A),z=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+$);let I=i.get(z);if(z.version!==I.__version||Ee===!0){t.activeTexture(n.TEXTURE0+$);let ue=Ct.getPrimaries(Ct.workingColorSpace),j=A.colorSpace===pa?null:Ct.getPrimaries(A.colorSpace),G=A.colorSpace===pa||ue===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let ce=A.isCompressedTexture||A.image[0].isCompressedTexture,Be=A.image[0]&&A.image[0].isDataTexture,N=[];for(let ge=0;ge<6;ge++)!ce&&!Be?N[ge]=y(A.image[ge],!0,a.maxCubemapSize):N[ge]=Be?A.image[ge].image:A.image[ge],N[ge]=je(A,N[ge]);let ae=N[0],xe=s.convert(A.format,A.colorSpace),Te=s.convert(A.type),De=E(A.internalFormat,xe,Te,A.normalized,A.colorSpace),Ie=A.isVideoTexture!==!0,$e=I.__version===void 0||Ee===!0,le=z.dataReady,ht=w(A,ae);rt(n.TEXTURE_CUBE_MAP,A);let Ke;if(A.isDepthTexture){if(De=M(A.format===qi,A.type),$e)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,De,ae.width,ae.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,De,ae.width,ae.height,0,xe,Te,null)}else if(ce){Ie&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,De,ae.width,ae.height);for(let ge=0;ge<6;ge++){Ke=N[ge].mipmaps;for(let Ne=0;Ne<Ke.length;Ne++){let lt=Ke[Ne];A.format!==ki?xe!==null?Ie?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,lt.width,lt.height,xe,lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,De,lt.width,lt.height,0,lt.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,lt.width,lt.height,xe,Te,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,De,lt.width,lt.height,0,xe,Te,lt.data)}}}else{if(Ke=A.mipmaps,Ie&&$e){Ke.length>0&&ht++;let ge=Ve(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,De,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Be){Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,N[ge].width,N[ge].height,xe,Te,N[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,De,N[ge].width,N[ge].height,0,xe,Te,N[ge].data);for(let Ne=0;Ne<Ke.length;Ne++){let Ut=Ke[Ne].image[ge].image;Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,Ut.width,Ut.height,xe,Te,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,De,Ut.width,Ut.height,0,xe,Te,Ut.data)}}else{Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,xe,Te,N[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,De,xe,Te,N[ge]);for(let Ne=0;Ne<Ke.length;Ne++){let lt=Ke[Ne];Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,xe,Te,lt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,De,xe,Te,lt.image[ge])}}}T(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),I.__version=z.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ke(C,A,$,Ee,z,I){let ue=s.convert($.format,$.colorSpace),j=s.convert($.type),G=E($.internalFormat,ue,j,$.normalized,$.colorSpace),ce=i.get(A),Be=i.get($);if(Be.__renderTarget=A,!ce.__hasExternalTextures){let N=Math.max(1,A.width>>I),ae=Math.max(1,A.height>>I);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,I,G,N,ae,A.depth,0,ue,j,null):t.texImage2D(z,I,G,N,ae,0,ue,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,z,Be.__webglTexture,0,Tt(A)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ee,z,Be.__webglTexture,I),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(C,A,$){if(n.bindRenderbuffer(n.RENDERBUFFER,C),A.depthBuffer){let Ee=A.depthTexture,z=Ee&&Ee.isDepthTexture?Ee.type:null,I=M(A.stencilBuffer,z),ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(A),I,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(A),I,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,I,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,C)}else{let Ee=A.textures;for(let z=0;z<Ee.length;z++){let I=Ee[z],ue=s.convert(I.format,I.colorSpace),j=s.convert(I.type),G=E(I.internalFormat,ue,j,I.normalized,I.colorSpace);me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(A),G,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(A),G,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,G,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(C,A,$){let Ee=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(A.depthTexture);z.__renderTarget=A;let I=Ee?A.depthTexture.image[0]:A.depthTexture.image;(!z.__webglTexture||I.width!==A.width||I.height!==A.height)&&(I.width=A.width,I.height=A.height,A.depthTexture.needsUpdate=!0),Ee?Z(A.depthTexture,0):Pe(A.depthTexture,0);let ue=z.__webglTexture,j=Tt(A),G=Ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,ce=A.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Bi)me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,G,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,G,ue,0);else if(A.depthTexture.format===qi)me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,G,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,G,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(C){let A=i.get(C),$=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let Ee=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ee){let z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ee.removeEventListener("dispose",z)};Ee.addEventListener("dispose",z),A.__depthDisposeCallback=z}A.__boundDepthTexture=Ee}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let Ee=0;Ee<6;Ee++)he(A.__webglFramebuffer[Ee],C,Ee);else C.texture.mipmaps.length>0?he(A.__webglFramebuffer[0],C,0):he(A.__webglFramebuffer,C,0);else if($){A.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Ee]),A.__webglDepthbuffer[Ee]===void 0)A.__webglDepthbuffer[Ee]=n.createRenderbuffer(),Y(A.__webglDepthbuffer[Ee],C,!1);else{let z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer[Ee];n.bindRenderbuffer(n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,I)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Y(A.__webglDepthbuffer,C,!1);else{let z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,I),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,I)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(C,A,$){let Ee=i.get(C);A!==void 0&&ke(Ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ye(C)}function it(C){let A=C.texture,$=i.get(C),Ee=i.get(A);C.addEventListener("dispose",O),k(C);let z=C.textures,I=C.isWebGLCubeRenderTarget===!0,ue=z.length>1;if(ue||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture()),Ee.__version=A.version,r.memory.textures++),I){$.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){$.__webglFramebuffer[j]=[];for(let G=0;G<A.mipmaps.length;G++)$.__webglFramebuffer[j][G]=n.createFramebuffer()}else $.__webglFramebuffer[j]=n.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)$.__webglFramebuffer[j]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ue)for(let j=0,G=z.length;j<G;j++){let ce=i.get(z[j]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&me(C)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let j=0;j<z.length;j++){let G=z[j];$.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[j]);let ce=s.convert(G.format,G.colorSpace),Be=s.convert(G.type),N=E(G.internalFormat,ce,Be,G.normalized,G.colorSpace,C.isXRRenderTarget===!0),ae=Tt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,$.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Y($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(I){t.bindTexture(n.TEXTURE_CUBE_MAP,Ee.__webglTexture),rt(n.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ke($.__webglFramebuffer[j][G],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,G);else ke($.__webglFramebuffer[j],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,G=z.length;j<G;j++){let ce=z[j],Be=i.get(ce),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Be.__webglTexture),rt(N,ce),ke($.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+j,N,0),T(ce)&&v(N)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,Ee.__webglTexture),rt(j,A),A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ke($.__webglFramebuffer[G],C,A,n.COLOR_ATTACHMENT0,j,G);else ke($.__webglFramebuffer,C,A,n.COLOR_ATTACHMENT0,j,0);T(A)?v(j):A.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ye(C)}function W(C){let A=C.textures;for(let $=0,Ee=A.length;$<Ee;$++){let z=A[$];if(T(z)&&z.mipmapsAutoUpdate===!0){let I=S(C),ue=i.get(z).__webglTexture;t.bindTexture(I,ue),v(I),t.unbindTexture()}}}let Nt=[];function dt(C){if(C.samples>0){if(me(C)===!1){let A=C.textures,$=C.width,Ee=C.height,z=n.COLOR_BUFFER_BIT,I=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(C),j=A.length>1;if(j)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Be=i.get(A[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,$,Ee,0,0,$,Ee,z,n.NEAREST),c===!0&&(Nt.length=0,Nt.push(n.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Nt.push(I),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Be=i.get(A[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Tt(C){return Math.min(a.maxSamples,C.samples)}function me(C){let A=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(C){let A=r.render.frame;l.get(C)!==A&&(l.set(C,A),C.update())}function je(C,A){let $=C.colorSpace,Ee=C.format,z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Nr&&$!==pa&&(Ct.getTransfer($)===Gt?(Ee!==ki||z!==Jn)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",$)),A}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=at,this.resetTextureUnits=re,this.getTextureUnits=Me,this.setTextureUnits=Le,this.setTexture2D=Pe,this.setTexture2DArray=Oe,this.setTexture3D=Qe,this.setTextureCube=Z,this.rebindTextures=Je,this.setupRenderTarget=it,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=me,this.dispose=K}function Hx(n,e){function t(i,a=pa){let s,r=Ct.getTransfer(a);if(i===Jn)return n.UNSIGNED_BYTE;if(i===ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return n.BYTE;if(i===Tu)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Pu)return n.RGB;if(i===ki)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===dl)return n.RED;if(i===fl)return n.RED_INTEGER;if(i===La)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===_o||i===yo||i===Mo||i===vo)if(r===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===bl||i===xl||i===_l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===vl||i===El||i===Sl||i===Eo||i===Tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yl||i===Ml)return r===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===El)return s.COMPRESSED_R11_EAC;if(i===Sl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return s.COMPRESSED_RG11_EAC;if(i===Tl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===Al||i===Rl||i===Pl||i===kl||i===Cl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return r===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Gl||i===zl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hl)return r===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wl||i===So||i===Xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xi({vertexShader:Gx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new ut(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Hi{constructor(e,t){super();let i=this,a=null,s=1,r=null,o="local-floor",c=1,u=null,l=null,m=null,f=null,p=null,h=null,x=typeof XRWebGLBinding<"u",g=new $u,b={},y=t.getContextAttributes(),T=null,v=null,S=[],E=[],M=new be,w=null,k=null,P=new dn;P.viewport=new Kt;let D=new dn;D.viewport=new Kt;let O=[P,D],L=new ol,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Pe=S[oe];return Pe===void 0&&(Pe=new Ks,S[oe]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Pe=S[oe];return Pe===void 0&&(Pe=new Ks,S[oe]=Pe),Pe.getGripSpace()},this.getHand=function(oe){let Pe=S[oe];return Pe===void 0&&(Pe=new Ks,S[oe]=Pe),Pe.getHandSpace()};function F(oe){let Pe=E.indexOf(oe.inputSource);if(Pe===-1)return;let Oe=S[Pe];Oe!==void 0&&(Oe.update(oe.inputSource,oe.frame,u||r),Oe.dispatchEvent({type:oe.type,data:oe.inputSource}))}function H(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",ee);for(let oe=0;oe<S.length;oe++){let Pe=E[oe];Pe!==null&&(E[oe]=null,S[oe].disconnect(Pe))}V=null,K=null,g.reset();for(let oe in b)delete b[oe];if(e.setRenderTarget(T),p=null,f=null,m=null,a=null,v=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),k!==null){let oe=k.camera;oe.fov=k.fov,oe.zoom=k.zoom,oe.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,i.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(oe){u=oe},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(oe){if(a=oe,a!==null){if(T=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",H),a.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Qe=null,Z=null;y.depth&&(Z=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=y.stencil?qi:Bi,Qe=y.stencil?os:Ri);let ve={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:s};m=this.getBinding(),f=m.createProjectionLayer(ve),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ai(f.textureWidth,f.textureHeight,{format:ki,type:Jn,depthTexture:new da(f.textureWidth,f.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,Oe),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ai(p.framebufferWidth,p.framebufferHeight,{format:ki,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),u=null,r=await a.requestReferenceSpace(o),at.setContext(a),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(oe){for(let Pe=0;Pe<oe.removed.length;Pe++){let Oe=oe.removed[Pe],Qe=E.indexOf(Oe);Qe>=0&&(E[Qe]=null,S[Qe].disconnect(Oe))}for(let Pe=0;Pe<oe.added.length;Pe++){let Oe=oe.added[Pe],Qe=E.indexOf(Oe);if(Qe===-1){for(let ve=0;ve<S.length;ve++)if(ve>=E.length){E.push(Oe),Qe=ve;break}else if(E[ve]===null){E[ve]=Oe,Qe=ve;break}if(Qe===-1)break}let Z=S[Qe];Z&&Z.connect(Oe)}}function q(oe,Pe){Pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(a===null)return;let Pe=oe.near,Oe=oe.far;g.texture!==null&&(g.depthNear>0&&(Pe=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),L.near=D.near=P.near=Pe,L.far=D.far=P.far=Oe,(V!==L.near||K!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,K=L.far),L.layers.mask=oe.layers.mask|6,P.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Qe=oe.parent,Z=L.cameras;q(L,Qe);for(let ve=0;ve<Z.length;ve++)q(Z[ve],Qe);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),k===null&&oe.isPerspectiveCamera&&(k={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,L,Qe)};function re(oe,Pe,Oe){Oe===null?oe.matrix.copy(Pe.matrixWorld):(oe.matrix.copy(Oe.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ws*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(oe){c=oe,f!==null&&(f.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(oe){return b[oe]};let Me=null;function Le(oe,Pe){if(l=Pe.getViewerPose(u||r),h=Pe,l!==null){let Oe=l.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Qe=!1;Oe.length!==L.cameras.length&&(L.cameras.length=0,Qe=!0);for(let Ge=0;Ge<Oe.length;Ge++){let rt=Oe[Ge],yt=null;if(p!==null)yt=p.getViewport(rt);else{let Ce=m.getViewSubImage(f,rt);yt=Ce.viewport,Ge===0&&(e.setRenderTargetTextures(v,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(v))}let de=O[Ge];de===void 0&&(de=new dn,de.layers.enable(Ge),de.viewport=new Kt,O[Ge]=de),de.matrix.fromArray(rt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(rt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(yt.x,yt.y,yt.width,yt.height),Ge===0&&(L.matrix.copy(de.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Qe===!0&&L.cameras.push(de)}let Z=a.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let Ge=m.getDepthInformation(Oe[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,a.renderState)}if(Z&&Z.includes("camera-access")&&x){e.state.unbindTexture(),m=i.getBinding();for(let Ge=0;Ge<Oe.length;Ge++){let rt=Oe[Ge].camera;if(rt){let yt=b[rt];yt||(yt=new Jr,b[rt]=yt);let de=m.getCameraImage(rt);yt.sourceTexture=de}}}}for(let Oe=0;Oe<S.length;Oe++){let Qe=E[Oe],Z=S[Oe];Qe!==null&&Z!==void 0&&Z.update(Qe,Pe,u||r)}Me&&Me(oe,Pe),Pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Pe}),h=null}let at=new wf;at.setAnimationLoop(Le),this.setAnimationLoop=function(oe){Me=oe},this.dispose=function(){}}},Vx=new zt,Uf=new Mt;Uf.set(-1,0,0,0,1,0,0,0,1);function Wx(n,e){function t(g,b){g.matrixAutoUpdate===!0&&g.updateMatrix(),b.value.copy(g.matrix)}function i(g,b){b.color.getRGB(g.fogColor.value,Bu(n)),b.isFog?(g.fogNear.value=b.near,g.fogFar.value=b.far):b.isFogExp2&&(g.fogDensity.value=b.density)}function a(g,b,y,T,v){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(g,b):b.isMeshLambertMaterial?(s(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(g,b),m(g,b)):b.isMeshPhongMaterial?(s(g,b),l(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(g,b),f(g,b),b.isMeshPhysicalMaterial&&p(g,b,v)):b.isMeshMatcapMaterial?(s(g,b),h(g,b)):b.isMeshDepthMaterial?s(g,b):b.isMeshDistanceMaterial?(s(g,b),x(g,b)):b.isMeshNormalMaterial?s(g,b):b.isLineBasicMaterial?(r(g,b),b.isLineDashedMaterial&&o(g,b)):b.isPointsMaterial?c(g,b,y,T):b.isSpriteMaterial?u(g,b):b.isShadowMaterial?(g.color.value.copy(b.color),g.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(g,b){g.opacity.value=b.opacity,b.color&&g.diffuse.value.copy(b.color),b.emissive&&g.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.bumpMap&&(g.bumpMap.value=b.bumpMap,t(b.bumpMap,g.bumpMapTransform),g.bumpScale.value=b.bumpScale,b.side===kn&&(g.bumpScale.value*=-1)),b.normalMap&&(g.normalMap.value=b.normalMap,t(b.normalMap,g.normalMapTransform),g.normalScale.value.copy(b.normalScale),b.side===kn&&g.normalScale.value.negate()),b.displacementMap&&(g.displacementMap.value=b.displacementMap,t(b.displacementMap,g.displacementMapTransform),g.displacementScale.value=b.displacementScale,g.displacementBias.value=b.displacementBias),b.emissiveMap&&(g.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,g.emissiveMapTransform)),b.specularMap&&(g.specularMap.value=b.specularMap,t(b.specularMap,g.specularMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest);let y=e.get(b),T=y.envMap,v=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uf),g.reflectivity.value=b.reflectivity,g.ior.value=b.ior,g.refractionRatio.value=b.refractionRatio),b.lightMap&&(g.lightMap.value=b.lightMap,g.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,g.lightMapTransform)),b.aoMap&&(g.aoMap.value=b.aoMap,g.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,g.aoMapTransform))}function r(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform))}function o(g,b){g.dashSize.value=b.dashSize,g.totalSize.value=b.dashSize+b.gapSize,g.scale.value=b.scale}function c(g,b,y,T){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.size.value=b.size*y,g.scale.value=T*.5,b.map&&(g.map.value=b.map,t(b.map,g.uvTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function u(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.rotation.value=b.rotation,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function l(g,b){g.specular.value.copy(b.specular),g.shininess.value=Math.max(b.shininess,1e-4)}function m(g,b){b.gradientMap&&(g.gradientMap.value=b.gradientMap)}function f(g,b){g.metalness.value=b.metalness,b.metalnessMap&&(g.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,g.metalnessMapTransform)),g.roughness.value=b.roughness,b.roughnessMap&&(g.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,g.roughnessMapTransform)),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)}function p(g,b,y){g.ior.value=b.ior,b.diffuseRoughness>0&&(g.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),b.sheen>0&&(g.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),g.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(g.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,g.sheenColorMapTransform)),b.sheenRoughnessMap&&(g.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,g.sheenRoughnessMapTransform))),b.clearcoat>0&&(g.clearcoat.value=b.clearcoat,g.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(g.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,g.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(g.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===kn&&g.clearcoatNormalScale.value.negate())),b.dispersion>0&&(g.dispersion.value=b.dispersion),b.retroreflectivity>0&&(g.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(g.iridescence.value=b.iridescence,g.iridescenceIOR.value=b.iridescenceIOR,g.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(g.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,g.iridescenceMapTransform)),b.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),b.transmission>0&&(g.transmission.value=b.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),b.transmissionMap&&(g.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,g.transmissionMapTransform)),g.thickness.value=b.thickness,b.thicknessMap&&(g.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=b.attenuationDistance,g.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(g.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(g.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=b.specularIntensity,g.specularColor.value.copy(b.specularColor),b.specularColorMap&&(g.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,g.specularColorMapTransform)),b.specularIntensityMap&&(g.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,b){b.matcap&&(g.matcap.value=b.matcap)}function x(g,b){let y=e.get(b).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Xx(n,e,t,i){let a={},s={};function r(y,T){let v=T.program;i.uniformBlockBinding(y,v,a[y.id])}function o(y,T){let v=a[y.id];v===void 0&&(h(y),v=c(y),a[y.id]=v,y.addEventListener("dispose",g));let S=T.program;i.updateUBOMapping(y,S);let E=e.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function c(y){let T=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function u(y){let T=a[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,M=v.length;E<M;E++){let w=v[E];if(Array.isArray(w))for(let k=0,P=w.length;k<P;k++)l(w[k],E,k,S);else l(w,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(y,T,v,S){if(f(y,T,v,S)===!0){let E=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let k=0;k<M.length;k++){let P=M[k],D=x(P,!0);m(P,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function m(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function f(y,T,v,S){let E=y.value,M=T+"_"+v;if(Array.isArray(E)){S[M]===void 0&&(S[M]=[]);let w=S[M],k=!1;for(let P=0;P<E.length;P++)p(E[P],w,P)===!0&&(k=!0);return k}return p(E,S,M)}function p(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let S=T[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function h(y){let T=y.uniforms,v=0,S=16;for(let M=0,w=T.length;M<w;M++){let k=Array.isArray(T[M])?T[M]:[T[M]];for(let P=0,D=k.length;P<D;P++){let O=k[P],L=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(T[M])||Array.isArray(O.value),K=v;for(let H=0,ee=L.length;H<ee;H++){let q=L[H],re=x(q,V),Me=v%S,Le=Me%re.boundary,at=Me+Le;v+=Le,at!==0&&S-at<re.storage&&(v+=S-at),H===0&&(K=v),v+=re.storage}let F=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new F((v-K)/Float32Array.BYTES_PER_ELEMENT),O.__offset=K}}let E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function x(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let T=y.target;T.removeEventListener("dispose",g),n.deleteBuffer(a[T.id]),delete a[T.id],delete s[T.id]}function b(){for(let y in a)n.deleteBuffer(a[y]);a={},s={}}return{bind:r,update:o,dispose:b}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function qx(){return ji===null&&(ji=new Xr(Kx,16,16,La,Pi),ji.name="DFG_LUT",ji.minFilter=Hn,ji.magFilter=Hn,ji.wrapS=Ui,ji.wrapT=Ui,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var e0=class{constructor(e={}){let{canvas:t=Xd(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Jn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;let x=p,g=new Set([ml,pl,fl]),b=new Set([Jn,Ri,rr,os,ul,hl]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,M=[],w=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,L=null,V=null,K=null;this._outputColorSpace=Bn;let F=0,H=0,ee=null,q=-1,re=null,Me=new Kt,Le=new Kt,at=null,oe=new pt(0),Pe=0,Oe=t.width,Qe=t.height,Z=1,ve=null,Xe=null,Ge=new Kt(0,0,Oe,Qe),rt=new Kt(0,0,Oe,Qe),yt=!1,de=new wa,Ce=new Oc,Re=!1,ze=!1,ke=new zt,Y=new B,he=new Kt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function it(){return ee===null?Z:1}let W=i;function Nt(R,X){return t.getContext(R,X)}let dt,Tt,me,Ze,je,Ve,C,A,$,Ee,z,I,ue,j,G,ce,Be,N,ae,xe,Te,De,Ie;try{let R={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ge,!1),W===null){let X="webgl2";if(W=Nt(X,R),W===null)throw Nt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(R){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),bt("WebGLRenderer: "+R.message),R}function $e(){dt=new ab(W),dt.init(),Te=new Hx(W,dt),Tt=new q2(W,dt,e,Te),me=new Ox(W,dt),Tt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),L=W.createFramebuffer(),V=W.createFramebuffer(),K=W.createFramebuffer(),Ze=new ob(W),je=new Sx,Ve=new Bx(W,dt,me,je,Tt,Te,Ze),C=new ib(P),A=new rg(W),De=new X2(W,A),$=new sb(W,A,Ze,De),Ee=new lb(W,$,A,De,Ze),N=new cb(W,Tt,Ve),G=new j2(je),z=new Ex(P,C,dt,Tt,De,G),I=new Wx(P,je),ue=new wx,j=new Ix(dt),Be=new W2(P,C,me,Ee,h,c),ce=new Fx(P,Ee,Tt),Ie=new Xx(W,Ze,Tt,me),ae=new K2(W,dt,Ze),xe=new rb(W,dt,Ze),Ze.programs=z.programs,P.capabilities=Tt,P.extensions=dt,P.properties=je,P.renderLists=ue,P.shadowMap=ce,P.state=me,P.info=Ze}x!==Jn&&(k=new hb(x,t.width,t.height,o,a,s));let le=new Qu(P,W);this.xr=le,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R===void 0||R===Z||(Z=R,this.setSize(Oe,Qe,!1))},this.getSize=function(R){return R.set(Oe,Qe)},this.setSize=function(R,X,se=!0){if(le.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=R,Qe=X,t.width=Math.floor(R*Z),t.height=Math.floor(X*Z),se===!0&&(t.style.width=R+"px",t.style.height=X+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Oe*Z,Qe*Z).floor()},this.setDrawingBufferSize=function(R,X,se){Oe=R,Qe=X,Z=se,t.width=Math.floor(R*se),t.height=Math.floor(X*se),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===Jn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Me)},this.getViewport=function(R){return R.copy(Ge)},this.setViewport=function(R,X,se,te){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,X,se,te),me.viewport(Me.copy(Ge).multiplyScalar(it()).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,X,se,te){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,X,se,te),me.scissor(Le.copy(rt).multiplyScalar(it()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){me.setScissorTest(yt=R)},this.setOpaqueSort=function(R){ve=R},this.setTransparentSort=function(R){Xe=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,se=!0){let te=0;if(R){let ie=!1;if(ee!==null){let Ue=ee.texture.format;ie=g.has(Ue)}if(ie){let Ue=ee.texture.type,et=b.has(Ue),Fe=Be.getClearColor(),We=Be.getClearAlpha(),ft=Fe.r,_t=Fe.g,kt=Fe.b;et?(y[0]=ft,y[1]=_t,y[2]=kt,y[3]=We,W.clearBufferuiv(W.COLOR,0,y)):(T[0]=ft,T[1]=_t,T[2]=kt,T[3]=We,W.clearBufferiv(W.COLOR,0,T))}else te|=W.COLOR_BUFFER_BIT}X&&(te|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(te|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&W.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),k!==null&&k.dispose(),Be.dispose(),ue.dispose(),j.dispose(),Ve.dispose(),je.dispose(),C.dispose(),Ee.dispose(),$.dispose(),De.dispose(),Ie.dispose(),z.dispose(),le.dispose(),le.removeEventListener("sessionstart",ti),le.removeEventListener("sessionend",Wa),pe.stop()};function ht(R){R.preventDefault(),Or("WebGLRenderer: Context Lost."),D=!0}function Ke(){Or("WebGLRenderer: Context Restored."),D=!1;let R=Ze.autoReset,X=ce.enabled,se=ce.autoUpdate,te=ce.needsUpdate,ie=ce.type;$e(),Ze.autoReset=R,ce.enabled=X,ce.autoUpdate=se,ce.needsUpdate=te,ce.type=ie}function ge(R){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ne(R){let X=R.target;X.removeEventListener("dispose",Ne),lt(X)}function lt(R){Ut(R),je.remove(R)}function Ut(R){let X=je.get(R).programs;X!==void 0&&(X.forEach(function(se){z.releaseProgram(se)}),(R.isShaderMaterial||R.isNodeMaterial)&&z.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,se,te,ie,Ue){X===null&&(X=ye);let et=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Fe=bn(R,X,se,te,ie);me.setMaterial(te,et);let We=se.index,ft=1;if(te.wireframe===!0){if(We=$.getWireframeAttribute(se),We===void 0)return;ft=2}let _t=se.drawRange,kt=se.attributes.position,st=_t.start*ft,Pt=(_t.start+_t.count)*ft;Ue!==null&&(st=Math.max(st,Ue.start*ft),Pt=Math.min(Pt,(Ue.start+Ue.count)*ft)),We!==null?(st=Math.max(st,0),Pt=Math.min(Pt,We.count)):kt!=null&&(st=Math.max(st,0),Pt=Math.min(Pt,kt.count));let hn=Pt-st;if(hn<0||hn===1/0)return;De.setup(ie,te,Fe,se,We);let jt,Xt=ae;if(We!==null&&(jt=A.get(We),Xt=xe,Xt.setIndex(jt)),ie.isMesh)te.wireframe===!0?(me.setLineWidth(te.wireframeLinewidth*it()),Xt.setMode(W.LINES)):Xt.setMode(W.TRIANGLES);else if(ie.isLine){let Cn=te.linewidth;Cn===void 0&&(Cn=1),me.setLineWidth(Cn*it()),ie.isLineSegments?Xt.setMode(W.LINES):ie.isLineLoop?Xt.setMode(W.LINE_LOOP):Xt.setMode(W.LINE_STRIP)}else ie.isPoints?Xt.setMode(W.POINTS):ie.isSprite&&Xt.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Cn=ie._multiDrawStarts,tt=ie._multiDrawCounts,Fn=ie._multiDrawCount,Bt=We?A.get(We).bytesPerElement:1,Xa=je.get(te).currentProgram.getUniforms();for(let In=0;In<Fn;In++)Xa.setValue(W,"_gl_DrawID",In),Xt.render(Cn[In]/Bt,tt[In])}else if(ie.isInstancedMesh)Xt.renderInstances(st,hn,ie.count);else if(se.isInstancedBufferGeometry){let Cn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,tt=Math.min(se.instanceCount,Cn);Xt.renderInstances(st,hn,tt)}else Xt.render(st,hn)};function It(R,X,se,te){O!==null&&R.isNodeMaterial&&O.setObject(te,R),Re===!0&&G.setState(R,se,!1),R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,mn(R,X,te),R.side=ka,R.needsUpdate=!0,mn(R,X,te),R.side=Ft):mn(R,X,te)}this.compile=function(R,X,se=null){se===null&&(se=R),O!==null&&O.renderStart(R,X,se),E=j.get(se),E.init(X),w.push(E),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(E.pushLight(ie),ie.castShadow&&E.pushShadow(ie))}),R!==se&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(E.pushLight(ie),ie.castShadow&&E.pushShadow(ie))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,Re=G.init(this.clippingPlanes,ze),Re===!0&&G.setGlobalState(this.clippingPlanes,X),O!==null&&ce.render(E.state.shadowsArray,se,X);let te=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let et=0;et<Ue.length;et++){let Fe=Ue[et];It(Fe,se,X,ie),te.add(Fe)}else It(Ue,se,X,ie),te.add(Ue)}),E=w.pop(),O!==null&&O.renderEnd(),te},this.compileAsync=function(R,X,se=null){let te=this.compile(R,X,se);return new Promise(ie=>{function Ue(){if(te.forEach(function(et){let We=je.get(et).currentProgram;(We===void 0||We.isReady())&&te.delete(et)}),te.size===0){ie(R);return}setTimeout(Ue,10)}dt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Rn=null;function di(R){Rn&&Rn(R)}function ti(){pe.stop()}function Wa(){pe.start()}let pe=new wf;pe.setAnimationLoop(di),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(R){Rn=R,le.setAnimationLoop(R),R===null?pe.stop():pe.start()},le.addEventListener("sessionstart",ti),le.addEventListener("sessionend",Wa),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(R,X);let se=le.enabled===!0&&le.isPresenting===!0,te=k!==null&&(ee===null||se)&&k.begin(P,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(X),X=le.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,X,ee),E=j.get(R,w.length),E.init(X),E.state.textureUnits=Ve.getTextureUnits(),w.push(E),ke.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ce.setFromArrayCamera(X):de.setFromProjectionMatrix(ke,mi,X.reversedDepth),ze=this.localClippingEnabled,Re=G.init(this.clippingPlanes,ze),S=ue.get(R,M.length),S.init(),M.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let et=P.xr.getDepthSensingMesh();et!==null&&Ae(et,X,-1/0,P.sortObjects)}Ae(R,X,0,P.sortObjects),S.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&S.sort(ve,Xe),Je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Je&&Be.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Re===!0&&G.beginShadows();let ie=E.state.shadowsArray;if(ce.render(ie,R,X),Re===!0&&G.endShadows(),(te&&k.hasRenderPass())===!1){let et=S.opaque,Fe=S.transmissive;if(E.setupLights(),X.isArrayCamera){let We=X.cameras;if(Fe.length>0)for(let ft=0,_t=We.length;ft<_t;ft++){let kt=We[ft];qe(et,Fe,R,kt)}Je&&Be.render(R);for(let ft=0,_t=We.length;ft<_t;ft++){let kt=We[ft];_e(S,R,kt,kt.viewport)}}else Fe.length>0&&qe(et,Fe,R,X),Je&&Be.render(R),_e(S,R,X)}ee!==null&&H===0&&(Ve.updateMultisampleRenderTarget(ee),Ve.updateRenderTargetMipmap(ee)),te&&k.end(P),R.isScene===!0&&R.onAfterRender(P,R,X),De.resetDefaultState(),q=-1,re=null,w.pop(),w.length>0?(E=w[w.length-1],Ve.setTextureUnits(E.state.textureUnits),Re===!0&&G.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,O!==null&&O.renderEnd()};function Ae(R,X,se,te){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let et=X.isArrayCamera?Ce:de;if(!R.frustumCulled||R.intersectsFrustum(et)){te&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ke);let Fe=Ee.update(R),We=R.material;We.visible&&S.push(R,Fe,We,se,he.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let et=X.isArrayCamera?Ce:de;if(!R.frustumCulled||R.intersectsFrustum(et)){let Fe=Ee.update(R),We=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),he.copy(Fe.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(ke)),Array.isArray(We)){let ft=Fe.groups;for(let _t=0,kt=ft.length;_t<kt;_t++){let st=ft[_t],Pt=We[st.materialIndex];Pt&&Pt.visible&&S.push(R,Fe,Pt,se,he.z,st,X)}}else We.visible&&S.push(R,Fe,We,se,he.z,null,X)}}}let Ue=R.children;for(let et=0,Fe=Ue.length;et<Fe;et++)Ae(Ue[et],X,se,te)}function _e(R,X,se,te){let{opaque:ie,transmissive:Ue,transparent:et}=R;E.setupLightsView(se),Re===!0&&G.setGlobalState(P.clippingPlanes,se),te&&me.viewport(Me.copy(te)),ie.length>0&&nt(ie,X,se),Ue.length>0&&nt(Ue,X,se),et.length>0&&nt(et,X,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function qe(R,X,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[te.id]===void 0){let st=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[te.id]=new ai(1,1,{generateMipmaps:!0,type:st?Pi:Jn,minFilter:rs,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ue=E.state.transmissionRenderTarget[te.id],et=te.viewport||Me;Ue.setSize(et.z*P.transmissionResolutionScale,et.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),We=P.getActiveCubeFace(),ft=P.getActiveMipmapLevel();P.setRenderTarget(Ue),P.getClearColor(oe),Pe=P.getClearAlpha(),Pe<1&&P.setClearColor(16777215,.5),P.clear(),Je&&Be.render(se);let _t=P.toneMapping;P.toneMapping=Ki;let kt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),E.setupLightsView(te),Re===!0&&G.setGlobalState(P.clippingPlanes,te),nt(R,se,te),Ve.updateMultisampleRenderTarget(Ue),Ve.updateRenderTargetMipmap(Ue),dt.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Pt=0,hn=X.length;Pt<hn;Pt++){let jt=X[Pt],{object:Xt,geometry:Cn,material:tt,group:Fn}=jt;if(tt.side===Ft&&Xt.layers.test(te.layers)){let Bt=tt.side;tt.side=kn,tt.needsUpdate=!0,Ht(Xt,se,te,Cn,tt,Fn),tt.side=Bt,tt.needsUpdate=!0,st=!0}}st===!0&&(Ve.updateMultisampleRenderTarget(Ue),Ve.updateRenderTargetMipmap(Ue))}P.setRenderTarget(Fe,We,ft),P.setClearColor(oe,Pe),kt!==void 0&&(te.viewport=kt),P.toneMapping=_t}function nt(R,X,se){let te=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,Ue=R.length;ie<Ue;ie++){let et=R[ie],{object:Fe,geometry:We,group:ft}=et,_t=et.material;_t.allowOverride===!0&&te!==null&&(_t=te),Fe.layers.test(se.layers)&&Ht(Fe,X,se,We,_t,ft)}}function Ht(R,X,se,te,ie,Ue){O!==null&&ie.isNodeMaterial&&O.setObject(R,ie),R.onBeforeRender(P,X,se,te,ie,Ue),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(P,X,se,te,R,Ue),ie.transparent===!0&&ie.side===Ft&&ie.forceSinglePass===!1?(ie.side=kn,ie.needsUpdate=!0,P.renderBufferDirect(se,X,te,ie,R,Ue),ie.side=ka,ie.needsUpdate=!0,P.renderBufferDirect(se,X,te,ie,R,Ue),ie.side=Ft):P.renderBufferDirect(se,X,te,ie,R,Ue),R.onAfterRender(P,X,se,te,ie,Ue)}function Zt(R){let X=0;for(let se of R)se.texture!==null&&X++;return X}function mn(R,X,se){X.isScene!==!0&&(X=ye);let te=je.get(R),ie=E.state.lights,Ue=E.state.shadowsArray,et=ie.state.version,Fe=z.getParameters(R,ie.state,Ue,X,se,E.state.lightProbeGridArray),We=z.getProgramCacheKey(Fe),ft=te.programs;te.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,te.fog=X.fog;let _t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;te.envMap=C.get(R.envMap||te.environment,_t),te.envMapRotation=te.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",Ne),ft=new Map,te.programs=ft,te.programVariants=new Map);let kt=ft.get(We);if(kt!==void 0){if(te.currentProgram===kt&&te.lightsStateVersion===et)return $t(R,Fe),kt}else Fe.uniforms=z.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,se,Fe),R.onBeforeCompile(Fe,P),kt=z.acquireProgram(Fe,We),ft.set(We,kt),te.uniforms=Fe.uniforms;let st=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(st.clippingPlanes=G.uniform),$t(R,Fe),te.needsLights=ia(R),te.lightsStateVersion=et,te.needsLights&&(st.ambientLightColor.value=ie.state.ambient,st.sunLights.value=ie.state.sun,st.sunLightShadows.value=ie.state.sunShadow,st.directionalLights.value=ie.state.directional,st.directionalLightShadows.value=ie.state.directionalShadow,st.spotLights.value=ie.state.spot,st.spotLightShadows.value=ie.state.spotShadow,st.rectAreaLights.value=ie.state.rectArea,st.ltc_1.value=ie.state.rectAreaLTC1,st.ltc_2.value=ie.state.rectAreaLTC2,st.pointLights.value=ie.state.point,st.pointLightShadows.value=ie.state.pointShadow,st.hemisphereLights.value=ie.state.hemi,st.sunShadowMatrix.value=ie.state.sunShadowMatrix,st.sunShadowCascade.value=ie.state.sunShadowCascade,st.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,st.spotLightMatrix.value=ie.state.spotLightMatrix,st.spotLightMap.value=ie.state.spotLightMap,st.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=Zt(E.state.lightProbeGridArray),te.currentProgram=kt,te.uniformsList=null,kt}function Vt(R,X,se,te,ie){let Ue=je.get(R),et=Ue.currentProgram.id+","+te+","+ie,Fe=Ue.programVariants.get(et);return Fe===void 0?(Fe=mn(R,X,se),Ue.programVariants.set(et,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=te,Ue.toneMapping=ie),Fe}function Rt(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=or.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function $t(R,X){let se=je.get(R);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function bn(R,X,se,te,ie){X.isScene!==!0&&(X=ye),Ve.resetTextureUnits();let Ue=X.fog,et=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?X.environment:null,Fe=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ct.workingColorSpace,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,ft=C.get(te.envMap||et,We),_t=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,kt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),st=!!se.morphAttributes.position,Pt=!!se.morphAttributes.normal,hn=!!se.morphAttributes.color,jt=Ki;te.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(jt=P.toneMapping);let Xt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Cn=Xt!==void 0?Xt.length:0,tt=je.get(te),Fn=E.state.lights;if(Re===!0&&(ze===!0||R!==re)){let Qt=R===re&&te.id===q;G.setState(te,R,Qt)}let Bt=!1,Xa=!1;te.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Fn.state.version||ie.isBatchedMesh&&tt.batching===!1||!ie.isBatchedMesh&&tt.batching===!0||ie.isBatchedMesh&&tt.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&tt.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&tt.instancing===!1||!ie.isInstancedMesh&&tt.instancing===!0||ie.isSkinnedMesh&&tt.skinning===!1||!ie.isSkinnedMesh&&tt.skinning===!0||ie.isInstancedMesh&&tt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&tt.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&tt.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&tt.instancingMorph===!1&&ie.morphTexture!==null||tt.envMap!==ft||te.fog===!0&&tt.fog!==Ue||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==G.numPlanes||tt.numIntersection!==G.numIntersection)||tt.vertexAlphas!==_t||tt.vertexTangents!==kt||tt.morphTargets!==st||tt.morphNormals!==Pt||tt.morphColors!==hn||tt.morphTargetsCount!==Cn||tt.numLightProbeGrids!==Zt(E.state.lightProbeGridArray)?Bt=!0:(tt.outputColorSpace!==Fe||tt.toneMapping!==jt)&&(Xa=!0):(Bt=!0,tt.__version=te.version);let In=tt.currentProgram;(Bt===!0||Xa===!0)&&(In=Xa===!0?Vt(te,X,ie,Fe,jt):mn(te,X,ie),O&&te.isNodeMaterial&&O.onUpdateProgram(te,In,tt));let Wo=!1,Ma=!1,Ka=!1,Dt=In.getUniforms(),En=tt.uniforms;if(me.useProgram(In.program)&&(Wo=!0,Ma=!0,Ka=!0),te.id!==q&&(q=te.id,Ma=!0),Wo||re!==R){me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Dt.setValue(W,"projectionMatrix",R.projectionMatrix),Dt.setValue(W,"viewMatrix",R.matrixWorldInverse);let xn=Dt.map.cameraPosition;xn!==void 0&&xn.setValue(W,Y.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&Dt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Dt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),re!==R&&(re=R,Ma=!0,Ka=!0)}if(tt.needsLights&&(Fn.state.sunShadowMap.length>0&&Dt.setValue(W,"sunShadowMap",Fn.state.sunShadowMap,Ve),Fn.state.directionalShadowMap.length>0&&Dt.setValue(W,"directionalShadowMap",Fn.state.directionalShadowMap,Ve),Fn.state.spotShadowMap.length>0&&Dt.setValue(W,"spotShadowMap",Fn.state.spotShadowMap,Ve),Fn.state.pointShadowMap.length>0&&Dt.setValue(W,"pointShadowMap",Fn.state.pointShadowMap,Ve)),ie.isSkinnedMesh){Dt.setOptional(W,ie,"bindMatrix"),Dt.setOptional(W,ie,"bindMatrixInverse");let Qt=ie.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Dt.setValue(W,"boneTexture",Qt.boneTexture,Ve))}ie.isBatchedMesh&&(Dt.setOptional(W,ie,"batchingTexture"),Dt.setValue(W,"batchingTexture",ie._matricesTexture,Ve),Dt.setOptional(W,ie,"batchingIdTexture"),Dt.setValue(W,"batchingIdTexture",ie._indirectTexture,Ve),Dt.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Dt.setValue(W,"batchingColorTexture",ie._colorsTexture,Ve));let Mi=se.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&N.update(ie,se,In),(Ma||tt.receiveShadow!==ie.receiveShadow)&&(tt.receiveShadow=ie.receiveShadow,Dt.setValue(W,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&X.environment!==null&&(En.envMapIntensity.value=X.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=qx()),Ma){if(Dt.setValue(W,"toneMappingExposure",P.toneMappingExposure),tt.needsLights&&fi(En,Ka),Ue&&te.fog===!0&&I.refreshFogUniforms(En,Ue),I.refreshMaterialUniforms(En,te,Z,Qe,E.state.transmissionRenderTarget[R.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Qt=v,xn=0;for(let Li of E.state.lightProbeGridArray)Li.texture!==null&&(Qt.textures[xn]=Li.texture,Qt.min[xn]=Li.boundingBox.min,Qt.max[xn]=Li.boundingBox.max,Qt.resolution[xn]=Li.resolution,Qt.intensity[xn]=Li.intensity,xn++);for(let Li in Qt)Qt[Li].length=xn;En.probesSH.value=Qt.textures,En.probesMin.value=Qt.min,En.probesMax.value=Qt.max,En.probesResolution.value=Qt.resolution,En.probesIntensity.value=Qt.intensity}or.upload(W,Rt(tt),En,Ve)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(or.upload(W,Rt(tt),En,Ve),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Dt.setValue(W,"center",ie.center),Dt.setValue(W,"modelViewMatrix",ie.modelViewMatrix),Dt.setValue(W,"normalMatrix",ie.normalMatrix),Dt.setValue(W,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Qt=te.uniformsGroups;for(let xn=0,Li=Qt.length;xn<Li;xn++){let Sh=Qt[xn];Ie.update(Sh,In),Ie.bind(Sh,In)}}return In}function fi(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function ia(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,X,se){let te=je.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),je.get(R.texture).__webglTexture=X,je.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let se=je.get(R);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,se=0){ee=R,F=X,H=se;let te=null,ie=!1,Ue=!1;if(R){let Fe=je.get(R);if(Fe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(W.FRAMEBUFFER,Fe.__webglFramebuffer),Me.copy(R.viewport),Le.copy(R.scissor),at=R.scissorTest,me.viewport(Me),me.scissor(Le),me.setScissorTest(at),q=-1;return}else if(Fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(Fe.__hasExternalTextures)Ve.rebindTextures(R,je.get(R.texture).__webglTexture,je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let _t=R.depthTexture;if(Fe.__boundDepthTexture!==_t){if(_t!==null&&je.has(_t)&&(R.width!==_t.image.width||R.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let ft=je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ft[X])?te=ft[X][se]:te=ft[X],ie=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?te=je.get(R).__webglMultisampledFramebuffer:Array.isArray(ft)?te=ft[se]:te=ft,Me.copy(R.viewport),Le.copy(R.scissor),at=R.scissorTest}else Me.copy(Ge).multiplyScalar(Z).round(),Le.copy(rt).multiplyScalar(Z).round(),at=yt;if(se!==0&&(te=L),me.bindFramebuffer(W.FRAMEBUFFER,te)&&me.drawBuffers(R,te),me.viewport(Me),me.scissor(Le),me.setScissorTest(at),ie){let Fe=je.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Fe.__webglTexture,se)}else if(Ue){let Fe=X;for(let We=0;We<R.textures.length;We++){let ft=je.get(R.textures[We]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+We,ft.__webglTexture,se,Fe)}}else if(R!==null&&se!==0){let Fe=je.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,se)}q=-1};function Eh(R){let X=je.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Tt.textureFormatReadable(R.format),X.__typeReadable=Tt.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,se,te,ie,Ue,et,Fe=0){if(!(R&&R.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&et!==void 0&&(We=We[et]),Array.isArray(We)&&(We=We[0]),We){let ft=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,We);try{let _t=R.textures[Fe],kt=_t.format,st=_t.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let Pt=Eh(_t);if(Pt.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-te&&se>=0&&se<=R.height-ie&&W.readPixels(X,se,te,ie,Te.convert(kt),Te.convert(st),Ue)}finally{me.bindFramebuffer(W.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(R,X,se,te,ie,Ue,et,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&et!==void 0&&(We=We[et]),Array.isArray(We)&&(We=We[0]),We)if(X>=0&&X<=R.width-te&&se>=0&&se<=R.height-ie){let ft=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,We);let _t=R.textures[Fe],kt=_t.format,st=_t.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let Pt=Eh(_t);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,hn),W.bufferData(W.PIXEL_PACK_BUFFER,Ue.byteLength,W.STREAM_READ),W.readPixels(X,se,te,ie,Te.convert(kt),Te.convert(st),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(W.READ_FRAMEBUFFER,ft);let jt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await qd(W,jt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,hn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ue),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(hn),W.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,se=0){let te=Math.pow(2,-se),ie=Math.floor(R.image.width*te),Ue=Math.floor(R.image.height*te),et=X!==null?X.x:0,Fe=X!==null?X.y:0;Ve.setTexture2D(R,0),me.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,se,0,0,et,Fe,ie,Ue),me.unbindTexture()},this.copyTextureToTexture=function(R,X,se=null,te=null,ie=0,Ue=0){let et,Fe,We,ft,_t,kt,st,Pt,hn,jt=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(se!==null)et=se.max.x-se.min.x,Fe=se.max.y-se.min.y,We=se.isBox3?se.max.z-se.min.z:1,ft=se.min.x,_t=se.min.y,kt=se.isBox3?se.min.z:0;else{let Dt=Math.pow(2,-ie);et=Math.floor(R.width*Dt),Fe=Math.floor(R.height*Dt),R.isDataArrayTexture?We=jt.depth:R.isData3DTexture?We=Math.floor(jt.depth*Dt):We=1,ft=0,_t=0,kt=0}te!==null?(st=te.x,Pt=te.y,hn=te.z):(st=0,Pt=0,hn=0);let Xt=Te.convert(X.format),Cn=Te.convert(X.type),tt;X.isData3DTexture?(Ve.setTexture3D(X,0),tt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ve.setTexture2DArray(X,0),tt=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(X,0),tt=W.TEXTURE_2D),me.activeTexture(W.TEXTURE0),me.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),me.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),me.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Fn=me.getParameter(W.UNPACK_ROW_LENGTH),Bt=me.getParameter(W.UNPACK_IMAGE_HEIGHT),Xa=me.getParameter(W.UNPACK_SKIP_PIXELS),In=me.getParameter(W.UNPACK_SKIP_ROWS),Wo=me.getParameter(W.UNPACK_SKIP_IMAGES);me.pixelStorei(W.UNPACK_ROW_LENGTH,jt.width),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,jt.height),me.pixelStorei(W.UNPACK_SKIP_PIXELS,ft),me.pixelStorei(W.UNPACK_SKIP_ROWS,_t),me.pixelStorei(W.UNPACK_SKIP_IMAGES,kt);let Ma=R.isDataArrayTexture||R.isData3DTexture,Ka=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Dt=je.get(R),En=je.get(X),Mi=je.get(Dt.__renderTarget),Qt=je.get(En.__renderTarget);me.bindFramebuffer(W.READ_FRAMEBUFFER,Mi.__webglFramebuffer),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let xn=0;xn<We;xn++)Ma&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.get(R).__webglTexture,ie,kt+xn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.get(X).__webglTexture,Ue,hn+xn)),W.blitFramebuffer(ft,_t,ft+et,_t+Fe,st,Pt,st+et,Pt+Fe,W.DEPTH_BUFFER_BIT,W.NEAREST);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||je.has(R)){let Dt=je.get(R),En=je.get(X);me.bindFramebuffer(W.READ_FRAMEBUFFER,V),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,K);for(let Mi=0;Mi<We;Mi++)Ma?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.__webglTexture,ie,kt+Mi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,ie),Ka?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,En.__webglTexture,Ue,hn+Mi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,En.__webglTexture,Ue),ie!==0?W.blitFramebuffer(ft,_t,ft+et,_t+Fe,st,Pt,st+et,Pt+Fe,W.COLOR_BUFFER_BIT,W.NEAREST):Ka?W.copyTexSubImage3D(tt,Ue,st,Pt,hn+Mi,ft,_t,et,Fe):W.copyTexSubImage2D(tt,Ue,st,Pt,ft,_t,et,Fe);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ka?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(tt,Ue,st,Pt,hn,et,Fe,We,Xt,Cn,jt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(tt,Ue,st,Pt,hn,jt.width,jt.height,We,Xt,jt.data):W.texSubImage3D(tt,Ue,st,Pt,hn,et,Fe,We,Xt,Cn,jt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ue,st,Pt,et,Fe,Xt,Cn,jt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ue,st,Pt,jt.width,jt.height,Xt,jt.data):W.texSubImage2D(W.TEXTURE_2D,Ue,st,Pt,et,Fe,Xt,Cn,jt);me.pixelStorei(W.UNPACK_ROW_LENGTH,Fn),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Bt),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Xa),me.pixelStorei(W.UNPACK_SKIP_ROWS,In),me.pixelStorei(W.UNPACK_SKIP_IMAGES,Wo),Ue===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(tt),me.unbindTexture()},this.initRenderTarget=function(R){je.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){F=0,H=0,ee=null,me.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};function Of(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,c=new rn;c.morphTargetsRelative=o;let u=0;for(let l=0;l<n.length;++l){let m=n[l],f=0,p=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in m.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(m.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in m.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[h].length!==n[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(m.morphAttributes[h]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let h;if(t)h=m.index.count;else if(m.attributes.position!==void 0)h=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,h,l),u+=h}}if(t){let l=0,m=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let h=0;h<p.count;++h)m.push(p.getX(h)+l);l+=n[f].attributes.position.count}c.setIndex(m)}for(let l in s){let m=Ff(s[l]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,m)}for(let l in r){let m=r[l][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<m;++f){let p=[];for(let x=0;x<r[l].length;++x)p.push(r[l][x][f]);let h=Ff(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(h)}}}return c}function Ff(n){let e,t,i,a=-1,s=0;for(let u=0;u<n.length;++u){let l=n[u];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=l.isInterleavedBufferAttribute?Vn:l.gpuType;if(a===-1&&(a=m),a!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let r=new e(s),o=new qn(r,t,i),c=0;for(let u=0;u<n.length;++u){let l=n[u];if(l.isInterleavedBufferAttribute){let m=c/t;for(let f=0,p=l.count;f<p;f++)for(let h=0;h<t;h++){let x=l.getComponent(f,h);o.setComponent(f+m,h,x)}}else r.set(l.array,c);c+=l.count*t}return a!==void 0&&(o.gpuType=a),o}var jx=new Float64Array(1),GM=new Int32Array(jx.buffer);var ga=n=>()=>(n=n*16807%2147483647,(n-1)/2147483646),St=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),vt=n=>(n=St(n),n*n*(3-2*n)),Se=(n,e,t)=>n+(e-n)*t,Bf=new Map;function d(n,e=.75,t,i=1,a=0){let s=n+e+t+i+a,r=Bf.get(s);return r||(r=new Lt({color:n,roughness:e,metalness:a}),t&&(r.emissive=new pt(t),r.emissiveIntensity=i),Bf.set(s,r)),r}function Q(n,e,t=0,i=0,a=0,s,r=!0){let o=new Wt(n,e);return o.position.set(t,i,a),o.castShadow=r,o.receiveShadow=!0,s?.add(o),o}var _=(n,e,t,i,a,s,r,o)=>Q(new Vi(n,e,t),i,a,s,r,o),U=(n,e,t,i,a,s,r,o,c=16)=>Q(new tn(n,e,t,c),i,a,s,r,o),J=(n,e,t,i,a,s,r=20)=>Q(new nn(n,r,Math.max(8,r*.7)),e,t,i,a,s);function Ye(n,e,t,i,a=16){let s=new Wi(n.map(r=>new B(...r)));return Q(new co(s,a,e,8),t,0,0,0,i)}function on(n,e,t,i){let a=document.createElement("canvas");a.width=n,a.height=e,t(a.getContext("2d"),n,e);let s=new jr(a);return s.colorSpace=Bn,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Gs,s.repeat.set(...i)),s}var fn=(n,e=.85)=>new Lt({map:n,roughness:e});function ur(n,e,t,i,a,s="bold 90px Georgia, serif"){let r=on(512,Math.round(512*t/e),(c,u,l)=>{a&&(c.fillStyle=a,c.fillRect(0,0,u,l)),c.fillStyle=i,c.font=s,c.textAlign="center",c.textBaseline="middle",c.fillText(n,u/2,l/2,u*.94)}),o=new Lt({map:r,transparent:!a,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2});return new Wt(new ut(e,t),o)}var Hf=null;function pn(n,e,t=.6){Hf??=on(128,128,a=>{let s=a.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=s,a.fillRect(0,0,128,128)});let i=new Vr(new Zs({map:Hf,color:n,transparent:!0,opacity:t,depthWrite:!1,blending:mo}));return i.scale.setScalar(e),i}function ci(n,e,t,i,a=60,s=0,r=3){let o=on(2048,1024,(u,l,m)=>{let f=u.createLinearGradient(0,0,0,m);f.addColorStop(.415,n),f.addColorStop(.465,e),f.addColorStop(.52,t),u.fillStyle=f,u.fillRect(0,0,l,m);let p=ga(r*97+11);u.fillStyle="#fff";for(let h=0;h<s;h++)u.globalAlpha=.2+p()*.8,u.beginPath(),u.arc(p()*l,m*.3+p()*m*.2,p()*1.4,0,7),u.fill();u.globalAlpha=1,u.globalAlpha=.42;for(let h=0;h<a*.7;h++){let x=p()*l,g=m*(.36+p()*.13),b=10+p()*20;for(let y=0;y<16;y++){let T=x+(p()-.5)*b*5,v=g+(p()-.5)*b*.9,S=b*(.4+p()*.8),E=u.createRadialGradient(T,v,0,T,v,S);E.addColorStop(0,i),E.addColorStop(1,i.slice(0,7)+"00"),u.fillStyle=E,u.fillRect(T-S,v-S,S*2,S*2)}}}),c=new Wt(new nn(400,48,32),new gi({map:o,side:kn,fog:!1,toneMapped:!1}));return c.renderOrder=-10,c.userData.noHolo=!0,c}function Gf(n){n.updateMatrixWorld(!0);let e=n.matrixWorld.clone().invert(),t=new Map,i=[];return n.traverse(a=>{let s=a;if(!s.isMesh||s.isInstancedMesh||s.userData.keep||Array.isArray(s.material))return;let r=s.geometry.clone();r.index&&(r=r.toNonIndexed());for(let c of Object.keys(r.attributes))["position","normal","uv"].includes(c)||r.deleteAttribute(c);r.applyMatrix4(e.clone().multiply(s.matrixWorld));let o=t.get(s.material);o||t.set(s.material,o={g:[],cast:!1}),o.g.push(r),o.cast||=s.castShadow,i.push(s)}),i.forEach(a=>a.removeFromParent()),t.forEach((a,s)=>{let r=Of(a.g,!1);if(!r)return;let o=new Wt(r,s);o.castShadow=a.cast,o.receiveShadow=!0,n.add(o)}),n}var Yx=["Pendek Rapi","Belah Samping","Belah Tengah","Klimis Sisir Belakang","Cepak","Botak","Spike Anime","Mohawk","Keriting Pendek","Afro","Jambul Pompadour","Undercut","Poni Rata","Poni Miring","Bob Pendek","Bob Keriting","Lurus Sebahu","Lurus Panjang","Panjang Bergelombang","Keriting Panjang","Ekor Kuda Tinggi","Ekor Kuda Rendah","Ekor Samping","Kuncir Dua","Kepang Satu","Kepang Dua","Cepol Atas","Cepol Dua","Cepol Rendah","Gimbal Dreadlock","Shaggy Acak","Mullet","Jamur (Bowl)","Gondrong Pria","Samurai Top Knot","Pixie Cut","Hime Cut","Hijab Segi Empat","Hijab Panjang","Hijab Syar'i"],a0=[["Hitam Pekat","#17110f"],["Cokelat Tua","#35200f"],["Cokelat Madu","#8a5526"],["Cokelat Kayu","#6b3a1f"],["Pirang Emas","#d9a93f"],["Pirang Platinum","#efe3b8"],["Merah Tembaga","#b0481c"],["Merah Marun","#741a24"],["Merah Api","#e0302a"],["Oranye Senja","#f08030"],["Uban Putih","#eceae4"],["Abu Perak","#a9adb8"],["Abu Arang","#4c4f5a"],["Biru Malam","#1c2f6e"],["Biru Langit","#46a6e8"],["Tosca","#1aa79c"],["Hijau Zamrud","#1d8a4e"],["Hijau Mint","#8fd9b0"],["Ungu Anggur","#5b2a86"],["Lavender","#b59ae0"],["Pink Sakura","#f4a0c0"],["Magenta","#d0268a"],["Rose Gold","#d89a8a"],["Kuning Lemon","#f3d63a"],["Krem Mocca","#bfa083"]],XM=Yx.length*a0.length;var s0=[["Kuning Langsat","#e8b890"],["Sawo Matang","#c4906a"],["Cokelat","#a06a44"],["Gelap","#70462e"],["Cerah","#f2cfb0"],["Zaitun","#cfa274"]];var Ci={name:"Budi",gender:"pria",skin:1,hairStyle:6,hairColor:0,outfit:"kemeja",top:"#2f6fd0",bottom:"#26304a",hat:"none",tool:"none",glasses:!1,mustache:!1},ba={name:"Sari",gender:"wanita",skin:0,hairStyle:20,hairColor:1,outfit:"dress",top:"#e0567a",bottom:"#7a2f55",hat:"none",tool:"none",glasses:!1,mustache:!1},r0={name:"Joni",gender:"pria",skin:2,hairStyle:30,hairColor:12,outfit:"kaos",top:"#2b2b30",bottom:"#18181c",hat:"ninja",tool:"kantong",glasses:!1,mustache:!0};function ls(n){let e=Math.abs(Math.floor(n))%2147483646+1,t=()=>(e=e*16807%2147483647,(e-1)/2147483646);return t(),t(),t}var i0=["#2f6fd0","#d04a3a","#2e9a62","#e6a12c","#8a4fc0","#28a0b0","#e8e4da","#4a4f66","#c95c8c","#7a5230"];function eh(n,e){let t=ls(n*131+7),i=e??(t()>.5?"pria":"wanita"),a=[12,13,14,16,17,18,20,22,23,25,26,27,35,36,37,38],s=[0,1,2,3,4,6,8,10,11,30,32,33],r=i==="wanita"?a:i==="pria"?s:[...s,...a.slice(0,8)];return{name:"Warga",gender:i,skin:Math.floor(t()*s0.length),hairStyle:r[Math.floor(t()*r.length)],hairColor:Math.floor(t()*4),outfit:i==="wanita"?t()>.5?"dress":"kemeja":t()>.5?"kaos":"kemeja",top:i0[Math.floor(t()*i0.length)],bottom:i0[Math.floor(t()*i0.length)],hat:"none",tool:"none",glasses:t()>.85,mustache:!1}}var th=[["rumah","Rumah","\u{1F3E0}"],["rumahMewah","Rumah Mewah","\u{1F3F0}"],["ruko","Ruko","\u{1F3EA}"],["gedung","Gedung Perkantoran","\u{1F3E2}"],["sekolah","Sekolah & Ruang Kelas","\u{1F3EB}"],["kepsek","Kantor Kepala Sekolah","\u{1F393}"],["polisi","Kantor Polisi","\u{1F693}"],["penjara","Penjara","\u26D3\uFE0F"],["rumahSakit","Rumah Sakit","\u{1F3E5}"],["bengkel","Bengkel","\u{1F527}"],["pasar","Pasar","\u{1F9FA}"],["kota","Jalan Kota","\u{1F3D9}\uFE0F"],["restoran","Restoran & Dapur","\u{1F35C}"],["bank","Bank","\u{1F3E6}"],["istana","Istana","\u{1F451}"],["pabrik","Pabrik","\u{1F3ED}"],["pelabuhan","Pelabuhan","\u2693"],["bandara","Bandara","\u{1F6EB}"],["pantai","Pantai","\u{1F3D6}\uFE0F"],["sawah","Sawah & Desa","\u{1F33E}"],["hutan","Hutan","\u{1F332}"],["stadion","Stadion","\u{1F3DF}\uFE0F"],["studio","Studio & Panggung","\u{1F3AC}"],["lab","Laboratorium","\u{1F9EA}"],["angker","Rumah Tua Angker","\u{1F47B}"]],Jx=["Modern","Klasik Eropa","Mewah Emas","Nusantara","Minimalis"],Zx=["Pagi Cerah","Sore Biru Lembut","Malam Berlampu","Malam Biru Lembut"],qM=th.length*Jx.length*Zx.length*2;function o0(n){return th.findIndex(t=>t[0]===n.type)*40+n.style*8+n.mood*2+(n.inside?1:0)+1}var zf=n=>th.find(e=>e[0]===n)[1];var Vf=[["Keamanan & Hukum",`Polisi|seragam|#7a6a48|#3f3626|polisi|borgol|polisi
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
Pertapa Sakti|jubah|#e8e0cc|#c8bc9c|sorban|tongkat|hutan`]],Ji=Vf.flatMap(([n,e])=>e.split(`
`).map(t=>{let[i,a,s,r,o,c,u]=t.split("|");return{id:0,name:i,category:n,outfit:a,top:s,bottom:r,hat:o,tool:c,place:u}})).map((n,e)=>({...n,id:e})),JM=Vf.map(n=>n[0]),xa=n=>Ji.find(e=>e.name===n)??Ji[0];function c0(n,e){return{...n,outfit:e.outfit,top:e.top,bottom:e.bottom,hat:e.hat,tool:e.tool}}function l0(n){let e=ls(n.id*77+5),t=/Pramugari|Aktris|Bidan|Ratu|Putri|Sekretaris|Jamu|Penyanyi|Penari|Perawat|Guru TK|Pemetik|Desainer|Penata|Kain|Sayur/.test(n.name),i=/Murid/.test(n.name)?"anak":t?"wanita":"pria",a=t?[14,16,17,20,24,26,37,38]:[0,1,3,4,10,11];return c0({name:n.name,gender:i,skin:Math.floor(e()*6),hairStyle:a[Math.floor(e()*a.length)],hairColor:Math.floor(e()*4),outfit:"kemeja",top:"#fff",bottom:"#000",hat:"none",tool:"none",glasses:e()>.82,mustache:!t&&i!=="anak"&&e()>.82},n)}var $i=8,Da=88,Zi=[{title:"Dituduh Mencuri",vehicle:"mobilPolisi",beats:`establish|T|Pagi yang tenang sebelum badai datang||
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
ending|kota|Terima kasih, warga kampung!|h|Terima kasih semuanya! Jangan lupa subscribe!`}];var Wf=["Drama Hangat","Thriller Seram"],$x=Zi.length*Ji.length*Wf.length,ev=Zi.map(n=>n.title);function Xf(n){let e=Math.max(0,Math.min($x-1,Math.floor(n)-1)),t=e%Zi.length,i=Math.floor(e/Zi.length),a=Zi[t],s=Math.floor(i/Ji.length),r=Ji[i%Ji.length],o=a.job?xa(a.job):r,c=a.job&&r.name!==a.job?` (bersama ${r.name})`:"";return{number:e+1,plot:t,nuance:s,profession:r,vehicle:a.vehicle,title:`${a.title} \u2014 ${o.name}${c} \xB7 ${Wf[s]}`}}var u0=(n,e,t)=>t*Ji.length*Zi.length+e*Zi.length+n+1;function nh(n){let e=Zi[n.plot].job;return e?xa(e):n.profession}function Kf(n,e,t,i){let a=ls(n.number*13+3),s=t??Math.floor(a()*5),r=nh(n),o=n.nuance===1,c=l=>l.replace(/\{hero\}/g,e.hero).replace(/\{friend\}/g,e.friend).replace(/\{villain\}/g,e.villain).replace(/\{job\}/g,r.name);return Zi[n.plot].beats.split(`
`).map((l,m)=>{let[f,p,h,x,g]=l.split("|"),b=p==="H"?"rumah":p==="R"?"rumahMewah":p==="M"?"pasar":p==="T"?"kota":p==="W"?r.place:p,y=["talk","teach","study","work","repair","sad","discover","investigate","apologize"],T=["kota","pasar","pantai","sawah","hutan","pelabuhan","bandara","stadion"],v=f!=="establish"&&f!=="drive"&&f!=="arrive"&&y.includes(f)&&!T.includes(b),S=b==="sekolah"&&["study","teach","accuse","sad","help","apologize","praise","confront"].includes(f),E=m<3?0:m<9?2:0;return o&&(E=2),n.plot===25&&(E=2),n.plot===26&&(E=2),b==="angker"&&(E=o?3:2),{action:f,place:{type:b,style:s,mood:E,inside:v||S||b==="kepsek"},caption:c(h),speaker:x||"",line:c(g||""),vehicle:i??Zi[n.plot].vehicle}})}var ot=.4,Qx=new B(0,1,0),us=(n,e,t,i,a,s,r)=>Q(new $a(n,e,4,10),t,i,a,s,r);function e_(n,e,t){let i=d(t,.7),a=d("#e6b04a",.5),s=ga(e*31+3),r=(h=1.25,x=-.5,g=1.05)=>{let b=Q(new nn(ot*g,28,14,0,Math.PI*2,0,h),i,0,0,0,n);return b.rotation.x=x,b},o=(h,x,g,b)=>J(b,i,h,x,g,n,10),c=(h,x=ot*1.1)=>{let g=i.clone();g.side=Ft,Q(new tn(ot*1.05,x,h,24,1,!0,Math.PI*.55,Math.PI*.9),g,0,-h/2+.05,-.02,n)},u=(h=0,x=7,g=.14)=>{for(let b=0;b<x;b++){let y=b/(x-1)-.5;us(.045,g+h*y*.25,i,y*.56,.27-h*y*.08,Math.cos(y*1.6)*ot*.95,n).rotation.set(-.35,0,h*.6)}},l=(h,x,g=1.15)=>{for(let b=0;b<h;b++){let y=s()*g,T=s()*6.28,v=new B(Math.sin(y)*Math.sin(T),Math.cos(y),Math.sin(y)*Math.cos(T)).applyAxisAngle(new B(1,0,0),-.45);Q(new mt(.07,x,6),i,v.x*ot*1.04,v.y*ot*1.04,v.z*ot*1.04,n).quaternion.setFromUnitVectors(Qx,v.clone().add(new B(s()-.5,-.3,.3)).normalize())}},m=(h,x,g=ot*1.02,b=0)=>{for(let y=0;y<h;y++){let T=1-y/h*1.5,v=Math.sqrt(Math.max(0,1-T*T)),S=y*2.399,E=Math.sin(S)*v,M=Math.cos(S)*v;M>.55&&T<.62||T<b||o(E*g,T*g,M*g,x)}},f=(h,x,g,b)=>{let y=new Wi(h.map(T=>new B(...T)));for(let T=0;T<x;T++){let v=T/(x-1),S=y.getPoint(v);o(S.x,S.y,S.z,g+(b-g)*v)}},p=(h,x,g)=>{for(let b=0;b<9;b++)o(h+(b%2?.03:-.03),-.12-b*(g/9),x,.095-b*.005);o(h,-.14-g,x,.04),J(.05,a,h,-.09-g,x,n,8)};switch(e){case 0:r(),l(14,.1,.7);break;case 1:r();{let h=o(.13,.33,.17,.2);h.scale.set(1.5,.6,1),h.rotation.z=-.3}break;case 2:r(),[-1,1].forEach(h=>{let x=o(h*.19,.3,.2,.18);x.scale.set(1.1,.65,1),x.rotation.z=-h*.5});break;case 3:r(1.3,-.75,1.07),o(0,.3,-.12,.32).scale.set(1.1,.7,1.15);break;case 4:r(1.15,-.45,1.015);break;case 5:break;case 6:r(),l(60,.24);break;case 7:for(let h=0;h<11;h++){let x=-.6+h*.25,g=Q(new mt(.075,.28,6),i,0,Math.cos(x)*ot*1.12,-Math.sin(x)*ot*1.12,n);g.rotation.x=-x}r(1,-.4,1.01);break;case 8:r(),m(90,.075);break;case 9:m(150,.14,ot*1.28,-.3),r(1.2);break;case 10:r(),o(0,.4,.2,.24).scale.set(1.2,.85,1),o(0,.47,.3,.13);break;case 11:{let h=r(1.2,-.45,1.01);h.material=d(t,1),o(.04,.37,.05,.26).scale.set(1.15,.65,1.3)}break;case 12:r(),u(0,8),c(.35);break;case 13:r(),u(1,7),c(.3);break;case 14:r(1.35),u(0,7,.1),c(.45,ot*1.2),[-1,1].forEach(h=>f([[h*.38,.1,.1],[h*.43,-.2,.08],[h*.33,-.34,.14]],5,.11,.08));break;case 15:r(),m(100,.095,ot*1.12,-.6),[-1,1].forEach(h=>f([[h*.4,0,.1],[h*.45,-.32,.05]],4,.12,.11));break;case 16:r(1.3),c(.7),[-1,1].forEach(h=>us(.07,.45,i,h*.4,-.2,.05,n));break;case 17:r(1.3),c(1.15,ot*1.2),[-1,1].forEach(h=>us(.07,.8,i,h*.41,-.35,.02,n));break;case 18:r(1.3),c(.85),[-1,0,1].forEach(h=>f([[h*.36,0,h?-.05:-.42],[h*.47,-.3,h?-.12:-.5],[h*.36,-.55,h?-.05:-.42],[h*.46,-.85,h?-.12:-.5]],13,.13,.08));break;case 19:r(1.3),m(80,.11,ot*1.1);for(let h=0;h<70;h++){let x=Math.PI*.45+s()*Math.PI*1.1;o(Math.sin(x)*(.4+s()*.14),-s()*.8,Math.cos(x)*.42,.11)}break;case 20:r(1.3),u(1,6),f([[0,.3,-.36],[0,.42,-.6],[0,.05,-.68],[0,-.45,-.58]],14,.15,.05),J(.08,a,0,.32,-.4,n,8);break;case 21:r(1.35),u(.6,6),f([[0,-.18,-.38],[0,-.5,-.46],[0,-.85,-.38]],10,.15,.05),J(.08,a,0,-.17,-.4,n,8);break;case 22:r(1.3),u(-1,6),f([[.36,.2,-.12],[.58,.05,-.05],[.54,-.4,.05],[.45,-.65,.1]],13,.14,.05),J(.08,a,.4,.19,-.1,n,8);break;case 23:r(1.3),u(0,7),[-1,1].forEach(h=>{f([[h*.38,.12,-.1],[h*.56,-.05,-.08],[h*.52,-.55,-.04]],10,.14,.05),J(.07,a,h*.41,.1,-.1,n,8)});break;case 24:r(1.3),u(.8,6),p(.28,-.32,.75);break;case 25:r(1.3),u(0,7),p(-.4,-.06,.65),p(.4,-.06,.65);break;case 26:r(),u(.7,6),o(0,.53,-.06,.19);{let h=Q(new ct(.12,.03,8,20),a,0,.42,-.05,n);h.rotation.x=Math.PI/2}break;case 27:r(),u(0,7),[-1,1].forEach(h=>{o(h*.34,.4,-.04,.17),J(.05,a,h*.3,.3,.06,n,8)});break;case 28:r(1.35),u(-.7,6),o(0,-.22,-.44,.22);break;case 29:r(1.2);for(let h=0;h<30;h++){let x=Math.PI*.4+h/30*Math.PI*1.2,g=Math.sin(x),b=Math.cos(x);Ye([[g*.22,.38,b*.22],[g*.47,.12,b*.47],[g*(.48+s()*.08),-.25-s()*.35,b*.48]],.038,i,n,8)}break;case 30:r(),l(45,.3,1.5),u(1,5,.2);break;case 31:r(1.2),l(16,.18,.8),c(.6,ot*.9);break;case 32:r(1.45,-.3,1.12),u(0,9,.1);break;case 33:r(1.35),c(.55,ot*1.15),[-1,1].forEach(h=>f([[h*.2,.38,.2],[h*.42,.1,.15],[h*.42,-.35,.05]],8,.1,.08));break;case 34:r(1.2),o(0,.48,-.14,.13),J(.06,d("#b02020"),0,.43,-.12,n,8);{let h=Q(new mt(.07,.3,8),i,0,.62,-.26,n);h.rotation.x=-.9}break;case 35:r(1.15,-.35,1.06),u(1,9,.09),l(10,.12,.6);break;case 36:r(1.3),u(0,9,.13),c(1),[-1,1].forEach(h=>_(.13,.42,.14,i,h*.39,-.12,.16,n));break;case 37:case 38:case 39:{let h=d(t,.85).clone();h.side=Ft;let x=Q(new nn(ot*1.13,32,20,Math.PI*.5+1,Math.PI*2-2),h,0,.01,-.01,n);Q(new nn(ot*1.14,32,10,0,Math.PI*2,0,.95),h,0,.01,-.01,n).rotation.x=-.12;let g=Q(new ct(ot*.88,.075,10,32),h,0,-.03,ot*.6,n);g.scale.y=1.08;let b=e===37?.34:e===38?.65:1.05;if(Q(new tn(ot*.82,ot*(1.2+b*.45),b,28,1,!0),h,0,-.3-b/2,-.04,n),e===37){let y=Q(new mt(.16,.34,4),h,.05,-.55,.42,n);y.rotation.x=Math.PI-.2}J(.035,a,0,-.4,ot*.92,n,8);break}}}function qf(n,e,t){let i=new ne;n.add(i);let a=(o,c=1.14,u=1.25,l=.6)=>{let m=Q(new nn(ot*c,28,12,0,Math.PI*2,0,u),d(o,l),0,.03,0,i);return m.rotation.x=-.2,m},s=(o,c,u,l,m=0,f=c)=>U(f,c,u,d(o,.6),0,l,m,i,28),r=o=>{let c=s(o,.27,.035,.27,.36);c.scale.z=.7,c.rotation.x=.1};switch(e){case"polisi":s("#1c2440",.4,.16,.36,0,.47),s("#1c2440",.47,.06,.47),s("#d8b040",.41,.04,.3),r("#101018"),J(.05,d("#e8c040",.3,void 0,1,.8),0,.39,.43,i,8);break;case"baret":{let o=s("#8a1a1a",.43,.12,.37);o.rotation.z=.2,J(.06,d("#e8c040",.3),.18,.4,.34,i,8)}break;case"proyek":a("#f2c01a"),s("#f2c01a",.52,.04,.22),_(.08,.08,.7,d("#f2c01a"),0,.49,-.04,i);break;case"koki":s("#fafaf6",.34,.3,.48),[-.2,0,.2].forEach(o=>J(.21,d("#fafaf6"),o,.68+(o?0:.06),0,i,14));break;case"perawat":_(.46,.18,.2,d("#fafaf8"),0,.43,.12,i),_(.12,.035,.02,d("#d81e2a"),0,.44,.23,i),_(.035,.12,.02,d("#d81e2a"),0,.44,.23,i);break;case"peci":s("#141216",.35,.24,.42,-.02,.33);break;case"caping":Q(new mt(.85,.36,28),d("#d0a850",.9),0,.5,0,i);break;case"koboi":s("#8a5428",.72,.05,.32),s("#8a5428",.4,.34,.5,0,.3),s("#3d2210",.41,.07,.37);break;case"pemadam":a("#c81e1a",1.17,1.3,.35),s("#c81e1a",.55,.05,.16,-.08),_(.14,.2,.05,d("#f2c01a"),0,.33,.44,i);break;case"pilot":s("#f4f4f0",.4,.14,.38,0,.45),s("#18243c",.41,.07,.3),r("#101018"),_(.2,.05,.02,d("#e8c040",.3),0,.4,.44,i);break;case"astronot":{let o=new Lt({color:"#bfe4ff",transparent:!0,opacity:.22,roughness:.05,metalness:.4});Q(new nn(.6,28,20),o,0,0,.02,i,!1);let c=Q(new ct(.34,.08,10,28),d("#dfe2ea",.4),0,-.47,0,i);c.rotation.x=Math.PI/2;break}case"bisbol":a(t,1.13,1.1),r(t),J(.035,d("#fff"),0,.49,-.1,i,8);break;case"pelaut":s("#f4f4f0",.36,.17,.43,0,.42),s("#1e2e6a",.37,.05,.34);break;case"toga":a("#17151c",1.1,.9),_(.75,.05,.75,d("#17151c"),0,.48,0,i),Ye([[0,.52,0],[.34,.52,.3],[.38,.2,.33]],.015,d("#f2c01a"),i);break;case"mahkota":{let o=d("#f2c438",.25,"#7a5a00",.3,.8);U(.3,.3,.14,o,0,.44,0,i,20);for(let c=0;c<8;c++){let u=c/8*6.283;Q(new mt(.06,.18,8),o,Math.sin(u)*.27,.59,Math.cos(u)*.27,i),J(.035,d(c%2?"#d01e3a":"#1e60d0",.2),Math.sin(u)*.31,.45,Math.cos(u)*.31,i,8)}}break;case"balap":a(t,1.2,1.45,.25);{let o=Q(new ct(ot*1.17,.05,8,40),d("#e8efe8",.3),0,.17,-.05,i);o.rotation.x=Math.PI/2-.2}break;case"blangkon":a("#4a2a14",1.11,1.15,.9),J(.12,d("#4a2a14"),0,.02,-.47,i,10);{let o=Q(new ct(ot*1.04,.05,8,40),d("#c89838"),0,.25,-.03,i);o.rotation.x=Math.PI/2-.2}break;case"sorban":for(let o=0;o<3;o++){let c=Q(new ct(.33-o*.07,.1,10,28),d("#f4f0e4"),0,.3+o*.1,-.02,i);c.rotation.x=Math.PI/2-.1+o%2*.12}break;case"ninja":a("#111118",1.12,1.35);{let o=Q(new tn(ot*1.04,ot*.9,.24,28,1,!0),d("#111118"),0,-.22,0,i);o.material=d("#111118").clone(),o.material.side=Ft}break;case"penyihir":s("#24144a",.68,.04,.32),Q(new mt(.38,.8,24),d("#24144a"),0,.72,-.02,i),s("#f2c01a",.37,.06,.38);break;case"jerami":s("#d9b566",.66,.05,.33),s("#d9b566",.38,.24,.45,0,.32),s("#b0302a",.39,.06,.37);break}}function t_(n){let e=new ne,t=d("#b8c0cc",.3,void 0,1,.7),i=d("#8a5a2a"),a=d("#18181c",.5),s=d("#f4f4f0");switch(n){case"stetoskop":{let r=Q(new ct(.07,.014,6,20),a,0,0,0,e);J(.05,t,0,-.1,0,e,10)}break;case"buku":_(.24,.3,.07,d("#b0302a"),0,0,.05,e),_(.22,.28,.072,s,.02,0,.05,e);break;case"kapur":_(.04,.16,.04,s,0,.04,.03,e);break;case"tongkat":U(.025,.03,.8,a,0,-.15,.03,e);break;case"borgol":[-.07,.07].forEach(r=>Q(new ct(.065,.014,6,20),t,r,-.05,.03,e));break;case"palu":U(.022,.022,.4,i,0,.08,.03,e),_(.2,.09,.09,t,0,.3,.03,e);break;case"kunci":_(.05,.36,.03,t,0,.08,.04,e),Q(new ct(.065,.025,6,16,4.6),t,0,.3,.04,e);break;case"sapu":U(.022,.022,1.3,i,0,-.15,.05,e),Q(new mt(.17,.35,10),d("#c8a040"),0,-.82,.05,e);break;case"spatula":U(.018,.018,.32,i,0,.06,.06,e),_(.13,.15,.015,t,0,.28,.06,e);break;case"kamera":_(.28,.18,.12,a,0,.02,.1,e),U(.065,.065,.1,t,0,.02,.2,e).rotation.x=Math.PI/2;break;case"mikrofon":U(.025,.035,.2,a,0,.06,.05,e),J(.065,t,0,.2,.05,e,10);break;case"laptop":_(.36,.02,.26,t,0,0,.14,e);{let r=_(.36,.25,.02,a,0,.12,.27,e);r.rotation.x=.2}break;case"gitar":{let r=J(.2,i,-.2,-.05,.14,e,16);r.scale.z=.35;let o=_(.55,.05,.04,d("#3a2210"),.16,.08,.14,e);o.rotation.z=.35,J(.06,a,-.2,-.05,.2,e,10).scale.z=.2}break;case"bola":J(.16,s,0,-.04,.1,e,16);for(let r=0;r<6;r++)J(.045,a,Math.sin(r*1.05)*.14,-.04+Math.cos(r*1.05)*.14,.14,e,6);break;case"pancing":Ye([[0,-.2,0],[.2,.5,.2],[.5,1,.45]],.015,i,e),U(.004,.004,.9,s,.5,.55,.45,e,4);break;case"cangkul":U(.025,.025,1.1,i,0,0,.05,e),_(.26,.2,.04,t,0,.56,.12,e).rotation.x=.7;break;case"koper":_(.42,.3,.13,d("#4a2a14"),0,-.22,0,e),_(.16,.05,.05,a,0,-.05,0,e);break;case"selang":Ye([[0,0,0],[.05,0,.3],[0,-.5,.2],[-.3,-.7,0]],.04,d("#c8a838"),e),U(.03,.06,.2,t,0,0,.12,e).rotation.x=Math.PI/2;break;case"gunting":[-1,1].forEach(r=>{let o=_(.03,.24,.015,t,0,.08,.05,e);o.rotation.z=r*.3,Q(new ct(.04,.012,6,14),a,r*.05,-.07,.05,e)});break;case"kuas":U(.015,.015,.36,i,0,.08,.05,e),J(.04,d("#e0302a"),0,.28,.05,e,8).scale.y=1.8;break;case"suntik":U(.035,.035,.2,d("#cfe8ff",.1),0,.04,.05,e),U(.004,.004,.14,t,0,.2,.05,e,4);break;case"nampan":U(.27,.27,.025,t,0,.03,.14,e),[-.1,.1].forEach(r=>{U(.065,.05,.14,d(r<0?"#e8702a":"#7a3a1a",.3),r,.11,.14,e)});break;case"teropong":[-.05,.05].forEach(r=>U(.045,.055,.2,a,r,.03,.1,e).rotation.x=Math.PI/2);break;case"senter":U(.05,.035,.24,a,0,0,.12,e).rotation.x=Math.PI/2,J(.04,d("#fff6c0",.2,"#ffe870",2),0,0,.25,e,8);break;case"uang":for(let r=0;r<4;r++)_(.22,.012,.12,d(r%2?"#c83a4a":"#3a7ad0"),r*.012,r*.016,.08,e).rotation.y=r*.12;break;case"kantong":J(.19,d("#8a6a3a",.95),0,-.16,.02,e,14),U(.06,.1,.1,d("#8a6a3a"),0,.02,.02,e);break;case"peta":_(.4,.28,.01,d("#e8d4a0"),0,.05,.12,e),Ye([[-.12,-.02,.13],[0,.1,.13],[.12,.05,.13]],.008,d("#c02020"),e,8);break;case"pedang":_(.06,.75,.02,t,0,.46,.04,e),_(.24,.05,.05,d("#c8a030"),0,.08,.04,e),U(.028,.028,.16,a,0,-.02,.04,e);break;case"tablet":_(.26,.34,.025,a,0,.04,.1,e),_(.22,.29,.027,d("#4ab0f0",.2,"#1a6ac0",.6),0,.04,.1,e);break}return e}function _a(n){let e=new ne,t=new ne;e.add(t);let i={},a=d(s0[n.skin%s0.length][1],.62),s=d(n.top,.72),r=d(n.bottom,.78),o=d("#1a120e",.5),c=d("#ffffff",.35,"#666666",.35),u=d("#e8c040",.3,void 0,1,.7),l=n.outfit,m=n.gender==="wanita",f=l==="dress"||l==="gamis"||m&&l==="seragam",p=l==="olahraga",h=[],x=[-1,1].map(Z=>{let ve=new ne;ve.position.set(Z*.14,1,0),t.add(ve),us(.1,.32,l==="gamis"?d(n.bottom):r,0,-.23,0,ve);let Xe=new ne;Xe.position.y=-.46,ve.add(Xe),h.push(Xe),us(.085,.3,p?a:r,0,-.2,0,Xe);let Ge=l==="zirah"||l==="astronot"||n.hat==="pemadam";return J(.12,d(l==="astronot"?"#c8ccd6":l==="olahraga"?"#f4f4f0":"#221814",.4),0,-.45,.06,Xe,14).scale.set(.95,Ge?.95:.65,1.45),ve}),g=(Z,ve,Xe=t)=>{let Ge=Q(new oo(Z.map(([rt,yt])=>new be(rt,yt)),24),ve,0,0,0,Xe);return Ge.scale.z=.74,Ge},b=m?.9:1;g([[0,.93],[.27*b,.95],[.27*b,1.1],[.24*b,1.24],[.31*b,1.46],[.32*b,1.6],[.22,1.7],[.09,1.74],[0,1.74]],s),U(.265*b,.27*b,.14,r,0,1,0,t,24).scale.z=.76,U(.095,.1,.14,a,0,1.76,0,t,12);let y=(Z,ve,Xe,Ge,rt=0,yt=.235)=>_(Z,ve,.025,Xe,rt,Ge,yt,t),T=(Z,ve=0)=>{for(let Xe=0;Xe<4;Xe++)J(.022,Z,ve,1.56-Xe*.13,.245-(Xe>1?.035:0),t,8)},v=(Z,ve)=>{let Xe=Q(new tn(.26,ve,1.12-Z,28,1,!0),(l==="gamis"||l==="jubah"?s:r).clone(),0,(1.12+Z)/2,0,t);Xe.material.side=Ft,Xe.scale.z=.82};if(l==="dress"?v(.45,.52):l==="gamis"?v(.12,.46):f&&v(.55,.36),l==="kemeja"||l==="seragam")[-1,1].forEach(Z=>{y(.13,.07,c,1.66,Z*.08,.215).rotation.set(-.35,0,-Z*.5)}),T(l==="seragam"?u:c),U(.275*b,.275*b,.06,o,0,1.06,0,t,24).scale.z=.78,l==="seragam"&&([-1,1].forEach(Z=>{_(.2,.04,.14,d(n.bottom),Z*.25,1.69,0,t),y(.12,.1,d(n.top,.9),1.44,Z*.15,.24)}),J(.035,u,-.15,1.52,.26,t,8),n.gender==="anak"&&y(.07,.22,r,1.52,0,.255));else if(l==="jas")y(.17,.4,c,1.51,0,.228),y(.06,.32,d("#a81e2a"),1.47,0,.247),[-1,1].forEach(Z=>y(.08,.4,d(n.top,.5),1.49,Z*.11,.25).rotation.z=-Z*.22),T(o,0);else if(l==="kaos"){let Z=Q(new ct(.1,.025,8,24),d(n.bottom),0,1.73,0,t);Z.rotation.x=Math.PI/2}else if(l==="jubah")v(.35,.44),y(.14,.62,c,1.4,0,.228),[-1,1].forEach(Z=>y(.1,.75,s,1.32,Z*.14,.245));else if(l==="overall")y(.32,.3,r,1.3,0,.235),[-1,1].forEach(Z=>y(.06,.34,r,1.57,Z*.13,.23).rotation.x=-.2),T(u);else if(l==="rompi"){let Z=d(n.top,.6,n.top,.12);[-1,1].forEach(ve=>y(.17,.52,Z,1.38,ve*.16,.245)),y(.52,.05,d("#e8efe8",.3,"#aaaaaa",.6),1.3,0,.262),y(.12,.5,c,1.42,0,.228)}else if(l==="apron")y(.34,.34,c,1.34,0,.245),_(.46,.55,.03,c,0,.9,.27,t),y(.5,.05,d(n.bottom),1.17,0,.27);else if(l==="zirah"){let Z=d(n.top,.25,void 0,1,.75);g([[.29,1.08],[.34,1.42],[.35,1.6],[.2,1.71]],Z).scale.z=.8,[-1,1].forEach(ve=>J(.15,Z,ve*.36,1.64,0,t,14)),J(.07,u,0,1.45,.29,t,10),_(.4,.4,.04,r,0,.86,.22,t)}else l==="astronot"?(g([[0,.92],[.33,.98],[.33,1.2],[.38,1.5],[.33,1.68],[.1,1.76]],s),y(.28,.2,d("#8a909c",.4),1.4,0,.29),["#e0302a","#30c060","#3080e0"].forEach((Z,ve)=>J(.025,d(Z,.3,Z,.8),-.07+ve*.07,1.4,.31,t,8)),_(.46,.6,.24,d("#c8ccd6"),0,1.42,-.32,t)):l==="olahraga"&&(y(.2,.2,c,1.44,0,.245),y(.1,.12,s,1.44,0,.258),[-1,1].forEach(Z=>_(.03,.55,.05,c,Z*.3*b,1.34,.02,t)));let S=[],E=["jas","jubah","gamis","astronot","seragam","overall","zirah"].includes(l)||n.hairStyle>=37,M=l==="rompi"||l==="apron"?d(n.bottom,.8):s,w=[-1,1].map(Z=>{let ve=new ne;ve.position.set(Z*.37*b,1.6,0),t.add(ve),us(.085,.22,M,Z*.02,-.17,0,ve);let Xe=new ne;return Xe.position.set(Z*.03,-.34,0),ve.add(Xe),S.push(Xe),us(.07,.22,E?M:a,0,-.15,0,Xe),J(.085,l==="astronot"?d("#c8ccd6"):a,0,-.36,0,Xe,12),ve});if(n.tool!=="none"){let Z=t_(n.tool);Z.position.set(0,-.38,.04),S[1].add(Z),i.tool=Z,S[1].rotation.x=-.7}let k=new ne;k.position.y=2.12,t.add(k),J(ot,a,0,0,0,k,36),[-1,1].forEach(Z=>J(.08,a,Z*(ot-.01),-.03,0,k,12).scale.set(.6,1,.8)),J(.045,a,0,-.06,ot+.005,k,10),[-1,1].forEach(Z=>{J(.055,d("#e88a80",.9),Z*.22,-.11,ot*.86,k,8).scale.set(1,.6,.3)});let P={},D=Z=>{let ve=new ne;return k.add(ve),P[Z]=ve,ve},O=d(["#3a1e10","#1a1210","#2a4a2a","#1a2a5a"][n.skin%4],.25),L=(Z,ve,Xe=.013,Ge=o)=>Ye(ve,Xe,Ge,Z,10),V=(Z,ve=1)=>{[-1,1].forEach(Xe=>{J(.085*ve,c,Xe*.14,.04,ot-.035,Z,16).scale.set(1,1.15,.5),J(.048,O,Xe*.135,.035,ot+.004,Z,12).scale.z=.4,J(.016,c,Xe*.118,.058,ot+.022,Z,6),m&&L(Z,[[Xe*.07,.13,ot],[Xe*.16,.145,ot-.01],[Xe*.24,.11,ot-.06]],.012)})},K=(Z,ve,Xe)=>[-1,1].forEach(Ge=>L(Z,[[Ge*.06,ve,ot-.01],[Ge*.23,Xe,ot-.05]],.016)),F=d(m?"#c23a4a":"#7a3228",.5),H=Z=>L(Z,[[-.08,-.165,ot-.025],[0,-.2,ot-.022],[.08,-.165,ot-.025]],.016,F),ee=(Z,ve,Xe)=>{J(.072,d("#4a0f0c"),0,-.19,ot-.04,Z,14).scale.set(ve,Xe,.45)};V(D("normal")),K(P.normal,.19,.185),H(P.normal),V(D("talk")),K(P.talk,.2,.19),ee(P.talk,1,.7),V(D("wow"),1.15),K(P.wow,.25,.22),ee(P.wow,.75,1.1);let q=D("happy");[-1,1].forEach(Z=>L(q,[[Z*.07,.02,ot],[Z*.14,.08,ot+.005],[Z*.21,.02,ot-.025]],.018)),K(q,.19,.18),ee(q,1.3,.75);let re=D("squint");[-1,1].forEach(Z=>L(re,[[Z*.22,.09,ot-.03],[Z*.08,.03,ot+.008],[Z*.22,-.02,ot-.03]],.018)),K(re,.19,.14),H(re),V(D("angry")),K(P.angry,.11,.21),L(P.angry,[[-.08,-.2,ot-.03],[0,-.17,ot-.015],[.08,-.2,ot-.03]],.016,F);let Me=a0[n.hairColor%a0.length][1],Le=new ne;if(k.add(Le),!["astronot","ninja"].includes(n.hat)){let Z=[6,7,9,10,26,27,34];e_(Le,n.hat!=="none"&&Z.includes(n.hairStyle)?0:n.hairStyle,Me)}if(n.hat!=="none"&&n.hairStyle<37&&qf(k,n.hat,n.top),n.hat!=="none"&&n.hairStyle>=37&&["polisi","perawat","proyek","bisbol","toga","pilot"].includes(n.hat)){let Z=new ne;Z.position.y=.06,k.add(Z),qf(Z,n.hat,n.top)}let oe=(Z,ve)=>{let Xe=new ne;return ve.add(Xe),i[Z]=Xe,Xe},Pe=oe("glasses",k);[-1,1].forEach(Z=>Q(new ct(.1,.014,8,24),o,Z*.14,.04,ot+.035,Pe)),_(.08,.015,.015,o,0,.05,ot+.04,Pe);let Oe=oe("mustache",k);[-1,1].forEach(Z=>Ye([[0,-.11,ot+.01],[Z*.1,-.14,ot],[Z*.2,-.11,ot-.05]],.03,d(Me),Oe)),Pe.visible=n.glasses,Oe.visible=n.mustache,["goggB","hat","scarf","bare","jacket","gogg","goggH"].forEach(Z=>oe(Z,Z==="goggH"?k:t));let Qe=Z=>{Object.keys(P).forEach(ve=>P[ve].visible=ve===Z)};return Qe("normal"),n.gender==="anak"&&k.scale.setScalar(1.12),{root:e,body:t,head:k,arms:w,legs:x,elbows:S,knees:h,parts:i,face:Qe,look:n}}var li=(n,e=0,t=0,i=0,a=0)=>{let s=new ne;return s.position.set(e,t,i),s.rotation.y=a,n.add(s),s};function Na(n,e,t,i,a,s,r,o="#fff",c="#1c2a4a"){let u=ur(e,t,i,o,c,`bold ${Math.round(Math.min(110,512*i/t*.6))}px Arial, sans-serif`);return u.position.set(a,s,r),u.userData.keep=!0,n.add(u),u}var d0=()=>d("#a8713a",.7),bi=()=>d("#5c3a20",.7),Un=()=>d("#9aa4b4",.35,void 0,1,.7),hr=()=>d("#1a1a20",.6),h0=()=>d("#f4f2ec",.8),Po=()=>d("#e0b848",.3,void 0,1,.8);function Yt(n,e,t,i=1.6,a=.8,s=.95,r=d0(),o=0){let c=li(n,e,0,t,o);return _(i,.09,a,r,0,s,0,c),[-1,1].forEach(u=>[-1,1].forEach(l=>_(.08,s,.08,bi(),u*(i/2-.08),s/2,l*(a/2-.08),c))),c}function Jt(n,e,t,i=0,a="#7a4a24"){let s=li(n,e,0,t,i),r=d(a,.7);return _(.55,.08,.52,r,0,.55,0,s),_(.55,.62,.08,r,0,.95,-.24,s),[-1,1].forEach(o=>[-1,1].forEach(c=>_(.06,.53,.06,bi(),o*.22,.27,c*.2,s))),s}function Ua(n,e,t,i,a=0,s=2.6){let r=li(n,e,0,t,a),o=d(i,.85);_(s,.42,.9,o,0,.36,0,r),_(s,.75,.25,o,0,.88,-.35,r),[-1,1].forEach(c=>_(.25,.68,.9,o,c*s/2,.55,0,r));for(let c=0;c<3;c++)_(.55,.4,.14,Po(),-s/3+c*s/3,.82,-.18,r).rotation.x=-.15}function hs(n,e,t,i,a=0){let s=li(n,e,0,t,a);_(1.6,.45,2.6,bi(),0,.25,0,s),_(1.5,.22,2.5,h0(),0,.57,0,s),_(1.54,.12,1.6,d(i),0,.68,.45,s),_(1,.18,.45,h0(),0,.76,-.95,s),_(1.7,1.1,.12,bi(),0,.8,-1.35,s)}function Xn(n,e,t,i=2,a=4,s=0,r=["#c0392b","#2980b9","#27ae60","#f39c12","#8e44ad"]){let o=li(n,e,0,t,s);_(i,a*.62,.08,bi(),0,a*.31,-.22,o),[-1,1].forEach(c=>_(.08,a*.62,.45,bi(),c*i/2,a*.31,0,o));for(let c=0;c<a;c++){_(i,.05,.45,d0(),0,c*.62+.08,0,o);let u=-i/2+.16,l=c*3;for(;u<i/2-.12;){let m=.24+l*7%5*.045;_(.13,m,.22,d(r[l%r.length]),u,c*.62+.11+m/2,0,o),u+=.18,l++}}}function Fa(n,e,t,i,a,s,r=0){let o=li(n,e,0,t,r);_(i,1.05,.7,d(a),0,.53,0,o),_(i+.15,.09,.85,d0(),0,1.1,0,o),s&&Na(o,s,Math.min(i*.8,2.4),.4,0,.6,.37)}function Qi(n,e,t,i,a=0){let s=li(n,e,t,i,a);_(.62,.4,.04,hr(),0,.34,0,s),_(.56,.34,.045,d("#3aa0e8",.3,"#1a60b0",.7),0,.34,0,s),U(.03,.03,.14,Un(),0,.08,0,s),_(.24,.03,.18,Un(),0,.02,0,s),_(.5,.025,.18,hr(),0,.02,.32,s)}function f0(n,e,t,i,a,s=!1){_(5.2,2,.08,bi(),e,t,i,n);let r=on(1024,384,(c,u,l)=>{c.fillStyle=s?"#f4f6f8":"#1f4a36",c.fillRect(0,0,u,l),c.fillStyle=s?"#1a3a8a":"#eef4ea",c.textAlign="center",c.font="bold 76px 'Comic Sans MS', cursive",c.fillText(a,u/2,100,u-40),c.font="56px 'Comic Sans MS', cursive",c.fillText("7 \xD7 8 = 56     12 + 29 = 41",u/2,210),c.fillText("Jujur \u2022 Disiplin \u2022 Berani Bermimpi",u/2,310,u-60)}),o=Q(new ut(5,1.82),new Lt({map:r,roughness:.9}),e,t,i+.05,n,!1);o.userData.keep=!0}function Tn(n,e,t,i=1){U(.22*i,.16*i,.4*i,d("#b05a30"),e,.2*i,t,n,10);for(let a=0;a<7;a++)J(.19*i,d(a%2?"#2e7a3a":"#3f9a48",.9),e+Math.sin(a*2.4)*.16*i,(.6+a%3*.17)*i,t+Math.cos(a*2.4)*.16*i,n,8)}function ko(n,e,t,i=1,a="#2f8a45"){U(.14*i,.22*i,1.5*i,d("#5a3a22"),e,.75*i,t,n,8),[[0,2.1,0,.85],[-.55,1.8,.1,.55],[.55,1.85,-.1,.6],[0,2.7,0,.55]].forEach(([s,r,o,c])=>J(c*i,d(a,.95),e+s*i,r*i,t+o*i,n,10))}function p0(n,e,t,i=1){let a=d("#2a2026",1);Ye([[e,0,t],[e+.1*i,1.4*i,t],[e-.1*i,2.8*i,t]],.12*i,a,n),Ye([[e,1.5*i,t],[e+.8*i,2.2*i,t],[e+1*i,2.9*i,t+.1]],.05*i,a,n),Ye([[e,2*i,t],[e-.7*i,2.5*i,t],[e-1.2*i,2.5*i,t+.1]],.04*i,a,n)}function Co(n,e,t,i=1){Ye([[e,0,t],[e+.25*i,1.6*i,t],[e+.1*i,3.2*i,t]],.13*i,d("#8a6a40"),n);for(let a=0;a<7;a++){let s=a/7*6.283;Ye([[e+.1*i,3.2*i,t],[e+(.1+Math.cos(s)*.8)*i,3.45*i,t+Math.sin(s)*.8*i],[e+(.1+Math.cos(s)*1.5)*i,2.8*i,t+Math.sin(s)*1.5*i]],.09*i,d("#2e8a3a"),n)}[-.15,.2].forEach(a=>J(.14*i,d("#6a4a20"),e+a*i,3.05*i,t+.1,n,8))}function Yf(n,e,t,i,a=!1){if(U(.06,.09,3.6,a?hr():Un(),e,1.8,t,n,8),J(.18,d("#fff4c8",.3,"#ffdc80",i?2.2:.2),e,3.72,t,n,12),a&&Q(new mt(.28,.22,6),hr(),e,3.98,t,n),i){let s=pn("#ffd880",2.2,.55);s.position.set(e,3.72,t),n.add(s)}}function m0(n,e,t,i,a){U(.04,.04,2.4,Un(),e,1.2,t,n,8);for(let s=0;s<8;s++){let r=d(s%2?i:a,.7).clone();r.side=Ft,Q(new mt(1.15,.45,3,1,!0,s*Math.PI/4,Math.PI/4),r,e,2.45,t,n)}}function jf(n,e,t,i,a){let s=Q(new ct(a,a*.16,8,24),hr(),e,t,i,n);U(a*.18,a*.18,.1,Un(),e,t,i,n,10).rotation.x=Math.PI/2;for(let r=0;r<4;r++)_(a*1.8,.02,.02,Un(),e,t,i,n).rotation.z=r*Math.PI/4}function Jf(n,e,t,i,a=0){let s=li(n,e,0,t,a),r=i==="es"?"#2a9ad8":i==="bakso"?"#c8332a":"#2e8a52";_(2,.65,.9,d(r),0,.85,0,s),_(2.15,.08,1,d0(),0,1.21,0,s),Na(s,i==="es"?"ES SEGAR":i==="bakso"?"BAKSO URAT":"JAJANAN",1.6,.38,0,.86,.46,"#fff8d8",r),jf(s,-.65,.4,.5,.36),jf(s,.65,.4,.5,.36),[-.95,.95].forEach(o=>_(.06,1.3,.06,bi(),o,1.9,-.35,s)),_(2.3,.1,1.1,d(i==="es"?"#f4f8ff":"#f2c82a"),0,2.58,-.1,s);for(let o=0;o<9;o++)_(.22,.2,.05,d(o%2?r:"#f8f4e8"),-.96+o*.24,2.45,.46,s);if(Ye([[-1.05,1,-.2],[-1.45,1.15,-.2],[-1.45,1.15,.2],[-1.05,1,.2]],.035,Un(),s),i==="es")["#ff5a8a","#ffb020","#4ad060","#9a50e0"].forEach((o,c)=>{U(.13,.13,.4,d(o,.15,o,.25),-.7+c*.34,1.46,-.15,s),U(.14,.14,.05,Un(),-.7+c*.34,1.68,-.15,s),U(.07,.05,.18,d(o,.2),-.7+c*.34,1.34,.25,s)}),_(.45,.25,.4,d("#cfeeff",.1),.72,1.38,0,s);else if(i==="bakso"){[-.55,.15].forEach(o=>{U(.29,.27,.4,Un(),o,1.45,-.1,s,20),U(.27,.27,.02,d("#c89040",.2),o,1.655,-.1,s,20);for(let c=0;c<6;c++)J(.07,d("#9a7a66",.8),o+Math.sin(c*1.05)*.15,1.66,-.1+Math.cos(c*1.05)*.15,s,8)});for(let o=0;o<4;o++)U(.13,.08,.1,h0(),.55+o%2*.26,1.3+Math.floor(o/2)*.1,.1,s)}else for(let o=0;o<10;o++)J(.11,d(["#e8a02a","#c85a2a","#e8d060"][o%3]),-.8+o*.18,1.36,o%2*.2-.1,s,8);return s}function g0(n,e,t,i,a=!0){let s=Q(new ct(.34,.13,10,24),hr(),e,t,i,n);a&&(s.rotation.x=Math.PI/2)}function b0(n,e,t,i){_(3.4,1.7,.06,d("#c89048"),e,t,i,n);for(let a=0;a<9;a++){let s=e-1.45+a*.36;_(.06,.55,.04,Un(),s,t+.25,i+.06,n),Q(new ct(.08,.03,6,14,4.6),Un(),s,t+.56,i+.06,n),_(.08,.3,.05,d(a%2?"#d02a2a":"#2a2a30"),s,t-.42,i+.06,n),_(.2,.09,.07,Un(),s,t-.24,i+.06,n)}}function Io(n,e,t,i=1){let a=li(n,e,0,t);a.scale.setScalar(i),_(1.6,1.3,1,d("#3a7a8a",.5),0,.65,0,a),U(.35,.35,.8,Un(),-.3,1.7,0,a),U(.1,.1,1.4,Un(),.5,1.9,0,a);for(let r=0;r<4;r++)J(.06,d(["#e03030","#30d060","#f0c020","#3080f0"][r],.3,["#e03030","#30d060","#f0c020","#3080f0"][r],1),-.5+r*.22,1.05,.52,a,8);let s=Q(new ct(.25,.09,6,10),d("#f0b020",.4),.45,.6,.53,a)}function ui(n,e,t,i,a=.7,s="#b07a3a"){_(a,a,a,d(s),e,t+a/2,i,n),_(a*1.04,.07,a*1.04,bi(),e,t+a*.82,i,n),_(a*1.04,.07,a*1.04,bi(),e,t+a*.18,i,n)}function Lo(n,e,t,i,a,s=0){let r=li(n,e,t,i,s);_(3.2,1.35,1.35,d(a,.6),0,.68,0,r);for(let o=0;o<12;o++)_(.07,1.25,1.4,d(a,.4),-1.45+o*.26,.68,0,r)}function ih(n,e,t,i){Yt(n,e,t,1.7,.9,.8),_(1.6,.14,.8,bi(),e,.9,t,n);for(let a=0;a<28;a++)J(.11,d(i,.6),e-.66+a%7*.22,1.02+(a>20?.14:0),t-.27+Math.floor(a%21/7)*.26,n,8)}function ah(n,e,t,i,a=3.4){for(let s=0;s<=i/.28;s++)U(.035,.035,a,Un(),e-i/2+s*.28,a/2,t,n,6);[.15,a*.55,a-.1].forEach(s=>_(i,.1,.1,Un(),e,s,t,n))}function sh(n,e,t,i){U(.02,.02,.9,Po(),e,t+.5,i,n,4);let a=Q(new ct(.6,.035,8,32),Po(),e,t,i,n);a.rotation.x=Math.PI/2;for(let r=0;r<10;r++){let o=r/10*6.283;U(.025,.025,.16,h0(),e+Math.cos(o)*.6,t+.1,i+Math.sin(o)*.6,n,6),J(.05,d("#fff0b0",.2,"#ffd060",2),e+Math.cos(o)*.6,t+.23,i+Math.sin(o)*.6,n,6),J(.04,d("#dff0ff",.05,"#90b0e0",.5),e+Math.cos(o)*.45,t-.2,i+Math.sin(o)*.45,n,6)}let s=pn("#ffd080",3,.35);s.position.set(e,t,i),n.add(s)}function dr(n,e,t,i,a=1,s=0){let r=[];for(let c=0;c<=5;c++){let u=c/5*(Math.PI/2);r.push(new B(0,0,0),new B(Math.cos(u)*a,-Math.sin(u)*a,0))}for(let c=.25;c<=1;c+=.25)for(let u=0;u<5;u++){let l=u/5*(Math.PI/2),m=(u+1)/5*(Math.PI/2);r.push(new B(Math.cos(l)*a*c,-Math.sin(l)*a*c,0),new B(Math.cos(m)*a*c,-Math.sin(m)*a*c,0))}let o=new Kr(new rn().setFromPoints(r),new er({color:"#d8d8e8",transparent:!0,opacity:.55}));o.position.set(e,t,i),o.rotation.y=s,n.add(o)}function Do(n,e,t,i){U(.12,.14,.1,bi(),e,t+.05,i,n),U(.025,.025,.14,Po(),e,t+.17,i,n),U(.15,.05,.22,Po(),e,t+.34,i,n)}var n_=[["kapalPesiar","Kapal Pesiar","\u{1F6F3}\uFE0F","air"],["kapalFerry","Kapal Ferry Penumpang","\u26F4\uFE0F","air"],["kapalPerang","Kapal Perang","\u{1F6A2}","air"],["perahu","Perahu Nelayan","\u26F5","air"],["speedboat","Speedboat","\u{1F6A4}","air"],["kapalBajakLaut","Kapal Layar Bajak Laut","\u{1F3F4}\u200D\u2620\uFE0F","air"],["pesawat","Pesawat Penumpang","\u2708\uFE0F","udara"],["jetTempur","Jet Tempur","\u{1F6E9}\uFE0F","udara"],["helikopter","Helikopter","\u{1F681}","udara"],["balonUdara","Balon Udara","\u{1F388}","udara"],["mobil","Mobil Sedan","\u{1F697}","darat"],["mobilMewah","Mobil Sport Mewah","\u{1F3CE}\uFE0F","darat"],["mobilPolisi","Mobil Polisi","\u{1F693}","darat"],["ambulans","Ambulans","\u{1F691}","darat"],["pemadam","Mobil Pemadam","\u{1F692}","darat"],["bus","Bus","\u{1F68C}","darat"],["truk","Truk","\u{1F69A}","darat"],["tank","Tank","\u{1FA96}","darat"],["motor","Motor","\u{1F3CD}\uFE0F","darat"],["sepeda","Sepeda","\u{1F6B2}","darat"],["becak","Becak","\u{1F6FA}","darat"],["kereta","Kereta Api","\u{1F686}","darat"]],rh=n=>{let e=n_.find(t=>t[0]===n);return{kind:e[0],name:e[1],icon:e[2],medium:e[3]}};var ya=new Lt({color:"#a8d8ff",transparent:!0,opacity:.22,roughness:.05,metalness:.3,depthWrite:!1}),un=Math.PI/2,xt=(n,e,t,i=.62,a=!0,s=un-.5)=>({p:[n,e,t],ry:s,s:i,sit:a});function hi(n,e,t,i,a=0){let s=new zn(n.map(([o,c])=>new be(o,c))),r=new Ai(s,{depth:e,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return r.translate(0,0,-e/2),Q(r,t,0,0,a,i)}function ea(n,e,t,i,a,s,r="#fff"){let o=ur(e,t,t*.16,r,null,"bold 62px Arial, sans-serif");o.position.set(i,a,s),n.add(o)}function Zn(n,e){let t=new ne,i=[],a=[],s=[],r=[],o=[],c=5,u=d("#1c1c22",.6),l=d("#a8b2c0",.3,void 0,1,.7),m=d("#f2f4f6",.45),f=v=>d(e??v,.3,void 0,1,.25),p=d("#8a5a2e",.75),h=d("#5a3418",.75),x=(v,S,E,M=!1)=>{let w=new ne;if(w.position.set(v,E,S),t.add(w),M){Q(new ct(E*.92,E*.08,8,30),u,0,0,0,w);for(let k=0;k<6;k++)_(E*1.75,.018,.018,l,0,0,0,w).rotation.z=k*Math.PI/6}else U(E,E,.3,u,0,0,0,w,22).rotation.x=un,U(E*.5,E*.5,.33,l,0,0,0,w,12).rotation.x=un,_(E*.9,E*.14,.35,u,0,0,0,w);i.push(w)},g=(v,S,E)=>{let M=J(.14,d(E,.2,E,1.6),v,S,0,t,10);r.push(M)},b=(v,S,E,M)=>{_(S-v,.05,.05,l,(v+S)/2,E+.45,M,t);for(let w=v;w<=S+.01;w+=.7)_(.04,.45,.04,l,w,E+.22,M,t)},y=(v,S={})=>{let E=f(v);hi([[-2.2,.45],[2.2,.45],[2.3,.85],[1.9,1.08],[1,1.22],[-1.6,1.22],[-2.2,1.05]],1.7,E,t);let M=S.sporty?1.85:2.05;hi([[-1.25,M],[.45,M],[.45,M+.06],[-1.25,M+.06]],1.6,E,t),[-.82,.82].forEach(w=>{Ye([[-1.55,1.2,w],[-1.25,M,w]],.055,E,t,2),Ye([[1.05,1.2,w],[.45,M,w]],.055,E,t,2),Ye([[-.35,1.2,w],[-.35,M,w]],.045,E,t,2);let k=new zn([[-1.55,1.22],[1.02,1.22],[.45,M],[-1.25,M]].map(([P,D])=>new be(P,D)));Q(new ir(k),ya,0,0,w,t,!1)}),S.stripe&&[-.95,.95].forEach(w=>_(4.1,.16,.03,d(S.stripe),0,.82,w,t)),S.text&&ea(t,S.text,1.9,0,.82,.985,"#ffffff"),_(.08,.16,1.3,d("#fff6c0",.2,"#fff0a0",1.2),2.3,.82,0,t),_(.08,.14,1.3,d("#e02020",.3,"#a00000",.8),-2.28,.9,0,t),[-1.45,1.45].forEach(w=>[-.9,.9].forEach(k=>x(w,k,S.sporty?.47:.45))),S.lights?.forEach((w,k)=>g(-.65+k*.5,M+.2,w)),o=[xt(.05,.18,.3,.63),xt(-.95,.18,.3,.63),xt(.05,.18,-.35,.63),xt(-.95,.18,-.35,.63)],c=4.8},T=(v,S,E)=>{hi([[-E/2,1.5],[E/2+1.1,1.5],[E/2-.3,-.15],[-E/2+.3,-.15]],2.6,f(v),t),_(E,.12,2.75,S,.1,1.56,0,t),_(E+.1,.2,2.84,d("#c02a2a"),0,.15,0,t),c=E+2};switch(n){case"mobil":y("#d8342a");break;case"mobilMewah":y("#141418",{sporty:!0,stripe:"#e0b848"});break;case"mobilPolisi":y("#f4f4f4",{lights:["#ff2020","#2040ff"],text:"POLISI",stripe:"#1a2a7a"});break;case"ambulans":y("#f6f6f6",{lights:["#ff2020","#ff2020"],text:"AMBULANS",stripe:"#e02a2a"}),_(.1,.45,.04,d("#e02a2a"),-1.8,1,.95,t),_(.45,.1,.04,d("#e02a2a"),-1.8,1,.95,t);break;case"pemadam":{let v=f("#c81e18");_(3.4,1.2,1.8,v,-.9,1.15,0,t),_(1.6,.7,1.8,v,1.75,.9,0,t),_(1.55,.08,1.8,v,1.7,2.35,0,t),[1,2.45].forEach(S=>[-.85,.85].forEach(E=>_(.09,1.1,.09,v,S,1.8,E,t))),_(1.4,1.05,.03,ya,1.72,1.8,.88,t),[-.35,.35].forEach(S=>_(4,.08,.08,l,-.5,2,S,t));for(let S=0;S<12;S++)_(.06,.06,.75,l,-2.3+S*.33,2,0,t);ea(t,"PEMADAM KEBAKARAN",2.8,-.9,1.2,.93),[-1.9,-.9,1.8].forEach(S=>[-.95,.95].forEach(E=>x(S,E,.5))),g(1.5,2.55,"#ff2020"),g(2,2.55,"#ffb020"),o=[xt(1.75,.55,.3),xt(1.3,.55,-.3),xt(-1.6,1.75,0,.62,!1),xt(-.4,1.75,0,.62,!1)],c=5.5;break}case"bus":{let v=f("#f0a81e");_(6.4,1,2,v,0,.95,0,t),_(6.4,.3,2,v,0,2.65,0,t);for(let S=-3.15;S<=3.2;S+=1.05)[-.97,.97].forEach(E=>_(.12,1.1,.08,v,S,1.97,E,t));[-.99,.99].forEach(S=>_(6.3,1.05,.02,ya,0,1.97,S,t)),ea(t,"BUS NUSANTARA",2.6,0,1,1.02,"#3a2000"),[-2.1,2.1].forEach(S=>[-1,1].forEach(E=>x(S,E,.5))),o=[2.6,.5,-.55,-1.6,1.55,-2.65].map(S=>xt(S,.6,.35)),c=6.8;break}case"truk":{let v=f("#2a7ac8");_(1.5,.75,1.9,v,2.1,.95,0,t),_(1.5,.1,1.9,v,2.1,2.35,0,t),[1.4,2.8].forEach(S=>[-.9,.9].forEach(E=>_(.1,1.1,.1,v,S,1.8,E,t))),_(1.4,1,.03,ya,2.1,1.8,.93,t),_(4,.2,2,u,-.8,.75,0,t),[-.95,.95].forEach(S=>_(4,.55,.1,v,-.8,1.1,S,t)),_(.1,.55,2,v,-2.75,1.1,0,t),[-2.2,-1.5,-.6].forEach((S,E)=>_(.6,.6,.8,d("#b07a3a"),S,1.15,E%2?-.3:.2,t)),[-1.9,-.7,2.1].forEach(S=>[-.95,.95].forEach(E=>x(S,E,.5))),o=[xt(2.2,.55,.3),xt(1.8,.55,-.3),xt(.5,.85,.2,.65,!1)],c=6.2;break}case"tank":{let v=f("#5a6a34"),S=d("#3a4424",.8);hi([[-2.4,.55],[2,.55],[2.6,.95],[1.8,1.35],[-2.4,1.35]],2.2,v,t),[-1.2,1.2].forEach(E=>{hi([[-2.5,.08],[2.3,.08],[2.75,.55],[2.35,.98],[-2.55,.98],[-2.8,.55]],.42,S,t,E);for(let M=-2.1;M<=2.2;M+=.72)x(M,E*1.2,.34)}),U(.95,1.15,.65,v,-.3,1.68,0,t,24),U(.13,.15,2.9,S,1.95,1.72,0,t,14).rotation.z=un,U(.2,.2,.35,S,3.3,1.72,0,t,14).rotation.z=un,U(.45,.45,.15,S,-.6,2.06,0,t,20),Ye([[-1.1,2,-.5],[-1.5,3.4,-.5]],.015,u,t,2),J(.3,d("#f4f4f4"),0,1,1.42,t,12).scale.z=.05,o=[xt(-.6,.85,0,.65,!1),xt(1.45,.35,.2,.6,!1)],c=6.4;break}case"motor":{let v=f("#1e50d0");x(-.85,0,.45),x(.95,0,.45),hi([[-.95,.7],[.25,.55],[.75,.75],[.62,1.1],[.15,1.12],[-.1,.95],[-1.05,.98]],.34,v,t),_(.85,.12,.34,u,-.55,1.05,0,t),Ye([[.95,.45,0],[.68,1.35,0]],.06,l,t,2),Ye([[.62,1.38,-.45],[.68,1.33,0],[.62,1.38,.45]],.035,u,t,4),J(.15,d("#fff6c0",.2,"#fff0a0",1),.82,1.18,0,t,10),Ye([[.1,.42,.2],[-1.15,.45,.25]],.07,l,t,2),o=[xt(-.15,.4,0,.72,!0,un),xt(-.7,.45,0,.66,!0,un)],c=3;break}case"sepeda":{let v=f("#1a9a6a");x(-.8,0,.52,!0),x(.85,0,.52,!0),[[[-.8,.52],[-.05,.45]],[[-.05,.45],[-.35,1.15]],[[-.35,1.15],[-.8,.52]],[[-.3,1.05],[.6,1.1]],[[-.05,.45],[.62,1.05]],[[.85,.52],[.55,1.35]]].forEach(([S,E])=>Ye([[S[0],S[1],0],[E[0],E[1],0]],.035,v,t,2)),_(.34,.08,.18,u,-.38,1.22,0,t),Ye([[.5,1.4,-.35],[.55,1.38,0],[.5,1.4,.35]],.03,u,t,4),o=[xt(-.25,.55,0,.72,!0,un)],c=2.8;break}case"becak":{let v=f("#d82a2a");x(-1,0,.5,!0),[-.75,.75].forEach(S=>x(.8,S,.5,!0)),_(1.2,.35,1.3,v,.8,.8,0,t),_(.2,.9,1.3,v,.25,1.35,0,t),_(1.3,.08,1.45,d("#f2c82a"),.65,2.45,0,t),[-.65,.65].forEach(S=>_(.05,1.1,.05,l,.2,1.95,S,t)),Ye([[-1,.5,0],[-.55,1.15,0],[.2,.9,0]],.045,v,t,6),Ye([[-.5,1.3,-.35],[-.45,1.3,.35]],.03,u,t,2),o=[xt(-.85,.45,0,.68,!0,un),xt(.75,.4,.2,.62),xt(.75,.4,-.3,.62)],c=3.4;break}case"kereta":{let v=f("#2a4a8a");_(2.8,1.5,1.9,d("#e8722a",.4),2.6,1.55,0,t),U(.95,.95,1.9,d("#e8722a",.4),4,1.55,0,t,24).rotation.x=un,_(1.2,.6,.02,ya,3.2,1.9,.98,t),_(5.6,.9,1.9,v,-1.9,1.15,0,t),_(5.6,.25,1.9,v,-1.9,2.65,0,t);for(let S=-4.65;S<=.9;S+=1.1)_(.14,1,1.9,v,S,2.05,0,t);[-.96,.96].forEach(S=>_(5.5,.95,.02,ya,-1.9,2.05,S,t)),ea(t,"KERETA NUSANTARA",3,-1.9,1.2,.97);for(let S=-4;S<=3.6;S+=1.25)[-.85,.85].forEach(E=>x(S,E,.38));o=[-.2,-1.3,-2.4,-3.5].map(S=>xt(S,.75,.3)).concat([xt(3.1,.85,.35)]),c=10;break}case"kapalPesiar":{T("#1a2a5a",m,9),[[6.2,.9,2.1,-.6],[4.8,.85,1.9,-.9]].forEach(([v,S,E,M],w)=>{let k=1.62+w*.9+S/2;_(v,S,E,m,M,k,-.25,t);for(let P=0;P<Math.floor(v/.55);P++)_(.32,.36,.04,d("#7ac8f0",.1,"#2a6a9a",.6),M-v/2+.4+P*.55,k+.05,-.25+E/2+.02,t)}),[-2.3,-.6].forEach(v=>{U(.34,.42,1.2,d("#e0402a"),v,4,-.3,t,18),U(.36,.36,.2,u,v,4.65,-.3,t,18)}),b(-4.3,5.2,1.6,1.3),ea(t,"KM NUSANTARA JAYA",3.6,.5,.85,1.42),J(.01,u,0,0,0,t),o=[xt(3.2,1.62,.95,.66,!1,.4),xt(4.2,1.62,.85,.66,!1,.2),xt(-3.6,1.62,1,.66,!1,-.2),xt(1.9,1.62,1.05,.66,!1,0)];break}case"kapalFerry":{T("#e8e8ea",d("#4a6a8a"),8),_(5,1.3,2,m,-1,2.25,-.3,t);for(let v=-3;v<=1;v+=.8)_(.5,.55,.04,d("#4ab0e8",.1,"#1a5a8a",.6),v,2.4,.72,t);_(2.2,.85,1.6,m,-1.4,3.3,-.3,t),_(2,.4,.04,d("#20303a",.1),-1.4,3.4,.52,t),U(.3,.36,.9,d("#2a6ab0"),-2.9,3.35,-.3,t,16),b(-3.9,4.6,1.6,1.3);for(let v=-3;v<=3;v+=2)Q(new ct(.2,.07,8,20),d("#f06a1a"),v,1,1.44,t);ea(t,"KMP BAHARI",2.6,1.6,.6,1.46,"#1a3a6a"),o=[xt(2.6,1.62,.9,.66,!1,.3),xt(3.7,1.62,.7,.66,!1,.2),xt(-.5,1.62,1,.66,!1,0),xt(1.1,1.62,.9,.66,!1,0)];break}case"kapalPerang":{T("#6a7480",d("#4a525c"),10),_(3.6,.9,1.9,d("#7a8490"),-.8,2.05,-.2,t),_(2.2,.8,1.5,d("#8a949e"),-1,2.9,-.2,t),_(1.9,.3,.04,d("#20303a",.1,"#103050",.6),-1,3,.57,t),Ye([[-1.4,3.3,-.2],[-1.4,5.4,-.2]],.06,l,t,2),_(1.5,.05,.05,l,-1.4,4.7,-.2,t);{let v=new ne;v.position.set(-1.4,5.5,-.2),t.add(v),_(1.3,.3,.08,l,0,0,0,v),a.push(v)}[[3,1],[-3.8,-1]].forEach(([v,S])=>{U(.55,.65,.45,d("#5a646e"),v,1.85,0,t,18),[-.18,.18].forEach(E=>U(.07,.08,1.7,u,v+S*1,1.98,E,t,10).rotation.z=un)}),U(.35,.45,1,d("#5a646e"),.8,2.95,-.3,t,14);for(let v=0;v<4;v++)_(.3,.5,.3,d("#3a424c"),.2+v*.4,2.7,-.7,t);b(-4.8,5.6,1.6,1.32),ea(t,"KRI GARUDA 301",3,2.4,.8,1.42),o=[xt(1.8,1.62,.95,.66,!1,.3),xt(4.4,1.62,.6,.66,!1,.3),xt(-2.6,1.62,1,.66,!1,0),xt(.6,1.62,1.05,.66,!1,0)];break}case"perahu":{hi([[-2.4,.8],[2.9,.95],[1.9,0],[-1.8,0]],1.4,f("#2a8ac8"),t),_(4.6,.08,1.5,p,0,.82,0,t),_(4.7,.14,1.56,d("#f4f4f0"),.1,.55,0,t),Ye([[-.3,.8,0],[-.3,3.8,0]],.06,h,t,2);{let v=new zn([[0,0],[1.9,.2],[0,2.5]].map(([E,M])=>new be(E,M))),S=d("#f8ecd0",.9).clone();S.side=Ft,Q(new ir(v),S,-.25,1.3,-.1,t)}Ye([[1.6,.9,.5],[2.2,1.5,.9],[3.2,1.6,1]],.015,p,t,6),o=[xt(1.2,.86,.3,.66,!1,.3),xt(-1.4,.86,.25,.66,!1,.1),xt(.4,.86,.2,.62,!1,0)],c=5.6;break}case"speedboat":{hi([[-2.4,.85],[1.6,.85],[3.1,.72],[2,.05],[-2.2,.05]],1.6,f("#e8eaf0"),t),_(4,.18,1.72,d("#e02a3a"),-.3,.55,0,t),hi([[.35,.9],[1,.9],[.45,1.45],[.3,1.45]],1.4,ya,t),_(.5,.9,.5,u,-2.65,.6,0,t),ea(t,"ELANG LAUT",1.8,-.4,.56,.95),o=[xt(-.15,.3,.2,.66,!0,un-.4),xt(-1.3,.3,.2,.66,!0,un-.6)],c=5.8;break}case"kapalBajakLaut":{T("#6a3a1a",p,7.5),_(1.8,.9,2.5,h,-3.2,2,0,t);for(let v=-3.8;v<=-2.6;v+=.6)_(.3,.34,.04,d("#ffd080",.3,"#ffa030",.8),v,2,1.27,t);[-1,1.8].forEach((v,S)=>{Ye([[v,1.6,-.4],[v,6.4-S*.7,-.4]],.1,h,t,2),[3.3,5].forEach((E,M)=>{let w=2.3-M*.6,k=new tn(w*.8,w*.8,1.4-M*.3,20,1,!0,-.55,1.1),P=d("#f0e6c8",.95).clone();P.side=Ft,Q(k,P,v,E-S*.45,-.4-w*.6,t),_(w,.07,.07,h,v,E+.7-M*.15-S*.45,-.3,t)})}),_(.95,.6,.02,u,-.5,6.15,-.4,t),J(.14,m,-.5,6.18,-.38,t,8),Ye([[3.6,1.6,0],[5.6,2.6,0]],.08,h,t,2);for(let v=-1.8;v<=2.4;v+=1.4)U(.16,.16,.1,u,v,1,1.42,t,12).rotation.x=un;b(-2.2,4,1.6,1.3),o=[xt(2.8,1.62,.8,.66,!1,.4),xt(.4,1.62,.95,.66,!1,0),xt(-3.1,2.46,.6,.66,!1,.2),xt(-1.9,1.62,1,.66,!1,0)];break}case"pesawat":{let v=f("#f4f6f8").clone();v.side=Ft;let S=(E,M,w=0,k=Math.PI*2)=>{let P=Q(new tn(1,1,M,40,1,!0,w,k),v,E,1.9,0,t);P.rotation.z=un};S(2.8,.8),S(-2.8,.8),S(0,4.8,.85,Math.PI*2-1.05),[-3.2,3.2].forEach(E=>J(1,v,E,1.9,0,t,32)),_(4.8,.08,1.7,d("#2a4a8a"),0,1.38,0,t);for(let E=-2.4;E<=2.45;E+=1.2)_(.08,1,.08,v,E,2.2,.82,t);[-2.85,2.75].forEach(E=>_(.3,.36,.05,d("#3a90d8",.1,"#1a4a80",.6),E,2.15,.99,t)),_(7.6,.12,.05,d("#e02a2a"),0,1.6,1,t),ea(t,"NUSANTARA AIR",3.4,-.2,1.3,1.04,"#14306a"),_(.7,.42,.05,d("#14202a",.1),3.6,2.3,.78,t),[-1,1].forEach(E=>{let M=hi([[-.8,0],[.9,0],[-.6,3.6],[-1.3,3.6]],.1,d("#d0d6de",.35),t);M.rotation.x=E*un,M.position.set(0,1.5,E*.7),U(.36,.42,1.2,d("#8a94a4",.3,void 0,1,.6),.1,1.05,E*2.1,t,20).rotation.z=un,_(1,.08,1.6,d("#d0d6de"),-3.7,2.1,E*1,t)}),hi([[-4.3,2.4],[-3,2.6],[-3.9,4.6],[-4.5,4.6]],.14,d("#e02a2a",.3),t),[[2.6,0],[-.6,-.55],[-.6,.55]].forEach(([E,M])=>{_(.1,.7,.1,l,E,.75,M,t),x(E,M,.3)}),o=[1.8,.6,-.6,-1.8].map(E=>xt(E,1.42,.45,.55,!0,.3)),c=9.6;break}case"jetTempur":{let v=f("#7a8694"),S=Q(new tn(.5,.65,4.6,20),v,-.2,1.5,0,t);S.rotation.z=-un,Q(new mt(.5,1.8,20),v,3,1.5,0,t).rotation.z=-un,[-1,1].forEach(M=>{let w=hi([[-1.6,0],[1.3,0],[-1.2,2.4],[-1.7,2.4]],.08,v,t);w.rotation.x=M*un,w.position.set(0,1.4,M*.45)}),[-.35,.35].forEach(M=>{let w=hi([[-2.5,1.9],[-1.3,1.9],[-2.2,3.2],[-2.7,3.2]],.07,v,t,M)}),J(.62,ya,.9,1.95,0,t,24).scale.set(1.8,.95,.75);let E=pn("#ff8a30",1.6,.9);E.position.set(-2.8,1.5,0),t.add(E),[[1.8,0],[-1,-.45],[-1,.45]].forEach(([M,w])=>{_(.08,.6,.08,l,M,.7,w,t),x(M,w,.26)}),ea(t,"TNI AU \u2605",1.4,-.8,1.5,.64),o=[xt(.95,1.18,0,.56,!0,un-.3)],c=6.6;break}case"helikopter":{let v=f("#2a6a3a");_(2.4,.55,1.5,v,.1,1,0,t),_(2,.25,1.5,v,0,2.45,0,t),_(.9,1.5,1.5,v,-1.2,1.75,0,t),J(.95,ya,1.15,1.75,0,t,28).scale.set(.95,.85,.8),[-.72,.72].forEach(S=>_(.1,1.2,.1,v,.3,1.85,S,t)),Ye([[-1.5,1.9,0],[-4,2.15,0]],.18,v,t,4),_(.5,1,.08,v,-4.05,2.5,0,t);{let S=new ne;S.position.set(-4.05,2.4,.16),t.add(S),_(1.1,.09,.03,u,0,0,0,S),_(.09,1.1,.03,u,0,0,0,S),s.push(S)}U(.1,.1,.55,l,-.1,2.8,0,t);{let S=new ne;S.position.set(-.1,3.1,0),t.add(S),_(6.6,.04,.24,u,0,0,0,S),_(.24,.04,6.6,u,0,0,0,S),a.push(S)}[-.8,.8].forEach(S=>{Ye([[-1.4,.15,S],[1.4,.15,S],[1.8,.35,S]],.06,l,t,6),[-.7,.7].forEach(E=>Ye([[E,.15,S],[E*.8,.8,S*.7]],.04,l,t,2))}),o=[xt(.95,.65,.1,.62,!0,un-.6),xt(-.15,.65,.3,.62,!0,.2)],c=6.8;break}case"balonUdara":{for(let S=0;S<12;S++)Q(new nn(2.3,6,20,S*Math.PI/6,Math.PI/6),d(S%2?"#f4d030":e??"#e03a4a",.7),0,5.6,0,t);Q(new tn(1.15,.45,1.3,24,1,!0),d("#e03a4a"),0,3.3,0,t),[-.8,.8].forEach(S=>[-.55,.55].forEach(E=>Ye([[S,1,E],[S*.55,2.8,E*.55]],.015,u,t,2))),[-.6,.6].forEach(S=>_(1.8,.95,.1,p,0,.55,S,t)),[-.9,.9].forEach(S=>_(.1,.95,1.2,p,S,.55,0,t)),_(1.8,.08,1.2,h,0,.08,0,t);let v=pn("#ffa030",1,.9);v.position.set(0,2.5,0),t.add(v),o=[xt(.35,.1,.15,.62,!1,.2),xt(-.4,.1,.1,.62,!1,-.2)],c=6;break}}return{root:t,seats:o,length:c,update(v,S){S&&i.forEach(E=>E.rotation.z=-v*9),a.forEach(E=>E.rotation.y=v*(n==="helikopter"?22:2)),s.forEach(E=>E.rotation.z=v*25),r.forEach((E,M)=>E.visible=Math.floor(v*6+M)%2===0)}}}var Zf=n=>[ci("#2a6ac8","#7ab4f0","#d8ecff","#ffffffcc",90,0,7),ci("#33548f","#7fa8d8","#d6e6f5","#eef4facc",80,120,8),ci("#050a22","#14204a","#34407a","#3a4a80aa",50,900,9),ci("#0a1430","#1c2c54","#3a4e7e","#46587eaa",90,700,10)][n];function $f(n,e){n.add(new oi(["#bcd8ff","#e8a8a0","#6a80d0","#6a8a80"][e],["#6a5a4a","#4a3450","#2a2040","#1a1820"][e],[1.2,1.1,1.7,1.7][e]));let t=new Pn(["#fff2dc","#dfeaff","#a8c0ff","#b8ccff"][e],[2.1,2.2,1.8,1.6][e]);t.position.set(6,12,10),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.normalBias=.03,Object.assign(t.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:60}),n.add(t)}function Qf(n,e){let{medium:t}=rh(n),i=new Yn;$f(i,e),i.add(Zf(e));let a=ga(n.length*97+e+3),s=[],r=(l,m,f,p=60)=>{i.add(l),s.push({o:l,x:m,speed:f,span:p})},o=(l,m,f=.9)=>{let p=Q(new ut(400,400),d(l,f),0,m,0,i,!1);p.rotation.x=-Math.PI/2},c=0;if(t==="darat"){o(e===3?"#26342a":"#4a8a3e",-.02);let l=Q(new ut(400,5.5),d("#44464e"),0,0,0,i,!1);l.rotation.x=-Math.PI/2;for(let m=0;m<24;m++)r(_(1.1,.02,.14,d("#f4e8b0"),0,.02,2.2),m*2.5,9);for(let m=0;m<26;m++){let f=new ne;if(f.position.z=-5.5-a()*14,m%3)U(.15,.2,1.4,d("#5a3a22"),0,.7,0,f,8),J(.8+a()*.4,d(m%2?"#2f8a45":"#3a9a3a",.95),0,1.9,0,f,10);else{let p=2+a()*4;_(2.2,p,2,d(["#d8a878","#8aa8c8","#e8d8b8"][m%9===0?0:m%2?1:2]),0,p/2,0,f);for(let h=.8;h<p-.4;h+=.9)_(1.7,.4,2.04,d("#ffe8a0",.3,"#ffb040",e>1?1:.1),0,h,0,f)}r(f,m*2.6,6,68)}}else if(t==="air"){o(["#1e86c0","#8a5a7a","#10305a","#1e3a40"][e],.02,.2);for(let l=0;l<90;l++){let m=_(.6+a()*1.4,.03,.1,d("#e0f4ff",.4,"#5080a0",.4),0,.06,-18+a()*26);r(m,a()*60,4+a()*2)}for(let l=0;l<3;l++)r(Q(new mt(5,3+a()*3,9),d("#3a6a4a",1),0,1,-40-l*4),l*30,.8,90);c=-.1}else{o(e===3?"#1e2a24":"#3a7a4a",-18);for(let l=0;l<34;l++){let m=new ne;m.position.set(0,-6-a()*4,-22+a()*30),l%2&&m.position.set(0,-2+a()*10,-12-a()*20);for(let f=0;f<5;f++)J(.5+a()*.7,d(e>1?"#5a648a":"#ffffff",1,"#8090a0",.3),f*.6-1.2,a()*.4,a()*.5,m,10).castShadow=!1;r(m,a()*60,5+a()*4)}for(let l=0;l<20;l++)r(Q(new mt(2+a()*3,3+a()*5,8),d("#4a6a5a",1),0,-16,-40+a()*40,void 0,!1),a()*90,3,90);c=1.2}let u=l=>{s.forEach(({o:m,x:f,speed:p,span:h})=>m.position.x=((f-l*p)%h+h)%h-h/2)};return u(0),{scene:i,baseY:c,medium:t,update:u}}function ep(n,e){let{medium:t}=rh(n),i=new Yn;$f(i,e),i.add(Zf(e));let a=new ns("#ffe8c8",e>1?18:9,20);a.position.set(0,4,3),i.add(a);let s=new ne;i.add(s);let r=[],o=[],c=d("#1a1c24",.6),u=d("#8a94a4",.35,void 0,1,.6),l=ga(9),m=[],f=t==="udara"?-5:t==="air"?-1.2:-.6,p=Q(new ut(300,200),d(t==="air"?"#1e86c0":"#4a8a3e",t==="air"?.2:.9),0,f,-108,i,!1);p.rotation.x=-Math.PI/2;for(let y=0;y<26;y++){let T=t==="udara"?J(.7+l(),d("#fff",1,"#8090a0",.3),0,l()*5-1,-10-l()*14,i,10):t==="air"?_(1+l()*2,.05,.14,d("#e0f4ff",.4,"#5080a0",.4),0,f+.05,-9-l()*20,i):Q(new mt(.8,2+l()*2,8),d("#2a6a38",1),0,f+1.2,-10-l()*14,i);T.userData.x=l()*50,m.push(T)}o.push(y=>m.forEach(T=>T.position.x=((T.userData.x-y*(t==="air"?2:6))%50+50)%50-25));let h=(y,T,v=4.4)=>{let S=d(y,.7);_(12,.3,11,d(t==="air"?"#7a4a2a":"#3a3e4a",.8),0,-.15,.5,s),[-6,6].forEach(k=>_(.3,v,11,S,k,v/2,.5,s));let E=T==="slit"?2.6:T==="wide"?1.5:1.8,M=T==="slit"?2.9:T==="wide"?3.8:3.1;_(12,E,.25,S,0,E/2,-3.6,s),_(12,v-M,.25,S,0,M+(v-M)/2,-3.6,s);let w=T==="wide"?3:T==="slit"?2:5;for(let k=0;k<=w;k++)_(T==="wide"?.3:T==="slit"?2.4:1,M-E,.25,S,-6+12/w*k,(E+M)/2,-3.6,s);if(T==="port"||T==="row")for(let k=0;k<w;k++){let P=Q(new ct(.72,.13,10,28),T==="port"?d("#c89838",.3,void 0,1,.8):d("#e8ecf0"),-6+12/w*(k+.5),(E+M)/2,-3.45,s);T==="row"&&P.scale.set(.95,1.05,1)}_(12,.18,4,S,0,v,-1.8,s),[-3,0,3].forEach(k=>_(1.6,.08,.3,d("#fff8e0",.3,"#fff0c0",1.3),k,v-.12,-1.6,s))},x=(y,T,v,S=0)=>{let E=new ne;E.position.set(y,0,T),E.rotation.y=S,s.add(E),_(.95,.22,.85,d(v),0,.55,0,E),_(.95,1.2,.22,d(v),0,1.2,-.45,E),_(.5,.3,.2,d("#f4f4f0"),0,1.95,-.42,E),_(.4,.5,.4,c,0,.25,0,E),[-.53,.53].forEach(M=>_(.1,.12,.75,c,M,.9,0,E))},g=(y,T,v=0,S=.92)=>r.push({p:[y,.02,T+.05],ry:v,s:S,sit:!0}),b=(y,T,v)=>{_(v,.6,.7,c,0,y,T,s);let S=[];for(let E=0;E<Math.floor(v/.75);E++){let M=["#30e080","#40b0ff","#ffb030"][E%3];S.push(_(.5,.32,.04,d(M,.2,M,.8),-v/2+.45+E*.75,y+.05,T+.37,s))}for(let E=0;E<v*6;E++)J(.035,d(E%3?"#e0e4e8":"#ff4040",.3,E%3?"#405060":"#ff2020",.8),-v/2+.12+E*.165,y-.22,T+.37,s,6);o.push(E=>S.forEach((M,w)=>M.scale.y=.75+Math.abs(Math.sin(E*2+w))*.25))};if(["mobil","mobilMewah","mobilPolisi","ambulans","pemadam","truk","motor","sepeda","becak","balonUdara"].includes(n)){let y=n==="mobilMewah";h(y?"#241a14":"#2e323e","wide",4.1),b(1.25,-2.9,9);let T=Q(new ct(.55,.075,10,32),c,-2.2,1.45,-1.7,s);T.rotation.x=-.35,_(1,.07,.07,c,-2.2,1.45,-1.7,s),o.push(v=>T.rotation.z=Math.sin(v*1.3)*.25),[-2.2,2.2].forEach(v=>{x(v,-.7,y?"#8a1e2a":"#4a3a30"),g(v,-.7)}),[-3.4,3.4].forEach(v=>{x(v,1.2,y?"#8a1e2a":"#4a3a30"),g(v,1.2,0,.88)}),_(.5,.2,.1,u,0,3.6,-3.3,s)}else if(n==="pesawat"||n==="bus"||n==="kereta"||n==="kapalPesiar"||n==="kapalFerry"){let y=t==="air";h(n==="pesawat"?"#e4e8ee":y?"#efe4d0":n==="bus"?"#d8b060":"#3a5a7a",y?"port":"row");let T=n==="pesawat"?"#1e50a0":y?"#1a7a8a":"#a82a3a";for(let v of[-2.2,-.2,1.8])for(let S of[-4.4,-2.8,2.8,4.4])x(S,v,T);[[-2.8,1.8],[2.8,1.8],[-4.4,-.2],[4.4,-.2]].forEach(([v,S])=>g(v,S,0,.9)),_(1.5,.02,10,d("#8a1e2a"),0,.02,.5,s),r.unshift({p:[0,0,-.6],ry:0,s:.95,sit:!1}),y?Q(new ct(.4,.12,10,24),d("#f06a1a"),0,3.6,-3.4,s):[-5.2,5.2].forEach(v=>_(1.2,.6,9,d("#c8ccd4",.4),v,3.9,0,s))}else if(n==="kapalPerang"||n==="speedboat"){h("#5a6470","wide"),b(1.3,-2.8,10);let y=new ne;y.position.set(-4.2,2.2,-2.3),s.add(y),Q(new Qa(.65,32),d("#0a3a20",.3,"#0a5030",.8),0,0,0,y);let T=new ne;y.add(T),_(.6,.03,.02,d("#60ff90",.2,"#40ff80",1.5),.3,0,.02,T),o.push(S=>T.rotation.z=-S*3);let v=Q(new ct(.6,.07,10,32),d("#c89838",.3,void 0,1,.8),0,1.7,-1.9,s);for(let S=0;S<4;S++)_(1.5,.05,.05,d("#8a5a2a"),0,0,0,v).rotation.z=S*Math.PI/4;o.push(S=>v.rotation.z=Math.sin(S)*.5),x(3.6,-.6,"#26344a"),g(3.6,-.6),r.unshift({p:[0,0,-1.2],ry:0,s:.95,sit:!1}),r.push({p:[-2.4,0,-.4],ry:.4,s:.95,sit:!1},{p:[2,0,.6],ry:-.4,s:.95,sit:!1})}else if(n==="perahu"||n==="kapalBajakLaut"){h("#6a4222","port");for(let T=.3;T<4.4;T+=.45)_(12,.03,.02,d("#3a2210"),0,T>1.7&&T<3.2?1.7:T,-3.45,s);_(2.6,.1,1.4,d("#8a5a2e"),0,1,-1.6,s),_(2,.02,1,d("#e8d4a0"),0,1.07,-1.6,s),[-1.1,1.1].forEach(T=>_(.12,1,.12,d("#5a3418"),T,.5,-1.6,s)),[-4.8,-4,4.6].forEach(T=>{U(.42,.42,1,d("#96602c"),T,.5,-2.4,s,14)});let y=pn("#ffb040",2,.6);y.position.set(2.8,3.3,-2.6),s.add(y),r.push({p:[-2.2,0,-1.2],ry:.4,s:.95,sit:!1},{p:[2.2,0,-1.2],ry:-.4,s:.95,sit:!1},{p:[3.8,0,.2],ry:-.5,s:.95,sit:!1},{p:[-3.8,0,.2],ry:.5,s:.95,sit:!1})}else if(n==="tank"){h("#4a5434","slit",3.6);for(let y=0;y<12;y++)U(.14,.14,.9,d("#c8a040",.3,void 0,1,.8),-5.4+y%6*.36,.45+Math.floor(y/6)*.95,-3,s,12);b(1.5,-3,4),U(.14,.14,1.4,u,1.8,3,-1.8,s),_(.5,.3,.4,c,1.8,2.3,-1.7,s),U(.3,.3,3,c,4.6,2.2,-1,s,16).rotation.x=un,[-2.4,2.4].forEach(y=>{x(y,-.8,"#3a3424"),g(y,-.8)})}else{h("#2a2e3a","wide",4.2),b(1.35,-2.8,8),b(3.95,-2.6,5);let y=U(.06,.06,.9,c,0,1,-1.2,s);J(.13,d("#c82020"),0,.45,0,y,10),o.push(T=>y.rotation.z=Math.sin(T*2)*.18),[-2,2].forEach(T=>{x(T,-.7,"#32382a"),g(T,-.7)})}return{scene:i,seats:r,update:y=>o.forEach(T=>T(y))}}var i_=[[["#e8eef4","#2e3a4e","#46546a","#2a8ad0"],["#d8e4e8","#1e4a5a","#2a5a6a","#7a9ab0"]],[["#efe0c0","#8a6a48","#6e5a4c","#546a7a"],["#e4cfae","#6a5238","#5a6a78","#2a4a7a"]],[["#f8f4ea","#7d94a8","#4a5a72","#8aa4b8"],["#f4ecdc","#7d94a8","#1e3a5a","#8aa4b8"]],[["#b8a58e","#5a3218","#6a5a4e","#8aa48a"],["#e8d4a8","#6a3a1a","#5e5248","#2a7a4a"]],[["#d8d6d0","#3a3a3e","#5a5a60","#c8884a"],["#f0eee8","#54585e","#2e3034","#6a9a7a"]]];function an(n,e,t=300,i=300,a=0,s=0,r=0){let o=typeof e=="string"?d(e,.95):fn(e,.85),c=Q(new ut(t,i),o,a,r,s,n.scene,!1);return c.rotation.x=-Math.PI/2,c}var fs=(n,e,t,i=!1)=>on(256,256,a=>{if(a.fillStyle=n,a.fillRect(0,0,256,256),a.fillStyle=e,a.fillRect(0,0,128,128),a.fillRect(128,128,128,128),i){a.strokeStyle="rgba(0,0,0,.18)",a.lineWidth=3;for(let s=0;s<=256;s+=128)a.strokeRect(s,0,128,128),a.strokeRect(s,128,128,128)}},[t,t]),ds=(n,e,t)=>on(512,512,i=>{i.fillStyle=n,i.fillRect(0,0,512,512);let a=ga(31);for(let s=0;s<1400;s++)i.fillStyle=e[s%e.length],i.fillRect(a()*512,a()*512,a()*6+2,a()*4+2)},[t,t]);function oh(n){return n.night||n.spooky?d("#ffd890",.4,"#ffb060",n.spooky?.6:.9):d("#8ac4ec",.1,"#1a4a70",.35,.4)}function qt(n,e,t,i,a,s="",r={}){let o=li(n.s,e,0,t),c=n.spec.style,u=d(r.wall??n.wall,c===2?.45:.85),l=d(n.trim,.6),m=d(n.roof,.7),f=1.7,p=r.d??3,h=a*f+.3,x=oh(n);_(i,h,p,u,0,h/2,0,o);let g=Math.max(2,Math.floor(i/(c===4?2:1.35)));for(let b=0;b<a;b++){let y=b*f;for(let T=0;T<g;T++){let v=-i/2+i/g*(T+.5);if(b===0&&r.door!==!1&&T===Math.floor(g/2))continue;let S=i/g*(c===0?.92:c===4?.8:.55);_(S,f*.6,.06,x,v,y+f*.55,p/2,o),c!==0?(_(S+.12,.09,.16,l,v,y+f*.22,p/2,o),_(.05,f*.6,.09,l,v,y+f*.55,p/2,o),_(S+.12,.09,.12,l,v,y+f*.87,p/2,o)):_(.04,f*.6,.09,l,v,y+f*.55,p/2,o)}_(i+.16,.09,p+.16,l,0,y+f,0,o)}if(r.door!==!1){let b=-i/2+i/g*(Math.floor(g/2)+.5);_(1.15,1.55,.1,l,b,.78,p/2,o),_(.92,1.42,.12,d(n.spooky?"#140e0c":n.accent,.5),b,.72,p/2+.01,o),J(.05,d("#f0d060",.3),b+.28,.72,p/2+.1,o,8),_(1.8,.12,.7,l,b,.06,p/2+.35,o)}if(c===1||c===2){let b=d(c===2?n.trim:"#f4ead4",c===2?.3:.7),y=Math.max(3,Math.round(i/2.2));for(let T=0;T<=y;T++){let v=-i/2+.2+(i-.4)/y*T;U(.11,.14,h-.2,b,v,h/2,p/2+.45,o,12),_(.36,.14,.36,b,v,h-.05,p/2+.45,o)}if(_(i+.4,.3,p+1.1,b,0,h+.15,.3,o),c===1){let T=Q(new tn(1,1,.5,3),m,0,h+.3+.5,p/2+.3,o);T.rotation.x=-Math.PI/2,T.scale.set(i*.4,1,1)}else J(Math.min(1.6,i*.2),d("#8aa4b8",.25,"#6a4a00",.25,.8),0,h+.3,0,o,24),U(.05,.05,1.2,d("#8aa4b8",.3),0,h+.3+Math.min(1.6,i*.2)+.4,0,o,8)}else if(c===3){let b=(y,T,v)=>{let S=Q(new tn(.28,.72,v,4,1),m,0,y+v/2,0,o);S.rotation.y=Math.PI/4,S.scale.set(i*T,1,(p+.8)*T)};b(h,1.12,.8),b(h+.75,.6,.9),_(i*.25,.12,.2,d(n.accent),0,h+1.72,0,o);for(let y=0;y<=4;y++)_(.16,1.7,.16,l,-i/2+i/4*y,.85,p/2+.6,o);_(i+.3,.12,1,m,0,1.75,p/2+.4,o)}else if(_(i+.3,.22,p+.3,m,0,h+.11,0,o),c===4)_(i*.07,h*.98,.14,d(n.accent,.8),-i*.47,h/2,p/2+.05,o);else for(let b=0;b<3;b++)_(.5,.35,.5,d("#8a94a4",.4),-i/4+b*i/4,h+.4,0,o);if(s){let b=Math.min(i*.8,6);Na(o,s,b,b*.14,0,Math.min(h-.2,f*1.02),p/2+(c===1||c===2?.7:c===3?.95:.14),"#fff6d8",n.accent)}if(n.spooky){dr(o,-i/2,h,p/2+.7,1.2);for(let b=0;b<6;b++)_(.5,.07,.04,d("#2a1c14"),(n.r()-.5)*i*.8,.5+n.r()*h*.8,p/2+.12,o).rotation.z=(n.r()-.5)*1.4}return o}function a_(n,e,t=14,i=9){let a=oh(n);for(let s=0;s<t;s++){let r=-34+68/t*s+n.r()*2,o=3+n.r()*i,c=2.4+n.r()*2;_(c,o,2.5,d(["#6a7a94","#8a8a9a","#a8988a","#5a6a80"][s%4],.9),r,o/2,e-n.r()*6,n.s);for(let u=1;u<o-.5;u+=1)_(c*.82,.38,2.55,a,r,u,n.s.children[n.s.children.length-1].position.z+.01,n.s)}}function fr(n,e){for(let t=0;t<8;t++){let i=8+n.r()*10,a=Q(new mt(i*.85,i,9),d(n.spooky?"#2a3430":t%2?"#4a7a5a":"#5a8a78",1),-56+t*16+n.r()*6,i/2-1,e-n.r()*10,n.s,!1)}}function tp(n,e,t,i=.02){an(n,d(n.spooky?"#1e3a40":n.night?"#10305a":"#1e86c0",.2).color.getStyle(),300,t,0,e-t/2,i);let a=[];for(let s=0;s<40;s++){let r=_(1.2+n.r(),.02,.1,d("#d8f0ff",.4,"#406080",.4),(n.r()-.5)*50,i+.03,e-n.r()*t*.7,n.scene);r.castShadow=!1,a.push(r)}n.updates.push(s=>a.forEach((r,o)=>{r.position.x+=Math.sin(s*1.3+o)*.004,r.scale.x=.7+Math.sin(s*2+o*1.7)*.3}))}function s_(n,e=-4,t=3.4){an(n,n.spooky?"#26242a":"#44464e",300,t,0,e,.012);for(let i=-20;i<=20;i++)_(.9,.01,.1,d("#f4e8b0"),i*2,.02,e,n.s);_(120,.1,.2,d("#c8c4bc"),0,.05,e+t/2+.1,n.s)}var r_=(n,e=-1.8)=>[-7,7].forEach(t=>Yf(n.s,t,e,n.night||n.spooky,n.spec.style===1||n.spec.style===2));function o_(n,e){let t=n.s,i=ds(n.spooky?"#2e3a2a":"#4a8a3e",n.spooky?["#22301e","#3a4632"]:["#3f7a34","#5aa048","#6ab04e"],40),a=fs("#b8b0a4","#aaa296",90,!0),s=()=>[-9.5,9.5].forEach(o=>n.spooky?p0(t,o,-6,1.3):ko(t,o,-6,1.2)),r=()=>{an(n,a),s_(n),a_(n,-18),r_(n)};switch(n.work=[1.6,0],e){case"rumah":an(n,i),qt(n,0,-8,6.4,1,"",{}),qt(n,-10,-10,4.5,1),qt(n,10,-10,4.5,2);for(let o=-7;o<=7;o+=.55)Math.abs(o)>1.4&&_(.12,.8,.08,d("#f4f0e8"),o,.4,-4,t);_(1.6,.02,5,d("#c8bca8"),0,.015,-4,t),s(),fr(n,-45);break;case"rumahMewah":an(n,i),qt(n,0,-10,13,2,""),qt(n,-9,-9,4,1),qt(n,9,-9,4,1),an(n,"#d8ccb8",3.4,10,0,-3,.015),U(1.5,1.7,.45,d("#e8e4dc"),-5,.22,-3,t,28),U(1.35,1.35,.05,d("#40b0e0",.1,"#1060a0",.4),-5,.47,-3,t,28),U(.15,.25,1.4,d("#e8e4dc"),-5,.9,-3,t);{let o=Zn("mobilMewah");o.root.position.set(4.8,0,-3.4),o.root.rotation.y=-.5,n.scene.add(o.root)}[-7.5,7.5,-3,3].forEach(o=>Co(t,o,-6.5,1.1)),fr(n,-50);break;case"ruko":r(),["TOKO MAJU JAYA","APOTEK SEHAT","WARUNG BERKAH","FOTOKOPI"].forEach((o,c)=>qt(n,-9+c*6,-8.5,5.6,2+c%2,o,{wall:[n.wall,"#e8b878","#b8d8c8",n.wall][c]})),ui(t,-5.4,0,-6.2),Tn(t,5.4,-6.2);break;case"gedung":r(),qt(n,0,-10,10,5,"MENARA NUSANTARA"),qt(n,-10,-11,5,4),qt(n,10,-11,5,6),Tn(t,-3.4,-6.5,1.3),Tn(t,3.4,-6.5,1.3);break;case"sekolah":case"kepsek":an(n,i),an(n,"#c8b89c",14,8,0,-2,.012),qt(n,0,-9.5,14,2,e==="kepsek"?"KANTOR KEPALA SEKOLAH":"SDN HARAPAN BANGSA"),U(.05,.05,4.4,d("#c8ccd4",.3),-5.2,2.2,-5,t,8),_(1.2,.36,.04,d("#d8202a"),-4.58,4.2,-5,t),_(1.2,.36,.04,d("#f8f8f8"),-4.58,3.84,-5,t),s(),fr(n,-45);break;case"polisi":r(),qt(n,0,-9,11,2,"KANTOR POLISI");{let o=Zn("mobilPolisi");o.root.position.set(5.5,0,-5.2),n.scene.add(o.root),n.updates.push(c=>o.update(c,!1))}J(.25,d("#2060ff",.2,"#2060ff",1.5),0,4.2,-7.4,t);break;case"penjara":an(n,"#8a8478"),qt(n,0,-10,13,2,"LEMBAGA PEMASYARAKATAN",{wall:"#8a8a86"});for(let o=-12;o<=12;o+=.4)U(.03,.03,2.4,d("#4a4e56",.4),o,1.2,-5.5,t,5);_(24,.12,.12,d("#4a4e56"),0,2.35,-5.5,t),[-11,11].forEach(o=>{_(1.6,5,1.6,d("#7a766e"),o,2.5,-8,t),_(2.2,1.1,2.2,d("#4a4a50"),o,5.5,-8,t)});break;case"rumahSakit":r(),qt(n,0,-9.5,12,3,"RUMAH SAKIT SEHAT SENTOSA",{wall:"#f0f4f4"}),_(.4,1.3,.1,d("#e0202a",.5,"#a00010",.6),0,4.4,-7.3,t),_(1.3,.4,.1,d("#e0202a",.5,"#a00010",.6),0,4.4,-7.3,t);{let o=Zn("ambulans");o.root.position.set(-5.4,0,-5.2),n.scene.add(o.root),n.updates.push(c=>o.update(c,!1))}break;case"bengkel":r(),qt(n,0,-9,10,1,"BENGKEL BERKAH MOTOR",{door:!1}),_(6,2.1,.2,d("#1c1a1e"),0,1.05,-7.45,t),b0(t,0,1.3,-7.3),[0,1,2].forEach(o=>g0(t,-4.2,.14+o*.26,-5.6)),g0(t,-3.3,.14,-5.2);{let o=Zn("motor");o.root.position.set(3.4,0,-.6),o.root.rotation.y=-.4,n.scene.add(o.root)}ui(t,4.6,0,-5.6,.8,"#c83a2a"),n.work=[2.4,.2];break;case"pasar":an(n,ds("#9a8a70",["#8a7a60","#aa9a80","#6a7a40"],40)),qt(n,-8,-11,7,2,"PASAR RAKYAT"),qt(n,1,-11,8,1),qt(n,10,-11,7,2),[["#d8332a","#f4f0e0","#e8402a"],["#2a8a5a","#f4f0e0","#5aa030"],["#e8a020","#f4f0e0","#f0a020"],["#2a6ac0","#f4f0e0","#8a3a9a"]].forEach(([o,c,u],l)=>{let m=[-6.6,-2.4,2.4,6.6][l];m0(t,m,-4.8,o,c),ih(t,m,-3.8,u),ui(t,m+1.1,0,-4.6)}),n.work=[2.4,-1.6];break;case"kota":r(),[-10,-3.5,3.5,10].forEach((o,c)=>qt(n,o,-9.5-c%2,5.6,2+(c+n.spec.style)%3,["HOTEL","KAFE KOTA","PERPUSTAKAAN","SWALAYAN"][c],{wall:c%2?"#c8a890":void 0})),ko(t,-6.8,-6.2,.9),ko(t,6.8,-6.2,.9),_(1.6,.1,.5,d("#8a5a2a"),-4.6,.55,-1.8,t),_(1.6,.5,.08,d("#8a5a2a"),-4.6,.95,-2.04,t);break;case"restoran":r(),qt(n,0,-9,10,2,"RESTORAN SELERA"),[-4.5,4.5].forEach(o=>{m0(t,o,-5.6,n.accent,"#f8f4e8"),Yt(t,o,-5.6,1.1,1.1),Jt(t,o-.9,-5.6,Math.PI/2),Jt(t,o+.9,-5.6,-Math.PI/2)});break;case"bank":r(),qt(n,0,-9.5,11,3,"BANK NUSANTARA");for(let o=0;o<3;o++)_(5-o*.6,.16,1.6-o*.4,d("#d8d4cc"),0,.08+o*.16,-7.4-o*.1,t);break;case"istana":an(n,fs("#d8ccb0","#c8b898",80,!0)),qt(n,0,-13,14,3,""),[-9.5,9.5].forEach(o=>{U(1.6,1.8,9,d(n.wall),o,4.5,-12,t,20),Q(new mt(2.1,2.8,20),d(n.roof),o,10.4,-12,t)}),an(n,"#a81e2a",2.6,14,0,-3,.015),[-3,3].forEach(o=>[-7,-3].forEach(c=>{U(.07,.07,3,d("#8aa4b8",.3),o,1.5,c,t,8),_(.7,1.2,.04,d(n.accent),o+.4,2.3,c,t)})),fr(n,-55);break;case"pabrik":r(),qt(n,-3,-10,11,2,"PABRIK MAKMUR"),[4.5,6.5,8.5].forEach((o,c)=>{U(.5,.65,8+c,d("#9a5a48"),o,4+c/2,-11,t,14)}),Lo(t,6.5,0,-6.4,"#c8442a"),Lo(t,6.8,1.35,-6.4,"#2a6ab0"),Io(t,-7,-5.4);{let o=Array.from({length:12},(c,u)=>{let l=pn("#c8c8d0",2,.4);return l.material.blending=Ca,n.scene.add(l),[l,u]});n.updates.push(c=>o.forEach(([u,l])=>{let m=(c*.2+l/4)%1,f=l%3;u.position.set(4.5+f*2+m*2,8+f/2+m*4,-11),u.scale.setScalar(1+m*2.5),u.material.opacity=.5*(1-m)}))}break;case"pelabuhan":an(n,fs("#8a8a88","#80807e",80,!0),300,160,0,74),tp(n,-6,140,.03),_(60,.5,.6,d("#5a5048"),0,.1,-6,t);{let o=Zn("kapalPesiar");o.root.position.set(4,0,-13),n.scene.add(o.root),n.updates.push(c=>{o.update(c,!1),o.root.position.y=Math.sin(c*1.2)*.06})}Lo(t,-8,0,-4.4,"#c8442a"),Lo(t,-8,1.35,-4.4,"#2a8a5a"),ui(t,7,0,-4.6),ui(t,7.8,0,-4.4),_(.4,9,.4,d("#f0b020"),-12,4.5,-8,t),_(7,.4,.4,d("#f0b020"),-9.5,9,-8,t),U(.02,.02,4,d("#222"),-6.4,7,-8,t),[-4,-1,2].forEach(o=>U(.14,.18,.5,d("#2a2a30"),o,.25,-5.3,t));break;case"bandara":an(n,"#6a6e76");for(let o=-12;o<=12;o++)_(1.6,.01,.18,d("#f4f4f4"),o*3,.02,-7,t);{let o=Zn(n.r()>.5?"pesawat":"jetTempur");o.root.position.set(1,0,-9),o.root.rotation.y=.35,n.scene.add(o.root)}qt(n,-12,-15,7,2,"TERMINAL"),_(1.6,8,1.6,d(n.wall),12,4,-15,t),_(3,1.4,3,oh(n),12,8.7,-15,t),_(3.4,.3,3.4,d(n.roof),12,9.6,-15,t),fr(n,-55);break;case"pantai":an(n,ds("#e8d09a",["#d8c088","#f4e0b0"],50),300,160,0,73),tp(n,-7,150,.03),[-8,-5.5,6,9].forEach((o,c)=>Co(t,o,-5-c%2,1.1)),m0(t,5,-2.8,n.accent,"#f8f4e8"),_(1.4,.04,.8,d("#e84a7a"),5,.03,-2.2,t);{let o=Zn("perahu");o.root.position.set(-5,0,-12),n.scene.add(o.root),n.updates.push(c=>{o.root.position.y=Math.sin(c*1.5)*.08,o.root.rotation.z=Math.sin(c)*.04})}break;case"sawah":{an(n,ds("#a88a5a",["#987a4a","#b89a6a"],40));let o=d(n.spooky?"#4a5a2a":"#7ac030",.9);for(let u=-18;u<=18;u+=.55)for(let l=-16;l<=-4.5;l+=.8)Q(new mt(.14,.45+n.r()*.2,4),o,u+n.r()*.2,.22,l,t,!1);let c=li(t,-5.5,0,-3.4);[-1,1].forEach(u=>[-1,1].forEach(l=>U(.07,.07,1.9,d("#6a4a26"),u,.95,l*.7,c))),_(2.3,.1,1.7,d("#9a6a36"),0,.55,0,c),Q(new mt(1.9,.9,4),d("#a87838"),0,2.35,0,c).rotation.y=Math.PI/4,Co(t,7,-5,1.1),Co(t,9.5,-8,1.3),qt(n,10,-15,5,1),fr(n,-40);break}case"hutan":an(n,ds(n.spooky?"#222a1c":"#4a6a32",["#3a5226","#5a7a3a","#6a5232"],40)),an(n,"#8a6a48",2.6,16,0,-4,.012);for(let o=0;o<46;o++){let c=(n.r()-.5)*34,u=-4.5-n.r()*16;Math.abs(c)<1.8||(n.spooky&&o%3===0?p0(t,c,u,1+n.r()*.5):ko(t,c,u,.9+n.r()*.7,["#2a6a34","#3a8a3e","#1e5a32"][o%3]))}for(let o=0;o<12;o++)J(.2+n.r()*.35,d("#7a7a76",1),(n.r()-.5)*16,.1,-3-n.r()*3,t,8);break;case"stadion":an(n,fs("#3a9a3e","#348c38",45)),_(24,.01,.1,d("#fff"),0,.02,-2.4,t);for(let o=0;o<6;o++){_(40,.6,1,d(o%2?"#9aa0ac":"#7a808c"),0,.3+o*.6,-9-o,t);for(let c=0;c<80;c++)J(.2,d(["#e04030","#f0c020","#3070e0","#f4f4f4","#30a050"][Math.floor(n.r()*5)]),-19.5+c*.5,.9+o*.6,-9-o,t,6)}[-1,1].forEach(o=>{U(.07,.07,1.9,d("#fff"),o*2.4,.95,-6,t),_(.6,9,.6,d("#8a909c"),o*14,4.5,-12,t),_(2.2,1,.4,d("#fff8d0",.3,"#fff0a0",n.night?2:.3),o*14,9.4,-12,t)}),_(4.9,.14,.14,d("#fff"),0,1.9,-6,t);break;case"studio":an(n,"#2a2630"),_(12,.35,4,d("#6a3a22"),0,.17,-5.4,t),_(13,6,.3,d("#2a1a40"),0,3,-8,t);for(let o=0;o<24;o++)U(.26,.26,4.8,d(o%2?"#a81e2a":"#8a1420",.9),o<12?-6.3+o*.3:3+(o-12)*.3,2.7,-6.9+o%2*.2,t,10);Na(t,"PANGGUNG UTAMA",5.4,.8,0,4.6,-7.8,"#ffe070","#3a1a5a"),[-4,0,4].forEach((o,c)=>{let u=pn(["#ff50a0","#50c0ff","#ffd050"][c],3.4,.45);n.scene.add(u),n.updates.push(l=>u.position.set(o+Math.sin(l*1.4+c*2)*1.6,4.6,-5))});for(let o of[-5.4,5.4])_(.9,1.4,.7,d("#141418"),o,.9,-4.2,t),U(.27,.27,.1,d("#3a3a44"),o,1,-3.82,t).rotation.x=Math.PI/2;break;case"lab":r(),qt(n,0,-9.5,11,2,"PUSAT RISET & LABORATORIUM",{wall:"#e8f0f4"}),J(1.4,d("#a8d8e8",.1,"#2a6a8a",.4,.5),3.6,3.9,-10,t,24),U(.04,.04,2,d("#888"),-3,4.8,-9.5,t);break;case"angker":an(n,ds("#2a2a22",["#1e1e16","#3a362a"],40)),qt(n,0,-9,9,2,"",{wall:"#4a4450"}),Q(new mt(1.3,2.6,4),d("#1e1824"),-3,5,-9,t),Q(new mt(1,2,4),d("#1e1824"),3.2,4.8,-9,t),[-7.5,-5.5,6,8.5].forEach((o,c)=>p0(t,o,-5.5-c%2*2,1.2));for(let o=0;o<9;o++){let c=o<5?-7+o:2+(o-5)*1.3,u=-3.4-o%2;_(.45,.7,.14,d("#7a7a80"),c,.35,u,t).rotation.z=(n.r()-.5)*.3,U(.225,.225,.14,d("#7a7a80"),c,.7,u,t).rotation.x=Math.PI/2}{let o=J(2.2,d("#f4f0d8",1,"#e8e0b0",.8),14,18,-60,n.scene,24);o.castShadow=!1,o.material=new gi({color:"#f4f0d0",fog:!1})}break}}function c_(n,e){let t=n.s,i=n.spec.style,a=i===2||e==="rumahMewah"||e==="istana",s=e==="penjara"||e==="bengkel"||e==="pabrik"?ds("#7a7670",["#6a665e","#8a8680"],6):a?fs("#f4eee0","#d8c8a0",9,!0):i===3||e==="sawah"?fs("#8a5a30","#7a4c26",12,!0):fs("#d8d4cc","#c4bcb0",11,!0);an(n,"#2a2620",300,300,0,0,-.02),an(n,s,16,16,0,-.5);let r=e==="penjara"?"#6a6a66":e==="rumahSakit"||e==="lab"?"#d8ecec":e==="angker"?"#4a404a":e==="studio"?"#2e2440":e==="hutan"?"#4a3e32":e==="sawah"?"#a87a48":n.wall,o=d(r,.9),c=d(n.trim,.6);_(16.4,10,.3,o,0,5,-8.1,t),[-1,1].forEach(h=>_(.3,10,15.8,o,h*8.1,5,-.3,t));let u=Q(new ut(16,10),d(r,.9),0,5,7.5,t,!1);if(u.rotation.y=Math.PI,_(16,.25,.1,c,0,.12,-7.9,t),_(16,.18,.14,c,0,5.2,-7.9,t),[-1,1].forEach(h=>_(.1,.25,15.8,c,h*7.9,.12,-.3,t)),(i===1||i===2)&&[-7.6,-4.2,4.2,7.6].forEach(h=>{U(.2,.24,5.2,d(i===2?"#e0c068":"#f0e4cc",.4),h,2.6,-7.6,t,14),_(.6,.18,.6,c,h,5.2,-7.6,t)}),i===3)for(let h=-7;h<=7;h+=2)_(.14,5.2,.12,d("#5a3218"),h,2.6,-7.9,t);a&&["rumah","rumahMewah","istana","bank","restoran","gedung","kepsek","kota","ruko"].includes(e)&&(sh(t,-3.4,4.4,-3),sh(t,3.4,4.4,-3),an(n,"#4a5a72",4,7,0,-2.5,.01));let m=(h,x=2.8)=>h.forEach(g=>{let b=n.night||n.spooky?d("#1a2a5a",.3,"#0a1440",.8):d("#a8dcff",.3,"#60b0f0",.6);_(2,2,.08,c,g,x,-7.94,t),_(1.8,1.8,.09,b,g,x,-7.93,t),_(.07,1.8,.12,c,g,x,-7.92,t),_(1.8,.07,.12,c,g,x,-7.92,t),[-1.2,1.2].forEach(y=>_(.35,2.4,.14,d(n.accent,.9),g+y,x,-7.85,t))}),f=(h,x=4.4)=>Na(t,h,5,.6,0,x,-7.9,"#fff6d8",n.accent),p=(h,x=2.9)=>{_(1.3,1,.08,d("#8aa4b8",.3),h,x,-7.9,t),_(1.1,.8,.09,d("#4a90c0"),h,x,-7.89,t),Q(new mt(.35,.45,4),d("#3a7a4a"),h-.15,x-.17,-7.84,t),J(.1,d("#f8d040"),h+.3,x+.18,-7.84,t,8)};switch(n.work=[2.6,-1.4],e){case"rumah":m([-4.5,4.5]),p(0),Ua(t,-3.6,-5.8,n.accent),Yt(t,-3.6,-3.9,1.3,.7,.5),Xn(t,6.4,-7.4,2),Tn(t,-7.1,-6.8,1.3),Yt(t,4.6,-3,1.8,1.1),Jt(t,4.6,-4,0),Jt(t,6,-3,-Math.PI/2),U(.2,.14,.16,d("#fff"),4.6,1.08,-3,t);break;case"rumahMewah":m([-5.8,5.8],3),p(0,3.3),Ua(t,-4,-5.6,n.accent,.25,3),Ua(t,4,-5.6,n.accent,-.25,3),Yt(t,0,-5.4,1.8,.9,.5,d("#f4f0e8",.2)),Tn(t,-7.2,-6.8,1.8),Tn(t,7.2,-6.8,1.8),Do(t,0,.55,-5.4);for(let h=0;h<12;h++)_(2,.22,.45,d("#f4eee0"),-6.9,.11+h*.22,1-h*.45,t);break;case"ruko":f("TOKO SERBA ADA"),Xn(t,-5.6,-7.4,3),Xn(t,-2.2,-7.4,3),Xn(t,2.2,-7.4,3),Xn(t,5.6,-7.4,3),Fa(t,3.8,-2.6,2.8,n.accent,"KASIR"),Qi(t,4.6,1.14,-2.6),ui(t,-6.4,0,-3),ui(t,-5.6,0,-2.6,.6);break;case"gedung":m([-5.4,-2,2,5.4],2.6),f("PT NUSANTARA MAJU"),[-5,5].forEach(h=>{Yt(t,h,-4.6,2.2,1),Qi(t,h,1,-4.7),Jt(t,h,-5.6,0,"#26263a")}),Yt(t,0,-5.6,3.6,1.3),[-1.2,0,1.2].forEach(h=>Jt(t,h,-6.7,0,"#26263a")),Tn(t,-7.3,-6.8,1.5);break;case"sekolah":{f0(t,0,2.7,-7.85,"Pelajaran Hari Ini",i===0||i===4),Yt(t,-4.4,-5.6,2,.9),Jt(t,-4.4,-6.6,0);for(let h=0;h<4;h++)_(.5,.07,.36,d(["#c0392b","#2980b9","#27ae60","#f39c12"][h]),-4.9,1.04+h*.075,-5.6,t);J(.22,d("#2a7ac8"),-3.8,1.22,-5.6,t);for(let h=0;h<3;h++)for(let x of[-4.8,-1.7,1.7,4.8]){let g=-2.6+h*2.1;Yt(t,x,g-.6,1.25,.65,.85),Jt(t,x,g+.1,Math.PI,n.spec.style===0?"#2a6ab0":"#7a4a24"),_(.34,.03,.26,d("#f8f8f4"),x-.2,.92,g-.55,t),n.seats.push([x,g])}p(-6),p(6),U(.4,.4,.06,d("#fff"),4,4.4,-7.9,t,24).rotation.x=Math.PI/2,_(.04,.26,.04,d("#111"),4,4.5,-7.84,t),n.work=[1.6,-5.6];break}case"kepsek":m([-4.6,4.6]),f("RUANG KEPALA SEKOLAH"),Yt(t,0,-5.2,2.8,1.2,.95,d("#5a2e18",.4)),Jt(t,0,-6.4,0,"#3a1a1a"),Qi(t,.8,1,-5.3),Na(t,"KEPALA SEKOLAH",1.2,.24,-.4,.62,-4.55),Xn(t,-6.6,-7.4,2),Xn(t,6.6,-7.4,2),Do(t,-.9,1,-5.1),Jt(t,-1.3,-3.6,Math.PI),Jt(t,1.3,-3.6,Math.PI);break;case"polisi":f("POLRES \u2014 SIAGA 24 JAM"),m([-5.4,5.4]),Fa(t,-4,-4,3.4,"#3a4a6a","PELAYANAN"),Qi(t,-4.4,1.14,-4),Yt(t,4.2,-4.4,2.2,1.1),Jt(t,4.2,-5.5,0),Jt(t,4.2,-3.2,Math.PI),_(3,1.8,.06,d("#c89858"),0,2.6,-7.9,t);for(let h=0;h<6;h++)_(.55,.65,.07,d("#f4f0e4"),-1+h%3,3-Math.floor(h/3)*.8,-7.86,t);Ye([[-1,3,-7.8],[0,2.2,-7.8],[1,3,-7.8]],.012,d("#d02020"),t);break;case"penjara":for(let h=0;h<8;h++)for(let x=0;x<14;x++)_(1.02,.34,.04,d((h+x)%3?"#6e6c66":"#62605a",1),-7+h*2+x%2*.5,.2+x*.4,-7.92,t);_(.3,3.4,4,o,-3.2,1.7,-6,t),_(.3,3.4,4,o,3.2,1.7,-6,t),ah(t,-5.6,-4,4.4),ah(t,5.6,-4,4.4),hs(t,-5.8,-6.4,"#5a6a5a",Math.PI/2),hs(t,5.8,-6.4,"#5a6a5a",-Math.PI/2),_(1.2,.8,.1,d("#a8d0f0",.3,"#4080b0",.6),0,3.6,-7.86,t);for(let h=-.45;h<=.45;h+=.22)U(.025,.025,.85,d("#333"),h,3.6,-7.78,t,6);break;case"rumahSakit":m([-4.6,4.6]),f("RUANG PERAWATAN"),hs(t,-4.4,-5.4,"#48a8c8"),hs(t,4.4,-5.4,"#48a8c8"),[-2.9,2.9].forEach(h=>{U(.03,.03,2.2,d("#c8ccd4",.3),h,1.1,-6.2,t),_(.22,.34,.1,d("#d8f0ff",.1),h,2.1,-6.2,t)}),Qi(t,-6.6,1.5,-6.8),_(.7,1.45,.6,d("#e8ecf0"),-6.6,.73,-6.8,t),Tn(t,7.2,-6.8),_(.2,.7,.05,d("#e0202a"),0,3,-7.9,t),_(.7,.2,.05,d("#e0202a"),0,3,-7.9,t);break;case"bengkel":{f("BENGKEL \u2014 SERVIS & GANTI OLI"),b0(t,-3,2.4,-7.85),b0(t,3,2.4,-7.85),[0,1,2,3].forEach(g=>g0(t,-6.8,.14+g*.26,-5.8)),Io(t,6.2,-6.2),Yt(t,-3.6,-6.2,2.4,.9,.9,d("#6a6e78",.4)),ui(t,-6.6,0,-3,.7,"#c83a2a");let h=Zn("mobil");h.root.position.set(-4.4,.55,-3.4),h.root.rotation.y=.3,h.root.scale.setScalar(.85),n.scene.add(h.root),[-5.6,-3.2].forEach(g=>_(.2,.9,1.6,d("#e8a020"),g,.45,-3.4,t));let x=Zn("motor");x.root.position.set(4.6,0,-2.4),x.root.rotation.y=-.25,n.scene.add(x.root);break}case"pasar":f("PASAR RAKYAT \u2014 BLOK A"),[-5.6,-1.9,1.9,5.6].forEach((h,x)=>{ih(t,h,-5.6,["#e8402a","#5aa030","#f0a020","#8a3a9a"][x]),Xn(t,h,-7.5,2.6,3),Na(t,["CABAI","SAYUR","BUAH","BUMBU"][x],1.2,.32,h,2.45,-7.2)});for(let h=-6;h<=6;h+=3)_(.16,.16,15,d("#5a5a62"),h,5.3,-.4,t);break;case"kota":case"bank":if(m([-5.4,5.4],2.6),f(e==="bank"?"BANK NUSANTARA":"LOBI UTAMA"),Fa(t,0,-5.6,6,e==="bank"?"#1e4a7a":n.accent,e==="bank"?"TELLER":"RESEPSIONIS"),[-1.8,0,1.8].forEach(h=>Qi(t,h,1.14,-5.6,Math.PI)),e==="bank"){U(1.1,1.1,.3,d("#8a92a0",.25,void 0,1,.8),-6,2.2,-7.8,t,28).rotation.x=Math.PI/2,Q(new ct(.55,.07,8,24),d("#8aa4b8",.3),-6,2.2,-7.6,t);for(let h=0;h<18;h++)_(.3,.14,.18,d("#f0c438",.25,"#6a4a00",.3,.8),5.6+h%4*.34,.07+Math.floor(h/4)*.15,-6.6,t)}else Ua(t,-5.4,-3.2,n.accent,Math.PI/2),Tn(t,6.8,-6,1.6);break;case"restoran":f("DAPUR & RUANG MAKAN"),m([-5.6,5.6]),_(7,1,.9,d("#c8ccd4",.3),0,.5,-6.8,t),[-2.4,-.8,.8,2.4].forEach(h=>{U(.3,.26,.32,d("#8a909c",.3),h,1.18,-6.8,t),J(.05,d("#ff8020",.3,"#ff5000",2),h,1.02,-6.34,t,8)}),_(7.2,.5,1,d("#a8b0bc",.3),0,3.3,-7.4,t),[-5.2,5.2].forEach(h=>[-3.6,-.6].forEach(x=>{Yt(t,h,x,1.3,1.3,.9,d("#f4f0e8")),Jt(t,h-1.05,x,Math.PI/2),Jt(t,h+1.05,x,-Math.PI/2),U(.22,.14,.14,d("#fff"),h,1,x,t)}));break;case"istana":[-5.4,-3,3,5.4].forEach(h=>{_(1.1,3,.08,d(n.accent),h,3,-7.85,t),J(.22,d("#8aa4b8",.3),h,3.2,-7.8,t,10)}),an(n,"#a81e2a",2.4,12,0,-1.5,.02);for(let h=0;h<3;h++)_(5-h*.9,.24,2.6-h*.5,d("#d8ccb0"),0,.12+h*.24,-6.6-h*.2,t);{let h=d("#8aa4b8",.25,"#6a4a00",.25,.8);_(1.2,.3,.9,h,0,1.05,-7,t),_(1.3,2.2,.25,h,0,2.1,-7.45,t),_(.9,1.5,.05,d("#a81e2a"),0,2.2,-7.3,t),J(.2,h,0,3.35,-7.45,t),[-1,1].forEach(x=>_(.2,.55,.9,h,x*.68,1.35,-7,t))}n.work=[2.8,-3];break;case"pabrik":f("LINI PRODUKSI 1"),[-5.4,0,5.4].forEach(h=>Io(t,h,-6.4,1.3)),_(12,.2,1,d("#3a3a42"),0,.9,-3.8,t);for(let h=-5.6;h<=5.6;h+=1.6)_(.1,.8,.8,d("#8a909c"),h,.4,-3.8,t);{let h=Array.from({length:8},()=>_(.5,.45,.6,d("#c8964a"),0,1.24,-3.8,n.scene));n.updates.push(x=>h.forEach((g,b)=>g.position.x=(x*.9+b*1.5)%12-6))}break;case"pelabuhan":case"bandara":f(e==="bandara"?"TERMINAL KEBERANGKATAN":"TERMINAL PENUMPANG"),_(12,3,.06,n.night?d("#1a2a5a",.3,"#0a1440",.8):d("#a8dcff",.2,"#60b0f0",.6),0,2.4,-7.92,t);for(let h=-6;h<=6;h+=2)_(.1,3,.12,c,h,2.4,-7.86,t);{let h=Zn(e==="bandara"?"pesawat":"kapalFerry");h.root.position.set(-1,1.5,-7.7),h.root.scale.setScalar(.26),h.root.scale.z=.02,n.scene.add(h.root)}for(let h of[-5.6,-4.5,-3.4,3.4,4.5,5.6])Jt(t,h,-4.6,0,n.accent);for(let h=0;h<5;h++)_(.55,.7,.3,d(["#c83a2a","#2a6ab0","#3a8a4a","#e8a020","#5a3a7a"][h]),-6.4+h*.7,.35,-2.6,t);break;case"pantai":case"sawah":case"hutan":if(e==="hutan"){for(let h=0;h<30;h++)Q(new Zr(.8+n.r()),d("#5a4c3e",1),-8+n.r()*16,n.r()*4.5,-8,t);for(let h=0;h<14;h++)Q(new mt(.25,1+n.r(),6),d("#6a5a4a"),-7+h,5.3,-6-n.r(),t).rotation.x=Math.PI}else{m([-4,4]);for(let h=-7.6;h<=7.6;h+=.8)_(.08,6,.06,d("#7a5228"),h,3,-7.93,t)}e==="pantai"&&(f("SAUNG PANTAI"),Q(new ct(.45,.13,10,24),d("#f05a2a"),0,2.8,-7.8,t)),Yt(t,-4.6,-5,1.8,1,.55),Jt(t,-6,-5,Math.PI/2),ui(t,5.6,0,-5.6,1),ui(t,6.6,0,-5,.8);{let h=pn("#ffa040",2.6,.5);h.position.set(-4.6,1,-5),n.scene.add(h),n.updates.push(x=>h.scale.setScalar(2.4+Math.sin(x*9)*.3)),J(.14,d("#ffb040",.3,"#ff7000",2),-4.6,.75,-5,t)}break;case"stadion":f("RUANG GANTI PEMAIN");for(let h=-6.6;h<=6.6;h+=1.2)_(1.1,2.6,.5,d(n.accent,.5),h,1.3,-7.6,t),_(.06,.3,.06,d("#e8e8e8"),h+.3,1.4,-7.32,t);[-4.5,4.5].forEach(h=>_(3.6,.14,.6,d("#a8713a"),h,.55,-4.8,t)),Do(t,6.6,2.62,-7.5),Do(t,-6.6,2.62,-7.5);break;case"studio":{f("STUDIO 1 \u2014 SHOOTING"),_(8,4,.1,d("#28a850",1),0,2,-7.85,t),[-4.8,4.8].forEach(h=>{U(.05,.05,2.6,d("#222"),h,1.3,-4,t),_(.9,.7,.3,d("#1a1a20"),h,2.8,-4,t),_(.75,.55,.05,d("#fff8e0",.3,"#fff0c0",1.6),h,2.8,-3.83,t)}),_(.6,.45,.9,d("#1a1a20"),6,1.6,-2,t),U(.16,.2,.3,d("#333"),6,1.6,-2.55,t).rotation.x=Math.PI/2,U(.04,.04,1.4,d("#555"),6,.7,-2,t),Jt(t,-5.8,-2.2,.5,"#a81e2a");break}case"lab":f("LABORATORIUM RISET"),m([-5.6,5.6]),[-3.6,3.6].forEach(h=>{Yt(t,h,-5.4,3,1,.95,d("#e8ecf0",.3));for(let x=0;x<5;x++){let g=["#30e080","#ff5090","#40b0ff","#ffd030","#b060ff"][x];Q(new mt(.14,.34,12),d(g,.1,g,.6),h-1.1+x*.5,1.17,-5.4,t),U(.04,.04,.18,d("#dff",.1),h-1.1+x*.5,1.4,-5.4,t)}}),Qi(t,0,2,-7.6),Io(t,0,-6.6);break;case"angker":p(-4),p(4),dr(t,-7.9,5.3,-7.8,2.2),dr(t,7.9,5.3,-7.8,2.2,Math.PI),Xn(t,6.4,-7.4,2,4,0,["#3a2a2a","#2a2a3a"]),Ua(t,-4.6,-5.6,"#3a2030",.2),Yt(t,4,-4,1.6,.9,.8,d("#2a1a14")),[3.5,4.5].forEach(h=>{U(.04,.04,.3,d("#e8e0c8"),h,1,-4,t);let x=pn("#ff9020",.9,.8);x.position.set(h,1.25,-4),n.scene.add(x),n.updates.push(g=>x.scale.setScalar(.8+Math.sin(g*13+h)*.2))});break}n.spooky&&e!=="angker"&&(dr(t,-7.9,5.3,-7.8,1.8),dr(t,7.9,5.3,-7.8,1.8,Math.PI))}function np(n){let{mood:e,inside:t}=n,i=e===2,a=e===3,s=new Yn,r=o0(n),o=ga(r*11+5),c=i_[n.style][Math.floor((r-1)/40)%2],u=[{sun:"#fff2dc",si:2.1,hs:"#bcd8ff",hg:"#7a6a52",hi:1.15,sky:["#2a6ac8","#7ab4f0","#d8ecff","#ffffffcc"],stars:0},{sun:"#dfeaff",si:1.9,hs:"#bcd4f5",hg:"#5a6a72",hi:1.1,sky:["#33548f","#7fa8d8","#d6e6f5","#eef4facc"],stars:120},{sun:"#cfe0ff",si:2.35,hs:"#b9cdf5",hg:"#6a5a72",hi:2.05,sky:["#24477e","#46689f","#8fb0d4","#a8c2deaa"],stars:500},{sun:"#cfe0ff",si:2.1,hs:"#b0c4ee",hg:"#5a6072",hi:1.9,sky:["#2a4472","#46608e","#7d9cc0","#93aecbaa"],stars:500}][e],l=t&&(i||a)?1.35:1;s.add(new oi(u.hs,u.hg,u.hi*l));let m=new Pn(u.sun,u.si);if(t?m.position.set(3,10,6):m.position.set(e===1?-12:7,e===1?6:12,9),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),m.shadow.bias=-5e-4,m.shadow.normalBias=.03,Object.assign(m.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:60}),s.add(m),t&&(i||a)){let h=new ns("#ffdcb0",28,22);h.position.set(0,4.5,-2),s.add(h)}if(i||a){let h=new Pn("#dfeaff",.85);h.position.set(-4,7,14),s.add(h),s.add(new po("#aFC4e8",.35))}s.add(ci(u.sky[0],u.sky[1],u.sky[2],u.sky[3],a?110:55,u.stars,r%17+1)),a&&(s.fog=new Gr("#2c3e5e",t?14:12,t?40:46));let f=new ne;s.add(f);let p={s:f,scene:s,spec:n,r:o,wall:a?new pt(c[0]).multiplyScalar(.55).getStyle():c[0],trim:c[1],roof:c[2],accent:c[3],night:i,spooky:a,seats:[],work:[1.6,0],updates:[]};if(t?c_(p,n.type):o_(p,n.type),Gf(f),a){let h=Array.from({length:16},(x,g)=>{let b=pn(g%2?"#bcd4ff":"#ffe2b8",.45+o()*.5,.55);return s.add(b),[b,(o()-.5)*14,.4+o()*3,-2-o()*5]});p.updates.push(x=>h.forEach(([g,b,y,T],v)=>g.position.set(b+Math.sin(x*.7+v)*.8,y+Math.sin(x*1.3+v*2)*.3,T)))}return s.userData.label=zf(n.type),{scene:s,spec:n,seats:p.seats,work:p.work,update:h=>p.updates.forEach(x=>x(h))}}function No(n){n.traverse(e=>{let t=e;t.geometry?.dispose();let i=t.material;i&&!Array.isArray(i)&&i.map&&!e.isSprite&&(i.map.dispose(),i.dispose());let a=e;a.isDirectionalLight&&a.shadow.dispose()})}var ip={idea:u0(0,xa("Tukang Bakso").id,0),hero:Ci,friend:ba,villain:r0},l_=n=>n.look.gender==="anak"?.76:1;function fe(n,e,t,i=0,a=0,s=1){return n.root.visible=!0,n.root.position.set(e,a,t),n.root.rotation.set(0,i,0),n.root.scale.setScalar(s*l_(n)),n}function lh(n,e,t=0){n.root.visible=!1;let i=Math.sin(e*1.9+t*1.7);n.body.position.set(Math.sin(e*.8+t)*.015,i*.022,0),n.body.rotation.set(i*.012,Math.sin(e*.6+t*2)*.04,Math.sin(e*.9+t)*.025),n.head.rotation.set(Math.sin(e*1.1+t)*.045,Math.sin(e*.55+t*2.3)*.16,Math.sin(e*1.3+t)*.04),n.arms.forEach((a,s)=>a.rotation.set(Math.sin(e*1.9+t+s*2.1)*.06,0,(s?1:-1)*.1+Math.sin(e*1.6+t+s)*.045)),n.elbows.forEach((a,s)=>a.rotation.set((s===1&&n.look.tool!=="none"?-.7:-.16)+Math.sin(e*1.9+t+s)*.05,0,0)),n.legs.forEach((a,s)=>a.rotation.set(Math.sin(e*.8+t+s*Math.PI)*.02,0,(s?1:-1)*.02)),n.knees.forEach(a=>a.rotation.set(.03+Math.max(0,i)*.02,0,0)),n.face((e*.31+t*.37)%1>.965?"happy":"normal")}function wn(n,e,t=7,i=.5){let a=e*t;n.legs.forEach((s,r)=>s.rotation.x=Math.sin(a+r*Math.PI)*i),n.knees.forEach((s,r)=>s.rotation.x=Math.pow(Math.max(0,-Math.cos(a+r*Math.PI)),1.4)*i*1.6),n.arms.forEach((s,r)=>{s.rotation.x=-Math.sin(a+r*Math.PI)*i*.85,s.rotation.z=(r?1:-1)*.08}),n.elbows.forEach((s,r)=>s.rotation.x=-.35-Math.max(0,Math.sin(a+r*Math.PI))*.35),n.body.position.y+=Math.abs(Math.cos(a))*.055*i*2,n.body.position.x=Math.sin(a)*.03,n.body.rotation.set(.04+Math.sin(a*2)*.015,Math.sin(a)*.07,Math.sin(a)*.05),n.head.rotation.set(Math.sin(a*2)*.03,Math.sin(a*.5)*.06,Math.sin(a)*.03)}function Oa(n,e=.36,t=0){let i=Math.sin(t*1.9);n.body.position.y=-e+i*.018,n.body.rotation.set(i*.015,Math.sin(t*.7)*.05,Math.sin(t*1.1)*.03),n.head.rotation.set(Math.sin(t*1.2)*.05,Math.sin(t*.6)*.18,Math.sin(t*1.4)*.04),n.legs.forEach((a,s)=>a.rotation.set(-1.5+Math.sin(t*2.2+s*Math.PI)*.04,(s?1:-1)*.08,0)),n.knees.forEach((a,s)=>a.rotation.x=1.5+Math.max(0,Math.sin(t*3.1+s*Math.PI))*.12),n.arms.forEach((a,s)=>a.rotation.set(-.55+Math.sin(t*2.4+s*2)*.12,0,(s?1:-1)*.12)),n.elbows.forEach((a,s)=>a.rotation.x=-.7+Math.sin(t*2.8+s*1.6)*.14)}function ta(n,e,t=0){n.arms[0].rotation.set(0,0,-2.5-Math.sin(e*8+t)*.25),n.arms[1].rotation.set(0,0,2.5+Math.sin(e*8+t)*.25),n.body.position.y=Math.abs(Math.sin(e*6+t))*.16,n.face("happy")}function $n(n,e,t=0){let i=Math.abs(Math.sin(e*9+t));n.arms.forEach((a,s)=>a.rotation.set(-1.1,0,(s?-1:1)*(.1+i*.3))),n.elbows.forEach(a=>a.rotation.x=-.7),n.face("happy")}function Mn(n,e){n.arms[1].rotation.set(-1.45+Math.sin(e*7)*.08,0,0),n.elbows[1].rotation.x=0}function Kn(n,e){n.face(Math.sin(e*11)+Math.sin(e*5.3)>.2?"talk":"normal"),n.arms[0].rotation.set(-.55-Math.sin(e*2.7)*.32,0,-.18-Math.sin(e*1.9)*.1),n.elbows[0].rotation.x=-.85-Math.sin(e*3.9)*.3,n.arms[1].rotation.set(-.45-Math.sin(e*2.7+2.4)*.28,0,.18+Math.cos(e*2.2)*.1),n.elbows[1].rotation.x=-.8-Math.cos(e*3.4)*.28,n.head.rotation.set(Math.sin(e*3.1)*.05,Math.sin(e*1.7)*.12,Math.sin(e*2.3)*.04),n.body.position.y+=Math.sin(e*3.4)*.012,n.body.rotation.z=Math.sin(e*1.8)*.03}function ps(n,e){n.head.rotation.x=.42+Math.sin(e*1.6)*.04,n.body.position.y+=Math.sin(e*1.6)*.015,n.arms.forEach((t,i)=>t.rotation.x=-.25+Math.sin(e*1.6+i)*.05),n.head.rotation.z=Math.sin(e*1.5)*.06,n.face("squint")}function ch(n,e){n.arms[1].rotation.set(-.9-Math.max(0,Math.sin(e*6))*.6,0,0),n.elbows[1].rotation.x=-.8+Math.sin(e*6)*.5,n.arms[0].rotation.set(-.6,0,.1),n.elbows[0].rotation.x=-.8}var pr=(n,e,t,i)=>Math.atan2(t-n,i-e);function ap(n,e){let t=Xf(e.idea),i=nh(t),a={hero:e.hero.name,friend:e.friend.name,villain:e.villain.name},s=Kf(t,a,e.style,e.vehicle);if(t.plot===26){let z=[["kota",0,!1],["ruko",3,!0],["rumah",3,!1],["sawah",3,!1],["rumah",0,!1],["hutan",3,!1],["bengkel",4,!1],["rumah",1,!0],["gedung",1,!1],["kota",2,!1],["stadion",0,!1]];s.forEach((I,ue)=>{let[j,G,ce]=z[ue];I.place={type:j,style:G,mood:2,inside:ce}})}let r=new dn(38,16/9,.1,900);n.shadowMap.enabled=!0;let o=new ne,c=z=>{let I=_a(z);return o.add(I.root),I},u={...e.hero},l=c(i.name.startsWith("Murid")?{...c0(u,i),gender:"anak"}:c0(u,i)),m=l.look.gender==="anak",f=c(m?{...e.friend,gender:"anak",outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a"}:e.friend),p=c(m?{...e.villain,gender:"anak",outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a",hat:"none",tool:"none",mustache:!1}:e.villain),h=[c(l0(xa("Polisi"))),c(l0(Ji[1]))],x=Array.from({length:8},(z,I)=>c(eh(t.number*31+I))),g=Array.from({length:11},(z,I)=>{let ue=eh(t.number*57+I,"anak");return c({...ue,outfit:"seragam",top:"#f4f4f0",bottom:"#b8202a"})}),b=c(l0(xa("Guru SD"))),y=[l,f,p,...h,...x,...g,b],T=new ne;o.add(T);let v=/Es/.test(i.name)?"es":/Bakso/.test(i.name)?"bakso":"makanan",S=Jf(T,0,0,v),E=new ne;T.add(E),Yt(E,0,0,2.2,.9,.95),Qi(E,-.5,.99,0,Math.PI),ui(E,.55,.99,0,.35);let M=Zn(t.vehicle==="sepeda"?"sepeda":"motor");T.add(M.root);let w=new ne;T.add(w),_(.8,.5,.35,d("#6a3a1a"),0,.3,0,w),_(.82,.07,.37,d("#e8b840",.3,"#7a5a00",.5,.8),0,.45,0,w);let k=pn("#ffd860",1.8,.7);k.position.y=.5,w.add(k);let P=new ne;T.add(P),_(.36,.3,.3,d("#e03a5a"),0,0,0,P),_(.38,.07,.32,d("#f8d850"),0,.02,0,P),_(.07,.32,.32,d("#f8d850"),0,0,0,P);let D=new ne;T.add(D),_(.7,.55,.6,d("#8a5a2a"),0,.275,0,D);let O=["#ff2030","#2050ff"].map(z=>{let I=pn(z,3,.8);return T.add(I),I}),L=new ne;T.add(L);let V=d("#3a5a7a",.5,void 0,1,.6);_(.14,2.6,.14,V,-1.7,1.3,0,L),_(.14,2.6,.14,V,1.7,1.3,0,L);let K=new ne;K.position.set(-1.7,0,0),L.add(K);for(let z=0;z<7;z++)_(.07,2.2,.07,V,.3+z*.48,1.15,0,K);_(3.4,.1,.09,V,1.7,2.25,0,K),_(3.4,.1,.09,V,1.7,.25,0,K),_(3.4,.08,.08,V,1.7,1.25,0,K);let F=pn("#ffe9b0",2.6,.75);F.position.set(0,3.1,.3),L.add(F),_(.09,3.1,.09,V,0,1.55,.3,L),J(.16,d("#fff2c8",.3,"#ffdf8a",2.2),0,3.15,.3,L,12);let H=new ne;T.add(H);let ee=new Wt(new tn(.07,.09,.42,12),d("#c8a028",.4,void 0,1,.7));ee.rotation.z=Math.PI/2,H.add(ee);let q=pn("#fff0b8",1.5,.85);q.position.set(.35,0,0),H.add(q);let re=on(512,640,(z,I,ue)=>{z.fillStyle="#f4ecd8",z.fillRect(0,0,I,ue),z.strokeStyle="#6a4a2a",z.lineWidth=18,z.strokeRect(9,9,I-18,ue-18),z.fillStyle="#24304a",z.textAlign="center",z.font="900 64px Arial, sans-serif",z.fillText("3 LANGKAH",I/2,110),z.font="800 72px Arial, sans-serif",z.fillText("1. PERIKSA",I/2,250),z.fillText("2. KUNCI",I/2,380),z.fillText("3. CATAT",I/2,510)}),Me=new ne;T.add(Me);let Le=new Wt(new ut(1.5,1.9),fn(re));Le.position.y=1.55,Me.add(Le),_(1.6,2,.08,d("#6a4a2a"),0,1.55,-.05,Me),_(.1,.7,.1,d("#6a4a2a"),-.6,.3,-.05,Me),_(.1,.7,.1,d("#6a4a2a"),.6,.3,-.05,Me);let at=new ne;T.add(at);let oe=new Wt(new mt(.16,.62,4),d("#ffffff",.9));oe.rotation.x=Math.PI/2,oe.scale.set(1.6,1,.35),at.add(oe);let Pe=new Wt(new ct(1,.035,10,48),new gi({color:"#ffe9a8",transparent:!0,opacity:.8}));Pe.rotation.x=Math.PI/2,T.add(Pe);let Oe=(z,I,ue)=>{let j=new ne;return ue(j),j.position.set(0,-.38,.05),j.visible=!1,z.elbows[I].add(j),j},Qe=z=>{U(.09,.07,.13,d("#f4f4f0",.35),0,.02,.06,z),U(.082,.082,.015,d("#7a3a1a",.25),0,.085,.06,z);let I=new Wt(new ct(.05,.014,8,18),d("#d83a4a",.4));I.position.set(.1,.02,.06),z.add(I),U(.12,.09,.02,d("#d83a4a",.4),0,-.05,.06,z)},Z=Oe(f,1,Qe),ve=Oe(l,0,Qe),Xe=Oe(l,0,z=>{let I=d("#e8b840",.3,"#7a5a00",.4,.8),ue=new Wt(new ct(.07,.02,8,20),I);ue.position.set(0,.1,.06),z.add(ue),_(.035,.22,.03,I,0,-.06,.06,z),_(.09,.035,.03,I,.04,-.15,.06,z)}),Ge=Oe(l,1,z=>{let I=d("#b8c0cc",.3,void 0,1,.7);U(.025,.03,.42,I,0,.08,.05,z);let ue=new Wt(new ct(.075,.03,8,18,4.4),I);ue.position.set(0,.33,.05),ue.rotation.z=.8,z.add(ue)}),rt=pn("#fff0b8",1.35,.85);rt.position.set(0,0,.34),l.parts.tool?.add(rt);let yt=new ne;T.add(yt),[-.26,.26].forEach(z=>_(.07,2.7,.07,d("#9a6a36",.8),z,1.35,0,yt));for(let z=0;z<6;z++)U(.03,.03,.52,d("#b8843e",.8),0,.35+z*.42,0,yt).rotation.z=Math.PI/2;let de=new ne;K.add(de);for(let z=0;z<9;z++){let I=new Wt(new ct(.07,.02,6,14),d("#8a94a4",.35,void 0,1,.7));I.position.set(2.75+Math.cos(z/8*Math.PI*2)*.34,1.15+Math.sin(z/8*Math.PI*2)*.3,.1),I.rotation.y=z*.7,de.add(I)}de.visible=!1;let Ce=new ne;T.add(Ce),_(.62,.3,.34,d("#c83a2a",.5),0,.15,0,Ce),_(.4,.06,.08,d("#7a2018",.5),0,.36,0,Ce);let Re=260,ze=Array.from({length:Re*3},(z,I)=>Math.sin(I*127.1+311.7)*43758.5453%1).map(Math.abs),ke=new Qs(new ut(.11,.07),new gi({side:Ft}),Re),Y=["#ff3a5a","#ffd030","#30c8ff","#60e070","#c070ff"];for(let z=0;z<Re;z++)ke.setColorAt(z,new pt(Y[z%Y.length]));ke.frustumCulled=!1;let he=new Qs(new Vi(.012,.32,.012),new gi({color:"#a8c0ff",transparent:!0,opacity:.5}),Re);he.frustumCulled=!1;let ye=Array.from({length:10},()=>{let z=J(.035,d("#ffd060",.3,"#ffa000",3),0,0,0,T,6);return z.castShadow=!1,z});T.add(ke,he);let Je=new Sn,it=(z,I,ue,j)=>{z.visible=!0;for(let G=0;G<Re;G++){let ce=6-(ze[G*3+1]*6+I*ue*(.7+ze[G*3]*.6))%6;Je.position.set((ze[G*3]-.5)*14,ce,(ze[G*3+2]-.5)*10),Je.rotation.set(j?I*3+G:0,j?G:0,j?I*2+G*2:0),Je.updateMatrix(),z.setMatrixAt(G,Je.matrix)}z.instanceMatrix.needsUpdate=!0},W=new Map,Nt=new Map,dt=new Map,Tt=z=>{let I=o0(z.place),ue=W.get(I);return ue||W.set(I,ue=np(z.place)),ue},me=!1,Ze=0,je=(z,I,ue,j=0,G=.12,ce=36)=>{j+=Math.sin(Ze*.35)*.035,G+=Math.sin(Ze*.27+1)*.012,r.fov=ce;let Be=Math.tan(jl.degToRad(ce/2)),N=me?I*.66:I,ae=Math.max(ue/(2*Be),N/(2*Be*r.aspect)),xe=Ze%8/8,Te=xe*xe*(3-2*xe);return Ze<8||Ze>=80?ae*=.88+Te*.24:ae*=1.06-Te*.12,r.position.set(z[0]+Math.sin(j)*Math.cos(G)*ae,Math.max(.35,z[1]+Math.sin(G)*ae),z[2]+Math.cos(j)*Math.cos(G)*ae),r.lookAt(...z),r.updateProjectionMatrix(),ae},Ve=(z,I,ue,j,G=0)=>{z.visible=!0,z.position.set(I,ue,j),z.rotation.set(0,G,0)},C=z=>Math.min(s.length-1,Math.floor(z/$i));function A(z){let I=St(z,0,Da-.001),ue=C(I),j=s[ue],G=I-ue*$i,ce=vt(G/$i),Be=G>=3.2,N=vt((G-3.2)/3.6);Ze=I;let ae=G>1.6&&G<6.8;me=r.aspect<1,y.forEach((pe,Ae)=>lh(pe,I,Ae)),T.children.forEach(pe=>pe.visible=!1),ye.forEach(pe=>pe.visible=!1);let xe=()=>{ae&&(j.speaker==="h"?Kn(l,I):j.speaker==="f"?Kn(f,I):j.speaker==="v"?Kn(p,I):j.speaker==="c"&&x.concat(g).forEach((pe,Ae)=>pe.root.visible&&pe.face(Math.sin(I*14+Ae)>0?"talk":"happy")))},Te=j.speaker==="f"?f:j.speaker==="v"?p:l,De=(pe,Ae)=>{let _e=pe.root.position;return je([_e.x,_e.y+1.85*pe.root.scale.y,_e.z],2.35,1.65,Ae,.06)};if(j.action==="drive"||j.action==="cabin"){let pe=j.vehicle+j.place.mood,Ae=[l,f,...j.speaker==="v"?[p]:[],x[0],x[1]],_e,qe=10;if(j.action==="drive"){let nt=Nt.get(pe);if(!nt){let Rt=Qf(j.vehicle,j.place.mood),$t=Zn(j.vehicle);Rt.scene.add($t.root),Nt.set(pe,nt={...Rt,v:$t})}_e=nt.scene,nt.update(I),nt.v.update(I,!0);let Ht=nt.medium==="air"?Math.sin(I*1.8)*.08:nt.medium==="udara"?Math.sin(I*1.2)*.25:Math.sin(I*14)*.012,Zt=Se(-1.2,.8,ce);nt.v.root.position.set(Zt,nt.baseY+Ht,0),nt.v.root.rotation.set(nt.medium==="air"?Math.sin(I*1.3)*.02:0,0,nt.medium!=="darat"?Math.sin(I*1.5)*.02:0),_e.add(o);let mn=nt.v.seats;Ae.slice(0,mn.length).forEach((Rt,$t)=>{let bn=mn[$t];fe(Rt,Zt+bn.p[0],bn.p[2],bn.ry,nt.baseY+Ht+bn.p[1],bn.s),bn.sit&&Oa(Rt,.36,I),$t>0&&!bn.sit&&j.vehicle.startsWith("kapal")&&(Rt.arms[1].rotation.z=2.3+Math.sin(I*5+$t)*.3)}),xe();let Vt=nt.v.length;if(!Be)qe=je([Zt,nt.baseY+1.8,0],Vt*1.35,5.5,Se(.55,.15,vt(G/4.2)),Se(.26,.14,ce),36);else{let Rt=Ae[0].root.position;qe=je([Rt.x,Rt.y+1.1,Rt.z],4.6,3,Se(-.2,.3,N),.12)}}else{let nt=dt.get(pe);if(nt||dt.set(pe,nt=ep(j.vehicle,j.place.mood)),_e=nt.scene,nt.update(I),_e.add(o),Ae.slice(0,nt.seats.length).forEach((Ht,Zt)=>{let mn=nt.seats[Zt];fe(Ht,mn.p[0],mn.p[2],mn.ry,mn.p[1],mn.s),mn.sit&&Oa(Ht,.36,I),Ht.head.rotation.y+=Math.sin(I*.8+Zt)*.25}),xe(),!Be)qe=je([0,1.7,-.8],10,4.2,Se(-.14,.14,ce),.12,42);else{let Ht=Ae.indexOf(Te);qe=De(Ae[Ht<0||Ht>=nt.seats.length?0:Ht],Se(.3,.05,N))}}_e.fog&&Object.assign(_e.fog,{near:qe,far:qe+40}),n.render(_e,r);return}let Ie=Tt(j),$e=Ie.scene;Ie.update(I),$e.add(o);let le=Ie.spec.type==="sekolah"&&Ie.spec.inside,[ht,Ke]=Ie.work,ge=[0,1.4,0],Ne=[8,4.4],lt=Se(-.22,.12,ce),Ut=.16,It=Te,Rn=(pe=[])=>{let Ae=Ie.seats.map((_e,qe)=>[_e,qe]).filter(([,_e])=>!pe.includes(_e));g.forEach((_e,qe)=>{let nt=Ae[qe];nt&&(fe(_e,nt[0][0],nt[0][1]+.12,Math.PI),Oa(_e,.3,I),_e.head.rotation.y=Math.sin(I*.8+qe*2)*.2,qe%4===1&&Math.sin(I*.9+qe)>.6&&_e.arms[1].rotation.set(0,0,2.7))})},di=(pe,Ae=-2.6,_e=1.35)=>x.slice(0,pe).map((qe,nt)=>{let Ht=(nt-(pe-1)/2)*_e;return fe(qe,Ht,Ae-nt%2*.8,pr(Ht,Ae,0,.5)),qe});if(t.plot===26){let Ae=[0,2,4,6,9];Ae.includes(ue)&&Ve(L,0,0,-2.2),K.rotation.x=0,F.material.opacity=.8,de.visible=ue>=6&&Ae.includes(ue),[Z,ve,Xe,Ge].forEach(Vt=>Vt.visible=!1),l.parts.tool&&(l.parts.tool.visible=!0),rt.material.opacity=.85;let _e=(Vt,Rt,$t=.4)=>{let bn=Se(Vt,Rt,vt(G/7)),fi=Math.sign(Rt-Vt)||1;return fe(l,bn,$t,fi>0?Math.PI/2:-Math.PI/2),wn(l,I,6.8,.5),l.arms[1].rotation.set(-.95+Math.sin(I*2.1)*.1,0,.12),l.elbows[1].rotation.x=-.35,l.head.rotation.y=Math.sin(I*.9)*.3,bn},qe=(Vt,Rt=-.6)=>di(Vt,Rt,1.5),nt=[f,l,f,f,p,f,p,f,l,l,f];switch(ue){case 0:{let Vt=vt(G/1.1);K.rotation.x=-Vt*1.25+Math.sin(Math.max(0,G-1.1)*9)*Math.exp(-Math.max(0,G-1.1)*2.2)*.08,fe(l,-.6,.6,.3),l.face("wow"),l.body.position.y+=Math.exp(-G*3)*.22,l.arms.forEach(($t,bn)=>$t.rotation.z=(bn?1:-1)*(.9+Math.sin(I*10)*.15)),l.parts.tool&&(l.parts.tool.visible=!1);let Rt=vt(G/3);Ve(H,Se(-.1,.85,Rt),.12,1.1),H.rotation.set(0,0,-Rt*9),q.material.opacity=.9,ye.forEach(($t,bn)=>{let fi=St(G/2.2);$t.visible=G<2.6,$t.scale.setScalar(2.2+fi*3),$t.position.set(Math.cos(bn*2.4)*(.5+fi*1.8),.25+fi*.8,-2.2+.6+Math.sin(bn*2.4)*fi)}),ge=G<3?[-.6,1.7,.6]:[0,1.6,-.6],Ne=G<3?[3,2.3]:[8.5,4.6],lt=Se(-.15,.25,ce),Ut=Se(.05,.24,ce),It=l;break}case 1:{Ve(D,-1.2,0,.35),fe(l,-1.2,.5,.7),Oa(l,.3,I),G<1.4&&(l.parts.tool&&(l.parts.tool.visible=!1),Ve(H,-.55,.12,1.05),H.rotation.set(0,.6,0),l.body.rotation.x=.45*Math.sin(St(G/1.4)*Math.PI),l.arms[1].rotation.set(-1.15,0,.1));let Vt=Se(4.2,.9,vt(G/3));fe(f,Vt,.5,G<3?-Math.PI/2:-.85),G<3&&wn(f,I),f.arms[1].rotation.set(-.85,0,.15),f.elbows[1].rotation.x=-.55,G<4.6?Z.visible=!0:(ve.visible=!0,l.arms[0].rotation.set(-.85,0,-.15),l.elbows[0].rotation.x=-.6,l.face("happy")),fe(x[1],2.9,-.7,-.5),$n(x[1],I,1),ge=[0,1.45,.2],Ne=[5.4,3.3],lt=Se(-.3,.2,ce),It=f;break}case 2:{K.rotation.x=-1.25,fe(p,1.6,.3,-.85),Mn(p,I),_e(-3,-.1,-.7),fe(f,-3.4,.5,.8),fe(x[2],3.3,-.5,-.6),ge=[0,1.5,-.2],Ne=[7.2,4],lt=Se(.35,-.2,ce),It=p;break}case 3:{_e(-2.8,1.6,.5),l.face(G>4?"wow":"normal"),l.head.rotation.x=.3,fe(f,2.9,-.4,-.7),f.face("wow"),qe(3,-1.4),ge=[0,1.4,-.2],Ne=[7.6,4.1],lt=Se(-.4,.3,ce),It=l;break}case 4:{K.rotation.x=-.12+Math.sin(I*14)*.02*(G<2?1:0),_e(2.2,-.6,.7),Ve(yt,1.55,0,-1.15),yt.rotation.x=-.3,fe(x[0],2.45,-.35,-.75),x[0].arms[1].rotation.set(-1.05,0,.35),x[0].elbows[1].rotation.x=-.25,fe(f,3.7,.5,-.7),fe(p,-3.1,-.3,.8),ge=[.4,1.45,-.2],Ne=[7.6,4.1],lt=Se(.3,-.3,ce),It=x[0];break}case 5:{_e(-2.6,1.8,.5);let Vt=G<3?Math.sin(I*22)>0?.9:.08:.03;rt.material.opacity=Vt,l.face(G>3.2?"wow":"normal"),fe(f,3,-.5,-.7),f.face("wow"),fe(p,-3.4,-.6,.7),qe(2,-1.6),ge=[0,1.4,-.2],Ne=[7.6,4.1],lt=Se(-.35,.35,ce),It=l;break}case 6:{K.rotation.x=Se(-.9,-.05,vt(G/6)),fe(l,-1.9,-1.1,.55),l.parts.tool&&(l.parts.tool.visible=!1),Ge.visible=!0,ch(l,I),l.head.rotation.x=.25,Ve(Ce,-1.15,0,-.55,.4),fe(f,1.5,-.4,-.7),f.face("happy"),fe(p,2.8,-1,-.9),fe(x[0],-3.4,-.2,.8),$n(x[0],I,2),ye.slice(0,6).forEach((Vt,Rt)=>{let $t=(I*1.8+Rt/6)%1;Vt.visible=!0,Vt.scale.setScalar(1),Vt.position.set(-1.7+Math.cos(Rt*2.3)*$t*.5,1.1+$t*.5-$t*$t,-2.2+.35)}),ge=[-.6,1.35,-.9],Ne=[6,3.6],lt=Se(.45,-.1,ce),Ut=.2,It=l;break}case 7:{rt.material.opacity=.3,Ve(D,-.4,0,.35),fe(l,-.4,.5,.35),Oa(l,.3,I),ps(l,I),fe(f,1.2,.4,-.8),f.arms[0].rotation.set(-.7,0,-.5),f.face("squint"),fe(p,3,-.8,-.6),ge=[.1,1.3,.2],Ne=[Se(6,3.8,ce),3.1],lt=Se(.45,-.1,ce),It=l;break}case 8:{Ve(Me,-1.7,0,-1.3,.25),fe(p,.1,-.8,-.4),Mn(p,I),fe(l,1.7,.1,-.8),l.head.rotation.x=Math.sin(I*2.2)*.12,fe(f,3,-.5,-.7),$n(f,I,1),qe(3,-2),ge=G<2?[-1.3,1.6,-1.1]:[0,1.5,-.5],Ne=G<2?[3.2,2.7]:[6.8,3.9],lt=Se(.2,-.25,ce),It=p;break}case 9:{K.rotation.x=0,F.material.opacity=1,fe(l,0,.5,.1),l.face("happy"),Xe.visible=!0,l.arms[0].rotation.set(0,0,-2.45+Math.sin(I*7)*.15),l.elbows[0].rotation.x=-.15,G>2&&(l.body.position.y+=Math.abs(Math.sin(I*6))*.13),[f,p].forEach((Vt,Rt)=>{fe(Vt,Rt?1.9:-1.9,.2,Rt?-.5:.5),$n(Vt,I,Rt)}),x.slice(0,5).forEach((Vt,Rt)=>{fe(Vt,-3.4+Rt*1.7,-.9-Rt%2*.5,Math.sin(Rt)*.25),Rt%2?ta(Vt,I,Rt):$n(Vt,I,Rt)}),it(ke,I,1.2,!0),ge=[0,1.6,-.4],Ne=[Se(6.4,9.2,ce),4.4],lt=Se(-.35,.3,ce),Ut=.18,It=x[0];break}default:{let Vt=[l,f,p,x[0],x[1],x[2]],Rt=[0,-1.3,1.3,-2.6,2.6,-3.9];Vt.forEach((fi,ia)=>{fe(fi,Rt[ia],.3-Math.abs(Rt[ia])*.18,-Rt[ia]*.05),fi.face("happy"),G>2&&ia>0&&fi.arms[ia%2].rotation.set(0,0,(ia%2?1:-1)*(2.4+Math.sin(I*7+ia)*.3))}),l.arms[0].rotation.set(0,0,-2.4+Math.sin(I*7)*.25);let $t=G%4/4;Ve(Pe,0,.25,.2),Pe.scale.setScalar(.6+$t*3.4),Pe.material.opacity=.75*(1-$t);let bn=Se(-5,5.5,vt(G/7));Ve(at,bn,3.1+Math.sin(G*1.8)*.35,-.8),at.rotation.set(Math.sin(G*2)*.25,Math.PI/2,Math.sin(G*2.6)*.4),it(ke,I,.7,!0),ge=[0,1.55+ce*.5,-.3],Ne=[Se(5.2,10.5,vt((G-2)/5)),Se(3.4,5.8,vt((G-2)/5))],lt=Se(.15,0,ce),Ut=Se(.06,.24,ce),It=l;break}}xe(),j.speaker==="c"&&ae&&Kn(x[0],I);let Ht=Math.min(3,Math.floor(G/2)),Zt,mn=nt[ue];Ht===1&&It.root.visible&&ue!==0?Zt=De(It,St(It.root.rotation.y*.45,-.55,.55)+Se(-.1,.1,N)):Ht===2&&mn.root.visible&&mn!==It&&![9,10].includes(ue)?Zt=De(mn,St(mn.root.rotation.y*.45,-.55,.55)+Se(.1,-.1,N)):Ht===3&&![0,10].includes(ue)?Zt=je(ge,Ne[0]*.78,Ne[1]*.9,-lt*.9,Ut+.05):Zt=je(ge,Ne[0],Ne[1],lt,Ut),$e.fog&&Object.assign($e.fog,{near:Zt+1,far:Zt+34}),n.render($e,r);return}switch(j.action){case"establish":{let pe=Se(-6,-.8,vt(G/6));fe(l,pe,.6,G<6?Math.PI/2:0),G<6&&wn(l,I),x.slice(0,4).forEach((Ae,_e)=>{let qe=_e%2?1:-1,nt=((_e*4+I*qe*.9)%18+18)%18-9;fe(Ae,nt,-1.6+_e%3*.5,qe*Math.PI/2),wn(Ae,I+_e,5.5,.4)}),le&&Rn(),ge=[0,Se(2.8,2,ce),-3],Ne=[Se(17,11,ce),Se(9,6.4,ce)],Ut=Se(.34,.1,ce),lt=Se(-.45,.05,ce),It=l;break}case"arrive":{let pe=vt(G/4.5),Ae=le?0:-.4,_e=le?-5.4:0,qe=Se(-6.5,Ae,pe),nt=Se(le?-5.4:2,_e,pe);fe(l,qe,nt,pe<.98?pr(-6.5,le?-5.4:2,Ae,_e):0),pe<.98?wn(l,I):l.arms[0].rotation.z=-2.3-Math.sin(I*7)*.3,fe(f,Ae+2,_e+(le?.3:-.3),pr(Ae+2,_e,Ae,_e)),le?Rn():di(3,-3),ge=[Ae,1.4,_e],Ne=[9,4.6];break}case"talk":{let pe=le?-4.6:.2;fe(l,-1.15,pe,1),fe(f,1.15,pe,-1),j.speaker==="c"&&di(4),j.speaker==="v"&&fe(p,2.3,pe-.7,-1.1),j.speaker==="h"&&(f.head.rotation.x=Math.sin(I*3)*.08),ge=[0,1.55,pe],Ne=[5.6,3.3],lt=Se(-.25,.2,ce);break}case"work":{["es","bakso","makanan"].includes(v)&&/Penjual|Tukang Bakso|Peracik/.test(i.name)&&!Ie.spec.inside?(Ve(S,ht-.4,0,Ke+.5),fe(l,ht-.4,Ke-.4,0)):(Ve(E,ht-.2,0,Ke+.7),fe(l,ht-.2,Ke-.1,0)),ch(l,I),l.face("happy"),l.head.rotation.x=.15+Math.sin(I*2)*.08,fe(f,ht-2.6,Ke+.4,pr(ht-2.6,Ke,ht,Ke)),j.speaker==="f"&&Mn(f,I),le&&Rn(),ye.slice(0,6).forEach((Ae,_e)=>{let qe=(I*1.5+_e/6)%1;Ae.visible=!0,Ae.position.set(ht-.2+Math.cos(_e*2.3)*qe*.8,1.15+qe*.7-qe*qe,Ke+.7+Math.sin(_e*2.3)*qe*.4)}),ge=[ht-.9,1.35,Ke],Ne=[6,3.6],lt=Se(.45,-.1,ce);break}case"teach":{let pe=le?-6.2:-1.5,Ae=-1.2+Math.sin(I*.7)*1.2;fe(l,Ae,pe,.15),l.arms[0].rotation.set(0,0,-2-Math.sin(I*3)*.3),le?Rn():x.slice(0,6).forEach((_e,qe)=>{fe(_e,-3.5+qe*1.4,1.2+qe%2*.7,Math.PI)}),ge=[0,1.5,le?-3:-.4],Ne=[11,5.4],Ut=.3,lt=Se(.3,-.2,ce),It=l;break}case"study":{if(fe(b,-.6,le?-6.2:-2,.2),b.arms[0].rotation.z=-2-Math.sin(I*2.5)*.3,le){let pe=[6,5,7];[l,f,p].forEach((Ae,_e)=>{let qe=Ie.seats[pe[_e]];fe(Ae,qe[0],qe[1]+.12,Math.PI),Oa(Ae,.3,I)}),Rn(pe),l.arms[1].rotation.set(0,0,G>3?2.7:.1),l.face("happy"),ge=[-.4,1.3,-2.6],Ne=[10,5],Ut=.3}else[l,f,p].forEach((pe,Ae)=>fe(pe,-1.4+Ae*1.4,.6,Math.PI)),ge=[0,1.4,0],Ne=[6,3.8];lt=Se(-.35,.15,ce);break}case"sell":{let pe=le?0:-1.2;Ve(S,pe,0,.3,0),fe(l,pe,-.6,.35),l.face("happy"),Mn(l,I),l.arms[1].rotation.x=-.9-Math.sin(I*3)*.35,(Ie.spec.type==="sekolah"?g:x).slice(0,4).forEach((_e,qe)=>{let nt=pe+1.9+qe*1.05,Ht=vt((G-qe*.4)/3),Zt=Se(nt+6,nt,Ht);fe(_e,Zt,.7+qe%2*.3,-Math.PI/2+(Ht>.98?.45:0)),Ht<.98?wn(_e,I+qe,6,.4):qe===0&&(Mn(_e,I),_e.face("happy"))}),ge=[pe+1.3,1.5,.2],Ne=[7.6,3.8];break}case"repair":{Ve(M.root,.2,0,.2,.15),M.update(I,!1),fe(l,-.3,-.7,.3),Oa(l,.45,I),ch(l,I),l.head.rotation.x=.3,fe(f,2.4,.4,-1.1),fe(x[0],-2.6,.4,1.1),j.speaker==="c"&&Kn(x[0],I),G>5.5&&l.face("happy"),ye.forEach((pe,Ae)=>{let _e=(I*2+Ae/10)%1;pe.visible=Math.sin(I*6)>-.3,pe.position.set(.1+Math.cos(Ae*1.9)*_e,.9+_e*.6-_e*_e*1.3,.5+Math.sin(Ae*1.9)*_e*.5)}),ge=[0,1.2,0],Ne=[6,3.4],It=j.speaker==="c"?x[0]:Te;break}case"accuse":{fe(l,0,le?-4.6:.6,0),l.face(G<3?"wow":"squint"),l.head.rotation.y=Math.sin(I*4)*.45,l.arms.forEach((Ae,_e)=>Ae.rotation.z=(_e?1:-1)*.7);let pe=le?-4.6:.6;[...x.slice(0,5)].forEach((Ae,_e)=>{let qe=-2.1+_e*1.05,nt=Math.sin(qe)*3.1,Ht=pe-Math.cos(qe)*2.2,Zt=le?g[_e]:Ae;fe(Zt,nt,Ht,pr(nt,Ht,0,pe)),Mn(Zt,I+_e),Zt.face("angry")}),fe(p,3.6,pe+.8,-1.2),p.face("happy"),Ie.spec.inside||it(he,I,9,!1),ge=[0,1.4,pe-.5],Ne=[Se(10,7,ce),4.6],lt=Se(-.4,.3,ce),It=l;break}case"sad":{let pe=le?-4.6:.5;Ve(D,0,0,pe-.15),fe(l,0,pe,.2),Oa(l,.3,I),ps(l,I),l.arms.forEach((Ae,_e)=>Ae.rotation.set(-.9,0,(_e?-1:1)*.15)),Ie.spec.inside||it(he,I,8,!1),ge=[0,1.3,pe],Ne=[Se(7,4,ce),3.2],lt=Se(.5,-.15,ce),It=l;break}case"help":{let pe=le?-4.6:.4,Ae=vt(G/3);fe(l,-.8,pe,.9);let _e=Se(5.5,.8,Ae);fe(f,_e,pe,Ae<.98?-Math.PI/2:-.9),Ae<.98?(wn(f,I),ps(l,I)):(Mn(f,0),f.arms[1].rotation.x=-1.2,f.face("happy"),G>4.5?(Mn(l,0),l.arms[1].rotation.x=-1.1,l.face("happy")):l.face("wow")),Ve(P,Se(_e-.5,-.1,vt((G-4)/1.5)),1.3,pe+.35),le&&Rn(),ge=[0,1.45,pe],Ne=[6,3.5];break}case"praise":{let pe=le?-4.6:.3;fe(l,0,pe,0),l.face("happy"),G>3&&ta(l,I),(le?g:x).slice(0,7).forEach((_e,qe)=>{let nt=-2.2+qe*.73,Ht=Math.sin(nt)*3.6,Zt=pe-Math.cos(nt)*2.4;fe(_e,Ht,Zt,pr(Ht,Zt,0,pe)*.6),qe%2?$n(_e,I,qe):ta(_e,I,qe)}),fe(f,-1.7,pe+.5,.5),$n(f,I),it(ke,I,1.4,!0),ge=[0,1.6,pe-.4],Ne=[Se(7,10,ce),4.4],lt=Se(.35,-.25,ce),Ut=.2,It=l;break}case"crime":{Ve(w,.6,0,-.4);let pe=vt(G/3.2),Ae=vt((G-4.6)/2.6),_e=G<4.6?Se(-5.5,-.2,pe):Se(-.2,7,Ae);fe(p,_e,-.4,G<4.6?Math.PI/2-(pe>.98?.8:0):Math.PI/2),p.body.rotation.x=G<4.6?.28:.15,p.face("angry"),G<3.2?(wn(p,I,4,.35),p.head.rotation.y=Math.sin(I*3)*.8):G<4.6?(Mn(p,I),p.arms[1].rotation.x=-1,p.face("happy")):(wn(p,I,11,.8),Ve(w,_e-.3,.9,-.1)),ge=[G<4.6?0:Se(0,3,Ae),1.3,-.4],Ne=[6.4,3.6],lt=.15,It=p;break}case"chase":{let pe=-7+G*1.7;fe(p,pe+3.1,.2,Math.PI/2),wn(p,I,12,.85),p.body.rotation.x=.2,p.head.rotation.y=Math.sin(I*2)>.4?-1.2:0,p.face("wow"),fe(l,pe,.5,Math.PI/2),wn(l,I+.3,12,.85),l.body.rotation.x=.2,l.face("angry"),fe(f,pe-1.8,-.4,Math.PI/2),wn(f,I+.7,11,.75),di(5,-3.2,2.6).forEach(Ae=>Ae.face("wow")),ge=[pe+1.3,1.3,.2],Ne=[7.5,4],lt=Be?Se(.9,.6,N):Se(-.2,.1,ce),Ut=.12;break}case"arrest":{let pe=le?-4.6:.3;fe(p,.2,pe,-.15),p.arms.forEach((_e,qe)=>_e.rotation.set(.65,0,(qe?-1:1)*.1)),ps(p,I);let Ae=h[0];fe(Ae,Se(4.5,1.35,vt(G/2.2)),pe-.2,-.8),G<2.2?wn(Ae,I):(Mn(Ae,0),Ae.arms[1].rotation.x=-.8),fe(h[1],3.1,pe-1.2,-.5),fe(l,-1.7,pe+.2,.7),G>2.5&&Mn(l,I),l.face(G>5?"happy":"angry"),di(4,-3.2,1.6),O.forEach((_e,qe)=>{_e.visible=Math.floor(I*5+qe)%2===0,_e.position.set(qe?4.5:-4.5,2.6,-2.5)}),ge=[.2,1.5,pe],Ne=[6.6,3.8],It=j.speaker==="v"?p:j.speaker==="h"?l:Ae;break}case"investigate":{let pe=-2.5+vt(G/5)*2.6;fe(l,pe,.2,G<5?1.2:.4),G<5&&wn(l,I,3.5,.3),l.body.rotation.x=.22,l.arms[1].rotation.set(-1.1,Math.sin(I*2)*.4,0),l.head.rotation.y=Math.sin(I*1.7)*.5,fe(f,pe-1.5,-.6,1),f.face(G>5?"wow":"normal"),j.speaker==="f"&&Mn(f,I),Ve(w,2.2,-.25,.3,.4);let Ae=ye[0];Ae.visible=!0,Ae.scale.setScalar(2+Math.sin(I*8)*.6),Ae.position.set(pe+1.2+Math.sin(I*2)*.5,.06,.5),ge=[pe+.6,1.2,0],Ne=[6,3.6],lt=Se(-.5,.2,ce);break}case"discover":{let pe=le?-4.6:.2;Ve(w,.3,0,pe+.3),fe(l,-.9,pe,.8),fe(f,1.6,pe-.2,-.8),G>1.2?(l.face("wow"),f.face("wow"),l.arms.forEach((Ae,_e)=>Ae.rotation.z=(_e?1:-1)*.9),Mn(f,I)):l.head.rotation.x=.3,ye.forEach((Ae,_e)=>{let qe=(I*.7+_e/10)%1;Ae.visible=G>1.2,Ae.position.set(.3+Math.cos(_e*2.1+I)*.6,.5+qe*1.6,pe+.3+Math.sin(_e*2.1+I)*.4)}),j.speaker==="c"&&di(3),le&&Rn(),ge=[.2,1.3,pe],Ne=[Se(7,4.6,ce),3.4];break}case"confront":{let pe=le?-4.6:.3,Ae=vt(G/5);fe(l,Se(-3,-1.1,Ae),pe,Math.PI/2-.35),fe(p,Se(3,1.1,Ae),pe,-Math.PI/2+.35),l.face("angry"),p.face("angry"),G<5&&(wn(l,I,3.5,.25),wn(p,I+1,3.5,.25)),j.speaker==="v"?Mn(p,I):Mn(l,I),le?Rn():di(5,-3.4,1.7).forEach(_e=>_e.face("wow")),ge=[0,1.45,pe],Ne=[Se(8,5,ce),3.2],Ut=.02,lt=Se(.35,-.3,ce);break}case"apologize":{let pe=le?-4.6:.3;fe(l,-.85,pe,.9),fe(p,.85,pe,-.9);let Ae=Math.sin(St((G-.6)/3)*Math.PI)*.55,_e=j.speaker==="h"?l:p,qe=_e===l?p:l;_e.body.rotation.x=Ae,_e.face("squint"),G>4?[l,p].forEach(nt=>{Mn(nt,0),nt.arms[1].rotation.x=-1.15,nt.face("happy")}):qe.face("normal"),le?Rn():(fe(f,-2.6,pe-.4,.6),G>4&&$n(f,I)),ge=[0,1.45,pe],Ne=[5.6,3.4],It=_e;break}case"celebrate":{let pe=le?-4.6:0;[l,f,p].forEach((Ae,_e)=>{fe(Ae,[0,-1.6,1.6][_e],pe+.4,0),ta(Ae,I,_e*2)}),x.slice(0,6).forEach((Ae,_e)=>{fe(Ae,-4+_e*1.6,pe-1.6-_e%2*.6,Math.sin(_e)*.3),_e%3?ta(Ae,I,_e):$n(Ae,I,_e)}),it(ke,I,1.6,!0),O.forEach((Ae,_e)=>{let qe=(I*.6+_e*.5)%1;Ae.visible=!0,Ae.position.set(_e?4:-4,3+qe*2.5,-4),Ae.scale.setScalar(.5+qe*4),Ae.material.opacity=1-qe}),ge=[0,1.7,pe-.4],Ne=[Se(8,11,ce),4.6],lt=Se(-.4,.35,ce),Ut=.2,It=l;break}case"ending":{let pe=le?-4.6:.3,Ae=[l,f,p,h[0],b,x[0],x[1]],_e=[0,-1.3,1.3,-2.6,2.6,-3.9,3.9];Ae.forEach((qe,nt)=>{fe(qe,_e[nt],pe-Math.abs(_e[nt])*.2,-_e[nt]*.05),qe.face("happy"),G>2&&qe.arms[nt%2].rotation.set(0,0,(nt%2?1:-1)*(2.4+Math.sin(I*7+nt)*.3))}),it(ke,I,.8,!0),ge=[0,1.5+ce*.6,pe-.5],Ne=[Se(5,12,vt((G-3)/5)),Se(3.4,6.5,vt((G-3)/5))],lt=Se(.1,0,ce),Ut=Se(.06,.26,ce),It=l;break}}xe();let ti;Be&&G<6.8&&!["chase","establish","ending","celebrate","teach"].includes(j.action)&&It.root.visible?ti=De(It,St(-It.root.rotation.y*-.45,-.55,.55)+Se(-.08,.08,N)):ti=je(ge,Ne[0],Ne[1],lt,Ut),$e.fog&&Object.assign($e.fog,{near:ti+1,far:ti+34}),n.render($e,r)}function $(z,I){let ue=St(I,0,Da),{width:j,height:G}=z.canvas,ce=C(Math.min(ue,Da-.001)),Be=s[ce],N=ue-ce*$i,ae=Math.min(j,G)/720;if(z.clearRect(0,0,j,G),!Be.line||N<1.6||N>7.4)return;let xe=Be.line.split(" "),Te=40,De=`800 ${Math.round(Te*ae)}px Arial, sans-serif`;z.font=De,z.textAlign="left",z.textBaseline="middle";let Ie=j*.88,$e=[[]],le=0,ht=z.measureText(" ").width;for(let lt of xe){let Ut=z.measureText(lt).width;le+Ut>Ie&&$e[$e.length-1].length&&($e.push([]),le=0),$e[$e.length-1].push(lt),le+=Ut+ht}let Ke=Math.floor(St((N-1.6)/4.6)*xe.length),ge=G-($e.length*Te*1.3+54)*ae,Ne=0;$e.forEach((lt,Ut)=>{let It=lt.reduce((ti,Wa)=>ti+z.measureText(Wa).width,0)+ht*(lt.length-1),Rn=(j-It)/2,di=ge+Ut*Te*1.3*ae;for(let ti of lt){let Wa=z.measureText(ti).width;z.lineWidth=8*ae,z.lineJoin="round",z.strokeStyle="rgba(0,0,0,.88)",z.strokeText(ti,Rn,di),z.fillStyle=Ne===Ke?"#ffd83d":"#ffffff",z.fillText(ti,Rn,di),Rn+=Wa+ht,Ne++}})}return{render:A,overlay:$,setSize:(z,I)=>{n.setSize(z,I,!1),r.aspect=z/I,r.updateProjectionMatrix()},beats:s,idea:t,job:i,names:a,dispose(){W.forEach(z=>No(z.scene)),Nt.forEach(z=>No(z.scene)),dt.forEach(z=>No(z.scene)),No(o)}}}var we=(n,e,t,i=.3,a=1,s=0,r=0,o=!1)=>[n,e,t,i,a,s,r,o],u_=[we("Buzz Cut Militer","cowok","buzz",.05,.92),we("Crew Cut Klasik","cowok","cap",.12,.98),we("Ivy League Rapi","cowok","sidepart",.15,1,.3),we("Side Part Gentleman","cowok","sidepart",.2,1.05,.6),we("Slick Back Klimis","cowok","cap",.35,1.02),we("Undercut Fade Fringe","cowok","undercut",.15,1.05,.5,.4),we("Undercut Quiff Tinggi","cowok","quiff",.15,1.15,0,.3),we("Pompadour Klasik","cowok","pompadour",.2,1.2),we("Pompadour Modern Fade","cowok","pompadour",.12,1.1,0,.2,!0),we("Quiff Berantakan Keren","cowok","quiff",.18,1.12,.4,.5),we("Spike Anime Runcing","cowok","spike",.15,1.1),we("Spike Pendek Santai","cowok","spike",.1,.95),we("Faux Hawk Tipis","cowok","mohawk",.15,.95),we("Mohawk Punk Tinggi","cowok","mohawk",.2,1.25,0,0,!0),we("Curtain Belah Tengah","cowok","curtain",.35,1.05),we("Curtain Korea Lembut","cowok","curtain",.45,1.1,.2),we("Bowl Cut Jamur","cowok","bowl",.3,1.08),we("French Crop Poni Rata","cowok","undercut",.1,1,0,0),we("Textured Crop Acak","cowok","spike",.12,1.02,.6,.6),we("Caesar Cut Pendek","cowok","cap",.1,1,.1),we("Keriting Pendek Rapi","cowok","curls",.15,1.05),we("Keriting Tebal Mengembang","cowok","curls",.25,1.25),we("Afro Bulat Klasik","cowok","afro",.2,1.2),we("Afro Besar Retro","cowok","afro",.25,1.35),we("Dreadlock Pendek","cowok","dread",.45,1.05),we("Dreadlock Panjang","cowok","dread",.9,1.1),we("Man Bun Atas","cowok","bun",.4,1.05),we("Top Knot Samurai","cowok","topknot",.3,1),we("Mullet Modern","cowok","mullet",.65,1.05,.3),we("Mullet Retro Panjang","cowok","mullet",.95,1.1,.5),we("Gondrong Lurus Bahu","cowok","long",.85,1.05),we("Gondrong Bergelombang","cowok","wavy",.95,1.12),we("Wavy Medium Santai","cowok","wavy",.5,1.08,.4),we("Shaggy Acak Medium","cowok","wavy",.55,1.15,.7,.5),we("Side Swept Poni Miring","cowok","sidepart",.3,1.08,1,.6),we("Asymmetric Undercut","cowok","undercut",.25,1.08,.8,1,!0),we("Two Block Korea","cowok","cap",.3,1.12,.2),we("Comma Hair Korea","cowok","curtain",.3,1.05,.8,.7),we("Spike Two Tone","cowok","spike",.18,1.12,0,.3,!0),we("Quiff Two Tone","cowok","quiff",.15,1.15,0,.4,!0),we("Pixie Cut Manis","cewek","cap",.18,1,.5,.3),we("Pixie Asimetris","cewek","undercut",.2,1.05,.9,1),we("Bob Pendek Rata","cewek","bob",.45,1.08),we("Bob Panjang Sebahu","cewek","bob",.7,1.1),we("Bob Keriting Mengembang","cewek","curls",.55,1.2),we("Bob Asimetris Miring","cewek","bob",.6,1.1,.6,.8),we("Poni Rata Klasik","cewek","long",.8,1.08,0),we("Poni Miring Manis","cewek","long",.85,1.08,1,.4),we("Curtain Bangs Cewek","cewek","curtain",.75,1.12),we("Layer Medium Berlapis","cewek","wavy",.75,1.15,.3),we("Shaggy Wolf Cut","cewek","wavy",.8,1.2,.6,.5),we("Keriting Medium Ceria","cewek","curls",.6,1.22),we("Afro Cewek Bulat","cewek","afro",.3,1.28),we("Cepol Atas Santai","cewek","bun",.35,1.05),we("Cepol Rendah Anggun","cewek","bun",.5,1),we("Space Buns Dua Cepol","cewek","spacebuns",.35,1.1,.2),we("Ekor Kuda Tinggi","cewek","ponytail",.85,1.08),we("Ekor Kuda Rendah","cewek","ponytail",.95,1.02),we("Kuncir Dua Ceria","cewek","twintail",.8,1.1),we("Kuncir Samping Manis","cewek","ponytail",.85,1.05,.5,.8),we("Lurus Panjang Berkilau","cewek","long",1.15,1.1),we("Lurus Sebahu Rapi","cewek","long",.75,1.05,.3),we("Bergelombang Panjang","cewek","wavy",1.15,1.18),we("Keriting Panjang Mengembang","cewek","curls",1,1.28),we("Kepang Satu Belakang","cewek","braid",.95,1.05),we("Kepang Dua Kanan Kiri","cewek","braid",.85,1.08,0,.5),we("Kepang Samping Anggun","cewek","braid",.9,1.05,.4,1),we("Hime Cut Jepang","cewek","long",1.05,1.12,0),we("Twin Tail Panjang Anime","cewek","twintail",1.15,1.15,.2),we("Ponytail Keriting","cewek","ponytail",.9,1.2),we("Bun Kepang Elegan","cewek","bun",.45,1.12,.2),we("Half Up Half Down","cewek","long",1,1.12,.3),we("Hijab Segi Empat Rapi","cewek","hijab",.4,1.08),we("Hijab Panjang Anggun","cewek","hijab",.8,1.12),we("Hijab Syari Lebar","cewek","hijab",1.15,1.18),we("Hijab Pastel Lembut","cewek","hijab",.65,1.1,0,0,!0),we("Dreadlock Cewek Panjang","cewek","dread",1,1.12),we("Mullet Cewek Keren","cewek","mullet",.8,1.12,.7,.6),we("Undercut Cewek Berani","cewek","undercut",.55,1.1,.8,1,!0),we("Bob Two Tone","cewek","bob",.6,1.12,.3,.3,!0),we("Spike Mohawk Mini","unisex","mohawk",.18,1.05,.3),we("Curtain Two Tone","unisex","curtain",.5,1.1,.2,.2,!0),we("Curly Fringe Santai","unisex","curls",.35,1.15,.4),we("Wavy Undercut","unisex","undercut",.4,1.12,.6,.5),we("Bowl Two Tone","unisex","bowl",.35,1.1,0,0,!0),we("Man Bun Keriting","unisex","bun",.5,1.18),we("Top Knot Keriting","unisex","topknot",.4,1.15),we("Ponytail Tinggi Sporty","unisex","ponytail",.75,1.05),we("Braid Mohawk","unisex","mohawk",.7,1.1,0,0,!0),we("Afro Puff Dua","unisex","spacebuns",.3,1.25),we("Shaggy Two Tone","unisex","wavy",.65,1.18,.8,.6,!0),we("Quiff Keriting","unisex","quiff",.25,1.2,.3),we("Pompadour Keriting","unisex","pompadour",.25,1.25),we("Side Part Keriting","unisex","sidepart",.3,1.15,.7),we("Long Layer Two Tone","unisex","long",1.05,1.15,.4,.2,!0),we("Bob Keriting Two Tone","unisex","curls",.65,1.25,.3,.2,!0),we("Buzz Line Design","unisex","buzz",.06,.95,0,.6,!0),we("Undercut Line Art","unisex","undercut",.2,1.05,.4,.8,!0),we("Spike Pelangi Aksen","unisex","spike",.22,1.18,.2,.4,!0),we("Mahkota Kepang","unisex","braid",.6,1.15,.2)],h_=u_.map(([n,e,t,i,a,s,r,o],c)=>({id:c+1,name:n,gender:e,top:t,len:i,vol:a,fringe:s,asym:r,accent:o})),d_=n=>h_[Math.max(1,Math.min(100,Math.round(n)))-1],vn=.4;function ms(n,e,t="#17110f",i="#2e9a6a"){let a=d_(e),s=n.head,r=new ne;s.add(r);let o=d(t,.62),c=d(i,.55),u=d("#e6b04a",.5),l=a.vol,m=a.id*7919,f=()=>(m=m*16807%2147483647)/2147483647,p=(E=1.28,M=-.48,w=1.06,k=o)=>{let P=Q(new nn(vn*w*l,28,14,0,Math.PI*2,0,E),k,0,.01,0,r);return P.rotation.x=M,P},h=(E,M,w,k,P=o)=>J(k,P,E,M,w,r,12),x=(E,M=1.12,w=o)=>{if(E<.08)return;let k=w.clone();k.side=Ft,Q(new tn(vn*1.06*l,vn*M*l,E,24,1,!0,Math.PI*.52,Math.PI*.96),k,0,-E/2+.06,-.02,r)},g=(E,M=7,w=.15,k=o)=>{for(let P=0;P<M;P++){let D=P/(M-1)-.5;Q(new $a(.048,w+E*D*.22,4,8),k,D*.58*l,.28-E*D*.1,Math.cos(D*1.55)*vn*.97,r).rotation.set(-.32,0,E*.55)}},b=(E,M,w=o,k=!1)=>{for(let P=0;P<E;P++){let D=k?.25+f()*.5:f()*1.05,O=k?(P/E-.5)*2.4:f()*Math.PI*2,L=new B(k?(f()-.5)*.16:Math.sin(D)*Math.sin(O),Math.cos(D),k?-Math.sin(O)*.95:Math.sin(D)*Math.cos(O)).applyAxisAngle(new B(1,0,0),-.4).normalize();Q(new mt(.07*l,M*l,7),P%5===0&&a.accent?c:w,L.x*vn*1.05*l,L.y*vn*1.05*l,L.z*vn*1.05*l,r).quaternion.setFromUnitVectors(new B(0,1,0),L)}},y=(E,M,w=1.04,k=0)=>{for(let P=0;P<E;P++){let D=1-P/E*(1.45+k),O=Math.sqrt(Math.max(0,1-Math.min(1,D*D))),L=P*2.399,V=Math.sin(L)*O,K=Math.cos(L)*O;K>.55&&D<.6||h(V*vn*w*l,D*vn*w*l,K*vn*w*l,M*l,P%7===0&&a.accent?c:o)}},T=(E,M,w,k,P=o)=>{let D=new Wi(E.map(O=>new B(...O)));for(let O=0;O<M;O++){let L=O/(M-1),V=D.getPoint(L);h(V.x,V.y,V.z,w+(k-w)*L,P)}},v=(E,M,w)=>{for(let k=0;k<10;k++)h(E+(k%2?.035:-.035),-.1-k*(w/10),M,.095-k*.005,k%4===0&&a.accent?c:o);J(.05,u,E,-.12-w,M,r,8)},S=()=>{if(!a.accent)return;let E=h(.2*l,.34*l,.24,.13,c);E.scale.set(.7,.5,1.5),E.rotation.set(-.5,.3,-.4)};switch(a.top){case"buzz":p(1.32,-.42,1.015),a.accent&&Ye([[.3,.28,.18],[.38,.05,.1],[.36,-.2,-.05]],.018,c,r,8);break;case"cap":p(),g(a.fringe,7,.1),x(a.len*.7),S();break;case"sidepart":{p(1.3,-.55,1.07);let E=h(.1,.36*l,.16,.24);E.scale.set(1.45,.55,1.05),E.rotation.z=-.28-a.fringe*.2,g(a.fringe,6,.12),x(a.len*.7),S();break}case"undercut":{p(1.18,-.5,1.09);let E=h(a.asym*.1,.4*l,.08,.27);E.scale.set(1.25,.62,1.3),E.rotation.z=-a.asym*.35,g(a.fringe,7,.16);let M=Q(new tn(vn*1.02,vn*1,.22,28,1,!0,Math.PI*.15,Math.PI*1.7),d(t,.9).clone(),0,-.08,0,r);M.material.side=Ft,x(a.len*.9),S();break}case"spike":p(1.22),b(34,.26),g(a.fringe,5,.12),x(a.len*.6);break;case"mohawk":p(1.3,-.45,1),b(22,.34,o,!0),x(a.len);break;case"pompadour":{p(1.25,-.55,1.06);let E=h(0,.42*l,.14,.3);E.scale.set(1.05,.78,1.35),E.rotation.x=-.35,h(0,.34*l,-.14,.26).scale.set(1.1,.65,1.2),x(a.len*.7),S();break}case"quiff":{p(1.22,-.5,1.06);let E=h(.03,.44*l,.22,.24);E.scale.set(1.1,.85,1.1),E.rotation.set(-.55,0,-a.asym*.3),g(a.fringe,5,.1),x(a.len*.7),S();break}case"curtain":{p(1.32,-.5,1.08),[-1,1].forEach(E=>{let M=h(E*.2*l,.3*l,.3,.19);M.scale.set(.95,1.25,.8),M.rotation.z=E*.35,T([[E*.4,.08,.12],[E*.45,-.25,.08],[E*.4,-.25-a.len*.5,.1]],6,.11,.08)}),x(a.len),S();break}case"bowl":p(1.5,-.28,1.13),g(0,9,.09),x(.32),S();break;case"mullet":p(1.25),b(16,.16),g(a.fringe,6,.13),x(a.len,1.18);break;case"curls":p(1.25),y(85,.085,1.06,a.len*.55),g(a.fringe,5,.1),x(a.len*.8);break;case"afro":p(1.2),y(120,.13,1.22*l,.1);break;case"dread":{p(1.28);for(let E=0;E<26;E++){let M=Math.PI*.35+E/26*Math.PI*1.3,w=Math.sin(M),k=Math.cos(M);Ye([[w*.2,.4,k*.2],[w*.48*l,.12,k*.48*l],[w*(.5+f()*.08)*l,-.15-a.len*(.6+f()*.5),k*.5*l]],.04,E%6===0&&a.accent?c:o,r,8)}break}case"bun":{p(1.32),g(a.fringe,6,.1),x(a.len*.8),h(0,.55*l,-.1,.19*l);let E=Q(new ct(.12,.032,8,20),u,0,.44*l,-.08,r);E.rotation.x=Math.PI/2,S();break}case"topknot":{p(1.3,-.5,1.03),x(a.len*.7),h(0,.52*l,-.16,.14*l);let E=Q(new mt(.07,.3,8),o,0,.68*l,-.3,r);E.rotation.x=-.95,J(.06,d("#b02020",.5),0,.47*l,-.14,r,8);break}case"ponytail":{p(1.32),g(a.fringe,6,.11);let E=a.asym*.34;T([[E,.34,-.34],[E*1.4,.45,-.58],[E*1.3,.02,-.66],[E,-a.len*.75,-.56]],15,.15,.05),J(.08,u,E,.36,-.38,r,8),x(a.len*.35),S();break}case"twintail":{p(1.32),g(a.fringe,7,.11),[-1,1].forEach(E=>{T([[E*.38,.18,-.1],[E*.6,.02,-.06],[E*.56,-a.len*.6,0],[E*.48,-a.len*.95,.04]],14,.14,.05),J(.07,u,E*.42,.16,-.08,r,8)}),x(a.len*.4);break}case"spacebuns":{p(1.32),g(a.fringe,7,.1),x(a.len*.7),[-1,1].forEach(E=>{h(E*.36*l,.44*l,-.04,.18*l,a.accent&&E>0?c:o),J(.05,u,E*.32,.32,.05,r,8)});break}case"bob":{p(1.38),g(a.fringe,7,.11),x(a.len,1.16),[-1,1].forEach(E=>{let M=_(.14,a.len*.95,.16,o,E*.41*l,-a.len*.32,.14,r);M.rotation.z=E*a.asym*.12}),S();break}case"long":{p(1.34),g(a.fringe,7,.12),x(a.len,1.18),[-1,1].forEach(E=>T([[E*.4,.05,.1],[E*.46,-a.len*.45,.06],[E*.42,-a.len*.85,.1]],8,.11,.07)),S();break}case"wavy":{p(1.32),g(a.fringe,6,.12),x(a.len,1.2),[-1,0,1].forEach(E=>T([[E*.34,.05,E?.05:-.42],[E*.47,-a.len*.35,E?-.05:-.5],[E*.36,-a.len*.65,E?.05:-.42],[E*.46,-a.len*.95,E?-.02:-.48]],13,.12,.07)),S();break}case"braid":{if(p(1.34),g(a.fringe,6,.11),x(a.len*.45),a.asym>.75?v(.34,-.18,a.len):a.asym>.3?(v(-.4,-.06,a.len*.9),v(.4,-.06,a.len*.9)):v(0,-.42,a.len),a.id===100){let E=Q(new ct(.34,.075,10,32),o,0,.34,0,r);E.rotation.x=Math.PI/2-.25}break}case"hijab":{let E=d(t,.85).clone();E.side=Ft,Q(new nn(vn*1.14*l,32,20,Math.PI*.5+1,Math.PI*2-2),E,0,.01,-.01,r),Q(new nn(vn*1.15*l,32,10,0,Math.PI*2,0,.95),E,0,.01,-.01,r).rotation.x=-.12;let M=Q(new ct(vn*.9,.075,10,32),a.accent?c:E,0,-.03,vn*.6,r);M.scale.y=1.08,Q(new tn(vn*.84,vn*(1.2+a.len*.45),a.len,28,1,!0),E,0,-.3-a.len/2,-.04,r),J(.035,u,0,-.4,vn*.94,r,8);break}}return r}var Ot=(n,e,t)=>new B(n,e,t);function sp(n,e){n.quaternion.setFromUnitVectors(Ot(0,-1,0),e.clone().normalize())}function rp(n,e,t,i,a,s,r){let o=i.clone().sub(t),c=St(o.length(),.15,(a+s)*.995),u=o.normalize(),l=(a*a-s*s+c*c)/(2*c),m=Math.sqrt(Math.max(0,a*a-l*l)),f=r.clone().sub(u.clone().multiplyScalar(r.dot(u))).normalize(),p=t.clone().add(u.clone().multiplyScalar(l)).add(f.multiplyScalar(m)),h=t.clone().add(u.multiplyScalar(c));sp(n,p.clone().sub(t));let x=new jn;sp({quaternion:x},h.clone().sub(p)),e.quaternion.copy(n.quaternion.clone().invert().multiply(x))}function op(n,e,t,i){let a=n.clone().sub(e),s=Ot(-a.z/t,a.y/t,a.x/t),r=Math.cos(-i),o=Math.sin(-i);return Ot(s.x,s.y*r-s.z*o,s.y*o+s.z*r)}function _0(n,e,t,i){let a=new zn(n.map(([r,o])=>new be(r,o))),s=new Ai(a,{depth:e,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});return s.translate(0,0,-e/2),Q(s,t,0,0,0,i)}function Uo(n="#159a7c"){let e=new ne,t=d(n,.32,void 0,1,.15),i=d("#f2ead8",.4),a=d("#22242a",.55),s=d("#c8d2dc",.25,void 0,1,.8),r=[],o=.36,c=v=>{let S=new ne;S.position.set(v,o,0),e.add(S),Q(new ct(.285,.075,12,36),a,0,0,0,S),U(.09,.09,.11,s,0,0,0,S,16).rotation.x=Math.PI/2;for(let E=0;E<5;E++){let M=_(.53,.04,.04,s,0,0,0,S);M.rotation.z=E*Math.PI/5}return r.push(S),S};c(-.82),c(.88),_0([[-1.08,.48],[-1.04,.86],[-.55,.94],[.08,.9],[.34,.66],[.34,.38],[-.32,.32],[-.92,.36]],.34,t,e),[-.165,.165].forEach(v=>{J(.32,t,-.66,.66,v,e,18).scale.set(1.25,.78,.22);let E=_(.68,.06,.025,i,-.66,.6,v*1.32,e);E.rotation.z=.08}),_(.94,.13,.42,a,-.13,.915,0,e),_(.44,.13,.4,a,-.42,.975,0,e),J(.2,a,.34,.92,0,e,16).scale.set(.85,.38,.95),_(.26,.035,.34,s,-.98,.95,0,e),_(.07,.13,.18,d("#c23a30",.3,"#7a1408",.7),-1.1,.8,0,e);let l=[Ot(-.52,1.1,.3),Ot(-.52,1.1,-.3)];l.forEach(v=>{Ye([[v.x+.16,.96,v.z*.72],[v.x+.1,v.y,v.z],[v.x-.14,v.y,v.z],[v.x-.2,.96,v.z*.72]],.026,s,e,10)}),_(.52,.06,.56,a,.36,.4,0,e),_0([[.14,.36],[.62,.36],[.58,.68],[.24,.76]],.24,t,e),_0([[.52,.32],[.82,.44],[.8,1.05],[.66,1.2],[.52,.98]],.38,i,e);let m=_(.045,.6,.09,t,.8,.8,0,e);m.rotation.z=-.1;let f=Q(new ct(.42,.06,10,24,Math.PI*.85),t,.88,o,0,e);f.rotation.z=Math.PI*.08,f.scale.z=1.5;let p=Q(new ct(.42,.055,10,24,Math.PI*.7),t,-.82,o,0,e);p.rotation.z=Math.PI*.45,p.scale.z=1.4,Ye([[.88,o,0],[.68,1.18,0]],.05,s,e,4),Ye([[.5,1.3,-.32],[.58,1.32,-.13],[.61,1.31,0],[.58,1.32,.13],[.5,1.3,.32]],.03,s,e,16);let h=[Ot(.52,1.3,.31),Ot(.52,1.3,-.31)];h.forEach(v=>{let S=U(.042,.042,.15,a,v.x,v.y,v.z,e,12);S.rotation.x=Math.PI/2}),[-1,1].forEach(v=>{Ye([[.58,1.32,v*.16],[.5,1.52,v*.34]],.016,s,e,4),J(.075,s,.48,1.56,v*.36,e,14).scale.set(.45,1,1.25),J(.032,d("#e8a13a",.3,"#a85e08",.8),.8,1.04,v*.24,e,8)});let x=U(.13,.15,.14,t,.76,1.2,0,e,20);x.rotation.z=Math.PI/2-.25;let g=J(.11,d("#fff3cf",.15,"#ffe9a8",1.1),.83,1.22,0,e,16);g.scale.x=.45,_(.48,.3,.34,d("#3a3f47",.5,void 0,1,.4),-.18,.38,0,e),Ye([[.02,.3,.2],[-.55,.27,.25],[-.95,.32,.27]],.05,s,e,10);let b=U(.08,.095,.44,s,-.92,.34,.27,e,16);b.rotation.z=Math.PI/2-.08;let y=[Ot(-.3,.56,.36),Ot(-.3,.56,-.36)];y.forEach(v=>{let S=U(.035,.035,.18,a,v.x,.465,v.z*.94,e,10);S.rotation.x=Math.PI/2});let T=new ne;return T.position.set(-.28,.36,.2),e.add(T),Ye([[0,0,0],[-.12,-.34,.16]],.026,a,T,2),T.rotation.x=-1.15,{root:e,wheels:r,grips:h,grabRails:l,pegs:y,kickstand:T,floorboards:[Ot(.38,.5,.24),Ot(.38,.5,-.24)],driverSeat:Ot(.1,.3,0),passengerSeat:Ot(-.34,.32,0),exhaustTip:Ot(-1.16,.36,.27),update(v,S,E){r.forEach(w=>w.rotation.z=-v/o);let M=St(S,0,1)*.005;e.position.y=Math.sin(E*43)*M,e.rotation.x=Math.sin(E*1.7)*.01*St(S,0,1)}}}function y0(n,e){let t=new ne;n.head.add(t);let i=d(e,.22,void 0,1,.1),a=Q(new nn(.46,32,18,0,Math.PI*2,0,1.5),i,0,.07,-.01,t);a.rotation.x=-.16;let s=Q(new ct(.45,.028,10,36),d("#f2ead8",.4),0,.07,-.01,t);s.rotation.x=Math.PI/2-.16,s.position.y=-.01;let r=_(.34,.03,.2,i,0,.2,.46,t);return r.rotation.x=.22,[-1,1].forEach(o=>Ye([[o*.4,-.05,.05],[o*.34,-.34,.12],[0,-.44,.16]],.02,d("#2a2c33",.6),t,6)),t}var f_=()=>on(256,256,(n,e,t)=>{n.fillStyle="#a96a52",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=32){n.fillStyle=i%64?"#9d5f49":"#b4765c",n.fillRect(0,i,e,30),n.strokeStyle="rgba(70,35,20,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,i+31),n.lineTo(e,i+31),n.stroke();for(let a=i%64?16:0;a<e;a+=32)n.beginPath(),n.moveTo(a,i),n.lineTo(a,i+31),n.stroke()}},[5,2]),p_=()=>on(256,256,(n,e,t)=>{n.fillStyle="#e6d9bd",n.fillRect(0,0,e,t),n.strokeStyle="rgba(120,95,60,.5)",n.lineWidth=3;for(let i=0;i<=e;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke(),n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke()},[6,3]);function xi(n=1,e=0){let t=new ne;U(.13*n,.19*n,1.7*n,d("#6a4630",.9),0,.85*n,0,t,10);let i=["#3f9e4d","#57b25e","#2f8a45","#6cbf6a"];return[[0,2.5,0,.95],[-.75,2.15,.15,.7],[.75,2.2,-.1,.72],[-.4,2.95,-.2,.66],[.45,3,.15,.62],[0,2.1,.55,.6],[.1,3.35,0,.55]].forEach(([s,r,o,c],u)=>J(c*n,d(i[(u+e)%i.length],.95),s*n,r*n,o*n,t,16)),t}function Fo(n={}){let e=new ne,t=d(n.wall??"#f0e3c8",.85),i=d("#fbf7ec",.7),a=d("#1e7a5c",.5,void 0,1,.3),s=n.gateX??0;_(7.4,3.1,3.4,t,0,1.55,-1.2,e),[-3.68,3.68].forEach(x=>{let g=_0([[-1.7,3.1],[1.7,3.1],[0,4.35]],.12,t,e);g.rotation.y=Math.PI/2,g.position.set(x,0,-1.2)});let r=fn(f_(),.85);[-1,1].forEach(x=>{let g=_(8.1,.14,2.75,r,0,3.78,-1.2+x*1.02,e);g.rotation.x=x*.62}),_(8.15,.16,.34,d("#8a5340",.85),0,4.42,-1.2,e),_(7.7,.18,.24,i,0,3.08,.62,e),_(4.6,.12,1.5,d("#cbb490",.8),-.6,2.62,1.05,e),[-2.7,1.5].forEach(x=>U(.09,.11,2.6,i,x,1.3,1.65,e,12));let o=d(n.door??"#7a4a30",.6);_(1.06,2.15,.1,i,-.6,1.08,.52,e),_(.92,2,.12,o,-.6,1,.55,e),_(.62,.7,.05,d("#9fd0e8",.15,"#3a6a8a",.35,.4),-.6,1.55,.62,e),J(.045,d("#d8b040",.3,void 0,1,.8),-.28,1,.64,e,8);let c=(x,g,b=1.25,y=1.35)=>{_(b+.14,y+.14,.09,i,x,g,.52,e),_(b,y,.11,d("#a8d4ec",.12,"#3a6a8a",.4,.4),x,g,.54,e),_(.05,y,.13,i,x,g,.55,e),_(b,.05,.13,i,x,g,.55,e),_(b+.3,.09,.22,i,x,g-y/2-.1,.58,e)};c(-2.55,1.75),c(1.65,1.75),c(3,1.75,.95,1.15),_(.16,.26,.16,d("#2e3238",.5),.25,2.15,.62,e),J(.07,d("#ffe9b0",.3,"#ffca60",1.2),.25,2.15,.68,e,10);let u=Q(new ut(8.6,3.4),fn(p_(),.9),0,.02,2.2,e,!1);u.rotation.x=-Math.PI/2,_(1.7,.14,.7,i,-.6,.07,.95,e);let l=3.85,m=(x,g)=>{let b=g-x;if(!(b<=.05)){_(b,.62,.18,t,(x+g)/2,.31,l,e),_(b,.09,.26,i,(x+g)/2,.66,l,e);for(let y=x+.18;y<g-.05;y+=.34)_(.045,.85,.045,a,y,1.1,l,e);_(b,.06,.06,a,(x+g)/2,1.52,l,e)}};m(-4.3,s-1.15),m(s+1.15,4.3),[-1.15,1.15].forEach(x=>{_(.34,1.75,.34,t,s+x,.87,l,e),_(.46,.14,.46,d("#a96a52",.8),s+x,1.82,l,e),J(.11,i,s+x,2,l,e,10)});let f=(x,g,b)=>{let y=new ne;y.position.set(x,0,l),y.rotation.y=b,e.add(y);for(let T=0;T<=5;T++)_(.045,1.45,.045,a,g*(.12+T*.19),.78,0,y);[.18,.82,1.46].forEach(T=>_(1.05,.06,.06,a,g*.55,T,0,y))};f(s-1,1,-.85),f(s+1,-1,.12);let p=xi(1.15,n.seed??0);p.position.set(-4.9,0,2.6),e.add(p);let h=xi(.95,(n.seed??0)+2);return h.position.set(4.8,0,2.2),e.add(h),[-3.4,2.6,3.6].forEach((x,g)=>{J(.42,d(g%2?"#57b25e":"#3f9e4d",.95),x,.34,.95,e,12).scale.y=.75;for(let b=0;b<5;b++)J(.055,d(["#f2a7c3","#ffffff","#f6c453"][b%3],.7),x-.3+b*.15,.55+b%2*.12,1.28,e,8)}),e}function cp(){let n=new Yn;n.background=new pt("#8ac8f2"),n.add(ci("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",70,0,7)),n.add(new oi("#cfe6ff","#7a6a52",1.35));let e=new Pn("#fff2dc",2.4);e.position.set(7,13,9),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:60}),n.add(e);let t=new Pn("#dcefff",.55);t.position.set(-6,5,10),n.add(t);let i=Q(new ut(160,60),d("#69b45e",.95),0,-.03,-8,n,!1);i.rotation.x=-Math.PI/2;let a=Q(new ut(160,7.5),d("#565a63",.9),0,0,1.6,n,!1);a.rotation.x=-Math.PI/2;for(let M=-40;M<40;M+=2.4)_(1.15,.02,.15,d("#f4ecd2",.8),M,.015,.4,n);let s=Q(new ut(160,1.5),d("#e2d5b8",.92),0,.012,-2.15,n,!1);s.rotation.x=-Math.PI/2,_(160,.09,.18,d("#cfc0a0",.9),0,.045,-1.42,n);let r=["#f0e3c8","#e8f0e2","#f6e8d8","#eef0e4","#f0e3c8"];[-27,-18,-9,.6,10].forEach((M,w)=>{let k=Fo({wall:r[w],gateX:w===3?0:w%2?1.6:-1.6,seed:w});k.position.set(M,0,-6.4),n.add(k)}),[-22.5,-13.5,-4.5,5.5].forEach((M,w)=>{let k=xi(1.25,w+1);k.position.set(M,0,-3.4),n.add(k)});for(let M=0;M<7;M++){let w=new ne;w.position.set(-26+M*9,12.5+M%3,-30-M%2*6),n.add(w);for(let k=0;k<5;k++)J(1+k%3*.45,d("#ffffff",1),k*1.15-2.2,k%2*.35,0,w,12).castShadow=!1}let o=Uo();n.add(o.root);let c={...Ci,name:"Rian",outfit:"kemeja",top:"#e3c39a",bottom:"#3c5a86",hairStyle:5,hairColor:0,skin:2,hat:"none",tool:"none"},u={...ba,name:"Dimas",gender:"pria",outfit:"kemeja",top:"#1e8a6a",bottom:"#26304a",hairStyle:5,hairColor:0,skin:1,hat:"none",tool:"none"},l=_a(c),m=_a(u);ms(l,1,"#17110f"),ms(m,8,"#35200f"),y0(l,"#c93a30");let f=.74,p=.72;l.root.scale.setScalar(f),m.root.scale.setScalar(p),l.root.rotation.y=Math.PI/2,m.root.rotation.y=Math.PI/2,l.root.position.copy(o.driverSeat),m.root.position.copy(o.passengerSeat),o.root.add(l.root,m.root);let h=[];for(let M=0;M<14;M++){let w=new Lt({color:"#eef2f4",transparent:!0,opacity:.35,roughness:1}),k=Q(new nn(.09,10,8),w,0,-10,0,n,!1);h.push(k)}let x=new dn(42,720/1280,.1,300),g=-15.5,b=.6,y=13,T=M=>Se(g,b,vt(St(M/y))),v=M=>Math.abs(T(Math.min(y,M+.05))-T(Math.max(0,M-.05)))/(2*.05),S=(M,w,k,P,D,O)=>{M.body.rotation.x=P,M.body.position.y=Math.sin(performance.now()*0)*0;let L=[D[0],D[1]];M.arms.forEach((V,K)=>{let F=K===0?-.37:.37;rp(V,M.elbows[K],Ot(F,1.6,0),op(L[K],w,k,P),.34,.36,Ot(F*2.2,-.6,-.35))}),M.legs.forEach((V,K)=>{let F=K===0?-.14:.14;rp(V,M.knees[K],Ot(F,1,0),op(O[K],w,k,P),.46,.45,Ot(F*2.4,.25,1))})},E=M=>{let w=T(M),k=v(M),P=vt(St((M-12.4)/1.1));o.root.position.x=w,o.root.position.z=.4,o.root.rotation.y=Math.sin(St(M/y)*Math.PI)*.02,o.update(w-g,St(k/1.6,0,1),M),o.kickstand.rotation.x=Se(-1.15,0,P),o.root.rotation.x+=P*.03;let D=.22+St(k/1.6,0,1)*.03,O=o.grips.map(q=>Ot(q.x-.01,q.y+.085,q.z));S(l,o.driverSeat,f,D,O,[o.floorboards[0],o.floorboards[1]]);let L=vt(St((M-13.8)/.7)),V=o.grabRails.map(q=>Ot(q.x,q.y+.07,q.z)),K=Ot(-.72,1.95+Math.sin(M*7)*.07,.4);S(m,o.passengerSeat,p,.03,[V[0].clone().lerp(K,L),V[1]],[o.pegs[0],o.pegs[1]]),l.head.rotation.set(.04+Math.sin(M*2.1)*.02,P*-.55+Math.sin(M*.9)*.05,0),m.head.rotation.set(Math.sin(M*2.4+1)*.025,P*-.45+Math.sin(M*1.1+2)*.06,0),l.face(M>13.2?"happy":"normal"),m.face(M>6?"happy":"normal"),l.body.position.y=Math.sin(M*2.2)*.008,m.body.position.y=Math.sin(M*2.5+1.3)*.008,h.forEach((q,re)=>{let Me=(M*2.2+re/h.length)%1,Le=k>.12;q.visible=Le,Le&&(q.position.set(w+o.exhaustTip.x-Me*(1.2+k),o.exhaustTip.y+Me*.55,.4+o.exhaustTip.z+Math.sin(re*7+M*3)*.05*Me),q.scale.setScalar(.5+Me*1.7),q.material.opacity=.32*(1-Me))});let F=Ot(w,1.15,.4),H,ee=F.clone();if(M<3){let q=vt(M/3);H=Ot(w+Se(3.1,2.4,q),Se(2.05,1.85,q),Se(4.3,3.6,q)),ee=Ot(w+.15,1.55,.4)}else if(M<7)H=Ot(w+.15,1.6,7),ee=Ot(w-.1,1.2,.4);else if(M<10){let q=vt((M-7)/3);H=Ot(w+Se(-4,-3.2,q),Se(2.4,2.05,q),Se(5.2,4.5,q)),ee=Ot(w+.3,1.3,.4)}else if(M<13)H=Ot(w+4.2,1.75,4.8),ee=Ot(w-.2,1.25,.4);else{let q=vt((M-13)/3);H=Ot(w+Se(3.6,2.9,q),Se(2.1,1.9,q),Se(6.8,5.9,q)),ee=Ot(w-.15,1.3,.2)}x.position.copy(H),x.lookAt(ee),e.position.set(w+7,13,9),e.target.position.set(w,0,0),e.target.updateMatrixWorld()};return E(0),{scene:n,camera:x,duration:16,update:E}}var m_="#eedfbe",g_="#4a8ac8",b_="#2e6aa8",x_="#fbf7ec",__="#a96a4a",lp="#a8d4ec";function y_(){return on(512,512,(n,e,t)=>{n.fillStyle="#d8cbb2",n.fillRect(0,0,e,t);let i=64;for(let a=0;a<t/i;a++)for(let s=0;s<e/i;s++)n.fillStyle=(s+a)%2?"#e2d6bd":"#d2c2a4",n.fillRect(s*i+2,a*i+2,i-4,i-4)},[10,10])}function M_(){return on(256,256,(n,e,t)=>{n.fillStyle=__,n.fillRect(0,0,e,t);for(let i=0;i<8;i++)for(let a=0;a<8;a++)n.fillStyle=(a+i)%2?"#b57a56":"#9c5f40",n.beginPath(),n.arc(a*32+16,i*32+30,17,Math.PI,0),n.fill()},[6,2])}function M0(){let n=new ne,e=d(m_,.85),t=d(g_,.6),i=d(b_,.6),a=d(x_,.7),s=fn(M_(),.85),r=Q(new ut(30,26),fn(y_(),.95),0,0,2,n,!1);r.rotation.x=-Math.PI/2;let o=Q(new ut(90,60),d("#69b45e",.95),0,-.04,-6,n,!1);o.rotation.x=-Math.PI/2;let c=new ne;c.position.set(0,0,-10),n.add(c),_(17,3.1,3.6,e,0,1.55,0,c),_(17,2.9,3.6,e,0,4.55,0,c),_(17.3,.28,3.9,t,0,3.18,0,c),_(17.3,.24,3.9,t,0,6.05,0,c),[-1,1].forEach(F=>{let H=_(18.2,.16,3.1,s,0,6.95,F*1.15,c);H.rotation.x=F*.58}),_(18.3,.2,.4,d("#8a5340",.85),0,7.75,0,c);let u=new zn([new be(-2.2,6),new be(2.2,6),new be(0,7.6)]),l=Q(new Ai(u,{depth:.25,bevelEnabled:!1}),e,0,0,1.7,c),m=U(.42,.42,.1,i,0,6.55,2,c,24);m.rotation.x=Math.PI/2,J(.16,d("#f4ecd2",.5),0,6.6,2.08,c,12).scale.z=.4;let f=(F,H,ee=1.7,q=1.5)=>{_(ee+.16,q+.16,.1,a,F,H,1.82,c),_(ee,q,.12,d(lp,.15,"#3a6a8a",.35,.4),F,H,1.84,c),_(.06,q,.14,a,F,H,1.85,c),_(ee,.06,.14,a,F,H,1.85,c),_(ee+.3,.1,.26,t,F,H-q/2-.12,1.88,c)};[-6.8,-4.4,4.4,6.8].forEach(F=>{f(F,1.8),f(F,4.8)}),f(-2.2,4.8,1.3,1.4),f(2.2,4.8,1.3,1.4),[-5.6,5.6].forEach(F=>{_(1,2.2,.12,d("#7a4a30",.6),F,1.1,1.84,c),J(.05,d("#d8b040",.3),F+.32,1.05,1.94,c,8)}),_(2.2,2.6,.14,d("#6a4028",.55),0,1.3,1.86,c),_(.08,2.6,.16,a,0,1.3,1.87,c),[-.55,.55].forEach(F=>_(.8,1.1,.16,d(lp,.15,"#3a6a8a",.3),F,1.85,1.87,c)),_(5.4,.18,1.9,a,0,3.05,2.6,c),[-2.4,-.8,.8,2.4].forEach(F=>{U(.14,.16,3,a,F,1.5,3.3,c,12),_(.36,.5,.36,t,F,.25,3.3,c)});for(let F=0;F<3;F++)_(4.6-F*0,.14,.5,d("#e6dcc4",.9),0,.07+F*.14,4.1-F*.42,c);_(15.5,.16,1.25,a,0,3.32,2.35,c),_(15.5,.55,.1,t,0,3.85,2.95,c),_(15.5,.09,.16,a,0,4.16,2.95,c);for(let F=-7.4;F<=7.4;F+=.74)_(.09,.5,.12,a,F,3.85,2.96,c);[-7.2,-3.6,3.6,7.2].forEach(F=>_(.3,2.7,.3,t,F,4.7,2.85,c)),[-6,-3,3,6].forEach(F=>Tn(c,F,2.55,.75));let p=new ne;p.position.set(-9.6,0,-6.4),n.add(p);for(let F=0;F<11;F++)_(1.5,.14,.42,d("#e6dcc4",.9),0,.3+F*.3,2.2-F*.42,p);let h=_(.08,.08,5.4,i,-.8,2.6,.1,p);h.rotation.x=.62;let x=_(.08,.08,5.4,i,.8,2.6,.1,p);x.rotation.x=.62,_(.12,3.4,.12,t,-.8,1.7,-2,p),_(.12,3.4,.12,t,.8,1.7,-2,p);let g=new ne;g.position.set(3.1,0,-3.6),n.add(g),U(2.05,2.2,.22,d("#cfd8dc",.8),0,.11,0,g,36),U(1.8,1.8,.3,d("#3f8a45",.95),0,.2,0,g,36);for(let F=0;F<26;F++){let H=F/26*Math.PI*2;J(.09,d(["#f2a7c3","#ffffff","#e88bb0"][F%3],.7),Math.cos(H)*1.62,.42,Math.sin(H)*1.62,g,8),J(.16,d("#57b25e",.95),Math.cos(H+.12)*1.45,.38,Math.sin(H+.12)*1.45,g,8).scale.y=.7}U(.55,.7,.35,a,0,.35,0,g,24),U(.045,.06,7.6,d("#e8ecef",.3,void 0,1,.7),0,4.1,0,g,10),J(.11,d("#d8b040",.3,void 0,1,.8),0,7.98,0,g,10);let b=new ut(1.9,1.15,18,8),y=on(256,160,(F,H,ee)=>{F.fillStyle="#d43a2e",F.fillRect(0,0,H,ee/2),F.fillStyle="#ffffff",F.fillRect(0,ee/2,H,ee/2)}),T=new Wt(b,new Lt({map:y,side:Ft,roughness:.8}));T.position.set(.98,7.25,0),T.castShadow=!0,g.add(T);let v=b.attributes.position,S=v.array.slice(),E=new ne;E.position.set(0,0,8.6),n.add(E);let M=F=>{_(.95,2.5,.95,e,F,1.25,0,E),_(1.15,.22,1.15,t,F,2.58,0,E),_(1,.4,1,i,F,.2,0,E),U(.09,.13,.22,d("#2e3238",.5),F,2.8,0,E,10),J(.3,d("#ffffff",.35,"#fff2cc",.55),F,3.18,0,E,18)};M(-3.4),M(3.4);let w=(F,H)=>{let ee=Math.abs(H-F),q=(F+H)/2,re=d("#23262c",.45,void 0,1,.4);_(ee,.55,.22,e,q,.28,0,E);for(let Me=Math.min(F,H)+.16;Me<Math.max(F,H);Me+=.32)_(.045,1.35,.045,re,Me,1.2,0,E),Q(new mt(.05,.16,6),d("#c89838",.4,void 0,1,.6),Me,1.95,0,E);_(ee,.06,.06,re,q,1.82,0,E),_(ee,.06,.06,re,q,.68,0,E)};w(-11,-3.9),w(3.9,11);let k=(F,H,ee)=>{let q=new ne;q.position.set(F,0,0),q.rotation.y=ee,E.add(q);let re=d("#23262c",.45,void 0,1,.4);for(let Me=0;Me<=7;Me++)_(.045,1.8,.045,re,H*(.15+Me*.36),1.05,0,q);[.25,1.05,1.85].forEach(Me=>_(2.75,.07,.07,re,H*1.42,Me,0,q))};k(-2.9,1,-.95),k(2.9,-1,.55),[[-6.6,-4.6,1.25],[6.8,-4.8,1.15],[-8.6,1.5,1],[8.8,2.5,1.05]].forEach(([F,H,ee],q)=>{let re=xi(ee,q);re.position.set(F,0,H),n.add(re)}),[[-3.6,-5.2],[6.2,.6]].forEach(([F,H])=>{_(1.9,.12,.55,d("#cfd8dc",.8),F,.5,H,n),[-.75,.75].forEach(ee=>_(.18,.5,.5,d("#b8c4cc",.8),F+ee,.25,H,n))});let P=(F,H,ee)=>{_(ee,.3,.9,d("#3f8a45",.95),F,.15,H,n).scale.y=1;for(let q=0;q<Math.floor(ee*4);q++)J(.09,d(["#f2a7c3","#ffffff","#e88bb0","#f6c453"][q%4],.7),F-ee/2+.25+q*.24,.38,H+(q%3-1)*.24,n,8)};P(-5.4,7.6,3.4),P(5.6,7.6,3.4),P(-5.8,-6.2,4.2),P(6,-6.2,4.2),[[-2.6,-1.2],[6.4,-1.4]].forEach(([F,H])=>{U(.05,.07,2.6,d("#2e3238",.5),F,1.3,H,n,8),J(.17,d("#ffffff",.35,"#fff2cc",.6),F,2.75,H,n,12)});let D=new ne;D.position.set(8.6,0,1.8),D.rotation.y=-Math.PI/2,n.add(D),_(6.4,2.7,2.6,e,0,1.35,-1.1,D),_(6.8,.16,3.4,d("#e8e2d2",.8),0,2.85,-.8,D);let O=_(6.4,.09,1.7,i,0,2.45,1.15,D);O.rotation.x=.28,Fa(D,-1.3,.55,3.6,"#a8713a");for(let F=0;F<4;F++)U(.26,.26,.09,d(["#5b9bd5","#e88bb0","#57b25e","#5b9bd5"][F],.6),-2.6+F*.85,.78,1.45,D,14),U(.05,.05,.75,d("#2e3238",.5),-2.6+F*.85,.38,1.45,D,8);Xn(D,2.15,.1,1.7,3,0,["#5b9bd5","#e88bb0","#57b25e","#f6c453","#8e6cc8"]),Tn(D,-3.1,1.3,.9),Tn(D,3.1,1.3,.9);let L=new ne;L.position.set(-8.8,0,2.2),n.add(L);let V=_(3.2,.1,6.4,d("#cfd8dc",.5,void 0,1,.4),0,2.7,0,L);V.rotation.z=.1,[[-1.4,-3],[1.4,-3],[-1.4,3],[1.4,3]].forEach(([F,H])=>U(.06,.06,2.7,i,F,1.35,H,L,8)),["#159a7c","#3a7ab8","#7a8a99"].forEach((F,H)=>{let ee=Uo(F);ee.root.scale.setScalar(.92),ee.root.position.set(-.5+H%2*1,0,-2.1+H*2),ee.root.rotation.y=Math.PI/2+(H-1)*.06,L.add(ee.root)});for(let F=-3.2;F<=3.2;F+=.5)_(.05,.8,.05,i,1.85,.4,F,L);_(.06,.06,6.6,i,1.85,.82,0,L);let K=F=>{for(let H=0;H<v.count;H++){let ee=S[H*3],q=S[H*3+1],re=(ee+.95)/1.9;v.setZ(H,Math.sin(F*5.2-re*5.5+q*1.2)*.16*re),v.setY(H,q+Math.sin(F*4.1-re*4)*.05*re)}v.needsUpdate=!0,b.computeVertexNormals()};return K(0),{root:n,update:K}}var uh=[{start:1.6,dur:2.7,speaker:"roy",text:"Astaga\u2026 cincin janjiku jatuh menggelinding!"},{start:9.6,dur:4,speaker:"ibu",text:"Roy, tenang. Ibu bantu, kita siapkan baik-baik."},{start:17.6,dur:3.9,speaker:"guru",text:"Di sekolah fokus belajar. Janji serius, sampaikan sopan."},{start:25.6,dur:2.8,speaker:"dimas",text:"Roy, kotaknya tertukar sama kotak bekal!"},{start:33.6,dur:2.8,speaker:"sinta",text:"Hujan gerimis\u2026 buketnya kubantu pegang, Roy."},{start:41.6,dur:3.9,speaker:"ibu",text:"Mikrofon mati? Pakai suara lantang, Nak, Ibu temani."},{start:49.6,dur:3.2,speaker:"roy",text:"Seserahan kususun, kata-kataku kulatih pelan-pelan."},{start:57.6,dur:3.5,speaker:"roy",text:"Aku takut ditolak\u2026 aku hampir menyerah."},{start:65.6,dur:3.5,speaker:"guru",text:"Ingat tiga langkah: tenang, jujur, berani."},{start:73.4,dur:3.6,speaker:"roy",text:"Sinta, setelah lulus nanti, maukah kamu serius denganku?"},{start:77.3,dur:3.6,speaker:"sinta",text:"Mau, Roy! Kita belajar dulu, janji setelah lulus."},{start:81.6,dur:2.6,speaker:"dimas",text:"Terima kasih semuanya! Jangan lupa subscribe, ya!"}],hp=uh.map(n=>({caption:"",speaker:n.speaker,line:n.text,action:"lamaran-roy"}));function v_(){let n=new ne;_(.34,.16,.3,d("#7a4a6a",.45),0,0,0,n),_(.36,.04,.32,d("#e8c040",.3,void 0,1,.7),0,.09,0,n),_(.28,.05,.24,d("#f6e8f0",.8),0,.1,0,n);let e=Q(new ct(.085,.022,10,24),d("#e8c040",.22,void 0,1,.85),0,.2,0,n);J(.04,d("#bfe4ff",.15,"#7ac0e8",.9),0,.29,0,n,10);let t=new ne;return t.position.set(0,.1,-.15),n.add(t),_(.34,.07,.3,d("#8a5a7a",.45),0,.035,.15,t),t.rotation.x=-1.9,{g:n,lid:t,ring:e}}function dp(){let n=new ne,e=Q(new mt(.24,.5,14,1,!0),d("#f2d8e4",.8),0,.05,0,n);e.rotation.x=Math.PI,e.material=e.material.clone(),e.material.side=Ft,U(.035,.045,.3,d("#3f8a45",.8),0,-.18,0,n,8);let t=["#f2a7c3","#ffffff","#e88bb0","#f6c453","#c9a7e8"];for(let i=0;i<9;i++){let a=i/9*Math.PI*2,s=i===8?0:.15;J(.085,d(t[i%t.length],.65),Math.cos(a)*s,.34+i%3*.05,Math.sin(a)*s,n,10),J(.035,d("#f6c453",.6),Math.cos(a)*s,.4+i%3*.05,Math.sin(a)*s+.05,n,8)}return n}function up(){let n=new ne;U(.42,.36,.05,d("#c89838",.35,void 0,1,.6),0,0,0,n,24),_(.4,.22,.3,d("#5b9bd5",.55),-.12,.14,0,n),_(.42,.05,.32,d("#f2a7c3",.6),-.12,.27,0,n);let e=U(.16,.18,.16,d("#f6d9c6",.6),.24,.11,.05,n,18);J(.05,d("#e88bb0",.6),.24,.22,.05,n,8);for(let t=0;t<5;t++)J(.045,d("#f2a7c3",.65),-.3+t*.15,.05,.3,n,8);return n}function E_(){let n=new ne;return U(.028,.035,.34,d("#2b2b30",.4),0,.05,0,n,10),J(.085,d("#c9ced6",.35,void 0,1,.6),0,.3,0,n,12),n}function S_(){let n=new ne;U(.02,.02,1.15,d("#5a4632",.6),0,.45,0,n,8);let e=Q(new nn(1.05,24,10,0,Math.PI*2,0,Math.PI*.42),d("#5b9bd5",.55),0,.98,0,n);return e.material=e.material.clone(),e.material.side=Ft,J(.05,d("#f4ecd2",.5),0,1.48,0,n,8),n}function T_(){let n=new ne;return _(.42,.2,.32,d("#57b25e",.55),0,0,0,n),_(.44,.06,.34,d("#f4ecd2",.6),0,.13,0,n),J(.09,d("#f6c453",.6),-.1,.2,0,n,10),n}function v0(n,e){let t=new ne;t.position.set(0,1.32,-.34),n.body.add(t),_(.52,.68,.26,d(e,.75),0,0,0,t),_(.4,.3,.08,d("#f4ecd2",.7),0,-.12,-.16,t),_(.54,.1,.28,d("#2e3238",.6),0,.36,0,t),[-1,1].forEach(i=>Ye([[i*.2,.3,.1],[i*.34,.05,.3],[i*.3,-.3,.12]],.035,d(e,.8),t,8))}function w_(n){_(.09,.42,.03,d("#3a4a6a",.6),0,1.42,.26,n.body).rotation.x=.06,J(.035,d("#5b9bd5",.4),-.17,1.52,.25,n.body,8)}function gs(n,e){let t=new ne,i=Q(new ut(26,20),d(e,.95),0,0,2,t,!1);return i.rotation.x=-Math.PI/2,_(18,7.5,.3,d(n,.9),0,3.75,-3.6,t),_(18,.5,.34,d("#5b9bd5",.7),0,.25,-3.58,t),t}function bs(n,e,t,i=1.9,a=2,s=!1){_(i+.18,a+.18,.12,d("#fbf7ec",.7),e,t,-3.42,n),_(i,a,.14,d(s?"#7ab8e8":"#a8d4ec",.15,"#3a6a8a",s?.55:.4),e,t,-3.4,n),_(.07,a,.16,d("#fbf7ec",.7),e,t,-3.39,n),_(i,.07,.16,d("#fbf7ec",.7),e,t,-3.39,n),s&&(J(.17,d("#fff6d8",.4,"#ffe9a0",1.2),e+i*.28,t+a*.3,-3.3,n,12).scale.z=.3)}function Oo(n,e,t){Yt(n,e,t,2.6,1,.95,d("#fbf7ec",.8)),["#5b9bd5","#f2a7c3","#57b25e","#c9a7e8"].forEach((s,r)=>{let o=e-.95+r*.63;_(.5,.34,.42,d(s,.55),o,1.17,t,n),_(.52,.06,.44,d("#f4ecd2",.6),o,1.37,t,n),J(.07,d("#f2a7c3",.65),o,1.46,t,n,8)});let a=dp();a.position.set(e+1.15,1.15,t),a.scale.setScalar(.9),n.add(a)}function Bo(n,e,t,i=7){let a=["#f2a7c3","#ffffff","#5b9bd5","#f6c453","#57b25e"];for(let s=0;s<=22;s++){let r=-i/2+s/22*i;J(.09,d(a[s%a.length],.65),r,e-Math.sin(s/22*Math.PI)*.55,t,n,8)}}function fp(){let n=new Yn;n.background=new pt("#8ac8f2"),n.add(ci("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",60,0,5)),n.add(new oi("#dff0ff","#8a7a5e",1.5));let e=new Pn("#fff2dc",2.5);e.position.set(7,13,10),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.5,far:60}),n.add(e),n.add(e.target);let t=new Pn("#dcefff",.65);t.position.set(-6,5,10),n.add(t);for(let Y=0;Y<6;Y++){let he=new ne;he.position.set(-22+Y*9,12+Y%3,-34-Y%2*6),n.add(he);for(let ye=0;ye<5;ye++)J(1+ye%3*.45,d("#ffffff",1),ye*1.15-2.2,ye%2*.35,0,he,12).castShadow=!1}let i=M0();n.add(i.root);let a=[],s=gs("#f3ead2","#d8c8a8");bs(s,-3.4,3.4),bs(s,3.6,3.4,1.5,1.7),Ua(s,-2.6,-2.2,"#5b9bd5",0,3),Oo(s,2.2,-1.6),Tn(s,4.6,-2.4,1.2),Bo(s,5.6,-3.3,8),n.add(s),a[1]=s;let r=Y=>{let he=gs("#eef2e2","#d8cbb2");if(bs(he,-4.6,3.6,1.6,2.2),bs(he,4.6,3.6,1.6,2.2),Y){_(5.6,2.5,.1,d("#5c3a20",.7),0,3.3,-3.4,he);let ye=on(1024,460,(Je,it,W)=>{Je.fillStyle="#1f4a36",Je.fillRect(0,0,it,W),Je.fillStyle="#eef4ea",Je.textAlign="center",Je.font="bold 92px Arial, sans-serif",Je.fillText("1. TENANG",it/2,130),Je.fillText("2. JUJUR",it/2,260),Je.fillText("3. BERANI",it/2,390)});Q(new ut(5.35,2.28),new Lt({map:ye,roughness:.9}),0,3.3,-3.33,he,!1)}else f0(he,0,3.3,-3.4,"Belajar Sopan Santun");return Yt(he,0,-1.9,2.2,.9,.95),[-2.9,-1.45,1.45,2.9].forEach((ye,Je)=>{Yt(he,ye,1.7+Je%2*1.5,1.25,.7,.82,d("#a8713a",.7)),Jt(he,ye,2.35+Je%2*1.5,Math.PI,"#5b9bd5"),_(.34,.05,.26,d(["#f2a7c3","#5b9bd5","#57b25e","#f6c453"][Je],.6),ye-.25,.9,1.7+Je%2*1.5,he)}),Tn(he,5.2,-2.6,1.1),n.add(he),he};a[2]=r(null),a[8]=r("steps");let o=gs("#f6ecd8","#e2d6bd");bs(o,4.4,3.6,1.7,2);let c=_(8.6,.1,2,d("#3a7ab8",.6),-.6,4.6,-2.7,o);c.rotation.x=.3,Fa(o,-.6,-2.3,6.4,"#a8713a");for(let Y=0;Y<7;Y++)U(.2,.16,.3,d(["#f2a7c3","#57b25e","#f6c453","#5b9bd5"][Y%4],.55),-3.2+Y*.85,1.32,-2.3,o,12),J(.11,d("#ffffff",.6),-3.2+Y*.85,1.52,-2.3,o,8);[-2.7,2.7].forEach(Y=>{Yt(o,Y,1.6,1.7,.95,.85),Jt(o,Y-.6,2.5,Math.PI,"#e88bb0"),Jt(o,Y+.6,2.5,Math.PI,"#5b9bd5")}),Tn(o,5.4,-1.8,1.2),n.add(o),a[3]=o;let u=new ne,l=Fo({wall:"#eef0e4",gateX:2.6,seed:3});l.position.set(0,0,-5.4),u.add(l);let m=Q(new ut(40,24),d("#9db8a8",.55),0,-.02,3,u,!1);m.rotation.x=-Math.PI/2;let f=[];for(let Y=0;Y<130;Y++){let he=U(.008,.008,.42,d("#cfe8ff",.3,"#9fd0ff",.5),Math.sin(Y*37.7)*7,0,Math.cos(Y*23.3)*3.5,u,4);he.rotation.z=.16,he.castShadow=!1,f.push(he)}n.add(u),a[4]=u;let p=gs("#f0e8f2","#d8cbb2");[-4.2,-1.4,1.4,4.2].forEach((Y,he)=>_(2.4,6.4,.16,d(he%2?"#c9d8f2":"#f2d8e4",.9),Y,3.4,-3.35,p)),Bo(p,6.3,-3.15,9),Oo(p,3.1,-1.9),[-3.4,-2.2,2.2,3.4].forEach(Y=>Jt(p,Y,1.9,Math.PI,"#5b9bd5")),U(.035,.05,1.5,d("#2e3238",.5),-2.5,.75,-.6,p,8),J(.09,d("#c9ced6",.35,void 0,1,.6),-2.5,1.58,-.6,p,10),n.add(p),a[5]=p;let h=gs("#e8eef4","#cbb894");Xn(h,-3.6,-3,3.4,4,0,["#5b9bd5","#e88bb0","#57b25e","#f6c453","#8e6cc8"]),Xn(h,3.6,-3,3.4,4,0,["#57b25e","#5b9bd5","#f6c453","#e88bb0","#3a7ab8"]),bs(h,0,4.4,1.7,1.8),Oo(h,0,-.9),Yt(h,-3.2,1.8,1.8,.95,.85),Jt(h,-3.2,2.7,Math.PI,"#57b25e"),Bo(h,5.9,-3.25,7),n.add(h),a[6]=h;let x=gs("#dfe9f4","#b8c4d4");bs(x,3.2,3.6,1.9,2.2,!0),hs(x,-3.1,-1.2,"#5b9bd5",.25),Yt(x,2.9,-2.2,1.9,.85,.9),U(.05,.09,.55,d("#2e3238",.5),2.3,1.2,-2.3,x,8),Q(new mt(.3,.34,16,1,!0),d("#f6d9a0",.6,"#ffca60",.9),2.3,1.6,-2.3,x);let g=pn("#ffd890",1.6,.5);g.position.set(2.3,1.55,-2.1),x.add(g),_(1.5,1.9,.06,d("#f2d8e4",.85),-.6,3.9,-3.4,x),J(.34,d("#f6c453",.7),-.6,4.25,-3.34,x,14).scale.z=.25,n.add(x),a[7]=x;let b=gs("#f4ecf0","#e2d6bd");[-3.6,3.6].forEach(Y=>_(3.2,6.6,.16,d("#f2d8e4",.9),Y,3.5,-3.35,b)),_(4.2,6.6,.14,d("#fdf6ec",.9),0,3.5,-3.38,b);let y=Q(new ct(2.15,.11,10,40,Math.PI),d("#c89838",.35,void 0,1,.6),0,2.5,-2.9,b);for(let Y=0;Y<=16;Y++){let he=Y/16*Math.PI;J(.13,d(["#f2a7c3","#ffffff","#e88bb0"][Y%3],.65),Math.cos(he)*2.15,2.5+Math.sin(he)*2.15,-2.82,b,8)}let T=Q(new ut(2.4,7.5),d("#3a8a8a",.95),0,.02,.6,b,!1);T.rotation.x=-Math.PI/2,Oo(b,-3.3,-1.7),Oo(b,3.3,-1.7),[-3.6,-2.5,2.5,3.6].forEach(Y=>Jt(b,Y,2.1,Math.PI,"#c9a7e8")),Bo(b,6.5,-3.1,9),n.add(b),a[9]=b;let v=new ne,S=new ne;S.position.set(0,.35,-3.6),v.add(S),[-2.5,2.5].forEach(Y=>U(.04,.04,3.1,d("#8a5a2a",.7),Y,1.55,0,S,8));let E=ur("TERIMA KASIH",4.3,.85,"#1c4a7a","#fdf6ec","bold 96px Arial, sans-serif");E.position.set(0,2.55,.03),S.add(E),Bo(S,3.25,.06,5),n.add(v);let M=new ne;n.add(M),Q(new ct(.12,.032,10,28),d("#e8c040",.22,void 0,1,.85),0,0,0,M),J(.055,d("#bfe4ff",.15,"#7ac0e8",1),0,.14,0,M,10);let w=[];for(let Y=0;Y<70;Y++){let he=_(.09,.14,.015,d(["#f2a7c3","#5b9bd5","#57b25e","#f6c453","#c9a7e8"][Y%5],.6),0,-10,0,n);he.castShadow=!1,w.push(he)}let k=(Y,he,ye)=>({...Ci,name:Y,gender:he,skin:ye,hairStyle:5,hairColor:0,outfit:"seragam",top:"#f7f7f2",bottom:"#6a7280",hat:"none",tool:"none",glasses:!1,mustache:!1}),P=new ne;n.add(P);let D=(Y,he,ye,Je)=>{let it=_a(Y);return ms(it,he,ye,Je),P.add(it.root),it},O=D(k("Roy","pria",1),37,"#17110f"),L=D(k("Sinta","wanita",0),49,"#35200f"),V=D(k("Dimas","pria",2),21,"#17110f"),K=D(k("Teman","wanita",4),59,"#35200f"),F=D({...Ci,name:"Pak Guru",gender:"pria",skin:2,hairStyle:5,hairColor:11,outfit:"kemeja",top:"#1e8a6a",bottom:"#3a4452",hat:"none",tool:"none",glasses:!0,mustache:!0},4,"#4c4f5a"),H=D({...ba,name:"Ibu",gender:"wanita",skin:1,hairStyle:5,hairColor:0,outfit:"dress",top:"#2e9a8a",bottom:"#1e6a5e",hat:"none",tool:"none",glasses:!1,mustache:!1},55,"#17110f"),ee=D({...Ci,name:"Papa Sinta",gender:"pria",skin:2,hairStyle:5,hairColor:11,outfit:"kemeja",top:"#3a6ab8",bottom:"#2e3444",hat:"peci",tool:"none",glasses:!0,mustache:!0},2,"#a9adb8"),q=D({...ba,name:"Tante",gender:"wanita",skin:0,hairStyle:5,hairColor:0,outfit:"dress",top:"#c97ab8",bottom:"#8a4a7a",hat:"none",tool:"none",glasses:!1,mustache:!1},73,"#f2a7c3"),re=D({...Ci,name:"Warga",gender:"pria",skin:3,hairStyle:5,hairColor:0,outfit:"kaos",top:"#e88a4a",bottom:"#3c5a86",hat:"none",tool:"none",glasses:!1,mustache:!1},8,"#17110f"),Me=[O,L,V,K,F,H,ee,q,re];[O,L,V,K].forEach(w_),v0(O,"#2e4a7a"),v0(L,"#e88bb0"),v0(V,"#2e7a4a"),v0(K,"#7a5aa8");let Le=(Y,he,ye=0,Je=-.4,it=.06)=>(he.position.set(ye,Je,it),Y.elbows[1].add(he),he),at=v_();Le(O,at.g);let oe=dp();Le(O,oe,0,-.34,.1);let Pe=up();Pe.rotation.x=.95,Le(O,Pe,-.1,-.42,.22);let Oe=T_();Le(V,Oe);let Qe=E_();Le(V,Qe,0,-.36,.05);let Z=S_();Le(L,Z,0,-.42,.05);let ve=up();ve.rotation.x=.95,Le(H,ve,-.1,-.42,.22);let Xe=[at.g,oe,Pe,Oe,Qe,Z,ve],Ge=(Y,he)=>{Y.arms[0].rotation.set(-.95+Math.sin(he*2.2)*.04,0,-.38),Y.arms[1].rotation.set(-.95+Math.cos(he*2.2)*.04,0,.38),Y.elbows.forEach(ye=>ye.rotation.x=-.45)},rt=(Y,he)=>{Y.arms[1].rotation.set(-1.05+Math.sin(he*2.4)*.05,0,.22),Y.elbows[1].rotation.x=-.35},yt=(Y,he)=>{Y.body.position.y=-.58+Math.sin(he*2)*.015,Y.body.rotation.x=.1,Y.legs[0].rotation.x=-1.45,Y.knees[0].rotation.x=1.5,Y.legs[1].rotation.x=.25,Y.knees[1].rotation.x=2.15,Ge(Y,he),Y.head.rotation.x=-.18},de=(Y,he,ye,Je,it,W,Nt=.94)=>{let dt=vt(St(it/2.4)),Tt=Se(he,ye,dt),me=ye>=he?Math.PI/2:-Math.PI/2;fe(Y,Tt,Je,dt<.92?me:Se(me,0,(dt-.92)/.08),0,Nt),dt<.98&&wn(Y,W,7.5,.5*(1-dt*.4))},Ce=[[{pos:[.9,2.2,5.6],look:[-.6,1.6,.6]},{pos:[2.9,1.3,6],look:[.2,.8,1.2]},{pos:[0,2.6,8.6],look:[0,1.5,-1]}],[{pos:[2.2,2.2,5.4],look:[-.4,1.6,-.4]},{pos:[-1.8,2.1,4.4],look:[-.7,1.7,-.4]},{pos:[.6,2.5,7.4],look:[.4,1.5,-1]}],[{pos:[0,2.6,8.2],look:[0,1.8,-1.6]},{pos:[-2,2.2,4.6],look:[-.8,1.8,-1.2]},{pos:[2,2.1,4.4],look:[1.1,1.7,-.4]}],[{pos:[-2.2,2.2,5.2],look:[-.8,1.6,-.2]},{pos:[1.9,2.1,4.5],look:[.9,1.7,-.2]},{pos:[0,2.5,7.6],look:[0,1.5,-.6]}],[{pos:[2.3,2.2,5.6],look:[.2,1.7,.4]},{pos:[-1.9,2.1,4.6],look:[-.5,1.8,.4]},{pos:[0,2.7,8.8],look:[0,1.6,0]}],[{pos:[0,2.6,8.4],look:[0,1.7,-1]},{pos:[2,2.1,4.6],look:[.9,1.8,-.4]},{pos:[-2,2.2,5],look:[-.9,1.7,-.4]}],[{pos:[-2.1,2.2,5.2],look:[-.7,1.6,-.6]},{pos:[.4,2,4.3],look:[0,1.6,-.8]},{pos:[2.2,2.3,5.6],look:[.8,1.6,-.8]}],[{pos:[1.6,2,4.4],look:[.2,1.5,-.6]},{pos:[-1.4,1.9,3.9],look:[0,1.6,-.6]},{pos:[.8,2.3,6.2],look:[0,1.4,-1]}],[{pos:[0,2.7,8.4],look:[0,2,-2]},{pos:[-2.2,2.3,5],look:[-1.2,2.2,-2.2]},{pos:[1.9,2.1,4.5],look:[1,1.7,-.4]}],[{pos:[-2.4,2,5.4],look:[-.5,1.4,-.4]},{pos:[.9,1.9,4.6],look:[-.1,1.35,-.5]},{pos:[0,2.7,8.8],look:[0,1.6,-.8]}],[{pos:[0,2.8,9.6],look:[0,1.8,-1.4]},{pos:[2.3,2.2,5.8],look:[1,1.7,-.6]},{pos:[0,3.4,11.5],look:[0,1.9,-2]}]],Re=new dn(42,720/1280,.1,300),ze=Y=>{let he=Math.min(10,Math.floor(Y/8)),ye=Y-he*8;switch(i.root.visible=he===0||he===10,v.visible=he===10,a.forEach((me,Ze)=>{me&&(me.visible=Ze===he)}),i.update(Y),Xe.forEach(me=>me.visible=!1),M.visible=he===0,w.forEach(me=>me.visible=he===9&&ye>5.4),he===4&&f.forEach((me,Ze)=>{me.position.y=5.5-(Y*3.4+Ze*.37)%5.5,me.position.x+=Math.sin(Ze)*6e-4}),he===9&&ye>5.4&&w.forEach((me,Ze)=>{let je=((ye-5.4)*.55+Ze*.13)%1;me.position.set(Math.sin(Ze*2.7)*3.4,5.2-je*5,-.6+Math.cos(Ze*1.9)*1.6),me.rotation.set(Y*(2+Ze%4),Y*3+Ze,Ze)}),Me.forEach((me,Ze)=>lh(me,Y,Ze*1.31)),he){case 0:{fe(O,-.85,1.2,.35,0,.94),at.g.visible=!0,rt(O,Y),O.face("wow"),O.head.rotation.x=.35,O.body.rotation.x=.16,O.arms[0].rotation.set(-.7,0,-.7);let me=St(ye/.45),Ze=vt(St((ye-.45)/3.6));M.position.set(Se(-.35,1.85,Ze),ye<.45?Se(1.75,.2,me*me):.2+Math.abs(Math.sin(ye*7))*.05*(1-Ze),Se(1.75,2.5,Ze)),M.rotation.set(.3,.5,-Ze*9),fe(L,1.15,.2,-.4,0,.92),L.face("wow"),fe(V,-2.3,-.4,.5,0,.94),V.face("wow"),V.arms[1].rotation.z=2.2,fe(K,2.5,-.7,-.5,0,.92),K.face("wow"),fe(F,-3.6,-2.2,.4,0,1),F.face("squint"),ye>1.6&&ye<4.4&&(Kn(O,Y),O.face("wow"),rt(O,Y));break}case 1:{fe(O,.7,-.3,-.3,0,.94),O.face("squint"),ps(O,Y),de(H,-3.4,-.9,-.2,ye,Y,.98),ye>=2.4&&(fe(H,-.9,-.2,.35,0,.98),Kn(H,Y),ve.visible=ye>4.5,ye>4.5&&Ge(H,Y)),fe(V,2.6,-1.4,-.5,0,.94),V.face("happy");break}case 2:{fe(F,-1.15,-1.15,.25,0,1),Kn(F,Y),Mn(F,Y),fe(O,1.15,.15,-.35,0,.94),O.face("normal"),fe(L,2.5,.7,-.5,0,.92),L.face("happy"),fe(V,-.1,.9,.1,0,.94),fe(K,-2.6,.8,.45,0,.92),K.face("happy");break}case 3:{fe(O,-1,.1,.4,0,.94),O.face("wow"),at.g.visible=ye>4.2,ye>4.2&&rt(O,Y),de(V,3.6,.95,0,ye,Y,.94),ye>=2.4&&(fe(V,.95,0,-.4,0,.94),Kn(V,Y),Oe.visible=!0,rt(V,Y)),fe(K,-2.7,1.5,.5,0,.92),K.face("happy"),$n(K,Y,1),fe(re,2.9,-1.5,-.4,0,1),re.face("happy");break}case 4:{fe(O,-.75,1.1,.45,0,.94),oe.visible=!0,Ge(O,Y),O.face("squint"),fe(L,.85,1,-.45,0,.92),Z.visible=!0,L.arms[1].rotation.set(-2.5,0,.55),L.elbows[1].rotation.x=-.25,ye>1.6&&ye<4.6&&(Kn(L,Y),L.arms[1].rotation.set(-2.5,0,.55),L.elbows[1].rotation.x=-.25),fe(ee,2.7,-.6,-.5,0,1),ee.face("normal"),fe(H,-2.7,-.4,.5,0,.98),H.face("happy");break}case 5:{fe(O,-.9,-.5,.3,0,.94),O.face("wow"),Qe.visible=!0,fe(V,-2.5,.35,.2,0,.94),rt(V,Y),V.face("squint"),de(H,3.8,1.05,-.4,ye,Y,.98),ye>=2.4&&(fe(H,1.05,-.4,-.3,0,.98),Kn(H,Y)),fe(q,2.8,.9,-.5,0,.98),q.face("happy"),fe(re,-3.7,1.2,.5,0,1);break}case 6:{fe(O,-.55,.35,.3,0,.94),Pe.visible=ye<4.6,ye<4.6?Ge(O,Y):(Kn(O,Y),at.g.visible=!0,rt(O,Y)),fe(H,1.35,.1,-.4,0,.98),H.face("happy"),$n(H,Y,2),fe(V,-2.5,-.2,.5,0,.94),V.face("happy"),fe(K,2.9,.9,-.5,0,.92),K.face("happy");break}case 7:{fe(O,.1,-.5,.12,0,.94),ps(O,Y),at.g.visible=!0,Ge(O,Y),O.head.rotation.x=.45,ye>1.6&&ye<5.2&&O.face("squint");break}case 8:{fe(F,-1.7,-1.5,.3,0,1),Kn(F,Y),Mn(F,Y),F.head.rotation.y=Math.sin(Y*.9)*.25,fe(O,1.05,0,-.3,0,.94),O.face(ye>5?"happy":"normal"),ye>5&&ta(O,Y,.5),fe(L,2.45,.8,-.5,0,.92),L.face("happy"),fe(V,-.2,1,.15,0,.94),V.face("happy");break}case 9:{fe(O,-.85,.15,Math.PI/2-.35,0,.94),at.g.visible=!0,yt(O,Y),ye>1.4&&ye<5.1&&O.face(Math.sin(Y*11)>.2?"talk":"normal"),fe(L,.95,-.35,-Math.PI/2+.35,0,.92),ye>5.3?(L.face("happy"),ta(L,Y,1.2)):(L.face("wow"),L.arms.forEach((Ze,je)=>Ze.rotation.set(-.8,0,(je?1:-1)*.25)),L.elbows.forEach(Ze=>Ze.rotation.x=-.9)),[[H,-2.9,-1.5,.55],[ee,2.9,-1.6,-.55],[F,-3.7,.2,.8],[q,3.7,.1,-.8],[V,-2.5,1.5,.45],[K,2.5,1.6,-.45],[re,.1,-2.5,0]].forEach(([Ze,je,Ve,C],A)=>{fe(Ze,je,Ve,C,0,Ze===V||Ze===K?.93:.99),ye>5.4?(A%2?ta:$n)(Ze,Y,A*1.3):Ze.face("happy")});break}case 10:{[[F,-3.3,-.9],[H,-2.2,-.5],[O,-.75,.1],[L,.65,.1],[V,1.95,-.3],[K,3.1,-.8],[ee,-4.3,-1.7],[q,4.2,-1.6]].forEach(([Ze,je,Ve],C)=>{fe(Ze,je,Ve,Math.sin(C*2.1)*.18,0,[O,L,V,K].includes(Ze)?.93:.99),Ze===V&&ye>1.6&&ye<4.4?(Kn(V,Y),Qe.visible=!0,rt(V,Y)):C%2?ta(Ze,Y,C):$n(Ze,Y,C*1.7)}),at.g.visible=!0,rt(O,Y),O.face("happy");break}}let Je=ye<2.7?0:ye<5.3?1:2,it=Ce[he][Je],W=Je===0?ye/2.7:Je===1?(ye-2.7)/2.6:(ye-5.3)/2.7,Nt=1-vt(St(W))*.13,dt=new B(...it.look),Tt=new B(...it.pos).sub(dt).multiplyScalar(Nt).add(dt);Tt.x+=Math.sin(Y*.7)*.05,Tt.y+=Math.sin(Y*.9+1)*.03,Re.position.copy(Tt),Re.lookAt(dt),e.position.set(Tt.x+7,13,10)},ke=(Y,he)=>{let{width:ye,height:Je}=Y.canvas;Y.clearRect(0,0,ye,Je);let it=uh.find(A=>he>=A.start-.05&&he<=A.start+A.dur+.55);if(!it)return;let W=it.text.split(" "),Nt=41;Y.font=`800 ${Nt}px Arial, sans-serif`,Y.textAlign="left",Y.textBaseline="middle";let dt=ye*.88,Tt=Y.measureText(" ").width,me=[[]],Ze=0;for(let A of W){let $=Y.measureText(A).width;Ze+$>dt&&me[me.length-1].length&&(me.push([]),Ze=0),me[me.length-1].push(A),Ze+=$+Tt}let je=Math.floor(St((he-it.start)/it.dur)*W.length),Ve=Je-(me.length*Nt*1.3+56),C=0;me.forEach((A,$)=>{let Ee=A.reduce((ue,j)=>ue+Y.measureText(j).width,0)+Tt*(A.length-1),z=(ye-Ee)/2,I=Ve+$*Nt*1.3;for(let ue of A){let j=Y.measureText(ue).width;Y.lineWidth=8,Y.lineJoin="round",Y.strokeStyle="rgba(0,0,0,.88)",Y.strokeText(ue,z,I),Y.fillStyle=C===je?"#ffd83d":"#ffffff",Y.fillText(ue,z,I),z+=j+Tt,C++}})};return ze(0),{scene:n,camera:Re,duration:88,update:ze,overlay:ke,lines:uh}}var A_=[["Dokter","wanita","jas","#f4f6f8","#3a5a7a","none","suntik",43,["stetoskop","nameTag"],"#3a7ab8"],["Perawat","wanita","seragam","#eaf4f8","#7ab0c8","perawat","tablet",57,["nameTag","jamTangan"],"#4a9ab8"],["Petani","pria","kemeja","#7a9a5a","#6a5a42","caping","cangkul",4,["syal"],"#c8a85a"],["Guru","wanita","kemeja","#5a7aa8","#3a4258","none","buku",61,["kacamataHitam","nameTag"],"#e8c87a"],["Polisi","pria","seragam","#2e4468","#22304a","polisi","borgol",1,["badge","ikatPinggangAlat"],"#d8b040"],["Satpam","pria","seragam","#3a5a7a","#2e3238","bisbol","senter",6,["badge","rompiReflektif"],"#c8d2da"],["Pemadam Kebakaran","pria","seragam","#8a4a42","#3a3230","pemadam","selang",2,["rompiReflektif","sarungTangan"],"#e8c87a"],["Pilot","pria","jas","#26344e","#26344e","pilot","koper",8,["badge","dasi"],"#d8b040"],["Pramugari","wanita","dress","#3a6a96","#2e4a6e","none","koper",65,["syal","nameTag"],"#e88bb0"],["Nakhoda","pria","jas","#f0f2f4","#26344e","pelaut","teropong",12,["badge","dasi"],"#d8b040"],["Masinis","pria","seragam","#3a6a5e","#2e3a36","bisbol","kunci",15,["nameTag","sarungTangan"],"#e8c87a"],["Sopir","pria","kemeja","#6a8ab0","#3a4258","bisbol","kunci",18,["jamTangan"],"#d8b040"],["Kurir","pria","kaos","#2e9a7a","#2e3a36","bisbol","none",11,["paket","tasSelempang"],"#e8b45a"],["Tukang Bakso","pria","apron","#e8e2d2","#5a4a3a","bisbol","none",20,["mangkok","celemekExtra"],"#b06a48"],["Pedagang","wanita","kemeja","#c88a5a","#6a4a3a","jerami","kantong",44,["tasSelempang"],"#7a9a5a"],["Koki","pria","seragam","#fafaf6","#3a3f48","koki","spatula",24,["syal","celemekExtra"],"#b85a52"],["Pelayan","wanita","apron","#f4f0e8","#3a3230","none","nampan",46,["dasiKupu","nameTag"],"#8a4a52"],["Barista","wanita","apron","#5a4a3e","#3a3230","bisbol","none",48,["mangkok","nameTag"],"#c8a06a"],["Kasir","wanita","seragam","#4a8ab8","#2e3a4a","none","uang",50,["nameTag","kalungId"],"#e8c87a"],["Bankir","pria","jas","#2e3a52","#2e3a52","none","koper",26,["dasi","jamTangan"],"#7a4a6a"],["Pengacara","wanita","jas","#3a3a44","#3a3a44","none","koper",52,["kalungId","nameTag"],"#b8c0cc"],["Hakim","pria","jubah","#26222e","#26222e","toga","palu",28,["medali"],"#c8a85a"],["Arsitek","wanita","kemeja","#e8e2d2","#5a5a6a","proyek","peta",54,["kalungId"],"#e8b45a"],["Insinyur","pria","rompi","#e8a83a","#3a4258","proyek","tablet",30,["rompiReflektif","ikatPinggangAlat"],"#c8d2da"],["Programmer","pria","kaos","#3a4a6a","#2e3238","none","laptop",32,["headset","ransel"],"#4ab0f0"],["Fotografer","wanita","rompi","#5a6a5a","#3a3a32","bisbol","kamera",56,["tasSelempang"],"#3a3f48"],["Wartawan","pria","kemeja","#8ab0c8","#4a4f5e","none","mikrofon",34,["kalungId","tasSelempang"],"#b85a52"],["Penyanyi","wanita","dress","#8a5aa8","#5a3a72","none","mikrofon",58,["medali"],"#e8c87a"],["Atlet","pria","olahraga","#2e8ab8","#26344e","none","bola",36,["medali","jamTangan"],"#e8c87a"],["Nelayan","pria","kaos","#5a8aa8","#4a5a52","jerami","pancing",38,["rompiReflektif"],"#e8b45a"],["Peternak","pria","kemeja","#a87a52","#5a4a3a","koboi","kantong",40,["syal","ikatPinggangAlat"],"#7a4a34"],["Tukang Kayu","pria","overall","#8a6a4a","#5a6a7a","bisbol","palu",42,["ikatPinggangAlat","sarungTangan"],"#c8a06a"],["Montir","pria","overall","#4a5a6e","#3a4250","bisbol","kunci",45,["nameTag","sarungTangan"],"#e88a5a"],["Tukang Listrik","pria","rompi","#e8b45a","#3a4258","proyek","gunting",47,["rompiReflektif","ikatPinggangAlat","sarungTangan"],"#c8d2da"],["Tukang Ledeng","pria","overall","#3a7a8a","#2e4a52","bisbol","kunci",49,["ikatPinggangAlat"],"#8ac8d8"],["Penjahit","wanita","dress","#b87a9a","#7a4a62","none","gunting",60,["syal"],"#e8c8d8"],["Tukang Cukur","pria","apron","#e8e2d2","#3a3230","none","gunting",51,["celemekExtra","nameTag"],"#4a6a8a"],["Tentara","pria","seragam","#4a6a4e","#3a523e","baret","ransel",3,["ransel","badge","ikatPinggangAlat"],"#c8b88a"],["Dokter Hewan","wanita","jas","#eaf2ea","#4a7a62","none","stetoskop",62,["stetoskop","nameTag"],"#57a86a"],["Apoteker","wanita","jas","#f4f8f4","#3a6a62","none","suntik",64,["nameTag","kalungId"],"#3a9a8a"],["Pustakawan","wanita","kemeja","#7a6a8a","#4a4258","none","buku",73,["kacamataHitam","kalungId"],"#c8b8d8"],["Penjaga Toko","wanita","apron","#7ab0a0","#3a4a44","none","kantong",66,["nameTag","celemekExtra"],"#e8c87a"],["Tukang Kebun","pria","overall","#6a9a5e","#4a6a42","jerami","sapu",53,["sarungTangan","ikatPinggangAlat"],"#8ac87a"],["Petugas Kebersihan","pria","seragam","#e88a4a","#4a4a42","bisbol","sapu",55,["rompiReflektif","sarungTangan"],"#c8d2da"],["Tukang Pos","pria","seragam","#4a7ab8","#2e4468","bisbol","none",59,["tasSelempang","paket","badge"],"#e8c87a"],["Pemandu Wisata","wanita","kemeja","#e8b45a","#5a6a7a","jerami","none",68,["benderaPemandu","kalungId","ransel"],"#b85a52"],["Pengusaha","pria","jas","#33404e","#33404e","none","tablet",22,["dasi","jamTangan","kacamataHitam"],"#c8a85a"],["Siswa SMA","anak","seragam","#f4f6f8","#3a5a8a","none","buku",14,["ransel","dasi"],"#3a5a8a"],["Siswi SMA","anak","seragam","#f4f6f8","#3a5a8a","none","buku",70,["ransel","dasi"],"#3a5a8a"],["Marinir","pria","seragam","#2e4a62","#22384a","pelaut","teropong",5,["badge","ikatPinggangAlat"],"#d8b040"]],pp=["#17110f","#35200f","#6b3a1f","#8a5526","#4c4f5a","#2a2018"],Ba=A_.map(([n,e,t,i,a,s,r,o,c,u],l)=>({nama:n,gender:e,outfit:t,atas:i,bawah:a,hat:s,tool:r==="ransel"?"none":r,rambut:o,warnaRambut:pp[l%pp.length],aksesoris:c,aksen:u,kacamata:["Guru","Pustakawan","Programmer","Bankir"].includes(n),kumis:["Nakhoda","Peternak","Tukang Bakso"].includes(n)}));if(Ba.length!==50)throw new Error(`Profesi harus tepat 50, dapat ${Ba.length}`);if(new Set(Ba.map(n=>n.nama)).size!==50)throw new Error("Nama profesi tidak unik");if(new Set(Ba.map(n=>n.rambut)).size!==50)throw new Error("Model rambut profesi harus beda-beda");var R_=n=>Ba.find(e=>e.nama.toLowerCase()===n.toLowerCase())??Ba[0];function P_(n,e){let t=n.body,i=n.head,a=d(e.aksen,.55),s=d("#d8b040",.3,void 0,1,.7),r=d("#2e3238",.55);for(let o of e.aksesoris)switch(o){case"stetoskop":{Ye([[-.17,1.72,.13],[-.2,1.38,.27],[0,1.24,.3],[.2,1.38,.27],[.17,1.72,.13]],.022,r,t,20);let c=U(.075,.075,.04,d("#b8c0cc",.3,void 0,1,.7),.13,1.3,.3,t,16);c.rotation.x=Math.PI/2,U(.045,.045,.045,a,.13,1.3,.315,t,12).rotation.x=Math.PI/2;break}case"badge":{let c=U(.065,.065,.03,s,-.16,1.52,.26,t,14);c.rotation.x=Math.PI/2,J(.028,a,-.16,1.52,.285,t,8);break}case"nameTag":_(.17,.07,.025,d("#ffffff",.5),.16,1.54,.255,t),_(.13,.025,.028,a,.16,1.54,.256,t);break;case"dasi":_(.09,.1,.04,a,0,1.66,.25,t),_(.11,.42,.03,a,0,1.4,.265,t);break;case"dasiKupu":[-1,1].forEach(c=>{let u=Q(new mt(.07,.14,4),a,c*.08,1.68,.24,t);u.rotation.z=c*Math.PI/2}),J(.035,a,0,1.68,.25,t,8);break;case"syal":{let c=Q(new ct(.17,.065,10,22),a,0,1.72,.02,t);c.rotation.x=Math.PI/2-.25,_(.13,.34,.04,a,.1,1.42,.26,t).rotation.z=.12;break}case"rompiReflektif":[-1,1].forEach(c=>{_(.2,.56,.035,d("#e8a83a",.75,"#c87a1a",.25),c*.17,1.36,.245,t),_(.2,.07,.04,d("#eef2f4",.3,"#c8d2da",.7),c*.17,1.28,.25,t),_(.2,.07,.04,d("#eef2f4",.3,"#c8d2da",.7),c*.17,1.52,.25,t)});break;case"ransel":_(.52,.68,.3,a,0,1.32,-.36,t),_(.4,.34,.12,d(e.aksen,.7),0,1.18,-.54,t),[-1,1].forEach(c=>Ye([[c*.2,1.66,-.18],[c*.3,1.5,.16],[c*.24,1.14,.22]],.035,a,t,10));break;case"tasSelempang":Ye([[-.26,1.68,.2],[0,1.34,.29],[.34,1.06,.18]],.032,r,t,12),_(.42,.4,.18,a,.42,.88,.1,t),_(.44,.16,.2,d(e.aksen,.65),.42,1.06,.1,t);break;case"headset":{let c=Q(new ct(.43,.035,8,24,Math.PI),r,0,.06,0,i);c.rotation.z=0,[-1,1].forEach(u=>U(.11,.11,.08,r,u*.42,.02,0,i,14).rotation.z=Math.PI/2),Ye([[.42,-.04,.05],[.4,-.26,.3],[.18,-.3,.42]],.018,r,i,10),J(.04,a,.16,-.3,.43,i,8);break}case"medali":Ye([[-.13,1.74,.14],[0,1.34,.3],[.13,1.74,.14]],.028,a,t,14),U(.09,.09,.035,s,0,1.3,.3,t,18).rotation.x=Math.PI/2,J(.04,d("#e8c87a",.3,"#c89838",.6),0,1.3,.325,t,10);break;case"ikatPinggangAlat":U(.29,.3,.11,r,0,1.04,0,t,20).scale.z=.78,[-.24,.24].forEach(c=>_(.15,.2,.1,a,c,.94,.16,t)),_(.12,.09,.04,s,0,1.04,.24,t);break;case"kacamataHitam":e.kacamata||([-1,1].forEach(c=>_(.17,.11,.04,r,c*.14,.05,.4,i)),_(.1,.03,.03,r,0,.07,.4,i));break;case"sarungTangan":n.elbows.forEach(c=>J(.098,a,0,-.36,0,c,12));break;case"mangkok":{let c=n.elbows[1],u=U(.17,.09,.13,d("#ffffff",.4),0,-.3,.14,c,18);J(.13,d("#e8c88a",.85),0,-.23,.14,c,12).scale.y=.55,J(.06,d("#7ab05e",.9),.06,-.2,.18,c,8),n.elbows[1].rotation.x=-.85;break}case"paket":{let c=n.elbows[1];_(.44,.34,.34,d("#c8a06a",.9),0,-.34,.2,c),_(.46,.07,.36,d("#a87a52",.9),0,-.24,.2,c),_(.2,.13,.02,d("#ffffff",.7),0,-.34,.38,c),n.elbows[1].rotation.x=-.95;break}case"benderaPemandu":{let c=n.elbows[1];U(.018,.018,.95,d("#8a909c",.4,void 0,1,.6),0,.05,.05,c,8);let u=_(.42,.28,.03,a,.22,.38,.05,c);u.rotation.y=.15,J(.05,d("#ffffff",.6),.22,.38,.08,c,8).scale.z=.5,n.elbows[1].rotation.x=-.55;break}case"celemekExtra":_(.46,.62,.035,d("#f6f2e8",.92),0,1.02,.27,t),_(.46,.07,.04,a,0,1.3,.275,t);break;case"kalungId":Ye([[-.12,1.74,.15],[0,1.4,.29],[.12,1.74,.15]],.016,a,t,12),_(.15,.21,.025,d("#ffffff",.5),0,1.28,.29,t),_(.11,.07,.028,a,0,1.33,.292,t);break;case"jamTangan":{let c=n.elbows[0],u=Q(new ct(.085,.028,8,18),r,0,-.3,0,c);u.rotation.x=Math.PI/2,U(.05,.05,.03,s,0,-.3,.085,c,12).rotation.x=Math.PI/2;break}case"topiRansel":break}}function Ho(n,e=0,t={}){let i=typeof n=="number"?Ba[(n%50+50)%50]:R_(n),a=Ba.indexOf(i),s={name:i.nama,gender:i.gender,skin:(a+e)%6,hairStyle:5,hairColor:0,outfit:i.outfit,top:i.atas,bottom:i.bawah,hat:i.hat,tool:t.tanpaTool?"none":i.tool,glasses:!!i.kacamata,mustache:!!i.kumis},r=_a(s),o=i.hat!=="none"&&i.rambut>40?(i.rambut-1)%24+1:i.rambut;return ms(r,o,i.warnaRambut,i.aksen),P_(r,t.tanpaRansel?{...i,aksesoris:i.aksesoris.filter(c=>c!=="ransel")}:i),i.gender==="anak"&&r.root.scale.setScalar(.92),{actor:r,def:i}}function Go(n,e,t=0,i=!1){let a=Math.sin(e*2.1+t);n.body.position.y=a*.018,n.body.rotation.z=Math.sin(e*1.3+t)*.022,n.head.rotation.y=Math.sin(e*.8+t*1.7)*.32,n.head.rotation.x=Math.sin(e*1.6+t)*.05,n.arms[0].rotation.x=Math.sin(e*1.9+t)*.14-.05,n.arms[0].rotation.z=.14+a*.03,n.elbows[0].rotation.x=-.32+Math.sin(e*2.3+t)*.12,i?(n.arms[1].rotation.z=2.55,n.arms[1].rotation.x=-.15,n.elbows[1].rotation.z=Math.sin(e*7+t)*.55,n.elbows[1].rotation.x=-.25,n.face(Math.sin(e*.9+t)>0?"happy":"normal")):(n.arms[1].rotation.z=-.14-a*.03,(!n.look.tool||n.look.tool==="none")&&(n.arms[1].rotation.x=Math.sin(e*1.9+t+Math.PI)*.14-.05,n.elbows[1].rotation.x=-.32+Math.cos(e*2.1+t)*.12),n.face(Math.sin(e*.7+t*2.1)>.55?"happy":"normal"))}function hh(n,e,t=1){let i=Math.sin(e),a=Math.cos(e);n.body.position.y=Math.abs(a)*.055*t,n.body.rotation.x=.06*t,n.body.rotation.z=i*.035,n.head.rotation.y=i*.08,n.head.rotation.x=-.04,n.legs[0].rotation.x=-i*.62*t,n.legs[1].rotation.x=i*.62*t,n.knees[0].rotation.x=Math.max(0,-a)*.85*t+.06,n.knees[1].rotation.x=Math.max(0,a)*.85*t+.06,n.arms[0].rotation.x=i*.5*t,n.arms[0].rotation.z=.13,n.elbows[0].rotation.x=-.45-Math.max(0,i)*.35,(!n.look.tool||n.look.tool==="none")&&(n.arms[1].rotation.x=-i*.5*t,n.elbows[1].rotation.x=-.45-Math.max(0,-i)*.35),n.arms[1].rotation.z=-.13,n.face("normal")}function dh(n){n.legs.forEach(e=>e.rotation.x=0),n.knees.forEach(e=>e.rotation.x=.04),n.body.rotation.x=0}var k_="#2e6fd8";function C_(){return Uo(k_)}var xs=(n,e,t)=>new B(n,e,t);function mp(n,e){n.quaternion.setFromUnitVectors(xs(0,-1,0),e.clone().normalize())}function gp(n,e,t,i,a,s,r){let o=i.clone().sub(t),c=St(o.length(),.15,(a+s)*.995),u=o.normalize(),l=(a*a-s*s+c*c)/(2*c),m=Math.sqrt(Math.max(0,a*a-l*l)),f=r.clone().sub(u.clone().multiplyScalar(r.dot(u))).normalize(),p=t.clone().add(u.clone().multiplyScalar(l)).add(f.multiplyScalar(m)),h=t.clone().add(u.multiplyScalar(c));mp(n,p.clone().sub(t));let x=new jn;mp({quaternion:x},h.clone().sub(p)),e.quaternion.copy(n.quaternion.clone().invert().multiply(x))}function bp(n,e,t,i){let a=n.clone().sub(e),s=xs(-a.z/t,a.y/t,a.x/t),r=Math.cos(-i),o=Math.sin(-i);return xs(s.x,s.y*r-s.z*o,s.y*o+s.z*r)}function xp(n="Siswa SMA",e="Siswi SMA",t=0){let i=C_(),{actor:a}=Ho(n,t,{tanpaTool:!0,tanpaRansel:!0}),{actor:s}=Ho(e,t+2,{tanpaTool:!0,tanpaRansel:!0});y0(a,"#2e6fd8"),y0(s,"#7ab0e8");let r=.74,o=.72,c=i.driverSeat.clone();c.x-=.045;let u=i.passengerSeat.clone();u.x-=.02,a.root.scale.setScalar(r),s.root.scale.setScalar(o),a.root.rotation.y=Math.PI/2,s.root.rotation.y=Math.PI/2,a.root.position.copy(c),s.root.position.copy(u),i.root.add(a.root,s.root);let l=(m,f,p,h,x,g,b)=>{m.body.rotation.x=h,m.head.rotation.x=-h*.7,m.arms.forEach((y,T)=>{let v=T===0?-.37:.37;gp(y,m.elbows[T],xs(v,1.6,0),bp(x[T],f,p,h),.34,.36,xs(v*2.4,-.75,b))}),m.legs.forEach((y,T)=>{let v=T===0?-.14:.14;gp(y,m.knees[T],xs(v,1,0),bp(g[T],f,p,h),.46,.46,xs(v*3.2,.25,1))}),m.face("happy")};return l(a,c,r,.07,[i.grips[0],i.grips[1]],[i.floorboards[0],i.floorboards[1]],-.3),l(s,u,o,.02,[i.grabRails[0],i.grabRails[1]],[i.pegs[0],i.pegs[1]],-.55),{motor:i,pengemudi:a,penumpang:s}}var An=(n,e=()=>{},t=[])=>({root:n,update:e,pintu:t}),sn=(n,e=0)=>n[(e%n.length+n.length)%n.length],_i=(n="#a8d4ec")=>new Lt({color:n,roughness:.12,metalness:.45,emissive:"#2a4a66",emissiveIntensity:.35});function yp(n,e,t,i=8,a=10){return on(512,512,(s,r,o)=>{s.fillStyle=n,s.fillRect(0,0,r,o);let c=r/i,u=o/a,l=12345,m=()=>(l=l*16807%2147483647)/2147483647;for(let f=0;f<a;f++)for(let p=0;p<i;p++){let h=s.createLinearGradient(0,f*u,0,(f+1)*u);h.addColorStop(0,e),h.addColorStop(1,t),s.fillStyle=m()>.82?"#ffe9b8":h,s.fillRect(p*c+5,f*u+6,c-10,u-12),s.fillStyle="rgba(255,255,255,0.35)",s.fillRect(p*c+5,f*u+6,c-10,5)}},[1,1])}function mr(n,e,t=8){return on(512,512,(i,a,s)=>{let r=a/t;for(let o=0;o<t;o++)for(let c=0;c<t;c++)i.fillStyle=(c+o)%2?n:e,i.fillRect(c*r,o*r,r,r)},[6,6])}function E0(n=1.05,e=2.3,t="#7a4a30",i="#d8b040"){let a=new ne,s=new ne;return s.position.x=n/2,a.add(s),_(n,e,.07,d(t,.55),0,e/2,0,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.72,.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.28,.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.72,-.045,s),_(n*.68,e*.34,.03,d(t,.45),0,e*.28,-.045,s),[1,-1].forEach(r=>{U(.035,.035,.05,d(i,.3,void 0,1,.7),n/2-.13,1.05,r*.055,s,10).rotation.x=Math.PI/2;let o=_(.2,.035,.035,d(i,.3,void 0,1,.7),n/2-.22,1.05,r*.09,s);o.rotation.y=r*.15}),[.35,e-.35].forEach(r=>U(.03,.03,.22,d("#8a909c",.35,void 0,1,.7),0,r,0,a,8)),{pivot:a,lebar:n,tinggi:e,setOpen:r=>{a.rotation.y=St(r)*1.83}}}function I_(n,e,t="#f4ecd8",i=.22){let a=new ne;return _(.12,e+.1,i+.06,d(t,.6),-n/2-.05,(e+.1)/2,0,a),_(.12,e+.1,i+.06,d(t,.6),n/2+.05,(e+.1)/2,0,a),_(n+.34,.14,i+.06,d(t,.6),0,e+.12,0,a),a}function _s(n="#3a6a8a",e=2.2){let t=new ne,i=d(n,.9),a=d(n,.95);_(e,.42,.95,i,0,.42,0,t),_(e,.75,.24,i,0,.85,-.38,t),[-1,1].forEach(r=>_(.26,.62,.95,i,r*(e/2-.13),.68,0,t));let s=Math.max(2,Math.round(e/.75));for(let r=0;r<s;r++){let o=-e/2+.42+r*(e-.84)/Math.max(1,s-1),c=_(.62,.16,.72,a,o,.68,.06,t);c.rotation.x=-.06;let u=_(.6,.5,.16,a,o,.98,-.26,t);u.rotation.x=-.16}return[-1,1].forEach(r=>[-1,1].forEach(o=>U(.035,.045,.22,d("#5a4028",.5),r*(e/2-.18),.11,o*.36,t,8))),t}function Ha(n=1.4,e=.8,t=.74,i="#8a5f3a"){let a=new ne;return _(n,.07,e,d(i,.5),0,t,0,a),[-1,1].forEach(s=>[-1,1].forEach(r=>_(.07,t,.07,d(i,.6),s*(n/2-.08),t/2,r*(e/2-.08),a))),a}function ys(n="#a8713a",e=!0){let t=new ne;return _(.48,.07,.46,d(n,.6),0,.46,0,t),[-1,1].forEach(i=>[-1,1].forEach(a=>U(.028,.028,.46,d("#5a4028",.5),i*.19,.23,a*.18,t,8))),e&&(_(.48,.55,.06,d(n,.6),0,.82,-.21,t),_(.38,.34,.03,d("#f0e4cc",.85),0,.84,-.17,t)),t}function S0(n="#2e3a4a"){let e=new ne;_(.55,.09,.52,d(n,.85),0,.52,0,e);let t=_(.52,.72,.09,d(n,.85),0,1.02,-.27,e);t.rotation.x=-.1,U(.04,.04,.42,d("#8a909c",.35,void 0,1,.7),0,.28,0,e,10);for(let i=0;i<5;i++){let a=i/5*Math.PI*2,s=_(.34,.04,.06,d("#3a3f48",.5),Math.sin(a)*.2,.07,Math.cos(a)*.2,e);s.rotation.y=a,J(.045,d("#22262e",.5),Math.sin(a)*.36,.045,Math.cos(a)*.36,e,8)}return e}function Mp(n="#7ab0d8",e="#3a6a9a",t=1.7){let i=new ne;return _(t,.32,2.3,d("#7a5230",.6),0,.28,0,i),_(t,.95,.14,d("#7a5230",.6),0,.75,-1.12,i),_(t-.1,.24,2.18,d("#f6f2e8",.95),0,.55,0,i),_(t-.06,.13,1.5,d(e,.95),0,.66,.32,i),_(t-.06,.05,.34,d(n,.95),0,.71,-.4,i),[-1,1].forEach(a=>{let s=_(t/2-.22,.16,.44,d("#ffffff",.95),a*(t/4),.72,-.82,i);s.rotation.x=-.18}),i}function L_(n="#8a5f3a",e=1.5,t=2.3){let i=new ne;return _(e,t,.58,d(n,.55),0,t/2,0,i),[-1,1].forEach(a=>{_(e/2-.08,t-.18,.04,d(n,.45),a*e/4,t/2,.3,i),J(.04,d("#d8b040",.3,void 0,1,.7),a*.09,t/2,.34,i,8)}),_(e+.1,.1,.64,d(n,.5),0,t+.05,0,i),i}var Ga=["#5b9bd5","#e88bb0","#57b25e","#e8b45a","#8e6cc8","#4ab0a8","#d88a5a","#7a9ac8"];function Vo(n=1.6,e=2.1,t="#7a5230",i=1){let a=new ne;_(.07,e,.36,d(t,.6),-n/2,e/2,0,a),_(.07,e,.36,d(t,.6),n/2,e/2,0,a),_(n+.07,.07,.36,d(t,.6),0,e,0,a),_(n,e,.04,d(t,.8),0,e/2,-.17,a);let s=i*977+13,r=()=>(s=s*16807%2147483647)/2147483647,o=Math.floor(e/.52);for(let c=0;c<o;c++){let u=.08+c*.52;_(n,.05,.34,d(t,.6),0,u,0,a);let l=-n/2+.1;for(;l<n/2-.16;){let m=.05+r()*.05,f=.3+r()*.13;r()>.12&&_(m,f,.24,d(Ga[Math.floor(r()*Ga.length)],.8),l+m/2,u+.03+f/2,.02,a),l+=m+.012}}return a}function gr(n="#e8c87a",e=1){let t=new ne;U(.02,.02,.7,d("#8a7a4a",.4,void 0,1,.6),0,.35,0,t,8),J(.14,d(n,.3,"#ffdf9a",1.6),0,-.05,0,t,14);for(let i=0;i<8;i++){let a=i/8*Math.PI*2;Ye([[0,.05,0],[Math.sin(a)*.42,-.12,Math.cos(a)*.42],[Math.sin(a)*.5,.08,Math.cos(a)*.5]],.018,d("#c8a85a",.35,void 0,1,.7),t,10),J(.055,d("#fff2cc",.25,"#ffe9a8",2),Math.sin(a)*.5,.16,Math.cos(a)*.5,t,10),J(.035,d("#e8f0f8",.15,"#cfe4ff",.8),Math.sin(a)*.34,-.24,Math.cos(a)*.34,t,8)}return t.scale.setScalar(e),t}function yi(n=1,e="#b06a48"){let t=new ne;return U(.24,.17,.42,d(e,.85),0,.21,0,t,14),U(.26,.26,.08,d(e,.8),0,.44,0,t,14),U(.035,.05,.55,d("#5a7a3a",.9),0,.72,0,t,8),[[0,1.25,0,.42],[.3,1.05,.1,.3],[-.3,1.08,-.08,.32],[.08,1.5,-.12,.3],[-.12,1.45,.18,.28]].forEach(([i,a,s,r])=>J(r,d("#4e9a4e",.95),i,a,s,t,12)),t.scale.setScalar(n),t}function ph(n=1.3,e=.95,t="#7ab0d8",i="#c8a85a"){let a=new ne;_(n+.12,e+.12,.06,d(i,.4,void 0,1,.5),0,0,0,a);let s=on(256,192,(o,c,u)=>{let l=o.createLinearGradient(0,0,0,u);l.addColorStop(0,t),l.addColorStop(1,"#eaf4e2"),o.fillStyle=l,o.fillRect(0,0,c,u),o.fillStyle="#fff3c8",o.beginPath(),o.arc(c*.78,u*.26,22,0,7),o.fill(),o.fillStyle="#5a9a5e",o.beginPath(),o.moveTo(0,u),o.quadraticCurveTo(c*.3,u*.45,c*.62,u),o.fill(),o.fillStyle="#47854e",o.beginPath(),o.moveTo(c*.35,u),o.quadraticCurveTo(c*.72,u*.5,c,u),o.fill()}),r=Q(new ut(n,e),fn(s,.7),0,0,.04,a,!1);return a}function za(n=3.4,e=2.4,t="#7a4a6a",i="#e8d8b8"){let a=new ne,s=on(256,192,(o,c,u)=>{o.fillStyle=t,o.fillRect(0,0,c,u),o.strokeStyle=i,o.lineWidth=7,o.strokeRect(14,14,c-28,u-28),o.lineWidth=3,o.strokeRect(30,30,c-60,u-60),o.fillStyle=i;for(let l=0;l<5;l++)for(let m=0;m<3;m++){let f=52+l*38,p=48+m*48;o.beginPath(),o.moveTo(f,p-13),o.lineTo(f+13,p),o.lineTo(f,p+13),o.lineTo(f-13,p),o.fill()}}),r=Q(new ut(n,e),fn(s,.98),0,.015,0,a,!1);return r.rotation.x=-Math.PI/2,a}function vp(n="#4a7ab8"){let e=new ne,t=d(n,.32,void 0,1,.35),i=_(3.6,.62,1.62,t,0,.62,0,e);_(3.7,.3,1.66,t,0,.42,0,e);let a=_(1.9,.58,1.46,_i("#9fd0ea"),-.12,1.18,0,e);return _(2,.09,1.52,t,-.12,1.5,0,e),[-1.18,1.18].forEach(s=>[-.78,.78].forEach(r=>{let o=U(.34,.34,.24,d("#22262e",.85),s,.34,r,e,18);o.rotation.x=Math.PI/2;let c=U(.17,.17,.26,d("#c8ccd6",.3,void 0,1,.7),s,.34,r,e,12);c.rotation.x=Math.PI/2})),[-.55,.55].forEach(s=>{J(.11,d("#fff2cc",.25,"#ffe9a8",1.4),1.83,.66,s,e,10).scale.x=.5,_(.05,.12,.34,d("#c85a5a",.4,"#a83a3a",.5),-1.84,.68,s,e)}),_(.06,.22,1.1,d("#2e3238",.5),1.86,.5,0,e),e}function fh(n=16,e=2,t=3){let i=new ne,a=Q(new ut(n,e*5.6+2),d("#5c6068",.95),0,.01,0,i,!1);a.rotation.x=-Math.PI/2;let s=["#4a7ab8","#e8e4da","#3a3f48","#7ab0a0","#c88a6a","#8a6ab8","#5a9a6a","#d8d2c4"],r=t*331+7,o=()=>(r=r*16807%2147483647)/2147483647;for(let c=0;c<e;c++){let u=-((e-1)*5.6)/2+c*5.6;for(let l=-n/2+1.4;l<n/2-1;l+=2.8)if(_(.12,.02,4.6,d("#f4ecd2",.8),l-1.4,.03,u,i),o()>.22){let m=vp(s[Math.floor(o()*s.length)]);m.position.set(l,0,u+(c%2?.1:-.1)),m.rotation.y=Math.PI/2+(c%2?Math.PI:0),i.add(m)}}return i}function na(n=10,e=4.2,t=6,i="#f2ead8",a="#e2d4b8",s="#d4c2a2"){let r=new ne,o=Q(new ut(n,t),fn(mr(a,s),.9),0,0,0,r,!1);return o.rotation.x=-Math.PI/2,_(n,e,.22,d(i,.92),0,e/2,-t/2,r),[-1,1].forEach(c=>_(.22,e,t*.55,d(i,.92),c*n/2,e/2,-t/2+t*.275,r)),_(n,.18,t*.5,d("#faf6ec",.9),0,e,-t/4,r),_(n,.16,.1,d("#ffffff",.7),0,.08,-t/2+.16,r),r}function br(n=1.6,e=1.9,t="#7ab0d8"){let i=new ne;return _(n+.16,e+.16,.1,d("#ffffff",.6),0,0,0,i),_(n,e,.12,_i("#bfe2f6"),0,0,.01,i),_(.06,e,.14,d("#ffffff",.6),0,0,.02,i),_(n,.06,.14,d("#ffffff",.6),0,0,.02,i),[-1,1].forEach(a=>{let s=_(.34,e+.25,.08,d(t,.95),a*(n/2+.1),.02,.09,i);s.rotation.z=a*.04}),U(.03,.03,n+.7,d("#c8a85a",.4,void 0,1,.6),0,e/2+.22,.1,i,8).rotation.z=Math.PI/2,i}function mh(n={}){let e=M0(),t=new ne;return t.add(e.root),n.skala&&t.scale.setScalar(n.skala),An(t,e.update)}function D_(n=0){let t=sn([{dinding:"#f2ead8",aksen:"#5b9bd5"},{dinding:"#e8f2e4",aksen:"#57a86a"},{dinding:"#f6ecdd",aksen:"#c88a5a"}],n),i=new ne;i.add(na(10.5,4.2,6.4,t.dinding)),_(4.6,1.9,.1,d("#8a5f3a",.6),-1.2,2.35,-3.05,i),_(4.35,1.68,.12,d("#2e5a4a",.85),-1.2,2.35,-3.04,i);for(let m=0;m<4;m++)_(2.6-m*.35,.05,.02,d("#eaf4ee",.9),-1.9,2.85-m*.34,-2.96,i);_(.5,.5,.02,d("#eaf4ee",.9),.35,2.5,-2.96,i);let a=U(.34,.34,.07,d("#ffffff",.5),2.6,3.35,-3.05,i,24);a.rotation.x=Math.PI/2,_(.04,.24,.02,d("#2e3238"),2.6,3.45,-3,i);let s=_(.035,.19,.02,d("#2e3238"),2.68,3.3,-3,i);s.rotation.z=-.9,[3.9,-4.35].forEach((m,f)=>{let p=ph(1,1.3,f?"#8ec8a8":"#7ab0d8","#ffffff");p.position.set(m,2.4,-3.05),i.add(p)}),[-2.6,.2].forEach(m=>{let f=br(1.5,1.9,t.aksen);f.position.set(m+4.6,2.45,-3.08),f.scale.setScalar(.85),i.add(f)});let r=Ha(1.7,.8,.76,"#8a5f3a");r.position.set(-1.2,0,-1.9),i.add(r);let o=S0("#3a5a7a");o.position.set(-1.2,0,-2.55),i.add(o),_(.34,.07,.26,d("#5b9bd5",.8),-1.65,.83,-1.9,i),_(.3,.06,.24,d("#e88bb0",.8),-1.62,.9,-1.88,i),U(.07,.09,.22,d("#7ab0d8",.4),-.62,.9,-1.95,i,12),J(.11,d("#e88bb0",.9),-.62,1.12,-1.95,i,10),J(.09,d("#f2c8d8",.9),-.5,1.05,-1.88,i,10);let c=["#d8b88a","#c8d8e8","#e8d0b8"];for(let m=0;m<3;m++)for(let f=0;f<4;f++){let p=-3.6+f*2.35+(f>1?.5:0),h=-.55+m*1.45,x=Ha(1.15,.62,.72,c[(m+f)%3]);x.position.set(p,0,h),i.add(x),[-.3,.3].forEach(g=>{let b=ys(t.aksen);b.position.set(p+g,0,h+.58),b.rotation.y=Math.PI,i.add(b)}),_(.3,.05,.22,d(Ga[(m*4+f)%Ga.length],.8),p-.25,.78,h,i),U(.05,.05,.2,d("#7ab0d8",.4),p+.38,.85,h-.12,i,10)}let u=Vo(1.5,2,"#8a5f3a",n+2);u.position.set(-4.55,0,-2.2),u.rotation.y=Math.PI/2,i.add(u);let l=yi(.9);return l.position.set(4.6,0,-2.5),i.add(l),An(i)}function N_(n=0){let e=new ne;e.add(na(10.5,4.4,6.4,sn(["#f2ead8","#eaf0e6","#f6eedd"],n),"#d8c8a8","#cbb894"));for(let a=0;a<4;a++){let s=Vo(1.9,2.9,sn(["#7a5230","#5a6a7a","#8a6a48"],n+a),a+n*3+1);s.position.set(-3.9+a*2.6,0,-2.75),e.add(s)}[-3.4,3.4].forEach((a,s)=>{let r=Vo(2.4,2.2,"#7a5230",s+7);r.position.set(a,0,-.4),r.rotation.y=a<0?Math.PI/2:-Math.PI/2,e.add(r)}),[-1.6,1.6].forEach(a=>{let s=Ha(2.6,1,.76,"#8a5f3a");s.position.set(a,0,1.15),e.add(s),[-.85,0,.85].forEach(r=>{let o=ys("#5a7a9a");o.position.set(a+r,0,1.95),o.rotation.y=Math.PI,e.add(o);let c=ys("#5a7a9a");c.position.set(a+r,0,.35),e.add(c),_(.36,.05,.27,d(Ga[Math.abs(Math.round(r*10))%Ga.length],.8),a+r,.82,1.15,e)}),U(.03,.05,.42,d("#3a5a4a",.5),a,1,1.15,e,8),Q(new mt(.2,.22,16,1,!0),d("#3a7a5a",.6,"#ffe9a8",.7),a,1.28,1.15,e)});let t=_s("#7a9a6a",2);t.position.set(0,0,2.9),t.rotation.y=Math.PI,e.add(t);let i=za(3.6,1.6,"#5a6a8a");return i.position.set(0,0,2.2),e.add(i),An(e)}function U_(n=0){let e=sn(["#5b9bd5","#57a86a","#e0a05a"],n),t=new ne;t.add(na(10.5,4,6.4,"#f6efe0")),[-3.1,0,3.1].forEach((a,s)=>{_(2.7,1.05,.9,d(sn(["#a8713a","#7a9a6a","#5a7a9a"],s+n),.6),a,.53,-2.35,t),_(2.7,.08,.95,d("#f4ecd8",.5),a,1.09,-2.35,t),_(2.3,.62,.55,_i("#cfe8f6"),a,1.44,-2.5,t);for(let r=0;r<4;r++)J(.13,d(Ga[(s+r)%Ga.length],.85),a-.8+r*.52,1.28,-2.5,t,10).scale.y=.65;_(2.4,.75,.07,d(e,.7),a,2.85,-3.05,t);for(let r=0;r<3;r++)_(1.9-r*.4,.09,.02,d("#ffffff",.85),a-.15,3.05-r*.22,-3,t);U(.24,.24,.3,d("#b8c0cc",.3,void 0,1,.7),a+1.05,1.28,-2.2,t,16),U(.25,.25,.05,d("#8a909c",.35,void 0,1,.7),a+1.05,1.45,-2.2,t,16)});let i=["#e88bb0","#5b9bd5","#57b25e","#e8b45a"];for(let a=0;a<6;a++){let s=-3.9+a%3*3.9,r=-.5+Math.floor(a/3)*2.3;U(.62,.62,.07,d("#f4ecd8",.5),s,.74,r,t,20),U(.06,.08,.72,d("#8a909c",.4,void 0,1,.6),s,.37,r,t,10);for(let o=0;o<4;o++){let c=o*Math.PI/2+.4,u=ys(i[(a+o)%4]);u.position.set(s+Math.sin(c)*.95,0,r+Math.cos(c)*.95),u.rotation.y=c+Math.PI,t.add(u)}U(.16,.12,.06,d("#ffffff",.4),s-.25,.8,r+.15,t,14),U(.16,.12,.06,d("#ffffff",.4),s+.28,.8,r-.12,t,14),U(.05,.04,.16,d("#e88a5a",.4),s+.05,.85,r+.3,t,10)}return An(t)}var F_=[{dinding:"#f4ecd8",aksen:"#8a6a48",atap:"#7a5a48",pintu:"#5a3d28"},{dinding:"#eef0ea",aksen:"#4a5a6a",atap:"#4e5a68",pintu:"#33404e"},{dinding:"#f6e8d8",aksen:"#9a7a5a",atap:"#96685a",pintu:"#6a4434"}];function gh(n={}){let e=sn(F_,n.gaya??0),t=n.warna??e.dinding,i=n.aksen??e.aksen,a=new ne,s=Q(new ut(34,26),d("#69b45e",.95),0,-.03,2,a,!1);s.rotation.x=-Math.PI/2;let r=Q(new ut(3.6,13),fn(mr("#ddd0b4","#cfc0a0"),.95),0,.01,4.5,a,!1);r.rotation.x=-Math.PI/2;let o=new ne;o.position.z=-3.4,a.add(o),_(12.5,3.4,6,d(t,.85),0,1.7,0,o),_(12.5,3.1,6,d(t,.85),0,4.95,0,o),_(12.9,.3,6.4,d(i,.6),0,3.5,0,o),_(12.9,.34,6.4,d(i,.6),0,6.6,0,o);let c=Q(new mt(8.6,2.5,4),d(e.atap,.85),0,8,0,o);c.rotation.y=Math.PI/4,c.scale.set(1.06,1,.62),_(3.2,.28,1.1,d(e.atap,.85),0,9.3,0,o),_(4.4,2.9,5.4,d(t,.85),8.2,1.45,.2,o);let u=Q(new mt(3.6,1.5,4),d(e.atap,.85),8.2,3.65,.2,o);u.rotation.y=Math.PI/4,u.scale.set(1,1,.95),_(3.4,2.3,.14,d("#e8e2d2",.6),8.2,1.15,2.95,o);for(let y=0;y<4;y++)_(3.4,.06,.05,d("#b8b0a0",.6),8.2,.5+y*.55,3.03,o);[-2.7,-.9,.9,2.7].forEach(y=>{U(.3,.34,6.2,d("#fbf7ec",.55),y,3.1,4.1,o,16),_(.85,.32,.85,d(i,.6),y,6.35,4.1,o),_(.85,.3,.85,d(i,.6),y,.15,4.1,o)}),_(7.4,.4,2.2,d("#fbf7ec",.6),0,6.65,3.7,o);let l=Q(new Ai(new zn([new be(-3.7,0),new be(3.7,0),new be(0,1.5)]),{depth:.5,bevelEnabled:!1}),d(t,.8),0,6.85,4.35,o),m=U(.4,.4,.1,d("#c8a85a",.35,void 0,1,.6),0,7.35,4.9,o,20);m.rotation.x=Math.PI/2;for(let y=0;y<3;y++)_(5.6-y*.7,.18,.62,d("#e8dfc8",.8),0,.09+y*.17,5.15-y*.55,o);_(2.5,3.1,.18,d("#fbf7ec",.6),0,2.05,3.02,o);let f=E0(.92,2.85,e.pintu);f.pivot.position.set(-.95,.52,3.12),f.pivot.rotation.y=Math.PI,o.add(f.pivot);let p=E0(.92,2.85,e.pintu);p.pivot.position.set(.03,.52,3.12),o.add(p.pivot);let h=(y,T,v=1.7,S=2)=>{_(v+.2,S+.2,.12,d("#fbf7ec",.6),y,T,3.02,o),_(v,S,.14,new Lt({color:"#ffe2b0",roughness:.2,emissive:"#e8a85a",emissiveIntensity:.55}),y,T,3.04,o),_(.07,S,.16,d("#fbf7ec",.6),y,T,3.05,o),_(v,.07,.16,d("#fbf7ec",.6),y,T,3.05,o)};[-5.1,-3.6,3.6,5.1].forEach(y=>{h(y,1.95),h(y,5.05,1.5,1.8)}),h(0,5.15,2.2,1.9),_(8.6,.18,1.15,d("#e8dfc8",.75),0,3.62,3.55,o);for(let y=-4.15;y<=4.16;y+=.42)U(.028,.028,.85,d("#3a3f48",.5),y,4.12,4.05,o,6);_(8.6,.07,.09,d("#3a3f48",.5),0,4.58,4.05,o);let x=new ne;x.position.set(-9.6,0,1.6),a.add(x),_(5.6,.5,8.4,d("#d8cbb2",.9),0,.25,0,x);let g=Q(new ut(4.7,7.5),new Lt({color:"#4ab8d8",roughness:.1,metalness:.3,emissive:"#1a6a8a",emissiveIntensity:.4}),0,.52,0,x,!1);g.rotation.x=-Math.PI/2,_(.5,.08,1.6,d("#e8f0f4",.4),0,.62,-4.6,x),[-2.2,2.2].forEach(y=>{U(.05,.05,2.1,d("#f4ecd8",.6),y,1.05,4.9,x,8),Q(new mt(1.25,.55,12),d("#e8f0e4",.9),y,2.25,4.9,x),_(.65,.16,1.7,d("#f4ecd8",.85),y,.42,4.9,x)}),[[-7.5,6.5],[7.8,5.5],[-13,-2],[13.5,0],[5.5,8.5]].forEach(([y,T],v)=>{let S=xi(1.35,v+3);S.position.set(y,0,T),a.add(S)}),[-3.4,3.4].forEach(y=>{_(2.6,.4,1.1,d("#7a5a48",.9),y,.2,7.6,a);for(let T=0;T<9;T++)J(.17,d(["#e88bb0","#f2c8d8","#b8d88a","#e8b45a"][T%4],.95),y-1.05+T%5*.52,.55,7.6+(T>4?.28:-.28),a,10);U(.045,.045,1.7,d("#3a3f48",.5),y*1.45,.85,5.6,a,8),J(.17,d("#fff2cc",.3,"#ffe9a8",1.8),y*1.45,1.82,5.6,a,12)}),[-1,1].forEach(y=>{for(let T=2.6;T<15;T+=.55)U(.03,.03,1.5,d("#3a4a42",.55),y*T,.75,10.6,a,6);_(12.6,.07,.07,d("#3a4a42",.55),y*8.7,1.48,10.6,a),_(.62,2.1,.62,d(t,.8),y*2.25,1.05,10.6,a),J(.3,d("#fff2cc",.3,"#ffe9a8",1.6),y*2.25,2.38,10.6,a,14)});let b=vp(sn(["#3a3f48","#e8e4da","#4a6a8a"],n.gaya??0));return b.position.set(5.6,0,3.4),b.rotation.y=-Math.PI/2,a.add(b),n.skala&&a.scale.setScalar(n.skala),An(a,()=>{},[p])}function bh(n=0){let e=sn([{dinding:"#f4ecd8",sofa:"#5a7a9a",karpet:"#6a4a6a",aksen:"#c8a85a"},{dinding:"#eef0ea",sofa:"#7a9a7a",karpet:"#4a5a6a",aksen:"#b8c0cc"},{dinding:"#f6ecdd",sofa:"#a87a6a",karpet:"#7a5a48",aksen:"#d8b878"}],n),t=new ne;t.add(na(12,6.4,7.5,e.dinding,"#e8dcc2","#dcc9a8")),[-4.6,4.6].forEach(p=>{U(.32,.36,6.4,d("#fbf7ec",.55),p,3.2,-1.2,t,16),_(.9,.3,.9,d(e.aksen,.5,void 0,1,.4),p,6.15,-1.2,t)});let i=gr("#e8c87a",1.9);i.position.set(-.6,5.55,-.6),t.add(i),[-3.4,.4].forEach(p=>{let h=br(2.3,3.6,"#c8b8d8");h.position.set(p,3.1,-3.62),t.add(h)});let a=new ne;a.position.set(3.1,0,-2.9),t.add(a);for(let p=0;p<11;p++){let h=p/10,x=-.5+h*1.5,g=Math.sin(x)*2.5,b=2.6-h*2.2+Math.cos(x)*.4,y=_(1.7,.16,.62,d("#e8dfc8",.65),g,.22+p*.34,b,a);y.rotation.y=-x*.55;let T=_(1.05,.05,.58,d(e.karpet,.95),g,.33+p*.34,b,a);T.rotation.y=-x*.55,U(.03,.03,.85,d("#3a3f48",.5),g-.78,.65+p*.34,b,a,6)}Ye([[-1.9,1.25,2.75],[-.6,2.4,1.9],[.7,3.6,1],[1.75,4.75,.55]],.05,d(e.aksen,.4,void 0,1,.5),a,24),_(3.4,.2,1.6,d("#e8dfc8",.7),4.15,4.05,-3,t);let s=za(5.2,3.6,e.karpet);s.position.set(-1.1,0,.7),t.add(s);let r=_s(e.sofa,3.1);r.position.set(-1.1,0,-.75),t.add(r),[-3.35,1.15].forEach(p=>{let h=_s(e.sofa,1.25);h.position.set(p,0,.75),h.rotation.y=p<-1?Math.PI/2:-Math.PI/2,t.add(h)}),_(1.7,.12,.95,d("#f4f0e8",.25,void 0,1,.2),-1.1,.5,.75,t),_(1.45,.42,.7,d(e.aksen,.4,void 0,1,.5),-1.1,.24,.75,t),U(.09,.12,.34,d("#7ab0d8",.3),-1.5,.73,.75,t,12),J(.17,d("#e88bb0",.9),-1.5,1.02,.75,t,12),J(.13,d("#f2c8d8",.9),-1.32,.95,.85,t,10),_(.44,.06,.32,d("#5a4a6a",.8),-.62,.59,.8,t),_(1.9,1.7,.5,d("#e8dfc8",.7),-5.15,.85,-1.6,t),_(1.15,1,.54,d("#3a3230",.9),-5.15,.62,-1.58,t);let o=J(.34,d("#f2a85a",.6,"#e87a2a",2.2),-5.15,.45,-1.35,t,12);o.scale.set(1.25,.85,.6),_(2.15,.14,.66,d(e.aksen,.45,void 0,1,.4),-5.15,1.78,-1.6,t);let c=ph(1.7,1.25,"#7ab0d8");c.position.set(-5.15,2.85,-1.82),t.add(c);let u=new ne;u.position.set(1.9,0,2.15),u.rotation.y=-.5,t.add(u),_(1.5,.32,1.15,d("#22222a",.3,void 0,1,.4),0,.78,0,u),_(1.35,.07,.34,d("#f6f2e8",.5),0,.72,.68,u);let l=_(1.45,.06,1.05,d("#22222a",.3),-.1,1.28,-.25,u);l.rotation.z=.42,[[-.62,.45],[.62,.45],[.55,-.45]].forEach(([p,h])=>U(.05,.06,.66,d("#22222a",.4),p,.33,h,u,8));let m=yi(1.25);m.position.set(-5.2,0,1.6),t.add(m);let f=yi(1.05,"#8a9a7a");return f.position.set(5.3,0,1.9),t.add(f),An(t,p=>{o.scale.y=.85+Math.sin(p*7)*.1})}function O_(n=0){let e=sn(["#3a5a6a","#5a7a5a","#7a6a8a"],n),t=new ne;t.add(na(10.5,4.2,6.4,"#f4eee0","#e8e0cc","#ddd0b4")),_(7.6,.92,.78,d(e,.55),-.9,.46,-2.75,t),_(7.8,.09,.86,d("#f4f0e8",.3,void 0,1,.2),-.9,.97,-2.75,t),_(5.6,1.05,.5,d(e,.55),-1.9,3.05,-2.95,t);for(let a=0;a<5;a++)_(.05,.5,.04,d("#d8b040",.35,void 0,1,.6),-3.9+a*1.35,.55,-2.34,t);_(1.05,.06,.68,d("#22262e",.4),-2.6,1.04,-2.75,t),[-.26,.26].forEach(a=>[-.17,.17].forEach(s=>U(.13,.13,.03,d("#3a3f48",.5),-2.6+a,1.08,-2.75+s,t,16))),U(.19,.19,.2,d("#b8c0cc",.3,void 0,1,.7),-2.86,1.2,-2.92,t,16),_(.95,.75,.06,d("#2e3238",.35,void 0,1,.4),-2.6,.5,-2.34,t),_(1.25,2.25,.85,d("#c8ccd6",.3,void 0,1,.65),3.55,1.13,-2.7,t),_(.05,1.5,.05,d("#8a909c",.35,void 0,1,.7),3.32,1.25,-2.24,t),_(.05,1.5,.05,d("#8a909c",.35,void 0,1,.7),3.78,1.25,-2.24,t),_(.95,.16,.55,d("#9aa2ae",.35,void 0,1,.6),.35,.99,-2.75,t),Ye([[.35,1.02,-3.05],[.35,1.5,-3.05],[.35,1.58,-2.72]],.035,d("#b8c0cc",.3,void 0,1,.7),t,12),_(3.3,.95,1.25,d(e,.55),-.5,.48,.35,t),_(3.6,.1,1.5,d("#f4f0e8",.3,void 0,1,.2),-.5,1,.35,t),[-1.55,-.5,.55].forEach(a=>{U(.3,.3,.09,d("#a8713a",.6),a,.78,1.55,t,16),U(.04,.04,.74,d("#3a3f48",.5),a,.38,1.55,t,8);let s=gr("#e8c87a",.55);s.position.set(a,3.15,.35),t.add(s)}),U(.34,.22,.16,d("#7ab0d8",.4),-.5,1.13,.35,t,16),[["#e8a05a",-.62,.28],["#a8c86a",-.42,.42],["#e88bb0",-.52,.22]].forEach(([a,s,r])=>J(.11,d(a,.7),s,1.26,r,t,12));let i=Ha(2.2,1.1,.76,"#8a5f3a");return i.position.set(3.35,0,1.15),i.rotation.y=Math.PI/2,t.add(i),[-.7,0,.7].forEach(a=>[-1,1].forEach(s=>{let r=ys("#c8a87a");r.position.set(3.35+s*.85,0,1.15+a),r.rotation.y=s>0?-Math.PI/2:Math.PI/2,t.add(r)})),An(t)}function Ep(n=0){let e=sn([{dinding:"#eef0f4",seprei:"#b8cfe8",selimut:"#5a7aa8",sofa:"#8aa8c8"},{dinding:"#f6eee8",seprei:"#f0d8c8",selimut:"#b88a7a",sofa:"#c8a894"},{dinding:"#ecf2ea",seprei:"#c8e0c8",selimut:"#6a9a72",sofa:"#94b894"}],n),t=new ne;t.add(na(10.5,4.3,6.4,e.dinding,"#e2d4bc","#d4c2a2"));let i=za(4.6,3.4,e.selimut);i.position.set(-1.4,0,.2),t.add(i);let a=Mp(e.seprei,e.selimut,2.1);a.position.set(-1.4,0,-1.55),t.add(a),_(3.1,2.3,.12,d(e.sofa,.9),-1.4,1.65,-3.08,t),[-3.35,.55].forEach(p=>{let h=Ha(.62,.5,.58,"#8a5f3a");h.position.set(p,0,-2.55),t.add(h),U(.05,.07,.34,d("#c8a85a",.4,void 0,1,.5),p,.78,-2.55,t,10),Q(new mt(.21,.26,16,1,!0),d("#f6ecd8",.8,"#ffe9a8",.9),p,1.06,-2.55,t)});let s=L_("#7a5f48",2.2,2.6);s.position.set(3.9,0,-2.8),t.add(s);let r=Ha(1.5,.55,.76,"#f0e6d4");r.position.set(3.9,0,-.9),t.add(r);let o=U(.42,.42,.05,d("#cfe4f2",.12,"#9ac8e8",.5,.6),3.9,1.55,-1.12,t,24);o.rotation.x=Math.PI/2,o.scale.y=1,o.scale.x=.82;let c=ys(e.sofa);c.position.set(3.9,0,-.25),c.rotation.y=Math.PI,t.add(c);let u=_s(e.sofa,1.9);u.position.set(2.9,0,1.95),u.rotation.y=Math.PI+.35,t.add(u);let l=br(2,2.5,e.sofa);l.position.set(-4.35,2.5,-3.08),t.add(l);let m=gr("#e8c87a",.9);m.position.set(-.6,3.55,.4),t.add(m);let f=yi(1);return f.position.set(-4.7,0,1.8),t.add(f),An(t)}function B_(n=0){let e=sn(["#7ab0c8","#8ab89a","#b8a8c8"],n),t=new ne;t.add(na(9.5,4,6,"#eef4f6","#dfe9ec","#cddde2"));let i=new ne;i.position.set(-2.7,0,-1.2),i.rotation.y=.25,t.add(i),U(.85,.62,.72,d("#ffffff",.3),0,.44,0,i,24).scale.set(1.45,1,.82),U(.76,.76,.06,new Lt({color:"#8ad0e8",roughness:.1,emissive:"#3a8ab0",emissiveIntensity:.35}),0,.76,0,i,24).scale.set(1.45,1,.82),Ye([[1.35,.1,0],[1.35,1.15,0],[1,1.28,0]],.04,d("#b8c0cc",.3,void 0,1,.7),i,12),_(1.9,2.6,.06,new Lt({color:"#cfe8f2",transparent:!0,opacity:.35,roughness:.1}),3.55,1.3,-1.55,t),_(.06,2.6,1.7,new Lt({color:"#cfe8f2",transparent:!0,opacity:.35,roughness:.1}),2.62,1.3,-2.35,t),U(.04,.04,1.1,d("#b8c0cc",.3,void 0,1,.7),4.25,2.35,-2.85,t,8),U(.24,.24,.05,d("#b8c0cc",.3,void 0,1,.7),4.25,2.92,-2.85,t,18),_(1.9,.12,1.7,d("#dfe9ec",.6),3.55,.06,-2.35,t),_(2.9,.85,.72,d("#7a5f48",.55),-.2,.55,-2.72,t),_(3.05,.09,.8,d("#f4f0e8",.3),-.2,1.02,-2.72,t),[-.95,.55].forEach(c=>{U(.3,.22,.18,d("#ffffff",.3),c,1.13,-2.72,t,18),Ye([[c,1.06,-3],[c,1.42,-3],[c,1.48,-2.78]],.03,d("#b8c0cc",.3,void 0,1,.7),t,10);let u=U(.44,.44,.05,d("#cfe4f2",.12,"#9ac8e8",.5,.6),c,2.05,-3.05,t,24);u.rotation.x=Math.PI/2;let l=Q(new ct(.46,.03,8,28),d("#c8a85a",.4,void 0,1,.5),c,2.05,-3.02,t)}),U(.03,.03,1.1,d("#b8c0cc",.35,void 0,1,.7),-4.35,1.75,-2.2,t,8).rotation.z=Math.PI/2,_(.5,1.05,.07,d(e,.98),-4.6,1.22,-2.2,t),_(.5,.9,.07,d("#f4f0e8",.98),-4.05,1.3,-2.2,t);let r=yi(.95,"#e8e2d2");r.position.set(4.35,0,1.4),t.add(r);let o=za(2.6,1.5,e,"#ffffff");return o.position.set(-1.2,0,.9),t.add(o),An(t)}function zo(n=0){let e=sn([{dinding:"#eef2f6",meja:"#e8e2d2",kursi:"#2e4a6a",aksen:"#4a8ab8"},{dinding:"#f2f0e8",meja:"#d8c8a8",kursi:"#3a6a5a",aksen:"#57a86a"},{dinding:"#f0eef4",meja:"#e2dce8",kursi:"#5a4a7a",aksen:"#8a6ab8"}],n),t=new ne;t.add(na(12,4.4,7,e.dinding,"#d8dde2","#c8cfd6")),_(11.4,2.9,.1,_i("#bfe0f2"),0,2.55,-3.42,t);for(let l=0;l<9;l++)_(.09,2.9,.13,d("#8a909c",.45),-5.4+l*1.35,2.55,-3.4,t);let i=new ne;i.position.z=-7.5,t.add(i),[[-5,3.4],[-3.2,4.6],[-1.2,2.8],[.9,5.2],[3,3.6],[4.9,4.4]].forEach(([l,m],f)=>{let p=_(1.5,m,1.2,fn(yp("#9ab8cc","#cfe8f6","#7aa8c8",4,8),.6),l,m/2,-f*.4,i)});let a=new ne;a.position.set(-4.15,0,1.9),a.rotation.y=.5,t.add(a),_(2.5,1.08,.8,d(e.aksen,.5),0,.54,0,a),_(2.65,.09,.95,d("#f4f0e8",.35),0,1.12,0,a),_(1.7,.5,.05,d("#f4f0e8",.6),0,.62,.42,a);let s=U(.42,.42,.07,d(e.aksen,.4,e.aksen,.35),-4.9,3.15,-3.38,t,24);s.rotation.x=Math.PI/2,J(.18,d("#ffffff",.5),-4.9,3.15,-3.32,t,12).scale.z=.4;let r=["#4ab0f0","#57c8a8","#e8b45a","#b88ad8"];for(let l=0;l<2;l++)for(let m=0;m<3;m++){let f=-2.9+m*2.85,p=-1.55+l*2.15,h=Ha(2.3,.95,.76,e.meja);h.position.set(f,0,p),t.add(h),[-.58,.58].forEach((x,g)=>{_(.72,.46,.05,d("#22262e",.4),f+x,1.18,p-.22,t),_(.64,.38,.055,d(r[(l+m+g)%4],.25,r[(l+m+g)%4],.55),f+x,1.18,p-.21,t),_(.09,.3,.09,d("#3a3f48",.5),f+x,.92,p-.24,t),_(.52,.035,.2,d("#e8e8e8",.6),f+x,.81,p+.12,t);let b=S0(e.kursi);b.position.set(f+x,0,p+.78),b.rotation.y=Math.PI+(g?.18:-.14),t.add(b)}),U(.06,.05,.14,d("#e88a5a",.5),f+1,.86,p+.25,t,10)}let o=new ne;o.position.set(4.55,0,2.05),o.rotation.y=-.32,t.add(o),_(3.1,2.7,.06,new Lt({color:"#cfe8f2",transparent:!0,opacity:.32,roughness:.12}),0,1.35,-1.15,o),U(1.05,1.05,.09,d("#8a5f3a",.5),0,.76,0,o,24).scale.set(1.35,1,.8),U(.14,.2,.72,d("#5a4028",.55),0,.37,0,o,12);for(let l=0;l<6;l++){let m=l/6*Math.PI*2,f=S0(e.kursi);f.position.set(Math.sin(m)*1.55,0,Math.cos(m)*1.05),f.rotation.y=m+Math.PI,o.add(f)}_(1.7,1,.06,d("#22262e",.4),0,1.95,-1.45,o),_(1.56,.86,.065,d("#eaf4fc",.3,"#bfe0f2",.5),0,1.95,-1.44,o),[.35,.6,.45,.8].forEach((l,m)=>_(.2,l*.7,.02,d(r[m],.6),-.55+m*.36,1.62+l*.35,-1.4,o)),[[-5.5,-2.6],[5.6,-2.6],[-5.6,3]].forEach(([l,m])=>{let f=yi(1.05);f.position.set(l,0,m),t.add(f)}),_(.42,1.05,.42,d("#e8ecef",.5),5.65,.53,.4,t),U(.17,.19,.42,new Lt({color:"#8ac8e8",transparent:!0,opacity:.75,roughness:.2}),5.65,1.28,.4,t,14);let u=Vo(1.7,2.2,"#8a909c",n+4);return u.position.set(-5.55,0,-.6),u.rotation.y=Math.PI/2,t.add(u),[-3.5,0,3.5].forEach(l=>_(2,.07,.5,d("#ffffff",.4,"#fff2cc",1.1),l,4.32,-.4,t)),An(t)}var Sp=[{nama:"Studio Biru Laut",dinding:"#e6f0f8",aksen:"#3a7ab8",sofa:"#4a8ac8",seprei:"#b8d8f0",selimut:"#3a6a9a"},{nama:"Hangat Terakota",dinding:"#f8ece0",aksen:"#c87a52",sofa:"#d89a72",seprei:"#f0d8c0",selimut:"#b06a48"},{nama:"Hijau Segar",dinding:"#eaf4e6",aksen:"#4a9a5e",sofa:"#6ab87a",seprei:"#c8e8c8",selimut:"#4a8a58"},{nama:"Lavender Lembut",dinding:"#f0eaf8",aksen:"#8a6ab8",sofa:"#a88ad0",seprei:"#ddd0f2",selimut:"#7a5aa8"},{nama:"Kuning Mentega",dinding:"#faf3dc",aksen:"#d8a83a",sofa:"#e8c86a",seprei:"#f6e8b8",selimut:"#c89838"},{nama:"Pink Sakura",dinding:"#fbeaf0",aksen:"#d87a9a",sofa:"#e89ab8",seprei:"#f8d8e4",selimut:"#c86a8a"}];function Tp(n=0,e=3.6,t=4.6,i=3.1){let a=sn(Sp,n),s=new ne,r=Q(new ut(e,t),fn(mr("#e2d4b8","#d4c2a2"),.9),0,0,-t/2,s,!1);r.rotation.x=-Math.PI/2,_(e,i,.18,d(a.dinding,.92),0,i/2,-t,s),[-1,1].forEach(b=>_(.16,i,t,d(a.dinding,.92),b*e/2,i/2,-t/2,s)),_(e,.14,t,d("#faf6ec",.9),0,i,-t/2,s);let o=br(1.5,1.7,a.aksen);o.position.set(-e/4,1.95,-t+.12),s.add(o);let c=ph(.95,.72,a.aksen);c.position.set(e/4+.25,2.05,-t+.12),s.add(c);let u=Mp(a.seprei,a.selimut,1.35);u.position.set(-e/2+.85,0,-t+1.25),s.add(u);let l=_s(a.sofa,1.65);l.position.set(e/2-.62,0,-2.5),l.rotation.y=-Math.PI/2,s.add(l);let m=za(1.9,2.4,a.aksen);m.position.set(.25,0,-2.7),s.add(m),_(1.5,.88,.62,d(a.aksen,.6),e/2-.85,.44,-t+.42,s),_(1.56,.07,.68,d("#f4f0e8",.4),e/2-.85,.92,-t+.42,s),U(.16,.16,.05,d("#22262e",.5),e/2-1.15,.98,-t+.42,s,14),_(.62,1.35,.6,d("#e8ecef",.4),e/2-.42,.68,-t+1.25,s);let f=Ha(1.25,.6,.74,"#a87a52");f.position.set(-e/2+.72,0,-1.15),f.rotation.y=Math.PI/2,s.add(f),_(.55,.36,.04,d("#22262e",.4),-e/2+.55,1.05,-1.15,s).rotation.y=Math.PI/2,_(.49,.3,.045,d(a.aksen,.3,a.aksen,.5),-e/2+.56,1.05,-1.15,s).rotation.y=Math.PI/2;let p=S0(a.aksen);p.position.set(-e/2+1.25,0,-1.15),p.rotation.y=-Math.PI/2,s.add(p),_(1.25,.72,.06,d("#22262e",.4),e/2-.12,1.85,-2.5,s).rotation.y=-Math.PI/2,_(1.14,.62,.065,d("#7ab8e8",.3,"#4a8ac8",.6),e/2-.13,1.85,-2.5,s).rotation.y=-Math.PI/2;let h=Vo(1,1.7,"#8a6a48",n+1);h.position.set(-e/2+.32,0,-3.1),h.rotation.y=Math.PI/2,s.add(h);let x=yi(.8);x.position.set(e/2-.45,0,-.55),s.add(x);let g=gr("#e8c87a",.6);return g.position.set(0,i-.62,-2.3),s.add(g),An(s)}function xh(n={}){let r=["#3a7ab8","#c87a52","#4a9a5e","#8a6ab8","#d8a83a","#d87a9a"],o=new ne,c=Q(new ut(14.4+3,4.6),fn(mr("#ddd2ba","#cfc0a2"),.92),0,0,2.3,o,!1);c.rotation.x=-Math.PI/2;let u=za(14.4-1,1.7,sn(["#5a6a8a","#7a5a6a","#4a7a6a"],n.gaya??0));u.position.set(0,0,1.75),o.add(u),_(14.4+3,.16,2.6,d("#faf6ec",.9),0,3.2+.55,1,o);for(let x=0;x<4;x++){let g=-7.2+3.6*(x+.5);J(.16,d("#fff2cc",.3,"#ffe9a8",1.7),g,3.2+.32,1.5,o,12),U(.025,.025,.24,d("#8a7a4a",.5),g,3.2+.5,1.5,o,6)}let l=[],m=[],f=1.08,p=2.32;for(let x=0;x<4;x++){let g=-7.2+3.6*(x+.5);m.push(g);let b=(n.gaya??0)+x,y=Tp(b,3.6-.12,4.6,3.2);y.root.position.set(g,0,-.11),o.add(y.root);let T=(3.6-f)/2;_(T,3.2,.22,d("#f2ead8",.92),g-f/2-T/2,3.2/2,0,o),_(T,3.2,.22,d("#f2ead8",.92),g+f/2+T/2,3.2/2,0,o),_(f,3.2-p,.22,d("#f2ead8",.92),g,p+(3.2-p)/2,0,o),_(3.6-.1,.22,.06,d(sn(r,b),.7),g,3.2-.28,.13,o);let v=U(.17,.17,.05,d(sn(r,b),.5),g+f/2+.42,2,.14,o,18);v.rotation.x=Math.PI/2,J(.07,d("#ffffff",.5),g+f/2+.42,2,.18,o,10).scale.z=.45;let S=za(1.25,.62,sn(r,b),"#f4ecd8");S.position.set(g,0,.55),o.add(S);let E=I_(f,p,"#fbf7ec",.22);E.position.set(g,0,0),o.add(E);let M=E0(f-.04,p-.03,sn(r,b));if(M.pivot.position.set(g-f/2+.02,.015,0),o.add(M.pivot),l.push(M),x<3){let w=yi(.85);w.position.set(g+3.6/2,0,.62),o.add(w)}}let h=br(1.7,2.2,"#7ab0d8");return h.position.set(-14.4/2-1.45,2,.9),h.rotation.y=Math.PI/2,o.add(h),_(.22,3.2+.6,4.6,d("#f2ead8",.92),-14.4/2-1.55,(3.2+.6)/2,2.3,o),_(.22,3.2+.6,4.6,d("#f2ead8",.92),14.4/2+1.55,(3.2+.6)/2,2.3,o),n.skala&&o.scale.setScalar(n.skala),{...An(o,()=>{},l),kamarX:m,dindingZ:0}}function T0(n={}){let e=sn([{dinding:"#7aa8c8",kaca:"#cfe8f6",dalam:"#5a8ab0",aksen:"#3a6a96"},{dinding:"#8ab8a8",kaca:"#d8f2e4",dalam:"#5a9880",aksen:"#3a7a62"},{dinding:"#a8a8c8",kaca:"#e4e0f6",dalam:"#7a7ab0",aksen:"#5a5a96"}],n.gaya??0),t=new ne,i=Q(new ut(40,30),d("#69b45e",.95),0,-.03,3,t,!1);i.rotation.x=-Math.PI/2;let a=new ne;a.position.set(-1.5,0,-6),t.add(a);let s=17,r=_(10.5,s,7.5,fn(yp(n.warna??e.dinding,e.kaca,e.dalam,9,14),.35),0,s/2+1.6,0,a);for(let m=0;m<7;m++)_(.22,s,.3,d("#eef2f4",.5),-4.8+m*1.6,s/2+1.6,3.82,a);_(11.1,.5,8.1,d(e.aksen,.55),0,s+1.85,0,a),_(4.2,1.1,3.4,d(e.aksen,.6),0,s+2.6,0,a),U(.05,.05,2.6,d("#8a909c",.4,void 0,1,.6),1.6,s+4.2,0,a,6),J(.13,d("#e88a7a",.4,"#d86a5a",1.2),1.6,s+5.55,0,a,10),_(13.5,3.4,9,d("#eef2f4",.7),-1.5,1.7,-5.2,t),_(12.6,2.7,.16,_i("#bfe2f6"),-1.5,1.62,-.62,t);for(let m=0;m<8;m++)_(.14,2.7,.2,d("#8a909c",.45),-7.2+m*1.62,1.62,-.6,t);_(7.5,.28,2.6,d(e.aksen,.5),-1.5,3.35,.55,t),[-4.9,1.9].forEach(m=>U(.17,.19,3.2,d("#dfe6ea",.45),m,1.6,1.65,t,12));let o=new ne;o.position.set(-1.5,0,-.55),t.add(o),U(1.05,1.05,.16,d(e.aksen,.5),0,2.62,0,o,24);let c=new ne;o.add(c);for(let m=0;m<3;m++){let f=m/3*Math.PI*2,p=_(.95,2.45,.05,new Lt({color:"#cfe8f2",transparent:!0,opacity:.55,roughness:.15}),Math.sin(f)*.48,1.28,Math.cos(f)*.48,c);p.rotation.y=f}U(.07,.07,2.55,d("#8a909c",.4,void 0,1,.6),0,1.28,0,c,10);for(let m=0;m<3;m++)_(6.4-m*.8,.16,.6,d("#d8dee2",.8),-1.5,.08+m*.15,1.35-m*.5,t);let u=Q(new ut(15,7),fn(mr("#ddd6c4","#cfc4ac"),.95),-1.5,.01,4.6,t,!1);u.rotation.x=-Math.PI/2,U(1.5,1.65,.55,d("#d8dee2",.7),-6.8,.28,5.2,t,22),U(1.32,1.32,.08,new Lt({color:"#6ac2e2",roughness:.12,emissive:"#2a7aa2",emissiveIntensity:.4}),-6.8,.56,5.2,t,22),U(.16,.24,.9,d("#d8dee2",.7),-6.8,.95,5.2,t,12),J(.3,d("#bfe8f8",.2,"#8ad0f0",.8),-6.8,1.62,5.2,t,12).scale.y=1.35,[[-8.6,1.2],[5.6,1.2],[-8.6,7.6],[5.6,7.6]].forEach(([m,f],p)=>{let h=xi(1.2,p+8);h.position.set(m,0,f),t.add(h)});let l=fh(11,2,(n.gaya??0)+5);return l.position.set(11.8,0,3.4),l.rotation.y=Math.PI/2,t.add(l),n.skala&&t.scale.setScalar(n.skala),An(t,m=>{c.rotation.y=m*.55})}function _h(n={}){let e=sn([{dinding:"#e2e6ea",atap:"#5a7a96",aksen:"#3a7ab8",tangki:"#c8d2da"},{dinding:"#eae4d8",atap:"#7a8a6a",aksen:"#57a86a",tangki:"#d8d2c4"},{dinding:"#e4e8f0",atap:"#6a6a96",aksen:"#7a6ab8",tangki:"#ccd2e2"}],n.gaya??0),t=new ne,i=Q(new ut(42,30),d("#b8c4a8",.97),0,-.03,2,t,!1);i.rotation.x=-Math.PI/2;let a=Q(new ut(30,17),fn(mr("#c9cdd2","#bcc1c8",6),.95),0,.01,.5,t,!1);a.rotation.x=-Math.PI/2;let s=new ne;s.position.set(-3.4,0,-5.2),t.add(s),_(15,4.6,7,d(n.warna??e.dinding,.8),0,2.3,0,s);for(let y=0;y<4;y++){let T=_(3.9,.16,7.4,d(e.atap,.7),-5.7+y*3.8,5.35,0,s);T.rotation.z=.34,_(.14,1.25,7,_i("#bfe2f6"),-3.95+y*3.8,5.15,0,s)}_(15.3,.35,7.3,d(e.aksen,.6),0,4.72,0,s),[-4.6,.2].forEach(y=>{_(3.3,3.5,.16,d("#9aa6b2",.55,void 0,1,.4),y,1.75,3.55,s);for(let T=0;T<6;T++)_(3.3,.07,.05,d("#7c8894",.55),y,.45+T*.55,3.65,s);_(3.6,.32,.3,d(e.aksen,.6),y,3.72,3.6,s)});for(let y=0;y<5;y++)_(1.7,1.15,.12,d("#ffffff",.6),-6.2+y*3.1,3.85,3.53,s),_(1.5,.95,.14,_i("#a8d4ec"),-6.2+y*3.1,3.85,3.54,s);let r=new ne;r.position.set(6.4,0,-7.6),t.add(r),U(.85,1.25,12.5,d("#d8c8b8",.85),0,6.25,0,r,20),U(.92,.92,.7,d(e.aksen,.6),0,12.15,0,r,20),U(.88,.98,.55,d("#f4f0e8",.7),0,10.9,0,r,20),U(1.55,1.75,.8,d("#b8bcc2",.85),0,.4,0,r,20);let o=[];for(let y=0;y<16;y++){let T=new Lt({color:"#f2f4f6",transparent:!0,opacity:.32,roughness:1}),v=Q(new nn(.55,12,10),T,0,13,0,r,!1);o.push(v)}[9.8,12.3].forEach((y,T)=>{U(1.25,1.25,5.6,d(e.tangki,.4,void 0,1,.45),y,3.1,-6.4,t,22),Q(new mt(1.38,1,22),d(e.aksen,.55),y,6.4,-6.4,t),[-.85,.85].forEach(v=>[-.85,.85].forEach(S=>U(.09,.09,.75,d("#6a727c",.6),y+v,.38,-6.4+S,t,8))),Ye([[y,4.9,-6.4],[y-1.6,5.3,-5.6],[4.6,5.1,-5.2]],.17,d("#9aa6b2",.4,void 0,1,.55),t,16)}),Ye([[6.4,2.2,-7.6],[6.4,1.1,-4.6],[4.2,1.1,-3.4]],.24,d("#8a96a2",.45,void 0,1,.5),t,16);let c=new ne;c.position.set(1.8,0,.4),c.rotation.y=-.22,t.add(c);let u=_(6.4,.16,.95,d("#3a3f48",.8),0,1.55,0,c);u.rotation.z=-.3,[-.52,.52].forEach(y=>{let T=_(6.4,.22,.07,d(e.aksen,.55),0,1.72,y,c);T.rotation.z=-.3}),[[-2.7,2.35],[0,1.55],[2.7,.75]].forEach(([y,T])=>{[-.42,.42].forEach(v=>U(.06,.06,T,d("#6a727c",.55),y,T/2,v,c,8))});let l=[];for(let y=0;y<4;y++){let T=_(.62,.52,.62,d("#c8a06a",.9),0,0,0,c);l.push(T)}let m=new ne;m.position.set(6.9,0,1.9),m.rotation.y=-.22,t.add(m),_(4.6,2.3,2,d("#f4f6f8",.55),-.7,1.75,0,m),_(4.65,.4,2.05,d(e.aksen,.55),-.7,2.75,0,m),_(1.5,1.55,1.95,d(e.aksen,.45),2.35,1.18,0,m),_(.08,.72,1.7,_i("#9fd0ea"),3.12,1.55,0,m),[[-2.2,.95],[-2.2,-.95],[2.3,.95],[2.3,-.95]].forEach(([y,T])=>{let v=U(.46,.46,.3,d("#22262e",.85),y,.46,T,m,18);v.rotation.x=Math.PI/2;let S=U(.22,.22,.32,d("#c8ccd6",.35,void 0,1,.6),y,.46,T,m,12);S.rotation.x=Math.PI/2});let f=new ne;f.position.set(-7.6,0,1.6),f.rotation.y=.65,t.add(f),_(1.9,.85,1.05,d("#e8b45a",.55),0,.72,0,f),_(1.15,.12,1,d("#3a3f48",.6),-.25,2.05,0,f),[[-.75,.44],[-.75,-.44],[.28,.44],[.28,-.44]].forEach(([y,T])=>U(.045,.045,1,d("#3a3f48",.6),y,1.55,T,f,8)),[-.44,.44].forEach(y=>_(.09,2.3,.09,d("#3a3f48",.6),1.05,1.15,y,f)),_(.09,.09,.95,d("#3a3f48",.6),1.05,2.28,0,f),[-.3,.3].forEach(y=>_(1.15,.06,.16,d("#8a909c",.4,void 0,1,.6),1.62,.32,y,f)),_(.95,.85,.95,d("#c8a06a",.9),1.62,.82,0,f),[[-.62,.55],[-.62,-.55],[.68,.55],[.68,-.55]].forEach(([y,T])=>{let v=U(.34,.34,.24,d("#22262e",.85),y,.34,T,f,16);v.rotation.x=Math.PI/2}),[[-10.6,-.6],[-10.6,.65],[-9.4,.05]].forEach(([y,T],v)=>{_(1.15,.14,1.15,d("#a87a52",.9),y,.08,T,t),_(1,.8,1,d("#c8a06a",.9),y,.56,T,t),v===2&&_(.85,.7,.85,d("#b8905c",.9),y,1.32,T,t)}),[[11.8,-1.6],[12.7,-1.2],[12.25,-.5]].forEach(([y,T],v)=>U(.36,.36,.95,d(sn(["#4a8ab8","#57a86a","#8a9ab0"],v),.55),y,.48,T,t,16));let p=(y,T,v,S)=>{let E=new ne;E.position.set(y,0,T),E.rotation.y=S,t.add(E);for(let M=-v/2;M<=v/2;M+=.62)U(.028,.028,1.7,d("#5a6a62",.55),M,.85,0,E,6);_(v,.07,.07,d("#5a6a62",.55),0,1.68,0,E),_(v,.07,.07,d("#5a6a62",.55),0,.5,0,E)};p(-9.2,8.6,13.5,0),p(9.6,8.6,12.5,0),p(-16,.5,16.5,Math.PI/2),p(16,.5,16.5,Math.PI/2);let h=new ne;h.position.set(2.15,0,7.7),t.add(h),_(1.7,2.5,1.7,d("#f2ead8",.85),0,1.25,0,h),_(1.35,.95,.1,_i("#a8d4ec"),0,1.72,.87,h),_(.1,.95,1.1,_i("#a8d4ec"),-.87,1.72,0,h);let x=Q(new mt(1.75,.85,4),d(e.aksen,.7),0,2.95,0,h);x.rotation.y=Math.PI/4,_(.72,1.85,.09,d("#5a4028",.6),.45,.93,.87,h);let g=new ne;g.position.set(-1.9,0,8.6),t.add(g),_(.42,1.05,.42,d(e.aksen,.6),0,.53,0,g);let b=new ne;b.position.set(0,1,0),b.rotation.z=1.15,g.add(b);for(let y=0;y<5;y++)_(.72,.13,.13,d(y%2?"#f4f0e8":"#d88a6a",.6),.4+y*.72,0,0,b);return n.skala&&t.scale.setScalar(n.skala),An(t,y=>{o.forEach((T,v)=>{let S=(y*.14+v/o.length)%1;T.position.set(Math.sin(S*5+v)*.35+S*2.4,12.9+S*4.6,Math.cos(S*4+v)*.25);let E=.55+S*1.7;T.scale.setScalar(E),T.material.opacity=.34*(1-S)+.04}),l.forEach((T,v)=>{let E=-2.9+(y*.11+v/l.length)%1*5.8;T.position.set(E,1.55-Math.tan(.3)*E+.36,0),T.rotation.z=-.3})})}function yh(n={}){let e=sn([{dinding:"#f4ecd8",aksen:"#8a6a48",kaca:"#a8d4ec",atap:"#6a5a4a"},{dinding:"#eef2f4",aksen:"#4a6a8a",kaca:"#bfe2f6",atap:"#4e5a68"},{dinding:"#f6ecdd",aksen:"#9a7a6a",kaca:"#c8e2f0",atap:"#7a6258"}],n.gaya??0),t=new ne,i=Q(new ut(46,34),d("#69b45e",.95),0,-.03,4,t,!1);i.rotation.x=-Math.PI/2;let a=new ne;a.position.z=-7.5,t.add(a),_(17,13.5,7,d(n.warna??e.dinding,.85),0,6.75,0,a),_(17.5,.45,7.5,d(e.aksen,.6),0,13.7,0,a);let s=Q(new mt(11.5,2.6,4),d(e.atap,.85),0,15.2,0,a);s.rotation.y=Math.PI/4,s.scale.set(1.08,1,.5),_(5.5,9,6.4,d(n.warna??e.dinding,.85),-11.2,4.5,.3,a),_(5.5,9,6.4,d(n.warna??e.dinding,.85),11.2,4.5,.3,a),[-11.2,11.2].forEach(x=>{let g=Q(new mt(4.6,1.9,4),d(e.atap,.85),x,9.95,.3,a);g.rotation.y=Math.PI/4,g.scale.set(1,1,.85)});for(let x=0;x<4;x++){let g=4.6+x*2.55;_(17.2,.22,7.2,d(e.aksen,.65),0,g-1.28,0,a);for(let b=0;b<7;b++){let y=-7.2+b*2.4;_(1.55,1.95,.14,d("#fbf7ec",.6),y,g,3.53,a),_(1.35,1.78,.16,new Lt({color:(b+x)%3?e.kaca:"#ffe2b0",roughness:.18,emissive:(b+x)%3?"#3a6a8a":"#e8a85a",emissiveIntensity:.4}),y,g,3.55,a),_(1.8,.12,.75,d("#e8dfc8",.75),y,g-1.05,3.85,a);for(let T=0;T<5;T++)U(.022,.022,.62,d("#3a3f48",.55),y-.8+T*.4,g-.68,4.18,a,6);_(1.8,.06,.07,d("#3a3f48",.55),y,g-.35,4.18,a)}[-11.2,11.2].forEach(b=>[-1.3,1.3].forEach(y=>{x>2||(_(1.35,1.8,.14,d("#fbf7ec",.6),b+y,g,3.53,a),_(1.16,1.64,.16,_i(e.kaca),b+y,g,3.55,a))}))}_(11,3.1,.18,_i("#cfe8f6"),0,1.62,3.55,a);for(let x=0;x<7;x++)_(.15,3.1,.22,d(e.aksen,.55),-5.4+x*1.8,1.62,3.56,a);_(9.5,.42,4.6,d(e.aksen,.55),0,3.85,5.6,a),_(9.9,.22,5,d("#fbf7ec",.6),0,4.16,5.6,a),[-4.2,-1.4,1.4,4.2].forEach(x=>{U(.3,.34,3.7,d("#fbf7ec",.55),x,1.85,7.5,a,16),_(.85,.3,.85,d(e.aksen,.6),x,3.72,7.5,a)});let r=Q(new ut(3.2,6.5),d("#a85a62",.97),0,.03,6.4,a,!1);r.rotation.x=-Math.PI/2;let o=E0(1.15,2.7,"#5a3d28");o.pivot.position.set(-.58,.05,3.68),a.add(o.pivot);let c=new ne;c.position.set(0,0,5.6),t.add(c);let u=Q(new Qa(5.6,36),d("#5c6068",.95),0,.01,0,c,!1);u.rotation.x=-Math.PI/2,U(2.1,2.3,.6,d("#e8dfc8",.75),0,.3,0,c,26),U(1.88,1.88,.09,new Lt({color:"#5ab8dc",roughness:.12,emissive:"#2a7aa2",emissiveIntensity:.45}),0,.62,0,c,26),U(.28,.42,1.15,d("#e8dfc8",.75),0,1.1,0,c,14),U(.85,.65,.24,d("#e8dfc8",.75),0,1.78,0,c,20),J(.42,d("#bfe8f8",.2,"#8ad0f0",.9),0,2.35,0,c,14).scale.y=1.5,[-7.6,7.6].forEach((x,g)=>{U(.06,.08,6.4,d("#c8ccd6",.4,void 0,1,.6),x,3.2,1.2,t,10);let b=_(1.5,.85,.04,d(sn(["#4a8ac8","#57a86a","#c8a85a"],(n.gaya??0)+g),.9),x+.78,5.85,1.2,t);b.rotation.y=.18});let l=fh(13,2,(n.gaya??0)+9);l.position.set(-12.6,0,7.5),t.add(l);let m=fh(13,2,(n.gaya??0)+13);m.position.set(12.6,0,10.5),t.add(m);let f=new ne;f.position.set(13.2,0,-1.5),t.add(f),_(8.6,.45,6.4,d("#e8dfc8",.9),0,.23,0,f);let p=Q(new ut(7.6,5.4),new Lt({color:"#45b5dc",roughness:.1,metalness:.25,emissive:"#1a6a8a",emissiveIntensity:.45}),0,.48,0,f,!1);p.rotation.x=-Math.PI/2,[-2.8,0,2.8].forEach(x=>{U(.045,.045,2,d("#f4ecd8",.6),x,1,3.9,f,8),Q(new mt(1.3,.55,12),d("#f2e8d8",.9),x,2.15,3.9,f),_(.66,.16,1.75,d("#f4ecd8",.85),x,.4,3.9,f)});let h=(x,g,b=1)=>{let y=new ne;y.position.set(x,0,g),y.scale.setScalar(b),t.add(y);let T=U(.13,.2,3.6,d("#8a6a4a",.9),0,1.8,0,y,10);T.rotation.z=.07;for(let v=0;v<8;v++){let S=v/8*Math.PI*2;Ye([[.25,3.65,0],[.25+Math.sin(S)*1.15,4.25,Math.cos(S)*1.15],[.25+Math.sin(S)*2,3.55,Math.cos(S)*2]],.07,d("#4e9a4e",.95),y,10)}J(.17,d("#7a5a34",.9),.12,3.5,.14,y,10),J(.15,d("#7a5a34",.9),.38,3.46,-.1,y,10)};return h(-8.8,3.2,1.15),h(8.8,3.2,1.05),h(-9.4,-2.5,.95),h(18.6,3.4,1.1),h(-18.6,12,1),[[-6.2,10.8],[6.2,10.8]].forEach(([x,g],b)=>{let y=xi(1.25,b+14);y.position.set(x,0,g),t.add(y)}),n.skala&&t.scale.setScalar(n.skala),An(t,()=>{},[o])}function H_(n=0){let e=sn([{dinding:"#f4ecd8",sofa:"#7a5a7a",karpet:"#8a4a52",aksen:"#c8a85a"},{dinding:"#eef2f4",sofa:"#4a6a8a",karpet:"#4a5a7a",aksen:"#b8c0cc"},{dinding:"#f6ecdd",sofa:"#6a8a6a",karpet:"#6a5a48",aksen:"#d8b878"}],n),t=new ne;t.add(na(13,6.2,8,e.dinding,"#e8dcc2","#dcc9a8")),[-5.2,5.2].forEach(m=>{U(.36,.4,6.2,d("#fbf7ec",.55),m,3.1,-1.4,t,18),_(1,.32,1,d(e.aksen,.5,void 0,1,.4),m,5.95,-1.4,t),_(1,.3,1,d(e.aksen,.5,void 0,1,.4),m,.15,-1.4,t)});let i=gr("#e8c87a",2.1);i.position.set(0,5.35,-.5),t.add(i),_(5.6,1.18,.95,d("#6a4a34",.5),0,.59,-2.9,t),_(5.85,.1,1.1,d("#f4f0e8",.3,void 0,1,.2),0,1.23,-2.9,t),_(4.4,.62,.06,d(e.aksen,.45,void 0,1,.45),0,.66,-2.4,t),_(6.4,3.1,.14,d(e.sofa,.85),0,3.35,-3.85,t),[-1.9,0,1.9].forEach((m,f)=>{let p=U(.4,.4,.08,d("#ffffff",.5),m,3.6,-3.76,t,22);p.rotation.x=Math.PI/2;let h=_(.045,.28,.02,d("#2e3238"),m,3.72,-3.7,t);h.rotation.z=-.7-f*.9});let a=U(.55,.55,.09,d(e.aksen,.35,e.aksen,.5,.5),0,5.15,-3.82,t,26);a.rotation.x=Math.PI/2;let s=za(6.4,3.8,e.karpet);s.position.set(0,0,1.15),t.add(s);let r=_s(e.sofa,3.4);r.position.set(-2.9,0,1.15),r.rotation.y=Math.PI/2,t.add(r);let o=_s(e.sofa,3.4);o.position.set(2.9,0,1.15),o.rotation.y=-Math.PI/2,t.add(o),U(.85,.85,.09,d("#f4f0e8",.3,void 0,1,.2),0,.55,1.15,t,24),U(.14,.2,.52,d(e.aksen,.45,void 0,1,.45),0,.27,1.15,t,12),U(.11,.14,.4,d("#7ab0d8",.3),0,.8,1.15,t,12),J(.24,d("#e88bb0",.9),0,1.16,1.15,t,14),J(.18,d("#f2c8d8",.9),.2,1.05,1.28,t,12),J(.16,d("#b8d88a",.9),-.2,1.06,1.02,t,12);for(let m=0;m<9;m++)_(1.9,.17,.58,d("#e8dfc8",.65),-5.35,.24+m*.36,2.6-m*.56,t);Ye([[-4.35,1.2,2.9],[-4.35,2.5,.6],[-4.35,3.8,-1.7]],.05,d(e.aksen,.4,void 0,1,.5),t,16);let c=new ne;c.position.set(4.9,0,2.5),c.rotation.y=-.4,t.add(c),_(1.15,.09,.7,d("#a85a52",.85),0,.32,0,c),[-.52,.52].forEach(m=>[-.3,.3].forEach(f=>{U(.035,.035,1.65,d("#c8a85a",.35,void 0,1,.65),m,1.15,f,c,8),J(.09,d("#3a3f48",.6),m,.09,f,c,10)})),_(1.15,.07,.7,d("#c8a85a",.4,void 0,1,.6),0,1.98,0,c),_(.72,.95,.34,d("#4a6a8a",.7),-.12,.86,0,c),_(.6,.42,.3,d("#c87a52",.7),.18,1.55,.05,c);let u=yi(1.3);u.position.set(-5.6,0,-3.1),t.add(u);let l=yi(1.3,"#8a9a7a");return l.position.set(5.6,0,-3.1),t.add(l),An(t)}function G_(n=0){let e=Ep(n),t=e.root;return U(.34,.34,.04,d("#c8ccd6",.35,void 0,1,.6),-1.9,.82,-.75,t,18),U(.09,.07,.12,d("#ffffff",.4),-2.02,.9,-.82,t,12),U(.13,.1,.07,d("#e8b45a",.7),-1.74,.88,-.66,t,12),J(.2,d("#ffffff",.95),-.85,.82,-.7,t,14).scale.set(1.25,.75,.9),Ye([[-.68,.9,-.7],[-.6,1.18,-.7],[-.72,1.3,-.7]],.055,d("#ffffff",.95),t,10),_(.85,1.05,.62,d("#6a4a34",.55),5.05,.53,-.9,t),_(.68,.62,.05,d("#2e3238",.4),5.05,.52,-.57,t),An(t,e.update)}function z_(n=0){let e=sn(["#8a5a6a","#4a6a8a","#6a8a5a"],n),t=new ne;t.add(na(12,4.6,7.5,"#f6efe2","#e2d4bc","#d4c2a2")),[-3.6,0,3.6].forEach(r=>{let o=br(2.1,2.7,e);o.position.set(r,2.55,-3.62),t.add(o);let c=gr("#e8c87a",.8);c.position.set(r,3.95,.4),t.add(c)}),_(7.6,.98,.85,d("#6a4a34",.55),0,.49,-2.85,t),_(7.85,.09,.98,d("#f4f0e8",.35),0,1.02,-2.85,t);for(let r=0;r<6;r++){let o=-3.1+r*1.24;U(.34,.34,.16,d("#c8ccd6",.3,void 0,1,.65),o,1.15,-2.85,t,18),J(.3,d("#dfe6ea",.25,void 0,1,.7),o,1.24,-2.85,t,16).scale.y=.62,J(.05,d("#8a909c",.4),o,1.47,-2.85,t,8)}[[-4.1,-.4],[-1.4,.15],[1.4,-.4],[4.1,.15],[-2.7,2.35],[0,2.6],[2.7,2.35]].forEach(([r,o],c)=>{U(.78,.62,.78,d("#fbf7ec",.95),r,.39,o,t,22),U(.82,.82,.06,d("#ffffff",.9),r,.8,o,t,22);for(let u=0;u<4;u++){let l=u*Math.PI/2+c*.35,m=ys(e);m.position.set(r+Math.sin(l)*1.18,0,o+Math.cos(l)*1.18),m.rotation.y=l+Math.PI,t.add(m),U(.15,.11,.04,d("#ffffff",.4),r+Math.sin(l)*.52,.85,o+Math.cos(l)*.52,t,14)}U(.035,.045,.22,d("#f6ecd8",.7),r,.94,o,t,8),J(.045,d("#ffdf9a",.4,"#e8a85a",2),r,1.1,o,t,8).scale.y=1.6,J(.13,d("#e88bb0",.9),r+.3,.92,o+.18,t,10)});let a=yi(1.15);a.position.set(-5.5,0,2.9),t.add(a);let s=yi(1.15,"#8a9a7a");return s.position.set(5.5,0,2.9),t.add(s),An(t)}var _p=[{id:"sekolah-sma",nama:"Sekolah SMA",deskripsi:"Gedung 2 lantai krem-biru, genteng cokelat, tiang bendera, gerbang pilar, kantin + perpustakaan kanan, parkir motor kiri (makeSekolahSMA).",variasi:["Krem-Biru patokan","Interior kelas hijau","Interior kelas terakota"],buat:n=>mh(n),interior:[{nama:"Ruang Kelas",buat:n=>D_(n)},{nama:"Perpustakaan",buat:n=>N_(n)},{nama:"Kantin Sekolah",buat:n=>U_(n)}]},{id:"rumah-mewah",nama:"Rumah Mewah",deskripsi:"Portico 4 pilar, balkon, garasi, kolam renang, taman, pagar + gerbang, pintu utama bisa dibuka; interior megah tangga melengkung + chandelier, dapur, kamar, kamar mandi.",variasi:["Krem-Cokelat Klasik","Putih-Abu Modern","Krem-Terakota Hangat"],buat:n=>gh(n),interior:[{nama:"Ruang Tamu Megah",buat:n=>bh(n)},{nama:"Dapur Mewah",buat:n=>O_(n)},{nama:"Kamar Tidur Mewah",buat:n=>Ep(n)},{nama:"Kamar Mandi Mewah",buat:n=>B_(n)}]},{id:"gedung-kantor-interior",nama:"Gedung + Interior Kantor",deskripsi:"Meja kerja berkomputer, kursi kantor, ruang rapat kaca, resepsionis, pemandangan kota dari jendela.",variasi:["Biru Korporat","Hijau Segar","Ungu Kreatif"],buat:n=>zo(n?.gaya??0),interior:[{nama:"Kantor Terbuka + Ruang Rapat",buat:n=>zo(n)}]},{id:"apartemen",nama:"Apartemen Kamar-Kamar",deskripsi:"Lorong 4 kamar, PINTU BERENGSEL bisa dibuka/tutup, karakter bisa masuk tanpa tembus, interior BERBEDA tiap kamar (biru laut, terakota, hijau, lavender; gaya 4-5 kuning mentega & pink sakura).",variasi:["Mulai Biru Laut","Mulai Terakota","Mulai Hijau Segar","Mulai Lavender"],buat:n=>xh(n),interior:Sp.map((n,e)=>({nama:`Kamar ${n.nama}`,buat:()=>Tp(e)}))},{id:"gedung-kantor-kaca",nama:"Gedung Kantor Bertingkat Kaca",deskripsi:"Menara kaca 5+ lantai, podium lobi kaca, pintu putar berputar, plaza air mancur, parkiran samping.",variasi:["Kaca Biru","Kaca Hijau","Kaca Ungu"],buat:n=>T0(n),interior:[{nama:"Interior Kantor",buat:n=>zo(n)}]},{id:"pabrik",nama:"Pabrik",deskripsi:"Gudang atap gergaji, cerobong asap tinggi berasap halus, tangki silo + pipa, conveyor kotak berjalan, truk, forklift, pagar + pos satpam + palang gerbang.",variasi:["Biru Industri","Hijau Industri","Ungu Industri"],buat:n=>_h(n),interior:[]},{id:"hotel-mewah",nama:"Hotel Mewah Parkiran Luas",deskripsi:"Hotel 5 lantai balkon, porte-cochere berpilar, bundaran air mancur, parkiran luas dua sisi mobil rapi, kolam renang + palem; lobi megah, kamar hotel, restoran.",variasi:["Krem-Emas Klasik","Putih-Biru Modern","Krem-Terakota"],buat:n=>yh(n),interior:[{nama:"Lobi Megah",buat:n=>H_(n)},{nama:"Kamar Hotel",buat:n=>G_(n)},{nama:"Restoran Hotel",buat:n=>z_(n)}]}];if(_p.length!==7)throw new Error(`Katalog bangunan harus 7, dapat ${_p.length}`);function wp(){let n=new Yn;n.background=new pt("#8ac8f2"),n.add(new oi("#dff0ff","#8a7a5e",1.5));let e=new Pn("#fff2dc",2.5);e.position.set(9,15,11),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:70}),n.add(e);let t=new Pn("#dcefff",.65);t.position.set(-7,6,12),n.add(t);let i=()=>ci("#3a8ad8","#8ac8f2","#e4f2fc","#ffffffcc",60,0,11),a=(f,p,h,x,g=0,b=1)=>{let{actor:y}=Ho(p);return y.root.position.set(h,0,x),y.root.rotation.y=g,y.root.scale.multiplyScalar(b),f.add(y.root),y},s=(f,p=[])=>(h,x)=>{f.forEach((g,b)=>Go(g,x,b*1.37,p.includes(b)))},r=[],o=0,c=f=>{r.push({...f,mulai:o}),o+=f.durasi,f.grup.visible=!1,n.add(f.grup)};{let f=new ne;f.add(i());let p=mh();f.add(p.root);let h=a(f,"Siswa SMA",-1.7,5.6,.25),x=a(f,"Siswi SMA",.15,6.1,-.15),g=a(f,"Guru",1.95,5.4,-.35);c({durasi:3,grup:f,bg:"#8ac8f2",fov:52,camDari:[-3.4,3.4,16.5],camKe:[2.6,2.9,14.2],lihatDari:[-.6,2.6,-4],lihatKe:[.4,2.4,-2],animasi:(b,y)=>{p.update(y),s([h,x,g],[1])(b,y)}})}{let f=new ne;f.add(i());let p=gh({gaya:0});f.add(p.root);let h=a(f,"Pengusaha",-1.5,6.4,.3),x=a(f,"Penyanyi",.55,6.9,-.2);c({durasi:2.5,grup:f,bg:"#8ac8f2",fov:52,camDari:[4.6,3.6,17.5],camKe:[1.2,3,14.6],lihatDari:[.6,3,-3],lihatKe:[0,2.7,-1],animasi:(g,b)=>{p.pintu[0]?.setOpen(vt(St((g-.35)/.9))*.92),s([h,x],[1])(g,b)}})}{let f=new ne,p=bh(0);f.add(p.root);let h=a(f,"Pengusaha",-2.5,2.35,.35),x=a(f,"Pelayan",.9,2.5,-.3);c({durasi:2.5,grup:f,bg:"#f2e6d2",fov:55,camDari:[-2.2,2.9,10.6],camKe:[.6,2.6,8.9],lihatDari:[-.8,2.2,-1],lihatKe:[-.2,2.1,-1],animasi:(g,b)=>{p.update(b),s([h,x])(g,b)}})}{let f=new ne,p=zo(0);f.add(p.root);let h=a(f,"Bankir",-2.1,2.9,.3),x=a(f,"Programmer",.35,3.25,-.1),g=a(f,"Kasir",2.65,2.85,-.4);c({durasi:2.5,grup:f,bg:"#e8eef4",fov:55,camDari:[3.1,3,10.8],camKe:[.4,2.7,9.2],lihatDari:[.6,1.9,-1],lihatKe:[.1,1.85,-1],animasi:s([h,x,g],[2])})}{let f=new ne,p=xh({gaya:0});f.add(p.root),p.pintu[0].setOpen(.5),p.pintu[3].setOpen(.34);let h=a(f,"Programmer",-1.5,1.75,Math.PI/2),x=p.kamarX[2];c({durasi:4.5,grup:f,bg:"#f2ead8",fov:54,camDari:[-1.7,2.75,9.4],camKe:[1.55,2.45,7.6],lihatDari:[-.4,1.55,-.6],lihatKe:[1.7,1.5,-1.1],animasi:(g,b)=>{let y=h;if(g<.35)y.root.position.set(-1.5,0,1.75),y.root.rotation.y=Math.PI/2,Go(y,b,.4,!1);else if(g<2.15){let T=vt(St((g-.35)/1.8)),v=Se(-1.5,x,T);y.root.position.set(v,0,1.75),y.root.rotation.y=Math.PI/2,hh(y,(v+1.5)/.52)}else if(g<2.75){let T=vt(St((g-2.15)/.6));y.root.position.set(x,0,Se(1.75,1.05,T)),y.root.rotation.y=Se(Math.PI/2,Math.PI,T),dh(y),Go(y,b,.4,!1),p.pintu[2].setOpen(vt(St((g-2.3)/.75)))}else if(g<3.95){p.pintu[2].setOpen(1);let T=vt(St((g-2.75)/1.2)),v=Se(1.05,-1.95,T);y.root.position.set(x,0,v),y.root.rotation.y=Math.PI,hh(y,(1.05-v)/.52+6.3)}else{let T=vt(St((g-3.95)/.45));y.root.position.set(x,0,-1.95),y.root.rotation.y=Se(Math.PI,Math.PI*2,T),dh(y),Go(y,b,.4,T>.6),p.pintu[2].setOpen(1-T*.72)}}})}{let f=new ne;f.add(i());let p=T0({gaya:0});f.add(p.root);let h=a(f,"Pengacara",-3.1,6.3,.3),x=a(f,"Arsitek",-1.15,6.8,-.15);c({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[5.4,4.2,19.5],camKe:[1.6,3.4,16.4],lihatDari:[-.6,4.6,-4],lihatKe:[-1.2,4,-3],animasi:(g,b)=>{p.update(b),s([h,x],[1])(g,b)}})}{let f=new ne;f.add(i());let p=_h({gaya:0});f.add(p.root);let h=a(f,"Insinyur",-2.9,5.9,.3),x=a(f,"Satpam",-.85,6.4,-.2);c({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[-5.6,4,19],camKe:[-1.4,3.4,16.2],lihatDari:[.4,3.6,-4],lihatKe:[.8,3.2,-3],animasi:(g,b)=>{p.update(b),s([h,x])(g,b)}})}{let f=new ne;f.add(i());let p=yh({gaya:0});f.add(p.root);let h=a(f,"Pramugari",-1.65,8.6,.25),x=a(f,"Pilot",.4,9.1,-.15),g=a(f,"Pelayan",2.35,8.5,-.4);c({durasi:2.5,grup:f,bg:"#8ac8f2",fov:54,camDari:[6.4,4.4,22.5],camKe:[2.2,3.6,18.6],lihatDari:[.4,4.4,-5],lihatKe:[0,3.9,-4],animasi:(b,y)=>{p.pintu[0]?.setOpen(vt(St((b-.4)/.9))*.85),s([h,x,g],[0])(b,y)}})}{let f=new ne;f.add(i());let p=Q(new ut(60,30),d("#69b45e",.95),0,-.03,-4,f,!1);p.rotation.x=-Math.PI/2;let h=Q(new ut(60,4.6),d("#565a63",.92),0,0,1.4,f,!1);h.rotation.x=-Math.PI/2;for(let b=-24;b<24;b+=2.4){let y=Q(new ut(1.15,.16),d("#f4ecd2",.85),b,.015,1.4,f,!1);y.rotation.x=-Math.PI/2}[-13.5,-4.5,4.5,13.5].forEach((b,y)=>{let T=Fo({wall:["#f0e3c8","#e8f0e2","#f6e8d8","#eef0e4"][y],seed:y});T.position.set(b,0,-5.6),f.add(T);let v=xi(1.25,y+31);v.position.set(b+4.2,0,-2.7),f.add(v)});let{motor:x}=xp("Siswa SMA","Siswi SMA",1),g=new ne;g.add(x.root),g.position.set(-5.2,0,1.4),f.add(g),c({durasi:3,grup:f,bg:"#8ac8f2",fov:50,camDari:[-4.4,2.1,8.8],camKe:[2.6,1.95,8.2],lihatDari:[-4.6,1.25,.8],lihatKe:[2.4,1.2,.8],animasi:(b,y)=>{let T=vt(St(b/3)),v=Se(-5.2,3.1,T);g.position.x=v,g.position.y=Math.abs(Math.sin(y*9))*.012,x.update(v+5.2,.85,y)}})}let u=(f,p)=>{let h=new ne;h.add(i());let x=Q(new ut(40,26),d("#8ac47e",.95),0,-.02,1,h,!1);x.rotation.x=-Math.PI/2;let g=Q(new ut(11.5,5.4),d("#e2d6ba",.95),0,.01,.6,h,!1);g.rotation.x=-Math.PI/2;let b=T0({gaya:1});b.root.scale.setScalar(.52),b.root.position.set(0,0,-13.5),h.add(b.root),[-5.6,5.6].forEach((T,v)=>{let S=xi(1.3,v+21);S.position.set(T,0,-2.6),h.add(S)});let y=f.map((T,v)=>a(h,T,-3.75+v*1.5,v%2*.35,(v-2.5)*.07));c({durasi:2,grup:h,bg:"#8ac8f2",fov:50,camDari:[-1.6,2.5,8.6],camKe:[.9,2.3,7.7],lihatDari:[-.3,1.55,0],lihatKe:[.25,1.5,0],animasi:(T,v)=>{b.update(v),s(y,p)(T,v)}})};u(["Dokter","Petani","Polisi","Pemadam Kebakaran","Koki","Guru"],[0,2,5]),u(["Perawat","Nelayan","Tentara","Siswa SMA","Siswi SMA","Marinir"],[0,3,4,5]);let l=new dn(52,720/1280,.1,400),m=o;return{scene:n,camera:l,duration:m,update(f){let p=St(f,0,m-.001),h=r.find(b=>p>=b.mulai&&p<b.mulai+b.durasi)??r[r.length-1];r.forEach(b=>b.grup.visible=b===h),n.background=new pt(h.bg);let x=p-h.mulai,g=vt(St(x/h.durasi));l.fov=h.fov,l.updateProjectionMatrix(),l.position.set(Se(h.camDari[0],h.camKe[0],g),Se(h.camDari[1],h.camKe[1],g),Se(h.camDari[2],h.camKe[2],g)),l.lookAt(Se(h.lihatDari[0],h.lihatKe[0],g),Se(h.lihatDari[1],h.lihatKe[1],g),Se(h.lihatDari[2],h.lihatKe[2],g)),h.animasi(x,p)}}}async function Ap(n,e){let i=new OfflineAudioContext(2,24e3*Da,24e3),a=i.createDynamicsCompressor();a.connect(i.destination);let s=ls(e+99),r=i.createBuffer(1,24e3*2,24e3),o=r.getChannelData(0);for(let p=0;p<o.length;p++)o[p]=s()*2-1;let c=(p,h,x,g,b="triangle",y=.02,T=0)=>{let v=i.createOscillator(),S=i.createGain(),E=i.createStereoPanner();return v.type=b,v.frequency.value=p,E.pan.value=T,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(g,h+y),S.gain.exponentialRampToValueAtTime(1e-4,h+x),v.connect(S).connect(E).connect(a),v.start(h),v.stop(h+x+.05),v},u=(p,h,x,g,b=1,y="bandpass")=>{let T=i.createBufferSource();T.buffer=r,T.loop=!0;let v=i.createBiquadFilter();v.type=y,v.frequency.value=g,v.Q.value=b;let S=i.createGain();S.gain.setValueAtTime(1e-4,p),S.gain.exponentialRampToValueAtTime(x,p+Math.min(.3,h/3)),S.gain.exponentialRampToValueAtTime(1e-4,p+h),T.connect(v).connect(S).connect(a),T.start(p),T.stop(p+h+.05)},l=(p,h=.5)=>{c(120,p,.22,h,"sine",.005).frequency.exponentialRampToValueAtTime(45,p+.2)},m=196*Math.pow(2,Math.floor(s()*5)/12),f=p=>m*Math.pow(2,p/12);return n.forEach((p,h)=>{let x=h*$i,g=["accuse","crime","chase","confront","investigate","arrest"].includes(p.action),b=p.action==="sad"||p.action==="apologize",y=["praise","celebrate","ending"].includes(p.action),T=g?[[0,3,7],[-1,2,8],[0,3,6],[-2,3,7]]:b?[[0,3,7],[-4,0,3],[-7,-4,0],[-5,-1,2]]:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]];for(let S=0;S<4;S++){let E=x+S*2;T[S].forEach((M,w)=>c(f(M),E,2.3,.045,"sine",.5,(w-1)*.5)),c(f(T[S][0]-24),E,1.9,.13,"triangle",.05)}let v=p.action==="chase"?.2:g?.4:b?1:.5;for(let S=0,E=0;S<$i-.05;S+=v,E++){let w=T[Math.floor(S/2)][E*(y?2:1)%3]+(y||s()>.6?12:0);c(f(w),x+S,v*1.6,b?.07:.05,g?"square":"triangle",.01,Math.sin(E)*.6)}if(p.action==="chase"||y||p.action==="drive"||p.action==="sell"){let S=p.action==="chase"?.4:.5;for(let E=0;E<$i;E+=S)l(x+E,p.action==="chase"?.45:.25),u(x+E+S/2,.07,.06,6e3,1,"highpass")}if(p.action==="accuse"||p.action==="investigate")for(let S=0;S<$i;S+=1)l(x+S,.3),l(x+S+.22,.2);if(p.action==="arrest"||p.action==="drive"&&["mobilPolisi","ambulans","pemadam"].includes(p.vehicle))for(let S=0;S<6;S+=.5)c(S%1?660:880,x+S+.5,.48,.045,"sawtooth",.05);if(p.action==="praise"||p.action==="celebrate"){u(x+1,5.5,.07,1500,.6);for(let S=0;S<50;S++)u(x+1+s()*5.5,.04,.09,2500+s()*1500,2)}if(p.action==="drive"||p.action==="cabin"){let S=["pesawat","jetTempur","helikopter"].includes(p.vehicle);if(p.vehicle.startsWith("kapal")||p.vehicle==="perahu"||p.vehicle==="speedboat")for(let M=0;M<8;M+=2)u(x+M,2.2,.12,500,.5,"lowpass");else u(x,7.9,S?.16:.08,S?700:220,.7,"lowpass");if(p.vehicle==="helikopter")for(let M=0;M<8;M+=.13)u(x+M,.09,.16,180,1,"lowpass");p.vehicle.startsWith("kapal")&&(c(98,x+.2,1.6,.14,"sawtooth",.2),c(123,x+.2,1.6,.08,"sawtooth",.2))}if(p.action==="sell")for(let S=.6;S<3;S+=.45)c(1760,x+S,.3,.07,"sine",.005);if(p.action==="repair"||p.action==="work")for(let S=.3;S<7.5;S+=1.047)c(2100,x+S,.12,.05,"square",.002),u(x+S,.08,.1,3e3,3);p.place.mood===3&&(u(x,7.9,.07,380,8),c(f(1)/4,x,7.8,.08,"sawtooth",2)),u(x,.5,.08,900,.8)}),i.startRendering()}function Rp(n){let e=document.createElement("canvas");e.className="absolute inset-0 h-full w-full object-contain";let t=new e0({canvas:e,antialias:!0,preserveDrawingBuffer:!0});return t.shadowMap.enabled=!0,t.shadowMap.type=is,t.toneMapping=go,t.toneMappingExposure=1.72,n.prepend(e),{renderer:t,canvas:e,release(){t.dispose(),t.forceContextLoss(),e.remove()}}}var kp=new URLSearchParams(location.search),Mh=kp.get("mode")||"film",V_=u0(26,xa("Satpam").id,0),W_=Number(kp.get("idea")||V_),Qn=720,ei=1280,vh=document.getElementById("stage");vh.style.width=`${Qn}px`;vh.style.height=`${ei}px`;var Va=Rp(vh);Va.renderer.setSize(Qn,ei,!1);var xr=document.createElement("canvas");xr.width=Qn;xr.height=ei;var Ii=xr.getContext("2d"),Pp=()=>(Ii.fillStyle="#000",Ii.fillRect(0,0,Qn,ei),Ii.drawImage(Va.canvas,0,0,Qn,ei),xr.toDataURL("image/jpeg",.9).split(",")[1]);if(Mh==="pustaka"){let n=wp();window.__film={idea:{number:0},title:"Pustaka Aset Lamaran \u2014 Bangunan + 50 Profesi (uji)",beats:[],duration:n.duration,frame(e){return n.update(e),Va.renderer.render(n.scene,n.camera),Pp()},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else if(Mh==="motor"){let n=cp();window.__film={idea:{number:0},title:"Karakter Naik Motor \u2014 Latar Rumah (uji)",beats:[],duration:n.duration,frame(e){return n.update(e),Va.renderer.render(n.scene,n.camera),Pp()},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else if(Mh==="lamaran-roy"){let n=fp(),e=document.createElement("canvas");e.width=Qn,e.height=ei;let t=e.getContext("2d");window.__film={idea:{number:0},title:"Roy Anak SMA \u2014 Janji Setelah Lulus",beats:hp,duration:n.duration,frame(i){return n.update(i),Va.renderer.render(n.scene,n.camera),n.overlay(t,i),Ii.fillStyle="#000",Ii.fillRect(0,0,Qn,ei),Ii.drawImage(Va.canvas,0,0,Qn,ei),Ii.drawImage(e,0,0,Qn,ei),xr.toDataURL("image/jpeg",.87).split(",")[1]},async makeScore(){return{rate:48e3,length:0,channels:2,duration:0}},scoreChunk(){return""}}}else{let n={...ip,idea:W_,hero:{...Ci,name:"Dodi",outfit:"seragam",top:"#2e6fd8",bottom:"#26304a",hat:"polisi",hairStyle:0,hairColor:0,skin:1,tool:"senter"},friend:{...ba,name:"Bu Sari",outfit:"dress",top:"#f0568a",bottom:"#8a2f5e",hairStyle:26,hairColor:1,skin:0,tool:"none"},villain:{...r0,name:"Pak RT",outfit:"kemeja",top:"#2e9a6a",bottom:"#4a4f66",hat:"peci",hairStyle:4,hairColor:11,skin:2,tool:"none",glasses:!0,mustache:!0}},e=ap(Va.renderer,n);e.setSize(Qn,ei);let t=document.createElement("canvas");t.width=Qn,t.height=ei;let i=t.getContext("2d"),a=null;window.__film={idea:e.idea,title:e.idea.title,beats:e.beats.map(s=>({caption:s.caption,speaker:s.speaker,line:s.line,action:s.action})),duration:Da,frame(s){return e.render(s),e.overlay(i,s),Ii.fillStyle="#000",Ii.fillRect(0,0,Qn,ei),Ii.drawImage(Va.canvas,0,0,Qn,ei),Ii.drawImage(t,0,0,Qn,ei),xr.toDataURL("image/jpeg",.87).split(",")[1]},async makeScore(){return a=await Ap(e.beats,n.idea),{rate:a.sampleRate,length:a.length,channels:a.numberOfChannels,duration:a.duration}},scoreChunk(s,r){if(!a)throw new Error("score not rendered yet");let o=Math.min(r,a.length-s),c=new Float32Array(o*2),u=a.getChannelData(0),l=a.numberOfChannels>1?a.getChannelData(1):u;for(let p=0;p<o;p++)c[p*2]=u[s+p],c[p*2+1]=l[s+p];let m=new Uint8Array(c.buffer),f="";for(let p=0;p<m.length;p+=32768)f+=String.fromCharCode(...m.subarray(p,p+32768));return btoa(f)}}}window.__ready=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
