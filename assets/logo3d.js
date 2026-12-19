var SNNLogo3D=(()=>{var Da=Object.defineProperty;var yh=Object.getOwnPropertyDescriptor;var Sh=Object.getOwnPropertyNames;var Mh=Object.prototype.hasOwnProperty;var bh=(i,e)=>{for(var t in e)Da(i,t,{get:e[t],enumerable:!0})},Th=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Sh(e))!Mh.call(i,s)&&s!==t&&Da(i,s,{get:()=>e[s],enumerable:!(n=yh(e,s))||n.enumerable});return i};var Eh=i=>Th(Da({},"__esModule",{value:!0}),i);var vg={};bh(vg,{hero:()=>xg,intro:()=>_g,supported:()=>rg});var kl=0,fo=1,Vl=2;var ps=1,Hl=2,Di=3,qn=0,Nt=1,fn=2,si=0,Ui=1,po=2,mo=3,go=4,Gr=5;var Rn=100,Wl=101,Xl=102,ql=103,Yl=104,Zl=200,ri=201,Jl=202,Kl=203,_o=204,xo=205,$l=206,Ql=207,jl=208,ec=209,tc=210,nc=211,ic=212,sc=213,rc=214,er=0,tr=1,nr=2,Ti=3,ir=4,sr=5,rr=6,ar=7,vo=0,ac=1,oc=2,pn=0,yo=1,So=2,Mo=3,bo=4,To=5,Eo=6,Ao=7;var wo=300,ai=301,Fi=302,kr=303,Vr=304,or=1e3,hn=1001,lr=1002,xt=1003,lc=1004;var ms=1005;var Pt=1006,Hr=1007;var Cn=1008;var Vt=1009,Ro=1010,Co=1011,Oi=1012,Wr=1013,sn=1014,rn=1015,an=1016,Xr=1017,qr=1018,oi=1020,Po=35902,Io=35899,Lo=1021,No=1022,on=1023,En=1026,Pn=1027,Do=1028,Yr=1029,Yn=1030,Zr=1031;var Jr=1033,gs=33776,_s=33777,xs=33778,vs=33779,Kr=35840,$r=35841,Qr=35842,jr=35843,ea=36196,ta=37492,na=37496,ia=37488,sa=37489,ys=37490,ra=37491,aa=37808,oa=37809,la=37810,ca=37811,ha=37812,ua=37813,da=37814,fa=37815,pa=37816,ma=37817,ga=37818,_a=37819,xa=37820,va=37821,ya=36492,Sa=36494,Ma=36495,ba=36283,Ta=36284,Ss=36285,Ea=36286;var Ji=2300,cr=2301,$s=2302,ro=2303,ao=2400,oo=2401,lo=2402;var cc=3200;var Uo=0,hc=1,In="",Bt="srgb",Ki="srgb-linear",$i="linear",Ye="srgb";var Qs=7680;var uc=519,dc=512,fc=513,pc=514,Fo=515,mc=516,gc=517,Oo=518,Bo=519,_c=35044;var zo="300 es",Jt=2e3,Qi=2001;function Ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ei(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xc(){let i=Ei("canvas");return i.style.display="block",i}var pl={},Ai=null;function Go(...i){let e="THREE."+i.shift();Ai?Ai("log",e,...i):console.log(e,...i)}function vc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=vc(i);let e="THREE."+i.shift();if(Ai)Ai("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=vc(i);let e="THREE."+i.shift();if(Ai)Ai("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qi(...i){let e=i.join(" ");e in pl||(pl[e]=!0,we(...i))}function yc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sc={[er]:er,[nr]:rr,[ir]:ir,[Ti]:sr,[tr]:tr,[rr]:nr,[ar]:ar,[sr]:Ti},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,hr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function Fa(i,e,t){return(1-t)*i+t*e}function Mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,e){if(e.constructor===Float32Array)return i;let t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ph(i,e){if(e.constructor===Float32Array)return i;let t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==_){let p=l*u+c*d+h*_+f*y;p<0&&(u=-u,d=-d,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A,l=l*m+u*o,c=c*m+d*o,h=h*m+_*o,f=f*m+y*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+_*o,f=f*m+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*d-c*u,e[t+1]=l*_+h*u+c*f-o*d,e[t+2]=c*_+h*d+o*u-l*f,e[t+3]=h*_-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"YXZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"ZXY":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"ZYX":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"YZX":this._x=u*h*f+c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f-u*d*_;break;case"XZY":this._x=u*h*f-c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f+u*d*_;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new D,ml=new dn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],_=n[8],y=s[0],p=s[3],m=s[6],S=s[1],A=s[4],b=s[7],R=s[2],E=s[5],g=s[8];return r[0]=a*y+o*S+l*R,r[3]=a*p+o*A+l*E,r[6]=a*m+o*b+l*g,r[1]=c*y+h*S+f*R,r[4]=c*p+h*A+f*E,r[7]=c*m+h*b+f*g,r[2]=u*y+d*S+_*R,r[5]=u*p+d*A+_*E,r[8]=u*m+d*b+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,_=t*f+n*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Ie,gl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ih(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?$i:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:$i,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Ye,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var He=Ih();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,ur=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ci===void 0&&(ci=Ei("canvas")),ci.width=e.width,ci.height=e.height;let s=ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ei("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lh=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(za(s[a].image)):r.push(za(s[a]))}else r=za(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Nh=0,Ga=new D,It=class i extends un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,s=hn,r=Pt,a=Cn,o=on,l=Vt,c=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ms(),this.name="",this.source=new wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=wo;It.DEFAULT_ANISOTROPY=1;var rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],_=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(d+1)/2,R=(m+1)/2,E=(h+u)/4,g=(f+y)/4,M=(_+p)/4;return A>b&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=g/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ji=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fr=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,_,y,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,_,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hi.setFromMatrixColumn(e,0).length(),r=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,_=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+_*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,_=c*h,y=c*f;t[0]=u+y*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,_=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,_=o*h,y=o*f;t[0]=l*h,t[4]=_*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=_*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+_,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,d=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-_,t[2]=_*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dh,e,Uh)}lookAt(e,t,n){let s=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Dn.crossVectors(n,Ft),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Dn.crossVectors(n,Ft)),Dn.normalize(),Cs.crossVectors(Ft,Dn),s[0]=Dn.x,s[4]=Cs.x,s[8]=Ft.x,s[1]=Dn.y,s[5]=Cs.y,s[9]=Ft.y,s[2]=Dn.z,s[6]=Cs.z,s[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],_=n[2],y=n[6],p=n[10],m=n[14],S=n[3],A=n[7],b=n[11],R=n[15],E=s[0],g=s[4],M=s[8],F=s[12],I=s[1],N=s[5],G=s[9],B=s[13],w=s[2],k=s[6],W=s[10],V=s[14],ee=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=a*E+o*I+l*w+c*ee,r[4]=a*g+o*N+l*k+c*X,r[8]=a*M+o*G+l*W+c*Q,r[12]=a*F+o*B+l*V+c*j,r[1]=h*E+f*I+u*w+d*ee,r[5]=h*g+f*N+u*k+d*X,r[9]=h*M+f*G+u*W+d*Q,r[13]=h*F+f*B+u*V+d*j,r[2]=_*E+y*I+p*w+m*ee,r[6]=_*g+y*N+p*k+m*X,r[10]=_*M+y*G+p*W+m*Q,r[14]=_*F+y*B+p*V+m*j,r[3]=S*E+A*I+b*w+R*ee,r[7]=S*g+A*N+b*k+R*X,r[11]=S*M+A*G+b*W+R*Q,r[15]=S*F+A*B+b*V+R*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],_=e[3],y=e[7],p=e[11],m=e[15],S=l*d-c*u,A=o*d-c*f,b=o*u-l*f,R=a*d-c*h,E=a*u-l*h,g=a*f-o*h;return t*(y*S-p*A+m*b)-n*(_*S-p*R+m*E)+s*(_*A-y*R+m*g)-r*(_*b-y*E+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],_=e[12],y=e[13],p=e[14],m=e[15],S=t*o-n*a,A=t*l-s*a,b=t*c-r*a,R=n*l-s*o,E=n*c-r*o,g=s*c-r*l,M=h*y-f*_,F=h*p-u*_,I=h*m-d*_,N=f*p-u*y,G=f*m-d*y,B=u*m-d*p,w=S*B-A*G+b*N+R*I-E*F+g*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/w;return e[0]=(o*B-l*G+c*N)*k,e[1]=(s*G-n*B-r*N)*k,e[2]=(y*g-p*E+m*R)*k,e[3]=(u*E-f*g-d*R)*k,e[4]=(l*I-a*B-c*F)*k,e[5]=(t*B-s*I+r*F)*k,e[6]=(p*b-_*g-m*A)*k,e[7]=(h*g-u*b+d*A)*k,e[8]=(a*G-o*I+c*M)*k,e[9]=(n*I-t*G-r*M)*k,e[10]=(_*E-y*b+m*S)*k,e[11]=(f*b-h*E-d*S)*k,e[12]=(o*F-a*N-l*M)*k,e[13]=(t*N-n*F+s*M)*k,e[14]=(y*A-_*R-p*S)*k,e[15]=(h*R-f*A+u*S)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,_=r*f,y=a*h,p=a*f,m=o*f,S=l*c,A=l*h,b=l*f,R=n.x,E=n.y,g=n.z;return s[0]=(1-(y+m))*R,s[1]=(d+b)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(u+m))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(_+A)*g,s[9]=(p-S)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),l=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qt.copy(this);let c=1/a,h=1/o,f=1/l;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=f,Qt.elements[9]*=f,Qt.elements[10]*=f,t.setFromRotationMatrix(Qt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jt,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Jt)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jt,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Jt)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hi=new D,Qt=new nt,Dh=new D(0,0,0),Uh=new D(1,1,1),Dn=new D,Cs=new D,Ft=new D,xl=new nt,vl=new dn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vl.setFromEuler(this),this.setFromQuaternion(vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fh=0,yl=new D,ui=new dn,vn=new nt,Ps=new D,Vi=new D,Oh=new D,Bh=new dn,Sl=new D(1,0,0),Ml=new D(0,1,0),bl=new D(0,0,1),Tl={type:"added"},zh={type:"removed"},di={type:"childadded",child:null},ka={type:"childremoved",child:null},Gt=class i extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Gn,n=new dn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ie}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ps.copy(e):Ps.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Vi,Ps,this.up):vn.lookAt(Ps,Vi,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(vn),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tl),di.child=e,this.dispatchEvent(di),di.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh),ka.child=e,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tl),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Bh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new D(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},Ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=Rh(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Va(a,r,e+1/3),this.g=Va(a,r,e),this.b=Va(a,r,e-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return He.workingToColorSpace(Et.copy(this),e),Math.round(ze(Et.r*255,0,255))*65536+Math.round(ze(Et.g*255,0,255))*256+Math.round(ze(Et.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Et.copy(this),t);let n=Et.r,s=Et.g,r=Et.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Bt){He.workingToColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,s=Et.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Is);let n=Fa(Un.h,Is.h,t),s=Fa(Un.s,Is.s,t),r=Fa(Un.l,Is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new We;We.NAMES=bc;var ts=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jt=new D,yn=new D,Ha=new D,Sn=new D,fi=new D,pi=new D,El=new D,Wa=new D,Xa=new D,qa=new D,Ya=new rt,Za=new rt,Ja=new rt,zn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jt.subVectors(s,t),yn.subVectors(n,t),Ha.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(yn),l=jt.dot(Ha),c=yn.dot(yn),h=yn.dot(Ha),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ya.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ya.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector(Za,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),yn.subVectors(e,t),jt.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),jt.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fi.subVectors(s,n),pi.subVectors(r,n),Wa.subVectors(e,n);let l=fi.dot(Wa),c=pi.dot(Wa);if(l<=0&&c<=0)return t.copy(n);Xa.subVectors(e,s);let h=fi.dot(Xa),f=pi.dot(Xa);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fi,a);qa.subVectors(e,r);let d=fi.dot(qa),_=pi.dot(qa);if(_>=0&&d<=_)return t.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(pi,o);let p=h*_-d*f;if(p<=0&&f-h>=0&&d-_>=0)return El.subVectors(r,s),o=(f-h)/(f-h+(d-_)),t.copy(s).addScaledVector(El,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),Ns.subVectors(this.max,Hi),mi.subVectors(e.a,Hi),gi.subVectors(e.b,Hi),_i.subVectors(e.c,Hi),Fn.subVectors(gi,mi),On.subVectors(_i,gi),$n.subVectors(mi,_i);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-$n.z,$n.y,Fn.z,0,-Fn.x,On.z,0,-On.x,$n.z,0,-$n.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-$n.y,$n.x,0];return!Ka(t,mi,gi,_i,Ns)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,mi,gi,_i,Ns))?!1:(Ds.crossVectors(Fn,On),t=[Ds.x,Ds.y,Ds.z],Ka(t,mi,gi,_i,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new D,new D,new D,new D,new D,new D,new D,new D],en=new D,Ls=new kn,mi=new D,gi=new D,_i=new D,Fn=new D,On=new D,$n=new D,Hi=new D,Ns=new D,Ds=new D,Qn=new D;function Ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);let o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lt=new D,Us=new Re,kh=0,ut=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Us.fromBufferAttribute(this,t),Us.applyMatrix3(e),this.setXY(t,Us.x,Us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.array)}};var ns=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var is=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vh=new kn,Wi=new D,$a=new D,ti=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);let t=Wi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add($a)),this.expandByPoint(Wi.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hh=0,Zt=new nt,Qa=new Gt,xi=new D,Ot=new kn,Xi=new kn,_t=new D,Ut=class i extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Ot.min,Xi.min),Ot.expandByPoint(_t),_t.addVectors(Ot.max,Xi.max),Ot.expandByPoint(_t)):(Ot.expandByPoint(Xi.min),Ot.expandByPoint(Xi.max))}Ot.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_t.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(e,c),_t.add(xi)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new D,l[F]=new D;let h=new D,f=new D,u=new D,d=new Re,_=new Re,y=new Re,p=new D,m=new D;function S(F,I,N){c[F]=c[I]=c[N]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,F),_.fromBufferAttribute(r,I),y.fromBufferAttribute(r,N),f.sub(h),u.sub(h),_.sub(d),y.sub(d);let G=1/(_.x*y.y-y.x*_.y);isFinite(G)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(G),m.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(G),o[F].add(p),o[I].add(p),o[N].add(p),l[F].add(m),l[I].add(m),l[N].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,I=A.length;F<I;++F){let N=A[F],G=N.start,B=N.count;for(let w=G,k=G+B;w<k;w+=3)S(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let b=new D,R=new D,E=new D,g=new D;function M(F){E.fromBufferAttribute(s,F),g.copy(E);let I=o[F];b.copy(I),b.sub(E.multiplyScalar(E.dot(I))).normalize(),R.crossVectors(g,I);let G=R.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,G)}for(let F=0,I=n.count;F<I;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let _=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)u[_++]=c[d++]}return new ut(u,h,f)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ja=new D,Wh=new D,Xh=new Ie,tn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ja.subVectors(n,t).cross(Wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xh.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qh=0,Vn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Ui,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bn=new D,eo=new D,Fs=new D,Os=new D,ss=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(eo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fs),o=Os.dot(this.direction),l=-Os.dot(Fs),c=Os.lengthSq(),h=Math.abs(1-a*a),f,u,d,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eo).addScaledVector(Fs,u),d}intersectSphere(e,t){if(e.radius<0)return null;bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,_=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,A=n.z-a.z,b=Math.abs(l),R=Math.abs(c),E=Math.abs(h),g,M,F,I,N,G,B,w,k,W,V,ee;if(b>=R&&b>=E?(F=l,G=f,k=_,ee=m,l>=0?(g=c,M=h,I=u,N=d,B=y,w=p,W=S,V=A):(g=h,M=c,I=d,N=u,B=p,w=y,W=A,V=S)):R>=E?(F=c,G=u,k=y,ee=S,c>=0?(g=h,M=l,I=d,N=f,B=p,w=_,W=A,V=m):(g=l,M=h,I=f,N=d,B=_,w=p,W=m,V=A)):(F=h,G=d,k=p,ee=A,h>=0?(g=l,M=c,I=f,N=u,B=_,w=y,W=m,V=S):(g=c,M=l,I=u,N=f,B=y,w=_,W=S,V=m)),F===0)return null;let X=g/F,Q=M/F,j=1/F,Se=I-X*G,Ne=N-Q*G,J=B-X*k,pe=w-Q*k,xe=W-X*ee,Ee=V-Q*ee,me=xe*pe-Ee*J,Ue=Se*Ee-Ne*xe,at=J*Ne-pe*Se;if(s){if(me<0||Ue<0||at<0)return null}else if((me<0||Ue<0||at<0)&&(me>0||Ue>0||at>0))return null;let Ce=me+Ue+at;if(Ce===0)return null;let Ze=j*(me*G+Ue*k+at*ee);return(Ce>0?Ze<0:Ze>0)?null:this.at(Ze/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pr=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Al=new nt,jn=new ss,Bs=new ti,wl=new D,zs=new D,Gs=new D,ks=new D,to=new D,Vs=new D,Rl=new D,Hs=new D,Lt=class extends Gt{constructor(e=new Ut,t=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(to.fromBufferAttribute(f,e),a?Vs.addScaledVector(to,h):Vs.addScaledVector(to.sub(t),h))}t.add(Vs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(Bs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Bs,wl)===null||jn.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Al.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Al),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=S,R=A;b<R;b+=3){let E=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=Ws(this,m,e,n,c,h,f,E,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let S=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=Ws(this,a,e,n,c,h,f,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],S=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=S,R=A;b<R;b+=3){let E=b,g=b+1,M=b+2;s=Ws(this,m,e,n,c,h,f,E,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let S=p,A=p+1,b=p+2;s=Ws(this,a,e,n,c,h,f,S,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Yh(i,e,t,n,s,r,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;Hs.copy(o),Hs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hs);return c<t.near||c>t.far?null:{distance:c,point:Hs.clone(),object:i}}function Ws(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,zs),i.getVertexPosition(l,Gs),i.getVertexPosition(c,ks);let h=Yh(i,e,t,n,zs,Gs,ks,Rl);if(h){let f=new D;zn.getBarycoord(Rl,zs,Gs,ks,f),s&&(h.uv=zn.getInterpolatedAttribute(s,o,l,c,f,new Re)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,l,c,f,new Re)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};zn.getNormal(zs,Gs,ks,u.normal),h.face=u,h.barycoord=f}return h}var mr=class extends It{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xt,h=xt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=new ti,Zh=new Re(.5,.5),Xs=new D,ni=class{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],_=r[8],y=r[9],p=r[10],m=r[11],S=r[12],A=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-_,R-S).normalize(),s[1].setComponents(c+a,d+h,m+_,R+S).normalize(),s[2].setComponents(c+o,d+f,m+y,R+A).normalize(),s[3].setComponents(c-o,d-f,m-y,R-A).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,d-u,m-p,R-b).normalize();else if(s[4].setComponents(c-l,d-u,m-p,R-b).normalize(),t===Jt)s[5].setComponents(c+l,d+u,m+p,R+b).normalize();else if(t===Qi)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);let t=Zh.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xs.x=s.normal.x>0?e.max.x:e.min.x,Xs.y=s.normal.y>0?e.max.y:e.min.y,Xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cl=new nt,gr=class i{constructor(){this.coordinateSystem=Jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(Cl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _r=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pl=new nt,co=new ss,qs=new ti,Ys=new D,ii=class extends Gt{constructor(e=new Ut,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),qs.radius+=r,e.ray.intersectsSphere(qs)===!1)return;Pl.copy(s).invert(),co.copy(e.ray).applyMatrix4(Pl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=u,y=d;_<y;_++){let p=c.getX(_);Ys.fromBufferAttribute(f,p),Il(Ys,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let _=u,y=d;_<y;_++)Ys.fromBufferAttribute(f,_),Il(Ys,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Il(i,e,t,n,s,r,a){let o=co.distanceSqToPoint(i);if(o<t){let l=new D;co.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var rs=class extends It{constructor(e=[],t=ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var An=class extends It{constructor(e,t,n=sn,s,r,a,o=xt,l=xt,c,h=En,f=1){if(h!==En&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},as=class extends An{constructor(e,t=sn,n=ai,s,r,a=xt,o=xt,l,c=En){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},os=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ci=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function _(y,p,m,S,A,b,R,E,g,M,F){let I=b/g,N=R/M,G=b/2,B=R/2,w=E/2,k=g+1,W=M+1,V=0,ee=0,X=new D;for(let Q=0;Q<W;Q++){let j=Q*N-B;for(let Se=0;Se<k;Se++){let Ne=Se*I-G;X[y]=Ne*S,X[p]=j*A,X[m]=w,c.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[m]=E>0?1:-1,h.push(X.x,X.y,X.z),f.push(Se/g),f.push(1-Q/M),V+=1}}for(let Q=0;Q<M;Q++)for(let j=0;j<g;j++){let Se=u+j+k*Q,Ne=u+j+k*(Q+1),J=u+(j+1)+k*(Q+1),pe=u+(j+1)+k*Q;l.push(Se,Ne,pe),l.push(Ne,J,pe),ee+=6}o.addGroup(d,ee,F),d+=ee,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new nt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ze(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ls=class extends Kt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xr=class extends ls{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ll=new D,Nl=new D,no=new Vo,io=new Vo,so=new Vo,Pi=class extends Kt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),c=Nl);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ll.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),no.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,y,p),io.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,y,p),so.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(no.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),io.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),so.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(no.calc(l),io.calc(l),so.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dl(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jh(i,e){let t=1-i;return t*t*e}function Kh(i,e){return 2*(1-i)*i*e}function $h(i,e){return i*i*e}function Yi(i,e,t,n){return Jh(i,e)+Kh(i,t)+$h(i,n)}function Qh(i,e){let t=1-i;return t*t*t*e}function jh(i,e){let t=1-i;return 3*t*t*i*e}function eu(i,e){return 3*(1-i)*i*i*e}function tu(i,e){return i*i*i*e}function Zi(i,e,t,n,s){return Qh(i,e)+jh(i,t)+eu(i,n)+tu(i,s)}var vr=class extends Kt{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zi(e,s.x,r.x,a.x,o.x),Zi(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yr=class extends Kt{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zi(e,s.x,r.x,a.x,o.x),Zi(e,s.y,r.y,a.y,o.y),Zi(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends Kt{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends Kt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends Kt{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yi(e,s.x,r.x,a.x),Yi(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cs=class extends Kt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yi(e,s.x,r.x,a.x),Yi(e,s.y,r.y,a.y),Yi(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Dl(o,l.x,c.x,h.x,f.x),Dl(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},nu=Object.freeze({__proto__:null,ArcCurve:xr,CatmullRomCurve3:Pi,CubicBezierCurve:vr,CubicBezierCurve3:yr,EllipseCurve:ls,LineCurve:Sr,LineCurve3:Mr,QuadraticBezierCurve:br,QuadraticBezierCurve3:cs,SplineCurve:Tr});var wn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let S=m*u-a;for(let A=0;A<c;A++){let b=A*f-r;_.push(b,-S,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let A=S+c*m,b=S+c*(m+1),R=S+1+c*(m+1),E=S+1+c*m;d.push(A,b,E),d.push(b,R,E)}this.setIndex(d),this.setAttribute("position",new Ct(_,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hs=class i extends Ut{constructor(e=new cs(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Re,h=new D,f=[],u=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function y(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),S(),m()}function p(A){h=e.getPointAt(A/t,h);let b=a.normals[A],R=a.binormals[A];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,M=Math.sin(g),F=-Math.cos(g);l.x=F*b.x+M*R.x,l.y=F*b.y+M*R.y,l.z=F*b.z+M*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let R=(s+1)*(A-1)+(b-1),E=(s+1)*A+(b-1),g=(s+1)*A+b,M=(s+1)*(A-1)+b;_.push(R,E,M),_.push(E,g,M)}}function S(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ul(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ul(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=li(i[t]);for(let s in n)e[s]=n[s]}return e}function Ul(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function iu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ho(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var Tc={clone:li,merge:At},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=li(e.uniforms),this.uniformsGroups=iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ar=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wr=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oo:r=e,o=2*t-n;break;case lo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oo:a=e,l=2*n-t;break;case lo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),y=_*_,p=y*_,m=-u*p+2*u*y-u*_,S=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,A=(-1-d)*p+(1.5+d)*y+.5*_,b=d*p-d*y;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+S*a[c+R]+A*a[l+R]+b*a[f+R];return r}},Cr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Pr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ir=class extends Hn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,d=e-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],m=d*u+_*2,S=f[m],A=f[m+1],b=e*u+_*2,R=h[b],E=h[b+1],g=ou(n,t,S,R,s);r[_]=Ec(g,y,A,E,p)}return r}};function Ec(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function au(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ou(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ec(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=au(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zs(e.settings)&&(n.settings={inTangents:vi(e.settings.inTangents,Array),outTangents:vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ir(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ji:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case $s:t=this.InterpolantFactoryMethodSmooth;break;case ro:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return $s;case this.InterpolantFactoryMethodBezier:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zs(this.settings)&&(Fl(this.settings.inTangents,e),Fl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zs(this.settings)&&(Ol(this.settings.inTangents,e),Ol(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$s,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let _=0;_!==n;++_){let y=t[f+_];if(y!==t[u+_]||y!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ol(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=cr;var Wn=class extends kt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ji;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="color";var Nr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="number";var Dr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},us=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dr(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends kt{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ji;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="vector";var js={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bl(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ac=new Fr,Ii=class{constructor(e){this.manager=e!==void 0?e:Ac,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=new WeakMap,Or=class extends Ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=js.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=yi.get(a);f===void 0&&(f=[],yi.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ei("img");function l(){h(),t&&t(this);let f=yi.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}yi.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),js.remove(`image:${e}`);let u=yi.get(this)||[];for(let d=0;d<u.length;d++){let _=u[d];_.onError&&_.onError(f)}yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),js.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ds=class extends Ii{constructor(e){super(e)}load(e,t,n,s){let r=new It,a=new Or(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Js=new D,Ks=new dn,cn=new D,fs=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Js,Ks,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Js,Ks,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bn=new D,zl=new Re,Gl=new Re,Rt=class extends fs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,zl,Gl),t.subVectors(Gl,zl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Br=class extends fs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Si=-90,Mi=1,Li=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(Si,Mi,e,t);s.layers=this.layers,this.add(s);let r=new Rt(Si,Mi,e,t);r.layers=this.layers,this.add(r);let a=new Rt(Si,Mi,e,t);a.layers=this.layers,this.add(a);let o=new Rt(Si,Mi,e,t);o.layers=this.layers,this.add(o);let l=new Rt(Si,Mi,e,t);l.layers=this.layers,this.add(l);let c=new Rt(Si,Mi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},zr=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wo="\\[\\]\\.:\\/",lu=new RegExp("["+Wo+"]","g"),Xo="[^"+Wo+"]",cu="[^"+Wo.replace("\\.","")+"]",hu=/((?:WC+[\/:])*)/.source.replace("WC",Xo),uu=/(WCOD+)?/.source.replace("WCOD",cu),du=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xo),fu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xo),pu=new RegExp("^"+hu+uu+du+fu+"$"),mu=["material","materials","bones","map"],ho=class{constructor(e,t,n){let s=n||je.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},je=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lu,"")}static parseTrackName(e){let t=pu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=ho;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sg=new Float32Array(1);var Ni=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,we("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var uo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function qo(i,e,t,n){let s=gu(n);switch(t){case Lo:return i*e;case Do:return i*e/s.components*s.byteLength;case Yr:return i*e/s.components*s.byteLength;case Yn:return i*e*2/s.components*s.byteLength;case Zr:return i*e*2/s.components*s.byteLength;case No:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Jr:return i*e*4/s.components*s.byteLength;case gs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xs:case vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case jr:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case Qr:return Math.max(i,8)*Math.max(e,8)/2;case ea:case ta:case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ys:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ya:case Sa:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ba:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ss:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gu(i){switch(i){case Vt:case Ro:return{byteLength:1,components:1};case Oi:case Co:case an:return{byteLength:2,components:1};case Xr:case qr:return{byteLength:2,components:4};case sn:case Wr:case rn:return{byteLength:4,components:1};case Po:case Io:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zc(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xu(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<f.length;d++){let _=f[u],y=f[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,_=f.length;d<_;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yu=`#ifdef USE_ALPHAHASH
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
#endif`,Su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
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
#endif`,Au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Ru=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lu=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ku=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`uniform sampler2D dfgLUT;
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
}`,_d=`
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rd=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sf=`float getShadowMask() {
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
}`,rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform float backgroundBlurriness;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Af=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Rf=`#define DISTANCE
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define NORMAL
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
}`,Gf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define TOON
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
}`,qf=`#define TOON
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
}`,Yf=`uniform float size;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,Kf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:vu,alphahash_pars_fragment:yu,alphamap_fragment:Su,alphamap_pars_fragment:Mu,alphatest_fragment:bu,alphatest_pars_fragment:Tu,aomap_fragment:Eu,aomap_pars_fragment:Au,batching_pars_vertex:wu,batching_vertex:Ru,begin_vertex:Cu,beginnormal_vertex:Pu,bsdfs:Iu,iridescence_fragment:Lu,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Du,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Fu,clipping_planes_vertex:Ou,color_fragment:Bu,color_pars_fragment:zu,color_pars_vertex:Gu,color_vertex:ku,common:Vu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Xu,emissivemap_fragment:qu,emissivemap_pars_fragment:Yu,colorspace_fragment:Zu,colorspace_pars_fragment:Ju,envmap_fragment:Ku,envmap_common_pars_fragment:$u,envmap_pars_fragment:Qu,envmap_pars_vertex:ju,envmap_physical_pars_fragment:hd,envmap_vertex:ed,fog_vertex:td,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:ad,lights_lambert_fragment:od,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:dd,lights_phong_fragment:fd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:_d,lights_fragment_maps:xd,lights_fragment_end:vd,lightprobes_pars_fragment:yd,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:Td,map_fragment:Ed,map_pars_fragment:Ad,map_particle_fragment:wd,map_particle_pars_fragment:Rd,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Id,morphcolor_vertex:Ld,morphnormal_vertex:Nd,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Fd,normal_fragment_maps:Od,normal_pars_fragment:Bd,normal_pars_vertex:zd,normal_vertex:Gd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Xd,opaque_fragment:qd,packing:Yd,premultiplied_alpha_fragment:Zd,project_vertex:Jd,dithering_fragment:Kd,dithering_pars_fragment:$d,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:jd,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:tf,shadowmap_vertex:nf,shadowmask_pars_fragment:sf,skinbase_vertex:rf,skinning_pars_vertex:af,skinning_vertex:of,skinnormal_vertex:lf,specularmap_fragment:cf,specularmap_pars_fragment:hf,tonemapping_fragment:uf,tonemapping_pars_fragment:df,transmission_fragment:ff,transmission_pars_fragment:pf,uv_pars_fragment:mf,uv_pars_vertex:gf,uv_vertex:_f,worldpos_vertex:xf,background_vert:vf,background_frag:yf,backgroundCube_vert:Sf,backgroundCube_frag:Mf,cube_vert:bf,cube_frag:Tf,depth_vert:Ef,depth_frag:Af,distance_vert:wf,distance_frag:Rf,equirect_vert:Cf,equirect_frag:Pf,linedashed_vert:If,linedashed_frag:Lf,meshbasic_vert:Nf,meshbasic_frag:Df,meshlambert_vert:Uf,meshlambert_frag:Ff,meshmatcap_vert:Of,meshmatcap_frag:Bf,meshnormal_vert:zf,meshnormal_frag:Gf,meshphong_vert:kf,meshphong_frag:Vf,meshphysical_vert:Hf,meshphysical_frag:Wf,meshtoon_vert:Xf,meshtoon_frag:qf,points_vert:Yf,points_frag:Zf,shadow_vert:Jf,shadow_frag:Kf,sprite_vert:$f,sprite_frag:Qf},fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},gn={basic:{uniforms:At([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:At([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:At([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:At([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:At([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new We(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:At([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:At([fe.points,fe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:At([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:At([fe.common,fe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:At([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:At([fe.sprite,fe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:At([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:At([fe.lights,fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};gn.physical={uniforms:At([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Aa={r:0,b:0,g:0},jf=new nt,Jc=new Ie;Jc.set(-1,0,0,0,1,0,0,0,1);function ep(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let b=S.backgroundBlurriness>0;A=e.get(A,b)}return A}function _(S){let A=!1,b=d(S);b===null?p(a,o):b&&b.isColor&&(p(b,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,A){let b=d(A);b&&b.isCubeTexture?(c===void 0&&(c=new Lt(new Ci(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:li(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jc),c.material.toneMapped=He.getTransfer(b.colorSpace)!==Ye,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Lt(new wn(2,2),new St({name:"BackgroundMaterial",uniforms:li(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=He.getTransfer(b.colorSpace)!==Ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,A){S.getRGB(Aa,Ho(i)),t.buffers.color.setClear(Aa.r,Aa.g,Aa.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:_,addToRenderList:y,dispose:m}}function tp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,G,B,w,k){let W=!1,V=f(N,w,B,G);r!==V&&(r=V,c(r.object)),W=d(N,w,B,k),W&&_(N,w,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(N,G,B,w),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,G,B,w){let k=w.wireframe===!0,W=n[G.id];W===void 0&&(W={},n[G.id]=W);let V=N.isInstancedMesh===!0?N.id:0,ee=W[V];ee===void 0&&(ee={},W[V]=ee);let X=ee[B.id];X===void 0&&(X={},ee[B.id]=X);let Q=X[k];return Q===void 0&&(Q=u(l()),X[k]=Q),Q}function u(N){let G=[],B=[],w=[];for(let k=0;k<t;k++)G[k]=0,B[k]=0,w[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:w,object:N,attributes:{},index:null}}function d(N,G,B,w){let k=r.attributes,W=G.attributes,V=0,ee=B.getAttributes();for(let X in ee)if(ee[X].location>=0){let j=k[X],Se=W[X];if(Se===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),j===void 0||j.attribute!==Se||Se&&j.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==w}function _(N,G,B,w){let k={},W=G.attributes,V=0,ee=B.getAttributes();for(let X in ee)if(ee[X].location>=0){let j=W[X];j===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let Se={};Se.attribute=j,j&&j.data&&(Se.data=j.data),k[X]=Se,V++}r.attributes=k,r.attributesNum=V,r.index=w}function y(){let N=r.newAttributes;for(let G=0,B=N.length;G<B;G++)N[G]=0}function p(N){m(N,0)}function m(N,G){let B=r.newAttributes,w=r.enabledAttributes,k=r.attributeDivisors;B[N]=1,w[N]===0&&(i.enableVertexAttribArray(N),w[N]=1),k[N]!==G&&(i.vertexAttribDivisor(N,G),k[N]=G)}function S(){let N=r.newAttributes,G=r.enabledAttributes;for(let B=0,w=G.length;B<w;B++)G[B]!==N[B]&&(i.disableVertexAttribArray(B),G[B]=0)}function A(N,G,B,w,k,W,V){V===!0?i.vertexAttribIPointer(N,G,B,k,W):i.vertexAttribPointer(N,G,B,w,k,W)}function b(N,G,B,w){y();let k=w.attributes,W=B.getAttributes(),V=G.defaultAttributeValues;for(let ee in W){let X=W[ee];if(X.location>=0){let Q=k[ee];if(Q===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let j=Q.normalized,Se=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let J=Ne.buffer,pe=Ne.type,xe=Ne.bytesPerElement,Ee=pe===i.INT||pe===i.UNSIGNED_INT||Q.gpuType===Wr;if(Q.isInterleavedBufferAttribute){let me=Q.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,at=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)m(X.location+Ce,me.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)p(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ce=0;Ce<X.locationSize;Ce++)A(X.location+Ce,Se/X.locationSize,pe,j,Ue*xe,(at+Se/X.locationSize*Ce)*xe,Ee)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)m(X.location+me,Q.meshPerAttribute);N.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<X.locationSize;me++)p(X.location+me);i.bindBuffer(i.ARRAY_BUFFER,J);for(let me=0;me<X.locationSize;me++)A(X.location+me,Se/X.locationSize,pe,j,Se*xe,Se/X.locationSize*me*xe,Ee)}}else if(V!==void 0){let j=V[ee];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(X.location,j);break;case 3:i.vertexAttrib3fv(X.location,j);break;case 4:i.vertexAttrib4fv(X.location,j);break;default:i.vertexAttrib1fv(X.location,j)}}}}S()}function R(){F();for(let N in n){let G=n[N];for(let B in G){let w=G[B];for(let k in w){let W=w[k];for(let V in W)h(W[V].object),delete W[V];delete w[k]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let B in G){let w=G[B];for(let k in w){let W=w[k];for(let V in W)h(W[V].object),delete W[V];delete w[k]}}delete n[N.id]}function g(N){for(let G in n){let B=n[G];for(let w in B){let k=B[w];if(k[N.id]===void 0)continue;let W=k[N.id];for(let V in W)h(W[V].object),delete W[V];delete k[N.id]}}}function M(N){for(let G in n){let B=n[G],w=N.isInstancedMesh===!0?N.id:0,k=B[w];if(k!==void 0){for(let W in k){let V=k[W];for(let ee in V)h(V[ee].object),delete V[ee];delete k[W]}delete B[w],Object.keys(B).length===0&&delete n[G]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function np(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ip(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==on&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Vt&&g!==rn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(we("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:R,samples:E}}function sp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new tn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let _=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,A=S*4,b=m.clippingState||null;l.value=b,b=h(_,u,A,d);for(let R=0;R!==A;++R)b[R]=t[R];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,_){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let m=d+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,b=d;A!==y;++A,b+=4)a.copy(f[A]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Es=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:si});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Pt),new Li(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wc=256,rp=3,ap=20,Kc=256,$c=16,op=3,lp=new D,cp=new We,Ra=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Li(1,10,null),this._boxMesh=new Lt(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=lp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(cp));let p=new Li(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wc,Mc(e))}_fromTexture(e,t){e.mapping===ai||e.mapping===Fi?this._setSize(e.image.length===0?wc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-rp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ai||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hp(),this._integrationMaterial=up());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$c);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-op)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Rc(i,e,t){return new Es(i,{minFilter:Cn,generateMipmaps:e,type:an,colorSpace:Ki,depthBuffer:t})}function As(i,e,t){return new St({name:i,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:Nt,blending:si,depthTest:!1,depthWrite:!1})}function hp(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kc}u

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
	`)}function up(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$c}},`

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
	`)}function dp(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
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
	`)}function Cc(){return As("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pc(){return As("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===kr||d===Vr)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Es(_.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===kr||d===Vr,y=d===ai||d===Fi;if(_||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ra(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return _&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Ra(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===kr?u.mapping=ai:d===Vr&&(u.mapping=Fi),u}function l(u){let d=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function f(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let S=y!==null?y.array.length:p.array.length/3-1,A=p.count>=65535?is:ns,b=new A(Math.ceil(S/3)*6,1),R=b.array;if(y!==null){let g=y.array;m=y.version;for(let M=0,F=0;M<S;M+=3){let I=g[M+0],N=g[M+1],G=g[M+2];R[F++]=I,R[F++]=N,R[F++]=N,R[F++]=G,R[F++]=G,R[F++]=I}}else{m=p.version;for(let g=0,M=0;g<S;g+=3){let F=g+0,I=g+1,N=g+2;R[M++]=F,R[M++]=I,R[M++]=I,R[M++]=N,R[M++]=N,R[M++]=F}}b.version=m;let E=r.get(_);E&&e.remove(E),r.set(_,b)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function gp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _p(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*R*4*f),g=new ji(E,b,R,f);g.type=rn,g.needsUpdate=!0;let M=A*4;for(let I=0;I<f;I++){let N=p[I],G=m[I],B=S[I],w=b*R*4*I;for(let k=0;k<N.count;k++){let W=k*M;d===!0&&(s.fromBufferAttribute(N,k),E[w+W+0]=s.x,E[w+W+1]=s.y,E[w+W+2]=s.z,E[w+W+3]=0),_===!0&&(s.fromBufferAttribute(G,k),E[w+W+4]=s.x,E[w+W+5]=s.y,E[w+W+6]=s.z,E[w+W+7]=0),y===!0&&(s.fromBufferAttribute(B,k),E[w+W+8]=s.x,E[w+W+9]=s.y,E[w+W+10]=s.z,E[w+W+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Re(b,R)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vp(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var yp={[yo]:"LINEAR_TONE_MAPPING",[So]:"REINHARD_TONE_MAPPING",[Mo]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[Eo]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[To]:"CUSTOM_TONE_MAPPING"};function Sp(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ut;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let f=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Lt(h,f),d=new Br(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,S=null,A=[],b=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let g=0;g<A.length;g++){let M=A[g];M.setSize&&M.setSize(R,E)}},this.setEffects=function(R){A=R,b=A.length>0&&A[0].isRenderPass===!0;let E=a.width,g=a.height;A.length>0&&o===null&&(o=new zt(E,g,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new zt(E,g,{type:an,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new An(E,g),r===!0&&(c.format=Pn,c.type=oi)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<A.length;F++){let I=A[F];I.setSize&&I.setSize(E,g),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,E){if(p||R.toneMapping===pn&&A.length===0)return!1;if(S=E,E!==null){let g=E.width,M=E.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=pn,!0},this.hasRenderPass=function(){return b},this.end=function(R,E){R.toneMapping=m,p=!0;let g=a,M=o;for(let F=0;F<A.length;F++){let I=A[F];I.enabled!==!1&&(I.render(R,M,g,E),I.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(_!==R.outputColorSpace||y!==R.toneMapping){_=R.outputColorSpace,y=R.toneMapping,f.defines={},He.getTransfer(_)===Ye&&(f.defines.SRGB_TRANSFER="");let F=yp[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(S),R.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Qc=new It,jc=new An(1,1),eh=new as(1),th=new ji,nh=new fr,ih=new rs,Ic=[],Lc=[],Nc=new Float32Array(16),Dc=new Float32Array(9),Uc=new Float32Array(4);function zi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=Lc[e];t===void 0&&(t=new Int32Array(e),Lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),ft(t,e)}}function Tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),ft(t,e)}}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),ft(t,e)}}function Ap(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(dt(t,n))return;Uc.set(n),i.uniformMatrix2fv(this.addr,!1,Uc),ft(t,n)}}function wp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(dt(t,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),ft(t,n)}}function Rp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(dt(t,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),ft(t,n)}}function Cp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),ft(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),ft(t,e)}}function Lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),ft(t,e)}}function Np(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),ft(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),ft(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),ft(t,e)}}function Ia(i){return i.version===0&&(i.compareFunction=Bo,i.needsUpdate=!0),i}function Op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ia(jc):r=Qc,t.setTexture2D(e||r,s)}function Bp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nh,s)}function zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ia(eh):r=ih,t.setTextureCube(e||r,s)}function Gp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||th,s)}function kp(i){switch(i){case 5126:return Mp;case 35664:return bp;case 35665:return Tp;case 35666:return Ep;case 35674:return Ap;case 35675:return wp;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Pp;case 35668:case 35672:return Ip;case 35669:case 35673:return Lp;case 5125:return Np;case 36294:return Dp;case 36295:return Up;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Gp}}function Vp(i,e){i.uniform1fv(this.addr,e)}function Hp(i,e){let t=zi(e,this.size,2);i.uniform2fv(this.addr,t)}function Wp(i,e){let t=zi(e,this.size,3);i.uniform3fv(this.addr,t)}function Xp(i,e){let t=zi(e,this.size,4);i.uniform4fv(this.addr,t)}function qp(i,e){let t=zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yp(i,e){let t=zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zp(i,e){let t=zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jp(i,e){i.uniform1iv(this.addr,e)}function Kp(i,e){i.uniform2iv(this.addr,e)}function $p(i,e){i.uniform3iv(this.addr,e)}function Qp(i,e){i.uniform4iv(this.addr,e)}function jp(i,e){i.uniform1uiv(this.addr,e)}function em(i,e){i.uniform2uiv(this.addr,e)}function tm(i,e){i.uniform3uiv(this.addr,e)}function nm(i,e){i.uniform4uiv(this.addr,e)}function im(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ia(jc):a=Qc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sm(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nh,r[a])}function rm(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ia(eh):a=ih;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function am(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||th,r[a])}function om(i){switch(i){case 5126:return Vp;case 35664:return Hp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return Kp;case 35668:case 35672:return $p;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kp(t.type)}},Ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=om(t.type)}},$o=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function Fc(i,e){i.seq.push(e),i.map[e.id]=e}function lm(i,e,t){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fc(t,c===void 0?new Jo(o,i,e):new Ko(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new $o(o),Fc(t,f)),t=f}}}var Bi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Oc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cm=37297,hm=0;function um(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bc=new Ie;function dm(i){He._getMatrix(Bc,He.workingColorSpace,i);let e=`mat3( ${Bc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case $i:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(e),o)}else return r}function fm(i,e){let t=dm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pm={[yo]:"Linear",[So]:"Reinhard",[Mo]:"Cineon",[bo]:"ACESFilmic",[Eo]:"AgX",[Ao]:"Neutral",[To]:"Custom"};function mm(i,e){let t=pm[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wa=new D;function gm(){He.getLuminanceCoefficients(wa);let i=wa.x.toFixed(4),e=wa.y.toFixed(4),t=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function xm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ts(i){return i!==""}function Gc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(ym,Sm)}function Sm(i,e){let t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qo(t)}var Mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(i){return i.replace(Mm,bm)}function bm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Tm={[ps]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function Em(i){return Tm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Am={[Fi]:"ENVMAP_MODE_REFRACTION"};function wm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Am[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rm={[vo]:"ENVMAP_BLENDING_MULTIPLY",[ac]:"ENVMAP_BLENDING_MIX",[oc]:"ENVMAP_BLENDING_ADD"};function Cm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rm[i.combine]||"ENVMAP_BLENDING_NONE"}function Pm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Em(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wm(t),f=Cm(t),u=_m(t),d=xm(r),_=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ts).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(y=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Be.tonemapping_pars_fragment:"",t.toneMapping!==pn?mm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,fm("linearToOutputTexel",t.outputColorSpace),gm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Qo(a),a=Gc(a,t),a=kc(a,t),o=Qo(o),o=Gc(o,t),o=kc(o,t),a=Vc(a),o=Vc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+y+a,A=m+p+o,b=Oc(s,s.VERTEX_SHADER,S),R=Oc(s,s.FRAGMENT_SHADER,A);s.attachShader(_,b),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(R)||"",w=N.trim(),k=G.trim(),W=B.trim(),V=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,R);else{let X=zc(s,b,"vertex"),Q=zc(s,R,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+w+`
`+X+`
`+Q)}else w!==""?we("WebGLProgram: Program Info Log:",w):(k===""||W==="")&&(ee=!1);ee&&(I.diagnostics={runnable:V,programLog:w,vertexShader:{log:k,prefix:y},fragmentShader:{log:W,prefix:p}})}s.deleteShader(b),s.deleteShader(R),g=new Bi(s,_),M=vm(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,cm)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}var Im=0,jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=Im++,this.code=e,this.usedTimes=0}};function Lm(i){return i===Yn||i===ys||i===Ss}function Nm(i,e,t,n,s,r){let a=new es,o=new jo,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,F,I,N,G){let B=I.fog,w=N.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||k,W),ee=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&we("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,j=Q!==void 0?Q.length:0,Se=0;w.morphAttributes.position!==void 0&&(Se=1),w.morphAttributes.normal!==void 0&&(Se=2),w.morphAttributes.color!==void 0&&(Se=3);let Ne,J,pe,xe;if(ee){let de=gn[ee];Ne=de.vertexShader,J=de.fragmentShader}else{Ne=g.vertexShader,J=g.fragmentShader;let de=o.getVertexShaderStage(g),Je=o.getFragmentShaderStage(g);o.update(g,de,Je),pe=de.id,xe=Je.id}let Ee=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,Ce=!!g.map,Ze=!!g.matcap,Ke=!!V,Ge=Ke&&V.isPMREMTexture===!0,vt=!!g.aoMap,ct=!!g.lightMap,Dt=!!g.bumpMap&&g.wireframe===!1,it=!!g.normalMap,ln=!!g.displacementMap,pt=!!g.emissiveMap,Wt=!!g.metalnessMap,Xt=!!g.roughnessMap,qt=g.anisotropy>0,L=g.clearcoat>0,Yt=g.diffuseRoughness>0,et=g.dispersion>0,tt=g.retroreflectivity>0,ue=g.iridescence>0,ht=g.sheen>0,Ae=g.transmission>0,Le=qt&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,O=L&&!!g.clearcoatRoughnessMap,te=Yt&&!!g.diffuseRoughnessMap,$=ue&&!!g.iridescenceMap,se=ue&&!!g.iridescenceThicknessMap,ce=ht&&!!g.sheenColorMap,Y=ht&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ae=!!g.specularColorMap,C=!!g.specularIntensityMap,K=Ae&&!!g.transmissionMap,q=Ae&&!!g.thicknessMap,oe=!!g.gradientMap,ie=!!g.alphaMap,re=g.alphaTest>0,be=!!g.alphaHash,Oe=!!g.extensions,ne=pn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Te=Ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Fe={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Ne,fragmentShader:J,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ce,matcap:Ze,envMap:Ke,envMapMode:Ke&&V.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Te.length-1:null,envMapSize:Ge?Te[0].width:null,aoMap:vt,lightMap:ct,bumpMap:Dt,normalMap:it,displacementMap:ln,emissiveMap:pt,normalMapObjectSpace:it&&g.normalMapType===hc,normalMapTangentSpace:it&&g.normalMapType===Uo,packedNormalMap:it&&g.normalMapType===Uo&&Lm(g.normalMap.format),metalnessMap:Wt,roughnessMap:Xt,anisotropy:qt,anisotropyMap:Le,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:Yt,diffuseRoughnessMap:te,dispersion:et,retroreflection:tt,iridescence:ue,iridescenceMap:$,iridescenceThicknessMap:se,sheen:ht,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ae,specularIntensityMap:C,transmission:Ae,transmissionMap:K,thicknessMap:q,gradientMap:oe,opaque:g.transparent===!1&&g.blending===Ui&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:be,combine:g.combine,mapUv:Ce&&d(g.map.channel),aoMapUv:vt&&d(g.aoMap.channel),lightMapUv:ct&&d(g.lightMap.channel),bumpMapUv:Dt&&d(g.bumpMap.channel),normalMapUv:it&&d(g.normalMap.channel),displacementMapUv:ln&&d(g.displacementMap.channel),emissiveMapUv:pt&&d(g.emissiveMap.channel),metalnessMapUv:Wt&&d(g.metalnessMap.channel),roughnessMapUv:Xt&&d(g.roughnessMap.channel),anisotropyMapUv:Le&&d(g.anisotropyMap.channel),clearcoatMapUv:T&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(g.sheenRoughnessMap.channel),specularMapUv:Z&&d(g.specularMap.channel),specularColorMapUv:ae&&d(g.specularColorMap.channel),specularIntensityMapUv:C&&d(g.specularIntensityMap.channel),transmissionMapUv:K&&d(g.transmissionMap.channel),thicknessMapUv:q&&d(g.thicknessMap.channel),alphaMapUv:ie&&d(g.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(it||qt),vertexNormals:!!w.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!w.attributes.uv&&(Ce||ie),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||w.attributes.normal===void 0&&it===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:G.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&g.map.isVideoTexture===!0&&He.getTransfer(g.map.colorSpace)===Ye,decodeVideoTextureEmissive:pt&&g.emissiveMap.isVideoTexture===!0&&He.getTransfer(g.emissiveMap.colorSpace)===Ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===fn,flipSided:g.side===Nt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)M.push(F),M.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(p(M,g),m(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=u[g.type],F;if(M){let I=gn[M];F=Tc.clone(I.uniforms)}else F=g.uniforms;return F}function A(g,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new Pm(i,M,g,s),c.push(F),h.set(M,F)),F}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:E}}function Dm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,y,p,m){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=_,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=p,S.group=m),e++,S}function l(u,d,_,y,p,m,S){S.reversedDepth===!0&&(p=-p);let A=o(u,d,_,y,p,m);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(u,d,_,y,p,m){let S=o(u,d,_,y,p,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||Um),n.length>1&&n.sort(d||Wc),s.length>1&&s.sort(d||Wc)}function f(){for(let u=e,d=i.length;u<d;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Fm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xc,i.set(n,[a])):s>=r.length?(a=new Xc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Bm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zm=0;function Gm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function km(i){let e=new Om,t=Bm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new nt,a=new nt;function o(c){let h=0,f=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let d=0,_=0,y=0,p=0,m=0,S=0,A=0,b=0,R=0,E=0,g=0,M=0,F=0,I=0;c.sort(Gm);for(let G=0,B=c.length;G<B;G++){let w=c[G],k=w.color,W=w.intensity,V=w.distance,ee=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Yn?ee=w.shadow.map.texture:ee=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=k.r*W,f+=k.g*W,u+=k.b*W;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],W);I++}else if(w.isSunLight){let X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,j=t.get(w);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=ee;let Se=Q.getViewportCount();for(let Ne=0;Ne<Se;Ne++)n.sunShadowMatrix[y+Ne]=Q.getMatrix(Ne),n.sunShadowCascade[y+Ne]=Q._cascadeData[Ne];y+=Se,_++}n.sun[d]=X,d++}else if(w.isDirectionalLight){let X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,j=t.get(w);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=w.shadow.matrix,R++}n.directional[p]=X,p++}else if(w.isSpotLight){let X=e.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=V,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[S]=X;let Q=w.shadow;if(w.map&&(n.spotLightMap[M]=w.map,M++,Q.updateMatrices(w),w.castShadow&&F++),n.spotLightMatrix[S]=Q.matrix,w.castShadow){let j=t.get(w);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=ee,g++}S++}else if(w.isRectAreaLight){let X=e.get(w);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[A]=X,A++}else if(w.isPointLight){let X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let Q=w.shadow,j=t.get(w);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=w.shadow.matrix,E++}n.point[m]=X,m++}else if(w.isHemisphereLight){let X=e.get(w);X.skyColor.copy(w.color).multiplyScalar(W),X.groundColor.copy(w.groundColor).multiplyScalar(W),n.hemi[b]=X,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==A||N.hemiLength!==b||N.numSunShadows!==_||N.numDirectionalShadows!==R||N.numPointShadows!==E||N.numSpotShadows!==g||N.numSpotMaps!==M||N.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=m,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,N.sunLength=d,N.directionalLength=p,N.pointLength=m,N.spotLength=S,N.rectAreaLength=A,N.hemiLength=b,N.numSunShadows=_,N.numDirectionalShadows=R,N.numPointShadows=E,N.numSpotShadows=g,N.numSpotMaps=M,N.numLightProbes=I,n.version=zm++)}function l(c,h){let f=0,u=0,d=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let b=c[S];if(b.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(b.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function qc(i){let e=new km(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qc(i),e.set(s,[o])):r>=a.length?(o=new qc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`,Xm=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],qm=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Yc=new nt,bs=new D,Zo=new D;function Ym(i,e,t){let n=new ni,s=new Re,r=new Re,a=new rt,o=new Ar,l=new wr,c={},h=t.maxTextureSize,f={[qn]:Nt,[Nt]:qn,[fn]:fn},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Hm,fragmentShader:Wm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ut;_.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Lt(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(E,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Hl&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(si),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==this.type;B&&g.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(k=>k.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,k=E.length;w<k;w++){let W=E[w],V=W.shadow;if(V===void 0){we("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Di){if(W.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zt(s.x,s.y,{format:Yn,type:an,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new An(s.x,s.y,rn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=En,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt}else W.isPointLight?(V.map=new Es(s.x),V.map.depthTexture=new as(s.x,sn)):(V.map=new zt(s.x,s.y),V.map.depthTexture=new An(s.x,s.y,sn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=En,this.type===ps?(V.map.depthTexture.compareFunction=X?Oo:Fo,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=xt,V.map.depthTexture.magFilter=xt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,M);let j=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Se=0;Se<Q;Se++){let Ne=V.getCamera(Se);if(W.isPointLight){let J=V.camera,pe=V.matrix,xe=W.distance||J.far;xe!==J.far&&(J.far=xe,J.updateProjectionMatrix()),bs.setFromMatrixPosition(W.matrixWorld),J.position.copy(bs),Zo.copy(J.position),Zo.add(Xm[Se]),J.up.copy(qm[Se]),J.lookAt(Zo),J.updateMatrixWorld(),pe.makeTranslation(-bs.x,-bs.y,-bs.z),Yc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Yc,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(Se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(a)}n=V.getFrustum(Se),b(g,M,Ne,W,j,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&S(V,M),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,I,N)};function S(E,g){let M=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new zt(s.x,s.y,{format:Yn,type:an}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,M,d,y,null)}function A(E,g,M,F){let I=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)I=N;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=I.uuid,B=g.uuid,w=c[G];w===void 0&&(w={},c[G]=w);let k=w[B];k===void 0&&(k=I.clone(),w[B]=k,g.addEventListener("dispose",R)),I=k}if(I.visible=g.visible,I.wireframe=g.wireframe,F===Di?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=i.properties.get(I);G.light=M}return I}function b(E,g,M,F,I,N){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Di)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let w=e.update(E),k=E.material;if(Array.isArray(k)){let W=w.groups;for(let V=0,ee=W.length;V<ee;V++){let X=W[V],Q=k[X.materialIndex];if(Q&&Q.visible){let j=A(E,Q,F,N);E.onBeforeShadow(i,E,g,M,w,j,X),i.renderBufferDirect(M,null,w,j,E,X),E.onAfterShadow(i,E,g,M,w,j,X)}}}else if(k.visible){let W=A(E,k,F,N);E.onBeforeShadow(i,E,g,M,w,W,null),i.renderBufferDirect(M,null,w,W,E,null),E.onAfterShadow(i,E,g,M,w,W,null)}}let B=E.children;for(let w=0,k=B.length;w<k;w++)b(B[w],g,M,F,I,N)}function R(E){E.target.removeEventListener("dispose",R);for(let M in c){let F=c[M],I=E.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Zm(i,e){function t(){let C=!1,K=new rt,q=null,oe=new rt(0,0,0,0);return{setMask:function(ie){q!==ie&&!C&&(i.colorMask(ie,ie,ie,ie),q=ie)},setLocked:function(ie){C=ie},setClear:function(ie,re,be,Oe,ne){ne===!0&&(ie*=Oe,re*=Oe,be*=Oe),K.set(ie,re,be,Oe),oe.equals(K)===!1&&(i.clearColor(ie,re,be,Oe),oe.copy(K))},reset:function(){C=!1,q=null,oe.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,q=null,oe=null,ie=null;return{setReversed:function(re){if(K!==re){let be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),K=re;let Oe=ie;ie=null,this.setClear(Oe)}},getReversed:function(){return K},setTest:function(re){re?me(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(re){q!==re&&!C&&(i.depthMask(re),q=re)},setFunc:function(re){if(K&&(re=Sc[re]),oe!==re){switch(re){case er:i.depthFunc(i.NEVER);break;case tr:i.depthFunc(i.ALWAYS);break;case nr:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case ir:i.depthFunc(i.EQUAL);break;case sr:i.depthFunc(i.GEQUAL);break;case rr:i.depthFunc(i.GREATER);break;case ar:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=re}},setLocked:function(re){C=re},setClear:function(re){ie!==re&&(ie=re,K&&(re=1-re),i.clearDepth(re))},reset:function(){C=!1,q=null,oe=null,ie=null,K=!1}}}function s(){let C=!1,K=null,q=null,oe=null,ie=null,re=null,be=null,Oe=null,ne=null;return{setTest:function(Te){C||(Te?me(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Te){K!==Te&&!C&&(i.stencilMask(Te),K=Te)},setFunc:function(Te,Fe,de){(q!==Te||oe!==Fe||ie!==de)&&(i.stencilFunc(Te,Fe,de),q=Te,oe=Fe,ie=de)},setOp:function(Te,Fe,de){(re!==Te||be!==Fe||Oe!==de)&&(i.stencilOp(Te,Fe,de),re=Te,be=Fe,Oe=de)},setLocked:function(Te){C=Te},setClear:function(Te){ne!==Te&&(i.clearStencil(Te),ne=Te)},reset:function(){C=!1,K=null,q=null,oe=null,ie=null,re=null,be=null,Oe=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],y=null,p=!1,m=null,S=null,A=null,b=null,R=null,E=null,g=null,M=new We(0,0,0),F=0,I=!1,N=null,G=null,B=null,w=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ee>=2);let Q=null,j={},Se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),J=new rt().fromArray(Se),pe=new rt().fromArray(Ne);function xe(C,K,q,oe){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(C,re),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(K+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Ee={};Ee[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(Ti),Dt(!1),it(fo),me(i.CULL_FACE),vt(si);function me(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ue(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function at(C,K){return u[C]!==K?(i.bindFramebuffer(C,K),u[C]=K,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ce(C,K){let q=_,oe=!1;if(C){q=d.get(K),q===void 0&&(q=[],d.set(K,q));let ie=C.textures;if(q.length!==ie.length||q[0]!==i.COLOR_ATTACHMENT0){for(let re=0,be=ie.length;re<be;re++)q[re]=i.COLOR_ATTACHMENT0+re;q.length=ie.length,oe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,oe=!0);oe&&i.drawBuffers(q)}function Ze(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Ke={[Rn]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[Xl]:i.FUNC_REVERSE_SUBTRACT};Ke[ql]=i.MIN,Ke[Yl]=i.MAX;let Ge={[Zl]:i.ZERO,[ri]:i.ONE,[Jl]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[tc]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[$l]:i.DST_ALPHA,[Kl]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[ec]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[nc]:i.CONSTANT_COLOR,[ic]:i.ONE_MINUS_CONSTANT_COLOR,[sc]:i.CONSTANT_ALPHA,[rc]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,K,q,oe,ie,re,be,Oe,ne,Te){if(C===si){p===!0&&(Ue(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),C!==Gr){if(C!==m||Te!==I){if((S!==Rn||R!==Rn)&&(i.blendEquation(i.FUNC_ADD),S=Rn,R=Rn),Te)switch(C){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case go:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",C);break}else switch(C){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case go:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",C);break}A=null,b=null,E=null,g=null,M.set(0,0,0),F=0,m=C,I=Te}return}ie=ie||K,re=re||q,be=be||oe,(K!==S||ie!==R)&&(i.blendEquationSeparate(Ke[K],Ke[ie]),S=K,R=ie),(q!==A||oe!==b||re!==E||be!==g)&&(i.blendFuncSeparate(Ge[q],Ge[oe],Ge[re],Ge[be]),A=q,b=oe,E=re,g=be),(Oe.equals(M)===!1||ne!==F)&&(i.blendColor(Oe.r,Oe.g,Oe.b,ne),M.copy(Oe),F=ne),m=C,I=!1}function ct(C,K){C.side===fn?Ue(i.CULL_FACE):me(i.CULL_FACE);let q=C.side===Nt;K&&(q=!q),Dt(q),C.blending===Ui&&C.transparent===!1?vt(si):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let oe=C.stencilWrite;o.setTest(oe),oe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),pt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function it(C){C!==kl?(me(i.CULL_FACE),C!==G&&(C===fo?i.cullFace(i.BACK):C===Vl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),G=C}function ln(C){C!==B&&(V&&i.lineWidth(C),B=C)}function pt(C,K,q){C?(me(i.POLYGON_OFFSET_FILL),(w!==K||k!==q)&&(w=K,k=q,a.getReversed()&&(K=-K,q=-q),i.polygonOffset(K,q))):Ue(i.POLYGON_OFFSET_FILL)}function Wt(C){C?me(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Xt(C){C===void 0&&(C=i.TEXTURE0+W-1),Q!==C&&(i.activeTexture(C),Q=C)}function qt(C,K,q){q===void 0&&(Q===null?q=i.TEXTURE0+W-1:q=Q);let oe=j[q];oe===void 0&&(oe={type:void 0,texture:void 0},j[q]=oe),(oe.type!==C||oe.texture!==K)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(C,K||Ee[C]),oe.type=C,oe.texture=K)}function L(){let C=j[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function tt(){try{i.texSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function ue(){try{i.texSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Le(){try{i.texStorage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function T(){try{i.texStorage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function te(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function $(C,K){f[C]!==K&&(i.pixelStorei(C,K),f[C]=K)}function se(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function ce(C){pe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function Y(C,K){let q=c.get(K);q===void 0&&(q=new WeakMap,c.set(K,q));let oe=q.get(C);oe===void 0&&(oe=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,oe,oe),q.set(C,oe))}function Z(C,K,q){let ie=c.get(K).get(C);l[ie]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,q),l[ie]=q)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,j={},u={},l={},d=new WeakMap,_=[],y=null,p=!1,m=null,S=null,A=null,b=null,R=null,E=null,g=null,M=new We(0,0,0),F=0,I=!1,N=null,G=null,B=null,w=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ue,bindFramebuffer:at,drawBuffers:Ce,useProgram:Ze,setBlending:vt,setMaterial:ct,setFlipSided:Dt,setCullFace:it,setLineWidth:ln,setPolygonOffset:pt,setScissorTest:Wt,activeTexture:Xt,bindTexture:qt,unbindTexture:L,compressedTexImage2D:Yt,compressedTexImage3D:et,texImage2D:x,texImage3D:O,pixelStorei:$,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Le,texStorage3D:T,texSubImage2D:tt,texSubImage3D:ue,compressedTexSubImage2D:ht,compressedTexSubImage3D:Ae,scissor:se,viewport:ce,reset:ae}}function Jm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,y=new FinalizationRegistry(T=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return p?new OffscreenCanvas(T,x):Ei("canvas")}function S(T,x,O){let te=1,$=Le(T);if(($.width>O||$.height>O)&&(te=O/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(te*$.width),ce=Math.floor(te*$.height);u===void 0&&(u=m(se,ce));let Y=x?m(se,ce):u;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(T,0,0,se,ce),we("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+se+"x"+ce+")."),Y}else return"data"in T&&we("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function A(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,O,te,$,se=!1){if(T!==null){if(i[T]!==void 0)return i[T];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),O===i.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),O===i.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),O===i.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=se?$i:He.getTransfer($);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Z===Ye?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),O===i.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(T,x){let O;return T?x===null||x===sn||x===oi?O=i.DEPTH24_STENCIL8:x===rn?O=i.DEPTH32F_STENCIL8:x===Oi&&(O=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===sn||x===oi?O=i.DEPTH_COMPONENT24:x===rn?O=i.DEPTH_COMPONENT32F:x===Oi&&(O=i.DEPTH_COMPONENT16),O}function M(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==xt&&T.minFilter!==Pt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function F(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),y.register(T,x,x)}function I(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(T){B(T.target)}function G(T){w(T.target)}function B(T){T.removeEventListener("dispose",N),I(T),W(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function w(T){T.removeEventListener("dispose",G),I(T),ee(T)}function k(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?w(x):B(x))}_.clear(),f.clear()}function W(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,te=d.get(O);if(te){let $=te[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(T),Object.keys(te).length===0&&d.delete(O)}n.remove(T)}function V(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,te=d.get(O);delete te[x.__cacheKey],a.memory.textures--}function ee(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&B(O),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let se=0;se<x.__webglFramebuffer[$].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[$][se]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=T.textures;for(let $=0,se=te.length;$<se;$++){let ce=n.get(te[$]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[$])}n.remove(T)}let X=0;function Q(){X=0}function j(){return X}function Se(T){X=T}function Ne(){let T=X;return T>=s.maxTextures&&we("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function pe(T,x){let O=n.get(T);if(T.isVideoTexture&&ht(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let te=T.image;if(te===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function xe(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ct(O,T,x);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Ee(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ct(O,T,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function me(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Dt(O,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Ue={[or]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},at={[xt]:i.NEAREST,[lc]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},Ce={[dc]:i.NEVER,[Bo]:i.ALWAYS,[fc]:i.LESS,[Fo]:i.LEQUAL,[pc]:i.EQUAL,[Oo]:i.GEQUAL,[mc]:i.GREATER,[gc]:i.NOTEQUAL};function Ze(T,x){if(x.type===rn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Pt||x.magFilter===Hr||x.magFilter===ms||x.magFilter===Cn||x.minFilter===Pt||x.minFilter===Hr||x.minFilter===ms||x.minFilter===Cn)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ue[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ue[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ue[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,at[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,at[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xt||x.minFilter!==ms&&x.minFilter!==Cn||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),F(x));let te=x.source,$=d.get(te);$===void 0&&($={},d.set(te,$));let se=J(x);if(se!==T.__cacheKey){$[se]===void 0&&($[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[se].usedTimes++;let ce=$[T.__cacheKey];ce!==void 0&&($[T.__cacheKey].usedTimes--,ce.usedTimes===0&&V(x)),T.__cacheKey=se,T.__webglTexture=$[se].texture}return O}function Ge(T,x,O){return Math.floor(Math.floor(T/O)/x)}function vt(T,x,O,te){let se=T.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,te,x.data);else{se.sort((C,K)=>C.start-K.start);let ce=0;for(let C=1;C<se.length;C++){let K=se[ce],q=se[C],oe=K.start+K.count,ie=Ge(q.start,x.width,4),re=Ge(K.start,x.width,4);q.start<=oe+1&&ie===re&&Ge(q.start+q.count-1,x.width,4)===ie?K.count=Math.max(K.count,q.start+q.count-K.start):(++ce,se[ce]=q)}se.length=ce+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,K=se.length;C<K;C++){let q=se[C],oe=Math.floor(q.start/4),ie=Math.ceil(q.count/4),re=oe%x.width,be=Math.floor(oe/x.width),Oe=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,re,be,Oe,ne,O,te,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function ct(T,x,O){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let $=Ke(T,x),se=x.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+O);let ce=n.get(se);if(se.version!==ce.__version||$===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=He.getPrimaries(He.workingColorSpace),Te=x.colorSpace===In?null:He.getPrimaries(x.colorSpace),Fe=x.colorSpace===In||ne===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=S(x.image,!1,s.maxTextureSize);Z=Ae(x,Z);let ae=r.convert(x.format,x.colorSpace),C=r.convert(x.type),K=E(x.internalFormat,ae,C,x.normalized,x.colorSpace,x.isVideoTexture);Ze(te,x);let q,oe=x.mipmaps,ie=x.isVideoTexture!==!0,re=ce.__version===void 0||$===!0,be=se.dataReady,Oe=M(x,Z);if(x.isDepthTexture)K=g(x.format===Pn,x.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,K,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,K,Z.width,Z.height,0,ae,C,null));else if(x.isDataTexture)if(oe.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,Oe,K,oe[0].width,oe[0].height);for(let ne=0,Te=oe.length;ne<Te;ne++)q=oe[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,C,q.data):t.texImage2D(i.TEXTURE_2D,ne,K,q.width,q.height,0,ae,C,q.data);x.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,Oe,K,Z.width,Z.height),be&&vt(x,Z,ae,C)):t.texImage2D(i.TEXTURE_2D,0,K,Z.width,Z.height,0,ae,C,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,K,oe[0].width,oe[0].height,Z.depth);for(let ne=0,Te=oe.length;ne<Te;ne++)if(q=oe[ne],x.format!==on)if(ae!==null)if(ie){if(be)if(x.layerUpdates.size>0){let Fe=qo(q.width,q.height,x.format,x.type);for(let de of x.layerUpdates){let Je=q.data.subarray(de*Fe/q.data.BYTES_PER_ELEMENT,(de+1)*Fe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,de,q.width,q.height,1,ae,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,ae,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,K,q.width,q.height,Z.depth,0,q.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,ae,C,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,K,q.width,q.height,Z.depth,0,ae,C,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,Oe,K,oe[0].width,oe[0].height);for(let ne=0,Te=oe.length;ne<Te;ne++)q=oe[ne],x.format!==on?ae!==null?ie?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,K,q.width,q.height,0,q.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,C,q.data):t.texImage2D(i.TEXTURE_2D,ne,K,q.width,q.height,0,ae,C,q.data)}else if(x.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,K,Z.width,Z.height,Z.depth),be)if(x.layerUpdates.size>0){let ne=qo(Z.width,Z.height,x.format,x.type);for(let Te of x.layerUpdates){let Fe=Z.data.subarray(Te*ne/Z.data.BYTES_PER_ELEMENT,(Te+1)*ne/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,Z.width,Z.height,1,ae,C,Fe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ae,C,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,ae,C,Z.data);else if(x.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,Oe,K,Z.width,Z.height,Z.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ae,C,Z.data)):t.texImage3D(i.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,ae,C,Z.data);else if(x.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,Oe,K,Z.width,Z.height);else{let ne=Z.width,Te=Z.height;for(let Fe=0;Fe<Oe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,K,ne,Te,0,ae,C,null),ne>>=1,Te>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Z.parentNode!==ne){ne.appendChild(Z),f.add(x),ne.onpaint=Te=>{let Fe=Te.changedElements;for(let de of f)Fe.includes(de.image)&&(de.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Fe=i.RGBA,de=i.RGBA,Je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,de,Je,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ie&&re){let ne=Le(oe[0]);t.texStorage2D(i.TEXTURE_2D,Oe,K,ne.width,ne.height)}for(let ne=0,Te=oe.length;ne<Te;ne++)q=oe[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,C,q):t.texImage2D(i.TEXTURE_2D,ne,K,ae,C,q);x.generateMipmaps=!1}else if(ie){if(re){let ne=Le(Z);t.texStorage2D(i.TEXTURE_2D,Oe,K,ne.width,ne.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,C,Z)}else t.texImage2D(i.TEXTURE_2D,0,K,ae,C,Z);A(x)&&x.mipmapsAutoUpdate===!0&&b(te),ce.__version=se.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Dt(T,x,O){if(x.image.length!==6)return;let te=Ke(T,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let se=n.get($);if($.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+O);let ce=He.getPrimaries(He.workingColorSpace),Y=x.colorSpace===In?null:He.getPrimaries(x.colorSpace),Z=x.colorSpace===In||ce===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ae=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,K=[];for(let de=0;de<6;de++)!ae&&!C?K[de]=S(x.image[de],!0,s.maxCubemapSize):K[de]=C?x.image[de].image:x.image[de],K[de]=Ae(x,K[de]);let q=K[0],oe=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),re=E(x.internalFormat,oe,ie,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,Oe=se.__version===void 0||te===!0,ne=$.dataReady,Te=M(x,q);Ze(i.TEXTURE_CUBE_MAP,x);let Fe;if(x.isDepthTexture){if(re=g(x.format===Pn,x.type),Oe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,q.width,q.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,q.width,q.height,0,oe,ie,null)}else if(ae){be&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,re,q.width,q.height);for(let de=0;de<6;de++){Fe=K[de].mipmaps;for(let Je=0;Je<Fe.length;Je++){let mt=Fe[Je];x.format!==on?oe!==null?be?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,mt.width,mt.height,oe,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,mt.width,mt.height,0,mt.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,mt.width,mt.height,oe,ie,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,mt.width,mt.height,0,oe,ie,mt.data)}}}else{if(Fe=x.mipmaps,be&&Oe){Fe.length>0&&Te++;let de=Le(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,re,de.width,de.height)}for(let de=0;de<6;de++)if(C){be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,K[de].width,K[de].height,oe,ie,K[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,K[de].width,K[de].height,0,oe,ie,K[de].data);for(let Je=0;Je<Fe.length;Je++){let Ln=Fe[Je].image[de].image;be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,Ln.width,Ln.height,oe,ie,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,Ln.width,Ln.height,0,oe,ie,Ln.data)}}else{be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,ie,K[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,oe,ie,K[de]);for(let Je=0;Je<Fe.length;Je++){let mt=Fe[Je];be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,oe,ie,mt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,oe,ie,mt.image[de])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function it(T,x,O,te,$,se){let ce=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),Z=E(O.internalFormat,ce,Y,O.normalized,O.colorSpace),ae=n.get(x),C=n.get(O);if(C.__renderTarget=x,!ae.__hasExternalTextures){let K=Math.max(1,x.width>>se),q=Math.max(1,x.height>>se);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,se,Z,K,q,x.depth,0,ce,Y,null):t.texImage2D($,se,Z,K,q,0,ce,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,C.__webglTexture,0,tt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,$,C.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let te=x.depthTexture,$=te&&te.isDepthTexture?te.type:null,se=g(x.stencilBuffer,$),ce=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),se,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{let te=x.textures;for(let $=0;$<te.length;$++){let se=te[$],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),Z=E(se.internalFormat,ce,Y,se.normalized,se.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),Z,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(T,x,O){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let se=te?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),te?me(x.depthTexture,0):pe(x.depthTexture,0);let ce=$.__webglTexture,Y=tt(x),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ae=x.depthTexture.format===Pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Z,ce,0);else if(x.depthTexture.format===Pn)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=te}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)pt(x.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?pt(x.__webglFramebuffer[0],T,0):pt(x.__webglFramebuffer,T,0);else if(O){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),ln(x.__webglDepthbuffer[te],T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ln(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(T,x,O){let te=n.get(T);x!==void 0&&it(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Wt(T)}function qt(T){let x=T.texture,O=n.get(T),te=n.get(x);T.addEventListener("dispose",G),F(T);let $=T.textures,se=T.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),se){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)O.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Y=0,Z=$.length;Y<Z;Y++){let ae=n.get($[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ue(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ae=r.convert(Z.format,Z.colorSpace),C=r.convert(Z.type),K=E(Z.internalFormat,ae,C,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),q=tt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ln(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)it(O.__webglFramebuffer[Y][Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else it(O.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,Z=$.length;Y<Z;Y++){let ae=$[Y],C=n.get(ae),K=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,C.__webglTexture),Ze(K,ae),it(O.__webglFramebuffer,T,ae,i.COLOR_ATTACHMENT0+Y,K,0),A(ae)&&b(K)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Ze(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)it(O.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,Y,Z);else it(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Y,0);A(x)?b(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Wt(T)}function L(T){let x=T.textures;for(let O=0,te=x.length;O<te;O++){let $=x[O];if(A($)&&$.mipmapsAutoUpdate===!0){let se=R(T),ce=n.get($).__webglTexture;t.bindTexture(se,ce),b(se),t.unbindTexture()}}}let Yt=[];function et(T){if(T.samples>0){if(ue(T)===!1){let x=T.textures,O=T.width,te=T.height,$=i.COLOR_BUFFER_BIT,se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),Y=x.length>1;if(Y)for(let ae=0;ae<x.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<x.length;ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let C=n.get(x[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,te,0,0,O,te,$,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Yt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<x.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let C=n.get(x[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function tt(T){return Math.min(s.maxSamples,T.samples)}function ue(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ht(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ae(T,x){let O=T.colorSpace,te=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ki&&O!==In&&(He.getTransfer(O)===Ye?(te!==on||$!==Vt)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",O)),x}function Le(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=Se,this.setTexture2D=pe,this.setTexture2DArray=xe,this.setTexture3D=Ee,this.setTextureCube=me,this.rebindTextures=Xt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ue,this.dispose=k}function Km(i,e){function t(n,s=In){let r,a=He.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===Xr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Po)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Io)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ro)return i.BYTE;if(n===Co)return i.SHORT;if(n===Oi)return i.UNSIGNED_SHORT;if(n===Wr)return i.INT;if(n===sn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Lo)return i.ALPHA;if(n===No)return i.RGB;if(n===on)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Pn)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===Yr)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===Zr)return i.RG_INTEGER;if(n===Jr)return i.RGBA_INTEGER;if(n===gs||n===_s||n===xs||n===vs)if(a===Ye)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===$r||n===Qr||n===jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ys||n===ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===ta)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ia)return r.COMPRESSED_R11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ys)return r.COMPRESSED_RG11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xa)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Sa||n===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ba||n===Ta||n===Ss||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ss)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:$m,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,_=null,y=typeof XRWebGLBinding<"u",p=new tl,m={},S=t.getContextAttributes(),A=null,b=null,R=[],E=[],g=new Re,M=null,F=null,I=new Rt;I.viewport=new rt;let N=new Rt;N.viewport=new rt;let G=[I,N],B=new zr,w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=R[J];return pe===void 0&&(pe=new Ri,R[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=R[J];return pe===void 0&&(pe=new Ri,R[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=R[J];return pe===void 0&&(pe=new Ri,R[J]=pe),pe.getHandSpace()};function W(J){let pe=E.indexOf(J.inputSource);if(pe===-1)return;let xe=R[pe];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||a),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<R.length;J++){let pe=E[J];pe!==null&&(E[J]=null,R[J].disconnect(pe))}w=null,k=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(A),d=null,u=null,f=null,s=null,b=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?Pn:En,Ee=S.stencil?oi:sn);let Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new zt(u.textureWidth,u.textureHeight,{format:on,type:Vt,depthTexture:new An(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zt(d.framebufferWidth,d.framebufferHeight,{format:on,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(J){for(let pe=0;pe<J.removed.length;pe++){let xe=J.removed[pe],Ee=E.indexOf(xe);Ee>=0&&(E[Ee]=null,R[Ee].disconnect(xe))}for(let pe=0;pe<J.added.length;pe++){let xe=J.added[pe],Ee=E.indexOf(xe);if(Ee===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=E.length){E.push(xe),Ee=Ue;break}else if(E[Ue]===null){E[Ue]=xe,Ee=Ue;break}if(Ee===-1)break}let me=R[Ee];me&&me.connect(xe)}}function X(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,xe=J.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),B.near=N.near=I.near=pe,B.far=N.far=I.far=xe,(w!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),w=B.near,k=B.far),B.layers.mask=J.layers.mask|6,I.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let Ee=J.parent,me=B.cameras;X(B,Ee);for(let Ue=0;Ue<me.length;Ue++)X(me[Ue],Ee);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,B,Ee)};function Q(J,pe,xe){xe===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let j=null;function Se(J,pe){if(h=pe.getViewerPose(c||a),_=pe,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ee=!1;xe.length!==B.cameras.length&&(B.cameras.length=0,Ee=!0);for(let Ce=0;Ce<xe.length;Ce++){let Ze=xe[Ce],Ke=null;if(d!==null)Ke=d.getViewport(Ze);else{let vt=f.getViewSubImage(u,Ze);Ke=vt.viewport,Ce===0&&(e.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(b))}let Ge=G[Ce];Ge===void 0&&(Ge=new Rt,Ge.layers.enable(Ce),Ge.viewport=new rt,G[Ce]=Ge),Ge.matrix.fromArray(Ze.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ze.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ce===0&&(B.matrix.copy(Ge.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ee===!0&&B.cameras.push(Ge)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ce=f.getDepthInformation(xe[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,s.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<xe.length;Ce++){let Ze=xe[Ce].camera;if(Ze){let Ke=m[Ze];Ke||(Ke=new os,m[Ze]=Ke);let Ge=f.getCameraImage(Ze);Ke.sourceTexture=Ge}}}}for(let xe=0;xe<R.length;xe++){let Ee=E[xe],me=R[xe];Ee!==null&&me!==void 0&&me.update(Ee,pe,c||a)}j&&j(J,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),_=null}let Ne=new Zc;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},jm=new nt,sh=new Ie;sh.set(-1,0,0,0,1,0,0,0,1);function eg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ho(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),A=S.envMap,b=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,e,t,n){let s={},r={};function a(S,A){let b=A.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",p));let R=A.program;n.updateUBOMapping(S,R);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let A=i.createBuffer(),b=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],b=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,g=b.length;E<g;E++){let M=b[E];if(Array.isArray(M))for(let F=0,I=M.length;F<I;F++)h(M[F],E,F,R);else h(M,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,b,R){if(u(S,A,b,R)===!0){let E=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let F=0;F<g.length;F++){let I=g[F],N=y(I,!0);f(I,S.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function f(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function u(S,A,b,R){let E=S.value,g=A+"_"+b;if(Array.isArray(E)){R[g]===void 0&&(R[g]=[]);let M=R[g],F=!1;for(let I=0;I<E.length;I++)d(E[I],M,I)===!0&&(F=!0);return F}return d(E,R,g)}function d(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let R=A[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){let A=S.uniforms,b=0,R=16;for(let g=0,M=A.length;g<M;g++){let F=Array.isArray(A[g])?A[g]:[A[g]];for(let I=0,N=F.length;I<N;I++){let G=F[I],B=Array.isArray(G.value)?G.value:[G.value],w=Array.isArray(A[g])||Array.isArray(G.value),k=b;for(let V=0,ee=B.length;V<ee;V++){let X=B[V],Q=y(X,w),j=b%R,Se=j%Q.boundary,Ne=j+Se;b+=Se,Ne!==0&&R-Ne<Q.storage&&(b+=R-Ne),V===0&&(k=b),b+=Q.storage}let W=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new W((b-k)/Float32Array.BYTES_PER_ELEMENT),G.__offset=k}}let E=b%R;return E>0&&(b+=R-E),S.__size=b,S.__cache={},this}function y(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):we("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let A=S.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function ig(){return mn===null&&(mn=new mr(ng,16,16,Yn,an),mn.name="DFG_LUT",mn.minFilter=Pt,mn.magFilter=Pt,mn.wrapS=hn,mn.wrapT=hn,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Ca=class{constructor(e={}){let{canvas:t=xc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Vt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=d,p=new Set([Jr,Zr,Yr]),m=new Set([Vt,sn,Oi,oi,Xr,qr]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,E=null,g=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,G=null,B=null,w=null,k=null;this._outputColorSpace=Bt;let W=0,V=0,ee=null,X=-1,Q=null,j=new rt,Se=new rt,Ne=null,J=new We(0),pe=0,xe=t.width,Ee=t.height,me=1,Ue=null,at=null,Ce=new rt(0,0,xe,Ee),Ze=new rt(0,0,xe,Ee),Ke=!1,Ge=new ni,vt=new gr,ct=!1,Dt=!1,it=new nt,ln=new D,pt=new rt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function qt(){return ee===null?me:1}let L=n;function Yt(v,P){return t.getContext(v,P)}let et,tt,ue,ht,Ae,Le,T,x,O,te,$,se,ce,Y,Z,ae,C,K,q,oe,ie,re,be;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let P="webgl2";if(L=Yt(P,v),L===null)throw Yt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(v){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe("WebGLRenderer: "+v.message),v}function Oe(){et=new pp(L),et.init(),ie=new Km(L,et),tt=new ip(L,et,e,ie),ue=new Zm(L,et),tt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),B=L.createFramebuffer(),w=L.createFramebuffer(),k=L.createFramebuffer(),ht=new _p(L),Ae=new Dm,Le=new Jm(L,et,ue,Ae,tt,ie,ht),T=new fp(I),x=new xu(L),re=new tp(L,x),O=new mp(L,x,ht,re),te=new vp(L,O,x,re,ht),K=new xp(L,tt,Le),Z=new sp(Ae),$=new Nm(I,T,et,tt,re,Z),se=new eg(I,Ae),ce=new Fm,Y=new Vm(et),C=new ep(I,T,ue,te,_,l),ae=new Ym(I,te,tt),be=new tg(L,ht,tt,ue),q=new np(L,et,ht),oe=new gp(L,et,ht),ht.programs=$.programs,I.capabilities=tt,I.extensions=et,I.properties=Ae,I.renderLists=ce,I.shadowMap=ae,I.state=ue,I.info=ht}y!==Vt&&(F=new Sp(y,t.width,t.height,o,s,r));let ne=new nl(I,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=et.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=et.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(v){v!==void 0&&(me=v,this.setSize(xe,Ee,!1))},this.getSize=function(v){return v.set(xe,Ee)},this.setSize=function(v,P,H=!0){if(ne.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=v,Ee=P,t.width=Math.floor(v*me),t.height=Math.floor(P*me),H===!0&&(t.style.width=v+"px",t.style.height=P+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(xe*me,Ee*me).floor()},this.setDrawingBufferSize=function(v,P,H){xe=v,Ee=P,me=H,t.width=Math.floor(v*H),t.height=Math.floor(P*H),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Vt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Ce)},this.setViewport=function(v,P,H,U){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,P,H,U),ue.viewport(j.copy(Ce).multiplyScalar(qt()).round())},this.getScissor=function(v){return v.copy(Ze)},this.setScissor=function(v,P,H,U){v.isVector4?Ze.set(v.x,v.y,v.z,v.w):Ze.set(v,P,H,U),ue.scissor(Se.copy(Ze).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(v){ue.setScissorTest(Ke=v)},this.setOpaqueSort=function(v){Ue=v},this.setTransparentSort=function(v){at=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,H=!0){let U=0;if(v){let z=!1;if(ee!==null){let he=ee.texture.format;z=p.has(he)}if(z){let he=ee.texture.type,_e=m.has(he),le=C.getClearColor(),ge=C.getClearAlpha(),Me=le.r,De=le.g,ke=le.b;_e?(S[0]=Me,S[1]=De,S[2]=ke,S[3]=ge,L.clearBufferuiv(L.COLOR,0,S)):(A[0]=Me,A[1]=De,A[2]=ke,A[3]=ge,L.clearBufferiv(L.COLOR,0,A))}else U|=L.COLOR_BUFFER_BIT}P&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),C.dispose(),ce.dispose(),Y.dispose(),Le.dispose(),Ae.dispose(),T.dispose(),te.dispose(),O.dispose(),re.dispose(),be.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",sl),ne.removeEventListener("sessionend",rl),Zn.stop()};function Te(v){v.preventDefault(),Go("WebGLRenderer: Context Lost."),N=!0}function Fe(){Go("WebGLRenderer: Context Restored."),N=!1;let v=ht.autoReset,P=ae.enabled,H=ae.autoUpdate,U=ae.needsUpdate,z=ae.type;Oe(),ht.autoReset=v,ae.enabled=P,ae.autoUpdate=H,ae.needsUpdate=U,ae.type=z}function de(v){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Je(v){let P=v.target;P.removeEventListener("dispose",Je),mt(P)}function mt(v){Ln(v),Ae.remove(v)}function Ln(v){let P=Ae.get(v).programs;P!==void 0&&(P.forEach(function(H){$.releaseProgram(H)}),v.isShaderMaterial&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,H,U,z,he){P===null&&(P=Wt);let _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,le=_h(v,P,H,U,z);ue.setMaterial(U,_e);let ge=H.index,Me=1;if(U.wireframe===!0){if(ge=O.getWireframeAttribute(H),ge===void 0)return;Me=2}let De=H.drawRange,ke=H.attributes.position,ve=De.start*Me,Ve=(De.start+De.count)*Me;he!==null&&(ve=Math.max(ve,he.start*Me),Ve=Math.min(Ve,(he.start+he.count)*Me)),ge!==null?(ve=Math.max(ve,0),Ve=Math.min(Ve,ge.count)):ke!=null&&(ve=Math.max(ve,0),Ve=Math.min(Ve,ke.count));let ot=Ve-ve;if(ot<0||ot===1/0)return;re.setup(z,U,le,H,ge);let Qe,$e=q;if(ge!==null&&(Qe=x.get(ge),$e=oe,$e.setIndex(Qe)),z.isMesh)U.wireframe===!0?(ue.setLineWidth(U.wireframeLinewidth*qt()),$e.setMode(L.LINES)):$e.setMode(L.TRIANGLES);else if(z.isLine){let Mt=U.linewidth;Mt===void 0&&(Mt=1),ue.setLineWidth(Mt*qt()),z.isLineSegments?$e.setMode(L.LINES):z.isLineLoop?$e.setMode(L.LINE_LOOP):$e.setMode(L.LINE_STRIP)}else z.isPoints?$e.setMode(L.POINTS):z.isSprite&&$e.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(et.get("WEBGL_multi_draw"))$e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Mt=z._multiDrawStarts,ye=z._multiDrawCounts,wt=z._multiDrawCount,qe=ge?x.get(ge).bytesPerElement:1,Jn=Ae.get(U).currentProgram.getUniforms();for(let bt=0;bt<wt;bt++)Jn.setValue(L,"_gl_DrawID",bt),$e.render(Mt[bt]/qe,ye[bt])}else if(z.isInstancedMesh)$e.renderInstances(ve,ot,z.count);else if(H.isInstancedBufferGeometry){let Mt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ye=Math.min(H.instanceCount,Mt);$e.renderInstances(ve,ot,ye)}else $e.render(ve,ot)};function il(v,P,H,U){G!==null&&v.isNodeMaterial&&G.setObject(U,v),ct===!0&&Z.setState(v,H,!1),v.transparent===!0&&v.side===fn&&v.forceSinglePass===!1?(v.side=Nt,v.needsUpdate=!0,ki(v,P,U),v.side=qn,v.needsUpdate=!0,ki(v,P,U),v.side=fn):ki(v,P,U)}this.compile=function(v,P,H=null){H===null&&(H=v),G!==null&&G.renderStart(v,P,H),E=Y.get(H),E.init(P),M.push(E),H.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,ct=Z.init(this.clippingPlanes,Dt),ct===!0&&Z.setGlobalState(this.clippingPlanes,P),G!==null&&ae.render(E.state.shadowsArray,H,P);let U=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let le=he[_e];il(le,H,P,z),U.add(le)}else il(he,H,P,z),U.add(he)}),E=M.pop(),G!==null&&G.renderEnd(),U},this.compileAsync=function(v,P,H=null){let U=this.compile(v,P,H);return new Promise(z=>{function he(){if(U.forEach(function(_e){let ge=Ae.get(_e).currentProgram;(ge===void 0||ge.isReady())&&U.delete(_e)}),U.size===0){z(v);return}setTimeout(he,10)}et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let La=null;function mh(v){La&&La(v)}function sl(){Zn.stop()}function rl(){Zn.start()}let Zn=new Zc;Zn.setAnimationLoop(mh),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(v){La=v,ne.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},ne.addEventListener("sessionstart",sl),ne.addEventListener("sessionend",rl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(v,P);let H=ne.enabled===!0&&ne.isPresenting===!0,U=F!==null&&(ee===null||H)&&F.begin(I,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,ee),E=Y.get(v,M.length),E.init(P),E.state.textureUnits=Le.getTextureUnits(),M.push(E),it.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?vt.setFromArrayCamera(P):Ge.setFromProjectionMatrix(it,Jt,P.reversedDepth),Dt=this.localClippingEnabled,ct=Z.init(this.clippingPlanes,Dt),R=ce.get(v,g.length),R.init(),g.push(R),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let _e=I.xr.getDepthSensingMesh();_e!==null&&Na(_e,P,-1/0,I.sortObjects)}Na(v,P,0,I.sortObjects),R.finish(),G!==null&&G.updateLights(E.state.lightsArray),I.sortObjects===!0&&R.sort(Ue,at),Xt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Xt&&C.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Z.beginShadows();let z=E.state.shadowsArray;if(ae.render(z,v,P),ct===!0&&Z.endShadows(),(U&&F.hasRenderPass())===!1){let _e=R.opaque,le=R.transmissive;if(E.setupLights(),P.isArrayCamera){let ge=P.cameras;if(le.length>0)for(let Me=0,De=ge.length;Me<De;Me++){let ke=ge[Me];ol(_e,le,v,ke)}Xt&&C.render(v);for(let Me=0,De=ge.length;Me<De;Me++){let ke=ge[Me];al(R,v,ke,ke.viewport)}}else le.length>0&&ol(_e,le,v,P),Xt&&C.render(v),al(R,v,P)}ee!==null&&V===0&&(Le.updateMultisampleRenderTarget(ee),Le.updateRenderTargetMipmap(ee)),U&&F.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),re.resetDefaultState(),X=-1,Q=null,M.pop(),M.length>0?(E=M[M.length-1],Le.setTextureUnits(E.state.textureUnits),ct===!0&&Z.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,G!==null&&G.renderEnd()};function Na(v,P,H,U){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let _e=P.isArrayCamera?vt:Ge;if(!v.frustumCulled||v.intersectsFrustum(_e)){U&&pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);let le=te.update(v),ge=v.material;ge.visible&&R.push(v,le,ge,H,pt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let _e=P.isArrayCamera?vt:Ge;if(!v.frustumCulled||v.intersectsFrustum(_e)){let le=te.update(v),ge=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),pt.copy(v.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),pt.copy(le.boundingSphere.center)),pt.applyMatrix4(v.matrixWorld).applyMatrix4(it)),Array.isArray(ge)){let Me=le.groups;for(let De=0,ke=Me.length;De<ke;De++){let ve=Me[De],Ve=ge[ve.materialIndex];Ve&&Ve.visible&&R.push(v,le,Ve,H,pt.z,ve,P)}}else ge.visible&&R.push(v,le,ge,H,pt.z,null,P)}}}let he=v.children;for(let _e=0,le=he.length;_e<le;_e++)Na(he[_e],P,H,U)}function al(v,P,H,U){let{opaque:z,transmissive:he,transparent:_e}=v;E.setupLightsView(H),ct===!0&&Z.setGlobalState(I.clippingPlanes,H),U&&ue.viewport(j.copy(U)),z.length>0&&ws(z,P,H),he.length>0&&ws(he,P,H),_e.length>0&&ws(_e,P,H),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ol(v,P,H,U){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){let ve=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new zt(1,1,{generateMipmaps:!0,type:ve?an:Vt,minFilter:Cn,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let he=E.state.transmissionRenderTarget[U.id],_e=U.viewport||j;he.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);let le=I.getRenderTarget(),ge=I.getActiveCubeFace(),Me=I.getActiveMipmapLevel();I.setRenderTarget(he),I.getClearColor(J),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),Xt&&C.render(H);let De=I.toneMapping;I.toneMapping=pn;let ke=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),ct===!0&&Z.setGlobalState(I.clippingPlanes,U),ws(v,H,U),Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he),et.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ve=0,ot=P.length;Ve<ot;Ve++){let Qe=P[Ve],{object:$e,geometry:Mt,material:ye,group:wt}=Qe;if(ye.side===fn&&$e.layers.test(U.layers)){let qe=ye.side;ye.side=Nt,ye.needsUpdate=!0,ll($e,H,U,Mt,ye,wt),ye.side=qe,ye.needsUpdate=!0,ve=!0}}ve===!0&&(Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he))}I.setRenderTarget(le,ge,Me),I.setClearColor(J,pe),ke!==void 0&&(U.viewport=ke),I.toneMapping=De}function ws(v,P,H){let U=P.isScene===!0?P.overrideMaterial:null;for(let z=0,he=v.length;z<he;z++){let _e=v[z],{object:le,geometry:ge,group:Me}=_e,De=_e.material;De.allowOverride===!0&&U!==null&&(De=U),le.layers.test(H.layers)&&ll(le,P,H,ge,De,Me)}}function ll(v,P,H,U,z,he){G!==null&&z.isNodeMaterial&&G.setObject(v,z),v.onBeforeRender(I,P,H,U,z,he),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(I,P,H,U,v,he),z.transparent===!0&&z.side===fn&&z.forceSinglePass===!1?(z.side=Nt,z.needsUpdate=!0,I.renderBufferDirect(H,P,U,z,v,he),z.side=qn,z.needsUpdate=!0,I.renderBufferDirect(H,P,U,z,v,he),z.side=fn):I.renderBufferDirect(H,P,U,z,v,he),v.onAfterRender(I,P,H,U,z,he)}function cl(v){let P=0;for(let H of v)H.texture!==null&&P++;return P}function ki(v,P,H){P.isScene!==!0&&(P=Wt);let U=Ae.get(v),z=E.state.lights,he=E.state.shadowsArray,_e=z.state.version,le=$.getParameters(v,z.state,he,P,H,E.state.lightProbeGridArray),ge=$.getProgramCacheKey(le),Me=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,U.fog=P.fog;let De=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=T.get(v.envMap||U.environment,De),U.envMapRotation=U.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Me===void 0&&(v.addEventListener("dispose",Je),Me=new Map,U.programs=Me,U.programVariants=new Map);let ke=Me.get(ge);if(ke!==void 0){if(U.currentProgram===ke&&U.lightsStateVersion===_e)return ul(v,le),ke}else le.uniforms=$.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,H,le),v.onBeforeCompile(le,I),ke=$.acquireProgram(le,ge),Me.set(ge,ke),U.uniforms=le.uniforms;let ve=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ve.clippingPlanes=Z.uniform),ul(v,le),U.needsLights=vh(v),U.lightsStateVersion=_e,U.needsLights&&(ve.ambientLightColor.value=z.state.ambient,ve.lightProbe.value=z.state.probe,ve.sunLights.value=z.state.sun,ve.sunLightShadows.value=z.state.sunShadow,ve.directionalLights.value=z.state.directional,ve.directionalLightShadows.value=z.state.directionalShadow,ve.spotLights.value=z.state.spot,ve.spotLightShadows.value=z.state.spotShadow,ve.rectAreaLights.value=z.state.rectArea,ve.ltc_1.value=z.state.rectAreaLTC1,ve.ltc_2.value=z.state.rectAreaLTC2,ve.pointLights.value=z.state.point,ve.pointLightShadows.value=z.state.pointShadow,ve.hemisphereLights.value=z.state.hemi,ve.sunShadowMatrix.value=z.state.sunShadowMatrix,ve.sunShadowCascade.value=z.state.sunShadowCascade,ve.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ve.spotLightMatrix.value=z.state.spotLightMatrix,ve.spotLightMap.value=z.state.spotLightMap,ve.pointShadowMatrix.value=z.state.pointShadowMatrix),U.numLightProbeGrids=cl(E.state.lightProbeGridArray),U.currentProgram=ke,U.uniformsList=null,ke}function gh(v,P,H,U,z){let he=Ae.get(v),_e=he.currentProgram.id+","+U+","+z,le=he.programVariants.get(_e);return le===void 0?(le=ki(v,P,H),he.programVariants.set(_e,le)):(he.currentProgram=le,he.uniformsList=null,he.outputColorSpace=U,he.toneMapping=z),le}function hl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Bi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function ul(v,P){let H=Ae.get(v);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function _h(v,P,H,U,z){P.isScene!==!0&&(P=Wt),Le.resetTextureUnits();let he=P.fog,_e=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?P.environment:null,le=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:He.workingColorSpace,ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Me=T.get(U.envMap||_e,ge),De=U.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ve=!!H.morphAttributes.position,Ve=!!H.morphAttributes.normal,ot=!!H.morphAttributes.color,Qe=pn;U.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Qe=I.toneMapping);let $e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=$e!==void 0?$e.length:0,ye=Ae.get(U),wt=E.state.lights;if(ct===!0&&(Dt===!0||v!==Q)){let st=v===Q&&U.id===X;Z.setState(U,v,st)}let qe=!1,Jn=!1;U.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==wt.state.version||z.isBatchedMesh&&ye.batching===!1||!z.isBatchedMesh&&ye.batching===!0||z.isBatchedMesh&&ye.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ye.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ye.instancing===!1||!z.isInstancedMesh&&ye.instancing===!0||z.isSkinnedMesh&&ye.skinning===!1||!z.isSkinnedMesh&&ye.skinning===!0||z.isInstancedMesh&&ye.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ye.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ye.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ye.instancingMorph===!1&&z.morphTexture!==null||ye.envMap!==Me||U.fog===!0&&ye.fog!==he||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Z.numPlanes||ye.numIntersection!==Z.numIntersection)||ye.vertexAlphas!==De||ye.vertexTangents!==ke||ye.morphTargets!==ve||ye.morphNormals!==Ve||ye.morphColors!==ot||ye.morphTargetsCount!==Mt||ye.numLightProbeGrids!==cl(E.state.lightProbeGridArray)?qe=!0:(ye.outputColorSpace!==le||ye.toneMapping!==Qe)&&(Jn=!0):(qe=!0,ye.__version=U.version);let bt=ye.currentProgram;(qe===!0||Jn===!0)&&(bt=Jn===!0?gh(U,P,z,le,Qe):ki(U,P,z),G&&U.isNodeMaterial&&G.onUpdateProgram(U,bt,ye));let Rs=!1,Nn=!1,Kn=!1,Xe=bt.getUniforms(),yt=ye.uniforms;if(ue.useProgram(bt.program)&&(Rs=!0,Nn=!0,Kn=!0),U.id!==X&&(X=U.id,Nn=!0),Rs||Q!==v){ue.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xe.setValue(L,"projectionMatrix",v.projectionMatrix),Xe.setValue(L,"viewMatrix",v.matrixWorldInverse);let gt=Xe.map.cameraPosition;gt!==void 0&&gt.setValue(L,ln.setFromMatrixPosition(v.matrixWorld)),tt.logarithmicDepthBuffer&&Xe.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Xe.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Nn=!0,Kn=!0)}if(ye.needsLights&&(wt.state.sunShadowMap.length>0&&Xe.setValue(L,"sunShadowMap",wt.state.sunShadowMap,Le),wt.state.directionalShadowMap.length>0&&Xe.setValue(L,"directionalShadowMap",wt.state.directionalShadowMap,Le),wt.state.spotShadowMap.length>0&&Xe.setValue(L,"spotShadowMap",wt.state.spotShadowMap,Le),wt.state.pointShadowMap.length>0&&Xe.setValue(L,"pointShadowMap",wt.state.pointShadowMap,Le)),z.isSkinnedMesh){Xe.setOptional(L,z,"bindMatrix"),Xe.setOptional(L,z,"bindMatrixInverse");let st=z.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Xe.setValue(L,"boneTexture",st.boneTexture,Le))}z.isBatchedMesh&&(Xe.setOptional(L,z,"batchingTexture"),Xe.setValue(L,"batchingTexture",z._matricesTexture,Le),Xe.setOptional(L,z,"batchingIdTexture"),Xe.setValue(L,"batchingIdTexture",z._indirectTexture,Le),Xe.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Xe.setValue(L,"batchingColorTexture",z._colorsTexture,Le));let $t=H.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&K.update(z,H,bt),(Nn||ye.receiveShadow!==z.receiveShadow)&&(ye.receiveShadow=z.receiveShadow,Xe.setValue(L,"receiveShadow",z.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&P.environment!==null&&(yt.envMapIntensity.value=P.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=ig()),Nn){if(Xe.setValue(L,"toneMappingExposure",I.toneMappingExposure),ye.needsLights&&xh(yt,Kn),he&&U.fog===!0&&se.refreshFogUniforms(yt,he),se.refreshMaterialUniforms(yt,U,me,Ee,E.state.transmissionRenderTarget[v.id]),ye.needsLights&&ye.numLightProbeGrids>0){let st=b,gt=0;for(let xn of E.state.lightProbeGridArray)xn.texture!==null&&(st.textures[gt]=xn.texture,st.min[gt]=xn.boundingBox.min,st.max[gt]=xn.boundingBox.max,st.resolution[gt]=xn.resolution,gt++);for(let xn in st)st[xn].length=gt;yt.probesSH.value=st.textures,yt.probesMin.value=st.min,yt.probesMax.value=st.max,yt.probesResolution.value=st.resolution}Bi.upload(L,hl(ye),yt,Le)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Bi.upload(L,hl(ye),yt,Le),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Xe.setValue(L,"center",z.center),Xe.setValue(L,"modelViewMatrix",z.modelViewMatrix),Xe.setValue(L,"normalMatrix",z.normalMatrix),Xe.setValue(L,"modelMatrix",z.matrixWorld),U.uniformsGroups!==void 0){let st=U.uniformsGroups;for(let gt=0,xn=st.length;gt<xn;gt++){let fl=st[gt];be.update(fl,bt),be.bind(fl,bt)}}return bt}function xh(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function vh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,P,H){let U=Ae.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ae.get(v.texture).__webglTexture=P,Ae.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:H,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let H=Ae.get(v);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,H=0){ee=v,W=P,V=H;let U=null,z=!1,he=!1;if(v){let le=Ae.get(v);if(le.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(L.FRAMEBUFFER,le.__webglFramebuffer),j.copy(v.viewport),Se.copy(v.scissor),Ne=v.scissorTest,ue.viewport(j),ue.scissor(Se),ue.setScissorTest(Ne),X=-1;return}else if(le.__webglFramebuffer===void 0)Le.setupRenderTarget(v);else if(le.__hasExternalTextures)Le.rebindTextures(v,Ae.get(v.texture).__webglTexture,Ae.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let De=v.depthTexture;if(le.__boundDepthTexture!==De){if(De!==null&&Ae.has(De)&&(v.width!==De.image.width||v.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(v)}}let ge=v.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(he=!0);let Me=Ae.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Me[P])?U=Me[P][H]:U=Me[P],z=!0):v.samples>0&&Le.useMultisampledRTT(v)===!1?U=Ae.get(v).__webglMultisampledFramebuffer:Array.isArray(Me)?U=Me[H]:U=Me,j.copy(v.viewport),Se.copy(v.scissor),Ne=v.scissorTest}else j.copy(Ce).multiplyScalar(me).floor(),Se.copy(Ze).multiplyScalar(me).floor(),Ne=Ke;if(H!==0&&(U=B),ue.bindFramebuffer(L.FRAMEBUFFER,U)&&ue.drawBuffers(v,U),ue.viewport(j),ue.scissor(Se),ue.setScissorTest(Ne),z){let le=Ae.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,H)}else if(he){let le=P;for(let ge=0;ge<v.textures.length;ge++){let Me=Ae.get(v.textures[ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ge,Me.__webglTexture,H,le)}}else if(v!==null&&H!==0){let le=Ae.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,le.__webglTexture,H)}X=-1};function dl(v){let P=Ae.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=tt.textureFormatReadable(v.format),P.__typeReadable=tt.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,H,U,z,he,_e,le=0){if(!(v&&v.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){ue.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Me=v.textures[le],De=Me.format,ke=Me.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ve=dl(Me);if(ve.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-U&&H>=0&&H<=v.height-z&&L.readPixels(P,H,U,z,ie.convert(De),ie.convert(ke),he)}finally{let Me=ee!==null?Ae.get(ee).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(v,P,H,U,z,he,_e,le=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(P>=0&&P<=v.width-U&&H>=0&&H<=v.height-z){ue.bindFramebuffer(L.FRAMEBUFFER,ge);let Me=v.textures[le],De=Me.format,ke=Me.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ve=dl(Me);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(P,H,U,z,ie.convert(De),ie.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ot=ee!==null?Ae.get(ee).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,ot);let Qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yc(L,Qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ve),L.deleteSync(Qe),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,H=0){let U=Math.pow(2,-H),z=Math.floor(v.image.width*U),he=Math.floor(v.image.height*U),_e=P!==null?P.x:0,le=P!==null?P.y:0;Le.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,_e,le,z,he),ue.unbindTexture()},this.copyTextureToTexture=function(v,P,H=null,U=null,z=0,he=0){let _e,le,ge,Me,De,ke,ve,Ve,ot,Qe=v.isCompressedTexture?v.mipmaps[he]:v.image;if(H!==null)_e=H.max.x-H.min.x,le=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,Me=H.min.x,De=H.min.y,ke=H.isBox3?H.min.z:0;else{let Xe=Math.pow(2,-z);_e=Math.floor(Qe.width*Xe),le=Math.floor(Qe.height*Xe),v.isDataArrayTexture?ge=Qe.depth:v.isData3DTexture?ge=Math.floor(Qe.depth*Xe):ge=1,Me=0,De=0,ke=0}U!==null?(ve=U.x,Ve=U.y,ot=U.z):(ve=0,Ve=0,ot=0);let $e=ie.convert(P.format),Mt=ie.convert(P.type),ye;P.isData3DTexture?(Le.setTexture3D(P,0),ye=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Le.setTexture2DArray(P,0),ye=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(P,0),ye=L.TEXTURE_2D),ue.activeTexture(L.TEXTURE0),ue.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ue.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ue.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let wt=ue.getParameter(L.UNPACK_ROW_LENGTH),qe=ue.getParameter(L.UNPACK_IMAGE_HEIGHT),Jn=ue.getParameter(L.UNPACK_SKIP_PIXELS),bt=ue.getParameter(L.UNPACK_SKIP_ROWS),Rs=ue.getParameter(L.UNPACK_SKIP_IMAGES);ue.pixelStorei(L.UNPACK_ROW_LENGTH,Qe.width),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe.height),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,Me),ue.pixelStorei(L.UNPACK_SKIP_ROWS,De),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let Nn=v.isDataArrayTexture||v.isData3DTexture,Kn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Xe=Ae.get(v),yt=Ae.get(P),$t=Ae.get(Xe.__renderTarget),st=Ae.get(yt.__renderTarget);ue.bindFramebuffer(L.READ_FRAMEBUFFER,$t.__webglFramebuffer),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let gt=0;gt<ge;gt++)Nn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(v).__webglTexture,z,ke+gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,he,ot+gt)),L.blitFramebuffer(Me,De,Me+_e,De+le,ve,Ve,ve+_e,Ve+le,L.DEPTH_BUFFER_BIT,L.NEAREST);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Ae.has(v)){let Xe=Ae.get(v),yt=Ae.get(P);ue.bindFramebuffer(L.READ_FRAMEBUFFER,w),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let $t=0;$t<ge;$t++)Nn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,z,ke+$t):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,z),Kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.__webglTexture,he,ot+$t):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,he),z!==0?L.blitFramebuffer(Me,De,Me+_e,De+le,ve,Ve,ve+_e,Ve+le,L.COLOR_BUFFER_BIT,L.NEAREST):Kn?L.copyTexSubImage3D(ye,he,ve,Ve,ot+$t,Me,De,_e,le):L.copyTexSubImage2D(ye,he,ve,Ve,Me,De,_e,le);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Kn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(ye,he,ve,Ve,ot,_e,le,ge,$e,Mt,Qe.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(ye,he,ve,Ve,ot,_e,le,ge,$e,Qe.data):L.texSubImage3D(ye,he,ve,Ve,ot,_e,le,ge,$e,Mt,Qe):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,ve,Ve,_e,le,$e,Mt,Qe.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,ve,Ve,Qe.width,Qe.height,$e,Qe.data):L.texSubImage2D(L.TEXTURE_2D,he,ve,Ve,_e,le,$e,Mt,Qe);ue.pixelStorei(L.UNPACK_ROW_LENGTH,wt),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,Jn),ue.pixelStorei(L.UNPACK_SKIP_ROWS,bt),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,Rs),he===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(ye),ue.unbindTexture()},this.initRenderTarget=function(v){Ae.get(v).__webglFramebuffer===void 0&&Le.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Le.setTextureCube(v,0):v.isData3DTexture?Le.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Le.setTexture2DArray(v,0):Le.setTexture2D(v,0),ue.unbindTexture()},this.resetState=function(){W=0,V=0,ee=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var rh="data:image/jpeg;base64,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88888s75uxNKpRWDpdwkG34KCv0888888888888888o4gc088c8088c888c88s48c8sc88I2hBgXTtlvUFSxSkBDCE84c8M8Ms008o880skI848888c8s88c80488888448888cEjanROCSeTk8IsItTc8888808c80888I8s8488888800c8848s40ks08888888888MYnXYayi3BKGN3EE8cc888s884kc88g888E8888884s08Q888888088088888888ssgytXzuulMaLEw88808s8888k8884o880c8880c8s88888888808c88888884w8884X/goOzX+Lrcc8888c888s848c88Q8c88c888888888448s888o8888888888888cXrj/0uJ/vrU8804s8088880448888088888s88848c888888c08c88888c880s8grElSEj8lNeQ888cc88888kc888s8888s8s8888808888888880888888s88888cFUObSaRZhvIK8888848808Q8888c88884888888Y8w888888884c88c88848884MXfaegSvSudbnk888888888s8848088888c888c8888888888s8888888888884oAsaU7iSYPyRmwLw8488888Y88M8888888c088s8888888888s88488808s48880gfPREqQ6ePL89trU0088888888888888880888c88088888888888848880888sco/8A9Sff05tCnawP0MDXsMPPOPPPPNPPPPPNPPPLJPGPPPLPNPPNPPGMd+zAQeLTMMx7QJpNgGZFpygPMDEPJCFOONssspMPHPPPONPPPPPPLKHPPPPPPOUdJeYAtnMnGAyZ7ls9Df6ngkyBZ5l+mf2PCPgeS1PPPPNPNPPPPPNPLOPPPPPPN4MNtNPPO7WfPLOv1+FrISJfPKDBCwXHhk92BLNM/PPPPLLPPPPPPPPPPPGPPPPPAhk7/wBvfDynnzxhdHuJYoiB9RWszzwYNWg4WNOwQpzzzzzzzxzzxzzzzzzzzzjzzytioks7MU7nTzzwdkUt+sU9vE2vzxw0xQQAundO+3xzzzzTzyyyjxzjzzzxzzzzzzxC5dvCwo2gTTzzjXwGABlVxkFXzzxyJdj7joD/AIP8c88884c8c08880088488888wf2rPt49HA3Z804z8kgROO7qC18885U8oCAqb8Hd8888880888888888Y88888884czw8NZYZ8cn886as4ozsst83Us80T58886zm8fR84888084888808888s888888stPs5g88Zoo4889K84s8vohc+e888ms8888eb9bV88888888888888cs888888488aH/1F20XvBX84Yeb88MckMrNc888WJ08848+1QY88888084888s88s808c88884onRZcMlekaF8+IK0BY0s4gwZqecsqupk1c408QH90888888s8Y48c88880M88888scsfmtyuMc88K49cs730IEAoLXgRIOfdTU808ceA888888884888888884s8884g880c6zT0s0/H7y8Yw0DZADDFBU8s3bL/0wl/S30440s4888888888888488888U4wQ8oZghy0wSLf5Q0ALcwy8jWkvAAlWqVj4mQbgUcQgs888888848808882mC53QI7QtY3yW9A0bK+UDHWkKWMUS1MQPN3U3SUgHMPigRkMS+67kd3808888s8sIcsM8ecaTUBZGwJgPCqGJXwlRilno57moc0GYOgAhmfUojyIDeMMsMM88888888888884YI8gAea4H+l5ghL8X+qNi1ADonvHFnHZskKy1cjAc4Q88888888s8888o0884840oQ1LSorYxkDEbN2knCmz9WC3/wl4h0SMrOnJCpkGH5wwk88888888888888884gLYGplp3buhIuSlXc+3NNuNRdokoQo+CT6K6eednjPOtG1HZ08888880888884888sZCk2Zin3rIRu56AeND2FX0msC2JTO/PA9njH+MRqtqT1Ms88UY88888888880888scIMxGsBeF8HiK0IFmMO+DsjDG6r8+3rCpul86zlMcsc8E0s880888888884888888848kMRzG+RaUkjXjyHwStfTNL94sOluDxAEEocs880888c888o88888888cs88s488888scMMZzOtngL45H+eTnCYaVK1AIM8sc8s888E888888808sc8888888448888888c84888sIERns1q0DDBaNuxEM88ss8888480808888s808888808c8488488884880cc4888884sMRjC+8uhIIcs0888o8888488s888888888808888844c88s8888880088s8488so8EsMEI880c0888808888Uwc888880c88888888888888888888888088888888888888888888888s8888888s888888888s8c888/8QAKxEBAAIABAQGAwEBAQEAAAAAAQARITFBUWFxkfAQgaGxwdEgUOFA8XAw/9oACAEDAQE/EP8A16pqR3f70JqRUKxcuPMmpK/dBLohhZzJo4H4fiYzmwHA7z44R7Bir8qBjmf7kJexTXMI6+WdtekA8KHI+X47plgx148YzzR9Zhhiw6/1jqn9xZAXklU2H3EUGsc2e+BoOXHymAADDauG/uRUHbWP97t9Yxrcj8OmjHBuPLY72j5ez754sT9sEReyohDWFJxgqlmVmgac1em260mFrDRvl57x2u39IzvIz45RFK4PO+X9iNXzwccu8OGpqaHlhryi43atiftAvCA6eFa4yoHeDGxrk8JboHTLHn5umRreAtIY+etN38RDtGuGmlcT3uLppwgGa1bjjQXtaulXEuILMfk9YYNLRjdOmd4VlxiGoD528ukMDs8e9N8DSJsqtnF76SrDdtdM4lfskcpUJQRrYzx2hU2D065+kWSzpxy022TgmsGslVhb67YZueWkTjrbDQ6fx5wJeI2Yoaxvk/U3DG6cjePBWA6MLmmAuOF/3084mlHfDhMRbS1aryOeXrM3ve7Da1psNyKM/wBgQhk3/feEzC4piFwrlh3yggV0L6ETWzAqubjj5V5sHXrVwrJ85gc0ZmP3jvdwZ4g+0B1Jj5f0l2XJntj78iNqK482MRGFL5m3P3IKjDYX7+8OFzZkHeWsfVWjdcJa4Zf9y4R/XBCMmLfg84NzlhnVaSzJV+X9750JLGG63Dr0IyoBwc+Y78iPiy8ImtXGGDLNd4k1zZ8Dbm67GGrMpZ6fX102ggazs071i3rQ4135Q1GzimHlsd4xBpY6Nt+/7MaYPO/X7rpZ1TFY5mGvZBDNF/zyiV+sJjsAFsHcpDD4r4gBW3Fr2710mPXIoXB4mVGWIrwMJi9Rm+QgLTlw2ve/7EmrQdPXPymKqtt+kHDj36cm7xyNMcTUYSCsl3358ePXeNeyMCJr251LQ4QZaXzjRvIWuJpZMVRSxx2xEyOFZe6gKrH274S30GV5cKzuYazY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";var Gi={transparent:!0,depthWrite:!1,blending:Gr,blendEquation:Rn,blendSrc:ri,blendDst:ri,blendSrcAlpha:ri,blendDstAlpha:ri};var _n=i=>Math.min(1,Math.max(0,i)),ah=i=>1-Math.pow(1-i,3),oh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ht=(i,e)=>i+Math.random()*(e-i);function rg(){let i=window.SNN_FORCE_INTRO||window.SNN_FORCE_3D;if(!i&&navigator.webdriver)return!1;try{let e=document.createElement("canvas"),t=e.getContext("webgl2")||e.getContext("webgl");if(!t)return!1;if(i)return!0;let n=t.getExtension("WEBGL_debug_renderer_info"),s=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):"";return!/swiftshader|llvmpipe|software|basic render|microsoft basic/i.test(s)}catch{return!1}}var ag=`
  attribute float aSeed;
  attribute float aSize;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSpeed;
  uniform float uHeight;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    vec3 p = position;
    float t = uTime * uSpeed * (0.3 + aSeed * 0.7);
    p.y = mod(p.y + t + uHeight * 0.5, uHeight) - uHeight * 0.5;
    p.x += sin(uTime * 0.4 + aSeed * 20.0) * 0.12;
    p.z += cos(uTime * 0.3 + aSeed * 13.0) * 0.12;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (7.0 / -mv.z);
    vAlpha = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 40.0));
    vSeed = aSeed;
  }`,og=`
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    vec3 col = mix(vec3(0.95, 0.72, 0.28), vec3(1.0, 0.95, 0.78), vSeed * 0.5);
    vec3 c = col * (a * vAlpha * uOpacity);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }`,lg=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,cg=`
  uniform float uProgress;
  uniform float uFade;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float u = vUv.x;
    if (u > uProgress) discard;
    float tail = smoothstep(0.0, 0.5, u / max(uProgress, 0.001));
    float head = smoothstep(0.12, 0.0, uProgress - u);
    vec3 col = mix(vec3(0.66, 0.45, 0.10), vec3(1.0, 0.83, 0.42), tail);
    col += vec3(1.0, 0.9, 0.6) * head * 1.5;
    float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
    float shimmer = 0.8 + 0.2 * sin(u * 60.0 - uTime * 6.0);
    vec3 c = col * shimmer * ((0.25 + 0.75 * tail) * edge * uFade);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }`,lh=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,hg=`
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uFlash;
  uniform float uShine;
  uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec3 c = texture2D(uMap, vUv).rgb;
    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    float front = uReveal * 1.3 - 0.15;
    float edge = front - vUv.y;
    float n = hash(floor(vUv * 320.0));
    float vis = smoothstep(0.0, 0.14, edge - n * 0.14);
    float band = smoothstep(0.12, 0.0, abs(edge)) * step(0.001, uReveal) * (1.0 - step(1.0, uReveal));
    vec3 col = c * vis;
    float onLogo = smoothstep(0.04, 0.45, lum);
    col += vec3(1.0, 0.82, 0.45) * band * 0.7 * onLogo;
    float spark = step(0.992, hash(floor(vUv * 420.0) + floor(uTime * 12.0))) * band * onLogo;
    col += vec3(1.0, 0.95, 0.8) * spark * 1.6;
    col *= 1.0 + uFlash * 1.1;
    float s = smoothstep(0.07, 0.0, abs(vUv.x * 0.75 + vUv.y * 0.35 - uShine));
    col += vec3(1.0, 0.9, 0.62) * s * 0.9 * smoothstep(0.25, 0.7, lum);
    col *= uOpacity;
    gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
  }`,ug=`
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 c = vec3(1.0, 0.8, 0.4) * (a * a * vAlpha * uOpacity);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }`,dg=`
  attribute vec3 aDir;
  attribute float aSeed;
  uniform float uT;
  uniform float uPixelRatio;
  varying float vLife;
  void main() {
    vec3 p = aDir * (uT * (1.0 + aSeed * 2.4));
    p.y -= uT * uT * 0.7;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vLife = 1.0 - uT;
    gl_PointSize = (1.5 + aSeed * 5.0) * uPixelRatio * (7.0 / -mv.z) * (0.4 + vLife);
  }`,fg=`
  varying float vLife;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 c = vec3(1.0, 0.82, 0.42) * (a * a * vLife);
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }`,pg=`
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uRadius;
  varying float vAlpha;
  void main() {
    float a = aSeed * 6.2831853 + uTime * (0.25 + aSeed * 0.12);
    float r = uRadius * (0.92 + 0.16 * fract(aSeed * 91.7));
    vec3 p = vec3(cos(a) * r, sin(a * 3.0 + uTime) * 0.06 + (fract(aSeed * 37.3) - 0.5) * 0.35, sin(a) * r * 0.55);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.4 + fract(aSeed * 53.1) * 3.2) * uPixelRatio * (7.0 / -mv.z);
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 2.0 + aSeed * 50.0));
  }`;function ch(i,e,t,n,s){let r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i);for(let h=0;h<i;h++)r[h*3]=Ht(-e,e),r[h*3+1]=Ht(-t/2,t/2),r[h*3+2]=Ht(-n,n),a[h]=Math.random(),o[h]=Ht(1.2,5.5);let l=new Ut;l.setAttribute("position",new ut(r,3)),l.setAttribute("aSeed",new ut(a,1)),l.setAttribute("aSize",new ut(o,1));let c=new St({vertexShader:ag,fragmentShader:og,...Gi,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uSpeed:{value:.18},uHeight:{value:t},uOpacity:{value:1}}});return new ii(l,c)}function hh(i,e,t){let n=new nn,s=[];for(let r=0;r<i;r++){let a=Ht(1.1,1.8),o=Ht(e[0],e[1]),l=Ht(0,Math.PI*2),c=r%2?1:-1,h=Ht(2.6,3.6),f=[];for(let y=0;y<=14;y++){let p=y/14,m=l+c*p*a*Math.PI*2,S=o*(1.15-.55*p)+Ht(-.15,.15);f.push(new D(Math.cos(m)*S*1.35,(p-.5)*h+Math.sin(m*1.7)*.35,Math.sin(m)*S*.6+Ht(-t,t)))}let u=new hs(new Pi(f),220,Ht(.014,.024),6,!1),d=new St({vertexShader:lg,fragmentShader:cg,...Gi,uniforms:{uProgress:{value:0},uFade:{value:1},uTime:{value:0}}}),_=new Lt(u,d);n.add(_),s.push({mesh:_,mat:d,delay:r*.12})}return{group:n,items:s}}function uh(i,e){return new St({vertexShader:lh,fragmentShader:hg,...Gi,uniforms:{uMap:{value:i},uReveal:{value:e.reveal},uOpacity:{value:e.opacity},uFlash:{value:0},uShine:{value:-1},uTime:{value:0}}})}function mg(i,e){let t=new Float32Array(i*3),n=new Float32Array(i);for(let o=0;o<i;o++){let l=Ht(0,Math.PI*2),c=Ht(-1,1),h=Math.sqrt(1-c*c);t[o*3]=Math.cos(l)*h*1.6,t[o*3+1]=c*1.6,t[o*3+2]=Math.sin(l)*h*.8,n[o]=Math.random()}let s=new Ut;s.setAttribute("position",new ut(new Float32Array(i*3),3)),s.setAttribute("aDir",new ut(t,3)),s.setAttribute("aSeed",new ut(n,1));let r=new St({vertexShader:dg,fragmentShader:fg,...Gi,uniforms:{uT:{value:1},uPixelRatio:{value:e}}}),a=new ii(s,r);return a.frustumCulled=!1,a}var gg=`
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    float core = pow(max(1.0 - d, 0.0), 2.6);
    float spike = pow(max(1.0 - abs(p.x) * 6.0, 0.0), 2.0) * max(1.0 - abs(p.y), 0.0) + pow(max(1.0 - abs(p.y) * 6.0, 0.0), 2.0) * max(1.0 - abs(p.x), 0.0);
    vec3 c = vec3(1.0, 0.78, 0.38) * (core * 0.9 + spike * 0.5) * uIntensity;
    gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
  }`;function dh(){let i=new St({vertexShader:lh,fragmentShader:gg,...Gi,uniforms:{uIntensity:{value:0}}}),e=new Lt(new wn(1,1),i);return e.setIntensity=t=>i.uniforms.uIntensity.value=t,e}function fh(i,e,t){let n=new Ca({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.setClearColor(0,0);let s=Math.min(window.devicePixelRatio||1,2);n.setPixelRatio(s);let r=new ts,a=new Rt(e,1,.1,60);a.position.set(0,0,t);let o={renderer:n,scene:r,camera:a,pixelRatio:s,width:1,height:1};return o.resize=()=>{let l=i.clientWidth||1,c=i.clientHeight||1;o.width=l,o.height=c,n.setSize(l,c,!1),a.aspect=l/c,a.updateProjectionMatrix(),o.onResize&&o.onResize()},o.visible=()=>{let l=2*Math.tan(e*Math.PI/360)*t;return{h:l,w:l*a.aspect}},o.dispose=l=>{r.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&(c.material.uniforms&&c.material.uniforms.uMap&&(c.material.uniforms.uMap.value=null),c.material.map&&c.material.map.dispose(),c.material.dispose())}),l&&l(),n.dispose(),n.forceContextLoss()},o}function ph(i,e){new ds().load(rh,t=>{t.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),e(t)})}function _g(i,e){e=e||{};let t=fh(i,38,7),{renderer:n,scene:s,camera:r,pixelRatio:a}=t,o={h:2*Math.tan(38*Math.PI/360)*7},l=Math.max(i.clientWidth/Math.max(i.clientHeight,1),.5),c=ch(520,o.h*l*.62,o.h*1.05,2.5,a);s.add(c);let h=hh(4,[1.4,2.4],.8);s.add(h.group);let f=new nn,u=new Lt(new wn(1,1),null);f.add(u),s.add(f);let d=mg(260,a);f.add(d),d.position.set(0,.12,.1);let _=dh();f.add(_),_.position.set(0,.1,.15);let y=3;t.onResize=()=>{let B=t.visible();y=Math.min(B.h*.72,B.w*.9),u.scale.set(y,y,1),d.scale.setScalar(y/3),_.scale.setScalar(y*.9)},t.resize();let p={x:0,y:0,tx:0,ty:0},m=B=>{p.tx=(B.clientX/window.innerWidth-.5)*2,p.ty=(B.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",m,{passive:!0}),window.addEventListener("resize",t.resize);let S=!0,A=!1,b=!1,R=new Ni(!1),E=4,g=null;ph(n,B=>{S&&(g=uh(B,{reveal:0,opacity:1}),u.material=g,n.initTexture(B),n.compile(s,r),n.render(s,r),requestAnimationFrame(()=>{S&&(R.start(),b=!0,e.onReady&&e.onReady())}))});let M=!window.SNN_FORCE_INTRO,F=0,I=0;function N(){if(!S||(requestAnimationFrame(N),!g))return;let B=window.SNN_FREEZE_AT!=null?window.SNN_FREEZE_AT:R.getElapsedTime(),w=B-F;if(F=B,M&&B>.4&&(I=w>.12?I+1:Math.max(0,I-1),I>10&&!A)){A=!0,e.onFinish&&e.onFinish();return}c.material.uniforms.uTime.value=B,c.material.uniforms.uOpacity.value=_n(B/.6),h.group.rotation.y=B*.35,h.group.rotation.z=Math.sin(B*.5)*.12;let k=1-_n((B-1.9)/.8);h.items.forEach(j=>{j.mat.uniforms.uProgress.value=oh(_n((B-.1-j.delay)/1.5)),j.mat.uniforms.uFade.value=k,j.mat.uniforms.uTime.value=B}),h.group.visible=k>.001;let W=g.uniforms;W.uReveal.value=oh(_n((B-.7)/1.9)),W.uTime.value=B;let V=_n((B-2.6)/.5);W.uFlash.value=Math.sin(Math.PI*V),W.uShine.value=-.3+1.6*_n((B-2.9)/.8);let ee=_n((B-2.6)/1.6);d.material.uniforms.uT.value=B<2.6?1:ee,_.material.opacity=Math.sin(Math.PI*V)*.9+_n((B-1.8)/.8)*.12,_.material.rotation=B*.4,p.x+=(p.tx-p.x)*.05,p.y+=(p.ty-p.y)*.05;let X=1-ah(_n(B/2.6));f.rotation.y=X*.75+p.x*.18,f.rotation.x=p.y*-.1;let Q=.9+.1*ah(_n(B/2.6));f.scale.setScalar(Q),n.render(s,r),!A&&B>E&&(A=!0,e.onFinish&&e.onFinish()),B>E+1.2&&G.stop()}requestAnimationFrame(N);let G={stop(){S&&(S=!1,window.removeEventListener("pointermove",m),window.removeEventListener("resize",t.resize),t.dispose())}};return G}function xg(i,e){e=e||{};let t=fh(i,35,8),{renderer:n,scene:s,camera:r,pixelRatio:a}=t,o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,l=new nn;s.add(l);let c=[],h=ch(260,4.2,6,3,a);s.add(h);let f=hh(3,[1.9,2.6],.6);f.items.forEach(w=>{w.mat.uniforms.uProgress.value=1,w.mat.uniforms.uFade.value=.55}),l.add(f.group);let u=new Ut,d=new Float32Array(420);for(let w=0;w<d.length;w++)d[w]=Math.random();u.setAttribute("position",new ut(new Float32Array(d.length*3),3)),u.setAttribute("aSeed",new ut(d,1));let _=new St({vertexShader:pg,fragmentShader:ug,...Gi,uniforms:{uTime:{value:0},uPixelRatio:{value:a},uRadius:{value:2.5},uOpacity:{value:1}}}),y=new ii(u,_);y.frustumCulled=!1,y.rotation.x=.25,l.add(y);let p=dh();p.setIntensity(.45),l.add(p);let m=4;t.onResize=()=>{let w=t.visible();m=Math.min(w.h*.86,w.w*.92),c.forEach(k=>k.mesh.scale.set(m*k.scale,m*k.scale,1)),p.scale.setScalar(m*.85),y.scale.setScalar(m/4.2),f.group.scale.setScalar(m/4.2)};let S={x:0,y:0,tx:0,ty:0,active:!1},A=w=>{let k=i.getBoundingClientRect();S.tx=((w.clientX-k.left)/k.width-.5)*2,S.ty=((w.clientY-k.top)/k.height-.5)*2,S.active=!0},b=()=>{S.active=!1};window.addEventListener("pointermove",A,{passive:!0}),i.addEventListener("pointerleave",b),window.addEventListener("resize",t.resize);let R=!0,E=!0,g=null,M=new Ni,F=0,I=0,N=null;"IntersectionObserver"in window&&(N=new IntersectionObserver(w=>{E=w[0].isIntersecting}),N.observe(i)),ph(n,w=>{if(!R)return;[{z:0,o:1,s:1},{z:-.08,o:.3,s:1},{z:-.16,o:.18,s:1},{z:-.24,o:.1,s:1},{z:-.36,o:.1,s:1.08}].forEach((W,V)=>{let ee=new Lt(new wn(1,1),uh(w,{reveal:1.2,opacity:W.o}));ee.position.z=W.z,l.add(ee),c.push({mesh:ee,scale:W.s}),V===0&&(g=ee.material)}),t.resize(),n.initTexture(w),n.compile(s,r),n.render(s,r),requestAnimationFrame(()=>{R&&(e.onReady&&e.onReady(),o&&n.render(s,r))})}),t.resize();function G(){if(!R||(requestAnimationFrame(G),!g||!E||document.hidden||o))return;let w=M.getElapsedTime(),k=w-F;if(F=w,!window.SNN_FORCE_3D&&w>1&&(I=k>.1?I+1:Math.max(0,I-1),I>15)){B.stop(),e.onSlow&&e.onSlow();return}h.material.uniforms.uTime.value=w,_.uniforms.uTime.value=w,f.group.rotation.y=w*.18,f.items.forEach(W=>W.mat.uniforms.uTime.value=w),S.active||(S.tx=Math.sin(w*.5)*.55,S.ty=Math.cos(w*.37)*.25),S.x+=(S.tx-S.x)*.06,S.y+=(S.ty-S.y)*.06,l.rotation.y=S.x*.5,l.rotation.x=S.y*.28,l.position.y=Math.sin(w*.9)*.08,p.setIntensity(.4+.15*Math.sin(w*1.6)),c[0].mesh.material.uniforms.uShine.value=-.4+1.8*(w*.22%1.6/1.6),c[0].mesh.material.uniforms.uTime.value=w,c.forEach((W,V)=>{W.mesh.material.uniforms.uFlash.value=V===0?.08*Math.sin(w*1.3):0}),n.render(s,r)}requestAnimationFrame(G);let B={stop(){R&&(R=!1,window.removeEventListener("pointermove",A),window.removeEventListener("resize",t.resize),i.removeEventListener("pointerleave",b),N&&N.disconnect(),t.dispose())}};return B}return Eh(vg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
