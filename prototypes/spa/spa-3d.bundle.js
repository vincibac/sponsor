(()=>{var tf=0,lu=1,nf=2;var cu=0,ko=1,rf=2,Rs=3,Ii=0,An=1,$t=2,Lr=0,Cs=1,Dr=2,uu=3,hu=4,xl=5;var Nr=100,sf=101,of=102,af=103,lf=104,cf=200,Vo=201,uf=202,hf=203,fu=204,du=205,ff=206,df=207,pf=208,mf=209,gf=210,xf=211,vf=212,_f=213,yf=214,Fa=0,za=1,Oa=2,ps=3,Ba=4,Ha=5,ka=6,Va=7,pu=0,Mf=1,Sf=2,Li=0,mu=1,gu=2,xu=3,vu=4,_u=5,yu=6,Mu=7;var Su=300,Ur=301,Ps=302,vl=303,_l=304,Ga=1e3,wi=1001,Wa=1002,sn=1003,bf=1004;var Go=1005;var nn=1006,yl=1007;var Rn=1008;var mn=1009,bu=1010,wu=1011,Is=1012,Ml=1013,Jn=1014,Vn=1015,kt=1016,Sl=1017,bl=1018,Fr=1020,Eu=35902,Tu=35899,Au=1021,Ru=1022,Kn=1023,Zi=1026,ji=1027,Ls=1028,wl=1029,xr=1030,El=1031;var Tl=1033,Wo=33776,qo=33777,Xo=33778,Yo=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,$o=37490,Fl=37491,zl=37808,Ol=37809,Bl=37810,Hl=37811,kl=37812,Vl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,ec=36283,tc=36284,Zo=36285,nc=36286;var mo=2300,qa=2301,Na=2302,Jc=2303,Kc=2400,jc=2401,Qc=2402;var wf=3200;var ic=0,Ef=1,_i="",On="srgb",go="srgb-linear",xo="linear",Ht="srgb";var Ua=7680;var Tf=519,Af=512,Rf=513,Cf=514,Cu=515,Pf=516,If=517,Pu=518,Iu=519,Lf=35044,rc=35048;var Lu="300 es",ti=2e3,ms=2001;function np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=vo("canvas");return i.style.display="block",i}var _h={},gs=null;function Du(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function Nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Nf(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Nf(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function co(...i){let e=i.join(" ");e in _h||(_h[e]=!0,it(...i))}function Uf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ff={[Fa]:Fa,[Oa]:ka,[Ba]:Ba,[ps]:Ha,[za]:za,[ka]:Oa,[Va]:Va,[Ha]:ps},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,uo=Math.PI/180,xs=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function rp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sp(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function op(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function ap(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function up(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hp(i,e){return i+Math.random()*(e-i)}function fp(i){return i*(.5-Math.random())}function dp(i){i!==void 0&&(yh=i);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(i){return i*uo}function mp(i){return i*xs}function gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vp(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,e){if(e.constructor===Float32Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Of(i,e){if(e.constructor===Float32Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Or={DEG2RAD:uo,RAD2DEG:xs,generateUUID:zr,clamp:_t,euclideanModulo:Nu,mapLinear:rp,inverseLerp:sp,lerp:ho,damp:op,pingpong:ap,smoothstep:lp,smootherstep:cp,randInt:up,randFloat:hp,randFloatSpread:fp,seededRandom:dp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:vp,normalize:Of,denormalize:zf},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(h!==v||l!==f||c!==d||u!==g){let m=l*f+c*d+u*g+h*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);p=Math.sin(p*y)/w,a=Math.sin(a*y)/w,l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+v*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new L,Mh=new En,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],w=r[4],M=r[7],A=r[2],T=r[5],x=r[8];return s[0]=o*v+a*y+l*A,s[3]=o*m+a*w+l*T,s[6]=o*p+a*M+l*x,s[1]=c*v+u*y+h*A,s[4]=c*m+u*w+h*T,s[7]=c*p+u*M+h*x,s[2]=f*v+d*y+g*A,s[5]=f*m+d*w+g*T,s[8]=f*p+d*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new ut,Sh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:go,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ht&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_i?xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[go]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var At=_p();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qr===void 0&&(Qr=vo("canvas")),Qr.width=e.width,Qr.height=e.height;let r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Cc(r[o].image)):s.push(Cc(r[o]))}else s=Cc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Mp=0,Pc=new L,Hn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,r=wi,s=nn,o=Rn,a=Kn,l=mn,c=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=zr(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Su;Hn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(p+1)/2,T=(u+f)/4,x=(h+v)/4,S=(g+m)/4;return w>M&&w>A?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=T/n,s=x/n):M>A?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=x/s,r=S/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _s=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,v,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,bp)}lookAt(e,t,n){let r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),sr.crossVectors(n,Wn),sr.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),sr.crossVectors(n,Wn)),sr.normalize(),ca.crossVectors(Wn,sr),r[0]=sr.x,r[4]=ca.x,r[8]=Wn.x,r[1]=sr.y,r[5]=ca.y,r[9]=Wn.y,r[2]=sr.z,r[6]=ca.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],w=n[7],M=n[11],A=n[15],T=r[0],x=r[4],S=r[8],I=r[12],C=r[1],D=r[5],F=r[9],O=r[13],P=r[2],X=r[6],$=r[10],Y=r[14],V=r[3],G=r[7],q=r[11],Q=r[15];return s[0]=o*T+a*C+l*P+c*V,s[4]=o*x+a*D+l*X+c*G,s[8]=o*S+a*F+l*$+c*q,s[12]=o*I+a*O+l*Y+c*Q,s[1]=u*T+h*C+f*P+d*V,s[5]=u*x+h*D+f*X+d*G,s[9]=u*S+h*F+f*$+d*q,s[13]=u*I+h*O+f*Y+d*Q,s[2]=g*T+v*C+m*P+p*V,s[6]=g*x+v*D+m*X+p*G,s[10]=g*S+v*F+m*$+p*q,s[14]=g*I+v*O+m*Y+p*Q,s[3]=y*T+w*C+M*P+A*V,s[7]=y*x+w*D+M*X+A*G,s[11]=y*S+w*F+M*$+A*q,s[15]=y*I+w*O+M*Y+A*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],y=l*d-c*f,w=a*d-c*h,M=a*f-l*h,A=o*d-c*u,T=o*f-l*u,x=o*h-a*u;return t*(v*y-m*w+p*M)-n*(g*y-m*A+p*T)+r*(g*w-v*A+p*x)-s*(g*M-v*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=t*a-n*o,w=t*l-r*o,M=t*c-s*o,A=n*l-r*a,T=n*c-s*a,x=r*c-s*l,S=u*v-h*g,I=u*m-f*g,C=u*p-d*g,D=h*m-f*v,F=h*p-d*v,O=f*p-d*m,P=y*O-w*F+M*D+A*C-T*I+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/P;return e[0]=(a*O-l*F+c*D)*X,e[1]=(r*F-n*O-s*D)*X,e[2]=(v*x-m*T+p*A)*X,e[3]=(f*T-h*x-d*A)*X,e[4]=(l*C-o*O-c*I)*X,e[5]=(t*O-r*C+s*I)*X,e[6]=(m*M-g*x-p*w)*X,e[7]=(u*x-f*M+d*w)*X,e[8]=(o*F-a*C+c*S)*X,e[9]=(n*C-t*F-s*S)*X,e[10]=(g*T-v*M+p*y)*X,e[11]=(h*M-u*T-d*y)*X,e[12]=(a*I-o*D-l*S)*X,e[13]=(t*D-n*I+r*S)*X,e[14]=(v*w-g*A-m*y)*X,e[15]=(u*A-h*w+f*y)*X,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,v=o*u,m=o*h,p=a*h,y=l*c,w=l*u,M=l*h,A=n.x,T=n.y,x=n.z;return r[0]=(1-(v+p))*A,r[1]=(d+M)*A,r[2]=(g-w)*A,r[3]=0,r[4]=(d-M)*T,r[5]=(1-(f+p))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+w)*x,r[9]=(m-y)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=es.set(r[0],r[1],r[2]).length(),a=es.set(r[4],r[5],r[6]).length(),l=es.set(r[8],r[9],r[10]).length();s<0&&(o=-o),hi.copy(this);let c=1/o,u=1/a,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=ti,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===ti)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ms)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ti,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===ti)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ms)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new L,hi=new Je,Sp=new L(0,0,0),bp=new L(1,1,1),sr=new L,ca=new L,Wn=new L,wh=new Je,Eh=new En,Nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,Th=new L,ts=new En,Vi=new Je,ua=new L,no=new L,Ep=new L,Tp=new En,Ah=new L(1,0,0),Rh=new L(0,1,0),Ch=new L(0,0,1),Ph={type:"added"},Ap={type:"removed"},ns={type:"childadded",child:null},Ic={type:"childremoved",child:null},Qt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Nn,n=new En,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new ut}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(no,ua,this.up):Vi.lookAt(ua,no,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Vi),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ph),ns.child=e,this.dispatchEvent(ns),ns.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ph),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new L(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=At.workingColorSpace){if(e=Nu(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Lc(o,s,e+1/3),this.g=Lc(o,s,e),this.b=Lc(o,s,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=On){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let n=Bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return At.workingToColorSpace(Ln.copy(this),e),Math.round(_t(Ln.r*255,0,255))*65536+Math.round(_t(Ln.g*255,0,255))*256+Math.round(_t(Ln.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=On){At.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(ha);let n=ho(or.h,ha.h,t),r=ho(or.s,ha.s,t),s=ho(or.l,ha.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ye;Ye.NAMES=Bf;var Tn=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new L,Gi=new L,Dc=new L,Wi=new L,is=new L,rs=new L,Ih=new L,Nc=new L,Uc=new L,Fc=new L,zc=new Ut,Oc=new Ut,Bc=new Ut,ur=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fi.subVectors(e,t),r.cross(fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){fi.subVectors(r,t),Gi.subVectors(n,t),Dc.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Gi),l=fi.dot(Dc),c=Gi.dot(Gi),u=Gi.dot(Dc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return zc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),zc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zc,s.x),o.addScaledVector(Oc,s.y),o.addScaledVector(Bc,s.z),o}static isFrontFacing(e,t,n,r){return fi.subVectors(n,t),Gi.subVectors(e,t),fi.cross(Gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;is.subVectors(r,n),rs.subVectors(s,n),Nc.subVectors(e,n);let l=is.dot(Nc),c=rs.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Uc.subVectors(e,r);let u=is.dot(Uc),h=rs.dot(Uc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(is,o);Fc.subVectors(e,s);let d=is.dot(Fc),g=rs.dot(Fc);if(g>=0&&d<=g)return t.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rs,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Ih.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Ih,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(is,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),da.subVectors(this.max,io),ss.subVectors(e.a,io),os.subVectors(e.b,io),as.subVectors(e.c,io),ar.subVectors(os,ss),lr.subVectors(as,os),Er.subVectors(ss,as);let t=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Er.z,Er.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Er.z,0,-Er.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Er.y,Er.x,0];return!Hc(t,ss,os,as,da)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,ss,os,as,da))?!1:(pa.crossVectors(ar,lr),t=[pa.x,pa.y,pa.z],Hc(t,ss,os,as,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new L,new L,new L,new L,new L,new L,new L,new L],di=new L,fa=new Ti,ss=new L,os=new L,as=new L,ar=new L,lr=new L,Er=new L,io=new L,da=new L,pa=new L,Tr=new L;function Hc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Tr.fromArray(i,s);let a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),u=n.dot(Tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Yi=Cp();function Cp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Pp(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),Yi.floatView[0]=i;let e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function Ip(i){let e=i>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(i&1023)]+Yi.exponentTable[e],Yi.floatView[0]}var Ss=class{static toHalfFloat(e){return Pp(e)}static fromHalfFloat(e){return Ip(e)}},on=new L,ma=new he,Lp=0,an=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Of(e,this.array)}};var yo=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dp=new Ti,ro=new L,kc=new L,mi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ro,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(kc)),this.expandByPoint(ro.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Np=0,ei=new Je,Vc=new Qt,ls=new L,qn=new Ti,so=new Ti,yn=new L,Ft=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Mo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];so.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(qn.min,so.min),qn.expandByPoint(yn),yn.addVectors(qn.max,so.max),qn.expandByPoint(yn)):(qn.expandByPoint(so.min),qn.expandByPoint(so.max))}qn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),yn.add(ls)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let u=new L,h=new L,f=new L,d=new he,g=new he,v=new he,m=new L,p=new L;function y(I,C,D){c[I]=c[C]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,D),d.fromBufferAttribute(s,I),g.fromBufferAttribute(s,C),v.fromBufferAttribute(s,D),h.sub(u),f.sub(u),g.sub(d),v.sub(d);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(F),a[I].add(m),a[C].add(m),a[D].add(m),l[I].add(p),l[C].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,C=w.length;I<C;++I){let D=w[I],F=D.start,O=D.count;for(let P=F,X=F+O;P<X;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new L,A=new L,T=new L,x=new L;function S(I){T.fromBufferAttribute(r,I),x.copy(T);let C=a[I];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(x,C);let F=A.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new an(f,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new L,Up=new L,Fp=new ut,Dn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gc.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),r=this.coplanarPoint(Gc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zp=0,Ji=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Cs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new L,Wc=new L,ga=new L,xa=new L,bs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(Wc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Wc).addScaledVector(ga,f),d}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=n.x-o.x,y=n.y-o.y,w=n.z-o.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(u),x,S,I,C,D,F,O,P,X,$,Y,V;if(M>=A&&M>=T?(I=l,F=h,X=g,V=p,l>=0?(x=c,S=u,C=f,D=d,O=v,P=m,$=y,Y=w):(x=u,S=c,C=d,D=f,O=m,P=v,$=w,Y=y)):A>=T?(I=c,F=f,X=v,V=y,c>=0?(x=u,S=l,C=d,D=h,O=m,P=g,$=w,Y=p):(x=l,S=u,C=h,D=d,O=g,P=m,$=p,Y=w)):(I=u,F=d,X=m,V=w,u>=0?(x=l,S=c,C=h,D=f,O=g,P=v,$=p,Y=y):(x=c,S=l,C=f,D=h,O=v,P=g,$=y,Y=p)),I===0)return null;let G=x/I,q=S/I,Q=1/I,pe=C-G*F,xe=D-q*F,Z=O-G*X,_=P-q*X,N=$-G*V,z=Y-q*V,W=N*_-z*Z,oe=pe*z-xe*N,ue=Z*xe-_*pe;if(r){if(W<0||oe<0||ue<0)return null}else if((W<0||oe<0||ue<0)&&(W>0||oe>0||ue>0))return null;let ae=W+oe+ue;if(ae===0)return null;let Ee=Q*(W*F+oe*X+ue*V);return(ae>0?Ee<0:Ee>0)?null:this.at(Ee/ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lh=new Je,Ar=new bs,va=new mi,Dh=new L,_a=new L,ya=new L,Ma=new L,qc=new L,Sa=new L,Nh=new L,ba=new L,yt=class extends Qt{constructor(e=new Ft,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Sa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(qc.fromBufferAttribute(h,e),o?Sa.addScaledVector(qc,u):Sa.addScaledVector(qc.sub(t),u))}t.add(Sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),Ar.copy(e.ray).recast(e.near),!(va.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(va,Dh)===null||Ar.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let T=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=wa(this,p,e,n,c,u,h,T,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);r=wa(this,o,e,n,c,u,h,y,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let T=M,x=M+1,S=M+2;r=wa(this,p,e,n,c,u,h,T,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,w=m+1,M=m+2;r=wa(this,o,e,n,c,u,h,y,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Op(i,e,t,n,r,s,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ii,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:i}}function wa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,ya),i.getVertexPosition(c,Ma);let u=Op(i,e,t,n,_a,ya,Ma,Nh);if(u){let h=new L;ur.getBarycoord(Nh,_a,ya,Ma,h),r&&(u.uv=ur.getInterpolatedAttribute(r,a,l,c,h,new he)),s&&(u.uv1=ur.getInterpolatedAttribute(s,a,l,c,h,new he)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ur.getNormal(_a,ya,Ma,f.normal),u.face=f,u.barycoord=h}return u}var So=class extends Hn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=sn,u=sn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends an{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Je,Uh=new Je,Ea=[],Fh=new Ti,Bp=new Je,oo=new yt,ao=new mi,Ai=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Fh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(Fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),ao.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cs),Uh.multiplyMatrices(n,cs),oo.matrixWorld=Uh,oo.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=s,l.object=this,t.push(l)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(r*this.count),r,this.count,Ls,Vn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new mi,Hp=new he(.5,.5),Ta=new L,Ri=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,o=new Dn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],w=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-o,d-u,p-g,A-y).normalize(),r[1].setComponents(c+o,d+u,p+g,A+y).normalize(),r[2].setComponents(c+a,d+h,p+v,A+w).normalize(),r[3].setComponents(c-a,d-h,p-v,A-w).normalize(),n)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,d-f,p-m,A-M).normalize();else if(r[4].setComponents(c-l,d-f,p-m,A-M).normalize(),t===ti)r[5].setComponents(c+l,d+f,p+m,A+M).normalize();else if(t===ms)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);let t=Hp.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ta.x=r.normal.x>0?e.max.x:e.min.x,Ta.y=r.normal.y>0?e.max.y:e.min.y,Ta.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new Je,$a=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ri),n[r].setFromProjectionMatrix(zh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ri),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Za=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new Je,eu=new bs,Aa=new mi,Ra=new L,bo=class extends Qt{constructor(e=new Ft,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Aa.radius+=s,e.ray.intersectsSphere(Aa)===!1)return;Oh.copy(r).invert(),eu.copy(e.ray).applyMatrix4(Oh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Ra.fromBufferAttribute(h,m),Bh(Ra,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Ra.fromBufferAttribute(h,g),Bh(Ra,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Bh(i,e,t,n,r,s,o){let a=eu.distanceSqToPoint(i);if(a<t){let l=new L;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends Hn{constructor(e=[],t=Ur,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Hn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Hn{constructor(e,t,n=Jn,r,s,o,a=sn,l=sn,c,u=Zi,h=1){if(u!==Zi&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},To=class extends gi{constructor(e,t=Jn,n=Ur,r,s,o=sn,a=sn,l,c=Zi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class i extends Ft{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(v,m,p,y,w,M,A,T,x,S,I){let C=M/x,D=A/S,F=M/2,O=A/2,P=T/2,X=x+1,$=S+1,Y=0,V=0,G=new L;for(let q=0;q<$;q++){let Q=q*D-O;for(let pe=0;pe<X;pe++){let xe=pe*C-F;G[v]=xe*y,G[m]=Q*w,G[p]=P,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=T>0?1:-1,u.push(G.x,G.y,G.z),h.push(pe/x),h.push(1-q/S),Y+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<x;Q++){let pe=f+Q+X*q,xe=f+Q+X*(q+1),Z=f+(Q+1)+X*(q+1),_=f+(Q+1)+X*q;l.push(pe,xe,_),l.push(xe,Z,_),V+=6}a.addGroup(d,V,I),d+=V,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ro=class i extends Ft{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new L,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hr=class i extends Ft{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function y(){let M=new L,A=new L,T=0,x=(t-e)/n;for(let S=0;S<=s;S++){let I=[],C=S/s,D=C*(t-e)+e;for(let F=0;F<=r;F++){let O=F/r,P=O*l+a,X=Math.sin(P),$=Math.cos(P);A.x=D*X,A.y=-C*n+m,A.z=D*$,h.push(A.x,A.y,A.z),M.set(X,x,$).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-C),I.push(g++)}v.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){let C=v[I][S],D=v[I+1][S],F=v[I+1][S+1],O=v[I][S+1];(e>0||I!==0)&&(u.push(C,D,O),T+=3),(t>0||I!==s-1)&&(u.push(D,F,O),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){let A=g,T=new he,x=new L,S=0,I=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=r;F++){let P=F/r*l+a,X=Math.cos(P),$=Math.sin(P);x.x=I*$,x.y=m*C,x.z=I*X,h.push(x.x,x.y,x.z),f.push(0,C,0),T.x=X*.5+.5,T.y=$*.5*C+.5,d.push(T.x,T.y),g++}for(let F=0;F<r;F++){let O=A+F,P=D+F;M===!0?u.push(P,P+1,O):u.push(P+1,P,O),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new he:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],s=[],o=[],a=new L,l=new Je;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_t(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(_t(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends Xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends Es{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Hh=new L,kh=new L,Xc=new zu,Yc=new zu,$c=new zu,Yn=class extends Xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(kh.subVectors(r[0],r[1]).add(r[0]),c=kh);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Hh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,m),Yc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,m),$c.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Yc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),$c.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Xc.calc(l),Yc.calc(l),$c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function kp(i,e){let t=1-i;return t*t*e}function Vp(i,e){return 2*(1-i)*i*e}function Gp(i,e){return i*i*e}function fo(i,e,t,n){return kp(i,e)+Vp(i,t)+Gp(i,n)}function Wp(i,e){let t=1-i;return t*t*t*e}function qp(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function Yp(i,e){return i*i*i*e}function po(i,e,t,n,r){return Wp(i,e)+qp(i,t)+Xp(i,n)+Yp(i,r)}var Co=class extends Xn{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(po(e,r.x,s.x,o.x,a.x),po(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Xn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(po(e,r.x,s.x,o.x,a.x),po(e,r.y,s.y,o.y,a.y),po(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Xn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Xn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Xn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,r.x,s.x,o.x),fo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Xn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,r.x,s.x,o.x),fo(e,r.y,s.y,o.y),fo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Vh(a,l.x,c.x,u.x,h.x),Vh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Yn,CubicBezierCurve:Co,CubicBezierCurve3:Ka,EllipseCurve:Es,LineCurve:Po,LineCurve3:ja,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Do}),el=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Qa[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Pr=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Io(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Co(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Es(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends Pr{constructor(e){super(e),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Pr().fromJSON(r))}return this}};function $p(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Hf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Qp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return No(s,o,t,a,l,c,0),o}function Hf(i,e,t,n,r){let s;if(r===um(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Gh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Gh(o/n|0,i[o],i[o+1],s);return s&&Ts(s,s.next)&&(Fo(s),s=s.next),s}function Ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||tn(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function No(i,e,t,n,r,s,o){if(!i)return;!o&&s&&rm(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Jp(i,n,r,s):Zp(i)){e.push(l.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Kp(Ir(i),e),No(i,e,t,n,r,s,2)):o===2&&jp(i,e,t,n,r,s):No(Ir(i),e,t,n,r,s,1);break}}}function Zp(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&lo(r,a,s,l,o,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(tn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),p=tu(d,g,e,t,n),y=tu(v,m,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=y;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&lo(a,u,l,h,c,f,w.x,w.y)&&tn(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&lo(a,u,l,h,c,f,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&lo(a,u,l,h,c,f,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&lo(a,u,l,h,c,f,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ts(n,r)&&Vf(n,t,t.next,r)&&Uo(n,r)&&Uo(r,n)&&(e.push(n.i,t.i,r.i),Fo(t),Fo(t.next),t=i=r),t=t.next}while(t!==i);return Ir(t)}function jp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&am(o,a)){let l=Gf(o,a);o=Ir(o,o.next),l=Ir(l,l.next),No(o,e,t,n,r,s,0),No(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Qp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Hf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(om(c))}r.sort(em);for(let s=0;s<r.length;s++)t=tm(r[s],t);return t}function em(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function tm(i,e){let t=nm(i,e);if(!t)return e;let n=Gf(t,i);return Ir(n,n.next),Ir(t,t.next)}function nm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&kf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Uo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&im(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function im(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function rm(i,e,t,n){let r=i;do r.z===0&&(r.z=tu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,sm(r)}function sm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function tu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function om(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function lo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&kf(i,e,t,n,r,s,o,a)}function am(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lm(i,e)&&(Uo(i,e)&&Uo(e,i)&&cm(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Ts(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function Vf(i,e,t,n){let r=Pa(tn(i,e,t)),s=Pa(tn(i,e,n)),o=Pa(tn(t,n,i)),a=Pa(tn(t,n,e));return!!(r!==s&&o!==a||r===0&&Ca(i,t,e)||s===0&&Ca(i,n,e)||o===0&&Ca(t,i,n)||a===0&&Ca(t,e,n))}function Ca(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pa(i){return i>0?1:i<0?-1:0}function lm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function cm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gf(i,e){let t=nu(i.i,i.x,i.y),n=nu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gh(i,e,t,n){let r=nu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var iu=class{static triangulate(e,t,n=2){return $p(e,t,n)}},Cr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Wh(e),qh(n,e);let o=e.length;t.forEach(Wh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,qh(n,t[l]);let a=iu.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fr=class i extends Ft{constructor(e=new Ki([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(r,3)),this.setAttribute("uv",new tt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:hm,w,M=!1,A,T,x,S;if(p){w=p.getSpacedPoints(u),M=!0,f=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(u,ee),T=new L,x=new L,S=new L}f||(m=0,d=0,g=0,v=0);let I=a.extractPoints(c),C=I.shape,D=I.holes;if(!Cr.isClockWise(C)){C=C.reverse();for(let ee=0,de=D.length;ee<de;ee++){let se=D[ee];Cr.isClockWise(se)&&(D[ee]=se.reverse())}}function O(ee){let se=10000000000000001e-36,ye=ee[0];for(let _e=1;_e<=ee.length;_e++){let Ze=_e%ee.length,Oe=ee[Ze],rt=Oe.x-ye.x,pt=Oe.y-ye.y,mt=rt*rt+pt*pt,k=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ye.x),Math.abs(ye.y)),Xt=se*k*k;if(mt<=Xt){ee.splice(Ze,1),_e--;continue}ye=Oe}}O(C),D.forEach(O);let P=D.length,X=C;for(let ee=0;ee<P;ee++){let de=D[ee];C=C.concat(de)}function $(ee,de,se){return de||ot("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,se)}let Y=C.length;function V(ee,de,se){let ye,_e,Ze,Oe=ee.x-de.x,rt=ee.y-de.y,pt=se.x-ee.x,mt=se.y-ee.y,k=Oe*Oe+rt*rt,Xt=Oe*mt-rt*pt;if(Math.abs(Xt)>Number.EPSILON){let vt=Math.sqrt(k),Gt=Math.sqrt(pt*pt+mt*mt),Ne=de.x-rt/vt,Lt=de.y+Oe/vt,je=se.x-mt/Gt,Ke=se.y+pt/Gt,R=((je-Ne)*mt-(Ke-Lt)*pt)/(Oe*mt-rt*pt);ye=Ne+Oe*R-ee.x,_e=Lt+rt*R-ee.y;let b=ye*ye+_e*_e;if(b<=2)return new he(ye,_e);Ze=Math.sqrt(b/2)}else{let vt=!1;Oe>Number.EPSILON?pt>Number.EPSILON&&(vt=!0):Oe<-Number.EPSILON?pt<-Number.EPSILON&&(vt=!0):Math.sign(rt)===Math.sign(mt)&&(vt=!0),vt?(ye=-rt,_e=Oe,Ze=Math.sqrt(k)):(ye=Oe,_e=rt,Ze=Math.sqrt(k/2))}return new he(ye/Ze,_e/Ze)}let G=[];for(let ee=0,de=X.length,se=de-1,ye=ee+1;ee<de;ee++,se++,ye++)se===de&&(se=0),ye===de&&(ye=0),G[ee]=V(X[ee],X[se],X[ye]);let q=[],Q,pe=G.concat();for(let ee=0,de=P;ee<de;ee++){let se=D[ee];Q=[];for(let ye=0,_e=se.length,Ze=_e-1,Oe=ye+1;ye<_e;ye++,Ze++,Oe++)Ze===_e&&(Ze=0),Oe===_e&&(Oe=0),Q[ye]=V(se[ye],se[Ze],se[Oe]);q.push(Q),pe=pe.concat(Q)}let xe;if(m===0)xe=Cr.triangulateShape(X,D);else{let ee=[],de=[];for(let se=0;se<m;se++){let ye=se/m,_e=d*Math.cos(ye*Math.PI/2),Ze=g*Math.sin(ye*Math.PI/2)+v;for(let Oe=0,rt=X.length;Oe<rt;Oe++){let pt=$(X[Oe],G[Oe],Ze);oe(pt.x,pt.y,-_e),ye===0&&ee.push(pt)}for(let Oe=0,rt=P;Oe<rt;Oe++){let pt=D[Oe];Q=q[Oe];let mt=[];for(let k=0,Xt=pt.length;k<Xt;k++){let vt=$(pt[k],Q[k],Ze);oe(vt.x,vt.y,-_e),ye===0&&mt.push(vt)}ye===0&&de.push(mt)}}xe=Cr.triangulateShape(ee,de)}let Z=xe.length,_=g+v;for(let ee=0;ee<Y;ee++){let de=f?$(C[ee],pe[ee],_):C[ee];M?(x.copy(A.normals[0]).multiplyScalar(de.x),T.copy(A.binormals[0]).multiplyScalar(de.y),S.copy(w[0]).add(x).add(T),oe(S.x,S.y,S.z)):oe(de.x,de.y,0)}for(let ee=1;ee<=u;ee++)for(let de=0;de<Y;de++){let se=f?$(C[de],pe[de],_):C[de];M?(x.copy(A.normals[ee]).multiplyScalar(se.x),T.copy(A.binormals[ee]).multiplyScalar(se.y),S.copy(w[ee]).add(x).add(T),oe(S.x,S.y,S.z)):oe(se.x,se.y,h/u*ee)}for(let ee=m-1;ee>=0;ee--){let de=ee/m,se=d*Math.cos(de*Math.PI/2),ye=g*Math.sin(de*Math.PI/2)+v;for(let _e=0,Ze=X.length;_e<Ze;_e++){let Oe=$(X[_e],G[_e],ye);oe(Oe.x,Oe.y,h+se)}for(let _e=0,Ze=D.length;_e<Ze;_e++){let Oe=D[_e];Q=q[_e];for(let rt=0,pt=Oe.length;rt<pt;rt++){let mt=$(Oe[rt],Q[rt],ye);M?oe(mt.x,mt.y+w[u-1].y,w[u-1].x+se):oe(mt.x,mt.y,h+se)}}}N(),z();function N(){let ee=r.length/3;if(f){let de=0,se=Y*de;for(let ye=0;ye<Z;ye++){let _e=xe[ye];ue(_e[2]+se,_e[1]+se,_e[0]+se)}de=u+m*2,se=Y*de;for(let ye=0;ye<Z;ye++){let _e=xe[ye];ue(_e[0]+se,_e[1]+se,_e[2]+se)}}else{for(let de=0;de<Z;de++){let se=xe[de];ue(se[2],se[1],se[0])}for(let de=0;de<Z;de++){let se=xe[de];ue(se[0]+Y*u,se[1]+Y*u,se[2]+Y*u)}}n.addGroup(ee,r.length/3-ee,0)}function z(){let ee=r.length/3,de=0;W(X,de),de+=X.length;for(let se=0,ye=D.length;se<ye;se++){let _e=D[se];W(_e,de),de+=_e.length}n.addGroup(ee,r.length/3-ee,1)}function W(ee,de){let se=ee.length;for(;--se>=0;){let ye=se,_e=se-1;_e<0&&(_e=ee.length-1);for(let Ze=0,Oe=u+m*2;Ze<Oe;Ze++){let rt=Y*Ze,pt=Y*(Ze+1),mt=de+ye+rt,k=de+_e+rt,Xt=de+_e+pt,vt=de+ye+pt;ae(mt,k,Xt,vt)}}}function oe(ee,de,se){l.push(ee),l.push(de),l.push(se)}function ue(ee,de,se){Ee(ee),Ee(de),Ee(se);let ye=r.length/3,_e=y.generateTopUV(n,r,ye-3,ye-2,ye-1);Re(_e[0]),Re(_e[1]),Re(_e[2])}function ae(ee,de,se,ye){Ee(ee),Ee(de),Ee(ye),Ee(de),Ee(se),Ee(ye);let _e=r.length/3,Ze=y.generateSideWallUV(n,r,_e-6,_e-3,_e-2,_e-1);Re(Ze[0]),Re(Ze[1]),Re(Ze[3]),Re(Ze[1]),Re(Ze[2]),Re(Ze[3])}function Ee(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function Re(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Qa[r.type]().fromJSON(r)),new i(n,e.options)}},hm={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new he(s,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-h),new he(f,1-g),new he(v,1-p)]:[new he(a,1-l),new he(u,1-h),new he(d,1-g),new he(m,1-p)]}};function fm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ci=class i extends Ft{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_t(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,f=new he,d=new L,g=new L,v=new L,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){let w=n+y*u*r,M=Math.sin(w),A=Math.cos(w);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*M,h.y=e[T].y,h.z=e[T].x*A,o.push(h.x,h.y,h.z),f.x=y/t,f.y=T/(e.length-1),a.push(f.x,f.y);let x=l[3*T+0]*M,S=l[3*T+1],I=l[3*T+0]*A;c.push(x,S,I)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let M=w+y*e.length,A=M,T=M+e.length,x=M+e.length+1,S=M+1;s.push(A,T,S),s.push(x,S,T)}this.setIndex(s),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var pn=class i extends Ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*f-o;for(let w=0;w<c;w++){let M=w*h-s;g.push(M,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let w=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),T=y+1+c*p;d.push(w,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $n=class i extends Ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],w=p/n,M=o+w*a,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,C=r+I*s;h.x=-T*Math.cos(C),h.y=A,h.z=T*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-w),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let w=u[p][y+1],M=u[p][y],A=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&d.push(w,M,T),(p!==n-1||l<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class i extends Ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new L,d=new L,g=new L;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let p=0;p<=r;p++){let y=p/r*s;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/r),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=r;m++){let p=(r+1)*v+m-1,y=(r+1)*(v-1)+m-1,w=(r+1)*(v-1)+m,M=(r+1)*v+m;l.push(p,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var As=class i extends Ft{constructor(e=new Lo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new he,u=new L,h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function v(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),y(),p()}function m(w){u=e.getPointAt(w/t,u);let M=o.normals[w],A=o.binormals[w];for(let T=0;T<=r;T++){let x=T/r*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+S*A.x,l.y=I*M.y+S*A.y,l.z=I*M.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=r;M++){let A=(r+1)*(w-1)+(M-1),T=(r+1)*w+(M-1),x=(r+1)*w+M,S=(r+1)*(w-1)+M;g.push(A,T,S),g.push(T,x,S)}}function y(){for(let w=0;w<=t;w++)for(let M=0;M<=r;M++)c.x=w/t,c.y=M/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Xh(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Xh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let r in n)e[r]=n[r]}return e}function Xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Hr={clone:Br,merge:Fn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[n].value=new he().fromArray(r.value);break;case"v3":this.uniforms[n].value=new L().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nl=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:s=e,a=2*t-n;break;case Qc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:o=e,l=2*n-t;break;case Qc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,M=d*m-d*v;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+y*o[c+A]+w*o[l+A]+M*o[h+A];return s}},sl=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ol=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends dr{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(r-t),v=1-g;for(let m=0;m!==a;++m)s[m]=o[c+m]*v+o[l+m]*g;return s}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=d*f+g*2,y=h[p],w=h[p+1],M=e*f+g*2,A=u[M],T=u[M+1],x=xm(n,t,y,A,r);s[g]=Wf(x,v,w,T,m)}return s}};function Wf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function gm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function xm(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=Wf(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=gm(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ia(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ia(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ia(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&ip(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Na,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ia(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=qa;var pr=class extends Zn{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=mo;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};ll.prototype.ValueTypeName="color";var cl=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};cl.prototype.ValueTypeName="number";var ul=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},zo=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Zn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=mo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName="vector";var fl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new fl,dl=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pl=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Zc=new Je,Zh=new L,Jh=new L,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new L,Da=new En,bi=new L,Oo=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Da,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Da,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new L,Kh=new he,jh=new he,Bn=class extends Oo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Un=class extends Oo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends ml{constructor(){super(new Un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hs=-90,fs=1,gr=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(hs,fs,e,t);r.layers=this.layers,this.add(r);let s=new Bn(hs,fs,e,t);s.layers=this.layers,this.add(s);let o=new Bn(hs,fs,e,t);o.layers=this.layers,this.add(o);let a=new Bn(hs,fs,e,t);a.layers=this.layers,this.add(a);let l=new Bn(hs,fs,e,t);l.layers=this.layers,this.add(l);let c=new Bn(hs,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",vm=new RegExp("["+Bu+"]","g"),Hu="[^"+Bu+"]",_m="[^"+Bu.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Mm=/(WCOD+)?/.source.replace("WCOD",_m),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),wm=new RegExp("^"+ym+Mm+Sm+bm+"$"),Em=["material","materials","bones","map"],su=class{constructor(e,t,n){let r=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=su;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);var Qh=new Je,Ho=class{constructor(e,t,n=0,r=1/0){this.ray=new bs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qh),this}intersectObject(e,t=!0,n=[]){return ou(e,this,n,t),n.sort(ef),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ou(e[r],this,n,t);return n.sort(ef),n}};function ef(i,e){return i.distance-e.distance}function ou(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)ou(s[o],e,t,!0)}}var au=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function ku(i,e,t,n){let r=Tm(n);switch(t){case Au:return i*e;case Ls:return i*e/r.components*r.byteLength;case wl:return i*e/r.components*r.byteLength;case xr:return i*e*2/r.components*r.byteLength;case El:return i*e*2/r.components*r.byteLength;case Ru:return i*e*3/r.components*r.byteLength;case Kn:return i*e*4/r.components*r.byteLength;case Tl:return i*e*4/r.components*r.byteLength;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case $o:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(i){switch(i){case mn:case bu:return{byteLength:1,components:1};case Is:case wu:case kt:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case Jn:case Ml:case Vn:return{byteLength:4,components:1};case Eu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:zm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:Hm,aomap_pars_fragment:km,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:e0,color_pars_vertex:t0,color_vertex:n0,common:i0,defaultnormal_vertex:r0,displacementmap_pars_vertex:s0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:u0,envmap_fragment:h0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:E0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:v0,fog_pars_fragment:_0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:H0,map_pars_fragment:k0,map_particle_fragment:V0,map_particle_pars_fragment:G0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:q0,morphinstance_vertex:X0,morphcolor_vertex:Y0,morphnormal_vertex:$0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:sg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:ug,dithering_fragment:hg,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:wg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:zg,cube_frag:Og,depth_vert:Bg,depth_frag:Hg,distance_vert:kg,distance_frag:Vg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:qg,linedashed_frag:Xg,meshbasic_vert:Yg,meshbasic_frag:$g,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:Kg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:rx,meshtoon_vert:sx,meshtoon_frag:ox,points_vert:ax,points_frag:lx,shadow_vert:cx,shadow_frag:ux,sprite_vert:hx,sprite_frag:fx},Be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ni={basic:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Fn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Fn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Fn([Be.points,Be.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Fn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Fn([Be.common,Be.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Fn([Be.sprite,Be.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Fn([Be.common,Be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Fn([Be.lights,Be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ni.physical={uniforms:Fn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var sc={r:0,b:0,g:0},dx=new Je,pd=new ut;pd.set(-1,0,0,0,1,0,0,0,1);function px(i,e,t,n,r,s){let o=new Ye(0),a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function g(y){let w=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){let M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new yt(new xi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Br(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=At.getTransfer(M.colorSpace)!==Ht,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new yt(new pn(2,2),new Mt({name:"BackgroundMaterial",uniforms:Br(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=At.getTransfer(M.colorSpace)!==Ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(sc,Ou(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,w,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:p}}function mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(D,F,O,P,X){let $=!1,Y=h(D,P,O,F);s!==Y&&(s=Y,c(s.object)),$=d(D,P,O,X),$&&g(D,P,O,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(D,F,O,P),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,F,O,P){let X=P.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let Y=D.isInstancedMesh===!0?D.id:0,V=$[Y];V===void 0&&(V={},$[Y]=V);let G=V[O.id];G===void 0&&(G={},V[O.id]=G);let q=G[X];return q===void 0&&(q=f(l()),G[X]=q),q}function f(D){let F=[],O=[],P=[];for(let X=0;X<t;X++)F[X]=0,O[X]=0,P[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,F,O,P){let X=s.attributes,$=F.attributes,Y=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let Q=X[G],pe=$[G];if(pe===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;Y++}return s.attributesNum!==Y||s.index!==P}function g(D,F,O,P){let X={},$=F.attributes,Y=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let Q=$[G];Q===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),X[G]=pe,Y++}s.attributes=X,s.attributesNum=Y,s.index=P}function v(){let D=s.newAttributes;for(let F=0,O=D.length;F<O;F++)D[F]=0}function m(D){p(D,0)}function p(D,F){let O=s.newAttributes,P=s.enabledAttributes,X=s.attributeDivisors;O[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),X[D]!==F&&(i.vertexAttribDivisor(D,F),X[D]=F)}function y(){let D=s.newAttributes,F=s.enabledAttributes;for(let O=0,P=F.length;O<P;O++)F[O]!==D[O]&&(i.disableVertexAttribArray(O),F[O]=0)}function w(D,F,O,P,X,$,Y){Y===!0?i.vertexAttribIPointer(D,F,O,X,$):i.vertexAttribPointer(D,F,O,P,X,$)}function M(D,F,O,P){v();let X=P.attributes,$=O.getAttributes(),Y=F.defaultAttributeValues;for(let V in $){let G=$[V];if(G.location>=0){let q=X[V];if(q===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let Q=q.normalized,pe=q.itemSize,xe=e.get(q);if(xe===void 0)continue;let Z=xe.buffer,_=xe.type,N=xe.bytesPerElement,z=_===i.INT||_===i.UNSIGNED_INT||q.gpuType===Ml;if(q.isInterleavedBufferAttribute){let W=q.data,oe=W.isInterleavedBuffer===!0?W.stride:W.itemSize,ue=q.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)p(G.location+ae,W.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ae=0;ae<G.locationSize;ae++)w(G.location+ae,pe/G.locationSize,_,Q,oe*N,(ue+pe/G.locationSize*ae)*N,z)}else{if(q.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)p(G.location+W,q.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let W=0;W<G.locationSize;W++)m(G.location+W);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let W=0;W<G.locationSize;W++)w(G.location+W,pe/G.locationSize,_,Q,pe*N,pe/G.locationSize*W*N,z)}}else if(Y!==void 0){let Q=Y[V];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}y()}function A(){I();for(let D in n){let F=n[D];for(let O in F){let P=F[O];for(let X in P){let $=P[X];for(let Y in $)u($[Y].object),delete $[Y];delete P[X]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let O in F){let P=F[O];for(let X in P){let $=P[X];for(let Y in $)u($[Y].object),delete $[Y];delete P[X]}}delete n[D.id]}function x(D){for(let F in n){let O=n[F];for(let P in O){let X=O[P];if(X[D.id]===void 0)continue;let $=X[D.id];for(let Y in $)u($[Y].object),delete $[Y];delete X[D.id]}}}function S(D){for(let F in n){let O=n[F],P=D.isInstancedMesh===!0?D.id:0,X=O[P];if(X!==void 0){for(let $ in X){let Y=X[$];for(let V in Y)u(Y[V].object),delete Y[V];delete X[$]}delete O[P],Object.keys(O).length===0&&delete n[F]}}}function I(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function gx(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==Vn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:T}}function vx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Dn,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,w=y*4,M=p.clippingState||null;l.value=M,M=u(g,f,w,d);for(let A=0;A!==w;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=d;w!==v;++w,M+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var kr=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xi(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Lr});s.uniforms.tEquirect.value=t;let o=new yt(r,s),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=nn),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Xf=256,_x=3,yx=20,md=256,gd=16,Mx=3,Sx=new L,bx=new Ye,Ns=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new yt(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Sx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(bx));let m=new gr(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xf,Uu(e))}_fromTexture(e,t){e.mapping===Ur||e.mapping===Ps?this._setSize(e.image.length===0?Xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yf(e,!1,!1),n=Math.log2(e)-_x;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ur||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Ex());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/gd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Mx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(md*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Yf(i,e,t){return new kr(i,{minFilter:Rn,generateMipmaps:e,type:kt,colorSpace:go,depthBuffer:t})}function jo(i,e,t){return new Mt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:An,blending:Lr,depthTest:!1,depthWrite:!1})}function wx(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function Ex(){return jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function Tx(){return jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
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
	`)}function $f(){return jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===vl||d===_l)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new kr(g.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===vl||d===_l,v=d===Ur||d===Ps;if(g||v){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ns(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ns(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===vl?f.mapping=Ur:d===_l&&(f.mapping=Ps),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&co("WebGLRenderer: "+n+" extension not supported."),r}}}function Cx(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let v=s.get(g);v&&(e.remove(v),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Mo:yo,M=new w(Math.ceil(y/3)*6,1),A=M.array;if(v!==null){let x=v.array;p=v.version;for(let S=0,I=0;S<y;S+=3){let C=x[S+0],D=x[S+1],F=x[S+2];A[I++]=C,A[I++]=D,A[I++]=D,A[I++]=F,A[I++]=F,A[I++]=C}}else{p=m.version;for(let x=0,S=0;x<y;x+=3){let I=x+0,C=x+1,D=x+2;A[S++]=I,A[S++]=C,A[S++]=C,A[S++]=D,A[S++]=D,A[S++]=I}}M.version=p;let T=s.get(g);T&&e.remove(T),s.set(g,M)}function f(g){let v=s.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return s.get(g)}function d(){for(let g in r){let v=r[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Px(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Lx(i,e,t){let n=new WeakMap,r=new Ut;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*h),x=new _o(T,M,A,h);x.type=Vn,x.needsUpdate=!0;let S=w*4;for(let C=0;C<h;C++){let D=m[C],F=p[C],O=y[C],P=M*A*4*C;for(let X=0;X<D.count;X++){let $=X*S;d===!0&&(r.fromBufferAttribute(D,X),T[P+$+0]=r.x,T[P+$+1]=r.y,T[P+$+2]=r.z,T[P+$+3]=0),g===!0&&(r.fromBufferAttribute(F,X),T[P+$+4]=r.x,T[P+$+5]=r.y,T[P+$+6]=r.z,T[P+$+7]=0),v===!0&&(r.fromBufferAttribute(O,X),T[P+$+8]=r.x,T[P+$+9]=r.y,T[P+$+10]=r.z,T[P+$+11]=O.itemSize===4?r.w:1)}}f={count:h,texture:x,size:new he(M,A)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Dx(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Nx={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[vu]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function Ux(i,e,t,n,r,s){let o=new It(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ft;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let h=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(u,h),d=new Un(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,y=null,w=[],M=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let T=o.width,x=o.height;w.length>0&&a===null&&(a=new It(T,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new It(T,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&w.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new gi(T,x),s===!0&&(c.format=ji,c.type=Fr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<w.length;I++){let C=w[I];C.setSize&&C.setSize(T,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===Li&&w.length===0)return!1;if(y=T,T!==null){let x=T.width,S=T.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=p,m=!0;let x=o,S=a;for(let I=0;I<w.length;I++){let C=w[I];C.enabled!==!1&&(C.render(A,S,x,T),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,h.defines={},At.getTransfer(g)===Ht&&(h.defines.SRGB_TRANSFER="");let I=Nx[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var xd=new Hn,vd=new gi(1,1),_d=new To(1),yd=new _o,Md=new _s,Sd=new wo,Jf=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Jf[r];if(s===void 0&&(s=new Float32Array(r),Jf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),xn(t,n)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),xn(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),xn(t,n)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=cc(vd):s=xd,t.setTexture2D(e||s,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Md,r)}function Qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=cc(_d):s=Sd,t.setTextureCube(e||s,r)}function ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yd,r)}function tv(i){switch(i){case 5126:return Fx;case 35664:return zx;case 35665:return Ox;case 35666:return Bx;case 35674:return Hx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(i,e){i.uniform1fv(this.addr,e)}function iv(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function sv(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function av(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lv(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cv(i,e){i.uniform1iv(this.addr,e)}function uv(i,e){i.uniform2iv(this.addr,e)}function hv(i,e){i.uniform3iv(this.addr,e)}function fv(i,e){i.uniform4iv(this.addr,e)}function dv(i,e){i.uniform1uiv(this.addr,e)}function pv(i,e){i.uniform2uiv(this.addr,e)}function mv(i,e){i.uniform3uiv(this.addr,e)}function gv(i,e){i.uniform4uiv(this.addr,e)}function xv(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(vd):o=xd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function vv(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Md,s[o])}function _v(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(_d):o=Sd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function yv(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yd,s[o])}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return rv;case 35666:return sv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return uv;case 35668:case 35672:return hv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return yv}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function td(i,e){i.seq.push(e),i.map[e.id]=e}function Sv(i,e,t){let n=i.name,r=n.length;for(Vu.lastIndex=0;;){let s=Vu.exec(n),o=Vu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){td(t,c===void 0?new Wu(a,i,e):new qu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Xu(a),td(t,h)),t=h}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Sv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,wv=0;function Ev(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var id=new ut;function Tv(i){At._getMatrix(id,At.workingColorSpace,i);let e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ev(i.getShaderSource(e),a)}else return s}function Av(i,e){let t=Tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[vu]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[_u]:"Custom"};function Cv(i,e){let t=Rv[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new L;function Pv(){At.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(Nv,Uv)}function Uv(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(Fv,zv)}function zv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ov={[ko]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Bv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[Ps]:"ENVMAP_MODE_REFRACTION"};function kv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vv={[pu]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function Gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vv[i.combine]||"ENVMAP_BLENDING_NONE"}function Wv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kv(t),h=Gv(t),f=Iv(t),d=Lv(s),g=r.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(v=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ht.tonemapping_pars_fragment:"",t.toneMapping!==Li?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Yu(o),o=sd(o,t),o=od(o,t),a=Yu(a),a=sd(a,t),a=od(a,t),o=ad(o),a=ad(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+o,w=p+m+a,M=nd(r,r.VERTEX_SHADER,y),A=nd(r,r.FRAGMENT_SHADER,w);r.attachShader(g,M),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(A)||"",P=D.trim(),X=F.trim(),$=O.trim(),Y=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,M,A);else{let G=rd(r,M,"vertex"),q=rd(r,A,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+G+`
`+q)}else P!==""?it("WebGLProgram: Program Info Log:",P):(X===""||$==="")&&(V=!1);V&&(C.diagnostics={runnable:Y,programLog:P,vertexShader:{log:X,prefix:v},fragmentShader:{log:$,prefix:m}})}r.deleteShader(M),r.deleteShader(A),x=new Ds(r,g),S=Dv(r,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,bv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var qv=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zu(e),t.set(e,n)),n}},Zu=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Xv(i){return i===xr||i===$o||i===Zo}function Yv(i,e,t,n,r,s){let o=new ys,a=new $u,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,I,C,D,F){let O=C.fog,P=D.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||X,$),V=f[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=q!==void 0?q.length:0,pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let xe,Z,_,N;if(V){let Fe=Ni[V];xe=Fe.vertexShader,Z=Fe.fragmentShader}else{xe=x.vertexShader,Z=x.fragmentShader;let Fe=a.getVertexShaderStage(x),Ct=a.getFragmentShaderStage(x);a.update(x,Fe,Ct),_=Fe.id,N=Ct.id}let z=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),oe=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,ae=!!x.map,Ee=!!x.matcap,Re=!!Y,ee=Re&&Y.isPMREMTexture===!0,de=!!x.aoMap,se=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,Ze=!!x.displacementMap,Oe=!!x.emissiveMap,rt=!!x.metalnessMap,pt=!!x.roughnessMap,mt=x.anisotropy>0,k=x.clearcoat>0,Xt=x.diffuseRoughness>0,vt=x.dispersion>0,Gt=x.retroreflectivity>0,Ne=x.iridescence>0,Lt=x.sheen>0,je=x.transmission>0,Ke=mt&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,b=k&&!!x.clearcoatNormalMap,K=k&&!!x.clearcoatRoughnessMap,Me=Xt&&!!x.diffuseRoughnessMap,ne=Ne&&!!x.iridescenceMap,ve=Ne&&!!x.iridescenceThicknessMap,Se=Lt&&!!x.sheenColorMap,ie=Lt&&!!x.sheenRoughnessMap,ce=!!x.specularMap,be=!!x.specularColorMap,U=!!x.specularIntensityMap,le=je&&!!x.transmissionMap,re=je&&!!x.thicknessMap,Ce=!!x.gradientMap,Ae=!!x.alphaMap,Pe=x.alphaTest>0,$e=!!x.alphaHash,Ue=!!x.extensions,we=Li;x.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(we=i.toneMapping);let Qe=ee?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ft={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:_,customFragmentShaderID:N,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:oe,instancingColor:oe&&D.instanceColor!==null,instancingMorph:oe&&D.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:Ee,envMap:Re,envMapMode:Re&&Y.mapping,envMapPMREM:ee,envMapMaxLod:ee?Qe.length-1:null,envMapSize:ee?Qe[0].width:null,aoMap:de,lightMap:se,bumpMap:ye,normalMap:_e,displacementMap:Ze,emissiveMap:Oe,normalMapObjectSpace:_e&&x.normalMapType===Ef,normalMapTangentSpace:_e&&x.normalMapType===ic,packedNormalMap:_e&&x.normalMapType===ic&&Xv(x.normalMap.format),metalnessMap:rt,roughnessMap:pt,anisotropy:mt,anisotropyMap:Ke,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:Xt,diffuseRoughnessMap:Me,dispersion:vt,retroreflection:Gt,iridescence:Ne,iridescenceMap:ne,iridescenceThicknessMap:ve,sheen:Lt,sheenColorMap:Se,sheenRoughnessMap:ie,specularMap:ce,specularColorMap:be,specularIntensityMap:U,transmission:je,transmissionMap:le,thicknessMap:re,gradientMap:Ce,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Pe,alphaHash:$e,combine:x.combine,mapUv:ae&&d(x.map.channel),aoMapUv:de&&d(x.aoMap.channel),lightMapUv:se&&d(x.lightMap.channel),bumpMapUv:ye&&d(x.bumpMap.channel),normalMapUv:_e&&d(x.normalMap.channel),displacementMapUv:Ze&&d(x.displacementMap.channel),emissiveMapUv:Oe&&d(x.emissiveMap.channel),metalnessMapUv:rt&&d(x.metalnessMap.channel),roughnessMapUv:pt&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:ce&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:U&&d(x.specularIntensityMap.channel),transmissionMapUv:le&&d(x.transmissionMap.channel),thicknessMapUv:re&&d(x.thicknessMap.channel),alphaMapUv:Ae&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||mt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(ae||Ae),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ht,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ue&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&x.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=f[x.type],I;if(S){let C=Ni[S];I=Hr.clone(C.uniforms)}else I=x.uniforms;return I}function w(x,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new Wv(i,S,x,r),c.push(I),u.set(S,I)),I}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function $v(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,m,p){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=p),e++,y}function l(f,d,g,v,m,p,y){y.reversedDepth===!0&&(m=-m);let w=a(f,d,g,v,m,p);g.transmission>0?n.push(w):g.transparent===!0?r.push(w):t.push(w)}function c(f,d,g,v,m,p){let y=a(f,d,g,v,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||Zv),n.length>1&&n.sort(d||cd),r.length>1&&r.sort(d||cd)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Jv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ud,i.set(n,[o])):r>=s.length?(o=new ud,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qv=0;function e1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t1(i){let e=new Kv,t=jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let r=new L,s=new Je,o=new Je;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,w=0,M=0,A=0,T=0,x=0,S=0,I=0,C=0;c.sort(e1);for(let F=0,O=c.length;F<O;F++){let P=c[F],X=P.color,$=P.intensity,Y=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xr?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=X.r*$,h+=X.g*$,f+=X.b*$;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],$);C++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=V;let pe=q.getViewportCount();for(let xe=0;xe<pe;xe++)n.sunShadowMatrix[v+xe]=q.getMatrix(xe),n.sunShadowCascade[v+xe]=q._cascadeData[xe];v+=pe,g++}n.sun[d]=G,d++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(X).multiplyScalar($),G.distance=Y,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[y]=G;let q=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,q.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[y]=q.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=V,x++}y++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(X).multiplyScalar($),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=G,w++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=P.shadow.matrix,T++}n.point[p]=G,p++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar($),G.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[M]=G,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,D.sunLength=d,D.directionalLength=m,D.pointLength=p,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=C,n.version=Qv++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function hd(i){let e=new t1(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function n1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new hd(i),e.set(r,[a])):s>=o.length?(a=new hd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
}`,s1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],o1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fd=new Je,Jo=new L,Gu=new L;function a1(i,e,t){let n=new Ri,r=new he,s=new he,o=new Ut,a=new nl,l=new il,c={},u=t.maxTextureSize,h={[Ii]:An,[An]:Ii,[$t]:$t},f=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:i1,fragmentShader:r1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let p=this.type;this.render=function(T,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===rf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ko);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Lr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(X=>X.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,X=T.length;P<X;P++){let $=T[P],Y=$.shadow;if(Y===void 0){it("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let V=Y.getFrameExtents();r.multiply(V),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,Y.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=G,Y.map===null||O===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Rs){if($.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new It(r.x,r.y,{format:xr,type:kt,minFilter:nn,magFilter:nn,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new gi(r.x,r.y,Vn),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=Zi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn}else $.isPointLight?(Y.map=new kr(r.x),Y.map.depthTexture=new To(r.x,Jn)):(Y.map=new It(r.x,r.y),Y.map.depthTexture=new gi(r.x,r.y,Jn)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=Zi,this.type===ko?(Y.map.depthTexture.compareFunction=G?Pu:Cu,Y.map.depthTexture.minFilter=nn,Y.map.depthTexture.magFilter=nn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,S);let Q=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let pe=0;pe<q;pe++){let xe=Y.getCamera(pe);if($.isPointLight){let Z=Y.camera,_=Y.matrix,N=$.distance||Z.far;N!==Z.far&&(Z.far=N,Z.updateProjectionMatrix()),Jo.setFromMatrixPosition($.matrixWorld),Z.position.copy(Jo),Gu.copy(Z.position),Gu.add(s1[pe]),Z.up.copy(o1[pe]),Z.lookAt(Gu),Z.updateMatrixWorld(),_.makeTranslation(-Jo.x,-Jo.y,-Jo.z),fd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(fd,Z.coordinateSystem,Z.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(Y.map),i.clear());let Z=Y.getViewport(pe);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(o)}n=Y.getFrustum(pe),M(x,S,xe,$,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Rs&&y(Y,S),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,D)};function y(T,x){let S=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new It(r.x,r.y,{format:xr,type:kt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function w(T,x,S,I){let C=null,D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,O=x.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let X=P[O];X===void 0&&(X=C.clone(),P[O]=X,x.addEventListener("dispose",A)),C=X}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Rs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function M(T,x,S,I,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Rs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let P=e.update(T),X=T.material;if(Array.isArray(X)){let $=P.groups;for(let Y=0,V=$.length;Y<V;Y++){let G=$[Y],q=X[G.materialIndex];if(q&&q.visible){let Q=w(T,q,I,D);T.onBeforeShadow(i,T,x,S,P,Q,G),i.renderBufferDirect(S,null,P,Q,T,G),T.onAfterShadow(i,T,x,S,P,Q,G)}}}else if(X.visible){let $=w(T,X,I,D);T.onBeforeShadow(i,T,x,S,P,$,null),i.renderBufferDirect(S,null,P,$,T,null),T.onAfterShadow(i,T,x,S,P,$,null)}}let O=T.children;for(let P=0,X=O.length;P<X;P++)M(O[P],x,S,I,C,D)}function A(T){T.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function l1(i,e){function t(){let U=!1,le=new Ut,re=null,Ce=new Ut(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!U&&(i.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,Pe,$e,Ue,we){we===!0&&(Ae*=Ue,Pe*=Ue,$e*=Ue),le.set(Ae,Pe,$e,Ue),Ce.equals(le)===!1&&(i.clearColor(Ae,Pe,$e,Ue),Ce.copy(le))},reset:function(){U=!1,re=null,Ce.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,re=null,Ce=null,Ae=null;return{setReversed:function(Pe){if(le!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),le=Pe;let Ue=Ae;Ae=null,this.setClear(Ue)}},getReversed:function(){return le},setTest:function(Pe){Pe?W(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Pe){re!==Pe&&!U&&(i.depthMask(Pe),re=Pe)},setFunc:function(Pe){if(le&&(Pe=Ff[Pe]),Ce!==Pe){switch(Pe){case Fa:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Pe}},setLocked:function(Pe){U=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,le&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){U=!1,re=null,Ce=null,Ae=null,le=!1}}}function r(){let U=!1,le=null,re=null,Ce=null,Ae=null,Pe=null,$e=null,Ue=null,we=null;return{setTest:function(Qe){U||(Qe?W(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Qe){le!==Qe&&!U&&(i.stencilMask(Qe),le=Qe)},setFunc:function(Qe,ft,Fe){(re!==Qe||Ce!==ft||Ae!==Fe)&&(i.stencilFunc(Qe,ft,Fe),re=Qe,Ce=ft,Ae=Fe)},setOp:function(Qe,ft,Fe){(Pe!==Qe||$e!==ft||Ue!==Fe)&&(i.stencilOp(Qe,ft,Fe),Pe=Qe,$e=ft,Ue=Fe)},setLocked:function(Qe){U=Qe},setClear:function(Qe){we!==Qe&&(i.clearStencil(Qe),we=Qe)},reset:function(){U=!1,le=null,re=null,Ce=null,Ae=null,Pe=null,$e=null,Ue=null,we=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,y=null,w=null,M=null,A=null,T=null,x=null,S=new Ye(0,0,0),I=0,C=!1,D=null,F=null,O=null,P=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=V>=2);let q=null,Q={},pe=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),Z=new Ut().fromArray(pe),_=new Ut().fromArray(xe);function N(U,le,re,Ce){let Ae=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(U,Pe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<re;$e++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(le+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Pe}let z={};z[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ps),ye(!1),_e(lu),W(i.CULL_FACE),de(Lr);function W(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function oe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ue(U,le){return f[U]!==le?(i.bindFramebuffer(U,le),f[U]=le,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function ae(U,le){let re=g,Ce=!1;if(U){re=d.get(le),re===void 0&&(re=[],d.set(le,re));let Ae=U.textures;if(re.length!==Ae.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ae.length;Pe<$e;Pe++)re[Pe]=i.COLOR_ATTACHMENT0+Pe;re.length=Ae.length,Ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(re)}function Ee(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Re={[Nr]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Re[af]=i.MIN,Re[lf]=i.MAX;let ee={[cf]:i.ZERO,[Vo]:i.ONE,[uf]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[ff]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,le,re,Ce,Ae,Pe,$e,Ue,we,Qe){if(U===Lr){m===!0&&(oe(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),U!==xl){if(U!==p||Qe!==C){if((y!==Nr||A!==Nr)&&(i.blendEquation(i.FUNC_ADD),y=Nr,A=Nr),Qe)switch(U){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",U);break}else switch(U){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",U);break}w=null,M=null,T=null,x=null,S.set(0,0,0),I=0,p=U,C=Qe}return}Ae=Ae||le,Pe=Pe||re,$e=$e||Ce,(le!==y||Ae!==A)&&(i.blendEquationSeparate(Re[le],Re[Ae]),y=le,A=Ae),(re!==w||Ce!==M||Pe!==T||$e!==x)&&(i.blendFuncSeparate(ee[re],ee[Ce],ee[Pe],ee[$e]),w=re,M=Ce,T=Pe,x=$e),(Ue.equals(S)===!1||we!==I)&&(i.blendColor(Ue.r,Ue.g,Ue.b,we),S.copy(Ue),I=we),p=U,C=!1}function se(U,le){U.side===$t?oe(i.CULL_FACE):W(i.CULL_FACE);let re=U.side===An;le&&(re=!re),ye(re),U.blending===Cs&&U.transparent===!1?de(Lr):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function _e(U){U!==tf?(W(i.CULL_FACE),U!==F&&(U===lu?i.cullFace(i.BACK):U===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),F=U}function Ze(U){U!==O&&(Y&&i.lineWidth(U),O=U)}function Oe(U,le,re){U?(W(i.POLYGON_OFFSET_FILL),(P!==le||X!==re)&&(P=le,X=re,o.getReversed()&&(le=-le,re=-re),i.polygonOffset(le,re))):oe(i.POLYGON_OFFSET_FILL)}function rt(U){U?W(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function pt(U){U===void 0&&(U=i.TEXTURE0+$-1),q!==U&&(i.activeTexture(U),q=U)}function mt(U,le,re){re===void 0&&(q===null?re=i.TEXTURE0+$-1:re=q);let Ce=Q[re];Ce===void 0&&(Ce={type:void 0,texture:void 0},Q[re]=Ce),(Ce.type!==U||Ce.texture!==le)&&(q!==re&&(i.activeTexture(re),q=re),i.bindTexture(U,le||z[U]),Ce.type=U,Ce.texture=le)}function k(){let U=Q[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function Ke(){try{i.texStorage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function Me(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ne(U,le){h[U]!==le&&(i.pixelStorei(U,le),h[U]=le)}function ve(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function Se(U){_.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_.copy(U))}function ie(U,le){let re=c.get(le);re===void 0&&(re=new WeakMap,c.set(le,re));let Ce=re.get(U);Ce===void 0&&(Ce=i.getUniformBlockIndex(le,U.name),i.uniformBlockBinding(le,Ce,Ce),re.set(U,Ce))}function ce(U,le,re){let Ae=c.get(le).get(U);l[Ae]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,re),l[Ae]=re)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Q={},f={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,y=null,w=null,M=null,A=null,T=null,x=null,S=new Ye(0,0,0),I=0,C=!1,D=null,F=null,O=null,P=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),_.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:oe,bindFramebuffer:ue,drawBuffers:ae,useProgram:Ee,setBlending:de,setMaterial:se,setFlipSided:ye,setCullFace:_e,setLineWidth:Ze,setPolygonOffset:Oe,setScissorTest:rt,activeTexture:pt,bindTexture:mt,unbindTexture:k,compressedTexImage2D:Xt,compressedTexImage3D:vt,texImage2D:b,texImage3D:K,pixelStorei:ne,getParameter:Me,updateUBOMapping:ie,uniformBlockBinding:ce,texStorage2D:Ke,texStorage3D:R,texSubImage2D:Gt,texSubImage3D:Ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:je,scissor:ve,viewport:Se,reset:be}}function c1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):vo("canvas")}function y(R,b,K){let Me=1,ne=Ke(R);if((ne.width>K||ne.height>K)&&(Me=K/Math.max(ne.width,ne.height)),Me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(Me*ne.width),Se=Math.floor(Me*ne.height);f===void 0&&(f=p(ve,Se));let ie=b?p(ve,Se):f;return ie.width=ve,ie.height=Se,ie.getContext("2d").drawImage(R,0,0,ve,Se),it("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ve+"x"+Se+")."),ie}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function w(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,K,Me,ne,ve=!1){if(R!==null){if(i[R]!==void 0)return i[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;Me&&(Se=e.get("EXT_texture_norm16"),Se||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8),K===i.UNSIGNED_SHORT&&Se&&(ie=Se.R16_EXT),K===i.SHORT&&Se&&(ie=Se.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),b===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8),K===i.UNSIGNED_SHORT&&Se&&(ie=Se.RG16_EXT),K===i.SHORT&&Se&&(ie=Se.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&Se&&(ie=Se.RGB16_EXT),K===i.SHORT&&Se&&(ie=Se.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){let ce=ve?xo:At.getTransfer(ne);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=ce===Ht?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Se&&(ie=Se.RGBA16_EXT),K===i.SHORT&&Se&&(ie=Se.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(R,b){let K;return R?b===null||b===Jn||b===Fr?K=i.DEPTH24_STENCIL8:b===Vn?K=i.DEPTH32F_STENCIL8:b===Is&&(K=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===Fr?K=i.DEPTH_COMPONENT24:b===Vn?K=i.DEPTH_COMPONENT32F:b===Is&&(K=i.DEPTH_COMPONENT16),K}function S(R,b){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){let b=new WeakRef(R);n.get(R).__ref=b,g.add(b),v.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(R){O(R.target)}function F(R){P(R.target)}function O(R){R.removeEventListener("dispose",D),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function P(R){R.removeEventListener("dispose",F),C(R),V(R)}function X(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):O(b))}g.clear(),h.clear()}function $(R){let b=n.get(R);if(b.__webglInit===void 0)return;let K=R.source,Me=d.get(K);if(Me){let ne=Me[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&Y(R),Object.keys(Me).length===0&&d.delete(K)}n.remove(R)}function Y(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let K=R.source,Me=d.get(K);delete Me[b.__cacheKey],o.memory.textures--}function V(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&O(K),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ve=0;ve<b.__webglFramebuffer[ne].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Me=R.textures;for(let ne=0,ve=Me.length;ne<ve;ne++){let Se=n.get(Me[ne]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(Me[ne])}n.remove(R)}let G=0;function q(){G=0}function Q(){return G}function pe(R){G=R}function xe(){let R=G;return R>=r.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function _(R,b){let K=n.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let Me=R.image;if(Me===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,R,b);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function N(R,b){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){se(K,R,b);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function z(R,b){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){se(K,R,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function W(R,b){let K=n.get(R);if(R.version>0&&K.__version!==R.version){ye(K,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let oe={[Ga]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},ue={[sn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},ae={[Af]:i.NEVER,[Iu]:i.ALWAYS,[Rf]:i.LESS,[Cu]:i.LEQUAL,[Cf]:i.EQUAL,[Pu]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function Ee(R,b){if(b.type===Vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===nn||b.magFilter===yl||b.magFilter===Go||b.magFilter===Rn||b.minFilter===nn||b.minFilter===yl||b.minFilter===Go||b.minFilter===Rn)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,oe[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,oe[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,oe[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ue[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==Go&&b.minFilter!==Rn||b.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Re(R,b){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),I(b));let Me=b.source,ne=d.get(Me);ne===void 0&&(ne={},d.set(Me,ne));let ve=Z(b);if(ve!==R.__cacheKey){ne[ve]===void 0&&(ne[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ne[ve].usedTimes++;let Se=ne[R.__cacheKey];Se!==void 0&&(ne[R.__cacheKey].usedTimes--,Se.usedTimes===0&&Y(b)),R.__cacheKey=ve,R.__webglTexture=ne[ve].texture}return K}function ee(R,b,K){return Math.floor(Math.floor(R/K)/b)}function de(R,b,K,Me){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,Me,b.data);else{ve.sort((U,le)=>U.start-le.start);let Se=0;for(let U=1;U<ve.length;U++){let le=ve[Se],re=ve[U],Ce=le.start+le.count,Ae=ee(re.start,b.width,4),Pe=ee(le.start,b.width,4);re.start<=Ce+1&&Ae===Pe&&ee(re.start+re.count-1,b.width,4)===Ae?le.count=Math.max(le.count,re.start+re.count-le.start):(++Se,ve[Se]=re)}ve.length=Se+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,le=ve.length;U<le;U++){let re=ve[U],Ce=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Pe=Ce%b.width,$e=Math.floor(Ce/b.width),Ue=Ae,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Pe,$e,Ue,we,K,Me,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function se(R,b,K){let Me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=i.TEXTURE_3D);let ne=Re(R,b),ve=b.source;t.bindTexture(Me,R.__webglTexture,i.TEXTURE0+K);let Se=n.get(ve);if(ve.version!==Se.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let we=At.getPrimaries(At.workingColorSpace),Qe=b.colorSpace===_i?null:At.getPrimaries(b.colorSpace),ft=b.colorSpace===_i||we===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ce=y(b.image,!1,r.maxTextureSize);ce=je(b,ce);let be=s.convert(b.format,b.colorSpace),U=s.convert(b.type),le=T(b.internalFormat,be,U,b.normalized,b.colorSpace,b.isVideoTexture);Ee(Me,b);let re,Ce=b.mipmaps,Ae=b.isVideoTexture!==!0,Pe=Se.__version===void 0||ne===!0,$e=ve.dataReady,Ue=S(b,ce);if(b.isDepthTexture)le=x(b.format===ji,b.type),Pe&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,be,U,null));else if(b.isDataTexture)if(Ce.length>0){Ae&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ue,le,Ce[0].width,Ce[0].height);for(let we=0,Qe=Ce.length;we<Qe;we++)re=Ce[we],Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,re.width,re.height,be,U,re.data):t.texImage2D(i.TEXTURE_2D,we,le,re.width,re.height,0,be,U,re.data);b.generateMipmaps=!1}else Ae?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ue,le,ce.width,ce.height),$e&&de(b,ce,be,U)):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,be,U,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ae&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,le,Ce[0].width,Ce[0].height,ce.depth);for(let we=0,Qe=Ce.length;we<Qe;we++)if(re=Ce[we],b.format!==Kn)if(be!==null)if(Ae){if($e)if(b.layerUpdates.size>0){let ft=ku(re.width,re.height,b.format,b.type);for(let Fe of b.layerUpdates){let Ct=re.data.subarray(Fe*ft/re.data.BYTES_PER_ELEMENT,(Fe+1)*ft/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Fe,re.width,re.height,1,be,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,re.width,re.height,ce.depth,be,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,le,re.width,re.height,ce.depth,0,re.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,re.width,re.height,ce.depth,be,U,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,le,re.width,re.height,ce.depth,0,be,U,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ae&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ue,le,Ce[0].width,Ce[0].height);for(let we=0,Qe=Ce.length;we<Qe;we++)re=Ce[we],b.format!==Kn?be!==null?Ae?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,re.width,re.height,be,re.data):t.compressedTexImage2D(i.TEXTURE_2D,we,le,re.width,re.height,0,re.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,re.width,re.height,be,U,re.data):t.texImage2D(i.TEXTURE_2D,we,le,re.width,re.height,0,be,U,re.data)}else if(b.isDataArrayTexture)if(Ae){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,le,ce.width,ce.height,ce.depth),$e)if(b.layerUpdates.size>0){let we=ku(ce.width,ce.height,b.format,b.type);for(let Qe of b.layerUpdates){let ft=ce.data.subarray(Qe*we/ce.data.BYTES_PER_ELEMENT,(Qe+1)*we/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,ce.width,ce.height,1,be,U,ft)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,U,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ce.width,ce.height,ce.depth,0,be,U,ce.data);else if(b.isData3DTexture)Ae?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ue,le,ce.width,ce.height,ce.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,U,ce.data)):t.texImage3D(i.TEXTURE_3D,0,le,ce.width,ce.height,ce.depth,0,be,U,ce.data);else if(b.isFramebufferTexture){if(Pe)if(Ae)t.texStorage2D(i.TEXTURE_2D,Ue,le,ce.width,ce.height);else{let we=ce.width,Qe=ce.height;for(let ft=0;ft<Ue;ft++)t.texImage2D(i.TEXTURE_2D,ft,le,we,Qe,0,be,U,null),we>>=1,Qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),ce.parentNode!==we){we.appendChild(ce),h.add(b),we.onpaint=Qe=>{let ft=Qe.changedElements;for(let Fe of h)ft.includes(Fe.image)&&(Fe.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ft=i.RGBA,Fe=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Fe,Ct,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ae&&Pe){let we=Ke(Ce[0]);t.texStorage2D(i.TEXTURE_2D,Ue,le,we.width,we.height)}for(let we=0,Qe=Ce.length;we<Qe;we++)re=Ce[we],Ae?$e&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,be,U,re):t.texImage2D(i.TEXTURE_2D,we,le,be,U,re);b.generateMipmaps=!1}else if(Ae){if(Pe){let we=Ke(ce);t.texStorage2D(i.TEXTURE_2D,Ue,le,we.width,we.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,U,ce)}else t.texImage2D(i.TEXTURE_2D,0,le,be,U,ce);w(b)&&b.mipmapsAutoUpdate===!0&&M(Me),Se.__version=ve.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ye(R,b,K){if(b.image.length!==6)return;let Me=Re(R,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let ve=n.get(ne);if(ne.version!==ve.__version||Me===!0){t.activeTexture(i.TEXTURE0+K);let Se=At.getPrimaries(At.workingColorSpace),ie=b.colorSpace===_i?null:At.getPrimaries(b.colorSpace),ce=b.colorSpace===_i||Se===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,le=[];for(let Fe=0;Fe<6;Fe++)!be&&!U?le[Fe]=y(b.image[Fe],!0,r.maxCubemapSize):le[Fe]=U?b.image[Fe].image:b.image[Fe],le[Fe]=je(b,le[Fe]);let re=le[0],Ce=s.convert(b.format,b.colorSpace),Ae=s.convert(b.type),Pe=T(b.internalFormat,Ce,Ae,b.normalized,b.colorSpace),$e=b.isVideoTexture!==!0,Ue=ve.__version===void 0||Me===!0,we=ne.dataReady,Qe=S(b,re);Ee(i.TEXTURE_CUBE_MAP,b);let ft;if(b.isDepthTexture){if(Pe=x(b.format===ji,b.type),Ue)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,re.width,re.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,re.width,re.height,0,Ce,Ae,null)}else if(be){$e&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Pe,re.width,re.height);for(let Fe=0;Fe<6;Fe++){ft=le[Fe].mipmaps;for(let Ct=0;Ct<ft.length;Ct++){let Dt=ft[Ct];b.format!==Kn?Ce!==null?$e?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct,0,0,Dt.width,Dt.height,Ce,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct,Pe,Dt.width,Dt.height,0,Dt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct,0,0,Dt.width,Dt.height,Ce,Ae,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct,Pe,Dt.width,Dt.height,0,Ce,Ae,Dt.data)}}}else{if(ft=b.mipmaps,$e&&Ue){ft.length>0&&Qe++;let Fe=Ke(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Pe,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(U){$e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,le[Fe].width,le[Fe].height,Ce,Ae,le[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,le[Fe].width,le[Fe].height,0,Ce,Ae,le[Fe].data);for(let Ct=0;Ct<ft.length;Ct++){let Gn=ft[Ct].image[Fe].image;$e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct+1,0,0,Gn.width,Gn.height,Ce,Ae,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct+1,Pe,Gn.width,Gn.height,0,Ce,Ae,Gn.data)}}else{$e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ce,Ae,le[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,Ce,Ae,le[Fe]);for(let Ct=0;Ct<ft.length;Ct++){let Dt=ft[Ct];$e?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct+1,0,0,Ce,Ae,Dt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ct+1,Pe,Ce,Ae,Dt.image[Fe])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=ne.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _e(R,b,K,Me,ne,ve){let Se=s.convert(K.format,K.colorSpace),ie=s.convert(K.type),ce=T(K.internalFormat,Se,ie,K.normalized,K.colorSpace),be=n.get(b),U=n.get(K);if(U.__renderTarget=b,!be.__hasExternalTextures){let le=Math.max(1,b.width>>ve),re=Math.max(1,b.height>>ve);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ve,ce,le,re,b.depth,0,Se,ie,null):t.texImage2D(ne,ve,ce,le,re,0,Se,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ne,U.__webglTexture,0,Gt(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ne,U.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(R,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let Me=b.depthTexture,ne=Me&&Me.isDepthTexture?Me.type:null,ve=x(b.stencilBuffer,ne),Se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(b),ve,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,R)}else{let Me=b.textures;for(let ne=0;ne<Me.length;ne++){let ve=Me[ne],Se=s.convert(ve.format,ve.colorSpace),ie=s.convert(ve.type),ce=T(ve.internalFormat,Se,ie,ve.normalized,ve.colorSpace);Ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(b),ce,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,b,K){let Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(b.depthTexture);ne.__renderTarget=b;let ve=Me?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),Me?W(b.depthTexture,0):_(b.depthTexture,0);let Se=ne.__webglTexture,ie=Gt(b),ce=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,be=b.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zi)Ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ce,Se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,be,ce,Se,0);else if(b.depthTexture.format===ji)Ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ce,Se,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,be,ce,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let b=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Me=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",ne)};Me.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=Me}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let Me=0;Me<6;Me++)Oe(b.__webglFramebuffer[Me],R,Me);else R.texture.mipmaps.length>0?Oe(b.__webglFramebuffer[0],R,0):Oe(b.__webglFramebuffer,R,0);else if(K){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ze(b.__webglDepthbuffer[Me],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ze(b.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,b,K){let Me=n.get(R);b!==void 0&&_e(Me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&rt(R)}function mt(R){let b=R.texture,K=n.get(R),Me=n.get(b);R.addEventListener("dispose",F),I(R);let ne=R.textures,ve=R.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=b.version,o.memory.textures++),ve){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let ce=0;ce<b.mipmaps.length;ce++)K.__webglFramebuffer[ie][ce]=i.createFramebuffer()}else K.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)K.__webglFramebuffer[ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ie=0,ce=ne.length;ie<ce;ie++){let be=n.get(ne[ie]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ne(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){let ce=ne[ie];K.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);let be=s.convert(ce.format,ce.colorSpace),U=s.convert(ce.type),le=T(ce.internalFormat,be,U,ce.normalized,ce.colorSpace,R.isXRRenderTarget===!0),re=Gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)_e(K.__webglFramebuffer[ie][ce],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else _e(K.__webglFramebuffer[ie],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ie=0,ce=ne.length;ie<ce;ie++){let be=ne[ie],U=n.get(be),le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,U.__webglTexture),Ee(le,be),_e(K.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+ie,le,0),w(be)&&M(le)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Me.__webglTexture),Ee(ie,b),b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)_e(K.__webglFramebuffer[ce],R,b,i.COLOR_ATTACHMENT0,ie,ce);else _e(K.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ie,0);w(b)?M(ie):b.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rt(R)}function k(R){let b=R.textures;for(let K=0,Me=b.length;K<Me;K++){let ne=b[K];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let ve=A(R),Se=n.get(ne).__webglTexture;t.bindTexture(ve,Se),M(ve),t.unbindTexture()}}}let Xt=[];function vt(R){if(R.samples>0){if(Ne(R)===!1){let b=R.textures,K=R.width,Me=R.height,ne=i.COLOR_BUFFER_BIT,ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(R),ie=b.length>1;if(ie)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<b.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let U=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,Me,0,0,K,Me,ne,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let U=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Gt(R){return Math.min(r.maxSamples,R.samples)}function Ne(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function je(R,b){let K=R.colorSpace,Me=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==go&&K!==_i&&(At.getTransfer(K)===Ht?(Me!==Kn||ne!==mn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",K)),b}function Ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=pe,this.setTexture2D=_,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=W,this.rebindTextures=pt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ne,this.dispose=X}function u1(i,e){function t(n,r=_i){let s,o=At.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===kt)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Kn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Ls)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Wo||n===qo||n===Xo||n===Yo)if(o===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===$o||n===Fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Il||n===Ll)return o===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return s.COMPRESSED_R11_EAC;if(n===Ul)return s.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return s.COMPRESSED_RG11_EAC;if(n===Fl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Ol||n===Bl||n===Hl||n===kl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl||n===Jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kl)return o===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Zo||n===nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:h1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Ei{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ju,p={},y=t.getContextAttributes(),w=null,M=null,A=[],T=[],x=new he,S=null,I=null,C=new Bn;C.viewport=new Ut;let D=new Bn;D.viewport=new Ut;let F=[C,D],O=new gl,P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _=A[Z];return _===void 0&&(_=new Ms,A[Z]=_),_.getTargetRaySpace()},this.getControllerGrip=function(Z){let _=A[Z];return _===void 0&&(_=new Ms,A[Z]=_),_.getGripSpace()},this.getHand=function(Z){let _=A[Z];return _===void 0&&(_=new Ms,A[Z]=_),_.getHandSpace()};function $(Z){let _=T.indexOf(Z.inputSource);if(_===-1)return;let N=A[_];N!==void 0&&(N.update(Z.inputSource,Z.frame,c||o),N.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",V);for(let Z=0;Z<A.length;Z++){let _=T[Z];_!==null&&(T[Z]=null,A[Z].disconnect(_))}P=null,X=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(w),d=null,f=null,h=null,r=null,M=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,z=null,W=null;y.depth&&(W=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=y.stencil?ji:Zi,z=y.stencil?Fr:Jn);let oe={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new It(f.textureWidth,f.textureHeight,{format:Kn,type:mn,depthTexture:new gi(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let N={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,N),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new It(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Z){for(let _=0;_<Z.removed.length;_++){let N=Z.removed[_],z=T.indexOf(N);z>=0&&(T[z]=null,A[z].disconnect(N))}for(let _=0;_<Z.added.length;_++){let N=Z.added[_],z=T.indexOf(N);if(z===-1){for(let oe=0;oe<A.length;oe++)if(oe>=T.length){T.push(N),z=oe;break}else if(T[oe]===null){T[oe]=N,z=oe;break}if(z===-1)break}let W=A[z];W&&W.connect(N)}}function G(Z,_){_===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let _=Z.near,N=Z.far;m.texture!==null&&(m.depthNear>0&&(_=m.depthNear),m.depthFar>0&&(N=m.depthFar)),O.near=D.near=C.near=_,O.far=D.far=C.far=N,(P!==O.near||X!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,X=O.far),O.layers.mask=Z.layers.mask|6,C.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let z=Z.parent,W=O.cameras;G(O,z);for(let oe=0;oe<W.length;oe++)G(W[oe],z);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,O,z)};function q(Z,_,N){N===null?Z.matrix.copy(_.matrixWorld):(Z.matrix.copy(N.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_.projectionMatrix),Z.projectionMatrixInverse.copy(_.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Q=null;function pe(Z,_){if(u=_.getViewerPose(c||o),g=_,u!==null){let N=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let z=!1;N.length!==O.cameras.length&&(O.cameras.length=0,z=!0);for(let ae=0;ae<N.length;ae++){let Ee=N[ae],Re=null;if(d!==null)Re=d.getViewport(Ee);else{let de=h.getViewSubImage(f,Ee);Re=de.viewport,ae===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let ee=F[ae];ee===void 0&&(ee=new Bn,ee.layers.enable(ae),ee.viewport=new Ut,F[ae]=ee),ee.matrix.fromArray(Ee.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Re.x,Re.y,Re.width,Re.height),ae===0&&(O.matrix.copy(ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),z===!0&&O.cameras.push(ee)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let ae=h.getDepthInformation(N[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,r.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let ae=0;ae<N.length;ae++){let Ee=N[ae].camera;if(Ee){let Re=p[Ee];Re||(Re=new Ao,p[Ee]=Re);let ee=h.getCameraImage(Ee);Re.sourceTexture=ee}}}}for(let N=0;N<A.length;N++){let z=T[N],W=A[N];z!==null&&W!==void 0&&W.update(z,_,c||o)}Q&&Q(Z,_),_.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_}),g=null}let xe=new dd;xe.setAnimationLoop(pe),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},d1=new Je,bd=new ut;bd.set(-1,0,0,0,1,0,0,0,1);function p1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function m1(i,e,t,n){let r={},s={};function o(y,w){let M=w.program;n.uniformBlockBinding(y,M,r[y.id])}function a(y,w){let M=r[y.id];M===void 0&&(g(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(y,A);let T=e.render.frame;s[y.id]!==T&&(c(y),s[y.id]=T)}function l(y){let w=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=r[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=M.length;T<x;T++){let S=M[T];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)u(S[I],T,I,A);else u(S,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,A){if(f(y,w,M,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let C=x[I],D=v(C,!0);h(C,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,A){let T=y.value,x=w+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let S=A[x],I=!1;for(let C=0;C<T.length;C++)d(T[C],S,C)===!0&&(I=!0);return I}return d(T,A,x)}function d(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let A=w[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,M=0,A=16;for(let x=0,S=w.length;x<S;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,D=I.length;C<D;C++){let F=I[C],O=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(w[x])||Array.isArray(F.value),X=M;for(let Y=0,V=O.length;Y<V;Y++){let G=O[Y],q=v(G,P),Q=M%A,pe=Q%q.boundary,xe=Q+pe;M+=pe,xe!==0&&A-xe<q.storage&&(M+=A-xe),Y===0&&(X=M),M+=q.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((M-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let T=M%A;return T>0&&(M+=A-T),y.__size=M,y.__cache={},this}function v(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:p}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function x1(){return Di===null&&(Di=new So(g1,16,16,xr,kt),Di.name="DFG_LUT",Di.minFilter=nn,Di.magFilter=nn,Di.wrapS=wi,Di.wrapT=wi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var ac=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,m=new Set([Tl,El,wl]),p=new Set([mn,Jn,Is,Fr,Sl,bl]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,O=null,P=null,X=null;this._outputColorSpace=On;let $=0,Y=0,V=null,G=-1,q=null,Q=new Ut,pe=new Ut,xe=null,Z=new Ye(0),_=0,N=t.width,z=t.height,W=1,oe=null,ue=null,ae=new Ut(0,0,N,z),Ee=new Ut(0,0,N,z),Re=!1,ee=new Ri,de=new $a,se=!1,ye=!1,_e=new Je,Ze=new L,Oe=new Ut,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return V===null?W:1}let k=n;function Xt(E,H){return t.getContext(E,H)}let vt,Gt,Ne,Lt,je,Ke,R,b,K,Me,ne,ve,Se,ie,ce,be,U,le,re,Ce,Ae,Pe,$e;try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),k===null){let H="webgl2";if(k=Xt(H,E),k===null)throw Xt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(E){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ot("WebGLRenderer: "+E.message),E}function Ue(){vt=new Rx(k),vt.init(),Ae=new u1(k,vt),Gt=new xx(k,vt,e,Ae),Ne=new l1(k,vt),Gt.reversedDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),O=k.createFramebuffer(),P=k.createFramebuffer(),X=k.createFramebuffer(),Lt=new Ix(k),je=new $v,Ke=new c1(k,vt,Ne,je,Gt,Ae,Lt),R=new Ax(C),b=new Dm(k),Pe=new mx(k,b),K=new Cx(k,b,Lt,Pe),Me=new Dx(k,K,b,Pe,Lt),le=new Lx(k,Gt,Ke),ce=new vx(je),ne=new Yv(C,R,vt,Gt,Pe,ce),ve=new p1(C,je),Se=new Jv,ie=new n1(vt),U=new px(C,R,Ne,Me,g,l),be=new a1(C,Me,Gt),$e=new m1(k,Lt,Gt,Ne),re=new gx(k,vt,Lt),Ce=new Px(k,vt,Lt),Lt.programs=ne.programs,C.capabilities=Gt,C.extensions=vt,C.properties=je,C.renderLists=Se,C.shadowMap=be,C.state=Ne,C.info=Lt}v!==mn&&(I=new Ux(v,t.width,t.height,a,r,s));let we=new Ku(C,k);this.xr=we,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(N,z,!1))},this.getSize=function(E){return E.set(N,z)},this.setSize=function(E,H,te=!0){if(we.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,z=H,t.width=Math.floor(E*W),t.height=Math.floor(H*W),te===!0&&(t.style.width=E+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(N*W,z*W).floor()},this.setDrawingBufferSize=function(E,H,te){N=E,z=H,W=te,t.width=Math.floor(E*te),t.height=Math.floor(H*te),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(v===mn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,H,te,J){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,H,te,J),Ne.viewport(Q.copy(ae).multiplyScalar(mt()).round())},this.getScissor=function(E){return E.copy(Ee)},this.setScissor=function(E,H,te,J){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,H,te,J),Ne.scissor(pe.copy(Ee).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(E){Ne.setScissorTest(Re=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,te=!0){let J=0;if(E){let j=!1;if(V!==null){let Ie=V.texture.format;j=m.has(Ie)}if(j){let Ie=V.texture.type,Ge=p.has(Ie),Le=U.getClearColor(),ze=U.getClearAlpha(),Xe=Le.r,st=Le.g,at=Le.b;Ge?(y[0]=Xe,y[1]=st,y[2]=at,y[3]=ze,k.clearBufferuiv(k.COLOR,0,y)):(w[0]=Xe,w[1]=st,w[2]=at,w[3]=ze,k.clearBufferiv(k.COLOR,0,w))}else J|=k.COLOR_BUFFER_BIT}H&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),U.dispose(),Se.dispose(),ie.dispose(),Ke.dispose(),je.dispose(),R.dispose(),Me.dispose(),K.dispose(),Pe.dispose(),$e.dispose(),ne.dispose(),we.dispose(),we.removeEventListener("sessionstart",li),we.removeEventListener("sessionend",Xs),Pn.stop()};function Qe(E){E.preventDefault(),Du("WebGLRenderer: Context Lost."),D=!0}function ft(){Du("WebGLRenderer: Context Restored."),D=!1;let E=Lt.autoReset,H=be.enabled,te=be.autoUpdate,J=be.needsUpdate,j=be.type;Ue(),Lt.autoReset=E,be.enabled=H,be.autoUpdate=te,be.needsUpdate=J,be.type=j}function Fe(E){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ct(E){let H=E.target;H.removeEventListener("dispose",Ct),Dt(H)}function Dt(E){Gn(E),je.remove(E)}function Gn(E){let H=je.get(E).programs;H!==void 0&&(H.forEach(function(te){ne.releaseProgram(te)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,te,J,j,Ie){H===null&&(H=rt);let Ge=j.isMesh&&j.matrixWorld.determinantAffine()<0,Le=Zs(E,H,te,J,j);Ne.setMaterial(J,Ge);let ze=te.index,Xe=1;if(J.wireframe===!0){if(ze=K.getWireframeAttribute(te),ze===void 0)return;Xe=2}let st=te.drawRange,at=te.attributes.position,qe=st.start*Xe,bt=(st.start+st.count)*Xe;Ie!==null&&(qe=Math.max(qe,Ie.start*Xe),bt=Math.min(bt,(Ie.start+Ie.count)*Xe)),ze!==null?(qe=Math.max(qe,0),bt=Math.min(bt,ze.count)):at!=null&&(qe=Math.max(qe,0),bt=Math.min(bt,at.count));let xt=bt-qe;if(xt<0||xt===1/0)return;Pe.setup(j,J,Le,te,ze);let Wt,Nt=re;if(ze!==null&&(Wt=b.get(ze),Nt=Ce,Nt.setIndex(Wt)),j.isMesh)J.wireframe===!0?(Ne.setLineWidth(J.wireframeLinewidth*mt()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(j.isLine){let rn=J.linewidth;rn===void 0&&(rn=1),Ne.setLineWidth(rn*mt()),j.isLineSegments?Nt.setMode(k.LINES):j.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else j.isPoints?Nt.setMode(k.POINTS):j.isSprite&&Nt.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let rn=j._multiDrawStarts,ke=j._multiDrawCounts,Zt=j._multiDrawCount,Pt=ze?b.get(ze).bytesPerElement:1,Hi=je.get(J).currentProgram.getUniforms();for(let un=0;un<Zt;un++)Hi.setValue(k,"_gl_DrawID",un),Nt.render(rn[un]/Pt,ke[un])}else if(j.isInstancedMesh)Nt.renderInstances(qe,xt,j.count);else if(te.isInstancedBufferGeometry){let rn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ke=Math.min(te.instanceCount,rn);Nt.renderInstances(qe,xt,ke)}else Nt.render(qe,xt)};function qs(E,H,te,J){F!==null&&E.isNodeMaterial&&F.setObject(J,E),se===!0&&ce.setState(E,te,!1),E.transparent===!0&&E.side===$t&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,ir(E,H,J),E.side=Ii,E.needsUpdate=!0,ir(E,H,J),E.side=$t):ir(E,H,J)}this.compile=function(E,H,te=null){te===null&&(te=E),F!==null&&F.renderStart(E,H,te),T=ie.get(te),T.init(H),S.push(T),te.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),E!==te&&E.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,se=ce.init(this.clippingPlanes,ye),se===!0&&ce.setGlobalState(this.clippingPlanes,H),F!==null&&be.render(T.state.shadowsArray,te,H);let J=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ie=j.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let Le=Ie[Ge];qs(Le,te,H,j),J.add(Le)}else qs(Ie,te,H,j),J.add(Ie)}),T=S.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(E,H,te=null){let J=this.compile(E,H,te);return new Promise(j=>{function Ie(){if(J.forEach(function(Ge){let ze=je.get(Ge).currentProgram;(ze===void 0||ze.isReady())&&J.delete(Ge)}),J.size===0){j(E);return}setTimeout(Ie,10)}vt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let et=null;function dt(E){et&&et(E)}function li(){Pn.stop()}function Xs(){Pn.start()}let Pn=new dd;Pn.setAnimationLoop(dt),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(E){et=E,we.setAnimationLoop(E),E===null?Pn.stop():Pn.start()},we.addEventListener("sessionstart",li),we.addEventListener("sessionend",Xs),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,H);let te=we.enabled===!0&&we.isPresenting===!0,J=I!==null&&(V===null||te)&&I.begin(C,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(H),H=we.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,H,V),T=ie.get(E,S.length),T.init(H),T.state.textureUnits=Ke.getTextureUnits(),S.push(T),_e.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?de.setFromArrayCamera(H):ee.setFromProjectionMatrix(_e,ti,H.reversedDepth),ye=this.localClippingEnabled,se=ce.init(this.clippingPlanes,ye),A=Se.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&_n(Ge,H,-1/0,C.sortObjects)}_n(E,H,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(oe,ue),pt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,pt&&U.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),se===!0&&ce.beginShadows();let j=T.state.shadowsArray;if(be.render(j,E,H),se===!0&&ce.endShadows(),(J&&I.hasRenderPass())===!1){let Ge=A.opaque,Le=A.transmissive;if(T.setupLights(),H.isArrayCamera){let ze=H.cameras;if(Le.length>0)for(let Xe=0,st=ze.length;Xe<st;Xe++){let at=ze[Xe];$r(Ge,Le,E,at)}pt&&U.render(E);for(let Xe=0,st=ze.length;Xe<st;Xe++){let at=ze[Xe];Ys(A,E,at,at.viewport)}}else Le.length>0&&$r(Ge,Le,E,H),pt&&U.render(E),Ys(A,E,H)}V!==null&&Y===0&&(Ke.updateMultisampleRenderTarget(V),Ke.updateRenderTargetMipmap(V)),J&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,H),Pe.resetDefaultState(),G=-1,q=null,S.pop(),S.length>0?(T=S[S.length-1],Ke.setTextureUnits(T.state.textureUnits),se===!0&&ce.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function _n(E,H,te,J){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ge=H.isArrayCamera?de:ee;if(!E.frustumCulled||E.intersectsFrustum(Ge)){J&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Le=Me.update(E),ze=E.material;ze.visible&&A.push(E,Le,ze,te,Oe.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=H.isArrayCamera?de:ee;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Le=Me.update(E),ze=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Oe.copy(Le.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Xe=Le.groups;for(let st=0,at=Xe.length;st<at;st++){let qe=Xe[st],bt=ze[qe.materialIndex];bt&&bt.visible&&A.push(E,Le,bt,te,Oe.z,qe,H)}}else ze.visible&&A.push(E,Le,ze,te,Oe.z,null,H)}}}let Ie=E.children;for(let Ge=0,Le=Ie.length;Ge<Le;Ge++)_n(Ie[Ge],H,te,J)}function Ys(E,H,te,J){let{opaque:j,transmissive:Ie,transparent:Ge}=E;T.setupLightsView(te),se===!0&&ce.setGlobalState(C.clippingPlanes,te),J&&Ne.viewport(Q.copy(J)),j.length>0&&Mi(j,H,te),Ie.length>0&&Mi(Ie,H,te),Ge.length>0&&Mi(Ge,H,te),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function $r(E,H,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let qe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new It(1,1,{generateMipmaps:!0,type:qe?kt:mn,minFilter:Rn,samples:Math.max(4,Gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ie=T.state.transmissionRenderTarget[J.id],Ge=J.viewport||Q;Ie.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Le=C.getRenderTarget(),ze=C.getActiveCubeFace(),Xe=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(Z),_=C.getClearAlpha(),_<1&&C.setClearColor(16777215,.5),C.clear(),pt&&U.render(te);let st=C.toneMapping;C.toneMapping=Li;let at=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),se===!0&&ce.setGlobalState(C.clippingPlanes,J),Mi(E,te,J),Ke.updateMultisampleRenderTarget(Ie),Ke.updateRenderTargetMipmap(Ie),vt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let bt=0,xt=H.length;bt<xt;bt++){let Wt=H[bt],{object:Nt,geometry:rn,material:ke,group:Zt}=Wt;if(ke.side===$t&&Nt.layers.test(J.layers)){let Pt=ke.side;ke.side=An,ke.needsUpdate=!0,Yt(Nt,te,J,rn,ke,Zt),ke.side=Pt,ke.needsUpdate=!0,qe=!0}}qe===!0&&(Ke.updateMultisampleRenderTarget(Ie),Ke.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Le,ze,Xe),C.setClearColor(Z,_),at!==void 0&&(J.viewport=at),C.toneMapping=st}function Mi(E,H,te){let J=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Ie=E.length;j<Ie;j++){let Ge=E[j],{object:Le,geometry:ze,group:Xe}=Ge,st=Ge.material;st.allowOverride===!0&&J!==null&&(st=J),Le.layers.test(te.layers)&&Yt(Le,H,te,ze,st,Xe)}}function Yt(E,H,te,J,j,Ie){F!==null&&j.isNodeMaterial&&F.setObject(E,j),E.onBeforeRender(C,H,te,J,j,Ie),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,H,te,J,E,Ie),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,C.renderBufferDirect(te,H,J,j,E,Ie),j.side=Ii,j.needsUpdate=!0,C.renderBufferDirect(te,H,J,j,E,Ie),j.side=$t):C.renderBufferDirect(te,H,J,j,E,Ie),E.onAfterRender(C,H,te,J,j,Ie)}function nr(E){let H=0;for(let te of E)te.texture!==null&&H++;return H}function ir(E,H,te){H.isScene!==!0&&(H=rt);let J=je.get(E),j=T.state.lights,Ie=T.state.shadowsArray,Ge=j.state.version,Le=ne.getParameters(E,j.state,Ie,H,te,T.state.lightProbeGridArray),ze=ne.getProgramCacheKey(Le),Xe=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;let st=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=R.get(E.envMap||J.environment,st),J.envMapRotation=J.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",Ct),Xe=new Map,J.programs=Xe,J.programVariants=new Map);let at=Xe.get(ze);if(at!==void 0){if(J.currentProgram===at&&J.lightsStateVersion===Ge)return $s(E,Le),at}else Le.uniforms=ne.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,te,Le),E.onBeforeCompile(Le,C),at=ne.acquireProgram(Le,ze),Xe.set(ze,at),J.uniforms=Le.uniforms;let qe=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=ce.uniform),$s(E,Le),J.needsLights=oa(E),J.lightsStateVersion=Ge,J.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.sunLights.value=j.state.sun,qe.sunLightShadows.value=j.state.sunShadow,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.sunShadowMatrix.value=j.state.sunShadowMatrix,qe.sunShadowCascade.value=j.state.sunShadowCascade,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=nr(T.state.lightProbeGridArray),J.currentProgram=at,J.uniformsList=null,at}function br(E,H,te,J,j){let Ie=je.get(E),Ge=Ie.currentProgram.id+","+J+","+j,Le=Ie.programVariants.get(Ge);return Le===void 0?(Le=ir(E,H,te),Ie.programVariants.set(Ge,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=J,Ie.toneMapping=j),Le}function Zr(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Ds.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function $s(E,H){let te=je.get(E);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function Zs(E,H,te,J,j){H.isScene!==!0&&(H=rt),Ke.resetTextureUnits();let Ie=H.fog,Ge=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,Le=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:At.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Xe=R.get(J.envMap||Ge,ze),st=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qe=!!te.morphAttributes.position,bt=!!te.morphAttributes.normal,xt=!!te.morphAttributes.color,Wt=Li;J.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Wt=C.toneMapping);let Nt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,rn=Nt!==void 0?Nt.length:0,ke=je.get(J),Zt=T.state.lights;if(se===!0&&(ye===!0||E!==q)){let Jt=E===q&&J.id===G;ce.setState(J,E,Jt)}let Pt=!1,Hi=!1;J.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Zt.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==Xe||J.fog===!0&&ke.fog!==Ie||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ce.numPlanes||ke.numIntersection!==ce.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==at||ke.morphTargets!==qe||ke.morphNormals!==bt||ke.morphColors!==xt||ke.morphTargetsCount!==rn||ke.numLightProbeGrids!==nr(T.state.lightProbeGridArray)?Pt=!0:(ke.outputColorSpace!==Le||ke.toneMapping!==Wt)&&(Hi=!0):(Pt=!0,ke.__version=J.version);let un=ke.currentProgram;(Pt===!0||Hi===!0)&&(un=Hi===!0?br(J,H,j,Le,Wt):ir(J,H,j),F&&J.isNodeMaterial&&F.onUpdateProgram(J,un,ke));let ki=!1,ci=!1,Si=!1,Tt=un.getUniforms(),hn=ke.uniforms;if(Ne.useProgram(un.program)&&(ki=!0,ci=!0,Si=!0),J.id!==G&&(G=J.id,ci=!0),ki||q!==E){Ne.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(k,"projectionMatrix",E.projectionMatrix),Tt.setValue(k,"viewMatrix",E.matrixWorldInverse);let Kt=Tt.map.cameraPosition;Kt!==void 0&&Kt.setValue(k,Ze.setFromMatrixPosition(E.matrixWorld)),Gt.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,ci=!0,Si=!0)}if(ke.needsLights&&(Zt.state.sunShadowMap.length>0&&Tt.setValue(k,"sunShadowMap",Zt.state.sunShadowMap,Ke),Zt.state.directionalShadowMap.length>0&&Tt.setValue(k,"directionalShadowMap",Zt.state.directionalShadowMap,Ke),Zt.state.spotShadowMap.length>0&&Tt.setValue(k,"spotShadowMap",Zt.state.spotShadowMap,Ke),Zt.state.pointShadowMap.length>0&&Tt.setValue(k,"pointShadowMap",Zt.state.pointShadowMap,Ke)),j.isSkinnedMesh){Tt.setOptional(k,j,"bindMatrix"),Tt.setOptional(k,j,"bindMatrixInverse");let Jt=j.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Tt.setValue(k,"boneTexture",Jt.boneTexture,Ke))}j.isBatchedMesh&&(Tt.setOptional(k,j,"batchingTexture"),Tt.setValue(k,"batchingTexture",j._matricesTexture,Ke),Tt.setOptional(k,j,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",j._indirectTexture,Ke),Tt.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",j._colorsTexture,Ke));let kn=te.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&le.update(j,te,un),(ci||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,Tt.setValue(k,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(hn.envMapIntensity.value=H.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=x1()),ci){if(Tt.setValue(k,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&Js(hn,Si),Ie&&J.fog===!0&&ve.refreshFogUniforms(hn,Ie),ve.refreshMaterialUniforms(hn,J,W,z,T.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Jt=M,Kt=0;for(let fn of T.state.lightProbeGridArray)fn.texture!==null&&(Jt.textures[Kt]=fn.texture,Jt.min[Kt]=fn.boundingBox.min,Jt.max[Kt]=fn.boundingBox.max,Jt.resolution[Kt]=fn.resolution,Kt++);for(let fn in Jt)Jt[fn].length=Kt;hn.probesSH.value=Jt.textures,hn.probesMin.value=Jt.min,hn.probesMax.value=Jt.max,hn.probesResolution.value=Jt.resolution}Ds.upload(k,Zr(ke),hn,Ke)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ds.upload(k,Zr(ke),hn,Ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(k,"center",j.center),Tt.setValue(k,"modelViewMatrix",j.modelViewMatrix),Tt.setValue(k,"normalMatrix",j.normalMatrix),Tt.setValue(k,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Jt=J.uniformsGroups;for(let Kt=0,fn=Jt.length;Kt<fn;Kt++){let jn=Jt[Kt];$e.update(jn,un),$e.bind(jn,un)}}return un}function Js(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function oa(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,H,te){let J=je.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),je.get(E.texture).__webglTexture=H,je.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let te=je.get(E);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,te=0){V=E,$=H,Y=te;let J=null,j=!1,Ie=!1;if(E){let Le=je.get(E);if(Le.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(k.FRAMEBUFFER,Le.__webglFramebuffer),Q.copy(E.viewport),pe.copy(E.scissor),xe=E.scissorTest,Ne.viewport(Q),Ne.scissor(pe),Ne.setScissorTest(xe),G=-1;return}else if(Le.__webglFramebuffer===void 0)Ke.setupRenderTarget(E);else if(Le.__hasExternalTextures)Ke.rebindTextures(E,je.get(E.texture).__webglTexture,je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let st=E.depthTexture;if(Le.__boundDepthTexture!==st){if(st!==null&&je.has(st)&&(E.width!==st.image.width||E.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);let Xe=je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?J=Xe[H][te]:J=Xe[H],j=!0):E.samples>0&&Ke.useMultisampledRTT(E)===!1?J=je.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?J=Xe[te]:J=Xe,Q.copy(E.viewport),pe.copy(E.scissor),xe=E.scissorTest}else Q.copy(ae).multiplyScalar(W).floor(),pe.copy(Ee).multiplyScalar(W).floor(),xe=Re;if(te!==0&&(J=O),Ne.bindFramebuffer(k.FRAMEBUFFER,J)&&Ne.drawBuffers(E,J),Ne.viewport(Q),Ne.scissor(pe),Ne.setScissorTest(xe),j){let Le=je.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,te)}else if(Ie){let Le=H;for(let ze=0;ze<E.textures.length;ze++){let Xe=je.get(E.textures[ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ze,Xe.__webglTexture,te,Le)}}else if(E!==null&&te!==0){let Le=je.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Le.__webglTexture,te)}G=-1};function Jr(E){let H=je.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Gt.textureFormatReadable(E.format),H.__typeReadable=Gt.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,te,J,j,Ie,Ge,Le=0){if(!(E&&E.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze){Ne.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Xe=E.textures[Le],st=Xe.format,at=Xe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let qe=Jr(Xe);if(qe.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-J&&te>=0&&te<=E.height-j&&k.readPixels(H,te,J,j,Ae.convert(st),Ae.convert(at),Ie)}finally{let Xe=V!==null?je.get(V).__webglFramebuffer:null;Ne.bindFramebuffer(k.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,H,te,J,j,Ie,Ge,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge],Array.isArray(ze)&&(ze=ze[0])),ze)if(H>=0&&H<=E.width-J&&te>=0&&te<=E.height-j){Ne.bindFramebuffer(k.FRAMEBUFFER,ze);let Xe=E.textures[Le],st=Xe.format,at=Xe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let qe=Jr(Xe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),k.readPixels(H,te,J,j,Ae.convert(st),Ae.convert(at),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let xt=V!==null?je.get(V).__webglFramebuffer:null;Ne.bindFramebuffer(k.FRAMEBUFFER,xt);let Wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Uf(k,Wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(bt),k.deleteSync(Wt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,te=0){let J=Math.pow(2,-te),j=Math.floor(E.image.width*J),Ie=Math.floor(E.image.height*J),Ge=H!==null?H.x:0,Le=H!==null?H.y:0;Ke.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Ge,Le,j,Ie),Ne.unbindTexture()},this.copyTextureToTexture=function(E,H,te=null,J=null,j=0,Ie=0){let Ge,Le,ze,Xe,st,at,qe,bt,xt,Wt=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(te!==null)Ge=te.max.x-te.min.x,Le=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,st=te.min.y,at=te.isBox3?te.min.z:0;else{let Tt=Math.pow(2,-j);Ge=Math.floor(Wt.width*Tt),Le=Math.floor(Wt.height*Tt),E.isDataArrayTexture?ze=Wt.depth:E.isData3DTexture?ze=Math.floor(Wt.depth*Tt):ze=1,Xe=0,st=0,at=0}J!==null?(qe=J.x,bt=J.y,xt=J.z):(qe=0,bt=0,xt=0);let Nt=Ae.convert(H.format),rn=Ae.convert(H.type),ke;H.isData3DTexture?(Ke.setTexture3D(H,0),ke=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),ke=k.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),ke=k.TEXTURE_2D),Ne.activeTexture(k.TEXTURE0),Ne.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Ne.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ne.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Zt=Ne.getParameter(k.UNPACK_ROW_LENGTH),Pt=Ne.getParameter(k.UNPACK_IMAGE_HEIGHT),Hi=Ne.getParameter(k.UNPACK_SKIP_PIXELS),un=Ne.getParameter(k.UNPACK_SKIP_ROWS),ki=Ne.getParameter(k.UNPACK_SKIP_IMAGES);Ne.pixelStorei(k.UNPACK_ROW_LENGTH,Wt.width),Ne.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wt.height),Ne.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),Ne.pixelStorei(k.UNPACK_SKIP_ROWS,st),Ne.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let ci=E.isDataArrayTexture||E.isData3DTexture,Si=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Tt=je.get(E),hn=je.get(H),kn=je.get(Tt.__renderTarget),Jt=je.get(hn.__renderTarget);Ne.bindFramebuffer(k.READ_FRAMEBUFFER,kn.__webglFramebuffer),Ne.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Kt=0;Kt<ze;Kt++)ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(E).__webglTexture,j,at+Kt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(H).__webglTexture,Ie,xt+Kt)),k.blitFramebuffer(Xe,st,Xe+Ge,st+Le,qe,bt,qe+Ge,bt+Le,k.DEPTH_BUFFER_BIT,k.NEAREST);Ne.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||je.has(E)){let Tt=je.get(E),hn=je.get(H);Ne.bindFramebuffer(k.READ_FRAMEBUFFER,P),Ne.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let kn=0;kn<ze;kn++)ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,j,at+kn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,j),Si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hn.__webglTexture,Ie,xt+kn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hn.__webglTexture,Ie),j!==0?k.blitFramebuffer(Xe,st,Xe+Ge,st+Le,qe,bt,qe+Ge,bt+Le,k.COLOR_BUFFER_BIT,k.NEAREST):Si?k.copyTexSubImage3D(ke,Ie,qe,bt,xt+kn,Xe,st,Ge,Le):k.copyTexSubImage2D(ke,Ie,qe,bt,Xe,st,Ge,Le);Ne.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Si?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(ke,Ie,qe,bt,xt,Ge,Le,ze,Nt,rn,Wt.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,Ie,qe,bt,xt,Ge,Le,ze,Nt,Wt.data):k.texSubImage3D(ke,Ie,qe,bt,xt,Ge,Le,ze,Nt,rn,Wt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,qe,bt,Ge,Le,Nt,rn,Wt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,qe,bt,Wt.width,Wt.height,Nt,Wt.data):k.texSubImage2D(k.TEXTURE_2D,Ie,qe,bt,Ge,Le,Nt,rn,Wt);Ne.pixelStorei(k.UNPACK_ROW_LENGTH,Zt),Ne.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt),Ne.pixelStorei(k.UNPACK_SKIP_PIXELS,Hi),Ne.pixelStorei(k.UNPACK_SKIP_ROWS,un),Ne.pixelStorei(k.UNPACK_SKIP_IMAGES,ki),Ie===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),Ne.unbindTexture()},this.initRenderTarget=function(E){je.get(E).__webglFramebuffer===void 0&&Ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ke.setTextureCube(E,0):E.isData3DTexture?Ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ke.setTexture2DArray(E,0):Ke.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){$=0,Y=0,V=null,Ne.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var uc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},v1=new Un(-1,1,1,-1,0,1),ju=class extends Ft{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},_1=new ju,Ui=class{constructor(e){this._mesh=new yt(_1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fs=class i extends uc{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new It(s,o,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new It(s,o,{type:kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new It(s,o,{type:kt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=wd;this.highPassUniforms=Hr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new he(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hr.clone(hc.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader,premultipliedAlpha:!0,blending:Dr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new ln,this._fsQuad=new Ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let r=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Mt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fs.BlurDirectionX=new he(1,0);Fs.BlurDirectionY=new he(0,1);var Ed=new L,y1=new En,Td=new L,fc=class extends Qt{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var Fi=new Je,M1=new Je,dc=class{constructor(e={}){let t=this,n,r,s,o,a={camera:{style:""},objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l;let c=document.createElement("div");c.style.transformOrigin="0 0",c.style.pointerEvents="none",l.appendChild(c);let u=document.createElement("div");u.style.transformStyle="preserve-3d",c.appendChild(u),this.getSize=function(){return{width:n,height:r}},this.render=function(m,p){let y=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(c.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(r/p.view.height)}px )`,c.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):c.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let w,M;p.isOrthographicCamera&&(w=-(p.right+p.left)/2,M=(p.top+p.bottom)/2);let A=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,T=p.isOrthographicCamera?`scale( ${A} )scale(`+y+")translate("+h(w)+"px,"+h(M)+"px)"+f(p.matrixWorldInverse):`scale( ${A} )translateZ(`+y+"px)"+f(p.matrixWorldInverse),S=(p.isPerspectiveCamera?"perspective("+y+"px) ":"")+T+"translate("+s+"px,"+o+"px)";a.camera.style!==S&&(u.style.transform=S,a.camera.style=S),v(m,m,p,T)},this.setSize=function(m,p){n=m,r=p,s=n/2,o=r/2,l.style.width=m+"px",l.style.height=p+"px",c.style.width=m+"px",c.style.height=p+"px",u.style.width=m+"px",u.style.height=p+"px"};function h(m){return Math.abs(m)<1e-10?0:m}function f(m){let p=m.elements;return"matrix3d("+h(p[0])+","+h(-p[1])+","+h(p[2])+","+h(p[3])+","+h(p[4])+","+h(-p[5])+","+h(p[6])+","+h(p[7])+","+h(p[8])+","+h(-p[9])+","+h(p[10])+","+h(p[11])+","+h(p[12])+","+h(-p[13])+","+h(p[14])+","+h(p[15])+")"}function d(m){let p=m.elements;return"translate(-50%,-50%)"+("matrix3d("+h(p[0])+","+h(p[1])+","+h(p[2])+","+h(p[3])+","+h(-p[4])+","+h(-p[5])+","+h(-p[6])+","+h(-p[7])+","+h(p[8])+","+h(p[9])+","+h(p[10])+","+h(p[11])+","+h(p[12])+","+h(p[13])+","+h(p[14])+","+h(p[15])+")")}function g(m){m.isCSS3DObject&&(m.element.style.display="none");for(let p=0,y=m.children.length;p<y;p++)g(m.children[p])}function v(m,p,y,w){if(m.visible===!1){g(m);return}if(m.isCSS3DObject){let M=m.layers.test(y.layers)===!0,A=m.element;if(A.style.display=M===!0?"":"none",M===!0){m.onBeforeRender(t,p,y);let T;m.isCSS3DSprite?(Fi.copy(y.matrixWorldInverse),Fi.transpose(),m.rotation2D!==0&&Fi.multiply(M1.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(Ed,y1,Td),Fi.setPosition(Ed),Fi.scale(Td),Fi.elements[3]=0,Fi.elements[7]=0,Fi.elements[11]=0,Fi.elements[15]=1,T=d(Fi)):T=d(m.matrixWorld);let x=a.objects.get(m);if(x===void 0||x.style!==T){A.style.transform=T;let S={style:T};a.objects.set(m,S)}A.parentNode!==u&&u.appendChild(A),m.onAfterRender(t,p,y)}}for(let M=0,A=m.children.length;M<A;M++)v(m.children[M],p,y,w)}}};var Oi={min:[-17.336,0,-14.5],size:[40.436,5.2,37.6],dim:[148,24,136]},yi={x0:-1.8,x1:4.4,z0:-7.5,z1:9.5},vr={x0:-.6,x1:3.6,z0:-11.6,z1:-9.2},bn=[{x0:-1.6,x1:4.5,z0:.6,z1:8.4},{x0:-1.6,x1:4.5,z0:-9,z1:-.6}],Hs=-.09,Ad=-1.45,ea=[12.5,8,3.5,-1,-5.5,-10,-14],Bs=1.1,eh=4.5,mc=[10,5.5,1,-3.5,-8],ii={x0:5.62,x1:6.42,z0:.55,z1:7.45,h:.5},th=[7.7,3.3,-5.7],Sn={x0:-16.8,x1:-7.9,z0:-6.2,z1:3.7,h:3.55},Mn={z0:-2.45,z1:-.05,h:2.75},ri={r:1.95,y0:3.55,y1:4.05},qt={x:-12.7,z:-1.4,r:2.08,y:.03},Gr={x0:-.75,x1:3.65,y1:3.35,z:14.2},Rd={x:6.85,z0:-4.95,z1:-1.55,openZ0:-4.15,openZ1:-2.35,h:2.85},Qo={x0:7,x1:22.75,z0:-10.6,z1:14,wallH:2.75},Qi={x0:15.4,x1:22.8,z0:2.6,z1:14,h:3.35},Wr={x:15.4,z0:4.4,z1:11.4,openZ0:4.6,openZ1:7.4,h:3.05},ni={x0:5.4,x1:15.5,z0:14.1,z1:22.6,h:3.35},nh={z:14.1,x0:6.2,x1:13.6,h:3.05},S1={x0:-1.8,x1:5.2,z0:14.2,z1:22.6,h:3.35},Cd={z:14.1,x0:4.1,x1:5.2,h:3.05},Qu=i=>{let e=Math.hypot(...i);return i.map(t=>t/e)},ih={morning:{label:"Mattino",dir:Qu([.42,.8,-.3]),sun:[16.5,14,10.8],skyTop:[.6,.98,1.62],skyHor:[1.5,1.68,1.82],ground:[.13,.17,.07],lamps:.12,pool:0,exposure:.74},sunset:{label:"Tramonto",dir:Qu([.68,.38,-.6]),sun:[12.5,6.3,2.5],skyTop:[.33,.42,.74],skyHor:[1.75,.98,.6],ground:[.1,.09,.05],lamps:.42,pool:.12,exposure:.84},evening:{label:"Sera",dir:Qu([.6,.7,.3]),sun:[.05,.08,.16],skyTop:[.015,.035,.1],skyHor:[.05,.1,.2],ground:[.008,.014,.012],lamps:1,pool:.82,exposure:1.35}};var zs=[.13,.56,1],zi=[1,.62,.32],Os=[1,.73,.45],ta=[[5.86,8.02,.52],[5.62,8.36,.34],[5.98,8.52,.26],[-2.35,-9.75,.46],[-2.72,-9.6,.3],[-6.05,-2.95,.4],[-6.05,.42,.4],[-9.15,-5.55,.46],[-8.85,-5.2,.3],[-9.1,3.02,.46],[-13.55,2.95,.34],[-13.7,-5.7,.4],[22.2,3.4,.5],[21.85,3.22,.32],[10.62,11.35,.44],[13.05,11.5,.34],[16.1,5,0]].filter(i=>i[2]),rh=[[8.95,2,3.6],[9.25,2.15,9.6],[13.75,1.9,12.25],[8.95,1.95,-7.2],[15.6,2.1,-7.6],[20.4,1.95,-1.4]],QM=[...mc.map(i=>({p:[-6.05,2.75,i],c:zi,i:1.5})),...[11,8,5,2,-1,-4,-7,-10,-13].map(i=>({p:[-2.75,4.7,i],c:zi,i:1.3})),{p:[-4,2.5,-12.6],c:zi,i:3},{p:[.6,4.6,-13.45],c:zi,i:5.5,min:.5},{p:[2.8,4.6,-13.45],c:zi,i:5.5,min:.5},...ta.map(([i,e,t])=>({p:[i,t*.55,e],c:zi,i:.55,min:.75})),...[6.5,3.9,1.3].map(i=>({p:[6.1,1,i],c:zi,i:.7})),...[-13.5,-11,-8.8].flatMap(i=>[-5.85,3.35].map(e=>({p:[i,3.38,e],c:zs,i:1.7,min:1}))),...[-4.4,-1.4,1.6].map(i=>({p:[-15.3,3.38,i],c:zs,i:1.7,min:1})),...[-4.6,1.8].map(i=>({p:[-8.25,3.38,i],c:zs,i:1.5,min:1})),...[-13.4,-10.5].flatMap(i=>[-5.45,2.95].map(e=>({p:[i,1.9,e],c:zs,i:2.4,min:1}))),...[-2.3,-.5].map(i=>({p:[-14.75,.55,i],c:zs,i:4,min:1})),{p:[-7.6,2.55,-1.25],c:zs,i:2.6,min:1},...[[-10.8,.1],[-11.3,-3.3]].map(([i,e])=>({p:[i,.55,e],c:zi,i:.5,min:1})),...[[-3.2,8.2],[-1,10.6],[2.8,10.8],[7.2,10.8],[11,10.6],[-3.5,16.5],[10.8,14]].map(([i,e])=>({p:[e,.65,i],c:zi,i:1.7})),...rh.map(i=>({p:i,c:zi,i:5})),...[18,19.6,21.2,22.3].map(i=>({p:[i,3.15,13.45],c:Os,i:1.9,min:.55})),{p:[21.65,1.38,13.05],c:Os,i:3.4,min:.65},{p:[18.9,2.95,7.8],c:Os,i:1.5,min:.3},...[16.5,13.6,10.7,7.8].map(i=>({p:[i,3.1,16.7],c:Os,i:1.8,min:.5})),...[15.4,17.8,20.2].map(i=>({p:[-1.35,3.15,i],c:Os,i:1.7,min:.5})),{p:[1.5,3.05,17.8],c:Os,i:1.4,min:.28}],He=(i,e,t,n,r,s,o)=>({min:[i,t,r],max:[e,n,s],m:o});function pc(i,e,t,n,r,s,o,a){let l=[],c=r;for(let u of[...o].sort((h,f)=>h.z0-f.z0))l.push(He(i,e,t,n,c,u.z0,a),He(i,u.x0,t,n,u.z0,u.z1,a),He(u.x1,e,t,n,u.z0,u.z1,a)),c=u.z1;return l.push(He(i,e,t,n,c,s,a)),l}var gc=[...pc(-7.4,7.4,-.5,0,-14.4,14,bn,"floor"),...pc(-7.4,7.4,5,5.45,-14.4,14.4,[yi,vr],"plaster"),He(-7,-3.2,3.7,5,-14,14,"plaster"),He(-7.4,-7,0,5,-14.4,Mn.z0,"plaster"),He(-7.4,-7,0,5,Mn.z1,14.4,"plaster"),He(-7.4,-7,Mn.h,5,Mn.z0,Mn.z1,"plaster"),He(-17.2,-7.4,0,4.3,Sn.z0-.4,Sn.z0,"ardesia"),He(-17.2,-7.4,0,4.3,Sn.z1,Sn.z1+.4,"ardesia"),He(-17.2,-16.8,0,4.3,Sn.z0,Sn.z1,"ardesia"),He(-7.9,-7.4,0,4.3,Sn.z0,Mn.z0,"ardesia"),He(-7.9,-7.4,0,4.3,Mn.z1,Sn.z1,"ardesia"),He(-7.9,-7.4,Mn.h,4.3,Mn.z0,Mn.z1,"ardesia"),He(-7.4,7.4,0,5,-14.4,-14,"plaster"),He(-7.4,Gr.x0,0,5,14,14.4,"plaster"),He(Gr.x1,7.4,0,5,14,14.4,"plaster"),He(Gr.x0,Gr.x1,Gr.y1,5,14,14.4,"plaster"),He(6.6,7.2,eh,5,-14,14,"plaster"),...ea.flatMap(i=>[He(6.5,7.25,1.1,5,i-Bs/2,i+Bs/2,"plaster"),He(6.47,7.28,0,1.1,i-Bs/2-.03,i+Bs/2+.03,"plinth")]),...mc.flatMap(i=>[He(-7,-6.3,1.1,3.7,i-.5,i+.5,"plaster"),He(-7,-6.27,0,1.1,i-.53,i+.53,"plinth")]),He(-7,-6.95,0,1.1,-14,Mn.z0-.16,"plinth"),He(-7,-6.95,0,1.1,Mn.z1+.16,14,"plinth"),He(-1.6,4.8,0,5,-14,-13.9,"wood"),He(-6.3,-1.75,0,3.7,-14,-13.92,"darkwood"),He(7.25,23.1,0,Qo.wallH,-10.9,-10.55,"plaster"),He(22.65,23.05,0,Qo.wallH,-10.55,2.5,"plaster"),He(15.1,23.15,-.5,0,2.35,14,"travertine"),He(14.7,23.15,Qi.h,Qi.h+.35,2.15,14.05,"plaster"),He(15.2,23.15,0,Qi.h,2.35,2.65,"plaster"),He(22.8,23.15,0,Qi.h,2.65,23,"plaster"),He(15.2,15.52,0,Qi.h,2.65,Wr.z0,"plaster"),He(15.2,15.52,0,Qi.h,Wr.z1,14,"plaster"),He(15.2,15.52,Wr.h,Qi.h,Wr.z0,Wr.z1,"plaster"),He(17.4,22.8,0,Qi.h,13.88,14.18,"oak"),He(15.52,17.4,3.05,Qi.h,13.88,14.18,"oak"),He(-2.25,22.8,-.5,0,14,23,"travertine"),He(-2.25,23.15,ni.h,ni.h+.38,14,23,"plaster"),He(-2.25,22.8,0,ni.h,22.6,23,"plaster"),He(5.46,18.1,0,ni.h,17.3,17.6,"oak"),He(18.1,18.45,0,ni.h,14.18,22.6,"oak"),He(3.65,4.1,0,ni.h,13.95,14.3,"plaster"),He(5.2,6.2,0,ni.h,13.95,14.3,"plaster"),He(13.6,15.52,0,ni.h,13.95,14.3,"plaster"),He(4.1,13.6,nh.h,ni.h,13.95,14.3,"plaster"),He(5.32,5.46,0,ni.h,16.3,22.6,"oak"),He(5.16,5.32,0,ni.h,16.3,22.6,"plaster"),He(5.16,5.46,3.05,ni.h,14.3,16.3,"plaster"),He(-2.25,-1.8,0,S1.h,14.4,22.6,"oak"),He(-7.4,-2.25,0,5,14.4,14.8,"plaster")],eS=[...bn.map(i=>He(i.x0,i.x1,-.4,Hs,i.z0,i.z1,"water")),He(ii.x0,ii.x1,0,ii.h,ii.z0,ii.z1,"plinth"),He(ii.x0+.1,ii.x1-.1,ii.h,.85,ii.z0+.1,ii.z1-.1,"leaf"),...th.map(i=>He(-6.2,-4.05,.12,.42,i-.42,i+.42,"fabric")),He(-5.6,-2.4,0,1.05,-12.5,-11.8,"plinth"),He(.9,2.5,0,.55,-13.1,-12.3,"plinth"),He(.5,2.9,1.7,2.3,-13.2,-12.2,"leaf"),He(7.4,22.65,-.35,-.02,-10.55,2.35,"courtyard"),He(7.4,15.2,-.35,-.02,2.35,13.95,"courtyard"),He(14.5,21.8,0,1.1,-9.8,-5.5,"leaf"),He(7.6,10.2,0,1,1.8,12.6,"leaf"),He(10.6,12.9,0,.48,11.4,12.1,"oak"),He(19.8,20.75,.25,.72,10.3,13.2,"fabric"),He(17.65,18.6,.25,.72,10.3,13.2,"fabric"),He(18.75,19.65,0,.62,12.4,13.3,"oak"),...pc(-17.2,-7.4,-.5,0,Sn.z0,Sn.z1,[{x0:qt.x-1.85,x1:qt.x+1.85,z0:qt.z-1.85,z1:qt.z+1.85}],"bagnato"),He(qt.x-1.85,qt.x+1.85,-.4,.02,qt.z-1.85,qt.z+1.85,"acquablu"),...pc(-17.2,-7.9,Sn.h,ri.y1,Sn.z0,Sn.z1,[{x0:qt.x-1.73,x1:qt.x+1.73,z0:qt.z-1.73,z1:qt.z+1.73}],"volta"),He(-16.8,-15.5,0,Sn.h,Sn.z0,Sn.z1,"roccia"),He(-15.5,-14.65,2.7,3,qt.z-1.5,qt.z+1.5,"roccia"),He(23.1,70,-.3,-.1,-60,60,"grass"),He(7.4,23.1,-.3,-.1,-60,-10.9,"grass"),He(-30,70,-.3,-.1,23,65,"grass")];var lt=i=>Number(i).toFixed(4),ct={uTime:{value:0},uSunDir:{value:new L(.5,.78,.2)},uSunCol:{value:new Ye},uSkyTop:{value:new Ye},uSkyHor:{value:new Ye},uGround:{value:new Ye},uVolR:{value:null},uVolG:{value:null},uVolB:{value:null},uVolR2:{value:null},uVolG2:{value:null},uVolB2:{value:null},uVK:{value:0},uMean:{value:.4},uCaustic:{value:null},uNoise:{value:null},uWave:{value:null},uPoolGlow:{value:new Ye},uLamps:{value:0},uFro:{value:null},uFroK:{value:0},uFroVP:{value:new Je},uFroR:{value:new L(1,0,0)},uFroU:{value:new L(0,1,0)},uFr:{value:0},uShS:{value:new L(.02,.02,94)},uContatto:{value:null}},Cn={x:-17.4,z:-14.6,w:40.7,d:37.8};ht.shadowmap_pars_fragment+=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && ! defined( SHADOWMAP_TYPE_PCF )
uniform float uFr; uniform vec3 uShS;
float ombraSole(sampler2D m,vec2 size,float bias,vec4 c4){
  vec3 c=c4.xyz/c4.w, dx=dFdx(c), dy=dFdy(c); float det=dx.x*dy.y-dx.y*dy.x;
  vec2 pg=abs(det)>1e-14?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.); // pendenza della superficie vista dal sole
  if(uShS.x<=0.||c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
  c.z+=bias; vec2 mt=uShS.xy; float zm=1./uShS.z;
  float a=6.28318*fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(uFr,64.),vec2(.06711056,.00583715)))), n=0., zb=0.;
  mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
  const vec2 D[5]=vec2[5](vec2(.31,.05),vec2(-.42,.40),vec2(.06,-.70),vec2(.52,.68),vec2(-.93,-.27));
  for(int i=0;i<5;i++){ vec2 o=r*D[i]*.095*mt; float z=texture2D(m,c.xy+o).r, zr=c.z+clamp(dot(pg,o),-.45*zm,.45*zm)-.012*zm; if(z<zr){ n+=1.; zb+=z; } }
  if(n<.5) return 1.;
  float R=clamp((c.z-zb/n)*uShS.z*.0125,.013,.095), s=0.; if(n>4.5&&R>.09) return 0.;
  for(int i=0;i<9;i++){ float k=float(i), q=sqrt((k+.5)/9.), th=k*2.399963+a*1.7; vec2 o=vec2(cos(th),sin(th))*q*R*mt; s+=step(c.z+clamp(dot(pg,o),-.45*zm,.45*zm),texture2D(m,c.xy+o).r); }
  return s/9.;
}
#endif
`;ht.lights_fragment_begin=ht.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \][^;]*?vDirectionalShadowCoord\[ i \] \)/,"ombraSole( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, vDirectionalShadowCoord[ i ] )");var _r=`
uniform vec3 uSunDir;
float bx(float v,float a,float b,float s){return smoothstep(a-s,a+s,v)*(1.-smoothstep(b-s,b+s,v));}
float bar(float v,float c,float w,float s){return 1.-bx(v,c-w,c+w,s);}
float sunVis(vec3 p){
  if(p.x<-7.05){ // Grotta Blu: entra solo dalla finestra tonda
    vec3 s=uSunDir; if(p.y>4.1) return 1.; if(p.x+s.x*(5.4-p.y)/s.y>-7.4) return 0.;
    float t=(${lt(ri.y1)}-p.y)/s.y, e=.012+t*.007; vec2 q=p.xz+s.xz*t-vec2(${lt(qt.x)},${lt(qt.z)}); float r=length(q), a=1.-smoothstep(${lt(ri.r-.08)}-e,${lt(ri.r-.08)}+e,r);
    a*=bar(r,${lt(ri.r*.5)},.022,e); vec2 d=vec2(q.x+q.y,q.x-q.y)*.7071; a*=mix(1.,bar(d.x,0.,.02,e)*bar(d.y,0.,.02,e),step(${lt(ri.r*.5)},r));
    float u=(${lt(ri.y0)}-p.y)/s.y; if(u>0.) a*=1.-smoothstep(${lt(ri.r)}-e,${lt(ri.r)}+e,length(p.xz+s.xz*u-vec2(${lt(qt.x)},${lt(qt.z)})));
    return a;
  }
  if(p.z>14.05) return 0.;
  if(p.x>6.9){
    if(p.x>15.2&&p.z>2.45&&p.y<3.65) return 0.;
    vec3 s=uSunDir;
    if(s.x>1e-4){
      float t1=(15.2-p.x)/s.x; if(t1>0.){ vec3 q=p+s*t1; if(q.z>2.25&&q.z<14.1&&q.y<3.7) return 0.; }
      float t2=(22.65-p.x)/s.x; if(t2>0.){ vec3 q=p+s*t2; if(q.z<2.55&&q.z>-10.9&&q.y<2.75) return 0.; }
    }
    if(s.z>1e-4){
      float t3=(14.0-p.z)/s.z; if(t3>0.){ vec3 q=p+s*t3; if(q.x<23.1&&q.y<3.72) return 0.; }
    }
    return 1.;
  }
  vec3 s=uSunDir; float ty=(5.2-p.y)/s.y, tx=(6.85-p.x)/s.x;
  if(ty<tx){ vec3 q=p+s*ty; float e=.012+ty*.006;
    float a=bx(q.x,${lt(yi.x0)},${lt(yi.x1)},e)*bx(q.z,${lt(yi.z0)},${lt(yi.z1)},e);
    a*=bar(q.x,${lt((yi.x0+yi.x1)/2)},.05,e); float m=abs(fract((q.z-(${lt(yi.z0)}))/3.4+.5)-.5)*3.4; a*=smoothstep(.05-e,.05+e,m);
    float b=bx(q.x,${lt(vr.x0)},${lt(vr.x1)},e)*bx(q.z,${lt(vr.z0)},${lt(vr.z1)},e);
    return max(a,b);
  }
  vec3 q=p+s*tx; float e=.012+tx*.006; float w=bx(q.y,.06,${lt(eh)},e)*bx(q.z,-14.,14.,e);
  ${ea.map(i=>`w*=bar(q.z,${lt(i)},${lt(Bs/2)},e);`).join("")}
  float my=abs(fract(q.y/1.12+.5)-.5)*1.12; w*=smoothstep(.02-e,.02+e,my);
  return w;
}`,qr=`
precision highp sampler3D;
uniform sampler3D uVolR,uVolG,uVolB,uVolR2,uVolG2,uVolB2; uniform float uMean,uVK;
vec3 volE(vec3 p,vec3 n){
  vec3 q=clamp((p+n*.17-vec3(${Oi.min.map(lt)}))/vec3(${Oi.size.map(lt)}),vec3(.004),vec3(.996));
  vec4 r=texture(uVolR,q),g=texture(uVolG,q),b=texture(uVolB,q); if(uVK>0.){ r=mix(r,texture(uVolR2,q),uVK); g=mix(g,texture(uVolG2,q),uVK); b=mix(b,texture(uVolB2,q),uVK); }
  vec3 L=max(vec3(r.x,g.x,b.x),vec3(1e-5)); if(n==vec3(0.)) return L; // nell'aria conta solo la luce media
  // ricostruzione non lineare: resta sempre positiva, quindi niente macchie di colore dove una lampada \xE8 di spalle
  vec3 l=max(vec3(length(r.yzw),length(g.yzw),length(b.yzw)),vec3(1e-6)), k=min(l/L,vec3(.96)), h=.5+.5*vec3(dot(r.yzw,n),dot(g.yzw,n),dot(b.yzw,n))/l, e=1.+2.*k, a=(1.-k)/(1.+k);
  return L*(a+(1.-a)*(e+1.)*pow(max(h,vec3(1e-4)),e));
}`,b1=ht.envmap_physical_pars_fragment.replace("return PI * envMapColor.rgb * envMapIntensity;","return vec3(0.0);").replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
    if(vWP.x<-7.3){ vec3 inv=1./(reflectVec+1e-5); vec3 a=(vec3(-7.9,4.4,3.7)-vWP)*inv, b=(vec3(-15.4,0.,-6.2)-vWP)*inv; vec3 m=max(a,b); float d=max(min(min(m.x,m.y),m.z),0.);
      reflectVec=normalize(vWP+reflectVec*d-vec3(-10.6,1.7,-1.2)); }
    else if(vWP.x<7.05&&vWP.z<14.15){ vec3 inv=1./(reflectVec+1e-5); vec3 a=(vec3(7.,5.,14.)-vWP)*inv, b=(vec3(-7.,0.,-14.)-vWP)*inv; vec3 m=max(a,b); float d=max(min(min(m.x,m.y),m.z),0.);
      reflectVec=normalize(vWP+reflectVec*d-vec3(1.4,1.7,0.)); }`),w1=i=>`length(max(vec2(max((${lt(i.x0)})-vWP.x,vWP.x-(${lt(i.x1)})),max((${lt(i.z0)})-vWP.z,vWP.z-(${lt(i.z1)}))),0.))`,E1=(i,e)=>`
      vec3 gN=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz), aN=abs(gN); vec2 wq=aN.y>.6?vWP.xz:(aN.x>.6?vWP.zy:vWP.xy); float wetK=0.;
      { float big=texture2D(uNoise,wq*.17).r*.65+texture2D(uNoise,wq*.61+.3).g*.35-.47, fine=texture2D(uNoise,wq*2.3).g-.47;
        diffuseColor.rgb*=1.+${lt(i)}*(big*1.1+fine*.35); roughnessFactor*=1.+${lt(i)}*(big*1.5+fine*.8);
        if(aN.y<.4&&vWP.y>0.) diffuseColor.rgb*=1.-${lt(i*.45)}*exp(-vWP.y*9.)*(.7+big);
        ${e?`float wd=vWP.x<-7.4?abs(length(vWP.xz-vec2(${lt(qt.x)},${lt(qt.z)}))-2.55):min(${bn.map(w1).join(",")});
        wetK=smoothstep(.12,-.10,wd-.34-big*1.5-fine*.35)*step(.5,gN.y); diffuseColor.rgb*=1.-.36*wetK; roughnessFactor=mix(roughnessFactor,.10,wetK*.9);`:""}
        roughnessFactor=clamp(roughnessFactor,.05,1.); }`,T1=`
      vec3 fPos=position; {
        mat4 fM=modelMatrix;
        #ifdef USE_INSTANCING
        fM=fM*instanceMatrix;
        #endif
        vec3 pl=aPiv.xyz*24., pw=(fM*vec4(pl,1.)).xyz; float fs=length(fM[0].xyz), fl=step(0.,aPiv.w), ph=fract(abs(aPiv.w)*7.31+dot(fM[3].xz,vec2(.371,.713))), flex=mix(min(aSway,1.2),1.,fl), sw=min(aSway,1.3);
        float aria=pw.x>7.1&&pw.z<14.&&pw.y>-.5?1.:.38, fo=.5+.5*sin(uTime*.62-pw.x*.34-pw.z*.27); fo*=.55+.45*sin(uTime*.27+pw.z*.13+pw.x*.05); fo=aria*(.35+1.5*fo*fo);
        vec3 disp=sw*fo*vec3(.030+.016*sin(uTime*1.35+pw.x*1.7+pw.z*1.3),-.006,.018+.014*sin(uTime*1.07+pw.z*1.9+pw.y*2.)); // il ramo si piega con la folata
        float an=ph*43.98; vec3 rnd=vec3(cos(an),.35,sin(an)), rot=rnd*fo*(.055*sin(uTime*(2.1+2.7*ph)+an)+.035*sin(uTime*(4.3+3.*ph)+an*1.7)); // il fremito della singola foglia
        if(uFroK>.5&&(aSway>.001)){
          vec4 q=uFroVP*vec4(pw,1.); vec2 u=q.xy/q.w; if(q.w>.1&&abs(u.x)<1.1&&abs(u.y)<1.1){
            vec4 F=textureLod(uFro,u*.5+.5,0.); float c=cos(ph*2.4-1.0), s=sin(ph*2.4-1.0); vec2 X=F.xy, Y=F.xy*c+F.zw*.11*s; // posizione e velocit\xE0 mescolate: ogni foglia oscilla con il suo ritardo
            X/=1.+.55*length(X); Y/=1.+.45*length(Y); float vic=smoothstep(26.,5.,q.w), am=(.075+.048*min(q.w,6.))*vic;
            vec3 px=uFroR*X.x+uFroU*X.y, py=uFroR*Y.x+uFroU*Y.y; float se=sqrt(sw);
            disp+=px*am*se; disp.y-=dot(px,px)*am*.35*se;
            rot+=cross(normalize(vec3(rnd.x*.45,1.,rnd.z*.45)),py)*(1.25+.65*ph)*vic*mix(.55,1.,fl);
          } }
        mat3 m3=mat3(fM)/fs; // rotazione nello spazio della pianta
        vec3 rl=vec3(dot(m3[0],rot),dot(m3[1],rot),dot(m3[2],rot))*flex; float th=length(rl);
        if(th>1e-4){ vec3 k=rl/th; th=min(th,1.35); float cs=cos(th), sn=sin(th); vec3 d=position-pl; fPos=pl+d*cs+cross(k,d)*sn+k*dot(k,d)*(1.-cs); objectNormal=objectNormal*cs+cross(k,objectNormal)*sn+k*dot(k,objectNormal)*(1.-cs); }
        fPos+=vec3(dot(m3[0],disp),dot(m3[1],disp),dot(m3[2],disp))/fs;
      }`;function na(i,{mode:e="in",leaf:t=!1,sway:n=!1,rep:r=null,age:s=0,wet:o=!1,cloth:a=!1,rock:l=!1,velo:c=!1}={}){if(i.onBeforeCompile=h=>{Object.assign(h.uniforms,ct),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; uniform float uTime; ${n?"attribute float aSway; attribute vec4 aPiv; uniform sampler2D uFro; uniform float uFroK; uniform mat4 uFroVP; uniform vec3 uFroR,uFroU;":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>${n?T1:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>${n?`
 transformed=fPos;`:""}`).replace("#include <uv_vertex>",`#include <uv_vertex>
      ${r?`{ vec2 k=vec2(${r.map(lt)}); vMapUv*=k; vNormalMapUv*=k; vRoughnessMapUv*=k; }`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 w1=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        w1=instanceMatrix*w1;
        #endif
        vWP=(modelMatrix*w1).xyz; }`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; uniform vec3 uSkyTop,uSkyHor,uGround,uSunCol,uPoolGlow; uniform sampler2D uCaustic,uNoise,uContatto; ${qr} ${_r}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>${s?E1(s,o):""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${s?`if(length(cameraPosition-vWP)<7.){ vec2 g=(textureLod(uNoise,wq*5.3,clamp(log2(length(cameraPosition-vWP)*5.),0.,8.)).ba-.5)*${lt(s*1.1)}*smoothstep(7.,1.,length(cameraPosition-vWP))*(1.-wetK*.8); vec3 gd=aN.y>.6?vec3(g.x,0.,g.y):(aN.x>.6?vec3(0.,g.y,g.x):vec3(g,0.)); normal=normalize(normal+(viewMatrix*vec4(gd,0.)).xyz);
        normal=normalize(mix(normal,normalize(vNormal),wetK*.75)); }`:""}`).replace("#include <envmap_physical_pars_fragment>",b1).replace("#include <opaque_fragment>",`#include <opaque_fragment>${t?`
 gl_FragColor.a=.5;
`:""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
      { vec3 wn=normalize((vec4(geometryNormal,0.)*viewMatrix).xyz);
        ${e==="out"?`vec3 e=mix(uGround,mix(uSkyHor,uSkyTop,.55),wn.y*.5+.5); irradiance+=PI*e*.8; radiance*=.15;
          ${t?"irradiance+=uSunCol*.28*max(0.,.6+.4*dot(wn,uSunDir));":""}`:`vec3 e=volE(vWP,wn); float ct=1.;
          if(wn.y>.5&&vWP.y>-.2&&vWP.y<.075){ // ombra di contatto degli arredi, stirata dalla parte opposta alla luce che domina in quel punto
            vec2 cu0=(vWP.xz-vec2(${lt(Cn.x)},${lt(Cn.z)}))/vec2(${lt(Cn.w)},${lt(Cn.d)}); vec4 lg=texture(uVolG,clamp((vWP+vec3(0.,.25,0.)-vec3(${Oi.min.map(lt)}))/vec3(${Oi.size.map(lt)}),vec3(.004),vec3(.996)));
            vec2 ld=lg.yw/max(lg.x,1e-4); float o1=texture2D(uContatto,cu0).r, o2=textureLod(uContatto,cu0+ld*.55/vec2(${lt(Cn.w)},${lt(Cn.d)}),2.).r;
            o1*=2.-o1; ct=(1.-.94*o1)*(1.-.75*o2); e*=mix(vec3(ct),vec3(1.),vec3(.10,.07,.05)*(1.-ct)); }
          ${a||l==="vaso"?"e*=mix(.62,1.,smoothstep(0.,.5,vWP.y));":""} ${c?"e=mix(e,volE(vWP,-wn),.45)*1.25; irradiance+=uSunCol*sunVis(vWP+uSunDir*.2)*.35;":""}${t?"e=mix(e,volE(vWP,-wn),.35)*1.15; float lv=sunVis(vWP+uSunDir*.15); irradiance+=uSunCol*lv*(.13+vec3(.66,.80,.16)*pow(max(dot(normalize(vWP-cameraPosition),uSunDir),0.),3.)); radiance*=.75;":""}
          irradiance+=PI*e;${a?" { float rim=1.-clamp(dot(geometryNormal,geometryViewDir),0.,1.); irradiance*=1.+.75*rim*rim*rim; }":""}
          float lum=dot(e,vec3(.3,.6,.1)); radiance*=clamp(lum/uMean*1.25,.05,1.05)*mix(.35,1.,ct); if(wn.y>.5&&vWP.x>-7.2) radiance=mix(vec3(dot(radiance,vec3(.3,.6,.1))),radiance,.5);
          // riflessi d'acqua che tremano su soffitto e pareti della sola Sala d'Acqua
          float over=smoothstep(3.4,.2,abs(vWP.x-1.4)-2.6)*smoothstep(13.2,9.4,abs(vWP.z))*step(.05,vWP.y)*step(vWP.x,7.0);
          vec2 cu=(abs(wn.y)>.5?vWP.xz:(abs(wn.x)>.5?vWP.zy:vWP.xy))*.13;
          if(vWP.x<-7.02){ // Grotta Blu: luci radenti alla base della roccia, bagliore della vasca, candele
            vec3 dl;float q2; vec3 gb=vec3(0.);
            #define PT(P,C) dl=P-vWP;q2=dot(dl,dl);gb+=C*max(dot(wn,dl)/sqrt(q2)*.85+.15,0.)/(q2+.12);
            PT(vec3(-14.35,.35,-3.15),vec3(.12,1.55,2.1)) PT(vec3(-14.35,.35,.35),vec3(.12,1.55,2.1)) PT(vec3(-14.75,.5,-1.4),vec3(.2,1.6,2.4)) PT(vec3(-14.6,3.3,-1.4),vec3(.15,.8,1.7))
            PT(vec3(-12.7,.25,-1.4),vec3(.10,1.3,2.5)) PT(vec3(-10.92,.55,.12),vec3(1.05,.47,.15)) PT(vec3(-11.42,.55,-3.42),vec3(1.05,.47,.15)) PT(vec3(-9.05,.3,-5.35),vec3(.75,.33,.10)) PT(vec3(-9.1,.3,3.),vec3(.75,.33,.10)) PT(vec3(-13.6,.25,2.9),vec3(.7,.3,.09)) PT(vec3(-13.7,.28,-5.6),vec3(.7,.3,.09)) PT(vec3(-7.6,2.3,-1.25),vec3(.12,.9,1.9))
            // LED lungo il bordo del soffitto: lava le pareti dall'alto
            float ed=min(min(abs(vWP.z+6.2),abs(vWP.z-3.7)),min(abs(vWP.x+7.9),abs(vWP.x+15.4))); gb+=vec3(.05,.62,1.55)*exp(-max(3.75-vWP.y,0.)*1.5)*exp(-ed*1.7)*(.35+.65*max(1.-abs(wn.y),0.));
            irradiance+=gb*1.5; }
          else if(vWP.x<-3.){ vec3 dl=vec3(-7.15,1.3,-1.25)-vWP; float q2=dot(dl,dl); irradiance+=vec3(.06,.62,1.5)*max(dot(wn,dl)/sqrt(q2)*.8+.2,0.)*max(dl.x*-1.,0.)/(q2*q2*.35+.6)*1.5; } // la luce azzurra esce dal varco
          if(vWP.x<-7.6){ vec2 bu=(abs(wn.y)>.6?vWP.xz:(abs(wn.x)>.6?vWP.zy:vWP.xy))*.21; float bc=texture2D(uCaustic,bu).r*texture2D(uCaustic,bu*1.63+.3).g; irradiance+=vec3(.05,.42,.8)*bc*.75*step(.02,vWP.y)*smoothstep(7.,1.,length(vWP-vec3(-12.7,0.,-1.4))); }
          float c=texture2D(uCaustic,cu).r*texture2D(uCaustic,cu*1.7+.3).g;
          irradiance+=over*c*(uSunCol*vec3(.7,1.,.95)*.05+uPoolGlow*.55)*smoothstep(9.,2.,vWP.y);`}
      }`)},l){let h=i.onBeforeCompile;i.onBeforeCompile=f=>{h(f),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`vec3 rn=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz), rw=pow(abs(rn),vec3(5.)); rw/=dot(rw,vec3(1.)); vec3 rp=vWP/1.9;
        vec3 rc=texture2D(map,rp.zy).rgb*rw.x+texture2D(map,rp.xz).rgb*rw.y+texture2D(map,rp.xy).rgb*rw.z; vec3 rd=texture2D(map,rp.zy*3.3+.4).rgb*rw.x+texture2D(map,rp.xz*3.3+.4).rgb*rw.y+texture2D(map,rp.xy*3.3+.4).rgb*rw.z;
        diffuseColor.rgb*=rc*(.45+rd*2.0); float rb=texture2D(uNoise,rp.zy*.31+rp.xz*.13).r, mos=${l==="vaso"?"0.":"smoothstep(.10,.55,rn.y+rb*.9-.42)*smoothstep(.3,.6,rb)"}; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.068,.020)*(.6+3.*rd.g),mos*.8);
        float rwet=smoothstep(2.3,1.0,abs(vWP.z-(${lt(qt.z)})))*.9+smoothstep(.55,.05,vWP.y)*.6; rwet=${l==="vaso"?"0.":"clamp(rwet*(.55+rb),0.,1.)*(1.-mos*.7)"}; diffuseColor.rgb*=1.-.42*rwet;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.50+.42*(texture2D(roughnessMap,rp.zy).g*rw.x+texture2D(roughnessMap,rp.xz).g*rw.y+texture2D(roughnessMap,rp.xy).g*rw.z),.13,rwet);").replace("#include <normal_fragment_maps>",`{ vec2 a=texture2D(normalMap,rp.zy).xy*2.-1.,b=texture2D(normalMap,rp.xz).xy*2.-1.,c=texture2D(normalMap,rp.xy).xy*2.-1.; a+=(texture2D(normalMap,rp.zy*3.3+.4).xy*2.-1.)*.55; b+=(texture2D(normalMap,rp.xz*3.3+.4).xy*2.-1.)*.55;
        normal=normalize((viewMatrix*vec4(normalize(rn+(rw.x*vec3(0.,a.y,a.x)+rw.y*vec3(b.x,0.,b.y)+rw.z*vec3(c.x,c.y,0.))*normalScale.x*(1.-.35*rwet)),0.)).xyz); }`)}}let u=i.onBeforeCompile;return i.onBeforeCompile=h=>{u(h),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 if(vWP.x<-7.45){ float gs=step(.02,sunVis(vWP)); reflectedLight.directDiffuse*=gs; reflectedLight.directSpecular*=gs; }`)},i.customProgramCacheKey=()=>[e,t,n,r,s,o,a,l,c].join(),i}var Id=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+19.37));}
float vn(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h1(mod(i,r)),h1(mod(i+vec2(1,0),r)),f.x),mix(h1(mod(i+vec2(0,1),r)),h1(mod(i+1.,r)),f.x),f.y);}
float fb(vec2 u,vec2 r){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(u*r+float(i)*7.,r);r*=2.;a*=.5;}return s;}
vec4 vor(vec2 p,vec2 r){vec2 ip=floor(p),fp=fract(p);float a=8.,b=8.;vec2 id=vec2(0.);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),cl=mod(ip+o,r);vec2 q=o+h2(cl)*.84+.08-fp;float d=dot(q,q);if(d<a){b=a;a=d;id=cl;}else if(d<b)b=d;}
 return vec4(sqrt(a),sqrt(b),h1(id+5.),h1(id+17.));}`,A1={floor:`vec2 g=u*vec2(2.,4.);g.x+=.5*mod(floor(g.y),2.);vec2 id=mod(floor(g),vec2(2.,4.));vec2 q=fract(g);float k=h1(id+3.),k2=h1(id+9.);
    float j=min(min(q.x,1.-q.x)*1.2,min(q.y,1.-q.y)*.6);float J=smoothstep(.0018,.0052,j);
    float n=fb(u+k,vec2(5.,5.)),v=fb(u+k*.7+n*.03,vec2(3.,26.)),L=fb(u+k2+n*.05,vec2(7.,11.))*9.,cl=(floor(L)+smoothstep(.72,1.,fract(L)))/9.,fi=fb(u+.3,vec2(90.,110.));
    float vein=1.-smoothstep(.0,.035,abs(fb(u+k*.9+n*.12,vec2(4.,6.))-.5));
    c=mix(vec3(.108,.099,.091),vec3(.290,.262,.234),v*.55+n*.35+cl*.25-.05)*(.80+.40*k);c=mix(c,c*vec3(1.10,.98,.86),k2);c*=.86+.28*fi;c+=vein*.035;c=mix(vec3(.075,.064,.056),c,J);h=J*.55+cl*.34+fi*.09;r=mix(.88,.30+.26*n+.10*fi,J);`,travertine:`vec2 g=u*vec2(2.,3.);g.x+=.5*mod(floor(g.y),2.);vec2 id=mod(floor(g),vec2(2.,3.));vec2 q=fract(g);float k=h1(id+11.);
    float j=min(min(q.x,1.-q.x)*1.1,min(q.y,1.-q.y)*.75);float J=smoothstep(.0016,.0046,j);
    float n=fb(u+k*.4,vec2(4.,4.)),v=fb(u+k*.8+n*.05,vec2(3.,24.)),v2=fb(u+k*.6+n*.03,vec2(5.,70.)),fi=fb(u+.2,vec2(120.));float pit=smoothstep(.60,.70,fb(u+k*.2,vec2(38.,120.)))*smoothstep(.46,.60,v);
    c=mix(vec3(.50,.42,.32),vec3(.80,.73,.62),v*.60+n*.24+v2*.24-.04)*(.90+.18*k);c*=.95+.10*fi;c=mix(c,vec3(.40,.33,.25),pit*.38);c=mix(vec3(.33,.28,.22),c,J);h=J*.5+v2*.05+fi*.03-pit*.22;r=mix(.82,.27+.22*n+pit*.35,J);`,flagstone:`float n=fb(u,vec2(5.)),m=fb(u+n*.09,vec2(9.,7.)),q=fb(u+.21,vec2(64.)),L=(m*.75+fb(u+.4+n*.05,vec2(17.,13.))*.35)*8.,cl=(floor(L)+smoothstep(.62,1.,fract(L)))/8.,ed=smoothstep(.5,.8,fract(L))*(1.-smoothstep(.93,1.,fract(L)));
    float cr=1.-smoothstep(.0,.012,abs(fb(u+n*.2+.6,vec2(3.,4.))-.47));
    c=mix(vec3(.34,.315,.27),vec3(.66,.63,.57),cl*.62+n*.30+q*.16)*(.90+.18*q);c=mix(c,vec3(.40,.31,.20),smoothstep(.56,.74,fb(u+.8,vec2(6.)))*.28);c*=1.-ed*.20;c*=1.-cr*.35;h=cl*.95+q*.16-cr*.25;r=.62+.28*n;`,gravel:`vec4 a=vor(u*30.,vec2(30.)),b=vor(u*17.+.4,vec2(17.));float ea=smoothstep(.03,.22,a.y-a.x),eb=smoothstep(.02,.16,b.y-b.x),da=clamp(1.-a.x*a.x*2.2,0.,1.),db=clamp(1.-b.x*b.x*2.,0.,1.);float big=step(.62,b.z);
    float id=mix(a.z,b.w,big),ed=mix(ea,eb,big),dm=mix(da,db,big),k=mix(a.w,b.z,big);vec3 p=id<.30?vec3(.17,.16,.15):id<.58?vec3(.33,.28,.225):id<.86?vec3(.43,.41,.375):vec3(.66,.64,.60);
    c=p*(.80+.4*k)*(.30+.70*ed)*(.72+.34*dm)*(.90+.2*fb(u,vec2(80.)));h=dm*ed*(.75+.35*big);r=.62+.25*id;`,plaster:"float n=fb(u,vec2(4.)),m=fb(u+.37+n*.1,vec2(9.,7.)),q=fb(u+.1,vec2(60.));float tr=fb(u+vec2(m,n)*.12,vec2(5.,26.));c=vec3(.77,.74,.69)*(.89+.11*m+.06*n+.05*tr);h=m*.24+q*.11+tr*.20;r=.82+.1*n;",plinth:"float n=fb(u,vec2(5.)),m=fb(u+n*.08,vec2(4.,30.)),q=fb(u,vec2(70.));vec2 g=fract(u*vec2(2.,1.));float J=smoothstep(.0015,.004,min(g.x,1.-g.x));c=mix(vec3(.28,.22,.17),vec3(.48,.40,.32),m*.7+n*.4);c*=mix(.5,1.,J);h=J*.5+q*.15+m*.15;r=.55+.25*n;",wood:`float b=u.x*10.;float id=floor(b),q=fract(b);float k=h1(vec2(id,5.)),k2=h1(vec2(id,23.));vec2 w=vec2(u.x,fract(u.y+k));float n=fb(w,vec2(6.,2.));
    float g=fb(vec2(w.x+n*.016,w.y),vec2(130.,3.)),rg=.5+.5*sin((w.x*10.+n*(1.8+2.6*k2)+k*9.)*(9.+8.*k));float J=smoothstep(.0,.04,q)*smoothstep(1.,.96,q);
    c=mix(vec3(.105,.046,.020),vec3(.385,.200,.095),g*.62+rg*.26+n*.14)*(.66+.62*k);c=mix(c,c*vec3(1.12,.95,.78),k2);float po=smoothstep(.56,.72,fb(w,vec2(300.,8.)));c*=1.-.34*po;c*=mix(.16,1.,J);h=J*.8+g*.20-po*.16;r=.34+.24*g+.20*po;`,oak:`float b=u.x*8.;float id=floor(b),q=fract(b);float k=h1(vec2(id,13.)),k2=h1(vec2(id,29.));vec2 w=vec2(u.x,fract(u.y+k));float n=fb(w,vec2(5.,2.));
    vec2 kn=(vec2(q,w.y*14.)-vec2(.5,1.5+11.*k2))*vec2(1.,.42);float kd=length(kn)/(.13+.1*k),kk=step(.70,k)*exp(-kd*kd);
    float g=fb(vec2(w.x+n*.018+kk*.012,w.y),vec2(120.,3.)),rg=.5+.5*sin((w.x*8.+n*(1.6+2.4*k2)+k*7.+kk*.9)*(9.+7.*k));float J=smoothstep(.0,.035,q)*smoothstep(1.,.965,q);
    c=mix(vec3(.36,.215,.105),vec3(.72,.515,.305),g*.62+rg*.24+n*.16)*(.84+.30*k);c=mix(c,c*vec3(1.05,.97,.88),k2);float po=smoothstep(.58,.74,fb(w,vec2(300.,8.)));c*=1.-.30*po;float ray=smoothstep(.66,.78,fb(w+.5,vec2(26.,60.)))*k2;c*=1.+.10*ray;c=mix(c,vec3(.17,.085,.038)*(.8+.4*sin(kd*16.)),kk*.78);c*=mix(.30,1.,J);h=J*.7+g*.22-po*.16-kk*.08;r=.40+.20*g+.18*po;`,teak:"float n=fb(u,vec2(3.,2.)),g=fb(vec2(u.x,u.y+n*.05),vec2(3.,70.));float po=smoothstep(.6,.75,fb(u,vec2(8.,190.)));c=mix(vec3(.30,.155,.06),vec3(.60,.36,.17),g*.8+n*.2)*(1.-.22*po);h=g*.3-po*.12;r=.44+.2*g+.15*po;",fabric:"vec2 w=u*64.*3.14159;float ck=mod(floor(u.x*64.)+floor(u.y*64.),2.),a=mix(abs(sin(w.x)),abs(sin(w.y)),ck),n=fb(u,vec2(6.)),t=mix(fb(u,vec2(10.,64.)),fb(u,vec2(64.,10.)),ck);c=vec3(.84,.80,.73)*(.76+.16*a+.12*n+.14*t);h=.35+.38*a+.3*t;r=.94;",tile:`vec2 g=u*32.,id=mod(floor(g),32.),q=fract(g)-.5;float k=h1(id),k2=h1(id+7.),j=max(abs(q.x),abs(q.y)),J=1.-smoothstep(.435,.465,j),n=fb(u,vec2(6.));
    vec3 t=k<.45?vec3(.16,.44,.40):k<.75?vec3(.22,.53,.48):k<.93?vec3(.11,.35,.34):vec3(.40,.66,.60);c=mix(vec3(.46,.55,.52),t*(.78+.44*k2)*(.86+.28*n),J);h=J;r=.3;`,roccia:`float n=fb(u,vec2(4.)),n2=fb(u+n*.10+.3,vec2(8.,11.)),fi=fb(u+.7,vec2(70.)),mi=fb(u+n2*.05,vec2(26.,34.));vec4 v=vor(vec2(u.x*7.+n*1.6,u.y*11.+n2*2.2),vec2(7.,11.)),w=vor(vec2(u.x*19.+n2*1.4,u.y*27.+n*1.8),vec2(19.,27.));
    float cr=smoothstep(.0,.07,v.y-v.x),cs=smoothstep(.0,.06,w.y-w.x),L=n2*7.,cl=(floor(L)+smoothstep(.55,1.,fract(L)))/7.;
    c=mix(vec3(.10,.10,.10),vec3(.46,.44,.41),n*.30+cl*.30+mi*.35)*(.78+.34*v.z)*(.88+.22*w.z)*(.80+.36*fi);c*=mix(.66,1.,cr)*mix(.86,1.,cs);c=mix(c,vec3(.44,.40,.33),smoothstep(.60,.76,fb(u+.5,vec2(9.)))*.30);
    h=cl*.45+mi*.42+fi*.16+v.z*.25*cr+w.z*.12*cs-(1.-cr)*.16-(1.-cs)*.07;r=.52+.36*mi;`};function Ld(i,e=1024){let t=new Un(-1,1,1,-1,0,1),n=new Tn,r=new yt(new pn(2,2));n.add(r);let s="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",o={},a=(u=kt,h=e,f=!1)=>new It(h,h,{type:u,colorSpace:f?On:_i,depthBuffer:!1,generateMipmaps:!0,minFilter:Rn,wrapS:1e3,wrapT:1e3,anisotropy:8}),l=(u,h,f)=>{r.material=new Mt({vertexShader:s,fragmentShader:u,uniforms:h,depthTest:!1}),i.setRenderTarget(f),i.render(n,t),r.material.dispose()},c=new Set(["floor","travertine","flagstone","roccia","oak"]);for(let[u,h]of Object.entries(A1)){let f=c.has(u)?e*2:e,d=mn,g=a(d,f,!0),v=a(d,f),m=a(d,f),p=`varying vec2 vU;${Id}void rec(vec2 u,out vec3 c,out float h,out float r){${h}}`;l(`${p}void main(){vec3 c;float h,r;rec(vU,c,h,r);gl_FragColor=vec4(c,1.);}`,{},g),l(`${p}void main(){vec3 c;float h,r;rec(vU,c,h,r);gl_FragColor=vec4(1.,r,0.,1.);}`,{},m),l(`${p}float H(vec2 u){vec3 c;float h,r;rec(u,c,h,r);return h;}void main(){float e=1./${f}.,x=H(vU+vec2(e,0.))-H(vU-vec2(e,0.)),y=H(vU+vec2(0.,e))-H(vU-vec2(0.,e));gl_FragColor=vec4(normalize(vec3(vec2(-x,-y)*${(f/1024).toFixed(1)},.22))*.5+.5,1.);}`,{},v),o[u]={map:g.texture,normalMap:v.texture,roughnessMap:m.texture}}{let u=a(),h=a(),f=`varying vec2 vU;${Id}`;l(`${f}void main(){gl_FragColor=vec4(fb(vU,vec2(4.)),fb(vU+.4,vec2(16.)),0.,fb(vU,vec2(90.)));}`,{},u),l(`varying vec2 vU;uniform sampler2D t;void main(){float e=1./${e}.;vec4 c=texture2D(t,vU);gl_FragColor=vec4(c.rg,.5+2.2*(texture2D(t,vU-vec2(e,0.)).a-texture2D(t,vU+vec2(e,0.)).a),.5+2.2*(texture2D(t,vU-vec2(0.,e)).a-texture2D(t,vU+vec2(0.,e)).a));}`,{t:{value:u.texture}},h),h.texture.anisotropy=1,ct.uNoise.value=h.texture,u.dispose()}return i.setRenderTarget(null),o}function Dd(i){let e=(r,s,o,a={},l)=>na(new Pi({...i[r],roughness:1,metalness:0,...a}),{...l,rep:[1/s,1/o]}),t=(r,s)=>na(new Pi({vertexColors:!1,...r}),s),n=r=>new he(r,r);return{floor:e("floor",2.4,2.4,{normalScale:n(.5)},{age:.55,wet:!0}),travertine:e("travertine",2.2,2.2,{normalScale:n(.38)},{age:.45}),flagstone:e("flagstone",1.6,1.6,{color:16775404,normalScale:n(.6)},{age:.5}),gravel:e("gravel",1.1,1.1,{normalScale:n(.85)}),plaster:e("plaster",3,3,{normalScale:n(.22)},{age:.2}),plinth:e("plinth",2.4,1.2,{normalScale:n(.5)},{age:.5}),wood:e("wood",1.6,3.4,{normalScale:n(.7)},{age:.5}),oak:e("oak",1.5,3.2,{normalScale:n(.55)},{age:.45}),oakFine:e("oak",.9,2.4,{normalScale:n(.45)},{age:.4}),darkwood:e("wood",.8,3.4,{normalScale:n(.7),color:10125432},{age:.5}),cabinet:e("wood",1.2,2.6,{normalScale:n(.4)},{age:.45}),teak:e("teak",.8,.8,{normalScale:n(.3)},{age:.5}),fabric:e("fabric",.32,.32,{normalScale:n(.35)},{age:.22,cloth:!0}),linen:e("fabric",.26,.26,{normalScale:n(.3),color:16051939,side:$t},{age:.18,cloth:!0}),towel:e("fabric",.18,.18,{normalScale:n(.45),color:16447214},{age:.2,cloth:!0}),pillow:e("fabric",.22,.22,{normalScale:n(.6),color:13216653},{age:.25,cloth:!0}),grey:e("fabric",.25,.25,{normalScale:n(.4),color:9408908},{age:.25,cloth:!0}),concrete:e("plaster",1.4,1.4,{normalScale:n(.5),color:12170410},{age:.7}),stonePot:e("plaster",.9,.9,{normalScale:n(.5),color:14208445},{rock:"vaso"}),velo:e("fabric",.16,.16,{normalScale:n(.18),color:16775920,side:$t},{cloth:!0,velo:!0}),cera:t({color:15785924,roughness:.5,emissive:16745014,emissiveIntensity:.42}),frame:t({color:2759442,roughness:.45,metalness:.3}),bronze:t({color:4929832,roughness:.36,metalness:.65}),glass:new Pi({color:14411488,roughness:.07,metalness:.12,transparent:!0,opacity:.06,depthWrite:!1}),black:t({color:1512207,roughness:.5,metalness:.4}),chrome:t({color:15265004,roughness:.12,metalness:1}),rattan:t({color:11039034,roughness:.55}),ceramic:t({color:14276044,roughness:.35}),soil:t({color:2365713,roughness:1}),bark:e("teak",.3,.3,{color:9075312,normalScale:n(1)}),ardesia:e("travertine",2.4,2.4,{normalScale:n(.5),color:8359838},{age:.6}),bagnato:e("floor",2.1,2.1,{normalScale:n(.35),color:9084077,roughness:.5},{age:.6,wet:!0}),roccia:e("roccia",1.9,1.9,{normalScale:n(1.5),vertexColors:!0,roughness:.8},{rock:!0}),bordo:e("plaster",1.2,1.2,{normalScale:n(.35),color:8885923,roughness:.55},{age:.6}),volta:e("plaster",2.6,2.6,{normalScale:n(.2),color:4874112,side:$t}),blu:new ln({color:new Ye(.02,.5,2.6)}),candela:new ln({color:new Ye(4,2.1,.8)}),ambra:t({color:5907464,roughness:.08}),basalto:t({color:2369066,roughness:.5}),lamp:new ln({color:16777215}),cove:new ln({color:16758891}),shade:new ln({color:16770232}),leaf:na(new Pi({vertexColors:!0,roughness:.43,side:$t}),{leaf:!0,sway:!0}),leafOut:na(new Pi({vertexColors:!0,roughness:.8,side:$t}),{leaf:!0,sway:!0,mode:"out"}),grass:na(new Pi({vertexColors:!0,roughness:1}),{mode:"out"})}}var R1=["fabric","linen","towel","pillow","grey","concrete","stonePot","oakFine","teak","rattan","ceramic","cabinet","black","bronze","chrome","basalto","bordo","bark","cera","velo","leaf"],Nd=1.4;async function Ud(i,e,t,n,r){let s=new Set(R1.map(O=>t[O])),o=[];for(let O of e)O.traverse(P=>{P.isMesh&&!s.has(P.material)&&P.visible&&(o.push([P,P.layers.mask]),P.layers.set(5))});let a=new Mt({side:$t,vertexShader:`varying float y;void main(){vec4 w=vec4(position,1.);
    #ifdef USE_INSTANCING
    w=instanceMatrix*w;
    #endif
    w=modelMatrix*w;y=w.y;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying float y;void main(){gl_FragColor=vec4(max(y,.001),0.,0.,1.);}"}),l=(O,P)=>new It(n,n,{type:O,format:Ls,depthBuffer:!P,generateMipmaps:!!P,minFilter:P?Rn:sn,magFilter:P?nn:sn}),c=l(kt),u=l(kt),h=l(mn),f=l(mn,!0),d=Cn.x+Cn.w/2,g=Cn.z+Cn.d/2,v=new Un(-Cn.w/2,Cn.w/2,Cn.d/2,-Cn.d/2,.01,Nd+.3),m=new Tn,p=e.map(O=>O.parent),y=i.getClearColor(new Ye),w=i.getClearAlpha(),M=i.shadowMap.needsUpdate;e.forEach(O=>m.add(O)),m.overrideMaterial=a,i.setClearColor(0,0),i.shadowMap.needsUpdate=!1,v.position.set(d,-.25,g),v.up.set(0,0,1),v.lookAt(d,5,g),v.updateMatrixWorld();let A=v.matrixWorld.clone();i.setRenderTarget(c),i.clear(),i.render(m,v);let T=new L(1,0,0).transformDirection(A).x;v.position.set(d,Nd,g),v.up.set(0,0,1),v.lookAt(d,-5,g),v.updateMatrixWorld(),i.setRenderTarget(u),i.clear(),i.render(m,v);let x=new L(1,0,0).transformDirection(v.matrixWorld).x;e.forEach((O,P)=>p[P]?p[P].add(O):O.removeFromParent()),o.forEach(([O,P])=>O.layers.mask=P),i.setClearColor(y,w),i.shadowMap.needsUpdate=M,await r();let S=new yt(new pn(2,2)),I=new Tn,C=new Un(-1,1,1,-1,0,1);S.frustumCulled=!1,I.add(S);let D="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";S.material=new Mt({depthTest:!1,depthWrite:!1,vertexShader:D,uniforms:{b:{value:c.texture},t:{value:u.texture}},fragmentShader:`varying vec2 v;uniform sampler2D b,t;
    const vec2 S=1./vec2(${Cn.w.toFixed(3)},${Cn.d.toFixed(3)});
    float B(vec2 u){return texture2D(b,vec2(${T>0?"u.x":"1.-u.x"},u.y)).r;} float T(vec2 u){return texture2D(t,vec2(${x>0?"u.x":"1.-u.x"},u.y)).r;}
    void main(){ float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), occ=0.;
      for(int a=0;a<12;a++){ float f=(float(a)+j)*.5235988, lo=2., hi=-1., s=0.; vec2 d=vec2(cos(f),sin(f));
        for(int i=0;i<10;i++){ float r=.015*pow(1.62,float(i)+j*.9); vec2 u=v+d*r*S; float h1=B(u); float hT=T(u); if(h1<=0.||hT<.10) continue; float h2=max(hT,h1+.02), r2=r*r, e1=h1*h1/(h1*h1+r2), e2=h2*h2/(h2*h2+r2), far=smoothstep(1.5,.7,r);
          if(hi<0.){ s+=(e2-e1)*far; lo=e1; hi=e2; } else { s+=(max(0.,e2-max(e1,hi))+max(0.,min(e2,lo)-e1))*far; lo=min(lo,e1); hi=max(hi,e2); } }
        occ+=s; }
      gl_FragColor=vec4(clamp(occ/12.,0.,1.),0.,0.,1.); }`});let F=8;h.scissorTest=!0;for(let O=0;O<F;O++)h.scissor.set(0,O*n/F,n,n/F),i.setRenderTarget(h),i.render(I,C),await r();S.material.dispose(),S.material=new Mt({depthTest:!1,depthWrite:!1,vertexShader:D,uniforms:{t:{value:h.texture}},fragmentShader:`varying vec2 v;uniform sampler2D t;void main(){float s=0.,W=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){float w=exp(-float(x*x+y*y)*.28);s+=w*texture2D(t,v+vec2(x,y)/${n}.).r;W+=w;}gl_FragColor=vec4(s/W,0.,0.,1.);}`}),i.setRenderTarget(f),i.render(I,C),i.setRenderTarget(null),S.material.dispose(),a.dispose(),c.dispose(),u.dispose(),h.dispose(),f.texture.anisotropy=4,ct.uContatto.value=f.texture}var Fd=128,zd=72,sh=28;function Od(i,e,t,{sceneRT:n,calm:r}){let s=()=>new It(Fd,zd,{type:kt,depthBuffer:!1,minFilter:nn,magFilter:nn}),o=s(),a=s(),l=9,c=!1,u={t:{value:null},a:{value:new he},b:{value:new he},V:{value:new he},asp:{value:1.7},dt:{value:.008},tocco:{value:0},presa:{value:0}},h=new yt(new pn(2,2),new Mt({uniforms:u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 v; uniform sampler2D t; uniform vec2 a,b,V; uniform float asp,dt,tocco,presa;
    void main(){
      vec2 e=1./vec2(${Fd}.,${zd}.); vec4 c=texture2D(t,v); vec2 x=c.xy, s=c.zw;
      vec2 m=.25*(texture2D(t,v+vec2(e.x,0.)).xy+texture2D(t,v-vec2(e.x,0.)).xy+texture2D(t,v+vec2(0.,e.y)).xy+texture2D(t,v-vec2(0.,e.y)).xy);
      vec2 k=vec2(asp,1.), p=v*k, A=a*k, ab=b*k-A; float h=clamp(dot(p-A,ab)/max(dot(ab,ab),1e-8),0.,1.); vec2 r=p-A-ab*h; float d=length(r); vec2 n=r/max(d,1e-4);
      float g=exp(-d*d*240.); // mezza ampiezza a circa 5% dell'altezza dello schermo: una mano
      vec2 mano=V+n*length(V)*.55*smoothstep(0.,.03,d); s=mix(s,mano,tocco*(1.-exp(-60.*g*dt*2.)));
      vec2 riposo=n*presa*.42*smoothstep(0.,.035,d)*exp(-d*d*130.); // finch\xE9 la mano resta, le foglie stanno scostate
      s+=((riposo-x)*58.+(m-x)*330.)*dt; s*=exp(-2.35*dt); x+=s*dt;
      gl_FragColor=vec4(clamp(x,-3.,3.),clamp(s,-30.,30.)); }`}));h.frustumCulled=!1;let f=new Tn,d=new Un(-1,1,1,-1,0,1);f.add(h);let g=new It(1,1,{type:Vn,depthBuffer:!1}),v=new Float32Array(4),m={c:{value:n.texture},d:{value:n.depthTexture},p:{value:new he}},p=new Mt({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D c,d;uniform vec2 p;void main(){gl_FragColor=vec4(texture2D(c,p).a,texture2D(d,p).r,0.,1.);}"}),y=new yt(h.geometry,p),w=new Tn;y.frustumCulled=!1,w.add(y);let M=!1,A=0,T=new Ft;{let _=[0,0,-.5,.17,.05,-.05,0,0,0,0,0,-.5,0,0,0,-.17,.05,-.05,.17,.05,-.05,0,-.04,.5,0,0,0,0,0,0,0,-.04,.5,-.17,.05,-.05];T.setAttribute("position",new tt(_,3)),T.setAttribute("color",new tt(_.map((N,z)=>[.17,.29,.08][z%3]),3)),T.setAttribute("aSway",new tt(new Float32Array(12),1)),T.setAttribute("aPiv",new tt(new Float32Array(48),4)),T.computeVertexNormals()}let x=new Ai(T,t.leaf,sh),S=new Qt,I=[];x.frustumCulled=!1,x.receiveShadow=!0,x.count=0,x.visible=!1;for(let xe=0;xe<sh;xe++)x.setColorAt(xe,new Ye().setScalar(.8+.5*Math.random()));e.add(x);let C=(xe,Z)=>xe+(Z-xe)*Math.random();function D(xe,Z,_){I.length>=sh||I.push({p:xe.clone().add(new L(C(-.08,.08),C(-.05,.08),C(-.08,.08))),v:Z.clone().multiplyScalar(C(.4,.9)*_).add(new L(0,C(.1,.5),0)),r:new Nn(C(0,6),C(0,6),C(0,6)),w:C(2,5),f:C(0,6),s:C(.05,.085),t:0,giu:0})}function F(xe){for(let Z=I.length-1;Z>=0;Z--){let _=I[Z];if(_.t+=xe,!_.giu){let z=Math.exp(-2.6*xe);_.v.x=_.v.x*z+Math.sin(_.t*_.w+_.f)*.9*xe,_.v.z=_.v.z*z+Math.cos(_.t*_.w*.8+_.f)*.9*xe,_.v.y+=(-(.42+.22*Math.sin(_.t*_.w*2+_.f))-_.v.y)*(1-z),_.p.addScaledVector(_.v,xe),_.r.x+=Math.cos(_.t*_.w+_.f)*2.2*xe,_.r.z+=Math.sin(_.t*_.w+_.f)*2*xe,_.r.y+=1.1*xe,_.p.y<.045&&(_.p.y=.045,_.giu=_.t,_.r.x=C(-.15,.15),_.r.z=C(-.15,.15))}let N=_.giu?Or.clamp((_.t-_.giu-3)/1.2,0,1):0;if(N>=1){I.splice(Z,1);continue}_.k=_.s*Math.min(1,_.t*8)*(1-N)}I.forEach((Z,_)=>{S.position.copy(Z.p),S.rotation.copy(Z.r),S.scale.setScalar(Z.k),S.updateMatrix(),x.setMatrixAt(_,S.matrix)}),x.count=I.length,x.visible=I.length>0,x.instanceMatrix.needsUpdate=!0}let O=new he(.5,.5),P=new he(.5,.5),X=new he,$=new L,Y=new L,V=!1,G=!0,q=0,Q=0,pe=()=>{let xe=i.getClearColor(new Ye),Z=i.getClearAlpha();i.setClearColor(0,0);for(let _ of[o,a])i.setRenderTarget(_),i.clear();i.setClearColor(xe,Z),i.setRenderTarget(null)};return pe(),{get foglia(){return Q},stacca:D,foglie:I,muovi(xe,Z){r.matches||(O.set(xe,Z),V||(V=!0,G=!0),l=0)},esci(){V=!1},passo(xe,Z,_,N,z){if(ct.uFroVP.value.copy(_),ct.uFroR.value.setFromMatrixColumn(Z.matrixWorld,0),ct.uFroU.value.setFromMatrixColumn(Z.matrixWorld,1),(I.length||x.visible)&&F(xe),z&&c&&(pe(),I.length=0),l+=xe,c=l<5,ct.uFroK.value=c?1:0,!c||xe<=0)return;G&&(P.copy(O),X.set(0,0),G=!1);let W=(O.x-P.x)*N/xe,oe=(O.y-P.y)/xe,ue=Math.hypot(W,oe),ae=ue>0?Math.min(ue,2.6)/ue*5.2:0;X.set(W*ae,oe*ae),q+=((V&&l<.7?1:0)-q)*(1-Math.exp(-xe*(l<.7?7:1.6))),u.a.value.copy(P),u.b.value.copy(O),u.V.value.copy(X),u.asp.value=N,u.presa.value=q,u.dt.value=xe/2;let Ee=i.autoClear;i.autoClear=!1;for(let Re=0;Re<2;Re++)u.tocco.value=Re===0&&V&&ue>.02?1:0,u.t.value=o.texture,i.setRenderTarget(a),i.render(f,d),[o,a]=[a,o];if(ct.uFro.value=o.texture,A+=xe,!M&&V&&ue>.15&&A>.07){A=0,M=!0,m.p.value.copy(O),i.setRenderTarget(g),i.render(w,d);let Re=O.x,ee=O.y,de=_.clone().invert(),se=Math.min(ue,2.6)/2.6;$.copy(ct.uFroR.value).multiplyScalar(W/ue).addScaledVector(ct.uFroU.value,oe/ue);let ye=$.clone();i.readRenderTargetPixelsAsync(g,0,0,1,1,v).then(()=>{Q=v[0]>.4&&v[0]<.62?1:0,Q&&se>.32&&(Y.set(Re*2-1,ee*2-1,v[1]*2-1).applyMatrix4(de),Y.x>7.2&&Y.x<22.6&&Y.z<14&&Y.z>-10.5&&Y.y>.35&&Y.y<5&&Math.random()<.28+.4*se&&D(Y,ye,se))}).catch(()=>{}).finally(()=>{M=!1})}i.autoClear=Ee,i.setRenderTarget(null),P.copy(O)}}}var ia=new L;function si(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ia.copy(e),ia[n]=0,ia.normalize();let c=.5*o/(o+a),u=1-ia.angleTo(i)/l;return Math.sign(ia[t])===1?u*c:a/(o+a)+c+c*(1-u)}var xc=class i extends xi{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,v=new L,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[y+0]=si(v,c,"z","y",s,n),d[y+1]=1-si(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[y+0]=1-si(v,c,"z","y",s,n),d[y+1]=1-si(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[y+0]=1-si(v,c,"x","z",s,e),d[y+1]=si(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),d[y+0]=1-si(v,c,"x","z",s,e),d[y+1]=1-si(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),d[y+0]=1-si(v,c,"x","y",s,e),d[y+1]=1-si(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[y+0]=si(v,c,"x","y",s,e),d[y+1]=1-si(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function ks(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Bd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=Bd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Bd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new an(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Te=(i,e,t)=>new L(i,e,t),{PI:Et,sin:Ve,cos:Rt}=Math,oh=7,me=(i=0,e=1)=>(oh=oh*16807%2147483647,i+(e-i)*oh/2147483647),Vs=class{constructor(){this.by={},this.stack=[new Je]}at(e,t,n,r,s){let o=new Je().makeRotationY(r||0).setPosition(e,t,n);this.stack.push(this.stack.at(-1).clone().multiply(o)),s(),this.stack.pop()}add(e,t,n=[0,0,0],r=[0,0,0],s=[1,1,1]){r=r||[0,0,0],e=e.index?e.toNonIndexed():e,e.applyMatrix4(new Je().compose(Te(...n),new En().setFromEuler(new Nn(...r)),Te(...s))).applyMatrix4(this.stack.at(-1));for(let c in e.attributes)c!=="position"&&c!=="normal"&&e.deleteAttribute(c);let o=e.attributes.position,a=e.attributes.normal,l=new Float32Array(o.count*2);for(let c=0;c<o.count;c+=3){let u=Math.abs(a.getX(c)+a.getX(c+1)+a.getX(c+2)),h=Math.abs(a.getY(c)+a.getY(c+1)+a.getY(c+2)),f=Math.abs(a.getZ(c)+a.getZ(c+1)+a.getZ(c+2));for(let d=c;d<c+3;d++){let g=o.getX(d),v=o.getY(d),m=o.getZ(d);l[d*2]=h>u&&h>f?g:u>f?m:g,l[d*2+1]=h>u&&h>f?m:v}}return e.setAttribute("uv",new an(l,2)),(this.by[t]||=[]).push(e),this}box(e,t,n,r,s,o,a,l){return(e==="concrete"||e==="bordo")&&Math.min(s,o,a)>.035?this.rbox(e,t,n,r,s,o,a,.007,l,1):this.add(new xi(s,o,a),e,[t,n,r],l)}rbox(e,t,n,r,s,o,a,l=.02,c,u=3){return this.add(new xc(s,o,a,u,l),e,[t,n,r],c)}cyl(e,t,n,r,s,o,a,l,c=24){return this.add(new hr(s,o,a,c),e,[t,n,r],l)}tube(e,t,n,r=24,s=8,o=!1){return this.add(new As(new Yn(t.map(a=>Te(...a)),o),r,n,s,o),e)}build(e,t,n=!1){let r=new Set(["lamp","cove","shade","glass","blu","candela"]);for(let s in this.by){let o=new yt(ks(this.by[s]),t[s]);o.castShadow=!r.has(s),o.receiveShadow=s!=="glass",s==="glass"&&(o.renderOrder=2),n&&(o.userData.lontano=!0),o.name=s+(n?"_ext":""),e.add(o)}}};function er(i,e,t,n,r,s,o,{solchi:a=[],cordolo:l=e,grinze:c=1,n:u=40}={}){let h=me(0,50),f=Math.max(14,Math.round(u*Math.min(1.4,o/r))),d=Math.max(18,Math.round(u*Math.min(1.4,r/o))),g=(m,p)=>[r/2*m*(1-.05*Math.abs(p)**9+.006*Ve(p*9+h)),o/2*p*(1-.05*Math.abs(m)**9+.006*Ve(m*8+h))];i.stack.push(i.stack.at(-1).clone().multiply(new Je().compose(Te(...t),new En().setFromEuler(new Nn(...n||[0,0,0])),Te(1,1,1))));for(let m of[1,-1]){let p=[],y=[];for(let M=0;M<=f;M++)for(let A=0;A<=d;A++){let T=Ve((A/d-.5)*Et),x=Ve((M/f-.5)*Et),[S,I]=g(T,x),C=Math.max(0,(1-T**8)*(1-x**8))**.36,D=Math.exp(-(1-Math.max(Math.abs(T),Math.abs(x)))*7),F=s/2*C*(.93+.07*(1-T*T)*(1-x*x));for(let O of a)F-=s*.17*Math.exp(-(((T-O)*r)**2)*900);if(F+=c*.0045*C*(D*(Ve(I*62+h+S*9)+Ve(S*58+h*2-I*7))+.7*Ve(S*13+I*7+h)*Ve(I*11-S*5+h)),p.push(S,m*F,I),A<d&&M<f){let O=M*(d+1)+A,P=O+1,X=O+d+1,$=X+1;m>0?y.push(O,X,P,P,X,$):y.push(O,P,X,P,$,X)}}let w=new Ft;w.setAttribute("position",new tt(p,3)),w.setIndex(y),w.computeVertexNormals(),i.add(w,e)}let v=[];for(let m=0;m<14;m++)v.push([-1+m/7,-1]);for(let m=0;m<14;m++)v.push([1,-1+m/7]);for(let m=0;m<14;m++)v.push([1-m/7,1]);for(let m=0;m<14;m++)v.push([-1,1-m/7]);i.tube(l,v.map(([m,p])=>{let[y,w]=g(m,p);return[y,0,w]}),.0065,150,6,!0),i.stack.pop()}function Gd(i,e,t){let n=[],r=[];return i.forEach(([s,o],a)=>{let l=i[Math.max(0,a-1)],c=i[Math.min(i.length-1,a+1)],u=Math.hypot(c[0]-l[0],c[1]-l[1])||1,h=-(c[1]-l[1])/u*e/2,f=(c[0]-l[0])/u*e/2;n.push(new he(s+h,o+f)),r.unshift(new he(s-h,o-f))}),new fr(new Ki([...n,...r]),{depth:t,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.003,bevelSegments:2,curveSegments:1}).translate(0,0,-t/2)}function ch(i=.054,e=.31){let t=[];for(let s=0;s<=64;s++){let o=s/64*3.1*2*Et,a=.01+(i-.015)*s/64;t.push([Rt(o)*a,Ve(o)*a])}return Gd(t,.0105,e)}function uh(i=.27,e=.33,t=.0095){let n=[],r=t*1.12;for(let s=0;s<3;s++){let o=s%2?-1:1;for(let a=0;a<=8;a++)n.push([o*(a/8-.5)*(i-.02),s*r+.0012*Ve(a*1.3+s*2)]);if(s<2)for(let a=1;a<6;a++){let l=-Et/2+a/6*Et;n.push([o*((i-.02)/2+Rt(l)*r*.5),s*r+r/2+Ve(l)*r/2])}}return Gd(n,t,e)}var zn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.q=[],this.piv=null,this.f=0}fase(){let e=Math.sin(++this.f*12.9898)*43758.5453;return .02+.96*(e-Math.floor(e))}tri(e,t,n,r,s,o){[e,t,n].forEach((a,l)=>{let c=r[l]||r,u=s[l]||s;this.p.push(a.x,a.y,a.z),this.n.push(c.x,c.y,c.z),this.c.push(u.r,u.g,u.b),this.piv?this.q.push(...this.piv):this.q.push(a.x,a.y,a.z,0)}),this.s.push(...o)}leaf(e,...t){let n=!this.piv;n&&(this.piv=[e.x,e.y,e.z,this.fase()]),this.foglia(e,...t),n&&(this.piv=null)}foglia(e,t,n,r,s,o,a,l=a,c=!1){let u=Te().crossVectors(t,s).normalize().multiplyScalar(r),h=e.clone().addScaledVector(t,n*.42),f=e.clone().addScaledVector(t,n).addScaledVector(s,-n*.12),d=h.clone().add(u).addScaledVector(s,r*.4),g=h.clone().sub(u).addScaledVector(s,r*.4),v=u.clone().normalize(),m=s.clone().addScaledVector(v,-.5).normalize(),p=s.clone().addScaledVector(v,.5).normalize(),y=(a+l)/2;if(c){let w=($,Y,V)=>{let G=e.clone().addScaledVector(t,n*$).addScaledVector(s,-n*.13*$*$),q=r*(.34+V);return[G,G.clone().addScaledVector(u,Y).addScaledVector(s,q),G.clone().addScaledVector(u,-Y).addScaledVector(s,q)]},[M,A,T]=w(.22,.72,0),[x,S,I]=w(.52,1,.1),[C,D,F]=w(.82,.58,0),O=o.clone().multiplyScalar(.74),P=o.clone().multiplyScalar(1.16),X=s;for(let[$,Y,V,G,q]of[[A,S,D,m,0],[T,I,F,p,1]]){let Q=(pe,xe,Z,_,N,z,W,oe,ue,ae)=>q?this.tri(pe,Z,xe,[_,z,N],[W,ue,oe],[ae[0],ae[2],ae[1]]):this.tri(pe,xe,Z,[_,N,z],[W,oe,ue],ae);Q(e,$,x,X,G,X,O,o,O,[a,y,y]),Q($,Y,x,G,G,X,o,P,O,[y,y,y]),Q(x,Y,V,X,G,G,O,P,P,[y,y,l]),Q(x,V,f,X,G,X,O,P,o,[y,l,l])}return}if(n>.045&&n<.17&&!this.semplice){let w=e.clone().addScaledVector(t,n*.24),M=e.clone().addScaledVector(t,n*.66).addScaledVector(s,-n*.03),A=(F,O)=>[F.clone().addScaledVector(u,O).addScaledVector(s,r*.35),F.clone().addScaledVector(u,-O).addScaledVector(s,r*.35)],[T,x]=A(w,.86),[S,I]=A(M,.82),C=o.clone().multiplyScalar(.82),D=o.clone().multiplyScalar(1.12);this.tri(e,T,f,m,C,[a,y,l]),this.tri(T,S,f,m,D,[y,y,l]),this.tri(e,f,x,p,C,[a,l,y]),this.tri(x,f,I,p,D,[y,l,y]);return}this.tri(e,d,f,m,o,[a,y,l]),this.tri(e,f,g,p,o,[a,l,y])}blade(e,t,n,r,s,o,a,l=5,c=1){let u=!this.piv;u&&(this.piv=[e.x,e.y,e.z,-this.fase()]);let h=Te(t.x,0,t.z).normalize(),f=Te(-h.z,0,h.x),d=e.clone(),g=t.clone(),v=null,m=Te(h.x*.3,.9,h.z*.3).normalize();for(let p=0;p<=l;p++){let y=p/l,w=r*(1-y*y),M=d.clone().addScaledVector(f,w),A=d.clone().addScaledVector(f,-w),T=o.clone().lerp(a||o,y);v&&(this.tri(v[0],v[1],M,m,T,[v[2]*c,v[2]*c,y*c]),this.tri(M,v[1],A,m,T,[y*c,v[2]*c,y*c])),v=[M,A,y],g.y-=s/l,g.normalize(),d=d.clone().addScaledVector(g,n/l)}return u&&(this.piv=null),v[0]}frond(e,t,n,r,s,o,a,l,c){this.piv=[e.x,e.y,e.z,-this.fase()];let u=Te(Rt(t),0,Ve(t)),h=Te(-u.z,0,u.x),f=g=>e.clone().addScaledVector(u,n*g*(1-.15*g)).add(Te(0,n*(r*g-s*g*g),0)),d=f(0);for(let g=1;g<=12;g++){let v=g/12,m=f(v),p=.009*(1.1-v),y=Te(0,1,0),w=h.clone().multiplyScalar(p);this.tri(d.clone().add(w),d.clone().sub(w),m.clone().add(w),y,c,[v,v,v]),this.tri(m.clone().add(w),d.clone().sub(w),m.clone().sub(w),y,c,[v,v,v]),d=m}for(let g=0;g<o;g++){let v=.2+.8*(g+.5)/o,m=f(v),p=f(Math.min(1,v+.02)).sub(f(v-.02)).normalize(),y=a*Ve(Et*Math.min(1,.14+v*.86))**.7*me(.88,1.08);for(let w of[-1,1]){let M=h.clone().multiplyScalar(w).addScaledVector(p,.75).add(Te(0,.16-v*.35+me(-.06,.06),0)).normalize(),A=Te().crossVectors(M,p).multiplyScalar(-w).normalize();A.y<0&&A.negate(),this.leaf(m,M,y,l,A.lerp(Te(0,1,0),.3).normalize(),c.clone().multiplyScalar(me(.8,1.25)),v,v*1.14)}}this.piv=null}paddle(e,t,n,r,s,o){let a=Te(Rt(t)*Rt(n),Ve(n),Ve(t)*Rt(n)).normalize(),l=Te(-Ve(t),0,Rt(t)),c=Te().crossVectors(l,a).normalize(),u=e.clone().addScaledVector(a,r*.42);this.piv=[e.x,e.y,e.z,-this.fase()],this.blade(e,a.clone(),r*.44,.011,.08,o.clone().multiplyScalar(.75),o,3,.25);let h=7,f=null,d=a.clone().add(Te(0,-.18,0)).normalize(),g=u.clone();for(let v=0;v<=h;v++){let m=v/h,p=Ve(Et*Math.min(1,.08+m*.92))**.65,y=s*p,w=s*.18*p,M=g.clone().addScaledVector(l,y).addScaledVector(c,w),A=g.clone(),T=g.clone().addScaledVector(l,-y).addScaledVector(c,w),x=c.clone().addScaledVector(l,-.32).normalize(),S=c.clone().addScaledVector(l,.32).normalize(),I=o.clone().multiplyScalar(.88+.24*m),C=.25+.75*m;f&&(this.tri(f.l,f.m,M,x,I,[f.s,f.s,C]),this.tri(M,f.m,A,x,I,[C,f.s,C]),this.tri(f.m,f.r,A,S,I,[f.s,f.s,C]),this.tri(A,f.r,T,S,I,[C,f.s,C])),f={l:M,m:A,r:T,s:C},d.y-=.055,d.normalize(),g=g.clone().addScaledVector(d,r*.58/h)}this.piv=null}cloud(e,t,n,r,s,o=.3){for(let a=0;a<n;a++){let l=me(-1,1),c=me(0,2*Et),u=Math.sqrt(1-l*l),h=Te(u*Rt(c),l,u*Ve(c)),f=me(.25,1)**.4,d=Te(e.x+h.x*t.x*f,e.y+h.y*t.y*f,e.z+h.z*t.z*f),g=Te(me(-1,1),me(-.6,.8),me(-1,1)).addScaledVector(h,.7).normalize(),v=h.clone().add(Te(me(-.5,.5),.5,me(-.5,.5))).normalize();this.leaf(d,g,r*me(.7,1.3),r*.24,v,s.clone().multiplyScalar((.35+.75*f**3)*me(.75,1.25)*(.75+.3*h.y)),o)}}sprays(e,t,n,r,s,o=.3,a=.27,l=!0){for(let u=0;u<n/7;u++){let h=me(-.75,1),f=me(0,2*Et),d=Math.sqrt(1-h*h),g=Te(d*Rt(f),h,d*Ve(f)),v=me(.12,1)**.42,m=Te(e.x+g.x*t.x*v,e.y+g.y*t.y*v,e.z+g.z*t.z*v),p=Te(me(-.55,.55),me(.1,.9),me(-.55,.55)).addScaledVector(g,.95).normalize(),y=Te().crossVectors(p,Te(.31,.2,.93)).normalize(),w=Te().crossVectors(p,y),M=r*me(2,2.9),A=(.34+.72*v**2.6)*me(.82,1.2)*(.8+.28*g.y),T=me(0,6);this.tri(m,m.clone().addScaledVector(y,r*.045),m.clone().addScaledVector(p,M),w,St(.16,.13,.07).multiplyScalar(A),[o*.6,o*.6,o]);for(let x=0;x<7;x++){let S=.12+.88*x/6,I=T+x*2.4,C=y.clone().multiplyScalar(Rt(I)).addScaledVector(w,Ve(I)),D=m.clone().addScaledVector(p,M*S),F=1.15-.75*S,O=C.clone().multiplyScalar(F).addScaledVector(p,.35+.7*S).add(Te(0,-.1,0)).normalize(),P=p.clone().addScaledVector(C,-.25).add(Te(0,.55,0)).normalize(),X=r*(1.12-.42*S*S)*me(.85,1.15);this.leaf(D,O,X,X*a,P,s.clone().lerp(St(s.r*2,s.g*1.55,s.b*1.1),S*S*.5).multiplyScalar(A*me(.85,1.15)),o*.8,o,l&&v>.82&&g.y>-.3)}}}geo(){let e=this.s.length,t=new Float32Array(e*14),n=new Int32Array(t.buffer),r=1<<Math.ceil(Math.log2(e*2+2)),s=new Int32Array(r).fill(-1),o=new Uint32Array(e),a=0;for(let u=0;u<e;u++){let h=a*14;for(let d=0;d<3;d++)t[h+d]=this.p[u*3+d],t[h+3+d]=this.n[u*3+d],t[h+6+d]=this.c[u*3+d];t[h+9]=this.s[u];for(let d=0;d<4;d++)t[h+10+d]=this.q[u*4+d];let f=17;for(let d=0;d<14;d++)f=Math.imul(f^n[h+d],1540483477)^f>>>13;for(f&=r-1;;f=f+1&r-1){let d=s[f];if(d<0){s[f]=o[u]=a++;break}let g=!0;for(let v=0;v<14&&g;v++)g=n[d*14+v]===n[h+v];if(g){o[u]=d;break}}}let l=new Ft,c=(u,h,f)=>{let d=new Float32Array(a*f);for(let g=0;g<a;g++)for(let v=0;v<f;v++)d[g*f+v]=t[g*14+h+v];l.setAttribute(u,new an(d,f))};c("position",0,3),c("normal",3,3),c("color",6,3),c("aSway",9,1);{let u=new Int16Array(a*4),h=f=>Math.max(-32767,Math.min(32767,Math.round(f*32767)));for(let f=0;f<a;f++){for(let d=0;d<3;d++)u[f*4+d]=h(t[f*14+10+d]/24);u[f*4+3]=h(t[f*14+13])}l.setAttribute("aPiv",new an(u,4,!0))}return l.setIndex(new an(a<65536?new Uint16Array(o):o,1)),l}},St=(i,e,t)=>new Ye(i,e,t);function C1(i=13,e=1,t=1.5){let n=new zn;for(let r=0;r<i;r++){let s=r/i;n.frond(Te(me(-.04,.04),.05,me(-.04,.04)),r*2.4+me(-.2,.2),t*me(.75,1.05),1.6-s*.9+e*.2,.75-s*.15,24,.4,.017,St(.075,.17,.045))}return n.geo()}function hh(){let i=new zn;for(let e=0;e<20;e++)i.frond(Te(0,0,0),e*2.4,me(.45,.75),me(.7,1.3),.85,20,.13,.014,St(.12,.26,.05));return i.geo()}function P1(){let i=new zn;for(let e=0;e<11;e++){let t=e*2.399+me(-.2,.2),n=me(.62,1.12),r=me(.72,1.18);i.paddle(Te(me(-.05,.05),0,me(-.05,.05)),t,n,r,me(.11,.16),St(.08,.19,.05).multiplyScalar(me(.85,1.2)))}return i.geo()}function I1(){let i=new zn;for(let e=0;e<5;e++){let t=e*1.25,n=Te(Rt(t)*.24,1,Ve(t)*.24).normalize();i.blade(Te(0,0,0),n,.65,.018,.08,St(.16,.13,.1),St(.18,.15,.11),3,.35),i.cloud(Te(Rt(t)*.22,.62+me(-.08,.18),Ve(t)*.22),Te(.32,.26,.32),140,.085,St(.15,.23,.1),.35)}return i.cloud(Te(0,.86,0),Te(.36,.28,.36),170,.085,St(.18,.26,.12),.4),i.geo()}function ah(i){let e=new zn;for(let t=0;t<150;t++){let n=me(0,2*Et),r=me(.08,.5);e.blade(Te(Rt(n)*me(0,.07),0,Ve(n)*me(0,.07)),Te(Rt(n)*r,1,Ve(n)*r).normalize(),me(.35,.75),.0045,me(.5,1.5),St(.13,.2,.055),St(.38,.36,.15))}if(i)for(let t=0;t<26;t++){let n=me(0,2*Et),r=me(.02,.32),s=Te(Rt(n)*r,1,Ve(n)*r).normalize(),o=e.blade(Te(0,0,0),s,me(.75,1),.0025,.35,St(.3,.3,.12),St(.6,.5,.3));for(let a=0;a<46;a++){let l=a/46;e.leaf(o.clone().addScaledVector(Te(s.x*1.2,.55,s.z*1.2),(l-.5)*.32),Te(me(-1,1),me(.5,1.6),me(-1,1)).normalize(),.075*(1.2-l),.003,Te(me(-1,1),.6,me(-1,1)).normalize(),St(.72,.58,.4),1)}}return e.geo()}function Hd(){let i=new zn;for(let e=0;e<60;e++){let t=me(0,2*Et),n=me(.05,.6);i.blade(Te(0,0,0),Te(Rt(t)*n,1,Ve(t)*n).normalize(),me(.18,.34),.005,.5,St(.17,.23,.13),St(.25,.31,.18),3)}for(let e=0;e<46;e++){let t=me(0,2*Et),n=me(.03,.5),r=Te(Rt(t)*n,1,Ve(t)*n).normalize(),s=i.blade(Te(0,0,0),r,me(.36,.52),.0025,.12,St(.18,.24,.12),St(.2,.22,.14),3);for(let o=0;o<15;o++){let a=o/15,l=o*2.4;i.leaf(s.clone().addScaledVector(r,(a-.6)*.13),Te(Rt(l),.7,Ve(l)).normalize(),.021*(1.15-a*.6),.007,Te(Rt(l),.5,Ve(l)).normalize(),St(.27,.17,.5).multiplyScalar(me(.7,1.4)),1)}}return i.geo()}function _c(i=100,e=.56){let t=new zn;t.semplice=!0;for(let n=0;n<11;n++){let r=n*2.4,s=n?me(.7,1.7):0;t.cloud(Te(Rt(r)*s,3.6+me(-.9,1.5),Ve(r)*s),Te(me(.9,1.5),me(.7,1.1),me(.9,1.5)),i,e,St(.13,.21,.05),.8)}for(let n=0;n<6;n++)t.blade(Te(me(-.08,.08),0,me(-.08,.08)),Te(me(-.2,.2),1,me(-.2,.2)).normalize(),3.6,.11,0,St(.12,.09,.06),St(.1,.08,.05),4);return t.geo()}function lh(i,e=300,t=.1,n=!0){let r=new zn;for(let s=0;s<4;s++)r.sprays(Te(me(-.6,.6),.45+me(-.1,.25),me(-.6,.6)),Te(.62,.48,.62),e,t,i,.4,.27,n);return r.geo()}function L1(i,e){let t=i.length,n=i.reduce((l,c)=>[l[0]+c[0]/t,l[1]+c[1]/t],[0,0]),r=i.map(([l,c])=>{let u=Math.hypot(l-n[0],c-n[1]),h=Math.max(.4,1-.05/u);return[n[0]+(l-n[0])*h,n[1]+(c-n[1])*h]}),s=[],o=(l,c,u)=>[l[0]+(c[0]-l[0])*u,l[1]+(c[1]-l[1])*u];r.forEach((l,c)=>{let u=r[(c+t-1)%t],h=r[(c+1)%t],f=o(l,u,.11+.05*Ve(e+c)),d=o(l,h,.11+.05*Rt(e+c*2)),g=o(h,l,.11+.05*Ve(e+(c+1)%t));for(let A=0;A<=4;A++){let T=A/4;s.push(o(o(f,l,T),o(l,d,T),T))}let v=Math.hypot(g[0]-d[0],g[1]-d[1]),m=Math.max(3,Math.round(v/.045)),p=-(g[1]-d[1])/v,y=(g[0]-d[0])/v,w=.03*Ve(e+c*2.3),M=0;for(let A=1;A<m;A++){let T=A/m;M=M*.55+me(-.0075,.0075);let x=(w*Ve(T*Et)+M+.01*Ve(T*v*17+e*3+c))*Math.min(1,6*T*(1-T)),S=o(d,g,T);s.push([S[0]+p*x,S[1]+y*x])}});let a=new Ki(s.map(([l,c])=>new he(l,-c)));return new fr(a,{depth:.02,bevelEnabled:!0,bevelThickness:.011,bevelSize:.009,bevelSegments:2}).rotateX(-Et/2)}function vc(i,e,t,n){let r=new Yn(i.map(([l,c])=>Te(l,0,c))),s=Math.round(r.getLength()/t),o=[],a=[];for(let l=0;l<=s;l++){let c=r.getPointAt(l/s),u=r.getTangentAt(l/s),h=[];for(let f=0;f<=n;f++){let d=f===0||f===n,g=(f/n-.5)*e+me(-.12,.12)*(d?1.3:1),v=me(-.17,.17);h.push([c.x-u.z*g+u.x*v,c.z+u.x*g+u.z*v])}o.push(h)}for(let l=0;l<s;l++)for(let c=0;c<n;c++){let u=o[l][c],h=o[l][c+1],f=o[l+1][c+1],d=o[l+1][c];me()<.08?a.push([u,h,f],[u,f,d]):a.push([u,h,f,d])}return a}function D1(i,e){let s=[],o=(g,v,m)=>{for(let p=0;p<=8;p++){let y=m+p/8*Et/2;s.push([g+Rt(y)*.07,v+Ve(y)*.07,Rt(y),Ve(y),Ve(p/8*Et)])}};for(let g=0;g<70;g++)s.push([-.455,i+(-1.03+.07-i)*g/70,-1,0,0]);o(-.455+.07,-1.03+.07,Et);for(let g=1;g<34;g++)s.push([-.455+.07+(2*.455-2*.07)*g/34,-1.03,0,-1,0]);o(.455-.07,-1.03+.07,Et*1.5);for(let g=1;g<=70;g++)s.push([.455,-1.03+.07+(i- -1.03-.07)*g/70,1,0,0]);let l=[],c=[],u=18,h=s.length,f=0;s.forEach(([g,v,m,p],y)=>{y&&(f+=Math.hypot(g-s[y-1][0],v-s[y-1][1]));let w=9;for(let x of[-.455,.455])w=Math.min(w,Math.hypot(g-x,v- -1.03));let M=Math.exp(-w*w*14),A=Ve(f*19+e)*.5+Ve(f*31+e*2.3)*.3+Ve(f*8.3+e)*.4,T=.585+.045*M+.01*Ve(f*5+e);for(let x=0;x<=u;x++){let S=x/u,I=Math.min(1,S*5),C=-.05+.062*Ve(I*Et/2)+S*S*.05+M*S*S*.13+A*S**1.3*(.022+.035*M),D=.712-.028*(1-Rt(I*Et/2))-T*S;if(l.push(g+m*C,D,v+p*C),y<h-1&&x<u){let F=y*(u+1)+x;c.push(F,F+1,F+u+1,F+1,F+u+2,F+u+1)}}});let d=new Ft;return d.setAttribute("position",new tt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var N1=0;function kd(i,e,t,n,r=!1){i.at(e,0,t,n,()=>{for(let c of[-.36,.36])for(let u of[-.88,.88])i.rbox("oakFine",c,.26,u,.07,.52,.07,.01);for(let c of[-.36,.36])i.rbox("oakFine",c,.47,0,.05,.09,1.8,.01);for(let c of[-.88,.88])i.rbox("oakFine",0,.47,c,.74,.09,.05,.01);let s=r?1.42:2.04;i.rbox("linen",0,.61,-1.02+s/2,.9,.17,s,.06,0,5),r&&er(i,"linen",[0,.735,.7],[-.36,0,0],.9,.17,.76,{grinze:.7});let o=r?.34:.62;i.add(D1(o,++N1*1.7),"linen"),er(i,"linen",[0,.692,(o-1.02)/2],0,.9,.056,o+1.03,{grinze:.75,n:56}),er(i,"towel",[0,.722,o-.12],0,.935,.03,.27,{grinze:.5}),i.add(uh(.28,.46,.017),"towel",[0,.732,-.72],[0,Et/2,0]);let a=r?.93:.68,l=r?1.16:1.2;i.add(new vi(.115,.05,14,36,Et*1.62),"towel",[0,a,l],[Et/2+(r?-.36:0),0,-Et*.31]);for(let c of[-.07,.07])i.cyl("bronze",c,a-.06,l-.14,.009,.009,.26,[Et/2,0,0],8)})}function U1(i,e,t,n,r=!1){i.at(e,0,t,n,()=>{i.rbox("oakFine",0,.57,0,.84,.036,.52,.008),i.rbox("oakFine",0,.12,0,.8,.034,.5,.008);for(let l of[-.39,.39])i.rbox("oakFine",l,.34,0,.036,.48,.5,.008);i.rbox("oakFine",0,.34,.23,.78,.45,.025,.006),r?(i.rbox("oakFine",0,.23,0,.76,.18,.48,.008),i.box("bronze",-.19,.23,-.245,.1,.012,.015),i.box("bronze",.19,.23,-.245,.1,.012,.015)):i.rbox("oakFine",0,.34,0,.78,.028,.48,.006);for(let l=0;l<3;l++)i.add(uh(.26-l*.008,.33-l*.01,.0105),"towel",[-.2+me(-.005,.005),.595+l*.0375,-.02],[0,me(-.05,.05)+l%2*Et,0]);for(let[l,c]of[[.13,.63],[.245,.63],[.188,.715]])i.add(ch(.054,.3+me(0,.02)),"towel",[l,c+.008,-.02],[0,0,me(0,6)]);i.cyl("ceramic",0,.635,.13,.042,.056,.1,0,20);let s=r?.137:.354;i.rbox("cabinet",-.12,s+.01,-.05,.36,.016,.24,.005);for(let l of[-1,1])i.rbox("cabinet",-.12,s+.02,-.05+l*.114,.36,.03,.012,.004);let o=[[0,0],[.021,0],[.024,.006],[.024,.058],[.019,.069],[.009,.075],[.009,.088],[0,.088]].map(l=>new he(...l));for(let[l,c,u]of[[-.24,-.07,1],[-.18,-.02,.84],[-.17,-.1,1.12]])i.add(new Ci(o,22),"ambra",[l,s+.018,c],0,[u,u,u]),i.cyl("black",l,s+.018+.094*u,c,.0105*u,.0105*u,.02*u,0,16);let a=s+.018;for(let[l,c]of[[.042,.024],[.034,.021],[.025,.018]])i.add(new $n(1,22,14),"basalto",[-.03+me(-.003,.003),a+c/2,-.05],[0,me(0,3),0],[l,c/2,l*.8]),a+=c*.95})}function fh(i,e,t,n,r=0){i.at(e,0,t,r,()=>{let s=n*.5,o=Math.max(.008,n*.022);i.rbox("black",0,o,0,s+o*2,o*1.6,s+o*2,.003),i.rbox("black",0,n*.8,0,s+o*2,o*1.4,s+o*2,.003);for(let l of[-1,1])for(let c of[-1,1])i.box("black",l*s/2,n*.41,c*s/2,o,n*.78,o);i.add(new hr(s*.24,s*.66,n*.13,4,1).rotateY(Et/4),"black",[0,n*.87,0]),i.add(new vi(n*.055,o*.3,8,24),"black",[0,n*.975,0]);let a=n*.34;i.cyl("cera",0,o*1.8+a/2,0,s*.19,s*.2,a,0,24),i.cyl("candela",0,o*1.8+a+.001,0,s*.15,s*.15,.006,0,20),i.add(new $n(1,10,10),"candela",[0,o*1.8+a+.026,0],0,[.0075,.022,.0075])})}function Vd(i,e,t,n,r,s=9){let o=s*14,a=16,l=e*7+t*3,c=[],u=[];for(let f=0;f<=o;f++)for(let d=0;d<=a;d++){let g=f/o,v=d/a,m=(g+.035*Ve(g*9+l)+.02*Ve(g*23+l*2))*s*2*Et,p=(.03+.026*v)*(.62+.5*Ve(m*.23+l)**2+.25*Ve(m*.61+l));if(c.push(e+(Ve(m)+.22*Ve(2*m+v*1.4))*p+.012*Ve(m*.37+v*3),.015+r*(1-v),t+(n-t)*(g+.012*Ve(m*2+1)+.05*(g-.5)*v)),f<o&&d<a){let y=f*(a+1)+d;u.push(y,y+1,y+a+1,y+1,y+a+2,y+a+1)}}let h=new Ft;h.setAttribute("position",new tt(c,3)),h.setIndex(u),h.computeVertexNormals(),i.add(h,"velo")}var F1=()=>new Ci([[0,0],[.18,0],[.26,.09],[.3,.27],[.28,.46],[.24,.56],[.215,.57],[.2,.5],[0,.5]].map(i=>new he(...i)),32);function Wd(...i){let e=[],t=new Ri,n=new mi;for(let r of i)r.traverse(s=>{if(!s.isInstancedMesh||s.instanceMatrix.count<2)return;let o=s.instanceMatrix.count,a=s.geometry.boundingSphere||(s.geometry.computeBoundingSphere(),s.geometry.boundingSphere),l=new Je,c=[];for(let u=0;u<o;u++){s.getMatrixAt(u,l);let h=a.clone().applyMatrix4(l);h.radius+=.12,c.push(h)}s.instanceMatrix.setUsage(rc),s.instanceColor&&s.instanceColor.setUsage(rc),e.push({o:s,n:o,sp:c,mat:s.instanceMatrix.array.slice(),col:s.instanceColor?.array.slice(),key:""})});return(r,s=null)=>{r&&t.setFromProjectionMatrix(r);for(let o of e){let a=[];for(let f=0;f<o.n;f++){let d=!r||t.intersectsSphere(o.sp[f]);!d&&s!==null&&(n.copy(o.sp[f]),n.center.y=2*s-n.center.y,d=t.intersectsSphere(n)),d&&a.push(f)}let l=a.join();if(l===o.key)continue;o.key=l;let{o:c,mat:u,col:h}=o;a.forEach((f,d)=>{for(let g=0;g<16;g++)c.instanceMatrix.array[d*16+g]=u[f*16+g];if(h)for(let g=0;g<3;g++)c.instanceColor.array[d*3+g]=h[f*3+g]}),c.count=a.length,c.instanceMatrix.needsUpdate=!0,h&&(c.instanceColor.needsUpdate=!0)}}}function qd(i){let e=new pi,t=new Vs,n=new Vs;for(let _ of gc){if(_.m==="ardesia")continue;let N=(_.min[0]+_.max[0])/2,z=(_.min[1]+_.max[1])/2,W=(_.min[2]+_.max[2])/2;(N>7.3||W>14.45?n:t).box(_.m,N,z,W,_.max[0]-_.min[0],_.max[1]-_.min[1],_.max[2]-_.min[2])}for(let _ of bn){let z=(_.x0+_.x1)/2,W=(_.z0+_.z1)/2,oe=_.x1-_.x0,ue=_.z1-_.z0;for(let ae of[_.z0-.3/2+.03,_.z1+.3/2-.03])t.rbox("concrete",z,0,ae,oe+.3*2-.06,.035,.3,.012);for(let ae of[_.x0-.3/2+.03,_.x1+.3/2-.03])t.rbox("concrete",ae,0,W,.3,.035,ue-.06,.012)}let r=yi,s=vr,o=(r.x0+r.x1)/2;t.box("frame",o,5.2,1,.1,.16,17);for(let _=r.z0;_<=r.z1+.1;_+=3.4)t.box("frame",o,5.2,_,6.2,.12,.1);for(let _ of[r.x0+.04,r.x1-.04])t.box("frame",_,5.08,1,.09,.24,17);for(let _ of[r.z0+.04,r.z1-.04])t.box("frame",o,5.08,_,6.2,.24,.09);let a=(s.x0+s.x1)/2,l=(s.z0+s.z1)/2;for(let _ of[s.z0+.04,l,s.z1-.04])t.box("frame",a,5.08,_,4.2,.2,.07);for(let _ of[s.x0+.04,a,s.x1-.04])t.box("frame",_,5.08,l,.07,.2,2.4);let c=[...ea].sort((_,N)=>_-N);for(let _=0;_<c.length-1;_++){let N=c[_]+.55,z=c[_+1]-.55,W=(N+z)/2,oe=z-N;if(_===2){let ue=Rd;for(let ae of[N+.04,W,z-.04])t.box("bronze",6.85,(ue.h+4.5)/2,ae,.09,4.5-ue.h,ae===W?.09:.07);for(let ae of[ue.h,3.66,4.46])t.box("bronze",6.85,ae,W,.09,ae===ue.h?.09:.06,oe);for(let[ae,Ee]of[[N,ue.openZ0],[ue.openZ1,z]]){let Re=(ae+Ee)/2,ee=Ee-ae;t.box("bronze",6.85,ue.h/2,ae+.035,.09,ue.h,.07),t.box("bronze",6.85,ue.h/2,Ee-.035,.09,ue.h,.07),t.box("bronze",6.85,.035,Re,.09,.07,ee),t.box("glass",6.85,ue.h/2,Re,.018,ue.h-.1,ee-.08)}t.cyl("bronze",6.77,1.15,ue.openZ0+.06,.012,.012,.52),t.cyl("bronze",6.77,1.15,ue.openZ1-.06,.012,.012,.52),t.box("bronze",6.85,.004,W,.12,.01,oe)}else{for(let ue of[N+.04,W,z-.04])t.box("frame",6.85,2.25,ue,.09,4.5,ue===W?.11:.07);for(let ue of[(N+W)/2,(W+z)/2])t.box("frame",6.85,2.25,ue,.05,4.5,.035);for(let ue of[.04,1.12,2.24,3.36,4.46])t.box("frame",6.85,ue,W,.06,ue<.1||ue>4?.08:.04,oe)}}{let _=Gr,N=_.x1-_.x0,z=(_.x0+_.x1)/2;for(let W of[_.x0-.22,_.x1+.22])t.box("travertine",W,_.y1/2,14.2,.44,_.y1,.56);t.box("bronze",_.x0+.035,_.y1/2,14.2,.07,_.y1,.46),t.box("bronze",_.x1-.035,_.y1/2,14.2,.07,_.y1,.46),t.box("bronze",z,_.y1-.035,14.2,N,.07,.46)}{let _=Mn,N=(_.z0+_.z1)/2,z=_.z1-_.z0;for(let[W,oe]of[[_.z0,1],[_.z1,-1]])t.box("travertine",-6.97,(_.h+.16)/2,W-oe*.08,.14,_.h+.16,.16),t.box("bordo",-7.42,_.h/2,W+oe*.02,.98,_.h,.04),t.box("blu",-7.1,_.h/2,W+oe*.046,.03,_.h-.06,.012);t.box("travertine",-6.97,_.h+.08,N,.14,.16,z),t.box("bordo",-7.42,_.h-.02,N,.98,.04,z),t.box("blu",-7.1,_.h-.046,N,.018,.012,z-.08)}for(let _ of mc)t.cyl("black",-6.24,2.75,_,.035,.035,.06,[0,0,Et/2]),t.cyl("ceramic",-6.16,2.75,_,.055,.055,.24),t.cyl("lamp",-6.16,2.75,_,.042,.042,.26);t.box("lamp",-3.185,3.735,0,.012,.018,27.4);for(let _ of[.6,2.8])t.cyl("black",_,4.96,-13.3,.07,.07,.1),t.cyl("lamp",_,4.905,-13.3,.05,.05,.01);for(let _=0;_<16;_++){let N=-5.5+_*.2,z=2.35+.22*Ve(_*1.9)+.08*Rt(_*4.1),W=-12.55+.16*Ve(_*2.7);t.cyl("black",N,(z+3.7)/2,W,.004,.004,3.7-z,0,5),t.cyl("lamp",N,z-.1,W,.02,.02,.26,0,12),t.cyl("black",N,z+.06,W,.023,.023,.07,0,12)}for(let _=-6.2;_<-1.8;_+=.13)t.box("cabinet",_,1.85,-13.88,.05,3.7,.08);t.rbox("concrete",-4,1.04,-12.15,3.3,.07,.78,.015),t.box("plinth",-4,.5,-12.2,3.1,1,.6);for(let _=-5.45;_<-2.5;_+=.1)t.box("cabinet",_,.5,-11.88,.045,.98,.045);t.box("black",-4.3,1.29,-12.25,.46,.3,.02,[-.12,0,0]),t.cyl("ceramic",-3,1.18,-12.1,.05,.07,.2);for(let _ of th)t.at(-5.15,0,_,me(-.05,.05),()=>{for(let N of[-1,1])t.rbox("teak",0,.2,N*.37,2.1,.1,.06,.012);for(let N=0;N<9;N++)t.rbox("teak",-.95+N*.238,.23,0,.17,.03,.72,.008);for(let N of[-.85,.85])for(let z of[-1,1])t.rbox("teak",N,.08,z*.34,.08,.17,.08,.01);er(t,"fabric",[.33,.322,0],0,1.44,.155,.75,{solchi:[-.34,.34]}),er(t,"fabric",[-.66,.54,0],[0,0,-.62],.86,.145,.75,{solchi:[0]}),t.rbox("teak",-.72,.43,0,.84,.035,.7,.01,[0,0,-.62]),er(t,"pillow",[-.79,.725,0],[0,0,-.62],.33,.15,.54,{grinze:1.5}),t.add(ch(.07,.46),"towel",[.72,.462,0],[0,.06,2]),t.add(uh(.3,.4,.017),"grey",[.36,.409,.02],[0,.12,0])});for(let _ of[5.4,-3.4])t.at(-5.75,0,_+.1,0,()=>{t.rbox("teak",0,.42,0,.5,.035,.5,.01);for(let N of[-1,1])for(let z of[-1,1])t.rbox("teak",N*.2,.2,z*.2,.035,.42,.035,.008);t.cyl("ceramic",.06,.49,.02,.045,.035,.1),t.cyl("ceramic",-.1,.46,-.08,.09,.08,.02),t.rbox("grey",.08,.449,-.12,.17,.022,.23,.003,[0,.3,0]),t.rbox("pillow",.085,.469,-.115,.15,.018,.21,.003,[0,.12,0])});for(let _ of[11.6,-10.4])t.at(-6.72,0,_,0,()=>{t.rbox("cabinet",0,2.05,0,.5,1,.8,.01),t.rbox("cabinet",0,.3,0,.5,.6,.8,.01),t.box("cabinet",-.22,1.1,0,.05,1.1,.8);for(let N of[-1,1])t.box("cabinet",0,1.1,N*.38,.5,1.1,.04);t.box("cabinet",0,1.08,0,.46,.03,.74);for(let N of[.62,1.1])for(let z=0;z<4;z++)t.add(ch(.075,.34),"towel",[.02,N+.082,-.26+z*.17],[me(0,6),Et/2,0])});let u=()=>{let N=z=>{let W=z/40*2*Et;return[.02+Rt(W)*.4,.62+(Rt(W)<0?-Rt(W)*.42:0)+.05,Ve(W)*.46]};t.tube("rattan",Array.from({length:40},(z,W)=>N(W)),.021,90,10,!0),t.add(new vi(.27,.017,10,40),"rattan",[.04,.36,0],[Et/2,0,0]);for(let z=0;z<40;z++){let W=z/40*2*Et,oe=N(z);t.tube("rattan",[[.04+Rt(W)*.27,.36,Ve(W)*.27],[.03+Rt(W)*.4,.46,Ve(W)*.4],oe],.0062,8,5)}for(let[z,W]of[[.24,.22],[.24,-.22],[-.2,.22],[-.2,-.22]])t.tube("rattan",[[z*.9,.37,W*.9],[z*1.15,.18,W*1.15],[z*1.35,0,W*1.35]],.017,8,8);er(t,"fabric",[.04,.415,0],0,.54,.11,.54,{}),er(t,"pillow",[-.22,.66,0],[0,0,-1.25],.4,.14,.44,{grinze:1.6})};for(let[_,N,z]of[[-5.3,10.6,-.9],[-3.6,11.5,2.5],[5.4,-12.1,-2.2],[5.5,-10.6,2.9]])t.at(_,0,N,z,u);t.at(-4.45,0,10.2,0,()=>{t.cyl("concrete",0,.47,0,.42,.42,.03,0,56),t.cyl("concrete",0,.23,0,.07,.2,.46,0,40),t.cyl("ceramic",.1,.54,.05,.06,.05,.11)}),t.at(3.6,0,-9,Et,()=>{for(let _ of[-.24,.24])t.tube("chrome",[[_,0,.24],[_,.55,.24],[_,.78,.1],[_,.74,-.12],[_,.4,-.18],[_,-.6,-.18]],.021,50,12)});let h=ii,f=(h.z0+h.z1)/2,d=h.z1-h.z0,g=(h.x0+h.x1)/2,v=(_,N,z,W,oe)=>{t.box("concrete",_-z/2+.03,oe/2,N,.06,oe,W),t.box("concrete",_+z/2-.03,oe/2,N,.06,oe,W),t.box("concrete",_,oe/2,N-W/2+.03,z,oe,.06),t.box("concrete",_,oe/2,N+W/2-.03,z,oe,.06),t.box("soil",_,oe-.1,N,z-.1,.1,W-.1)};v(g,f,.8,d,h.h),v(-6.35,8.95,.55,1,.5),v(1.7,-12.7,1.6,.8,.55);let m=[[5.95,-5.15],[5.95,-7.8],[-2.5,-13.3]];for(let[_,N]of m)t.add(new Ci([[0,0],[.17,0],[.23,.1],[.25,.28],[.22,.46],[.2,.47],[.19,.4],[0,.4]].map(z=>new he(...z)),40),"ceramic",[_,0,N]);for(let[_,N,z]of ta)_>-7.4&&fh(_>7.3?n:t,_,N,z,_*3+N);let p=new zn,y=Te(1.95,.5,-12.7),w=(_,N,z)=>{let W=new Yn(_),oe=26,ue=new As(W,oe,1,10),ae=ue.attributes.position;for(let Ee=0;Ee<=oe;Ee++){let Re=W.getPointAt(Ee/oe),ee=N+(z-N)*(Ee/oe);for(let de=0;de<=10;de++){let se=Ee*11+de,ye=ee*(1+.22*Ve(de*1.9+Ee*.5));ae.setXYZ(se,Re.x+(ae.getX(se)-Re.x)*ye,Re.y+(ae.getY(se)-Re.y)*ye,Re.z+(ae.getZ(se)-Re.z)*ye)}}return ue.computeVertexNormals(),t.add(ue,"bark"),W},M=w([y,Te(1.86,.8,-12.68),Te(1.6,1.08,-12.62),Te(1.55,1.38,-12.7),Te(1.8,1.7,-12.76),Te(1.75,2,-12.7)],.1,.03);for(let[_,N,z,W,oe]of[[.45,.45,1.55,-12.45,1],[.5,2.55,1.62,-12.5,1],[.62,.85,1.95,-13,.95],[.7,2.7,2.02,-12.9,.95],[.75,1.2,1.9,-12.2,.8],[.8,2.2,1.95,-12.25,.8],[.95,1.7,2.35,-12.7,1.05],[.9,.95,2.28,-12.6,.7],[.9,2.4,2.38,-12.7,.7]]){let ue=M.getPointAt(_),ae=Te(N,z,W);w([ue,ue.clone().lerp(ae,.5).add(Te(0,-.06,.04)),ae],.034,.009);for(let Ee=0;Ee<5;Ee++)w([ue.clone().lerp(ae,.6+Ee*.08),ae.clone().add(Te(me(-.3,.3),me(0,.08),me(-.25,.25)))],.009,.003);p.cloud(ae.clone().add(Te(0,.08,0)),Te(.5*oe,.15*oe,.42*oe),1500*oe|0,.062,St(.1,.19,.045),.25)}n.box("travertine",7.58,-.035,1.7,1.45,.07,24.8),n.box("travertine",14.8,-.035,8.2,.95,.07,11.7),n.box("travertine",9.2,-.035,13.55,10.6,.07,1.05),n.rbox("concrete",15.18,Qo.wallH+.03,-10.72,15.95,.06,.44,.012),n.rbox("concrete",22.85,Qo.wallH+.03,-4.02,.48,.06,13.2,.012),n.box("gravel",15.2,-.045,-4.1,14,.04,13),n.box("gravel",11.35,-.045,8.15,6.2,.04,11.6),n.box("soil",9.05,-.032,5.2,1.65,.04,13.8),n.box("soil",9.05,-.032,-7.8,1.65,.04,5.4),n.box("soil",17.8,-.032,-8.3,9.5,.04,4.4),n.box("soil",20.6,-.032,-.8,3.9,.04,6.6),n.box("bronze",9.88,-.006,5.2,.018,.035,13.8),n.box("bronze",13.05,-.006,-6.1,9.5,.035,.018),[...vc([[11.6,-4.6],[11.9,-2],[11.6,1],[12.1,4],[11.7,7.5],[11.9,11.35]],2.35,.78,3),...vc([[8.35,-3.25],[9.4,-3.2],[10.4,-3.1]],1.7,.74,2),...vc([[13.15,-3.3],[15.2,-3.35],[17.9,-3.35]],1.7,.78,2),...vc([[13.2,6],[14.3,5.95]],2,.6,3)].forEach((_,N)=>n.add(L1(_,N*1.3),"flagstone",[0,-.018,0]));let A=(_,N,z)=>n.at(_,0,N,z,()=>{for(let W of[-.76,.76])n.rbox("stonePot",W,.2,0,.24,.4,.44,.018);n.rbox("teak",0,.435,0,1.98,.072,.48,.014)});A(11.85,11.95,0),A(18.55,-3.35,Et/2);for(let[_,N]of[[8.4,-2.5],[10.5,-.9],[10.45,2.8],[10.45,7.1],[10.45,10.6],[16.2,-2.6],[13.8,10.5]])n.cyl("bronze",_,.24,N,.028,.032,.48,0,14),n.cyl("bronze",_,.49,N,.055,.055,.025,0,16),n.cyl("lamp",_,.455,N,.026,.026,.04,0,12);n.box("darkwood",20.1,1.66,13.87,5.4,3.32,.02);for(let _=17.44;_<=22.76;_+=.092)n.box("oak",_,1.62,13.845,.056,3.24,.038);n.box("cove",20.1,3.31,13.8,5.36,.022,.035),n.box("darkwood",18.09,1.66,15.75,.02,3.32,3.1);for(let _=14.24;_<=17.26;_+=.092)n.box("oak",18.065,1.62,_,.038,3.24,.056);n.box("cove",18.02,3.31,15.75,.035,.022,3),n.box("travertine",19.1,.06,2.67,7.4,.12,.025),n.box("travertine",22.78,.06,8.3,.025,.12,11.1);{let _=Wr,N=_.z1-_.z0,z=(_.z0+_.z1)/2;n.box("bronze",_.x,_.h-.04,z,.14,.08,N),n.box("bronze",_.x,.008,z,.14,.016,N),n.box("bronze",_.x,_.h/2,_.z0+.04,.14,_.h,.08),n.box("bronze",_.x,_.h/2,_.z1-.04,.14,_.h,.08),n.box("bronze",_.x+.025,_.h/2,7.9,.055,_.h-.08,.065),n.box("glass",_.x+.025,_.h/2,9.62,.016,_.h-.12,3.36),n.box("bronze",_.x-.028,_.h/2,7.5,.055,_.h-.08,.065),n.box("bronze",_.x-.028,_.h/2,10.92,.055,_.h-.08,.065),n.box("bronze",_.x-.028,.045,9.21,.055,.06,3.44),n.box("bronze",_.x-.028,_.h-.07,9.21,.055,.06,3.44),n.box("glass",_.x-.028,_.h/2,9.21,.016,_.h-.16,3.34),n.cyl("bronze",_.x-.075,1.16,7.58,.013,.013,.48),n.cyl("bronze",_.x+.02,1.16,7.58,.013,.013,.48)}kd(n,20.35,11.65,0,!0),kd(n,18.08,11.65,0,!0),U1(n,19.22,12.88,0,!1),n.rbox("oakFine",21.88,.68,13.52,.76,.055,.42,.008),n.add(new Ci([[0,0],[.08,0],[.115,.09],[.11,.24],[.05,.34],[0,.34]].map(_=>new he(..._)),28),"ceramic",[21.88,.71,13.52]),n.cyl("shade",21.88,1.19,13.52,.175,.21,.28,0,28);let T=F1(),x=[[22.1,8.35,1.05],[15.84,12.18,.85],[22.2,10.9,.92],[16.05,4.02,.95],[15.98,3.25,.78]];for(let[_,N,z]of x)n.add(T.clone(),"stonePot",[_,0,N],[0,0,0],[z,z,z]);Vd(n,15.74,10.35,11.36,3.03,9),Vd(n,15.74,4.42,4.62,3.03,3),n.box("bronze",15.74,3.075,7.9,.03,.022,7);for(let _=5.6;_<=18;_+=.28)n.box("oak",_,1.66,17.275,.268,3.32,.035);n.box("darkwood",11.78,1.66,17.293,12.6,3.32,.012),n.box("cove",11.78,3.31,17.2,12.4,.024,.038),n.at(10.6,0,16.85,0,()=>{for(let _ of[-1.05,1.05])n.rbox("oakFine",_,.2,0,.08,.4,.42,.01);n.rbox("oakFine",0,.425,0,2.6,.05,.44,.012),er(n,"linen",[0,.487,0],0,2.54,.085,.43,{solchi:[-.5,0,.5],n:60})});{let _=nh,N=_.x1-_.x0,z=(_.x0+_.x1)/2;n.box("bronze",z,_.h-.04,_.z,N,.08,.13),n.box("bronze",z,.02,_.z,N,.04,.13);for(let W of[_.x0+.04,z,_.x1-.04])n.box("bronze",W,_.h/2,_.z,.08,_.h,.13);n.box("glass",(_.x0+z)/2,_.h/2,_.z,N/2-.08,_.h-.1,.016),n.box("glass",(z+_.x1)/2,_.h/2,_.z,N/2-.08,_.h-.1,.016),n.cyl("bronze",z-.1,1.15,_.z+.08,.012,.012,.44),n.box("darkwood",z,.002,14.58,5.8,.006,.24);for(let W=z-2.84;W<=z+2.84;W+=.075)n.box("bronze",W,.005,14.58,.022,.006,.22)}let S=[[13.4,16.75,1.05],[7.6,16.75,.98],[14.75,14.55,.76]];for(let[_,N,z]of S)n.add(T.clone(),"stonePot",[_,0,N],[0,0,0],[z,z,z]);for(let _=14.58;_<=22.45;_+=.28)n.box("oak",-1.78,1.66,_,.035,3.32,.268);n.box("darkwood",-1.795,1.66,18.5,.015,3.32,8.05),n.box("cove",-1.69,3.31,18.5,.038,.024,7.95),n.box("travertine",-1.28,.52,14.42,.98,1.04,.05),n.box("travertine",3.88,.52,14.42,.44,1.04,.05);{let _=Cd,N=_.x1-_.x0,z=(_.x0+_.x1)/2;n.box("bronze",z,_.h-.04,_.z,N,.08,.13),n.box("bronze",z,.02,_.z,N,.04,.13),n.box("bronze",_.x0+.04,_.h/2,_.z,.08,_.h,.13),n.box("bronze",_.x1-.04,_.h/2,_.z,.08,_.h,.13),n.box("glass",z,_.h/2,_.z,N-.14,_.h-.1,.016),n.box("darkwood",z,.002,14.58,.9,.006,.22);for(let W=z-.4;W<=z+.4;W+=.075)n.box("bronze",W,.005,14.58,.022,.006,.2)}n.at(4.62,0,19.4,Et/2,()=>{for(let _ of[-.65,.65])n.rbox("oakFine",_,.2,0,.08,.4,.4,.01);n.rbox("oakFine",0,.42,0,1.65,.048,.42,.01)});let I=new zn,C=(_,N,z,W,oe)=>{for(let ue=0;ue<3;ue++){let ae=ue*2.1+_,Ee=Te(_+Rt(ae)*.08,-.05,N+Ve(ae)*.08),Re=Te(_+Rt(ae)*W*.42,z*.74,N+Ve(ae)*W*.42),ee=w([Ee,Ee.clone().lerp(Re,.45).add(Te(Rt(ae+1)*.1,0,Ve(ae+1)*.1)),Re],.055,.02);for(let de=0;de<4;de++){let se=ae+de*1.7,ye=ee.getPointAt(.55+de*.14),_e=Te(Re.x+Rt(se)*W*.55,z*(.7+.11*de),Re.z+Ve(se)*W*.55);w([ye,ye.clone().lerp(_e,.5).add(Te(0,.08,0)),_e],.02,.005),I.sprays(_e,Te(.62*W*.6,.42*W*.55,.62*W*.6),330,.1,oe,.55,.19,!1)}}};C(8.9,3.6,4.1,1.35,St(.17,.27,.08)),C(9.2,9.6,4.5,1.5,St(.15,.25,.07)),C(13.75,12.3,3.9,1.15,St(.18,.28,.09)),C(8.9,-7.2,4,1.3,St(.16,.25,.08)),C(15.6,-7.6,4.4,1.5,St(.17,.27,.08)),C(20.4,-1.4,4,1.3,St(.16,.23,.1));for(let[_,N,z]of rh)n.add(new $n(.085,24,16),"shade",[_,N,z]),n.cyl("bronze",_,N+.1,z,.022,.03,.05,0,16),n.cyl("black",_,N+.62,z,.004,.004,1,0,6);t.build(e,i,!1),n.build(e,i,!0);let D=(_,N,z=i.leaf,W=!0,oe=!1)=>{let ue=new Ai(_,z,N.length),ae=new Qt;return N.forEach(([Ee,Re,ee,de=1],se)=>{ae.position.set(Ee,Re,ee),ae.rotation.y=me(0,6.28),ae.scale.setScalar(de*me(.92,1.08)),ae.updateMatrix(),ue.setMatrixAt(se,ae.matrix),ue.setColorAt(se,St(1,1,1).multiplyScalar(me(.86,1.14)))}),ue.castShadow=W,ue.receiveShadow=!0,oe&&(ue.userData.lontano=!0),ue.computeBoundingSphere(),e.add(ue),ue};{let _=D(p.geo(),[[0,0,0,1]]);_.setMatrixAt(0,new Je),_.userData.sala=!0}D(C1(),[...m.map(([_,N])=>[_,.4,N,1]),[6.1,.44,.85,.8],[6.1,.44,6.95,.78]]);let F=h.h-.06,O=_=>Array.from({length:_},()=>[g+me(-.26,.26),F,me(h.z0+.25,h.z1-.25)]);D(hh(),[[6,F,1.6],[6.1,F,3.3],[5.95,F,4.7],[6.1,F,6],[5.95,F,.9,.8]]),D(ah(!0),[[6.15,F,1.2],[6.1,F,2.6],[6.15,F,4.1],[6.1,F,5.4],[6.1,F,6.6],[9.4,0,2.2,1.15],[9.3,0,5.6,1.2],[9.5,0,8.8,1.15],[14.6,0,-5.2,1.2],[17.2,0,-4.8,1.15]]),D(ah(!1),[...O(15),[-6.4,.44,8.6,.8],[-6.3,.44,9.3,.8],[9.2,0,.4,1.1],[9.4,0,3.9,1.1],[9.3,0,7.3,1.1],[9.5,0,10.4,1.05],[15.6,0,-4.6,1.1]]),D(Hd(),[...O(24).map(([_,N,z])=>[_-.1,N,z,1.05]),...Array.from({length:9},(_,N)=>[-6.35+me(-.15,.15),.44,8.56+N*.1,1.1]),[9.55,0,-1.6,1.2],[9.5,0,1.3,1.2],[9.55,0,4.6,1.2],[9.45,0,8.1,1.2],[13.8,0,-4.5,1.25],[16.5,0,-4.5,1.2]]),D(P1(),[[22.1,.5,8.35,1.12],[15.84,.43,12.18,.86],[22.2,.46,10.9,.98],[16.05,.48,4.02,1.02],[15.98,.39,3.25,.78]],i.leaf,!0,!0),D(I1(),S.map(([_,N,z])=>[_,.5*z,N,z]),i.leaf,!0,!0),D(lh(St(.12,.21,.065)),[[8.95,-.05,-5.6,.88],[8.95,-.05,-.6,.82],[8.9,-.05,1.8,.92],[8.95,-.05,4.8,.86],[8.9,-.05,6.8,.95],[8.95,-.05,9.6,.9],[9.2,-.05,11.8,.88],[13.7,-.05,12.2,.85],[11.85,-.05,12.85,.92],[19.8,-.05,-3.3,.95],[19.6,-.05,-5.4,1],[16.4,-.05,-8.4,1.05],[19.8,-.05,-8.5,1.1],[21.2,-.05,1,.92],[14.5,-.05,1.4,.78]],i.leaf,!0,!0);{let _=new zn;_.semplice=!0;for(let ue=0;ue<9e3;ue++){let ae=me(-.75,1),Ee=ue*2.39996,Re=Math.sqrt(1-ae*ae),ee=Te(Re*Rt(Ee),ae,Re*Ve(Ee)),de=me(.88,1.03)+.035*Ve(Math.atan2(ee.z,ee.x)*3+ae*6),se=ee.clone().add(Te(me(-.7,.7),me(-.2,.8),me(-.7,.7))).normalize(),ye=(.72+3.2*Math.max(0,de-.87))*(.5+.5*Math.max(0,ae+.35));_.leaf(ee.clone().multiplyScalar(de*.5).add(Te(0,.36,0)),se,me(.03,.042),.0112,ee.clone().add(Te(0,.3,0)).normalize(),St(.085,.175,.045).multiplyScalar(ye*me(.8,1.25)),.1)}let N=new $n(.43,28,18).translate(0,.36,0).toNonIndexed(),z=N.attributes.position,W=N.attributes.normal;for(let ue=0;ue<z.count;ue+=3){let ae=Ee=>Te(z.getX(ue+Ee),z.getY(ue+Ee),z.getZ(ue+Ee));_.tri(ae(0),ae(1),ae(2),Te(0,-1,0),St(.009,.044,.008),[0,0,0])}let oe=D(_.geo(),[[13.62,-.04,8.9,1.15],[13.75,-.04,10,.85],[10.35,-.05,8.55,1.1],[10.2,-.05,5,1.25],[10.35,-.05,1.9,1],[10.15,-.05,-.8,1.2],[13.75,-.05,1.9,.95],[14.3,-.05,3.2,1.2],[13.9,-.05,-5,1.15],[18.2,-.05,-5.2,1.2],[13.35,-.05,12.4,.8]],i.leaf,!0,!0);oe.userData.lontano=!0}let P=_=>(_.userData.lontano=!0,_);P(D(I.geo(),[[0,0,0,1]])).setMatrixAt(0,new Je);let X=(_,N,z,W)=>{let oe=new zn;return oe.sprays(Te(0,.34,0),Te(.5,.38,.5),_,N,z,.22),oe.sprays(Te(.14,.48,.1),Te(.32,.28,.32),_*.4|0,N,z.clone().multiplyScalar(W),.35),oe.geo()},$=(_,N,z,W,oe,ue,ae)=>Array.from({length:_},(Ee,Re)=>[me(N,z),-.06,W+(oe-W)*(Re+me(.1,.9))/_,me(ue,ae)]);P(D(X(1e3,.053,St(.13,.24,.06),1.35),[...$(12,9.5,10.15,-1.4,12.2,.75,1.15),...$(5,13.45,13.95,-.9,4.3,.5,.75),...$(4,13.4,14,8,11.3,.5,.8),...$(7,13,21,-6.6,-5.6,.8,1.2)])),P(D(X(960,.066,St(.085,.17,.05),1.25),[...$(11,8.4,9.1,-1.6,12.8,1.2,1.75),...$(4,8.4,9.2,-10,-5,1.2,1.7),[10.6,-.05,12.9,.9],[13.1,-.05,12.95,.95],...Array.from({length:9},(_,N)=>[12.6+N*1.1,-.05,me(-10,-8.6),me(1.3,1.9)]),...$(5,21,22.1,-7,1.6,1.2,1.7)])),P(D(Hd(),[...$(12,10.35,10.6,-1.3,11.6,1,1.35),...$(5,13.35,13.5,-.8,4.4,.9,1.2)])),P(D(ah(!1),[...$(10,10.1,10.5,-1,12,.7,1),...$(4,13.4,13.9,0,4,.6,.8)]));{let _=new zn,N=(z,W,oe)=>{for(let ue=0;ue<7;ue++){let ae=me(-1.1,1.1),Ee=me(.4,2.5);_.cloud(Te(z+(oe?0:ae),Ee,W+(oe?ae:0)),oe?Te(.07,.5,.55):Te(.55,.5,.07),110,.11,St(.09,.18,.05),.15)}};for(let z of[11,13.6,17.2,20.5])N(z,-10.5,!1);N(22.6,-7,!0),N(22.6,-.5,!0),N(7.38,5.75,!0),N(7.38,10.2,!0),P(D(_.geo(),[[0,0,0,1]])).setMatrixAt(0,new Je)}for(let _ of e.children)_.isInstancedMesh&&_.instanceMatrix.count===1&&(_.geometry.computeBoundingSphere(),_.boundingSphere=null);let Y=new pn(240,240,120,120).rotateX(-Et/2),V=Y.attributes.position,G=[];for(let _=0;_<V.count;_++){let N=V.getX(_),z=V.getZ(_),W=Math.max(0,Math.hypot(N-6,z-4)-28);V.setY(_,-.12+W*.06*(1+.5*Ve(N*.06+z*.045))+.1*Ve(N*.5)*Ve(z*.4)*Math.min(1,W));let oe=me(.8,1.2)*(1+.15*Ve(N*.3+z*.2));G.push(.13*oe,.215*oe,.05*oe)}Y.setAttribute("color",new tt(G,3)),Y.computeVertexNormals(),Y.translate(0,-.02,0);let q=Y.index.array.slice();{let _=[];for(let N=0;N<q.length;N+=3){let z=(V.getX(q[N])+V.getX(q[N+1])+V.getX(q[N+2]))/3,W=(V.getZ(q[N])+V.getZ(q[N+1])+V.getZ(q[N+2]))/3,oe=z>-7.2&&z<7.2&&W>-14.2&&W<14.2,ue=z>=6.8&&z<23.1&&W>-10.8&&W<22.9,ae=z>-2.3&&z<7.2&&W>=13.8&&W<22.9;!(z>-18&&z<-7&&W>-7.5&&W<5)&&!oe&&!ue&&!ae&&_.push(q[N],q[N+1],q[N+2])}Y.setIndex(_)}e.add(new yt(Y,i.grass));let Q=(_,N)=>-.15+Math.max(0,Math.hypot(_-6,N-4)-28)*.06*(1+.5*Ve(_*.06+N*.045)),pe=[];for(let _=0;_<46;_++){let N=me(-1.45,1.45),z=me(30,66),W=8+Rt(N)*z,oe=2+Ve(N)*z;W>-8&&W<24.5&&oe>-15&&oe<24.5||pe.push([W,Q(W,oe),oe,me(.95,2)])}let xe=[[-2.5,0,-21,2.1],[6.5,0,-25,2.1],[14.5,-.1,-13.8,1.35],[21.5,-.1,-13.2,1.3],[25.5,-.1,-5.5,1.35],[26,-.1,3.5,1.25],[9.2,-.1,28.4,1.7],[13.4,-.1,28.9,1.85],[17.8,-.1,28.2,1.6],[28.2,-.1,10.5,1.5],[10.8,-.1,-14.6,1.45],[18.2,-.1,-14.2,1.5],[6.8,-.1,31,2.4],[12.4,-.1,32,2.9],[18.6,-.1,31,2.6],[30.6,-.1,18,2.2]];D(_c(1500,.115),xe,i.leafOut,!1,!0),D(_c(360,.22),pe,i.leafOut,!1,!0),D(lh(St(.14,.22,.06),150,.16,!1),Array.from({length:18},(_,N)=>[me(23.8,27.5),-.15,-14+N*2,me(.8,1.35)]),i.leafOut,!1,!0),D(lh(St(.38,.32,.07),150,.16,!1),Array.from({length:10},(_,N)=>[me(9.5,23),-.12,me(-14.5,-11.5),me(.85,1.3)]),i.leafOut,!1,!0);let Z=new ln({colorWrite:!1,depthWrite:!1,side:$t});for(let[_,N,z,W,oe,ue]of[[10.3,1.6,22.82,25,4,.02],[22.98,1.6,12.6,.02,4,20.4],[10.3,3.55,18.5,25,.02,8.7]]){let ae=new yt(new xi(W,oe,ue),Z);ae.position.set(_,N,z),ae.castShadow=!0,ae.userData.lontano=!0,e.add(ae)}{let _=new zn;_.semplice=!0;for(let[z,W,oe,ue]of[[14.2,5.3,1.6,1],[13.2,5.7,4.6,1.15],[15.4,6.2,6.4,1.2]])_.cloud(Te(z,W,oe),Te(1.6*ue,.5,1.5*ue),135,.46,St(1,1,1),0);let N=new yt(_.geo(),new ln({colorWrite:!1,depthWrite:!1,side:$t}));N.castShadow=!0,N.userData.lontano=!0,e.add(N)}return e}var Xr=class i extends yt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,r=t.color!==void 0?new Ye(t.color):new Ye(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Dn,h=new L,f=new L,d=new L,g=new Je,v=new L(0,0,-1),m=new Ut,p=new L,y=new L,w=new Ut,M=new Je,A=new It(s,o,{samples:c,type:kt}),T=new Mt({name:l.name!==void 0?l.name:"unspecified",uniforms:Hr.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=A.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=M,this.material=T,this.onBeforeRender=function(x,S,I){let C=this.getReflectionCamera(I);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(I.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(I.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),y.subVectors(f,v),y.reflect(h).negate(),y.add(f),C.position.copy(p),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(h),C.lookAt(y),C.far=I.far,C.updateMatrixWorld(),C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(C.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=C.projectionMatrix;C.isOrthographicCamera?(w.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],w.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],w.z=-I.far,w.w=1):(w.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],w.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],w.z=-1,w.w=(1+F.elements[10])/F.elements[14]),m.multiplyScalar(2/m.dot(w)),F.elements[2]=m.x,F.elements[6]=m.y,C.isOrthographicCamera?(F.elements[10]=m.z-a,F.elements[14]=m.w-1):(F.elements[10]=m.z+1-a,F.elements[14]=m.w),n.visible=!1;let O=x.getRenderTarget(),P=x.xr.enabled,X=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,C),x.xr.enabled=P,x.shadowMap.autoUpdate=X,x.setRenderTarget(O);let $=I.viewport;$!==void 0&&x.state.viewport($),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};Xr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Xd=4,ra=22;function Yd(i,e){let t=[],n=[],r=11,s=()=>(r=r*16807%2147483647)/2147483647;for(let A=0;A<ra;A++){let T=1.5+11*(A/ra)**1.3,x=s()*6.283,S=Math.round(Math.cos(x)*T),I=Math.round(Math.sin(x)*T)||1,C=Math.hypot(S,I);t.push(new Ut(S,I,.0052/C**1.25,Math.sqrt(9.8*6.283*C/Xd)*.34)),n.push(s()*6.283)}let o=`uniform vec4 uW[${ra}];uniform float uP[${ra}];uniform float uTime;vec3 wave(vec2 u){vec3 r=vec3(0.);for(int i=0;i<${ra};i++){vec4 w=uW[i];float a=6.28318*dot(w.xy,u)+uP[i]-uTime*w.w;r+=vec3(-sin(a)*w.xy*w.z*6.28318*${(4/Xd).toFixed(1)},cos(a)*w.z);}return r;}`,a={uW:{value:t},uP:{value:n},uTime:ct.uTime},l=A=>new It(A,A,{type:kt,depthBuffer:!1,wrapS:1e3,wrapT:1e3,generateMipmaps:!0,minFilter:Rn,anisotropy:8}),c=l(256),u=l(512),h=new Un(-1,1,1,-1,0,1),f=new Tn,d=new Tn;f.add(new yt(new pn(2,2),new Mt({uniforms:a,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;${o}void main(){gl_FragColor=vec4(wave(v),1.);}`})));let g=new yt(new pn(1,1,220,220),new Mt({uniforms:a,depthTest:!1,transparent:!0,blending:xl,blendSrc:Vo,blendDst:Vo,vertexShader:`varying vec2 a,b;${o}void main(){a=uv*1.3-.15;b=a-wave(a).xy*.115;gl_Position=vec4(b*2.-1.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 x=dFdx(a),y=dFdy(a);o=abs(x.x*y.y-x.y*y.x);x=dFdx(b);y=dFdy(b);n=abs(x.x*y.y-x.y*y.x);float c=min(o/max(n,1e-9),9.);gl_FragColor=vec4(vec3(c),1.);}"}));g.frustumCulled=!1,d.add(g),ct.uCaustic.value=u.texture,ct.uWave.value=c.texture;let v=ks(bn.map(A=>new pn(A.x1-A.x0,A.z1-A.z0).translate((A.x0+A.x1)/2,-(A.z0+A.z1)/2,0))),m=Array.from({length:12},()=>new Ut(0,0,-99,0)),p=new Xr(v,{textureWidth:512,textureHeight:512,clipBias:.001,multisample:0,shader:{name:"Acqua",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vR;varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;vR=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse,uWave,uCaustic,uTile; uniform vec4 uRip[12]; uniform float uTime; uniform vec3 uSunCol,uPoolGlow; varying vec4 vR; varying vec3 vP; ${_r} ${qr}
      const float FL=${Ad.toFixed(3)};
      float caus(vec2 p){ return pow(texture2D(uCaustic,p/4.).r,1.6)*.42+pow(texture2D(uCaustic,p.yx/5.3+.37).r,1.6)*.30+.10; }
      void main(){
        vec3 V=normalize(cameraPosition-vP); float dist=length(cameraPosition-vP);
        vec2 sl=texture2D(uWave,vP.xz/4.).xy+texture2D(uWave,vP.zx/6.7+.21).yx*.8; sl+=texture2D(uWave,vP.xz/1.37+vec2(uTime*.012,.4)).xy*.34*smoothstep(9.,1.5,dist); // increspatura fine da vicino
        for(int i=0;i<12;i++){ vec4 r=uRip[i]; float t=uTime-r.z; if(t<0.||t>4.)continue; vec2 d=vP.xz-r.xy; float l=length(d)+1e-4,f=l-t*.62; sl-=d/l*sin(f*34.)*exp(-f*f*26.)*exp(-t*1.1)*r.w*.3; }
        sl/=1.+dist*.075; vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
        float nv=max(dot(N,V),.02), F=.02+.98*pow(1.-nv,5.);
        vec2 ru=vR.xy/vR.w; vec3 vn=(viewMatrix*vec4(N,0.)).xyz-(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
        vec2 off=vec2(vn.x,vn.y*1.6)*.2; vec3 refl=texture2D(tDiffuse,clamp(ru+off,.002,.998)).rgb;
        // raggio rifratto dentro la vasca
        vec4 P=vP.z>0.?vec4(${[bn[0].x0,bn[0].x1,bn[0].z0,bn[0].z1].map(A=>A.toFixed(3))}):vec4(${[bn[1].x0,bn[1].x1,bn[1].z0,bn[1].z1].map(A=>A.toFixed(3))});
        vec3 D=refract(-V,normalize(vec3(N.x*1.4,N.y,N.z*1.4)),.752); vec3 iv=1./(D+vec3(1e-5));
        vec3 far=max((vec3(P.x,FL,P.z)-vP)*iv,(vec3(P.y,1.,P.w)-vP)*iv); float t=min(far.x,min(far.y,far.z)); vec3 q=vP+D*t; vec3 wn; vec2 tu;
        if(far.y<=far.x&&far.y<=far.z){wn=vec3(0.,1.,0.);tu=q.xz;}else if(far.x<far.z){wn=vec3(-sign(D.x),0.,0.);tu=q.zy;}else{wn=vec3(0.,0.,-sign(D.z));tu=q.xy;}
        float dep=vP.y-q.y; float px=(dist+t)*.00092; vec2 hd=normalize(D.xz+1e-5),ga=wn.y>.5?vec2(-hd.y,hd.x)*px:vec2(px,0.),gb=wn.y>.5?hd*px/max(-D.y,.1):vec2(0.,px); vec3 alb=textureGrad(uTile,tu/2.1,ga/2.1,gb/2.1).rgb;
        vec3 S=refract(-uSunDir,vec3(0.,1.,0.),.752); vec3 en=q-S*(dep/max(-S.y,.2)); en.y=vP.y;
        float inP=step(P.x,en.x)*step(en.x,P.y)*step(P.z,en.z)*step(en.z,P.w);
        vec3 sunC=mix(uSunCol,vec3(dot(uSunCol,vec3(.33))),.45); float sv=sunVis(en)*inP, c=caus(en.xz); vec3 c3=vec3(caus(en.xz+vec2(.016,.010)),c,caus(en.xz-vec2(.016,.010))); vec3 amb=volE(vP+vec3(0.,.1,0.),vec3(0.,1.,0.));
        vec3 li=sunC/3.1416*sv*max(dot(wn,-S),.12)*c3*.80+amb*(wn.y>.5?.62:.42)*(.65+.35*c);
        float edge=min(min(q.x-P.x,P.y-q.x),min(q.z-P.z,P.w-q.z)); float lampz=exp(-pow((q.y+.85)*3.,2.));
        li+=uPoolGlow*(.55+1.5*exp(-edge*1.1)+(wn.y<.5?lampz*1.2:0.))*(.26+.56*c);
        float wl=wn.y<.5?smoothstep(.20,.03,dep):0.; alb=mix(alb,vec3(.30,.33,.31),wl*.35); // fascia minerale al pelo dell'acqua
        li*=1.-.45*exp(-edge*9.)*step(.5,wn.y); // angoli in ombra sul fondo
        vec3 col=alb*li*exp(-vec3(.74,.085,.135)*(t+dep));
        vec3 fog=vec3(.012,.20,.165)*(amb+sunC*.05*sv)+uPoolGlow*vec3(.02,.20,.18); col+=fog*(1.-exp(-t*.42));
        // riflesso del sole
        float sv2=sunVis(vP); vec3 H=reflect(-V,N); float sp=pow(max(dot(H,uSunDir),0.),900.)*15.;
        // menisco: il filo d'acqua che sale contro il bordo e prende luce
        float me=min(min(vP.x-P.x,P.y-vP.x),min(vP.z-P.z,P.w-vP.z)); float mn=smoothstep(.022,.004,me); col=mix(col,col*.55+amb*.22+uSunCol*.035*sunVis(vP),mn*.8);
        gl_FragColor=vec4(mix(col,refl,F)+uSunCol*sp*sv2*F*6.,1.);
      }`}});p.rotation.x=-Math.PI/2,p.position.y=Hs,Object.assign(p.material.uniforms,ct,{uRip:{value:m},uTile:{value:e.tile.map}});let y=[],w=p.onBeforeRender;p.farOff=A=>A.traverse(T=>T.userData.lontano&&y.push(T)),p.onBeforeRender=function(...A){if(p.userData.salta)return;let T=y.filter(x=>x.visible);T.forEach(x=>x.visible=!1),w.apply(this,A),T.forEach(x=>x.visible=!0)};let M=0;return{mesh:p,setSize:(A,T)=>p.getRenderTarget().setSize(A,T),ripple(A,T,x=1){m[M=(M+1)%12].set(A,T,ct.uTime.value,x)},update(){let A=i.autoClear;i.autoClear=!0,i.setRenderTarget(c),i.render(f,h),i.setRenderTarget(u),i.clear(),i.render(d,h),i.setRenderTarget(null),i.autoClear=A}}}var Gs=(i,e,t)=>new L(i,e,t),{PI:Bi,sin:Sr,cos:yc}=Math,Vt=Sn,zt=qt,dh=4211,oi=(i=0,e=1)=>(dh=dh*16807%2147483647,i+(e-i)*dh/2147483647),tr=(i,e,t)=>{let n=Sr(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Mc=i=>i*i*(3-2*i),ai=(i,e,t)=>i+(e-i)*t;function sa(i,e,t){let n=Math.floor(i),r=Math.floor(e),s=Math.floor(t),o=Mc(i-n),a=Mc(e-r),l=Mc(t-s),c=(u,h,f)=>tr(n+u,r+h,s+f);return ai(ai(ai(c(0,0,0),c(1,0,0),o),ai(c(0,1,0),c(1,1,0),o),a),ai(ai(c(0,0,1),c(1,0,1),o),ai(c(0,1,1),c(1,1,1),o),a),l)}var mh=(i,e,t,n=4)=>{let r=0,s=.5;for(let o=0;o<n;o++)r+=s*sa(i,e,t),i=i*2.03+7,e=e*2.03+3,t=t*2.03+5,s*=.5;return r};function ph(i,e,t,n,r){i*=t,e*=n;let s=Math.floor(i),o=Math.floor(e),a=9,l=0,c=0,u=0,h=0;for(let f=-1;f<2;f++)for(let d=-1;d<2;d++){let g=s+d,v=o+f,m=g+.1+.8*tr(g,v,r)-i,p=v+.1+.8*tr(g,v,r+3.3)-e,y=m*m+p*p;y<a&&(a=y,l=g,c=v,u=-m,h=-p)}return tr(l,c,r+7)-.5+(tr(l,c,r+11)-.5)*u*1.5+(tr(l,c,r+13)-.62)*h*1.7}function $d(i,e=44,t=30,n=13){let r=new $n(1,e,t),s=r.attributes.position,o=Array.from({length:n},(l,c)=>{let u=1-2*(c+.5)/n+(tr(c,i,1)-.5)*.3,h=c*2.4+tr(c,i,2)*1.2,f=Math.sqrt(Math.max(0,1-u*u));return[Gs(f*yc(h),u,f*Sr(h)).normalize(),.62+.34*tr(c,i,3)]}),a=[];for(let l=0;l<s.count;l++){let c=Gs(s.getX(l),s.getY(l),s.getZ(l)).normalize(),u=Math.exp(-20*1.06);for(let[d,g]of o){let v=c.dot(d);v>.15&&(u+=Math.exp(-20*Math.min(2,g/v)))}let h=-Math.log(u)/20+(mh(c.x*3+i,c.y*3,c.z*3,4)-.5)*.1;s.setXYZ(l,c.x*h,c.y*h,c.z*h);let f=.38+.72*Mr(-.75,.35,c.y);a.push(f,f,f)}r.computeVertexNormals();{let l=s,c={},u=r.attributes.normal;for(let h=0;h<l.count;h++){let f=l.getX(h).toFixed(4)+l.getY(h).toFixed(4)+l.getZ(h).toFixed(4);(c[f]||=[]).push(h)}for(let h in c)if(c[h].length>1){let f=Gs(0,0,0);c[h].forEach(d=>f.add(Gs(u.getX(d),u.getY(d),u.getZ(d)))),f.normalize(),c[h].forEach(d=>u.setXYZ(d,f.x,f.y,f.z))}}return r.setAttribute("color",new tt(a,3)),r.deleteAttribute("uv"),r}var Mr=(i,e,t)=>Mc(Math.min(1,Math.max(0,(t-i)/(e-i)))),yr={z:zt.z,w:2.3,x:-14.6,y:2.98};function Zd(i){let e=new pi,t=new Vs;e.name="grotta";for(let V of gc)V.m==="ardesia"&&t.box("ardesia",(V.min[0]+V.max[0])/2,(V.min[1]+V.max[1])/2,(V.min[2]+V.max[2])/2,V.max[0]-V.min[0],V.max[1]-V.min[1],V.max[2]-V.min[2]);let n=(V,G,q,Q,pe,xe)=>{let Z=new Ki([[V,-q],[V,-Q],[G,-Q],[G,-q]].map(N=>new he(...N))),_=new Pr;return _.absarc(zt.x,-zt.z,pe,0,2*Bi,!0),Z.holes.push(_),new fr(Z,{depth:xe,bevelEnabled:!1,curveSegments:48}).rotateX(-Bi/2)};t.add(n(Vt.x0-.4,-7.4,Vt.z0-.4,Vt.z1+.4,zt.r+.1,.3),"bagnato",[0,-.3,0]);let r=ri,s=-14.95,o=-8.3,a=Vt.z0+.4,l=Vt.z1-.4,c=(s+o)/2,u=(a+l)/2;t.add(n(Vt.x0-.4,Vt.x1,Vt.z0-.4,Vt.z1+.4,r.r,.22),"volta",[0,3.83,0]),t.add(n(s,o,a,l,r.r,.12),"volta",[0,Vt.h,0]);let h=(V,G,q,Q,pe,xe=72)=>t.add(new Ci(G.map(Z=>new he(...Z)),xe),V,[q,Q,pe]);for(let V of[a+.05,l-.05])t.box("blu",c,Vt.h-.004,V,o-s-.06,.012,.03);for(let V of[s+.05,o-.05])t.box("blu",V,Vt.h-.004,u,.03,.012,l-a-.06);for(let V of[Vt.z0+.03,Vt.z1-.03])t.box("blu",-12,3.76,V,8.2,.03,.03);t.box("blu",Vt.x1-.03,3.76,u,.03,.03,Vt.z1-Vt.z0-.1),h("bordo",[[r.r+.09,-.012],[r.r-.015,-.012],[r.r-.015,r.y1-Vt.h+.1]].reverse(),zt.x,Vt.h,zt.z,96),t.add(new vi(r.r-.04,.045,10,96).rotateX(Bi/2),"bronze",[zt.x,r.y1,zt.z]),t.add(new vi(r.r*.5,.022,8,72).rotateX(Bi/2),"bronze",[zt.x,r.y1,zt.z]);for(let V=0;V<4;V++){let G=V*Bi/2+Bi/4,q=r.r*.75;t.box("bronze",zt.x+yc(G)*q,r.y1,zt.z+Sr(G)*q,r.r*.5,.07,.038,[0,-G,0])}t.add(new hr(r.r-.04,r.r-.04,.014,72),"glass",[zt.x,r.y1+.01,zt.z]),h("bordo",[[2.54,0],[2.54,.07],[2.62,.08],[2.64,.11],[2.62,.15],[2.58,.165],[2.13,.165],[2.09,.15],[zt.r,.12],[zt.r,-.5]],zt.x,0,zt.z,96),t.add(new vi(2.575,.014,8,110).rotateX(Bi/2),"blu",[zt.x,.055,zt.z]);let f=[],d=(V,G,q,Q,pe,xe=[0,0,0])=>f.push(V.applyMatrix4(new Je().compose(Gs(G,q,Q),new En().setFromEuler(new Nn(...xe)),Gs(...pe))));{let q=Vt.z0,Q=Vt.z1,pe=331,xe=new Float32Array(pe*151),Z=[],_=[],N=[],z=(Ee,Re)=>[ai(q,Q,Ee/330),ai(-.05,Vt.h+.32,Re/150)];for(let Ee=0;Ee<=150;Ee++)for(let Re=0;Re<=330;Re++){let[ee,de]=z(Re,Ee),se=Math.abs(ee-yr.z),ye=1-Mr(1.15,1.75,se+.5*(sa(ee*2,3,1)-.5)),_e=ee+.22*(sa(ee*1.7,de*1.7,2)-.5),Ze=de+.2*(sa(ee*1.9,de*1.9,8)-.5)+ee*.1,Oe=ye*Mr(2.6,2.7,de)*(1-Mr(2.96,3.06,de)),rt=ye*(1-Mr(2.45,2.66,de)),pt=mh(ee*.7,de*.8,4),mt=ph(_e,Ze,.85,1.25,1)*.62+ph(_e,Ze,2.1,3.1,20)*.24+ph(_e,Ze,5.2,8.4,40)*.085+(mh(ee*9,de*9,3,3)-.5)*.06,k=Vt.x0+.95+pt*.7+Mr(1.6,4.2,se)*.5+mt*(1-Oe*.9);k=ai(k,yr.x+.02-.03*sa(ee*6,1,1)+mt*.06,Oe),k=ai(k,Math.min(k,-15.12+mt*.5),rt),k=ai(k,Math.min(k,-15.1),Mr(3.25,3.42,de)),xe[Ee*pe+Re]=k}let W=(Ee,Re)=>{let ee=new Float32Array(Ee.length),de=new Float32Array(Ee.length);for(let se=0;se<=150;se++)for(let ye=0;ye<=330;ye++){let _e=0,Ze=0;for(let Oe=-Re;Oe<=Re;Oe++){let rt=ye+Oe;rt>=0&&rt<=330&&(_e+=Ee[se*pe+rt],Ze++)}ee[se*pe+ye]=_e/Ze}for(let se=0;se<=150;se++)for(let ye=0;ye<=330;ye++){let _e=0,Ze=0;for(let Oe=-Re;Oe<=Re;Oe++){let rt=se+Oe;rt>=0&&rt<=150&&(_e+=ee[rt*pe+ye],Ze++)}de[se*pe+ye]=_e/Ze}return de},oe=W(xe,3),ue=W(xe,14);for(let Ee=0;Ee<=150;Ee++)for(let Re=0;Re<=330;Re++){let[ee,de]=z(Re,Ee),se=Ee*pe+Re,ye=xe[se],_e=Math.min(1.3,Math.max(.22,.92+(ye-oe[se])*7+(ye-ue[se])*1.9))*(.62+.38*Mr(-.05,.7,de));Z.push(ye,de,ee),_.push(_e,_e,_e),Re<330&&Ee<150&&N.push(se,se+pe,se+1,se+1,se+pe,se+pe+1)}let ae=new Ft;ae.setAttribute("position",new tt(Z,3)),ae.setAttribute("color",new tt(_,3)),ae.setIndex(N),ae.computeVertexNormals(),f.push(ae)}[[-14.95,-3.45,.66,.56],[-14.3,-3.95,.42,.33],[-15.2,-4.6,.78,.85],[-15,.75,.64,.54],[-14.35,1.2,.4,.3],[-15.3,1.9,.82,.8],[-13.6,-4.25,.22,.16],[-13.7,1.45,.22,.17],[-15.3,-5.7,.6,.5],[-15.4,3.1,.6,.46],[-14.6,-4.95,.3,.22],[-14.65,2.55,.34,.24]].forEach(([V,G,q,Q],pe)=>d($d(pe*3.7+1),V,Q*.42,G,[q,Q,q*.95],[.12*Sr(pe),pe*1.9,.1*yc(pe*2)]));for(let V=0;V<74;V++){let G=V%2,q=G?oi(.35,3.3):oi(-6,-3.1),Q=oi(.03,.13),pe=-14.35+oi(-.5,.55)+Q;Math.hypot(pe-zt.x,q-zt.z)<2.72||d($d(V*1.3+40,14,10,9),pe,Q*.32,q,[Q*1.2,Q*.7,Q],[0,oi(0,6),0])}for(let[V,G]of[[Vt.z0,1],[Vt.z1,-1]]){for(let q=-14.1;q<-8.2;q+=1.45)t.box("blu",q,1.75,V+G*.075,.016,2.8,.012),t.box("bordo",q,1.75,V+G*.034,.11,2.9,.068);t.box("bordo",-12,.06,V+G*.02,8.2,.12,.04)}for(let[V,G]of[[Vt.z0+.42,1],[Vt.z1-.42,-1]]){t.rbox("bordo",-11.2,.42,V,3.2,.1,.62,.025);for(let q of[-12.5,-9.9])t.rbox("bordo",q,.19,V,.3,.38,.5,.02);t.box("blu",-11.2,.362,V+G*.2,2.9,.012,.014);for(let q=0;q<3;q++)t.cyl("towel",-10.4+q*.17,.55,V,.076,.076,.42,[Bi/2,0,0],22);t.cyl("towel",-10.315,.685,V,.076,.076,.42,[Bi/2,0,0],22);for(let q=0;q<3;q++)t.rbox("towel",-11.9,.5+q*.062,V,.52,.058,.38,.024)}for(let[V,G]of[[.62,.2],[.78,.13],[-.95,.22],[-1.1,.14],[1.75,.16]]){let q=zt.x+yc(V)*2.36,Q=zt.z+Sr(V)*2.36;t.cyl("cera",q,.165+G*.36,Q,.058,.055,G*.72,0,24),t.cyl("candela",q,.165+G*.74,Q,.047,.047,.014,0,20),t.add(new $n(1,10,8),"candela",[q,.165+G*.74+.03,Q],0,[.008,.024,.008])}for(let[V,G,q]of ta)V<=-7.4&&fh(t,V,G,q,V*3+G);t.build(e,i,!1);{let V=new yt(ks(f.map(G=>{let q=new Ft;for(let xe of["position","normal","color"])q.setAttribute(xe,G.attributes[xe]);let Q=G.attributes.position.count,pe=G.index;return q.setAttribute("uv",new an(new Float32Array(Q*2),2)),q.setIndex(pe?Array.from(pe.array):Array.from({length:Q},(xe,Z)=>Z)),q})),i.roccia);V.name="roccia",V.castShadow=V.receiveShadow=!0,e.add(V)}let g=[[-15,.75,-3.3,.95],[-15.2,1.2,-4.55,1.15],[-14.25,.42,-4.05,.7],[-15.1,.72,.85,.95],[-15.2,1.15,2,1.15],[-14.4,.38,1.35,.65],[-15.2,3.02,-3.2,.7],[-15.2,3.02,.5,.7]],v=new Ai(hh(),i.leaf,g.length),m=new Qt;g.forEach(([V,G,q,Q],pe)=>{m.position.set(V,G,q),m.rotation.y=oi(0,6.28),m.scale.setScalar(Q),m.updateMatrix(),v.setMatrixAt(pe,m.matrix),v.setColorAt(pe,new Ye().setRGB(1.1,.62,1.3).multiplyScalar(oi(.7,1.05)))}),v.receiveShadow=!0,v.computeBoundingSphere(),e.add(v);let p={uTime:ct.uTime,uPx:{value:800}},y=new Ai(_c(1500,.085),i.leafOut,2);[[-21,-.1,-4.6,1.65],[-20.4,-.1,2.4,1.5]].forEach(([V,G,q,Q],pe)=>{m.position.set(V,G,q),m.rotation.y=pe*2,m.scale.setScalar(Q),m.updateMatrix(),y.setMatrixAt(pe,m.matrix)}),y.computeBoundingSphere(),e.add(y);let w=[],M=[],A=[],T=[],x=60,S=60;for(let V=0;V<3;V++){let G=w.length/3;for(let q=0;q<=S;q++)for(let Q=0;Q<=x;Q++){let pe=q/S,xe=Math.sqrt(pe),Z=yr.z+(Q/x-.5)*yr.w*(1-.05*xe+V*.015),_=.05*Sr(Q*.33+V*2.1)+.025*Sr(Q*.81+V),N=.22*(1-Math.min(1,pe*14));if(w.push(yr.x+.03+(.3+V*.05)*xe+_*xe-N,yr.y+.075+.012*Sr(Q*.27+V)+V*.004-(yr.y-zt.y+.03)*Math.max(0,pe-.015),Z),M.push(Q/x,pe),A.push(V),Q<x&&q<S){let z=G+q*(x+1)+Q;T.push(z,z+1,z+x+1,z+1,z+x+2,z+x+1)}}}let I=new Ft;I.setAttribute("position",new tt(w,3)),I.setAttribute("uv",new tt(M,2)),I.setAttribute("l",new tt(A,1)),I.setIndex(T);let C=new yt(I,new Mt({uniforms:ct,transparent:!0,depthWrite:!1,side:$t,vertexShader:"attribute float l;uniform float uTime;varying vec2 v;varying float k;varying vec3 wp;void main(){v=uv;k=l;vec3 p=position;p.x+=uv.y*.03*sin(uTime*2.3+uv.x*17.+l*2.);wp=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;varying float k;varying vec3 wp;uniform float uTime;uniform vec3 uSunCol;${_r}
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){
      float f=sqrt(v.y+.004), y=f*3.2-uTime*2.15, x=v.x*2.3+k*3.7;
      float a=n(vec2(x*7.,y*.8)), b=n(vec2(x*24.+a*1.4,y*1.7+k*5.)), c=n(vec2(x*62.,y*4.2)), d=n(vec2(x*3.1,y*.35+9.));
      float s=a*.34+b*.36+c*.2+d*.16;
      float body=smoothstep(.34+.12*v.y,.78,s+(.17-.17*v.y));
      float gap=smoothstep(.30,.52,n(vec2(v.x*9.+k*4.1,.7+uTime*.10))+.42-.34*v.y-.20*smoothstep(.0,.05,v.y)*n(vec2(v.x*31.+k*9.,3.))), lipe=smoothstep(.0,.030+.05*n(vec2(v.x*13.+k*2.,5.)),v.y);
      float e=min(v.x,1.-v.x); float edge=smoothstep(0.,.05+.07*v.y,e-(.03*b+.15*n(vec2(step(.5,v.x)*9.+k*4.,v.y*2.6-uTime*.25)))*v.y); 
      float hi=pow(smoothstep(.5,.86,s),2.);
      float splash=smoothstep(.86,1.,v.y);
      vec3 col=mix(vec3(.05,.30,.62),vec3(.30,.78,1.15),body)+hi*vec3(.75,1.05,1.25);
      col*=.75+.7*smoothstep(.55,1.,v.y)+.55*smoothstep(.12,0.,v.y); col+=splash*vec3(.35,.55,.65)*b; float sv=sunVis(wp); col+=uSunCol*sv*vec3(.72,.92,1.)*(.004+.017*body+.035*hi);
      float al=(.20+.62*body+hi*.4)*edge*lipe*mix(.10,1.,gap); gl_FragColor=vec4(col,clamp(al*(k<.5?1.:.62),0.,.95));
    }`}));C.renderOrder=4,e.add(C);let D=420,F=[],O=[];for(let V=0;V<D;V++)F.push(-14.22,zt.y,yr.z+oi(-1.1,1.1)),O.push(oi(),oi(),oi(),oi());let P=new Ft;P.setAttribute("position",new tt(F,3)),P.setAttribute("r",new tt(O,4));let X=new bo(P,new Mt({uniforms:p,transparent:!0,depthWrite:!1,blending:Dr,vertexShader:"attribute vec4 r;uniform float uTime,uPx;varying float a;void main(){float t=fract(uTime*(1.1+r.x*.7)+r.y)*.62;vec3 p=position;float sp=.5+1.6*r.w;p.x+=(r.z-.25)*1.3*t;p.z+=(r.x-.5)*1.1*t;p.y+=(1.+sp*.75)*t-4.6*t*t;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=max(1.,uPx*(.008+.012*r.z)/-q.z);a=smoothstep(.62,.2,t)*step(-.02,p.y);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.45,.85,1.1)*a*smoothstep(.5,.1,d),1.);}"}));X.renderOrder=5,X.frustumCulled=!1,e.add(X);let $=new ln({colorWrite:!1,depthWrite:!1,side:$t}),Y=new yt(n(Vt.x0-.3,-7.05,Vt.z0-.3,Vt.z1+.3,r.r,.02),$);return Y.position.y=4.2,Y.castShadow=!0,e.add(Y),e.userData.ptU=p,e}function Jd(i){let e=Array.from({length:12},()=>new Ut(0,0,-99,0)),t=new Xr(new Ro(zt.r+.01,80),{textureWidth:512,textureHeight:512,clipBias:.001,multisample:0,shader:{name:"Idro",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vR;varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;vR=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`
    uniform sampler2D tDiffuse,uWave,uCaustic,uTile;uniform vec4 uRip[12];uniform float uTime,uLive;uniform vec3 uSunCol;${_r}varying vec4 vR;varying vec3 vP;${qr}
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float bub(vec2 p){vec2 i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y),c=i+o;vec2 q=o+vec2(h(c),h(c+7.3))-f;d=min(d,abs(length(q)-.18-.3*h(c+3.1)));}return smoothstep(.13,.0,d);}
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    void main(){
      vec2 p=vP.xz-vec2(${zt.x.toFixed(3)},${zt.z.toFixed(3)});float r=length(p);
      vec3 V=normalize(cameraPosition-vP);
      float imp=exp(-pow(abs(vP.x+14.22)*1.9,1.5))*smoothstep(1.5,.9,abs(p.y)); float wash=exp(-abs(vP.x+14.22)*.75)*smoothstep(1.9,.6,abs(p.y));
      float jet=0.;for(int i=0;i<6;i++){float a=float(i)*1.0472+.3;vec2 c=vec2(cos(a),sin(a))*1.38;jet+=exp(-dot(p-c,p-c)*5.5);} jet+=.75*exp(-r*r*1.6);
      float boil=clamp(jet*.62+wash*.9,0.,1.3);
      vec2 sl=vec2(0.);float web=0.,nz=0.,bb=0.;
      for(int k=0;k<2;k++){float fr=fract(uTime*.22+float(k)*.5),w=1.-abs(2.*fr-1.);vec2 q=rot((fr-.5)*1.7/(.45+r))*p*(1.-.10*fr)+float(k)*3.7;
        sl+=w*(texture2D(uWave,q/1.7).xy*1.25+texture2D(uWave,q.yx/.85+uTime*.05).yx*.95*(.2+boil));
        web+=w*texture2D(uCaustic,q/1.15).r*.5; nz+=w*(n(q*2.6)*.46+n(q*7.)*.26+n(q*19.)*.17+n(q*41.)*.11); bb+=w*(bub(q*15.)*.6+bub(q*27.+4.)*.6); }
      float ripCrest=0.;
      for(int i=0;i<12;i++){
        vec4 rp=uRip[i]; float rt=uTime-rp.z; if(rt<0.||rt>3.8) continue;
        vec2 rd=vP.xz-rp.xy; float rl=length(rd)+1e-4, rf=rl-rt*.64;
        float env=exp(-rf*rf*24.)*exp(-rt*1.08)*smoothstep(0.,.06,rt)*rp.w;
        float wv=sin(rf*33.)*env;
        sl-=(rd/rl)*wv*.68;
        ripCrest+=wv;
      }
      vec3 N=normalize(vec3(-sl.x*.95,1.,-sl.y*.95)); float nv=max(dot(N,V),.03),F=.02+.98*pow(1.-nv,5.);
      vec3 amb=volE(vP+vec3(0.,.15,0.),vec3(0.,1.,0.));
      vec3 vn=(viewMatrix*vec4(N,0.)).xyz-(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec3 refl=texture2D(tDiffuse,clamp(vR.xy/vR.w+vec2(vn.x,vn.y*1.5)*.16,.002,.998)).rgb; refl=mix(amb*.8,refl,uLive);
      // fondo: seduta a gradino, poi fossa centrale
      vec3 D=refract(-V,normalize(vec3(N.x*1.15,N.y,N.z*1.15)),.752); float t=.5/max(-D.y,.05);vec2 q=p+D.xz*t;float rr=length(q),dep=.5;
      if(rr<1.5){t=1.05/max(-D.y,.05);q=p+D.xz*t;rr=length(q);dep=1.05;if(rr>1.5){dep=.78;t*=.8;}}
      vec3 alb=textureLod(uTile,q/1.25,.9+dep*.8).rgb; alb=mix(vec3(.21,.44,.42),alb,.62)*vec3(.55,.92,1.12);
      float led=exp(-abs(rr-1.5)*3.)*1.3+exp(-max(2.08-rr,0.)*2.2)*1.1; for(int i=0;i<6;i++){float a=float(i)*1.0472+.8;vec2 c=vec2(cos(a),sin(a))*1.05;led+=.7*exp(-dot(q-c,q-c)*9.);}
      float ca=pow(texture2D(uCaustic,(q+sl*.12)/2.1).r,1.7)*.62+pow(texture2D(uCaustic,(q.yx+sl*.1)/3.1+.3).r,1.7)*.45;
      vec3 li=vec3(.05,.60,1.10)*(.10+led)*(.38+.55*ca);
      float sv=sunVis(vP); li+=uSunCol*sv*vec3(.7,.95,1.)*.06*(.3+ca)+amb*.35;
      vec3 col=alb*li*exp(-vec3(1.1,.16,.07)*(t+dep*.5))*1.08+vec3(.006,.11,.26)*(1.-exp(-t*.9))*(1.+.5*led);
      col=mix(col,refl,F*(1.-.4*min(boil,1.)));
      // schiuma e bolle
      float fm=smoothstep(.50,1.10,nz*.74+web*.12+boil*.44-.20)*(.06+.66*boil)+imp*(.35+.65*nz)+bb*smoothstep(.40,1.0,boil+nz*.4-.15)*.5;
      vec3 fc=amb*.55+uSunCol*sv*.045+vec3(.16,.46,.70)*(.65+.35*led); col=mix(col,fc,clamp(fm,0.,.93));
      col+=vec3(.22,.64,.96)*max(ripCrest,0.)*.22+amb*ripCrest*.07;
      vec3 H=reflect(-V,N); col+=vec3(.35,.8,1.1)*pow(max(H.y,0.),60.)*.35*(1.-clamp(fm,0.,1.));
      gl_FragColor=vec4(col,1.);
    }`}});t.rotation.x=-Bi/2,t.position.set(zt.x,zt.y,zt.z);let n={value:0};Object.assign(t.material.uniforms,ct,{uRip:{value:e},uTile:{value:i.tile.map},uLive:n});let r=t.onBeforeRender,s=[],o=0;return t.onBeforeRender=function(...a){if(!n.value||t.userData.salta)return;let l=s.filter(c=>c.visible);l.forEach(c=>c.visible=!1),r.apply(this,a),l.forEach(c=>c.visible=!0)},{mesh:t,ripple(a,l,c=1){e[o=(o+1)%12].set(a,l,ct.uTime.value,c)},set live(a){n.value=a?1:0},get live(){return n.value},set hide(a){s=a},setSize:(a,l)=>t.getRenderTarget().setSize(a,l)}}var cn=(i,e=document)=>e.querySelector(i),gh=(i,e=document)=>[...e.querySelectorAll(i)],Ws=matchMedia("(prefers-reduced-motion: reduce)"),vn=Or.clamp,Sc=i=>i*i*i*(i*(i*6-15)+10),Yr=()=>new Promise(i=>setTimeout(i,0)),xh=i=>{cn("#load-text").textContent=i};history.scrollRestoration="manual";async function z1(){let i=cn("#scena"),e=matchMedia("(max-width: 820px), (pointer: coarse)").matches,t=new ac({canvas:i,antialias:!1,powerPreference:"high-performance"});t.debug.checkShaderErrors=new URLSearchParams(location.search).has("debug"),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=cu,t.info.autoReset=!1;let n=new Tn,r=new Bn(50,1,.08,260);xh("Preparo pietra, rovere, acqua e giardino"),await Yr();let s={},o=Oi.dim[0]*Oi.dim[1]*Oi.dim[2],a=Ss.toHalfFloat,l=Ss.fromHalfFloat,c=async B=>{if(location.protocol!=="file:"){let De=await fetch(`./data/${B}.luce`);if(!De.ok)throw new Error("Luce non trovata: "+B);return De.body}let fe=window.__SPA_LUCE||={};fe[B]||await new Promise((De,nt)=>{let We=document.createElement("script");We.src=`./data/${B}.luce.js`,We.onload=De,We.onerror=()=>nt(new Error("Luce non trovata: "+B)),document.head.append(We)});let ge=Uint8Array.from(atob(fe[B]),De=>De.charCodeAt(0));return delete fe[B],new Blob([ge]).stream()},u=B=>s[B]||=(async()=>{let fe=await new Response((await c(B)).pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ge=new Uint16Array(fe,0,o*3),De=new Int8Array(fe,o*6),nt=[],We=0;for(let wt=0;wt<3;wt++){let gt=new Uint16Array(o*4),Ot=wt*o;for(let wn=0;wn<o;wn++){let ui=l(ge[Ot+wn]),rr=ui/127;We+=ui,gt[wn*4]=ge[Ot+wn];for(let Qn=0;Qn<3;Qn++)gt[wn*4+1+Qn]=a(De[(wt*3+Qn)*o+wn]*rr);wn%6e4===59999&&await Yr()}let Bt=new _s(gt,...Oi.dim);Bt.format=Kn,Bt.type=kt,Bt.minFilter=Bt.magFilter=nn,Bt.unpackAlignment=1,Bt.needsUpdate=!0,nt.push(Bt)}return s[B]={tex:nt,mean:We/o/3}})();await u("morning");let h=Ld(t,e?512:1024),f=Dd(h);await Yr();let d=qd(f);n.add(d),await Yr();let g=Yd(t,h);n.add(g.mesh),g.mesh.farOff(d);let v=Zd(f),m=Jd(h);v.userData.lontano=!0,m.mesh.userData.lontano=!0,n.add(v,m.mesh),g.mesh.farOff(v),g.mesh.farOff(m.mesh);let p=Wd(d,v);{let B=new ln({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});for(let fe of[d,v])for(let ge of[...fe.children])if(!ge.isInstancedMesh&&ge.material.isMeshStandardMaterial&&!ge.material.transparent&&ge.material.side===Ii){let De=new yt(ge.geometry,B);De.renderOrder=-5,De.layers.set(1),ge.add(De)}r.layers.enable(1)}await Yr(),p(null),await Ud(t,[d,v],f,e?1024:2048,Yr);let y=new yt(new $n(200,32,20),new Mt({side:An,depthWrite:!1,uniforms:ct,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 uSkyTop,uSkyHor,uSunCol,uSunDir;uniform float uTime;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(uSkyHor,uSkyTop,pow(y,.5));vec2 p=v.xz/(y+.18)*1.3+uTime*.004;float q=0.,a=.5;for(int i=0;i<5;i++){q+=a*n(p);p=p*2.1+3.;a*=.5;}float q1=0.;a=.5;p=v.xz/(y+.18)*1.3+uTime*.004+uSunDir.xz*.22;for(int i=0;i<4;i++){q1+=a*n(p);p=p*2.1+3.;a*=.5;}float li=clamp(.62+(q-q1)*3.2,.15,1.2);q=smoothstep(.47,.74,q)*smoothstep(.02,.25,y);float Y=dot(c,vec3(.21,.72,.07));c=max(mix(vec3(Y),c,mix(1.12,1.45,smoothstep(.8,1.6,uSkyTop.b))),0.)*.86;c=mix(c,mix(uSkyTop*.75+uSkyHor*.25,uSkyHor*1.25+uSunCol*.045,li),q*.8);float s=max(dot(v,uSunDir),0.);c+=uSunCol*(pow(s,1800.)*8.+pow(s,24.)*.03);
    float st=step(.9975,h(floor(v.xz/(y+.3)*170.)))*step(uSkyTop.b,.3);c+=st*.5*y;gl_FragColor=vec4(c,1.);}`}));n.add(y);let w=new Bo(16777215,1),M=w.shadow.camera;w.castShadow=!0,w.shadow.mapSize.setScalar(e?2048:4096),M.near=1,M.far=95;function A(){let B=new Je().lookAt(w.position,w.target.position,w.up),fe=new L().setFromMatrixColumn(B,0),ge=new L().setFromMatrixColumn(B,1),De=[],nt=[];for(let We of[-17.4,23.3])for(let wt of[-.2,5.5])for(let gt of[-14.6,23.2]){let Ot=new L(We,wt,gt).sub(w.target.position);De.push(Ot.dot(fe)),nt.push(Ot.dot(ge))}M.left=Math.min(...De)-.3,M.right=Math.max(...De)+.3,M.bottom=Math.min(...nt)-.3,M.top=Math.max(...nt)+.3,M.updateProjectionMatrix(),ct.uShS.value.set(1/(M.right-M.left),1/(M.top-M.bottom),M.far-M.near)}w.target.position.set(7,0,4),w.shadow.normalBias=.022,w.shadow.bias=-22e-5,n.add(w,w.target),await Promise.all([document.fonts.load("200px Marcellus"),document.fonts.load("16px Figtree")]).catch(()=>{});let T=document.createElement("canvas");T.width=2048,T.height=420;let x=T.getContext("2d");x.fillStyle="#fff",x.textAlign="center",x.letterSpacing="34px",x.font="400px Marcellus, Georgia, serif";{let B=x.measureText("\xC6THERA").width;x.setTransform(1980/B,0,0,1,1024,0),x.fillText("\xC6THERA",0,366)}let S=new Eo(T);S.anisotropy=8;let I=new yt(new pn(5.9,1.21),new ln({map:S,transparent:!0,side:$t,depthWrite:!1}));I.position.set(1.45,.5,0),n.add(I);let C=new Ns(t),D=new kr(e?128:256,{type:kt,generateMipmaps:!0,minFilter:Rn}),F=new gr(.1,220,D);F.position.set(1.4,1.7,0),n.add(F);let O={exposure:1,light:"morning",from:null,to:"morning",k:1},P=null,X=0,$=(B,fe,ge)=>B.map((De,nt)=>De+(fe[nt]-De)*ge);function Y(B,fe,ge){let De=ih[B],nt=ih[fe],We=s[B],wt=s[fe],gt=ge>=1||B===fe;["uVolR","uVolG","uVolB"].forEach((rr,Qn)=>{ct[rr].value=(gt?wt:We).tex[Qn],ct[rr+"2"].value=wt.tex[Qn]}),ct.uVK.value=gt?0:ge,ct.uMean.value=We.mean+(wt.mean-We.mean)*ge,ct.uSunDir.value.set(...$(De.dir,nt.dir,ge)).normalize();let Ot=$(De.sun,nt.sun,ge);ct.uSunCol.value.setRGB(...Ot),w.color.setRGB(...Ot),w.position.copy(w.target.position).addScaledVector(ct.uSunDir.value,46),A(),ct.uSkyTop.value.setRGB(...$(De.skyTop,nt.skyTop,ge)),ct.uSkyHor.value.setRGB(...$(De.skyHor,nt.skyHor,ge)),ct.uGround.value.setRGB(...$(De.ground,nt.ground,ge));let Bt=De.lamps+(nt.lamps-De.lamps)*ge,wn=De.pool+(nt.pool-De.pool)*ge,ui=.55+.45*Bt;f.lamp.color.setRGB(1,.66,.36).multiplyScalar(.6+Bt*5),f.cove.color.setRGB(1,.68,.35).multiplyScalar(.8+ui*1.5),f.shade.color.setRGB(1,.79,.5).multiplyScalar(1.15+ui*2.2),ct.uPoolGlow.value.setRGB(.1,.85,.72).multiplyScalar(wn*.9),ct.uLamps.value=Bt,O.exposure=De.exposure+(nt.exposure-De.exposure)*ge,I.material.color.setRGB(1,.93,.82).multiplyScalar(1.9-1*Bt),t.shadowMap.needsUpdate=!0}let V=[[1.4,1.7,0],[11.9,1.6,3],[18.6,1.6,8],[-10.6,1.7,-1.2]],G=new Map,q=0,Q=B=>B<1.7||B>4.55?0:B<2.3?3:B<2.75?0:B<3.55?1:2;function pe(B){q=B;let fe=B+O.to;O.k<1||(G.has(fe)||(xe(),G.set(fe,P)),P=G.get(fe),n.environment=P.texture)}function xe(){F.position.set(...V[q]),p(null);let B=I.visible,fe=m.live,ge=[...d.children,v].filter(nt=>!nt.visible);ge.forEach(nt=>nt.visible=!0),m.live=!1,I.visible=g.mesh.visible=!1,n.environment=P?P.texture:null,F.update(t,n);let De=C.fromCubemap(D.texture);P&&![...G.values()].includes(P)&&P.dispose(),P=De,n.environment=P.texture,I.visible=B,g.mesh.visible=!0,m.live=fe,ge.forEach(nt=>nt.visible=!1)}let Z="morning";async function _(B){Z=B,gh("[data-luce]").forEach(fe=>fe.setAttribute("aria-pressed",fe.dataset.luce===B)),await u(B),!(Z!==B||B===O.to)&&(O.k<1&&Y(O.to,O.to,1),O.from=O.to,O.to=B,O.k=0,X=0,document.documentElement.dataset.luce=B)}let N=kt,z=new It(4,4,{type:N});z.depthTexture=new gi(4,4),z.depthTexture.type=Jn;let W=new It(4,4,{type:N,depthBuffer:!1}),oe=new It(4,4,{type:N,depthBuffer:!1}),ue={tC:{value:z.texture},tD:{value:z.depthTexture},tF:{value:W.texture},iP:{value:new Je},P:{value:new Je},cW:{value:new Je},res:{value:new he},exp:{value:1},uF:{value:0},uOut:{value:new L(1,1,1)},...ct},ae=[0,1].map(()=>new It(4,4,{type:N,depthBuffer:!1})),Ee=new It(4,4,{type:N,depthBuffer:!1}),Re="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ee=new Ui(new Mt({uniforms:ue,vertexShader:Re,fragmentShader:`
    varying vec2 v; uniform sampler2D tD,tC; uniform mat4 iP,P,cW; uniform vec2 res; uniform float uTime,uF; uniform vec3 uSunCol; ${_r} ${qr}
    vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}
    float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
    void main(){
      vec3 p=vp(v); vec2 e=1./res; vec3 a=vp(v+vec2(e.x,0.))-p,b=p-vp(v-vec2(e.x,0.)),c=vp(v+vec2(0.,e.y))-p,d=p-vp(v-vec2(0.,e.y));
      vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)); float j=ign(gl_FragCoord.xy+5.588238*mod(uF,64.)), ao=0.;
      float R=.85, sr=min(R*P[1][1]*.5/max(-p.z,.1),.24);
      if(-p.z<45.){ for(int i=0;i<8;i++){ float k=(float(i)+j)/8.,t=(float(i)*2.4+j*6.283); vec2 o=vec2(cos(t),sin(t))*sr*(.06+.94*k*k)*vec2(res.y/res.x,1.); vec3 q=vp(v+o)-p; float l=length(q); ao+=max(dot(q,N)/(l+1e-4)-.12,0.)*smoothstep(R*1.3,R*.25,l); } ao=clamp(1.-ao/8.*2.15,0.,1.); ao=mix(ao,ao*ao,.35); } else ao=1.;
      vec3 o=cW[3].xyz, w=(cW*vec4(p,1.)).xyz, dir=w-o; float L=min(length(dir),28.); dir=normalize(dir);
      float ph=.35+.65*pow(max(dot(dir,uSunDir),0.),3.); vec3 s=vec3(0.); const float K=11.; float dt=L/K;
      for(float i=0.;i<K;i++){
        vec3 q=o+dir*(i+j)*dt; if(q.x>22.8||q.z>22.6||q.y>5.1||q.y<0.) continue;
        float over=step(q.x,6.8)*smoothstep(3.6,2.6,abs(q.x-1.45))*smoothstep(9.4,8.,abs(q.z));
        float st=over*exp(-q.y*1.7)*smoothstep(.42,.8,ns(q*vec3(1.1,.9,1.1)+vec3(uTime*.05,-uTime*.16,0.)))*.03;
        // lieve vapore d'aromaterapia sopra il diffusore della cabina massaggi
        float d1=length((q-vec3(19.22,1.05,13.0))*vec3(3.2,1.4,3.2));
        float mist=exp(-d1*d1*1.8)*step(.65,q.y)*smoothstep(.38,.78,ns(q*vec3(3.5,2.2,3.5)+vec3(0.,-uTime*.28,uTime*.07)))*.024;
        st+=mist;
        // nebbia fine ai piedi della cascata e vapore sull'idromassaggio
        if(q.x<-7.9){ vec2 c=q.xz-vec2(-12.7,-1.4); float f1=exp(-pow(abs(q.x+14.1)*1.3,2.))*smoothstep(1.9,.8,abs(c.y))*exp(-q.y*.9), f2=smoothstep(2.4,1.2,length(c))*exp(-q.y*1.6); st+=(f1*.075+f2*.03)*smoothstep(.3,.8,ns(q*vec3(1.6,1.2,1.6)+vec3(uTime*.06,-uTime*.22,0.))); }
        float du=.0019*(.6+.8*ns(q*.7+uTime*.03))*(q.x>7.2&&q.z<14.?.3:q.x<-7.05?3.2:1.)+st;
        s+=(uSunCol*sunVis(q)*ph*(q.x>-7.&&q.x<6.8&&q.z<14.?.58:.45)+volE(q,vec3(0.))*(st*12.+.14))*du*dt;
      }
      // riflesso vero della stanza sui pavimenti: il raggio cerca nella scena gi\xE0 disegnata
      vec3 up=vec3(cW[0].y,cW[1].y,cW[2].y); bool court=w.x>7.2&&w.z<14.&&!(w.x>15.4&&w.z>2.6);
      if(abs(w.y)<.02&&dot(N,up)>.9&&-p.z<24.&&!court){
        vec3 V=normalize(p); float j2=ign(gl_FragCoord.yx+vec2(17.3,3.1)+5.588238*mod(uF,64.)), pd=min(length(max(abs(w.xz-vec2(1.45,4.5))-vec2(3.05,3.9),0.)),length(max(abs(w.xz-vec2(1.45,-4.8))-vec2(3.05,4.2),0.))), wet=w.x<-7.4?1.7:1.+1.3*smoothstep(.5,.15,pd);
        vec3 Rr=normalize(reflect(V,normalize(up+(vec3(j,j2,fract(j+j2*1.7))-.5)*.085/wet))); float t=.05,pt=0.; vec3 hit=vec3(0.); float ok=0.;
        for(int i=0;i<16;i++){ pt=t; t+=(.06+t*.3)*(.75+.5*j2); vec3 q=p+Rr*t; if(q.z>-.1) break; vec4 c4=P*vec4(q,1.); vec2 u=c4.xy/c4.w*.5+.5; if(u.x<0.||u.x>1.||u.y<0.||u.y>1.) break;
          float sz=vp(u).z; if(sz>q.z+.01){ if(sz-q.z<.25+(t-pt)*1.6){ float a0=pt,b0=t; for(int k=0;k<4;k++){ float m=(a0+b0)*.5; vec3 q2=p+Rr*m; vec4 c5=P*vec4(q2,1.); vec2 u2=c5.xy/c5.w*.5+.5; if(vp(u2).z>q2.z) b0=m; else a0=m; u=u2; }
            vec2 ed=smoothstep(vec2(0.),vec2(.08),u)*smoothstep(vec2(0.),vec2(.08),1.-u); hit=min(texture2D(tC,u).rgb,vec3(7.)); ok=ed.x*ed.y; } break; } }
        float F=.035+.965*pow(1.-max(dot(-V,up),0.),5.); s+=hit*ok*F*.85*wet*smoothstep(24.,14.,-p.z);
      }
      gl_FragColor=vec4(s,ao);
    }`})),de=new Ui(new Mt({uniforms:ue,vertexShader:Re,fragmentShader:`varying vec2 v;uniform sampler2D tC,tD,tF;uniform vec2 res;uniform vec3 uOut;uniform mat4 iP,cW;
    float lz(vec2 u){vec4 p=iP*vec4(0.,0.,texture2D(tD,u).r*2.-1.,1.);return -p.z/p.w;}
    void main(){float z=lz(v),W=0.;vec4 s=vec4(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 u=v+vec2(x,y)*1.35/res;float w=1./(1.+abs(lz(u)-z)*24./(1.+z*.25));s+=texture2D(tF,u)*w;W+=w;}s/=W;vec4 c0=texture2D(tC,v);vec3 c=c0.rgb;
    vec4 wp=iP*vec4(vec3(v,texture2D(tD,v).r)*2.-1.,1.);wp=cW*vec4(wp.xyz/wp.w,1.);vec3 o=cW[3].xyz;float k=1.; // da dentro, l'esterno \xE8 esposto a parte: come nelle foto d'architettura la vetrata non si brucia
    if(o.x>15.4&&o.z>2.6&&(wp.x<15.36&&wp.z<14.05||wp.z<2.5))k=uOut.x;else if(o.x<-7.4&&wp.y>4.02)k=uOut.y;else if(o.x<6.9&&o.x>-7.&&o.z<13.9&&(wp.x>7.25||wp.y>5.3))k=uOut.z;c*=k;gl_FragColor=vec4(min(c*mix(vec3(s.a),vec3(1.),c*.12)+s.rgb,vec3(40.)),c0.a);}`})),se={tC:{value:oe.texture},tD:ue.tD,tH:{value:null},iP:ue.iP,cW:ue.cW,pVP:{value:new Je},VP:{value:new Je},res:{value:new he},out_:{value:new he},jit:{value:new he},cut:{value:1},uFro:ct.uFro,uFroK:ct.uFroK},ye=new Ui(new Mt({uniforms:se,vertexShader:Re,fragmentShader:`
    varying vec2 v; uniform sampler2D tC,tD,tH,uFro; uniform mat4 iP,cW,pVP,VP; uniform vec2 res,out_,jit; uniform float cut,uFroK;
    vec3 T(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));} vec3 iT(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.004);}
    vec3 cat(vec2 u){ vec2 p=u*out_,c=floor(p-.5)+.5,f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2; vec2 t0=(c-1.)/out_,t3=(c+2.)/out_,t12=(c+w2/w12)/out_;
      vec3 r=T(texture2D(tH,vec2(t12.x,t0.y)).rgb)*w12.x*w0.y+T(texture2D(tH,vec2(t0.x,t12.y)).rgb)*w0.x*w12.y+T(texture2D(tH,t12).rgb)*w12.x*w12.y+T(texture2D(tH,vec2(t3.x,t12.y)).rgb)*w3.x*w12.y+T(texture2D(tH,vec2(t12.x,t3.y)).rgb)*w12.x*w3.y;
      return max(r/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y),vec3(0.)); }
    void main(){
      vec2 px=(v+jit)*res; ivec2 tc=ivec2(floor(px)),lim=ivec2(res)-1; vec3 m1=vec3(0.),m2=vec3(0.),cur=vec3(0.); float W=0.,near=1.,dm=9.; vec2 nu=v+jit;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ ivec2 q=clamp(tc+ivec2(x,y),ivec2(0),lim); vec3 c=T(texelFetch(tC,q,0).rgb); vec2 o=vec2(tc+ivec2(x,y))+.5-px; float d2=dot(o,o),w=exp(-2.2*d2); cur+=c*w; W+=w; m1+=c; m2+=c*c; dm=min(dm,d2); float z=texelFetch(tD,q,0).r; if(z<near){near=z;nu=(vec2(q)+.5)/res;} }
      cur/=W; m1/=9.; vec3 sg=sqrt(max(m2/9.-m1*m1,0.));
      vec4 e=iP*vec4(vec3(nu,near)*2.-1.,1.); vec4 wp=cW*vec4(e.xyz/e.w,1.); vec4 a=VP*wp,b=pVP*wp; vec2 mv=(a.xy/a.w-b.xy/b.w)*.5; vec2 hu=v-mv;
      vec3 h=cat(hu); float mo=clamp(length(mv*out_)*.25,0.,1.); vec3 ext=sg*mix(1.6,1.05,mo)+.0015; vec3 d=(h-m1)/ext; float k=max(abs(d.x),max(abs(d.y),abs(d.z))); if(k>1.) h=m1+(h-m1)/k;
      float ratio=out_.x/res.x, al=mix(.075,.16,mo)*mix(1.,exp(-1.6*dm*ratio*ratio),.75); al=max(al,.02); if(uFroK>.5){ float lf=1.-smoothstep(.04,.2,abs(texelFetch(tC,clamp(tc,ivec2(0),lim),0).a-.5)); al=max(al,lf*min(.45,length(texture2D(uFro,v).zw)*.16)); } /* le foglie mosse non lasciano scia */ if(cut>.5||hu.x<0.||hu.x>1.||hu.y<0.||hu.y>1.) al=1.;
      gl_FragColor=vec4(iT(mix(h,cur,al)),1.);
    }`})),_e=new Ui(new Mt({uniforms:{t:{value:null}},vertexShader:Re,fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(30.)),1.);}"})),Ze=new Fs(new he(256,256),.075,.55,3.4);Ze.highPassUniforms.smoothWidth.value=2.5;let Oe=new Ui(new Mt({uniforms:{t:{value:null},g:{value:Ze.renderTargetsHorizontal[0].texture},px:{value:new he},exp:ue.exp,uTime:ct.uTime,con:{value:1.1},sat:{value:1}},vertexShader:Re,fragmentShader:`varying vec2 v;uniform sampler2D t,g;uniform vec2 px;uniform float exp,uTime,con,sat;
    vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
    void main(){vec2 q=v-.5;vec3 c=texture2D(t,v).rgb,n=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp((c-n)*.35,-c*.25,c*.25),0.)+texture2D(g,v).rgb;c*=exp*1.35*(1.-dot(q,q)*.5);float Y=dot(c,vec3(.2126,.7152,.0722))+1e-5,Z=.18*pow(Y/.18,con);c=mix(vec3(Z),c*(Z/Y),sat);c=aces(c);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5);gl_FragColor=vec4(c+(g-.5)*.016,1.);}`})),rt=Oe.material.uniforms,pt=B=>new L(...B),mt=[[[1.45,1.72,12.9],[1.45,1.42,0],1],[[-1.25,1.42,9.5],[2,.85,2]],[[-2.35,1.43,5.8],[2.1,.92,-2]],[[-2.35,1.44,.25],[3.2,1.02,-4.6],1],[[-2.9,1.46,-.35],[-2.4,1.15,-7.2]],[[-4.7,1.5,-1.1],[-10.2,1.25,-3.6]],[[-6.6,1.62,-1.2],[-13.2,1.15,-1.5]],[[-7.72,1.74,-.8],[-13.2,1.46,-.55],1],[[-6.2,1.62,-1.2],[-12.6,1.15,-1.9]],[[-3.6,1.52,-.8],[-6,1.2,-7]],[[.4,1.5,.02],[4.2,1.25,-5.4]],[[4.95,1.5,-.1],[7.8,1.38,-3.1]],[[6.85,1.52,-3.25],[13.2,1.38,-1.2]],[[11.95,1.54,.6],[12.4,1.32,11.2],1],[[13.4,1.52,4.9],[18.6,1.3,8.8]],[[16.2,1.52,5.85],[19.1,1.22,11.6]],[[19.65,1.5,5.55],[18.45,1.18,12.6],1],[[16.84,1.5,10.6],[16.4,1.35,16.6]],[[16.2,1.5,15],[8.6,1.32,16]],[[10.4,1.5,15.75],[2.8,1.36,15.9]],[[4.5,1.51,15.75],[-.6,1.38,14.9]],[[1.45,1.52,17.9],[1.45,1.36,1],1],[[1.45,1.6,15.4],[1.45,1.39,.5]],[[1.45,1.72,12.9],[1.45,1.42,0],1]],k={"0-2":[[[-1.1,1.52,9.6],[-5,1.3,-1.2]],[[-2.7,1.52,5.4],[-8.2,1.3,-1.6]],[[-3.9,1.56,1.7],[-11,1.25,-2.4]],[[-5.7,1.62,-.95],[-13,1.2,-1.7]]],"0-3":[[[4.2,1.6,9.9],[5.2,1.35,-1]],[[5.06,1.54,5.6],[6.6,1.35,-3.6]],[[5.06,1.52,.6],[8.4,1.38,-3.4]],[[6.85,1.52,-3.15],[13,1.38,-1]]],"1-3":[[[.4,1.5,.02],[4.9,1.25,-4.2]],[[4.95,1.5,-.1],[7.8,1.38,-3.1]],[[6.85,1.52,-3.25],[13.2,1.38,-1.2]]]},Xt=mt.flatMap((B,fe)=>B[2]?[fe]:[]),vt=B=>{let fe=Math.min(Xt.length-2,Math.floor(B));return(Xt[fe]+(Xt[fe+1]-Xt[fe])*(B-fe))/(mt.length-1)},Gt=new Yn(mt.map(B=>pt(B[0])),!1,"centripetal"),Ne=new Yn(mt.map(B=>pt(B[1])),!1,"centripetal"),Lt=gh(".pannello"),je=gh("#menu a"),Ke=Lt.length-1,R=Ke+1,b=new dc({element:cn("#pannelli")}),K=new Tn,Me=Lt.map(B=>{let fe=new fc(B);return K.add(fe),fe}),ne=1,ve=1,Se=!1,ie=!0,ce=50,be=0,U=new Je,le=new Je,re=(B,fe)=>{let ge=1,De=0;for(;B;)ge/=fe,De+=ge*(B%fe),B=Math.floor(B/fe);return De},Ce=B=>ce+(Se?4:12)*Math.max(0,1-Math.abs(B-2)*1.6)**.8,Ae=new L,Pe=new L;function $e(B,fe){let ge=vt(B);Gt.getPoint(ge,Ae),Ne.getPoint(ge,Pe),Se&&(Pe.z-=1*Math.max(0,1-Math.abs(B-2)*3)),fe.position.copy(Ae),fe.lookAt(Pe),fe.updateMatrixWorld()}let Ue=null;function we(B,fe){let ge=k[`${B}-${fe}`]||[...k[`${fe}-${B}`]||[]].reverse();if(!ge.length)return!1;let De=gt=>{let[Ot,Bt]=mt[Xt[gt]].slice(0,2).map(pt);return Se&&gt===2&&(Bt.z-=1),[Ot,Bt]},nt=[De(B),...ge.map(gt=>gt.map(pt)),De(fe)],We=new Yn(nt.map(gt=>gt[0]),!1,"centripetal"),wt=new Yn(nt.map(gt=>gt[1]),!1,"centripetal");return Ue={a:B,b:fe,q:0,P:We,T:wt,time:vn(We.getLength()/2.9,3.6,6.4)},!0}let Qe=(B,fe,ge)=>(B>fe&&([B,fe,ge]=[fe,B,1-ge]),ge>=1?fe:fe===2?ge<.6?B+(1.3-B)*ge/.6:1.4+(ge-.6)/.4*.59:ge<.72?B+(1.3-B)*ge/.72:2.35+(ge-.72)/.28*.64);function ft(){if(ne=innerWidth,ve=innerHeight,Se=ne<820,document.documentElement.classList.toggle("ancorato",Se),r.aspect=ne/ve,ce=r.fov=r.aspect<1?66:vn(50+(1.6-r.aspect)*14,46,60),Se?r.setViewOffset(ne,ve,0,ve*.17,ne,ve):r.clearViewOffset(),r.updateProjectionMatrix(),b.setSize(ne,ve),qs(),ze(!0),Se){Lt.forEach(ge=>{ge.style.transform="",cn("#fogli").append(ge)});return}let B=r.clone(),fe=2.1;Me.forEach((ge,De)=>{$e(De,B);let nt=2*fe*Math.tan(Ce(De)*Math.PI/360)/ve,We=Lt[De],wt=We.offsetWidth,gt=We.offsetHeight,Ot=Math.max(40,ne*.052),wn=(We.dataset.lato==="destra"?1:-1)*(ne/2-Ot-wt/2),ui=We.dataset.quota==="basso"?-(ve/2-112-gt/2):22;ge.position.set(wn*nt,ui*nt,-fe).applyMatrix4(B.matrixWorld),ge.quaternion.copy(B.quaternion),ge.scale.setScalar(nt),ge.parent||K.add(ge)})}let Fe={cammino:e?.7:.65,sosta:e?.85:.9},Ct="sosta",Dt=Fe.sosta,Gn=0;function qs(){let B=Math.min(devicePixelRatio,1.6),fe=B*Dt,ge=Math.floor(ne*B),De=Math.floor(ve*B);(i.width!==ge||i.height!==De)&&(t.setPixelRatio(B),t.setSize(ne,ve,!1),ae.forEach(wn=>wn.setSize(ge,De)),se.out_.value.set(ge,De),Oe.material.uniforms.px.value.set(1/ge,1/De),Ee.setSize(ge>>1,De>>1),Ze.setSize(ge>>1,De>>1),ie=!0);let nt=Math.floor(ne*fe),We=Math.floor(ve*fe),wt=Math.min(.5,.36/Dt),gt=Math.round(nt*wt),Ot=Math.round(We*wt);z.setSize(nt,We),oe.setSize(nt,We),W.setSize(gt,Ot),ue.res.value.set(gt,Ot),se.res.value.set(nt,We);let Bt=Math.min(1,.8/Dt);g.setSize(Math.round(nt*.55*Bt),Math.round(We*.55*Bt)),m.setSize(Math.round(nt*.5*Bt),Math.round(We*.5*Bt)),js=0,v.userData.ptU.uPx.value=We/(2*Math.tan(r.fov*Math.PI/360))}let et=0,dt=0,li=0,Xs=-1,Pn=!1,_n=!1,Ys=0,$r=1,Mi=-1,Yt={x:0,y:0,tx:0,ty:0,dx:0,dy:0},nr=document.documentElement,ir=je.map(B=>B.textContent),br=cn("#info"),Zr=cn("#modo"),$s=cn("#stacco"),Zs=[0,1,2,3,4,R],Js=B=>Zs.find(fe=>fe>B+.01)??R,oa=B=>[...Zs].reverse().find(fe=>fe<B-.01)??0;function Jr(B,fe){if(Zs.includes(B))return B;let ge=oa(B),De=Js(B),nt=(B-ge)/(De-ge);return fe?nt>(fe>0?.05:.95)?De:ge:-1}function E(B){B!==Xs&&(Xs=B,Lt.forEach((fe,ge)=>{fe.inert=ge!==B,fe.classList.toggle("vivo",ge===B)}))}function H(){Mi=Math.round(dt)%R,je.forEach((B,fe)=>fe===Mi?B.setAttribute("aria-current","true"):B.removeAttribute("aria-current")),cn("#dove").textContent=ir[Mi],cn("#poi").textContent=ir[Js(Math.round(dt)%R)%R],history.replaceState(null,"","#"+Lt[Mi].id)}function te(B){B!==_n&&(_n=B,nr.classList.toggle("scorri",B),Zr.setAttribute("aria-pressed",B),Zr.querySelector("span").textContent=B?"Torna ai bottoni":"Visita scorrendo",B?(nr.classList.contains("senza-info")&&br.click(),dt=Ue?Ue.b:Math.round(dt),dt===Ke&&(dt=R),Yt.dx=Yt.dy=0):(dt=Jr(dt,1),dt===Ke&&(dt=R)),H(),ze(!0))}function J(B){if(te(!1),B=(B+R)%R,Yt.dx=Yt.dy=0,Ue&&Ue.b===B)return;let fe=Math.round(et)%R,ge=!Ue&&Math.abs(et-Math.round(et))<.02;if(fe===B&&ge){dt=et=B,li=0,H();return}B===0&&!Ue&&et>Ke-1.02?dt=R:B===Ke&&ge&&fe===0?(et=R,dt=Ke):dt=B,H(),!(ge&&!Ws.matches&&!Pn&&we(fe,B))&&(Ue||Math.abs(dt-et)>1.02)&&!Pn&&(Pn=!0,$s.classList.add("chiuso"),setTimeout(()=>{Ue=null,dt%=R,et=dt,li=0,ie=!0,setTimeout(()=>{$s.classList.remove("chiuso"),Pn=!1},120)},Ws.matches?0:380))}br.addEventListener("click",()=>{let B=nr.classList.toggle("senza-info");br.setAttribute("aria-pressed",!B),br.querySelector("span").textContent=B?"Mostra info":"Nascondi info",ze(!0)}),Zr.addEventListener("click",()=>te(!_n));let j=[[{to:2,t:"Idromassaggio",p:[-6.85,2.25,-1.25]},{to:1,t:"Vasche",p:[1.9,.1,5.2]},{to:3,t:"Giardino",p:[6.85,2,2.6]}],[{to:3,t:"Giardino",p:[6.9,1.7,-3.25]},{to:2,t:"Idromassaggio",s:[.12,.84],v:"\u2190"},{to:0,t:"Ingresso",s:[.88,.84],v:"\u2192"}],[{to:0,t:"Ingresso",s:[.12,.86],v:"\u2190"},{to:1,t:"Vasche",s:[.89,.46],v:"\u2192"},{to:3,t:"Giardino",s:[.89,.58],v:"\u2192"}],[{to:4,t:"Massaggi",p:[15.4,1.75,6.4]},{to:1,t:"Vasche",s:[.88,.84],v:"\u2192"},{to:0,t:"Ingresso",s:[.7,.84],v:"\u2192"}],[{to:3,t:"Giardino",p:[15.4,1.55,9.7]},{to:5,t:"Prenota",p:[15.9,1.75,15.4]}],[{to:0,t:"Ingresso",p:[1.45,.35,11.6]},{to:4,t:"Massaggi",s:[.12,.84],v:"\u2190"}]],Ie=cn("#varchi"),Ge=new L,Le=-1;j.forEach(B=>B.forEach(fe=>{let ge=fe.el=document.createElement("button");ge.type="button",ge.className="varco",ge.dataset.vai=fe.to,ge.hidden=!0;let De=document.createElement("i"),nt=document.createElement("span");De.textContent=fe.v||"",nt.textContent=fe.t,ge.append(...fe.v==="\u2192"?[nt,De]:[De,nt]),ge.setAttribute("aria-label","Vai a "+fe.t),Ie.append(ge)}));function ze(B){let fe=!_n&&!Ue&&!Pn&&Math.abs(et-dt)<.015?Math.round(et)%R:-1;if(B&&(Le=-2),fe!==Le&&(j.forEach((We,wt)=>We.forEach(gt=>{gt.el.hidden=wt!==fe,wt===fe&&(gt.w=gt.el.offsetWidth,gt.h=gt.el.offsetHeight)})),Ie.classList.toggle("visibili",fe>=0),Le=fe,fe>=0)){let We=Lt[fe];Ie.floor=Se&&!nr.classList.contains("senza-info")?ve-74-We.offsetHeight:ve-(Se?74:20)}if(fe<0)return;(B||be%10===0)&&(Ie.box=Se||nr.classList.contains("senza-info")?null:Lt[fe].getBoundingClientRect());let ge=Se?66:92,De=Ie.floor,nt=[];for(let We of j[fe]){let wt,gt;We.p?(Ge.set(...We.p).project(r),wt=(Ge.x*.5+.5)*ne,gt=(.5-Ge.y*.5)*ve):(wt=We.s[0]*ne-Yt.x*60,gt=Se?ge+(De-ge)*We.s[1]:We.s[1]*ve),wt=vn(wt,We.w/2+12,ne-We.w/2-12),gt=vn(gt,ge+We.h/2,De-We.h/2-8);let Ot=Ie.box;Ot&&wt+We.w/2>Ot.left-10&&wt-We.w/2<Ot.right+10&&gt+We.h/2>Ot.top-10&&gt-We.h/2<Ot.bottom+10&&(wt>(Ot.left+Ot.right)/2&&Ot.right+We.w+24<ne?wt=Ot.right+12+We.w/2:Ot.left-We.w-24>0?wt=Ot.left-12-We.w/2:gt=Math.max(ge+We.h/2,Ot.top-12-We.h/2));for(let Bt of nt)Math.abs(wt-Bt.x)<(We.w+Bt.w)/2+8&&Math.abs(gt-Bt.y)<We.h+8&&(gt=Bt.y+(Bt.y+We.h+8<De-We.h/2?1:-1)*(We.h+8));nt.push({x:wt,y:gt,w:We.w}),We.el.style.transform=`translate3d(${(wt-We.w/2).toFixed(1)}px,${(gt-We.h/2).toFixed(1)}px,0)`}}function Xe(B){B&&(!_n||Pn||(Ue&&(Ue=null,ie=!0),Ys=performance.now(),$r=Math.sign(B),dt=vn(vn(dt+B,et-.85,et+.85),0,R)))}addEventListener("wheel",B=>{!_n||B.ctrlKey||(B.preventDefault(),Xe(vn(B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?ve:1),-400,400)*.0014))},{passive:!1});let st=null;addEventListener("touchstart",B=>{st=B.touches[0].clientY},{passive:!0}),addEventListener("touchmove",B=>{if(!_n||st===null)return;B.preventDefault();let fe=B.touches[0].clientY;Xe((st-fe)*.0034),st=fe},{passive:!1}),document.addEventListener("click",B=>{let fe=B.target.closest("[data-vai]");if(fe&&(B.preventDefault(),J(+fe.dataset.vai),fe.dataset.rito)){let De=cn(`input[name=rito][value="${fe.dataset.rito}"]`);De&&(De.checked=!0,Tt()),document.documentElement.classList.contains("senza-info")&&br.click()}let ge=B.target.closest("[data-luce]");ge&&_(ge.dataset.luce)}),addEventListener("keydown",B=>{if(B.target.closest("input,select"))return;if(_n){let ge={ArrowDown:1,PageDown:1,ArrowRight:1," ":1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1}[B.key];if(B.key==="Escape")te(!1);else if(ge&&!(B.key===" "&&B.target.closest("button,a"))){B.preventDefault();let De=Math.round(dt);Math.abs(dt-et)<.5&&(dt=ge>0?Js(De):oa(De),$r=ge)}return}let fe={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[B.key];fe&&!Ue&&(B.preventDefault(),J(Math.round(dt)+fe))});let at=new Ho,qe=new Dn(new L(0,1,0),-Hs),bt=new Dn(new L(0,1,0),-qt.y),xt=new L,Wt=new he,Nt=new he(99,99),rn=new he(99,99),ke=Od(t,n,f,{sceneRT:z,calm:Ws}),Zt=null,Pt=cn("#scena"),Hi=B=>B?.closest?.(".pannello.vivo, header, #comandi, .varco");function un(B,fe){if(Wt.set(B.clientX/ne*2-1,1-B.clientY/ve*2),at.setFromCamera(Wt,r),g.mesh.visible&&r.position.x>-7&&at.ray.intersectPlane(qe,xt)&&bn.some(ge=>xt.x>ge.x0&&xt.x<ge.x1&&xt.z>ge.z0&&xt.z<ge.z1)&&Math.hypot(xt.x-Nt.x,xt.z-Nt.y)>.26&&(Nt.set(xt.x,xt.z),g.ripple(xt.x,xt.z,fe),js=0),m.mesh.visible&&at.ray.intersectPlane(bt,xt)&&Math.hypot(xt.x-qt.x,xt.z-qt.z)<qt.r&&Math.hypot(xt.x-rn.x,xt.z-rn.y)>.22){let ge=r.position.x<-7;if(!ge&&Math.abs(at.ray.direction.x)>1e-4){let De=(-7-at.ray.origin.x)/at.ray.direction.x;if(De>0){let nt=at.ray.origin.z+at.ray.direction.z*De,We=at.ray.origin.y+at.ray.direction.y*De;ge=nt>Mn.z0&&nt<Mn.z1&&We>0&&We<Mn.h}}ge&&(rn.set(xt.x,xt.z),m.ripple(xt.x,xt.z,fe),js=0)}}addEventListener("pointermove",B=>{B.pointerType==="mouse"&&(Yt.tx=(B.clientX/ne-.5)*.09,Yt.ty=(B.clientY/ve-.5)*.05),Zt&&!(_n&&B.pointerType!=="mouse")&&(Yt.dx=vn(Yt.dx+(B.clientX-Zt.x)*.0028,-1,1),Yt.dy=vn(Yt.dy+(B.clientY-Zt.y)*.002,-.4,.4),Zt.x=B.clientX,Zt.y=B.clientY),Hi(B.target)?ke.esci():(un(B,.55),ke.muovi(B.clientX/ne,1-B.clientY/ve))}),Pt.addEventListener("pointerdown",B=>{Zt={x:B.clientX,y:B.clientY},Nt.set(99,99),rn.set(99,99),un(B,1.3),Pt.classList.add("presa")});for(let B of["pointerup","pointercancel"])addEventListener(B,fe=>{Zt=null,Pt.classList.remove("presa"),fe.pointerType!=="mouse"&&ke.esci()});document.documentElement.addEventListener("pointerleave",()=>ke.esci());let ki=cn("#modulo"),ci=cn("#giorno"),Si=B=>B.toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"long"});for(let B=1;B<8;B++){let fe=new Date;fe.setDate(fe.getDate()+B),ci.add(new Option(Si(fe),Si(fe)))}function Tt(){let B=cn("input[name=rito]:checked");cn("#riepilogo").textContent=`${B.dataset.nome} \xB7 ${B.dataset.prezzo} \u20AC`,cn("#esito").hidden=!0,ki.querySelector("[type=submit]").hidden=!1}ki.addEventListener("change",Tt),ki.addEventListener("submit",B=>{B.preventDefault();let fe=cn("input[name=rito]:checked"),ge=cn("#esito");ge.textContent=`${fe.dataset.nome}, ${ci.value} alle ${cn("#ora").value}. Prenotazione dimostrativa: nessuna richiesta inviata.`,ge.hidden=!1,ki.querySelector("[type=submit]").hidden=!0}),Tt();let hn=d.children.filter(B=>B.userData.sala),kn=performance.now(),Jt=0,Kt=[],fn=t.getContext(),jn=fn.getExtension("EXT_disjoint_timer_query_webgl2"),aa=null,la=!1;function Kd(){return!la||!fn.getQueryParameter(aa,fn.QUERY_RESULT_AVAILABLE)?null:(la=!1,fn.getParameter(jn.GPU_DISJOINT_EXT)?null:fn.getQueryParameter(aa,fn.QUERY_RESULT)/1e9)}let Ks=!1,js=0;function bc(B,fe){let ge=(B-kn)/1e3,De=fe??vn(ge,0,.05);if(kn=B,ct.uTime.value+=De*(Ws.matches?.25:1),Gn=!Ue&&!Pn&&O.k===1&&Math.abs(dt-et)<.001&&!Zt?Gn+De:0,!window.__spa.lock){let en=Gn>.12?"sosta":"cammino";en!==Ct&&(Ct=en,Dt!==Fe[en]&&(Dt=Fe[en],Ks=!0),Kt.length=0)}if(Ks&&(Ks=!1,qs()),_n&&dt!==Jr(dt,0)&&B-Ys>420&&(dt=Jr(dt,$r)),Ue)Ue.q+=De/Ue.time,et=Qe(Ue.a,Ue.b,Sc(Math.min(1,Ue.q)));else if(Ws.matches)et=Math.round(dt)===dt?dt:et;else if(!Pn){let en=vn(Math.floor(et),0,Ke),dn=(_n?1.25:1)*Math.min(1,3.4/(Xt[en+1]-Xt[en]));li+=(vn((dt-et)*(_n?2.4:1.75),-dn,dn)-li)*(1-Math.exp(-De*7)),et=vn(et+li*De,0,R),Math.abs(dt-et)<4e-4&&(et=dt,li=0)}if(et>R-5e-4&&dt>=R&&(et-=R,dt-=R,li=0,H()),E(Ue?Ue.b:Math.round(et)%R),_n&&Mi!==Math.round(dt)%R&&H(),Yt.x+=(Yt.tx+Yt.dx-Yt.x)*(1-Math.exp(-De*5)),Yt.y+=(Yt.ty+Yt.dy-Yt.y)*(1-Math.exp(-De*5)),!Zt&&Math.abs(dt-et)>.01&&(Yt.dx*=1-De*2.2,Yt.dy*=1-De*2.2),Ue){let en=Sc(Math.min(1,Ue.q)),dn=Ue.P.getUtoTmapping(en);r.position.copy(Ue.P.getPoint(dn)),r.lookAt(Ue.T.getPoint(dn)),r.updateMatrixWorld(),r.fov=Ce(Ue.a)+(Ce(Ue.b)-Ce(Ue.a))*en,Ue.q>=1&&(et=Ue.b,Ue=null)}else $e(et,r),r.fov=Ce(et);r.updateProjectionMatrix(),r.rotateOnWorldAxis(r.up,-Yt.x),r.rotateX(-Yt.y),Ws.matches||(r.position.y+=Math.sin(ct.uTime.value*.7)*.006),r.updateMatrixWorld(),Lt.forEach((en,dn)=>{let Kr=Ue?dn===Ue.a?Ue.q*1.2:dn===Ue.b?(1-Ue.q)*1.2:1:_n&&dn===Ke?1:Math.min(Math.abs(et-dn),dn?9:R-et);en.style.opacity=vn(1-(Kr-.05)/.13,0,1),en.style.visibility=Kr>.38?"hidden":"visible"});let We=Math.max(vn((.8-et)*3,0,1),vn((et-4.55)*2.2,0,1));I.material.opacity=We,I.visible=We>.01,O.k<1&&(O.k=Math.min(1,O.k+De/1.8),(X++%3===0||O.k===1)&&(Y(O.from,O.to,Sc(O.k)),O.k===1?pe(q):X%6===1&&xe())),O.k===1&&Q(et)!==q&&pe(Q(et));let wt=Math.abs(et-2)<.12;for(let en of d.children)en.visible=!wt;if(!wt)for(let en of hn)en.visible=et<2.9||et>4.1;v.visible=m.mesh.visible=et<2.95||et>4.4,m.live=et>1.35&&et<2.5,t.info.reset();let gt=jn?Kd():ge,Ot=jn&&!la;Ot&&(aa??=fn.createQuery(),fn.beginQuery(jn.TIME_ELAPSED_EXT,aa));let Bt=et<3.2||et>4.3;g.mesh.visible=Bt&&!wt,Bt&&g.update(),be++,js++;let wn=Gn>.3&&js>4;g.mesh.userData.salta=m.mesh.userData.salta=wn&&be%2===0,ue.uF.value=be;let ui=(re(be%32+1,2)-.5)/se.res.value.x,rr=(re(be%32+1,3)-.5)/se.res.value.y,Qn=r.projectionMatrix.elements;r.matrixWorldInverse.copy(r.matrixWorld).invert(),le.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),se.jit.value.set(ui,rr),se.VP.value.copy(le),se.pVP.value.copy(ie?le:U),ct.uFr.value=be,ke.passo(De,r,le,ne/ve,ie),Qn[8]-=2*ui,Qn[9]-=2*rr,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),p(t.shadowMap.needsUpdate?null:le,Bt&&!wt?Hs:null),t.setRenderTarget(z),t.clear(),t.render(n,r),ue.iP.value.copy(r.projectionMatrixInverse),ue.P.value.copy(r.projectionMatrix),ue.cW.value.copy(r.matrixWorld);{let en=[.92,.86,1,.66,2,1.02,.92],dn=[1,1,.92,1.45,1.1,1,1],Kr=[1.21,1.2,1.12,1.15,1.12,1.19,1.21],Ec=[1.08,1.08,1.04,1.03,.92,1.05,1.08],jr=Math.min(Ke,Math.floor(et)),Qs=Sc(et-jr),eo=ct.uLamps.value,to=wr=>wr[jr]+(wr[jr+1]-wr[jr])*Qs;rt.con.value=to(Kr),rt.sat.value=to(Ec);let Tc=vn((eo-.12)/.88,0,1),Qd=Or.smoothstep(-r.position.x,4.6,7.4);{let wr=1-Tc,ep=vn((r.position.x-15.6)/1.8,0,1),tp=vn((-7.4-r.position.x)/.3,0,1);ue.uOut.value.set(1-.56*ep*wr,1-.62*tp*wr,1-.14*wr)}ue.exp.value=O.exposure*(to(en)+(to(dn)-to(en))*Tc)*(1+Qd*(.75-.8*Tc))}wn&&be%2||(t.setRenderTarget(W),ee.render(t)),t.setRenderTarget(oe),de.render(t);let wc=ae[be&1],jd=ae[1-(be&1)];if(se.tH.value=jd.texture,se.cut.value=ie?1:0,ie=!1,U.copy(le),t.setRenderTarget(wc),ye.render(t),_e.material.uniforms.t.value=wc.texture,t.setRenderTarget(Ee),_e.render(t),Ze.render(t,null,Ee,De,!1),Oe.material.uniforms.t.value=wc.texture,t.setRenderTarget(null),Oe.render(t),Qn[8]+=2*ui,Qn[9]+=2*rr,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),Ot&&(fn.endQuery(jn.TIME_ELAPSED_EXT),la=!0),Se||b.render(K,r),ze(),fe===void 0&&!window.__spa.lock&&document.visibilityState==="visible"&&ge<.25&&O.k===1&&++Jt>60&&gt&&(Kt.push(gt),Kt.length===(jn?16:46))){Kt.sort((Qs,eo)=>Qs-eo);let en=Kt.slice(2,-4),dn=en.reduce((Qs,eo)=>Qs+eo,0)/en.length*1e3,Kr=jn?14.8:21,Ec=Dt;window.__spa.gpu=dn;let jr=e?.5:Ct==="sosta"?.58:.5;dn>Kr?Dt=Math.max(jr,Dt*(jn?Math.sqrt(13.4/dn):.88)):dn<12&&(Dt=Math.min(1,Dt*(jn?Math.min(1.15,Math.sqrt(13/dn)):1.1))),Dt!==Ec&&(Fe[Ct]=Dt,Ks=!0),Kt.length=0}window.__spa.ms=ge*1e3}window.__spa={setLight:_,go:J,renderer:t,state:O,frame:bc,get s(){return et},set s(B){et=B},get scale(){return Dt},get mode(){return Ct},Q:Fe,need:u,set scale(B){Dt=B,Ks=!0},get trip(){return Ue},get goal(){return dt},set at(B){Ue=null,dt=et=B,li=0,ie=!0,H()},sceneRT:z,scene:n,M:f,cu:ue,tub:m,camera:r,way:mt,lock:!1,dbg:{fx:ee,comp:de,taa:ye,bloom:Ze,fin:Oe,water:g,room:d,grotta:v,sun:w,U:ct,fronde:ke}},xh("Accendo la luce nelle stanze"),await Yr(),Y("morning","morning",1),ft(),addEventListener("resize",ft),xe(),m.hide=[d,I,g.mesh];for(let B of[3,2,1,0])pe(B);let vh=Lt.findIndex(B=>"#"+B.id===location.hash);vh>0&&(dt=et=vh),H(),bc(performance.now()),t.setAnimationLoop(B=>bc(B)),document.documentElement.classList.add("pronto"),setTimeout(()=>["sunset","evening"].reduce((B,fe)=>B.then(()=>u(fe)),Promise.resolve()).catch(()=>{}),1500)}z1().catch(i=>{console.error(i),document.documentElement.classList.add("errore"),xh("Il tuo browser non riesce a mostrare la spa in 3D. Attiva l\u2019accelerazione grafica o prova un altro browser.")});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
