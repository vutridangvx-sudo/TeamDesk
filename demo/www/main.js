
var km=Object.create;var du=Object.defineProperty;var Bm=Object.getOwnPropertyDescriptor;var Gm=Object.getOwnPropertyNames;var Wm=Object.getPrototypeOf,zm=Object.prototype.hasOwnProperty;var Ym=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Vm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Gm(t))!zm.call(i,r)&&r!==e&&du(i,r,{get:()=>t[r],enumerable:!(n=Bm(t,r))||n.enumerable});return i};var Hm=(i,t,e)=>(e=i!=null?km(Wm(i)):{},Vm(t||!i||!i.__esModule?du(e,"default",{value:i,enumerable:!0}):e,i));var bp=Ym((Tp,Sl)=>{(function(i,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof Sl=="object"&&Sl.exports?Sl.exports=t():i.log=t()})(Tp,function(){"use strict";var i=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),n=["trace","debug","info","warn","error"],r={},s=null;function a(y,x){var m=y[x];if(typeof m.bind=="function")return m.bind(y);try{return Function.prototype.bind.call(m,y)}catch{return function(){return Function.prototype.apply.apply(m,[y,arguments])}}}function o(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function c(y){return y==="debug"&&(y="log"),typeof console===t?!1:y==="trace"&&e?o:console[y]!==void 0?a(console,y):console.log!==void 0?a(console,"log"):i}function d(){for(var y=this.getLevel(),x=0;x<n.length;x++){var m=n[x];this[m]=x<y?i:this.methodFactory(m,y,this.name)}if(this.log=this.debug,typeof console===t&&y<this.levels.SILENT)return"No console available for logging"}function u(y){return function(){typeof console!==t&&(d.call(this),this[y].apply(this,arguments))}}function f(y,x,m){return c(y)||u.apply(this,arguments)}function p(y,x){var m=this,g,C,A,S="loglevel";typeof y=="string"?S+=":"+y:typeof y=="symbol"&&(S=void 0);function B(b){var U=(n[b]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=U;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+U+";"}catch{}}}function L(){var b;if(!(typeof window===t||!S)){try{b=window.localStorage[S]}catch{}if(typeof b===t)try{var U=window.document.cookie,J=encodeURIComponent(S),X=U.indexOf(J+"=");X!==-1&&(b=/^([^;]+)/.exec(U.slice(X+J.length+1))[1])}catch{}return m.levels[b]===void 0&&(b=void 0),b}}function I(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function F(b){var U=b;if(typeof U=="string"&&m.levels[U.toUpperCase()]!==void 0&&(U=m.levels[U.toUpperCase()]),typeof U=="number"&&U>=0&&U<=m.levels.SILENT)return U;throw new TypeError("log.setLevel() called with invalid level: "+b)}m.name=y,m.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},m.methodFactory=x||f,m.getLevel=function(){return A??C??g},m.setLevel=function(b,U){return A=F(b),U!==!1&&B(A),d.call(m)},m.setDefaultLevel=function(b){C=F(b),L()||m.setLevel(b,!1)},m.resetLevel=function(){A=null,I(),d.call(m)},m.enableAll=function(b){m.setLevel(m.levels.TRACE,b)},m.disableAll=function(b){m.setLevel(m.levels.SILENT,b)},m.rebuild=function(){if(s!==m&&(g=F(s.getLevel())),d.call(m),s===m)for(var b in r)r[b].rebuild()},g=F(s?s.getLevel():"WARN");var R=L();R!=null&&(A=F(R)),d.call(m)}s=new p,s.getLogger=function(x){if(typeof x!="symbol"&&typeof x!="string"||x==="")throw new TypeError("You must supply a name when creating a logger.");var m=r[x];return m||(m=r[x]=new p(x,s.methodFactory)),m};var _=typeof window!==t?window.log:void 0;return s.noConflict=function(){return typeof window!==t&&window.log===s&&(window.log=_),s},s.getLoggers=function(){return r},s.default=s,s})});var Rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xm=0,uu=1,$m=2;var bf=1,qm=2,wi=3,er=0,Sn=1,ni=2,ji=0,cs=1,fu=2,pu=3,_u=4,Km=5,Er=100,Zm=101,Jm=102,Qm=103,jm=104,tg=200,eg=201,ng=202,ig=203,Ic=204,Rc=205,rg=206,sg=207,ag=208,og=209,lg=210,cg=211,hg=212,dg=213,ug=214,Lc=0,Dc=1,Nc=2,ps=3,Oc=4,Uc=5,Fc=6,kc=7,wf=0,fg=1,pg=2,tr=0,_g=1,mg=2,gg=3,vg=4,yg=5,xg=6,Eg=7;var Cf=300,_s=301,ms=302,Bc=303,Gc=304,fl=306,Wc=1e3,Sr=1001,zc=1002,ri=1003,Mg=1004;var eo=1005;var di=1006,Zl=1007;var Ar=1008;var Ri=1009,Pf=1010,If=1011,js=1012,td=1013,Tr=1014,Ci=1015,ha=1016,ed=1017,nd=1018,gs=1020,Rf=35902,Lf=1021,Df=1022,ii=1023,Nf=1024,Of=1025,hs=1026,vs=1027,Uf=1028,id=1029,Ff=1030,rd=1031;var sd=1033,Lo=33776,Do=33777,No=33778,Oo=33779,Yc=35840,Vc=35841,Hc=35842,Xc=35843,$c=36196,qc=37492,Kc=37496,Zc=37808,Jc=37809,Qc=37810,jc=37811,th=37812,eh=37813,nh=37814,ih=37815,rh=37816,sh=37817,ah=37818,oh=37819,lh=37820,ch=37821,Uo=36492,hh=36494,dh=36495,kf=36283,uh=36284,fh=36285,ph=36286;var Fo=2300,_h=2301,Jl=2302,mu=2400,gu=2401,vu=2402;var Sg=3200,Ag=3201;var Bf=0,Tg=1,Ji="",Yn="srgb",bs="srgb-linear",pl="linear",Ie="srgb";var Hr=7680;var yu=519,bg=512,wg=513,Cg=514,Gf=515,Pg=516,Ig=517,Rg=518,Lg=519,xu=35044;var Eu="300 es",Pi=2e3,ko=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,ds=Math.PI/180,ta=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function Dg(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ng(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function Og(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function Ug(i,t=1){return t-Math.abs(ad(i,t*2)-t)}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gg(i,t){return i+Math.random()*(t-i)}function Wg(i){return i*(.5-Math.random())}function zg(i){i!==void 0&&(Mu=i);let t=Mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yg(i){return i*ds}function Vg(i){return i*ta}function Hg(i){return(i&i-1)===0&&i!==0}function Xg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $g(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qg(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),d=s((t+n)/2),u=a((t+n)/2),f=s((t-n)/2),p=a((t-n)/2),_=s((n-t)/2),y=a((n-t)/2);switch(r){case"XYX":i.set(o*u,c*f,c*p,o*d);break;case"YZY":i.set(c*p,o*u,c*f,o*d);break;case"ZXZ":i.set(c*f,c*p,o*u,o*d);break;case"XZX":i.set(o*u,c*y,c*_,o*d);break;case"YXY":i.set(c*_,o*u,c*y,o*d);break;case"ZYZ":i.set(c*y,c*_,o*u,o*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wf={DEG2RAD:ds,RAD2DEG:ta,generateUUID:Dr,clamp:en,euclideanModulo:ad,mapLinear:Dg,inverseLerp:Ng,lerp:qs,damp:Og,pingpong:Ug,smoothstep:Fg,smootherstep:kg,randInt:Bg,randFloat:Gg,randFloatSpread:Wg,seededRandom:zg,degToRad:Yg,radToDeg:Vg,isPowerOfTwo:Hg,ceilPowerOfTwo:Xg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:qg,normalize:_n,denormalize:ss},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,r,s,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,d)}set(t,e,n,r,s,a,o,c,d){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],f=n[7],p=n[2],_=n[5],y=n[8],x=r[0],m=r[3],g=r[6],C=r[1],A=r[4],S=r[7],B=r[2],L=r[5],I=r[8];return s[0]=a*x+o*C+c*B,s[3]=a*m+o*A+c*L,s[6]=a*g+o*S+c*I,s[1]=d*x+u*C+f*B,s[4]=d*m+u*A+f*L,s[7]=d*g+u*S+f*I,s[2]=p*x+_*C+y*B,s[5]=p*m+_*A+y*L,s[8]=p*g+_*S+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],d=t[7],u=t[8];return e*a*u-e*o*d-n*s*u+n*o*c+r*s*d-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],d=t[7],u=t[8],f=u*a-o*d,p=o*c-u*s,_=d*s-a*c,y=e*f+n*p+r*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return t[0]=f*x,t[1]=(r*d-u*n)*x,t[2]=(o*n-r*a)*x,t[3]=p*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-o*e)*x,t[6]=_*x,t[7]=(n*c-d*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*o)+a+t,-r*d,r*c,-r*(-d*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new he;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kg(){let i=Bo("canvas");return i.style.display="block",i}var Su={};function Xs(i){i in Su||(Su[i]=!0,console.warn(i))}function Zg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Jg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Au=[.64,.33,.3,.6,.15,.06],Tu=[.2126,.7152,.0722],bu=[.3127,.329],wu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[bs]:{primaries:Au,whitePoint:bu,transfer:pl,toXYZ:wu,fromXYZ:Cu,luminanceCoefficients:Tu,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:Au,whitePoint:bu,transfer:Ie,toXYZ:wu,fromXYZ:Cu,luminanceCoefficients:Tu,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});var Xr,mh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xr===void 0&&(Xr=Bo("canvas")),Xr.width=t.width,Xr.height=t.height;let n=Xr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ii(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jg=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(jl(r[a].image)):s.push(jl(r[a]))}else s=jl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t0=0,Hn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sr,r=Sr,s=di,a=Ar,o=ii,c=Ri,d=i.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Dr(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wc:t.x=t.x-Math.floor(t.x);break;case Sr:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wc:t.y=t.y-Math.floor(t.y);break;case Sr:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Cf;Hn.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,d=c[0],u=c[4],f=c[8],p=c[1],_=c[5],y=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(y+m)<.1&&Math.abs(d+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(d+1)/2,S=(_+1)/2,B=(g+1)/2,L=(u+p)/4,I=(f+x)/4,F=(y+m)/4;return A>S&&A>B?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=L/n,s=I/n):S>B?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=L/r,s=F/r):B<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(B),n=I/s,r=F/s),this.set(n,r,s,e),this}let C=Math.sqrt((m-y)*(m-y)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(C)<.001&&(C=1),this.x=(m-y)/C,this.y=(f-x)/C,this.z=(p-u)/C,this.w=Math.acos((d+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends gh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends Hn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends Hn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],d=n[r+1],u=n[r+2],f=n[r+3],p=s[a+0],_=s[a+1],y=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=d,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=_,t[e+2]=y,t[e+3]=x;return}if(f!==x||c!==p||d!==_||u!==y){let m=1-o,g=c*p+d*_+u*y+f*x,C=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let B=Math.sqrt(A),L=Math.atan2(B,g*C);m=Math.sin(m*L)/B,o=Math.sin(o*L)/B}let S=o*C;if(c=c*m+p*S,d=d*m+_*S,u=u*m+y*S,f=f*m+x*S,m===1-o){let B=1/Math.sqrt(c*c+d*d+u*u+f*f);c*=B,d*=B,u*=B,f*=B}}t[e]=c,t[e+1]=d,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],c=n[r+1],d=n[r+2],u=n[r+3],f=s[a],p=s[a+1],_=s[a+2],y=s[a+3];return t[e]=o*y+u*f+c*_-d*p,t[e+1]=c*y+u*p+d*f-o*_,t[e+2]=d*y+u*_+o*p-c*f,t[e+3]=u*y-o*f-c*p-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(r/2),f=o(s/2),p=c(n/2),_=c(r/2),y=c(s/2);switch(a){case"XYZ":this._x=p*u*f+d*_*y,this._y=d*_*f-p*u*y,this._z=d*u*y+p*_*f,this._w=d*u*f-p*_*y;break;case"YXZ":this._x=p*u*f+d*_*y,this._y=d*_*f-p*u*y,this._z=d*u*y-p*_*f,this._w=d*u*f+p*_*y;break;case"ZXY":this._x=p*u*f-d*_*y,this._y=d*_*f+p*u*y,this._z=d*u*y+p*_*f,this._w=d*u*f-p*_*y;break;case"ZYX":this._x=p*u*f-d*_*y,this._y=d*_*f+p*u*y,this._z=d*u*y-p*_*f,this._w=d*u*f+p*_*y;break;case"YZX":this._x=p*u*f+d*_*y,this._y=d*_*f+p*u*y,this._z=d*u*y-p*_*f,this._w=d*u*f-p*_*y;break;case"XZY":this._x=p*u*f-d*_*y,this._y=d*_*f-p*u*y,this._z=d*u*y+p*_*f,this._w=d*u*f+p*_*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],d=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(u-c)*_,this._y=(s-d)*_,this._z=(a-r)*_}else if(n>o&&n>f){let _=2*Math.sqrt(1+n-o-f);this._w=(u-c)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(s+d)/_}else if(o>f){let _=2*Math.sqrt(1+o-n-f);this._w=(s-d)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(c+u)/_}else{let _=2*Math.sqrt(1+f-n-o);this._w=(a-r)/_,this._x=(s+d)/_,this._y=(c+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,d=e._z,u=e._w;return this._x=n*u+a*o+r*d-s*c,this._y=r*u+a*c+s*o-n*d,this._z=s*u+a*d+n*c-r*o,this._w=a*u-n*o-r*c-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let _=1-e;return this._w=_*a+e*this._w,this._x=_*n+e*this._x,this._y=_*r+e*this._y,this._z=_*s+e*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),f=Math.sin((1-e)*u)/d,p=Math.sin(e*u)/d;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,d=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+c*d+a*f-o*u,this.y=n+c*u+o*d-s*f,this.z=r+c*f+s*u-a*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tc.copy(this).projectOnVector(t),this.sub(tc)}reflect(t){return this.sub(tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new z,Pu=new si,Ni=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(s,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),io.subVectors(this.max,Ws),$r.subVectors(t.a,Ws),qr.subVectors(t.b,Ws),Kr.subVectors(t.c,Ws),Hi.subVectors(qr,$r),Xi.subVectors(Kr,qr),pr.subVectors($r,Kr);let e=[0,-Hi.z,Hi.y,0,-Xi.z,Xi.y,0,-pr.z,pr.y,Hi.z,0,-Hi.x,Xi.z,0,-Xi.x,pr.z,0,-pr.x,-Hi.y,Hi.x,0,-Xi.y,Xi.x,0,-pr.y,pr.x,0];return!ec(e,$r,qr,Kr,io)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,$r,qr,Kr,io))?!1:(ro.crossVectors(Hi,Xi),e=[ro.x,ro.y,ro.z],ec(e,$r,qr,Kr,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new z,new z,new z,new z,new z,new z,new z,new z],jn=new z,no=new Ni,$r=new z,qr=new z,Kr=new z,Hi=new z,Xi=new z,pr=new z,Ws=new z,io=new z,ro=new z,_r=new z;function ec(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){_r.fromArray(i,s);let o=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),c=t.dot(_r),d=e.dot(_r),u=n.dot(_r);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var e0=new Ni,zs=new z,nc=new z,ys=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(nc)),this.expandByPoint(zs.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new z,ic=new z,so=new z,$i=new z,rc=new z,ao=new z,sc=new z,br=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ic.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(ic);let s=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=$i.dot(this.direction),c=-$i.dot(so),d=$i.lengthSq(),u=Math.abs(1-a*a),f,p,_,y;if(u>0)if(f=a*c-o,p=a*o-c,y=s*u,f>=0)if(p>=-y)if(p<=y){let x=1/u;f*=x,p*=x,_=f*(f+a*p+2*o)+p*(a*f+p+2*c)+d}else p=s,f=Math.max(0,-(a*p+o)),_=-f*f+p*(p+2*c)+d;else p=-s,f=Math.max(0,-(a*p+o)),_=-f*f+p*(p+2*c)+d;else p<=-y?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-c),s),_=-f*f+p*(p+2*c)+d):p<=y?(f=0,p=Math.min(Math.max(-s,-c),s),_=p*(p+2*c)+d):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-c),s),_=-f*f+p*(p+2*c)+d);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),_=-f*f+p*(p+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ic).addScaledVector(so,p),_}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c,d=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return d>=0?(n=(t.min.x-p.x)*d,r=(t.max.x-p.x)*d):(n=(t.max.x-p.x)*d,r=(t.min.x-p.x)*d),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,r,s){rc.subVectors(e,t),ao.subVectors(n,t),sc.crossVectors(rc,ao);let a=this.direction.dot(sc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);let c=o*this.direction.dot(ao.crossVectors($i,ao));if(c<0)return null;let d=o*this.direction.dot(rc.cross($i));if(d<0||c+d>a)return null;let u=-o*$i.dot(sc);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(t,e,n,r,s,a,o,c,d,u,f,p,_,y,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,d,u,f,p,_,y,x,m)}set(t,e,n,r,s,a,o,c,d,u,f,p,_,y,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=d,g[6]=u,g[10]=f,g[14]=p,g[3]=_,g[7]=y,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Zr.setFromMatrixColumn(t,0).length(),s=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=a*u,_=a*f,y=o*u,x=o*f;e[0]=c*u,e[4]=-c*f,e[8]=d,e[1]=_+y*d,e[5]=p-x*d,e[9]=-o*c,e[2]=x-p*d,e[6]=y+_*d,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,_=c*f,y=d*u,x=d*f;e[0]=p+x*o,e[4]=y*o-_,e[8]=a*d,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=_*o-y,e[6]=x+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,_=c*f,y=d*u,x=d*f;e[0]=p-x*o,e[4]=-a*f,e[8]=y+_*o,e[1]=_+y*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*d,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,_=a*f,y=o*u,x=o*f;e[0]=c*u,e[4]=y*d-_,e[8]=p*d+x,e[1]=c*f,e[5]=x*d+p,e[9]=_*d-y,e[2]=-d,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,_=a*d,y=o*c,x=o*d;e[0]=c*u,e[4]=x-p*f,e[8]=y*f+_,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-d*u,e[6]=_*f+y,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*c,_=a*d,y=o*c,x=o*d;e[0]=c*u,e[4]=-f,e[8]=d*u,e[1]=p*f+x,e[5]=a*u,e[9]=_*f-y,e[2]=y*f-_,e[6]=o*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let r=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),qi.crossVectors(n,Nn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),qi.crossVectors(n,Nn)),qi.normalize(),oo.crossVectors(Nn,qi),r[0]=qi.x,r[4]=oo.x,r[8]=Nn.x,r[1]=qi.y,r[5]=oo.y,r[9]=Nn.y,r[2]=qi.z,r[6]=oo.z,r[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],f=n[5],p=n[9],_=n[13],y=n[2],x=n[6],m=n[10],g=n[14],C=n[3],A=n[7],S=n[11],B=n[15],L=r[0],I=r[4],F=r[8],R=r[12],b=r[1],U=r[5],J=r[9],X=r[13],q=r[2],lt=r[6],Q=r[10],ft=r[14],tt=r[3],gt=r[7],Pt=r[11],Dt=r[15];return s[0]=a*L+o*b+c*q+d*tt,s[4]=a*I+o*U+c*lt+d*gt,s[8]=a*F+o*J+c*Q+d*Pt,s[12]=a*R+o*X+c*ft+d*Dt,s[1]=u*L+f*b+p*q+_*tt,s[5]=u*I+f*U+p*lt+_*gt,s[9]=u*F+f*J+p*Q+_*Pt,s[13]=u*R+f*X+p*ft+_*Dt,s[2]=y*L+x*b+m*q+g*tt,s[6]=y*I+x*U+m*lt+g*gt,s[10]=y*F+x*J+m*Q+g*Pt,s[14]=y*R+x*X+m*ft+g*Dt,s[3]=C*L+A*b+S*q+B*tt,s[7]=C*I+A*U+S*lt+B*gt,s[11]=C*F+A*J+S*Q+B*Pt,s[15]=C*R+A*X+S*ft+B*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],d=t[13],u=t[2],f=t[6],p=t[10],_=t[14],y=t[3],x=t[7],m=t[11],g=t[15];return y*(+s*c*f-r*d*f-s*o*p+n*d*p+r*o*_-n*c*_)+x*(+e*c*_-e*d*p+s*a*p-r*a*_+r*d*u-s*c*u)+m*(+e*d*f-e*o*_-s*a*f+n*a*_+s*o*u-n*d*u)+g*(-r*o*u-e*c*f+e*o*p+r*a*f-n*a*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],d=t[7],u=t[8],f=t[9],p=t[10],_=t[11],y=t[12],x=t[13],m=t[14],g=t[15],C=f*m*d-x*p*d+x*c*_-o*m*_-f*c*g+o*p*g,A=y*p*d-u*m*d-y*c*_+a*m*_+u*c*g-a*p*g,S=u*x*d-y*f*d+y*o*_-a*x*_-u*o*g+a*f*g,B=y*f*c-u*x*c-y*o*p+a*x*p+u*o*m-a*f*m,L=e*C+n*A+r*S+s*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return t[0]=C*I,t[1]=(x*p*s-f*m*s-x*r*_+n*m*_+f*r*g-n*p*g)*I,t[2]=(o*m*s-x*c*s+x*r*d-n*m*d-o*r*g+n*c*g)*I,t[3]=(f*c*s-o*p*s-f*r*d+n*p*d+o*r*_-n*c*_)*I,t[4]=A*I,t[5]=(u*m*s-y*p*s+y*r*_-e*m*_-u*r*g+e*p*g)*I,t[6]=(y*c*s-a*m*s-y*r*d+e*m*d+a*r*g-e*c*g)*I,t[7]=(a*p*s-u*c*s+u*r*d-e*p*d-a*r*_+e*c*_)*I,t[8]=S*I,t[9]=(y*f*s-u*x*s-y*n*_+e*x*_+u*n*g-e*f*g)*I,t[10]=(a*x*s-y*o*s+y*n*d-e*x*d-a*n*g+e*o*g)*I,t[11]=(u*o*s-a*f*s-u*n*d+e*f*d+a*n*_-e*o*_)*I,t[12]=B*I,t[13]=(u*x*r-y*f*r+y*n*p-e*x*p-u*n*m+e*f*m)*I,t[14]=(y*o*r-a*x*r-y*n*c+e*x*c+a*n*m-e*o*m)*I,t[15]=(a*f*r-u*o*r+u*n*c-e*f*c-a*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*c,d*c+r*o,0,d*o+r*c,u*o+n,u*c-r*a,0,d*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,d=s+s,u=a+a,f=o+o,p=s*d,_=s*u,y=s*f,x=a*u,m=a*f,g=o*f,C=c*d,A=c*u,S=c*f,B=n.x,L=n.y,I=n.z;return r[0]=(1-(x+g))*B,r[1]=(_+S)*B,r[2]=(y-A)*B,r[3]=0,r[4]=(_-S)*L,r[5]=(1-(p+g))*L,r[6]=(m+C)*L,r[7]=0,r[8]=(y+A)*I,r[9]=(m-C)*I,r[10]=(1-(p+x))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Zr.set(r[0],r[1],r[2]).length(),a=Zr.set(r[4],r[5],r[6]).length(),o=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ti.copy(this);let d=1/s,u=1/a,f=1/o;return ti.elements[0]*=d,ti.elements[1]*=d,ti.elements[2]*=d,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Pi){let c=this.elements,d=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r),_,y;if(o===Pi)_=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===ko)_=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Pi){let c=this.elements,d=1/(e-t),u=1/(n-r),f=1/(a-s),p=(e+t)*d,_=(n+r)*u,y,x;if(o===Pi)y=(a+s)*f,x=-2*f;else if(o===ko)y=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=x,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new z,ti=new Be,n0=new z(0,0,0),i0=new z(1,1,1),qi=new z,oo=new z,Nn=new z,Iu=new Be,Ru=new si,ui=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],d=r[5],u=r[9],f=r[2],p=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Lu=new z,Jr=new si,Ai=new Be,lo=new z,Ys=new z,s0=new z,a0=new si,Du=new z(1,0,0),Nu=new z(0,1,0),Ou=new z(0,0,1),Uu={type:"added"},o0={type:"removed"},Qr={type:"childadded",child:null},ac={type:"childremoved",child:null},fn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new ui,n=new si,r=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new he}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ys,lo,this.up):Ai.lookAt(lo,Ys,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(Ai),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let f=c[d];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),d=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),_=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),_.length>0&&(n.animations=_),y.length>0&&(n.nodes=y)}return n.object=r,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};fn.DEFAULT_UP=new z(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new z,Ti=new z,oc=new z,bi=new z,jr=new z,ts=new z,Fu=new z,lc=new z,cc=new z,hc=new z,dc=new Ye,uc=new Ye,fc=new Ye,Qi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ei.subVectors(t,e),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ei.subVectors(r,e),Ti.subVectors(n,e),oc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ti),c=ei.dot(oc),d=Ti.dot(Ti),u=Ti.dot(oc),f=a*d-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,_=(d*c-o*u)*p,y=(a*u-o*c)*p;return s.set(1-_-y,y,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return dc.setScalar(0),uc.setScalar(0),fc.setScalar(0),dc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(dc,s.x),a.addScaledVector(uc,s.y),a.addScaledVector(fc,s.z),a}static isFrontFacing(t,e,n,r){return ei.subVectors(n,e),Ti.subVectors(t,e),ei.cross(Ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;jr.subVectors(r,n),ts.subVectors(s,n),lc.subVectors(t,n);let c=jr.dot(lc),d=ts.dot(lc);if(c<=0&&d<=0)return e.copy(n);cc.subVectors(t,r);let u=jr.dot(cc),f=ts.dot(cc);if(u>=0&&f<=u)return e.copy(r);let p=c*f-u*d;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(jr,a);hc.subVectors(t,s);let _=jr.dot(hc),y=ts.dot(hc);if(y>=0&&_<=y)return e.copy(s);let x=_*d-c*y;if(x<=0&&d>=0&&y<=0)return o=d/(d-y),e.copy(n).addScaledVector(ts,o);let m=u*y-_*f;if(m<=0&&f-u>=0&&_-y>=0)return Fu.subVectors(s,r),o=(f-u)/(f-u+(_-y)),e.copy(r).addScaledVector(Fu,o);let g=1/(m+x+p);return a=x*g,o=p*g,e.copy(n).addScaledVector(jr,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},co={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=xe.workingColorSpace){if(t=ad(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=pc(a,s,t+1/3),this.g=pc(a,s,t),this.b=pc(a,s,t-1/3)}return xe.toWorkingColorSpace(this,r),this}setStyle(t,e=Yn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return xe.fromWorkingColorSpace(un.copy(this),t),Math.round(en(un.r*255,0,255))*65536+Math.round(en(un.g*255,0,255))*256+Math.round(en(un.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(un.copy(this),e);let n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let f=a-o;switch(d=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Yn){xe.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,r=un.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(co);let n=qs(Ki.h,co.h,e),r=qs(Ki.s,co.s,e),s=qs(Ki.l,co.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new pe;pe.NAMES=Yf;var l0=0,nr=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Dr(),this.name="",this.blending=cs,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Rc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==er&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Rc&&(n.blendDst=this.blendDst),this.blendEquation!==Er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xs=class extends nr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new z,ho=new Ct,Vn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),r=_n(r,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xu&&(t.usage=this.usage),t}};var zo=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},c0=0,zn=new Be,_c=new fn,es=new z,On=new Ni,Vs=new Ni,tn=new z,An=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?Yo:zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{for(let n=0,r=e.count;n<r;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];On.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(On.min,Vs.min),On.expandByPoint(tn),tn.addVectors(On.max,Vs.max),On.expandByPoint(tn)):(On.expandByPoint(Vs.min),On.expandByPoint(Vs.max))}On.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)tn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(tn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)tn.fromBufferAttribute(o,d),c&&(es.fromBufferAttribute(t,d),tn.add(es)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new z,c[F]=new z;let d=new z,u=new z,f=new z,p=new Ct,_=new Ct,y=new Ct,x=new z,m=new z;function g(F,R,b){d.fromBufferAttribute(n,F),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,b),p.fromBufferAttribute(s,F),_.fromBufferAttribute(s,R),y.fromBufferAttribute(s,b),u.sub(d),f.sub(d),_.sub(p),y.sub(p);let U=1/(_.x*y.y-y.x*_.y);isFinite(U)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(U),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(U),o[F].add(x),o[R].add(x),o[b].add(x),c[F].add(m),c[R].add(m),c[b].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,R=C.length;F<R;++F){let b=C[F],U=b.start,J=b.count;for(let X=U,q=U+J;X<q;X+=3)g(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new z,S=new z,B=new z,L=new z;function I(F){B.fromBufferAttribute(r,F),L.copy(B);let R=o[F];A.copy(R),A.sub(B.multiplyScalar(B.dot(R))).normalize(),S.crossVectors(L,R);let U=S.dot(c[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,U)}for(let F=0,R=C.length;F<R;++F){let b=C[F],U=b.start,J=b.count;for(let X=U,q=U+J;X<q;X+=3)I(t.getX(X+0)),I(t.getX(X+1)),I(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,_=n.count;p<_;p++)n.setXYZ(p,0,0,0);let r=new z,s=new z,a=new z,o=new z,c=new z,d=new z,u=new z,f=new z;if(t)for(let p=0,_=t.count;p<_;p+=3){let y=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,m),o.add(u),c.add(u),d.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let p=0,_=e.count;p<_;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,c){let d=o.array,u=o.itemSize,f=o.normalized,p=new d.constructor(c.length*u),_=0,y=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?_=c[x]*o.data.stride+o.offset:_=c[x]*u;for(let g=0;g<u;g++)p[y++]=d[_++]}return new Vn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],d=t(c,n);e.setAttribute(o,d)}let s=this.morphAttributes;for(let o in s){let c=[],d=s[o];for(let u=0,f=d.length;u<f;u++){let p=d[u],_=t(p,n);c.push(_)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let d=n[c];t.data.attributes[c]=d.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let f=0,p=d.length;f<p;f++){let _=d[f];u.push(_.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(e))}let s=t.morphAttributes;for(let d in s){let u=[],f=s[d];for(let p=0,_=f.length;p<_;p++)u.push(f[p].clone(e));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let d=0,u=a.length;d<u;d++){let f=a[d];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new Be,mr=new br,uo=new ys,Bu=new z,fo=new z,po=new z,_o=new z,mc=new z,mo=new z,Gu=new z,go=new z,Mn=class extends fn{constructor(t=new An,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){mo.set(0,0,0);for(let c=0,d=s.length;c<d;c++){let u=o[c],f=s[c];u!==0&&(mc.fromBufferAttribute(f,t),a?mo.addScaledVector(mc,u):mo.addScaledVector(mc.sub(e),u))}e.add(mo)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),mr.copy(t.ray).recast(t.near),!(uo.containsPoint(mr.origin)===!1&&(mr.intersectSphere(uo,Bu)===null||mr.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(ku.copy(s).invert(),mr.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,_=s.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,x=p.length;y<x;y++){let m=p[y],g=a[m.materialIndex],C=Math.max(m.start,_.start),A=Math.min(o.count,Math.min(m.start+m.count,_.start+_.count));for(let S=C,B=A;S<B;S+=3){let L=o.getX(S),I=o.getX(S+1),F=o.getX(S+2);r=vo(this,g,t,n,d,u,f,L,I,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let y=Math.max(0,_.start),x=Math.min(o.count,_.start+_.count);for(let m=y,g=x;m<g;m+=3){let C=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);r=vo(this,a,t,n,d,u,f,C,A,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,x=p.length;y<x;y++){let m=p[y],g=a[m.materialIndex],C=Math.max(m.start,_.start),A=Math.min(c.count,Math.min(m.start+m.count,_.start+_.count));for(let S=C,B=A;S<B;S+=3){let L=S,I=S+1,F=S+2;r=vo(this,g,t,n,d,u,f,L,I,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let y=Math.max(0,_.start),x=Math.min(c.count,_.start+_.count);for(let m=y,g=x;m<g;m+=3){let C=m,A=m+1,S=m+2;r=vo(this,a,t,n,d,u,f,C,A,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function h0(i,t,e,n,r,s,a,o){let c;if(t.side===Sn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===er,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(go);return d<e.near||d>e.far?null:{distance:d,point:go.clone(),object:i}}function vo(i,t,e,n,r,s,a,o,c,d){i.getVertexPosition(o,fo),i.getVertexPosition(c,po),i.getVertexPosition(d,_o);let u=h0(i,t,e,n,fo,po,_o,Gu);if(u){let f=new z;Qi.getBarycoord(Gu,fo,po,_o,f),r&&(u.uv=Qi.getInterpolatedAttribute(r,o,c,d,f,new Ct)),s&&(u.uv1=Qi.getInterpolatedAttribute(s,o,c,d,f,new Ct)),a&&(u.normal=Qi.getInterpolatedAttribute(a,o,c,d,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:d,normal:new z,materialIndex:0};Qi.getNormal(fo,po,_o,p.normal),u.face=p,u.barycoord=f}return u}var na=class i extends An{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],d=[],u=[],f=[],p=0,_=0;y("z","y","x",-1,-1,n,e,t,a,s,0),y("z","y","x",1,-1,n,e,-t,a,s,1),y("x","z","y",1,1,t,n,e,r,a,2),y("x","z","y",1,-1,t,n,-e,r,a,3),y("x","y","z",1,-1,t,e,n,r,s,4),y("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function y(x,m,g,C,A,S,B,L,I,F,R){let b=S/I,U=B/F,J=S/2,X=B/2,q=L/2,lt=I+1,Q=F+1,ft=0,tt=0,gt=new z;for(let Pt=0;Pt<Q;Pt++){let Dt=Pt*U-X;for(let Qt=0;Qt<lt;Qt++){let oe=Qt*b-J;gt[x]=oe*C,gt[m]=Dt*A,gt[g]=q,d.push(gt.x,gt.y,gt.z),gt[x]=0,gt[m]=0,gt[g]=L>0?1:-1,u.push(gt.x,gt.y,gt.z),f.push(Qt/I),f.push(1-Pt/F),ft+=1}}for(let Pt=0;Pt<F;Pt++)for(let Dt=0;Dt<I;Dt++){let Qt=p+Dt+lt*Pt,oe=p+Dt+lt*(Pt+1),nt=p+(Dt+1)+lt*(Pt+1),j=p+(Dt+1)+lt*Pt;c.push(Qt,oe,j),c.push(oe,nt,j),tt+=6}o.addGroup(_,tt,R),_+=tt,p+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let r in n)t[r]=n[r]}return t}function d0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var u0={clone:Es,merge:mn},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends nr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=d0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new z,Wu=new Ct,zu=new Ct,Un=class extends Vo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,zu),e.subVectors(zu,Wu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,yh=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(ns,is,t,e);r.layers=this.layers,this.add(r);let s=new Un(ns,is,t,e);s.layers=this.layers,this.add(s);let a=new Un(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Un(ns,is,t,e);o.layers=this.layers,this.add(o);let c=new Un(ns,is,t,e);c.layers=this.layers,this.add(c);let d=new Un(ns,is,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(let d of e)this.remove(d);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,d,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,d),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,_),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ho=class extends Hn{constructor(t,e,n,r,s,a,o,c,d,u){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,r,s,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ho(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new na(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ji});s.uniforms.tEquirect.value=e;let a=new Mn(r,s),o=e.minFilter;return e.minFilter===Ar&&(e.minFilter=di),new yh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},gc=new z,_0=new z,m0=new he,Fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=gc.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),r=this.coplanarPoint(gc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new ys,yo=new z,ia=class{constructor(t=new Fn,e=new Fn,n=new Fn,r=new Fn,s=new Fn,a=new Fn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){let n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],d=r[4],u=r[5],f=r[6],p=r[7],_=r[8],y=r[9],x=r[10],m=r[11],g=r[12],C=r[13],A=r[14],S=r[15];if(n[0].setComponents(c-s,p-d,m-_,S-g).normalize(),n[1].setComponents(c+s,p+d,m+_,S+g).normalize(),n[2].setComponents(c+a,p+u,m+y,S+C).normalize(),n[3].setComponents(c-a,p-u,m-y,S-C).normalize(),n[4].setComponents(c-o,p-f,m-x,S-A).normalize(),e===Pi)n[5].setComponents(c+o,p+f,m+x,S+A).normalize();else if(e===ko)n[5].setComponents(o,f,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(yo.x=r.normal.x>0?t.max.x:t.min.x,yo.y=r.normal.y>0?t.max.y:t.min.y,yo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hf(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function g0(i){let t=new WeakMap;function e(o,c){let d=o.array,u=o.usage,f=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),o.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,d){let u=c.array,f=c.updateRanges;if(i.bindBuffer(d,o),f.length===0)i.bufferSubData(d,0,u);else{f.sort((_,y)=>_.start-y.start);let p=0;for(let _=1;_<f.length;_++){let y=f[p],x=f[_];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,f[p]=x)}f.length=p+1;for(let _=0,y=f.length;_<y;_++){let x=f[_];i.bufferSubData(d,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=t.get(o);if(d===void 0)t.set(o,e(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:s,update:a}}var Xo=class i extends An{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),d=o+1,u=c+1,f=t/o,p=e/c,_=[],y=[],x=[],m=[];for(let g=0;g<u;g++){let C=g*p-a;for(let A=0;A<d;A++){let S=A*f-s;y.push(S,-C,0),x.push(0,0,1),m.push(A/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<o;C++){let A=C+d*g,S=C+d*(g+1),B=C+1+d*(g+1),L=C+1+d*g;_.push(A,S,L),_.push(S,B,L)}this.setIndex(_),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wv=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gv=`#ifdef USE_NORMALMAP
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
#endif`,Wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ty=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Oy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Yy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:x0,alphamap_pars_fragment:E0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:A0,aomap_pars_fragment:T0,batching_pars_vertex:b0,batching_vertex:w0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:I0,iridescence_fragment:R0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:k0,color_pars_vertex:B0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:X0,emissivemap_pars_fragment:$0,colorspace_fragment:q0,colorspace_pars_fragment:K0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:hv,envmap_vertex:tv,fog_vertex:ev,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:rv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:dv,lights_toon_pars_fragment:uv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:_v,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:vv,lights_fragment_end:yv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:Sv,map_fragment:Av,map_pars_fragment:Tv,map_particle_fragment:bv,map_particle_pars_fragment:wv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Rv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Nv,normal_fragment_begin:Ov,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:kv,normal_vertex:Bv,normalmap_pars_fragment:Gv,clearcoat_normal_fragment_begin:Wv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:Vv,opaque_fragment:Hv,packing:Xv,premultiplied_alpha_fragment:$v,project_vertex:qv,dithering_fragment:Kv,dithering_pars_fragment:Zv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:ty,shadowmap_vertex:ey,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:ry,skinning_vertex:sy,skinnormal_vertex:ay,specularmap_fragment:oy,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:dy,transmission_pars_fragment:uy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:_y,worldpos_vertex:my,background_vert:gy,background_frag:vy,backgroundCube_vert:yy,backgroundCube_frag:xy,cube_vert:Ey,cube_frag:My,depth_vert:Sy,depth_frag:Ay,distanceRGBA_vert:Ty,distanceRGBA_frag:by,equirect_vert:wy,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ry,meshbasic_frag:Ly,meshlambert_vert:Dy,meshlambert_frag:Ny,meshmatcap_vert:Oy,meshmatcap_frag:Uy,meshnormal_vert:Fy,meshnormal_frag:ky,meshphong_vert:By,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:zy,meshtoon_vert:Yy,meshtoon_frag:Vy,points_vert:Hy,points_frag:Xy,shadow_vert:$y,shadow_frag:qy,sprite_vert:Ky,sprite_frag:Zy},Ot={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},hi={basic:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:mn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:mn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:mn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:mn([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:mn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:mn([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:mn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:mn([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:mn([Ot.common,Ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:mn([Ot.lights,Ot.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var xo={r:0,b:0,g:0},vr=new ui,Jy=new Be;function Qy(i,t,e,n,r,s,a){let o=new pe(0),c=s===!0?0:1,d,u,f=null,p=0,_=null;function y(C){let A=C.isScene===!0?C.background:null;return A&&A.isTexture&&(A=(C.backgroundBlurriness>0?e:t).get(A)),A}function x(C){let A=!1,S=y(C);S===null?g(o,c):S&&S.isColor&&(g(S,1),A=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(C,A){let S=y(A);S&&(S.isCubeTexture||S.mapping===fl)?(u===void 0&&(u=new Mn(new na(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Es(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),vr.copy(A.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(vr)),u.material.toneMapped=xe.getTransfer(S.colorSpace)!==Ie,(f!==S||p!==S.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,_=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(d===void 0&&(d=new Mn(new Xo(2,2),new fi({name:"BackgroundMaterial",uniforms:Es(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=S,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.toneMapped=xe.getTransfer(S.colorSpace)!==Ie,S.matrixAutoUpdate===!0&&S.updateMatrix(),d.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,f=S,p=S.version,_=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null))}function g(C,A){C.getRGB(xo,Vf(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(C,A=1){o.set(C),c=A,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,g(o,c)},render:x,addToRenderList:m}}function jy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(b,U,J,X,q){let lt=!1,Q=f(X,J,U);s!==Q&&(s=Q,d(s.object)),lt=_(b,X,J,q),lt&&y(b,X,J,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,S(b,U,J,X),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function d(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,U,J){let X=J.wireframe===!0,q=n[b.id];q===void 0&&(q={},n[b.id]=q);let lt=q[U.id];lt===void 0&&(lt={},q[U.id]=lt);let Q=lt[X];return Q===void 0&&(Q=p(c()),lt[X]=Q),Q}function p(b){let U=[],J=[],X=[];for(let q=0;q<e;q++)U[q]=0,J[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:X,object:b,attributes:{},index:null}}function _(b,U,J,X){let q=s.attributes,lt=U.attributes,Q=0,ft=J.getAttributes();for(let tt in ft)if(ft[tt].location>=0){let Pt=q[tt],Dt=lt[tt];if(Dt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Dt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Dt=b.instanceColor)),Pt===void 0||Pt.attribute!==Dt||Dt&&Pt.data!==Dt.data)return!0;Q++}return s.attributesNum!==Q||s.index!==X}function y(b,U,J,X){let q={},lt=U.attributes,Q=0,ft=J.getAttributes();for(let tt in ft)if(ft[tt].location>=0){let Pt=lt[tt];Pt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor));let Dt={};Dt.attribute=Pt,Pt&&Pt.data&&(Dt.data=Pt.data),q[tt]=Dt,Q++}s.attributes=q,s.attributesNum=Q,s.index=X}function x(){let b=s.newAttributes;for(let U=0,J=b.length;U<J;U++)b[U]=0}function m(b){g(b,0)}function g(b,U){let J=s.newAttributes,X=s.enabledAttributes,q=s.attributeDivisors;J[b]=1,X[b]===0&&(i.enableVertexAttribArray(b),X[b]=1),q[b]!==U&&(i.vertexAttribDivisor(b,U),q[b]=U)}function C(){let b=s.newAttributes,U=s.enabledAttributes;for(let J=0,X=U.length;J<X;J++)U[J]!==b[J]&&(i.disableVertexAttribArray(J),U[J]=0)}function A(b,U,J,X,q,lt,Q){Q===!0?i.vertexAttribIPointer(b,U,J,q,lt):i.vertexAttribPointer(b,U,J,X,q,lt)}function S(b,U,J,X){x();let q=X.attributes,lt=J.getAttributes(),Q=U.defaultAttributeValues;for(let ft in lt){let tt=lt[ft];if(tt.location>=0){let gt=q[ft];if(gt===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),gt!==void 0){let Pt=gt.normalized,Dt=gt.itemSize,Qt=t.get(gt);if(Qt===void 0)continue;let oe=Qt.buffer,nt=Qt.type,j=Qt.bytesPerElement,bt=nt===i.INT||nt===i.UNSIGNED_INT||gt.gpuType===td;if(gt.isInterleavedBufferAttribute){let ht=gt.data,Ht=ht.stride,qt=gt.offset;if(ht.isInstancedInterleavedBuffer){for(let $t=0;$t<tt.locationSize;$t++)g(tt.location+$t,ht.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let $t=0;$t<tt.locationSize;$t++)m(tt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let $t=0;$t<tt.locationSize;$t++)A(tt.location+$t,Dt/tt.locationSize,nt,Pt,Ht*j,(qt+Dt/tt.locationSize*$t)*j,bt)}else{if(gt.isInstancedBufferAttribute){for(let ht=0;ht<tt.locationSize;ht++)g(tt.location+ht,gt.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ht=0;ht<tt.locationSize;ht++)m(tt.location+ht);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ht=0;ht<tt.locationSize;ht++)A(tt.location+ht,Dt/tt.locationSize,nt,Pt,Dt*j,Dt/tt.locationSize*ht*j,bt)}}else if(Q!==void 0){let Pt=Q[ft];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(tt.location,Pt);break;case 3:i.vertexAttrib3fv(tt.location,Pt);break;case 4:i.vertexAttrib4fv(tt.location,Pt);break;default:i.vertexAttrib1fv(tt.location,Pt)}}}}C()}function B(){F();for(let b in n){let U=n[b];for(let J in U){let X=U[J];for(let q in X)u(X[q].object),delete X[q];delete U[J]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;let U=n[b.id];for(let J in U){let X=U[J];for(let q in X)u(X[q].object),delete X[q];delete U[J]}delete n[b.id]}function I(b){for(let U in n){let J=n[U];if(J[b.id]===void 0)continue;let X=J[b.id];for(let q in X)u(X[q].object),delete X[q];delete J[b.id]}}function F(){R(),a=!0,s!==r&&(s=r,d(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:C}}function tx(i,t,e){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),e.update(u,n,1)}function a(d,u,f){f!==0&&(i.drawArraysInstanced(n,d,u,f),e.update(u,n,f))}function o(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,f);let _=0;for(let y=0;y<f;y++)_+=u[y];e.update(_,n,1)}function c(d,u,f,p){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<d.length;y++)a(d[y],u[y],p[y]);else{_.multiDrawArraysInstancedWEBGL(n,d,0,u,0,p,0,f);let y=0;for(let x=0;x<f;x++)y+=u[x]*p[x];e.update(y,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ex(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==ii&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let F=I===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ri&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ci&&!F)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=y>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:_,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:B,maxSamples:L}}function nx(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Fn,o=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let _=f.length!==0||p||n!==0||r;return r=p,n=f.length,_},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,_){let y=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||y===null||y.length===0||s&&!m)s?u(null):d();else{let C=s?0:n,A=C*4,S=g.clippingState||null;c.value=S,S=u(y,p,A,_);for(let B=0;B!==A;++B)S[B]=e[B];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,_,y){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,y!==!0||m===null){let g=_+x*4,C=p.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,S=_;A!==x;++A,S+=4)a.copy(f[A]).applyMatrix4(C,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ix(i){let t=new WeakMap;function e(a,o){return o===Bc?a.mapping=_s:o===Gc&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bc||o===Gc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new xh(c.height);return d.fromEquirectangularTexture(i,a),t.set(a,d),a.addEventListener("dispose",r),e(d.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ms=class extends Vo{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},as=4,Yu=[.125,.215,.35,.446,.526,.582],Mr=20,vc=new Ms,Vu=new pe,yc=null,xc=0,Ec=0,Mc=!1,xr=(1+Math.sqrt(5))/2,rs=1/xr,Hu=[new z(-xr,rs,0),new z(xr,rs,0),new z(-rs,0,xr),new z(rs,0,xr),new z(0,xr,-rs),new z(0,xr,rs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,xc,Ec),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:ha,format:ii,colorSpace:bs,depthBuffer:!1},r=Xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(s)),this._blurMaterial=sx(s,t,e)}return r}_compileMaterial(t){let e=new Mn(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,r){let o=new Un(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Vu),u.toneMapping=tr,u.autoClear=!1;let _=new xs({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),y=new Mn(new na,_),x=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,x=!0):(_.color.copy(Vu),x=!0);for(let g=0;g<6;g++){let C=g%3;C===0?(o.up.set(0,c[g],0),o.lookAt(d[g],0,0)):C===1?(o.up.set(0,0,c[g]),o.lookAt(0,d[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,d[g]));let A=this._cubeSize;Eo(r,C*A,g>2?A:0,A,A),u.setRenderTarget(r),x&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===_s||t.mapping===ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let c=this._cubeSize;Eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hu[(r-s-1)%Hu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Mn(this._lodPlanes[r],d),p=d.uniforms,_=this._sizeLods[n]-1,y=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*Mr-1),x=s/y,m=isFinite(s)?1+Math.floor(u*x):Mr;m>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let g=[],C=0;for(let I=0;I<Mr;++I){let F=I/x,R=Math.exp(-F*F/2);g.push(R),I===0?C+=R:I<m&&(C+=2*R)}for(let I=0;I<g.length;I++)g[I]=g[I]/C;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:A}=this;p.dTheta.value=y,p.mipInt.value=A-n;let S=this._sizeLods[r],B=3*S*(r>A-as?r-A+as:0),L=4*(this._cubeSize-S);Eo(e,B,L,3*S,2*S),c.setRenderTarget(e),c.render(f,vc)}};function rx(i){let t=[],e=[],n=[],r=i,s=i-as+1+Yu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let c=1/o;a>i-as?c=Yu[a-i+as-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,f=1+d,p=[u,u,f,u,f,f,u,u,f,f,u,f],_=6,y=6,x=3,m=2,g=1,C=new Float32Array(x*y*_),A=new Float32Array(m*y*_),S=new Float32Array(g*y*_);for(let L=0;L<_;L++){let I=L%3*2/3-1,F=L>2?0:-1,R=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];C.set(R,x*y*L),A.set(p,m*y*L);let b=[L,L,L,L,L,L];S.set(b,g*y*L)}let B=new An;B.setAttribute("position",new Vn(C,x)),B.setAttribute("uv",new Vn(A,m)),B.setAttribute("faceIndex",new Vn(S,g)),t.push(B),r>as&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xu(i,t,e){let n=new Di(i,t,e);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function sx(i,t,e){let n=new Float32Array(Mr),r=new z(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:od(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function $u(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function qu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function od(){return`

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
	`}function ax(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===Bc||c===Gc,u=c===_s||c===ms;if(d||u){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new $o(i)),f=d?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let _=o.image;return d&&_&&_.height>0||u&&_&&r(_)?(e===null&&(e=new $o(i)),f=d?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function s(o){let c=o.target;c.removeEventListener("dispose",s);let d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function lx(i,t,e,n){let r={},s=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);for(let y in p.morphAttributes){let x=p.morphAttributes[y];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete r[p.id];let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let y in p)t.update(p[y],i.ARRAY_BUFFER);let _=f.morphAttributes;for(let y in _){let x=_[y];for(let m=0,g=x.length;m<g;m++)t.update(x[m],i.ARRAY_BUFFER)}}function d(f){let p=[],_=f.index,y=f.attributes.position,x=0;if(_!==null){let C=_.array;x=_.version;for(let A=0,S=C.length;A<S;A+=3){let B=C[A+0],L=C[A+1],I=C[A+2];p.push(B,L,L,I,I,B)}}else if(y!==void 0){let C=y.array;x=y.version;for(let A=0,S=C.length/3-1;A<S;A+=3){let B=A+0,L=A+1,I=A+2;p.push(B,L,L,I,I,B)}}else return;let m=new(zf(p)?Yo:zo)(p,1);m.version=x;let g=s.get(f);g&&t.remove(g),s.set(f,m)}function u(f){let p=s.get(f);if(p){let _=f.index;_!==null&&p.version<_.version&&d(f)}else d(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function cx(i,t,e){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,_){i.drawElements(n,_,s,p*a),e.update(_,n,1)}function d(p,_,y){y!==0&&(i.drawElementsInstanced(n,_,s,p*a,y),e.update(_,n,y))}function u(p,_,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,p,0,y);let m=0;for(let g=0;g<y;g++)m+=_[g];e.update(m,n,1)}function f(p,_,y,x){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p.length;g++)d(p[g]/a,_[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,_,0,s,p,0,x,0,y);let g=0;for(let C=0;C<y;C++)g+=_[C]*x[C];e.update(g,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function dx(i,t,e){let n=new WeakMap,r=new Ye;function s(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let R=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],A=0;_===!0&&(A=1),y===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,B=1;S>t.maxTextureSize&&(B=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let L=new Float32Array(S*B*4*f),I=new Wo(L,S,B,f);I.type=Ci,I.needsUpdate=!0;let F=A*4;for(let b=0;b<f;b++){let U=m[b],J=g[b],X=C[b],q=S*B*4*b;for(let lt=0;lt<U.count;lt++){let Q=lt*F;_===!0&&(r.fromBufferAttribute(U,lt),L[q+Q+0]=r.x,L[q+Q+1]=r.y,L[q+Q+2]=r.z,L[q+Q+3]=0),y===!0&&(r.fromBufferAttribute(J,lt),L[q+Q+4]=r.x,L[q+Q+5]=r.y,L[q+Q+6]=r.z,L[q+Q+7]=0),x===!0&&(r.fromBufferAttribute(X,lt),L[q+Q+8]=r.x,L[q+Q+9]=r.y,L[q+Q+10]=r.z,L[q+Q+11]=X.itemSize===4?r.w:1)}}p={count:f,texture:I,size:new Ct(S,B)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let x=0;x<d.length;x++)_+=d[x];let y=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function ux(i,t,e,n){let r=new WeakMap;function s(c){let d=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function a(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:a}}var qo=class extends Hn{constructor(t,e,n,r,s,a,o,c,d,u=hs){if(u!==hs&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hs&&(n=Tr),n===void 0&&u===vs&&(n=gs),super(null,r,s,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ri,this.minFilter=c!==void 0?c:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xf=new Hn,Ku=new qo(1,1),$f=new Wo,qf=new vh,Kf=new Ho,Zu=[],Ju=[],Qu=new Float32Array(16),ju=new Float32Array(9),tf=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Zu[r];if(s===void 0&&(s=new Float32Array(r),Zu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=Ju[t];e===void 0&&(e=new Int32Array(t),Ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),Ze(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;ju.set(n),i.uniformMatrix3fv(this.addr,!1,ju),Ze(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),Ze(e,n)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Cx(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ku.compareFunction=Gf,s=Ku):s=Xf,e.setTexture2D(t||s,r)}function Px(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||qf,r)}function Ix(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Kf,r)}function Rx(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$f,r)}function Lx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return _x;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return xx;case 35667:case 35671:return Ex;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return Ax;case 36294:return Tx;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Rx}}function Dx(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Ux(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Fx(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kx(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gx(i,t){i.uniform1iv(this.addr,t)}function Wx(i,t){i.uniform2iv(this.addr,t)}function zx(i,t){i.uniform3iv(this.addr,t)}function Yx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function Xx(i,t){i.uniform3uiv(this.addr,t)}function $x(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){let n=this.cache,r=t.length,s=_l(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Xf,s[a])}function Kx(i,t,e){let n=this.cache,r=t.length,s=_l(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||qf,s[a])}function Zx(i,t,e){let n=this.cache,r=t.length,s=_l(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Kf,s[a])}function Jx(i,t,e){let n=this.cache,r=t.length,s=_l(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||$f,s[a])}function Qx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ox;case 35666:return Ux;case 35674:return Fx;case 35675:return kx;case 35676:return Bx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return zx;case 35669:case 35673:return Yx;case 5125:return Vx;case 36294:return Hx;case 36295:return Xx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function ef(i,t){i.seq.push(t),i.map[t.id]=t}function jx(i,t,e){let n=i.name,r=n.length;for(Sc.lastIndex=0;;){let s=Sc.exec(n),a=Sc.lastIndex,o=s[1],c=s[2]==="]",d=s[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===r){ef(e,d===void 0?new Eh(o,i,t):new Mh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Sh(o),ef(e,f)),e=f}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);jx(s,a,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tE=37297,eE=0;function nE(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rf=new he;function iE(i){xe._getMatrix(rf,xe.workingColorSpace,i);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case pl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+nE(i.getShaderSource(t),a)}else return r}function rE(i,t){let e=iE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sE(i,t){let e;switch(t){case _g:e="Linear";break;case mg:e="Reinhard";break;case gg:e="Cineon";break;case vg:e="ACESFilmic";break;case xg:e="AgX";break;case Eg:e="Neutral";break;case yg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new z;function aE(){xe.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function lE(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cE(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $s(i){return i!==""}function af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function of(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(hE,uE)}var dE=new Map;function uE(i,t){let e=de[t];if(e===void 0){let n=dE.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ah(e)}var fE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(fE,pE)}function pE(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _E(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function mE(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case ms:t="ENVMAP_TYPE_CUBE";break;case fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gE(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function vE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wf:t="ENVMAP_BLENDING_MULTIPLY";break;case fg:t="ENVMAP_BLENDING_MIX";break;case pg:t="ENVMAP_BLENDING_ADD";break}return t}function yE(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xE(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=_E(e),d=mE(e),u=gE(e),f=vE(e),p=yE(e),_=oE(e),y=lE(s),x=r.createProgram(),m,g,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter($s).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter($s).join(`
`),g.length>0&&(g+=`
`)):(m=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),g=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tr?"#define TONE_MAPPING":"",e.toneMapping!==tr?de.tonemapping_pars_fragment:"",e.toneMapping!==tr?sE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,rE("linearToOutputTexel",e.outputColorSpace),aE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Ah(a),a=af(a,e),a=of(a,e),o=Ah(o),o=af(o,e),o=of(o,e),a=lf(a),o=lf(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=C+m+a,S=C+g+o,B=nf(r,r.VERTEX_SHADER,A),L=nf(r,r.FRAGMENT_SHADER,S);r.attachShader(x,B),r.attachShader(x,L),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(U){if(i.debug.checkShaderErrors){let J=r.getProgramInfoLog(x).trim(),X=r.getShaderInfoLog(B).trim(),q=r.getShaderInfoLog(L).trim(),lt=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,B,L);else{let ft=sf(r,B,"vertex"),tt=sf(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+ft+`
`+tt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(X===""||q==="")&&(Q=!1);Q&&(U.diagnostics={runnable:lt,programLog:J,vertexShader:{log:X,prefix:m},fragmentShader:{log:q,prefix:g}})}r.deleteShader(B),r.deleteShader(L),F=new fs(r,x),R=cE(r,x)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,tE)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eE++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=L,this}var EE=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=EE++,this.code=t,this.usedTimes=0}};function ME(i,t,e,n,r,s,a){let o=new ea,c=new Th,d=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,_=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(R){return d.add(R),R===0?"uv":`uv${R}`}function m(R,b,U,J,X){let q=J.fog,lt=X.geometry,Q=R.isMeshStandardMaterial?J.environment:null,ft=(R.isMeshStandardMaterial?e:t).get(R.envMap||Q),tt=ft&&ft.mapping===fl?ft.image.height:null,gt=y[R.type];R.precision!==null&&(_=r.getMaxPrecision(R.precision),_!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",_,"instead."));let Pt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Dt=Pt!==void 0?Pt.length:0,Qt=0;lt.morphAttributes.position!==void 0&&(Qt=1),lt.morphAttributes.normal!==void 0&&(Qt=2),lt.morphAttributes.color!==void 0&&(Qt=3);let oe,nt,j,bt;if(gt){let ue=hi[gt];oe=ue.vertexShader,nt=ue.fragmentShader}else oe=R.vertexShader,nt=R.fragmentShader,c.update(R),j=c.getVertexShaderID(R),bt=c.getFragmentShaderID(R);let ht=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),qt=X.isInstancedMesh===!0,$t=X.isBatchedMesh===!0,Tt=!!R.map,ot=!!R.matcap,dt=!!ft,O=!!R.aoMap,yt=!!R.lightMap,pt=!!R.bumpMap,Ut=!!R.normalMap,At=!!R.displacementMap,te=!!R.emissiveMap,Ft=!!R.metalnessMap,N=!!R.roughnessMap,w=R.anisotropy>0,$=R.clearcoat>0,rt=R.dispersion>0,ut=R.iridescence>0,st=R.sheen>0,Yt=R.transmission>0,Rt=w&&!!R.anisotropyMap,Nt=$&&!!R.clearcoatMap,ae=$&&!!R.clearcoatNormalMap,at=$&&!!R.clearcoatRoughnessMap,Gt=ut&&!!R.iridescenceMap,Zt=ut&&!!R.iridescenceThicknessMap,Jt=st&&!!R.sheenColorMap,kt=st&&!!R.sheenRoughnessMap,ce=!!R.specularMap,ee=!!R.specularColorMap,ge=!!R.specularIntensityMap,W=Yt&&!!R.transmissionMap,It=Yt&&!!R.thicknessMap,et=!!R.gradientMap,ct=!!R.alphaMap,wt=R.alphaTest>0,Lt=!!R.alphaHash,Et=!!R.extensions,Pe=tr;R.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let Fe={shaderID:gt,shaderType:R.type,shaderName:R.name,vertexShader:oe,fragmentShader:nt,defines:R.defines,customVertexShaderID:j,customFragmentShaderID:bt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:_,batching:$t,batchingColor:$t&&X._colorsTexture!==null,instancing:qt,instancingColor:qt&&X.instanceColor!==null,instancingMorph:qt&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:bs,alphaToCoverage:!!R.alphaToCoverage,map:Tt,matcap:ot,envMap:dt,envMapMode:dt&&ft.mapping,envMapCubeUVHeight:tt,aoMap:O,lightMap:yt,bumpMap:pt,normalMap:Ut,displacementMap:p&&At,emissiveMap:te,normalMapObjectSpace:Ut&&R.normalMapType===Tg,normalMapTangentSpace:Ut&&R.normalMapType===Bf,metalnessMap:Ft,roughnessMap:N,anisotropy:w,anisotropyMap:Rt,clearcoat:$,clearcoatMap:Nt,clearcoatNormalMap:ae,clearcoatRoughnessMap:at,dispersion:rt,iridescence:ut,iridescenceMap:Gt,iridescenceThicknessMap:Zt,sheen:st,sheenColorMap:Jt,sheenRoughnessMap:kt,specularMap:ce,specularColorMap:ee,specularIntensityMap:ge,transmission:Yt,transmissionMap:W,thicknessMap:It,gradientMap:et,opaque:R.transparent===!1&&R.blending===cs&&R.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:Lt,combine:R.combine,mapUv:Tt&&x(R.map.channel),aoMapUv:O&&x(R.aoMap.channel),lightMapUv:yt&&x(R.lightMap.channel),bumpMapUv:pt&&x(R.bumpMap.channel),normalMapUv:Ut&&x(R.normalMap.channel),displacementMapUv:At&&x(R.displacementMap.channel),emissiveMapUv:te&&x(R.emissiveMap.channel),metalnessMapUv:Ft&&x(R.metalnessMap.channel),roughnessMapUv:N&&x(R.roughnessMap.channel),anisotropyMapUv:Rt&&x(R.anisotropyMap.channel),clearcoatMapUv:Nt&&x(R.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&x(R.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(R.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(R.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(R.sheenRoughnessMap.channel),specularMapUv:ce&&x(R.specularMap.channel),specularColorMapUv:ee&&x(R.specularColorMap.channel),specularIntensityMapUv:ge&&x(R.specularIntensityMap.channel),transmissionMapUv:W&&x(R.transmissionMap.channel),thicknessMapUv:It&&x(R.thicknessMap.channel),alphaMapUv:ct&&x(R.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Ut||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!lt.attributes.uv&&(Tt||ct),fog:!!q,useFog:R.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ht,skinning:X.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Tt&&R.map.isVideoTexture===!0&&xe.getTransfer(R.map.colorSpace)===Ie,decodeVideoTextureEmissive:te&&R.emissiveMap.isVideoTexture===!0&&xe.getTransfer(R.emissiveMap.colorSpace)===Ie,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ni,flipSided:R.side===Sn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Et&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&R.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Fe.vertexUv1s=d.has(1),Fe.vertexUv2s=d.has(2),Fe.vertexUv3s=d.has(3),d.clear(),Fe}function g(R){let b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(let U in R.defines)b.push(U),b.push(R.defines[U]);return R.isRawShaderMaterial===!1&&(C(b,R),A(b,R),b.push(i.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function C(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function A(R,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),R.push(o.mask)}function S(R){let b=y[R.type],U;if(b){let J=hi[b];U=u0.clone(J.uniforms)}else U=R.uniforms;return U}function B(R,b){let U;for(let J=0,X=u.length;J<X;J++){let q=u[J];if(q.cacheKey===b){U=q,++U.usedTimes;break}}return U===void 0&&(U=new xE(i,b,R,s),u.push(U)),U}function L(R){if(--R.usedTimes===0){let b=u.indexOf(R);u[b]=u[u.length-1],u.pop(),R.destroy()}}function I(R){c.remove(R)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:S,acquireProgram:B,releaseProgram:L,releaseShaderCache:I,programs:u,dispose:F}}function SE(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function AE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,p,_,y,x,m){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:_,groupOrder:y,renderOrder:f.renderOrder,z:x,group:m},i[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=_,g.groupOrder=y,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function o(f,p,_,y,x,m){let g=a(f,p,_,y,x,m);_.transmission>0?n.push(g):_.transparent===!0?r.push(g):e.push(g)}function c(f,p,_,y,x,m){let g=a(f,p,_,y,x,m);_.transmission>0?n.unshift(g):_.transparent===!0?r.unshift(g):e.unshift(g)}function d(f,p){e.length>1&&e.sort(f||AE),n.length>1&&n.sort(p||hf),r.length>1&&r.sort(p||hf)}function u(){for(let f=t,p=i.length;f<p;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:d}}function TE(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new df,i.set(n,[a])):r>=s.length?(a=new df,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new pe};break;case"SpotLight":e={position:new z,direction:new z,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function wE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var CE=0;function PE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function IE(i){let t=new bE,e=wE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new z);let r=new z,s=new Be,a=new Be;function o(d){let u=0,f=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let _=0,y=0,x=0,m=0,g=0,C=0,A=0,S=0,B=0,L=0,I=0;d.sort(PE);for(let R=0,b=d.length;R<b;R++){let U=d[R],J=U.color,X=U.intensity,q=U.distance,lt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=J.r*X,f+=J.g*X,p+=J.b*X;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],X);I++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ft=U.shadow,tt=e.get(U);tt.shadowIntensity=ft.intensity,tt.shadowBias=ft.bias,tt.shadowNormalBias=ft.normalBias,tt.shadowRadius=ft.radius,tt.shadowMapSize=ft.mapSize,n.directionalShadow[_]=tt,n.directionalShadowMap[_]=lt,n.directionalShadowMatrix[_]=U.shadow.matrix,C++}n.directional[_]=Q,_++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(J).multiplyScalar(X),Q.distance=q,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[x]=Q;let ft=U.shadow;if(U.map&&(n.spotLightMap[B]=U.map,B++,ft.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[x]=ft.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=ft.intensity,tt.shadowBias=ft.bias,tt.shadowNormalBias=ft.normalBias,tt.shadowRadius=ft.radius,tt.shadowMapSize=ft.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=lt,S++}x++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(J).multiplyScalar(X),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Q,m++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let ft=U.shadow,tt=e.get(U);tt.shadowIntensity=ft.intensity,tt.shadowBias=ft.bias,tt.shadowNormalBias=ft.normalBias,tt.shadowRadius=ft.radius,tt.shadowMapSize=ft.mapSize,tt.shadowCameraNear=ft.camera.near,tt.shadowCameraFar=ft.camera.far,n.pointShadow[y]=tt,n.pointShadowMap[y]=lt,n.pointShadowMatrix[y]=U.shadow.matrix,A++}n.point[y]=Q,y++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(X),Q.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[g]=Q,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==_||F.pointLength!==y||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==g||F.numDirectionalShadows!==C||F.numPointShadows!==A||F.numSpotShadows!==S||F.numSpotMaps!==B||F.numLightProbes!==I)&&(n.directional.length=_,n.spot.length=x,n.rectArea.length=m,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,F.directionalLength=_,F.pointLength=y,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=g,F.numDirectionalShadows=C,F.numPointShadows=A,F.numSpotShadows=S,F.numSpotMaps=B,F.numLightProbes=I,n.version=CE++)}function c(d,u){let f=0,p=0,_=0,y=0,x=0,m=u.matrixWorldInverse;for(let g=0,C=d.length;g<C;g++){let A=d[g];if(A.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(A.isSpotLight){let S=n.spot[_];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),_++}else if(A.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(A.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),p++}else if(A.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function uf(i){let t=new IE(i),e=[],n=[];function r(u){d.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function RE(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new uf(i),t.set(r,[o])):s>=a.length?(o=new uf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wh=class extends nr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ch=class extends nr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DE=`uniform sampler2D shadow_pass;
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
}`;function NE(i,t,e){let n=new ia,r=new Ct,s=new Ct,a=new Ye,o=new wh({depthPacking:Ag}),c=new Ch,d={},u=e.maxTextureSize,f={[er]:Sn,[Sn]:er,[ni]:ni},p=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:LE,fragmentShader:DE}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mn(y,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let g=this.type;this.render=function(L,I,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let R=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),J=i.state;J.setBlending(ji),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let X=g!==wi&&this.type===wi,q=g===wi&&this.type!==wi;for(let lt=0,Q=L.length;lt<Q;lt++){let ft=L[lt],tt=ft.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;r.copy(tt.mapSize);let gt=tt.getFrameExtents();if(r.multiply(gt),s.copy(tt.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/gt.x),r.x=s.x*gt.x,tt.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/gt.y),r.y=s.y*gt.y,tt.mapSize.y=s.y)),tt.map===null||X===!0||q===!0){let Dt=this.type!==wi?{minFilter:ri,magFilter:ri}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Di(r.x,r.y,Dt),tt.map.texture.name=ft.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let Pt=tt.getViewportCount();for(let Dt=0;Dt<Pt;Dt++){let Qt=tt.getViewport(Dt);a.set(s.x*Qt.x,s.y*Qt.y,s.x*Qt.z,s.y*Qt.w),J.viewport(a),tt.updateMatrices(ft,Dt),n=tt.getFrustum(),S(I,F,tt.camera,ft,this.type)}tt.isPointLightShadow!==!0&&this.type===wi&&C(tt,F),tt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,b,U)};function C(L,I){let F=t.update(x);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Di(r.x,r.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,F,p,x,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,F,_,x,null)}function A(L,I,F,R){let b=null,U=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(U!==void 0)b=U;else if(b=F.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let J=b.uuid,X=I.uuid,q=d[J];q===void 0&&(q={},d[J]=q);let lt=q[X];lt===void 0&&(lt=b.clone(),q[X]=lt,I.addEventListener("dispose",B)),b=lt}if(b.visible=I.visible,b.wireframe=I.wireframe,R===wi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:f[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let J=i.properties.get(b);J.light=F}return b}function S(L,I,F,R,b){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===wi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);let X=t.update(L),q=L.material;if(Array.isArray(q)){let lt=X.groups;for(let Q=0,ft=lt.length;Q<ft;Q++){let tt=lt[Q],gt=q[tt.materialIndex];if(gt&&gt.visible){let Pt=A(L,gt,R,b);L.onBeforeShadow(i,L,I,F,X,Pt,tt),i.renderBufferDirect(F,null,X,Pt,L,tt),L.onAfterShadow(i,L,I,F,X,Pt,tt)}}}else if(q.visible){let lt=A(L,q,R,b);L.onBeforeShadow(i,L,I,F,X,lt,null),i.renderBufferDirect(F,null,X,lt,L,null),L.onAfterShadow(i,L,I,F,X,lt,null)}}let J=L.children;for(let X=0,q=J.length;X<q;X++)S(J[X],I,F,R,b)}function B(L){L.target.removeEventListener("dispose",B);for(let F in d){let R=d[F],b=L.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}var OE={[Lc]:Dc,[Nc]:Fc,[Oc]:kc,[ps]:Uc,[Dc]:Lc,[Fc]:Nc,[kc]:Oc,[Uc]:ps};function UE(i,t){function e(){let W=!1,It=new Ye,et=null,ct=new Ye(0,0,0,0);return{setMask:function(wt){et!==wt&&!W&&(i.colorMask(wt,wt,wt,wt),et=wt)},setLocked:function(wt){W=wt},setClear:function(wt,Lt,Et,Pe,Fe){Fe===!0&&(wt*=Pe,Lt*=Pe,Et*=Pe),It.set(wt,Lt,Et,Pe),ct.equals(It)===!1&&(i.clearColor(wt,Lt,Et,Pe),ct.copy(It))},reset:function(){W=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let W=!1,It=!1,et=null,ct=null,wt=null;return{setReversed:function(Lt){if(It!==Lt){let Et=t.get("EXT_clip_control");It?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let Pe=wt;wt=null,this.setClear(Pe)}It=Lt},getReversed:function(){return It},setTest:function(Lt){Lt?ht(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!W&&(i.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(It&&(Lt=OE[Lt]),ct!==Lt){switch(Lt){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Fc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Lt}},setLocked:function(Lt){W=Lt},setClear:function(Lt){wt!==Lt&&(It&&(Lt=1-Lt),i.clearDepth(Lt),wt=Lt)},reset:function(){W=!1,et=null,ct=null,wt=null,It=!1}}}function r(){let W=!1,It=null,et=null,ct=null,wt=null,Lt=null,Et=null,Pe=null,Fe=null;return{setTest:function(ue){W||(ue?ht(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(ue){It!==ue&&!W&&(i.stencilMask(ue),It=ue)},setFunc:function(ue,je,on){(et!==ue||ct!==je||wt!==on)&&(i.stencilFunc(ue,je,on),et=ue,ct=je,wt=on)},setOp:function(ue,je,on){(Lt!==ue||Et!==je||Pe!==on)&&(i.stencilOp(ue,je,on),Lt=ue,Et=je,Pe=on)},setLocked:function(ue){W=ue},setClear:function(ue){Fe!==ue&&(i.clearStencil(ue),Fe=ue)},reset:function(){W=!1,It=null,et=null,ct=null,wt=null,Lt=null,Et=null,Pe=null,Fe=null}}}let s=new e,a=new n,o=new r,c=new WeakMap,d=new WeakMap,u={},f={},p=new WeakMap,_=[],y=null,x=!1,m=null,g=null,C=null,A=null,S=null,B=null,L=null,I=new pe(0,0,0),F=0,R=!1,b=null,U=null,J=null,X=null,q=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ft=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Q=ft>=1):tt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Q=ft>=2);let gt=null,Pt={},Dt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),oe=new Ye().fromArray(Dt),nt=new Ye().fromArray(Qt);function j(W,It,et,ct){let wt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(W,Lt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<et;Et++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(It+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Lt}let bt={};bt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ps),pt(!1),Ut(uu),ht(i.CULL_FACE),O(ji);function ht(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Ht(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function qt(W,It){return f[W]!==It?(i.bindFramebuffer(W,It),f[W]=It,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=It),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=It),!0):!1}function $t(W,It){let et=_,ct=!1;if(W){et=p.get(It),et===void 0&&(et=[],p.set(It,et));let wt=W.textures;if(et.length!==wt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Et=wt.length;Lt<Et;Lt++)et[Lt]=i.COLOR_ATTACHMENT0+Lt;et.length=wt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function Tt(W){return y!==W?(i.useProgram(W),y=W,!0):!1}let ot={[Er]:i.FUNC_ADD,[Zm]:i.FUNC_SUBTRACT,[Jm]:i.FUNC_REVERSE_SUBTRACT};ot[Qm]=i.MIN,ot[jm]=i.MAX;let dt={[tg]:i.ZERO,[eg]:i.ONE,[ng]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[lg]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[rg]:i.DST_ALPHA,[ig]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[cg]:i.CONSTANT_COLOR,[hg]:i.ONE_MINUS_CONSTANT_COLOR,[dg]:i.CONSTANT_ALPHA,[ug]:i.ONE_MINUS_CONSTANT_ALPHA};function O(W,It,et,ct,wt,Lt,Et,Pe,Fe,ue){if(W===ji){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),W!==Km){if(W!==m||ue!==R){if((g!==Er||S!==Er)&&(i.blendEquation(i.FUNC_ADD),g=Er,S=Er),ue)switch(W){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}C=null,A=null,B=null,L=null,I.set(0,0,0),F=0,m=W,R=ue}return}wt=wt||It,Lt=Lt||et,Et=Et||ct,(It!==g||wt!==S)&&(i.blendEquationSeparate(ot[It],ot[wt]),g=It,S=wt),(et!==C||ct!==A||Lt!==B||Et!==L)&&(i.blendFuncSeparate(dt[et],dt[ct],dt[Lt],dt[Et]),C=et,A=ct,B=Lt,L=Et),(Pe.equals(I)===!1||Fe!==F)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Fe),I.copy(Pe),F=Fe),m=W,R=!1}function yt(W,It){W.side===ni?Ht(i.CULL_FACE):ht(i.CULL_FACE);let et=W.side===Sn;It&&(et=!et),pt(et),W.blending===cs&&W.transparent===!1?O(ji):O(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let ct=W.stencilWrite;o.setTest(ct),ct&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function Ut(W){W!==Xm?(ht(i.CULL_FACE),W!==U&&(W===uu?i.cullFace(i.BACK):W===$m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),U=W}function At(W){W!==J&&(Q&&i.lineWidth(W),J=W)}function te(W,It,et){W?(ht(i.POLYGON_OFFSET_FILL),(X!==It||q!==et)&&(i.polygonOffset(It,et),X=It,q=et)):Ht(i.POLYGON_OFFSET_FILL)}function Ft(W){W?ht(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function N(W){W===void 0&&(W=i.TEXTURE0+lt-1),gt!==W&&(i.activeTexture(W),gt=W)}function w(W,It,et){et===void 0&&(gt===null?et=i.TEXTURE0+lt-1:et=gt);let ct=Pt[et];ct===void 0&&(ct={type:void 0,texture:void 0},Pt[et]=ct),(ct.type!==W||ct.texture!==It)&&(gt!==et&&(i.activeTexture(et),gt=et),i.bindTexture(W,It||bt[W]),ct.type=W,ct.texture=It)}function $(){let W=Pt[gt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Jt(W){oe.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),oe.copy(W))}function kt(W){nt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),nt.copy(W))}function ce(W,It){let et=d.get(It);et===void 0&&(et=new WeakMap,d.set(It,et));let ct=et.get(W);ct===void 0&&(ct=i.getUniformBlockIndex(It,W.name),et.set(W,ct))}function ee(W,It){let ct=d.get(It).get(W);c.get(It)!==ct&&(i.uniformBlockBinding(It,ct,W.__bindingPointIndex),c.set(It,ct))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},gt=null,Pt={},f={},p=new WeakMap,_=[],y=null,x=!1,m=null,g=null,C=null,A=null,S=null,B=null,L=null,I=new pe(0,0,0),F=0,R=!1,b=null,U=null,J=null,X=null,q=null,oe.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ht,disable:Ht,bindFramebuffer:qt,drawBuffers:$t,useProgram:Tt,setBlending:O,setMaterial:yt,setFlipSided:pt,setCullFace:Ut,setLineWidth:At,setPolygonOffset:te,setScissorTest:Ft,activeTexture:N,bindTexture:w,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:ut,texImage2D:Gt,texImage3D:Zt,updateUBOMapping:ce,uniformBlockBinding:ee,texStorage2D:ae,texStorage3D:at,texSubImage2D:st,texSubImage3D:Yt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Nt,scissor:Jt,viewport:kt,reset:ge}}function ff(i,t,e,n){let r=FE(n);switch(e){case Lf:return i*t;case Nf:return i*t;case Of:return i*t*2;case Uf:return i*t/r.components*r.byteLength;case id:return i*t/r.components*r.byteLength;case Ff:return i*t*2/r.components*r.byteLength;case rd:return i*t*2/r.components*r.byteLength;case Df:return i*t*3/r.components*r.byteLength;case ii:return i*t*4/r.components*r.byteLength;case sd:return i*t*4/r.components*r.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case $c:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case hh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kf:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function FE(i){switch(i){case Ri:case Pf:return{byteLength:1,components:1};case js:case If:case ha:return{byteLength:2,components:1};case ed:case nd:return{byteLength:2,components:4};case Tr:case td:case Ci:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kE(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ct,u=new WeakMap,f,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,w){return _?new OffscreenCanvas(N,w):Bo("canvas")}function x(N,w,$){let rt=1,ut=Ft(N);if((ut.width>$||ut.height>$)&&(rt=$/Math.max(ut.width,ut.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let st=Math.floor(rt*ut.width),Yt=Math.floor(rt*ut.height);f===void 0&&(f=y(st,Yt));let Rt=w?y(st,Yt):f;return Rt.width=st,Rt.height=Yt,Rt.getContext("2d").drawImage(N,0,0,st,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+Yt+")."),Rt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function m(N){return N.generateMipmaps}function g(N){i.generateMipmap(N)}function C(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(N,w,$,rt,ut=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let st=w;if(w===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),w===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),w===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),w===i.RGBA){let Yt=ut?pl:xe.getTransfer(rt);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=Yt===Ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function S(N,w){let $;return N?w===null||w===Tr||w===gs?$=i.DEPTH24_STENCIL8:w===Ci?$=i.DEPTH32F_STENCIL8:w===js&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Tr||w===gs?$=i.DEPTH_COMPONENT24:w===Ci?$=i.DEPTH_COMPONENT32F:w===js&&($=i.DEPTH_COMPONENT16),$}function B(N,w){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ri&&N.minFilter!==di?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function L(N){let w=N.target;w.removeEventListener("dispose",L),F(w),w.isVideoTexture&&u.delete(w)}function I(N){let w=N.target;w.removeEventListener("dispose",I),b(w)}function F(N){let w=n.get(N);if(w.__webglInit===void 0)return;let $=N.source,rt=p.get($);if(rt){let ut=rt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&R(N),Object.keys(rt).length===0&&p.delete($)}n.remove(N)}function R(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let $=N.source,rt=p.get($);delete rt[w.__cacheKey],a.memory.textures--}function b(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let ut=0;ut<w.__webglFramebuffer[rt].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[rt][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=N.textures;for(let rt=0,ut=$.length;rt<ut;rt++){let st=n.get($[rt]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove($[rt])}n.remove(N)}let U=0;function J(){U=0}function X(){let N=U;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),U+=1,N}function q(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function lt(N,w){let $=n.get(N);if(N.isVideoTexture&&At(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){let rt=N.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt($,N,w);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function Q(N,w){let $=n.get(N);if(N.version>0&&$.__version!==N.version){nt($,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function ft(N,w){let $=n.get(N);if(N.version>0&&$.__version!==N.version){nt($,N,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function tt(N,w){let $=n.get(N);if(N.version>0&&$.__version!==N.version){j($,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let gt={[Wc]:i.REPEAT,[Sr]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},Pt={[ri]:i.NEAREST,[Mg]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},Dt={[bg]:i.NEVER,[Lg]:i.ALWAYS,[wg]:i.LESS,[Gf]:i.LEQUAL,[Cg]:i.EQUAL,[Rg]:i.GEQUAL,[Pg]:i.GREATER,[Ig]:i.NOTEQUAL};function Qt(N,w){if(w.type===Ci&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===di||w.magFilter===Zl||w.magFilter===eo||w.magFilter===Ar||w.minFilter===di||w.minFilter===Zl||w.minFilter===eo||w.minFilter===Ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,gt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,gt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,gt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Pt[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Pt[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ri||w.minFilter!==eo&&w.minFilter!==Ar||w.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(N,w){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",L));let rt=w.source,ut=p.get(rt);ut===void 0&&(ut={},p.set(rt,ut));let st=q(w);if(st!==N.__cacheKey){ut[st]===void 0&&(ut[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ut[st].usedTimes++;let Yt=ut[N.__cacheKey];Yt!==void 0&&(ut[N.__cacheKey].usedTimes--,Yt.usedTimes===0&&R(w)),N.__cacheKey=st,N.__webglTexture=ut[st].texture}return $}function nt(N,w,$){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);let ut=oe(N,w),st=w.source;e.bindTexture(rt,N.__webglTexture,i.TEXTURE0+$);let Yt=n.get(st);if(st.version!==Yt.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);let Rt=xe.getPrimaries(xe.workingColorSpace),Nt=w.colorSpace===Ji?null:xe.getPrimaries(w.colorSpace),ae=w.colorSpace===Ji||Rt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let at=x(w.image,!1,r.maxTextureSize);at=te(w,at);let Gt=s.convert(w.format,w.colorSpace),Zt=s.convert(w.type),Jt=A(w.internalFormat,Gt,Zt,w.colorSpace,w.isVideoTexture);Qt(rt,w);let kt,ce=w.mipmaps,ee=w.isVideoTexture!==!0,ge=Yt.__version===void 0||ut===!0,W=st.dataReady,It=B(w,at);if(w.isDepthTexture)Jt=S(w.format===vs,w.type),ge&&(ee?e.texStorage2D(i.TEXTURE_2D,1,Jt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Jt,at.width,at.height,0,Gt,Zt,null));else if(w.isDataTexture)if(ce.length>0){ee&&ge&&e.texStorage2D(i.TEXTURE_2D,It,Jt,ce[0].width,ce[0].height);for(let et=0,ct=ce.length;et<ct;et++)kt=ce[et],ee?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Gt,Zt,kt.data):e.texImage2D(i.TEXTURE_2D,et,Jt,kt.width,kt.height,0,Gt,Zt,kt.data);w.generateMipmaps=!1}else ee?(ge&&e.texStorage2D(i.TEXTURE_2D,It,Jt,at.width,at.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Gt,Zt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,at.width,at.height,0,Gt,Zt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ee&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Jt,ce[0].width,ce[0].height,at.depth);for(let et=0,ct=ce.length;et<ct;et++)if(kt=ce[et],w.format!==ii)if(Gt!==null)if(ee){if(W)if(w.layerUpdates.size>0){let wt=ff(kt.width,kt.height,w.format,w.type);for(let Lt of w.layerUpdates){let Et=kt.data.subarray(Lt*wt/kt.data.BYTES_PER_ELEMENT,(Lt+1)*wt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Lt,kt.width,kt.height,1,Gt,Et)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,at.depth,Gt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Jt,kt.width,kt.height,at.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,at.depth,Gt,Zt,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Jt,kt.width,kt.height,at.depth,0,Gt,Zt,kt.data)}else{ee&&ge&&e.texStorage2D(i.TEXTURE_2D,It,Jt,ce[0].width,ce[0].height);for(let et=0,ct=ce.length;et<ct;et++)kt=ce[et],w.format!==ii?Gt!==null?ee?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Gt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Jt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Gt,Zt,kt.data):e.texImage2D(i.TEXTURE_2D,et,Jt,kt.width,kt.height,0,Gt,Zt,kt.data)}else if(w.isDataArrayTexture)if(ee){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Jt,at.width,at.height,at.depth),W)if(w.layerUpdates.size>0){let et=ff(at.width,at.height,w.format,w.type);for(let ct of w.layerUpdates){let wt=at.data.subarray(ct*et/at.data.BYTES_PER_ELEMENT,(ct+1)*et/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,at.width,at.height,1,Gt,Zt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Gt,Zt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,at.width,at.height,at.depth,0,Gt,Zt,at.data);else if(w.isData3DTexture)ee?(ge&&e.texStorage3D(i.TEXTURE_3D,It,Jt,at.width,at.height,at.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Gt,Zt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,at.width,at.height,at.depth,0,Gt,Zt,at.data);else if(w.isFramebufferTexture){if(ge)if(ee)e.texStorage2D(i.TEXTURE_2D,It,Jt,at.width,at.height);else{let et=at.width,ct=at.height;for(let wt=0;wt<It;wt++)e.texImage2D(i.TEXTURE_2D,wt,Jt,et,ct,0,Gt,Zt,null),et>>=1,ct>>=1}}else if(ce.length>0){if(ee&&ge){let et=Ft(ce[0]);e.texStorage2D(i.TEXTURE_2D,It,Jt,et.width,et.height)}for(let et=0,ct=ce.length;et<ct;et++)kt=ce[et],ee?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Gt,Zt,kt):e.texImage2D(i.TEXTURE_2D,et,Jt,Gt,Zt,kt);w.generateMipmaps=!1}else if(ee){if(ge){let et=Ft(at);e.texStorage2D(i.TEXTURE_2D,It,Jt,et.width,et.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Zt,at)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Gt,Zt,at);m(w)&&g(rt),Yt.__version=st.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function j(N,w,$){if(w.image.length!==6)return;let rt=oe(N,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let st=n.get(ut);if(ut.version!==st.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);let Yt=xe.getPrimaries(xe.workingColorSpace),Rt=w.colorSpace===Ji?null:xe.getPrimaries(w.colorSpace),Nt=w.colorSpace===Ji||Yt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ae=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Gt=[];for(let ct=0;ct<6;ct++)!ae&&!at?Gt[ct]=x(w.image[ct],!0,r.maxCubemapSize):Gt[ct]=at?w.image[ct].image:w.image[ct],Gt[ct]=te(w,Gt[ct]);let Zt=Gt[0],Jt=s.convert(w.format,w.colorSpace),kt=s.convert(w.type),ce=A(w.internalFormat,Jt,kt,w.colorSpace),ee=w.isVideoTexture!==!0,ge=st.__version===void 0||rt===!0,W=ut.dataReady,It=B(w,Zt);Qt(i.TEXTURE_CUBE_MAP,w);let et;if(ae){ee&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ce,Zt.width,Zt.height);for(let ct=0;ct<6;ct++){et=Gt[ct].mipmaps;for(let wt=0;wt<et.length;wt++){let Lt=et[wt];w.format!==ii?Jt!==null?ee?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,Lt.width,Lt.height,Jt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,ce,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,Lt.width,Lt.height,Jt,kt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,ce,Lt.width,Lt.height,0,Jt,kt,Lt.data)}}}else{if(et=w.mipmaps,ee&&ge){et.length>0&&It++;let ct=Ft(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ce,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(at){ee?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Gt[ct].width,Gt[ct].height,Jt,kt,Gt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ce,Gt[ct].width,Gt[ct].height,0,Jt,kt,Gt[ct].data);for(let wt=0;wt<et.length;wt++){let Et=et[wt].image[ct].image;ee?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,Et.width,Et.height,Jt,kt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,ce,Et.width,Et.height,0,Jt,kt,Et.data)}}else{ee?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Jt,kt,Gt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ce,Jt,kt,Gt[ct]);for(let wt=0;wt<et.length;wt++){let Lt=et[wt];ee?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,Jt,kt,Lt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,ce,Jt,kt,Lt.image[ct])}}}m(w)&&g(i.TEXTURE_CUBE_MAP),st.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function bt(N,w,$,rt,ut,st){let Yt=s.convert($.format,$.colorSpace),Rt=s.convert($.type),Nt=A($.internalFormat,Yt,Rt,$.colorSpace),ae=n.get(w),at=n.get($);if(at.__renderTarget=w,!ae.__hasExternalTextures){let Gt=Math.max(1,w.width>>st),Zt=Math.max(1,w.height>>st);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,Nt,Gt,Zt,w.depth,0,Yt,Rt,null):e.texImage2D(ut,st,Nt,Gt,Zt,0,Yt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ut,at.__webglTexture,0,pt(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ut,at.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(N,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let rt=w.depthTexture,ut=rt&&rt.isDepthTexture?rt.type:null,st=S(w.stencilBuffer,ut),Yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=pt(w);Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,st,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,N)}else{let rt=w.textures;for(let ut=0;ut<rt.length;ut++){let st=rt[ut],Yt=s.convert(st.format,st.colorSpace),Rt=s.convert(st.type),Nt=A(st.internalFormat,Yt,Rt,st.colorSpace),ae=pt(w);$&&Ut(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Nt,w.width,w.height):Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),lt(w.depthTexture,0);let ut=rt.__webglTexture,st=pt(w);if(w.depthTexture.format===hs)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(w.depthTexture.format===vs)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function qt(N){let w=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",ut)};rt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=rt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ht(w.__webglFramebuffer,N)}else if($){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),ht(w.__webglDepthbuffer[rt],N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ht(w.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(N,w,$){let rt=n.get(N);w!==void 0&&bt(rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&qt(N)}function Tt(N){let w=N.texture,$=n.get(N),rt=n.get(w);N.addEventListener("dispose",I);let ut=N.textures,st=N.isWebGLCubeRenderTarget===!0,Yt=ut.length>1;if(Yt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,a.memory.textures++),st){$.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[Rt]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)$.__webglFramebuffer[Rt][Nt]=i.createFramebuffer()}else $.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)$.__webglFramebuffer[Rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let Rt=0,Nt=ut.length;Rt<Nt;Rt++){let ae=n.get(ut[Rt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ut(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ut.length;Rt++){let Nt=ut[Rt];$.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Rt]);let ae=s.convert(Nt.format,Nt.colorSpace),at=s.convert(Nt.type),Gt=A(Nt.internalFormat,ae,at,Nt.colorSpace,N.isXRRenderTarget===!0),Zt=pt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Gt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ht($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,w);for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)bt($.__webglFramebuffer[Rt][Nt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Nt);else bt($.__webglFramebuffer[Rt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);m(w)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Rt=0,Nt=ut.length;Rt<Nt;Rt++){let ae=ut[Rt],at=n.get(ae);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Qt(i.TEXTURE_2D,ae),bt($.__webglFramebuffer,N,ae,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),m(ae)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,rt.__webglTexture),Qt(Rt,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)bt($.__webglFramebuffer[Nt],N,w,i.COLOR_ATTACHMENT0,Rt,Nt);else bt($.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Rt,0);m(w)&&g(Rt),e.unbindTexture()}N.depthBuffer&&qt(N)}function ot(N){let w=N.textures;for(let $=0,rt=w.length;$<rt;$++){let ut=w[$];if(m(ut)){let st=C(N),Yt=n.get(ut).__webglTexture;e.bindTexture(st,Yt),g(st),e.unbindTexture()}}}let dt=[],O=[];function yt(N){if(N.samples>0){if(Ut(N)===!1){let w=N.textures,$=N.width,rt=N.height,ut=i.COLOR_BUFFER_BIT,st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(N),Rt=w.length>1;if(Rt)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Nt]);let ae=n.get(w[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,ut,i.NEAREST),c===!0&&(dt.length=0,O.length=0,dt.push(i.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(dt.push(st),O.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Nt]);let ae=n.get(w[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pt(N){return Math.min(r.maxSamples,N.samples)}function Ut(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function te(N,w){let $=N.colorSpace,rt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==bs&&$!==Ji&&(xe.getTransfer($)===Ie?(rt!==ii||ut!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=X,this.resetTextureUnits=J,this.setTexture2D=lt,this.setTexture2DArray=Q,this.setTexture3D=ft,this.setTextureCube=tt,this.rebindTextures=$t,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Ut}function BE(i,t){function e(n,r=Ji){let s,a=xe.getTransfer(r);if(n===Ri)return i.UNSIGNED_BYTE;if(n===ed)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===td)return i.INT;if(n===Tr)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===ha)return i.HALF_FLOAT;if(n===Lf)return i.ALPHA;if(n===Df)return i.RGB;if(n===ii)return i.RGBA;if(n===Nf)return i.LUMINANCE;if(n===Of)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Uf)return i.RED;if(n===id)return i.RED_INTEGER;if(n===Ff)return i.RG;if(n===rd)return i.RG_INTEGER;if(n===sd)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Oo)if(a===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Vc||n===Hc||n===Xc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===qc||n===Kc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$c||n===qc)return a===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Jc||n===Qc||n===jc||n===th||n===eh||n===nh||n===ih||n===rh||n===sh||n===ah||n===oh||n===lh||n===ch)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===hh||n===dh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Uo)return a===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kf||n===uh||n===fh||n===ph)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Uo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ph=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},os=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},GE={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(d,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=d.joints["index-finger-tip"],f=d.joints["thumb-tip"],p=u.position.distanceTo(f.position),_=.02,y=.005;d.inputState.pinching&&p>_+y?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&p<=_-y&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(GE)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new os;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},WE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zE=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new Hn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fi({vertexShader:WE,fragmentShader:zE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new Xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Li{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,d=null,u=null,f=null,p=null,_=null,y=null,x=new Ih,m=e.getContextAttributes(),g=null,C=null,A=[],S=[],B=new Ct,L=null,I=new Un;I.viewport=new Ye;let F=new Un;F.viewport=new Ye;let R=[I,F],b=new Ph,U=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let j=A[nt];return j===void 0&&(j=new Ks,A[nt]=j),j.getTargetRaySpace()},this.getControllerGrip=function(nt){let j=A[nt];return j===void 0&&(j=new Ks,A[nt]=j),j.getGripSpace()},this.getHand=function(nt){let j=A[nt];return j===void 0&&(j=new Ks,A[nt]=j),j.getHandSpace()};function X(nt){let j=S.indexOf(nt.inputSource);if(j===-1)return;let bt=A[j];bt!==void 0&&(bt.update(nt.inputSource,nt.frame,d||a),bt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",lt);for(let nt=0;nt<A.length;nt++){let j=S[nt];j!==null&&(S[nt]=null,A[nt].disconnect(j))}U=null,J=null,x.reset(),t.setRenderTarget(g),_=null,p=null,f=null,r=null,C=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(nt){d=nt},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(nt){if(r=nt,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",q),r.addEventListener("inputsourceschange",lt),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(B),r.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new Di(_.framebufferWidth,_.framebufferHeight,{format:ii,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,bt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?vs:hs,bt=m.stencil?gs:Tr);let Ht={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=new XRWebGLBinding(r,e),p=f.createProjectionLayer(Ht),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),C=new Di(p.textureWidth,p.textureHeight,{format:ii,type:Ri,depthTexture:new qo(p.textureWidth,p.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(nt){for(let j=0;j<nt.removed.length;j++){let bt=nt.removed[j],ht=S.indexOf(bt);ht>=0&&(S[ht]=null,A[ht].disconnect(bt))}for(let j=0;j<nt.added.length;j++){let bt=nt.added[j],ht=S.indexOf(bt);if(ht===-1){for(let qt=0;qt<A.length;qt++)if(qt>=S.length){S.push(bt),ht=qt;break}else if(S[qt]===null){S[qt]=bt,ht=qt;break}if(ht===-1)break}let Ht=A[ht];Ht&&Ht.connect(bt)}}let Q=new z,ft=new z;function tt(nt,j,bt){Q.setFromMatrixPosition(j.matrixWorld),ft.setFromMatrixPosition(bt.matrixWorld);let ht=Q.distanceTo(ft),Ht=j.projectionMatrix.elements,qt=bt.projectionMatrix.elements,$t=Ht[14]/(Ht[10]-1),Tt=Ht[14]/(Ht[10]+1),ot=(Ht[9]+1)/Ht[5],dt=(Ht[9]-1)/Ht[5],O=(Ht[8]-1)/Ht[0],yt=(qt[8]+1)/qt[0],pt=$t*O,Ut=$t*yt,At=ht/(-O+yt),te=At*-O;if(j.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(te),nt.translateZ(At),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ht[10]===-1)nt.projectionMatrix.copy(j.projectionMatrix),nt.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ft=$t+At,N=Tt+At,w=pt-te,$=Ut+(ht-te),rt=ot*Tt/N*Ft,ut=dt*Tt/N*Ft;nt.projectionMatrix.makePerspective(w,$,rt,ut,Ft,N),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function gt(nt,j){j===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(j.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(r===null)return;let j=nt.near,bt=nt.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),b.near=F.near=I.near=j,b.far=F.far=I.far=bt,(U!==b.near||J!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,J=b.far),I.layers.mask=nt.layers.mask|2,F.layers.mask=nt.layers.mask|4,b.layers.mask=I.layers.mask|F.layers.mask;let ht=nt.parent,Ht=b.cameras;gt(b,ht);for(let qt=0;qt<Ht.length;qt++)gt(Ht[qt],ht);Ht.length===2?tt(b,I,F):b.projectionMatrix.copy(I.projectionMatrix),Pt(nt,b,ht)};function Pt(nt,j,bt){bt===null?nt.matrix.copy(j.matrixWorld):(nt.matrix.copy(bt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(j.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(j.projectionMatrix),nt.projectionMatrixInverse.copy(j.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ta*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&_===null))return c},this.setFoveation=function(nt){c=nt,p!==null&&(p.fixedFoveation=nt),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Dt=null;function Qt(nt,j){if(u=j.getViewerPose(d||a),y=j,u!==null){let bt=u.views;_!==null&&(t.setRenderTargetFramebuffer(C,_.framebuffer),t.setRenderTarget(C));let ht=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let qt=0;qt<bt.length;qt++){let $t=bt[qt],Tt=null;if(_!==null)Tt=_.getViewport($t);else{let dt=f.getViewSubImage(p,$t);Tt=dt.viewport,qt===0&&(t.setRenderTargetTextures(C,dt.colorTexture,p.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(C))}let ot=R[qt];ot===void 0&&(ot=new Un,ot.layers.enable(qt),ot.viewport=new Ye,R[qt]=ot),ot.matrix.fromArray($t.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray($t.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),qt===0&&(b.matrix.copy(ot.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(ot)}let Ht=r.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let qt=f.getDepthInformation(bt[0]);qt&&qt.isValid&&qt.texture&&x.init(t,qt,r.renderState)}}for(let bt=0;bt<A.length;bt++){let ht=S[bt],Ht=A[bt];ht!==null&&Ht!==void 0&&Ht.update(ht,j,d||a)}Dt&&Dt(nt,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),y=null}let oe=new Hf;oe.setAnimationLoop(Qt),this.setAnimationLoop=function(nt){Dt=nt},this.dispose=function(){}}},yr=new ui,YE=new Be;function VE(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,C,A,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g)):g.isMeshStandardMaterial?(s(m,g),p(m,g),g.isMeshPhysicalMaterial&&_(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),y(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,C,A):g.isSpriteMaterial?d(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let C=t.get(g),A=C.envMap,S=C.envMapRotation;A&&(m.envMap.value=A,yr.copy(S),yr.x*=-1,yr.y*=-1,yr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),m.envMapRotation.value.setFromMatrix4(YE.makeRotationFromEuler(yr)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,C,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*C,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function _(m,g,C){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let C=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function HE(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,A){let S=A.program;n.uniformBlockBinding(C,S)}function d(C,A){let S=r[C.id];S===void 0&&(y(C),S=u(C),r[C.id]=S,C.addEventListener("dispose",m));let B=A.program;n.updateUBOMapping(C,B);let L=t.render.frame;s[C.id]!==L&&(p(C),s[C.id]=L)}function u(C){let A=f();C.__bindingPointIndex=A;let S=i.createBuffer(),B=C.__size,L=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,B,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function f(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let A=r[C.id],S=C.uniforms,B=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let L=0,I=S.length;L<I;L++){let F=Array.isArray(S[L])?S[L]:[S[L]];for(let R=0,b=F.length;R<b;R++){let U=F[R];if(_(U,L,R,B)===!0){let J=U.__offset,X=Array.isArray(U.value)?U.value:[U.value],q=0;for(let lt=0;lt<X.length;lt++){let Q=X[lt],ft=x(Q);typeof Q=="number"||typeof Q=="boolean"?(U.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,J+q,U.__data)):Q.isMatrix3?(U.__data[0]=Q.elements[0],U.__data[1]=Q.elements[1],U.__data[2]=Q.elements[2],U.__data[3]=0,U.__data[4]=Q.elements[3],U.__data[5]=Q.elements[4],U.__data[6]=Q.elements[5],U.__data[7]=0,U.__data[8]=Q.elements[6],U.__data[9]=Q.elements[7],U.__data[10]=Q.elements[8],U.__data[11]=0):(Q.toArray(U.__data,q),q+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(C,A,S,B){let L=C.value,I=A+"_"+S;if(B[I]===void 0)return typeof L=="number"||typeof L=="boolean"?B[I]=L:B[I]=L.clone(),!0;{let F=B[I];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return B[I]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function y(C){let A=C.uniforms,S=0,B=16;for(let I=0,F=A.length;I<F;I++){let R=Array.isArray(A[I])?A[I]:[A[I]];for(let b=0,U=R.length;b<U;b++){let J=R[b],X=Array.isArray(J.value)?J.value:[J.value];for(let q=0,lt=X.length;q<lt;q++){let Q=X[q],ft=x(Q),tt=S%B,gt=tt%ft.boundary,Pt=tt+gt;S+=gt,Pt!==0&&B-Pt<ft.storage&&(S+=B-Pt),J.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=S,S+=ft.storage}}}let L=S%B;return L>0&&(S+=B-L),C.__size=S,C.__cache={},this}function x(C){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),A}function m(C){let A=C.target;A.removeEventListener("dispose",m);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let C in r)i.deleteBuffer(r[C]);a=[],r={},s={}}return{bind:c,update:d,dispose:g}}var Ko=class{constructor(t={}){let{canvas:e=Kg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,C=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=tr,this.toneMappingExposure=1;let S=this,B=!1,L=0,I=0,F=null,R=-1,b=null,U=new Ye,J=new Ye,X=null,q=new pe(0),lt=0,Q=e.width,ft=e.height,tt=1,gt=null,Pt=null,Dt=new Ye(0,0,Q,ft),Qt=new Ye(0,0,Q,ft),oe=!1,nt=new ia,j=!1,bt=!1,ht=new Be,Ht=new Be,qt=new z,$t=new Ye,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function dt(){return F===null?tt:1}let O=n;function yt(P,Y){return e.getContext(P,Y)}try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),O===null){let Y="webgl2";if(O=yt(Y,P),O===null)throw yt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,Ut,At,te,Ft,N,w,$,rt,ut,st,Yt,Rt,Nt,ae,at,Gt,Zt,Jt,kt,ce,ee,ge,W;function It(){pt=new ox(O),pt.init(),ee=new BE(O,pt),Ut=new ex(O,pt,t,ee),At=new UE(O,pt),Ut.reverseDepthBuffer&&p&&At.buffers.depth.setReversed(!0),te=new hx(O),Ft=new SE,N=new kE(O,pt,At,Ft,Ut,ee,te),w=new ix(S),$=new ax(S),rt=new g0(O),ge=new jy(O,rt),ut=new lx(O,rt,te,ge),st=new ux(O,ut,rt,te),Jt=new dx(O,Ut,N),at=new nx(Ft),Yt=new ME(S,w,$,pt,Ut,ge,at),Rt=new VE(S,Ft),Nt=new TE,ae=new RE(pt),Zt=new Qy(S,w,$,At,st,_,c),Gt=new NE(S,st,Ut),W=new HE(O,te,Ut,At),kt=new tx(O,pt,te),ce=new cx(O,pt,te),te.programs=Yt.programs,S.capabilities=Ut,S.extensions=pt,S.properties=Ft,S.renderLists=Nt,S.shadowMap=Gt,S.state=At,S.info=te}It();let et=new Rh(S,O);this.xr=et,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(P){P!==void 0&&(tt=P,this.setSize(Q,ft,!1))},this.getSize=function(P){return P.set(Q,ft)},this.setSize=function(P,Y,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=P,ft=Y,e.width=Math.floor(P*tt),e.height=Math.floor(Y*tt),K===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(Q*tt,ft*tt).floor()},this.setDrawingBufferSize=function(P,Y,K){Q=P,ft=Y,tt=K,e.width=Math.floor(P*K),e.height=Math.floor(Y*K),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(Dt)},this.setViewport=function(P,Y,K,Z){P.isVector4?Dt.set(P.x,P.y,P.z,P.w):Dt.set(P,Y,K,Z),At.viewport(U.copy(Dt).multiplyScalar(tt).round())},this.getScissor=function(P){return P.copy(Qt)},this.setScissor=function(P,Y,K,Z){P.isVector4?Qt.set(P.x,P.y,P.z,P.w):Qt.set(P,Y,K,Z),At.scissor(J.copy(Qt).multiplyScalar(tt).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){At.setScissorTest(oe=P)},this.setOpaqueSort=function(P){gt=P},this.setTransparentSort=function(P){Pt=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(P=!0,Y=!0,K=!0){let Z=0;if(P){let V=!1;if(F!==null){let xt=F.texture.format;V=xt===sd||xt===rd||xt===id}if(V){let xt=F.texture.type,vt=xt===Ri||xt===Tr||xt===js||xt===gs||xt===ed||xt===nd,Wt=Zt.getClearColor(),zt=Zt.getClearAlpha(),ne=Wt.r,re=Wt.g,mt=Wt.b;vt?(y[0]=ne,y[1]=re,y[2]=mt,y[3]=zt,O.clearBufferuiv(O.COLOR,0,y)):(x[0]=ne,x[1]=re,x[2]=mt,x[3]=zt,O.clearBufferiv(O.COLOR,0,x))}else Z|=O.COLOR_BUFFER_BIT}Y&&(Z|=O.DEPTH_BUFFER_BIT),K&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Nt.dispose(),ae.dispose(),Ft.dispose(),w.dispose(),$.dispose(),st.dispose(),ge.dispose(),W.dispose(),Yt.dispose(),et.dispose(),et.removeEventListener("sessionstart",cr),et.removeEventListener("sessionend",In),ln.stop()};function ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let P=te.autoReset,Y=Gt.enabled,K=Gt.autoUpdate,Z=Gt.needsUpdate,V=Gt.type;It(),te.autoReset=P,Gt.enabled=Y,Gt.autoUpdate=K,Gt.needsUpdate=Z,Gt.type=V}function Lt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Et(P){let Y=P.target;Y.removeEventListener("dispose",Et),Pe(Y)}function Pe(P){Fe(P),Ft.remove(P)}function Fe(P){let Y=Ft.get(P).programs;Y!==void 0&&(Y.forEach(function(K){Yt.releaseProgram(K)}),P.isShaderMaterial&&Yt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,K,Z,V,xt){Y===null&&(Y=Tt);let vt=V.isMesh&&V.matrixWorld.determinant()<0,Wt=Se(P,Y,K,Z,V);At.setMaterial(Z,vt);let zt=K.index,ne=1;if(Z.wireframe===!0){if(zt=ut.getWireframeAttribute(K),zt===void 0)return;ne=2}let re=K.drawRange,mt=K.attributes.position,fe=re.start*ne,le=(re.start+re.count)*ne;xt!==null&&(fe=Math.max(fe,xt.start*ne),le=Math.min(le,(xt.start+xt.count)*ne)),zt!==null?(fe=Math.max(fe,0),le=Math.min(le,zt.count)):mt!=null&&(fe=Math.max(fe,0),le=Math.min(le,mt.count));let Te=le-fe;if(Te<0||Te===1/0)return;ge.setup(V,Z,Wt,K,zt);let cn,Ae=kt;if(zt!==null&&(cn=rt.get(zt),Ae=ce,Ae.setIndex(cn)),V.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*dt()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(V.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),At.setLineWidth(Kt*dt()),V.isLineSegments?Ae.setMode(O.LINES):V.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else V.isPoints?Ae.setMode(O.POINTS):V.isSprite&&Ae.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ae.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Kt=V._multiDrawStarts,Rn=V._multiDrawCounts,ye=V._multiDrawCount,yn=zt?rt.get(zt).bytesPerElement:1,Wi=Ft.get(Z).currentProgram.getUniforms();for(let hn=0;hn<ye;hn++)Wi.setValue(O,"_gl_DrawID",hn),Ae.render(Kt[hn]/yn,Rn[hn])}else if(V.isInstancedMesh)Ae.renderInstances(fe,Te,V.count);else if(K.isInstancedBufferGeometry){let Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rn=Math.min(K.instanceCount,Kt);Ae.renderInstances(fe,Te,Rn)}else Ae.render(fe,Te)};function ue(P,Y,K){P.transparent===!0&&P.side===ni&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,ci(P,Y,K),P.side=er,P.needsUpdate=!0,ci(P,Y,K),P.side=ni):ci(P,Y,K)}this.compile=function(P,Y,K=null){K===null&&(K=P),g=ae.get(K),g.init(Y),A.push(g),K.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),P!==K&&P.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let Z=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xt=V.material;if(xt)if(Array.isArray(xt))for(let vt=0;vt<xt.length;vt++){let Wt=xt[vt];ue(Wt,K,V),Z.add(Wt)}else ue(xt,K,V),Z.add(xt)}),A.pop(),g=null,Z},this.compileAsync=function(P,Y,K=null){let Z=this.compile(P,Y,K);return new Promise(V=>{function xt(){if(Z.forEach(function(vt){Ft.get(vt).currentProgram.isReady()&&Z.delete(vt)}),Z.size===0){V(P);return}setTimeout(xt,10)}pt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let je=null;function on(P){je&&je(P)}function cr(){ln.stop()}function In(){ln.start()}let ln=new Hf;ln.setAnimationLoop(on),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(P){je=P,et.setAnimationLoop(P),P===null?ln.stop():ln.start()},et.addEventListener("sessionstart",cr),et.addEventListener("sessionend",In),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(Y),Y=et.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,Y,F),g=ae.get(P,A.length),g.init(Y),A.push(g),Ht.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),nt.setFromProjectionMatrix(Ht),bt=this.localClippingEnabled,j=at.init(this.clippingPlanes,bt),m=Nt.get(P,C.length),m.init(),C.push(m),et.enabled===!0&&et.isPresenting===!0){let xt=S.xr.getDepthSensingMesh();xt!==null&&hr(xt,Y,-1/0,S.sortObjects)}hr(P,Y,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(gt,Pt),ot=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ot&&Zt.addToRenderList(m,P),this.info.render.frame++,j===!0&&at.beginShadows();let K=g.state.shadowsArray;Gt.render(K,P,Y),j===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,V=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let xt=Y.cameras;if(V.length>0)for(let vt=0,Wt=xt.length;vt<Wt;vt++){let zt=xt[vt];dr(Z,V,P,zt)}ot&&Zt.render(P);for(let vt=0,Wt=xt.length;vt<Wt;vt++){let zt=xt[vt];Yr(m,P,zt,zt.viewport)}}else V.length>0&&dr(Z,V,P,Y),ot&&Zt.render(P),Yr(m,P,Y);F!==null&&(N.updateMultisampleRenderTarget(F),N.updateRenderTargetMipmap(F)),P.isScene===!0&&P.onAfterRender(S,P,Y),ge.resetDefaultState(),R=-1,b=null,A.pop(),A.length>0?(g=A[A.length-1],j===!0&&at.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function hr(P,Y,K,Z){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||nt.intersectsSprite(P)){Z&&$t.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ht);let vt=st.update(P),Wt=P.material;Wt.visible&&m.push(P,vt,Wt,K,$t.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||nt.intersectsObject(P))){let vt=st.update(P),Wt=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),$t.copy(P.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),$t.copy(vt.boundingSphere.center)),$t.applyMatrix4(P.matrixWorld).applyMatrix4(Ht)),Array.isArray(Wt)){let zt=vt.groups;for(let ne=0,re=zt.length;ne<re;ne++){let mt=zt[ne],fe=Wt[mt.materialIndex];fe&&fe.visible&&m.push(P,vt,fe,K,$t.z,mt)}}else Wt.visible&&m.push(P,vt,Wt,K,$t.z,null)}}let xt=P.children;for(let vt=0,Wt=xt.length;vt<Wt;vt++)hr(xt[vt],Y,K,Z)}function Yr(P,Y,K,Z){let V=P.opaque,xt=P.transmissive,vt=P.transparent;g.setupLightsView(K),j===!0&&at.setGlobalState(S.clippingPlanes,K),Z&&At.viewport(U.copy(Z)),V.length>0&&Bi(V,Y,K),xt.length>0&&Bi(xt,Y,K),vt.length>0&&Bi(vt,Y,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function dr(P,Y,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Di(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?ha:Ri,minFilter:Ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let xt=g.state.transmissionRenderTarget[Z.id],vt=Z.viewport||U;xt.setSize(vt.z,vt.w);let Wt=S.getRenderTarget();S.setRenderTarget(xt),S.getClearColor(q),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),ot&&Zt.render(K);let zt=S.toneMapping;S.toneMapping=tr;let ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),j===!0&&at.setGlobalState(S.clippingPlanes,Z),Bi(P,K,Z),N.updateMultisampleRenderTarget(xt),N.updateRenderTargetMipmap(xt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let mt=0,fe=Y.length;mt<fe;mt++){let le=Y[mt],Te=le.object,cn=le.geometry,Ae=le.material,Kt=le.group;if(Ae.side===ni&&Te.layers.test(Z.layers)){let Rn=Ae.side;Ae.side=Sn,Ae.needsUpdate=!0,Gi(Te,K,Z,cn,Ae,Kt),Ae.side=Rn,Ae.needsUpdate=!0,re=!0}}re===!0&&(N.updateMultisampleRenderTarget(xt),N.updateRenderTargetMipmap(xt))}S.setRenderTarget(Wt),S.setClearColor(q,lt),ne!==void 0&&(Z.viewport=ne),S.toneMapping=zt}function Bi(P,Y,K){let Z=Y.isScene===!0?Y.overrideMaterial:null;for(let V=0,xt=P.length;V<xt;V++){let vt=P[V],Wt=vt.object,zt=vt.geometry,ne=Z===null?vt.material:Z,re=vt.group;Wt.layers.test(K.layers)&&Gi(Wt,Y,K,zt,ne,re)}}function Gi(P,Y,K,Z,V,xt){P.onBeforeRender(S,Y,K,Z,V,xt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(S,Y,K,Z,P,xt),V.transparent===!0&&V.side===ni&&V.forceSinglePass===!1?(V.side=Sn,V.needsUpdate=!0,S.renderBufferDirect(K,Y,Z,V,P,xt),V.side=er,V.needsUpdate=!0,S.renderBufferDirect(K,Y,Z,V,P,xt),V.side=ni):S.renderBufferDirect(K,Y,Z,V,P,xt),P.onAfterRender(S,Y,K,Z,V,xt)}function ci(P,Y,K){Y.isScene!==!0&&(Y=Tt);let Z=Ft.get(P),V=g.state.lights,xt=g.state.shadowsArray,vt=V.state.version,Wt=Yt.getParameters(P,V.state,xt,Y,K),zt=Yt.getProgramCacheKey(Wt),ne=Z.programs;Z.environment=P.isMeshStandardMaterial?Y.environment:null,Z.fog=Y.fog,Z.envMap=(P.isMeshStandardMaterial?$:w).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,ne===void 0&&(P.addEventListener("dispose",Et),ne=new Map,Z.programs=ne);let re=ne.get(zt);if(re!==void 0){if(Z.currentProgram===re&&Z.lightsStateVersion===vt)return Me(P,Wt),re}else Wt.uniforms=Yt.getUniforms(P),P.onBeforeCompile(Wt,S),re=Yt.acquireProgram(Wt,zt),ne.set(zt,re),Z.uniforms=Wt.uniforms;let mt=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(mt.clippingPlanes=at.uniform),Me(P,Wt),Z.needsLights=Fs(P),Z.lightsStateVersion=vt,Z.needsLights&&(mt.ambientLightColor.value=V.state.ambient,mt.lightProbe.value=V.state.probe,mt.directionalLights.value=V.state.directional,mt.directionalLightShadows.value=V.state.directionalShadow,mt.spotLights.value=V.state.spot,mt.spotLightShadows.value=V.state.spotShadow,mt.rectAreaLights.value=V.state.rectArea,mt.ltc_1.value=V.state.rectAreaLTC1,mt.ltc_2.value=V.state.rectAreaLTC2,mt.pointLights.value=V.state.point,mt.pointLightShadows.value=V.state.pointShadow,mt.hemisphereLights.value=V.state.hemi,mt.directionalShadowMap.value=V.state.directionalShadowMap,mt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,mt.spotShadowMap.value=V.state.spotShadowMap,mt.spotLightMatrix.value=V.state.spotLightMatrix,mt.spotLightMap.value=V.state.spotLightMap,mt.pointShadowMap.value=V.state.pointShadowMap,mt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=re,Z.uniformsList=null,re}function M(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=fs.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Me(P,Y){let K=Ft.get(P);K.outputColorSpace=Y.outputColorSpace,K.batching=Y.batching,K.batchingColor=Y.batchingColor,K.instancing=Y.instancing,K.instancingColor=Y.instancingColor,K.instancingMorph=Y.instancingMorph,K.skinning=Y.skinning,K.morphTargets=Y.morphTargets,K.morphNormals=Y.morphNormals,K.morphColors=Y.morphColors,K.morphTargetsCount=Y.morphTargetsCount,K.numClippingPlanes=Y.numClippingPlanes,K.numIntersection=Y.numClipIntersection,K.vertexAlphas=Y.vertexAlphas,K.vertexTangents=Y.vertexTangents,K.toneMapping=Y.toneMapping}function Se(P,Y,K,Z,V){Y.isScene!==!0&&(Y=Tt),N.resetTextureUnits();let xt=Y.fog,vt=Z.isMeshStandardMaterial?Y.environment:null,Wt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bs,zt=(Z.isMeshStandardMaterial?$:w).get(Z.envMap||vt),ne=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,re=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),mt=!!K.morphAttributes.position,fe=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,Te=tr;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Te=S.toneMapping);let cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ae=cn!==void 0?cn.length:0,Kt=Ft.get(Z),Rn=g.state.lights;if(j===!0&&(bt===!0||P!==b)){let xn=P===b&&Z.id===R;at.setState(Z,P,xn)}let ye=!1;Z.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Rn.state.version||Kt.outputColorSpace!==Wt||V.isBatchedMesh&&Kt.batching===!1||!V.isBatchedMesh&&Kt.batching===!0||V.isBatchedMesh&&Kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Kt.instancing===!1||!V.isInstancedMesh&&Kt.instancing===!0||V.isSkinnedMesh&&Kt.skinning===!1||!V.isSkinnedMesh&&Kt.skinning===!0||V.isInstancedMesh&&Kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Kt.instancingMorph===!1&&V.morphTexture!==null||Kt.envMap!==zt||Z.fog===!0&&Kt.fog!==xt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==at.numPlanes||Kt.numIntersection!==at.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==re||Kt.morphTargets!==mt||Kt.morphNormals!==fe||Kt.morphColors!==le||Kt.toneMapping!==Te||Kt.morphTargetsCount!==Ae)&&(ye=!0):(ye=!0,Kt.__version=Z.version);let yn=Kt.currentProgram;ye===!0&&(yn=ci(Z,Y,V));let Wi=!1,hn=!1,Qn=!1,we=yn.getUniforms(),Gn=Kt.uniforms;if(At.useProgram(yn.program)&&(Wi=!0,hn=!0,Qn=!0),Z.id!==R&&(R=Z.id,hn=!0),Wi||b!==P){At.buffers.depth.getReversed()?(ht.copy(P.projectionMatrix),Jg(ht),Qg(ht),we.setValue(O,"projectionMatrix",ht)):we.setValue(O,"projectionMatrix",P.projectionMatrix),we.setValue(O,"viewMatrix",P.matrixWorldInverse);let Ln=we.map.cameraPosition;Ln!==void 0&&Ln.setValue(O,qt.setFromMatrixPosition(P.matrixWorld)),Ut.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,hn=!0,Qn=!0)}if(V.isSkinnedMesh){we.setOptional(O,V,"bindMatrix"),we.setOptional(O,V,"bindMatrixInverse");let xn=V.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),we.setValue(O,"boneTexture",xn.boneTexture,N))}V.isBatchedMesh&&(we.setOptional(O,V,"batchingTexture"),we.setValue(O,"batchingTexture",V._matricesTexture,N),we.setOptional(O,V,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",V._indirectTexture,N),we.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",V._colorsTexture,N));let zi=K.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Jt.update(V,K,yn),(hn||Kt.receiveShadow!==V.receiveShadow)&&(Kt.receiveShadow=V.receiveShadow,we.setValue(O,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Gn.envMap.value=zt,Gn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&Y.environment!==null&&(Gn.envMapIntensity.value=Y.environmentIntensity),hn&&(we.setValue(O,"toneMappingExposure",S.toneMappingExposure),Kt.needsLights&&Vr(Gn,Qn),xt&&Z.fog===!0&&Rt.refreshFogUniforms(Gn,xt),Rt.refreshMaterialUniforms(Gn,Z,tt,ft,g.state.transmissionRenderTarget[P.id]),fs.upload(O,M(Kt),Gn,N)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fs.upload(O,M(Kt),Gn,N),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(O,"center",V.center),we.setValue(O,"modelViewMatrix",V.modelViewMatrix),we.setValue(O,"normalMatrix",V.normalMatrix),we.setValue(O,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let xn=Z.uniformsGroups;for(let Ln=0,Dn=xn.length;Ln<Dn;Ln++){let ks=xn[Ln];W.update(ks,yn),W.bind(ks,yn)}}return yn}function Vr(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Fs(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,Y,K){Ft.get(P.texture).__webglTexture=Y,Ft.get(P.depthTexture).__webglTexture=K;let Z=Ft.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){let K=Ft.get(P);K.__webglFramebuffer=Y,K.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,K=0){F=P,L=Y,I=K;let Z=!0,V=null,xt=!1,vt=!1;if(P){let zt=Ft.get(P);if(zt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(O.FRAMEBUFFER,null),Z=!1;else if(zt.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(zt.__hasExternalTextures)N.rebindTextures(P,Ft.get(P.texture).__webglTexture,Ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let mt=P.depthTexture;if(zt.__boundDepthTexture!==mt){if(mt!==null&&Ft.has(mt)&&(P.width!==mt.image.width||P.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}let ne=P.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(vt=!0);let re=Ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(re[Y])?V=re[Y][K]:V=re[Y],xt=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?V=Ft.get(P).__webglMultisampledFramebuffer:Array.isArray(re)?V=re[K]:V=re,U.copy(P.viewport),J.copy(P.scissor),X=P.scissorTest}else U.copy(Dt).multiplyScalar(tt).floor(),J.copy(Qt).multiplyScalar(tt).floor(),X=oe;if(At.bindFramebuffer(O.FRAMEBUFFER,V)&&Z&&At.drawBuffers(P,V),At.viewport(U),At.scissor(J),At.setScissorTest(X),xt){let zt=Ft.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,zt.__webglTexture,K)}else if(vt){let zt=Ft.get(P.texture),ne=Y||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,K||0,ne)}R=-1},this.readRenderTargetPixels=function(P,Y,K,Z,V,xt,vt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(Wt=Wt[vt]),Wt){At.bindFramebuffer(O.FRAMEBUFFER,Wt);try{let zt=P.texture,ne=zt.format,re=zt.type;if(!Ut.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-Z&&K>=0&&K<=P.height-V&&O.readPixels(Y,K,Z,V,ee.convert(ne),ee.convert(re),xt)}finally{let zt=F!==null?Ft.get(F).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,K,Z,V,xt,vt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(Wt=Wt[vt]),Wt){let zt=P.texture,ne=zt.format,re=zt.type;if(!Ut.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-Z&&K>=0&&K<=P.height-V){At.bindFramebuffer(O.FRAMEBUFFER,Wt);let mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(Y,K,Z,V,ee.convert(ne),ee.convert(re),0);let fe=F!==null?Ft.get(F).__webglFramebuffer:null;At.bindFramebuffer(O.FRAMEBUFFER,fe);let le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zg(O,le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.deleteBuffer(mt),O.deleteSync(le),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,K=0){P.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);let Z=Math.pow(2,-K),V=Math.floor(P.image.width*Z),xt=Math.floor(P.image.height*Z),vt=Y!==null?Y.x:0,Wt=Y!==null?Y.y:0;N.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,vt,Wt,V,xt),At.unbindTexture()},this.copyTextureToTexture=function(P,Y,K=null,Z=null,V=0){P.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],Y=arguments[2],V=arguments[3]||0,K=null);let xt,vt,Wt,zt,ne,re,mt,fe,le,Te=P.isCompressedTexture?P.mipmaps[V]:P.image;K!==null?(xt=K.max.x-K.min.x,vt=K.max.y-K.min.y,Wt=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,ne=K.min.y,re=K.isBox3?K.min.z:0):(xt=Te.width,vt=Te.height,Wt=Te.depth||1,zt=0,ne=0,re=0),Z!==null?(mt=Z.x,fe=Z.y,le=Z.z):(mt=0,fe=0,le=0);let cn=ee.convert(Y.format),Ae=ee.convert(Y.type),Kt;Y.isData3DTexture?(N.setTexture3D(Y,0),Kt=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),Kt=O.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),Kt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let Rn=O.getParameter(O.UNPACK_ROW_LENGTH),ye=O.getParameter(O.UNPACK_IMAGE_HEIGHT),yn=O.getParameter(O.UNPACK_SKIP_PIXELS),Wi=O.getParameter(O.UNPACK_SKIP_ROWS),hn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let Qn=P.isDataArrayTexture||P.isData3DTexture,we=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Gn=Ft.get(P),zi=Ft.get(Y),xn=Ft.get(Gn.__renderTarget),Ln=Ft.get(zi.__renderTarget);At.bindFramebuffer(O.READ_FRAMEBUFFER,xn.__webglFramebuffer),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Dn=0;Dn<Wt;Dn++)Qn&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(P).__webglTexture,V,re+Dn),P.isDepthTexture?(we&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(Y).__webglTexture,V,le+Dn),O.blitFramebuffer(zt,ne,xt,vt,mt,fe,xt,vt,O.DEPTH_BUFFER_BIT,O.NEAREST)):we?O.copyTexSubImage3D(Kt,V,mt,fe,le+Dn,zt,ne,xt,vt):O.copyTexSubImage2D(Kt,V,mt,fe,le+Dn,zt,ne,xt,vt);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Kt,V,mt,fe,le,xt,vt,Wt,cn,Ae,Te.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Kt,V,mt,fe,le,xt,vt,Wt,cn,Te.data):O.texSubImage3D(Kt,V,mt,fe,le,xt,vt,Wt,cn,Ae,Te):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,V,mt,fe,xt,vt,cn,Ae,Te.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,V,mt,fe,Te.width,Te.height,cn,Te.data):O.texSubImage2D(O.TEXTURE_2D,V,mt,fe,xt,vt,cn,Ae,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,Rn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Wi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,hn),V===0&&Y.generateMipmaps&&O.generateMipmap(Kt),At.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,K=null,Z=null,V=0){return P.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],Y=arguments[3],V=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,K,Z,V)},this.initRenderTarget=function(P){Ft.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){L=0,I=0,F=null,At.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Zo=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ss=class extends nr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jo=new z,Qo=new z,pf=new Be,Hs=new br,So=new ys,Ac=new z,_f=new z,ra=class extends fn{constructor(t=new An,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Jo.fromBufferAttribute(e,r-1),Qo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Jo.distanceTo(Qo);t.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),So.radius+=s,t.ray.intersectsSphere(So)===!1)return;pf.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(pf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let _=Math.max(0,a.start),y=Math.min(u.count,a.start+a.count);for(let x=_,m=y-1;x<m;x+=d){let g=u.getX(x),C=u.getX(x+1),A=Ao(this,t,Hs,c,g,C);A&&e.push(A)}if(this.isLineLoop){let x=u.getX(y-1),m=u.getX(_),g=Ao(this,t,Hs,c,x,m);g&&e.push(g)}}else{let _=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let x=_,m=y-1;x<m;x+=d){let g=Ao(this,t,Hs,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Ao(this,t,Hs,c,y-1,_);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ao(i,t,e,n,r,s){let a=i.geometry.attributes.position;if(Jo.fromBufferAttribute(a,r),Qo.fromBufferAttribute(a,s),e.distanceSqToSegment(Jo,Qo,Ac,_f)>n)return;Ac.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ac);if(!(c<t.near||c>t.far))return{distance:c,point:_f.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var mf=new z,gf=new z,jo=class extends ra{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)mf.fromBufferAttribute(e,r),gf.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+mf.distanceTo(gf);t.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,c=s-1,d;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),d=n[r]-a,d<0)o=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],p=n[r+1]-u,_=(a-u)/p;return(r+_)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=e||(a.isVector2?new Ct:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,r=[],s=[],a=[],o=new z,c=new Be;for(let _=0;_<=t;_++){let y=_/t;r[_]=this.getTangentAt(y,new z)}s[0]=new z,a[0]=new z;let d=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=d&&(d=u,n.set(1,0,0)),f<=d&&(d=f,n.set(0,1,0)),p<=d&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let _=1;_<=t;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),o.crossVectors(r[_-1],r[_]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(en(r[_-1].dot(r[_]),-1,1));s[_].applyMatrix4(c.makeRotationAxis(o,y))}a[_].crossVectors(r[_],s[_])}if(e===!0){let _=Math.acos(en(s[0].dot(s[t]),-1,1));_/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(_=-_);for(let y=1;y<=t;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],_*y)),a[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sa=class extends Xn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,_=d-this.aY;c=p*u-_*f+this.aX,d=p*f+_*u+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lh=class extends sa{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,t=0,e=0,n=0;function r(s,a,o,c){i=s,t=o,e=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,d){r(a,o,d*(o-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,d,u,f){let p=(a-s)/d-(o-s)/(d+u)+(o-a)/u,_=(o-a)/u-(c-a)/(u+f)+(c-o)/f;p*=u,_*=u,r(a,o,p,_)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var To=new z,Tc=new ld,bc=new ld,wc=new ld,Dh=class extends Xn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new z){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let d,u;this.closed||o>0?d=r[(o-1)%s]:(To.subVectors(r[0],r[1]).add(r[0]),d=To);let f=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(To.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,y=Math.pow(d.distanceToSquared(f),_),x=Math.pow(f.distanceToSquared(p),_),m=Math.pow(p.distanceToSquared(u),_);x<1e-4&&(x=1),y<1e-4&&(y=x),m<1e-4&&(m=x),Tc.initNonuniformCatmullRom(d.x,f.x,p.x,u.x,y,x,m),bc.initNonuniformCatmullRom(d.y,f.y,p.y,u.y,y,x,m),wc.initNonuniformCatmullRom(d.z,f.z,p.z,u.z,y,x,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(d.x,f.x,p.x,u.x,this.tension),bc.initCatmullRom(d.y,f.y,p.y,u.y,this.tension),wc.initCatmullRom(d.z,f.z,p.z,u.z,this.tension));return n.set(Tc.calc(c),bc.calc(c),wc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,c=i*o;return(2*e-2*n+s+a)*c+(-3*e+3*n-2*s-a)*o+s*i+e}function XE(i,t){let e=1-i;return e*e*t}function $E(i,t){return 2*(1-i)*i*t}function qE(i,t){return i*i*t}function Zs(i,t,e,n){return XE(i,t)+$E(i,e)+qE(i,n)}function KE(i,t){let e=1-i;return e*e*e*t}function ZE(i,t){let e=1-i;return 3*e*e*i*t}function JE(i,t){return 3*(1-i)*i*i*t}function QE(i,t){return i*i*i*t}function Js(i,t,e,n,r){return KE(i,t)+ZE(i,e)+JE(i,n)+QE(i,r)}var tl=class extends Xn{constructor(t=new Ct,e=new Ct,n=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,r.x,s.x,a.x,o.x),Js(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nh=class extends Xn{constructor(t=new z,e=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new z){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,r.x,s.x,a.x,o.x),Js(t,r.y,s.y,a.y,o.y),Js(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends Xn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oh=class extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Xn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Zs(t,r.x,s.x,a.x),Zs(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uh=class extends Xn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Zs(t,r.x,s.x,a.x),Zs(t,r.y,s.y,a.y),Zs(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(vf(o,c.x,d.x,u.x,f.x),vf(o,c.y,d.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:Lh,CatmullRomCurve3:Dh,CubicBezierCurve:tl,CubicBezierCurve3:Nh,EllipseCurve:sa,LineCurve:el,LineCurve3:Oh,QuadraticBezierCurve:nl,QuadraticBezierCurve3:Uh,SplineCurve:il}),kh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Fh[r.type]().fromJSON(r))}return this}},ir=class extends kh{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new el(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new nl(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new tl(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r),new Ct(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+d,e+u,n,r,s,a,o,c),this}absellipse(t,e,n,r,s,a,o,c){let d=new sa(t,e,n,r,s,a,o,c);if(this.curves.length>0){let f=d.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var bo=new z,wo=new z,Cc=new z,Co=new Qi,rl=class extends An{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(ds*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,d=[0,0,0],u=["a","b","c"],f=new Array(3),p={},_=[];for(let y=0;y<c;y+=3){a?(d[0]=a.getX(y),d[1]=a.getX(y+1),d[2]=a.getX(y+2)):(d[0]=y,d[1]=y+1,d[2]=y+2);let{a:x,b:m,c:g}=Co;if(x.fromBufferAttribute(o,d[0]),m.fromBufferAttribute(o,d[1]),g.fromBufferAttribute(o,d[2]),Co.getNormal(Cc),f[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let C=0;C<3;C++){let A=(C+1)%3,S=f[C],B=f[A],L=Co[u[C]],I=Co[u[A]],F=`${S}_${B}`,R=`${B}_${S}`;R in p&&p[R]?(Cc.dot(p[R].normal)<=s&&(_.push(L.x,L.y,L.z),_.push(I.x,I.y,I.z)),p[R]=null):F in p||(p[F]={index0:d[C],index1:d[A],normal:Cc.clone()})}}for(let y in p)if(p[y]){let{index0:x,index1:m}=p[y];bo.fromBufferAttribute(o,x),wo.fromBufferAttribute(o,m),_.push(bo.x,bo.y,bo.z),_.push(wo.x,wo.y,wo.z)}this.setAttribute("position",new qe(_,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wr=class extends ir{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ir().fromJSON(r))}return this}},jE={triangulate:function(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Zf(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,d,u,f,p,_;if(n&&(s=rM(i,t,s,e)),i.length>80*e){o=d=i[0],c=u=i[1];for(let y=e;y<r;y+=e)f=i[y],p=i[y+1],f<o&&(o=f),p<c&&(c=p),f>d&&(d=f),p>u&&(u=p);_=Math.max(d-o,u-c),_=_!==0?32767/_:0}return aa(s,a,e,o,c,_,0),a}};function Zf(i,t,e,n,r){let s,a;if(r===_M(i,t,e,n)>0)for(s=t;s<e;s+=n)a=yf(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=yf(s,i[s],i[s+1],a);return a&&ml(a,a.next)&&(la(a),a=a.next),a}function Cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ml(e,e.next)||We(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function aa(i,t,e,n,r,s,a){if(!i)return;!a&&s&&cM(i,n,r,s);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,s?eM(i,n,r,s):tM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(d.i/e|0),la(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=nM(Cr(i),t,e),aa(i,t,e,n,r,s,2)):a===2&&iM(i,t,e,n,r,s):aa(Cr(i),t,e,n,r,s,1);break}}}function tM(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,c=e.y,d=n.y,u=r<s?r<a?r:a:s<a?s:a,f=o<c?o<d?o:d:c<d?c:d,p=r>s?r>a?r:a:s>a?s:a,_=o>c?o>d?o:d:c>d?c:d,y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=p&&y.y>=f&&y.y<=_&&ls(r,o,s,c,a,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function eM(i,t,e,n){let r=i.prev,s=i,a=i.next;if(We(r,s,a)>=0)return!1;let o=r.x,c=s.x,d=a.x,u=r.y,f=s.y,p=a.y,_=o<c?o<d?o:d:c<d?c:d,y=u<f?u<p?u:p:f<p?f:p,x=o>c?o>d?o:d:c>d?c:d,m=u>f?u>p?u:p:f>p?f:p,g=Bh(_,y,t,e,n),C=Bh(x,m,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=g&&S&&S.z<=C;){if(A.x>=_&&A.x<=x&&A.y>=y&&A.y<=m&&A!==r&&A!==a&&ls(o,u,c,f,d,p,A.x,A.y)&&We(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=_&&S.x<=x&&S.y>=y&&S.y<=m&&S!==r&&S!==a&&ls(o,u,c,f,d,p,S.x,S.y)&&We(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=g;){if(A.x>=_&&A.x<=x&&A.y>=y&&A.y<=m&&A!==r&&A!==a&&ls(o,u,c,f,d,p,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=C;){if(S.x>=_&&S.x<=x&&S.y>=y&&S.y<=m&&S!==r&&S!==a&&ls(o,u,c,f,d,p,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function nM(i,t,e){let n=i;do{let r=n.prev,s=n.next.next;!ml(r,s)&&Jf(r,n,n.next,s)&&oa(r,s)&&oa(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),la(n),la(n.next),n=i=s),n=n.next}while(n!==i);return Cr(n)}function iM(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uM(a,o)){let c=Qf(a,o);a=Cr(a,a.next),c=Cr(c,c.next),aa(a,t,e,n,r,s,0),aa(c,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function rM(i,t,e,n){let r=[],s,a,o,c,d;for(s=0,a=t.length;s<a;s++)o=t[s]*n,c=s<a-1?t[s+1]*n:i.length,d=Zf(i,o,c,n,!1),d===d.next&&(d.steiner=!0),r.push(dM(d));for(r.sort(sM),s=0;s<r.length;s++)e=aM(r[s],e);return e}function sM(i,t){return i.x-t.x}function aM(i,t){let e=oM(i,t);if(!e)return t;let n=Qf(e,i);return Cr(n,n.next),Cr(e,e.next)}function oM(i,t){let e=t,n=-1/0,r,s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=s&&p>n&&(n=p,r=e.x<e.next.x?e:e.next,p===s))return r}e=e.next}while(e!==t);if(!r)return null;let o=r,c=r.x,d=r.y,u=1/0,f;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&ls(a<d?s:n,a,c,d,a<d?n:s,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(s-e.x),oa(e,i)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&lM(r,e)))&&(r=e,u=f)),e=e.next;while(e!==o);return r}function lM(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function cM(i,t,e,n){let r=i;do r.z===0&&(r.z=Bh(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,hM(r)}function hM(i){let t,e,n,r,s,a,o,c,d=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<d&&(o++,n=n.nextZ,!!n);t++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,d*=2}while(a>1);return i}function Bh(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ls(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function uM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fM(i,t)&&(oa(i,t)&&oa(t,i)&&pM(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ml(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ml(i,t){return i.x===t.x&&i.y===t.y}function Jf(i,t,e,n){let r=Io(We(i,t,e)),s=Io(We(i,t,n)),a=Io(We(e,n,i)),o=Io(We(e,n,t));return!!(r!==s&&a!==o||r===0&&Po(i,e,t)||s===0&&Po(i,n,t)||a===0&&Po(e,i,n)||o===0&&Po(e,t,n))}function Po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function fM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function pM(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qf(i,t){let e=new Gh(i.i,i.x,i.y),n=new Gh(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function yf(i,t,e,n){let r=new Gh(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _M(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Qs=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];xf(t),Ef(n,t);let a=t.length;e.forEach(xf);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,Ef(n,e[c]);let o=jE.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function xf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var As=class i extends An{constructor(t=new wr([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,c=t.length;o<c;o++){let d=t[o];a(d)}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals();function a(o){let c=[],d=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:_-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:mM,A,S=!1,B,L,I,F;g&&(A=g.getSpacedPoints(u),S=!0,p=!1,B=g.computeFrenetFrames(u,!1),L=new z,I=new z,F=new z),p||(m=0,_=0,y=0,x=0);let R=o.extractPoints(d),b=R.shape,U=R.holes;if(!Qs.isClockWise(b)){b=b.reverse();for(let ot=0,dt=U.length;ot<dt;ot++){let O=U[ot];Qs.isClockWise(O)&&(U[ot]=O.reverse())}}let X=Qs.triangulateShape(b,U),q=b;for(let ot=0,dt=U.length;ot<dt;ot++){let O=U[ot];b=b.concat(O)}function lt(ot,dt,O){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(dt,O)}let Q=b.length,ft=X.length;function tt(ot,dt,O){let yt,pt,Ut,At=ot.x-dt.x,te=ot.y-dt.y,Ft=O.x-ot.x,N=O.y-ot.y,w=At*At+te*te,$=At*N-te*Ft;if(Math.abs($)>Number.EPSILON){let rt=Math.sqrt(w),ut=Math.sqrt(Ft*Ft+N*N),st=dt.x-te/rt,Yt=dt.y+At/rt,Rt=O.x-N/ut,Nt=O.y+Ft/ut,ae=((Rt-st)*N-(Nt-Yt)*Ft)/(At*N-te*Ft);yt=st+At*ae-ot.x,pt=Yt+te*ae-ot.y;let at=yt*yt+pt*pt;if(at<=2)return new Ct(yt,pt);Ut=Math.sqrt(at/2)}else{let rt=!1;At>Number.EPSILON?Ft>Number.EPSILON&&(rt=!0):At<-Number.EPSILON?Ft<-Number.EPSILON&&(rt=!0):Math.sign(te)===Math.sign(N)&&(rt=!0),rt?(yt=-te,pt=At,Ut=Math.sqrt(w)):(yt=At,pt=te,Ut=Math.sqrt(w/2))}return new Ct(yt/Ut,pt/Ut)}let gt=[];for(let ot=0,dt=q.length,O=dt-1,yt=ot+1;ot<dt;ot++,O++,yt++)O===dt&&(O=0),yt===dt&&(yt=0),gt[ot]=tt(q[ot],q[O],q[yt]);let Pt=[],Dt,Qt=gt.concat();for(let ot=0,dt=U.length;ot<dt;ot++){let O=U[ot];Dt=[];for(let yt=0,pt=O.length,Ut=pt-1,At=yt+1;yt<pt;yt++,Ut++,At++)Ut===pt&&(Ut=0),At===pt&&(At=0),Dt[yt]=tt(O[yt],O[Ut],O[At]);Pt.push(Dt),Qt=Qt.concat(Dt)}for(let ot=0;ot<m;ot++){let dt=ot/m,O=_*Math.cos(dt*Math.PI/2),yt=y*Math.sin(dt*Math.PI/2)+x;for(let pt=0,Ut=q.length;pt<Ut;pt++){let At=lt(q[pt],gt[pt],yt);ht(At.x,At.y,-O)}for(let pt=0,Ut=U.length;pt<Ut;pt++){let At=U[pt];Dt=Pt[pt];for(let te=0,Ft=At.length;te<Ft;te++){let N=lt(At[te],Dt[te],yt);ht(N.x,N.y,-O)}}}let oe=y+x;for(let ot=0;ot<Q;ot++){let dt=p?lt(b[ot],Qt[ot],oe):b[ot];S?(I.copy(B.normals[0]).multiplyScalar(dt.x),L.copy(B.binormals[0]).multiplyScalar(dt.y),F.copy(A[0]).add(I).add(L),ht(F.x,F.y,F.z)):ht(dt.x,dt.y,0)}for(let ot=1;ot<=u;ot++)for(let dt=0;dt<Q;dt++){let O=p?lt(b[dt],Qt[dt],oe):b[dt];S?(I.copy(B.normals[ot]).multiplyScalar(O.x),L.copy(B.binormals[ot]).multiplyScalar(O.y),F.copy(A[ot]).add(I).add(L),ht(F.x,F.y,F.z)):ht(O.x,O.y,f/u*ot)}for(let ot=m-1;ot>=0;ot--){let dt=ot/m,O=_*Math.cos(dt*Math.PI/2),yt=y*Math.sin(dt*Math.PI/2)+x;for(let pt=0,Ut=q.length;pt<Ut;pt++){let At=lt(q[pt],gt[pt],yt);ht(At.x,At.y,f+O)}for(let pt=0,Ut=U.length;pt<Ut;pt++){let At=U[pt];Dt=Pt[pt];for(let te=0,Ft=At.length;te<Ft;te++){let N=lt(At[te],Dt[te],yt);S?ht(N.x,N.y+A[u-1].y,A[u-1].x+O):ht(N.x,N.y,f+O)}}}nt(),j();function nt(){let ot=r.length/3;if(p){let dt=0,O=Q*dt;for(let yt=0;yt<ft;yt++){let pt=X[yt];Ht(pt[2]+O,pt[1]+O,pt[0]+O)}dt=u+m*2,O=Q*dt;for(let yt=0;yt<ft;yt++){let pt=X[yt];Ht(pt[0]+O,pt[1]+O,pt[2]+O)}}else{for(let dt=0;dt<ft;dt++){let O=X[dt];Ht(O[2],O[1],O[0])}for(let dt=0;dt<ft;dt++){let O=X[dt];Ht(O[0]+Q*u,O[1]+Q*u,O[2]+Q*u)}}n.addGroup(ot,r.length/3-ot,0)}function j(){let ot=r.length/3,dt=0;bt(q,dt),dt+=q.length;for(let O=0,yt=U.length;O<yt;O++){let pt=U[O];bt(pt,dt),dt+=pt.length}n.addGroup(ot,r.length/3-ot,1)}function bt(ot,dt){let O=ot.length;for(;--O>=0;){let yt=O,pt=O-1;pt<0&&(pt=ot.length-1);for(let Ut=0,At=u+m*2;Ut<At;Ut++){let te=Q*Ut,Ft=Q*(Ut+1),N=dt+yt+te,w=dt+pt+te,$=dt+pt+Ft,rt=dt+yt+Ft;qt(N,w,$,rt)}}}function ht(ot,dt,O){c.push(ot),c.push(dt),c.push(O)}function Ht(ot,dt,O){$t(ot),$t(dt),$t(O);let yt=r.length/3,pt=C.generateTopUV(n,r,yt-3,yt-2,yt-1);Tt(pt[0]),Tt(pt[1]),Tt(pt[2])}function qt(ot,dt,O,yt){$t(ot),$t(dt),$t(yt),$t(dt),$t(O),$t(yt);let pt=r.length/3,Ut=C.generateSideWallUV(n,r,pt-6,pt-3,pt-2,pt-1);Tt(Ut[0]),Tt(Ut[1]),Tt(Ut[3]),Tt(Ut[1]),Tt(Ut[2]),Tt(Ut[3])}function $t(ot){r.push(c[ot*3+0]),r.push(c[ot*3+1]),r.push(c[ot*3+2])}function Tt(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gM(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Fh[r.type]().fromJSON(r)),new i(n,t.options)}},mM={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],d=t[r*3],u=t[r*3+1];return[new Ct(s,a),new Ct(o,c),new Ct(d,u)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],d=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[r*3],_=t[r*3+1],y=t[r*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new Ct(a,1-c),new Ct(d,1-f),new Ct(p,1-y),new Ct(x,1-g)]:[new Ct(o,1-c),new Ct(u,1-f),new Ct(_,1-y),new Ct(m,1-g)]}};function gM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sl=class i extends An{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],f=new z,p=new z,_=[],y=[],x=[],m=[];for(let g=0;g<=n;g++){let C=[],A=g/n,S=0;g===0&&a===0?S=.5/e:g===n&&c===Math.PI&&(S=-.5/e);for(let B=0;B<=e;B++){let L=B/e;f.x=-t*Math.cos(r+L*s)*Math.sin(a+A*o),f.y=t*Math.cos(a+A*o),f.z=t*Math.sin(r+L*s)*Math.sin(a+A*o),y.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(L+S,1-A),C.push(d++)}u.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let A=u[g][C+1],S=u[g][C],B=u[g+1][C],L=u[g+1][C+1];(g!==0||a>0)&&_.push(A,S,L),(g!==n-1||c<Math.PI)&&_.push(S,B,L)}this.setIndex(_),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var al=class extends nr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break e}a=e.length;break n}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wh=class extends Ts{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:s=t,o=2*e-n;break;case vu:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gu:a=t,c=2*n-e;break;case vu:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let d=(n-e)*.5,u=this.valueSize;this._weightPrev=d/(e-o),this._weightNext=d/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,d=c-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,_=this._weightNext,y=(n-e)/(r-e),x=y*y,m=x*y,g=-p*m+2*p*x-p*y,C=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*y+1,A=(-1-_)*m+(1.5+_)*x+.5*y,S=_*m-_*x;for(let B=0;B!==o;++B)s[B]=g*a[u+B]+C*a[d+B]+A*a[c+B]+S*a[f+B];return s}},zh=class extends Ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,d=c-o,u=(n-e)/(r-e),f=1-u;for(let p=0;p!==o;++p)s[p]=a[d+p]*f+a[c+p]*u;return s}},Yh=class extends Ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&vM(r))for(let o=0,c=r.length;o!==c;++o){let d=r[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jl,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,d=t[o],u=t[o+1];if(d!==u&&(o!==1||d!==t[0]))if(r)c=!0;else{let f=o*n,p=f-n,_=f+n;for(let y=0;y!==n;++y){let x=e[f+y];if(x!==e[p+y]||x!==e[_+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let _=0;_!==n;++_)e[p+_]=e[f+_]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,d=0;d!==n;++d)e[c+d]=e[o+d];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=_h;var Pr=class extends ai{constructor(t,e,n){super(t,e,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Fo;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends ai{};Vh.prototype.ValueTypeName="color";var Hh=class extends ai{};Hh.prototype.ValueTypeName="number";var Xh=class extends Ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(r-e),d=t*o;for(let u=d+o;d!==u;d+=4)si.slerpFlat(s,0,a,d-o,a,d,c);return s}},ol=class extends ai{InterpolantFactoryMethodLinear(t){return new Xh(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends ai{constructor(t,e,n){super(t,e,n)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Fo;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends ai{};$h.prototype.ValueTypeName="vector";var qh=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return d.push(u,f),this},this.removeHandler=function(u){let f=d.indexOf(u);return f!==-1&&d.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=d.length;f<p;f+=2){let _=d[f],y=d[f+1];if(_.global&&(_.lastIndex=0),_.test(u))return y}return null}}},yM=new qh,Kh=class{constructor(t){this.manager=t!==void 0?t:yM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ll=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cl=class extends ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pc=new Be,Mf=new z,Sf=new z,Zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jh=class extends Zh{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cd="\\[\\]\\.:\\/",xM=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",EM="[^"+cd.replace("\\.","")+"]",MM=/((?:WC+[\/:])*)/.source.replace("WC",hd),SM=/(WCOD+)?/.source.replace("WCOD",EM),AM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),TM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),bM=new RegExp("^"+MM+SM+AM+TM+"$"),wM=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let r=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xM,"")}static parseTrackName(t){let e=bM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);wM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===d){d=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let a=t[r];if(a===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Qh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var Af=new Be,dl=class{constructor(t,e,n=0,r=1/0){this.ray=new br(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(t,e=!0,n=[]){return jh(t,this,n,e),n.sort(Tf),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)jh(t[r],this,n,e);return n.sort(Tf),n}};function Tf(i,t){return i.distance-t.distance}function jh(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)jh(s[a],t,e,!0)}}var ca=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(en(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ul=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jf={type:"change"},ud={type:"start"},ep={type:"end"},gl=new br,tp=new Fn,PM=Math.cos(70*Wf.DEG2RAD),Je=new z,Tn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dd=1e-6,vl=class extends ul{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rr.ROTATE,MIDDLE:Rr.DOLLY,RIGHT:Rr.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new si,this._lastTargetPosition=new z,this._quat=new si().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new z,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new z,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=RM.bind(this),this._onPointerDown=IM.bind(this),this._onPointerUp=LM.bind(this),this._onContextMenu=BM.bind(this),this._onMouseWheel=OM.bind(this),this._onKeyDown=UM.bind(this),this._onTouchStart=FM.bind(this),this._onTouchMove=kM.bind(this),this._onMouseDown=DM.bind(this),this._onMouseMove=NM.bind(this),this._interceptControlDown=GM.bind(this),this._interceptControlUp=WM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jf),this.update(),this.state=Re.NONE}update(t=null){let e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Je.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let d=new z(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(o),this.object.updateMatrixWorld(),a=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<PM?this.object.lookAt(this.target):(tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(tp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dd||this._lastTargetPosition.distanceToSquared(this.target)>dd?(this.dispatchEvent(jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Tn/60*this.autoRotateSpeed*t:Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Je.copy(r).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function IM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function RM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function LM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=Re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function DM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case Rr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case Rr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(ud)}function NM(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function OM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(ud),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ep))}function UM(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function FM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Lr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case Lr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case Lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(ud)}function kM(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function BM(i){this.enabled!==!1&&i.preventDefault()}function GM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bn=Uint8Array,Cs=Uint16Array,zM=Int32Array,ip=new Bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),rp=new Bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),YM=new Bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),sp=function(i,t){for(var e=new Cs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new zM(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},ap=sp(ip,2),op=ap.b,VM=ap.r;op[28]=258,VM[258]=28;var lp=sp(rp,0),HM=lp.b,qS=lp.r,_d=new Cs(32768);for(be=0;be<32768;++be)Oi=(be&43690)>>1|(be&21845)<<1,Oi=(Oi&52428)>>2|(Oi&13107)<<2,Oi=(Oi&61680)>>4|(Oi&3855)<<4,_d[be]=((Oi&65280)>>8|(Oi&255)<<8)>>1;var Oi,be,da=(function(i,t,e){for(var n=i.length,r=0,s=new Cs(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new Cs(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new Cs(1<<t);var c=15-t;for(r=0;r<n;++r)if(i[r])for(var d=r<<4|i[r],u=t-i[r],f=a[i[r]-1]++<<u,p=f|(1<<u)-1;f<=p;++f)o[_d[f]>>c]=d}else for(o=new Cs(n),r=0;r<n;++r)i[r]&&(o[r]=_d[a[i[r]-1]++]>>15-i[r]);return o}),fa=new Bn(288);for(be=0;be<144;++be)fa[be]=8;var be;for(be=144;be<256;++be)fa[be]=9;var be;for(be=256;be<280;++be)fa[be]=7;var be;for(be=280;be<288;++be)fa[be]=8;var be,cp=new Bn(32);for(be=0;be<32;++be)cp[be]=5;var be;var XM=da(fa,9,1);var $M=da(cp,5,1),fd=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},oi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},pd=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},qM=function(i){return(i+7)/8|0},gd=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Bn(i.subarray(t,e))};var KM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],kn=function(i,t,e){var n=new Error(t||KM[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,kn),!e)throw n;return n},ZM=function(i,t,e,n){var r=i.length,s=n?n.length:0,a=r*8,o=!e,c=t.i,d=o||c!=2,u=t.f||0,f=t.p||0,p=t.b||0,_=t.l,y=t.d,x=t.m,m=t.n;if(!r||u&&!_)return o?new Bn(0):e.subarray(0,t.b||0);o&&(e=new Bn(r*3));var g=function(Tt){var ot=e.length;if(Tt>ot){var dt=new Bn(Math.max(ot*2,Tt));dt.set(e),e=dt}};do{if(!_){u=oi(i,f,1);var C=oi(i,f+1,3);if(f+=3,C)if(C==1)_=XM,y=$M,x=9,m=5;else if(C==2){var L=oi(i,f,31)+257,I=oi(i,f+10,15)+4,F=L+oi(i,f+5,31)+1;f+=14;for(var R=new Bn(F),b=new Bn(19),U=0;U<I;++U)b[YM[U]]=oi(i,f+U*3,7);f+=I*3;for(var J=fd(b),X=(1<<J)-1,q=da(b,J,1),U=0;U<F;){var lt=q[oi(i,f,X)];f+=lt&15;var A=lt>>4;if(A<16)R[U++]=A;else{var Q=0,ft=0;for(A==16?(ft=3+oi(i,f,3),f+=2,Q=R[U-1]):A==17?(ft=3+oi(i,f,7),f+=3):A==18&&(ft=11+oi(i,f,127),f+=7);ft--;)R[U++]=Q}}var tt=R.subarray(0,L),gt=R.subarray(L);x=fd(tt),m=fd(gt),_=da(tt,x,1),y=da(gt,m,1)}else kn(1);else{var A=qM(f)+4,S=i[A-4]|i[A-3]<<8,B=A+S;if(B>r){c&&kn(0);break}d&&g(p+S),e.set(i.subarray(A,Math.min(B,A+e.length-p)),p),t.b=p+=S,t.p=f=B*8,t.f=u;continue}if(f>a){c&&kn(0);break}}d&&g(p+131072);for(var Pt=(1<<x)-1,Dt=(1<<m)-1,Qt=f;;Qt=f){var Q=_[pd(i,f)&Pt],oe=Q>>4;if(f+=Q&15,f>a){c&&kn(0);break}if(Q||kn(2),oe<256)e[p++]=oe;else if(oe==256){Qt=f,_=null;break}else{var nt=oe-254;if(oe>264){var U=oe-257,j=ip[U];nt=oi(i,f,(1<<j)-1)+op[U],f+=j}var bt=y[pd(i,f)&Dt],ht=bt>>4;bt||kn(3),f+=bt&15;var gt=HM[ht];if(ht>3){var j=rp[ht];gt+=pd(i,f)&(1<<j)-1,f+=j}if(f>a){c&&kn(0);break}d&&g(p+131072);var Ht=p+nt;if(p<gt){var qt=s-gt,$t=Math.min(gt,Ht);for(qt+p<0&&kn(3);p<$t;++p)e[p]=n[qt+p]}for(;p<Ht;++p)e[p]=e[p-gt]}}t.l=_,t.p=Qt,t.b=p,t.f=u,_&&(u=1,t.m=x,t.d=y,t.n=m)}while(!u&&(d||p<e.length));return p!=e.length&&o?gd(e,0,p):e.subarray(0,p)};var JM=new Bn(0);var pi=function(i,t){return i[t]|i[t+1]<<8},$n=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},ua=function(i,t){return $n(i,t)+$n(i,t+4)*4294967296};function QM(i,t){return ZM(i,{i:2},t&&t.out,t&&t.dictionary)}var md=typeof TextDecoder<"u"&&new TextDecoder,jM=0;try{md.decode(JM,{stream:!0}),jM=1}catch{}var tS=function(i){for(var t="",e=0;;){var n=i[e++],r=(n>127)+(n>223)+(n>239);if(e+r>i.length)return{s:t,r:gd(i,e-1)};r?r==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function np(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(md)return md.decode(i);var r=tS(i),s=r.s,e=r.r;return e.length&&kn(8),s}}var eS=function(i,t){return t+30+pi(i,t+26)+pi(i,t+28)},nS=function(i,t,e){return t?np(i):e?e(i):np(i,!0)},iS=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},rS=function(i,t,e){var n=pi(i,t+28),r=pi(i,t+30),s=nS(i.subarray(t+46,t+46+n),pi(i,t+8)&2048,e),a=t+46+n,o=sS(i,a,r,$n(i,t+20),$n(i,t+24),$n(i,t+42)),c=o[0],d=o[1],u=o[2];return[pi(i,t+10),iS($n(i,t+12)),c,d,s,a+r+pi(i,t+32),$n(i,t+38),u]},sS=function(i,t,e,n,r,s){var a=n==4294967295,o=r==4294967295,c=s==4294967295,d=t+e,u=a+o+c;if(u){for(;t+4<d;t+=4+pi(i,t+2))if(pi(i,t)==1)return[a?ua(i,t+4+8*o):n,o?ua(i,t+4):r,c?ua(i,t+4+8*(o+a)):s,1]}return[n,r,s,0]};function hp(i,t){for(var e=Object.create(null),n=i.length,r=n-22;$n(i,r)!=101010256;--r)(r<0||n-r>65558)&&kn(13);var s=pi(i,r+8),a=$n(i,r+16);if($n(i,r-20)==117853008){var o=ua(i,r-12);$n(i,o)==101075792&&(s=$n(i,o+32),a=ua(i,o+48))}if(!s)return e;for(var c=t&&t.filter,d=t&&t.filenameDecoder,u=0;u<s;++u){var f=rS(i,a,d),p=f[0],_=f[1],y=f[2],x=f[3],m=f[4],g=f[5],C=f[6],A=f[7],S=eS(i,A);a=g,(a>n||S+y>n||p==8&&x>y*1032)&&kn(13),(!c||c({name:m,compression:p,mtime:_,attrs:C,size:y,originalSize:x}))&&(p?p==8?e[m]=QM(i.subarray(S,S+y),{out:new Bn(x)}):kn(14,"unknown compression type "+p):e[m]=gd(i,S,S+y))}return e}function El(i,t,e){let n=Math.max(t,e),r=n*.002,s=[];for(let a of i){let{e:o,x0:c,y1:d}=a;if(o.kind||a.txt)continue;let u=o.center?[{x:o.center.x-o.radius,y:o.center.y-o.radius},{x:o.center.x+o.radius,y:o.center.y+o.radius}]:o.vertices;if(o.type==="ARC"){let m=o.endAngle-o.startAngle;m<=0&&(m+=Math.PI*2),u=Array.from({length:65},(g,C)=>{let A=o.startAngle+m*C/64;return{x:o.center.x+o.radius*Math.cos(A),y:o.center.y+o.radius*Math.sin(A)}})}if(!u?.length)continue;let f=1/0,p=1/0,_=-1/0,y=-1/0;for(let m of u){let g=m.x-c,C=d-m.y;f=Math.min(f,g),_=Math.max(_,g),p=Math.min(p,C),y=Math.max(y,C)}if(!(_-f<t*.7&&y-p<e*.7))continue;a.bounds={l:f,r:_,t:p,b:y};let x=[a];for(let m=s.length-1;m>=0;m--){let g=s[m];if(!(g.l>_+r||g.r<f-r||g.t>y+r||g.b<p-r)){if(f=Math.min(f,g.l),_=Math.max(_,g.r),p=Math.min(p,g.t),y=Math.max(y,g.b),g.list.length>x.length){let C=x;x=g.list,g.list=C}for(let C of g.list)x.push(C);s.splice(m,1)}}if(s.push({l:f,r:_,t:p,b:y,list:x}),s.length>3e3)return[]}return s.map(a=>({...a,w:a.r-a.l,h:a.b-a.t})).filter(a=>Math.min(a.w,a.h)>r*2&&a.w<t*.69&&a.h<e*.69).sort((a,o)=>o.w*o.h-a.w*a.h).slice(0,18)}function Sp(i){let t=[];for(let e of i)for(let n of i)for(let r of i){if(new Set([e,n,r]).size!==3)continue;let s=Math.max(Math.abs(e.w-n.w)/e.w,Math.abs(e.h-r.h)/e.h,Math.abs(n.h-r.w)/r.w,Math.abs(e.l-n.l)/e.w,Math.abs(e.t-r.t)/e.h);s<.04&&t.push({f:e,t:n,s:r,err:s})}return t.sort((e,n)=>e.err-n.err)}var Ge=[],Ba=[],bl,it=i=>document.getElementById(i),_e=(i,t)=>it(i).onclick=t,Ue=i=>it("status").textContent=i,wl=it("stage"),ve=it("flat"),Xt=ve.getContext("2d"),or=new Zo,Zn=new Ms(-1,1,1,-1,.01,1e4),gn,Oa,Ne=[],Fr=[],Pn=-1,De,Dl=!1,Fd=!1,Cl,Ga=1,Ua,Jn=1,gi=0,vi=0,Oe,wn,Wa=!1,Cp,vn,nn,an,Tl,Fa,sr,ar=(...i)=>new z(...i),Ns=!1,Is=[],Pl=[],m3Segs=[],m3Anchor=null,m3Undo=[],m3Redo=[],measUndo=[],measRedo=[],selMeasure=-1,hoverMeasure=-1,hoverMeasureDel=!1,measureHits=[],oeCloseHit=null,pairUndo=[],pairRedo=[],lastPairPin=null,clickUndo=[],clickRedo=[],suppressClickHist=!1,actionOrder2D=[],redoOrder2D=[],lastRightDragDist=0,preCropSnap=null;
function disposePl(){for(let i of Pl)or.remove(i),i.geometry.dispose(),i.material.dispose();Pl=[]}
function snapM3(){return{segs:m3Segs.map(p=>[p[0].clone(),p[1].clone()]),anchor:m3Anchor?m3Anchor.clone():null}}
function sync3DBtns(){if(!it("undo3"))return;it("undo3").disabled=!(m3Undo.length||clickUndo.length);it("redo3").disabled=!(m3Redo.length||clickRedo.length);it("clear3").disabled=!(m3Anchor||m3Segs.length||Pn>=0)}
function paintM3(){disposePl();Is=m3Anchor?[m3Anchor]:m3Segs.at(-1)?[...m3Segs.at(-1)]:[];const addPt=(p,col)=>{let t=new Mn(new sl(.015/Zn.zoom,16,12),new xs({color:col,depthTest:!1}));t.position.copy(p);t.renderOrder=12;or.add(t);Pl.push(t)};for(const [a,b] of m3Segs){addPt(a,13375813);addPt(b,13375813);let e=new ra(new An().setFromPoints([a,b]),new Ss({color:13375813,depthTest:!1}));e.renderOrder=11;or.add(e);Pl.push(e)}if(m3Anchor)addPt(m3Anchor,30889);sync3DBtns();Os()}
function updateM3Hint(){if(De!=="3")return;if(!Ns){it("hint").textContent=m3Segs.length?"Đang giữ "+m3Segs.length+" đoạn đo 3D · Kéo để xoay · Chuột phải: tùy chọn & xóa đo":"Kéo để xoay · Chạm để chọn · Chuột phải: tách riêng, xuyên thấu & tùy chọn";return}if(m3Anchor){it("hint").textContent="Đã chọn điểm 1 · Chọn điểm thứ hai trên bề mặt (Chuột phải / Ctrl+Z để bỏ điểm 1)";return}if(m3Segs.length){const [a,b]=m3Segs.at(-1),sc=Fr[0]?.scale.x||1,d=(a.distanceTo(b)/sc).toFixed(2),dx=(Math.abs(b.x-a.x)/sc).toFixed(2),dy=(Math.abs(b.y-a.y)/sc).toFixed(2),dz=(Math.abs(b.z-a.z)/sc).toFixed(2);it("hint").textContent="Khoảng cách 3D ≈ "+d+" mm (ΔX "+dx+" · ΔY "+dy+" · ΔZ "+dz+")"+(m3Segs.length>1?" · "+m3Segs.length+" đoạn":"")+" · Chuột phải: hoàn tác / xóa đo";return}it("hint").textContent="Chọn hai điểm trên bề mặt · Kéo để xoay · Chuột phải: tùy chọn"}
function kd(){m3Segs=[];m3Anchor=null;m3Undo=[];m3Redo=[];Is=[];disposePl();sync3DBtns()}
function Bd(i){if(!i)m3Anchor=null;Ns=i,it("measure3").classList.toggle("active",i),paintM3(),updateM3Hint(),i&&(cancelAnimationFrame(Fa),it("explode").value=0),it("play").disabled=it("explode").disabled=i,De==="3"&&Us()}
function undo3D(){if((Ns&&m3Undo.length)||(!Ns&&m3Undo.length&&!clickUndo.length)){m3Redo.push(snapM3());const st=m3Undo.pop();m3Segs=st.segs;m3Anchor=st.anchor;paintM3();updateM3Hint();return true}if(clickUndo.length){const ok=undoClickSelection();sync3DBtns();return ok}return false}
function redo3D(){if((Ns&&m3Redo.length)||(!Ns&&m3Redo.length&&!clickRedo.length)){m3Undo.push(snapM3());const st=m3Redo.pop();m3Segs=st.segs;m3Anchor=st.anchor;paintM3();updateM3Hint();return true}if(clickRedo.length){const ok=redoClickSelection();sync3DBtns();return ok}return false}
function clear3D(){if(m3Anchor||m3Segs.length){m3Undo.push(snapM3());m3Redo=[];m3Anchor=null;m3Segs=[];paintM3();updateM3Hint();return true}if(Pn>=0){selectWithHistory(-1);sync3DBtns();return true}return false}
_e("measure3",()=>Bd(!Ns));_e("undo3",undo3D);_e("redo3",redo3D);_e("clear3",clear3D);
function OS(i){m3Undo.push(snapM3());if(m3Undo.length>40)m3Undo.shift();m3Redo=[];if(m3Anchor&&m3Anchor.distanceTo(i)<1e-4){m3Anchor=null;paintM3();updateM3Hint();return}if(!m3Anchor)m3Anchor=i.clone();else{m3Segs.push([m3Anchor,i.clone()]);m3Anchor=null}paintM3();updateM3Hint()}
function US(){if(gn)return;gn=new Ko({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),gn.setPixelRatio(Math.min(devicePixelRatio,2)),wl.prepend(gn.domElement),Oa=new vl(Zn,gn.domElement),Oa.addEventListener("change",Os),or.add(new cl(16777215,13885421,1.85));let i=new hl(16777215,2.2);i.position.set(3,6,4),or.add(i);let t,suppressCtx3=false,lp3=0,tp3=new Set;const clrLp3=()=>{if(lp3){clearTimeout(lp3);lp3=0}};gn.domElement.onpointerdown=e=>{clrLp3();if(e.pointerType==="touch")tp3.add(e.pointerId);if(tp3.size>1){t=null;return}t=[e.clientX,e.clientY,e.button,e.pointerType,e.offsetX,e.offsetY];suppressCtx3=false;if(e.pointerType==="touch"){lp3=setTimeout(()=>{lp3=0;if(!t||tp3.size!==1)return;const synth={clientX:t[0],clientY:t[1],offsetX:t[4],offsetY:t[5],target:gn.domElement};t=null;navigator.vibrate?.(18);if(Ns&&m3Anchor){undo3D();Ue("Đã hủy điểm 1 (nhấn giữ)")}else open3DCtxMenu(synth)},460)}};gn.domElement.onpointermove=e=>{if(lp3&&t&&Math.hypot(e.clientX-t[0],e.clientY-t[1])>12)clrLp3()};gn.domElement.onpointercancel=e=>{tp3.delete(e.pointerId);clrLp3();t=null};gn.domElement.onpointerup=e=>{tp3.delete(e.pointerId);clrLp3();if(!t)return;const dist=Math.hypot(e.clientX-t[0],e.clientY-t[1]),btn=t[2],pt=t[3];t=null;if(dist>(pt==="touch"?14:5)){if(btn===2)suppressCtx3=true;return}if(btn===2){if(Ns&&m3Anchor){suppressCtx3=true;undo3D()}return}if(btn!==0)return;let n=gn.domElement.getBoundingClientRect(),r=new dl;r.setFromCamera({x:2*e.offsetX/n.width-1,y:1-2*e.offsetY/n.height},Zn);let s=r.intersectObjects(Fr,!1).find(a=>a.object.visible&&a.point.x<=Ip());if(Ns){s&&OS(s.point)}else{const hitIdx=s?Fr.indexOf(s.object):-1;selectWithHistory(hitIdx>=0&&hitIdx===Pn?-1:hitIdx)}};gn.domElement.addEventListener("contextmenu",e=>{e.preventDefault();if(e.pointerType==="touch")return;if(suppressCtx3){suppressCtx3=false;return}open3DCtxMenu(e)})}function Ip(){return it("cut").value==100?1e3:(it("cut").value-50)*.026}function Os(){De=="3"&&gn&&gn.render(or,Zn)}function Us(){if(De!="3")return Qe();gn.clippingPlanes=[new Fn(ar(-1,0,0),Ip())],Fr.forEach((i,t)=>{i.position.copy(i.base).addScaledVector(i.dir,it("explode").value/100),i.visible=!Dl||t==Pn,i.material.color.set(t==Pn?16161595:Ne[t].color||[4226214,2462332,10187702,11555427,7571796,6911111][t%6]),i.material.opacity=Fd&&t!=Pn?.16:1,i.material.transparent=i.material.opacity<1,i.material.depthWrite=!i.material.transparent,i.children[0].visible=!i.material.transparent}),Os()}function za(i=1,t=.72,e=1.45){Oa.target.set(0,0,0),Zn.position.set(i*5,t*5,e*5),Zn.up.set(0,t==1&&i==0?0:1,t==1&&i==0?-1:0),Zn.lookAt(Oa.target),Oa.update(),Os()}function Rp(){let i=wl.clientWidth,t=wl.clientHeight;if(De=="3"){gn.setSize(i,t);let e=Math.max(1,t/i)*1.47;Object.assign(Zn,{left:-e*i/t,right:e*i/t,top:e,bottom:-e}),Zn.updateProjectionMatrix(),Os()}else if(ve.width!==i||ve.height!==t||!arguments.length)ve.width=i,ve.height=t,Qe()}new ResizeObserver(Rp).observe(wl);function Br(i){if(Ne[i]&&!layerVisible(Ne[i]))return Ue("Đối tượng thuộc lớp đang ẩn.");it("reader").hidden=true;pairPick(i);lr&&Ne[i]&&!lr.has(Ne[i])&&Rl(),Pn=i,De=="dxf"&&Ge.length&&Up();let t=Ne[i];if(it("info").textContent=t?t.n+`
`+t.d:"Ch\u1ECDn \u0111\u1ED1i t\u01B0\u1EE3ng ho\u1EB7c khoanh v\xF9ng \u0111\u1EC3 xem chi ti\u1EBFt.",t?.e?.type==="CIRCLE"){let e=t.e.center,n=t.e.radius,r=[];Ne.forEach((s,a)=>{let o=s.e?.center;a!==i&&layerVisible(s)&&s.e?.type==="CIRCLE"&&Math.abs(s.e.radius-n)<1e-5&&Math.hypot(o.x-e.x,o.y-e.y)>2*n&&Math.min(Math.abs(o.x-e.x),Math.abs(o.y-e.y))<1e-4&&r.push(a+1)}),r.length&&(it("info").textContent+="\\nC\xF9ng \u0111\u01B0\u1EDDng k\xEDnh v\xE0 th\u1EB3ng h\xE0ng \u2022 "+r.slice(0,10).join(", ")+" (c\u1EA7n ki\u1EC3m tra h\xECnh chi\u1EBFu)")}highlightDetail(i),sync3DBtns(),typeof sync2DBtns==="function"&&sync2DBtns(),Us()}function Ya(){Rs.clear();hideHatch=false;if(it("geometryOnly"))it("geometryOnly").textContent="Chỉ xem hình";if(it("toggleHatch"))it("toggleHatch").textContent="Ẩn mặt cắt";it("legend").querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-pressed","true"));Rl(),kd(),Ns&&Bd(!1),Gr("pan"),cancelAnimationFrame(Fa),Dl=Fd=Wa=!1,Oe=null,Jn=1,gi=vi=0;for(let i of["solo","glass","crop"])it(i).classList.remove("active");it("explode").value=0,it("cut").value=100,De=="3"&&(Zn.zoom=1,za()),Rp(),Us()}
let cadGrid,detailIds=[],detailPage=0;
const detailSize=100;
function initDetails(){
 const nav=document.createElement('div');
 nav.id='detailNav';nav.className='row';
 nav.innerHTML='<button aria-label="Trang trước">‹</button><span></span><button aria-label="Trang sau">›</button>';
 it('list').before(nav);
 nav.firstChild.onclick=()=>{detailPage--;showDetails()};
 nav.lastChild.onclick=()=>{detailPage++;showDetails()}
}
function filterDetails(){
 if(!it('detailNav'))initDetails();
 const q=it('find').value.toLowerCase();
 detailIds=[];
 for(let i=0;i<Ne.length;i++){
  const v=Ne[i];
  if(layerVisible(v)&&(!q||(v.n+' '+v.d).toLowerCase().includes(q)))detailIds.push(i)
 }
 detailPage=0;showDetails()
}
function showDetails(){
 const list=it('list'),nav=it('detailNav'),start=detailPage*detailSize;
 nav.hidden=detailIds.length<=detailSize;
 nav.firstChild.disabled=!start;nav.lastChild.disabled=start+detailSize>=detailIds.length;
 nav.children[1].textContent=(start+1)+'–'+Math.min(start+detailSize,detailIds.length)+' / '+detailIds.length;
 list.replaceChildren(...detailIds.slice(start,start+detailSize).map(i=>{
  const b=document.createElement('button');b.textContent=(i+1)+'   '+Ne[i].n;
  b.onclick=()=>selectWithHistory(i);b.dataset.id=i;b.classList.toggle('active',i===Pn);return b
 }));
 list.scrollTop=0
}
function highlightDetail(i){
 const list=it('list');
 if(i>=0&&!list.querySelector('[data-id="'+i+'"]')){
  const j=detailIds.indexOf(i);
  if(j>=0){detailPage=Math.floor(j/detailSize);showDetails()}
 }
 list.querySelector('.active')?.classList.remove('active');
 const b=list.querySelector('[data-id="'+i+'"]');
 if(b){b.classList.add('active');b.scrollIntoView({block:'nearest'})}
}
// Conservative world-space bounds. Long entities stay in one overflow bucket.
function prepareSnap(t){const e=t.e;if(t.snaps)return;let n=[];if(e.center){n.push(e.center);for(let r of e.type==="ARC"?[e.startAngle,e.endAngle]:[0,Math.PI/2,Math.PI,1.5*Math.PI])n.push({x:e.center.x+e.radius*Math.cos(r),y:e.center.y+e.radius*Math.sin(r)})}else e.vertices&&(n=e.hatch?[]:e.spline?[e.vertices[0],e.vertices.at(-1)]:e.vertices.slice(),e.type==="LINE"&&n.length===2&&n.push({x:(n[0].x+n[1].x)/2,y:(n[0].y+n[1].y)/2}));t.snaps??=n.map(r=>[r.x-t.x0,t.y1-r.y])}
const cadGrids=new WeakMap();
function indexDrawing(){cadGrid=cadGrids.get(Ne)||null}
async function prepareGrid(Ne,nn,an){
 if(Ne.length<1200)return;
 const size=Math.min(192,Math.ceil(Math.sqrt(Ne.length/6))),sx=size/nn,sy=size/an;
 const cells=[],large=[],boxes=new Float64Array(4*Ne.length),seen=new Uint32Array(Ne.length);
 let stamp=0;
 const clip=v=>Math.max(0,Math.min(size-1,Math.floor(v)));
 for(let i=0;i<Ne.length;i++){
  if(i%2500===0)await yieldCad();
  const v=Ne[i],e=v.e;
  let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
  if(v.rect){const [x,y,w,h]=v.rect;l=x;r=x+w;t=y;b=y+h}
  else if(e.center){
   const x=e.center.x-v.x0,y=v.y1-e.center.y;
   l=x-e.radius;r=x+e.radius;t=y-e.radius;b=y+e.radius
  }else for(const p of e.vertices){
   const x=p.x-v.x0,y=v.y1-p.y;
   l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
  }
  boxes[i*4]=l;boxes[i*4+1]=t;boxes[i*4+2]=r;boxes[i*4+3]=b;
  const x0=clip(l*sx),x1=clip(r*sx),y0=clip(t*sy),y1=clip(b*sy);
  if((x1-x0+1)*(y1-y0+1)>64){large.push(i);continue}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)(cells[y*size+x]??=[]).push(i)
 }
 const query=(l,t,r,b)=>{
  if(++stamp>=4294967295){seen.fill(0);stamp=1}
  const ids=[];
  function collect(a){
   if(!a)return;
   for(const i of a){
    if(seen[i]===stamp)continue;
    seen[i]=stamp;const k=i*4;
    if(boxes[k]<=r&&boxes[k+2]>=l&&boxes[k+1]<=b&&boxes[k+3]>=t)ids.push(i)
   }
  }
  collect(large);
  const x0=clip(l*sx),x1=clip(r*sx),y0=clip(t*sy),y1=clip(b*sy);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)collect(cells[y*size+x]);
  return ids.sort((a,b)=>a-b)
 }
 cadGrids.set(Ne,query)
}
function* drawIds(scale,x,y){
 if(cadGrid&&Jn>1.8)yield* cadGrid((-20-x)/scale,(-20-y)/scale,(ve.width+20-x)/scale,(ve.height+20-y)/scale);
 else yield* Ne.keys();
 if(Pn>=0)yield Pn
}
function nearby(x,y,pixels){
 const d=pixels/rn();
 return cadGrid?cadGrid(x-d,y-d,x+d,y+d).map(i=>Ne[i]):Ne
}
function pickIndex(x,y,test){
 if(!cadGrid)return Ne.findIndex(test);
 const d=12/rn();
 return cadGrid(x-d,y-d,x+d,y+d).find(i=>test(Ne[i]))??-1
}

const layerStates=new WeakMap();
let layerState;
function layerOf(item){return String(item.e?.layer??'0')}
function layerVisible(item){
 const hidden=layerState?.hidden;
 if(!hidden?.size)return true;
 if(hidden.solo!=null)return layerOf(item)===hidden.solo||item.e?.parentLayers?.includes(hidden.solo)===true;
 return !hidden.has(layerOf(item))&&!item.e?.parentLayers?.some(k=>hidden.has(k))
}
function Va(i,t,e){
 layerState=null;
 if(i==='dxf'){
  if(!layerStates.has(t)){
   const counts=new Map();
   for(const item of t){
    const name=layerOf(item);
    counts.set(name,(counts.get(name)||0)+1);
    for(const parent of item.e.parentLayers||[])if(parent!==name)counts.set(parent,(counts.get(parent)||0)+1)
   }
   const defaults=new Set([...counts.keys()].filter(k=>vn?.off?.has(k)));
   layerStates.set(t,{counts,defaults,hidden:new Set(defaults),history:[]})
  }
  layerState=layerStates.get(t)
 }
kd(),measUndo=[],measRedo=[],selMeasure=-1,hoverMeasure=-1,hoverMeasureDel=!1,measureHits=[],oeCloseHit=null,pairUndo=[],pairRedo=[],lastPairPin=null,clickUndo=[],clickRedo=[],actionOrder2D=[],redoOrder2D=[],Ns=!1,it("measure3").classList.remove("active"),it("play").disabled=it("explode").disabled=!1,it("find").value="",WS(e),it("v3").hidden=!0,it("views").hidden=!0,it("nodes").replaceChildren(),Ge=[],Ba=[],GS(i=="dxf"?vn?.bom:null),De=i,Ne=t,Pn=-1,it("name").textContent=e,it("answer").textContent="";let n=i=="3";gn&&(gn.domElement.hidden=!n),ve.hidden=n,it("two").hidden=n,it("three").hidden=it("bars").hidden=!n,it("back").hidden=!(n&&vn),it("lift").hidden=i!="dxf";for(let r of["prev","pg","next"])it(r).hidden=i!="pdf";it("hint").textContent=n?"K\xE9o \u0111\u1EC3 xoay \xB7 Ch\u1EA1m \u0111\u1EC3 ch\u1ECDn \xB7 Chu\u1ED9t ph\u1EA3i: t\xEDnh n\u0103ng ph\u1EE5":"K\xE9o \u0111\u1EC3 di chuy\u1EC3n \xB7 Cu\u1ED9n \u0111\u1EC3 zoom \xB7 Chu\u1ED9t ph\u1EA3i: menu t\xEDnh n\u0103ng ph\u1EE5",it("count").textContent=(n?"Chi ti\u1EBFt":i=="pdf"?"\u0110o\u1EA1n ch\u1EEF":"\u0110\u1ED1i t\u01B0\u1EE3ng")+" \xB7 "+t.length,filterDetails(),indexDrawing(),kS();suppressCadDraw=i==="dxf";try{Ya()}finally{suppressCadDraw=false}suppressClickHist=true;try{Br(t.findIndex(layerVisible))}finally{suppressClickHist=false}sync2DBtns();sync3DBtns()}function Nl(i,t){if(!i.length)throw Error("Kh\xF4ng c\xF3 kh\u1ED1i \u0111\u1ECDc \u0111\u01B0\u1EE3c");US();for(let s of Fr)or.remove(s),s.traverse(a=>{a.geometry.dispose(),a.material.dispose()});let e=new Ni;Fr=i.map(s=>{let a=new Mn(s.g,new al({side:ni,roughness:.57,metalness:.22}));return a.position.copy(s.p||ar()),e.expandByObject(a),a});let n=e.getCenter(ar()),r=2/(Math.max(...e.getSize(ar()).toArray())||1);Fr.forEach((s,a)=>{let o=i[a];s.geometry.computeBoundingBox();let c=s.geometry.boundingBox,d=c.getSize(ar());o.d+=`
Khung bao \u2248 `+d.toArray().map(u=>+u.toFixed(2)).join(" \xD7 ")+" mm",s.scale.setScalar(r),s.position.sub(n).multiplyScalar(r),s.base=s.position.clone(),s.dir=o.dir||c.getCenter(ar()).multiplyScalar(r).add(s.base).normalize().multiplyScalar(.68),s.add(new jo(new rl(s.geometry,28),new Ss({color:2638933}))),or.add(s)}),Va("3",i,t)}function Al(i,t,e,n,r,s,a,o){let c=new wr;if(c.absarc(0,0,e,0,Math.PI*2,!1),n){let d=new ir;d.absarc(0,0,n,0,Math.PI*2,!0),c.holes.push(d)}return{n:i,d:t,color:o,g:new As(c,{depth:r,bevelEnabled:!1,curveSegments:48}).translate(0,0,-r/2).rotateX(-Math.PI/2),p:ar(0,s,0),dir:ar(0,a,0)}}function Lp(){vn=null,Nl([Al("B\u1EA1c l\xF3t","\u1ED0ng r\u1ED7ng \xD836, l\u1ED7 \xD816. Nh\xECn t\u1EEB tr\xEAn \u0111\u1EC3 th\u1EA5y hai \u0111\u01B0\u1EDDng tr\xF2n \u0111\u1ED3ng t\xE2m.",18,8,20,0,0,5278865),Al("Th\xE2n tr\u1EE5c","Th\xE2n tr\u1EE5c \xD816 \u0111i qua t\xE2m b\u1EA1c. Th\u1EED b\u1EADt Xuy\xEAn th\u1EA5u.",8,0,40,2,-.57,5402504),Al("V\xF2ng \u0111\u1EC7m","V\xF2ng \u0111\u1EC7m \xD830, l\u1ED7 \xD817, d\xE0y 3 mm. Quan s\xE1t khe h\u1EDF quanh tr\u1EE5c.",15,8.5,3,11.5,.64,12888693),Al("\u0110\u1EBF ch\u1EB7n","\u0110\u0129a \xD848 \u0111\u1EE1 b\u1EA1c t\u1EEB ph\xEDa d\u01B0\u1EDBi. L\u1ED7 gi\u1EEFa \xD816.",24,8,6,-13,-.3,7901868)],"C\u1EE5m tr\u1EE5c v\xE0 b\u1EA1c l\xF3t \xB7 M\u1EABu h\u1ECDc"),Ue("M\u1EABu minh h\u1ECDa 4 chi ti\u1EBFt \u2022 K\xE9o thanh Th\xE1o r\u1EDDi r\u1ED3i b\u1EA5m L\u1EAFp l\u1EA1i.")}_e("demo",Lp);_e("iso",()=>za());_e("front",()=>za(0,0,1));_e("topV",()=>za(0,1,0));_e("side",()=>za(1,0,0));_e("reset",Ya);for(let i of["solo","glass","crop"])_e(i,()=>{let t=it(i).classList.toggle("active");i=="solo"?Dl=t:i=="glass"?Fd=t:Wa=t,Us()});it("explode").oninput=it("cut").oninput=Us;_e("play",()=>{cancelAnimationFrame(Fa);let i=performance.now(),t=+it("explode").value||100;function e(n){let r=Math.min(1,(n-i)/1900);it("explode").value=t*(1-r*r*(3-2*r)),Us(),r<1&&(Fa=requestAnimationFrame(e))}Fa=requestAnimationFrame(e)});function rn(){return Math.min(ve.width/nn,ve.height/an)*.94*Jn}function Gd(){let i=rn();return[(ve.width-nn*i)/2+gi,(ve.height-an*i)/2+vi]}function paintHatch(r,selected,scale){
 Xt.save();Xt.fillStyle=Xt.strokeStyle;Xt.setLineDash([]);
 if(r.e.solid){Xt.fill(r.path,"evenodd")}
 else{
  Xt.save();Xt.clip(r.path,"evenodd");Xt.lineWidth=(selected?1.6:0.8)/scale;Xt.stroke(r.stripes);Xt.restore()
 }
 if(selected||r.e.limited)Xt.stroke(r.path);
 Xt.restore()
}
let suppressCadDraw=false;function Qe(){if(suppressCadDraw||!nn||De=="3")return;it("percent").textContent=Math.round(Jn*100)+"%";let i=rn(),[t,e]=Gd();if(Xt.setTransform(1,0,0,1,0,0),Xt.clearRect(0,0,ve.width,ve.height),Xt.setTransform(i,0,0,i,t,e),Xt.fillStyle="white",Xt.fillRect(0,0,nn,an),De=="dxf")for(let n of drawIds(i,t,e)){let r=Ne[n];!r||!kl(r)||(Xt.lineWidth=(n==Pn||r.e.ref&&r.e.ref===Ne[Pn]?.e.ref?2.6:1.3)/i,Xt.strokeStyle=n==Pn||r.e.ref&&r.e.ref===Ne[Pn]?.e.ref?"#c34805":Dd[r.cat][1],Xt.setLineDash(/CENTER/i.test(r.e.lineType||"")?[12/i,3/i,2/i,3/i]:/HIDDEN|DASH/i.test(r.e.lineType||"")?[6/i,4/i]:[]),r.e.hatch?paintHatch(r,n===Pn,i):Xt.stroke(r.path),Xt.setLineDash([]),r.e.mark&&(Xt.beginPath(),Xt.arc(r.snaps[0][0],r.snaps[0][1],2.5/i,0,Math.PI*2),Xt.fillStyle=Xt.strokeStyle,Xt.fill()),r.e.ink&&(Xt.fillStyle=Xt.strokeStyle,Xt.fill(r.path)),r.txt&&(paintCadText(Xt,r)))}else{Xt.drawImage(Ua,0,0);let n=Ne[Pn]?.rect;n&&(Xt.fillStyle="#ffa52e66",Xt.fillRect(...n))}De==="dxf"&&Ge.length&&zS(i),De==="dxf"&&mapPaint?.(i),BS(i,t,e),oeCloseHit=null;if(Oe){Xt.strokeStyle="teal",Xt.lineWidth=2/i,Xt.strokeRect(...Oe),Xt.fillStyle="#08958320",Xt.fillRect(...Oe);if(!wn&&Oe[2]*i>14&&Oe[3]*i>14){Xt.save();Xt.resetTransform();const cx=(Oe[0]+Oe[2])*i+t,cy=Oe[1]*i+e,cr=matchMedia("(pointer:coarse)").matches?13:10;oeCloseHit=[cx-18,cy-18,36,36];Xt.fillStyle="#087d72";Xt.strokeStyle="white";Xt.lineWidth=2;Xt.beginPath();Xt.arc(cx,cy,cr,0,Math.PI*2);Xt.fill();Xt.stroke();Xt.fillStyle="white";Xt.font="bold "+(cr>10?15:13)+"px Arial";Xt.textAlign="center";Xt.fillText("×",cx,cy+(cr>10?5:4.5));Xt.restore()}}}var Dd=[["Bi\xEAn d\u1EA1ng","#183852"],["K\xEDch th\u01B0\u1EDBc","#1b5ac1"],["Kh\u1ED1i","#087861"],["Ch\u1EEF","#85439c"],["T\xE2m / khu\u1EA5t","#a03f59"]],Rs=new Set,hideHatch=!1,lastCadPt=null,li="pan",Cn=[],yi=null,Wr=null,ka=!0,mi=new Map,Ui=null,Fi=null;function FS(i){return i.kind==="DIMENSION"?1:/TEXT/.test(i.type)?3:/CENTER|HIDDEN|DASH|PHANTOM/i.test((i.lineType||"")+" "+i.layer)?4:i.kind==="INSERT"?2:0}function kS(){if(Bl(),it("scan").hidden=De!=="dxf",De==="3"&&it("unpin").click(),Rs.clear(),hideHatch=!1,Cn=[],Wr=null,mi.clear(),Ui=null,wn=null,it("legend").hidden=De!=="dxf",it("legend").replaceChildren(),it("percent").hidden=De==="3",De==="dxf"){let i=Dd.map(()=>0);for(let t of Ne){let e=t.e;t.cat=FS(e),i[t.cat]++;prepareSnap(t)}Dd.forEach(([t,e],n)=>{if(!i[n])return;let r=document.createElement("button");r.textContent=t+" \xB7 "+i[n],r.style.color=e,r.style.borderLeft="4px solid "+e,r.setAttribute("aria-pressed","true"),r.dataset.cat=n;if(n===2)r.textContent="Khối · "+Ne.filter(v=>v.e.inBlock).length+" mục";
r.title=n===2?"Ẩn cả khối cùng chữ và kích thước bên trong":"Ẩn hoặc hiện "+t;
r.onclick=()=>{Rs.has(n)?Rs.delete(n):Rs.add(n);syncLegend();Qe()};it("legend").append(r)});
function syncLegend(){
 for(const b of it("legend").querySelectorAll("[data-cat]"))b.setAttribute("aria-pressed",String(!Rs.has(+b.dataset.cat)));
 simple.textContent=Rs.has(1)&&Rs.has(3)?"Hiện chú thích":"Chỉ xem hình";
}
if(Ne.some(v=>v.e?.hatch)){
 let hb=document.createElement("button");hb.id="toggleHatch";hb.className="ctxOnly";hb.textContent="Ẩn mặt cắt";hb.title="Ẩn/hiện vùng gạch mặt cắt (HATCH) để dễ nhìn nét và lỗ";
 hb.onclick=()=>{hideHatch=!hideHatch;hb.textContent=hideHatch?"Hiện mặt cắt":"Ẩn mặt cắt";hb.setAttribute("aria-pressed",String(hideHatch));Qe()};
 it("legend").prepend(hb)
}
let simple=document.createElement("button");simple.id="geometryOnly";simple.className="ctxOnly";simple.textContent="Chỉ xem hình";simple.title="Giữ nét và khung, ẩn chữ và kích thước";
simple.onclick=()=>{let show=Rs.has(1)&&Rs.has(3);Rs.clear();if(!show){Rs.add(1);Rs.add(3)}syncLegend();Qe()};it("legend").prepend(simple);
let restore=document.createElement("button");restore.textContent="Hiện tất cả";restore.id="restoreLayers";restore.className="ctxOnly";restore.onclick=()=>{it("allCadLayers")?.click();Ya()};it("legend").prepend(restore);it("legend").append("Cam \xB7 \u0111ang ch\u1ECDn \xB7 Chu\u1ED9t ph\u1EA3i: t\xF9y ch\u1ECDn")}Gr("pan");syncScaleBadges()}let measureAnchor=null,hoverSnap=null,pairHover=null,rasterSrc=null,rasterCtx=null,rasterScale=1,pdfScaleModel=null,imgScaleModel=null,syncTitleScaleBadge=null;
function cadScaleAt(cx,cy){
 const sm=vn?.scaleModel,fallback=({1:25.4,2:304.8,4:1,5:10,6:1000,7:1e6,14:100})[vn?.rawUnit]||1;
 if(!sm)return{factor:fallback,unit:"mm",auto:true,exact:true,zoneLabel:"",iso:false};
 let best=null,bestArea=Infinity,iso=false;
 if(Number.isFinite(cx+cy)){
  for(const z of sm.zones||[]){
   if(cx>=z.l&&cx<=z.r&&cy>=z.b&&cy<=z.t){
    if(z.iso){iso=true;continue}
    const area=(z.r-z.l)*(z.t-z.b);
    if(area<bestArea){bestArea=area;best=z}
   }
  }
 }
 if(best)return{factor:best.factor,unit:"mm",auto:true,exact:true,zoneLabel:best.label||("×"+ +best.factor.toFixed(3)),iso:false,sm};
 return{factor:sm.base||fallback,unit:"mm",auto:true,exact:!iso,zoneLabel:"",iso,sm}
}
function scaleInfoAt(wx,wy){
 if(Wr)return{factor:Wr,unit:"mm",manual:true,exact:true,zoneLabel:"",iso:false};
 if(De==="dxf"){
  const x0=vn?.x0??Ne[0]?.x0??0,y1=vn?.y1??Ne[0]?.y1??0;
  return Number.isFinite(wx+wy)?cadScaleAt(wx+x0,y1-wy):cadScaleAt(NaN,NaN)
 }
 if(De==="pdf"&&pdfScaleModel)return{factor:pdfScaleModel.base,unit:pdfScaleModel.unit,auto:true,exact:pdfScaleModel.exact,zoneLabel:"",iso:false,sm:pdfScaleModel};
 if(De==="img"&&imgScaleModel)return{factor:imgScaleModel.base,unit:imgScaleModel.unit,auto:true,exact:false,zoneLabel:"",iso:false,sm:imgScaleModel};
 return{factor:1,unit:"px",auto:false,exact:false,zoneLabel:"",iso:false}
}
function segScaleInfo(m){
 if(!m)return scaleInfoAt(NaN,NaN);
 const s1=scaleInfoAt(m[0],m[1]),s2=scaleInfoAt(m[2],m[3]);
 const crossZone=!s1.manual&&Math.abs(s1.factor-s2.factor)/Math.max(s1.factor,s2.factor,1e-9)>0.02;
 return{factor:s1.factor,unit:s1.unit,manual:!!s1.manual,exact:s1.exact&&!crossZone&&!(s1.iso||s2.iso),zoneLabel:s1.zoneLabel||s2.zoneLabel,iso:!!(s1.iso||s2.iso),crossZone}
}
function fmtScaled(v,f){
 const k=Wr||f||scaleInfoAt(NaN,NaN).factor,x=v*k;
 return Math.abs(x-Math.round(x*100)/100)<1.5e-3?Number(x.toFixed(2)):Number(x.toFixed(3))
}
function formatSegExtra(m,f){
 if(m?.holeMeta){
  const hm=m.holeMeta;
  if(hm.kind==="holeWall")return hm.d>=hm.r?"Mép gần "+fmtScaled(hm.d-hm.r,f)+" · Mép xa "+fmtScaled(hm.d+hm.r,f)+" (Ø"+fmtScaled(2*hm.r,f)+")":"Cạnh cắt qua lỗ Ø"+fmtScaled(2*hm.r,f);
  if(hm.kind==="holeHole")return"Khe mép lỗ "+fmtScaled(hm.gap,f)
 }
 return m?.extra||""
}
function describeAutoScale(curInfo){
 if(De==="3")return{text:"✓ Chuẩn thực tế mm (3D)",cls:"scaleBadge",detail:"Mô hình 3D đo trực tiếp theo mm thực tế."};
 if(Wr)return{text:"✎ Hiệu chuẩn tay (mm) · Bấm để về Tự động",cls:"scaleBadge manual",detail:"Đang dùng hệ số hiệu chuẩn thủ công. Bấm vào nhãn xanh dương để quay về tỉ lệ tự động."};
 if(De==="dxf"){
  const sm=vn?.scaleModel,nonIso=(sm?.zones||[]).filter(z=>!z.iso);
  if(curInfo?.iso)return{text:"⚠ Vùng phối cảnh 3D (cạnh bị co góc chiếu)",cls:"scaleBadge warn",detail:"Hình chiếu trục đo 3D trên mặt giấy 2D bị co ~82% theo góc nghiêng. Hãy đo trên hình chiếu thẳng 2D bên cạnh để đúng kích thước thật."};
  if(curInfo?.zoneLabel)return{text:"✓ Chuẩn thực tế mm (Hình trích "+curInfo.zoneLabel+" · ×"+ +curInfo.factor.toFixed(3)+")",cls:"scaleBadge",detail:"Đã tự nhận diện vùng hình trích tỉ lệ "+curInfo.zoneLabel+" và tự quy đổi thẳng ra mm thực tế."};
  if(nonIso.length)return{text:"✓ Tự động chuẩn mm (theo từng hình chiếu · "+(nonIso.length+1)+" vùng)",cls:"scaleBadge",detail:"Tự động đổi tỉ lệ theo từng vùng hình chiếu (hình chính ×"+ +(sm.base).toFixed(3)+" và "+nonIso.length+" vùng trích khác tỉ lệ) — không cần đặt tỉ lệ."};
  if(sm?.unitFactor&&Math.abs(sm.unitFactor-1)>1e-3)return{text:"✓ Tự động chuẩn mm (đổi từ "+(sm.unitName||"đv gốc")+" ×"+ +sm.base.toFixed(3)+")",cls:"scaleBadge",detail:"Đã tự động quy đổi từ đơn vị "+(sm.unitName||"CAD")+" sang mm thực tế — không cần đặt tỉ lệ."};
  if(sm&&Math.abs(sm.base-1)>1e-3)return{text:"✓ Tự động chuẩn mm (bù tỉ lệ "+(sm.sheetScale?sm.sheetScale+" · ":"")+"×"+ +sm.base.toFixed(3)+")",cls:"scaleBadge",detail:"Đã tự phát hiện hình vẽ thu phóng và nhân hệ số ×"+ +sm.base.toFixed(3)+" để khớp kích thước ngoài thực tế."};
  return{text:"✓ Tự động chuẩn thực tế mm (1:1)",cls:"scaleBadge",detail:"Bản vẽ CAD chuẩn kích thước thực tế (mm) — đo trực tiếp không cần đặt tỉ lệ."}
 }
 if(De==="pdf"&&pdfScaleModel){
  if(pdfScaleModel.exact)return{text:"✓ Tự động chuẩn mm (PDF "+pdfScaleModel.sheetScale+(pdfScaleModel.paperSize?" · "+pdfScaleModel.paperSize:"")+")",cls:"scaleBadge",detail:pdfScaleModel.summary};
  return{text:"PDF mm khổ giấy"+(pdfScaleModel.sheetScale==="NS"?" (SCALE NS)":"")+" · Đặt tỷ lệ nếu hình thu phóng",cls:"scaleBadge warn",detail:pdfScaleModel.summary}
 }
 if(De==="img"&&imgScaleModel)return{text:"Ảnh scan "+imgScaleModel.dpi+" DPI (mm giấy)",cls:"scaleBadge warn",detail:imgScaleModel.summary};
 return{text:"Ảnh chụp (px) · Cần Đặt tỷ lệ 1 lần theo số có sẵn",cls:"scaleBadge warn",detail:"Ảnh chụp không lưu kích thước vật lý. Đo 1 đoạn đã ghi số trên ảnh rồi bấm Đặt tỷ lệ."}
}
function resetManualScale(){if(!Wr)return;pushMeasUndo();Wr=null;zr();Qe()}
function syncScaleBadges(curInfo){
 const info=describeAutoScale(curInfo),b=it("scaleBadge");
 if(b){b.textContent=info.text;b.className=info.cls;b.title=info.detail;b.onclick=Wr?resetManualScale:null}
 syncTitleScaleBadge?.(info);
 return info
}
function cloneMeasureSeg(s){const a=[s[0],s[1],s[2],s[3]];if(s.tag)a.tag=s.tag;if(s.extra)a.extra=s.extra;if(s.wallAngle!=null)a.wallAngle=s.wallAngle;if(s.holeMeta)a.holeMeta={...s.holeMeta};return a}
function snapMeas(){return{cn:Cn.map(cloneMeasureSeg),anchor:measureAnchor,sel:selMeasure,wr:Wr}}
function applyMeas(st){Cn=st.cn.map(cloneMeasureSeg);measureAnchor=li==="measure"?st.anchor:null;yi=null;selMeasure=st.sel>=0&&st.sel<Cn.length?st.sel:-1;Wr=st.wr}
function pushMeasUndo(){measUndo.push(snapMeas());if(measUndo.length>50)measUndo.shift();measRedo=[];actionOrder2D.push("measure");redoOrder2D=[]}
function undoMeas(){if(!measUndo.length){if(measureAnchor){measureAnchor=yi=null;zr();Qe();return true}return false}measRedo.push(snapMeas());redoOrder2D.push("measure");let st=measUndo.pop();while(li!=="measure"&&measUndo.length&&st.cn.length===Cn.length&&st.wr===Wr)st=measUndo.pop();applyMeas(st);zr();Qe();return true}
function redoMeas(){if(!measRedo.length)return false;measUndo.push(snapMeas());actionOrder2D.push("measure");let st=measRedo.pop();while(li!=="measure"&&measRedo.length&&st.cn.length===Cn.length&&st.wr===Wr)st=measRedo.pop();applyMeas(st);zr();Qe();return true}
function deleteMeasureAt(idx){if(!(idx>=0&&idx<Cn.length))return false;pushMeasUndo();Cn.splice(idx,1);if(selMeasure===idx)selMeasure=-1;else if(selMeasure>idx)selMeasure--;hoverMeasure=-1;hoverMeasureDel=false;zr();Qe();return true}
function describeMeasureSeg(m){const si=segScaleInfo(m),f=si.factor,u=Wr?"mm":si.unit,ex=formatSegExtra(m,f),warn=si.crossZone?" · ⚠ 2 mốc khác vùng tỉ lệ":(!Wr&&si.iso?" · ⚠ Hình 3D phối cảnh":"");return (m.tag?m.tag+"  ":"")+kr(Ls(m),f)+" "+u+" · ΔX "+kr(Math.abs(m[2]-m[0]),f)+" · ΔY "+kr(Math.abs(m[3]-m[1]),f)+(ex?" · "+ex:"")+warn}
function sameOe(a,b){return (!a&&!b)||!!(a&&b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3])}
function snapClick(){return{pn:Pn,oe:Oe?[...Oe]:null}}
function pushClickUndo(snap){if(suppressClickHist)return;const cur=snap||snapClick(),prev=clickUndo.at(-1);if(prev&&prev.pn===cur.pn&&sameOe(prev.oe,cur.oe))return;clickUndo.push(cur);if(clickUndo.length>40)clickUndo.shift();clickRedo=[];if(De!=="3"){actionOrder2D.push("click");redoOrder2D=[]}}
function selectWithHistory(nextPn,clearOe=false){if(nextPn!==Pn||(clearOe&&Oe))pushClickUndo();if(clearOe)Oe=null;suppressClickHist=true;try{Br(nextPn)}finally{suppressClickHist=false}sync2DBtns();sync3DBtns()}
function undoClickSelection(){if(!clickUndo.length)return false;clickRedo.push(snapClick());if(De!=="3")redoOrder2D.push("click");const st=clickUndo.pop();Oe=st.oe?[...st.oe]:null;suppressClickHist=true;try{Br(st.pn)}finally{suppressClickHist=false}sync2DBtns();sync3DBtns();Qe();return true}
function redoClickSelection(){if(!clickRedo.length)return false;clickUndo.push(snapClick());if(De!=="3")actionOrder2D.push("click");const st=clickRedo.pop();Oe=st.oe?[...st.oe]:null;suppressClickHist=true;try{Br(st.pn)}finally{suppressClickHist=false}sync2DBtns();sync3DBtns();Qe();return true}
function renderMeasureTray(){const tray=it("measureTray");if(!tray)return;if(De==="3"||!Cn.length){tray.hidden=true;tray.replaceChildren();return}tray.hidden=false;tray.classList.toggle("anchoring",!!measureAnchor);tray.replaceChildren();const lbl=document.createElement("small");lbl.textContent="Đã đo ("+Cn.length+"):";tray.append(lbl);Cn.forEach((m,idx)=>{const si=segScaleInfo(m),f=si.factor,u=Wr?"mm":si.unit;const chip=document.createElement("span");chip.className="mChip"+(idx===selMeasure?" sel":"");const pick=document.createElement("button");pick.className="mPick";pick.textContent="#"+(idx+1)+" "+(m.tag?m.tag.replace(/^⊥\s*/,"⊥ ")+" ":"")+kr(Ls(m),f)+" "+u;pick.title=describeMeasureSeg(m)+" (Bấm để chọn, Delete để xóa)";pick.onclick=()=>{selMeasure=selMeasure===idx?-1:idx;zr();Qe();if(selMeasure>=0&&it("ruler").hidden)Ue("Đang chọn số đo #"+(idx+1)+": "+describeMeasureSeg(m)+" · Bấm × hoặc Delete để xóa")};const del=document.createElement("button");del.className="mDel";del.textContent="×";del.title="Xóa số đo #"+(idx+1);del.setAttribute("aria-label","Xóa số đo #"+(idx+1));del.onclick=()=>deleteMeasureAt(idx);chip.append(pick,del);tray.append(chip)});if(li!=="measure"){const clr=document.createElement("button");clr.textContent="Xóa hết đo";clr.style.cssText="min-height:24px;padding:2px 8px;font-size:12px;margin-left:auto";clr.onclick=()=>{pushMeasUndo();Cn=[];selMeasure=-1;zr();Qe()};tray.append(clr)}}
function syncRefsActions(){const act=it("refsActions");if(!act)return;act.replaceChildren();if(De!=="dxf")return;const mk=(label,fn,dis=false)=>{const b=document.createElement("button");b.textContent=label;b.disabled=dis;b.onclick=fn;act.append(b);return b};if(pairMode){mk("↶ Hoàn tác",undoPair,!pairUndo.length);mk("↷ Làm lại",redoPair,!pairRedo.length);if(lastPairPin)mk("📌 Ghim số đo",pinPairToMeasure).className="go";mk("✕ Xóa chọn",clearPairSel,!pair.length)}else if(Pn>=0||clickUndo.length){if(clickUndo.length)mk("↶ Lùi chỗ click",undoClickSelection);if(Pn>=0)mk("✕ Bỏ chọn",()=>selectWithHistory(-1))}}
function sync2DBtns(){if(!it("quickUndo"))return;const hasU=!!(measureAnchor||measUndo.length||pairUndo.length||clickUndo.length);const hasR=!!(measRedo.length||pairRedo.length||clickRedo.length);const hasC=!!(measureAnchor||Cn.length||(pairMode&&pair.length)||Oe||Pn>=0);it("quickUndo").disabled=!hasU;it("quickRedo").disabled=!hasR;it("quickClear").disabled=!hasC;if(it("undo"))it("undo").disabled=!(measureAnchor||measUndo.length||Cn.length);if(it("redo"))it("redo").disabled=!measRedo.length;if(it("erase"))it("erase").disabled=!(Cn.length||measureAnchor||Wr);renderMeasureTray();syncRefsActions()}
function smartUndo2D(){if(li==="measure"&&(measureAnchor||measUndo.length))return undoMeas();if(pairMode&&(pair.length||pairUndo.length))return undoPair();while(actionOrder2D.length){const k=actionOrder2D.pop();if(k==="measure"&&measUndo.length)return undoMeas();if(k==="pair"&&pairMode&&pairUndo.length)return undoPair();if(k==="click"&&clickUndo.length)return undoClickSelection()}if(measUndo.length)return undoMeas();if(pairMode&&pairUndo.length)return undoPair();if(clickUndo.length)return undoClickSelection();return false}
function smartRedo2D(){if(li==="measure"&&measRedo.length)return redoMeas();if(pairMode&&pairRedo.length)return redoPair();while(redoOrder2D.length){const k=redoOrder2D.pop();if(k==="measure"&&measRedo.length)return redoMeas();if(k==="pair"&&pairMode&&pairRedo.length)return redoPair();if(k==="click"&&clickRedo.length)return redoClickSelection()}if(measRedo.length)return redoMeas();if(pairMode&&pairRedo.length)return redoPair();if(clickRedo.length)return redoClickSelection();return false}
function smartClear2D(){if(li==="measure"&&measureAnchor){pushMeasUndo();measureAnchor=yi=null;zr();Qe();return true}if(selMeasure>=0&&Cn[selMeasure])return deleteMeasureAt(selMeasure);if(pairMode&&pair.length)return clearPairSel();if(li==="measure"&&Cn.length)return deleteMeasureAt(Cn.length-1);if(Oe){pushClickUndo();Oe=null;sync2DBtns();Qe();return true}if(!it("reader").hidden){it("reader").hidden=true;if(Pn>=0)selectWithHistory(-1);return true}if(Cn.length){pushMeasUndo();Cn=[];selMeasure=-1;zr();Qe();return true}if(Pn>=0){selectWithHistory(-1);return true}return false}
_e("quickUndo",smartUndo2D);_e("quickRedo",smartRedo2D);_e("quickClear",smartClear2D);
function Gr(i){clearPair();li=i,Wa=i==="crop",measureAnchor=hoverSnap=yi=Fi=wn=null;for(let t of["pan","measure","windowV","crop"])it(t).classList.toggle("active",t===i);it("ruler").hidden=i!=="measure",it("snap").hidden=De==="3",it("snap").classList.toggle("active",ka),ve.style.cursor=i==="pan"?"grab":"crosshair",De!=="3"&&(it("hint").textContent={pan:"K\xE9o \u0111\u1EC3 di chuy\u1EC3n \xB7 Cu\u1ED9n \u0111\u1EC3 zoom \xB7 Chu\u1ED9t ph\u1EA3i: menu t\xEDnh n\u0103ng ph\u1EE5",measure:"Đưa chuột gần thành, cạnh hoặc lỗ để tự bám \xB7 Bấm mốc A → mốc B \xB7 Chuột phải: tùy chọn đo & bắt điểm",windowV:"K\xE9o khung quanh v\xF9ng c\u1EA7n ph\xF3ng to \xB7 Chu\u1ED9t ph\u1EA3i: t\xF9y ch\u1ECDn",crop:"K\xE9o khoanh v\xF9ng \u0111\u1EC3 \u0111\u1ECDc ch\u1EEF OCR, h\u1ECFi AI ho\u1EB7c g\xE1n h\xECnh \xB7 Chu\u1ED9t ph\u1EA3i: thao t\xE1c v\xF9ng khoanh"}[i]),zr()}for(let i of["pan","measure","windowV","crop"])_e(i,()=>{Gr(li===i?"pan":i),Qe()});function Il(i){return smartSnap(i).pt}var Ls=i=>Math.hypot(i[2]-i[0],i[3]-i[1]),kr=(i,f)=>fmtScaled(i,f);function Wd(si){return Wr?"mm":(si||scaleInfoAt(NaN,NaN)).unit}function zr(){if(selMeasure>=Cn.length)selMeasure=-1;let picked=!yi&&!measureAnchor&&selMeasure>=0?Cn[selMeasure]:null;let i=yi||picked||Cn.at(-1),t=Cn.at(yi?-1:picked&&selMeasure>0?selMeasure-1:-2);const curSi=hoverSnap?.pt?scaleInfoAt(hoverSnap.pt[0],hoverSnap.pt[1]):i?segScaleInfo(i):scaleInfoAt(NaN,NaN);const segSi=i?segScaleInfo(i):curSi,sf=segSi.factor,su=Wr?"mm":segSi.unit,sex=i?formatSegExtra(i,sf):"",swarn=i?(segSi.crossZone?"   \xB7   ⚠ Hai mốc nằm ở 2 hình khác tỉ lệ!":(!Wr&&segSi.iso?"   \xB7   ⚠ Hình phối cảnh 3D (cạnh bị co góc chiếu)":"")):"";const badgeInfo=syncScaleBadges(curSi);it("logCSV").disabled=!Cn.length,it("angle").textContent=i?.wallAngle!=null?"Góc hai thành "+i.wallAngle.toFixed(2)+"° \u2022 Góc bù "+(180-i.wallAngle).toFixed(2)+"°":i&&t&&Ls(i)?"G\xF3c theo h\u01B0\u1EDBng k\xE9o "+Ud(t,i).toFixed(2)+"\xB0 \u2022 G\xF3c b\xF9 "+(180-Ud(t,i)).toFixed(2)+"\xB0":"",it("result").textContent=measureAnchor&&!yi?"Đã chốt mốc A ("+measureAnchor.name+") \xB7 Đưa chuột tới thành, cạnh hoặc lỗ thứ hai rồi bấm mốc B (Chuột phải / Ctrl+Z hủy mốc A)":i?(picked?"[#"+(selMeasure+1)+"]  ":"")+(i.tag?i.tag+"  ":"")+kr(Ls(i),sf)+" "+su+"   \xB7   \u0394X "+kr(Math.abs(i[2]-i[0]),sf)+"   \xB7   \u0394Y "+kr(Math.abs(i[3]-i[1]),sf)+(sex?"   \xB7   "+sex:"")+swarn:hoverSnap?.info?"Đang bám "+hoverSnap.info+" \xB7 Bấm chọn mốc A":"Đưa chuột gần thành, cạnh hoặc lỗ rồi bấm mốc A \u2192 mốc B",it("units").textContent=badgeInfo.detail,it("cal").disabled=!Cn.length,sync2DBtns()}_e("snap",()=>{ka=!ka,it("snap").classList.toggle("active",ka),hoverSnap=Fi=null,zr(),Qe()});_e("undo",()=>{if(!undoMeas()&&Cn.length){pushMeasUndo();Cn.pop();zr();Qe()}});_e("redo",()=>{redoMeas()});_e("erase",()=>{if(!Cn.length&&!measureAnchor&&!Wr)return;pushMeasUndo();Cn=[],Wr=null,selMeasure=-1,measureAnchor=hoverSnap=yi=Fi=null,zr(),Qe()});_e("cal",()=>{let i=selMeasure>=0&&Cn[selMeasure]?Cn[selMeasure]:Cn.at(-1);if(!i)return;let t=prompt("Nh\u1EADp chi\u1EC1u d\xE0i th\u1EF1c c\u1EE7a \u0111o\u1EA1n cu\u1ED1i (mm). \xC1p d\u1EE5ng cho m\u1ECDi \u0111o\u1EA1n tr\xEAn trang. Nh\u1EADp 0 \u0111\u1EC3 b\u1ECF t\u1EF7 l\u1EC7.");if(t===null||!t.trim())return;let e=Number(t.replace(",","."));if(!Number.isFinite(e)||e<0)return Ue("Chi\u1EC1u d\xE0i kh\xF4ng h\u1EE3p l\u1EC7.");pushMeasUndo();Wr=e?e/Ls(i):null,zr(),Qe()});function cadRef(entity,F){
 const p=[entity.linearOrAngularPoint1,entity.linearOrAngularPoint2]
 return {points:Number.isInteger(entity.dimensionType)&&(entity.dimensionType&15)<=1&&p.every(Boolean)?p.map(F):[]}
}
function cadOverlay(s,x,y){
 const ctx=Xt, item=De==='dxf'?Ne[Pn]:null, ref=item?.e?.ref, box=it('refs'), status=it('refsText')||box
 box.hidden=De!=='dxf'
 if(De==='dxf'&&!pairMode)status.textContent='Chọn chữ hoặc nét kích thước để xem hai điểm gióng. A và B theo thứ tự trong tệp.'
 if(!ref||!kl(item)||pairMode){if(!pairMode)syncRefsActions();return}
 if(!ref.points.length){status.textContent='Đã tô cả nhóm. Không xác định được hai gốc gióng tuyến tính.';syncRefsActions();return}
 let [a,b]=ref.points
 const side=(u,v)=>Math.abs(u.y-v.y)>=Math.abs(u.x-v.x)?u.y>v.y?'trên':'dưới':u.x<v.x?'trái':'phải'
 const describe=(u,v)=>side(u,v)+' ('+[u.x,u.y].map(n=>+n.toFixed(3)).join(', ')+')'
 status.textContent='Gốc gióng trong hệ CAD   •   A '+describe(a,b)+'   →   B '+describe(b,a)+'   •   Vị trí tương đối, chưa xác nhận mép hay tâm.'
 ref.points.forEach((p,j)=>cadPoint(ctx,(p.x-item.x0)*s+x,(item.y1-p.y)*s+y,j))
 syncRefsActions()
}
function cadPoint(ctx,x,y,j){
 ctx.save()
 ctx.fillStyle=j?'#aa3906':'#005a89';ctx.strokeStyle='white';ctx.lineWidth=2
 ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.stroke()
 let u=x+(x>ctx.canvas.width-30?-18:17),v=y+(j?15:-15)
 ctx.beginPath();ctx.arc(u,v,10,0,7);ctx.fill();ctx.stroke()
 ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 13px Arial';ctx.fillText(j?'B':'A',u,v+4);ctx.restore()
}
function cadMeasure(ctx,a,b,c,d,m,idx=-1){
 let axis=it('axis').value,vertical=axis==='y',horizontal=axis==='x'
 let dx=vertical?0:c-a,dy=horizontal?0:d-b,L=Math.hypot(dx,dy)
 const isSel=idx>=0&&idx===selMeasure,isHov=idx>=0&&idx===hoverMeasure,col=isSel?'#c93b00':isHov?'#8a1535':'#a61e41'
 ctx.save()
 ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=isSel||isHov?2.2:1.5
 function line(x,y,u,v){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
 if(L>0){
 let tx=dx/L,ty=dy/L,nx=-ty,ny=tx,k=it('flipDim').checked?-1:1
 let offset=38*k+(k>0?Math.max(0,(c-a)*nx+(d-b)*ny):Math.min(0,(c-a)*nx+(d-b)*ny))
 let X=a+nx*offset,Y=b+ny*offset
 for(let j of [0,1]){
 let u=X+j*dx,v=Y+j*dy,h=(j?-1:1)*(L<30?-1:1)
 line((j?c:a)+nx*k*5,(j?d:b)+ny*k*5,u+nx*k*6,v+ny*k*6)
 ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+tx*h*10+nx*3,v+ty*h*10+ny*3);ctx.lineTo(u+tx*h*10-nx*3,v+ty*h*10-ny*3);ctx.fill()
 if(L<30)line(u,v,u+tx*h*18,v+ty*h*18)
 }
 line(X,Y,X+dx,Y+dy)
 const si=segScaleInfo(m),sf=si.factor,su=Wr?'mm':si.unit
 let text=(idx>=0?'#'+(idx+1)+' ':'')+(vertical?'ΔY ':horizontal?'ΔX ':'AB ')+kr(vertical?Math.abs(m[3]-m[1]):horizontal?Math.abs(m[2]-m[0]):Ls(m),sf)+' '+su+(si.crossZone?' ⚠':(!Wr&&si.iso?' (3D)':''))
 const coarse=matchMedia('(pointer:coarse)').matches;
 let delW=idx>=0?(coarse?24:18):0,w=ctx.measureText(text).width+(coarse?15:12)+delW,u=X+dx/2,v=Y+dy/2
 if(L<w+26){u+=nx*k*16;v+=ny*k*16;line(X+dx/2,Y+dy/2,u,v)}
 const bh=coarse?26:22,bx=u-w/2,by=v-bh/2
 ctx.fillRect(bx,by,w,bh)
 if(isSel||isHov){ctx.save();ctx.strokeStyle='#ffd166';ctx.lineWidth=2;ctx.strokeRect(bx-.5,by-.5,w+1,bh+1);ctx.restore()}
 ctx.fillStyle='white';ctx.textAlign='center';ctx.fillText(text,bx+(w-delW)/2,v+4.5)
 if(idx>=0){
  const dx0=bx+w-delW
  if(isHov&&hoverMeasureDel){ctx.fillStyle='#e03131';ctx.fillRect(dx0,by,delW,bh)}
  ctx.strokeStyle='rgba(255,255,255,0.35)';ctx.lineWidth=1;line(dx0,by+3,dx0,by+bh-3)
  ctx.fillStyle='white';ctx.fillText('×',dx0+delW/2,v+4.5)
  measureHits.push({idx,box:[bx,by,w,bh],del:[dx0-2,by-2,delW+4,bh+4],pts:[[a,b],[c,d]]})
 }
 }
 ctx.restore();cadPoint(ctx,a,b,0);cadPoint(ctx,c,d,1)
}
function hitMeasureBadge(ox,oy,includePts=false,pad=0){
 for(let k=measureHits.length-1;k>=0;k--){
  const h=measureHits[k],[dx,dy,dw,dh]=h.del,[bx,by,bw,bh]=h.box;
  if(ox>=dx-pad&&ox<=dx+dw+pad&&oy>=dy-pad&&oy<=dy+dh+pad)return{idx:h.idx,del:true};
  if(ox>=bx-pad&&ox<=bx+bw+pad&&oy>=by-pad&&oy<=by+bh+pad)return{idx:h.idx,del:false};
  if(includePts&&h.pts.some(p=>Math.hypot(ox-p[0],oy-p[1])<=10+pad))return{idx:h.idx,del:false,pt:true}
 }
 return null
}
it('axis').onchange=it('flipDim').onchange=()=>Qe()
const lessonData="0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nBLOCKS\n0\nBLOCK\n2\n*D1\n70\n1\n10\n0\n20\n0\n0\nLINE\n8\n0\n10\n82\n20\n0\n11\n104\n21\n0\n0\nSOLID\n8\n0\n10\n100\n20\n0\n11\n99\n21\n4\n12\n101\n22\n4\n13\n101\n23\n4\n0\nLINE\n8\n0\n10\n82\n20\n52\n11\n104\n21\n52\n0\nSOLID\n8\n0\n10\n100\n20\n52\n11\n99\n21\n48\n12\n101\n22\n48\n13\n101\n23\n48\n0\nLINE\n8\n0\n10\n100\n20\n0\n11\n100\n21\n52\n0\nTEXT\n8\n0\n10\n95\n20\n24\n40\n5\n1\n52\n0\nENDBLK\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\n0\n10\n0\n20\n0\n11\n80\n21\n0\n0\nLINE\n8\n0\n10\n80\n20\n0\n11\n80\n21\n52\n0\nLINE\n8\n0\n10\n80\n20\n52\n11\n0\n21\n52\n0\nLINE\n8\n0\n10\n0\n20\n52\n11\n0\n21\n0\n0\nLINE\n8\n0\n10\n0\n20\n12\n11\n80\n21\n12\n0\nDIMENSION\n8\n0\n2\n*D1\n70\n32\n10\n100\n20\n52\n11\n100\n21\n26\n13\n80\n23\n52\n14\n80\n24\n0\n50\n90\n0\nCIRCLE\n8\n0\n10\n22\n20\n30\n40\n6\n0\nCIRCLE\n8\n0\n10\n58\n20\n30\n40\n6\n0\nENDSEC\n0\nEOF\n";
let pair=[],pairMode=false,spot=null
function clearPair(){
 pair=[];pairUndo=[];pairRedo=[];lastPairPin=null;pairMode=false;pairHover=spot=null;
 it('pair').classList.remove('active');
 it('pair').hidden=it('filterSnap').hidden=De!=='dxf'
}
it('lesson').onclick=()=>{
 const dt=new DataTransfer();
 dt.items.add(new File([lessonData],'Bai-tap-52.dxf'));
 it('file').files=dt.files;it('file').dispatchEvent(new Event('change'))
};
it('pair').onclick=()=>{
 const start=!pairMode;
 Gr('pan');pairMode=start;it('pair').classList.toggle('active',start);sync2DBtns();Qe()
};
function asPairItem(x){
 if(!x)return null;
 if(x.r)return x;
 const e=x.e;if(!e)return null;
 if(e.center&&e.radius)return {r:x,center:e.center,radius:e.radius,isArc:e.type==='ARC'};
 if(e.vertices?.length>=2)return {r:x,seg:[e.vertices[0],e.vertices[1]]};
 return null
}
function featToPairItem(feat){
 if(!feat?.r)return null;
 if(feat.circle)return {r:feat.r,center:feat.circle.cad,radius:feat.circle.r,isArc:!!feat.circle.isArc};
 if(feat.seg)return {r:feat.r,seg:feat.seg};
 return asPairItem(feat.r)
}
function samePairItem(a,b){
 const p=asPairItem(a),q=asPairItem(b);
 if(!p||!q||p.r!==q.r)return false;
 if(p.seg&&q.seg)return (p.seg[0]===q.seg[0]&&p.seg[1]===q.seg[1])||(p.seg[0]===q.seg[1]&&p.seg[1]===q.seg[0]);
 return true
}
function pushPairUndo(){
 pairUndo.push(pair.slice());if(pairUndo.length>40)pairUndo.shift();pairRedo=[];
 actionOrder2D.push('pair');redoOrder2D=[]
}
function undoPair(){
 if(!pairUndo.length)return false;
 pairRedo.push(pair.slice());redoOrder2D.push('pair');
 pair=pairUndo.pop();lastPairPin=null;sync2DBtns();Qe();return true
}
function redoPair(){
 if(!pairRedo.length)return false;
 pairUndo.push(pair.slice());actionOrder2D.push('pair');
 pair=pairRedo.pop();lastPairPin=null;sync2DBtns();Qe();return true
}
function clearPairSel(){
 if(!pair.length)return false;
 pushPairUndo();pair=[];lastPairPin=null;sync2DBtns();Qe();return true
}
function pinPairToMeasure(){
 if(!lastPairPin)return;
 pushMeasUndo();
 const seg=Object.assign([lastPairPin.m[0],lastPairPin.m[1],lastPairPin.m[2],lastPairPin.m[3]],{tag:lastPairPin.tag,extra:lastPairPin.extra});
 Cn.push(seg);selMeasure=Cn.length-1;
 pushPairUndo();pair=[];lastPairPin=null;zr();Qe()
}
function pushPairItem(item,toggleSame=false){
 if(!item)return false;
 const idx=pair.findIndex(x=>samePairItem(x,item));
 if(idx>=0){
  if(toggleSame){pushPairUndo();pair.splice(idx,1);lastPairPin=null;sync2DBtns();return true}
  return false
 }
 pushPairUndo();
 if(pair.length===2)pair=[item];else pair=[...pair,item];
 lastPairPin=null;sync2DBtns();return true
}
function pairPick(i){
 if(!pairMode)return;
 const r=Ne[i],e=r?.e;
 if(!r||!e||e.ref||e.hatch||!['LINE','CIRCLE','ARC','POLYLINE','LWPOLYLINE'].includes(e.type))return;
 let item;
 if(e.center&&e.radius)item={r,center:e.center,radius:e.radius,isArc:e.type==='ARC'};
 else if(e.vertices?.length>=2){
  const v=e.vertices,n=v.length,closed=!!e.shape&&n>2;
  let best=Infinity,maxL2=0,seg=[v[0],v[1]];
  for(let k=0;k<(closed?n:n-1);k++){
   const a=v[k],b=v[(k+1)%n],dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;
   if(!(L2>1e-12))continue;
   if(!lastCadPt){if(L2>maxL2){maxL2=L2;seg=[a,b]}continue}
   const f=Math.max(0,Math.min(1,((lastCadPt.x-a.x)*dx+(lastCadPt.y-a.y)*dy)/L2));
   const d=Math.hypot(lastCadPt.x-a.x-f*dx,lastCadPt.y-a.y-f*dy);
   if(d<best){best=d;seg=[a,b]}
  }
  item={r,seg}
 }else return;
 pushPairItem(item)
}
function drawSnapHighlight(ctx,feat,s,x,y,color){
 if(!feat)return;
 ctx.save();
 if(feat.wSeg){
  const [[x1,y1],[x2,y2]]=feat.wSeg;
  ctx.strokeStyle=color;ctx.lineWidth=3.4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x1*s+x,y1*s+y);ctx.lineTo(x2*s+x,y2*s+y);ctx.stroke()
 }else if(feat.circle){
  const c=feat.circle;
  ctx.strokeStyle=color;ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(c.x*s+x,c.y*s+y,Math.max(4,c.r*s),0,Math.PI*2);ctx.stroke()
 }
 if(feat.pt){
  const px=feat.pt[0]*s+x,py=feat.pt[1]*s+y;
  ctx.fillStyle=color;ctx.strokeStyle='white';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(px,py,5.5,0,Math.PI*2);ctx.fill();ctx.stroke()
 }
 ctx.restore()
}
function assist(s,x,y){
 const ctx=Xt,out=it('refsText')||it('refs');
 lastPairPin=null;
 if(pairMode){
  pair=pair.map(asPairItem).filter(g=>g&&kl(g.r));
  const hoverInfo=pairHover?.info?' · Đang bám '+pairHover.info:'';
  out.textContent=(pair.length===1?'Chọn thành / cạnh / lỗ thứ 2 để đo (bấm lại nét 1 hoặc Hoàn tác để bỏ chọn)':pair.length===0?'Đưa chuột gần thành, cạnh hoặc lỗ rồi bấm chọn 2 nét để đo':out.textContent)+(!pair.length||pair.length===1?hoverInfo:'');
  if(pairHover)drawSnapHighlight(ctx,pairHover,s,x,y,'#009973');
  pair.forEach((g,j)=>{
   ctx.save();ctx.setTransform(s,0,0,s,x,y);ctx.strokeStyle=j?'#c64a0c':'#006293';
   if(g.seg&&g.r.e.vertices?.length>2){
    ctx.lineWidth=1.4/s;ctx.globalAlpha=.35;ctx.stroke(g.r.path);ctx.globalAlpha=1;ctx.lineWidth=3.6/s;
    ctx.beginPath();ctx.moveTo(g.seg[0].x-g.r.x0,g.r.y1-g.seg[0].y);ctx.lineTo(g.seg[1].x-g.r.x0,g.r.y1-g.seg[1].y);ctx.stroke()
   }else{ctx.lineWidth=3.2/s;ctx.stroke(g.r.path)}
   ctx.restore()
  });
  if(pair.length===2){
   const [a,b]=pair,C=a.center?a:b.center?b:null,D=C===b?a:b;
   const pt=p=>[p.x-pair[0].r.x0,pair[0].r.y1-p.y];
   const cadPtOf=it0=>it0.center?it0.center:{x:(it0.seg[0].x+it0.seg[1].x)/2,y:(it0.seg[0].y+it0.seg[1].y)/2};
   const pA=cadPtOf(a),pB=cadPtOf(b);
   const sA=Wr?{factor:Wr,unit:'mm',manual:true}:cadScaleAt(pA.x,pA.y),sB=Wr?{factor:Wr,unit:'mm',manual:true}:cadScaleAt(pB.x,pB.y);
   const pf=sA.factor,pu=Wr?'mm':sA.unit,pCross=!Wr&&Math.abs(sA.factor-sB.factor)/Math.max(sA.factor,sB.factor,1e-9)>0.02,pIso=!Wr&&!!(sA.iso||sB.iso);
   const pWarn=pCross?'   •   ⚠ 2 nét ở 2 hình khác tỉ lệ!':pIso?'   •   ⚠ Hình phối cảnh 3D (bị co góc chiếu)':'';
   const show=(p,q,txt,pinTag='')=>{
    const m=[...pt(p),...pt(q)];
    lastPairPin={m,tag:pinTag,extra:txt};
    out.textContent=txt+' '+pu+pWarn+'   ·   Bấm nét khác để đo tiếp, Ghim số đo hoặc Hoàn tác.';
    ctx.save();ctx.strokeStyle='#00755c';ctx.lineWidth=2.2;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(m[0]*s+x,m[1]*s+y);ctx.lineTo(m[2]*s+x,m[3]*s+y);ctx.stroke();ctx.restore();
    for(let j of [0,1])cadPoint(ctx,m[2*j]*s+x,m[2*j+1]*s+y,j)
   };
   if(C&&D.center){
    const u=a.center,v=b.center,d=Math.hypot(u.x-v.x,u.y-v.y),gap=Math.max(0,d-a.radius-b.radius,Math.abs(a.radius-b.radius)-d);
    show(u,v,'Tâm – tâm '+kr(d,pf)+'   •   Khe gần nhất '+kr(gap,pf)+'   •   Xa nhất '+kr(d+a.radius+b.radius,pf),'Tâm – tâm')
   }else if(D.seg){
    const [u,v]=D.seg,L=Math.hypot(v.x-u.x,v.y-u.y),tx=(v.x-u.x)/(L||1),ty=(v.y-u.y)/(L||1);
    const proj=p=>(p.x-u.x)*tx+(p.y-u.y)*ty,at=t=>({x:u.x+t*tx,y:u.y+t*ty});
    if(!L){out.textContent='Không đủ dữ liệu để đo. Hãy chọn lại hai nét.';syncRefsActions();return}
    if(C){
     const p=C.center,t=proj(p),q=at(t),d=Math.hypot(p.x-q.x,p.y-q.y),ext=t<-1e-5||t>L+1e-5?' (theo phương kéo dài cạnh)':'';
     const radTxt=C.isArc?'R'+kr(C.radius,pf):'Ø'+kr(2*C.radius,pf);
     const msg='Tâm tới cạnh'+ext+' '+kr(d,pf)+'   •   '+(d<C.radius?'Cạnh cắt qua cung/tròn':'Mép gần '+kr(d-C.radius,pf))+'   •   Mép xa '+kr(d+C.radius,pf)+'   •   '+radTxt;
     if(C===a)show(p,q,msg,'⊥ Tâm – cạnh');else show(q,p,msg,'⊥ Cạnh – tâm')
    }else if(a.seg){
     const [p,q]=a.seg,l=Math.hypot(p.x-q.x,p.y-q.y);
     if(!l){out.textContent='Cạnh có độ dài bằng 0.';syncRefsActions();return}
     const cross=Math.abs((q.x-p.x)*ty-(q.y-p.y)*tx)/l;
     if(cross<=0.015){
      const lo=Math.max(0,Math.min(proj(p),proj(q))),hi=Math.min(L,Math.max(proj(p),proj(q)));
      const t=hi>=lo?(lo+hi)/2:(proj(p)+proj(q))/2,Q=at(t),perp=((p.x-u.x)*(-ty)+(p.y-u.y)*tx);
      const P={x:Q.x-ty*perp,y:Q.y+tx*perp};
      show(P,Q,'Khoảng cách vuông góc hai cạnh song song'+(hi<lo?' (lệch đầu)':'')+' '+kr(Math.abs(perp),pf),'⊥ Hai cạnh')
     }else{
      const ux=(q.x-p.x)/l,uy=(q.y-p.y)/l,ang=Math.acos(Math.min(1,Math.abs(tx*ux+ty*uy)))*180/Math.PI;
      const midA={x:(p.x+q.x)/2,y:(p.y+q.y)/2},midB={x:(u.x+v.x)/2,y:(u.y+v.y)/2};
      out.textContent='Góc giữa hai cạnh '+ang.toFixed(2)+'°   •   Góc bù '+(180-ang).toFixed(2)+'°   •   Dài A '+kr(l,pf)+', B '+kr(L,sB.factor)+' '+pu+pWarn;
      for(let [j,pt0] of [[0,midA],[1,midB]]){const m=pt(pt0);cadPoint(ctx,m[0]*s+x,m[1]*s+y,j)}
     }
    }
   }
  }
  syncRefsActions();
 }else if(De==='dxf'&&!Ne[Pn]?.e?.ref&&it('name').textContent.includes('Bai-tap-52'))out.textContent='Bài tập • Chọn số 52 để xem chiều cao. Bấm Đo hai nét, chọn vòng tròn trái rồi cạnh đáy để phân biệt tâm và mép.';
 if(li!=='measure'&&!(pairMode&&last2DPointer==='touch'&&spot))return;
 if(li==='measure'){
  if(measureAnchor)drawSnapHighlight(ctx,measureAnchor,s,x,y,'#005a89');
  if(hoverSnap&&!hoverSnap.free)drawSnapHighlight(ctx,hoverSnap,s,x,y,'#009973');
 }
 if(!spot||!it('lens').checked)return;
 let [u,v,name]=spot,isTouchLoupe=last2DPointer==='touch',w=isTouchLoupe?164:156,h=isTouchLoupe?126:124;
 let U=isTouchLoupe?Math.max(8,Math.min(ve.width-w-8,u-w/2)):(u>ve.width/2?10:ve.width-w-10);
 let V=isTouchLoupe?(v>h+74?v-h-56:Math.min(Math.max(8,ve.height-h-34),v+48)):10;
 ctx.save();
 if(isTouchLoupe){ctx.strokeStyle='#00755c99';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(U+w/2,V<v?V+h+26:V);ctx.lineTo(u,v);ctx.stroke();ctx.setLineDash([]);ctx.shadowColor='#0b243440';ctx.shadowBlur=12}
 ctx.fillStyle='white';ctx.fillRect(U,V,w,h+26);ctx.shadowBlur=0;
 ctx.drawImage(ve,u-w/6,v-h/6,w/3,h/3,U,V,w,h);
 ctx.strokeStyle='#006257';ctx.lineWidth=2;ctx.strokeRect(U,V,w,h);
 ctx.beginPath();ctx.moveTo(U+w/2-12,V+h/2);ctx.lineTo(U+w/2+12,V+h/2);ctx.moveTo(U+w/2,V+h/2-12);ctx.lineTo(U+w/2,V+h/2+12);ctx.stroke();
 ctx.fillStyle='#104d50';ctx.fillRect(U,V+h,w,26);ctx.fillStyle='white';ctx.fillText('3× '+name,U+7,V+h+18,w-14);ctx.restore()
}
function arcContains(e,ang){
 if(e.type!=='ARC')return true;
 const tau=Math.PI*2,n=a=>((a%tau)+tau)%tau;
 const s0=n(e.startAngle||0),e0=n(e.endAngle??tau),a=n(ang);
 return s0<=e0?a>=s0-.02&&a<=e0+.02:a>=s0-.02||a<=e0+.02
}
function findCadFeature(px,py,filter='',radiusPx=42){
 const scale=rn();if(!(scale>0)||!Ne.length)return null;
 let bestScore=radiusPx,best=null;
 const consider=(score,cand)=>{if(score<bestScore){bestScore=score;best=cand}};
 for(const r of nearby(px,py,radiusPx)){
  if(!kl(r)||r.e?.ref||r.e?.hatch||r.txt)continue;
  const e=r.e,t=e.type;
  const aux=/HIDDEN|DASH|CENTER|PHANTOM/i.test((e.lineType||'')+' '+(e.layer||''))?5.5:0;
  if(e.center&&e.radius>0){
   const cw=[e.center.x-r.x0,r.y1-e.center.y],rad=e.radius,radPx=rad*scale;
   const dCenterPx=Math.hypot(px-cw[0],py-cw[1])*scale;
   const cadX=px+r.x0,cadY=r.y1-py,ang=Math.atan2(cadY-e.center.y,cadX-e.center.x);
   const onArc=arcContains(e,ang);
   const rw=[cw[0]+rad*Math.cos(ang),cw[1]-rad*Math.sin(ang)],dRimPx=onArc?Math.hypot(px-rw[0],py-rw[1])*scale:Infinity;
   const cir={x:cw[0],y:cw[1],r:rad,cad:e.center,isArc:t==='ARC'};
   const si=scaleInfoAt(cw[0],cw[1]),sf=si.factor,su=Wr?'mm':si.unit,zTag=si.zoneLabel?' · trích '+si.zoneLabel:si.iso?' · 3D':'';
   const labelD=t==='ARC'?'R'+kr(rad,sf)+' '+su+zTag:'Ø'+kr(2*rad,sf)+' '+su+zTag;
   if((!filter||filter==='Tâm')&&(dCenterPx<=radiusPx||(t==='CIRCLE'&&radPx<90&&dRimPx<=16))){
    const sc=(t==='CIRCLE'&&radPx<90?Math.min(dCenterPx,dRimPx+2):dCenterPx)+aux-(t==='CIRCLE'&&radPx<90?1.8:0);
    consider(sc,{pt:cw,kind:'center',name:'Tâm '+(t==='ARC'?'R':'Ø')+kr(t==='ARC'?rad:2*rad,sf),info:'tâm lỗ '+labelD,circle:cir,r})
   }
   if((!filter||filter==='Mép tròn')&&dRimPx<=radiusPx){
    const sc=dRimPx+aux+(filter==='Mép tròn'?0:t==='CIRCLE'&&radPx<90?4.5:0);
    consider(sc,{pt:rw,kind:'rim',name:'Thành tròn',info:'thành tròn '+labelD,circle:cir,r})
   }
   if(t==='ARC'&&(!filter||filter==='Đầu mút')){
    for(const a0 of [e.startAngle||0,e.endAngle||0]){
     const ep=[cw[0]+rad*Math.cos(a0),cw[1]-rad*Math.sin(a0)],dp=Math.hypot(px-ep[0],py-ep[1])*scale;
     if(dp<=(filter?radiusPx:10))consider(dp+aux,{pt:ep,kind:'end',name:'Đầu cung',info:'đầu cung '+labelD,circle:cir,r})
    }
   }
   continue
  }
  const verts=e.vertices;if(!verts||verts.length<2)continue;
  const closed=!!e.shape&&verts.length>2,total=closed?verts.length:verts.length-1,step=total>260?Math.ceil(total/260):1;
  for(let k=0;k<total;k+=step){
   const a=verts[k],b=verts[(k+1)%verts.length];
   const u=[a.x-r.x0,r.y1-a.y],v=[b.x-r.x0,r.y1-b.y],dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy;
   if(!(L2>1e-12))continue;
   const L=Math.sqrt(L2),z=Math.max(0,Math.min(1,((px-u[0])*dx+(py-u[1])*dy)/L2));
   const qw=[u[0]+z*dx,u[1]+z*dy],dEdgePx=Math.hypot(px-qw[0],py-qw[1])*scale;
   if(dEdgePx>radiusPx)continue;
   const si=scaleInfoAt(qw[0],qw[1]),sf=si.factor,su=Wr?'mm':si.unit,zTag=si.zoneLabel?' · trích '+si.zoneLabel:si.iso?' · 3D':'';
   const wSeg=[u,v],seg=[a,b],lenTxt=kr(L,sf)+' '+su+zTag;
   if(!filter||filter==='Đầu mút'){
    const d0=Math.hypot(px-u[0],py-u[1])*scale,d1=Math.hypot(px-v[0],py-v[1])*scale;
    const ep=d0<=d1?u:v,de=Math.min(d0,d1);
    if(de<=(filter==='Đầu mút'?radiusPx:8.5))consider(de+aux-(filter==='Đầu mút'?0:.8),{pt:ep,kind:'end',name:'Góc / đầu mút',info:'góc cạnh ('+lenTxt+')',wSeg,seg,len:L,r})
   }
   if((!filter||filter==='Trung điểm')&&L*scale>36){
    const mw=[(u[0]+v[0])/2,(u[1]+v[1])/2],dm=Math.hypot(px-mw[0],py-mw[1])*scale;
    if(dm<=(filter==='Trung điểm'?radiusPx:7))consider(dm+aux,{pt:mw,kind:'mid',name:'Trung điểm',info:'trung điểm cạnh ('+lenTxt+')',wSeg,seg,len:L,r})
   }
   if(!filter||filter==='Trên cạnh'){
    consider(dEdgePx+aux,{pt:qw,kind:'edge',name:'Thành / cạnh',info:'thành/cạnh (dài '+lenTxt+')',wSeg,seg,len:L,r})
   }
  }
 }
 return best
}
function findRasterFeature(px,py,radiusPx=16){
 if(!Ua||!(nn>0&&an>0))return null;
 if(rasterSrc!==Ua){
  rasterSrc=Ua;
  const maxD=4096,k=Math.min(1,maxD/Math.max(nn,an));rasterScale=k;
  const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(nn*k));cv.height=Math.max(1,Math.round(an*k));
  rasterCtx=cv.getContext('2d',{willReadFrequently:true});
  rasterCtx.fillStyle='white';rasterCtx.fillRect(0,0,cv.width,cv.height);
  rasterCtx.drawImage(Ua,0,0,cv.width,cv.height)
 }
 if(!rasterCtx)return null;
 const cx=Math.round(px*rasterScale),cy=Math.round(py*rasterScale),rad=Math.min(28,Math.max(4,Math.round(radiusPx/rn()*rasterScale)));
 const w=rasterCtx.canvas.width,h=rasterCtx.canvas.height;
 const x0=Math.max(0,cx-rad),y0=Math.max(0,cy-rad),x1=Math.min(w-1,cx+rad),y1=Math.min(h-1,cy+rad);
 if(x1<=x0||y1<=y0)return null;
 const rw=x1-x0+1,rh=y1-y0+1,img=rasterCtx.getImageData(x0,y0,rw,rh).data;
 let sumBg=0,lum=new Float32Array(rw*rh);
 for(let j=0;j<rw*rh;j++){const o=j*4,l=img[o]*.3+img[o+1]*.59+img[o+2]*.11;lum[j]=l;sumBg+=l}
 const thresh=sumBg/(rw*rh)-36;
 let bestScore=Infinity,bx=-1,by=-1;
 for(let y=1;y<rh-1;y++)for(let x=1;x<rw-1;x++){
  const l=lum[y*rw+x];if(l>thresh)continue;
  const gx=x0+x,gy=y0+y,distPx=Math.hypot(gx/rasterScale-px,gy/rasterScale-py)*rn();
  if(distPx>radiusPx)continue;
  const score=distPx-(thresh-l)*.04;
  if(score<bestScore){bestScore=score;bx=x;by=y}
 }
 if(bx<0)return null;
 let wx=0,wy=0,wt=0;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
  const w0=Math.max(0,thresh+10-lum[(by+dy)*rw+(bx+dx)]);
  wx+=(x0+bx+dx)*w0;wy+=(y0+by+dy)*w0;wt+=w0
 }
 const pt=wt>0?[wx/wt/rasterScale,wy/wt/rasterScale]:[(x0+bx)/rasterScale,(y0+by)/rasterScale];
 return {pt,kind:'raster',name:'Thành / nét ảnh',info:'nét trên bản vẽ'}
}
function resolveMeasureSeg(a,b){
 const seg=(p1,p2,meta)=>Object.assign([p1[0],p1[1],p2[0],p2[1]],meta||{});
 if(!a||!b)return seg(a?.pt||[0,0],b?.pt||[0,0]);
 if(a.kind==='edge'&&b.kind==='edge'&&a.wSeg&&b.wSeg){
  const [u1,v1]=a.wSeg,[u2,v2]=b.wSeg;
  const dx1=v1[0]-u1[0],dy1=v1[1]-u1[1],L1=Math.hypot(dx1,dy1)||1,tx1=dx1/L1,ty1=dy1/L1,nx1=-ty1,ny1=tx1;
  const dx2=v2[0]-u2[0],dy2=v2[1]-u2[1],L2=Math.hypot(dx2,dy2)||1,tx2=dx2/L2,ty2=dy2/L2;
  const cross=Math.abs(tx1*ty2-ty1*tx2);
  if(cross<=0.018){
   const s2a=(u2[0]-u1[0])*tx1+(u2[1]-u1[1])*ty1,s2b=(v2[0]-u1[0])*tx1+(v2[1]-u1[1])*ty1;
   const lo=Math.max(0,Math.min(s2a,s2b)),hi=Math.min(L1,Math.max(s2a,s2b));
   const sb=(b.pt[0]-u1[0])*tx1+(b.pt[1]-u1[1])*ty1;
   const s=hi>=lo?Math.max(lo,Math.min(hi,sb)):Math.max(0,Math.min(L1,sb));
   const p1=[u1[0]+tx1*s,u1[1]+ty1*s],perp=(u2[0]-p1[0])*nx1+(u2[1]-p1[1])*ny1;
   const p2=[p1[0]+nx1*perp,p1[1]+ny1*perp];
   return seg(p1,p2,{tag:'⊥ Thành – thành'})
  }
  const ang=Math.acos(Math.min(1,Math.abs(tx1*tx2+ty1*ty2)))*180/Math.PI;
  return seg(a.pt,b.pt,{wallAngle:ang})
 }
 if((a.circle&&b.kind==='edge'&&b.wSeg)||(b.circle&&a.kind==='edge'&&a.wSeg)){
  const C=a.circle?a:b,E=C===a?b:a,[u,v]=E.wSeg;
  const dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy||1;
  const t=((C.circle.x-u[0])*dx+(C.circle.y-u[1])*dy)/L2;
  const foot=[u[0]+t*dx,u[1]+t*dy],cPt=[C.circle.x,C.circle.y];
  const d=Math.hypot(cPt[0]-foot[0],cPt[1]-foot[1]),r=C.circle.r,sf=scaleInfoAt(cPt[0],cPt[1]).factor;
  const extra=d>=r?'Mép gần '+kr(d-r,sf)+' · Mép xa '+kr(d+r,sf)+' (Ø'+kr(2*r,sf)+')':'Cạnh cắt qua lỗ Ø'+kr(2*r,sf);
  const holeMeta={kind:'holeWall',d,r};
  return C===a?seg(cPt,foot,{tag:'⊥ Tâm – thành',extra,holeMeta}):seg(foot,cPt,{tag:'⊥ Thành – tâm',extra,holeMeta})
 }
 if((a.kind==='end'||a.kind==='mid')&&b.kind==='edge'&&b.wSeg){
  const [u,v]=b.wSeg,dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy||1;
  const t=((a.pt[0]-u[0])*dx+(a.pt[1]-u[1])*dy)/L2,foot=[u[0]+t*dx,u[1]+t*dy];
  return seg(a.pt,foot,{tag:'⊥ Điểm – thành'})
 }
 if(a.kind==='edge'&&a.wSeg&&(b.kind==='end'||b.kind==='mid')){
  const [u,v]=a.wSeg,dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy||1;
  const t=((b.pt[0]-u[0])*dx+(b.pt[1]-u[1])*dy)/L2,foot=[u[0]+t*dx,u[1]+t*dy];
  return seg(foot,b.pt,{tag:'⊥ Thành – điểm'})
 }
 if(a.circle&&b.circle&&a.kind==='center'&&b.kind==='center'){
  const p1=[a.circle.x,a.circle.y],p2=[b.circle.x,b.circle.y],d=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);
  const gap=Math.max(0,d-a.circle.r-b.circle.r),sf=scaleInfoAt(p1[0],p1[1]).factor;
  return seg(p1,p2,{tag:'Tâm – tâm',extra:'Khe mép lỗ '+kr(gap,sf),holeMeta:{kind:'holeHole',gap}})
 }
 return seg(a.pt,b.pt)
}
let last2DPointer='mouse',lp2Timer=0,lastEmptyTap=[0,0,0],twoTapState=null;
function clearLp2(){if(lp2Timer){clearTimeout(lp2Timer);lp2Timer=0}}
function smartSnap(e){
 last2DPointer=e.pointerType||last2DPointer;
 const p=Ul(e),filter=it('filterSnap').value,touch=e.pointerType==='touch';
 let feat=null;
 if(ka&&!e.altKey){
  if(De==='dxf')feat=findCadFeature(p[0],p[1],filter,touch?56:42);
  else if(De==='img'||De==='pdf')feat=findRasterFeature(p[0],p[1],touch?22:16)
 }
 const res=feat||{pt:p,kind:'free',name:'Tự do',free:true};
 const [x,y]=Gd(),q=res.pt;
 spot=[x+q[0]*rn(),y+q[1]*rn(),res.name];
 hoverSnap=res;Fi=res.free?null:q;
 return res
}
let ctxLayerHook=null,ctxNativeSlotHook=null;
function closeCtxMenu(){
 const m=it('ctxMenu');if(!m||m.hidden)return;
 try{m.hidePopover?.()}catch{}
 m.hidden=true;m.replaceChildren()
}
function copyText(txt,msg='Đã sao chép vào bộ nhớ tạm.'){
 if(!txt)return;
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt).then(()=>Ue(msg)).catch(()=>prompt('Sao chép nội dung:',txt));
 else prompt('Sao chép nội dung:',txt)
}
function openCtxMenu(clientX,clientY,spec){
 const m=it('ctxMenu');if(!m||!spec?.items?.length)return;
 closeCtxMenu();
 const dlgs=[...document.querySelectorAll('dialog[open]')],host=dlgs.at(-1)||document.body;
 if(m.parentNode!==host)host.append(m);
 const cleaned=[];
 for(const raw of spec.items){
  if(!raw)continue;
  if(raw==='sep'){if(cleaned.length&&cleaned.at(-1)!=='sep'&&!cleaned.at(-1).section)cleaned.push('sep');continue}
  cleaned.push(raw)
 }
 while(cleaned.at(-1)==='sep'||cleaned.at(-1)?.section)cleaned.pop();
 if(!cleaned.length)return;
 if(spec.title){
  const head=document.createElement('div');head.className='ctxHead';
  const s1=document.createElement('span');s1.textContent=spec.title;head.append(s1);
  if(spec.sub){const s2=document.createElement('small');s2.textContent=spec.sub;head.append(s2)}
  m.append(head)
 }
 for(const item of cleaned){
  if(item==='sep'){const sep=document.createElement('div');sep.className='ctxSep';m.append(sep);continue}
  if(item.section){const sec=document.createElement('div');sec.className='ctxSec';sec.textContent=item.section;m.append(sec);continue}
  if(item.pills){
   const row=document.createElement('div');row.className='ctxPills';
   if(item.title){const lb=document.createElement('span');lb.textContent=item.title;row.append(lb)}
   for(const p of item.pills){
    const pb=document.createElement('button');pb.type='button';pb.className='ctxPill'+(p.active?' active':'');
    pb.textContent=p.label;if(p.title)pb.title=p.title;
    pb.onclick=ev=>{ev.stopPropagation();if(p.keepOpen){p.run?.();openCtxMenu(clientX,clientY,typeof spec.rebuild==='function'?spec.rebuild():spec)}else{closeCtxMenu();p.run?.()}};
    row.append(pb)
   }
   m.append(row);continue
  }
  const b=document.createElement('button');b.type='button';b.role='menuitem';
  b.className='ctxItem'+(item.danger?' danger':'');b.disabled=!!item.disabled;
  const mark=document.createElement('span');mark.className='ctxMark';
  mark.textContent=item.checked!=null?(item.checked?'✓':''):(item.icon||'');
  const lbl=document.createElement('span');lbl.className='ctxLbl';lbl.textContent=item.label;
  b.append(mark,lbl);
  if(item.key){const k=document.createElement('span');k.className='ctxKey';k.textContent=item.key;b.append(k)}
  b.onclick=ev=>{
   ev.stopPropagation();
   if(b.disabled)return;
   if(item.keepOpen){item.run?.();if(typeof spec.rebuild==='function')openCtxMenu(clientX,clientY,spec.rebuild())}
   else{closeCtxMenu();item.run?.()}
  };
  m.append(b)
 }
 m.style.left='0px';m.style.top='0px';m.hidden=false;
 try{m.showPopover?.()}catch{}
 const r=m.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
 const left=Math.max(8,Math.min(clientX,vw-r.width-8));
 const top=Math.max(8,clientY+r.height+8<=vh?clientY:Math.max(8,clientY-r.height));
 m.style.left=left+'px';m.style.top=top+'px'
}
document.addEventListener('pointerdown',e=>{const m=it('ctxMenu');if(m&&!m.hidden&&!m.contains(e.target))closeCtxMenu()},true);
document.addEventListener('keydown',e=>{
 const m=it('ctxMenu');if(!m||m.hidden)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeCtxMenu();return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  const btns=[...m.querySelectorAll('.ctxItem:not(:disabled)')];if(!btns.length)return;
  e.preventDefault();e.stopImmediatePropagation();
  const idx=btns.indexOf(document.activeElement),dir=e.key==='ArrowDown'?1:-1;
  btns[(idx+dir+btns.length)%btns.length].focus()
 }
},true);
window.addEventListener('resize',closeCtxMenu);
window.addEventListener('blur',closeCtxMenu);
function save3DShot(){
 if(!gn?.domElement)return;
 Os();
 const src=gn.domElement,cv=document.createElement('canvas');
 cv.width=src.width;cv.height=src.height+56;
 const c=cv.getContext('2d');
 c.fillStyle='#edf3f6';c.fillRect(0,0,cv.width,cv.height);
 c.font='bold 14px Arial';c.fillStyle='#12374a';
 c.fillText(it('name').textContent||'Mô hình 3D',10,22,cv.width-20);
 c.drawImage(src,0,32);
 c.font='13px Arial';c.fillText('MechLens v24 • Khung nhìn 3D minh họa',10,cv.height-7,cv.width-20);
 cv.toBlob(b=>b&&Op(b,'MechLens-3D.png'))
}
function open3DCtxMenu(e,anchorEl){
 if(De!=='3')return;
 let hitIdx=-1;
 if(e&&gn?.domElement&&typeof e.offsetX==='number'&&e.target===gn.domElement){
  const n=gn.domElement.getBoundingClientRect(),r=new dl;
  r.setFromCamera({x:2*e.offsetX/n.width-1,y:1-2*e.offsetY/n.height},Zn);
  const s=r.intersectObjects(Fr,!1).find(a=>a.object.visible&&a.point.x<=Ip());
  if(s){hitIdx=Fr.indexOf(s.object);if(!Ns&&hitIdx>=0&&hitIdx!==Pn)selectWithHistory(hitIdx)}
 }
 const rect=anchorEl?.getBoundingClientRect();
 const cx=rect?rect.right-8:(e?.clientX??window.innerWidth/2),cy=rect?rect.bottom+4:(e?.clientY??window.innerHeight/2);
 const makeSpec=()=>{
  const part=Pn>=0?Ne[Pn]:null;
  return{
   title:part?part.n:'Mô hình 3D',
   sub:Ns?'Đo 3D':(Fr.length+' chi tiết'),
   rebuild:makeSpec,
   items:[
    {pills:[
     {label:'Phối cảnh',active:it('iso').getAttribute('aria-pressed')==='true',run:()=>it('iso').click()},
     {label:'Trước',active:it('front').getAttribute('aria-pressed')==='true',run:()=>it('front').click()},
     {label:'Trên',active:it('topV').getAttribute('aria-pressed')==='true',run:()=>it('topV').click()},
     {label:'Phải',active:it('side').getAttribute('aria-pressed')==='true',run:()=>it('side').click()}
    ],title:'Góc nhìn'},
    'sep',
    {label:part?'Tách riêng "'+part.n.slice(0,26)+'"':'Tách riêng chi tiết đang chọn',checked:Dl,disabled:Pn<0&&!Dl,keepOpen:true,run:()=>it('solo').click()},
    {label:'Xuyên thấu các chi tiết khác',checked:Fd,keepOpen:true,run:()=>it('glass').click()},
    {label:'Đo khoảng cách 3D',checked:Ns,run:()=>Bd(!Ns)},
    'sep',
    {label:'Hoàn tác',icon:'↶',key:'Ctrl+Z',disabled:it('undo3').disabled,run:()=>undo3D()},
    {label:'Làm lại',icon:'↷',key:'Ctrl+Y',disabled:it('redo3').disabled,run:()=>redo3D()},
    {label:m3Anchor||m3Segs.length?'Xóa các đoạn đo 3D':'Bỏ chọn chi tiết',icon:'✕',key:'Del',danger:true,disabled:it('clear3').disabled,run:()=>clear3D()},
    'sep',
    +it('explode').value>0&&{label:'Lắp lại hoạt ảnh',icon:'▶',run:()=>it('play').click()},
    !it('back').hidden&&{label:'Về bản vẽ 2D gốc',icon:'↩',run:()=>it('back').click()},
    {label:'Đặt lại góc nhìn & mặt cắt',icon:'⌖',run:()=>Ya()},
    {label:'Lưu ảnh PNG 3D',icon:'📷',run:save3DShot},
    {label:'Xuất danh sách chi tiết CSV',icon:'📊',run:()=>it('csv').click()}
   ]
  }
 };
 openCtxMenu(cx,cy,makeSpec())
}
function hit2DEntityAt(offsetX,offsetY){
 const sc=rn();if(!(sc>0)||!Ne.length)return -1;
 const [tx,ty]=Gd(),wx=(offsetX-tx)/sc,wy=(offsetY-ty)/sc;
 Xt.save();Xt.setTransform(sc,0,0,sc,tx,ty);Xt.lineWidth=14/sc;
 const idx=pickIndex(wx,wy,r=>kl(r)&&(r.e?.hatch&&Xt.isPointInPath(r.path,offsetX,offsetY,'evenodd')||r.e?.mark&&Math.hypot(wx-r.snaps[0][0],wy-r.snaps[0][1])*sc<7||r.path&&Xt.isPointInStroke(r.path,offsetX,offsetY)||r.rect&&wx>=r.rect[0]&&wy>=r.rect[1]&&wx<=r.rect[0]+r.rect[2]&&wy<=r.rect[1]+r.rect[3]));
 Xt.restore();
 return idx
}
function calibrateMeasureIdx(idx){
 const m=idx>=0&&Cn[idx]?Cn[idx]:Cn.at(-1);if(!m)return;
 const si=segScaleInfo(m),cur=kr(Ls(m),si.factor);
 const t=prompt('Nhập chiều dài thực của đoạn #'+(idx>=0?idx+1:Cn.length)+' (mm). Áp dụng cho mọi đoạn trên trang. Nhập 0 để về tỉ lệ tự động.',cur||'');
 if(t===null||!t.trim())return;
 const e=Number(t.replace(',','.'));if(!Number.isFinite(e)||e<0)return Ue('Chiều dài không hợp lệ.');
 pushMeasUndo();Wr=e?e/Ls(m):null;zr();Qe()
}
function open2DCtxMenu(e,anchorEl){
 if(De==='3')return;
 const hasCoords=!!(e&&e.target===ve&&typeof e.offsetX==='number');
 const mh=hasCoords?hitMeasureBadge(e.offsetX,e.offsetY,true):(selMeasure>=0&&Cn[selMeasure]?{idx:selMeasure}:null);
 let slotHit=null,hitIdx=-1;
 if(hasCoords){
  const [wx,wy]=Ul(e);
  if(De==='dxf'&&ctxNativeSlotHook)slotHit=ctxNativeSlotHook(wx,wy);
  if(!mh){
   hitIdx=hit2DEntityAt(e.offsetX,e.offsetY);
   if(hitIdx>=0&&li==='pan'&&!pairMode&&hitIdx!==Pn)selectWithHistory(hitIdx)
  }
 }
 const rect=anchorEl?.getBoundingClientRect();
 const cx=rect?rect.right-8:(e?.clientX??window.innerWidth/2),cy=rect?rect.bottom+4:(e?.clientY??window.innerHeight/2);
 const makeSpec=()=>{
  const entIdx=hitIdx>=0?hitIdx:Pn,ent=entIdx>=0?Ne[entIdx]:null;
  const entLayer=De==='dxf'&&ent?.e?layerOf(ent):'';
  const canExtrude=De==='dxf'&&ent?.e&&(ent.e.type==='CIRCLE'||(ent.e.shape&&ent.e.vertices?.length>=3));
  const title=mh?'Số đo #'+(mh.idx+1):slotHit?'Cây '+slotHit.code+(slotHit.no?' #'+slotHit.no:''):Oe?'Vùng đã khoanh':ent?String(ent.n||'Đối tượng').slice(0,34):'Bàn vẽ 2D · '+De.toUpperCase();
  const sub=mh?kr(Ls(Cn[mh.idx]),segScaleInfo(Cn[mh.idx]).factor)+' '+Wd(segScaleInfo(Cn[mh.idx])):slotHit?'Bản lắp':entLayer?'Lớp '+entLayer:({pan:'Di chuyển',measure:'Đo đoạn',windowV:'Phóng vùng',crop:'Khoanh vùng'}[li]||'');
  const items=[];
  if(slotHit){
   items.push(
    {label:'Mở '+slotHit.code+' trong Bản lắp ↔ Cây',icon:'📍',run:()=>slotHit.openInLinkBoard()},
    {label:'Phóng cận cảnh vị trí '+slotHit.code,icon:'🔍',run:()=>slotHit.zoomHere()},
    slotHit.hasDetail&&{label:'Mở bản vẽ chi tiết '+slotHit.code,icon:'📂',run:()=>slotHit.openDetail()},
    'sep'
   )
  }
  if(mh&&Cn[mh.idx]){
   const m=Cn[mh.idx];
   items.push(
    {label:(selMeasure===mh.idx?'Bỏ chọn':'Chọn')+' số đo #'+(mh.idx+1),icon:'🎯',run:()=>{selMeasure=selMeasure===mh.idx?-1:mh.idx;zr();Qe()}},
    {label:'Đặt tỷ lệ (mm) theo số đo #'+(mh.idx+1)+'…',icon:'📏',run:()=>calibrateMeasureIdx(mh.idx)},
    {label:'Sao chép kết quả số đo #'+(mh.idx+1),icon:'📋',run:()=>copyText(describeMeasureSeg(m),'Đã chép số đo #'+(mh.idx+1)+'.')},
    {label:'Xóa số đo #'+(mh.idx+1),icon:'✕',danger:true,run:()=>deleteMeasureAt(mh.idx)},
    'sep'
   )
  }
  if(Oe){
   items.push(
    De==='dxf'&&{label:'Đo từ đâu? (xem 2 gốc gióng trong vùng)',icon:'📐',run:()=>it('dimAsk').click()},
    {label:'Đọc chữ OCR trong vùng khoanh',icon:'🔤',run:()=>it('ocr').click()},
    {label:'Gửi vùng khoanh hỏi AI',icon:'🤖',run:()=>it('ask').click()},
    De==='dxf'&&!it('views').hidden&&{label:'Gán vùng khoanh cho hình chiếu '+it('roleV').selectedOptions[0].text,icon:'🗂',run:()=>it('manualV').click()},
    De==='dxf'&&{label:'Mở Soạn bộ để gắn vùng khoanh',icon:'📎',run:()=>it('kitStart')?.click()},
    {label:'Bỏ vùng khoanh',icon:'✕',danger:true,run:()=>{pushClickUndo();Oe=null;sync2DBtns();Qe()}},
    'sep'
   )
  }
  if(ent&&!mh){
   const txtVal=ent.txt||(De==='pdf'?ent.n:'');
   items.push(
    {label:'Định vị / Phóng tới đối tượng',icon:'🎯',run:()=>{if(entIdx!==Pn)selectWithHistory(entIdx);it('focus2').click()}},
    De==='dxf'&&ent.e?.ref&&{label:'Đo từ đâu? (xem 2 gốc gióng A–B)',icon:'📐',run:()=>{if(entIdx!==Pn)selectWithHistory(entIdx);it('dimAsk').click()}},
    txtVal&&{label:'Đọc chữ cỡ lớn',icon:'🔎',run:()=>{const p=it('reader');p.hidden=false;it('largeText').textContent=txtVal;p.style.top='8px';p.style.bottom='auto'}},
    txtVal&&{label:'Tra giải thích ký hiệu offline',icon:'📖',run:()=>ctxLayerHook?.explainOffline(txtVal)},
    txtVal&&{label:'Sao chép nội dung chữ',icon:'📋',run:()=>copyText(txtVal,'Đã sao chép chữ.')},
    canExtrude&&{label:'Đùn biên dạng 3D thử…',icon:'🧊',run:()=>{if(entIdx!==Pn)selectWithHistory(entIdx);it('lift').click()}},
    entLayer&&layerState&&{label:'Chỉ hiện lớp "'+entLayer+'"',checked:layerState.hidden?.solo===entLayer,run:()=>ctxLayerHook?.isolate(entLayer)},
    entLayer&&layerState&&layerState.counts?.size>1&&{label:'Ẩn lớp "'+entLayer+'"',icon:'🚫',run:()=>ctxLayerHook?.hide(entLayer)},
    Pn>=0&&{label:'Bỏ chọn đối tượng',icon:'✕',run:()=>selectWithHistory(-1)},
    'sep'
   )
  }
  items.push(
   pairMode&&lastPairPin&&{label:'Ghim kết quả Đo hai nét lên bản vẽ',icon:'📌',run:pinPairToMeasure},
   {label:'Hoàn tác',icon:'↶',key:'Ctrl+Z',disabled:it('quickUndo').disabled,run:smartUndo2D},
   {label:'Làm lại',icon:'↷',key:'Ctrl+Y',disabled:it('quickRedo').disabled,run:smartRedo2D},
   Cn.length>0&&{label:'Xóa tất cả số đo ('+Cn.length+')',icon:'✕',danger:true,run:()=>{pushMeasUndo();Cn=[];selMeasure=-1;zr();Qe()}},
   'sep'
  );
  if(li==='measure'||pairMode||Cn.length>0||Wr){
   items.push(
    {section:'Đo lường & Bắt điểm'},
    {title:'Hướng ghi',pills:[['ab','AB'],['x','ΔX'],['y','ΔY']].map(([v,lb])=>({label:lb,active:it('axis').value===v,keepOpen:true,run:()=>{it('axis').value=v;Qe()}}))},
    {label:'Đổi phía đường kích thước',checked:it('flipDim').checked,keepOpen:true,run:()=>{it('flipDim').checked=!it('flipDim').checked;Qe()}},
    {label:'Kính lúp 3× khi bắt điểm',checked:it('lens').checked,keepOpen:true,run:()=>{it('lens').checked=!it('lens').checked;Qe()}},
    {label:'Tự động bắt điểm thành / lỗ',checked:ka,keepOpen:true,run:()=>it('snap').click()},
    De==='dxf'&&{title:'Ưu tiên',pills:[['','Tự động'],['Tâm','Tâm'],['Mép tròn','Mép'],['Đầu mút','Đầu'],['Trung điểm','Giữa'],['Trên cạnh','Cạnh']].map(([v,lb])=>({label:lb,active:it('filterSnap').value===v,keepOpen:true,run:()=>{it('filterSnap').value=v}}))},
    Cn.length>0&&{label:'Đặt tỷ lệ thủ công (mm)…',icon:'📏',run:()=>calibrateMeasureIdx(selMeasure)},
    Wr&&{label:'Quay về tỷ lệ chuẩn tự động',icon:'↺',run:resetManualScale},
    Cn.length>0&&{label:'Xuất bảng số đo CSV',icon:'📥',run:()=>it('logCSV').click()},
    'sep'
   )
  }
  items.push({section:'Hiển thị & Công cụ phụ'});
  if(De==='dxf'){
   items.push(
    {label:'Chỉ xem hình (ẩn chữ & kích thước)',checked:Rs.has(1)&&Rs.has(3),keepOpen:true,run:()=>it('geometryOnly')?.click()},
    it('toggleHatch')&&{label:'Ẩn gạch mặt cắt (HATCH)',checked:hideHatch,keepOpen:true,run:()=>it('toggleHatch').click()},
    ctxLayerHook?.hasPickSwitch()&&{label:'Bấm chọn cây trực tiếp trên bản lắp',checked:it('pickSwitch')?.getAttribute('aria-pressed')==='true',keepOpen:true,run:()=>it('pickSwitch')?.click()},
    layerState&&{label:'Quản lý lớp CAD ('+((layerState.counts.size-layerState.hidden.size)+'/'+layerState.counts.size)+')…',icon:'🗂',run:()=>ctxLayerHook?.openPanel()},
    (Rs.size>0||hideHatch||layerState?.hidden?.size>0||lr)&&{label:'Hiện tất cả lớp & loại nét',icon:'↺',run:()=>it('restoreLayers')?.click()},
    {label:'So hình chiếu (Đứng / Bằng / Cạnh)',icon:'🧩',run:()=>{it('v3').hidden=false;it('scan').click();it('v3').scrollIntoView({behavior:'smooth',block:'nearest'})}},
    vn?.bom?.length>0&&{label:'Cây vật tư (BOM nhiều cấp)',icon:'🌲',run:()=>{it('v3').hidden=false;it('tree').click();it('v3').scrollIntoView({behavior:'smooth',block:'nearest'})}}
   )
  }
  items.push(
   it('compare').hidden?{label:'Ghim ảnh hiện tại để đối chiếu song song',icon:'📌',run:()=>it('pin').click()}:{label:'Bỏ ghim ảnh đối chiếu',icon:'✕',run:()=>it('unpin').click()},
   {label:'Lưu ảnh bản vẽ PNG',icon:'📷',run:()=>it('shot').click()},
   !Oe&&{label:'Đọc chữ OCR khung nhìn',icon:'🔤',run:()=>it('ocr').click()},
   !Oe&&{label:'Gửi khung nhìn hỏi AI',icon:'🤖',run:()=>it('ask').click()},
   Ne.length>0&&{label:'Xuất danh sách đối tượng CSV',icon:'📊',run:()=>it('csv').click()},
   {label:'Đặt lại toàn trang (100%)',icon:'⌖',key:'0',run:()=>Ya()}
  );
  return{title,sub,rebuild:makeSpec,items}
 };
 openCtxMenu(cx,cy,makeSpec())
}
_e('more2',e=>open2DCtxMenu(null,e.currentTarget));
_e('more3',e=>open3DCtxMenu(null,e.currentTarget));
ve.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;spot=null;Fi=null;hoverSnap=null;pairHover=null;hoverMeasure=-1;hoverMeasureDel=false;zr();Qe()});
ve.addEventListener('contextmenu',e=>{
 e.preventDefault();
 if(e.pointerType==='touch')return;
 if(lastRightDragDist>6){lastRightDragDist=0;return}
 if(li==='measure'&&measureAnchor){if(!undoMeas()){measureAnchor=yi=null;zr();Qe()}Ue('Đã hủy mốc A · Chuột phải lần nữa để mở menu tính năng phụ.');return}
 open2DCtxMenu(e)
});

function BS(i,t,e){measureHits=[];Xt.save();Xt.resetTransform();Xt.font="bold 13px Arial";cadOverlay(i,t,e);Cn.forEach((n,idx)=>cadMeasure(Xt,...n.map((p,_)=>p*i+(_%2?e:t)),n,idx));if(yi)cadMeasure(Xt,...yi.map((p,_)=>p*i+(_%2?e:t)),yi,-1);assist(i,t,e);Fi&&li==="measure"&&(Xt.strokeStyle="#00846b",Xt.lineWidth=2,Xt.strokeRect(Fi[0]*i+t-6,Fi[1]*i+e-6,12,12)),Xt.restore()}function Ol(i,t=ve.width/2,e=ve.height/2){if(De==="3"){Zn.zoom*=i,Zn.updateProjectionMatrix(),Os();return}let n=Math.max(.1,Math.min(200,Jn*i)),r=n/Jn;gi=gi*r+(t-ve.width/2)*(1-r),vi=vi*r+(e-ve.height/2)*(1-r),Jn=n,Qe()}_e("plus",()=>Ol(1.25));_e("minus",()=>Ol(.8));ve.onwheel=i=>{i.preventDefault(),Ol(Math.exp(-Math.sign(i.deltaY)*.17),i.offsetX,i.offsetY)};function Ul(i){let[t,e]=Gd();return[(i.offsetX-t)/rn(),(i.offsetY-e)/rn()]}function Dp(){let[[i,t],[e,n]]=[...mi.values()];return[(i+e)/2,(t+n)/2,Math.max(1,Math.hypot(i-e,t-n))]}ve.onpointerdown=i=>{last2DPointer=i.pointerType||"mouse";clearLp2();const isTouch=i.pointerType==="touch",pad=isTouch?10:0;if(i.button===2)lastRightDragDist=0;if(i.button===0&&oeCloseHit&&i.offsetX>=oeCloseHit[0]-pad&&i.offsetX<=oeCloseHit[0]+oeCloseHit[2]+pad&&i.offsetY>=oeCloseHit[1]-pad&&i.offsetY<=oeCloseHit[1]+oeCloseHit[3]+pad){pushClickUndo();Oe=null;oeCloseHit=null;wn=null;sync2DBtns();Qe();return}if(i.button===0&&!measureAnchor&&mi.size===0){const mh=hitMeasureBadge(i.offsetX,i.offsetY,false,pad);if(mh?.del){deleteMeasureAt(mh.idx);wn=null;return}if(mh&&(li==="measure"||li==="pan")&&!pairMode){selMeasure=selMeasure===mh.idx?-1:mh.idx;zr();Qe();if(selMeasure>=0&&it("ruler").hidden)Ue("Đang chọn số đo #"+(mh.idx+1)+": "+describeMeasureSeg(Cn[mh.idx])+" · Bấm × hoặc Delete để xóa");wn=null;return}}if(i.button===2&&li==="measure"&&measureAnchor)return;if((()=>{try{ve.setPointerCapture(i.pointerId)}catch{}})(),mi.set(i.pointerId,[i.offsetX,i.offsetY]),mi.size>1){clearLp2();if(isTouch&&mi.size===2)twoTapState={t0:performance.now(),pts:[...mi.values()],moved:0};else twoTapState=null;Ui=Dp(),wn=yi=spot=null,Oe=null;Qe();return}twoTapState=null;if(isTouch){const synth={clientX:i.clientX,clientY:i.clientY,offsetX:i.offsetX,offsetY:i.offsetY,target:ve};lp2Timer=setTimeout(()=>{lp2Timer=0;if(!wn||mi.size!==1)return;wn=yi=spot=null;navigator.vibrate?.(18);if(li==="measure"&&measureAnchor){if(!undoMeas()){measureAnchor=null;zr();Qe()}Ue("Đã hủy mốc A (nhấn giữ)")}else{Qe();open2DCtxMenu(synth)}},470)}const panOverride=i.button===1||i.button===2;if(li==="measure"&&!panOverride){const sn=smartSnap(i);if(isTouch&&measureAnchor)yi=resolveMeasureSeg(measureAnchor,sn);wn=[i.offsetX,i.offsetY,gi,vi,sn.pt[0],sn.pt[1],sn,false,isTouch];Oe=null;zr();Qe();return}if(isTouch&&pairMode&&De==="dxf"){const p=Ul(i);pairHover=findCadFeature(p[0],p[1],"",56);if(pairHover){const [gx,gy]=Gd(),q=pairHover.pt;spot=[gx+q[0]*rn(),gy+q[1]*rn(),pairHover.name]}Qe()}if(Wa&&!panOverride)preCropSnap=snapClick();wn=[i.offsetX,i.offsetY,gi,vi,...Ul(i),null,panOverride,isTouch],li!=="pan"&&!panOverride&&(Oe=null)};ve.onpointermove=i=>{if(mi.has(i.pointerId)&&mi.set(i.pointerId,[i.offsetX,i.offsetY]),Ui&&mi.size>1){clearLp2();let[d,u,f]=Dp();if(twoTapState){const cur=[...mi.values()];twoTapState.moved=Math.max(twoTapState.moved,Math.hypot(cur[0][0]-twoTapState.pts[0][0],cur[0][1]-twoTapState.pts[0][1]),Math.hypot(cur[1][0]-twoTapState.pts[1][0],cur[1][1]-twoTapState.pts[1][1]))}gi+=d-Ui[0],vi+=u-Ui[1],Ol(f/Ui[2],d,u),Ui=[d,u,f];return}if(!wn){if(i.pointerType==="touch")return;const mh=!measureAnchor?hitMeasureBadge(i.offsetX,i.offsetY):null;const prevH=hoverMeasure,prevD=hoverMeasureDel;hoverMeasure=mh?mh.idx:-1;hoverMeasureDel=!!(mh&&mh.del);const overOeX=!!(oeCloseHit&&i.offsetX>=oeCloseHit[0]&&i.offsetX<=oeCloseHit[0]+oeCloseHit[2]&&i.offsetY>=oeCloseHit[1]&&i.offsetY<=oeCloseHit[1]+oeCloseHit[3]);ve.style.cursor=mh||overOeX?"pointer":li==="pan"&&!pairMode?"grab":"crosshair";if(li==="measure"){const sn=smartSnap(i);if(measureAnchor)yi=resolveMeasureSeg(measureAnchor,sn);zr();Qe()}else if(pairMode&&De==="dxf"){const p=Ul(i);pairHover=findCadFeature(p[0],p[1],"",42);Qe()}else if(prevH!==hoverMeasure||prevD!==hoverMeasureDel)Qe();return}let[t,e,n,r,s,a,downSnap,panOverride,isTouch]=wn,[o,c]=Ul(i);const dragDist=Math.hypot(i.offsetX-t,i.offsetY-e);if(lp2Timer&&dragDist>11)clearLp2();if(panOverride){lastRightDragDist=Math.max(lastRightDragDist,dragDist);gi=n+i.offsetX-t,vi=r+i.offsetY-e;Qe();return}if(li==="measure"){const sn=smartSnap(i);if(isTouch){if(measureAnchor)yi=resolveMeasureSeg(measureAnchor,sn);zr();Qe();return}const anchor=measureAnchor||downSnap;if(measureAnchor||dragDist>5)yi=resolveMeasureSeg(anchor,sn);zr();Qe();return}if(isTouch&&pairMode&&De==="dxf"&&dragDist<14){const p=Ul(i);pairHover=findCadFeature(p[0],p[1],"",56);if(pairHover){const [gx,gy]=Gd(),q=pairHover.pt;spot=[gx+q[0]*rn(),gy+q[1]*rn(),pairHover.name]}Qe();return}if(isTouch&&spot)spot=null;Wa||li==="windowV"?Oe=[Math.min(s,o),Math.min(a,c),Math.abs(s-o),Math.abs(a-c)]:(gi=n+i.offsetX-t,vi=r+i.offsetY-e),Qe()};ve.onpointercancel=()=>{clearLp2();twoTapState=null;mi.clear(),Ui=wn=yi=Fi=spot=Oe=null,zr(),Qe()};ve.onpointerup=i=>{clearLp2();const wasTwoTap=twoTapState&&mi.size<=2&&(performance.now()-twoTapState.t0)<280&&twoTapState.moved<14;if(mi.delete(i.pointerId),mi.size===0&&wasTwoTap){twoTapState=null;if(smartUndo2D()){navigator.vibrate?.(15);Ue("↶ Hoàn tác (chạm 2 ngón)")}return}if(mi.size===0)twoTapState=null;if(mi.size<2&&(Ui=null),!wn)return;let[t,e]=Ul(i),moved=Math.hypot(i.offsetX-wn[0],i.offsetY-wn[1]),downSnap=wn[6],panOverride=wn[7],isTouch=wn[8];if(panOverride){wn=null;return}if(li==="measure"){const sn=smartSnap(i);if(isTouch){spot=null;if(measureAnchor){const sameAnchor=moved<=14&&Math.hypot((sn.pt[0]-measureAnchor.pt[0])*rn(),(sn.pt[1]-measureAnchor.pt[1])*rn())<=14;if(sameAnchor){pushMeasUndo();measureAnchor=yi=null}else{const seg=resolveMeasureSeg(measureAnchor,sn);if(Ls(seg)*rn()>2){pushMeasUndo();Cn.push(seg);selMeasure=-1;navigator.vibrate?.(12)}measureAnchor=yi=null}zr();Qe()}else{pushMeasUndo();measureAnchor=sn;selMeasure=-1;yi=null;navigator.vibrate?.(10);zr();Qe()}wn=null;return}if(measureAnchor){const sameAnchor=moved<=9&&Math.hypot((sn.pt[0]-measureAnchor.pt[0])*rn(),(sn.pt[1]-measureAnchor.pt[1])*rn())<=8;if(sameAnchor){pushMeasUndo();measureAnchor=yi=null}else{const seg=resolveMeasureSeg(measureAnchor,sn);if(Ls(seg)*rn()>2){pushMeasUndo();Cn.push(seg);selMeasure=-1}measureAnchor=yi=null}zr();Qe()}else if(moved>9){const seg=resolveMeasureSeg(downSnap,sn);if(Ls(seg)*rn()>2){pushMeasUndo();Cn.push(seg);selMeasure=-1}yi=null;zr();Qe()}else{pushMeasUndo();measureAnchor=downSnap||sn;selMeasure=-1;yi=null;zr();Qe()}wn=null;return}else if(li==="windowV"){if(Oe&&Math.min(Oe[2],Oe[3])*rn()>4){let[n,r,s,a]=Oe;Jn=Math.min(200,Jn*.92*Math.min(ve.width/s,ve.height/a)/rn()),gi=(nn/2-n-s/2)*rn(),vi=(an/2-r-a/2)*rn()}Oe=null,Gr("pan"),Qe()}else if(Wa){if(preCropSnap&&Oe&&Oe[2]>0&&Oe[3]>0)pushClickUndo(preCropSnap);preCropSnap=null;Gr("pan"),sync2DBtns(),Qe(),Ue("\u0110\xE3 khoanh v\xF9ng. B\u1EA1n c\xF3 th\u1EC3 \u0111\u1ECDc ch\u1EEF, h\u1ECFi AI ho\u1EB7c b\u1EA5m \xD7 \u0111\u1EC3 x\xF3a v\xF9ng.")}else if(moved<(isTouch?14:6)){spot=null;const hadOe=!!Oe;if(De==="dxf"&&pairMode){Oe=null;const feat=findCadFeature(t,e,"",isTouch?56:42),item=featToPairItem(feat);if(item){pushPairItem(item,true);Pn=Ne.indexOf(item.r);highlightDetail(Pn);if(isTouch)navigator.vibrate?.(10)}else clearPairSel();pairHover=null;Qe();wn=null;return}Xt.lineWidth=(isTouch?26:14)/rn();let n=pickIndex(t,e,r=>kl(r)&&(r.e?.hatch&&Xt.isPointInPath(r.path,i.offsetX,i.offsetY,"evenodd")||r.e?.mark&&Math.hypot(t-r.snaps[0][0],e-r.snaps[0][1])*rn()<(isTouch?14:7)||r.path&&Xt.isPointInStroke(r.path,i.offsetX,i.offsetY)||r.rect&&t>=r.rect[0]&&e>=r.rect[1]&&t<=r.rect[0]+r.rect[2]&&e<=r.rect[1]+r.rect[3]));if(De==="dxf"&&Ne[0])lastCadPt={x:t+Ne[0].x0,y:Ne[0].y1-e};if(De==="dxf"&&mapClick?.(t,e)){wn=null;return}if(isTouch&&li==="pan"&&n<0&&Pn<0&&!hadOe){const now=performance.now();if(now-lastEmptyTap[0]<310&&Math.hypot(i.offsetX-lastEmptyTap[1],i.offsetY-lastEmptyTap[2])<36){lastEmptyTap=[0,0,0];if(Jn>1.35)Ya();else Ol(2.2,i.offsetX,i.offsetY);wn=null;return}lastEmptyTap=[now,i.offsetX,i.offsetY]}const nextPn=n>=0&&n===Pn?-1:n;selectWithHistory(nextPn,hadOe);if(De==="dxf"&&nextPn>=0&&Ne[nextPn]?.txt){const panel=it("reader");panel.hidden=false;it("largeText").textContent=Ne[nextPn].txt;panel.style.top=i.offsetY<ve.height/2?"auto":"8px";panel.style.bottom=i.offsetY<ve.height/2?"44px":"auto"}}else if(isTouch&&spot){spot=null;pairHover=null;Qe()}wn=null};ve.ondblclick=()=>{li==="pan"&&Ya()};
let dialogKeyHandler=null;
document.addEventListener("keydown",i=>{
 if(i.target.matches("input,textarea,select,[contenteditable]"))return;
 const openDlg=document.querySelector("dialog[open]");
 if(openDlg){if(dialogKeyHandler?.(i,openDlg))return;return}
 const mod=i.ctrlKey||i.metaKey,k=i.key.toLowerCase();
 if(mod&&k==="z"&&!i.shiftKey){if(De==="3"?undo3D():smartUndo2D())i.preventDefault();return}
 if(mod&&(k==="y"||(k==="z"&&i.shiftKey))){if(De==="3"?redo3D():smartRedo2D())i.preventDefault();return}
 if(mod)return;
 if(i.key==="Delete"||i.key==="Backspace"){if(De==="3"?clear3D():smartClear2D())i.preventDefault();return}
 if(De==="3"){
  if(i.key==="Escape"){if(m3Anchor)undo3D();else if(Ns)Bd(!1);else if(Pn>=0)selectWithHistory(-1)}
  return
 }
 if(i.key==="Escape"){
  if(li==="measure"&&measureAnchor){pushMeasUndo();measureAnchor=yi=null;zr();Qe()}
  else if(selMeasure>=0){selMeasure=-1;zr();Qe()}
  else if(pairMode&&pair.length){clearPairSel()}
  else if(Oe){pushClickUndo();Oe=null;sync2DBtns();Qe()}
  else if(li!=="pan"||pairMode){Gr("pan");Qe()}
  else if(!it("reader").hidden){it("reader").hidden=true}
  else if(Pn>=0){selectWithHistory(-1)}
  return
 }
 if(k==="m")it("measure").click();
 else if(k==="z")it("windowV").click();
 else if(i.key==="0")Ya()
});function parsePdfScaleToken(str){
 const s=String(str||"").trim();
 if(!s||/^(?:N\/?S|NTS|NONE|FREE|-+)$/i.test(s))return null;
 const m=s.match(/^(\d+(?:[.,]\d+)?)\s*[:/]\s*(\d+(?:[.,]\d+)?)$/);
 if(!m)return null;
 const a=parseFloat(m[1].replace(",",".")),b=parseFloat(m[2].replace(",","."));
 return a>0&&b>0?{ratio:b/a,label:m[1].replace(",",".")+":"+m[2].replace(",",".")}:null
}
function detectPdfScale(page,viewport,rawItems){
 const userUnit=page.userUnit||1,paperMmPerPx=(25.4*userUnit)/(72*viewport.scale);
 const wMm=viewport.width*paperMmPerPx,hMm=viewport.height*paperMmPerPx,longMm=Math.max(wMm,hMm),shortMm=Math.min(wMm,hMm);
 const labels=rawItems.filter(s=>s.str?.trim()).map(s=>{
  const [x,y]=viewport.convertToViewportPoint(...s.transform.slice(4));
  const h=Math.max(5,(Math.hypot(s.transform[2]||0,s.transform[3]||0)||s.height||8)*viewport.scale);
  return{t:s.str.trim(),x,y,h,w:(s.width||0)*viewport.scale}
 });
 const rightOf=(o,maxDx=18)=>labels.filter(v=>v!==o&&Math.abs(v.y-o.y)<Math.max(o.h,v.h)*0.85&&v.x>o.x+o.h*0.15&&v.x<o.x+Math.max(o.w,o.h)*maxDx).sort((a,b)=>a.x-b.x);
 let paperSize="",sheetScale=null,sheetNS=false;
 for(const o of labels){
  if(!paperSize){
   const pm=o.t.match(/\bA([0-4])\s*\(\s*\d+\s*[xX×]\s*\d+\s*\)/i);
   if(pm)paperSize="A"+pm[1];
   else if(/^(?:SIZE|KHỔ\s*GIẤY)\.?$/i.test(o.t)){
    const sv=rightOf(o,14).find(v=>/^A[0-4]$/i.test(v.t));
    if(sv)paperSize=sv.t.toUpperCase()
   }else{
    const inl=o.t.match(/^(?:SIZE|KHỔ\s*GIẤY)\s*[:=]?\s*(A[0-4])$/i);
    if(inl)paperSize=inl[1].toUpperCase()
   }
  }
  if(!sheetScale&&!sheetNS){
   if(/^(?:SCALE|T[ỈỶ]\s*L[ỆẸ])\.?$/i.test(o.t)){
    const cand=rightOf(o,15)[0]?.t||"";
    if(/^(?:N\/?S|NTS|FREE|NONE)$/i.test(cand))sheetNS=true;
    else sheetScale=parsePdfScaleToken(cand)
   }else if(!/(?:DETAIL|SECTION|VIEW|TRÍCH|MẶT\s*CẮT)/i.test(o.t)){
    const sm=o.t.match(/(?:^|\b)(?:SCALE|T[ỈỶ]\s*L[ỆẸ])\s*[:=]?\s*(\d+(?:[.,]\d+)?\s*[:/]\s*\d+(?:[.,]\d+)?|N\/?S|NTS)(?:\b|$)/i);
    if(sm){
     if(/^(?:N\/?S|NTS)$/i.test(sm[1].trim()))sheetNS=true;
     else sheetScale=parsePdfScaleToken(sm[1])
    }
   }
  }
 }
 if(!paperSize){
  for(const [nm,L,S] of [["A0",1189,841],["A1",841,594],["A2",594,420],["A3",420,297],["A4",297,210]]){
   if(Math.abs(longMm-L)<=6&&Math.abs(shortMm-S)<=6){paperSize=nm;break}
  }
 }
 if(sheetScale){
  const expLong={A0:1189,A1:841,A2:594,A3:420,A4:297}[paperSize]||0;
  let paperAdj=1;
  if(expLong>0&&longMm>30){
   const rawAdj=expLong/longMm;
   for(const c of [0.25,0.5,Math.SQRT1_2,1,Math.SQRT2,2,2*Math.SQRT2,4])if(Math.abs(rawAdj-c)/c<=0.045){paperAdj=c;break}
  }
  const base=paperMmPerPx*paperAdj*sheetScale.ratio;
  return{base,unit:"mm",auto:true,exact:true,sheetScale:sheetScale.label,paperSize,paperAdj,summary:"Tự động chuẩn thực tế mm (PDF tỉ lệ "+sheetScale.label+(paperSize?" · khổ "+paperSize:"")+(Math.abs(paperAdj-1)>0.03?" · bù thu khổ in ×"+ +paperAdj.toFixed(2):"")+") — không cần đặt tỉ lệ."}
 }
 return{base:paperMmPerPx,unit:"mm giấy",auto:true,exact:false,sheetScale:sheetNS?"NS":"",paperSize,summary:"Đang đo mm thực của trang giấy PDF ("+Math.round(longMm)+"×"+Math.round(shortMm)+" mm)"+(sheetNS?" · Bản vẽ ghi SCALE NS.":" · Nếu hình vẽ trên PDF có thu phóng mà không ghi chữ SCALE, bấm Đặt tỷ lệ 1 lần.")}
}
function readImageDpi(bytes){
 if(!(bytes?.length>32))return null;
 const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(dv.getUint32(0)===0x89504e47&&dv.getUint32(4)===0x0d0a1a0a){
  let off=8;
  while(off+12<=bytes.length){
   const len=dv.getUint32(off),type=dv.getUint32(off+4);
   if(type===0x70485973&&len===9&&off+17<=bytes.length){
    const ppuX=dv.getUint32(off+8),unit=bytes[off+16];
    if(unit===1&&ppuX>0){
     const dpi=ppuX*0.0254;
     if(dpi>=140&&dpi<=2400)return{base:1000/ppuX,dpi:Math.round(dpi),unit:"mm giấy",auto:true,exact:false,summary:"Ảnh scan có mật độ vật lý "+Math.round(dpi)+" DPI (đang đo mm trên tờ scan)."}
    }
    break
   }
   if(type===0x49444154||type===0x49454e44)break;
   off+=12+len
  }
 }
 if(bytes[0]===0xff&&bytes[1]===0xd8){
  let off=2;
  while(off+4<bytes.length&&bytes[off]===0xff){
   const marker=bytes[off+1];
   if(marker===0xda||marker===0xd9)break;
   const segLen=dv.getUint16(off+2);
   if(marker===0xe0&&segLen>=16&&off+16<=bytes.length&&bytes[off+4]===0x4a&&bytes[off+5]===0x46&&bytes[off+6]===0x49&&bytes[off+7]===0x46){
    const units=bytes[off+11],xd=dv.getUint16(off+12);
    const dpi=units===1?xd:units===2?xd*2.54:0;
    if(dpi>=140&&dpi<=2400)return{base:25.4/dpi,dpi:Math.round(dpi),unit:"mm giấy",auto:true,exact:false,summary:"Ảnh scan có mật độ vật lý "+Math.round(dpi)+" DPI (đang đo mm trên tờ scan)."}
   }
   off+=2+segLen
  }
 }
 return null
}
async function zd(i){let t=await Cl.getPage(i),e=t.getViewport({scale:Math.min(3,3500/Math.max(...t.view.slice(2)))}),n=document.createElement("canvas");n.width=e.width,n.height=e.height,await t.render({canvasContext:n.getContext("2d"),viewport:e}).promise;const rawItems=(await t.getTextContent()).items;pdfScaleModel=detectPdfScale(t,e,rawItems);imgScaleModel=null;let r=rawItems.filter(s=>s.str?.trim()).map(s=>{let[a,o]=e.convertToViewportPoint(...s.transform.slice(4)),c=Math.max(5,s.height*e.scale);return{n:s.str,d:Vd(s.str),rect:[a,o-c,s.width*e.scale,c*1.2]}});Ua=n,nn=n.width,an=n.height,Ga=i,it("pg").textContent=i+" / "+Cl.numPages,Va("pdf",r,sr),Ue("PDF \u2022 "+(pdfScaleModel.exact?pdfScaleModel.summary:"Đã tự quy đổi sang mm khổ giấy PDF.")+" Ch\u1ECDn ch\u1EEF \u0111\u1EC3 tra k\xFD hi\u1EC7u.")}_e("prev",()=>Ga>1&&zd(Ga-1));_e("next",()=>Ga<Cl.numPages&&zd(Ga+1));let workerBlobUrl='',workerJob=0;
const IS_MOBILE_ENV=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||'')||(navigator.deviceMemory&&navigator.deviceMemory<=4);
const cadPool=[],pendingCad=new Map(),POOL_MAX=Math.min(IS_MOBILE_ENV?2:4,Math.max(2,Math.floor((navigator.hardwareConcurrency||4)*.75)));
function getWorkerUrl(){
 if(window.__MECHLENS_WORKER_URL__)return window.__MECHLENS_WORKER_URL__;
 if(!workerBlobUrl)workerBlobUrl=URL.createObjectURL(new Blob([it('workerSource').textContent.replaceAll('import.meta.url','self.location.href')],{type:'text/javascript'}));
 return workerBlobUrl
}
function stopCad(reason){
 for(const w of cadPool)w.worker.terminate();
 cadPool.length=0;
 for(const job of pendingCad.values())job.reject(Error(reason));
 pendingCad.clear()
}
function trimCadPool(){
 for(let i=cadPool.length-1;i>=1;i--)if(!cadPool[i].busy){cadPool[i].worker.terminate();cadPool.splice(i,1)}
}
function spawnCadWorker(){
 const entry={worker:new Worker(getWorkerUrl(),{name:'MechLens CAD #'+(cadPool.length+1)}),busy:0,jobs:new Set()};
 const failWorker=msg=>{
  const idx=cadPool.indexOf(entry);if(idx>=0)cadPool.splice(idx,1);
  try{entry.worker.terminate()}catch{}
  for(const id of entry.jobs){const job=pendingCad.get(id);if(job){pendingCad.delete(id);job.reject(Error(msg))}}
  entry.jobs.clear();entry.busy=0
 };
 entry.worker.onerror=e=>failWorker(e.message||'Không khởi động được Web Worker.');
 entry.worker.onmessageerror=()=>failWorker('Không đọc được dữ liệu hình học.');
 entry.worker.onmessage=({data:{id,phase,error,result,chunk}})=>{
  const job=pendingCad.get(id);if(!job)return;
  if(chunk){for(const e of chunk)job.items.push(e);return}
  if(phase){if(!job.bomOnly)Ue(phase+'…');return}
  if(result&&!job.bomOnly)result.out=job.items;
  pendingCad.delete(id);entry.jobs.delete(id);entry.busy=Math.max(0,entry.busy-1);
  if(error)job.reject(Error(error));else job.resolve(result)
 };
 cadPool.push(entry);
 return entry
}
function processCad(file,isDwg,bomOnly=false){
 const cap=bomOnly?POOL_MAX:Math.max(1,cadPool.length);
 let entry=cadPool.find(w=>!w.busy);
 if(!entry)entry=cadPool.length<cap?spawnCadWorker():cadPool.reduce((a,b)=>a.busy<=b.busy?a:b);
 return new Promise((resolve,reject)=>{
  const id=++workerJob;
  entry.busy++;entry.jobs.add(id);
  pendingCad.set(id,{resolve,reject,bomOnly,items:[]});
  try{entry.worker.postMessage({file,isDwg,bomOnly,id})}
  catch(e){entry.busy=Math.max(0,entry.busy-1);entry.jobs.delete(id);pendingCad.delete(id);reject(e)}
 })
}
const cancelCad=document.createElement('button');
cancelCad.id='cancelCad';cancelCad.textContent='Hủy đọc';cancelCad.hidden=true;
it('status').before(cancelCad);
cancelCad.onclick=()=>stopCad('Đã hủy đọc bản vẽ.');
async function loadModel(file,isDwg){
 cancelCad.hidden=false;
 try{return await processCad(file,isDwg)}
 finally{cancelCad.hidden=true}
}
const yieldCad=()=>globalThis.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0));



const drawingCache=new Map();
function forgetDrawing(file){drawingCache.delete(file)}
async function importCadFile(file,isDwg){
 const cached=drawingCache.get(file);
 if(cached){
  drawingCache.delete(file);drawingCache.set(file,cached);
  vn=cached.drawing;nn=vn.dx;an=vn.dy;Tl=cached.unit;
  Va("dxf",vn.data,vn.title);Ue(cached.status+" · Mở từ bộ nhớ phiên");return
 }
 const model=await loadModel(file,isDwg);
 Ue('Đang dựng '+model.out.length+' đối tượng…');
 await Pp(model,model.format);
 const weight=vn.data.reduce((n,r)=>n+1+Math.floor((r.e.vertices?.length||0)/10),0);
 if(weight<=50000&&file.size<=16000000){
  drawingCache.set(file,{drawing:vn,weight,unit:Tl,status:it("status").textContent});
  let total=0;for(const x of drawingCache.values())total+=x.weight;
  while(total>80000||drawingCache.size>3){
   const first=drawingCache.keys().next().value;
   total-=drawingCache.get(first).weight;forgetDrawing(first)
  }
 }
}

let mapClick,mapPaint,rememberKit,goToBomPart,zoomBomPart;async function Pp(model,format){let processed=0,e=[],n=[],r=[];const sm=model.scaleModel,smZoneAt=(cx,cy)=>{if(!sm)return{factor:({1:25.4,2:304.8,4:1,5:10,6:1000,7:1e6,14:100})[model.unit]||1,label:""};let best=null,bestA=Infinity;for(const z of sm.zones||[]){if(!z.iso&&cx>=z.l&&cx<=z.r&&cy>=z.b&&cy<=z.t){const area=(z.r-z.l)*(z.t-z.b);if(area<bestA){bestA=area;best=z}}}return best?{factor:best.factor,label:best.label||("×"+ +best.factor.toFixed(3))}:{factor:sm.base||1,label:""}};Tl="mm";let{out:s,bom:a,stats:o,meta}=model;
const off=new Set();
for(const l of meta.values())if(l.frozen||l.visible===false)off.add(String(l.name));
for(let y of s){
 if(++processed%4000===0)await yieldCad();
 if(y.center&&(!Number.isFinite(y.center.x)||!Number.isFinite(y.center.y)))continue;
 if((y.type==="CIRCLE"||y.type==="ARC")&&(!y.center||!Number.isFinite(y.radius)||y.radius<=0))continue;
 if(y.vertices?.some(v=>!Number.isFinite(v.x)||!Number.isFinite(v.y)))continue;
 if(y.type==="LINE"&&!(y.vertices?.length>=2))continue;
 if(y.type=="MTEXT"&&(y.multi=true,y.type="TEXT",y.textHeight=y.height,y.text=(y.text||"").replace(/\\P/g,"\n").replace(/\\[a-zA-Z][^;]*;/g,"").replace(/[{}]/g,"").replace(/%%d/gi,"\xB0").replace(/%%c/gi,"\xD8")),y.type=="SPLINE"&&y.controlPoints?.length&&(y.type="POLYLINE",y.vertices=y.controlPoints),y.type=="ELLIPSE"){let{x:A,y:S}=y.majorAxisEndPoint,B=y.endAngle-y.startAngle;B<=0&&(B+=Math.PI*2),y.vertices=Array.from({length:65},(L,I)=>{let F=y.startAngle+B*I/64;return{x:y.center.x+A*Math.cos(F)-S*y.axisRatio*Math.sin(F),y:y.center.y+S*Math.cos(F)+A*y.axisRatio*Math.sin(F)}}),y.type="POLYLINE",delete y.center}let x=y.type,m=y.center,g=y.textHeight||3,C=y.startPoint||y.position;if(["CIRCLE","ARC"].includes(x))n.push(m.x-y.radius,m.x+y.radius),r.push(m.y-y.radius,m.y+y.radius);else if(["LINE","POLYLINE","LWPOLYLINE"].includes(x)&&y.vertices.length&&!y.vertices.some(A=>A.bulge))for(let A of y.vertices)n.push(A.x),r.push(A.y);else if(x=="TEXT"&&C)y.layout=layoutCadText(y),n.push(y.layout.l,y.layout.r),r.push(y.layout.b,y.layout.t);else continue;e.push(y)}if(!e.length)throw Error("DXF kh\xF4ng c\xF3 \u0111\u1ED1i t\u01B0\u1EE3ng h\u1ED7 tr\u1EE3. H\xE3y xu\u1EA5t DXF ASCII v\u1EDBi \u0111\u01B0\u1EDDng c\u01A1 b\u1EA3n.");let c=n.reduce((y,x)=>Math.min(y,x)),d=r.reduce((y,x)=>Math.max(y,x)),u=n.reduce((y,x)=>Math.max(y,x))-c,f=d-r.reduce((y,x)=>Math.min(y,x)),p=Math.max(u,f,1)*.05;let _=[];for(const y of e){if(_.length%1000===0)await yieldCad();let x=new Path2D,m=y.type,g=y.center,C=y.startPoint||y.position,A={path:x,e:y,x0:c-p,y1:d+p,n:y.hatch?"HATCH · "+(y.pattern||"SOLID"):y.spline?"SPLINE · Bậc "+(y.degreeOfSplineCurve??"?")+(y.approx?" (gần đúng)":""):y.mark?"Điểm":y.ink?"Mảng đặc":{LINE:"\u0110o\u1EA1n th\u1EB3ng",ARC:"Cung tr\xF2n",CIRCLE:"\u0110\u01B0\u1EDDng tr\xF2n",TEXT:y.text}[m]||"\u0110\u01B0\u1EDDng g\u1EA5p kh\xFAc",d:(y.kind=="DIMENSION"?"K\xEDch th\u01B0\u1EDBc \u2022 ":"")+"L\u1EDBp "+y.layer};if(y.hatch){
 for(const loop of y.loops){
  loop.forEach((q,j)=>x[j?"lineTo":"moveTo"](q.x-c+p,d-q.y+p));x.closePath()
 }
 A.stripes=new Path2D();
 for(const [v,w] of y.lines){A.stripes.moveTo(v.x-c+p,d-v.y+p);A.stripes.lineTo(w.x-c+p,d-w.y+p)}
 A.d+=" · "+y.loops.length+" vòng biên"+(y.limited?" · Giới hạn nét gạch":"")
}else if(g){const zf=smZoneAt(g.x,g.y),dMm=fmtScaled(2*y.radius,zf.factor),zNote=zf.label?" (trích "+zf.label+")":"";x.arc(g.x-c+p,d-g.y+p,y.radius,m=="ARC"?-y.endAngle:0,m=="ARC"?-y.startAngle:Math.PI*2),A.d+=" \u2022 \xD8"+dMm+" mm"+zNote+`
\u0110\u01B0\u1EDDng tr\xF2n c\xF3 th\u1EC3 l\xE0 l\u1ED7 ho\u1EB7c m\u1EB7t \u0111\u1EA7u tr\u1EE5c. C\u1EA7n \u0111\u1ED1i chi\u1EBFu h\xECnh chi\u1EBFu kh\xE1c.`}else if(m=="TEXT")Object.assign(A,{txt:y.text,x:y.layout.p.x-c+p,y:d-y.layout.p.y+p,size:y.layout.h}),A.rect=[y.layout.l-c+p,d-y.layout.t+p,y.layout.r-y.layout.l,y.layout.t-y.layout.b],A.d+=`
`+Vd(A.txt);else if(y.vertices.forEach((S,B)=>x[B?"lineTo":"moveTo"](S.x-c+p,d-S.y+p)),y.shape&&x.closePath(),m=="LINE"){let[S,B]=y.vertices,zf=smZoneAt((S.x+B.x)/2,(S.y+B.y)/2);A.d+=" \u2022 D\xE0i "+fmtScaled(Math.hypot(S.x-B.x,S.y-B.y),zf.factor)+" mm"+(zf.label?" (trích "+zf.label+")":"")}else if(y.vertices?.length>=2){let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0;for(const q of y.vertices){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}const zf=smZoneAt((x0+x1)/2,(y0+y1)/2),w=x1-x0,h=y1-y0;A.d+=" \u2022 "+(w>1e-6&&h>1e-6?"Khổ "+fmtScaled(w,zf.factor)+" \xD7 "+fmtScaled(h,zf.factor):"D\xE0i "+fmtScaled(Math.hypot(w,h),zf.factor))+" mm"+(zf.label?" (trích "+zf.label+")":"")}prepareSnap(A);_.push(A)}_.sort((y,x)=>(+!!x.txt-+!!y.txt)||(+!!y.e.hatch-+!!x.e.hatch));await prepareGrid(_,u+2*p,f+2*p);nn=u+2*p;an=f+2*p;vn={data:_,kit:model.kit,scaleModel:sm,rawUnit:model.unit,x0:c-p,y1:d+p,off,dx:nn,dy:an,title:sr,bom:a,path:Nd,archive:Nd?ki:null},Va("dxf",_,sr);const scNote=describeAutoScale().text;Ue(format+" · "+scNote+" · "+e.length+" ph\u1EA7n t\u1EED v\u1EBD \u2022 \u0110\xE3 m\u1EDF "+o.blocks+" kh\u1ED1i v\xE0 "+o.dims+" kh\u1ED1i k\xEDch th\u01B0\u1EDBc \u2022 Thi\u1EBFu "+o.missing+" tham chiếu · "+o.hatch+" HATCH · "+o.spline+" SPLINE"+(o.approx?" · "+o.approx+" hình giản lược":"")+(o.skipped?" · Bỏ qua "+o.skipped+" vùng hoặc đường lỗi":""))}function GS(i){let t=it("parts");if(t.replaceChildren(),!!i?.length){t.textContent="B\u1EA3ng k\xEA theo DWG \xB7 Ch\u1ECDn m\xE3 \u0111\u1EC3 tra trong ZIP";for(let{code:e,qty:n}of i){let r=document.createElement("button");r.textContent=e+" \xD7 "+n,r.onclick=()=>{if(!ki.length){it("find").value=e,it("find").dispatchEvent(new Event("input"));return}it("search").value=e,Fl(),Ue("T\xECm \u0111\u01B0\u1EE3c "+it("files").length+" t\u1EC7p theo m\xE3 "+e)},t.append(r)}}}_e("back",()=>{nn=vn.dx,an=vn.dy,Va("dxf",vn.data,vn.title),Ue("\u0110\xE3 tr\u1EDF v\u1EC1 b\u1EA3n v\u1EBD g\u1ED1c.")});_e("lift",()=>{let i=Ne[Pn]?.e;if(!i||!(i.type=="CIRCLE"||i.shape&&i.vertices?.length>=3))return Ue("Ch\u1ECDn m\u1ED9t \u0111\u01B0\u1EDDng tr\xF2n ho\u1EB7c polyline k\xEDn tr\u01B0\u1EDBc.");let t=Number(prompt("Chi\u1EC1u d\xE0y gi\u1EA3 \u0111\u1ECBnh (mm). M\u1ED7i \u0111\u01A1n v\u1ECB b\u1EA3n v\u1EBD \u0111\u01B0\u1EE3c coi l\xE0 1 mm."));if(!(t>0&&Number.isFinite(t)))return;let e=new wr;i.type=="CIRCLE"?e.absarc(0,0,i.radius,0,Math.PI*2):i.vertices.forEach((r,s)=>e[s?"lineTo":"moveTo"](r.x,r.y));let n=0;if(i.type==="CIRCLE"){let r=Ne.filter(layerVisible).map(s=>s.e).filter(s=>s?.type==="CIRCLE"&&s.radius<i.radius&&Math.hypot(s.center.x-i.center.x,s.center.y-i.center.y)<1e-5);if(r.length===1&&confirm("C\xF3 m\u1ED9t v\xF2ng \u0111\u1ED3ng t\xE2m \xD8"+r[0].radius*2+". Gi\u1EA3 \u0111\u1ECBnh \u0111\xE2y l\xE0 l\u1ED7 xuy\xEAn?")){n=r[0].radius;let s=new ir;s.absarc(0,0,n,0,Math.PI*2,!0),e.holes.push(s)}}Nl([{g:new As(e,{depth:t,bevelEnabled:!1,curveSegments:48}),n:"Kh\u1ED1i gi\u1EA3 \u0111\u1ECBnh",d:"\u0110\xF9n bi\xEAn d\u1EA1ng \u0111\xE3 ch\u1ECDn "+t+" mm"+(n?" \u2022 L\u1ED7 xuy\xEAn gi\u1EA3 \u0111\u1ECBnh \xD8"+2*n:" \u2022 Ch\u01B0a x\xE9t l\u1ED7.")}],"D\u1EF1ng th\u1EED \u2022 "+vn.title),Ue("Minh h\u1ECDa gi\u1EA3 \u0111\u1ECBnh t\u1EEB m\u1ED9t bi\xEAn d\u1EA1ng, kh\xF4ng d\xF9ng \u0111\u1EC3 gia c\xF4ng.")});it("file").onchange=async i=>{let t=i.target.files[0];t&&(i.target.value="",Yd(t))};var ki=[],Nd="";function Fl(){let i=it("search").value.toLowerCase(),t=it("files");t.replaceChildren(),ki.forEach(([e],n)=>{e.toLowerCase().includes(i)&&t.add(new Option(e.split("/").pop()+" \u2022 "+e.slice(0,e.lastIndexOf("/")),n))}),it("total").textContent=t.length+" / "+ki.length}it("search").oninput=Fl;_e("open",()=>{let i=ki[it("files").value];i&&Yd(new File([i[1]],i[0].split("/").pop()),i[0])});function fixZipName(s){
 if(!/[\x80-\xff]/.test(s)||/[\u0100-\uffff]/.test(s))return s;
 const b=Uint8Array.from(s,c=>c.charCodeAt(0));
 for(const enc of ['utf-8','euc-kr','windows-1258','shift_jis','gbk']){
  try{const out=new TextDecoder(enc,{fatal:true}).decode(b);if(!out.includes('\ufffd'))return out}catch{}
 }
 return s
}
let Yd;async function readDrawing(i,t=""){Nd=t,sr=i.name;let e=sr.split(".").pop().toLowerCase();Ue("\u0110ang \u0111\u1ECDc "+sr+" \u2026");try{if(e=="zip"){let s=function(a,o,c){let d=hp(a,{filter:u=>{const nm=fixZipName(u.name);if(!/\.(dwg|dxf|pdf|step|stp|zip|png|jpg)$/i.test(nm))return!1;if(n+=u.originalSize,n>9e8)throw Error("ZIP v\u01B0\u1EE3t 900 MB sau gi\u1EA3i n\xE9n");return!0}});for(let[rawName,f]of Object.entries(d)){let u=fixZipName(rawName);/\.zip$/i.test(u)?c<3&&s(f,o+u+" / ",c+1):r.push([o+u,f])}},n=0,r=[];s(new Uint8Array(await i.arrayBuffer()),"",0),ki=r,it("archive").hidden=!1,Fl(),Ue("Ch\u1ECDn m\xE3 b\u1EA3n v\u1EBD r\u1ED3i b\u1EA5m \u0110\u1ECDc t\u1EC7p. C\xE1c phi\xEAn b\u1EA3n c\xF9ng t\xEAn \u0111\u01B0\u1EE3c gi\u1EEF ri\xEAng.");return}if(e=="dwg"||e=="dxf"){pdfScaleModel=imgScaleModel=null;await importCadFile(i,e=="dwg")}else if(e=="pdf")Cl=await pdfjsLib.getDocument({data:await i.arrayBuffer(),isEvalSupported:!1}).promise,await zd(1);else if(["step","stp","iges","igs","brep"].includes(e)){pdfScaleModel=imgScaleModel=null;Cp??=await occtimportjs({wasmBinary:await loadOcctWasmBinary()});let n=Cp[e=="brep"?"ReadBrepFile":e.startsWith("i")?"ReadIgesFile":"ReadStepFile"](new Uint8Array(await i.arrayBuffer()),null);if(!n.success)throw Error("CAD kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c");vn=null,Nl(n.meshes.map((r,s)=>{let a=new An;return a.setAttribute("position",new qe(r.attributes.position.array,3)),a.setIndex(Array.from(r.index.array)),a.computeVertexNormals(),{n:r.name||"Kh\u1ED1i "+(s+1),g:a,d:"L\u01B0\u1EDBi CAD \u2022 "+(r.brep_faces?.length||0)+" v\xF9ng m\u1EB7t. Ki\u1EC3m tra l\u1EA1i t\xEAn v\xE0 \u0111\u01A1n v\u1ECB.",color:r.color&&new pe(...r.color)}}),sr),Ue("C\xE1c l\u01B0\u1EDBi \u0111\u01B0\u1EE3c t\xE1ch theo t\xE2m, c\xF3 th\u1EC3 kh\xE1c s\u1ED1 chi ti\u1EBFt th\u1EF1c. K\xEDch th\u01B0\u1EDBc x\u1EA5p x\u1EC9 theo l\u01B0\u1EDBi.")}else{const rawImg=new Uint8Array(await i.arrayBuffer());pdfScaleModel=null;imgScaleModel=readImageDpi(rawImg);Ua=await createImageBitmap(new Blob([rawImg])),nn=Ua.width,an=Ua.height,Va("img",[],sr),Ue("\u1EA2nh \u2022 "+(imgScaleModel?imgScaleModel.summary:"Khoanh vùng chữ hoặc chi tiết cần hỏi."))}}catch(n){Ue("L\u1ED7i \u2022 "+n.message);return false}}function Vd(i){let t=i.toUpperCase(),e=[];t.includes("\xB0")&&e.push("K\xFD hi\u1EC7u \xB0 ch\u1EC9 g\xF3c t\xEDnh b\u1EB1ng \u0111\u1ED9. 90\xB0 l\xE0 g\xF3c vu\xF4ng.");for(let[n,r]of[[/[Ø⌀Φ]\s*([\d.,]+)/,"\u0110\u01B0\u1EDDng k\xEDnh $1. \u0110o ngang qua t\xE2m, t\u1EEB m\xE9p n\xE0y \u0111\u1EBFn m\xE9p \u0111\u1ED1i di\u1EC7n."],[/\bR\s*([\d.,]+)/,"B\xE1n k\xEDnh $1. \u0110o t\u1EEB t\xE2m \u0111\u1EBFn m\xE9p cung."],[/\bM\s*(\d+)/,"Ren h\u1EC7 m\xE9t c\xF3 \u0111\u01B0\u1EDDng k\xEDnh danh ngh\u0129a $1 mm. Ki\u1EC3m tra b\u01B0\u1EDBc ren v\xE0 chi\u1EC1u s\xE2u."],[/H7/,"H7 th\u01B0\u1EDDng ch\u1EC9 mi\u1EC1n dung sai l\u1ED7 khi vi\u1EBFt hoa H. Ch\u1EEF h th\u01B0\u1EDDng \xE1p d\u1EE5ng cho tr\u1EE5c. C\u1EA7n k\xEDch th\u01B0\u1EDBc danh ngh\u0129a \u0111\u1EC3 tra gi\u1EDBi h\u1EA1n."],[/NÉT (KHUẤT|ĐỨT)/,"N\xE9t \u0111\u1EE9t m\u1EA3nh th\u01B0\u1EDDng m\xF4 t\u1EA3 c\u1EA1nh b\u1ECB che. \u0110\u1ED5i h\u01B0\u1EDBng nh\xECn \u0111\u1EC3 t\xECm m\u1EB7t t\u01B0\u01A1ng \u1EE9ng."],[/A[-–]A|MẶT CẮT/,"T\xECm hai m\u0169i t\xEAn c\xF9ng ch\u1EEF tr\xEAn h\xECnh g\u1ED1c. Nh\xECn theo m\u0169i t\xEAn sau khi t\u01B0\u1EDFng t\u01B0\u1EE3ng b\u1ECF ph\u1EA7n ph\xEDa tr\u01B0\u1EDBc m\u1EB7t ph\u1EB3ng c\u1EAFt."],[/DUNG SAI|±/,"Dung sai l\xE0 ch\xEAnh l\u1EC7ch gi\u1EEFa k\xEDch th\u01B0\u1EDBc gi\u1EDBi h\u1EA1n l\u1EDBn nh\u1EA5t v\xE0 nh\u1ECF nh\u1EA5t. V\u1EDBi \xB1a, kho\u1EA3ng cho ph\xE9p r\u1ED9ng 2a."],[/REN/,"Ren l\xE0 \u0111\u01B0\u1EDDng xo\u1EAFn tr\xEAn tr\u1EE5c ho\u1EB7c trong l\u1ED7 \u0111\u1EC3 gh\xE9p hai b\u1ED9 ph\u1EADn."]]){let s=t.match(n);s&&e.push(r.replace("$1",s[1]))}return e.join(`
`)||"Ch\u01B0a c\xF3 trong t\u1EEB \u0111i\u1EC3n. H\xE3y th\u1EED \xD820, M8, R5, H7, n\xE9t khu\u1EA5t, A-A ho\u1EB7c h\u1ECFi AI."}_e("local",()=>it("answer").textContent=Vd(it("q").value||Ne[Pn]?.n||""));_e("tour",()=>{if(!Ne.length)return Ue("H\xE3y m\u1EDF m\u1EABu l\u1EAFp \u0111\u1EC3 h\u1ECDc t\u1EEBng chi ti\u1EBFt.");let next=Ne.findIndex((v,j)=>j>Pn&&layerVisible(v));if(next<0)next=Ne.findIndex(layerVisible);if(next<0)return Ue("Hãy bật một lớp trước.");selectWithHistory(next),it("answer").textContent=De=="3"?`1. Ch\u1ECDn T\xE1ch ri\xEAng.
2. So s\xE1nh h\xECnh \u0111\u1EE9ng v\xE0 h\xECnh b\u1EB1ng.
3. T\u1EAFt T\xE1ch ri\xEAng, k\xE9o Th\xE1o r\u1EDDi \u0111\u1EC3 xem v\u1ECB tr\xED l\u1EAFp.`:"\u0110\u1ED1i chi\u1EBFu m\u1EE5c \u0111ang ch\u1ECDn v\u1EDBi c\xE1c n\xE9t v\xE0 k\xFD hi\u1EC7u b\xEAn c\u1EA1nh."});window.mlExportBlob=function(name,blob,type){const b=blob instanceof Blob?blob:new Blob([blob],{type:type||"application/octet-stream"});if(window.__mechLensExport&&window.__mechLensExport(name,b,b.type))return;const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)};_e("csv",()=>{window.mlExportBlob("MechLens.csv",new Blob([`\uFEFFSTT,T\xEAn,M\xF4 t\u1EA3
`+Ne.map((t,e)=>[e+1,t.n,t.d].map(n=>'"'+String(n).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(",")).join(`
`)],{type:"text/csv;charset=utf-8"}),"text/csv")});async function Np(i){try{if(location.protocol=="file:")throw Error("M\u1EDF b\u1EB1ng server.py trong g\xF3i ZIP \u0111\u1EC3 d\xF9ng OCR v\xE0 AI.");let t=De=="3"?gn.domElement:ve,e=[0,0,t.width,t.height];if(De!="3"&&Oe){let[o,c]=Gd(),d=rn();e=[o+Oe[0]*d,c+Oe[1]*d,Oe[2]*d,Oe[3]*d]}let n=document.createElement("canvas"),r=Math.min(2,1500/Math.max(...e.slice(2)));n.width=e[2]*r,n.height=e[3]*r;let s=n.getContext("2d");if(s.fillStyle="white",s.fillRect(0,0,n.width,n.height),s.drawImage(t,...e,0,0,n.width,n.height),i&&!confirm("G\u1EEDi "+(De!="3"&&Oe?"v\xF9ng \u0111\xE3 khoanh":"to\xE0n b\u1ED9 khung nh\xECn hi\u1EC7n t\u1EA1i")+" v\xE0 c\xE2u h\u1ECFi t\u1EDBi OpenAI? C\xF3 th\u1EC3 ph\xE1t sinh ph\xED."))return;it("answer").textContent="\u0110ang x\u1EED l\xFD\u2026";let a=await fetch(i?"/ask":"/ocr",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({image:n.toDataURL("image/png"),q:it("q").value||"Gi\u1EA3i th\xEDch ph\u1EA7n \u0111\u01B0\u1EE3c ch\u1ECDn cho ng\u01B0\u1EDDi m\u1EDBi h\u1ECDc."})});it("answer").textContent=await a.text()}catch(t){it("answer").textContent=t.message}}_e("ask",()=>Np(!0));_e("ocr",()=>Np(!1));var lr=null,Ds=-1,Od=["#005a9c","#008469","#aa4930","#723eb2","#a62166","#417225","#9d5900"];function kl(i){return layerVisible(i)&&!(hideHatch&&i.e?.hatch)&&!(Rs.has(2)&&i.e?.inBlock)&&!Rs.has(i.cat)&&(!lr||lr.has(i))}function Bl(){let i=it("tiles");if(i.replaceChildren(),lr=null,Ds=-1,!Ge.length)return;let t=document.createElement("button");t.textContent="To\xE0n trang",t.onclick=()=>{Rl(),Ya()},i.append(t),Ge.forEach((e,n)=>{let r=document.createElement("button"),s=document.createElement("canvas");s.width=124,s.height=68;let a=s.getContext("2d"),o=Math.min(114/e.w,58/e.h);a.translate(62,34),a.scale(o,o),a.translate(-e.l-e.w/2,-e.t-e.h/2),a.strokeStyle=Od[n%7],a.lineWidth=1.6/o;for(let c of e.list)a.stroke(c.path);r.style.borderBottom="3px solid "+Od[n%7],r.append(s,"V\xF9ng "+(n+1)),r.title=e.list.length+" n\xE9t \u2022 Ch\u1ECDn \u0111\u1EC3 xem ri\xEAng",r.onclick=()=>{Rl(),Ds=n,lr=new Set(e.list),r.classList.add("active"),Oe=null,Gr("pan"),Jn=1,Jn=Math.min(200,.8*Math.min(ve.width/e.w,ve.height/e.h)/rn()),gi=(nn/2-e.l-e.w/2)*rn(),vi=(an/2-e.t-e.h/2)*rn(),Br(Ne.indexOf(e.list[0])),Ue("V\xF9ng "+(n+1)+" \u2022 "+e.list.length+" n\xE9t g\u1EA7n nhau. Ch\u1ECDn To\xE0n trang \u0111\u1EC3 xem l\u1EA1i ch\u1EEF v\xE0 k\xEDch th\u01B0\u1EDBc.")},i.append(r)})}function Rl(){lr=null,Ds=-1;for(let i of it("tiles").children)i.classList.remove("active")}_e("scan",()=>{it("detect").click(),Ue("C\xE1c v\xF9ng \u0111\u01B0\u1EE3c nh\xF3m theo h\xECnh h\u1ECDc, c\xF3 th\u1EC3 ch\u1EE9a c\u1EA3 k\xFD hi\u1EC7u. Ch\u1ECDn h\xECnh thu nh\u1ECF \u0111\u1EC3 xem ri\xEAng.")});_e("pin",()=>{let i=it("pinned");i.width=ve.width,i.height=ve.height,i.getContext("2d").drawImage(ve,0,0),it("caption").textContent=it("name").textContent+(Ds>=0?" \u2022 V\xF9ng "+(Ds+1):""),it("compare").hidden=!1,it("split").classList.add("open")});_e("unpin",()=>{it("compare").hidden=!0,it("split").classList.remove("open"),it("pinned").width=1});function Op(i,t){window.mlExportBlob(t,i,i?.type||"application/octet-stream")}_e("shot",()=>{let i=!it("compare").hidden,t=i?[it("pinned"),ve]:[ve],e=document.createElement("canvas");e.width=t.reduce((r,s)=>r+s.width,0),e.height=60+Math.max(...t.map(r=>r.height));let n=e.getContext("2d");n.fillStyle="#edf3f6",n.fillRect(0,0,e.width,e.height),n.font="14px Arial",n.fillStyle="#12374a";for(let r of t)n.fillText(it(r===ve?"name":"caption").textContent,8,21,r.width-16),n.drawImage(r,0,35),n.translate(r.width,0);n.resetTransform(),n.fillText("MechLens v24 \u2022 Khung nh\xECn \u0111\u1ED9c l\u1EADp, kh\xF4ng so t\u1EF7 l\u1EC7 tr\u1EF1c ti\u1EBFp. Ki\u1EC3m tra b\u1EA3n g\u1ED1c.",8,e.height-6,e.width-16),e.toBlob(r=>Op(r,"MechLens-2D.png"))});function Ud(i,t){let e=i[2]-i[0],n=i[3]-i[1],r=t[2]-t[0],s=t[3]-t[1];return Math.atan2(Math.abs(e*s-n*r),e*r+n*s)*180/Math.PI}_e("logCSV",()=>{let i=["STT,Do dai,Don vi,DX,DY,Goc voi doan truoc (do),He so mm"];Cn.forEach((t,e)=>{const si=segScaleInfo(t),sf=si.factor,su=Wr?"mm":si.unit;i.push([e+1,kr(Ls(t),sf),su,kr(Math.abs(t[2]-t[0]),sf),kr(Math.abs(t[3]-t[1]),sf),e?Ud(Cn[e-1],t).toFixed(2):"",Wr||sf].join(","))}),Op(new Blob(["\uFEFF"+i.join(`\r
`)]),"MechLens-do.csv")});try{Lp()}catch{Ue("3D c\u1EA7n WebGL 2. B\u1EA1n v\u1EABn c\xF3 th\u1EC3 m\u1EDF PDF, DXF v\xE0 \u1EA3nh.")}it("find").oninput=filterDetails;_e("focus2",()=>{let i=Ne[Pn];if(!i)return;if(De=="3"){Dl||it("solo").click();return}let t=i.rect;if(!t&&i.e){let e=i.e;if(e.center)t=[e.center.x-i.x0-e.radius,i.y1-e.center.y-e.radius,2*e.radius,2*e.radius];else if(e.vertices){let n=e.vertices.map(s=>s.x),r=e.vertices.map(s=>s.y);t=[Math.min(...n)-i.x0,i.y1-Math.max(...r),Math.max(...n)-Math.min(...n),Math.max(...r)-Math.min(...r)]}}t&&(Jn=1,Jn=Math.max(1,Math.min(100,.56*Math.min(ve.width/(t[2]||1),ve.height/(t[3]||1))/rn())),gi=(nn/2-t[0]-t[2]/2)*rn(),vi=(an/2-t[1]-t[3]/2)*rn(),Oe=null,Qe())});function WS(i){let t=[];for(let[e,n]of[["COOLANT TRAY","Khay h\u1EE9ng ch\u1EA5t l\xE0m m\xE1t"],["MOUNT BKT","Gi\xE1 \u0111\u1EE1"],["ASSY","C\u1EE5m l\u1EAFp"],["GASKET","Gio\u0103ng l\xE0m k\xEDn"],["COVER","N\u1EAFp che"],["BRKT","Gi\xE1 \u0111\u1EE1"],["WDMT","K\u1EBFt c\u1EA5u h\xE0n"],["PNL","T\u1EA5m"],[" RH","B\xEAn ph\u1EA3i"],[" LH","B\xEAn tr\xE1i"]])i.toUpperCase().includes(e)&&t.push(n);it("guide").textContent=t.length?"Theo t\xEAn t\u1EC7p \u2022 "+t.join(" \xB7 ")+(/10-150_/.test(i)?". B\u1EAFt \u0111\u1EA7u t\u1EEB h\xECnh xi\xEAn d\u01B0\u1EDBi b\xEAn ph\u1EA3i. T\xECm c\u1EA1nh d\xE0i \u1EDF h\xECnh gi\u1EEFa, r\u1ED3i so v\u1EDBi h\xECnh \u0111\u1EA7u m\xFAt. Xem b\u1EA3ng k\xEA \u0111\u1EC3 tra c\u1EE5m con v\xE0 gi\xE1 \u0111\u1EE1.":""):""}function Gl(){return["vf","vt","vs"].map(i=>Ge[+it(i).value])}function zS(i){Xt.save(),Xt.lineWidth=1.5/i,Xt.font="bold "+13/i+"px Arial";let t=Gl();Ge.forEach((e,n)=>{if(lr&&Ds!==n)return;let r=t.indexOf(e),s=["#007e70","#2562bd","#aa4c11"][r]||Od[n%7];Xt.strokeStyle=Xt.fillStyle=s,Xt.strokeRect(e.l,e.t,e.w,e.h);let a=n+1+([" \u0110\u1EE9ng"," B\u1EB1ng"," C\u1EA1nh"][r]||""),o=Math.max(0,e.t-17/i);Xt.fillRect(e.l,o,Xt.measureText(a).width+8/i,17/i),Xt.fillStyle="white",Xt.fillText(a,e.l+4/i,o+13/i)}),Xt.strokeStyle="#af29ce",Xt.lineWidth=3/i;for(let e of Ba)kl(e)&&Xt.stroke(e.path);Xt.restore()}function Up(){Ba=[];let[i,t,e]=Gl(),n=Ne[Pn],r=it("links");if(r.replaceChildren(),!(!i||!i.list.includes(n)))for(let[s,a,o,c,d]of[[t,"B\u1EB1ng","l","r","w"],[e,"C\u1EA1nh","t","b","h"]]){if(!s||s===i)continue;let u=n.bounds,f=(u[o]-i[o])/i[d],p=(u[c]-i[o])/i[d];if(Math.abs(i[d]-s[d])>.04*i[d])continue;let _=s.list.filter(y=>{let x=y.bounds,m=(x[o]-s[o])/s[d],g=(x[c]-s[o])/s[d];return Math.max(Math.abs(m-f),Math.abs(g-p))<.008||p-f<.95&&g-m<.002&&Math.min(Math.abs(m-f),Math.abs(m-p))<.005});Ba.push(..._),r.append(a+" \xB7 "+_.length+" n\xE9t ");for(let y of _.slice(0,4)){let x=document.createElement("button"),m=Ne.indexOf(y);x.textContent="#"+(m+1),x.onclick=()=>Br(m),r.append(x)}}}function Ll(){let[i,t,e]=Gl(),n=new Set([i,t,e]).size===3&&e,r=n?Math.max(Math.abs(i.w-t.w)/i.w,Math.abs(i.h-e.h)/i.h,Math.abs(t.h-e.w)/e.w):1/0;it("summaryV").textContent=Ge.length+" v\xF9ng \u1EE9ng vi\xEAn. "+(n?"Sai l\u1EC7ch l\u1EDBn nh\u1EA5t gi\u1EEFa ba c\u1EB7p c\u1EA1nh bao "+(r*100).toFixed(2)+"%. "+(r>.02?"Ki\u1EC3m tra l\u1EA1i v\xF9ng v\xE0 t\u1EF7 l\u1EC7.":"C\u1EA7n x\xE1c nh\u1EADn h\u01B0\u1EDBng nh\xECn."):"Ch\u1ECDn ba v\xF9ng kh\xE1c nhau. Kh\xF4ng \u0111\u1EE7 c\u0103n c\u1EE9 \u0111\u1EC3 t\u1EF1 g\xE1n c\xE1c h\u01B0\u1EDBng c\xF2n tr\u1ED1ng."),it("solid").disabled=r>.02,Up(),Qe()}for(let i of["vf","vt","vs"])it(i).onchange=Ll;_e("detect",()=>{if(Ge=El(Ne.filter(layerVisible),nn,an),!Ge.length){let n=Ne.filter(r=>{let s=r.bounds;return layerVisible(r)&&s&&s.l>nn*.12&&s.r<nn*.88&&s.t>an*.12&&s.b<an*.88});Ge=El(n,nn,an)}if(Ge.length===1&&Ge[0].list.length>100){let n=Ge[0],r=n.list.filter(a=>{let o=a.bounds;return o.l>n.l+.055*n.w&&o.r<n.r-.055*n.w&&o.t>n.t+.055*n.h&&o.b<n.b-.055*n.h}),s=El(r,nn,an);s.length>1&&(Ge=s)}Bl();let i=Sp(Ge),t=i.length===1?i[0]:null;for(let n of["vf","vt","vs"]){let r=it(n);r.replaceChildren(new Option("\u2014",-1)),Ge.forEach((s,a)=>r.add(new Option(a+1,a))),r.value=Ge.indexOf(t?.[n[1]])}let e=it("pairs");e.replaceChildren();for(let n=0;n<Ge.length;n++)for(let r=n+1;r<Ge.length;r++){let s=Ge[n],a=Ge[r];if(Math.min(s.w*s.h,a.w*a.h)<nn*an*.001)continue;let o=Math.abs(s.l-a.l)<s.w*.015&&Math.abs(s.w-a.w)<s.w*.015,c=Math.abs(s.t-a.t)<s.h*.015&&Math.abs(s.h-a.h)<s.h*.015;if(!(o||c)||e.children.length>=8)continue;let d=document.createElement("button");d.textContent=n+1+" \u2194 "+(r+1)+(o?" \xB7 c\xF9ng chi\u1EC1u r\u1ED9ng":" \xB7 c\xF9ng chi\u1EC1u cao"),d.onclick=()=>{it("vf").value=n,it("vt").value=o?r:-1,it("vs").value=o?-1:r,Ll(),Ue("T\u1EA1m l\u1EA5y v\xF9ng "+(n+1)+" l\xE0m h\xECnh \u0111\u1EE9ng. Ki\u1EC3m tra h\u01B0\u1EDBng r\u1ED3i ch\u1ECDn n\xE9t trong khung xanh.")},e.append(d)}it("views").hidden=!1,Ll()});_e("clearV",()=>{Ge=[],Bl(),Ba=[],it("views").hidden=!0,it("nodes").replaceChildren(),it("v3").hidden=!0,Qe()});_e("solid",()=>{let[i,t,e]=Gl(),n=Number(prompt("X\xE1c nh\u1EADn chi\u1EC1u r\u1ED9ng th\u1EF1c (mm) theo k\xEDch th\u01B0\u1EDBc ghi tr\xEAn b\u1EA3n v\u1EBD.",""));if(!Number.isFinite(n)||n<=0)return Ue("C\u1EA7n chi\u1EC1u r\u1ED9ng th\u1EF1c d\u01B0\u01A1ng.");let r=n/i.w,s=i.h*r,a=t.h*r,o=i.list.find(f=>f.e.shape&&f.e.vertices?.length>=3&&Math.abs(f.bounds.r-f.bounds.l-i.w)<.001*i.w&&Math.abs(f.bounds.b-f.bounds.t-i.h)<.001*i.h),c=new wr;o?o.e.vertices.forEach((f,p)=>c[p?"lineTo":"moveTo"]((f.x-o.x0-i.l)*r,(f.y-o.y1+i.b)*r)):(c.moveTo(0,0),c.lineTo(n,0),c.lineTo(n,s),c.lineTo(0,s),c.closePath());let d=i.list.filter(f=>f.e.type==="CIRCLE");if(!o&&d.length&&d.every((f,p)=>d.every((_,y)=>p===y||Math.hypot(f.e.center.x-_.e.center.x,f.e.center.y-_.e.center.y)>f.e.radius+_.e.radius)&&f.bounds.l>i.l&&f.bounds.r<i.r&&f.bounds.t>i.t&&f.bounds.b<i.b)&&confirm("Gi\u1EA3 \u0111\u1ECBnh "+d.length+" v\xF2ng tr\xF2n l\xE0 l\u1ED7 xuy\xEAn su\u1ED1t chi\u1EC1u s\xE2u?"))for(let f of d){let p=new ir;p.absarc((f.e.center.x-f.x0-i.l)*r,(f.e.center.y-f.y1+i.b)*r,f.e.radius*r,0,2*Math.PI,!0),c.holes.push(p)}Nl([{g:new As(c,{depth:a,bevelEnabled:!1,curveSegments:40}),n:o?"Bi\xEAn d\u1EA1ng \u0111\xF9n gi\u1EA3 \u0111\u1ECBnh":"Kh\u1ED1i bao gi\u1EA3 \u0111\u1ECBnh",d:"Chi\u1EC1u r\u1ED9ng do ng\u01B0\u1EDDi d\xF9ng x\xE1c nh\u1EADn. Cao v\xE0 s\xE2u suy t\u1EEB t\u1EF7 l\u1EC7. L\u1ED7 xuy\xEAn gi\u1EA3 \u0111\u1ECBnh \xD7 "+c.holes.length}],"D\u1EF1ng th\u1EED \u2022 "+vn.title),Ue("Minh h\u1ECDa theo ba v\xF9ng \u0111\xE3 ch\u1ECDn. Ch\u01B0a suy ra b\u1EADc, h\u1ED1c, v\xE1t ho\u1EB7c dung sai.")});_e("tree",async()=>{if(vn.archive&&vn.archive!==ki)return Ue("M\u1EDF b\u1EA3n v\u1EBD trong ZIP m\u1EDBi tr\u01B0\u1EDBc khi tra c\xE2y.");let i=it("nodes"),t=vn,e=ki,n=new Map,r=60;i.replaceChildren(),i.textContent=t.bom.length?"S\u1ED1 l\u01B0\u1EE3ng theo t\u1EEBng c\u1EE5m \u2022 "+t.title:"Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c b\u1EA3ng CODE / QTY trong b\u1EA3n v\u1EBD n\xE0y.";async function s(a,o,c){for(let{code:d,qty:u}of a){if(vn!==t||ki!==e||De!=="dxf"||--r<0)return;let f=document.createElement("div");f.style.cssText="border-left:2px solid #97c5bf;margin-left:10px;padding-left:10px",o.append(f);let p=d.toUpperCase(),_=e.filter(([x])=>{let m=x.split("/").pop().toUpperCase();return/\.(DWG|DXF)$/.test(m)&&m.startsWith(p)&&!/[A-Z0-9-]/.test(m[p.length]||"")});if(t.archive===e){let x=g=>g.split(" / ").slice(0,-1).join(" / "),m=_.filter(([g])=>x(g)===x(t.path));m.length&&(_=m)}let y=document.createElement("button");if(y.textContent=d+" \xD7 "+u,f.append(y),y.onclick=()=>{_.length===1?Yd(new File([_[0][1]],_[0][0].split("/").pop()),_[0][0]):(it("search").value=d,Fl())},_.length!==1){f.append(_.length?" Nhi\u1EC1u b\u1EA3n, ch\u1ECDn trong ZIP":" Ch\u01B0a kh\u1EDBp t\u1EC7p");continue}if(c.includes(p)){f.append(" Tham chi\u1EBFu v\xF2ng");continue}try{await new Promise(C=>setTimeout(C,10));let[x,m]=_[0];if(!n.has(p))n.set(p,await processCad(new Blob([m]),/\.dwg$/i.test(x),true));let g=n.get(p);g.length?c.length>=5?f.append(" \u0110\xE3 t\u1EDBi gi\u1EDBi h\u1EA1n \u0111\u1ED9 s\xE2u"):await s(g,f,[...c,p]):f.append(" Kh\xF4ng th\u1EA5y b\u1EA3ng con")}catch{f.append(" L\u1ED7i \u0111\u1ECDc b\u1EA3n v\u1EBD con")}}}it("tree").disabled=!0;try{await s(t.bom,i,[]),r<0&&i.append("D\u1EEBng sau 60 d\xF2ng.")}finally{it("tree").disabled=!1}});_e("manualV",()=>{if(!Oe)return Ue("B\u1EA5m Khoanh v\xF9ng r\u1ED3i k\xE9o quanh m\u1ED9t h\xECnh chi\u1EBFu tr\xEAn b\u1EA3n v\u1EBD.");let[i,t,e,n]=Oe,r=Ne.filter(o=>{let c=o.bounds;return layerVisible(o)&&c&&c.l>=i&&c.r<=i+e&&c.t>=t&&c.b<=t+n});if(!r.length)return Ue("Ch\u01B0a bao tr\u1ECDn n\xE9t n\xE0o. Khoanh r\u1ED9ng h\u01A1n m\u1ED9t ch\xFAt.");let s={list:r,l:1/0,r:-1/0,t:1/0,b:-1/0};for(let{bounds:o}of r)s.l=Math.min(s.l,o.l),s.r=Math.max(s.r,o.r),s.t=Math.min(s.t,o.t),s.b=Math.max(s.b,o.b);if(s.w=s.r-s.l,s.h=s.b-s.t,!s.w||!s.h)return Ue("V\xF9ng ph\u1EA3i c\xF3 c\u1EA3 chi\u1EC1u r\u1ED9ng v\xE0 chi\u1EC1u cao.");let a=Ge.push(s)-1;Bl();for(let o of["vf","vt","vs"])it(o).add(new Option(a+1+" \u2022 tay",a));it(it("roleV").value).value=a,Oe=null,Ll(),Ue("\u0110\xE3 l\u1EA5y khung bao c\u1EE7a "+r.length+" n\xE9t n\u1EB1m tr\u1ECDn trong v\xF9ng.")});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

;(()=>{
const $=id=>document.getElementById(id),buttons=id=>[...$(id).querySelectorAll('button')];
let edge=0,view=0;
function draw(){
const y=+$('holeY').value,x=62,d=[y,60-y,x,100-x][edge],h=edge<2;
for(const [id,v] of [['edges',edge],['looks',view]])buttons(id).forEach((b,i)=>b.setAttribute('aria-pressed',i===v));
const ink='#28465b',red='#bc4218',blue='#006e73';
const line=(a,b,c,e,color=ink,w=.65,dash='')=>`<path d="M${a} ${b}L${c} ${e}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
const plate=(w,t)=>`<rect width="${w}" height="${t}" fill="#d9e8ee" stroke="${ink}"/>`;
const mark=[line(0,0,100,0,red,2),line(0,60,100,60,red,2),line(0,0,0,60,red,2),line(100,0,100,60,red,2)][edge];
const front=plate(100,60)+mark+`<circle cx="62" cy="${y}" r="8" fill="white" stroke="${ink}"/>`+line(49,y,75,y,blue,.55,'5 1 1 1')+line(x,y-12,x,y+12,blue,.55,'5 1 1 1')+`<circle cx="62" cy="${y}" r="1.5" fill="${blue}"/>`;
const a=edge===1?60:0,b=edge===3?100:0;
const dim=h?line(102,a,115,a,red)+line(64,y,115,y,blue)+line(110,a,110,y):line(b,62,b,75,red)+line(x,y+2,x,75,blue)+line(b,70,x,70);
const arrow=(u,v,r)=>`<path transform="translate(${u} ${v}) rotate(${r})" d="M0 0L4 -1.2V1.2Z" fill="${ink}"/>`;
const label=(u,v,t)=>`<text x="${u}" y="${v}" font-size="6" fill="${ink}" font-weight="bold">${t}</text>`;
const size=h?arrow(110,a,a?-90:90)+arrow(110,y,a?90:-90)+label(114,(a+y)/2+2,d):arrow(b,70,b?180:0)+arrow(x,70,b?0:180)+label((b+x)/2-4,68,d);
const fig=(name,body)=>`<svg role="img" aria-label="${name}" viewBox="-12 -26 140 108">${label(-6,-16,name)}${body}</svg>`;
const iso='<path d="M0 0L20 -12H120L100 0Z M100 0V60L120 48V-12Z" fill="#9cb9c8" stroke="#28465b"/>'+front+`<clipPath id="bore"><circle cx="62" cy="${y}" r="7.6"/></clipPath><g clip-path="url(#bore)"><rect width="100" height="60" fill="#92afbf"/><circle cx="62" cy="${y}" r="2" fill="${blue}"/></g>`;
const top=plate(100,20)+line(54,0,54,20,ink,.8,'3 2')+line(70,0,70,20,ink,.8,'3 2')+line(62,-3,62,23,blue,.6,'5 1 1 1')+(h?'':line(b,0,b,20,red,2));
const side=plate(20,60)+line(0,y-8,20,y-8,ink,.8,'3 2')+line(0,y+8,20,y+8,ink,.8,'3 2')+line(-3,y,23,y,blue,.6,'5 1 1 1')+(h?line(0,a,20,a,red,2):'');
$('figs').innerHTML=fig('Hình khối',iso)+fig(['Hình đứng · mm','Hình bằng','Hình cạnh phải'][view],[front+dim+size,'<g transform="translate(0 20)">'+top+'</g>','<g transform="translate(40 0)">'+side+'</g>'][view]);
$('readout').innerHTML='<b>'+buttons('edges')[edge].textContent+' → tâm lỗ trên hình đứng · '+d+' mm</b><br>'+['Đường màu cam đánh dấu mép chuẩn. Dấu cộng xanh là tâm. Hai mũi tên chỉ khoảng cách giữa hai mốc.','Nhìn xuống, bạn thấy mặt dày 20 mm. Hai nét đứt là hai thành lỗ bị che. Dịch tâm lên xuống không làm đổi hình này.','Nhìn từ phải, hai nét đứt dịch lên xuống cùng lỗ. Bạn thấy chiều cao và độ dày, còn chiều rộng bị khuất.'][view];
$('lessonAnswer').textContent=y+' − 8 = '+(y-8)+' mm. Lấy khoảng cách đến tâm trừ bán kính bằng nửa Ø16.';
}
buttons('edges').forEach((b,i)=>b.onclick=()=>{edge=i;view=0;draw()});
buttons('looks').forEach((b,i)=>b.onclick=()=>{view=i;draw()});
$('holeY').oninput=draw;$('again').onclick=()=>{edge=view=0;$('holeY').value=18;draw()};
$('lessonBtn').onclick=()=>{draw();$('learn').showModal()};
})();
;(()=>{
const $=id=>document.getElementById(id),box=$('coach'),reply=$('explain');
const num=n=>Number(n.toFixed(5)),eq=(a,b)=>Math.abs(a-b)<1e-7;
function inspect(){
 const c=Ne[Pn]?.e;
 if(De!=='dxf'||c?.type!=='CIRCLE'||c.ref||!kl(Ne[Pn]))return null;
 const {x,y}=c.center,r=c.radius;
 const lines=Ne.filter(t=>t.e?.type==='LINE'&&!t.e.ref&&kl(t));
 const horiz=[],vert=[];
 for(const item of lines){
 const [a,b]=item.e.vertices;
 if(eq(a.y,b.y)&&Math.min(a.x,b.x)<x-r&&Math.max(a.x,b.x)>x+r)horiz.push({item,l:Math.min(a.x,b.x),h:Math.max(a.x,b.x),k:a.y});
 if(eq(a.x,b.x)&&Math.min(a.y,b.y)<y-r&&Math.max(a.y,b.y)>y+r)vert.push({item,l:Math.min(a.y,b.y),h:Math.max(a.y,b.y),k:a.x});
 }
 if(horiz.length+vert.length>500)return {c};
 let frames=[];
 for(const t of horiz.filter(i=>i.k>y+r))for(const b of horiz.filter(i=>i.k<y-r)){
 if(!eq(t.l,b.l)||!eq(t.h,b.h))continue;
 const side=k=>vert.find(i=>eq(i.l,b.k)&&eq(i.h,t.k)&&eq(i.k,k));
 const l=side(t.l),right=side(t.h);
 if(l&&right)frames.push({edges:[t,b,l,right],dist:[t.k-y,y-b.k,x-l.k,right.k-x],w:right.k-l.k,h:t.k-b.k});
 if(frames.length>1)return {c};
 }
 return {c,...frames[0]};
}
function update(){
 const data=inspect();box.replaceChildren();box.hidden=!data||pairMode;
 if(box.hidden)return;
 const {c,edges,dist,w,h}=data,r=c.radius,sf=Wr||cadScaleAt(c.center.x,c.center.y).factor,unit='mm',sc=v=>fmtScaled(v,sf);
 box.append('Đường tròn Ø'+sc(2*r)+' '+unit+' · bán kính '+sc(r)+' '+unit);
 if(!edges){box.append(' — Chưa tìm được một khung chữ nhật duy nhất. Dùng Đo hai nét để tự chọn cạnh.');return}
 const msg=document.createElement('div'),row=document.createElement('div');row.className='row';row.style.flexWrap='wrap';
 box.append(document.createElement('br'),'Khung tham khảo '+sc(w)+' × '+sc(h)+' '+unit+' · Chọn cạnh để kiểm tra trên hình.',row,msg);
 ['Trên','Dưới','Trái','Phải'].forEach((name,j)=>{
 const btn=document.createElement('button');btn.textContent=name+' · '+sc(dist[j]);row.append(btn);
 btn.onclick=()=>{
 const fresh=inspect();if(fresh?.c!==c||fresh.edges?.[j].item!==edges[j].item){update();return}
 Gr('pan');pairMode=true;pushPairUndo();pair=[Ne[Pn],edges[j].item];$('pair').classList.add('active');sync2DBtns();Qe();
 msg.textContent='Cạnh '+name.toLowerCase()+' → tâm '+sc(dist[j])+' '+unit+'. Đến vành gần nhất lấy '+sc(dist[j])+' − '+sc(r)+' = '+sc(dist[j]-r)+' '+unit+'.';
 for(const b of row.children)b.classList.toggle('active',b===btn);
 };
 });
}
let last='';
function track(){
 const key=[De,Pn,Ne.length,pairMode,Rs.size].join('/');
 if(key!==last||track.obj!==Ne[Pn]){last=key;track.obj=Ne[Pn];if(!pairMode||(pair[0]?.r||pair[0])!==Ne[Pn])update()}
}
const prior=Br;Br=function(...args){const v=prior(...args);track();return v};
new MutationObserver(track).observe($('refsText')||$('refs'),{childList:true,subtree:true,attributes:true});
function explainDim(item){
 const pts=item?.e?.ref?.points;
 if(pts?.length!==2)return 'Không có đủ hai gốc gióng tuyến tính trong dữ liệu DXF.';
 const [a,b]=pts,dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y),v=eq(dx,0),h=eq(dy,0);
 if(v&&h)return 'Hai gốc trùng nhau. Cần kiểm tra lại kích thước.';
 function where(p,q){
 let center=false,edge=false;
 for(const r of Ne){
 const e=r.e;if(!e||e.ref||!kl(r))continue;
 if(e.type==='CIRCLE'&&eq(e.center.x,p.x)&&eq(e.center.y,p.y))center=true;
 if(e.type!=='LINE')continue;
 const [u,w]=e.vertices;
 const on=(x,y,z)=>Math.min(y,z)-1e-7<=x&&x<=Math.max(y,z)+1e-7;
 if(v&&eq(u.y,w.y)&&eq(p.y,u.y)&&on(p.x,u.x,w.x)&&!eq(u.x,w.x)||
 h&&eq(u.x,w.x)&&eq(p.x,u.x)&&on(p.y,u.y,w.y)&&!eq(u.y,w.y))edge=true;
 }
 const pos=v?(p.y>q.y?'trên':'dưới'):h?(p.x<q.x?'trái':'phải'):'xiên';
 return pos+' ('+num(p.x)+', '+num(p.y)+') · '+(center&&edge?'trùng cả tâm và nét thẳng, cần đối chiếu':center?'trùng tâm đường tròn':edge?'trùng nét thẳng vuông góc với AB':'chưa xác định mép hay tâm');
 }
 const axis=v?'Y':'X',values=v?[a.y,b.y]:[a.x,b.x],sf=Wr||cadScaleAt((a.x+b.x)/2,(a.y+b.y)/2).factor;
 return 'A xanh · '+where(a,b)+'\nB cam · '+where(b,a)+'\n'+(v||h?'Chênh lệch thực tế theo '+axis+' = '+fmtScaled(v?dy:dx,sf)+' mm'+(Math.abs(sf-1)>1e-3?' (tọa độ CAD '+num(v?dy:dx)+' × '+ +sf.toFixed(3)+')':'')+'.':'Hai điểm lệch cả X và Y. Cần kiểm tra hướng đường kích thước.')+'\nA và B theo thứ tự lưu trong tệp. Hai điểm cho biết phạm vi đo, chưa đủ để kết luận mép chuẩn gia công.';
}
function regionItems(){
 const groups=new Map();
 if(De!=='dxf')return [];
 if(!Oe)return Ne[Pn]?.e?.ref&&kl(Ne[Pn])?[Ne[Pn]]:[];
 const [x,y,w,h]=Oe;
 for(const r of Ne){
 const ref=r.e?.ref;if(!ref||!kl(r))continue;
 const inside=(a,b)=>a>=x&&a<=x+w&&b>=y&&b<=y+h;
 const hit=r.txt?inside(r.x,r.y):r.e.type==='LINE'&&r.e.vertices.some(p=>inside(p.x-r.x0,r.y1-p.y));
 if(hit&&(!groups.has(ref)||r.txt))groups.set(ref,r);
 }
 return [...groups.values()];
}
const panel=$('dimPanel'),note=$('dimNote'),choices=$('dimChoices');
function resolveArea(){
 panel.hidden=false;choices.replaceChildren();
 const list=regionItems();
 if(!list.length){note.textContent=De==='dxf'?'Chưa tìm thấy kích thước liên kết. Khoanh cả chữ và đầu mũi tên hoặc nhấp trực tiếp vào nét kích thước rồi bấm lại.':'Ảnh và PDF không có gốc gióng DXF. Dùng Đo đoạn để đánh dấu thủ công hai đầu và Đặt tỷ lệ trước khi đọc số đo.';return}
 function show(r){
 if(!Ne.includes(r)||!kl(r)){panel.hidden=true;return}
 Gr('pan');Oe=null;Br(Ne.indexOf(r));Qe();panel.hidden=false;note.textContent=explainDim(r)
 }
 if(list.length===1)return show(list[0]);
 note.textContent='Có '+list.length+' nhóm. Chọn kích thước để xem hai đầu đo.';
 list.forEach((r,i)=>{const b=document.createElement('button');b.textContent=(i+1)+' · '+(r.txt||r.n);b.onclick=()=>show(r);choices.append(b)})
}
$('dimAsk').onclick=resolveArea;
$('dimClose').onclick=()=>panel.hidden=true;
for(const id of ['file','lesson','demo','crop','next','prev','open'])$(id).addEventListener('click',()=>panel.hidden=true);
ve.addEventListener('pointerdown',()=>panel.hidden=true);

const tips=[
[/bat dau|cach dung|su dung|huong dan/,'Mở Học đọc hình để thử đổi mép chuẩn. Sau đó mở Thực hành → Đo từ tâm lỗ đến cạnh, bấm lên vành tròn bên trái rồi chọn Dưới. Bạn sẽ thấy đoạn từ tâm đến cạnh đáy.'],
[/ty le|ti le|hieu chuan|pixel|\bpx\b/,'Bản vẽ DWG, DXF (kể cả hình thu phóng 1:20, 1:25, hệ Inch hay vùng trích DETAIL khác tỉ lệ) và PDF có ghi SCALE đã được tự động quy đổi thẳng sang mm thực tế — bạn không cần đặt tỷ lệ. Chỉ với ảnh chụp điện thoại không có thông số vật lý mới cần Đo đoạn 1 kích thước đã biết rồi bấm Đặt tỷ lệ.'],
[/vanh|tam lo|mep|giong|\b52\b/,'Lần theo hai đường gióng đến nơi chúng bắt đầu. Nếu một đường đi qua dấu tâm, kiểm tra xem kích thước có lấy đến tâm không. Với DXF, chọn số đo để xem A và B. Với đường tròn, chọn vành rồi chọn cạnh khung.'],
[/cat|a-a/,'Hình cắt cho thấy phần bên trong. Tìm đường cắt và mũi tên chỉ hướng nhìn. Vùng gạch thường thể hiện vật liệu bị cắt. Trong mẫu 3D, kéo Cắt X để nhìn vào bên trong.'],
[/hinh chieu|huong nhin|xoay|3d|khong gian/,'Mở Học đọc hình. So sánh phía trước với trên xuống. Hình đứng cho biết chiều rộng và cao, hình bằng cho biết chiều rộng và sâu. Hình cạnh cho biết chiều sâu và cao.'],
[/doan|cach do|do hai|khoang cach/,'Đo đoạn dùng hai điểm bạn kéo. Đo hai nét dùng hình học DXF. Chọn hai vòng tròn để đo tâm–tâm hoặc một vòng tròn và một đoạn thẳng để đo đến cạnh.'],
[/zoom|phong to|thu nho/,'Cuộn chuột trên hình hoặc dùng + và −. Để phóng to một chi tiết trên bản vẽ 2D, chọn Zoom vùng rồi kéo khung. Đặt lại để xem toàn bộ.']
];
function answer(q){
 const norm=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
 if(/mep|giong|tu dau|kich thuoc|52/.test(norm)&&De==='dxf'){
 const items=regionItems();if(items.length===1){$('helpDialog').close();resolveArea();return explainDim(items[0])}
 if(items.length>1){$('helpDialog').close();resolveArea();return 'Chọn nhóm trên bản vẽ.'}
 }
 const data=inspect();
 if(data?.edges&&/tam|mep|canh|vanh/.test(norm))return 'Từ tâm đường tròn đang chọn đến các cạnh khung theo đơn vị DXF ('+Tl+') — '+data.dist.map((d,j)=>['trên','dưới','trái','phải'][j]+' '+num(d)).join(', ')+'. Trừ bán kính '+num(data.c.radius)+' để tính đến vành gần. Hãy kiểm tra khung có đúng chi tiết cần đo.';
 return tips.find(([r])=>r.test(norm))?.[1]||Vd(q||Ne[Pn]?.n||'');
}
$('quickHelp').onclick=()=>{$('helpDialog').showModal();$('question').focus()};
$('helpForm').onsubmit=e=>{e.preventDefault();reply.textContent=answer($('question').value)};
for(const b of document.querySelectorAll('#topics button'))b.onclick=()=>{$('question').value=b.textContent;reply.textContent=answer(b.textContent)};
$('local').addEventListener('click',()=>{$('answer').textContent=answer($('q').value)});
})();
function layoutCadText(e){
 const multi=e.multi,align=e.halign||0,v=e.valign||0,fit=(align===3||align===5)&&e.endPoint;
 const p=!multi&&!fit&&(align||v)&&e.endPoint||e.startPoint||e.position;
 const attach=(e.attachmentPoint||1)-1;
 const ax=multi?attach%3/2:align===2?1:align===1||align===4?.5:0;
 let h=Math.max(.001,e.textHeight||3),scale=e.xScale||1;
 const ctx=Xt;ctx.save();ctx.font='100px Arial, sans-serif';
 const cap=ctx.measureText('H').actualBoundingBoxAscent||70;
 const width=t=>ctx.measureText(t).width*h/cap*scale;
 const lines=[];
 for(const str of e.text.split('\n')){
 if(!multi||!(e.width>0)||width(str)<=e.width){lines.push(str);continue}
 let line='';
 for(const word of str.split(/\s+/)){
 if(line&&width(line+' '+word)>e.width){lines.push(line);line=''}
 line+=(line?' ':'')+word
 }
 lines.push(line)
 }
 let w=Math.max(...lines.map(width)),a=e.rot||0;
 if(fit&&w){
 const dx=e.endPoint.x-p.x,dy=e.endPoint.y-p.y,L=Math.hypot(dx,dy);
 if(L){if(align===3)h*=L/w;else scale*=L/w;w=L;a=Math.atan2(dy,dx)}
 }
 const block=h*(1+1.6*(lines.length-1)),top=multi?-Math.floor(attach/3)*.5*block:v===3?0:v===2||align===4?-h/2:-h;
 const corners=[-ax*w,(1-ax)*w].flatMap(x=>[top,top+block+.23*h].map(y=>[p.x+x*Math.cos(a)+y*Math.sin(a),p.y+x*Math.sin(a)-y*Math.cos(a)]));
 const xs=corners.map(c=>c[0]),ys=corners.map(c=>c[1]);
 ctx.restore();
 return {p,lines,h,scale,a,ax,top,cap,l:Math.min(...xs),r:Math.max(...xs),b:Math.min(...ys),t:Math.max(...ys)}
}
function paintCadText(ctx,r){
 const {lines,h,scale,a,ax,top,cap}=r.e.layout;
 ctx.save();ctx.translate(r.x,r.y);ctx.rotate(-a);ctx.scale(h*scale/cap,h/cap);
 ctx.font='100px Arial, sans-serif';ctx.textBaseline='alphabetic';ctx.textAlign='left';ctx.fillStyle=ctx.strokeStyle;
 lines.forEach((str,j)=>{
 const width=ctx.measureText(str).width,x=-ax*width,y=(top/h+1+j*1.6)*cap;
 if(r.e.ref){ctx.save();ctx.fillStyle='white';ctx.fillRect(x-2,y-cap-2,width+4,cap*1.22);ctx.restore()}
 ctx.fillText(str,x,y)
 });ctx.restore()
}
;ve.addEventListener("pointerdown",()=>it("reader").hidden=true);it("file").addEventListener("change",()=>it("reader").hidden=true);new MutationObserver(()=>it("reader").hidden=true).observe(it("name"),{childList:true});;(()=>{
const el=id=>document.getElementById(id),make=(tag,id,parent)=>{const n=document.createElement(tag);n.id=id;parent.append(n);return n},btn=(id,t,p)=>{const n=make('button',id,p);n.textContent=t;return n};
const header=document.querySelector('header'),aside=document.querySelector('aside'),article=document.querySelector('article');
const dialog=make('dialog','training',document.body);
dialog.innerHTML='<button style="float:right" onclick="this.closest(\'dialog\').close()">Đóng ×</button><h2>Thực hành</h2>';
for(const [id,t,d] of [['lessonBtn','Hiểu ba hình chiếu','Đổi hướng nhìn và dịch tâm lỗ trên tấm mẫu.'],['lesson','Đo từ tâm lỗ đến cạnh','Mẫu DXF cao 52 mm. Chọn vành tròn bên trái rồi chọn cạnh dưới.'],['demo','Khám phá cụm trục 3D','Xoay, tách và lắp lại bốn chi tiết.']]){
 const b=el(id);b.className='entry';b.textContent=t;make('small',id+'Desc',b).textContent=d;dialog.append(b);b.addEventListener('click',()=>dialog.close(),true)
}
const practice=btn('practice','Thực hành',header);header.insertBefore(practice,el('quickHelp'));practice.onclick=()=>dialog.showModal();
const title=make('div','titleRow',article);article.prepend(title);
const kind=make('span','kind',title),name=make('span','fileTitle',title),titleScale=make('span','titleScaleBadge',title);
syncTitleScaleBadge=info=>{titleScale.textContent=info.text;titleScale.className=info.cls;titleScale.title=info.detail;titleScale.onclick=Wr?resetManualScale:null};
const update=()=>{kind.textContent=el('three').hidden?'2D':'3D';name.textContent=name.title=el('name').textContent.replace(/Bai-tap-52\.dxf/i,'Đo tâm lỗ · Tấm 52 mm');if(!el('three').hidden)tools.hidden=true;syncScaleBadges()};
const extra=btn('extra','Công cụ khác',el('two')),tools=make('div','toolsRow',article);extra.className='ctxOnly';tools.className='row ctxOnly';el('two').after(tools);tools.hidden=true;
for(const id of ['scan','pin','shot','ocr','lift'])tools.append(el(id));
extra.onclick=()=>{tools.hidden=!tools.hidden;extra.setAttribute('aria-expanded',String(!tools.hidden))};
el('pan').textContent='Di chuyển';el('windowV').textContent='Phóng vùng';
const views=['iso','front','topV','side'];
views.forEach((id,j)=>{el(id).textContent=['Phối cảnh','Mặt trước','Từ trên','Bên phải'][j];el(id).addEventListener('click',()=>views.forEach(k=>el(k).setAttribute('aria-pressed',String(k===id))))});
el('stage').addEventListener('pointerdown',()=>views.forEach(k=>el(k).removeAttribute('aria-pressed')));
const tabs=make('div','tabs',aside);aside.prepend(tabs);
const info=make('div','objects',aside),manual=make('div','handbook',aside);
for(const n of [...aside.children])if(![tabs,info,manual].includes(n))(n===el('q')||n.contains(el('local'))||n===el('answer')||n.tagName==='DETAILS'||n.textContent==='Trợ lý bản vẽ'?manual:info).append(n);
const guide=article.querySelector('details');if(guide)manual.prepend(guide);
const objects=btn('objTab','Chi tiết',tabs),help=btn('docTab','Hướng dẫn',tabs);
function switchTab(doc){if(el("hub")){el("hub").hidden=true;el("hubTab").setAttribute("aria-pressed","false")}manual.hidden=!doc;info.hidden=doc;objects.setAttribute('aria-pressed',String(!doc));help.setAttribute('aria-pressed',String(doc))}
objects.onclick=()=>switchTab(false);help.onclick=()=>switchTab(true);switchTab(false);
const focus=btn('wide','Mở rộng',title);
focus.onclick=()=>{aside.hidden=!aside.hidden;article.style.gridColumn=aside.hidden?'1/-1':'';focus.textContent=aside.hidden?'Hiện chi tiết':'Mở rộng';el('stage').style.height=aside.hidden?'70dvh':''};
const observer=new MutationObserver(update);observer.observe(el('name'),{childList:true});observer.observe(el('three'),{attributes:true,attributeFilter:['hidden']});update()
const hub=make('div','hub',aside),home=btn('hubTab','Thành phần',tabs);tabs.prepend(home);
tabs.style.gridTemplateColumns='1.2fr 1fr 1.2fr';
const search=make('input','lookup',hub);search.placeholder='Tìm mã, tên, lớp hoặc kích thước…';
const summary=make('div','summaryHub',hub),current=make('div','chosen',hub),rows=make('div','hubRows',hub);
const css=make('style','hubStyle',document.head);
css.textContent='#tabs button{padding:7px 3px;font-size:12px}#hub{font-size:13px;line-height:1.5;overflow-wrap:anywhere}#lookup{width:100%;margin:10px 0}#chosen{background:#e4f2ef;color:#164b46;padding:10px;border-radius:6px;margin:10px 0;white-space:pre-line}#hub button{white-space:normal;height:auto;text-align:left;margin:3px 3px 3px 0;max-width:100%;overflow-wrap:anywhere}#hubRows section{border-bottom:1px solid #ccd7dd;padding:8px 0}#hubRows summary{cursor:pointer;padding:8px 0;font-weight:600}#hubRows details button{display:block;width:100%}#hubRows button[aria-current=true]{background:#185e58;color:white}';
const fold=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
const layers=make('details','cadLayers',hub);
hub.prepend(layers);
layers.innerHTML=`
 <summary></summary>
 <input type="search" placeholder="Lọc tên lớp…" aria-label="Lọc tên lớp">
 <div class="layerTools">
  <button id="allCadLayers">Bật hết</button><button id="noneCadLayers">Tắt hết</button>
  <button id="originalLayers">Theo tệp</button><button id="undoCadLayers">Hoàn tác</button>
 </div>
 <div id="layerRows"></div>
 <small>Số mục gồm cả nét trong khối. Lớp cha tắt sẽ ẩn cả khối. Bộ lọc loại nét vẫn áp dụng.</small>`;
css.textContent+=`
#cadLayers{margin:10px 0;padding:9px;background:#f2f7f8;border:1px solid #cfdee4;border-radius:9px}
#cadLayers summary{font-weight:bold;cursor:pointer;color:#135b59}
#cadLayers input[type=search]{width:100%;margin:8px 0}
#cadLayers button{font-size:12px;padding:5px 7px;min-height:30px}
.layerTools,#layerRows section,#layerRows label{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#layerRows{max-height:28dvh;overflow:auto;margin:6px 0}
#layerRows section{border-top:1px solid #d7e3e7;padding:4px 0}
#layerRows section[hidden]{display:none}
#layerRows label{cursor:pointer;flex:1;min-width:0;flex-wrap:nowrap;color:#193345;background:transparent;border:0;padding:4px 5px}
#layerRows span{flex:1;min-width:0;overflow-wrap:anywhere}
#layerRows input{width:16px;height:16px;accent-color:#00786c;flex:none}
#layerRows label:has(:not(:checked)[type=checkbox]){opacity:.6}
#cadLayers small{color:#456474}
`;
const layerFilter=layers.querySelector('input'),layerRows=el('layerRows');
let displayedState,layerButton;
function syncLayers(){
 layers.hidden=!layerState;
 if(!layerState){displayedState=null;layerRows.replaceChildren();return}
 const {counts,hidden,history}=layerState;
 if(displayedState!==layerState){
  displayedState=layerState;layerFilter.value='';layerRows.replaceChildren();
  const collator=new Intl.Collator('vi',{numeric:true});
  for(const [name,count] of [...counts].sort((a,b)=>collator.compare(a[0],b[0]))){
   const row=document.createElement('section'),label=document.createElement('label');
   const check=document.createElement('input'),caption=document.createElement('span');
   check.type='checkbox';check.value=name;caption.textContent=name;
   check.onchange=()=>{
    const next=new Set(layerState.hidden);
    if(check.checked)next.delete(name);else next.add(name);
    changeLayers(next)
   };
   label.append(check,caption,String(count));row.append(label);
   action(row,'Chỉ lớp này',()=>changeLayers(Object.assign(new Set([...counts.keys()].filter(k=>k!==name)),{solo:name}))).setAttribute('aria-label','Chỉ lớp '+name);
   row.dataset.key=fold(name);layerRows.append(row)
  }
 }
 if(!layerButton?.isConnected){
  layerButton=btn('openLayers','',el('legend'));layerButton.className='ctxOnly';
  layerButton.onclick=()=>{if(aside.hidden)focus.click();home.click();layers.open=true;layerFilter.focus();layerFilter.select()}
 }
 const status=(counts.size-hidden.size)+'/'+counts.size;
 layers.querySelector('summary').textContent='Lớp CAD · '+status+(hidden.solo!=null?' · Xem riêng':' đang bật');
 layerButton.textContent='Lớp CAD · '+status;
 el('undoCadLayers').disabled=!history.length;
 el('allCadLayers').disabled=!hidden.size;
 el('noneCadLayers').disabled=hidden.size===counts.size;
 for(const box of layerRows.querySelectorAll('input'))box.checked=!hidden.has(box.value)
}
function refreshLayers(){
 clearPair();Fi=yi=null;
 el('find').oninput();
 Br(Pn>=0&&layerVisible(Ne[Pn])?Pn:-1);
 syncLayers();renderHub()
}
function changeLayers(next,undo=false){
 const state=layerState;
 if(!undo){
  if(next.solo===state.hidden.solo&&next.size===state.hidden.size&&[...next].every(k=>state.hidden.has(k)))return;
  state.history.push(state.hidden);
  if(state.history.length>20)state.history.shift()
 }
 state.hidden=next;
 if(activeDoc)activeDoc.layers=next;
 refreshLayers()
}
el('originalLayers').onclick=()=>changeLayers(new Set(layerState.defaults));
el('allCadLayers').onclick=()=>changeLayers(new Set());
el('noneCadLayers').onclick=()=>changeLayers(new Set(layerState.counts.keys()));
el('undoCadLayers').onclick=()=>changeLayers(layerState.history.pop(),true);
layerFilter.oninput=()=>{
 const q=fold(layerFilter.value.trim());
 for(const row of layerRows.children)row.hidden=!row.dataset.key.includes(q)
};
new MutationObserver(syncLayers).observe(el('name'),{childList:true});
syncLayers();
ctxLayerHook={
 isolate:name=>{if(!layerState)return;if(layerState.hidden?.solo===name)changeLayers(new Set());else changeLayers(Object.assign(new Set([...layerState.counts.keys()].filter(k=>k!==name)),{solo:name}))},
 hide:name=>{if(!layerState)return;const next=new Set(layerState.hidden);next.add(name);changeLayers(next)},
 openPanel:()=>{if(aside.hidden)focus.click();home.click();layers.open=true;layerFilter.focus();layerFilter.select()},
 explainOffline:txt=>{if(aside.hidden)focus.click();help.click();el('q').value=txt;el('local').click();el('answer').scrollIntoView({block:'nearest'})},
 hasPickSwitch:()=>!!(el('pickSwitch')&&!el('pickSwitch').hidden)
};

let source,archive,index=[],bom=[],groups;
function locate(i){
 if(pairMode)el('pair').click();
 if(De==='3'&&Dl)el('solo').click();
 selectWithHistory(i);el('focus2').click();refreshChosen()
}
function action(parent,label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
function refreshChosen(){
 current.replaceChildren();let r=Ne[Pn];current.hidden=!r&&!clickUndo.length;
 if(r){
  current.append('#'+(Pn+1)+' · '+r.n+'\n'+(r.d||'').split('Chưa có trong từ điển')[0]+'\n');
  action(current,De==='3'?'Xem riêng':'Định vị',()=>locate(Pn));
  action(current,'Chi tiết',()=>objects.click());
  if(clickUndo.length)action(current,'↶ Chỗ click trước',()=>De==='3'?undo3D():undoClickSelection());
  action(current,'✕ Bỏ chọn',()=>selectWithHistory(-1))
 }else if(clickUndo.length){
  current.append('Đã bỏ chọn đối tượng.\n');
  action(current,'↶ Chọn lại chỗ vừa click',()=>De==='3'?undo3D():undoClickSelection())
 }
 rows.querySelectorAll('[data-idx]').forEach(b=>b.setAttribute('aria-current',String(+b.dataset.idx===Pn)))
}
function renderHub(){
 if(hub.hidden)return;
 if(source!==Ne||archive!==ki){
 source=Ne;archive=ki;search.value=activeDoc?.query||"";groups=new Map();
 index=Ne.map((r,i)=>{
 const e=r.e,k=De==='3'?'Chi tiết 3D':e?.ref?'Kích thước':e?.type==='CIRCLE'?'Đường tròn':r.txt?'Chữ và ký hiệu':e?'Nét vẽ':'Đối tượng';
 const group=k+(e?.layer?' · '+e.layer:'');
 if(!groups.has(group))groups.set(group,[]);
 const item={i,label:r.n,group};groups.get(group).push(item);return item
 });
 bom=(De==='dxf'?vn?.bom||[]:[]).map(({code,qty,no:recordNo})=>{
 const key=fold(code),files=[];ki.forEach(([p],i)=>{if(fold(p.split('/').pop()).includes(key))files.push(i)});
 return {code,qty,key,files,no:recordNo}
 })
 }
 const q=fold(search.value.trim());rows.replaceChildren();
 summary.textContent=bom.length?bom.length+' dòng bảng kê · '+(ki.length?bom.filter(b=>!b.files.length).length+' mã chưa khớp tên tệp trong ZIP':'Chưa có ZIP để đối chiếu'):'Chưa có bảng kê CODE/QTY. Số mục dưới đây là đối tượng đọc được, chưa xác định số linh kiện.';
 for(const b of bom.filter(b=>b.key.includes(q)||b.files.some(i=>fold(ki[i][0]).includes(q)))){
 let s=document.createElement('section');rows.append(s);s.append(b.code+' × '+b.qty,document.createElement('br'));
 action(s,'Phóng tới vị trí',()=>zoomBomPart?.(b.code,b.no)).className='go';action(s,'Vị trí & lỗ',()=>goToBomPart?.(b.code,b.no));action(s,'Tìm chữ',()=>{search.value=b.code;search.dispatchEvent(new Event("input"))});
 if(ki.length&&!b.files.length)s.append('Chưa khớp tệp');
 for(const i of b.files){let [p,data]=ki[i];action(s,'Mở · '+p,()=>Yd(new File([data],p.split('/').pop()),p))}
 }
 let total=0;
 for(const [g,all] of groups){
 let a=!q&&!layerState?.hidden.size?all:all.filter(v=>layerVisible(Ne[v.i])&&(!q||(v.key??=fold([v.group,v.label,Ne[v.i].d,Ne[v.i].txt].join(" "))).includes(q)));if(!a.length)continue;total+=a.length;
 let d=document.createElement('details'),h=document.createElement('summary');rows.append(d);d.append(h);h.textContent=g+' ('+a.length+')';
 let n=0;function more(){for(const v of a.slice(n,n+40)){let b=action(d,'#'+(v.i+1)+' · '+v.label,()=>locate(v.i));b.dataset.idx=v.i;b.setAttribute('aria-current',String(Pn===v.i))}n+=40;if(n<a.length){let next=action(d,'Xem thêm',()=>{next.remove();more()})}}
 d.ontoggle=()=>{if(d.open&&!n)more()};d.open=!!q||groups.size===1
 }
 hits.textContent=q?total+" kết quả"+(De==="pdf"?" trên trang này":" trong hình"):"";if(!total)rows.append(layerState?.hidden.size?"Không có kết quả trong các lớp đang bật. Thử bật tất cả lớp.":q?'Không tìm thấy đối tượng trên hình theo từ khóa này.':'Chưa có đối tượng để chọn. Hãy mở bản vẽ hoặc khoanh vùng để kiểm tra.');
 refreshChosen()
}
home.onclick=()=>{manual.hidden=info.hidden=true;hub.hidden=false;for(const b of [home,objects,help])b.setAttribute('aria-pressed',String(b===home));renderHub()};
search.oninput=renderHub;
new MutationObserver(()=>{if(!hub.hidden){if(source!==Ne||archive!==ki)renderHub();else refreshChosen()}}).observe(el('info'),{childList:true});
new MutationObserver(renderHub).observe(el('name'),{childList:true});const library=make('dialog','projectFiles',document.body),launch=btn('manage','Tệp (0)',header);
header.insertBefore(launch,header.querySelector('label'));
library.innerHTML='<div class="row"><strong style="flex:1">Bản vẽ trong phiên</strong><button id="dismiss">Đóng</button></div><p>Đóng hoặc tải lại trang sẽ xóa danh sách. Tệp gốc luôn được giữ trên máy.</p><div class="row"><button id="many">Thêm tệp</button><button id="folderPick">Thêm thư mục</button><input type="file" hidden multiple id="manyFiles"><input type="file" hidden multiple webkitdirectory id="dirFiles"></div><div class="row" style="margin:12px 0"><input style="flex:1;min-width:80px" id="pathQuery" placeholder="Tên, mã hoặc đường dẫn"><select id="order"><option value="recent">Gần đây</option><option value="name">Tên A–Z</option><option value="star">Đã ghim</option></select><select id="ext"><option value="">Mọi loại</option></select></div><div id="amount"></div><div id="entries"></div>';
css.textContent+='#projectFiles{width:min(680px,94vw);max-height:85dvh;border:0;border-radius:12px;padding:18px;color:#173648;font-size:13px}#projectFiles::backdrop{background:#10273988}#projectFiles .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}#entries{overflow:auto;max-height:52dvh}#entries section{display:flex;gap:5px;align-items:center;border-bottom:1px solid #dfe6eb;padding:7px 0}#entries section button:first-child{flex:1;text-align:left;overflow-wrap:anywhere;white-space:normal;height:auto;min-width:0}#entries section.active{background:#def4ef}#titleRow{flex-wrap:wrap}#searchDrawing{white-space:nowrap}';
let docs=[],activeDoc=null,busy=false;
const inside=btn('searchDrawing','Tìm trong bản vẽ',title);
function findHere(){if(aside.hidden)focus.click();home.click();search.scrollIntoView({block:'nearest'});search.focus();search.select()}
inside.onclick=findHere;
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&!document.querySelector('dialog[open]')){e.preventDefault();findHere()}});
const hits=make('div','hits',hub);search.after(hits);
search.addEventListener('input',()=>{if(activeDoc)activeDoc.query=search.value});
function addDoc(f,path,raw){
 let key=path+'|'+f.size+'|'+(raw?'zip':f.lastModified);
 let doc=docs.find(d=>d.key===key);if(doc?.offline)Object.assign(doc,{offline:false,f,raw});if(!doc){doc={f,path,key,raw,query:'',time:0,type:f.name.split('.').pop().toUpperCase()};docs.push(doc)}
 return doc
}
function drawFiles(){
 launch.textContent='Tệp ('+docs.length+')';
 const ext=el('ext'),old=ext.value;ext.replaceChildren(new Option('Mọi loại',''));for(const x of new Set(docs.map(d=>d.type)))ext.add(new Option(x,x));ext.value=old;if(ext.selectedIndex<0)ext.selectedIndex=0;
 const q=fold(el('pathQuery').value.trim()),mode=el('order').value;
 let a=docs.filter(d=>fold(d.path).includes(q)&&(!ext.value||d.type===ext.value)&&(mode!=='star'||d.star)).sort((a,b)=>Number(!!b.star)-Number(!!a.star)||(mode==='name'?a.path.localeCompare(b.path,undefined,{numeric:true}):b.time-a.time));
 el('amount').textContent=a.length+' / '+docs.length+' tệp';let list=el('entries');list.replaceChildren();
 let offset=0;function page(){for(const d of a.slice(offset,offset+80)){
 let s=document.createElement('section');list.append(s);s.classList.toggle('active',d===activeDoc);
 action(s,(d===activeDoc?'Đang mở · ':'')+d.path,()=>openDoc(d));
 action(s,d.star?'Bỏ ghim':'Ghim',()=>{d.star=!d.star;drawFiles()});
 action(s,'Bỏ',()=>{forgetDrawing(d.f);docs=docs.filter(x=>x!==d);if(d===activeDoc)activeDoc=null;drawFiles()}).title='Bỏ khỏi danh sách phiên'
 }offset+=80;if(offset<a.length){let more=action(list,'Xem thêm',()=>{more.remove();page()})}}page()
}
async function openDoc(d){
 if(d.offline)return alert("Nạp lại DWG/DXF gốc trong Soạn bộ để mở hình.");if(busy)return;busy=true;if(library.open&&/^(DXF|DWG)$/.test(d.type))library.close();
 try{let ok=await readDrawing(d.f,d.path);if(ok===false)return;
 activeDoc=d;if(layerState&&vn?.kit)rememberKit?.(d);if(layerState&&d.layers){layerState.hidden=d.layers;refreshLayers()}source=null;d.time=Date.now();library.close();home.click();search.value=d.query;drawFiles()
 }finally{busy=false}
}
Yd=async function(f,path=''){
 if(busy)return;
 if(/\.zip$/i.test(f.name)){
 busy=true;try{if(await readDrawing(f,path)===false)return;
 for(const [p,raw] of ki)addDoc(new File([raw],p.split('/').pop()),(path||f.name)+'/'+p,raw);
 launch.click()
 }finally{busy=false}return}
 return openDoc(docs.find(d=>path&&d.raw&&d.path.endsWith('/'+path)&&ki.some(([p,r])=>p===path&&r===d.raw))||addDoc(f,path||f.name))
}
launch.onclick=()=>{el('pathQuery').value='';el('ext').value='';el('order').value='recent';drawFiles();if(!library.open)library.showModal()};
el('dismiss').onclick=()=>library.close();
for(const id of ['pathQuery','order','ext'])el(id).oninput=drawFiles;
for(const [button,id] of [['many','manyFiles'],['folderPick','dirFiles']]){
 let picker=el(id);if(id==='manyFiles')picker.accept=el('file').accept;
 el(button).onclick=()=>picker.click();
 picker.onchange=async()=>{let files=[...picker.files];picker.value='';for(const f of files){let path=f.webkitRelativePath||f.name;if(/\.zip$/i.test(path))await Yd(f,path);else if(/\.(dwg|dxf|pdf|step|stp|iges|igs|brep|png|jpg|jpeg|webp)$/i.test(path))addDoc(f,path)}launch.click()}
}
for(const id of ['lesson','demo','lessonBtn'])el(id).addEventListener('click',()=>activeDoc=null,true);
;(()=>{
const refs=new Map(),manualPics=new Map();
function picture(host,img){
 if(!img?.url?.startsWith('data:image/png;base64,'))return;
 const wrap=textNode(host,'div','','refPic');const im=textNode(wrap,'img','');
 im.src=img.url;im.alt='Vùng đã khoanh';im.onclick=()=>wrap.classList.toggle('zoom');
 textNode(wrap,'small','Vùng đã chọn · '+img.name)
}
function capture(){
 if(De!=='dxf'||!Oe||Oe[2]<=0||Oe[3]<=0)return;
 const [x,y,w,h]=Oe,scale=Math.min(2100/w,1450/h);
 const panel=textNode($('Modules'),'div','','tools');
 const sel=textNode(panel,'select','','grow');
 const targets=[];
 for(const key of chosen.keys()){const d=lookup(key);if(d){targets.push([refs,key]);sel.add(new Option('Hình lắp · '+d.f.name))}}
 for(const r of rowsForPick()){targets.push([manualPics,r.key]);sel.add(new Option('Chi tiết · '+r.code+' '+rev(r.desc)))}
 if(!targets.length){panel.remove();return}
 action(panel,'Gắn vùng đã khoanh',()=>{
  const cvs=document.createElement('canvas');cvs.width=Math.ceil(w*scale);cvs.height=Math.ceil(h*scale);
  const ctx=cvs.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,cvs.width,cvs.height);
  ctx.setTransform(scale,0,0,scale,-x*scale,-y*scale);ctx.lineWidth=2.6/scale;
  for(const r of Ne){
   if(!kl(r))continue;
   ctx.fillStyle=ctx.strokeStyle=Dd[r.cat][1];
   if(r.txt)paintCadText(ctx,r);
   else if(r.e.hatch){if(r.e.solid)ctx.fill(r.path,'evenodd');else{ctx.save();ctx.clip(r.path,'evenodd');ctx.stroke(r.stripes);ctx.restore()}}
   else{ctx.stroke(r.path);if(r.e.ink)ctx.fill(r.path)}
  }
  const [map,key]=targets[sel.selectedIndex];custom.delete(mapId(key,true));map.set(key,{name:el('name').textContent,url:cvs.toDataURL(),height:h/w*1000,bounds:[x+Ne[0].x0,Ne[0].y1-y,w,h],sourceKey:activeDoc?.key});render()
 }).className='go'
}

const start=btn('kitStart','Soạn bộ · PDF',header);header.insertBefore(start,launch);
const box=make('dialog','kit',document.body);
const style=make('style','kitStyle',document.head);
style.textContent=`
#kit .refPic{break-inside:avoid;margin:6px 0;text-align:center}
#kit .refPic img{display:block;max-height:285px;max-width:100%;margin:auto;cursor:zoom-in}
#kit .refPic.zoom img{max-height:none;cursor:zoom-out}
#kit .summary strong{font-size:14px;overflow-wrap:anywhere}
#kitStart{background:#ffc967;color:#153649;font-weight:bold;border:0}
#kit .struck div{text-decoration:line-through;text-decoration-color:#b6480c}
#kit{width:min(1480px,98vw);max-width:98vw;height:95dvh;max-height:96dvh;padding:0;border:0;border-radius:14px;color:#18394b;background:#eef3f5;font:14px/1.45 Arial,sans-serif}
#kit::backdrop{background:#102739a8}
#kit *{box-sizing:border-box}#kit [hidden]{display:none!important}
#kit button,#kit input,#kit select{font:inherit;color:inherit;background:white;border:1px solid #c4d4dc;border-radius:6px;padding:7px 10px;min-width:0;max-width:100%;white-space:normal;cursor:pointer}
#kit input{cursor:text}#kit input[type=checkbox]{width:18px;height:18px;accent-color:#00796b;cursor:pointer}
#kit .bar,#kit .tools,#kit .line{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#kit .bar{padding:13px 17px;color:white;background:#103345}
#kit .bar strong{font-size:18px;flex:1}#kit .bar button{color:#163d50}
#kit button.go,#kit button[aria-pressed=true]{background:#08695f;color:white;border-color:#08695f}
#kit button:hover{border-color:#089784;box-shadow:0 0 0 1px #089784}
#kit .wrap{display:grid;grid-template-columns:280px minmax(0,1fr);height:calc(100% - 66px)}
#kit .side,#kit .work{overflow:auto;padding:14px}
#kit .side{background:white;border-right:1px solid #d5e1e6}
#kit h2{font-size:19px;margin:0 0 6px}#kit h3{font-size:14px;margin:12px 0 6px}
#kit .grow{flex:1;min-width:100px}#kit .fill{width:100%;margin:4px 0}
#kit .tools{margin:9px 0}#kit .hint,#kit small{font-size:12px;color:#486576;overflow-wrap:anywhere}
#kit .hint{padding:7px 0}#kit .warn{color:#8c4500;background:#fff2d8;padding:6px;border-radius:5px;overflow-wrap:anywhere}
#kit .badge{font-size:12px;background:#dff1ec;padding:3px 6px;border-radius:5px;color:#075b52;font-weight:bold}
#kit .job{display:flex;gap:5px;align-items:center;border-bottom:1px solid #dce6eb;padding:8px 0;background:white;color:#173849;font-weight:normal;white-space:normal;cursor:pointer;overflow-wrap:anywhere}
#kit .job input{flex:none}#kit .job div{flex:1}#kit .job:has(:checked){background:#e6f6f0}
#kit .job input[type=number]{width:55px;padding:4px}#kit .job b{font-size:13px}
#kit .list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(414px,100%),1fr));gap:12px}
#kit .card{border-radius:9px;background:white;padding:14px;border:1px solid #d3e0e6;overflow-wrap:anywhere;min-width:0}
#kit .card.done{border-left:5px solid #088674}
#kit .code{font-size:17px;color:#123c52;font-weight:700;letter-spacing:.2px}
#kit .sketch{display:block;width:100%;background:#f4f8fa;border-radius:5px;padding:7px;margin:8px 0;overflow:auto}
#kit .sketch svg{display:block;width:100%;margin:3px 0;max-height:180px}
#kit .card.big{grid-column:1/-1}#kit .big svg{min-width:800px;max-height:none}
#kit .meta{color:#0b685d;font-weight:bold;margin:6px 0}
#kit .count{width:68px;font-weight:bold;text-align:center}
#kit .status{padding:9px;background:#dcece9;border-radius:7px;overflow-wrap:anywhere;margin:7px 0}
#kit .summary{background:#fff;padding:11px;border-radius:8px}
#kit .empty{padding:22px;background:white;border-radius:9px;line-height:1.7;grid-column:1/-1}
#kit progress{width:100%;accent-color:#067368}#kit .printonly{display:none}
@media(max-width:750px){#kit .wrap{display:block;height:auto}#kit .side{max-height:38vh}#kit .work{overflow:visible}#kit .bar strong{flex-basis:100%}#kit .bar button{font-size:12px;padding:6px}#kit .card{padding:10px}}
@media print{
 @page{size:A4 portrait;margin:11mm}
 html:has(#kit[open]),body:has(#kit[open]){display:block!important;overflow:visible!important;height:auto!important;background:white!important;margin:0}
 body:has(#kit[open])>*:not(#kit){display:none!important}
 #kit[open]{display:block!important;position:static!important;width:100%;max-width:none;height:auto;max-height:none;overflow:visible;margin:0;background:white;font-size:11px}
 #kit::backdrop{background:none}
 #kit .side,#kit .bar,#kit .tools,#kit button,#kit .noPrint,#kit .card select,#kit input{display:none!important}
 #kit .wrap,#kit .work,#kit .list{display:block;overflow:visible;height:auto;padding:0}
 #kit .card{break-inside:avoid;margin-bottom:8px;padding:9px}
 #kit .sketch{overflow:visible;margin:3px 0;padding:0}#kit .sketch svg,#kit .big svg{min-width:0;max-height:75px;margin:2px 0}
 #kit .printonly{display:block}#kit .summary{padding:3px}#kit .code{font-size:14px}
}
`;
box.innerHTML=`
<div class="bar"><strong>MechLens  /  Soạn bộ</strong><button id="kAuto" class="go">Thư mục → PDF</button><button id="kFiles">+ Tệp / ZIP</button><button id="kDir">+ Bổ sung thư mục</button><button id="kSave">Lưu bộ</button><button id="kLoad">Đọc bộ</button><button id="kClose">Đóng ×</button></div>
<input hidden id="kBatch" type="file" multiple webkitdirectory><input hidden id="kBatchFiles" type="file" multiple accept=".dwg,.dxf,.zip"><input hidden id="kFile" type="file" multiple accept=".dwg,.dxf,.zip"><input hidden id="kFolder" type="file" multiple webkitdirectory><input hidden id="kJson" type="file" accept=".json">
<div class="wrap"><div class="side">
<h2>Nguồn bản vẽ</h2><div class="status">Thả thư mục DWG / DXF vào cửa sổ để tự tạo PDF. Mỗi module mặc định 1 bộ. Tải lại sau khi chỉnh số bộ hoặc bỏ dòng BOM.</div><div id="kInfo"></div>
<div class="tools"><button id="kQuick" class="go">Tìm bản lắp</button><button id="kAll">Quét tất cả</button><button id="kStop" hidden>Dừng</button></div>
<progress hidden id="kProgress"></progress><div id="kMsg" class="status" role="status"></div>
<details><summary>Hướng dẫn và tệp lỗi</summary><div class="hint">Tìm bản lắp ưu tiên tên có ASSY, WELD, 000, tổng hoặc lắp. Quét tất cả để đọc cả tệp đặt tên khác. Tích các bản lắp cần soạn rồi điền số bộ. Với file riêng không có bảng kê, dùng Kho cây và gán thủ công. Mọi xử lý ở trên máy.</div><div id="kErrors"></div></details>
<h3>Module cần soạn</h3>
<input id="kModule" class="fill" placeholder="Tìm mã module hoặc đường dẫn">
<div class="tools"><button id="kClear">Bỏ chọn</button><button id="kNew">+ Bộ thủ công</button></div>
<div id="kJobs"></div></div>
<div class="work"><div class="summary"><h2 id="kTitle">Phiếu nhận dạng cây</h2><div id="kReport"></div><div id="kModules"></div><div id="kTally" class="meta"></div>
<div class="hint">Số đo gợi ý là kích thước lớn nhất đọc được, có thể khác chiều dài cây. Chấm cam chỉ tâm tròn trên hình chiếu, có thể trùng giữa các mặt. Đối chiếu DWG trước khi chốt.</div></div>
<div class="tools"><button id="kPick">Phiếu cây</button><button id="kStock">Kho cây</button><button id="kCompare">So sánh (0)</button><select id="kPdfScope" title="Phạm vi in thẻ nhận dạng trong PDF"><option value="bars">Thẻ PDF: Cây + tấm đế</option><option value="all">Thẻ PDF: Mọi chi tiết (cả tấm, bát)</option><option value="shown">Thẻ PDF: Theo bộ lọc đang xem</option></select><button id="kPdf" class="go">Tải PDF tổng hợp</button><button id="kPrint">In / PDF</button><button id="kCsv">Xuất CSV</button></div>
<div class="tools"><input id="kQuery" type="search" class="grow" placeholder="Mã, 50x50x4, M8, ghi chú…"><input id="kLen" style="width:114px" type="number" min="0" placeholder="Dài (mm)"><span>±</span><input id="kTol" style="width:64px" type="number" min="0" value="3" title="Sai lệch khi tìm (mm)">
<input id="kHoles" type="number" min="1" step="1" style="width:126px" placeholder="Số tâm / mặt" title="Lọc số chấm cam trên một hình chiếu. Có thể không nhận hết lỗ."><select id="kType"><option value="all">Mọi thành phần</option><option value="frame">Cây + tấm đế</option><option value="pipe">Cây / ống</option><option value="plate">Tấm / đế</option><option value="issue">Cần đối chiếu</option></select><button id="kReset">Xóa lọc</button></div>
<div id="kResult" class="hint"></div><div id="kList" class="list"></div></div></div>`;
const $=id=>el('k'+id),cad=d=>/^(DWG|DXF)$/.test(d.type),id=d=>d.key;
const data=new Map(),chosen=new Map(),manual=[],picked=new Map(),notes=new Map(),assigned=new Map(),compare=new Map(),failed=new Map();
let mode='pick',working=false,abort=false,shown=[],limit=50;
const codeOf=d=>d.f.name.replace(/\.(dwg|dxf)$/i,'').split(/[_\s(]/)[0].toUpperCase();
const rev=t=>t?.match(/(?:VER(?:SION)?|REV)[._ -]*(\d+(?:\.\d+)?)/i)?.[1]||'';
const normal=t=>fold(t).replace(/[×*]/g,'x').replace(/\s/g,'');
const pipe=/\b(?:PIPE|TUBE|SHS|RHS|CHS|BEAM|PROFILE|ONG|HOP|THANH|CAY)\b/i;
const typeOf=t=>pipe.test(fold(t).replace(/_/g,' '))?'pipe':/plate|tam |de /i.test(fold(t))?'plate':'other';
const project=()=>docs.filter(d=>cad(d)&&(!batchKeys||batchKeys.has(d.key))),lookup=key=>docs.find(d=>id(d)===key)||manual.find(d=>id(d)===key);
const likely=d=>/(?:[-_]000(?:[-_ .]|$)|ASS[YE]|WELD(?:MENT)?[ _-]|MODULE|CUM |LAP|TONG|ASSEMBLY)/i.test(fold(d.f.name))&&!/sheet[ _-]*[2-9]/i.test(d.f.name)&&typeOf(d.f.name)==='other'&&!/BRKT|BKT|COVER, RACK|STIFF/i.test(d.f.name);
const kind=d=>data.get(id(d))?.bom||[];
function textNode(p,tag,t,cls=''){const v=document.createElement(tag);v.textContent=t;v.className=cls;p.append(v);return v}
function num(p,n,min,fn){const v=textNode(p,'input','','count');v.type='number';v.min=min;v.value=n;v.onchange=()=>fn(Math.max(min,Math.floor(+v.value||0)));return v}
function openDrawing(d){if(!d||d.offline||working)return;box.close();openDoc(d)}
function setMode(m){mode=m;limit=50;render()}
function clearFilter(){for(const k of ['Len','Query','Holes'])$(k).value='';$('Type').value='all';limit=50}
function updateJobs(){
 sourceCache.clear();
 const files=project();$('Info').textContent=files.length+' DWG / DXF · '+files.filter(d=>data.has(id(d))).length+' đã đọc';
 $('Errors').replaceChildren();for(const [key,msg] of failed)textNode($('Errors'),'div',(lookup(key)?.path||'')+' · '+msg,'warn');
 const host=$('Jobs');host.replaceChildren();
 const q=fold($('Module').value);
 const jobs=[...manual,...files.filter(d=>chosen.has(id(d))||kind(d).length||likely(d)||q)].filter(d=>fold(d.path).includes(q)).sort((a,b)=>Number(chosen.has(b.key))-Number(chosen.has(a.key))||Number(likely(b))-Number(likely(a))||b.path.localeCompare(a.path,undefined,{numeric:true}));
 for(const d of jobs.slice(0,100)){
  const row=textNode(host,'div','','job'),key=id(d),check=textNode(row,'input','');
  check.type='checkbox';check.checked=chosen.has(key);check.disabled=working;
  const main=textNode(row,'div','');main.title=d.path;
  textNode(main,'b',d.manual?d.path:codeOf(d));textNode(main,'div',(rev(d.f.name)?'v'+rev(d.f.name)+' · ':'')+(data.has(key)?kind(d).length+' dòng':failed.has(key)?'Lỗi':'Chưa đọc')+' · '+d.f.name.slice(codeOf(d).length+1,codeOf(d).length+27),'hint');
  main.onclick=()=>check.click();
  if(check.checked)num(row,chosen.get(key),1,n=>{chosen.set(key,n);render()}).title='Số bộ cần lắp';
  check.onchange=async()=>{
   if(check.checked){chosen.set(key,1);clearFilter();mode='pick';await scan([d],true)}
   else{chosen.delete(key);updateJobs();render()}
  }
 }
 if(!jobs.length)textNode(host,'div','Chưa có bản lắp phù hợp. Nạp tệp hoặc gõ một phần tên để chọn thủ công.','hint');
 if(jobs.length>100)textNode(host,'small','Gõ thêm để thu hẹp danh sách.');
}
const product=t=>String(t||'').match(/\((\d{7,})\)/)?.[1]||'';
// v21 · chọn tệp theo khung tên, số part, tên gần đúng; hình tách từ bản lắp
const verOf=d=>rev(d.f.name)||data.get(d.key)?.title?.ver||'';
const titleOf=d=>data.get(d.key)?.title||{};
const words=t=>new Set(fold(String(t||'')).toUpperCase().replace(/\.(DWG|DXF)$/,'').replace(/\(\d{7,}\)/g,' ').replace(/(?:VER(?:SION)?|REV)[._ -]*\d+(?:\.\d+)?/g,' ').replace(/^[A-Z0-9]+-[-A-Z0-9]+_/,'').split(/[^A-Z0-9]+/).filter(w=>w.length>1&&!/^(SKID|ASSY|WELD|SHEET|US)$/.test(w)));
const GENERIC_PART_WORD=/^(?:PLATE|BASE|BRACKET|BKT|COVER|FRAME|TOP|MID|REAR|FRONT|SIDE|LH|RH|RACK|MECH|PANEL|PNL|MOUNT|SUB|GASKET|STIFF|SUPT|SUPPORT|LOWER|UPPER|INNER|OUTER)$/;
const tailNo=c=>String(c||'').match(/(\d{2,}(?:-[A-Z0-9]+)?)$/i)?.[1]?.toUpperCase()||'';
function similar(row){
 const want=words(row.desc);if(want.size<2||typeOf(row.desc)==='pipe')return [];
 const claimed=new Set();
 for(const d of project())for(const b of kind(d)){if(b.code)claimed.add(b.code);if(b.alt)claimed.add(b.alt)}
 const scored=[],own=new Set(row.uses.map(u=>codeOf(u.d))),wantPart=product(row.desc),wantTail=tailNo(row.code);
 for(const d of project()){
  const dc=codeOf(d),tc=titleOf(d).code||'';
  if(likely(d)||own.has(dc)||row.uses.some(u=>u.d===d))continue;
  if(dc!==row.code&&(claimed.has(dc)||tc&&claimed.has(tc)))continue;
  const dp=product(d.f.name);if(wantPart&&dp&&wantPart!==dp)continue;
  const have=words(d.f.name);let same=0,specific=0;
  for(const w of want)if(have.has(w)){same++;if(!GENERIC_PART_WORD.test(w))specific++}
  const sameTail=wantTail&&tailNo(dc)===wantTail;
  if(!specific&&!sameTail)continue;
  const score=same/(want.size+have.size-same)+(sameTail?.15:0);
  if(score>=.76&&same>=want.size-1&&typeOf(d.f.name)===typeOf(row.desc))scored.push([score,d])
 }
 return scored.sort((a,b)=>b[0]-a[0]).slice(0,3).map(v=>v[1])
}
function autoOmit(d){for(const b of kind(d))if(b.struck||b.replaced)omit.add(itemId(d,b))}
function offReason(d,b){
 if(!omit.has(itemId(d,b)))return '';
 return b.struck?'Tự bỏ · '+b.struck:b.replaced?'Tự bỏ'+(b.replaceRev?' (có Δ'+b.replaceRev+', kiểm tra)':'')+' · thay bằng #'+b.replaced:'Đã bỏ khỏi phiếu'
}
const slotAngle=s=>{const [a,b,c,e]=s.line;return (Math.atan2(e-b,c-a)*180/Math.PI+360)%180};
function sheetSlots(sh,main){return sh===main?slotList(main,false):data.get(sh.key)?.assembly?.slots||[]}
function allSlotsOf(d){
 adoptSheets();
 const out=slotList(d,false).map(s=>[d,s]);
 for(const sh of sheetsOf(d))for(const s of data.get(sh.key)?.assembly?.slots||[])out.push([sh,s]);
 return out
}
function estimateLength(sh,main,slot,rows){
 const refs=[];
 for(const s of sheetSlots(sh,main)){
  if(!s.band||!s.len||s===slot)continue;
  const r=rows.find(r=>r.doc&&relevant(r,main,s)),a=r&&data.get(r.doc.key),real=lenOf(a);
  const diff=Math.abs(slotAngle(s)-slotAngle(slot));
  if(real>0&&Math.min(diff,180-diff)<1.8)refs.push(s.len/real)
 }
 if(!refs.length)return 0;
 refs.sort((a,b)=>a-b);
 return Math.round(slot.len/refs[Math.floor(refs.length/2)])
}
function extracted(row,rows){
 const found=[];
 for(const u of row.uses)for(const [sh,s] of allSlotsOf(u.d))if(s.view&&s.code===row.code&&(!s.no||!u.no||String(s.no)===String(u.no)))found.push([sh,u.d,s]);
 if(!found.length)return null;
 found.sort((a,b)=>b[2].len-a[2].len);
 const [sh,main,s]=found[0],est=estimateLength(sh,main,s,rows);
 const where=codeOf(main)+(sh!==main?' ('+(sh.f.name.match(/sheet[ _-]*\d+/i)?.[0]||'tờ phụ')+')':'')+(s.no?' #'+s.no:'');
 return {views:found.slice(0,2).map(([,,x])=>x.view),dims:est?[est]:[],estLen:est,unit:4,extracted:true,
  notes:'Hình tách từ bản lắp '+where+(est?' · dài ≈ '+est+' mm (ước lượng theo cây cùng hướng)':' · chưa đủ cây tham chiếu để ước lượng chiều dài')}
}
function fileChecks(row){
 const d=row.doc,t=d&&titleOf(d);
 if(!t)return '';
 const out=[];
 if(t.code&&t.code!==codeOf(d)&&t.code!==row.code&&t.code!==row.alt)out.push('Khung tên ghi '+t.code);
 if(t.ver&&rev(row.desc)&&t.ver!==rev(row.desc))out.push('Khung tên VER '+t.ver);
 return out.join(' · ')
}
function revSummary(d){
 const a=data.get(d.key);if(!a)return '';
 const t=a.title||{},last=a.revs?.at(-1),marked=kind(d).filter(b=>b.revMark).length,struck=kind(d).filter(b=>b.struck).length,repl=kind(d).filter(b=>b.replaced).length;
 return [t.ver&&'VER '+t.ver+(t.date?' · '+t.date:''),last&&('Sửa đổi '+last.rev+(last.desc?' '+last.desc:'')),marked&&marked+' dòng có dấu sửa đổi',struck&&struck+' dòng gạch bỏ',repl&&repl+' dòng bị thay'].filter(Boolean).join(' · ')
}
// Tờ lắp phụ (Sheet 2…) không có BOM: số gọi tra theo BOM của tờ chính cùng mã
function sheetsOf(d){
 if(!d||d.manual||!kind(d).length)return [];
 return project().filter(s=>s!==d&&codeOf(s)===codeOf(d)&&rev(s.f.name)===rev(d.f.name)&&!kind(s).length&&data.get(s.key)?.assembly?.slots?.length)
}
function parentOf(s){return [...chosen.keys()].map(lookup).find(d=>d&&sheetsOf(d).includes(s))}
function adoptSheets(){
 for(const key of chosen.keys()){
  const d=lookup(key);if(!d)continue;
  const subs=sheetsOf(d);
  for(const s of subs){
   const a=data.get(s.key).assembly;
   for(const slot of a.slots){
    if(slot.sheetOf===d.key)continue;
    const b=kind(d).find(b=>String(b.no)===String(slot.no));
    slot.code=b?.code;slot.sheetOf=d.key;
    if(!b||!/PIPE|TUBE|SHS|RHS|PROFILE|CHANNEL|ANGLE/i.test(b.desc||'')){delete slot.band;delete slot.view;delete slot.len;if(slot.band===undefined&&b)slot.line=[...slot.point,...slot.point]}
   }
   a.slots=a.slots.filter(x=>x.code)
  }
  // Nếu dòng từng bị đoán là "replaced" trên tờ 1 nhưng lại có số gọi thật trên tờ phụ thì khôi phục ngay
  for(const b of kind(d))if(b.replaced&&subs.some(sh=>(data.get(sh.key)?.assembly?.slots||[]).some(x=>x.code===b.code&&String(x.no)===String(b.no)))){
   omit.delete(itemId(d,b));delete b.replaced;delete b.replaceRev
  }
 }
}
function sheetPins(d,b){
 adoptSheets();const out=[];
 for(const s of sheetsOf(d))for(const slot of data.get(s.key).assembly.slots)if(slot.code===b.code&&String(slot.no)===String(b.no))out.push(slot);
 return out
}
// Nhận dạng cây & chi tiết: hình 3D (trục đo trên bản lắp + tờ phụ) + 2D (bản chi tiết), mốc lỗ từ đầu cây, cây dễ nhầm
function asmView(r){
 let best=null,pinOnly=null;
 for(const u of r.uses)for(const [sh,s] of allSlotsOf(u.d)){
  if(s.code!==r.code||(s.no&&u.no&&String(s.no)!==String(u.no)))continue;
  const where=codeOf(u.d)+(sh!==u.d?' ('+(sh.f.name.match(/sheet[ _-]*\d+/i)?.[0]||'tờ phụ')+')':'')+(s.no?' #'+s.no:'');
  if(s.view&&(!best||(s.len||0)>(best.slot.len||0)))best={view:s.view,where,d:sh,main:u.d,slot:s};
  else if(!pinOnly&&s.point&&data.get(sh.key)?.assembly?.path)pinOnly={view:null,where,d:sh,main:u.d,slot:s}
 }
 return best||pinOnly
}
function holeText(a){const v=(a?.views||[]).filter(v=>!v.extracted&&!v.whole);return v.length?v.map(v=>v.marks.filter(m=>!m[4]).length).join(' / '):''}
function matchDim(dims,val){return (dims||[]).filter(x=>Math.abs(x-val)<=val*.022).sort((x,y)=>Math.abs(x-val)-Math.abs(y-val))[0]||val}
function autoUnitFactor(a){return a?.scaleModel?.base||({1:25.4,2:304.8,4:1,5:10,6:1000})[a?.unit]||1}
function plateDims(a){
 if(!a||a.extracted)return '';
 const pv=(a.views||[]).find(v=>v.plate&&v.span>0&&v.spanY>0);
 if(!pv)return '';
 const uf=autoUnitFactor(a);
 const w=Math.round(matchDim(a.dims,pv.span*uf)),h=Math.round(matchDim(a.dims,pv.spanY*uf));
 return w>0&&h>0?w+'×'+h+' mm':''
}
function holeProfile(a){
 if(!a||a.extracted)return null;
 const uf=autoUnitFactor(a),L=lenOf(a);
 const faces=(a.views||[]).filter(v=>!v.whole&&!v.extracted&&v.span>0);
 let best=null;
 for(const [fi,v] of faces.entries()){
  const vis=(v.marks||[]).filter(m=>!m[4]);if(!vis.length)continue;
  const rawSpan=v.span*uf,vLen=L>0&&Math.abs(rawSpan-L)<=L*.03?L:matchDim(a.dims,rawSpan);
  const scale=vLen/(v.span||1);
  const xs=vis.map(m=>Math.max(0,Math.min(vLen,m[2]*scale))).sort((x,y)=>x-y);
  const stations=[];
  for(const x of xs)if(!stations.length||x-stations[stations.length-1]>=1.8)stations.push(Math.round(x));
  if(!stations.length)continue;
  const left=stations[0],right=Math.max(0,Math.round(vLen)-stations[stations.length-1]);
  const asym=Math.abs(left-right)>=4;
  const cand={fi,v,vLen:Math.round(vLen),left,right,asym,stations};
  if(!best||cand.stations.length>best.stations.length||(cand.stations.length===best.stations.length&&cand.asym&&!best.asym))best=cand
 }
 if(!best)return null;
 const st=best.stations.length<=6?best.stations.join(', '):best.stations.slice(0,3).join(', ')+' … '+best.stations.slice(-2).join(', ');
 best.short='Mép→lỗ '+best.left+'/'+best.right+' mm'+(best.asym?' (lệch đầu)':'');
 best.detail=(best.asym?'↺ Lệch đầu: ':'')+'Mép→lỗ trái '+best.left+' / phải '+best.right+' mm · X: '+st;
 return best
}
function traits(r){
 const m=meta(r),a=m.a,t=r.doc&&titleOf(r.doc),out=[];
 out.push('Mã bản vẽ '+(t?.code||r.code)+(t?.ver?' · VER '+t.ver:rev(r.desc)?' · VER '+rev(r.desc):'')+(t?.date?' · '+t.date:''));
 if(m.size)out.push('Tiết diện '+m.size);
 const pd=!m.size&&plateDims(a),len=lenOf(a);
 if(m.tag.length)out.push('Dài đã xác nhận '+m.tag.length+' mm');
 else if(pd)out.push('Khổ ≈ '+pd);
 else if(a?.extracted&&a.estLen)out.push('Dài ≈ '+a.estLen+' mm (ước lượng)');
 else if(len)out.push('Dài ≈ '+Math.round(len)+' mm');
 const h=holeText(a);if(h)out.push('Tâm lỗ theo mặt '+h);
 const hp=holeProfile(a);if(hp)out.push(hp.short);
 if(a?.notes)out.push(a.notes);
 if(product(r.desc))out.push('Part '+product(r.desc));
 return out
}
function lookAlikes(r,rows){
 const m=meta(r),len=lenOf(m.a);if(!m.size||!len||m.a.extracted)return '';
 const h0=holeText(m.a)||'0',hp0=holeProfile(m.a),out=[];
 let needOffset=false;
 for(const o of rows){
  if(o===r)continue;const n=meta(o);if(n.size!==m.size||!n.a||n.a.extracted)continue;
  const l2=lenOf(n.a);
  if(l2&&Math.abs(l2-len)<=5){
   const h2=holeText(n.a)||'0',hp2=holeProfile(n.a);
   if(h2===h0&&hp0&&hp2&&(Math.abs(hp0.left-hp2.left)>=2||Math.abs(hp0.right-hp2.right)>=2||hp0.stations.join()!==hp2.stations.join())){
    needOffset=true;out.push(o.code+' (cùng lỗ '+h2+', mép→lỗ '+hp2.left+'/'+hp2.right+' mm)')
   }else out.push(o.code+' (lỗ '+h2+(hp2&&h2===h0?', mép '+hp2.left+'/'+hp2.right:'')+')')
  }
 }
 return out.length?'Dễ nhầm với '+out.slice(0,2).join(', ')+(out.length>2?' +'+(out.length-2):'')+' · phân biệt bằng '+(needOffset?'khoảng cách lỗ tới đầu cây':'số lỗ'):''
}
// v22: length = the drawing's own dimension when it agrees with the view span (span is the drawn outline, often a few mm over)
function lenOf(a){
 if(!a||a.extracted)return 0;
 const uf=autoUnitFactor(a),s=Math.max(0,...(a.views||[]).map(v=>(v.span||0)*uf));if(!s)return a.dims?.[0]||0;
 const d=(a.dims||[]).filter(x=>Math.abs(x-s)<=s*.02).sort((x,y)=>Math.abs(x-s)-Math.abs(y-s))[0];
 return d||s
}
// short part name for the card: no code, no section numbers, no SAP number, no version
function shortName(r){
 return describe(r).replace(r.code,'').replace(/\(\d{6,}\)/g,'').replace(/_?VER\s*\d+(\.\d+)?/ig,'')
  .replace(/(\d+(\.\d+)?\s*[X×]\s*){1,2}\d+(\.\d+)?/i,'').replace(/^[\s_,-]+|[\s_,-]+$/g,'').replace(/\s*,\s*/g,', ').replace(/\s{2,}/g,' ')
}

let workList=[];

const sourceCache=new Map();
function sources(row){
 const v=rev(row.desc),token=row.code+'|'+(row.alt||'')+'|'+v+'|'+product(row.desc)+'|'+row.uses.map(u=>u.d.key).join('~');
 if(sourceCache.has(token))return sourceCache.get(token);
 const byCode=c=>project().filter(d=>codeOf(d)===c||d.f.name.replace(/\.(dwg|dxf)$/i,'').toUpperCase()===c||titleOf(d).code===c);
 let via='',match=row.alt?byCode(row.alt):[];
 if(match.length)via='alt';else match=byCode(row.code);
 if(!match.length&&product(row.desc)){match=project().filter(d=>product(d.f.name)===product(row.desc)&&!likely(d));if(match.length)via='part'}
 if(!match.length){match=similar(row);if(match.length)via='name'}
 let eligible=via==='name'?[]:v?match.filter(d=>verOf(d)===v):match;
 const part=product(row.desc);
 if(part&&eligible.some(d=>product(d.f.name)))eligible=eligible.filter(d=>product(d.f.name)===part);
 let scoped=false;
 if(eligible.length>1){
  const folders=row.uses.map(u=>codeOf(u.d).match(/(?:^|-)(\d+-\d{3}(?:-\d+)?)(?:-[a-z]+)?$/i)?.[1]);
  const relevant=eligible.filter(d=>folders.some(folder=>folder&&d.path.split('/').includes(folder)));
  if(relevant.length&&folders.every(folder=>relevant.some(d=>d.path.split('/').includes(folder)))){eligible=relevant;scoped=true}
 }
 const exact=[];
 function identical(a,b){
  if(!a||!b||a.length!==b.length)return false;
  for(let j=0;j<a.length;j++)if(a[j]!==b[j])return false;
  return true
 }
 for(const d of eligible)if(!exact.some(o=>(o.copyId&&o.copyId===d.copyId)||identical(o.raw,d.raw)))exact.push(d);
 let latest=null;
 if(exact.length>1){
  const dated=exact.map(d=>[d,titleOf(d).date||'']).sort((a,b)=>b[1].localeCompare(a[1]));
  if(dated[0][1]&&dated[0][1]>dated[1][1])latest=dated[0][0]
 }
 const result={match,exact,scoped,via,latest};sourceCache.set(token,result);return result
}
function rowsForPick(){
 adoptSheets();
 const map=new Map();
 for(const [key,mult] of chosen){
  const d=lookup(key);if(!d)continue;
  for(const b of kind(d)){
   if(omit.has(itemId(d,b)))continue;
   const token=b.code+'|'+rev(b.desc),k=token+(product(b.desc)&&batchKeys?'|'+product(b.desc):'')+(b.file?'|'+b.file:'');
   if(!map.has(k))map.set(k,{...b,key:k,qty:0,uses:[],issuesSet:new Set(),infoSet:new Set()});
   const row=map.get(k);
   for(const f of reviewIssue(d,b))row.issuesSet.add(f);
   for(const f of reviewInfo(d,b))row.infoSet.add(f);
   row.qty+=b.qty*mult;row.uses.push({d,qty:b.qty*mult,no:b.no})
  }
 }
 for(const row of map.values()){
  const {match,exact,scoped,via,latest}=sources(row);row.options=match;row.scoped=scoped&&!assigned.get(row.key);
  row.doc=lookup(assigned.get(row.key)||row.file)||(exact.length===1?exact[0]:latest);
  row.via=assigned.get(row.key)?'':row.doc===latest&&latest?'latest':via;
  if(!row.doc&&exact.length>1){
   const a=data.get(exact[0].key);
   const signature=v=>JSON.stringify([v?.views,v?.dims,v?.unit,v?.notes]);
   if(a?.views?.length&&exact.every(d=>signature(data.get(d.key))===signature(a)))row.preview=a;
   const copy=d=>Number(/(?:_\d|\(\d\)|copy|sao)\.(?:dwg|dxf)$/i.test(d.f.name));
   if(row.preview&&exact.every(d=>JSON.stringify(titleOf(d))===JSON.stringify(titleOf(exact[0])))){row.doc=[...exact].sort((x,y)=>copy(x)-copy(y)||x.path.length-y.path.length)[0];row.preview=null;row.via='twin'}
  }
  let baseIssue=!row.doc?(match.length?exact.length?(row.preview?'Hình trích trùng nhau, cần chọn tệp gốc':'Nhiều tệp trùng mã và phiên bản'):'Khác phiên bản hoặc số bản vẽ':'Thiếu tệp chi tiết'):failed.get(row.doc.key)||(!data.has(row.doc.key)?'Chưa đọc chi tiết':rev(row.desc)&&rev(row.doc.f.name)&&rev(row.doc.f.name)!==rev(row.desc)?'Tệp gán tay khác phiên bản':'');
  if(!row.doc&&row.via==='name')baseIssue='Thiếu tệp đúng mã · Gợi ý: '+match.map(d=>d.f.name).slice(0,2).join(' / ');
  const viaNote=row.via==='alt'?'Dùng mã mô tả '+row.alt:row.via==='part'?'Ghép theo số part '+product(row.desc):row.via==='latest'?'Chọn bản mới nhất '+titleOf(row.doc).date:row.via==='twin'?'Đã gộp tệp trùng':'';
  if(viaNote)row.infoSet.add(viaNote);
  row.info=[...row.infoSet].join(' · ');
  row.issue=[baseIssue,fileChecks(row),...row.issuesSet].filter(Boolean).join(' · ');
 }
 const list=[...map.values()];
 for(const row of list)if(!row.doc&&!row.preview)row.preview=extracted(row,list);
 return list
}
function stockRows(){
 const uses=new Map();
 for(const d of [...project(),...manual])for(const b of kind(d)){
  if(!uses.has(b.code))uses.set(b.code,[]);
  uses.get(b.code).push({d,no:b.no,qty:b.qty,version:rev(b.desc)})
 }
 return project().filter(d=>!likely(d)||typeOf(d.f.name)!=='other').map(d=>({code:codeOf(d),key:'stock|'+id(d),doc:d,desc:d.f.name,qty:0,uses:(uses.get(codeOf(d))||[]).filter(u=>!u.version||u.version===rev(d.f.name)),issue:failed.get(id(d))||(!data.has(id(d))?'Chưa đọc chi tiết':'')}))
}
async function scan(files,follow=false){
 if(working||busy)return;working=true;abort=false;
 $('Stop').hidden=$('Progress').hidden=false;
 for(const k of ['All','Quick','Files','Dir','Load','New','Clear'])$(k).disabled=true;
 updateJobs();let n=0;
 const batch=async arr=>{
  const queue=[...new Set(arr)].filter(d=>d&&!d.manual&&!d.offline&&!data.has(id(d)));
  if(!queue.length)return;
  $('Progress').max=queue.length;$('Progress').value=0;
  let cursor=0,done=0;
  const threads=Math.min(POOL_MAX,queue.length);
  const workerLoop=async()=>{
   while(!abort){
    const idx=cursor++;if(idx>=queue.length)break;
    const d=queue[idx];
    $('Msg').textContent=(done+1)+' / '+queue.length+(threads>1?' ('+threads+' luồng)':'')+' · '+d.f.name;
    try{const summary=await processCad(d.f,d.type==='DWG','kit');if(!abort){data.set(id(d),summary);autoOmit(d);failed.delete(id(d));n++}}
    catch(e){if(!abort)failed.set(id(d),e.message)}
    $('Progress').value=++done;
    if(done%12===0)await yieldCad()
   }
  };
  await Promise.all(Array.from({length:threads},workerLoop))
 };
 try{
  await batch(files);
  if(follow&&!abort)await batch(rowsForPick().map(r=>r.doc));
 }finally{
  trimCadPool();
  working=false;$('Progress').hidden=$('Stop').hidden=true;
  for(const k of ['All','Quick','Files','Dir','Load','New','Clear'])$(k).disabled=false;
  $('Msg').textContent=(abort?'Đã dừng. ':'')+'Đọc thêm '+n+' tệp · '+failed.size+' lỗi. '+(chosen.size?'Kiểm tra số bộ và phiên bản.':'Tích module để ghép chi tiết.');
  updateJobs();render()
 }
}
const describe=r=>r.desc||r.doc?.f.name||r.code;
function meta(r){
 const a=data.get(r.doc?.key)||r.preview,tag=notes.get(r.doc?.key||r.key)||{},t=describe(r);
 const size=t.match(/\d+(?:[.,]\d+)?(?:\s*[x×*]\s*\d+(?:[.,]\d+)?){1,2}/i)?.[0];
 const length=tag.length||a?.dims?.[0];
 return {a,tag,size,length,type:typeOf(t),text:[size,tag.length?'Dài đã nhập '+length+' mm':length?'Số đo gợi ý '+length+(a.unit===4?' mm':' (kiểm tra đơn vị)'):'',a?.notes].filter(Boolean).join(' · ')}
}
function sketch(p,views){
 const wrap=textNode(p,'div','','sketch');
 for(const v of views){
  if(!/^[MZ0-9., e+-]+$/.test(v.path)||!Number.isFinite(v.height))continue;
  const h=Math.max(10,v.height);
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','-10 -10 1020 '+(h+20));
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',v.path);path.setAttribute('stroke','#153d55');path.setAttribute('fill','none');path.setAttribute('stroke-width','1.6');svg.append(path);
  for(const [x,y,,,hidden] of v.marks){
   const c=document.createElementNS(ns,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',4.5);
   if(hidden){c.setAttribute('fill','none');c.setAttribute('stroke','#cc500d');c.setAttribute('stroke-dasharray','2 2')}else c.setAttribute('fill','#cc500d');svg.append(c)
  }
  wrap.append(svg)
 }
 textNode(wrap,'small',views[0].whole?'Toàn tờ thu nhỏ':views.length+' dải hình chiếu tự chọn'+(views.some(v=>v.marks.length)?' · Tâm lỗ thấy được từ trên xuống '+views.map(v=>v.marks.filter(m=>!m[4]).length||'–').join(' / ')+' (vòng nét đứt = lỗ khuất)':'')+' · Không theo tỉ lệ'+(views.some(v=>v.limited)?' · Đã giảm nét':''));
 wrap.onclick=()=>p.classList.toggle('big');wrap.title='Bấm để phóng to hoặc thu gọn'
}
function usage(r){return r.uses.map(u=>(u.d.manual?u.d.path:codeOf(u.d))+(u.no?' #'+u.no:'')+' × '+u.qty).join('  /  ')}
function promptRowMark(r){
 const k=r.doc?.key||r.key;if(!k)return;
 const tag=notes.get(k)||{};
 const l=prompt('Chiều dài thực đã kiểm tra (mm). Để trống nếu chưa xác nhận.',tag.length||'');if(l===null)return;
 const mm=Number(l.replace(',','.'));if(l&&(!Number.isFinite(mm)||mm<=0))return alert('Chiều dài phải là số dương.');
 const note=prompt('Ví dụ: mặt có 3 lỗ, đầu vát bên trái, kệ B2',tag.note||'');if(note===null)return;
 notes.set(k,{length:mm,note});render()
}
function toggleRowCompare(r){
 const d=r.doc,k=d?.key||r.key;if(!k)return;
 const a=(d&&data.get(d.key))||r.preview;
 if(compare.has(k))compare.delete(k);else compare.set(k,r);
 if(d&&!a)scan([d]);else render()
}
function openCardCtxMenu(ev,r,anchorEl){
 const d=r.doc,rowKey=d?.key||r.key,a=(d&&data.get(d.key))||r.preview;
 const hasAsm=r.uses.some(u=>!u.d.manual&&!u.d.offline);
 const rect=anchorEl?.getBoundingClientRect();
 const cx=rect?rect.right-8:(ev?.clientX??window.innerWidth/2),cy=rect?rect.bottom+4:(ev?.clientY??window.innerHeight/2);
 openCtxMenu(cx,cy,{
  title:r.code,
  sub:r.qty?'SL '+r.qty:(mode==='stock'?'Kho cây':'So sánh'),
  items:[
   {label:'Vị trí lắp & khoảng cách lỗ',icon:'📍',run:()=>openLinks(r)},
   hasAsm&&{label:'Phóng tới vị trí trên bản lắp 2D',icon:'🔍',run:()=>focusRowOnAssembly(r)},
   d&&!d.offline&&{label:'Mở & đo chi tiết trên bàn vẽ 2D',icon:'📐',run:async()=>{box.close();await openDoc(d);if(li!=='measure')el('measure').click()}},
   d&&!d.offline&&{label:a?'Mở tệp DWG/DXF chi tiết gốc':'Đọc hình chi tiết',icon:'📂',run:()=>a?openDrawing(d):scan([d])},
   'sep',
   rowKey&&{label:compare.has(rowKey)?'Đang trong bảng So sánh (Bỏ chọn)':'Thêm vào bảng So sánh',checked:compare.has(rowKey),run:()=>toggleRowCompare(r)},
   rowKey&&{label:'Ghi dấu chiều dài thực & ghi chú kệ…',icon:'✎',run:()=>promptRowMark(r)},
   manualPics.has(r.key)&&{label:'Bỏ hình vùng đã gắn',icon:'✕',danger:true,run:()=>{manualPics.delete(r.key);render()}},
   mode==='stock'&&d&&{label:'Thêm chi tiết vào bộ thủ công',icon:'➕',run:()=>{
    const dest=manual.filter(m=>chosen.has(m.key));
    if(dest.length!==1)return alert('Hãy tạo hoặc chọn đúng một bộ thủ công ở cột module.');
    const b=kind(dest[0]),item=b.find(v=>v.file===d.key);
    if(item)item.qty++;else b.push({code:r.code,desc:r.desc,qty:1,file:d.key});
    updateJobs();$('Msg').textContent='Đã thêm '+r.code+' vào '+dest[0].path+'.';render()
   }},
   mode==='pick'&&r.file&&r.uses.length===1&&{label:'Bớt 1 chi tiết / bộ',icon:'−',danger:true,run:()=>{
    const b=kind(r.uses[0].d),j=b.findIndex(v=>v.file===r.file);if(j>=0&&--b[j].qty<=0)b.splice(j,1);updateJobs();render()
   }},
   'sep',
   {label:'Sao chép mã & thông số chi tiết',icon:'📋',run:()=>copyText(r.code+' · '+traits(r).join(' · '),'Đã sao chép thông số '+r.code+'.')}
  ]
 })
}
function rowCard(r){
 const {a,tag,size,length,type,text}=meta(r),d=r.doc,card=textNode($('List'),'section','','card'),top=textNode(card,'div','','line');
 const goal=r.qty;
 const anchor=action(top,r.code,()=>openLinks(r));anchor.className='code grow linked';anchor.title='Xem vị trí lắp và khoảng cách lỗ · Chuột phải: thêm tính năng';textNode(top,'span',r.code,'printonly code');
 if(rev(describe(r)))textNode(top,'span','v'+rev(describe(r)),'badge');
 if(compare.has(d?.key||r.key))textNode(top,'span','⚖ So sánh','badge noPrint');
 if(goal)textNode(top,'b','SL '+goal);
 const title=describe(r).replace(r.code,'').replace(/^_/,'');
 if(title)textNode(card,'div',title,'hint');
 textNode(card,'div',traits(r).join(' · '),'meta');
 const hp=holeProfile(a);if(hp)textNode(card,'div',hp.detail,hp.asym?'warn':'status');
 const alike=lookAlikes(r,workList||[]);if(alike)textNode(card,'div',alike,'status');
 if(r.info)textNode(card,'small',r.info,'hint');
 if(r.issue)textNode(card,'div',r.issue,'warn');
 if(r.scoped)textNode(card,'small','Ưu tiên thư mục trùng số module. Kiểm tra đường dẫn trước khi nhặt.','hint');
 if(r.options?.length>1||r.issue&&r.options?.length){
  const select=textNode(card,'select','','fill noPrint');select.add(new Option('Chọn đúng tệp…',''));
  for(const o of r.options)select.add(new Option(o.path,id(o)));
  select.value=d?.key||'';select.onchange=()=>{assigned.set(r.key,select.value);picked.delete(r.key);scan([lookup(select.value)])}
 }
 if(d){const info=textNode(card,'small',d.path.split('/').slice(-2).join('/'),'noPrint');info.title=d.path}
 if(manualPics.has(r.key)){picture(card,manualPics.get(r.key))}
 else if(a?.views?.length){textNode(card,'small',r.doc?'2D · bản chi tiết':'Hình chiếu tách từ bản lắp (thiếu DWG chi tiết)','badge');sketch(card,a.views)}
 const iso=asmView(r);if(iso?.view){textNode(card,'small','3D · hình trục đo cắt từ bản lắp '+iso.where,'badge');sketch(card,[iso.view])}
 else if(iso)textNode(card,'small','Đã định vị trên bản lắp '+iso.where,'badge');
 else if(a)textNode(card,'div','Chưa tách được mặt dài trên bản lắp. Mở tệp gốc để kiểm tra.','hint');
 if(a?.dims?.length)textNode(card,'div','Kích thước ghi trên hình · '+a.dims.slice(0,6).join('  /  '),'hint');
 if(tag.note)textNode(card,'div','Ghi chú · '+tag.note,'meta');
 if(r.uses.length)textNode(card,'div','Dùng cho · '+usage(r));
 const tools=textNode(card,'div','','tools');
 action(tools,'Vị trí & lỗ',()=>openLinks(r));
 if(r.uses.some(u=>!u.d.manual&&!u.d.offline))action(tools,'Phóng trên bản lắp',()=>focusRowOnAssembly(r));
 if(d&&!d.offline&&!a)action(tools,'Đọc hình',()=>scan([d]));
 if(mode==='stock'&&d)action(tools,'Thêm vào bộ',()=>{
  const dest=manual.filter(m=>chosen.has(m.key));
  if(dest.length!==1)return alert('Hãy tạo hoặc chọn đúng một bộ thủ công ở cột module.');
  const b=kind(dest[0]),item=b.find(v=>v.file===d.key);
  if(item)item.qty++;else b.push({code:r.code,desc:r.desc,qty:1,file:d.key});
  updateJobs();$('Msg').textContent='Đã thêm '+r.code+' vào '+dest[0].path+'.';render()
 });
 const more=action(tools,'⋯',ev=>openCardCtxMenu(ev,r,more));
 more.className='moreBtn noPrint';more.title='Tính năng phụ: Ghi dấu, So sánh, Mở DWG/DXF (Chuột phải)';
 card.oncontextmenu=ev=>{
  if(ev.target.matches('input,select,textarea'))return;
  ev.preventDefault();openCardCtxMenu(ev,r)
 }
}
function render(){
 $('Title').textContent=mode==='pick'?'Phiếu nhận dạng cây':mode==='stock'?'Tra ngược từ cây ngoài xưởng':'Đối chiếu hình và số đo';
 $('Compare').textContent='So sánh ('+compare.size+')';
 for(const k of ['Pick','Stock','Compare'])$(k).setAttribute('aria-pressed',String(k.toLowerCase()===mode));
 const uses=$('Modules');uses.replaceChildren();reportBatch();
 for(const [key,n] of chosen){
  const d=lookup(key);if(!d)continue;
  const line=textNode(uses,'div','','line');
  textNode(line,'strong',n+' × '+d.f.name);
  if(!d.manual&&!d.offline)action(line,'Mở bản lắp',()=>openDrawing(d));
  if(kind(d).length)action(line,'Xem vị trí',()=>openLinks(rowsForPick().find(v=>belongs(v,d)&&meta(v).type==='pipe')||rowsForPick().find(v=>belongs(v,d)),key));
  if(kind(d).length)showBOM(uses,d,n);
  if(refs.has(key)){picture(uses,refs.get(key));uses.lastElementChild.querySelector('img').onclick=()=>openLinks(undefined,key);action(uses,'Bỏ hình lắp',()=>{refs.delete(key);custom.delete(mapId(key,true));render()})}
  if(!kind(d).length)textNode(line,'small',d.manual?'Chuyển sang Kho cây để thêm chi tiết.':'Chưa thấy bảng kê. Kiểm tra tờ khác hoặc tạo bộ thủ công.','warn')
 }
 if(mode==='pick'&&chosen.size){
  if(Oe&&De==='dxf')capture();
  else textNode(uses,'small','Để gắn hình, mở bản vẽ → Khoanh vùng → Soạn bộ → Gắn vùng đã khoanh.','noPrint')
 }
 let rows=mode==='pick'?rowsForPick():mode==='stock'?stockRows():[...compare.values()];workList=rows;
 
 const q=fold($('Query').value).trim().split(/\s+/).map(normal),filter=$('Type').value,len=+$('Len').value,tol=Math.max(0,+$('Tol').value);
 shown=rows.filter(r=>{
  const m=meta(r),hay=normal([r.code,describe(r),r.doc?.path,usage(r),m.text,m.tag.note,m.a?.dims,m.a?.features].join(' '));
  return (!$('Holes').value||m.a?.views?.some(v=>v.marks.length===+$('Holes').value))&&q.every(t=>hay.includes(t))&&(!len||m.length&&Math.abs(m.length-len)<=tol)&&(filter==='all'||filter==='frame'&&(m.type==='pipe'||/BASE[ _-]*PLATE|TAM DE/i.test(fold(describe(r))))||filter===m.type||filter==='issue'&&r.issue||filter==='missing'&&(picked.get(r.key)||0)<r.qty)
 });
 const total=rows.reduce((v,r)=>v+r.qty,0),done=rows.reduce((v,r)=>v+Math.min(r.qty,picked.get(r.key)||0),0);
 $('Tally').textContent=mode==='pick'?rows.length+' mã · '+total+' chi tiết · '+rows.filter(r=>r.issue).length+' dòng cần đối chiếu':mode==='stock'?'Tìm theo tiết diện và số đo. Quét tất cả để tra cả các tệp chưa đọc.':'Chọn các cây trong Kho cây hoặc Phiếu nhặt để xem cạnh nhau.';
 $('Result').textContent='Đang lọc '+shown.length+' / '+rows.length+' dòng'+(len?' · '+len+' ± '+tol+' mm':'')+($('Holes').value?' · '+$('Holes').value+' tâm/mặt':'')+(q[0]?' · '+$('Query').value:'')+' · '+$('Type').selectedOptions[0].text;
 if(mode==='pick'&&shown.length!==rows.length){
  const need=shown.reduce((v,r)=>v+r.qty,0),got=shown.reduce((v,r)=>v+Math.min(r.qty,picked.get(r.key)||0),0);
  $('Result').textContent+=' · '+need+' chi tiết trong nhóm'
 }
 $('List').replaceChildren();
 if(!shown.length)textNode($('List'),'div',rows.length?'Không có kết quả. Thử xóa lọc hoặc quét thêm tệp.':mode==='compare'?'Chọn + So sánh trên ít nhất hai thẻ.':'Nạp DWG, DXF hoặc ZIP. Chọn Tìm bản lắp rồi tích module. Nếu chỉ có tệp chi tiết, tạo Bộ thủ công và thêm từng cây từ Kho cây.','empty');
 shown.slice(0,limit).forEach(rowCard);
 if(shown.length>limit)action($('List'),'Xem thêm 50 dòng',()=>{limit+=50;render()})
}
function download(name,content,type){
 window.mlExportBlob(name,content instanceof Blob?content:new Blob([content],{type}),type)
}
$('Csv').onclick=()=>{
 const csv=[['Mã','Mô tả','Module và số thứ tự','Số lượng','Đặc điểm','Tiết diện','Số đo gợi ý','Dài xác nhận mm','Dấu hiệu','Ghi chú','Cảnh báo','Tệp']];
 for(const r of shown){const m=meta(r);csv.push([r.code,describe(r),usage(r),r.qty,traits(r).join(' · '),m.size,m.a?.dims?.[0],m.tag.length,m.a?.notes,m.tag.note,r.issue,r.doc?.path])}
 download('Phieu-nhat.csv','\ufeff'+csv.map(row=>row.map(x=>'"'+String(x??'').replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv')
};
$('Save').onclick=()=>{
 const list=project().map(d=>({key:d.key,path:d.path,type:d.type,name:d.f.name,copyId:d.copyId}));
 download('MechLens-bo.json',JSON.stringify({version:24,batch:batchKeys?[...batchKeys]:null,warnings,omit:[...omit],links:[...custom],scales:[...calibration],refs:[...refs],manualPics:[...manualPics],list,manual,chosen:[...chosen],data:[...data].filter(([key])=>!batchKeys||batchKeys.has(key)||chosen.has(key)),picked:[...picked],notes:[...notes],assigned:[...assigned]}),'application/json')
};
$('Json').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  const s=JSON.parse(await f.text());if(![18,19,20,21,22,23,24].includes(s.version)||!Array.isArray(s.list)||!Array.isArray(s.manual))throw Error();
  if((chosen.size||manual.length||picked.size)&&!confirm('Thay lựa chọn và số đã nhặt hiện tại bằng bộ đã lưu?'))return;
  for(const d of s.list)if(!lookup(d.key))docs.push({...d,f:{name:d.name},offline:true});
  manual.splice(0,manual.length,...s.manual);
  for(const [map,values] of [[custom,s.links||[]],[calibration,s.scales||[]],[refs,s.refs||[]],[manualPics,s.manualPics||[]],[chosen,s.chosen],[picked,s.picked],[assigned,s.assigned],[notes,s.notes]]){map.clear();for(const [key,value] of values)map.set(key,value)}
  for(const [k,v] of s.data)data.set(k,v);
  omit.clear();for(const k of s.omit||[])omit.add(k);batchKeys=s.batch?new Set(s.batch):null;warnings=s.warnings||[];currentRow=null;compare.clear();clearFilter();updateJobs();setMode('pick');$('Msg').textContent='Đã đọc bộ. Nạp lại nguồn để mở DWG/DXF gốc.'
 }catch{alert('Tệp bộ chưa hợp lệ.')}
};
$('Print').onclick=()=>{limit=Infinity;render();window.print()};
$('Reset').onclick=()=>{clearFilter();render()};
$('Close').onclick=()=>box.close();
$('Load').onclick=()=>$('Json').click();
$('Files').onclick=()=>$('File').click();$('Dir').onclick=()=>$('Folder').click();
$('Stop').onclick=()=>{abort=true;stopCad('Đã dừng quét')};
$('All').onclick=()=>scan(project());
$('Quick').onclick=()=>scan(project().filter(d=>likely(d)||d===activeDoc),true);
$('Clear').onclick=()=>{chosen.clear();updateJobs();render()};
$('New').onclick=()=>{const name=prompt('Tên module hoặc bộ cây');if(!name?.trim())return;
 const d={manual:true,path:name,f:{name},key:'manual-'+Date.now()};manual.push(d);data.set(d.key,{bom:[]});for(const x of manual)chosen.delete(x.key);chosen.set(d.key,1);$('Module').value='';updateJobs();clearFilter();setMode('stock')};
for(const k of ['Pick','Stock','Compare'])$(k).onclick=()=>{clearFilter();setMode(k.toLowerCase())};
for(const k of ['Query','Len','Tol','Holes','Type'])$(k).oninput=()=>{limit=50;render()};
$('Module').oninput=updateJobs;
for(const k of ['File','Folder'])$(k).onchange=async ev=>{
 const files=[...ev.target.files];ev.target.value='';let errors=[];
 for(const f of files){
  const path=f.webkitRelativePath||f.name;
  if(/\.(dwg|dxf)$/i.test(path)){const doc=addDoc(f,path);batchKeys?.add(doc.key)}
  if(/\.zip$/i.test(path)){
   $('Msg').textContent='Đang mở '+path;await yieldCad();
   if(await readDrawing(f,path)===false){errors.push(path);continue}
   for(const [p,raw] of ki)if(/\.(dwg|dxf)$/i.test(p)){const doc=addDoc(new File([raw],p.split('/').pop()),path+'/'+p,raw);batchKeys?.add(doc.key)}
  }
 }
 drawFiles();updateJobs();render();
 const filesToRead=project().filter(d=>!data.has(d.key));
 await scan(filesToRead.length<=30?filesToRead:filesToRead.filter(likely),true);
 if(errors.length)$('Msg').textContent+=' Không mở được '+errors.join(', ')
};
const panel=textNode(box,'dialog','','linkBoard');panel.id='linkBoard';
panel.innerHTML=`
<div class="bar"><strong>Bản lắp ↔ Cây</strong><button id="kStoreLink">Lưu bộ</button><button id="kExitLink">Về phiếu ×</button></div>
<div class="lab"><section class="mapArea"><div class="line"><h2 class="grow">Vị trí trên module</h2><button id="kShowAll" class="ctxOnly">Chỉ module có cây</button></div>
<div class="hint">Chọn cây hoặc số trên hình · Màu cam là vị trí đang chọn · Chuột phải trên sơ đồ hoặc hình chi tiết để mở tính năng phụ.</div><div id="kMaps"></div></section>
<section class="partArea"><div id="kFocus"></div><div class="line"><h3 class="grow">Bảng tổng hợp</h3><input id="kSearchRow" placeholder="Lọc mã cây…" style="width:140px"></div><div id="kCodes"></div></section></div>`;
style.textContent+=`
#kit .moreBtn{margin-left:auto;padding:3px 9px;min-height:28px;font-weight:700;letter-spacing:1px;background:#f4f8fa;color:#274a5e}
#kit .linkBoard{border:none;border-radius:12px;padding:0;width:97vw;max-width:1580px;height:95dvh;max-height:96dvh;background:#eef3f5;color:#15394d;font:14px/1.45 Arial,sans-serif}
#kit .linkBoard::backdrop{background:#0c2438be}
#kit .lab{display:grid;grid-template-columns:56% 44%;height:calc(100% - 64px)}
#kit .lab section{min-width:0;padding:14px;overflow:auto}
#kit .partArea{background:#fff}
#kit .mapBox{padding:12px;border-radius:9px;border:1px solid #c8dbe3;background:white;margin-bottom:12px;overflow-wrap:anywhere}
#kit .mapBox.found{border-color:#ed9d5e;box-shadow:inset 4px 0 #d4530c}
#kit .mapBox svg{display:block;width:100%;cursor:pointer;touch-action:manipulation}
#kit .mapScroll{overflow:auto;max-height:60vh}
#kit .mapScroll.zoom svg{width:190%}
#kit .codesRow{width:100%;margin-top:5px;text-align:left;display:flex;align-items:center;gap:7px}
#kit .codesRow small{color:inherit}
#kit .face{background:#eef6f8;padding:8px;border-radius:7px;overflow:auto}
#kit .face svg{display:block;min-width:420px;width:100%}
#kit .pitch{border-collapse:collapse;width:100%;text-align:right;font-size:13px;font-variant-numeric:tabular-nums}
#kit .pitch td,#kit .pitch th{padding:4px 7px;border-bottom:1px solid #d8e5ec}
#kit .pitch tr.sel{background:#ffebcf}
#kit .pitch tr{cursor:pointer}
#kit .readout{font-size:14px;font-weight:bold;color:#124b4c;background:#e5f4f0;padding:8px;margin-top:5px}
#kit #kFocus{overflow-wrap:anywhere}
#kit .mapBox .editOn{background:#ffebd9;color:#863702;padding:7px}
#kit .code.linked{cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#91b7b4}
@media(max-width:850px){#kit .lab{display:block;height:auto}#kit .mapArea{max-height:49vh}#kit .lab section{padding:9px}#kit .mapBox{padding:7px}#kit .linkBoard{overflow:auto}}
`;
const custom=new Map(),customRedo=new Map(),calibration=new Map();
let hideDashed=true,currentRow=null,workRows=[],faceIndex=0,pts=[],reverse=false,edit=null,showAll=true,linkKey='',scope='pick',lastMapEditKey='';
const svgNode=(p,t,attrs={})=>{const v=document.createElementNS('http://www.w3.org/2000/svg',t);for(const [k,x] of Object.entries(attrs))v.setAttribute(k,x);p.append(v);return v};
const fmt=n=>Number(n.toFixed(2)).toLocaleString('vi-VN',{maximumFractionDigits:2});
const mapId=(k,crop)=>JSON.stringify([k,!!crop]);
function slotList(d,crop){
 const auto=crop?[]:data.get(d.key)?.assembly?.slots||[],extra=custom.get(mapId(d.key,crop))||[];
 return [...auto.filter(s=>!extra.some(e=>e.code===s.code&&(!s.no||!e.no||e.no===s.no)&&e.replace)),...extra]
}
function belongs(r,d){const top=kind(d).length?null:parentOf(d);return r.uses.some(u=>u.d.key===d.key||top&&u.d.key===top.key)}
function relevant(r,d,s){
 const top=s.sheetOf||(!kind(d).length&&parentOf(d)?.key);
 return r.code===s.code&&r.uses.some(u=>(u.d.key===d.key||top&&u.d.key===top)&&(!s.no||!u.no||String(s.no)===String(u.no)))
}
function codeRow(d,s){return workRows.find(r=>relevant(r,d,s))}
function pickSlot(slots,x,y,tol){
 let best=tol*(matchMedia('(pointer:coarse)').matches?1.85:1),found;
 for(const slot of slots){
  const [a,b,c,d]=slot.line,dx=c-a,dy=d-b;
  const f=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
  const gap=Math.min(Math.hypot(x-a-dx*f,y-b-dy*f),Math.hypot(x-slot.point[0],y-slot.point[1]));
  if(gap<best){best=gap;found=slot}
 }
 return found
}
function openLinks(r,prefer){
 if(working)return;
 scope=mode==='stock'?'stock':'pick';
 workRows=scope==='stock'?stockRows():rowsForPick();
 if(r&&!workRows.some(v=>v.key===r.key)){workRows=[r,...workRows]}
 linkKey=prefer||'';showAll=true;
 if(!workRows.length){$('Msg').textContent='Chọn module có bảng kê hoặc thêm cây vào bộ trước.';return}
 if(!box.open){box.showModal();render()}
 if(!panel.open)panel.showModal();panel.querySelector('.mapArea').scrollTop=0;
 $('SearchRow').value='';
 choosePart(workRows.find(v=>v.key===r?.key)||workRows.find(v=>v.code===currentRow?.code&&(!prefer||v.uses.some(u=>u.d.key===prefer)))||workRows.find(v=>meta(v).type==='pipe'&&(!prefer||v.uses.some(u=>u.d.key===prefer)))||workRows[0])
}
let faceWalls=[],focusUndo=[],focusRedo=[];
function sameSvgWall(a,b){
 return !!(a&&b&&((a[0][0]===b[0][0]&&a[0][1]===b[0][1]&&a[1][0]===b[1][0]&&a[1][1]===b[1][1])||(a[0][0]===b[1][0]&&a[0][1]===b[1][1]&&a[1][0]===b[0][0]&&a[1][1]===b[0][1])))
}
function snapFocusSel(){return{pts:[...pts],walls:faceWalls.map(w=>[[w[0][0],w[0][1]],[w[1][0],w[1][1]]])}}
function pushFocusUndo(){focusUndo.push(snapFocusSel());if(focusUndo.length>40)focusUndo.shift();focusRedo=[]}
function undoFocusSel(){if(!focusUndo.length)return false;focusRedo.push(snapFocusSel());const st=focusUndo.pop();pts=st.pts;faceWalls=st.walls;drawFocus();return true}
function redoFocusSel(){if(!focusRedo.length)return false;focusUndo.push(snapFocusSel());const st=focusRedo.pop();pts=st.pts;faceWalls=st.walls;drawFocus();return true}
function clearFocusSel(){if(!pts.length&&!faceWalls.length)return false;pushFocusUndo();pts=[];faceWalls=[];drawFocus();return true}
function undoMapSlot(key){
 const hist=custom.get(key);if(!hist?.length)return false;
 const item=hist.pop(),redo=customRedo.get(key)||[];
 redo.push([item]);customRedo.set(key,redo);lastMapEditKey=key;edit=null;drawModules();Qe();return true
}
function redoMapSlot(key){
 const redo=customRedo.get(key);if(!redo?.length)return false;
 const batch=redo.pop(),arr=custom.get(key)||[];
 arr.push(...batch);custom.set(key,arr);lastMapEditKey=key;edit=null;drawModules();Qe();return true
}
function clearMapSlots(key){
 const arr=custom.get(key);if(!arr?.length)return false;
 const redo=customRedo.get(key)||[];redo.push(arr.splice(0,arr.length));customRedo.set(key,redo);
 lastMapEditKey=key;edit=null;drawModules();Qe();return true
}
dialogKeyHandler=(ev,dlg)=>{
 if(dlg!==panel)return false;
 const mod=ev.ctrlKey||ev.metaKey,k=ev.key.toLowerCase();
 if(mod&&k==='z'&&!ev.shiftKey){
  if(edit?.p){ev.preventDefault();edit.p=null;drawModules();return true}
  if(undoFocusSel()){ev.preventDefault();return true}
  if(lastMapEditKey&&undoMapSlot(lastMapEditKey)){ev.preventDefault();return true}
  return false
 }
 if(mod&&(k==='y'||(k==='z'&&ev.shiftKey))){
  if(redoFocusSel()){ev.preventDefault();return true}
  if(lastMapEditKey&&redoMapSlot(lastMapEditKey)){ev.preventDefault();return true}
  return false
 }
 if(!mod&&(ev.key==='Delete'||ev.key==='Backspace')){
  if(edit?.p){ev.preventDefault();edit.p=null;drawModules();return true}
  if(clearFocusSel()){ev.preventDefault();return true}
 }
 return false
};
function parseSvgWalls(pathStr,rev){
 const segs=[],re=/([MZ])|(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
 let start=null,prev=null,m;
 while((m=re.exec(pathStr||''))){
  if(m[1]==='M'){start=prev=null;continue}
  if(m[1]==='Z'){if(prev&&start&&Math.hypot(start[0]-prev[0],start[1]-prev[1])>.5)segs.push([prev,start]);prev=start;continue}
  const pt=[rev?1000-+m[2]:+m[2],+m[3]];
  if(!start)start=pt;
  if(prev&&Math.hypot(pt[0]-prev[0],pt[1]-prev[1])>.5)segs.push([prev,pt]);
  prev=pt
 }
 return segs
}
function choosePart(r){
 if(!r)return;
 currentRow=r;edit=null;reverse=false;pts=[];faceWalls=[];focusUndo=[];focusRedo=[];faceIndex=Math.max(0,meta(r).a?.views?.findIndex(v=>v.marks.some(m=>!hideDashed||!m[4]))??0);
 drawFocus();drawCodes();drawModules();
 panel.querySelector('.partArea').scrollTop=0;
 if(De==='dxf')Qe()
}
function drawCodes(){
 const host=$('Codes');host.replaceChildren();
 const q=normal($('SearchRow').value),filtered=workRows.filter(v=>normal(v.code+' '+describe(v)).includes(q));
 for(const r of filtered.slice(0,120)){
  const b=action(host,'',()=>choosePart(r));b.className='codesRow';b.setAttribute('aria-pressed',String(currentRow.key===r.key));
  textNode(b,'b',r.code,'grow');textNode(b,'small',[meta(r).size,rev(describe(r))?'v'+rev(describe(r)):'',r.qty?'× '+r.qty:''].filter(Boolean).join(' · '));
 }
 if(filtered.length>120)textNode(host,'small','Nhập thêm mã để tìm trong '+filtered.length+' dòng.')
}
function drawFocus(){
 const r=currentRow,host=$('Focus'),{a,tag,text}=meta(r),doc=r.doc;
 host.replaceChildren();const top=textNode(host,'div','','line');
 textNode(top,'h2',r.code,'grow');
 if(doc&&!doc.offline){
  action(top,'Đo trên bàn vẽ 2D',async()=>{panel.close();box.close();await openDoc(doc);if(li!=='measure')el('measure').click()}).className='go';
 }
 let openFocusMenu=(ev,anchorEl)=>{
  const rect=anchorEl?.getBoundingClientRect();
  openCtxMenu(rect?rect.right-8:(ev?.clientX??window.innerWidth/2),rect?rect.bottom+4:(ev?.clientY??window.innerHeight/2),{
   title:r.code,sub:'Chi tiết',
   items:[
    doc&&!doc.offline&&{label:'Đo trên bàn vẽ 2D',icon:'📐',run:async()=>{panel.close();box.close();await openDoc(doc);if(li!=='measure')el('measure').click()}},
    doc&&!doc.offline&&{label:'Mở tệp DWG/DXF chi tiết gốc',icon:'📂',run:()=>{panel.close();openDrawing(doc)}},
    {label:'Ghi dấu chiều dài thực & ghi chú…',icon:'✎',run:()=>{promptRowMark(r);drawFocus()}},
    {label:'Sao chép mã & thông số',icon:'📋',run:()=>copyText(r.code+' · '+traits(r).join(' · '),'Đã sao chép thông số '+r.code+'.')}
   ]
  })
 };
 const focusMore=action(top,'⋯',ev=>openFocusMenu(ev,focusMore));
 focusMore.className='moreBtn';focusMore.title='Tính năng phụ hình chi tiết (Chuột phải)';
 host.oncontextmenu=ev=>{
  if(ev.target.matches('input,select,textarea'))return;
  ev.preventDefault();openFocusMenu(ev)
 };
 textNode(host,'div',describe(r),'hint');textNode(host,'div',text,'meta');
 if(tag.note)textNode(host,'div',tag.note);
 if(r.issue)textNode(host,'div',r.issue,'warn');
 if(manualPics.has(r.key))picture(host,manualPics.get(r.key));
 if(!a?.views?.length){
  textNode(host,'div','Chưa có hình chi tiết. Nạp thêm tệp cùng mã hoặc gắn vùng từ DWG.','hint');
  if(doc&&!doc.offline&&!a)action(host,'Đọc chi tiết',async()=>{await scan([doc]);openLinks(r)});
  return
 }
 const views=a.views;
 const tabs=textNode(host,'div','','tools');
 views.forEach((v,i)=>{const b=action(tabs,'Hình '+(i+1)+' · '+v.marks.filter(m=>!hideDashed||!m[4]).length,()=>{faceIndex=i;pts=[];faceWalls=[];focusUndo=[];focusRedo=[];drawFocus()});b.setAttribute('aria-pressed',String(i===faceIndex))});
 const view=views[faceIndex]||views[0],span=view.span||1000,calKey=JSON.stringify([doc?.key||r.key,faceIndex]),manualSpan=calibration.get(calKey);
 const factor=manualSpan?manualSpan/span:autoUnitFactor(a);
 const unit='mm',mult=factor||1,svgScale=(span*mult)/1000;
 const points=view.marks.filter(m=>!hideDashed||!m[4]).map(([x,y,u,v])=>({x:reverse?1000-x:x,y,px:reverse?span-(u??x):u??x,py:v??y})).sort((a,b)=>a.px-b.px||a.py-b.py);
 const h=Math.max(18,view.height);
 const pictureWrap=textNode(host,'div','','face');
 const svg=svgNode(pictureWrap,'svg',{viewBox:'-24 -67 1048 '+(h+134)});
 svg.style.cursor='crosshair';
 const allWalls=/^[MZ0-9., e+-]+$/.test(view.path)?parseSvgWalls(view.path,reverse):[];
 if(/^[MZ0-9., e+-]+$/.test(view.path))svgNode(svg,'path',{d:view.path,stroke:'#173c55','stroke-width':2.1,fill:'none',transform:reverse?'translate(1000 0) scale(-1 1)':''});
 const hoverLine=svgNode(svg,'line',{stroke:'#009973','stroke-width':4.5,'stroke-linecap':'round',opacity:0});
 for(const [wi,seg] of faceWalls.entries())svgNode(svg,'line',{x1:seg[0][0],y1:seg[0][1],x2:seg[1][0],y2:seg[1][1],stroke:wi?'#c64a0c':'#006293','stroke-width':5,'stroke-linecap':'round'});
 function pickPoint(i){pushFocusUndo();faceWalls=[];pts=pts.includes(i)?pts.filter(n=>n!==i):pts.length>=2?[i]:[...pts,i];drawFocus()}
 function nearestSvgWall(sx,sy){
  let best=42,hit=null;
  for(const seg of allWalls){
   const [u,v]=seg,dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy;if(!(L2>1))continue;
   const t=Math.max(0,Math.min(1,((sx-u[0])*dx+(sy-u[1])*dy)/L2));
   const d=Math.hypot(sx-u[0]-t*dx,sy-u[1]-t*dy);
   if(d<best){best=d;hit=seg}
  }
  return hit
 }
 function promptFocusCal(){
  const n=prompt('Chiều dài thực (mm) từ mép trái đến mép phải của đúng hình này. Nhập 0 để dùng lại chuẩn tự động CAD.',manualSpan||'');
  if(n==null||!n.trim())return;const val=Number(n.replace(',','.'));if(val<0||!Number.isFinite(val))return;
  if(val)calibration.set(calKey,val);else calibration.delete(calKey);drawFocus()
 }
 openFocusMenu=(ev,anchorEl)=>{
  let holeHit=-1,wallHit=null;
  if(ev&&svg.contains(ev.target)){
   const holeG=ev.target.closest('g[data-hole]');
   if(holeG)holeHit=+holeG.dataset.hole;
   else if(svg.getScreenCTM()){
    const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let hd=22;points.forEach((q,i)=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<hd){hd=d;holeHit=i}});
    if(holeHit<0)wallHit=nearestSvgWall(p.x,p.y)
   }
  }
  const rect=anchorEl?.getBoundingClientRect();
  const cx=rect?rect.right-8:(ev?.clientX??window.innerWidth/2),cy=rect?rect.bottom+4:(ev?.clientY??window.innerHeight/2);
  openCtxMenu(cx,cy,{
   title:r.code+' · Hình '+(faceIndex+1),
   sub:reverse?'Đầu phải':'Đầu trái',
   items:[
    holeHit>=0&&{label:(pts.includes(holeHit)?'Bỏ chọn':'Chọn')+' tâm lỗ #'+(holeHit+1)+' để đo',icon:'🎯',run:()=>{if(faceWalls.length===1&&!pts.length){pushFocusUndo();pts=[holeHit];drawFocus()}else pickPoint(holeHit)}},
    wallHit&&{label:'Chọn thành/cạnh này để đo vuông góc ⊥',icon:'📏',run:()=>{
     const sameIdx=faceWalls.findIndex(w=>sameSvgWall(w,wallHit));
     pushFocusUndo();
     if(sameIdx>=0)faceWalls=faceWalls.filter((_,idx)=>idx!==sameIdx);
     else if(pts.length===1&&!faceWalls.length)faceWalls=[wallHit];
     else{pts=[];faceWalls=faceWalls.length>=2?[wallHit]:[...faceWalls,wallHit]}
     drawFocus()
    }},
    (holeHit>=0||wallHit)&&'sep',
    {label:'Hoàn tác bước chọn đo',icon:'↶',key:'Ctrl+Z',disabled:!focusUndo.length,run:()=>undoFocusSel()},
    {label:'Làm lại bước chọn đo',icon:'↷',key:'Ctrl+Y',disabled:!focusRedo.length,run:()=>redoFocusSel()},
    {label:'Xóa chọn đo trên hình',icon:'✕',key:'Del',danger:true,disabled:!pts.length&&!faceWalls.length,run:()=>clearFocusSel()},
    'sep',
    {label:'Đo khoảng cách từ đầu phải',checked:reverse,run:()=>{reverse=!reverse;pts=[];faceWalls=[];focusUndo=[];focusRedo=[];drawFocus()}},
    view.marks.some(m=>m[4])&&{label:'Ẩn tâm lỗ khuất (nét đứt)',checked:hideDashed,run:()=>{hideDashed=!hideDashed;pts=[];faceWalls=[];focusUndo=[];focusRedo=[];drawFocus()}},
    view.span&&{label:manualSpan?'Đặt lại chuẩn mm (đang '+manualSpan+' mm)…':'Đặt chuẩn chiều dài thực (mm)…',icon:'📏',run:promptFocusCal},
    manualSpan&&{label:'Quay về chuẩn mm tự động CAD',icon:'↺',run:()=>{calibration.delete(calKey);drawFocus()}},
    points.length>0&&{label:'Sao chép bảng tọa độ '+points.length+' tâm lỗ',icon:'📋',run:()=>{
     const head=['Tâm','Từ đầu '+(reverse?'phải':'trái')+' (mm)','Từ mép trên (mm)','Cách tâm trước (mm)'].join('\t');
     const body=points.map((q,i)=>{const prev=points[i-1];return[i+1,fmt(q.px*mult),fmt(q.py*mult),i?fmt(Math.hypot(q.px-prev.px,q.py-prev.py)*mult):'—'].join('\t')}).join('\n');
     copyText(r.code+' (Hình '+(faceIndex+1)+')\n'+head+'\n'+body,'Đã sao chép bảng tọa độ tâm lỗ.')
    }},
    'sep',
    doc&&!doc.offline&&{label:'Mở & đo chi tiết trên bàn vẽ 2D',icon:'📐',run:async()=>{panel.close();box.close();await openDoc(doc);if(li!=='measure')el('measure').click()}},
    doc&&!doc.offline&&{label:'Mở tệp DWG/DXF chi tiết gốc',icon:'📂',run:()=>{panel.close();openDrawing(doc)}}
   ]
  })
 };
 svg.onpointermove=ev=>{
  if(!allWalls.length)return;
  const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const wSeg=nearestSvgWall(p.x,p.y);
  if(wSeg){hoverLine.setAttribute('x1',wSeg[0][0]);hoverLine.setAttribute('y1',wSeg[0][1]);hoverLine.setAttribute('x2',wSeg[1][0]);hoverLine.setAttribute('y2',wSeg[1][1]);hoverLine.setAttribute('opacity','0.85')}
  else hoverLine.setAttribute('opacity','0')
 };
 svg.onpointerleave=()=>hoverLine.setAttribute('opacity','0');
 svg.onclick=ev=>{
  if(ev.target.closest('g[data-hole]'))return;
  const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  let holeIdx=-1,holeDist=matchMedia('(pointer:coarse)').matches?34:22;
  points.forEach((q,i)=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<holeDist){holeDist=d;holeIdx=i}});
  if(holeIdx>=0&&!faceWalls.length){pickPoint(holeIdx);return}
  const wSeg=nearestSvgWall(p.x,p.y);
  if(!wSeg){clearFocusSel();return}
  const sameIdx=faceWalls.findIndex(w=>sameSvgWall(w,wSeg));
  if(sameIdx>=0){pushFocusUndo();faceWalls=faceWalls.filter((_,idx)=>idx!==sameIdx);drawFocus();return}
  if(pts.length===1&&!faceWalls.length){pushFocusUndo();faceWalls=[wSeg];drawFocus();return}
  pushFocusUndo();
  pts=[];
  if(faceWalls.length>=2)faceWalls=[wSeg];
  else faceWalls=[...faceWalls,wSeg];
  drawFocus()
 };
 const labels=[-100,-100];
 points.forEach((q,i)=>{
  const group=svgNode(svg,'g',{cursor:'pointer','data-hole':i}),on=pts.includes(i),color=on?'#d74b00':'#006b68',side=i%2;
  const x=Math.min(1000,Math.max(q.x,labels[side]+51)),y=side?h+40:-40;labels[side]=x;
  svgNode(group,'line',{x1:q.x,y1:q.y,x2:x,y2:y,stroke:color,'stroke-width':1.7});
  svgNode(group,'circle',{cx:q.x,cy:q.y,r:24,fill:'transparent'});
  svgNode(group,'circle',{cx:q.x,cy:q.y,r:on?9:6,fill:color,stroke:'white','stroke-width':1});
  svgNode(group,'circle',{cx:x,cy:y,r:21,fill:color});
  svgNode(group,'text',{x,y:y+8,'font-size':24,'text-anchor':'middle',fill:'white','font-weight':'bold'}).textContent=i+1;
  group.onclick=ev=>{ev.stopPropagation();if(faceWalls.length===1&&!pts.length){pushFocusUndo();pts=[i];drawFocus()}else pickPoint(i)}
 });
 let wallReadout='';
 if(view.span&&(faceWalls.length||pts.length)){
  if(pts.length===1&&faceWalls.length===1){
   const q=points[pts[0]],[u,v]=faceWalls[0],dx=v[0]-u[0],dy=v[1]-u[1],L2=dx*dx+dy*dy||1;
   const t=((q.x-u[0])*dx+(q.y-u[1])*dy)/L2,fx=u[0]+t*dx,fy=u[1]+t*dy;
   svgNode(svg,'line',{x1:q.x,y1:q.y,x2:fx,y2:fy,stroke:'#a61e41','stroke-width':3,'stroke-dasharray':'7 4'});
   const dMm=Math.hypot(q.x-fx,q.y-fy)*svgScale;
   wallReadout='⊥ Tâm '+(pts[0]+1)+' → thành ≈ '+fmt(dMm)+' '+unit+'  ·  ΔX '+fmt(Math.abs(q.x-fx)*svgScale)+'  ·  ΔY '+fmt(Math.abs(q.y-fy)*svgScale)
  }else if(faceWalls.length===2){
   const [[u1,v1],[u2,v2]]=faceWalls;
   const dx1=v1[0]-u1[0],dy1=v1[1]-u1[1],L1=Math.hypot(dx1,dy1)||1,tx1=dx1/L1,ty1=dy1/L1,nx1=-ty1,ny1=tx1;
   const dx2=v2[0]-u2[0],dy2=v2[1]-u2[1],L2=Math.hypot(dx2,dy2)||1,tx2=dx2/L2,ty2=dy2/L2;
   if(Math.abs(tx1*ty2-ty1*tx2)<=0.02){
    const mx=(u1[0]+v1[0])/2,my=(u1[1]+v1[1])/2,perp=(u2[0]-mx)*nx1+(u2[1]-my)*ny1;
    const fx=mx+nx1*perp,fy=my+ny1*perp;
    svgNode(svg,'line',{x1:mx,y1:my,x2:fx,y2:fy,stroke:'#a61e41','stroke-width':3.2,'stroke-dasharray':'7 4'});
    wallReadout='⊥ Thành ↔ thành ≈ '+fmt(Math.abs(perp)*svgScale)+' '+unit
   }else{
    const ang=Math.acos(Math.min(1,Math.abs(tx1*tx2+ty1*ty2)))*180/Math.PI;
    wallReadout='Góc giữa hai thành ≈ '+ang.toFixed(2)+'° (bù '+(180-ang).toFixed(2)+'°)'
   }
  }else if(faceWalls.length===1){
   const [[u,v]]=faceWalls,lMm=Math.hypot(v[0]-u[0],v[1]-u[1])*svgScale;
   wallReadout='Đã chọn thành dài ≈ '+fmt(lMm)+' '+unit+' · Bấm thêm thành đối diện hoặc số lỗ để đo vuông góc ⊥'
  }
 }
 if(!view.span)textNode(host,'div','Bộ cũ thiếu tọa độ gốc. Nạp và quét lại DWG/DXF để đo khoảng cách.','warn');
 else{
  if(a.dims?.[0]&&Math.abs(a.dims[0]-span*mult)>0.5&&!manualSpan)textNode(host,'div','Dải hình khác số đo lớn nhất. Kiểm tra hai mép và tỉ lệ trước khi lấy mốc.','warn');
  textNode(host,'div','Bề dài ≈ '+fmt(span*mult)+' '+unit+' · '+(manualSpan?'Chuẩn tay '+manualSpan+' mm':'✓ Chuẩn mm tự động'+(Math.abs(mult-1)>1e-3?' (×'+ +mult.toFixed(3)+')':''))+' · '+points.length+' tâm · Chuột phải: đổi đầu đo, ẩn lỗ khuất, đặt chuẩn','hint');
  const output=textNode(host,'div','','readout');
  if(wallReadout)output.textContent=wallReadout;
  else if(pts.length===2){
   const [p,q]=pts.map(i=>points[i]),dx=Math.abs(q.px-p.px)*mult,dy=Math.abs(q.py-p.py)*mult;
   output.textContent='Tâm '+(pts[0]+1)+' ↔ '+(pts[1]+1)+' ≈ '+fmt(Math.hypot(dx,dy))+' '+unit+'  ·  ΔX '+fmt(dx)+'  ·  ΔY '+fmt(dy)
  }else output.textContent=pts.length?'Đã chọn tâm '+(pts[0]+1)+' · Chọn thêm tâm lỗ hoặc bấm vào thành/cạnh để đo ⊥.':'Bấm trực tiếp vào hai thành/cạnh hoặc hai số lỗ trên hình để đo vuông góc ⊥.';
  if(!points.length)textNode(host,'div','Chưa thấy tâm tròn trên hình này. Bạn vẫn bấm trực tiếp lên các thành/cạnh để đo.','hint');
  else{
   const scroll=textNode(host,'div','');scroll.style='overflow:auto;max-height:205px';
   const table=textNode(scroll,'table','','pitch');
   const headerRow=textNode(table,'tr','');
   for(const title of ['Tâm','Từ đầu '+(reverse?'phải':'trái'),'Từ mép trên','Cách tâm trước'])textNode(headerRow,'th',title);
   points.forEach((q,i)=>{
    const tr=textNode(table,'tr','',pts.includes(i)?'sel':'');tr.onclick=()=>pickPoint(i);
    const prev=points[i-1];
    for(const t of [i+1,fmt(q.px*mult),fmt(q.py*mult),i?fmt(Math.hypot(q.px-prev.px,q.py-prev.py)*mult):'—'])textNode(tr,'td',t)
   });
   if(pts.length)scroll.scrollTop=Math.max(0,(pts.at(-1)-3)*27)
  }
 }
 if(a.dims.length)textNode(host,'div','Kích thước ghi trên bản vẽ · '+a.dims.join(' / '),'hint');
 textNode(host,'div','Tâm tròn có thể là lỗ hoặc ký hiệu. Kết quả theo hình chiếu, cần kiểm tra tỉ lệ và kích thước ghi trên DWG.','hint')
}
function drawModules(){
 const host=$('Maps');host.replaceChildren();
 const current=currentRow;
 const list=scope==='stock'?[...new Set(current.uses.map(u=>u.d.key))]:[...chosen.keys()];
 list.sort((a,b)=>Number(b===linkKey)-Number(a===linkKey)||Number(belongs(current,lookup(b)))-Number(belongs(current,lookup(a))));
 $('ShowAll').textContent=showAll?'Chỉ module có cây':'Tất cả module';
 if(!list.length)textNode(host,'div','Chưa có module tham chiếu mã này. Kiểm tra bảng kê và phiên bản.','warn');
 for(const key of list){
  const d=lookup(key);if(!d)continue;
  const used=belongs(current,d),ref=refs.get(key),assembly=data.get(key)?.assembly;
  if(!used&&!showAll)continue;
  const wrap=textNode(host,'div','','mapBox'+(used?' found':''));
  const head=textNode(wrap,'div','','line');textNode(head,'b',d.manual?d.path:codeOf(d),'grow');
  const use=current.uses.filter(u=>u.d.key===key);
  textNode(head,'span',used?use.map(u=>(u.no?'#'+u.no+' · ':'')+u.qty+' cần lấy').join(' / '):'Không có mã này','badge');
  textNode(wrap,'div',d.f.name,'hint');
  if(!d.manual&&!d.offline&&used){
   action(head,'Phóng tới cây',()=>focusRowOnAssembly(current,d)).className='go'
  }
  if(!assembly&&!ref)textNode(wrap,'div','Chưa có hình. Khoanh vùng trên bản lắp rồi gắn vào module trong Soạn bộ.','warn');
  if(ref)drawMap(wrap,d,true,ref,used);
  if(assembly)drawMap(wrap,d,false,assembly,used)
  for(const s of sheetsOf(d)){
   const shLine=textNode(wrap,'div','','line');textNode(shLine,'small','Tờ phụ · '+s.f.name,'grow hint');
   if(used&&!s.offline)action(shLine,'Phóng trên tờ này',()=>focusRowOnAssembly(current,s));
   drawMap(wrap,s,false,data.get(s.key).assembly,used)
  }
 }
}
function drawMap(wrap,d,crop,src,used){
 const key=mapId(d.key,crop),slots=slotList(d,crop),hits=used?slots.filter(s=>relevant(currentRow,d,s)):[];
 const editing=edit?.key===key;
 const tools=textNode(wrap,'div','','tools');
 const label=crop?'Vùng đã gắn':'Tờ lắp';
 textNode(tools,'b',label+' · '+(used?hits.length+' dấu':'—'),'grow');
 if(editing){
  if(edit.p)action(tools,'↶ Bỏ điểm đầu',()=>{edit.p=null;drawModules()});
  action(tools,'✕ Hủy gán',()=>{edit=null;drawModules()})
 }
 const scroll=textNode(wrap,'div','','mapScroll');
 const h=src.height||680,svg=svgNode(scroll,'svg',{viewBox:'0 0 1000 '+h});
 const openMapMenu=(ev,anchorEl)=>{
  let hitSlot=null,hitRow=null;
  if(ev&&svg.contains(ev.target)&&svg.getScreenCTM()){
   const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
   hitSlot=pickSlot(slots,p.x,p.y,18);
   if(hitSlot)hitRow=codeRow(d,hitSlot)
  }
  const rect=anchorEl?.getBoundingClientRect();
  const cx=rect?rect.right-8:(ev?.clientX??window.innerWidth/2),cy=rect?rect.bottom+4:(ev?.clientY??window.innerHeight/2);
  openCtxMenu(cx,cy,{
   title:(d.manual?d.path:codeOf(d))+' · '+label,
   sub:currentRow?.code||'',
   items:[
    hitRow&&hitRow.key!==currentRow?.key&&{label:'Chọn cây '+hitSlot.code+(hitSlot.no?' #'+hitSlot.no:''),icon:'🎯',run:()=>{linkKey=d.key;choosePart(hitRow)}},
    hitRow&&!d.manual&&!d.offline&&{label:'Phóng tới '+hitSlot.code+' trên bàn vẽ 2D',icon:'🔍',run:()=>focusRowOnAssembly(hitRow,d)},
    hitRow&&'sep',
    used&&{label:editing?'Hủy chế độ gán vị trí':'Gán vị trí '+currentRow.code+' trên sơ đồ',checked:editing,run:()=>{edit=editing?null:{key};lastMapEditKey=key;drawModules()}},
    used&&!editing&&hits.length>0&&{label:'Thêm vị trí lắp phụ (+ Vị trí)',icon:'➕',run:()=>{edit={key,add:true};lastMapEditKey=key;drawModules()}},
    used&&!d.manual&&!d.offline&&{label:'Phóng tới '+currentRow.code+' trên tờ này',icon:'🔍',run:()=>focusRowOnAssembly(currentRow,d)},
    {label:'Phóng lớn sơ đồ (190%)',checked:scroll.classList.contains('zoom'),run:()=>scroll.classList.toggle('zoom')},
    !d.manual&&!d.offline&&{label:'Mở bản lắp '+d.f.name+' trên bàn vẽ 2D',icon:'📂',run:()=>{panel.close();openDrawing(d)}},
    'sep',
    {label:'Hoàn tác gán vị trí',icon:'↶',key:'Ctrl+Z',disabled:!custom.get(key)?.length,run:()=>undoMapSlot(key)},
    {label:'Làm lại gán vị trí',icon:'↷',key:'Ctrl+Y',disabled:!customRedo.get(key)?.length,run:()=>redoMapSlot(key)},
    custom.get(key)?.length>0&&{label:'Xóa toàn bộ vị trí gán tay ('+custom.get(key).length+')',icon:'✕',danger:true,run:()=>clearMapSlots(key)},
    'sep',
    {label:'Chỉ hiện module có cây '+currentRow.code,checked:!showAll,run:()=>{showAll=!showAll;drawModules()}}
   ]
  })
 };
 const mapMore=action(tools,'⋯',ev=>openMapMenu(ev,mapMore));
 mapMore.className='moreBtn';mapMore.title='Tính năng phụ sơ đồ module (Chuột phải)';
 if(crop&&src.url?.startsWith('data:image/png;base64,'))svgNode(svg,'image',{href:src.url,width:1000,height:h,preserveAspectRatio:'none'});
 else if(/^[MZ0-9., e+-]+$/.test(src.path))svgNode(svg,'path',{d:src.path,stroke:'#20435b',fill:'none','stroke-width':1});
 const note=textNode(wrap,'div',editing?(edit.p?'Bấm đầu còn lại của cây '+currentRow.code+' (Chuột phải để chấm lại đầu 1)':'Bấm đầu thứ nhất, sau đó đầu thứ hai của cây. Bấm cùng điểm hai lần để đánh dấu một vị trí.'):hits.length?(hits.some(s=>s.source==='leader')?'Số gọi từ DWG · Đoạn tô màu ước lượng theo nét gần mũi tên · Chuột phải: gán lại / phóng to.':'Vị trí theo '+(hits[0].source==='block'?'tên khối.':'liên kết đã lưu.')+' · Chuột phải: tùy chọn.'):used?'Chưa liên kết trên hình này · Chuột phải chọn Gán vị trí.':'',editing?'editOn':'hint');
 if(src.limited)textNode(wrap,'small','Hình xem nhanh đã giảm nét.');
 for(const s of [...slots].sort((a,b)=>Number(hits.includes(a))-Number(hits.includes(b)))){
  const on=hits.includes(s),color=on?'#e95508':'#087e80';
  const [x1,y1,x2,y2]=s.line,[x,y]=s.point;
  if(s.band)svgNode(svg,'polygon',{points:s.band.join(' '),fill:color,opacity:on?.45:.12,stroke:color,'stroke-width':on?3:1});
  else svgNode(svg,'line',{x1,y1,x2,y2,stroke:color,'stroke-width':on?17:8,opacity:on?.73:.16,'stroke-linecap':'round'});
  if(s.quiet)continue;
  svgNode(svg,'circle',{cx:x,cy:y,r:on?16:11,fill:color,stroke:'white','stroke-width':2});
  svgNode(svg,'text',{x,y:y+(on?6:5),'font-size':on?17:13,'text-anchor':'middle',fill:'white','font-weight':'bold'}).textContent=s.no||'•'
 }
 if(editing&&edit.p)svgNode(svg,'circle',{cx:edit.p[0],cy:edit.p[1],r:10,fill:'#ef580d',stroke:'white','stroke-width':2});
 scroll.oncontextmenu=tools.oncontextmenu=note.oncontextmenu=ev=>{
  ev.preventDefault();ev.stopPropagation();
  if(editing&&edit.p){edit.p=null;drawModules();return}
  openMapMenu(ev)
 };
 svg.onclick=ev=>{
  const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse()),x=p.x,y=p.y;
  if(editing){
   if(!edit.p){edit.p=[x,y];lastMapEditKey=key;drawModules();return}
   const arr=custom.get(key)||[],no=currentRow.uses.find(u=>u.d.key===d.key)?.no;
   const [a,b]=edit.p;
   arr.push({code:currentRow.code,no,line:[a,b,x,y],point:[(a+x)/2,(b+y)/2],source:'manual',replace:!edit.add});
   custom.set(key,arr);customRedo.delete(key);lastMapEditKey=key;edit=null;drawModules();Qe();return
  }
  const slot=pickSlot(slots,x,y,15);
  if(slot){const r=codeRow(d,slot);if(r){linkKey=d.key;choosePart(r);return}}
  note.textContent='Vùng này chưa có liên kết · Chuột phải chọn Gán vị trí.'
 }
}
function nativeMaps(){
 const maps=[];
 if(!activeDoc||De!=='dxf'||vn?.data!==Ne||activeDoc.f.name!==vn.title||!Ne[0])return maps;
 for(const [key,ref] of refs){
  if(ref.sourceKey!==activeDoc.key||!ref.bounds||!lookup(key))continue;
  const [left,top,width]=ref.bounds,doc=lookup(key);
  maps.push({doc,slots:slotList(doc,true),unit:width/1000,ox:left-Ne[0].x0,oy:Ne[0].y1-top})
 }
 const doc=activeDoc,model=data.get(doc.key)?.assembly||vn.kit?.assembly;
 if(model)maps.push({doc,slots:slotList(doc,false),unit:model.w/1000,ox:model.L-Ne[0].x0,oy:Ne[0].y1-model.T});
 return maps
}
let spotlightState=null;
const spotlightBar=make('div','partSpotlight',el('stage'));spotlightBar.hidden=true;
css.textContent+='#partSpotlight{position:absolute;z-index:4;top:8px;left:8px;right:8px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#103345eb;color:white;padding:7px 11px;border-radius:9px;box-shadow:0 4px 14px #0a203040;font-size:13px}#partSpotlight b{color:#ffd28a}#partSpotlight .grow{flex:1;min-width:140px}#partSpotlight button{min-height:28px;padding:3px 9px;font-size:12px;background:#1c4b63;color:white;border-color:#3a6d87}#partSpotlight button:hover{background:#0b8073;border-color:#0b8073}';
function zoomSlotRect(slot,info){
 const {unit,ox,oy}=info;
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
 if(slot.band?.length){
  for(let i=0;i<slot.band.length;i+=2){
   const px=ox+slot.band[i]*unit,py=oy+slot.band[i+1]*unit;
   x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py)
  }
 }else{
  const [a,b,c,e]=slot.line||[...slot.point,...slot.point],[px,py]=slot.point;
  for(const [u,v] of [[a,b],[c,e],[px,py]]){
   const X=ox+u*unit,Y=oy+v*unit;
   x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)
  }
 }
 const pad=Math.max(65*unit,Math.max(x1-x0,y1-y0)*.32);
 x0-=pad;x1+=pad;y0-=pad;y1+=pad;
 const rw=Math.max(1,x1-x0),rh=Math.max(1,y1-y0);
 Rl();Oe=null;Gr('pan');Jn=1;
 Jn=Math.max(1.15,Math.min(85,.56*Math.min(ve.width/rw,ve.height/rh)/rn()));
 gi=(nn/2-x0-rw/2)*rn();vi=(an/2-y0-rh/2)*rn();
 Qe()
}
function renderSpotlight(){
 if(!spotlightState||!activeDoc||De!=='dxf'){spotlightBar.hidden=true;return}
 const {row,hits,idx}=spotlightState,cur=hits[idx];
 if(!cur||cur.sheet!==activeDoc){spotlightBar.hidden=true;return}
 spotlightBar.hidden=false;spotlightBar.replaceChildren();
 const titleWrap=document.createElement('span');titleWrap.className='grow';
 const bEl=document.createElement('b');bEl.textContent=row.code+(cur.slot.no?'  #'+cur.slot.no:'');
 titleWrap.append('Định vị: ',bEl,' · '+(cur.sheet!==cur.main?'Tờ phụ '+cur.sheet.f.name:codeOf(cur.main))+' ('+(idx+1)+'/'+hits.length+')');
 spotlightBar.append(titleWrap);
 if(hits.length>1){
  action(spotlightBar,'‹ Trước',()=>stepSpotlight(-1));
  action(spotlightBar,'Tiếp ›',()=>stepSpotlight(1))
 }
 if(row.doc&&!row.doc.offline)action(spotlightBar,'Bản chi tiết',()=>{spotlightState=null;spotlightBar.hidden=true;openDoc(row.doc)});
 action(spotlightBar,'Bản lắp ↔ Cây',()=>openLinks(row,cur.main.key));
 action(spotlightBar,'Toàn trang',()=>Ya());
 action(spotlightBar,'×',()=>{spotlightState=null;spotlightBar.hidden=true;Qe()})
}
function syncSpotSlot(cur,info){
 if(!info)return cur.slot;
 const found=info.slots.find(x=>x===cur.slot||(x.code===cur.slot.code&&String(x.no||'')===String(cur.slot.no||'')&&Math.hypot(x.point[0]-cur.slot.point[0],x.point[1]-cur.slot.point[1])<1));
 if(found)cur.slot=found;
 return cur.slot
}
async function stepSpotlight(dir){
 if(!spotlightState||busy||working)return;
 const {hits,row}=spotlightState;
 spotlightState.idx=(spotlightState.idx+dir+hits.length)%hits.length;
 const cur=hits[spotlightState.idx];
 if(activeDoc!==cur.sheet)await openDoc(cur.sheet);
 spotlightState={row,hits,idx:hits.indexOf(cur)};
 currentRow=row;
 const info=nativeMaps().find(m=>m.doc===cur.sheet)||nativeMaps()[0];
 if(info){zoomSlotRect(syncSpotSlot(cur,info),info)}
 renderSpotlight()
}
async function focusRowOnAssembly(r,preferSheet){
 if(!r||busy||working)return;
 adoptSheets();
 const hits=[];
 for(const u of r.uses){
  if(u.d.manual)continue;
  const unreadSubs=project().filter(s=>s!==u.d&&codeOf(s)===codeOf(u.d)&&rev(s.f.name)===rev(u.d.f.name)&&!data.has(s.key));
  if(unreadSubs.length){await scan(unreadSubs);adoptSheets()}
  for(const [sh,s] of allSlotsOf(u.d))if(!sh.offline&&s.code===r.code&&(!s.no||!u.no||String(s.no)===String(u.no)))hits.push({sheet:sh,main:u.d,slot:s})
 }
 if(panel.open)panel.close();
 if(box.open)box.close();
 if(!hits.length){
  const fallback=preferSheet||r.uses.find(u=>!u.d.manual&&!u.d.offline)?.d;
  if(fallback&&activeDoc!==fallback)await openDoc(fallback);
  Ue('Chưa tìm thấy mũi tên số gọi tự động của '+r.code+' trên bản lắp.');return
 }
 if(preferSheet){
  const pi=hits.findIndex(h=>h.sheet===preferSheet);
  if(pi>0)hits.unshift(...hits.splice(pi,1))
 }
 spotlightState={row:r,hits,idx:0};
 currentRow=r;
 const cur=hits[0];
 if(activeDoc!==cur.sheet)await openDoc(cur.sheet);
 spotlightState={row:r,hits,idx:0};
 const info=nativeMaps().find(m=>m.doc===cur.sheet)||nativeMaps()[0];
 if(info){zoomSlotRect(syncSpotSlot(cur,info),info)}
 renderSpotlight();
 Ue('Đã phóng tới '+r.code+(cur.slot.no?' #'+cur.slot.no:'')+' trên '+cur.sheet.f.name)
}
zoomBomPart=async(code,no)=>{
 const d=activeDoc;if(!d||busy||working)return;
 if(!data.has(d.key)&&vn?.kit)data.set(d.key,vn.kit);
 if(!data.has(d.key))await scan([d]);
 if(!chosen.has(d.key))chosen.set(d.key,1);
 const subs=project().filter(s=>s!==d&&codeOf(s)===codeOf(d)&&rev(s.f.name)===rev(d.f.name)&&!data.has(s.key));
 if(subs.length)await scan(subs);
 const rows=rowsForPick();
 const r=rows.find(v=>relevant(v,d,{code:String(code).toUpperCase(),no}))||rows.find(v=>v.code===String(code).toUpperCase());
 if(r)await focusRowOnAssembly(r,d);
 else Ue('Không tìm thấy dòng '+code+' trong bảng kê đang chọn.')
};
new MutationObserver(()=>{if(spotlightState&&spotlightState.hits[spotlightState.idx]?.sheet!==activeDoc){spotlightState=null;spotlightBar.hidden=true}}).observe(el('name'),{childList:true});
goToBomPart=async(code,no)=>{
 const d=activeDoc;if(!d||busy||working)return;
 if(!chosen.has(d.key))chosen.set(d.key,1);
 if(!box.open)box.showModal();
 mode='pick';clearFilter();updateJobs();render();
 const match=()=>rowsForPick().find(r=>relevant(r,d,{code:String(code).toUpperCase(),no}));
 const r=match();if(r?.doc&&!data.has(r.doc.key))await scan([r.doc]);
 if(box.open&&match())openLinks(match(),d.key)
};
const jumpLinks=btn('jumpLinks','Bản lắp ↔ Cây',title);
const pickSwitch=btn('pickSwitch','Chọn cây: bật',title);pickSwitch.className='ctxOnly';
pickSwitch.setAttribute('aria-pressed','true');
pickSwitch.onclick=()=>{
 const on=pickSwitch.getAttribute('aria-pressed')!=='true';
 pickSwitch.setAttribute('aria-pressed',String(on));pickSwitch.textContent=on?'Chọn cây: bật':'Chọn cây: tắt';Qe()
};
pickSwitch.hidden=jumpLinks.hidden=true;
function updateJump(){const top=activeDoc&&(!kind(activeDoc).length&&parentOf(activeDoc));jumpLinks.hidden=!(De==='dxf'&&(vn?.kit?.bom?.length||top));pickSwitch.hidden=!nativeMaps().some(m=>m.slots.length)}
new MutationObserver(updateJump).observe(el('name'),{childList:true});
ctxNativeSlotHook=(wx,wy)=>{
 if(busy||working)return null;
 for(const info of nativeMaps()){
  const {doc,slots,unit,ox,oy}=info;
  const s=pickSlot(slots,(wx-ox)/unit,(wy-oy)/unit,Math.min(14,7/(rn()*unit)+2.5));
  if(!s)continue;
  const mainDoc=(!kind(doc).length&&parentOf(doc))||doc;
  const ensureRow=()=>{if(!chosen.has(mainDoc.key))chosen.set(mainDoc.key,1);return rowsForPick().find(r=>relevant(r,doc,s))};
  const r0=ensureRow();
  return{
   code:s.code,no:s.no,hasDetail:!!(r0?.doc&&!r0.doc.offline),
   zoomHere:()=>{if(r0){currentRow=r0;spotlightState={row:r0,hits:[{sheet:doc,main:mainDoc,slot:s}],idx:0}}zoomSlotRect(s,info);renderSpotlight()},
   openDetail:()=>{const r=ensureRow();if(r?.doc&&!r.doc.offline)openDoc(r.doc)},
   openInLinkBoard:()=>{
    if(!chosen.has(mainDoc.key))chosen.set(mainDoc.key,1);
    mode='pick';clearFilter();if(!box.open)box.showModal();updateJobs();render();
    const r=rowsForPick().find(v=>relevant(v,doc,s));
    const go=()=>openLinks(rowsForPick().find(v=>relevant(v,doc,s)),mainDoc.key);
    if(r?.doc&&!data.has(r.doc.key))scan([r.doc]).then(go);else go()
   }
  }
 }
 return null
};
jumpLinks.onclick=async()=>{
 const d=activeDoc;if(!d||working||busy)return;
 const main=(!kind(d).length&&parentOf(d))||d;
 if(!box.open)box.showModal();
 if(!chosen.has(main.key))chosen.set(main.key,1);
 clearFilter();mode='pick';await scan([main],true);
 if(box.open)openLinks(undefined,main.key)
};
rememberKit=d=>{data.set(d.key,vn.kit);adoptSheets();updateJump();Qe()};
mapPaint=scale=>{
 if(!currentRow)return;for(const info of nativeMaps()){if(!belongs(currentRow,info.doc))continue;
 const {slots,unit,ox,oy}=info;Xt.save();Xt.setLineDash([]);Xt.lineCap='round';
 const spotSlot=spotlightState?.hits[spotlightState.idx]?.slot;
 for(const slot of slots)if(relevant(currentRow,info.doc,slot)){
  const [a,b,x,y]=slot.line,isSpot=slot===spotSlot;
  if(slot.band){Xt.fillStyle=isSpot?'#ee5c0988':'#ee5c0966';Xt.beginPath();for(let i=0;i<slot.band.length;i+=2)Xt.lineTo(ox+slot.band[i]*unit,oy+slot.band[i+1]*unit);Xt.closePath();Xt.fill();if(isSpot){Xt.strokeStyle='#c93e00';Xt.lineWidth=2.8/scale;Xt.stroke()}}
  else{Xt.strokeStyle='#ee5c09ad';Xt.lineWidth=(isSpot?14:11)/scale;Xt.beginPath();Xt.moveTo(ox+a*unit,oy+b*unit);Xt.lineTo(ox+x*unit,oy+y*unit);Xt.stroke()}
  const px=ox+slot.point[0]*unit,py=oy+slot.point[1]*unit;
  if(isSpot){Xt.strokeStyle='#ff6a00';Xt.lineWidth=2.5/scale;Xt.beginPath();Xt.arc(px,py,18/scale,0,Math.PI*2);Xt.stroke()}
  Xt.fillStyle='#e3540b';Xt.beginPath();Xt.arc(px,py,(isSpot?11:7)/scale,0,Math.PI*2);Xt.fill();
  if(isSpot&&slot.no){Xt.fillStyle='white';Xt.font='bold '+(12/scale)+'px Arial';Xt.textAlign='center';Xt.fillText(slot.no,px,py+4.2/scale)}
 }
 Xt.restore()}
};
mapClick=(x,y)=>{
 if(li!=='pan'||pairMode||busy||working||pickSwitch.getAttribute('aria-pressed')==='false')return false;
 for(const info of nativeMaps()){
 const {doc,model,slots,unit,ox,oy}=info;
 const s=pickSlot(slots,(x-ox)/unit,(y-oy)/unit,Math.min(13,6/(rn()*unit)+2));
 if(!s)continue;
 const mainDoc=(!kind(doc).length&&parentOf(doc))||doc;
 if(!chosen.has(mainDoc.key))chosen.set(mainDoc.key,1);
 mode='pick';clearFilter();
 if(!box.open)box.showModal();updateJobs();render();
 const open=()=>openLinks(rowsForPick().find(r=>relevant(r,doc,s)),mainDoc.key);
 const r=rowsForPick().find(r=>relevant(r,doc,s));
 if(r?.doc&&!data.has(r.doc.key))scan([r.doc]).then(open);else open();
 return true
 }return false
};
$('SearchRow').oninput=drawCodes;
$('ShowAll').onclick=()=>{showAll=!showAll;drawModules()};
$('StoreLink').onclick=()=>$('Save').click();
$('ExitLink').onclick=()=>panel.close();
panel.onclose=()=>{edit=null;updateJump();render()};
const explore=action($('Pick').parentNode,'Bản lắp ↔ Cây',()=>openLinks());explore.id='explore';explore.className='go';$('Pick').before(explore);

let running=false,batchKeys=null,warnings=[];
const omit=new Set(),itemId=(d,b)=>JSON.stringify([d.key,b.no,b.code,b.desc,kind(d).indexOf(b)]);
function reviewIssue(d,b){
 const flags=[];
 if(b.struck)flags.push('Gạch bỏ trên BOM');
 if(b.strikeDoubt)flags.push('Nghi gạch bỏ, kiểm tra');
 if(b.replaced)flags.push('Thay bằng dòng '+b.replaced+(b.replaceRev?' (có Δ'+b.replaceRev+')':''));
 if(kind(d).some(v=>v!==b&&!omit.has(itemId(d,v))&&v.code===b.code))flags.push('Trùng mã trong BOM');
 const other=b.desc?.match(/^([A-Z0-9]+-[-A-Z0-9]+)_/i)?.[1];
 if(other&&other.toUpperCase()!==b.code)flags.push('Mã mô tả '+other.toUpperCase()+' khác CODE');
 if(b.no&&kind(d).some(v=>v!==b&&v.no===b.no))flags.push('Trùng STT');
 return flags
}
function reviewInfo(d,b){
 const flags=[];
 if(b.revMark)flags.push('Sửa đổi '+b.revMark);
 if(b.rem)flags.push('REM '+b.rem);
 return flags
}
function review(d,b){return [...reviewIssue(d,b),...reviewInfo(d,b)].join(' · ')}
function allPins(d,b){return [...pins(d,b),...sheetPins(d,b)]}
function pins(d,b){
 return slotList(d,false).filter(s=>s.code===b.code&&(s.no?String(s.no)===String(b.no):kind(d).filter(v=>v.code===b.code).length===1))
}
function showBOM(host,d,n){
 adoptSheets();
 const body=textNode(host,'details','','noPrint'),rows=kind(d),active=rows.filter(b=>!omit.has(itemId(d,b)));
 const flags=active.filter(b=>reviewIssue(d,b).length).length;
 const auto=rows.filter(b=>offReason(d,b).startsWith('Tự bỏ')).length;
 textNode(body,'summary',(auto?auto+' dòng tự bỏ · ':'')+'BOM · '+active.length+'/'+rows.length+' dòng · '+active.reduce((v,b)=>v+b.qty*n,0)+' chi tiết · '+active.filter(b=>allPins(d,b).length).length+' dòng có vị trí'+(flags?' · '+flags+' cần kiểm tra mã':'')+' · Chỉnh dòng',flags?'warn':'status');
 const doubtful=rows.filter(b=>b.replaced&&b.replaceRev&&omit.has(itemId(d,b)));
 for(const b of doubtful){
  const bar=textNode(host,'div','','warn line noPrint');
  textNode(bar,'span','⚠ Dòng #'+(b.no||'–')+' '+b.code+' '+(rev(b.desc)?'v'+rev(b.desc):'')+' có dấu sửa đổi Δ'+b.replaceRev+' nhưng không có số gọi (đang tự bỏ theo #'+b.replaced+').','grow');
  action(bar,'Giữ lại #'+(b.no||''),()=>{omit.delete(itemId(d,b));render()})
 }
 body.ontoggle=()=>{
  if(!body.open||body.childElementCount>1)return;
  textNode(body,'div','Dòng gạch bỏ và dòng bị thay bằng phiên bản mới đã tự bỏ tích. Tích lại nếu bản phát hành vẫn dùng. Số dấu trên hình không thay cho QTY.','hint');const rs=revSummary(d);if(rs)textNode(body,'div',rs,'status');
  for(const b of rows){
   const l=textNode(body,'label','','job'),cb=textNode(l,'input',''),key=itemId(d,b);
   cb.type='checkbox';cb.checked=!omit.has(key);
   if(b.struck||b.replaced)l.classList.add('struck');
   textNode(l,'div','#'+(b.no||'–')+'  '+b.code+'  '+(rev(b.desc)?'v'+rev(b.desc):'')+' · '+b.qty+' × '+n+' = '+b.qty*n+' · '+allPins(d,b).length+' dấu  '+review(d,b),reviewIssue(d,b).length?'warn':'');
   l.title=b.desc;
   cb.onchange=()=>{if(cb.checked)omit.delete(key);else omit.add(key);render();const next=[...$('Modules').querySelectorAll('details')][[...chosen.keys()].indexOf(d.key)];if(next)next.open=true}
  }
 }
}
function reportBatch(){
 const host=$('Report');host.replaceChildren();
 if(!warnings.length)return;
 const det=textNode(host,'details','','warn');
 textNode(det,'summary',warnings.length+' lưu ý khi quét thư mục · Xem danh sách');
 for(const w of warnings)textNode(det,'div',w)
}
async function walkDrop(entries){
 const list=[];
 async function visit(e){
  if(e.isFile){const f=await new Promise((ok,no)=>e.file(ok,no));list.push([f,e.fullPath.slice(1)]);return}
  const reader=e.createReader();
  for(;;){
   const group=await new Promise((ok,no)=>reader.readEntries(ok,no));
   if(!group.length)break;
   for(const item of group)await visit(item)
  }
 }
 for(const e of entries)await visit(e);
 return list
}
window.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()},true);
window.addEventListener('drop',e=>{
 const entries=[...e.dataTransfer.items].map(i=>i.webkitGetAsEntry?.()).filter(Boolean);
 if(!entries.some(e=>e.isDirectory))return;
 e.preventDefault();e.stopImmediatePropagation();
 const handles=[...e.dataTransfer.items].filter(i=>i.kind==='file').map(i=>i.getAsFileSystemHandle?.().catch(()=>null));
 runFolder(async()=>{
  const roots=await Promise.all(handles);
  if(!roots.length||roots.some(h=>!h))return walkDrop(entries);
  const list=[];
  async function visit(handle,path){
   if(abort)return;
   if(handle.kind==='directory'){
    for await(const child of handle.values())await visit(child,path+'/'+child.name)
   }else if(/\.(dwg|dxf|zip)$/i.test(path))list.push([await handle.getFile(),path])
  }
  try{for(const h of roots)await visit(h,h.name);return list}
  catch{return walkDrop(entries)}
 })
},true);
$('Auto').onclick=()=>{if(window.__mechLensPreferZipBatch?.())$('BatchFiles').click();else $('Batch').click()};
$('Batch').onchange=e=>{
 const arr=[...e.target.files].map(f=>[f,f.webkitRelativePath||f.name]);e.target.value='';runFolder(arr)
};
$('BatchFiles').onchange=e=>{
 const arr=[...e.target.files].map(f=>[f,f.webkitRelativePath||f.name]);e.target.value='';runFolder(arr)
};
window.__mechLensKitBridge={
 runBatchFiles:arr=>runFolder(arr),
 openSingleFile:(f,p)=>Yd(f,p||f.name),
 cancelTool:()=>{if(pairMode){it('pair').click();return true}if(li!=='pan'){Gr('pan');Qe();return true}return false}
};
$('Pdf').onclick=()=>makePDF().catch(e=>{$('Msg').textContent='Lỗi PDF · '+e.message});
async function runFolder(input){
 if(exporting||running||working||busy||panel.open)return;
 if(!box.open)box.showModal();
 if((chosen.size||picked.size)&&!confirm('Tạo phiếu mới từ thư mục này và đặt lại lựa chọn, số đã nhặt?'))return;
 running=true;abort=false;
 const lock=on=>{for(const k of ['Auto','Files','Dir','Load','New','Clear','Quick','All','Pdf','Save','Close'])$(k).disabled=on};
 lock(true);$('Stop').hidden=false;$('Msg').textContent='Đang tìm DWG và DXF trong các thư mục con…';
 try{
  const items=typeof input==='function'?await input():input,files=new Set(),issues=[];
  for(const [f,path] of items){
   if(abort)return;
   if(/\.(dwg|dxf)$/i.test(path))files.add(addDoc(f,path));
   if(/\.zip$/i.test(path)){
    $('Msg').textContent='Giải nén '+path;await yieldCad();
    if(await readDrawing(f,path)===false){issues.push('Không mở được '+path);continue}
    for(const [p,raw] of ki)if(/\.(dwg|dxf)$/i.test(p)){
     const d=addDoc(new File([raw],p.split('/').pop()),path+'/'+p,raw);
     d.raw=raw;d.f=new File([raw],d.f.name);data.delete(d.key);files.add(d)
    }
   }
  }
  if(!files.size){$('Msg').textContent='Không thấy DWG hoặc DXF. '+issues.join(' ');return}
  warnings=issues;batchKeys=new Set([...files].map(id));chosen.clear();picked.clear();assigned.clear();omit.clear();compare.clear();currentRow=null;
  mode='pick';clearFilter();$('Module').value='';drawFiles();
  const groups=new Map();
  for(const d of files){
   const k=[codeOf(d),rev(d.f.name),d.f.size].join('|');
   if(!groups.has(k))groups.set(k,[]);
   groups.get(k).push(d);delete d.copyId;
   custom.delete(mapId(d.key,false));custom.delete(mapId(d.key,true));refs.delete(d.key);
  }
  for(const arr of groups.values())if(arr.length>1){
   for(const d of arr){
    if(abort)return;
    try{const buf=await d.f.arrayBuffer();d.copyId=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf))).join('.')}catch{}
   }
  }
  await scan([...files].sort((a,b)=>Number(likely(b))-Number(likely(a))));
  lock(true);if(abort)return;
  const refsByCode=new Set(),roots=new Map();
  for(const d of files)for(const b of kind(d))if(b.code!==codeOf(d))refsByCode.add(b.code);
  const hasBars=d=>kind(d).some(b=>typeOf(b.desc)==='pipe');
  const focus=[...files].some(hasBars);
  if(focus)warnings.push('Phiếu tự chọn BOM có cây / ống. Mỗi module 1 bộ mặc định. Kiểm tra số bộ, phiên bản và các dòng đã hủy.');
  for(const d of [...files].sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true}))){
   if(failed.has(d.key)){warnings.push('Lỗi đọc · '+d.path);continue}
   if(!kind(d).length){
    if(likely(d))warnings.push('Chưa thấy BOM · '+d.path);
    continue
   }
   const sub=refsByCode.has(codeOf(d))||(!likely(d)&&kind(d).every(b=>/NUTSERT|SCREW|BOLT|WASHER|RIVET/i.test(b.desc)));
   if(focus ? !hasBars(d) : sub){
    warnings.push((focus?'Ngoài nhóm cây':'Không cộng riêng BOM phụ')+' · '+d.path);continue
   }
   const code=codeOf(d),old=roots.get(code);
   if(old){
    if(d.copyId&&d.copyId===old.copyId)continue;
    chosen.delete(old.key);warnings.push('Chưa cộng các tờ cùng mã, hãy chọn bản phát hành · '+old.path+' / '+d.path);continue
   }
   roots.set(code,d);chosen.set(d.key,1)
  }
  updateJobs();render();
  if(!chosen.size){$('Msg').textContent='Chưa xác định được module độc lập. Xem lưu ý và tích tờ có BOM để tải PDF.';return}
  await makePDF(true)
 }catch(e){$('Msg').textContent='Không hoàn tất · '+e.message+' · Thử nút Thư mục → PDF.'}
 finally{running=false;lock(false);$('Stop').hidden=true;$('Folder').value=''}
}

// A4 pages rendered locally so Vietnamese text and CAD paths need no network fonts.
function packPDF(images){
 const bytes=[],offsets=[0],encode=new TextEncoder();let size=0;
 function push(v){const part=typeof v==='string'?encode.encode(v):v;bytes.push(part);size+=part.length}
 function obj(n,v){offsets[n]=size;push(n+' 0 obj\n'+v+'\nendobj\n')}
 push('%PDF-1.4\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 images.forEach((im,i)=>{
  const n=3+i*3,draw='q 595 0 0 842 0 0 cm /Im Do Q\n';
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>');
  obj(n+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream');
  offsets[n+2]=size;push((n+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.length+' >>\nstream\n');push(im);push('\nendstream\nendobj\n')
 });
 const x=size;push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
 for(const n of offsets.slice(1))push(String(n).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF\n');
 return new Blob(bytes,{type:'application/pdf'})
}
let exporting=false;
async function makePDF(auto=false){
 if(exporting||working||running&&!auto)return;
 const rows=rowsForPick();
 if(!rows.length){$('Msg').textContent='Chọn module có BOM trước khi xuất.';return}
 exporting=true;abort=false;$('Pdf').disabled=true;$('Stop').hidden=false;
 const area=box.querySelector('.work'),jobs=$('Jobs'),bar=box.querySelector('.bar');area.inert=jobs.inert=bar.inert=true;
 try{
 const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const c=canvas.getContext('2d'),pages=[],ink='#10364a',green='#006c60',rust='#a2430b',gray='#486171';
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function label(s,x,y,w,size=22,color=ink,bold=false){
  s=String(s);const f=n=>(bold?'bold ':'')+n+'px Arial';c.font=f(size);
  if(w&&c.measureText(s).width>w){
   size=Math.max(15,Math.floor(size*w/c.measureText(s).width));c.font=f(size);
   if(c.measureText(s).width>w){while(s.length>3&&c.measureText(s+'…').width>w)s=s.slice(0,-1);s+='…'}
  }
  c.fillStyle=color;c.fillText(s,x,y)
 }
 function page(title,info){
  rect(0,0,1240,1754,'white');rect(55,54,10,86,green);
  label('MECHLENS   /   23                                     XƯỞNG LẮP RÁP',86,76,710,20,green,true);
  label(title,85,124,1060,38,ink,true);label(info,55,176,1130,22,gray);
  rect(55,1660,1130,2,'#b4c9d0');label('Đối chiếu bản phát hành trước khi lắp   •   Người kiểm tra _____________________',55,1700,960,21,gray);
  label('Trang '+(pages.length+1),1070,1700,110,21,green,true)
 }
 async function save(){
  $('Msg').textContent='Tạo PDF · trang '+(pages.length+1);
  const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.94));
  if(!blob)throw Error('Không đủ bộ nhớ tạo trang PDF');
  pages.push(new Uint8Array(await blob.arrayBuffer()));if(abort)throw Error('Đã dừng xuất PDF')
 }
 function diagram(v,x,y,w,h,assembly=false){
  if(!v?.path||!Number.isFinite(v.height))return;
  const scale=Math.min(w/1020,h/(v.height+18));
  c.save();c.translate(x+(w-1000*scale)/2,y+(h-v.height*scale)/2);c.scale(scale,scale);
  c.strokeStyle=assembly?'#597282':ink;c.lineWidth=assembly?1:1.7;
  c.stroke(new Path2D(v.path));
  for(const [a,b,px,py,hidden] of v.marks||[]){
   if(hidden)continue;
   c.beginPath();c.arc(a,b,5,0,Math.PI*2);c.fillStyle='#d44c09';c.fill()
  }
  c.restore();return [x+(w-1000*scale)/2,y+(h-v.height*scale)/2,scale]
 }
 function mapPage(d,active,sheet){
  const a=data.get((sheet||d).key)?.assembly;
  if(!a?.path){label('Chưa có sơ đồ tự động. Tra số gọi trên bản lắp gốc.',70,325,1100,25,rust);return}
  const [ox,oy,s]=diagram(a,56,202,1128,sheet?1420:579,true),placed=[];
  for(const b of active)for(const p of sheet?a.slots.filter(x=>x.code===b.code&&String(x.no)===String(b.no)):pins(d,b)){
   const [u,v]=p.point,x=ox+s*u,y=oy+s*v;
   if(p.band){c.fillStyle='rgba(214,76,9,.3)';c.beginPath();for(let i=0;i<p.band.length;i+=2)c.lineTo(ox+s*p.band[i],oy+s*p.band[i+1]);c.closePath();c.fill()}
   if(placed.some(t=>t.no===b.no&&Math.hypot(t.x-x,t.y-y)<22))continue;
   let cx=x,cy=y;
   for(let i=0;i<100;i++){
    const r=5*Math.sqrt(i*5);cx=x+r*Math.cos(i*2.4);cy=y+r*Math.sin(i*2.4);
    if(!placed.some(t=>Math.hypot(t.cx-cx,t.cy-cy)<35))break
   }
   placed.push({cx,cy,x,y,no:b.no});
   c.strokeStyle=rust;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(cx,cy);c.stroke();
   c.fillStyle=rust;c.beginPath();c.arc(x,y,4,0,7);c.fill();
   c.fillStyle='#b6480c';c.beginPath();c.arc(cx,cy,16,0,7);c.fill();
   c.textAlign='center';label(b.no||'?',cx,cy+7,29,20,'white',true);c.textAlign='left'
  }
 }
 const modules=[...chosen].map(([k,n])=>[lookup(k),n]).filter(([d])=>d);
 const pdfScope=$('PdfScope')?.value||'bars';
 const frame=rows.filter(r=>meta(r).type==='pipe'||/BASE[ _-]*PLATE|TAM DE/i.test(fold(describe(r))));
 const cards=pdfScope==='all'?rows:pdfScope==='shown'&&shown.length?shown:(frame.length?frame:rows);
 const cardUnit=pdfScope==='bars'&&frame.length?'cây':'chi tiết';
 const sum=list=>list.reduce((n,r)=>n+r.qty,0);
 for(const [d,n] of modules){
  const all=kind(d),active=all.filter(b=>!omit.has(itemId(d,b))),a=data.get(d.key)?.assembly;
  let index=0;
  do{
   page('Bảng kê lắp   /   '+codeOf(d)+'    × '+n,[d.f.name,revSummary(d)].filter(Boolean).join('   •   '));
   let y=265;
   if(index===0){mapPage(d,active);y=820}
   label(active.length+'/'+all.length+' dòng   •   '+sum(active)*n+' chi tiết   •   '+active.filter(b=>allPins(d,b).length).length+' dòng có dấu gợi ý'+(a?.limited?'   •   Hình giảm nét':'')+'   •   Kiểm tra dòng sửa đổi, gạch bỏ',55,y-12,1130,21,green,true);
   const cols=[66,133,444,537,632,725,815];
   function line(values,bg,head=false){
    rect(55,y,1130,34,bg);
    values.forEach((v,j)=>label(v,cols[j],y+24,(cols[j+1]||1180)-cols[j]-9,20,head?'white':j===6&&!/^✓/.test(v)?rust:j===6?green:ink,head||j===4));y+=34
   }
   line(['STT','Mã chi tiết','VER','SL/bộ','Cần','Dấu','Đối chiếu'],ink,true);
   while(index<all.length&&y+34<=1647){
    const b=all[index++],skip=omit.has(itemId(d,b)),r=rows.find(r=>r.code===b.code&&rev(r.desc)===rev(b.desc)&&r.uses.some(u=>u.d===d&&u.no===b.no)&&(!batchKeys||product(r.desc)===product(b.desc)));
    const marks=allPins(d,b).length;
    const issues=[...reviewIssue(d,b),r?.issue?.split(' · ')[0],!marks?'Thiếu dấu':marks!==b.qty?'Dấu ≠ SL/bộ':''].filter((v,i,l)=>v&&l.indexOf(v)===i);
    const status=skip?offReason(d,b):issues.length?issues.join(' / '):'✓'+(b.revMark?' · Δ'+b.revMark:'');
    line([b.no||'–',b.code,rev(b.desc)||'–',b.qty,skip?'–':b.qty*n,marks,status],skip?'#ffe4d5':index%2?'#edf4f6':'white')
   }
   await save()
  }while(index<all.length)
  for(const sh of sheetsOf(d))if(active.some(b=>sheetPins(d,b).some(x=>x.sheetOf===d.key&&data.get(sh.key).assembly.slots.includes(x)))){page('Tờ lắp phụ   /   '+codeOf(d)+'    × '+n,sh.f.name);mapPage(d,active,sh);await save()}
 }
 const summary=modules.length+' module   /   '+sum(rows)+' chi tiết theo BOM   /   '+sum(cards)+' '+cardUnit+' trên thẻ nhận dạng   /   '+rows.filter(r=>r.issue).length+' dòng cần kiểm tra mã / tệp';
 for(let i=0;i<rows.length;i+=40){
  page('Tổng hợp vật tư   /   '+rows.length+' dòng',summary);
  const col=[65,375,454,548,650,852];
  function drawRow(y,items,head=false){
   rect(55,y,1130,35,head?ink:y%2?'#edf4f6':'white');
   items.forEach((v,j)=>label(v,col[j],y+24,(col[j+1]||1180)-col[j]-10,20,head?'white':j===5&&!/^✓/.test(v)?rust:j===5?green:ink,head||j===2))
  }
  drawRow(201,['Mã chi tiết','VER','SL','Dài / khổ ≈','Tiết diện','Tệp / cảnh báo'],true);
  rows.slice(i,i+40).forEach((r,j)=>{
   const sz=traits(r).find(t=>/^(?:Dài|Khổ)/.test(t))||'–';
   drawRow(236+35*j,[r.code,rev(r.desc)||'–',r.qty,sz.replace(/^(?:Dài (?:đã xác nhận |≈ )|Khổ ≈ )/,'').replace(' (ước lượng)','~'),meta(r).size||'–',r.issue||('✓'+(r.revMark?' · Δ'+r.revMark:''))])
  });
  await save()
 }
 let top=9999;
 const CARD=466;
 function newCardPage(){page(cardUnit==='cây'?'Nhận dạng cây':'Nhận dạng chi tiết',summary+'   /   chấm cam = tâm lỗ thấy được, hình không theo tỉ lệ');top=211}
 // zoomed piece of the assembly view around the bar (or callout point for plates/brackets), highlighted in orange
 function locator(iso,x,y,w,h){
  const s0=iso.slot,b=s0.band,asm=data.get(iso.d.key)?.assembly||[iso.d,...sheetsOf(iso.main||iso.d)].map(k=>data.get(k.key)?.assembly).find(a=>a?.path&&a.slots?.includes(s0));
  if(!asm?.path){if(iso.view)diagram(iso.view,x,y,w,h);return}
  let l=Infinity,r=-Infinity,t=Infinity,u=-Infinity;
  if(b?.length){
   for(let i=0;i<b.length;i+=2){l=Math.min(l,b[i]);r=Math.max(r,b[i]);t=Math.min(t,b[i+1]);u=Math.max(u,b[i+1])}
  }else if(s0.point){
   const [px,py]=s0.point,[x1,y1,x2,y2]=s0.line||[px,py,px,py];
   l=Math.min(px,x1,x2)-55;r=Math.max(px,x1,x2)+55;t=Math.min(py,y1,y2)-55;u=Math.max(py,y1,y2)+55
  }else{if(iso.view)diagram(iso.view,x,y,w,h);return}
  let cw=Math.max(r-l,65)*1.38,ch=Math.max(u-t,65)*1.38;
  if(cw/ch>w/h)ch=cw*h/w;else cw=ch*w/h;
  const cx=(l+r)/2,cy=(t+u)/2,k=w/cw;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  c.translate(x+w/2-cx*k,y+h/2-cy*k);c.scale(k,k);
  if(b?.length){
   c.fillStyle='rgba(214,76,9,.45)';c.beginPath();for(let i=0;i<b.length;i+=2)c.lineTo(b[i],b[i+1]);c.closePath();c.fill();
  }else if(s0.line&&Math.hypot(s0.line[2]-s0.line[0],s0.line[3]-s0.line[1])>2){
   c.strokeStyle='rgba(214,76,9,.55)';c.lineWidth=14/k;c.lineCap='round';c.beginPath();c.moveTo(s0.line[0],s0.line[1]);c.lineTo(s0.line[2],s0.line[3]);c.stroke()
  }
  c.strokeStyle='#597282';c.lineWidth=1/k*1.1;c.stroke(new Path2D(asm.path));
  if(b?.length){
   c.strokeStyle='#c2470a';c.lineWidth=2/k;c.beginPath();for(let i=0;i<b.length;i+=2)c.lineTo(b[i],b[i+1]);c.closePath();c.stroke();
  }else if(s0.point){
   const [px,py]=s0.point;
   c.strokeStyle='#d44c09';c.lineWidth=2.5/k;c.beginPath();c.arc(px,py,16/k,0,Math.PI*2);c.stroke();
   c.fillStyle='#d44c09';c.beginPath();c.arc(px,py,5.5/k,0,Math.PI*2);c.fill()
  }
  c.restore()
 }
 for(const r of cards){
  if(top+CARD>1652){if(top<9999)await save();newCardPage()}
  const m=meta(r),views=(m.a?.views||[]).slice(0,4),t=r.doc&&titleOf(r.doc),iso=asmView(r),y=top,ver=t?.ver||rev(r.desc);
  rect(55,y,1130,62,ink);
  label(r.code,75,y+43,640,34,'white',true);
  if(ver)label('VER '+ver,740,y+40,150,22,'#bfe3dc',true);
  rect(1005,y,180,62,rust);c.textAlign='center';label('SL  '+r.qty,1095,y+44,170,34,'white',true);c.textAlign='left';
  const L=lenOf(m.a),pd=!m.size&&plateDims(m.a),h=holeText(m.a),hp=holeProfile(m.a);
  const lenFact=m.tag.length?'L = '+m.tag.length+' mm':pd?'Khổ ≈ '+pd:m.a?.extracted&&m.a.estLen?'L ≈ '+m.a.estLen+' mm (ước lượng)':L?'L ≈ '+Math.round(L)+' mm':'';
  const facts=[m.size&&m.size.replace(/X/gi,'×'),lenFact,h?'Lỗ '+h:'',m.a?.notes&&!m.a.extracted?m.a.notes.replace('Đai ốc rút · ',''):''].filter(Boolean);
  label(facts.join('     |     ')||'Chưa có số đo',68,y+98,1110,25,ink,true);
  const subParts=[hp?hp.detail:'',shortName(r),t?.code&&t.code!==r.code?'Bản vẽ '+t.code:'',t?.date].filter(Boolean);
  label(subParts.join('   ·   '),68,y+130,1110,18,hp?.asym?rust:hp?green:gray,!!hp);
  const py=y+146,ph=246,w2=iso?760:1130;
  rect(55,py,w2,ph,'#f3f7f9');
  label(r.doc?'2D  bản chi tiết':'Hình chiếu tách từ bản lắp (thiếu DWG chi tiết)',66,py+20,w2-24,15,r.doc?gray:rust,true);
  if(views.length){
   views.forEach((v,i)=>diagram(v,62,py+26+(ph-32)*i/views.length,w2-14,(ph-32)/views.length));
   if(hp){
    label('← '+hp.left+' mm',66,py+ph-8,140,14,hp.asym?rust:green,true);
    c.textAlign='right';label(hp.right+' mm →',55+w2-10,py+ph-8,140,14,hp.asym?rust:green,true);c.textAlign='left'
   }
  }else label('Chưa có hình chi tiết phù hợp',70,py+ph/2,w2-30,22,rust);
  if(iso){rect(825,py,360,ph,'#f3f7f9');label('3D  vị trí trên '+iso.where,836,py+20,340,15,gray,true);locator(iso,830,py+26,350,ph-32)}
  label('Lắp tại:   '+r.uses.map(u=>codeOf(u.d)+' #'+(u.no||'–')+(u.qty>1?' × '+u.qty:'')).join('   ·   ')+(r.revMark?'   ·   Δ'+r.revMark:''),68,py+ph+28,1110,20,ink,true);
  const warn=[r.issue,lookAlikes(r,rows)].filter(Boolean).join('   •   ');
  if(warn)label('⚠  '+warn,68,py+ph+56,1110,19,rust,true);
  top+=CARD+10
 }
 await save();
 const raw=warnings.concat([...failed].filter(([key])=>!batchKeys||batchKeys.has(key)).map(([key,msg])=>msg+' · '+lookup(key)?.path));
 const quiet=/Ngoài nhóm|Chưa thấy BOM/,list=raw.filter(v=>!quiet.test(v)),nOut=raw.filter(v=>/Ngoài nhóm/.test(v)).length,nBom=raw.filter(v=>/Chưa thấy BOM/.test(v)).length;
 if(nBom)list.unshift(nBom+' tệp chi tiết không có bảng BOM (bình thường với bản vẽ một chi tiết, không in thẻ riêng)');
 if(nOut&&pdfScope==='bars')list.unshift(nOut+' tệp không phải cây / ống (cụm hàn, bracket, tấm…) — chọn "Thẻ PDF: Mọi chi tiết" nếu cần in cả tấm / bát');
 for(let i=0;i<list.length;i+=39){
  page('Nhật ký đối chiếu thư mục','Các BOM phụ không được tự cộng lần hai. Kiểm tra những tờ bị bỏ qua trước khi chốt số lượng.');
  list.slice(i,i+39).forEach((v,j)=>label(v,55,235+j*36,1130,21,/BOM phụ|Ngoài nhóm|không có bảng BOM/.test(v)?gray:rust));await save()
 }
 download('Phieu-cay-v24.pdf',packPDF(pages),'application/pdf');
 $('Msg').textContent='Đã tạo PDF '+pages.length+' trang · '+summary+'. Đổi số bộ rồi bấm Tải PDF tổng hợp để xuất lại.'
 }finally{area.inert=jobs.inert=bar.inert=false;exporting=false;$('Stop').hidden=true;$('Pdf').disabled=false}
}

start.onclick=()=>{
 box.showModal();updateJobs();render();
 if(running||working)return;
 $('Msg').textContent='Chọn thư mục hoặc nhiều tệp. Dùng Lưu bộ trước khi tắt ứng dụng.';
 if(!chosen.size&&activeDoc&&cad(activeDoc)&&vn?.kit?.bom?.length&&De==='dxf'&&!working){
  chosen.set(activeDoc.key,1);scan([activeDoc],true)
 }
};
})();

home.click();
})();
