(()=>{var Am=Object.create;var Ah=Object.defineProperty;var Rm=Object.getOwnPropertyDescriptor;var Cm=Object.getOwnPropertyNames;var Pm=Object.getPrototypeOf,Im=Object.prototype.hasOwnProperty;var Lm=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Dm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Cm(t))!Im.call(i,s)&&s!==e&&Ah(i,s,{get:()=>t[s],enumerable:!(n=Rm(t,s))||n.enumerable});return i};var Um=(i,t,e)=>(e=i!=null?Am(Pm(i)):{},Dm(t||!i||!i.__esModule?Ah(e,"default",{value:i,enumerable:!0}):e,i));/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yr="169",ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nm=0,Rh=1,Fm=2;var Nf=1,Om=2,bi=3,si=0,nn=1,hn=2,zi=0,Hs=1,Ch=2,Ph=3,Ih=4,Bm=5,rs=100,zm=101,km=102,Vm=103,Hm=104,Gm=200,Wm=201,Xm=202,qm=203,Xc=204,qc=205,Ym=206,$m=207,Zm=208,Km=209,Jm=210,jm=211,Qm=212,tg=213,eg=214,Yc=0,$c=1,Zc=2,qs=3,Kc=4,Jc=5,jc=6,Qc=7,Ff=0,ng=1,ig=2,ki=0,sg=1,rg=2,og=3,du=4,ag=5,cg=6,lg=7;var Of=300,Ys=301,$s=302,tl=303,el=304,ba=306,nl=1e3,as=1001,il=1002,Gn=1003,ug=1004;var _o=1005;var ni=1006,uc=1007;var cs=1008;var wi=1009,Bf=1010,zf=1011,Nr=1012,pu=1013,ls=1014,Si=1015,ms=1016,mu=1017,gu=1018,Zs=1020,kf=35902,Vf=1021,Hf=1022,ii=1023,Gf=1024,Wf=1025,Gs=1026,Ks=1027,Xf=1028,_u=1029,qf=1030,xu=1031;var yu=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,ul=37496,hl=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,yl=37816,vl=37817,Ml=37818,bl=37819,Sl=37820,El=37821,$o=36492,wl=36494,Tl=36495,Yf=36283,Al=36284,Rl=36285,Cl=36286;var Ko=2300,Pl=2301,hc=2302,Lh=2400,Dh=2401,Uh=2402;var hg=3200,fg=3201;var $f=0,dg=1,Bi="",Hn="srgb",Wi="srgb-linear",vu="display-p3",Sa="display-p3-linear",Jo="linear",Pe="srgb",jo="rec709",Qo="p3";var Ts=7680;var Nh=519,pg=512,mg=513,gg=514,Zf=515,_g=516,xg=517,yg=518,vg=519,Fh=35044;var Oh="300 es",Ei=2e3,ta=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Pr=Math.PI/180,Fr=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Mu(i,t){return(i%t+t)%t}function Mg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ir(i,t,e){return(1-e)*i+e*t}function Sg(i,t,e,n){return Ir(i,t,1-Math.exp(-e*n))}function Eg(i,t=1){return t-Math.abs(Mu(i,t*2)-t)}function wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ag(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rg(i,t){return i+Math.random()*(t-i)}function Cg(i){return i*(.5-Math.random())}function Pg(i){i!==void 0&&(Bh=i);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(i){return i*Pr}function Lg(i){return i*Fr}function Dg(i){return(i&i-1)===0&&i!==0}function Ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ng(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kf={DEG2RAD:Pr,RAD2DEG:Fr,generateUUID:nr,clamp:He,euclideanModulo:Mu,mapLinear:Mg,inverseLerp:bg,lerp:Ir,damp:Sg,pingpong:Eg,smoothstep:wg,smootherstep:Tg,randInt:Ag,randFloat:Rg,randFloatSpread:Cg,seededRandom:Pg,degToRad:Ig,radToDeg:Lg,isPowerOfTwo:Dg,ceilPowerOfTwo:Ug,floorPowerOfTwo:Ng,setQuaternionFromProperEuler:Fg,normalize:yn,denormalize:ks},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],_=n[8],M=s[0],m=s[3],p=s[6],v=s[1],b=s[4],S=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*M+a*v+c*A,r[3]=o*m+a*b+c*w,r[6]=o*p+a*S+c*T,r[1]=l*M+u*v+f*A,r[4]=l*m+u*b+f*w,r[7]=l*p+u*S+f*T,r[2]=h*M+d*v+_*A,r[5]=h*m+d*b+_*w,r[8]=h*p+d*S+_*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,_=e*f+n*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*l-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=h*M,t[4]=(u*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fc.makeScale(t,e)),this}rotate(t){return this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fc=new te;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Og(){let i=ea("canvas");return i.style.display="block",i}var zh={};function Zo(i){i in zh||(zh[i]=!0,console.warn(i))}function Bg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function zg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var kh=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[Wi]:{transfer:Jo,primaries:jo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Hn]:{transfer:Pe,primaries:jo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Sa]:{transfer:Jo,primaries:Qo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Vh),fromReference:i=>i.applyMatrix3(kh)},[vu]:{transfer:Pe,primaries:Qo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vh),fromReference:i=>i.applyMatrix3(kh).convertLinearToSRGB()}},Vg=new Set([Wi,Sa]),xe={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Sr[t].toReference,s=Sr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Sr[i].primaries},getTransfer:function(i){return i===Bi?Jo:Sr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Sr[t].luminanceCoefficients)}};function Ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Il=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=ea("canvas")),As.width=t.width,As.height=t.height;let n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ws(e[n]/255)*255):e[n]=Ws(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hg=0,na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gg=0,Wn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=ni,o=cs,a=ii,c=wi,l=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=nr(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nl:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nl:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Of;Wn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],_=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,S=(d+1)/2,A=(p+1)/2,w=(u+h)/4,T=(f+M)/4,D=(_+m)/4;return b>S&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=T/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=D/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-M)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],_=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=_,t[e+3]=M;return}if(f!==M||c!==h||l!==d||u!==_){let m=1-a,p=c*h+l*d+u*_+f*M,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),w=Math.atan2(A,p*v);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let S=a*v;if(c=c*m+h*S,l=l*m+d*S,u=u*m+_*S,f=f*m+M*S,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+u*f+c*d-l*h,t[e+1]=c*_+u*h+l*f-a*d,t[e+2]=l*_+u*d+a*h-c*f,t[e+3]=u*_-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*_,this._y=l*d*f-h*u*_,this._z=l*u*_+h*d*f,this._w=l*u*f-h*d*_;break;case"YXZ":this._x=h*u*f+l*d*_,this._y=l*d*f-h*u*_,this._z=l*u*_-h*d*f,this._w=l*u*f+h*d*_;break;case"ZXY":this._x=h*u*f-l*d*_,this._y=l*d*f+h*u*_,this._z=l*u*_+h*d*f,this._w=l*u*f-h*d*_;break;case"ZYX":this._x=h*u*f-l*d*_,this._y=l*d*f+h*u*_,this._z=l*u*_-h*d*f,this._w=l*u*f+h*d*_;break;case"YZX":this._x=h*u*f+l*d*_,this._y=l*d*f+h*u*_,this._z=l*u*_-h*d*f,this._w=l*u*f-h*d*_;break;case"XZY":this._x=h*u*f-l*d*_,this._y=l*d*f-h*u*_,this._z=l*u*_+h*d*f,this._w=l*u*f+h*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new C,Hh=new On,Se=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),yo.subVectors(this.max,Er),Rs.subVectors(t.a,Er),Cs.subVectors(t.b,Er),Ps.subVectors(t.c,Er),Li.subVectors(Cs,Rs),Di.subVectors(Ps,Cs),ji.subVectors(Rs,Ps);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return!gc(e,Rs,Cs,Ps,yo)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,Rs,Cs,Ps,yo))?!1:(vo.crossVectors(Li,Di),e=[vo.x,vo.y,vo.z],gc(e,Rs,Cs,Ps,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new C,new C,new C,new C,new C,new C,new C,new C],Qn=new C,xo=new Se,Rs=new C,Cs=new C,Ps=new C,Li=new C,Di=new C,ji=new C,Er=new C,yo=new C,vo=new C,Qi=new C;function gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Wg=new Se,wr=new C,_c=new C,Vi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(_c)),this.expandByPoint(wr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new C,xc=new C,Mo=new C,Ui=new C,yc=new C,bo=new C,vc=new C,Ri=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=Ui.dot(this.direction),c=-Ui.dot(Mo),l=Ui.lengthSq(),u=Math.abs(1-o*o),f,h,d,_;if(u>0)if(f=o*c-a,h=o*a-c,_=r*u,f>=0)if(h>=-_)if(h<=_){let M=1/u;f*=M,h*=M,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-_?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=_?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xc).addScaledVector(Mo,h),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){yc.subVectors(e,t),bo.subVectors(n,t),vc.crossVectors(yc,bo);let o=this.direction.dot(vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(bo.crossVectors(Ui,bo));if(c<0)return null;let l=a*this.direction.dot(yc.cross(Ui));if(l<0||c+l>o)return null;let u=-a*Ui.dot(vc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,h,d,_,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,h,d,_,M,m)}set(t,e,n,s,r,o,a,c,l,u,f,h,d,_,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,_=a*u,M=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+_*l,e[5]=h-M*l,e[9]=-a*c,e[2]=M-h*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*f,_=l*u,M=l*f;e[0]=h+M*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-_,e[6]=M+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*f,_=l*u,M=l*f;e[0]=h-M*a,e[4]=-o*f,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*u,e[9]=M-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*f,_=a*u,M=a*f;e[0]=c*u,e[4]=_*l-d,e[8]=h*l+M,e[1]=c*f,e[5]=M*l+h,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=M-h*f,e[8]=_*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+_,e[10]=h-M*f}else if(t.order==="XZY"){let h=o*c,d=o*l,_=a*c,M=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+M,e[5]=o*u,e[9]=d*f-_,e[2]=_*f-d,e[6]=a*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xg,t,qg)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ni.crossVectors(n,Nn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ni.crossVectors(n,Nn)),Ni.normalize(),So.crossVectors(Nn,Ni),s[0]=Ni.x,s[4]=So.x,s[8]=Nn.x,s[1]=Ni.y,s[5]=So.y,s[9]=Nn.y,s[2]=Ni.z,s[6]=So.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],_=n[2],M=n[6],m=n[10],p=n[14],v=n[3],b=n[7],S=n[11],A=n[15],w=s[0],T=s[4],D=s[8],k=s[12],y=s[1],E=s[5],N=s[9],L=s[13],U=s[2],z=s[6],B=s[10],X=s[14],V=s[3],nt=s[7],rt=s[11],ht=s[15];return r[0]=o*w+a*y+c*U+l*V,r[4]=o*T+a*E+c*z+l*nt,r[8]=o*D+a*N+c*B+l*rt,r[12]=o*k+a*L+c*X+l*ht,r[1]=u*w+f*y+h*U+d*V,r[5]=u*T+f*E+h*z+d*nt,r[9]=u*D+f*N+h*B+d*rt,r[13]=u*k+f*L+h*X+d*ht,r[2]=_*w+M*y+m*U+p*V,r[6]=_*T+M*E+m*z+p*nt,r[10]=_*D+M*N+m*B+p*rt,r[14]=_*k+M*L+m*X+p*ht,r[3]=v*w+b*y+S*U+A*V,r[7]=v*T+b*E+S*z+A*nt,r[11]=v*D+b*N+S*B+A*rt,r[15]=v*k+b*L+S*X+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],_=t[3],M=t[7],m=t[11],p=t[15];return _*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+M*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*f+e*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],_=t[12],M=t[13],m=t[14],p=t[15],v=f*m*l-M*h*l+M*c*d-a*m*d-f*c*p+a*h*p,b=_*h*l-u*m*l-_*c*d+o*m*d+u*c*p-o*h*p,S=u*M*l-_*f*l+_*a*d-o*M*d-u*a*p+o*f*p,A=_*f*c-u*M*c-_*a*h+o*M*h+u*a*m-o*f*m,w=e*v+n*b+s*S+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=v*T,t[1]=(M*h*r-f*m*r-M*s*d+n*m*d+f*s*p-n*h*p)*T,t[2]=(a*m*r-M*c*r+M*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*T,t[4]=b*T,t[5]=(u*m*r-_*h*r+_*s*d-e*m*d-u*s*p+e*h*p)*T,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*d+e*c*d)*T,t[8]=S*T,t[9]=(_*f*r-u*M*r-_*n*d+e*M*d+u*n*p-e*f*p)*T,t[10]=(o*M*r-_*a*r+_*n*l-e*M*l-o*n*p+e*a*p)*T,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*d-e*a*d)*T,t[12]=A*T,t[13]=(u*M*s-_*f*s+_*n*h-e*M*h-u*n*m+e*f*m)*T,t[14]=(_*a*s-o*M*s-_*n*c+e*M*c+o*n*m-e*a*m)*T,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*h+e*a*h)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,_=r*f,M=o*u,m=o*f,p=a*f,v=c*l,b=c*u,S=c*f,A=n.x,w=n.y,T=n.z;return s[0]=(1-(M+p))*A,s[1]=(d+S)*A,s[2]=(_-b)*A,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(h+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(_+b)*T,s[9]=(m-v)*T,s[10]=(1-(h+M))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,u=1/o,f=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,_;if(a===Ei)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ta)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(o-r),h=(e+t)*l,d=(n+s)*u,_,M;if(a===Ei)_=(o+r)*f,M=-2*f;else if(a===ta)_=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=M,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new C,ti=new ie,Xg=new C(0,0,0),qg=new C(1,1,1),Ni=new C,So=new C,Nn=new C,Gh=new ie,Wh=new On,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yg=0,Xh=new C,Ls=new On,yi=new ie,Eo=new C,Tr=new C,$g=new C,Zg=new On,qh=new C(1,0,0),Yh=new C(0,1,0),$h=new C(0,0,1),Zh={type:"added"},Kg={type:"removed"},Ds={type:"childadded",child:null},Mc={type:"childremoved",child:null},dn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new hi,n=new On,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new te}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Tr,Eo,this.up):yi.lookAt(Eo,Tr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(yi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kg),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,$g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new C(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new C,vi=new C,bc=new C,Mi=new C,Us=new C,Ns=new C,Kh=new C,Sc=new C,Ec=new C,wc=new C,Tc=new Le,Ac=new Le,Rc=new Le,Sn=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),vi.subVectors(n,e),bc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(vi),c=ei.dot(bc),l=vi.dot(vi),u=vi.dot(bc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,_=(o*u-a*c)*h;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),vi.subVectors(t,e),ei.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),ei.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),Sc.subVectors(t,n);let c=Us.dot(Sc),l=Ns.dot(Sc);if(c<=0&&l<=0)return e.copy(n);Ec.subVectors(t,s);let u=Us.dot(Ec),f=Ns.dot(Ec);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Us,o);wc.subVectors(t,r);let d=Us.dot(wc),_=Ns.dot(wc);if(_>=0&&d<=_)return e.copy(r);let M=d*l-c*_;if(M<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Ns,a);let m=u*_-d*f;if(m<=0&&f-u>=0&&d-_>=0)return Kh.subVectors(r,s),a=(f-u)/(f-u+(d-_)),e.copy(s).addScaledVector(Kh,a);let p=1/(m+M+h);return o=M*p,a=h*p,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Mu(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=dc(t.r),this.g=dc(t.g),this.b=dc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return xe.fromWorkingColorSpace(un.copy(this),t),Math.round(He(un.r*255,0,255))*65536+Math.round(He(un.g*255,0,255))*256+Math.round(He(un.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Hn){xe.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(wo);let n=Ir(Fi.h,wo.h,e),s=Ir(Fi.s,wo.s,e),r=Ir(Fi.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xt;Xt.NAMES=jf;var Jg=0,Hi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Hs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==qc&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new C,To=new xt,fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}};var sa=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jg=0,Vn=new ie,Pc=new dn,Fs=new C,Fn=new Se,Ar=new Se,en=new C,Ge=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?ra:sa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Fn.min,Ar.min),Fn.expandByPoint(en),en.addVectors(Fn.max,Ar.max),Fn.expandByPoint(en)):(Fn.expandByPoint(Ar.min),Fn.expandByPoint(Ar.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)en.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(t,l),en.add(Fs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new C,c[D]=new C;let l=new C,u=new C,f=new C,h=new xt,d=new xt,_=new xt,M=new C,m=new C;function p(D,k,y){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,k),f.fromBufferAttribute(n,y),h.fromBufferAttribute(r,D),d.fromBufferAttribute(r,k),_.fromBufferAttribute(r,y),u.sub(l),f.sub(l),d.sub(h),_.sub(h);let E=1/(d.x*_.y-_.x*d.y);isFinite(E)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(E),a[D].add(M),a[k].add(M),a[y].add(M),c[D].add(m),c[k].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,k=v.length;D<k;++D){let y=v[D],E=y.start,N=y.count;for(let L=E,U=E+N;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new C,S=new C,A=new C,w=new C;function T(D){A.fromBufferAttribute(s,D),w.copy(A);let k=a[D];b.copy(k),b.sub(A.multiplyScalar(A.dot(k))).normalize(),S.crossVectors(w,k);let E=S.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,E)}for(let D=0,k=v.length;D<k;++D){let y=v[D],E=y.start,N=y.count;for(let L=E,U=E+N;L<U;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,u=new C,f=new C;if(t)for(let h=0,d=t.count;h<d;h+=3){let _=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,_=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*u;for(let p=0;p<u;p++)h[_++]=l[d++]}return new fn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new ie,ts=new Ri,Ao=new Vi,jh=new C,Ro=new C,Co=new C,Po=new C,Ic=new C,Io=new C,Qh=new C,Lo=new C,de=class extends dn{constructor(t=new Ge,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Ic.fromBufferAttribute(f,t),o?Io.addScaledVector(Ic,u):Io.addScaledVector(Ic.sub(e),u))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Ao.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ao,jh)===null||ts.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let m=h[_],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,A=b;S<A;S+=3){let w=a.getX(S),T=a.getX(S+1),D=a.getX(S+2);s=Do(this,p,t,n,l,u,f,w,T,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=_,p=M;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=Do(this,o,t,n,l,u,f,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let m=h[_],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,A=b;S<A;S+=3){let w=S,T=S+1,D=S+2;s=Do(this,p,t,n,l,u,f,w,T,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let m=_,p=M;m<p;m+=3){let v=m,b=m+1,S=m+2;s=Do(this,o,t,n,l,u,f,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qg(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ro),i.getVertexPosition(c,Co),i.getVertexPosition(l,Po);let u=Qg(i,t,e,n,Ro,Co,Po,Qh);if(u){let f=new C;Sn.getBarycoord(Qh,Ro,Co,Po,f),s&&(u.uv=Sn.getInterpolatedAttribute(s,a,c,l,f,new xt)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,a,c,l,f,new xt)),o&&(u.normal=Sn.getInterpolatedAttribute(o,a,c,l,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new C,materialIndex:0};Sn.getNormal(Ro,Co,Po,h.normal),u.face=h,u.barycoord=f}return u}var Gi=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function _(M,m,p,v,b,S,A,w,T,D,k){let y=S/T,E=A/D,N=S/2,L=A/2,U=w/2,z=T+1,B=D+1,X=0,V=0,nt=new C;for(let rt=0;rt<B;rt++){let ht=rt*E-L;for(let Dt=0;Dt<z;Dt++){let Bt=Dt*y-N;nt[M]=Bt*v,nt[m]=ht*b,nt[p]=U,l.push(nt.x,nt.y,nt.z),nt[M]=0,nt[m]=0,nt[p]=w>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(Dt/T),f.push(1-rt/D),X+=1}}for(let rt=0;rt<D;rt++)for(let ht=0;ht<T;ht++){let Dt=h+ht+z*rt,Bt=h+ht+z*(rt+1),Z=h+(ht+1)+z*(rt+1),st=h+(ht+1)+z*rt;c.push(Dt,Bt,st),c.push(Bt,Z,st),V+=6}a.addGroup(d,V,k),d+=V,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function t0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var e0={clone:Js,merge:vn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new C,tf=new xt,ef=new xt,Mn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Bs=1,Br=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let c=new Mn(Os,Bs,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Os,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},aa=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zr=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:zi});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=ni),new Br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Lc=new C,s0=new C,r0=new te,bn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lc.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Vi,Uo=new C,kr=class{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],d=s[8],_=s[9],M=s[10],m=s[11],p=s[12],v=s[13],b=s[14],S=s[15];if(n[0].setComponents(c-r,h-l,m-d,S-p).normalize(),n[1].setComponents(c+r,h+l,m+d,S+p).normalize(),n[2].setComponents(c+o,h+u,m+_,S+v).normalize(),n[3].setComponents(c-o,h-u,m-_,S-v).normalize(),n[4].setComponents(c-a,h-f,m-M,S-b).normalize(),e===Ei)n[5].setComponents(c+a,h+f,m+M,S+b).normalize();else if(e===ta)n[5].setComponents(a,f,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function td(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<f.length;d++){let _=f[h],M=f[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,f[h]=M)}f.length=h+1;for(let d=0,_=f.length;d<_;d++){let M=f[d];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var us=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],_=[],M=[],m=[];for(let p=0;p<u;p++){let v=p*h-o;for(let b=0;b<l;b++){let S=b*f-r;_.push(S,-v,0),M.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let b=v+l*p,S=v+l*(p+1),A=v+1+l*(p+1),w=v+1+l*p;d.push(b,S,w),d.push(S,A,w)}this.setIndex(d),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,t_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s_=`PhysicalMaterial material;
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
#endif`,r_=`struct PhysicalMaterial {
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
}`,o_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,P_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,$_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:a0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:u0,alphatest_fragment:h0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:J0,lights_pars_begin:j0,lights_toon_fragment:t_,lights_toon_pars_fragment:e_,lights_phong_fragment:n_,lights_phong_pars_fragment:i_,lights_physical_fragment:s_,lights_physical_pars_fragment:r_,lights_fragment_begin:o_,lights_fragment_maps:a_,lights_fragment_end:c_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:u_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:f_,map_fragment:d_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:__,metalnessmap_pars_fragment:x_,morphinstance_vertex:y_,morphcolor_vertex:v_,morphnormal_vertex:M_,morphtarget_pars_vertex:b_,morphtarget_vertex:S_,normal_fragment_begin:E_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:P_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:U_,packing:N_,premultiplied_alpha_fragment:F_,project_vertex:O_,dithering_fragment:B_,dithering_pars_fragment:z_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:G_,shadowmap_vertex:W_,shadowmask_pars_fragment:X_,skinbase_vertex:q_,skinning_pars_vertex:Y_,skinning_vertex:$_,skinnormal_vertex:Z_,specularmap_fragment:K_,specularmap_pars_fragment:J_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ox,background_frag:ax,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:ux,cube_frag:hx,depth_vert:fx,depth_frag:dx,distanceRGBA_vert:px,distanceRGBA_frag:mx,equirect_vert:gx,equirect_frag:_x,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:vx,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Sx,meshmatcap_vert:Ex,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Ux,points_frag:Nx,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:zx},wt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ui={basic:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:vn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:vn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:vn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:vn([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:vn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:vn([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:vn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:vn([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:vn([wt.common,wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:vn([wt.lights,wt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ui.physical={uniforms:vn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var No={r:0,b:0,g:0},ns=new hi,kx=new ie;function Vx(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,u,f=null,h=0,d=null;function _(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function M(v){let b=!1,S=_(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,b){let S=_(b);S&&(S.isCubeTexture||S.mapping===ba)?(u===void 0&&(u=new de(new Gi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Js(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ns.copy(b.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(ns)),u.material.toneMapped=xe.getTransfer(S.colorSpace)!==Pe,(f!==S||h!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new de(new us(2,2),new Xn({name:"BackgroundMaterial",uniforms:Js(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(S.colorSpace)!==Pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(No,Qf(i)),n.buffers.color.setClear(No.r,No.g,No.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:M,addToRenderList:m}}function Hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,E,N,L,U){let z=!1,B=f(L,N,E);r!==B&&(r=B,l(r.object)),z=d(y,L,N,U),z&&_(y,L,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(y,E,N,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,E,N){let L=N.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let z=U[E.id];z===void 0&&(z={},U[E.id]=z);let B=z[L];return B===void 0&&(B=h(c()),z[L]=B),B}function h(y){let E=[],N=[],L=[];for(let U=0;U<e;U++)E[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,E,N,L){let U=r.attributes,z=E.attributes,B=0,X=N.getAttributes();for(let V in X)if(X[V].location>=0){let rt=U[V],ht=z[V];if(ht===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function _(y,E,N,L){let U={},z=E.attributes,B=0,X=N.getAttributes();for(let V in X)if(X[V].location>=0){let rt=z[V];rt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),U[V]=ht,B++}r.attributes=U,r.attributesNum=B,r.index=L}function M(){let y=r.newAttributes;for(let E=0,N=y.length;E<N;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),U[y]!==E&&(i.vertexAttribDivisor(y,E),U[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let N=0,L=E.length;N<L;N++)E[N]!==y[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function b(y,E,N,L,U,z,B){B===!0?i.vertexAttribIPointer(y,E,N,U,z):i.vertexAttribPointer(y,E,N,L,U,z)}function S(y,E,N,L){M();let U=L.attributes,z=N.getAttributes(),B=E.defaultAttributeValues;for(let X in z){let V=z[X];if(V.location>=0){let nt=U[X];if(nt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let rt=nt.normalized,ht=nt.itemSize,Dt=t.get(nt);if(Dt===void 0)continue;let Bt=Dt.buffer,Z=Dt.type,st=Dt.bytesPerElement,vt=Z===i.INT||Z===i.UNSIGNED_INT||nt.gpuType===pu;if(nt.isInterleavedBufferAttribute){let yt=nt.data,Ht=yt.stride,kt=nt.offset;if(yt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<V.locationSize;Kt++)p(V.location+Kt,yt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Kt=0;Kt<V.locationSize;Kt++)m(V.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Kt=0;Kt<V.locationSize;Kt++)b(V.location+Kt,ht/V.locationSize,Z,rt,Ht*st,(kt+ht/V.locationSize*Kt)*st,vt)}else{if(nt.isInstancedBufferAttribute){for(let yt=0;yt<V.locationSize;yt++)p(V.location+yt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<V.locationSize;yt++)m(V.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let yt=0;yt<V.locationSize;yt++)b(V.location+yt,ht/V.locationSize,Z,rt,ht*st,ht/V.locationSize*yt*st,vt)}}else if(B!==void 0){let rt=B[X];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(V.location,rt);break;case 3:i.vertexAttrib3fv(V.location,rt);break;case 4:i.vertexAttrib4fv(V.location,rt);break;default:i.vertexAttrib1fv(V.location,rt)}}}}v()}function A(){D();for(let y in n){let E=n[y];for(let N in E){let L=E[N];for(let U in L)u(L[U].object),delete L[U];delete E[N]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let N in E){let L=E[N];for(let U in L)u(L[U].object),delete L[U];delete E[N]}delete n[y.id]}function T(y){for(let E in n){let N=n[E];if(N[y.id]===void 0)continue;let L=N[y.id];for(let U in L)u(L[U].object),delete L[U];delete N[y.id]}}function D(){k(),o=!0,r!==s&&(r=s,l(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function Gx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],h[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let _=0;for(let M=0;M<f;M++)_+=u[M];for(let M=0;M<h.length;M++)e.update(_,n,h[M])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ii&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let D=T===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==wi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Si&&!D)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){let T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:A,maxSamples:w}}function Xx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,b=v*4,S=p.clippingState||null;c.value=S,S=u(_,h,b,d);for(let A=0;A!==b;++A)S[A]=e[A];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,_){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=c.value,_!==!0||m===null){let p=d+M*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=d;b!==M;++b,S+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function qx(i){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=Ys:a===el&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===el)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,nf=[.125,.215,.35,.446,.526,.582],os=20,Dc=new js,sf=new Xt,Uc=null,Nc=0,Fc=0,Oc=!1,ss=(1+Math.sqrt(5))/2,zs=1/ss,rf=[new C(-ss,zs,0),new C(ss,zs,0),new C(-zs,0,ss),new C(zs,0,ss),new C(0,ss,-zs),new C(0,ss,zs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:ms,format:ii,colorSpace:Wi,depthBuffer:!1},s=of(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=$x(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,n,s){let a=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(sf),u.toneMapping=ki,u.autoClear=!1;let d=new ri({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new de(new Gi,d),M=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,M=!0):(d.color.copy(sf),M=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;Fo(s,v*b,p>2?b:0,b,b),u.setRenderTarget(s),M&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Fo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new de(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),M=r/_,m=isFinite(r)?1+Math.floor(u*M):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],v=0;for(let T=0;T<os;++T){let D=T/M,k=Math.exp(-D*D/2);p.push(k),T===0?v+=k:T<m&&(v+=2*k)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=_,h.mipInt.value=b-n;let S=this._sizeLods[s],A=3*S*(s>b-Vs?s-b+Vs:0),w=4*(this._cubeSize-S);Fo(e,A,w,3*S,2*S),c.setRenderTarget(e),c.render(f,Dc)}};function Yx(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=nf[o-i+Vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,_=6,M=3,m=2,p=1,v=new Float32Array(M*_*d),b=new Float32Array(m*_*d),S=new Float32Array(p*_*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,D=w>2?0:-1,k=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];v.set(k,M*_*w),b.set(h,m*_*w);let y=[w,w,w,w,w,w];S.set(y,p*_*w)}let A=new Ge;A.setAttribute("position",new fn(v,M)),A.setAttribute("uv",new fn(b,m)),A.setAttribute("faceIndex",new fn(S,p)),t.push(A),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function of(i,t,e){let n=new Ai(i,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $x(i,t,e){let n=new Float32Array(os),s=new C(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function af(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function cf(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function Zx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===tl||c===el,u=c===Ys||c===$s;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Qs(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Qs(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jx(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let _ in h.attributes)t.remove(h.attributes[_]);for(let _ in h.morphAttributes){let M=h.morphAttributes[_];for(let m=0,p=M.length;m<p;m++)t.remove(M[m])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let _ in h)t.update(h[_],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let _ in d){let M=d[_];for(let m=0,p=M.length;m<p;m++)t.update(M[m],i.ARRAY_BUFFER)}}function l(f){let h=[],d=f.index,_=f.attributes.position,M=0;if(d!==null){let v=d.array;M=d.version;for(let b=0,S=v.length;b<S;b+=3){let A=v[b+0],w=v[b+1],T=v[b+2];h.push(A,w,w,T,T,A)}}else if(_!==void 0){let v=_.array;M=_.version;for(let b=0,S=v.length/3-1;b<S;b+=3){let A=b+0,w=b+1,T=b+2;h.push(A,w,w,T,T,A)}}else return;let m=new(Jf(h)?ra:sa)(h,1);m.version=M;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function jx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,h*o,_),e.update(d,n,_))}function u(h,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function f(h,d,_,M){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,M,0,_);let p=0;for(let v=0;v<_;v++)p+=d[v];for(let v=0;v<M.length;v++)e.update(p,n,M[v])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let k=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),M===!0&&(b=3);let S=a.attributes.position.count*b,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*A*4*f),T=new ia(w,S,A,f);T.type=Si,T.needsUpdate=!0;let D=b*4;for(let y=0;y<f;y++){let E=m[y],N=p[y],L=v[y],U=S*A*4*y;for(let z=0;z<E.count;z++){let B=z*D;d===!0&&(s.fromBufferAttribute(E,z),w[U+B+0]=s.x,w[U+B+1]=s.y,w[U+B+2]=s.z,w[U+B+3]=0),_===!0&&(s.fromBufferAttribute(N,z),w[U+B+4]=s.x,w[U+B+5]=s.y,w[U+B+6]=s.z,w[U+B+7]=0),M===!0&&(s.fromBufferAttribute(L,z),w[U+B+8]=s.x,w[U+B+9]=s.y,w[U+B+10]=s.z,w[U+B+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:T,size:new xt(S,A)},n.set(a,h),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ey(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ca=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,u=Gs){if(u!==Gs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gs&&(n=ls),n===void 0&&u===Ks&&(n=Zs),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ed=new Wn,lf=new ca(1,1),nd=new ia,id=new Dl,sd=new aa,uf=[],hf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),je(e,n)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;df.set(n),i.uniformMatrix3fv(this.addr,!1,df),je(e,n)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;ff.set(n),i.uniformMatrix4fv(this.addr,!1,ff),je(e,n)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lf.compareFunction=Zf,r=lf):r=ed,e.setTexture2D(t||r,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sd,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return uy;case 35668:case 35672:return hy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return vy}}function by(i,t){i.uniform1fv(this.addr,t)}function Sy(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Ey(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function wy(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ay(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ry(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cy(i,t){i.uniform1iv(this.addr,t)}function Py(i,t){i.uniform2iv(this.addr,t)}function Iy(i,t){i.uniform3iv(this.addr,t)}function Ly(i,t){i.uniform4iv(this.addr,t)}function Dy(i,t){i.uniform1uiv(this.addr,t)}function Uy(i,t){i.uniform2uiv(this.addr,t)}function Ny(i,t){i.uniform3uiv(this.addr,t)}function Fy(i,t){i.uniform4uiv(this.addr,t)}function Oy(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ed,r[o])}function By(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||id,r[o])}function zy(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sd,r[o])}function ky(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nd,r[o])}function Vy(i){switch(i){case 5126:return by;case 35664:return Sy;case 35665:return Ey;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Uy;case 36295:return Ny;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return ky}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function mf(i,t){i.seq.push(t),i.map[t.id]=t}function Hy(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),o=Bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mf(e,l===void 0?new Ul(a,i,t):new Nl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fl(a),mf(e,f)),e=f}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gy=37297,Wy=0;function Xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function qy(i){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(i),n;switch(t===e?n="":t===Qo&&e===jo?n="LinearDisplayP3ToLinearSRGB":t===jo&&e===Qo&&(n="LinearSRGBToLinearDisplayP3"),i){case Wi:case Sa:return[n,"LinearTransferOETF"];case Hn:case vu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xy(i.getShaderSource(t),o)}else return s}function Yy(i,t){let e=qy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $y(i,t){let e;switch(t){case sg:e="Linear";break;case rg:e="Reinhard";break;case og:e="Cineon";break;case du:e="ACESFilmic";break;case cg:e="AgX";break;case lg:e="Neutral";break;case ag:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new C;function Zy(){xe.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Jy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cr(i){return i!==""}function xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Qy,ev)}var tv=new Map;function ev(i,t){let e=ne[t];if(e===void 0){let n=tv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Om?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case $s:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ov(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function av(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ff:t="ENVMAP_BLENDING_MULTIPLY";break;case ng:t="ENVMAP_BLENDING_MIX";break;case ig:t="ENVMAP_BLENDING_ADD";break}return t}function cv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sv(e),l=rv(e),u=ov(e),f=av(e),h=cv(e),d=Ky(e),_=Jy(r),M=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ne.tonemapping_pars_fragment:"",e.toneMapping!==ki?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Yy("linearToOutputTexel",e.outputColorSpace),Zy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Ol(o),o=xf(o,e),o=yf(o,e),a=Ol(a),a=xf(a,e),a=yf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,S=v+p+a,A=gf(s,s.VERTEX_SHADER,b),w=gf(s,s.FRAGMENT_SHADER,S);s.attachShader(M,A),s.attachShader(M,w),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function T(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(M).trim(),L=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog(w).trim(),z=!0,B=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,A,w);else{let X=_f(s,A,"vertex"),V=_f(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+X+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||U==="")&&(B=!1);B&&(E.diagnostics={runnable:z,programLog:N,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(A),s.deleteShader(w),D=new Xs(s,M),k=jy(s,M)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let k;this.getAttributes=function(){return k===void 0&&T(this),k};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,Gy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=w,this}var uv=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}};function hv(i,t,e,n,s,r,o){let a=new Or,c=new Bl,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,d=s.vertexTextures,_=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,N,L,U){let z=L.fog,B=U.geometry,X=y.isMeshStandardMaterial?L.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),nt=V&&V.mapping===ba?V.image.height:null,rt=M[y.type];y.precision!==null&&(_=s.getMaxPrecision(y.precision),_!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",_,"instead."));let ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Dt=ht!==void 0?ht.length:0,Bt=0;B.morphAttributes.position!==void 0&&(Bt=1),B.morphAttributes.normal!==void 0&&(Bt=2),B.morphAttributes.color!==void 0&&(Bt=3);let Z,st,vt,yt;if(rt){let cn=ui[rt];Z=cn.vertexShader,st=cn.fragmentShader}else Z=y.vertexShader,st=y.fragmentShader,c.update(y),vt=c.getVertexShaderID(y),yt=c.getFragmentShaderID(y);let Ht=i.getRenderTarget(),kt=U.isInstancedMesh===!0,Kt=U.isBatchedMesh===!0,Jt=!!y.map,Wt=!!y.matcap,G=!!V,ze=!!y.aoMap,ee=!!y.lightMap,se=!!y.bumpMap,zt=!!y.normalMap,_e=!!y.displacementMap,Yt=!!y.emissiveMap,F=!!y.metalnessMap,R=!!y.roughnessMap,J=y.anisotropy>0,ct=y.clearcoat>0,pt=y.dispersion>0,at=y.iridescence>0,Ft=y.sheen>0,Tt=y.transmission>0,Ct=J&&!!y.anisotropyMap,re=ct&&!!y.clearcoatMap,dt=ct&&!!y.clearcoatNormalMap,It=ct&&!!y.clearcoatRoughnessMap,Gt=at&&!!y.iridescenceMap,$t=at&&!!y.iridescenceThicknessMap,Pt=Ft&&!!y.sheenColorMap,oe=Ft&&!!y.sheenRoughnessMap,Qt=!!y.specularMap,ye=!!y.specularColorMap,W=!!y.specularIntensityMap,Rt=Tt&&!!y.transmissionMap,et=Tt&&!!y.thicknessMap,lt=!!y.gradientMap,bt=!!y.alphaMap,At=y.alphaTest>0,ae=!!y.alphaHash,Re=!!y.extensions,Fe=ki;y.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let fe={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:st,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:_,batching:Kt,batchingColor:Kt&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Wi,alphaToCoverage:!!y.alphaToCoverage,map:Jt,matcap:Wt,envMap:G,envMapMode:G&&V.mapping,envMapCubeUVHeight:nt,aoMap:ze,lightMap:ee,bumpMap:se,normalMap:zt,displacementMap:d&&_e,emissiveMap:Yt,normalMapObjectSpace:zt&&y.normalMapType===dg,normalMapTangentSpace:zt&&y.normalMapType===$f,metalnessMap:F,roughnessMap:R,anisotropy:J,anisotropyMap:Ct,clearcoat:ct,clearcoatMap:re,clearcoatNormalMap:dt,clearcoatRoughnessMap:It,dispersion:pt,iridescence:at,iridescenceMap:Gt,iridescenceThicknessMap:$t,sheen:Ft,sheenColorMap:Pt,sheenRoughnessMap:oe,specularMap:Qt,specularColorMap:ye,specularIntensityMap:W,transmission:Tt,transmissionMap:Rt,thicknessMap:et,gradientMap:lt,opaque:y.transparent===!1&&y.blending===Hs&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:ae,combine:y.combine,mapUv:Jt&&m(y.map.channel),aoMapUv:ze&&m(y.aoMap.channel),lightMapUv:ee&&m(y.lightMap.channel),bumpMapUv:se&&m(y.bumpMap.channel),normalMapUv:zt&&m(y.normalMap.channel),displacementMapUv:_e&&m(y.displacementMap.channel),emissiveMapUv:Yt&&m(y.emissiveMap.channel),metalnessMapUv:F&&m(y.metalnessMap.channel),roughnessMapUv:R&&m(y.roughnessMap.channel),anisotropyMapUv:Ct&&m(y.anisotropyMap.channel),clearcoatMapUv:re&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(y.sheenRoughnessMap.channel),specularMapUv:Qt&&m(y.specularMap.channel),specularColorMapUv:ye&&m(y.specularColorMap.channel),specularIntensityMapUv:W&&m(y.specularIntensityMap.channel),transmissionMapUv:Rt&&m(y.transmissionMap.channel),thicknessMapUv:et&&m(y.thicknessMap.channel),alphaMapUv:bt&&m(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(zt||J),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Jt||bt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:h,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Jt&&y.map.isVideoTexture===!0&&xe.getTransfer(y.map.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function v(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)E.push(N),E.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(b(E,y),S(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function b(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function S(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),y.push(a.mask)}function A(y){let E=M[y.type],N;if(E){let L=ui[E];N=e0.clone(L.uniforms)}else N=y.uniforms;return N}function w(y,E){let N;for(let L=0,U=u.length;L<U;L++){let z=u[L];if(z.cacheKey===E){N=z,++N.usedTimes;break}}return N===void 0&&(N=new lv(i,E,y,r),u.push(N)),N}function T(y){if(--y.usedTimes===0){let E=u.indexOf(y);u[E]=u[u.length-1],u.pop(),y.destroy()}}function D(y){c.remove(y)}function k(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:A,acquireProgram:w,releaseProgram:T,releaseShaderCache:D,programs:u,dispose:k}}function fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,_,M,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:_,renderOrder:f.renderOrder,z:M,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=M,p.group=m),t++,p}function a(f,h,d,_,M,m){let p=o(f,h,d,_,M,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,h,d,_,M,m){let p=o(f,h,d,_,M,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,h){e.length>1&&e.sort(f||dv),n.length>1&&n.sort(h||bf),s.length>1&&s.sort(h||bf)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Xt};break;case"SpotLight":e={position:new C,direction:new C,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _v=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yv(i){let t=new mv,e=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ie,o=new ie;function a(l){let u=0,f=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,_=0,M=0,m=0,p=0,v=0,b=0,S=0,A=0,w=0,T=0;l.sort(xv);for(let k=0,y=l.length;k<y;k++){let E=l[k],N=E.color,L=E.intensity,U=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=N.r*L,f+=N.g*L,h+=N.b*L;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],L);T++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=E.shadow.matrix,v++}n.directional[d]=B,d++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(N).multiplyScalar(L),B.distance=U,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[M]=B;let X=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,X.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[M]=X.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=z,S++}M++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(N).multiplyScalar(L),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let X=E.shadow,V=e.get(E);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=E.shadow.matrix,b++}n.point[_]=B,_++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(L),B.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==d||D.pointLength!==_||D.spotLength!==M||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==A||D.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,D.directionalLength=d,D.pointLength=_,D.spotLength=M,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=A,D.numLightProbes=T,n.version=_v++)}function c(l,u){let f=0,h=0,d=0,_=0,M=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let b=l[p];if(b.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let S=n.point[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let S=n.hemi[M];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:n}}function Ef(i){let t=new yv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ef(i),t.set(s,[a])):r>=o.length?(a=new Ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kl=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`;function Sv(i,t,e){let n=new kr,s=new xt,r=new xt,o=new Le,a=new kl({depthPacking:fg}),c=new Vl,l={},u=e.maxTextureSize,f={[si]:nn,[nn]:si,[hn]:hn},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Mv,fragmentShader:bv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ge;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new de(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nf;let p=this.type;this.render=function(w,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let k=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==bi&&this.type===bi,U=p===bi&&this.type!==bi;for(let z=0,B=w.length;z<B;z++){let X=w[z],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();if(s.multiply(nt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y)),V.map===null||L===!0||U===!0){let ht=this.type!==bi?{minFilter:Gn,magFilter:Gn}:{};V.map!==null&&V.map.dispose(),V.map=new Ai(s.x,s.y,ht),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let rt=V.getViewportCount();for(let ht=0;ht<rt;ht++){let Dt=V.getViewport(ht);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),N.viewport(o),V.updateMatrices(X,ht),n=V.getFrustum(),S(T,D,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===bi&&v(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(k,y,E)};function v(w,T){let D=t.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,D,h,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,D,d,M,null)}function b(w,T,D,k){let y=null,E=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)y=E;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=y.uuid,L=T.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let z=U[L];z===void 0&&(z=y.clone(),U[L]=z,T.addEventListener("dispose",A)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,k===bi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=D}return y}function S(w,T,D,k,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===bi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let L=t.update(w),U=w.material;if(Array.isArray(U)){let z=L.groups;for(let B=0,X=z.length;B<X;B++){let V=z[B],nt=U[V.materialIndex];if(nt&&nt.visible){let rt=b(w,nt,k,y);w.onBeforeShadow(i,w,T,D,L,rt,V),i.renderBufferDirect(D,null,L,rt,w,V),w.onAfterShadow(i,w,T,D,L,rt,V)}}}else if(U.visible){let z=b(w,U,k,y);w.onBeforeShadow(i,w,T,D,L,z,null),i.renderBufferDirect(D,null,L,z,w,null),w.onAfterShadow(i,w,T,D,L,z,null)}}let N=w.children;for(let L=0,U=N.length;L<U;L++)S(N[L],T,D,k,y)}function A(w){w.target.removeEventListener("dispose",A);for(let D in l){let k=l[D],y=w.target.uuid;y in k&&(k[y].dispose(),delete k[y])}}}var Ev={[Yc]:$c,[Zc]:jc,[Kc]:Qc,[qs]:Jc,[$c]:Yc,[jc]:Zc,[Qc]:Kc,[Jc]:qs};function wv(i){function t(){let W=!1,Rt=new Le,et=null,lt=new Le(0,0,0,0);return{setMask:function(bt){et!==bt&&!W&&(i.colorMask(bt,bt,bt,bt),et=bt)},setLocked:function(bt){W=bt},setClear:function(bt,At,ae,Re,Fe){Fe===!0&&(bt*=Re,At*=Re,ae*=Re),Rt.set(bt,At,ae,Re),lt.equals(Rt)===!1&&(i.clearColor(bt,At,ae,Re),lt.copy(Rt))},reset:function(){W=!1,et=null,lt.set(-1,0,0,0)}}}function e(){let W=!1,Rt=!1,et=null,lt=null,bt=null;return{setReversed:function(At){Rt=At},setTest:function(At){At?vt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(At){et!==At&&!W&&(i.depthMask(At),et=At)},setFunc:function(At){if(Rt&&(At=Ev[At]),lt!==At){switch(At){case Yc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=At}},setLocked:function(At){W=At},setClear:function(At){bt!==At&&(i.clearDepth(At),bt=At)},reset:function(){W=!1,et=null,lt=null,bt=null}}}function n(){let W=!1,Rt=null,et=null,lt=null,bt=null,At=null,ae=null,Re=null,Fe=null;return{setTest:function(fe){W||(fe?vt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(fe){Rt!==fe&&!W&&(i.stencilMask(fe),Rt=fe)},setFunc:function(fe,cn,Zn){(et!==fe||lt!==cn||bt!==Zn)&&(i.stencilFunc(fe,cn,Zn),et=fe,lt=cn,bt=Zn)},setOp:function(fe,cn,Zn){(At!==fe||ae!==cn||Re!==Zn)&&(i.stencilOp(fe,cn,Zn),At=fe,ae=cn,Re=Zn)},setLocked:function(fe){W=fe},setClear:function(fe){Fe!==fe&&(i.clearStencil(fe),Fe=fe)},reset:function(){W=!1,Rt=null,et=null,lt=null,bt=null,At=null,ae=null,Re=null,Fe=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},u={},f=new WeakMap,h=[],d=null,_=!1,M=null,m=null,p=null,v=null,b=null,S=null,A=null,w=new Xt(0,0,0),T=0,D=!1,k=null,y=null,E=null,N=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=B>=2);let V=null,nt={},rt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Dt=new Le().fromArray(rt),Bt=new Le().fromArray(ht);function Z(W,Rt,et,lt){let bt=new Uint8Array(4),At=i.createTexture();i.bindTexture(W,At),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<et;ae++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Rt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return At}let st={};st[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),r.setFunc(qs),ee(!1),se(Rh),vt(i.CULL_FACE),G(zi);function vt(W){l[W]!==!0&&(i.enable(W),l[W]=!0)}function yt(W){l[W]!==!1&&(i.disable(W),l[W]=!1)}function Ht(W,Rt){return u[W]!==Rt?(i.bindFramebuffer(W,Rt),u[W]=Rt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function kt(W,Rt){let et=h,lt=!1;if(W){et=f.get(Rt),et===void 0&&(et=[],f.set(Rt,et));let bt=W.textures;if(et.length!==bt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let At=0,ae=bt.length;At<ae;At++)et[At]=i.COLOR_ATTACHMENT0+At;et.length=bt.length,lt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,lt=!0);lt&&i.drawBuffers(et)}function Kt(W){return d!==W?(i.useProgram(W),d=W,!0):!1}let Jt={[rs]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[km]:i.FUNC_REVERSE_SUBTRACT};Jt[Vm]=i.MIN,Jt[Hm]=i.MAX;let Wt={[Gm]:i.ZERO,[Wm]:i.ONE,[Xm]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Jm]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Km]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[jm]:i.CONSTANT_COLOR,[Qm]:i.ONE_MINUS_CONSTANT_COLOR,[tg]:i.CONSTANT_ALPHA,[eg]:i.ONE_MINUS_CONSTANT_ALPHA};function G(W,Rt,et,lt,bt,At,ae,Re,Fe,fe){if(W===zi){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(vt(i.BLEND),_=!0),W!==Bm){if(W!==M||fe!==D){if((m!==rs||b!==rs)&&(i.blendEquation(i.FUNC_ADD),m=rs,b=rs),fe)switch(W){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}p=null,v=null,S=null,A=null,w.set(0,0,0),T=0,M=W,D=fe}return}bt=bt||Rt,At=At||et,ae=ae||lt,(Rt!==m||bt!==b)&&(i.blendEquationSeparate(Jt[Rt],Jt[bt]),m=Rt,b=bt),(et!==p||lt!==v||At!==S||ae!==A)&&(i.blendFuncSeparate(Wt[et],Wt[lt],Wt[At],Wt[ae]),p=et,v=lt,S=At,A=ae),(Re.equals(w)===!1||Fe!==T)&&(i.blendColor(Re.r,Re.g,Re.b,Fe),w.copy(Re),T=Fe),M=W,D=!1}function ze(W,Rt){W.side===hn?yt(i.CULL_FACE):vt(i.CULL_FACE);let et=W.side===nn;Rt&&(et=!et),ee(et),W.blending===Hs&&W.transparent===!1?G(zi):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);let lt=W.stencilWrite;o.setTest(lt),lt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),_e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(W){k!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),k=W)}function se(W){W!==Nm?(vt(i.CULL_FACE),W!==y&&(W===Rh?i.cullFace(i.BACK):W===Fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),y=W}function zt(W){W!==E&&(z&&i.lineWidth(W),E=W)}function _e(W,Rt,et){W?(vt(i.POLYGON_OFFSET_FILL),(N!==Rt||L!==et)&&(i.polygonOffset(Rt,et),N=Rt,L=et)):yt(i.POLYGON_OFFSET_FILL)}function Yt(W){W?vt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function F(W){W===void 0&&(W=i.TEXTURE0+U-1),V!==W&&(i.activeTexture(W),V=W)}function R(W,Rt,et){et===void 0&&(V===null?et=i.TEXTURE0+U-1:et=V);let lt=nt[et];lt===void 0&&(lt={type:void 0,texture:void 0},nt[et]=lt),(lt.type!==W||lt.texture!==Rt)&&(V!==et&&(i.activeTexture(et),V=et),i.bindTexture(W,Rt||st[W]),lt.type=W,lt.texture=Rt)}function J(){let W=nt[V];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $t(W){Dt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Dt.copy(W))}function Pt(W){Bt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Bt.copy(W))}function oe(W,Rt){let et=c.get(Rt);et===void 0&&(et=new WeakMap,c.set(Rt,et));let lt=et.get(W);lt===void 0&&(lt=i.getUniformBlockIndex(Rt,W.name),et.set(W,lt))}function Qt(W,Rt){let lt=c.get(Rt).get(W);a.get(Rt)!==lt&&(i.uniformBlockBinding(Rt,lt,W.__bindingPointIndex),a.set(Rt,lt))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},V=null,nt={},u={},f=new WeakMap,h=[],d=null,_=!1,M=null,m=null,p=null,v=null,b=null,S=null,A=null,w=new Xt(0,0,0),T=0,D=!1,k=null,y=null,E=null,N=null,L=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:vt,disable:yt,bindFramebuffer:Ht,drawBuffers:kt,useProgram:Kt,setBlending:G,setMaterial:ze,setFlipSided:ee,setCullFace:se,setLineWidth:zt,setPolygonOffset:_e,setScissorTest:Yt,activeTexture:F,bindTexture:R,unbindTexture:J,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:It,texImage3D:Gt,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:re,texStorage3D:dt,texSubImage2D:at,texSubImage3D:Ft,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ct,scissor:$t,viewport:Pt,reset:ye}}function wf(i,t,e,n){let s=Tv(n);switch(e){case Vf:return i*t;case Gf:return i*t;case Wf:return i*t*2;case Xf:return i*t/s.components*s.byteLength;case _u:return i*t/s.components*s.byteLength;case qf:return i*t*2/s.components*s.byteLength;case xu:return i*t*2/s.components*s.byteLength;case Hf:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case yu:return i*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yf:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(i){switch(i){case wi:case Bf:return{byteLength:1,components:1};case Nr:case zf:case ms:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case ls:case pu:case Si:return{byteLength:4,components:1};case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Av(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,R){return d?new OffscreenCanvas(F,R):ea("canvas")}function M(F,R,J){let ct=1,pt=Yt(F);if((pt.width>J||pt.height>J)&&(ct=J/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let at=Math.floor(ct*pt.width),Ft=Math.floor(ct*pt.height);f===void 0&&(f=_(at,Ft));let Tt=R?_(at,Ft):f;return Tt.width=at,Tt.height=Ft,Tt.getContext("2d").drawImage(F,0,0,at,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+at+"x"+Ft+")."),Tt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),F;return F}function m(F){return F.generateMipmaps&&F.minFilter!==Gn&&F.minFilter!==ni}function p(F){i.generateMipmap(F)}function v(F,R,J,ct,pt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let at=R;if(R===i.RED&&(J===i.FLOAT&&(at=i.R32F),J===i.HALF_FLOAT&&(at=i.R16F),J===i.UNSIGNED_BYTE&&(at=i.R8)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.R8UI),J===i.UNSIGNED_SHORT&&(at=i.R16UI),J===i.UNSIGNED_INT&&(at=i.R32UI),J===i.BYTE&&(at=i.R8I),J===i.SHORT&&(at=i.R16I),J===i.INT&&(at=i.R32I)),R===i.RG&&(J===i.FLOAT&&(at=i.RG32F),J===i.HALF_FLOAT&&(at=i.RG16F),J===i.UNSIGNED_BYTE&&(at=i.RG8)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RG8UI),J===i.UNSIGNED_SHORT&&(at=i.RG16UI),J===i.UNSIGNED_INT&&(at=i.RG32UI),J===i.BYTE&&(at=i.RG8I),J===i.SHORT&&(at=i.RG16I),J===i.INT&&(at=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGB8UI),J===i.UNSIGNED_SHORT&&(at=i.RGB16UI),J===i.UNSIGNED_INT&&(at=i.RGB32UI),J===i.BYTE&&(at=i.RGB8I),J===i.SHORT&&(at=i.RGB16I),J===i.INT&&(at=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),J===i.UNSIGNED_INT&&(at=i.RGBA32UI),J===i.BYTE&&(at=i.RGBA8I),J===i.SHORT&&(at=i.RGBA16I),J===i.INT&&(at=i.RGBA32I)),R===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),R===i.RGBA){let Ft=pt?Jo:xe.getTransfer(ct);J===i.FLOAT&&(at=i.RGBA32F),J===i.HALF_FLOAT&&(at=i.RGBA16F),J===i.UNSIGNED_BYTE&&(at=Ft===Pe?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(F,R){let J;return F?R===null||R===ls||R===Zs?J=i.DEPTH24_STENCIL8:R===Si?J=i.DEPTH32F_STENCIL8:R===Nr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ls||R===Zs?J=i.DEPTH_COMPONENT24:R===Si?J=i.DEPTH_COMPONENT32F:R===Nr&&(J=i.DEPTH_COMPONENT16),J}function S(F,R){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Gn&&F.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function A(F){let R=F.target;R.removeEventListener("dispose",A),T(R),R.isVideoTexture&&u.delete(R)}function w(F){let R=F.target;R.removeEventListener("dispose",w),k(R)}function T(F){let R=n.get(F);if(R.__webglInit===void 0)return;let J=F.source,ct=h.get(J);if(ct){let pt=ct[R.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&D(F),Object.keys(ct).length===0&&h.delete(J)}n.remove(F)}function D(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let J=F.source,ct=h.get(J);delete ct[R.__cacheKey],o.memory.textures--}function k(F){let R=n.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let pt=0;pt<R.__webglFramebuffer[ct].length;pt++)i.deleteFramebuffer(R.__webglFramebuffer[ct][pt]);else i.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)i.deleteFramebuffer(R.__webglFramebuffer[ct]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J=F.textures;for(let ct=0,pt=J.length;ct<pt;ct++){let at=n.get(J[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(J[ct])}n.remove(F)}let y=0;function E(){y=0}function N(){let F=y;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),y+=1,F}function L(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function U(F,R){let J=n.get(F);if(F.isVideoTexture&&zt(F),F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){let ct=F.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(J,F,R);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function z(F,R){let J=n.get(F);if(F.version>0&&J.__version!==F.version){Bt(J,F,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function B(F,R){let J=n.get(F);if(F.version>0&&J.__version!==F.version){Bt(J,F,R);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function X(F,R){let J=n.get(F);if(F.version>0&&J.__version!==F.version){Z(J,F,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}let V={[nl]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},nt={[Gn]:i.NEAREST,[ug]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},rt={[pg]:i.NEVER,[vg]:i.ALWAYS,[mg]:i.LESS,[Zf]:i.LEQUAL,[gg]:i.EQUAL,[yg]:i.GEQUAL,[_g]:i.GREATER,[xg]:i.NOTEQUAL};function ht(F,R){if(R.type===Si&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ni||R.magFilter===uc||R.magFilter===_o||R.magFilter===cs||R.minFilter===ni||R.minFilter===uc||R.minFilter===_o||R.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,V[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,V[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,V[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,nt[R.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,rt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==_o&&R.minFilter!==cs||R.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Dt(F,R){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",A));let ct=R.source,pt=h.get(ct);pt===void 0&&(pt={},h.set(ct,pt));let at=L(R);if(at!==F.__cacheKey){pt[at]===void 0&&(pt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),pt[at].usedTimes++;let Ft=pt[F.__cacheKey];Ft!==void 0&&(pt[F.__cacheKey].usedTimes--,Ft.usedTimes===0&&D(R)),F.__cacheKey=at,F.__webglTexture=pt[at].texture}return J}function Bt(F,R,J){let ct=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=i.TEXTURE_3D);let pt=Dt(F,R),at=R.source;e.bindTexture(ct,F.__webglTexture,i.TEXTURE0+J);let Ft=n.get(at);if(at.version!==Ft.__version||pt===!0){e.activeTexture(i.TEXTURE0+J);let Tt=xe.getPrimaries(xe.workingColorSpace),Ct=R.colorSpace===Bi?null:xe.getPrimaries(R.colorSpace),re=R.colorSpace===Bi||Tt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let dt=M(R.image,!1,s.maxTextureSize);dt=_e(R,dt);let It=r.convert(R.format,R.colorSpace),Gt=r.convert(R.type),$t=v(R.internalFormat,It,Gt,R.colorSpace,R.isVideoTexture);ht(ct,R);let Pt,oe=R.mipmaps,Qt=R.isVideoTexture!==!0,ye=Ft.__version===void 0||pt===!0,W=at.dataReady,Rt=S(R,dt);if(R.isDepthTexture)$t=b(R.format===Ks,R.type),ye&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,$t,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,$t,dt.width,dt.height,0,It,Gt,null));else if(R.isDataTexture)if(oe.length>0){Qt&&ye&&e.texStorage2D(i.TEXTURE_2D,Rt,$t,oe[0].width,oe[0].height);for(let et=0,lt=oe.length;et<lt;et++)Pt=oe[et],Qt?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Pt.width,Pt.height,It,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,et,$t,Pt.width,Pt.height,0,It,Gt,Pt.data);R.generateMipmaps=!1}else Qt?(ye&&e.texStorage2D(i.TEXTURE_2D,Rt,$t,dt.width,dt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,It,Gt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,dt.width,dt.height,0,It,Gt,dt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qt&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,$t,oe[0].width,oe[0].height,dt.depth);for(let et=0,lt=oe.length;et<lt;et++)if(Pt=oe[et],R.format!==ii)if(It!==null)if(Qt){if(W)if(R.layerUpdates.size>0){let bt=wf(Pt.width,Pt.height,R.format,R.type);for(let At of R.layerUpdates){let ae=Pt.data.subarray(At*bt/Pt.data.BYTES_PER_ELEMENT,(At+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,At,Pt.width,Pt.height,1,It,ae,0,0)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Pt.width,Pt.height,dt.depth,It,Pt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,$t,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Pt.width,Pt.height,dt.depth,It,Gt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,$t,Pt.width,Pt.height,dt.depth,0,It,Gt,Pt.data)}else{Qt&&ye&&e.texStorage2D(i.TEXTURE_2D,Rt,$t,oe[0].width,oe[0].height);for(let et=0,lt=oe.length;et<lt;et++)Pt=oe[et],R.format!==ii?It!==null?Qt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Pt.width,Pt.height,It,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,$t,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Pt.width,Pt.height,It,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,et,$t,Pt.width,Pt.height,0,It,Gt,Pt.data)}else if(R.isDataArrayTexture)if(Qt){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,$t,dt.width,dt.height,dt.depth),W)if(R.layerUpdates.size>0){let et=wf(dt.width,dt.height,R.format,R.type);for(let lt of R.layerUpdates){let bt=dt.data.subarray(lt*et/dt.data.BYTES_PER_ELEMENT,(lt+1)*et/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,dt.width,dt.height,1,It,Gt,bt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,It,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,dt.width,dt.height,dt.depth,0,It,Gt,dt.data);else if(R.isData3DTexture)Qt?(ye&&e.texStorage3D(i.TEXTURE_3D,Rt,$t,dt.width,dt.height,dt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,It,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,dt.width,dt.height,dt.depth,0,It,Gt,dt.data);else if(R.isFramebufferTexture){if(ye)if(Qt)e.texStorage2D(i.TEXTURE_2D,Rt,$t,dt.width,dt.height);else{let et=dt.width,lt=dt.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,$t,et,lt,0,It,Gt,null),et>>=1,lt>>=1}}else if(oe.length>0){if(Qt&&ye){let et=Yt(oe[0]);e.texStorage2D(i.TEXTURE_2D,Rt,$t,et.width,et.height)}for(let et=0,lt=oe.length;et<lt;et++)Pt=oe[et],Qt?W&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,It,Gt,Pt):e.texImage2D(i.TEXTURE_2D,et,$t,It,Gt,Pt);R.generateMipmaps=!1}else if(Qt){if(ye){let et=Yt(dt);e.texStorage2D(i.TEXTURE_2D,Rt,$t,et.width,et.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,$t,It,Gt,dt);m(R)&&p(ct),Ft.__version=at.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Z(F,R,J){if(R.image.length!==6)return;let ct=Dt(F,R),pt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+J);let at=n.get(pt);if(pt.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+J);let Ft=xe.getPrimaries(xe.workingColorSpace),Tt=R.colorSpace===Bi?null:xe.getPrimaries(R.colorSpace),Ct=R.colorSpace===Bi||Ft===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let re=R.isCompressedTexture||R.image[0].isCompressedTexture,dt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!re&&!dt?It[lt]=M(R.image[lt],!0,s.maxCubemapSize):It[lt]=dt?R.image[lt].image:R.image[lt],It[lt]=_e(R,It[lt]);let Gt=It[0],$t=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),oe=v(R.internalFormat,$t,Pt,R.colorSpace),Qt=R.isVideoTexture!==!0,ye=at.__version===void 0||ct===!0,W=pt.dataReady,Rt=S(R,Gt);ht(i.TEXTURE_CUBE_MAP,R);let et;if(re){Qt&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,oe,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){et=It[lt].mipmaps;for(let bt=0;bt<et.length;bt++){let At=et[bt];R.format!==ii?$t!==null?Qt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,0,0,At.width,At.height,$t,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,oe,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,0,0,At.width,At.height,$t,Pt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,oe,At.width,At.height,0,$t,Pt,At.data)}}}else{if(et=R.mipmaps,Qt&&ye){et.length>0&&Rt++;let lt=Yt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,oe,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(dt){Qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,$t,Pt,It[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,oe,It[lt].width,It[lt].height,0,$t,Pt,It[lt].data);for(let bt=0;bt<et.length;bt++){let ae=et[bt].image[lt].image;Qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,0,0,ae.width,ae.height,$t,Pt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,oe,ae.width,ae.height,0,$t,Pt,ae.data)}}else{Qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,$t,Pt,It[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,oe,$t,Pt,It[lt]);for(let bt=0;bt<et.length;bt++){let At=et[bt];Qt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,0,0,$t,Pt,At.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,oe,$t,Pt,At.image[lt])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),at.__version=pt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function st(F,R,J,ct,pt,at){let Ft=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),Ct=v(J.internalFormat,Ft,Tt,J.colorSpace);if(!n.get(R).__hasExternalTextures){let dt=Math.max(1,R.width>>at),It=Math.max(1,R.height>>at);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,at,Ct,dt,It,R.depth,0,Ft,Tt,null):e.texImage2D(pt,at,Ct,dt,It,0,Ft,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,pt,n.get(J).__webglTexture,0,ee(R)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,pt,n.get(J).__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(F,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let ct=R.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,at=b(R.stencilBuffer,pt),Ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=ee(R);se(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,at,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,at,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,at,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,F)}else{let ct=R.textures;for(let pt=0;pt<ct.length;pt++){let at=ct[pt],Ft=r.convert(at.format,at.colorSpace),Tt=r.convert(at.type),Ct=v(at.internalFormat,Ft,Tt,at.colorSpace),re=ee(R);J&&se(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Ct,R.width,R.height):se(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Ct,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let ct=n.get(R.depthTexture).__webglTexture,pt=ee(R);if(R.depthTexture.format===Gs)se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(R.depthTexture.format===Ks)se(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Ht(F){let R=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let ct=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){let pt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),R.__depthDisposeCallback=pt}R.__boundDepthTexture=ct}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");yt(R.__webglFramebuffer,F)}else if(J){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=i.createRenderbuffer(),vt(R.__webglDepthbuffer[ct],F,!1);else{let pt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=R.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),vt(R.__webglDepthbuffer,F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(F,R,J){let ct=n.get(F);R!==void 0&&st(ct.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ht(F)}function Kt(F){let R=F.texture,J=n.get(F),ct=n.get(R);F.addEventListener("dispose",w);let pt=F.textures,at=F.isWebGLCubeRenderTarget===!0,Ft=pt.length>1;if(Ft||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=R.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer[Tt]=[];for(let Ct=0;Ct<R.mipmaps.length;Ct++)J.__webglFramebuffer[Tt][Ct]=i.createFramebuffer()}else J.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)J.__webglFramebuffer[Tt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let Tt=0,Ct=pt.length;Tt<Ct;Tt++){let re=n.get(pt[Tt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&se(F)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Tt=0;Tt<pt.length;Tt++){let Ct=pt[Tt];J.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Tt]);let re=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),It=v(Ct.internalFormat,re,dt,Ct.colorSpace,F.isXRRenderTarget===!0),Gt=ee(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,It,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,J.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(J.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),ht(i.TEXTURE_CUBE_MAP,R);for(let Tt=0;Tt<6;Tt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)st(J.__webglFramebuffer[Tt][Ct],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ct);else st(J.__webglFramebuffer[Tt],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Tt=0,Ct=pt.length;Tt<Ct;Tt++){let re=pt[Tt],dt=n.get(re);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),ht(i.TEXTURE_2D,re),st(J.__webglFramebuffer,F,re,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),m(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ct.__webglTexture),ht(Tt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ct=0;Ct<R.mipmaps.length;Ct++)st(J.__webglFramebuffer[Ct],F,R,i.COLOR_ATTACHMENT0,Tt,Ct);else st(J.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,Tt,0);m(R)&&p(Tt),e.unbindTexture()}F.depthBuffer&&Ht(F)}function Jt(F){let R=F.textures;for(let J=0,ct=R.length;J<ct;J++){let pt=R[J];if(m(pt)){let at=F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ft=n.get(pt).__webglTexture;e.bindTexture(at,Ft),p(at),e.unbindTexture()}}}let Wt=[],G=[];function ze(F){if(F.samples>0){if(se(F)===!1){let R=F.textures,J=F.width,ct=F.height,pt=i.COLOR_BUFFER_BIT,at=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(F),Tt=R.length>1;if(Tt)for(let Ct=0;Ct<R.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Ct=0;Ct<R.length;Ct++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let re=n.get(R[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,J,ct,0,0,J,ct,pt,i.NEAREST),c===!0&&(Wt.length=0,G.length=0,Wt.push(i.COLOR_ATTACHMENT0+Ct),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Wt.push(at),G.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ct=0;Ct<R.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Ct]);let re=n.get(R[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ee(F){return Math.min(s.maxSamples,F.samples)}function se(F){let R=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function zt(F){let R=o.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function _e(F,R){let J=F.colorSpace,ct=F.format,pt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Wi&&J!==Bi&&(xe.getTransfer(J)===Pe?(ct!==ii||pt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),R}function Yt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=kt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=st,this.useMultisampledRTT=se}function Rv(i,t){function e(n,s=Bi){let r,o=xe.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.BYTE;if(n===zf)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===pu)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===ms)return i.HALF_FLOAT;if(n===Vf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===ii)return i.RGBA;if(n===Gf)return i.LUMINANCE;if(n===Wf)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===Xf)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===qf)return i.RG;if(n===xu)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yf||n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cv={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,_=.005;l.inputState.pinching&&h>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,_=null,M=new Gl,m=e.getContextAttributes(),p=null,v=null,b=[],S=[],A=new xt,w=null,T=new Mn;T.layers.enable(1),T.viewport=new Le;let D=new Mn;D.layers.enable(2),D.viewport=new Le;let k=[T,D],y=new Hl;y.layers.enable(1),y.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new Lr,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new Lr,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new Lr,b[Z]=st),st.getHandSpace()};function L(Z){let st=S.indexOf(Z.inputSource);if(st===-1)return;let vt=b[st];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,l||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<b.length;Z++){let st=S[Z];st!==null&&(S[Z]=null,b[Z].disconnect(st))}E=null,N=null,M.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,v=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ai(d.framebufferWidth,d.framebufferHeight,{format:ii,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,vt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Ks:Gs,vt=m.stencil?Zs:ls);let Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new Ai(h.textureWidth,h.textureHeight,{format:ii,type:wi,depthTexture:new ca(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function z(Z){for(let st=0;st<Z.removed.length;st++){let vt=Z.removed[st],yt=S.indexOf(vt);yt>=0&&(S[yt]=null,b[yt].disconnect(vt))}for(let st=0;st<Z.added.length;st++){let vt=Z.added[st],yt=S.indexOf(vt);if(yt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=S.length){S.push(vt),yt=kt;break}else if(S[kt]===null){S[kt]=vt,yt=kt;break}if(yt===-1)break}let Ht=b[yt];Ht&&Ht.connect(vt)}}let B=new C,X=new C;function V(Z,st,vt){B.setFromMatrixPosition(st.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);let yt=B.distanceTo(X),Ht=st.projectionMatrix.elements,kt=vt.projectionMatrix.elements,Kt=Ht[14]/(Ht[10]-1),Jt=Ht[14]/(Ht[10]+1),Wt=(Ht[9]+1)/Ht[5],G=(Ht[9]-1)/Ht[5],ze=(Ht[8]-1)/Ht[0],ee=(kt[8]+1)/kt[0],se=Kt*ze,zt=Kt*ee,_e=yt/(-ze+ee),Yt=_e*-ze;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(_e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ht[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let F=Kt+_e,R=Jt+_e,J=se-Yt,ct=zt+(yt-Yt),pt=Wt*Jt/R*F,at=G*Jt/R*F;Z.projectionMatrix.makePerspective(J,ct,pt,at,F,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,vt=Z.far;M.texture!==null&&(M.depthNear>0&&(st=M.depthNear),M.depthFar>0&&(vt=M.depthFar)),y.near=D.near=T.near=st,y.far=D.far=T.far=vt,(E!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,N=y.far);let yt=Z.parent,Ht=y.cameras;nt(y,yt);for(let kt=0;kt<Ht.length;kt++)nt(Ht[kt],yt);Ht.length===2?V(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),rt(Z,y,yt)};function rt(Z,st,vt){vt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let ht=null;function Dt(Z,st){if(u=st.getViewerPose(l||o),_=st,u!==null){let vt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let yt=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,yt=!0);for(let kt=0;kt<vt.length;kt++){let Kt=vt[kt],Jt=null;if(d!==null)Jt=d.getViewport(Kt);else{let G=f.getViewSubImage(h,Kt);Jt=G.viewport,kt===0&&(t.setRenderTargetTextures(v,G.colorTexture,h.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(v))}let Wt=k[kt];Wt===void 0&&(Wt=new Mn,Wt.layers.enable(kt),Wt.viewport=new Le,k[kt]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),kt===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),yt===!0&&y.cameras.push(Wt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let kt=f.getDepthInformation(vt[0]);kt&&kt.isValid&&kt.texture&&M.init(t,kt,s.renderState)}}for(let vt=0;vt<b.length;vt++){let yt=S[vt],Ht=b[vt];yt!==null&&Ht!==void 0&&Ht.update(yt,st,l||o)}ht&&ht(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let Bt=new td;Bt.setAnimationLoop(Dt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},is=new hi,Lv=new ie;function Dv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,S=v.envMapRotation;b&&(m.envMap.value=b,is.copy(S),is.x*=-1,is.y*=-1,is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(is)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let S=b.program;n.uniformBlockBinding(v,S)}function l(v,b){let S=s[v.id];S===void 0&&(_(v),S=u(v),s[v.id]=S,v.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(v,A);let w=t.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function u(v){let b=f();v.__bindingPointIndex=b;let S=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let b=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,T=S.length;w<T;w++){let D=Array.isArray(S[w])?S[w]:[S[w]];for(let k=0,y=D.length;k<y;k++){let E=D[k];if(d(E,w,k,A)===!0){let N=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],U=0;for(let z=0;z<L.length;z++){let B=L[z],X=M(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+U,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,S,A){let w=v.value,T=b+"_"+S;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let D=A[T];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[T]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function _(v){let b=v.uniforms,S=0,A=16;for(let T=0,D=b.length;T<D;T++){let k=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=k.length;y<E;y++){let N=k[y],L=Array.isArray(N.value)?N.value:[N.value];for(let U=0,z=L.length;U<z;U++){let B=L[U],X=M(B),V=S%A,nt=V%X.boundary,rt=V+nt;S+=nt,rt!==0&&A-rt<X.storage&&(S+=A-rt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=X.storage}}}let w=S%A;return w>0&&(S+=A-w),v.__size=S,v.__cache={},this}function M(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var la=class{constructor(t={}){let{canvas:e=Og(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let d=new Uint32Array(4),_=new Int32Array(4),M=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hn,this.toneMapping=ki,this.toneMappingExposure=1;let b=this,S=!1,A=0,w=0,T=null,D=-1,k=null,y=new Le,E=new Le,N=null,L=new Xt(0),U=0,z=e.width,B=e.height,X=1,V=null,nt=null,rt=new Le(0,0,z,B),ht=new Le(0,0,z,B),Dt=!1,Bt=new kr,Z=!1,st=!1,vt=new ie,yt=new ie,Ht=new C,kt=new Le,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Wt(){return T===null?X:1}let G=n;function ze(P,q){return e.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yr}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){let q="webgl2";if(G=ze(q,P),G===null)throw ze(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ee,se,zt,_e,Yt,F,R,J,ct,pt,at,Ft,Tt,Ct,re,dt,It,Gt,$t,Pt,oe,Qt,ye,W;function Rt(){ee=new Kx(G),ee.init(),Qt=new Rv(G,ee),se=new Wx(G,ee,t,Qt),zt=new wv(G),se.reverseDepthBuffer&&zt.buffers.depth.setReversed(!0),_e=new Qx(G),Yt=new fv,F=new Av(G,ee,zt,Yt,se,Qt,_e),R=new qx(b),J=new Zx(b),ct=new o0(G),ye=new Hx(G,ct),pt=new Jx(G,ct,_e,ye),at=new ey(G,pt,ct,_e),$t=new ty(G,se,F),dt=new Xx(Yt),Ft=new hv(b,R,J,ee,se,ye,dt),Tt=new Dv(b,Yt),Ct=new pv,re=new vv(ee),Gt=new Vx(b,R,J,zt,at,h,c),It=new Sv(b,at,se),W=new Uv(G,_e,se,zt),Pt=new Gx(G,ee,_e),oe=new jx(G,ee,_e),_e.programs=Ft.programs,b.capabilities=se,b.extensions=ee,b.properties=Yt,b.renderLists=Ct,b.shadowMap=It,b.state=zt,b.info=_e}Rt();let et=new Wl(b,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=ee.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ee.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(z,B,!1))},this.getSize=function(P){return P.set(z,B)},this.setSize=function(P,q,j=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,B=q,e.width=Math.floor(P*X),e.height=Math.floor(q*X),j===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(z*X,B*X).floor()},this.setDrawingBufferSize=function(P,q,j){z=P,B=q,X=j,e.width=Math.floor(P*j),e.height=Math.floor(q*j),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(y)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,q,j,Q){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,q,j,Q),zt.viewport(y.copy(rt).multiplyScalar(X).round())},this.getScissor=function(P){return P.copy(ht)},this.setScissor=function(P,q,j,Q){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,q,j,Q),zt.scissor(E.copy(ht).multiplyScalar(X).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){zt.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){V=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(P=!0,q=!0,j=!0){let Q=0;if(P){let Y=!1;if(T!==null){let _t=T.texture.format;Y=_t===yu||_t===xu||_t===_u}if(Y){let _t=T.texture.type,Et=_t===wi||_t===ls||_t===Nr||_t===Zs||_t===mu||_t===gu,Lt=Gt.getClearColor(),Nt=Gt.getClearAlpha(),Vt=Lt.r,qt=Lt.g,Ot=Lt.b;Et?(d[0]=Vt,d[1]=qt,d[2]=Ot,d[3]=Nt,G.clearBufferuiv(G.COLOR,0,d)):(_[0]=Vt,_[1]=qt,_[2]=Ot,_[3]=Nt,G.clearBufferiv(G.COLOR,0,_))}else Q|=G.COLOR_BUFFER_BIT}q&&(Q|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ct.dispose(),re.dispose(),Yt.dispose(),R.dispose(),J.dispose(),at.dispose(),ye.dispose(),W.dispose(),Ft.dispose(),et.dispose(),et.removeEventListener("sessionstart",mr),et.removeEventListener("sessionend",Xe),wn.stop()};function lt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=_e.autoReset,q=It.enabled,j=It.autoUpdate,Q=It.needsUpdate,Y=It.type;Rt(),_e.autoReset=P,It.enabled=q,It.autoUpdate=j,It.needsUpdate=Q,It.type=Y}function At(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ae(P){let q=P.target;q.removeEventListener("dispose",ae),Re(q)}function Re(P){Fe(P),Yt.remove(P)}function Fe(P){let q=Yt.get(P).programs;q!==void 0&&(q.forEach(function(j){Ft.releaseProgram(j)}),P.isShaderMaterial&&Ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,j,Q,Y,_t){q===null&&(q=Kt);let Et=Y.isMesh&&Y.matrixWorld.determinant()<0,Lt=uo(P,q,j,Q,Y);zt.setMaterial(Q,Et);let Nt=j.index,Vt=1;if(Q.wireframe===!0){if(Nt=pt.getWireframeAttribute(j),Nt===void 0)return;Vt=2}let qt=j.drawRange,Ot=j.attributes.position,ue=qt.start*Vt,be=(qt.start+qt.count)*Vt;_t!==null&&(ue=Math.max(ue,_t.start*Vt),be=Math.min(be,(_t.start+_t.count)*Vt)),Nt!==null?(ue=Math.max(ue,0),be=Math.min(be,Nt.count)):Ot!=null&&(ue=Math.max(ue,0),be=Math.min(be,Ot.count));let ve=be-ue;if(ve<0||ve===1/0)return;ye.setup(Y,Q,Lt,j,Nt);let _n,le=Pt;if(Nt!==null&&(_n=ct.get(Nt),le=oe,le.setIndex(_n)),Y.isMesh)Q.wireframe===!0?(zt.setLineWidth(Q.wireframeLinewidth*Wt()),le.setMode(G.LINES)):le.setMode(G.TRIANGLES);else if(Y.isLine){let Ut=Q.linewidth;Ut===void 0&&(Ut=1),zt.setLineWidth(Ut*Wt()),Y.isLineSegments?le.setMode(G.LINES):Y.isLineLoop?le.setMode(G.LINE_LOOP):le.setMode(G.LINE_STRIP)}else Y.isPoints?le.setMode(G.POINTS):Y.isSprite&&le.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)le.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))le.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ut=Y._multiDrawStarts,qe=Y._multiDrawCounts,he=Y._multiDrawCount,Un=Nt?ct.get(Nt).bytesPerElement:1,Ii=Yt.get(Q).currentProgram.getUniforms();for(let xn=0;xn<he;xn++)Ii.setValue(G,"_gl_DrawID",xn),le.render(Ut[xn]/Un,qe[xn])}else if(Y.isInstancedMesh)le.renderInstances(ue,ve,Y.count);else if(j.isInstancedBufferGeometry){let Ut=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,qe=Math.min(j.instanceCount,Ut);le.renderInstances(ue,ve,qe)}else le.render(ue,ve)};function fe(P,q,j){P.transparent===!0&&P.side===hn&&P.forceSinglePass===!1?(P.side=nn,P.needsUpdate=!0,vs(P,q,j),P.side=si,P.needsUpdate=!0,vs(P,q,j),P.side=hn):vs(P,q,j)}this.compile=function(P,q,j=null){j===null&&(j=P),m=re.get(j),m.init(q),v.push(m),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),P!==j&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let Q=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let Lt=_t[Et];fe(Lt,j,Y),Q.add(Lt)}else fe(_t,j,Y),Q.add(_t)}),v.pop(),m=null,Q},this.compileAsync=function(P,q,j=null){let Q=this.compile(P,q,j);return new Promise(Y=>{function _t(){if(Q.forEach(function(Et){Yt.get(Et).currentProgram.isReady()&&Q.delete(Et)}),Q.size===0){Y(P);return}setTimeout(_t,10)}ee.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let cn=null;function Zn(P){cn&&cn(P)}function mr(){wn.stop()}function Xe(){wn.start()}let wn=new td;wn.setAnimationLoop(Zn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(P){cn=P,et.setAnimationLoop(P),P===null?wn.stop():wn.start()},et.addEventListener("sessionstart",mr),et.addEventListener("sessionend",Xe),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(q),q=et.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,q,T),m=re.get(P,v.length),m.init(q),v.push(m),yt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Bt.setFromProjectionMatrix(yt),st=this.localClippingEnabled,Z=dt.init(this.clippingPlanes,st),M=Ct.get(P,p.length),M.init(),p.push(M),et.enabled===!0&&et.isPresenting===!0){let _t=b.xr.getDepthSensingMesh();_t!==null&&ce(_t,q,-1/0,b.sortObjects)}ce(P,q,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(V,nt),Jt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Jt&&Gt.addToRenderList(M,P),this.info.render.frame++,Z===!0&&dt.beginShadows();let j=m.state.shadowsArray;It.render(j,P,q),Z===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=M.opaque,Y=M.transmissive;if(m.setupLights(),q.isArrayCamera){let _t=q.cameras;if(Y.length>0)for(let Et=0,Lt=_t.length;Et<Lt;Et++){let Nt=_t[Et];Dn(Q,Y,P,Nt)}Jt&&Gt.render(P);for(let Et=0,Lt=_t.length;Et<Lt;Et++){let Nt=_t[Et];co(M,P,Nt,Nt.viewport)}}else Y.length>0&&Dn(Q,Y,P,q),Jt&&Gt.render(P),co(M,P,q);T!==null&&(F.updateMultisampleRenderTarget(T),F.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(b,P,q),ye.resetDefaultState(),D=-1,k=null,v.pop(),v.length>0?(m=v[v.length-1],Z===!0&&dt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?M=p[p.length-1]:M=null};function ce(P,q,j,Q){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Bt.intersectsSprite(P)){Q&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(yt);let Et=at.update(P),Lt=P.material;Lt.visible&&M.push(P,Et,Lt,j,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Bt.intersectsObject(P))){let Et=at.update(P),Lt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),kt.copy(Et.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(yt)),Array.isArray(Lt)){let Nt=Et.groups;for(let Vt=0,qt=Nt.length;Vt<qt;Vt++){let Ot=Nt[Vt],ue=Lt[Ot.materialIndex];ue&&ue.visible&&M.push(P,Et,ue,j,kt.z,Ot)}}else Lt.visible&&M.push(P,Et,Lt,j,kt.z,null)}}let _t=P.children;for(let Et=0,Lt=_t.length;Et<Lt;Et++)ce(_t[Et],q,j,Q)}function co(P,q,j,Q){let Y=P.opaque,_t=P.transmissive,Et=P.transparent;m.setupLightsView(j),Z===!0&&dt.setGlobalState(b.clippingPlanes,j),Q&&zt.viewport(y.copy(Q)),Y.length>0&&gn(Y,q,j),_t.length>0&&gn(_t,q,j),Et.length>0&&gn(Et,q,j),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Dn(P,q,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Ai(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?ms:wi,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let _t=m.state.transmissionRenderTarget[Q.id],Et=Q.viewport||y;_t.setSize(Et.z,Et.w);let Lt=b.getRenderTarget();b.setRenderTarget(_t),b.getClearColor(L),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Jt&&Gt.render(j);let Nt=b.toneMapping;b.toneMapping=ki;let Vt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),Z===!0&&dt.setGlobalState(b.clippingPlanes,Q),gn(P,j,Q),F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t),ee.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ot=0,ue=q.length;Ot<ue;Ot++){let be=q[Ot],ve=be.object,_n=be.geometry,le=be.material,Ut=be.group;if(le.side===hn&&ve.layers.test(Q.layers)){let qe=le.side;le.side=nn,le.needsUpdate=!0,lo(ve,j,Q,_n,le,Ut),le.side=qe,le.needsUpdate=!0,qt=!0}}qt===!0&&(F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t))}b.setRenderTarget(Lt),b.setClearColor(L,U),Vt!==void 0&&(Q.viewport=Vt),b.toneMapping=Nt}function gn(P,q,j){let Q=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,_t=P.length;Y<_t;Y++){let Et=P[Y],Lt=Et.object,Nt=Et.geometry,Vt=Q===null?Et.material:Q,qt=Et.group;Lt.layers.test(j.layers)&&lo(Lt,q,j,Nt,Vt,qt)}}function lo(P,q,j,Q,Y,_t){P.onBeforeRender(b,q,j,Q,Y,_t),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(b,q,j,Q,P,_t),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=nn,Y.needsUpdate=!0,b.renderBufferDirect(j,q,Q,Y,P,_t),Y.side=si,Y.needsUpdate=!0,b.renderBufferDirect(j,q,Q,Y,P,_t),Y.side=hn):b.renderBufferDirect(j,q,Q,Y,P,_t),P.onAfterRender(b,q,j,Q,Y,_t)}function vs(P,q,j){q.isScene!==!0&&(q=Kt);let Q=Yt.get(P),Y=m.state.lights,_t=m.state.shadowsArray,Et=Y.state.version,Lt=Ft.getParameters(P,Y.state,_t,q,j),Nt=Ft.getProgramCacheKey(Lt),Vt=Q.programs;Q.environment=P.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(P.isMeshStandardMaterial?J:R).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",ae),Vt=new Map,Q.programs=Vt);let qt=Vt.get(Nt);if(qt!==void 0){if(Q.currentProgram===qt&&Q.lightsStateVersion===Et)return bs(P,Lt),qt}else Lt.uniforms=Ft.getUniforms(P),P.onBeforeCompile(Lt,b),qt=Ft.acquireProgram(Lt,Nt),Vt.set(Nt,qt),Q.uniforms=Lt.uniforms;let Ot=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),bs(P,Lt),Q.needsLights=ho(P),Q.lightsStateVersion=Et,Q.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.lightProbe.value=Y.state.probe,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.directionalShadowMap.value=Y.state.directionalShadowMap,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotShadowMap.value=Y.state.spotShadowMap,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMap.value=Y.state.pointShadowMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=qt,Q.uniformsList=null,qt}function Ms(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Xs.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function bs(P,q){let j=Yt.get(P);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function uo(P,q,j,Q,Y){q.isScene!==!0&&(q=Kt),F.resetTextureUnits();let _t=q.fog,Et=Q.isMeshStandardMaterial?q.environment:null,Lt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,Nt=(Q.isMeshStandardMaterial?J:R).get(Q.envMap||Et),Vt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ot=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,be=!!j.morphAttributes.color,ve=ki;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=b.toneMapping);let _n=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=_n!==void 0?_n.length:0,Ut=Yt.get(Q),qe=m.state.lights;if(Z===!0&&(st===!0||P!==k)){let Tn=P===k&&Q.id===D;dt.setState(Q,P,Tn)}let he=!1;Q.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==qe.state.version||Ut.outputColorSpace!==Lt||Y.isBatchedMesh&&Ut.batching===!1||!Y.isBatchedMesh&&Ut.batching===!0||Y.isBatchedMesh&&Ut.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ut.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ut.instancing===!1||!Y.isInstancedMesh&&Ut.instancing===!0||Y.isSkinnedMesh&&Ut.skinning===!1||!Y.isSkinnedMesh&&Ut.skinning===!0||Y.isInstancedMesh&&Ut.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ut.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ut.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ut.instancingMorph===!1&&Y.morphTexture!==null||Ut.envMap!==Nt||Q.fog===!0&&Ut.fog!==_t||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==dt.numPlanes||Ut.numIntersection!==dt.numIntersection)||Ut.vertexAlphas!==Vt||Ut.vertexTangents!==qt||Ut.morphTargets!==Ot||Ut.morphNormals!==ue||Ut.morphColors!==be||Ut.toneMapping!==ve||Ut.morphTargetsCount!==le)&&(he=!0):(he=!0,Ut.__version=Q.version);let Un=Ut.currentProgram;he===!0&&(Un=vs(Q,q,Y));let Ii=!1,xn=!1,gr=!1,Ce=Un.getUniforms(),li=Ut.uniforms;if(zt.useProgram(Un.program)&&(Ii=!0,xn=!0,gr=!0),Q.id!==D&&(D=Q.id,xn=!0),Ii||k!==P){se.reverseDepthBuffer?(vt.copy(P.projectionMatrix),zg(vt),kg(vt),Ce.setValue(G,"projectionMatrix",vt)):Ce.setValue(G,"projectionMatrix",P.projectionMatrix),Ce.setValue(G,"viewMatrix",P.matrixWorldInverse);let Tn=Ce.map.cameraPosition;Tn!==void 0&&Tn.setValue(G,Ht.setFromMatrixPosition(P.matrixWorld)),se.logarithmicDepthBuffer&&Ce.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ce.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,xn=!0,gr=!0)}if(Y.isSkinnedMesh){Ce.setOptional(G,Y,"bindMatrix"),Ce.setOptional(G,Y,"bindMatrixInverse");let Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ce.setValue(G,"boneTexture",Tn.boneTexture,F))}Y.isBatchedMesh&&(Ce.setOptional(G,Y,"batchingTexture"),Ce.setValue(G,"batchingTexture",Y._matricesTexture,F),Ce.setOptional(G,Y,"batchingIdTexture"),Ce.setValue(G,"batchingIdTexture",Y._indirectTexture,F),Ce.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ce.setValue(G,"batchingColorTexture",Y._colorsTexture,F));let _r=j.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&$t.update(Y,j,Un),(xn||Ut.receiveShadow!==Y.receiveShadow)&&(Ut.receiveShadow=Y.receiveShadow,Ce.setValue(G,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(li.envMap.value=Nt,li.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(li.envMapIntensity.value=q.environmentIntensity),xn&&(Ce.setValue(G,"toneMappingExposure",b.toneMappingExposure),Ut.needsLights&&tc(li,gr),_t&&Q.fog===!0&&Tt.refreshFogUniforms(li,_t),Tt.refreshMaterialUniforms(li,Q,X,B,m.state.transmissionRenderTarget[P.id]),Xs.upload(G,Ms(Ut),li,F)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Xs.upload(G,Ms(Ut),li,F),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ce.setValue(G,"center",Y.center),Ce.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Ce.setValue(G,"normalMatrix",Y.normalMatrix),Ce.setValue(G,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Tn=Q.uniformsGroups;for(let xr=0,Ss=Tn.length;xr<Ss;xr++){let yr=Tn[xr];W.update(yr,Un),W.bind(yr,Un)}}return Un}function tc(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function ho(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,q,j){Yt.get(P.texture).__webglTexture=q,Yt.get(P.depthTexture).__webglTexture=j;let Q=Yt.get(P);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){let j=Yt.get(P);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,j=0){T=P,A=q,w=j;let Q=!0,Y=null,_t=!1,Et=!1;if(P){let Nt=Yt.get(P);if(Nt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(G.FRAMEBUFFER,null),Q=!1;else if(Nt.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(Nt.__hasExternalTextures)F.rebindTextures(P,Yt.get(P.texture).__webglTexture,Yt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ot=P.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&Yt.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Et=!0);let qt=Yt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[q])?Y=qt[q][j]:Y=qt[q],_t=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?Y=Yt.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[j]:Y=qt,y.copy(P.viewport),E.copy(P.scissor),N=P.scissorTest}else y.copy(rt).multiplyScalar(X).floor(),E.copy(ht).multiplyScalar(X).floor(),N=Dt;if(zt.bindFramebuffer(G.FRAMEBUFFER,Y)&&Q&&zt.drawBuffers(P,Y),zt.viewport(y),zt.scissor(E),zt.setScissorTest(N),_t){let Nt=Yt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,j)}else if(Et){let Nt=Yt.get(P.texture),Vt=q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,j||0,Vt)}D=-1},this.readRenderTargetPixels=function(P,q,j,Q,Y,_t,Et){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){zt.bindFramebuffer(G.FRAMEBUFFER,Lt);try{let Nt=P.texture,Vt=Nt.format,qt=Nt.type;if(!se.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-Q&&j>=0&&j<=P.height-Y&&G.readPixels(q,j,Q,Y,Qt.convert(Vt),Qt.convert(qt),_t)}finally{let Nt=T!==null?Yt.get(T).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,q,j,Q,Y,_t,Et){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){let Nt=P.texture,Vt=Nt.format,qt=Nt.type;if(!se.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-Q&&j>=0&&j<=P.height-Y){zt.bindFramebuffer(G.FRAMEBUFFER,Lt);let Ot=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.bufferData(G.PIXEL_PACK_BUFFER,_t.byteLength,G.STREAM_READ),G.readPixels(q,j,Q,Y,Qt.convert(Vt),Qt.convert(qt),0);let ue=T!==null?Yt.get(T).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,ue);let be=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Bg(G,be,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_t),G.deleteBuffer(Ot),G.deleteSync(be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,j=0){P.isTexture!==!0&&(Zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);let Q=Math.pow(2,-j),Y=Math.floor(P.image.width*Q),_t=Math.floor(P.image.height*Q),Et=q!==null?q.x:0,Lt=q!==null?q.y:0;F.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Et,Lt,Y,_t),zt.unbindTexture()},this.copyTextureToTexture=function(P,q,j=null,Q=null,Y=0){P.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,P=arguments[1],q=arguments[2],Y=arguments[3]||0,j=null);let _t,Et,Lt,Nt,Vt,qt;j!==null?(_t=j.max.x-j.min.x,Et=j.max.y-j.min.y,Lt=j.min.x,Nt=j.min.y):(_t=P.image.width,Et=P.image.height,Lt=0,Nt=0),Q!==null?(Vt=Q.x,qt=Q.y):(Vt=0,qt=0);let Ot=Qt.convert(q.format),ue=Qt.convert(q.type);F.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let be=G.getParameter(G.UNPACK_ROW_LENGTH),ve=G.getParameter(G.UNPACK_IMAGE_HEIGHT),_n=G.getParameter(G.UNPACK_SKIP_PIXELS),le=G.getParameter(G.UNPACK_SKIP_ROWS),Ut=G.getParameter(G.UNPACK_SKIP_IMAGES),qe=P.isCompressedTexture?P.mipmaps[Y]:P.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,qe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Lt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Nt),P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Y,Vt,qt,_t,Et,Ot,ue,qe.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Y,Vt,qt,qe.width,qe.height,Ot,qe.data):G.texSubImage2D(G.TEXTURE_2D,Y,Vt,qt,_t,Et,Ot,ue,qe),G.pixelStorei(G.UNPACK_ROW_LENGTH,be),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ve),G.pixelStorei(G.UNPACK_SKIP_PIXELS,_n),G.pixelStorei(G.UNPACK_SKIP_ROWS,le),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ut),Y===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(P,q,j=null,Q=null,Y=0){P.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,P=arguments[2],q=arguments[3],Y=arguments[4]||0);let _t,Et,Lt,Nt,Vt,qt,Ot,ue,be,ve=P.isCompressedTexture?P.mipmaps[Y]:P.image;j!==null?(_t=j.max.x-j.min.x,Et=j.max.y-j.min.y,Lt=j.max.z-j.min.z,Nt=j.min.x,Vt=j.min.y,qt=j.min.z):(_t=ve.width,Et=ve.height,Lt=ve.depth,Nt=0,Vt=0,qt=0),Q!==null?(Ot=Q.x,ue=Q.y,be=Q.z):(Ot=0,ue=0,be=0);let _n=Qt.convert(q.format),le=Qt.convert(q.type),Ut;if(q.isData3DTexture)F.setTexture3D(q,0),Ut=G.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)F.setTexture2DArray(q,0),Ut=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let qe=G.getParameter(G.UNPACK_ROW_LENGTH),he=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Un=G.getParameter(G.UNPACK_SKIP_PIXELS),Ii=G.getParameter(G.UNPACK_SKIP_ROWS),xn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ve.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ve.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Vt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qt),P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Ut,Y,Ot,ue,be,_t,Et,Lt,_n,le,ve.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Ut,Y,Ot,ue,be,_t,Et,Lt,_n,ve.data):G.texSubImage3D(Ut,Y,Ot,ue,be,_t,Et,Lt,_n,le,ve),G.pixelStorei(G.UNPACK_ROW_LENGTH,qe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Un),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ii),G.pixelStorei(G.UNPACK_SKIP_IMAGES,xn),Y===0&&q.generateMipmaps&&G.generateMipmap(Ut),zt.unbindTexture()},this.initRenderTarget=function(P){Yt.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),zt.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,zt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===vu?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Sa?"display-p3":"srgb"}};var Vr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ua=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new C,fa=new C,Tf=new ie,Rr=new Ri,Bo=new Vi,zc=new C,Af=new C,Xl=class extends dn{constructor(t=new Ge,e=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ha.distanceTo(fa);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Tf.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let M=d,m=_-1;M<m;M+=l){let p=u.getX(M),v=u.getX(M+1),b=zo(this,t,Rr,c,p,v);b&&e.push(b)}if(this.isLineLoop){let M=u.getX(_-1),m=u.getX(d),p=zo(this,t,Rr,c,M,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let M=d,m=_-1;M<m;M+=l){let p=zo(this,t,Rr,c,M,M+1);p&&e.push(p)}if(this.isLineLoop){let M=zo(this,t,Rr,c,_-1,d);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ha.fromBufferAttribute(o,s),fa.fromBufferAttribute(o,r),e.distanceSqToSegment(ha,fa,zc,Af)>n)return;zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zc);if(!(c<t.near||c>t.far))return{distance:c,point:Af.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new ie;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},da=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ql=class extends da{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ko=new C,kc=new Su,Vc=new Su,Hc=new Su,Hr=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),l=ko);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),kc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,_,M,m),Vc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,_,M,m),Hc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,_,M,m)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Vc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Hc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(kc.calc(c),Vc.calc(c),Hc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Nv(i,t){let e=1-i;return e*e*t}function Fv(i,t){return 2*(1-i)*i*t}function Ov(i,t){return i*i*t}function Dr(i,t,e,n){return Nv(i,t)+Fv(i,e)+Ov(i,n)}function Bv(i,t){let e=1-i;return e*e*e*t}function zv(i,t){let e=1-i;return 3*e*e*i*t}function kv(i,t){return 3*(1-i)*i*i*t}function Vv(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return Bv(i,t)+zv(i,e)+kv(i,n)+Vv(i,s)}var Yl=class extends oi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends oi{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y),Ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zl=class extends oi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends oi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends oi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends oi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Rf(a,c.x,l.x,u.x,f.x),Rf(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Hv=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Hr,CubicBezierCurve:Yl,CubicBezierCurve3:$l,EllipseCurve:da,LineCurve:Zl,LineCurve3:Kl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:pa,SplineCurve:jl});var ma=class i extends Ge{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,f=new C,h=new xt,d=new C,_=new C,M=new C,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(_)}for(let v=0;v<=e;v++){let b=n+v*u*s,S=Math.sin(b),A=Math.cos(b);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*S,f.y=t[w].y,f.z=t[w].x*A,o.push(f.x,f.y,f.z),h.x=v/e,h.y=w/(t.length-1),a.push(h.x,h.y);let T=c[3*w+0]*S,D=c[3*w+1],k=c[3*w+0]*A;l.push(T,D,k)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let S=b+v*t.length,A=S,w=S+t.length,T=S+t.length+1,D=S+1;r.push(A,w,D),r.push(T,D,w)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ci=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],_=0,M=[],m=n/2,p=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function v(){let S=new C,A=new C,w=0,T=(e-t)/n;for(let D=0;D<=r;D++){let k=[],y=D/r,E=y*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,U=L*c+a,z=Math.sin(U),B=Math.cos(U);A.x=E*z,A.y=-y*n+m,A.z=E*B,f.push(A.x,A.y,A.z),S.set(z,T,B).normalize(),h.push(S.x,S.y,S.z),d.push(L,1-y),k.push(_++)}M.push(k)}for(let D=0;D<s;D++)for(let k=0;k<r;k++){let y=M[k][D],E=M[k+1][D],N=M[k+1][D+1],L=M[k][D+1];t>0&&(u.push(y,E,L),w+=3),e>0&&(u.push(E,N,L),w+=3)}l.addGroup(p,w,0),p+=w}function b(S){let A=_,w=new xt,T=new C,D=0,k=S===!0?t:e,y=S===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*y,0),h.push(0,y,0),d.push(.5,.5),_++;let E=_;for(let N=0;N<=s;N++){let U=N/s*c+a,z=Math.cos(U),B=Math.sin(U);T.x=k*B,T.y=m*y,T.z=k*z,f.push(T.x,T.y,T.z),h.push(0,y,0),w.x=z*.5+.5,w.y=B*.5*y+.5,d.push(w.x,w.y),_++}for(let N=0;N<s;N++){let L=A+N,U=E+N;S===!0?u.push(U,U+1,L):u.push(U+1,U,L),D+=3}l.addGroup(p,D,S===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class i extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tr=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new C,h=new C,d=[],_=[],M=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){let w=A/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+b*a),_.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(w+S,1-b),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=u[p][v+1],S=u[p][v],A=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&d.push(b,S,w),(p!==n-1||c<Math.PI)&&d.push(S,A,w)}this.setIndex(d),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gr=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new C,f=new C,h=new C;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let M=_/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let M=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,v=(s+1)*d+_;o.push(M,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _a=class i extends Ge{constructor(t=new pa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new xt,u=new C,f=[],h=[],d=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function M(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),p()}function m(b){u=t.getPointAt(b/e,u);let S=o.normals[b],A=o.binormals[b];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,D=Math.sin(T),k=-Math.cos(T);c.x=k*S.x+D*A.x,c.y=k*S.y+D*A.y,c.z=k*S.z+D*A.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let S=1;S<=s;S++){let A=(s+1)*(b-1)+(S-1),w=(s+1)*b+(S-1),T=(s+1)*b+S,D=(s+1)*(b-1)+S;_.push(A,w,D),_.push(w,T,D)}}function v(){for(let b=0;b<=e;b++)for(let S=0;S<=s;S++)l.x=b/e,l.y=S/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wr=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$f,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends Wr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Vo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-n;break;case Uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,c=2*n-e;break;case Uh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,p=-h*m+2*h*M-h*_,v=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*_+1,b=(-1-d)*m+(1.5+d)*M+.5*_,S=d*m-d*M;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+v*o[l+A]+b*o[c+A]+S*o[f+A];return r}},tu=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},eu=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Gv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[h+_]||M!==e[d+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Pl;var hs=class extends ai{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ko;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends ai{};nu.prototype.ValueTypeName="color";var iu=class extends ai{};iu.prototype.ValueTypeName="number";var su=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)On.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends ai{InterpolantFactoryMethodLinear(t){return new su(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ai{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ko;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends ai{};ru.prototype.ValueTypeName="vector";var ou=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],_=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null}}},Wv=new ou,au=class{constructor(t){this.manager=t!==void 0?t:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var cu=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Gc=new ie,Cf=new C,Pf=new C,lu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pf),e.updateMatrixWorld(),Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uu=class extends lu{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends cu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eu="\\[\\]\\.:\\/",Xv=new RegExp("["+Eu+"]","g"),wu="[^"+Eu+"]",qv="[^"+Eu.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",wu),$v=/(WCOD+)?/.source.replace("WCOD",qv),Zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Jv=new RegExp("^"+Yv+$v+Zv+Kv+"$"),jv=["material","materials","bones","map"],hu=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Jv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=hu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var If=new ie,ya=class{constructor(t,e,n=0,s=1/0){this.ray=new Ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,n=[]){return fu(t,this,n,e),n.sort(Lf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fu(t[s],this,n,e);return n.sort(Lf),n}};function Lf(i,t){return i.distance-t.distance}function fu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fu(r[o],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(He(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Df=new C,Ho=new C,Cn=class{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Df.subVectors(t,this.start),Ho.subVectors(this.end,this.start);let n=Ho.dot(Ho),r=Ho.dot(Df)/n;return e&&(r=He(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Uf=new C,Go,Wc,va=class extends dn{constructor(t=new C(0,0,1),e=new C(0,0,0),n=1,s=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Go===void 0&&(Go=new Ge,Go.setAttribute("position",new pe([0,0,0,0,1,0],3)),Wc=new Ci(0,.5,1,5,1),Wc.translate(0,-.5,0)),this.position.copy(e),this.line=new Xl(Go,new ua({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new de(Wc,new ri({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Uf.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Uf,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Ma=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yr);var rd={type:"change"},Au={type:"start"},ad={type:"end"},Ta=new Ri,od=new bn,Qv=Math.cos(70*Kf.DEG2RAD),Qe=new C,Pn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tu=1e-6,Aa=class extends Ma{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:ps.ROTATE,TWO:ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new On,this._lastTargetPosition=new C,this._quat=new On().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new C,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new C,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eM.bind(this),this._onPointerDown=tM.bind(this),this._onPointerUp=nM.bind(this),this._onContextMenu=lM.bind(this),this._onMouseWheel=rM.bind(this),this._onKeyDown=oM.bind(this),this._onTouchStart=aM.bind(this),this._onTouchMove=cM.bind(this),this._onMouseDown=iM.bind(this),this._onMouseMove=sM.bind(this),this._interceptControlDown=uM.bind(this),this._interceptControlUp=hM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rd),this.update(),this.state=Me.NONE}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ta.origin.copy(this.object.position),Ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ta.direction))<Qv?this.object.lookAt(this.target):(od.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ta.intersectPlane(od,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tu||this._lastTargetPosition.distanceToSquared(this.target)>Tu?(this.dispatchEvent(rd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function eM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ad),this.state=Me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function iM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case ds.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case ds.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Au)}function sM(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function rM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(Au),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ad))}function oM(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function aM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Au)}function cM(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function lM(i){this.enabled!==!1&&i.preventDefault()}function uM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fM=(()=>{var i="engine.js";return async function(t={}){var e,n=t,s,r,o=new Promise((g,x)=>{s=g,r=x}),a=typeof window=="object",c=typeof importScripts=="function",l=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(l){let{createRequire:g}=await import("module");var u=g("engine.js")}var f=!1;n.setup=function(){if(f)return;f=!0;function g(H,K,ot=gt=>gt){if(K)for(let gt of K)H.push_back(ot(gt));return H}function x(H,K=ot=>ot){let ot=[],gt=H.size();for(let Zt=0;Zt<gt;Zt++)ot.push(K(H.get(Zt)));return ot}function I(H,K=ot=>ot){let ot=[],gt=H.size();for(let Zt=0;Zt<gt;Zt++){let Ue=H.get(Zt),$e=Ue.size(),An=[];for(let ke=0;ke<$e;ke++)An.push(K(Ue.get(ke)));ot.push(An)}return ot}function O(H){return H[0].length<3&&(H=[H]),g(new n.Vector2_vec2,H,K=>g(new n.Vector_vec2,K,ot=>ot instanceof Array?{x:ot[0],y:ot[1]}:ot))}function $(H){for(let K=0;K<H.size();K++)H.get(K).delete();H.delete()}function tt(H){return H[0]instanceof Array?{x:H[0][0],y:H[0][1]}:typeof H[0]=="number"?{x:H[0]||0,y:H[1]||0}:H[0]}function ut(H){return H[0]instanceof Array?{x:H[0][0],y:H[0][1],z:H[0][2]}:typeof H[0]=="number"?{x:H[0]||0,y:H[1]||0,z:H[2]||0}:H[0]}function it(H){return H=="EvenOdd"?0:H=="NonZero"?1:H=="Negative"?3:2}function ft(H){return H=="Round"?1:H=="Miter"?2:0}let mt=n.CrossSection;function St(H,K="Positive"){if(H instanceof mt)return H;{let ot=O(H),gt=new mt(ot,it(K));return $(ot),gt}}n.CrossSection.prototype.translate=function(...H){return this._Translate(tt(H))},n.CrossSection.prototype.scale=function(H){return typeof H=="number"?this._Scale({x:H,y:H}):this._Scale(tt([H]))},n.CrossSection.prototype.mirror=function(H){return this._Mirror(tt([H]))},n.CrossSection.prototype.warp=function(H){let K=Mr(function(gt){let Zt=dt(gt,"double"),Ue=dt(gt+8,"double"),$e=[Zt,Ue];H($e),Gt(gt,$e[0],"double"),Gt(gt+8,$e[1],"double")},"vi"),ot=this._Warp(K);return br(K),ot},n.CrossSection.prototype.decompose=function(){let H=this._Decompose(),K=x(H);return H.delete(),K},n.CrossSection.prototype.bounds=function(){let H=this._Bounds();return{min:["x","y"].map(K=>H.min[K]),max:["x","y"].map(K=>H.max[K])}},n.CrossSection.prototype.offset=function(H,K="Square",ot=2,gt=0){return this._Offset(H,ft(K),ot,gt)},n.CrossSection.prototype.extrude=function(H,K=0,ot=0,gt=[1,1],Zt=!1){gt=tt([gt]);let Ue=n._Extrude(this._ToPolygons(),H,K,ot,gt);return Zt?Ue.translate([0,0,-H/2]):Ue},n.CrossSection.prototype.revolve=function(H=0,K=360){return n._Revolve(this._ToPolygons(),H,K)},n.CrossSection.prototype.add=function(H){return this._add(St(H))},n.CrossSection.prototype.subtract=function(H){return this._subtract(St(H))},n.CrossSection.prototype.intersect=function(H){return this._intersect(St(H))},n.CrossSection.prototype.toPolygons=function(){let H=this._ToPolygons(),K=I(H,ot=>[ot.x,ot.y]);return H.delete(),K},n.Manifold.prototype.smoothOut=function(H=60,K=0){return this._SmoothOut(H,K)},n.Manifold.prototype.warp=function(H){let K=Mr(function(Zt){let Ue=dt(Zt,"double"),$e=dt(Zt+8,"double"),An=dt(Zt+16,"double"),ke=[Ue,$e,An];H(ke),Gt(Zt,ke[0],"double"),Gt(Zt+8,ke[1],"double"),Gt(Zt+16,ke[2],"double")},"vi"),ot=this._Warp(K);br(K);let gt=ot.status();if(gt.value!==0)throw new n.ManifoldError(gt.value);return ot},n.Manifold.prototype.calculateNormals=function(H,K=60){return this._CalculateNormals(H,K)},n.Manifold.prototype.setProperties=function(H,K){let ot=this.numProp(),gt=Mr(function(Ue,$e,An){let ke=[];for(let Ve=0;Ve<H;++Ve)ke[Ve]=dt(Ue+8*Ve,"double");let Es=[];for(let Ve=0;Ve<3;++Ve)Es[Ve]=dt($e+8*Ve,"double");let ws=[];for(let Ve=0;Ve<ot;++Ve)ws[Ve]=dt(An+8*Ve,"double");K(ke,Es,ws);for(let Ve=0;Ve<H;++Ve)Gt(Ue+8*Ve,ke[Ve],"double")},"viii"),Zt=this._SetProperties(H,gt);return br(gt),Zt},n.Manifold.prototype.translate=function(...H){return this._Translate(ut(H))},n.Manifold.prototype.rotate=function(H,K,ot){return Array.isArray(H)?this._Rotate(...H):this._Rotate(H,K||0,ot||0)},n.Manifold.prototype.scale=function(H){return typeof H=="number"?this._Scale({x:H,y:H,z:H}):this._Scale(ut([H]))},n.Manifold.prototype.mirror=function(H){return this._Mirror(ut([H]))},n.Manifold.prototype.trimByPlane=function(H,K=0){return this._TrimByPlane(ut([H]),K)},n.Manifold.prototype.slice=function(H=0){let K=this._Slice(H),ot=new mt(K,it("Positive"));return $(K),ot},n.Manifold.prototype.project=function(){let H=this._Project(),K=new mt(H,it("Positive"));return $(H),K.simplify(this.tolerance)},n.Manifold.prototype.split=function(H){let K=this._Split(H),ot=x(K);return K.delete(),ot},n.Manifold.prototype.splitByPlane=function(H,K=0){let ot=this._SplitByPlane(ut([H]),K),gt=x(ot);return ot.delete(),gt},n.Manifold.prototype.decompose=function(){let H=this._Decompose(),K=x(H);return H.delete(),K},n.Manifold.prototype.boundingBox=function(){let H=this._boundingBox();return{min:["x","y","z"].map(K=>H.min[K]),max:["x","y","z"].map(K=>H.max[K])}};class jt{constructor({numProp:K=3,triVerts:ot=new Uint32Array,vertProperties:gt=new Float32Array,mergeFromVert:Zt,mergeToVert:Ue,runIndex:$e,runOriginalID:An,faceID:ke,halfedgeTangent:Es,runTransform:ws}={}){this.numProp=K,this.triVerts=ot,this.vertProperties=gt,this.mergeFromVert=Zt,this.mergeToVert=Ue,this.runIndex=$e,this.runOriginalID=An,this.faceID=ke,this.halfedgeTangent=Es,this.runTransform=ws}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}merge(){let{changed:K,mesh:ot}=n._Merge(this);return Object.assign(this,{...ot}),K}verts(K){return this.triVerts.subarray(3*K,3*(K+1))}position(K){return this.vertProperties.subarray(this.numProp*K,this.numProp*K+3)}extras(K){return this.vertProperties.subarray(this.numProp*K+3,this.numProp*(K+1))}tangent(K){return this.halfedgeTangent.subarray(4*K,4*(K+1))}transform(K){let ot=new Array(16);for(let gt of[0,1,2,3])for(let Zt of[0,1,2])ot[4*gt+Zt]=this.runTransform[12*K+3*gt+Zt];return ot[15]=1,ot}}n.Mesh=jt,n.Manifold.prototype.getMesh=function(H=-1){return new jt(this._GetMeshJS(H))},n.ManifoldError=function(K,...ot){let gt="Unknown error";switch(K){case n.status.NonFiniteVertex.value:gt="Non-finite vertex";break;case n.status.NotManifold.value:gt="Not manifold";break;case n.status.VertexOutOfBounds.value:gt="Vertex index out of bounds";break;case n.status.PropertiesWrongLength.value:gt="Properties have wrong length";break;case n.status.MissingPositionProperties.value:gt="Less than three properties";break;case n.status.MergeVectorsDifferentLengths.value:gt="Merge vectors have different lengths";break;case n.status.MergeIndexOutOfBounds.value:gt="Merge index out of bounds";break;case n.status.TransformWrongLength.value:gt="Transform vector has wrong length";break;case n.status.RunIndexWrongLength.value:gt="Run index vector has wrong length";break;case n.status.FaceIDWrongLength.value:gt="Face ID vector has wrong length";case n.status.InvalidConstruction.value:gt="Manifold constructed with invalid parameters"}let Zt=Error.apply(this,[gt,...ot]);Zt.name=this.name="ManifoldError",this.message=Zt.message,this.stack=Zt.stack,this.code=K},n.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:n.ManifoldError,writable:!0,configurable:!0}}),n.CrossSection=function(H,K="Positive"){let ot=O(H),gt=new mt(ot,it(K));return $(ot),gt},n.CrossSection.ofPolygons=function(H,K="Positive"){return new n.CrossSection(H,K)},n.CrossSection.square=function(...H){let K;H.length==0?K={x:1,y:1}:typeof H[0]=="number"?K={x:H[0],y:H[0]}:K=tt(H);let ot=H[1]||!1;return n._Square(K,ot)},n.CrossSection.circle=function(H,K=0){return n._Circle(H,K)};function ge(H){return function(...K){K.length==1&&(K=K[0]);let ot=new n.Vector_crossSection;for(let Zt of K)ot.push_back(St(Zt));let gt=n["_crossSection"+H](ot);return ot.delete(),gt}}n.CrossSection.compose=ge("Compose"),n.CrossSection.union=ge("UnionN"),n.CrossSection.difference=ge("DifferenceN"),n.CrossSection.intersection=ge("IntersectionN");function Ye(H,K){g(H,K,ot=>ot instanceof Array?{x:ot[0],y:ot[1]}:ot)}n.CrossSection.hull=function(...H){H.length==1&&(H=H[0]);let K=new n.Vector_vec2;for(let gt of H)if(gt instanceof mt)n._crossSectionCollectVertices(K,gt);else if(gt instanceof Array&&gt.length==2&&typeof gt[0]=="number")K.push_back({x:gt[0],y:gt[1]});else if(gt.x)K.push_back(gt);else{let Ue=gt[0].length==2&&typeof gt[0][0]=="number"||gt[0].x?[gt]:gt;for(let $e of Ue)Ye(K,$e)}let ot=n._crossSectionHullPoints(K);return K.delete(),ot},n.CrossSection.prototype=Object.create(mt.prototype),Object.defineProperty(n.CrossSection,Symbol.hasInstance,{get:()=>H=>H instanceof mt});let Oe=n.Manifold;n.Manifold=function(H){let K=new Oe(H),ot=K.status();if(ot.value!==0)throw new n.ManifoldError(ot.value);return K},n.Manifold.ofMesh=function(H){return new n.Manifold(H)},n.Manifold.tetrahedron=function(){return n._Tetrahedron()},n.Manifold.cube=function(...H){let K;H.length==0?K={x:1,y:1,z:1}:typeof H[0]=="number"?K={x:H[0],y:H[0],z:H[0]}:K=ut(H);let ot=H[1]||!1;return n._Cube(K,ot)},n.Manifold.cylinder=function(H,K,ot=-1,gt=0,Zt=!1){return n._Cylinder(H,K,ot,gt,Zt)},n.Manifold.sphere=function(H,K=0){return n._Sphere(H,K)},n.Manifold.smooth=function(H,K=[]){let ot=new n.Vector_smoothness;g(ot,K);let gt=n._Smooth(H,ot);return ot.delete(),gt},n.Manifold.extrude=function(H,K,ot=0,gt=0,Zt=[1,1],Ue=!1){return(H instanceof mt?H:n.CrossSection(H,"Positive")).extrude(K,ot,gt,Zt,Ue)},n.Manifold.revolve=function(H,K=0,ot=360){return(H instanceof mt?H:n.CrossSection(H,"Positive")).revolve(K,ot)},n.Manifold.reserveIDs=function(H){return n._ReserveIDs(H)},n.Manifold.compose=function(H){let K=new n.Vector_manifold;g(K,H);let ot=n._manifoldCompose(K);return K.delete(),ot};function Jn(H){return function(...K){K.length==1&&(K=K[0]);let ot=new n.Vector_manifold;for(let Zt of K)ot.push_back(Zt);let gt=n["_manifold"+H+"N"](ot);return ot.delete(),gt}}n.Manifold.union=Jn("Union"),n.Manifold.difference=Jn("Difference"),n.Manifold.intersection=Jn("Intersection"),n.Manifold.levelSet=function(H,K,ot,gt=0,Zt=-1){let Ue={min:{x:K.min[0],y:K.min[1],z:K.min[2]},max:{x:K.max[0],y:K.max[1],z:K.max[2]}},$e=Mr(function(ke){let Es=dt(ke,"double"),ws=dt(ke+8,"double"),Ve=dt(ke+16,"double");return H([Es,ws,Ve])},"di"),An=n._LevelSet($e,Ue,ot,gt,Zt);return br($e),An};function jn(H,K){g(H,K,ot=>ot instanceof Array?{x:ot[0],y:ot[1],z:ot[2]}:ot)}n.Manifold.hull=function(...H){H.length==1&&(H=H[0]);let K=new n.Vector_vec3;for(let gt of H)gt instanceof Oe?n._manifoldCollectVertices(K,gt):gt instanceof Array&&gt.length==3&&typeof gt[0]=="number"?K.push_back({x:gt[0],y:gt[1],z:gt[2]}):gt.x?K.push_back(gt):jn(K,gt);let ot=n._manifoldHullPoints(K);return K.delete(),ot},n.Manifold.prototype=Object.create(Oe.prototype),Object.defineProperty(n.Manifold,Symbol.hasInstance,{get:()=>H=>H instanceof Oe}),n.triangulate=function(H,K=-1){let ot=O(H),gt=x(n._Triangulate(ot,K),Zt=>[Zt[0],Zt[1],Zt[2]]);return $(ot),gt}};var h=Object.assign({},n),d=[],_="./this.program",M=(g,x)=>{throw x},m="";function p(g){return n.locateFile?n.locateFile(g,m):m+g}var v,b,S;if(l){var A=u("fs"),w=u("path");m=u("url").fileURLToPath(new URL("./","engine.js")),v=(g,x)=>(g=F(g)?new URL(g):w.normalize(g),A.readFileSync(g,x?void 0:"utf8")),S=g=>{var x=v(g,!0);return x.buffer||(x=new Uint8Array(x)),x},b=(g,x,I,O=!0)=>{g=F(g)?new URL(g):w.normalize(g),A.readFile(g,O?void 0:"utf8",($,tt)=>{$?I($):x(O?tt.buffer:tt)})},!n.thisProgram&&process.argv.length>1&&(_=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),M=(g,x)=>{throw process.exitCode=g,x}}else(a||c)&&(c?m=self.location.href:typeof document<"u"&&document.currentScript&&(m=document.currentScript.src),i&&(m=i),m.startsWith("blob:")?m="":m=m.substr(0,m.replace(/[?#].*/,"").lastIndexOf("/")+1),v=g=>{var x=new XMLHttpRequest;return x.open("GET",g,!1),x.send(null),x.responseText},c&&(S=g=>{var x=new XMLHttpRequest;return x.open("GET",g,!1),x.responseType="arraybuffer",x.send(null),new Uint8Array(x.response)}),b=(g,x,I)=>{if(F(g)){var O=new XMLHttpRequest;O.open("GET",g,!0),O.responseType="arraybuffer",O.onload=()=>{if(O.status==200||O.status==0&&O.response){x(O.response);return}I()},O.onerror=I,O.send(null);return}fetch(g,{credentials:"same-origin"}).then($=>$.ok?$.arrayBuffer():Promise.reject(new Error($.status+" : "+$.url))).then(x,I)});var T=n.print||console.log.bind(console),D=n.printErr||console.error.bind(console);Object.assign(n,h),h=null,n.arguments&&(d=n.arguments),n.thisProgram&&(_=n.thisProgram),n.quit&&(M=n.quit);var k;n.wasmBinary&&(k=n.wasmBinary);var y,E=!1,N,L,U,z,B,X,V,nt,rt;function ht(){var g=y.buffer;n.HEAP8=L=new Int8Array(g),n.HEAP16=z=new Int16Array(g),n.HEAPU8=U=new Uint8Array(g),n.HEAPU16=B=new Uint16Array(g),n.HEAP32=X=new Int32Array(g),n.HEAPU32=V=new Uint32Array(g),n.HEAPF32=nt=new Float32Array(g),n.HEAPF64=rt=new Float64Array(g)}var Dt=[],Bt=[],Z=[],st=!1;function vt(){if(n.preRun)for(typeof n.preRun=="function"&&(n.preRun=[n.preRun]);n.preRun.length;)kt(n.preRun.shift());re(Dt)}function yt(){st=!0,re(Bt)}function Ht(){if(n.postRun)for(typeof n.postRun=="function"&&(n.postRun=[n.postRun]);n.postRun.length;)Jt(n.postRun.shift());re(Z)}function kt(g){Dt.unshift(g)}function Kt(g){Bt.unshift(g)}function Jt(g){Z.unshift(g)}var Wt=0,G=null,ze=null;function ee(g){Wt++,n.monitorRunDependencies?.(Wt)}function se(g){if(Wt--,n.monitorRunDependencies?.(Wt),Wt==0&&(G!==null&&(clearInterval(G),G=null),ze)){var x=ze;ze=null,x()}}function zt(g){n.onAbort?.(g),g="Aborted("+g+")",D(g),E=!0,N=1,g+=". Build with -sASSERTIONS for more info.";var x=new WebAssembly.RuntimeError(g);throw r(x),x}var _e="data:application/octet-stream;base64,",Yt=g=>g.startsWith(_e),F=g=>g.startsWith("file://");function R(){if(n.locateFile){var g="manifold.wasm";return Yt(g)?g:p(g)}return new URL("manifold.wasm","engine.js").href}var J;function ct(g){if(g==J&&k)return new Uint8Array(k);if(S)return S(g);throw"both async and sync fetching of the wasm failed"}function pt(g){return k?Promise.resolve().then(()=>ct(g)):new Promise((x,I)=>{b(g,O=>x(new Uint8Array(O)),O=>{try{x(ct(g))}catch($){I($)}})})}function at(g,x,I){return pt(g).then(O=>WebAssembly.instantiate(O,x)).then(I,O=>{D(`failed to asynchronously prepare wasm: ${O}`),zt(O)})}function Ft(g,x,I,O){return!g&&typeof WebAssembly.instantiateStreaming=="function"&&!Yt(x)&&!F(x)&&!l&&typeof fetch=="function"?fetch(x,{credentials:"same-origin"}).then($=>{var tt=WebAssembly.instantiateStreaming($,I);return tt.then(O,function(ut){return D(`wasm streaming compile failed: ${ut}`),D("falling back to ArrayBuffer instantiation"),at(x,I,O)})}):at(x,I,O)}function Tt(){return{a:Em}}function Ct(){var g=Tt();function x(O,$){return kn=O.exports,kn=Tm(kn),y=kn.J,ht(),Ki=kn.M,Kt(kn.K),se("wasm-instantiate"),kn}ee("wasm-instantiate");function I(O){x(O.instance)}if(n.instantiateWasm)try{return n.instantiateWasm(g,x)}catch(O){D(`Module.instantiateWasm callback failed with error: ${O}`),r(O)}return J||(J=R()),Ft(k,J,g,I).catch(r),{}}var re=g=>{for(;g.length>0;)g.shift()(n)};function dt(g,x="i8"){switch(x.endsWith("*")&&(x="*"),x){case"i1":return L[g>>>0];case"i8":return L[g>>>0];case"i16":return z[g>>>1>>>0];case"i32":return X[g>>>2>>>0];case"i64":zt("to do getValue(i64) use WASM_BIGINT");case"float":return nt[g>>>2>>>0];case"double":return rt[g>>>3>>>0];case"*":return V[g>>>2>>>0];default:zt(`invalid type for getValue: ${x}`)}}var It=n.noExitRuntime||!0;function Gt(g,x,I="i8"){switch(I.endsWith("*")&&(I="*"),I){case"i1":L[g>>>0]=x;break;case"i8":L[g>>>0]=x;break;case"i16":z[g>>>1>>>0]=x;break;case"i32":X[g>>>2>>>0]=x;break;case"i64":zt("to do setValue(i64) use WASM_BIGINT");case"float":nt[g>>>2>>>0]=x;break;case"double":rt[g>>>3>>>0]=x;break;case"*":V[g>>>2>>>0]=x;break;default:zt(`invalid type for setValue: ${I}`)}}class $t{constructor(x){this.excPtr=x,this.ptr=x-24}set_type(x){V[this.ptr+4>>>2>>>0]=x}get_type(){return V[this.ptr+4>>>2>>>0]}set_destructor(x){V[this.ptr+8>>>2>>>0]=x}get_destructor(){return V[this.ptr+8>>>2>>>0]}set_caught(x){x=x?1:0,L[this.ptr+12>>>0]=x}get_caught(){return L[this.ptr+12>>>0]!=0}set_rethrown(x){x=x?1:0,L[this.ptr+13>>>0]=x}get_rethrown(){return L[this.ptr+13>>>0]!=0}init(x,I){this.set_adjusted_ptr(0),this.set_type(x),this.set_destructor(I)}set_adjusted_ptr(x){V[this.ptr+16>>>2>>>0]=x}get_adjusted_ptr(){return V[this.ptr+16>>>2>>>0]}get_exception_ptr(){var x=wh(this.get_type());if(x)return V[this.excPtr>>>2>>>0];var I=this.get_adjusted_ptr();return I!==0?I:this.excPtr}}var Pt=0,oe=0;function Qt(g,x,I){g>>>=0,x>>>=0,I>>>=0;var O=new $t(g);throw O.init(x,I),Pt=g,oe++,Pt}var ye=()=>{zt("")},W={},Rt=g=>{for(;g.length;){var x=g.pop(),I=g.pop();I(x)}};function et(g){return this.fromWireType(V[g>>>2>>>0])}var lt={},bt={},At={},ae,Re=g=>{throw new ae(g)},Fe=(g,x,I)=>{g.forEach(function(it){At[it]=x});function O(it){var ft=I(it);ft.length!==g.length&&Re("Mismatched type converter count");for(var mt=0;mt<g.length;++mt)Dn(g[mt],ft[mt])}var $=new Array(x.length),tt=[],ut=0;x.forEach((it,ft)=>{bt.hasOwnProperty(it)?$[ft]=bt[it]:(tt.push(it),lt.hasOwnProperty(it)||(lt[it]=[]),lt[it].push(()=>{$[ft]=bt[it],++ut,ut===tt.length&&O($)}))}),tt.length===0&&O($)},fe=function(g){g>>>=0;var x=W[g];delete W[g];var I=x.rawConstructor,O=x.rawDestructor,$=x.fields,tt=$.map(ut=>ut.getterReturnType).concat($.map(ut=>ut.setterArgumentType));Fe([g],tt,ut=>{var it={};return $.forEach((ft,mt)=>{var St=ft.fieldName,jt=ut[mt],ge=ft.getter,Ye=ft.getterContext,Oe=ut[mt+$.length],Jn=ft.setter,jn=ft.setterContext;it[St]={read:H=>jt.fromWireType(ge(Ye,H)),write:(H,K)=>{var ot=[];Jn(jn,H,Oe.toWireType(ot,K)),Rt(ot)}}}),[{name:x.name,fromWireType:ft=>{var mt={};for(var St in it)mt[St]=it[St].read(ft);return O(ft),mt},toWireType:(ft,mt)=>{for(var St in it)if(!(St in mt))throw new TypeError(`Missing field: "${St}"`);var jt=I();for(St in it)it[St].write(jt,mt[St]);return ft!==null&&ft.push(O,jt),jt},argPackAdvance:gn,readValueFromPointer:et,destructorFunction:O}]})};function cn(g,x,I,O,$){g>>>=0,x>>>=0,I>>>=0}var Zn=()=>{for(var g=new Array(256),x=0;x<256;++x)g[x]=String.fromCharCode(x);mr=g},mr,Xe=g=>{for(var x="",I=g;U[I>>>0];)x+=mr[U[I++>>>0]];return x},wn,ce=g=>{throw new wn(g)};function co(g,x,I={}){var O=x.name;if(g||ce(`type "${O}" must have a positive integer typeid pointer`),bt.hasOwnProperty(g)){if(I.ignoreDuplicateRegistrations)return;ce(`Cannot register type '${O}' twice`)}if(bt[g]=x,delete At[g],lt.hasOwnProperty(g)){var $=lt[g];delete lt[g],$.forEach(tt=>tt())}}function Dn(g,x,I={}){if(!("argPackAdvance"in x))throw new TypeError("registerType registeredInstance requires argPackAdvance");return co(g,x,I)}var gn=8;function lo(g,x,I,O){g>>>=0,x>>>=0,x=Xe(x),Dn(g,{name:x,fromWireType:function($){return!!$},toWireType:function($,tt){return tt?I:O},argPackAdvance:gn,readValueFromPointer:function($){return this.fromWireType(U[$>>>0])},destructorFunction:null})}var vs=g=>({count:g.count,deleteScheduled:g.deleteScheduled,preservePointerOnDelete:g.preservePointerOnDelete,ptr:g.ptr,ptrType:g.ptrType,smartPtr:g.smartPtr,smartPtrType:g.smartPtrType}),Ms=g=>{function x(I){return I.$$.ptrType.registeredClass.name}ce(x(g)+" instance already deleted")},bs=!1,uo=g=>{},tc=g=>{g.smartPtr?g.smartPtrType.rawDestructor(g.smartPtr):g.ptrType.registeredClass.rawDestructor(g.ptr)},ho=g=>{g.count.value-=1;var x=g.count.value===0;x&&tc(g)},P=(g,x,I)=>{if(x===I)return g;if(I.baseClass===void 0)return null;var O=P(g,x,I.baseClass);return O===null?null:I.downcast(O)},q={},j=()=>Object.keys(Vt).length,Q=()=>{var g=[];for(var x in Vt)Vt.hasOwnProperty(x)&&g.push(Vt[x]);return g},Y=[],_t=()=>{for(;Y.length;){var g=Y.pop();g.$$.deleteScheduled=!1,g.delete()}},Et,Lt=g=>{Et=g,Y.length&&Et&&Et(_t)},Nt=()=>{n.getInheritedInstanceCount=j,n.getLiveInheritedInstances=Q,n.flushPendingDeletes=_t,n.setDelayFunction=Lt},Vt={},qt=(g,x)=>{for(x===void 0&&ce("ptr should not be undefined");g.baseClass;)x=g.upcast(x),g=g.baseClass;return x},Ot=(g,x)=>(x=qt(g,x),Vt[x]),ue=(g,x)=>{(!x.ptrType||!x.ptr)&&Re("makeClassHandle requires ptr and ptrType");var I=!!x.smartPtrType,O=!!x.smartPtr;return I!==O&&Re("Both smartPtrType and smartPtr must be specified"),x.count={value:1},ve(Object.create(g,{$$:{value:x,writable:!0}}))};function be(g){var x=this.getPointee(g);if(!x)return this.destructor(g),null;var I=Ot(this.registeredClass,x);if(I!==void 0){if(I.$$.count.value===0)return I.$$.ptr=x,I.$$.smartPtr=g,I.clone();var O=I.clone();return this.destructor(g),O}function $(){return this.isSmartPointer?ue(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:x,smartPtrType:this,smartPtr:g}):ue(this.registeredClass.instancePrototype,{ptrType:this,ptr:g})}var tt=this.registeredClass.getActualType(x),ut=q[tt];if(!ut)return $.call(this);var it;this.isConst?it=ut.constPointerType:it=ut.pointerType;var ft=P(x,this.registeredClass,it.registeredClass);return ft===null?$.call(this):this.isSmartPointer?ue(it.registeredClass.instancePrototype,{ptrType:it,ptr:ft,smartPtrType:this,smartPtr:g}):ue(it.registeredClass.instancePrototype,{ptrType:it,ptr:ft})}var ve=g=>typeof FinalizationRegistry>"u"?(ve=x=>x,g):(bs=new FinalizationRegistry(x=>{ho(x.$$)}),ve=x=>{var I=x.$$,O=!!I.smartPtr;if(O){var $={$$:I};bs.register(x,$,x)}return x},uo=x=>bs.unregister(x),ve(g)),_n=()=>{Object.assign(le.prototype,{isAliasOf(g){if(!(this instanceof le)||!(g instanceof le))return!1;var x=this.$$.ptrType.registeredClass,I=this.$$.ptr;g.$$=g.$$;for(var O=g.$$.ptrType.registeredClass,$=g.$$.ptr;x.baseClass;)I=x.upcast(I),x=x.baseClass;for(;O.baseClass;)$=O.upcast($),O=O.baseClass;return x===O&&I===$},clone(){if(this.$$.ptr||Ms(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var g=ve(Object.create(Object.getPrototypeOf(this),{$$:{value:vs(this.$$)}}));return g.$$.count.value+=1,g.$$.deleteScheduled=!1,g},delete(){this.$$.ptr||Ms(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ce("Object already scheduled for deletion"),uo(this),ho(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ms(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ce("Object already scheduled for deletion"),Y.push(this),Y.length===1&&Et&&Et(_t),this.$$.deleteScheduled=!0,this}})};function le(){}var Ut=(g,x)=>Object.defineProperty(x,"name",{value:g}),qe=(g,x,I)=>{if(g[x].overloadTable===void 0){var O=g[x];g[x]=function(...$){return g[x].overloadTable.hasOwnProperty($.length)||ce(`Function '${I}' called with an invalid number of arguments (${$.length}) - expects one of (${g[x].overloadTable})!`),g[x].overloadTable[$.length].apply(this,$)},g[x].overloadTable=[],g[x].overloadTable[O.argCount]=O}},he=(g,x,I)=>{n.hasOwnProperty(g)?((I===void 0||n[g].overloadTable!==void 0&&n[g].overloadTable[I]!==void 0)&&ce(`Cannot register public name '${g}' twice`),qe(n,g,g),n.hasOwnProperty(I)&&ce(`Cannot register multiple overloads of a function with the same number of arguments (${I})!`),n[g].overloadTable[I]=x):(n[g]=x,I!==void 0&&(n[g].numArguments=I))},Un=48,Ii=57,xn=g=>{if(g===void 0)return"_unknown";g=g.replace(/[^a-zA-Z0-9_]/g,"$");var x=g.charCodeAt(0);return x>=Un&&x<=Ii?`_${g}`:g};function gr(g,x,I,O,$,tt,ut,it){this.name=g,this.constructor=x,this.instancePrototype=I,this.rawDestructor=O,this.baseClass=$,this.getActualType=tt,this.upcast=ut,this.downcast=it,this.pureVirtualFunctions=[]}var Ce=(g,x,I)=>{for(;x!==I;)x.upcast||ce(`Expected null or instance of ${I.name}, got an instance of ${x.name}`),g=x.upcast(g),x=x.baseClass;return g};function li(g,x){if(x===null)return this.isReference&&ce(`null is not a valid ${this.name}`),0;x.$$||ce(`Cannot pass "${rc(x)}" as a ${this.name}`),x.$$.ptr||ce(`Cannot pass deleted object as a pointer of type ${this.name}`);var I=x.$$.ptrType.registeredClass,O=Ce(x.$$.ptr,I,this.registeredClass);return O}function _r(g,x){var I;if(x===null)return this.isReference&&ce(`null is not a valid ${this.name}`),this.isSmartPointer?(I=this.rawConstructor(),g!==null&&g.push(this.rawDestructor,I),I):0;(!x||!x.$$)&&ce(`Cannot pass "${rc(x)}" as a ${this.name}`),x.$$.ptr||ce(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&x.$$.ptrType.isConst&&ce(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);var O=x.$$.ptrType.registeredClass;if(I=Ce(x.$$.ptr,O,this.registeredClass),this.isSmartPointer)switch(x.$$.smartPtr===void 0&&ce("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:x.$$.smartPtrType===this?I=x.$$.smartPtr:ce(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:I=x.$$.smartPtr;break;case 2:if(x.$$.smartPtrType===this)I=x.$$.smartPtr;else{var $=x.clone();I=this.rawShare(I,tn.toHandle(()=>$.delete())),g!==null&&g.push(this.rawDestructor,I)}break;default:ce("Unsupporting sharing policy")}return I}function Tn(g,x){if(x===null)return this.isReference&&ce(`null is not a valid ${this.name}`),0;x.$$||ce(`Cannot pass "${rc(x)}" as a ${this.name}`),x.$$.ptr||ce(`Cannot pass deleted object as a pointer of type ${this.name}`),x.$$.ptrType.isConst&&ce(`Cannot convert argument of type ${x.$$.ptrType.name} to parameter type ${this.name}`);var I=x.$$.ptrType.registeredClass,O=Ce(x.$$.ptr,I,this.registeredClass);return O}var xr=()=>{Object.assign(Ss.prototype,{getPointee(g){return this.rawGetPointee&&(g=this.rawGetPointee(g)),g},destructor(g){this.rawDestructor?.(g)},argPackAdvance:gn,readValueFromPointer:et,fromWireType:be})};function Ss(g,x,I,O,$,tt,ut,it,ft,mt,St){this.name=g,this.registeredClass=x,this.isReference=I,this.isConst=O,this.isSmartPointer=$,this.pointeeType=tt,this.sharingPolicy=ut,this.rawGetPointee=it,this.rawConstructor=ft,this.rawShare=mt,this.rawDestructor=St,!$&&x.baseClass===void 0?O?(this.toWireType=li,this.destructorFunction=null):(this.toWireType=Tn,this.destructorFunction=null):this.toWireType=_r}var yr=(g,x,I)=>{n.hasOwnProperty(g)||Re("Replacing nonexistent public symbol"),n[g].overloadTable!==void 0&&I!==void 0?n[g].overloadTable[I]=x:(n[g]=x,n[g].argCount=I)},xp=(g,x,I)=>{g=g.replace(/p/g,"i");var O=n["dynCall_"+g];return O(x,...I)},vr=[],Ki,fo=g=>{var x=vr[g];return x||(g>=vr.length&&(vr.length=g+1),vr[g]=x=Ki.get(g)),x},yp=(g,x,I=[])=>{if(g.includes("j"))return xp(g,x,I);var O=fo(x)(...I);return g[0]=="p"?O>>>0:O},fh=(g,x)=>(...I)=>yp(g,x,I),Kn=(g,x)=>{g=Xe(g);function I(){return g.includes("j")||g.includes("p")?fh(g,x):fo(x)}var O=I();return typeof O!="function"&&ce(`unknown function pointer with signature ${g}: ${x}`),O},vp=(g,x)=>{var I=Ut(x,function(O){this.name=x,this.message=O;var $=new Error(O).stack;$!==void 0&&(this.stack=this.toString()+`
`+$.replace(/^Error(:[^\n]*)?\n/,""))});return I.prototype=Object.create(g.prototype),I.prototype.constructor=I,I.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},I},dh,ph=g=>{var x=Eh(g),I=Xe(x);return gi(x),I},po=(g,x)=>{var I=[],O={};function $(tt){if(!O[tt]&&!bt[tt]){if(At[tt]){At[tt].forEach($);return}I.push(tt),O[tt]=!0}}throw x.forEach($),new dh(`${g}: `+I.map(ph).join([", "]))};function Mp(g,x,I,O,$,tt,ut,it,ft,mt,St,jt,ge){g>>>=0,x>>>=0,I>>>=0,O>>>=0,$>>>=0,tt>>>=0,ut>>>=0,it>>>=0,ft>>>=0,mt>>>=0,St>>>=0,jt>>>=0,ge>>>=0,St=Xe(St),tt=Kn($,tt),it&&(it=Kn(ut,it)),mt&&(mt=Kn(ft,mt)),ge=Kn(jt,ge);var Ye=xn(St);he(Ye,function(){po(`Cannot construct ${St} due to unbound types`,[O])}),Fe([g,x,I],O?[O]:[],Oe=>{var $e;Oe=Oe[0];var Jn,jn;O?(Jn=Oe.registeredClass,jn=Jn.instancePrototype):jn=le.prototype;var H=Ut(St,function(...An){if(Object.getPrototypeOf(this)!==K)throw new wn("Use 'new' to construct "+St);if(ot.constructor_body===void 0)throw new wn(St+" has no accessible constructor");var ke=ot.constructor_body[An.length];if(ke===void 0)throw new wn(`Tried to invoke ctor of ${St} with invalid number of parameters (${An.length}) - expected (${Object.keys(ot.constructor_body).toString()}) parameters instead!`);return ke.apply(this,An)}),K=Object.create(jn,{constructor:{value:H}});H.prototype=K;var ot=new gr(St,H,K,ge,Jn,tt,it,mt);ot.baseClass&&(($e=ot.baseClass).__derivedClasses??($e.__derivedClasses=[]),ot.baseClass.__derivedClasses.push(ot));var gt=new Ss(St,ot,!0,!1,!1),Zt=new Ss(St+"*",ot,!1,!1,!1),Ue=new Ss(St+" const*",ot,!1,!0,!1);return q[g]={pointerType:Zt,constPointerType:Ue},yr(Ye,H),[gt,Zt,Ue]})}var ec=(g,x)=>{for(var I=[],O=0;O<g;O++)I.push(V[x+O*4>>>2>>>0]);return I};function mh(g){for(var x=1;x<g.length;++x)if(g[x]!==null&&g[x].destructorFunction===void 0)return!0;return!1}function gh(g,x){if(!(g instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof g} which is not a function`);var I=Ut(g.name||"unknownFunctionName",function(){});I.prototype=g.prototype;var O=new I,$=g.apply(O,x);return $ instanceof Object?$:O}function bp(g,x,I,O){for(var $=mh(g),tt=g.length,ut="",it="",ft=0;ft<tt-2;++ft)ut+=(ft!==0?", ":"")+"arg"+ft,it+=(ft!==0?", ":"")+"arg"+ft+"Wired";var mt=`
        return function (${ut}) {
        if (arguments.length !== ${tt-2}) {
          throwBindingError('function ' + humanName + ' called with ' + arguments.length + ' arguments, expected ${tt-2}');
        }`;$&&(mt+=`var destructors = [];
`);var St=$?"destructors":"null",jt=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];x&&(mt+="var thisWired = classParam['toWireType']("+St+`, this);
`);for(var ft=0;ft<tt-2;++ft)mt+="var arg"+ft+"Wired = argType"+ft+"['toWireType']("+St+", arg"+ft+`);
`,jt.push("argType"+ft);if(x&&(it="thisWired"+(it.length>0?", ":"")+it),mt+=(I||O?"var rv = ":"")+"invoker(fn"+(it.length>0?", ":"")+it+`);
`,$)mt+=`runDestructors(destructors);
`;else for(var ft=x?1:2;ft<g.length;++ft){var ge=ft===1?"thisWired":"arg"+(ft-2)+"Wired";g[ft].destructorFunction!==null&&(mt+=`${ge}_dtor(${ge});
`,jt.push(`${ge}_dtor`))}return I&&(mt+=`var ret = retType['fromWireType'](rv);
return ret;
`),mt+=`}
`,[jt,mt]}function nc(g,x,I,O,$,tt){var ut=x.length;ut<2&&ce("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var it=x[1]!==null&&I!==null,ft=mh(x),mt=x[0].name!=="void",St=[g,ce,O,$,Rt,x[0],x[1]],jt=0;jt<ut-2;++jt)St.push(x[jt+2]);if(!ft)for(var jt=it?1:2;jt<x.length;++jt)x[jt].destructorFunction!==null&&St.push(x[jt].destructorFunction);let[ge,Ye]=bp(x,it,mt,tt);ge.push(Ye);var Oe=gh(Function,ge)(...St);return Ut(g,Oe)}var Sp=function(g,x,I,O,$,tt){g>>>=0,I>>>=0,O>>>=0,$>>>=0,tt>>>=0;var ut=ec(x,I);$=Kn(O,$),Fe([],[g],it=>{it=it[0];var ft=`constructor ${it.name}`;if(it.registeredClass.constructor_body===void 0&&(it.registeredClass.constructor_body=[]),it.registeredClass.constructor_body[x-1]!==void 0)throw new wn(`Cannot register multiple constructors with identical number of parameters (${x-1}) for class '${it.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return it.registeredClass.constructor_body[x-1]=()=>{po(`Cannot construct ${it.name} due to unbound types`,ut)},Fe([],ut,mt=>(mt.splice(1,0,null),it.registeredClass.constructor_body[x-1]=nc(ft,mt,null,$,tt),[])),[]})},_h=g=>{g=g.trim();let x=g.indexOf("(");return x!==-1?g.substr(0,x):g},Ep=function(g,x,I,O,$,tt,ut,it,ft){g>>>=0,x>>>=0,O>>>=0,$>>>=0,tt>>>=0,ut>>>=0;var mt=ec(I,O);x=Xe(x),x=_h(x),tt=Kn($,tt),Fe([],[g],St=>{St=St[0];var jt=`${St.name}.${x}`;x.startsWith("@@")&&(x=Symbol[x.substring(2)]),it&&St.registeredClass.pureVirtualFunctions.push(x);function ge(){po(`Cannot call ${jt} due to unbound types`,mt)}var Ye=St.registeredClass.instancePrototype,Oe=Ye[x];return Oe===void 0||Oe.overloadTable===void 0&&Oe.className!==St.name&&Oe.argCount===I-2?(ge.argCount=I-2,ge.className=St.name,Ye[x]=ge):(qe(Ye,x,jt),Ye[x].overloadTable[I-2]=ge),Fe([],mt,Jn=>{var jn=nc(jt,Jn,St,tt,ut,ft);return Ye[x].overloadTable===void 0?(jn.argCount=I-2,Ye[x]=jn):Ye[x].overloadTable[I-2]=jn,[]}),[]})},ic=[],mi=[];function sc(g){g>>>=0,g>9&&--mi[g+1]===0&&(mi[g]=void 0,ic.push(g))}var wp=()=>mi.length/2-5-ic.length,Tp=()=>{mi.push(0,1,void 0,1,null,1,!0,1,!1,1),n.count_emval_handles=wp},tn={toValue:g=>(g||ce("Cannot use deleted val. handle = "+g),mi[g]),toHandle:g=>{switch(g){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let x=ic.pop()||mi.length;return mi[x]=g,mi[x+1]=1,x}}}},Ap={name:"emscripten::val",fromWireType:g=>{var x=tn.toValue(g);return sc(g),x},toWireType:(g,x)=>tn.toHandle(x),argPackAdvance:gn,readValueFromPointer:et,destructorFunction:null};function xh(g){return g>>>=0,Dn(g,Ap)}var Rp=(g,x,I)=>{switch(x){case 1:return I?function(O){return this.fromWireType(L[O>>>0])}:function(O){return this.fromWireType(U[O>>>0])};case 2:return I?function(O){return this.fromWireType(z[O>>>1>>>0])}:function(O){return this.fromWireType(B[O>>>1>>>0])};case 4:return I?function(O){return this.fromWireType(X[O>>>2>>>0])}:function(O){return this.fromWireType(V[O>>>2>>>0])};default:throw new TypeError(`invalid integer width (${x}): ${g}`)}};function Cp(g,x,I,O){g>>>=0,x>>>=0,I>>>=0,x=Xe(x);function $(){}$.values={},Dn(g,{name:x,constructor:$,fromWireType:function(tt){return this.constructor.values[tt]},toWireType:(tt,ut)=>ut.value,argPackAdvance:gn,readValueFromPointer:Rp(x,I,O),destructorFunction:null}),he(x,$)}var mo=(g,x)=>{var I=bt[g];return I===void 0&&ce(`${x} has unknown type ${ph(g)}`),I};function Pp(g,x,I){g>>>=0,x>>>=0;var O=mo(g,"enum");x=Xe(x);var $=O.constructor,tt=Object.create(O.constructor.prototype,{value:{value:I},constructor:{value:Ut(`${O.name}_${x}`,function(){})}});$.values[I]=tt,$[x]=tt}var rc=g=>{if(g===null)return"null";var x=typeof g;return x==="object"||x==="array"||x==="function"?g.toString():""+g},Ip=(g,x)=>{switch(x){case 4:return function(I){return this.fromWireType(nt[I>>>2>>>0])};case 8:return function(I){return this.fromWireType(rt[I>>>3>>>0])};default:throw new TypeError(`invalid float width (${x}): ${g}`)}},Lp=function(g,x,I){g>>>=0,x>>>=0,I>>>=0,x=Xe(x),Dn(g,{name:x,fromWireType:O=>O,toWireType:(O,$)=>$,argPackAdvance:gn,readValueFromPointer:Ip(x,I),destructorFunction:null})};function Dp(g,x,I,O,$,tt,ut){g>>>=0,I>>>=0,O>>>=0,$>>>=0,tt>>>=0;var it=ec(x,I);g=Xe(g),g=_h(g),$=Kn(O,$),he(g,function(){po(`Cannot call ${g} due to unbound types`,it)},x-1),Fe([],it,ft=>{var mt=[ft[0],null].concat(ft.slice(1));return yr(g,nc(g,mt,null,$,tt,ut),x-1),[]})}var Up=(g,x,I)=>{switch(x){case 1:return I?O=>L[O>>>0]:O=>U[O>>>0];case 2:return I?O=>z[O>>>1>>>0]:O=>B[O>>>1>>>0];case 4:return I?O=>X[O>>>2>>>0]:O=>V[O>>>2>>>0];default:throw new TypeError(`invalid integer width (${x}): ${g}`)}};function Np(g,x,I,O,$){g>>>=0,x>>>=0,I>>>=0,x=Xe(x),$===-1&&($=4294967295);var tt=St=>St;if(O===0){var ut=32-8*I;tt=St=>St<<ut>>>ut}var it=x.includes("unsigned"),ft=(St,jt)=>{},mt;it?mt=function(St,jt){return ft(jt,this.name),jt>>>0}:mt=function(St,jt){return ft(jt,this.name),jt},Dn(g,{name:x,fromWireType:tt,toWireType:mt,argPackAdvance:gn,readValueFromPointer:Up(x,I,O!==0),destructorFunction:null})}function Fp(g,x,I){g>>>=0,I>>>=0;var O=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],$=O[x];function tt(ut){var it=V[ut>>>2>>>0],ft=V[ut+4>>>2>>>0];return new $(L.buffer,ft,it)}I=Xe(I),Dn(g,{name:I,fromWireType:tt,argPackAdvance:gn,readValueFromPointer:tt},{ignoreDuplicateRegistrations:!0})}function Op(g,x){g>>>=0,x>>>=0,xh(g)}var Bp=(g,x,I,O)=>{if(I>>>=0,!(O>0))return 0;for(var $=I,tt=I+O-1,ut=0;ut<g.length;++ut){var it=g.charCodeAt(ut);if(it>=55296&&it<=57343){var ft=g.charCodeAt(++ut);it=65536+((it&1023)<<10)|ft&1023}if(it<=127){if(I>=tt)break;x[I++>>>0]=it}else if(it<=2047){if(I+1>=tt)break;x[I++>>>0]=192|it>>6,x[I++>>>0]=128|it&63}else if(it<=65535){if(I+2>=tt)break;x[I++>>>0]=224|it>>12,x[I++>>>0]=128|it>>6&63,x[I++>>>0]=128|it&63}else{if(I+3>=tt)break;x[I++>>>0]=240|it>>18,x[I++>>>0]=128|it>>12&63,x[I++>>>0]=128|it>>6&63,x[I++>>>0]=128|it&63}}return x[I>>>0]=0,I-$},zp=(g,x,I)=>Bp(g,U,x,I),kp=g=>{for(var x=0,I=0;I<g.length;++I){var O=g.charCodeAt(I);O<=127?x++:O<=2047?x+=2:O>=55296&&O<=57343?(x+=4,++I):x+=3}return x},yh=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,Vp=(g,x,I)=>{x>>>=0;for(var O=x+I,$=x;g[$]&&!($>=O);)++$;if($-x>16&&g.buffer&&yh)return yh.decode(g.subarray(x,$));for(var tt="";x<$;){var ut=g[x++];if(!(ut&128)){tt+=String.fromCharCode(ut);continue}var it=g[x++]&63;if((ut&224)==192){tt+=String.fromCharCode((ut&31)<<6|it);continue}var ft=g[x++]&63;if((ut&240)==224?ut=(ut&15)<<12|it<<6|ft:ut=(ut&7)<<18|it<<12|ft<<6|g[x++]&63,ut<65536)tt+=String.fromCharCode(ut);else{var mt=ut-65536;tt+=String.fromCharCode(55296|mt>>10,56320|mt&1023)}}return tt},Hp=(g,x)=>(g>>>=0,g?Vp(U,g,x):"");function Gp(g,x){g>>>=0,x>>>=0,x=Xe(x);var I=x==="std::string";Dn(g,{name:x,fromWireType(O){var $=V[O>>>2>>>0],tt=O+4,ut;if(I)for(var it=tt,ft=0;ft<=$;++ft){var mt=tt+ft;if(ft==$||U[mt>>>0]==0){var St=mt-it,jt=Hp(it,St);ut===void 0?ut=jt:(ut+="\0",ut+=jt),it=mt+1}}else{for(var ge=new Array($),ft=0;ft<$;++ft)ge[ft]=String.fromCharCode(U[tt+ft>>>0]);ut=ge.join("")}return gi(O),ut},toWireType(O,$){$ instanceof ArrayBuffer&&($=new Uint8Array($));var tt,ut=typeof $=="string";ut||$ instanceof Uint8Array||$ instanceof Uint8ClampedArray||$ instanceof Int8Array||ce("Cannot pass non-string to std::string"),I&&ut?tt=kp($):tt=$.length;var it=lc(4+tt+1),ft=it+4;if(V[it>>>2>>>0]=tt,I&&ut)zp($,ft,tt+1);else if(ut)for(var mt=0;mt<tt;++mt){var St=$.charCodeAt(mt);St>255&&(gi(ft),ce("String has UTF-16 code units that do not fit in 8 bits")),U[ft+mt>>>0]=St}else for(var mt=0;mt<tt;++mt)U[ft+mt>>>0]=$[mt];return O!==null&&O.push(gi,it),it},argPackAdvance:gn,readValueFromPointer:et,destructorFunction(O){gi(O)}})}var vh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Wp=(g,x)=>{for(var I=g,O=I>>1,$=O+x/2;!(O>=$)&&B[O>>>0];)++O;if(I=O<<1,I-g>32&&vh)return vh.decode(U.subarray(g>>>0,I>>>0));for(var tt="",ut=0;!(ut>=x/2);++ut){var it=z[g+ut*2>>>1>>>0];if(it==0)break;tt+=String.fromCharCode(it)}return tt},Xp=(g,x,I)=>{if(I??(I=2147483647),I<2)return 0;I-=2;for(var O=x,$=I<g.length*2?I/2:g.length,tt=0;tt<$;++tt){var ut=g.charCodeAt(tt);z[x>>>1>>>0]=ut,x+=2}return z[x>>>1>>>0]=0,x-O},qp=g=>g.length*2,Yp=(g,x)=>{for(var I=0,O="";!(I>=x/4);){var $=X[g+I*4>>>2>>>0];if($==0)break;if(++I,$>=65536){var tt=$-65536;O+=String.fromCharCode(55296|tt>>10,56320|tt&1023)}else O+=String.fromCharCode($)}return O},$p=(g,x,I)=>{if(x>>>=0,I??(I=2147483647),I<4)return 0;for(var O=x,$=O+I-4,tt=0;tt<g.length;++tt){var ut=g.charCodeAt(tt);if(ut>=55296&&ut<=57343){var it=g.charCodeAt(++tt);ut=65536+((ut&1023)<<10)|it&1023}if(X[x>>>2>>>0]=ut,x+=4,x+4>$)break}return X[x>>>2>>>0]=0,x-O},Zp=g=>{for(var x=0,I=0;I<g.length;++I){var O=g.charCodeAt(I);O>=55296&&O<=57343&&++I,x+=4}return x},Kp=function(g,x,I){g>>>=0,x>>>=0,I>>>=0,I=Xe(I);var O,$,tt,ut;x===2?(O=Wp,$=Xp,ut=qp,tt=it=>B[it>>>1>>>0]):x===4&&(O=Yp,$=$p,ut=Zp,tt=it=>V[it>>>2>>>0]),Dn(g,{name:I,fromWireType:it=>{for(var ft=V[it>>>2>>>0],mt,St=it+4,jt=0;jt<=ft;++jt){var ge=it+4+jt*x;if(jt==ft||tt(ge)==0){var Ye=ge-St,Oe=O(St,Ye);mt===void 0?mt=Oe:(mt+="\0",mt+=Oe),St=ge+x}}return gi(it),mt},toWireType:(it,ft)=>{typeof ft!="string"&&ce(`Cannot pass non-string to C++ string type ${I}`);var mt=ut(ft),St=lc(4+mt+x);return V[St>>>2>>>0]=mt/x,$(ft,St+4,mt+x),it!==null&&it.push(gi,St),St},argPackAdvance:gn,readValueFromPointer:et,destructorFunction(it){gi(it)}})};function Jp(g,x,I,O,$,tt){g>>>=0,x>>>=0,I>>>=0,O>>>=0,$>>>=0,tt>>>=0,W[g]={name:Xe(x),rawConstructor:Kn(I,O),rawDestructor:Kn($,tt),fields:[]}}function jp(g,x,I,O,$,tt,ut,it,ft,mt){g>>>=0,x>>>=0,I>>>=0,O>>>=0,$>>>=0,tt>>>=0,ut>>>=0,it>>>=0,ft>>>=0,mt>>>=0,W[g].fields.push({fieldName:Xe(x),getterReturnType:I,getter:Kn(O,$),getterContext:tt,setterArgumentType:ut,setter:Kn(it,ft),setterContext:mt})}var Qp=function(g,x){g>>>=0,x>>>=0,x=Xe(x),Dn(g,{isVoid:!0,name:x,argPackAdvance:0,fromWireType:()=>{},toWireType:(I,O)=>{}})};function tm(g,x,I){return g>>>=0,x>>>=0,I>>>=0,U.copyWithin(g>>>0,x>>>0,x+I>>>0)}var Mh=(g,x,I)=>{var O=[],$=g.toWireType(O,I);return O.length&&(V[x>>>2>>>0]=tn.toHandle(O)),$};function em(g,x,I){return g>>>=0,x>>>=0,I>>>=0,g=tn.toValue(g),x=mo(x,"emval::as"),Mh(x,I,g)}var nm={},bh=g=>{var x=nm[g];return x===void 0?Xe(g):x},oc=[];function im(g,x,I,O,$){return g>>>=0,x>>>=0,I>>>=0,O>>>=0,$>>>=0,g=oc[g],x=tn.toValue(x),I=bh(I),g(x,x[I],O,$)}function sm(g,x){return g>>>=0,x>>>=0,g=tn.toValue(g),x=tn.toValue(x),g==x}var rm=g=>{var x=oc.length;return oc.push(g),x},om=(g,x)=>{for(var I=new Array(g),O=0;O<g;++O)I[O]=mo(V[x+O*4>>>2>>>0],"parameter "+O);return I},yb=Reflect.construct;function am(g,x,I){x>>>=0;var O=om(g,x),$=O.shift();g--;var tt=`return function (obj, func, destructorsRef, args) {
`,ut=0,it=[];I===0&&it.push("obj");for(var ft=["retType"],mt=[$],St=0;St<g;++St)it.push("arg"+St),ft.push("argType"+St),mt.push(O[St]),tt+=`  var arg${St} = argType${St}.readValueFromPointer(args${ut?"+"+ut:""});
`,ut+=O[St].argPackAdvance;var jt=I===1?"new func":"func.call";tt+=`  var rv = ${jt}(${it.join(", ")});
`,$.isVoid||(ft.push("emval_returnValue"),mt.push(Mh),tt+=`  return emval_returnValue(retType, destructorsRef, rv);
`),tt+=`};
`,ft.push(tt);var ge=gh(Function,ft)(...mt),Ye=`methodCaller<(${O.map(Oe=>Oe.name).join(", ")}) => ${$.name}>`;return rm(Ut(Ye,ge))}function cm(g,x){return g>>>=0,x>>>=0,g=tn.toValue(g),x=tn.toValue(x),tn.toHandle(g[x])}function lm(g){g>>>=0,g>9&&(mi[g+1]+=1)}function um(g){return g>>>=0,tn.toHandle(bh(g))}function hm(){return tn.toHandle({})}function fm(g){g>>>=0;var x=tn.toValue(g);Rt(x),sc(g)}function dm(g,x,I){g>>>=0,x>>>=0,I>>>=0,g=tn.toValue(g),x=tn.toValue(x),I=tn.toValue(I),g[x]=I}function pm(g,x){g>>>=0,x>>>=0,g=mo(g,"_emval_take_value");var I=g.readValueFromPointer(x);return tn.toHandle(I)}var mm=()=>4294901760,gm=g=>{var x=y.buffer,I=(g-x.byteLength+65535)/65536;try{return y.grow(I),ht(),1}catch{}};function _m(g){g>>>=0;var x=U.length,I=mm();if(g>I)return!1;for(var O=(ft,mt)=>ft+(mt-ft%mt)%mt,$=1;$<=4;$*=2){var tt=x*(1+.2/$);tt=Math.min(tt,g+100663296);var ut=Math.min(I,O(Math.max(g,tt),65536)),it=gm(ut);if(it)return!0}return!1}var Sh=(g,x)=>{g<128?x.push(g):x.push(g%128|128,g>>7)},xm=g=>{for(var x={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"},I={parameters:[],results:g[0]=="v"?[]:[x[g[0]]]},O=1;O<g.length;++O)I.parameters.push(x[g[O]]);return I},ym=(g,x)=>{var I=g.slice(0,1),O=g.slice(1),$={i:127,p:127,j:126,f:125,d:124,e:111};x.push(96),Sh(O.length,x);for(var tt=0;tt<O.length;++tt)x.push($[O[tt]]);I=="v"?x.push(0):x.push(1,$[I])},vm=(g,x)=>{if(typeof WebAssembly.Function=="function")return new WebAssembly.Function(xm(x),g);var I=[1];ym(x,I);var O=[0,97,115,109,1,0,0,0,1];Sh(I.length,O),O.push(...I),O.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0);var $=new WebAssembly.Module(new Uint8Array(O)),tt=new WebAssembly.Instance($,{e:{f:g}}),ut=tt.exports.f;return ut},Mm=(g,x)=>{if(Ji)for(var I=g;I<g+x;I++){var O=fo(I);O&&Ji.set(O,I)}},Ji,bm=g=>(Ji||(Ji=new WeakMap,Mm(0,Ki.length)),Ji.get(g)||0),ac=[],Sm=()=>{if(ac.length)return ac.pop();try{Ki.grow(1)}catch(g){throw g instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":g}return Ki.length-1},cc=(g,x)=>{Ki.set(g,x),vr[g]=Ki.get(g)},Mr=(g,x)=>{var I=bm(g);if(I)return I;var O=Sm();try{cc(O,g)}catch(tt){if(!(tt instanceof TypeError))throw tt;var $=vm(g,x);cc(O,$)}return Ji.set(g,O),O},br=g=>{Ji.delete(fo(g)),cc(g,null),ac.push(g)};ae=n.InternalError=class extends Error{constructor(x){super(x),this.name="InternalError"}},Zn(),wn=n.BindingError=class extends Error{constructor(x){super(x),this.name="BindingError"}},_n(),Nt(),xr(),dh=n.UnboundTypeError=vp(Error,"UnboundTypeError"),Tp();var Em={r:Qt,D:ye,s:fe,C:cn,H:lo,o:Mp,n:Sp,a:Ep,G:xh,y:Cp,h:Pp,A:Lp,d:Dp,p:Np,g:Fp,q:Op,z:Gp,x:Kp,t:Jp,i:jp,I:Qp,F:tm,v:em,k:im,b:sc,u:sm,l:am,f:cm,w:lm,c:um,B:hm,j:fm,m:dm,e:pm,E:_m},kn=Ct(),wm=()=>(wm=kn.K)(),Eh=g=>(Eh=kn.L)(g),lc=g=>(lc=kn.N)(g),gi=g=>(gi=kn.O)(g),wh=g=>(wh=kn.P)(g);function Tm(g){g=Object.assign({},g);var x=O=>$=>O($)>>>0,I=O=>()=>O()>>>0;return g.L=x(g.L),g.N=x(g.N),g._emscripten_stack_alloc=x(g._emscripten_stack_alloc),g.emscripten_stack_get_current=I(g.emscripten_stack_get_current),g}n.addFunction=Mr,n.removeFunction=br;var go;ze=function g(){go||Th(),go||(ze=g)};function Th(){if(Wt>0||(vt(),Wt>0))return;function g(){go||(go=!0,n.calledRun=!0,!E&&(yt(),s(n),n.onRuntimeInitialized&&n.onRuntimeInitialized(),Ht()))}n.setStatus?(n.setStatus("Running..."),setTimeout(function(){setTimeout(function(){n.setStatus("")},1),g()},1)):g()}if(n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.pop()();return Th(),e=o,e}})(),cd=fM;var ld=Math.pow(2,-24),Ra=Symbol("SKIP_GENERATION");function dM(i){return i.index?i.index.count:i.attributes.position.count}function fi(i){return dM(i)/3}function pM(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function ud(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=pM(e,n);i.setIndex(new fn(s,1));for(let r=0;r<e;r++)s[r]=r}}function Ru(i,t){let e=fi(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Cu(i,t){if(!i.groups||!i.groups.length)return Ru(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function hd(i,t){let e=fi(i),n=Cu(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function Ca(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,_=-1/0,M=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let b=i[p+0],S=i[p+1],A=b-S,w=b+S;A<r&&(r=A),w>c&&(c=w),b<f&&(f=b),b>_&&(_=b);let T=i[p+2],D=i[p+3],k=T-D,y=T+D;k<o&&(o=k),y>l&&(l=y),T<h&&(h=T),T>M&&(M=T);let E=i[p+4],N=i[p+5],L=E-N,U=E+N;L<a&&(a=L),U>u&&(u=U),E<d&&(d=E),E>m&&(m=E)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=_,s[4]=M,s[5]=m}function fd(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=fi(i),a=s.normalized,c;t===null?(c=new Float32Array(o*6),e=0,n=o):(c=t,e=e||0,n=n||o);let l=s.array,u=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let h=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let _=d*3,M=d*6,m=_+0,p=_+1,v=_+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*f+u,p=p*f+u,v=v*f+u);for(let b=0;b<3;b++){let S,A,w;a?(S=s[h[b]](m),A=s[h[b]](p),w=s[h[b]](v)):(S=l[m+b],A=l[p+b],w=l[v+b]);let T=S;A<T&&(T=A),w<T&&(T=w);let D=S;A>D&&(D=A),w>D&&(D=w);let k=(D-T)/2,y=b*2;c[M+y+0]=T+k,c[M+y+1]=k+(Math.abs(T)+k)*ld}}return c}function Ee(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Pu(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Iu(i,t){t.set(i)}function Lu(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function $r(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function sr(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Pi=32,gM=(i,t)=>i.candidate-t.candidate,Xi=new Array(Pi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Pa=new Float32Array(6);function md(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=Pu(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=Pu(i),o!==-1&&(a=_M(e,n,s,o));else if(r===2){let c=sr(i),l=1.25*s,u=n*6,f=(n+s)*6;for(let h=0;h<3;h++){let d=t[h],m=(t[h+3]-d)/Pi;if(s<Pi/4){let p=[...Xi];p.length=s;let v=0;for(let S=u;S<f;S+=6,v++){let A=p[v];A.candidate=e[S+2*h],A.count=0;let{bounds:w,leftCacheBounds:T,rightCacheBounds:D}=A;for(let k=0;k<3;k++)D[k]=1/0,D[k+3]=-1/0,T[k]=1/0,T[k+3]=-1/0,w[k]=1/0,w[k+3]=-1/0;$r(S,e,w)}p.sort(gM);let b=s;for(let S=0;S<b;S++){let A=p[S];for(;S+1<b&&p[S+1].candidate===A.candidate;)p.splice(S+1,1),b--}for(let S=u;S<f;S+=6){let A=e[S+2*h];for(let w=0;w<b;w++){let T=p[w];A>=T.candidate?$r(S,e,T.rightCacheBounds):($r(S,e,T.leftCacheBounds),T.count++)}}for(let S=0;S<b;S++){let A=p[S],w=A.count,T=s-A.count,D=A.leftCacheBounds,k=A.rightCacheBounds,y=0;w!==0&&(y=sr(D)/c);let E=0;T!==0&&(E=sr(k)/c);let N=1+1.25*(y*w+E*T);N<l&&(o=h,l=N,a=A.candidate)}}else{for(let b=0;b<Pi;b++){let S=Xi[b];S.count=0,S.candidate=d+m+b*m;let A=S.bounds;for(let w=0;w<3;w++)A[w]=1/0,A[w+3]=-1/0}for(let b=u;b<f;b+=6){let w=~~((e[b+2*h]-d)/m);w>=Pi&&(w=Pi-1);let T=Xi[w];T.count++,$r(b,e,T.bounds)}let p=Xi[Pi-1];Iu(p.bounds,p.rightCacheBounds);for(let b=Pi-2;b>=0;b--){let S=Xi[b],A=Xi[b+1];Lu(S.bounds,A.rightCacheBounds,S.rightCacheBounds)}let v=0;for(let b=0;b<Pi-1;b++){let S=Xi[b],A=S.count,w=S.bounds,D=Xi[b+1].rightCacheBounds;A!==0&&(v===0?Iu(w,Pa):Lu(w,Pa,Pa)),v+=A;let k=0,y=0;v!==0&&(k=sr(Pa)/c);let E=s-v;E!==0&&(y=sr(D)/c);let N=1+1.25*(k*v+y*E);N<l&&(o=h,l=N,a=S.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function _M(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var rr=class{constructor(){this.boundingData=new Float32Array(6)}};function gd(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let f=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=f}for(let u=0;u<6;u++){let f=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=f}o++,a--}else return o}}function _d(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let f=0;f<6;f++){let h=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=h}o++,a--}else return o}}function Ne(i,t){return t[i+15]===65535}function We(i,t){return t[i+6]}function Ke(i,t){return t[i+14]}function sn(i){return i+8}function rn(i,t){return t[i+6]}function Ia(i,t){return t[i+7]}var xd,Zr,La,yd,xM=Math.pow(2,32);function Da(i){return"count"in i?1:1+Da(i.left)+Da(i.right)}function vd(i,t,e){return xd=new Float32Array(e),Zr=new Uint32Array(e),La=new Uint16Array(e),yd=new Uint8Array(e),Du(i,t)}function Du(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)xd[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;yd.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Ne(l,La)||(Zr[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Zr[e+6]=o,La[n+14]=a,La[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=Du(i+32,o),l/4>xM)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Zr[e+6]=l/4,l=Du(l,a),Zr[e+7]=c,l}}function yM(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function vM(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,f=i._indirectBuffer,h=i.geometry,d=h.index?h.index.array:null,_=u?_d:gd,M=fi(h),m=new Float32Array(6),p=!1,v=new rr;return Ca(t,e,n,v.boundingData,m),S(v,e,n,m),v;function b(A){l&&l(A/M)}function S(A,w,T,D=null,k=0){if(!p&&k>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),T<=a||k>=r)return b(w+T),A.offset=w,A.count=T,A;let y=md(A.boundingData,D,t,w,T,c);if(y.axis===-1)return b(w+T),A.offset=w,A.count=T,A;let E=_(f,d,t,w,T,y);if(E===w||E===w+T)b(w+T),A.offset=w,A.count=T;else{A.splitAxis=y.axis;let N=new rr,L=w,U=E-w;A.left=N,Ca(t,L,U,N.boundingData,m),S(N,L,U,m,k+1);let z=new rr,B=E,X=T-U;A.right=z,Ca(t,B,X,z.boundingData,m),S(z,B,X,m,k+1)}return A}}function Md(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=yM(e,t.useSharedArrayBuffer),hd(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||ud(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=fd(e),r=t.indirect?Ru(e,t.range):Cu(e,t.range);i._roots=r.map(o=>{let a=vM(i,s,o.offset,o.count,t),c=Da(a),l=new n(32*c);return vd(0,a,l),l})}var In=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};In.prototype.setFromBox=function(){let i=new C;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}}();var tS=function(){let i=new In;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let f=o[u],h=r[u];if(i.setFromPoints(h,a),f.isSeparated(i))return!1}for(let u=0;u<3;u++){let f=l[u],h=c[u];if(i.setFromPoints(h,s),f.isSeparated(i))return!1}}}();var MM=function(){let i=new C,t=new C,e=new C;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let f=e.dot(u),h=u.dot(c),d=u.dot(u),_=e.dot(c),m=c.dot(c)*d-h*h,p,v;m!==0?p=(f*h-_*d)/m:p=0,v=(f+p*h)/d,o.x=p,o.y=v}}(),Jr=function(){let i=new xt,t=new C,e=new C;return function(s,r,o,a){MM(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let f;l<0?f=r.start:f=r.end;let h=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}}(),bd=function(){let i=new C,t=new C,e=new bn,n=new Cn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:f}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let M=o.getPlane(e);if(Math.abs(M.distanceToPoint(c))<=a){let p=M.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}}();var bM=1e-15;function Uu(i){return Math.abs(i)<bM}var an=class extends Sn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new In),this.points=[this.a,this.b,this.c],this.sphere=new Vi,this.plane=new bn,this.needsUpdate=!0}intersectsSphere(t){return bd(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let f=r[2],h=o[2];f.subVectors(e,n),h.setFromPoints(f,s);let d=r[3],_=o[3];d.subVectors(n,t),_.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};an.prototype.closestPointToSegment=function(){let i=new C,t=new C,e=new Cn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,f=1/0;for(let h=0;h<3;h++){let d=(h+1)%3;e.start.copy(l[h]),e.end.copy(l[d]),Jr(e,s,i,t),u=i.distanceToSquared(t),u<f&&(f=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(f)}}();an.prototype.intersectsTriangle=function(){let i=new an,t=new Array(3),e=new Array(3),n=new In,s=new In,r=new C,o=new C,a=new C,c=new C,l=new C,u=new Cn,f=new Cn,h=new Cn,d=new C;function _(M,m,p){let v=M.points,b=0,S=-1;for(let A=0;A<3;A++){let{start:w,end:T}=u;w.copy(v[A]),T.copy(v[(A+1)%3]),u.delta(o);let D=Uu(m.distanceToPoint(w));if(Uu(m.normal.dot(o))&&D){p.copy(u),b=2;break}let k=m.intersectLine(u,d);if(!k&&D&&d.copy(w),(k||D)&&!Uu(d.distanceTo(T))){if(b<=1)(b===1?p.start:p.end).copy(d),D&&(S=b);else if(b>=2){(S===1?p.start:p.end).copy(d),b=2;break}if(b++,b===2&&S===-1)break}}return b}return function(m,p=null,v=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let b=this.plane,S=m.plane;if(Math.abs(b.normal.dot(S.normal))>1-1e-10){let A=this.satBounds,w=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let k=0;k<4;k++){let y=A[k],E=w[k];if(n.setFromPoints(E,e),y.isSeparated(n))return!1}let T=m.satBounds,D=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let k=0;k<4;k++){let y=T[k],E=D[k];if(n.setFromPoints(E,t),y.isSeparated(n))return!1}for(let k=0;k<4;k++){let y=w[k];for(let E=0;E<4;E++){let N=D[E];if(r.crossVectors(y,N),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return p&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let A=_(this,S,f);if(A===1&&m.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(A!==2)return!1;let w=_(m,b,h);if(w===1&&this.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(w!==2)return!1;if(f.delta(a),h.delta(c),a.dot(c)<0){let L=h.start;h.start=h.end,h.end=L}let T=f.start.dot(a),D=f.end.dot(a),k=h.start.dot(a),y=h.end.dot(a),E=D<k,N=T<y;return T!==y&&k!==D&&E===N?!1:(p&&(l.subVectors(f.start,h.start),l.dot(a)>0?p.start.copy(f.start):p.start.copy(h.start),l.subVectors(f.end,h.end),l.dot(a)<0?p.end.copy(f.end):p.end.copy(h.end)),!0)}}}();an.prototype.distanceToPoint=function(){let i=new C;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}();an.prototype.distanceToTriangle=function(){let i=new C,t=new C,e=["a","b","c"],n=new Cn,s=new Cn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=e[f],_=o[d];this.closestPointToPoint(_,i),h=_.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),c&&c.copy(_));let M=this[d];o.closestPointToPoint(M,i),h=M.distanceToSquared(i),h<u&&(u=h,a&&a.copy(M),c&&c.copy(i))}for(let f=0;f<3;f++){let h=e[f],d=e[(f+1)%3];n.set(this[h],this[d]);for(let _=0;_<3;_++){let M=e[_],m=e[(_+1)%3];s.set(o[M],o[m]),Jr(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}}();var Be=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new ie,this.invMatrix=new ie,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new In),this.alignedSatBounds=new Array(3).fill().map(()=>new In),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Be.prototype.update=function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*l|2*u|4*f,d=s[h];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],f=r[l],h=1<<l,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();Be.prototype.intersectsBox=function(){let i=new In;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}}();Be.prototype.intersectsTriangle=function(){let i=new an,t=new Array(3),e=new In,n=new In,s=new C;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){let d=a[h],_=c[h];if(e.setFromPoints(_,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=l[h],_=u[h];if(e.setFromPoints(_,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=c[h];for(let _=0;_<4;_++){let M=u[_];if(s.crossVectors(d,M),e.setFromPoints(s,t),n.setFromPoints(s,f),e.isSeparated(n))return!1}}return!0}}();Be.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}();Be.prototype.distanceToPoint=function(){let i=new C;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}();Be.prototype.distanceToBox=function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Cn),e=new Array(12).fill().map(()=>new Cn),n=new C,s=new C;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,f=o.min,h=o.max,d=this.points,_=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(f,h);let v=p.distanceToSquared(s);if(v<_&&(_=v,c&&c.copy(p),l&&l.copy(s),v<u))return Math.sqrt(v)}let M=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let b=(m+1)%3,S=(m+2)%3,A=p<<b|v<<S,w=1<<m|p<<b|v<<S,T=d[A],D=d[w];t[M].set(T,D);let y=i[m],E=i[b],N=i[S],L=e[M],U=L.start,z=L.end;U[y]=f[y],U[E]=p?f[E]:h[E],U[N]=v?f[N]:h[E],z[y]=h[y],z[E]=p?f[E]:h[E],z[N]=v?f[N]:h[E],M++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){s.x=m?h.x:f.x,s.y=p?h.y:f.y,s.z=v?h.z:f.z,this.closestPointToPoint(s,n);let b=s.distanceToSquared(n);if(b<_&&(_=b,c&&c.copy(n),l&&l.copy(s),b<u))return Math.sqrt(b)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let b=e[v];Jr(p,b,n,s);let S=n.distanceToSquared(s);if(S<_&&(_=S,c&&c.copy(n),l&&l.copy(s),S<u))return Math.sqrt(S)}}return Math.sqrt(_)}}();var qi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Nu=class extends qi{constructor(){super(()=>new an)}},En=new Nu;var Fu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},me=new Fu;var Yi,ar,or=[],Na=new qi(()=>new Se);function Sd(i,t,e,n,s,r){Yi=Na.getPrimitive(),ar=Na.getPrimitive(),or.push(Yi,ar),me.setBuffer(i._roots[t]);let o=Ou(0,i.geometry,e,n,s,r);me.clearBuffer(),Na.releasePrimitive(Yi),Na.releasePrimitive(ar),or.pop(),or.pop();let a=or.length;return a>0&&(ar=or[a-1],Yi=or[a-2]),o}function Ou(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(Ne(u,c)){let h=We(i,l),d=Ke(u,c);return Ee(i,a,Yi),n(h,d,!1,o,r+i,Yi)}else{let y=function(N){let{uint16Array:L,uint32Array:U}=me,z=N*2;for(;!Ne(z,L);)N=sn(N),z=N*2;return We(N,U)},E=function(N){let{uint16Array:L,uint32Array:U}=me,z=N*2;for(;!Ne(z,L);)N=rn(N,U),z=N*2;return We(N,U)+Ke(z,L)},h=sn(i),d=rn(i,l),_=h,M=d,m,p,v,b;if(s&&(v=Yi,b=ar,Ee(_,a,v),Ee(M,a,b),m=s(v),p=s(b),p<m)){_=d,M=h;let N=m;m=p,p=N,v=b}v||(v=Yi,Ee(_,a,v));let S=Ne(_*2,c),A=e(v,S,m,o+1,r+_),w;if(A===2){let N=y(_),U=E(_)-N;w=n(N,U,!0,o+1,r+_,v)}else w=A&&Ou(_,t,e,n,s,r,o+1);if(w)return!0;b=ar,Ee(M,a,b);let T=Ne(M*2,c),D=e(b,T,p,o+1,r+M),k;if(D===2){let N=y(M),U=E(M)-N;k=n(N,U,!0,o+1,r+M,b)}else k=D&&Ou(M,t,e,n,s,r,o+1);return!!k}}var jr=new C,zu=new C;function Ed(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(jr.copy(t).clamp(u.min,u.max),jr.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,jr);let h=t.distanceToSquared(jr);return h<a&&(zu.copy(jr),a=h,c=f),h<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(zu):e.point=zu.clone(),e.distance=l,e.faceIndex=c,e}var EM=parseInt(Yr)>=169,gs=new C,_s=new C,xs=new C,Fa=new xt,Oa=new xt,Ba=new xt,wd=new C,Td=new C,Ad=new C,Qr=new C;function wM(i,t,e,n,s,r,o,a){let c;if(r===nn?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==hn,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function TM(i,t,e,n,s,r,o,a,c,l,u){gs.fromBufferAttribute(t,r),_s.fromBufferAttribute(t,o),xs.fromBufferAttribute(t,a);let f=wM(i,gs,_s,xs,Qr,c,l,u);if(f){let h=new C;Sn.getBarycoord(Qr,gs,_s,xs,h),n&&(Fa.fromBufferAttribute(n,r),Oa.fromBufferAttribute(n,o),Ba.fromBufferAttribute(n,a),f.uv=Sn.getInterpolation(Qr,gs,_s,xs,Fa,Oa,Ba,new xt)),s&&(Fa.fromBufferAttribute(s,r),Oa.fromBufferAttribute(s,o),Ba.fromBufferAttribute(s,a),f.uv1=Sn.getInterpolation(Qr,gs,_s,xs,Fa,Oa,Ba,new xt)),e&&(wd.fromBufferAttribute(e,r),Td.fromBufferAttribute(e,o),Ad.fromBufferAttribute(e,a),f.normal=Sn.getInterpolation(Qr,gs,_s,xs,wd,Td,Ad,new C),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:r,b:o,c:a,normal:new C,materialIndex:0};Sn.getNormal(gs,_s,xs,d.normal),f.face=d,f.faceIndex=r,EM&&(f.barycoord=h)}return f}function cr(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,f=i.index;i.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));let{position:h,normal:d,uv:_,uv1:M}=i.attributes,m=TM(e,h,d,_,M,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function we(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Rd(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++)cr(c,t,e,u,r,o,a)}function Cd(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=cr(a,t,e,f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Pd(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=u,we(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function Id(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,_=!1){let M=h*2;if(a[M+15]===65535){let p=o[h+6],v=a[M+14],b=1/0,S=1/0,A=1/0,w=-1/0,T=-1/0,D=-1/0;for(let k=3*p,y=3*(p+v);k<y;k++){let E=n[k],N=s.getX(E),L=s.getY(E),U=s.getZ(E);N<b&&(b=N),N>w&&(w=N),L<S&&(S=L),L>T&&(T=L),U<A&&(A=U),U>D&&(D=U)}return c[h+0]!==b||c[h+1]!==S||c[h+2]!==A||c[h+3]!==w||c[h+4]!==T||c[h+5]!==D?(c[h+0]=b,c[h+1]=S,c[h+2]=A,c[h+3]=w,c[h+4]=T,c[h+5]=D,!0):!1}else{let p=h+8,v=o[h+6],b=p+d,S=v+d,A=_,w=!1,T=!1;t?A||(w=t.has(b),T=t.has(S),A=!w&&!T):(w=!0,T=!0);let D=A||w,k=A||T,y=!1;D&&(y=f(p,d,A));let E=!1;k&&(E=f(v,d,A));let N=y||E;if(N)for(let L=0;L<3;L++){let U=p+L,z=v+L,B=c[U],X=c[U+3],V=c[z],nt=c[z+3];c[h+L]=B<V?B:V,c[h+L+3]=X>nt?X:nt}return N}}}function qn(i,t,e,n,s){let r,o,a,c,l,u,f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,_=e.origin.x,M=e.origin.y,m=e.origin.z,p=t[i],v=t[i+3],b=t[i+1],S=t[i+3+1],A=t[i+2],w=t[i+3+2];return f>=0?(r=(p-_)*f,o=(v-_)*f):(r=(v-_)*f,o=(p-_)*f),h>=0?(a=(b-M)*h,c=(S-M)*h):(a=(S-M)*h,c=(b-M)*h),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(A-m)*d,u=(w-m)*d):(l=(w-m)*d,u=(A-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Ld(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++){let h=l?l[u]:u;cr(c,t,e,h,r,o,a)}}function Dd(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=cr(a,t,e,c?c[f]:f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Ud(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),we(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function Nd(i,t,e,n,s,r,o){me.setBuffer(i._roots[t]),ku(0,i,e,n,s,r,o),me.clearBuffer()}function ku(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(Ne(u,c)){let h=We(i,l),d=Ke(u,c);Rd(t,e,n,h,d,s,r,o)}else{let h=sn(i);qn(h,a,n,r,o)&&ku(h,t,e,n,s,r,o);let d=rn(i,l);qn(d,a,n,r,o)&&ku(d,t,e,n,s,r,o)}}var AM=["x","y","z"];function Fd(i,t,e,n,s,r){me.setBuffer(i._roots[t]);let o=Vu(0,i,e,n,s,r);return me.clearBuffer(),o}function Vu(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=me,l=i*2;if(Ne(l,a)){let f=We(i,c),h=Ke(l,a);return Cd(t,e,n,f,h,s,r)}else{let f=Ia(i,c),h=AM[f],_=n.direction[h]>=0,M,m;_?(M=sn(i),m=rn(i,c)):(M=rn(i,c),m=sn(i));let v=qn(M,o,n,s,r)?Vu(M,t,e,n,s,r):null;if(v){let A=v.point[h];if(_?A<=o[m+f]:A>=o[m+f+3])return v}let S=qn(m,o,n,s,r)?Vu(m,t,e,n,s,r):null;return v&&S?v.distance<=S.distance?v:S:v||S||null}}var za=new Se,lr=new an,ur=new an,to=new ie,Od=new Be,ka=new Be;function Bd(i,t,e,n){me.setBuffer(i._roots[t]);let s=Hu(0,i,e,n);return me.clearBuffer(),s}function Hu(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=me,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Od.set(e.boundingBox.min,e.boundingBox.max,n),s=Od),Ne(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,_=e.attributes.position,M=We(i,a),m=Ke(c,o);if(to.copy(n).invert(),e.boundsTree)return Ee(i,r,ka),ka.matrix.copy(to),ka.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>ka.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=M*3,S=(m+M)*3;b<S;b+=3)if(we(ur,b,f,h),ur.needsUpdate=!0,v.intersectsTriangle(ur))return!0;return!1}});for(let p=M*3,v=(m+M)*3;p<v;p+=3){we(lr,p,f,h),lr.a.applyMatrix4(to),lr.b.applyMatrix4(to),lr.c.applyMatrix4(to),lr.needsUpdate=!0;for(let b=0,S=d.count;b<S;b+=3)if(we(ur,b,d,_),ur.needsUpdate=!0,lr.intersectsTriangle(ur))return!0}}else{let u=i+8,f=a[i+6];return Ee(u,r,za),!!(s.intersectsBox(za)&&Hu(u,t,e,n,s)||(Ee(f,r,za),s.intersectsBox(za)&&Hu(f,t,e,n,s)))}}var Va=new ie,Gu=new Be,eo=new Be,RM=new C,CM=new C,PM=new C,IM=new C;function zd(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Gu.set(t.boundingBox.min,t.boundingBox.max,e),Gu.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=En.getPrimitive(),d=En.getPrimitive(),_=RM,M=CM,m=null,p=null;s&&(m=PM,p=IM);let v=1/0,b=null,S=null;return Va.copy(e).invert(),eo.matrix.copy(Va),i.shapecast({boundsTraverseOrder:A=>Gu.distanceToBox(A),intersectsBounds:(A,w,T)=>T<v&&T<o?(w&&(eo.min.copy(A.min),eo.max.copy(A.max),eo.needsUpdate=!0),!0):!1,intersectsRange:(A,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:D=>eo.distanceToBox(D),intersectsBounds:(D,k,y)=>y<v&&y<o,intersectsRange:(D,k)=>{for(let y=D,E=D+k;y<E;y++){we(d,3*y,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let N=A,L=A+w;N<L;N++){we(h,3*N,l,c),h.needsUpdate=!0;let U=h.distanceToTriangle(d,_,m);if(U<v&&(M.copy(_),p&&p.copy(m),v=U,b=N,S=y),U<r)return!0}}}});{let T=fi(t);for(let D=0,k=T;D<k;D++){we(d,3*D,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let y=A,E=A+w;y<E;y++){we(h,3*y,l,c),h.needsUpdate=!0;let N=h.distanceToTriangle(d,_,m);if(N<v&&(M.copy(_),p&&p.copy(m),v=N,b=y,S=D),N<r)return!0}}}}}),En.releasePrimitive(h),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=v,n.faceIndex=b,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Va),M.applyMatrix4(Va),s.distance=M.sub(s.point).length(),s.faceIndex=S),n)}function kd(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,_=!1){let M=h*2;if(a[M+15]===65535){let p=o[h+6],v=a[M+14],b=1/0,S=1/0,A=1/0,w=-1/0,T=-1/0,D=-1/0;for(let k=p,y=p+v;k<y;k++){let E=3*i.resolveTriangleIndex(k);for(let N=0;N<3;N++){let L=E+N;L=n?n[L]:L;let U=s.getX(L),z=s.getY(L),B=s.getZ(L);U<b&&(b=U),U>w&&(w=U),z<S&&(S=z),z>T&&(T=z),B<A&&(A=B),B>D&&(D=B)}}return c[h+0]!==b||c[h+1]!==S||c[h+2]!==A||c[h+3]!==w||c[h+4]!==T||c[h+5]!==D?(c[h+0]=b,c[h+1]=S,c[h+2]=A,c[h+3]=w,c[h+4]=T,c[h+5]=D,!0):!1}else{let p=h+8,v=o[h+6],b=p+d,S=v+d,A=_,w=!1,T=!1;t?A||(w=t.has(b),T=t.has(S),A=!w&&!T):(w=!0,T=!0);let D=A||w,k=A||T,y=!1;D&&(y=f(p,d,A));let E=!1;k&&(E=f(v,d,A));let N=y||E;if(N)for(let L=0;L<3;L++){let U=p+L,z=v+L,B=c[U],X=c[U+3],V=c[z],nt=c[z+3];c[h+L]=B<V?B:V,c[h+L+3]=X>nt?X:nt}return N}}}function Vd(i,t,e,n,s,r,o){me.setBuffer(i._roots[t]),Wu(0,i,e,n,s,r,o),me.clearBuffer()}function Wu(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(Ne(u,c)){let h=We(i,l),d=Ke(u,c);Ld(t,e,n,h,d,s,r,o)}else{let h=sn(i);qn(h,a,n,r,o)&&Wu(h,t,e,n,s,r,o);let d=rn(i,l);qn(d,a,n,r,o)&&Wu(d,t,e,n,s,r,o)}}var LM=["x","y","z"];function Hd(i,t,e,n,s,r){me.setBuffer(i._roots[t]);let o=Xu(0,i,e,n,s,r);return me.clearBuffer(),o}function Xu(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=me,l=i*2;if(Ne(l,a)){let f=We(i,c),h=Ke(l,a);return Dd(t,e,n,f,h,s,r)}else{let f=Ia(i,c),h=LM[f],_=n.direction[h]>=0,M,m;_?(M=sn(i),m=rn(i,c)):(M=rn(i,c),m=sn(i));let v=qn(M,o,n,s,r)?Xu(M,t,e,n,s,r):null;if(v){let A=v.point[h];if(_?A<=o[m+f]:A>=o[m+f+3])return v}let S=qn(m,o,n,s,r)?Xu(m,t,e,n,s,r):null;return v&&S?v.distance<=S.distance?v:S:v||S||null}}var Ha=new Se,hr=new an,fr=new an,no=new ie,Gd=new Be,Ga=new Be;function Wd(i,t,e,n){me.setBuffer(i._roots[t]);let s=qu(0,i,e,n);return me.clearBuffer(),s}function qu(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=me,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Gd.set(e.boundingBox.min,e.boundingBox.max,n),s=Gd),Ne(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,_=e.attributes.position,M=We(i,a),m=Ke(c,o);if(no.copy(n).invert(),e.boundsTree)return Ee(i,r,Ga),Ga.matrix.copy(no),Ga.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Ga.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=M,S=m+M;b<S;b++)if(we(fr,3*t.resolveTriangleIndex(b),f,h),fr.needsUpdate=!0,v.intersectsTriangle(fr))return!0;return!1}});for(let p=M,v=m+M;p<v;p++){let b=t.resolveTriangleIndex(p);we(hr,3*b,f,h),hr.a.applyMatrix4(no),hr.b.applyMatrix4(no),hr.c.applyMatrix4(no),hr.needsUpdate=!0;for(let S=0,A=d.count;S<A;S+=3)if(we(fr,S,d,_),fr.needsUpdate=!0,hr.intersectsTriangle(fr))return!0}}else{let u=i+8,f=a[i+6];return Ee(u,r,Ha),!!(s.intersectsBox(Ha)&&qu(u,t,e,n,s)||(Ee(f,r,Ha),s.intersectsBox(Ha)&&qu(f,t,e,n,s)))}}var Wa=new ie,Yu=new Be,io=new Be,DM=new C,UM=new C,NM=new C,FM=new C;function Xd(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yu.set(t.boundingBox.min,t.boundingBox.max,e),Yu.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=En.getPrimitive(),d=En.getPrimitive(),_=DM,M=UM,m=null,p=null;s&&(m=NM,p=FM);let v=1/0,b=null,S=null;return Wa.copy(e).invert(),io.matrix.copy(Wa),i.shapecast({boundsTraverseOrder:A=>Yu.distanceToBox(A),intersectsBounds:(A,w,T)=>T<v&&T<o?(w&&(io.min.copy(A.min),io.max.copy(A.max),io.needsUpdate=!0),!0):!1,intersectsRange:(A,w)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:D=>io.distanceToBox(D),intersectsBounds:(D,k,y)=>y<v&&y<o,intersectsRange:(D,k)=>{for(let y=D,E=D+k;y<E;y++){let N=T.resolveTriangleIndex(y);we(d,3*N,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=A,U=A+w;L<U;L++){let z=i.resolveTriangleIndex(L);we(h,3*z,l,c),h.needsUpdate=!0;let B=h.distanceToTriangle(d,_,m);if(B<v&&(M.copy(_),p&&p.copy(m),v=B,b=L,S=y),B<r)return!0}}}})}else{let T=fi(t);for(let D=0,k=T;D<k;D++){we(d,3*D,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let y=A,E=A+w;y<E;y++){let N=i.resolveTriangleIndex(y);we(h,3*N,l,c),h.needsUpdate=!0;let L=h.distanceToTriangle(d,_,m);if(L<v&&(M.copy(_),p&&p.copy(m),v=L,b=y,S=D),L<r)return!0}}}}}),En.releasePrimitive(h),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=v,n.faceIndex=b,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Wa),M.applyMatrix4(Wa),s.distance=M.sub(s.point).length(),s.faceIndex=S),n)}function qd(){return typeof SharedArrayBuffer<"u"}var so=new me.constructor,Xa=new me.constructor,$i=new qi(()=>new Se),dr=new Se,pr=new Se,$u=new Se,Zu=new Se,Ku=!1;function Yd(i,t,e,n){if(Ku)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ku=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new ie().copy(e).invert();for(let u=0,f=s.length;u<f;u++){so.setBuffer(s[u]),c=0;let h=$i.getPrimitive();Ee(0,so.float32Array,h),h.applyMatrix4(l);for(let d=0,_=r.length;d<_&&(Xa.setBuffer(r[d]),o=ci(0,0,e,l,n,a,c,0,0,h),Xa.clearBuffer(),c+=r[d].length,!o);d++);if($i.releasePrimitive(h),so.clearBuffer(),a+=s[u].length,o)break}return Ku=!1,o}function ci(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let f,h;u?(f=Xa,h=so):(f=so,h=Xa);let d=f.float32Array,_=f.uint32Array,M=f.uint16Array,m=h.float32Array,p=h.uint32Array,v=h.uint16Array,b=i*2,S=t*2,A=Ne(b,M),w=Ne(S,v),T=!1;if(w&&A)u?T=s(We(t,p),Ke(t*2,v),We(i,_),Ke(i*2,M),c,o+t,a,r+i):T=s(We(i,_),Ke(i*2,M),We(t,p),Ke(t*2,v),a,r+i,c,o+t);else if(w){let D=$i.getPrimitive();Ee(t,m,D),D.applyMatrix4(e);let k=sn(i),y=rn(i,_);Ee(k,d,dr),Ee(y,d,pr);let E=D.intersectsBox(dr),N=D.intersectsBox(pr);T=E&&ci(t,k,n,e,s,o,r,c,a+1,D,!u)||N&&ci(t,y,n,e,s,o,r,c,a+1,D,!u),$i.releasePrimitive(D)}else{let D=sn(t),k=rn(t,p);Ee(D,m,$u),Ee(k,m,Zu);let y=l.intersectsBox($u),E=l.intersectsBox(Zu);if(y&&E)T=ci(i,D,e,n,s,r,o,a,c+1,l,u)||ci(i,k,e,n,s,r,o,a,c+1,l,u);else if(y)if(A)T=ci(i,D,e,n,s,r,o,a,c+1,l,u);else{let N=$i.getPrimitive();N.copy($u).applyMatrix4(e);let L=sn(i),U=rn(i,_);Ee(L,d,dr),Ee(U,d,pr);let z=N.intersectsBox(dr),B=N.intersectsBox(pr);T=z&&ci(D,L,n,e,s,o,r,c,a+1,N,!u)||B&&ci(D,U,n,e,s,o,r,c,a+1,N,!u),$i.releasePrimitive(N)}else if(E)if(A)T=ci(i,k,e,n,s,r,o,a,c+1,l,u);else{let N=$i.getPrimitive();N.copy(Zu).applyMatrix4(e);let L=sn(i),U=rn(i,_);Ee(L,d,dr),Ee(U,d,pr);let z=N.intersectsBox(dr),B=N.intersectsBox(pr);T=z&&ci(k,L,n,e,s,o,r,c,a+1,N,!u)||B&&ci(k,U,n,e,s,o,r,c,a+1,N,!u),$i.releasePrimitive(N)}}return T}var qa=new Be,$d=new Se,OM={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ro=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Ra]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new fn(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...OM,[Ra]:!1},e),e.useSharedArrayBuffer&&!qd())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Ra]||(Md(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Se))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?kd:Id)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let f=s[a+6],h=r[l+14];t(c,u,new Float32Array(n,a*4,6),f,h)}else{let f=a+32/4,h=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(f,c+1),o(h,c+1))}}}raycast(t,e=si,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,f=c?e.side:e,h=this.indirect?Vd:Nd;for(let d=0,_=r.length;d<_;d++){let M=l?e[u[d].materialIndex].side:f,m=a.length;if(h(this,d,M,t,a,n,s),l){let p=u[d].materialIndex;for(let v=m,b=a.length;v<b;v++)a[v].face.materialIndex=p}}return a}raycastFirst(t,e=si,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,f=a?e.side:e,h=this.indirect?Hd:Fd;for(let d=0,_=r.length;d<_;d++){let M=c?e[u[d].materialIndex].side:f,m=h(this,d,M,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Wd:Bd;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=En.getPrimitive(),n=this.indirect?Ud:Pd,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let f=o;o=(h,d,_,M,m)=>f(h,d,_,M,m)?!0:n(h,d,this,a,_,M,e)}else o||(a?o=(f,h,d,_)=>n(f,h,this,a,d,_,e):o=(f,h,d)=>d);let c=!1,l=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(c=Sd(this,f,r,o,s,l),c)break;l+=d.byteLength}return En.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=En.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?_=>{let M=this.resolveTriangleIndex(_);we(o,M*3,a,c)}:_=>{we(o,_*3,a,c)},u=En.getPrimitive(),f=t.geometry.index,h=t.geometry.attributes.position,d=t.indirect?_=>{let M=t.resolveTriangleIndex(_);we(u,M*3,f,h)}:_=>{we(u,_*3,f,h)};if(r){let _=(M,m,p,v,b,S,A,w)=>{for(let T=p,D=p+v;T<D;T++){d(T),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let k=M,y=M+m;k<y;k++)if(l(k),o.needsUpdate=!0,r(o,u,k,T,b,S,A,w))return!0}return!1};if(s){let M=s;s=function(m,p,v,b,S,A,w,T){return M(m,p,v,b,S,A,w,T)?!0:_(m,p,v,b,S,A,w,T)}}else s=_}return Yd(this,t,e,s)}intersectsBox(t,e){return qa.set(t.min,t.max,e),qa.needsUpdate=!0,this.shapecast({intersectsBounds:n=>qa.intersectsBox(n),intersectsTriangle:n=>qa.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Xd:zd)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Ed(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Ee(0,new Float32Array(n),$d),t.union($d)}),t}};var Zd=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Kd=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var dE=`
	${Zd}
	${Kd}
`;function di(i,t,e,n,s,r){for(let o=1;o<=s;o++){let a=o/s,c=1-a;r.push([c**3*i[0]+3*c*c*a*t[0]+3*c*a*a*e[0]+a**3*n[0],c**3*i[1]+3*c*c*a*t[1]+3*c*a*a*e[1]+a**3*n[1]])}}function oo(i,t,e,n,s){for(let r=1;r<=n;r++){let o=r/n,a=1-o;s.push([a*a*i[0]+2*a*o*t[0]+o*o*e[0],a*a*i[1]+2*a*o*t[1]+o*o*e[1]])}}var ys=()=>Array.from({length:96},(i,t)=>{let e=-Math.PI/2+t/96*2*Math.PI;return[Math.cos(e),Math.sin(e)]}),Ju=i=>()=>Array.from({length:96},(t,e)=>{let n=-Math.PI/2+e/96*2*Math.PI,s=Math.cos(n),r=Math.sin(n);return[Math.sign(s)*Math.abs(s)**(2/i),Math.sign(r)*Math.abs(r)**(2/i)]}),ju=i=>()=>[[-1+i,-1],[1-i,-1],[1,-1+i],[1,1-i],[1-i,1],[-1+i,1],[-1,1-i],[-1,-1+i]],Qu=()=>[[-1,-1],[1,-1],[1,1],[-1,1]],Jd=(i,t=0)=>()=>Array.from({length:i},(e,n)=>{let s=-Math.PI/2+t+n/i*2*Math.PI;return[Math.cos(s),Math.sin(s)]});function zM(){let i=[[0,-1]];return di([0,-1],[.55,-1],[1,-.45],[1,0],16,i),di([1,0],[1,.45],[.55,1],[0,1],16,i),di([0,1],[-.55,1],[-1,.45],[-1,0],16,i),di([-1,0],[-1,-.45],[-.55,-1],[0,-1],16,i),i.pop(),i}function th(){let i=[[0,-1]];return di([0,-1],[.62,-.82],[1,-.1],[1,.32],16,i),di([1,.32],[1,.74],[.5,1],[0,1],16,i),di([0,1],[-.5,1],[-1,.74],[-1,.32],16,i),di([-1,.32],[-1,-.1],[-.62,-.82],[0,-1],16,i),i.pop(),i}function kM(){let i=[[0,.82]];return di([0,.82],[-1.05,.1],[-1.05,-.78],[0,-.38],24,i),di([0,-.38],[1.05,-.78],[1.05,.1],[0,.82],24,i),i.pop(),i}function VM(){let i=[[0,-1]];return oo([0,-1],[1.05,.35],[1,.75],14,i),oo([1,.75],[0,.55],[-1,.75],14,i),oo([-1,.75],[-1.05,.35],[0,-1],14,i),i.pop(),i}var HM=()=>[[0,-1],[1,.75],[-1,.75]],GM=()=>[[0,-1],[.85,-.1],[0,1],[-.85,-.1]],WM=()=>[[0,-1],[.75,-.55],[1,.25],[.62,1],[-.62,1],[-1,.25],[-.75,-.55]],XM=()=>[[-.6,-1],[.6,-1],[1,1],[-1,1]],qM=()=>[[-.62,-1],[.62,-1],[1,1],[-1,1]],YM=()=>[[0,-1],[1,0],[0,1],[-1,0]];function $M(){let i=[[-1,.4],[1,.4]];for(let t=1;t<24;t++){let e=t/24*Math.PI;i.push([Math.cos(e),.4-1.4*Math.sin(e)])}return i}function ZM(){let i=[[-.8,1],[.8,1],[.8,-.2]];return oo([.8,-.2],[.75,-.8],[0,-1],10,i),oo([0,-1],[-.75,-.8],[-.8,-.2],10,i),i}var jd=[{id:"rond",label:"Rond brillant",family:"Brillant",outline:ys,ratio:1,style:"brilliant"},{id:"ovale",label:"Ovale",family:"Brillant",outline:ys,ratio:1.35,style:"brilliant"},{id:"coussin",label:"Coussin",family:"Brillant",outline:Ju(3.2),ratio:1,style:"brilliant"},{id:"coussin-long",label:"Coussin allong\xE9",family:"Brillant",outline:Ju(3.2),ratio:1.25,style:"brilliant"},{id:"princesse",label:"Princesse",family:"Brillant",outline:Qu,ratio:1,style:"brilliant",corners:!0},{id:"radiant",label:"Radiant",family:"Mixte",outline:ju(.18),ratio:1.2,style:"mixed",corners:!0},{id:"marquise",label:"Marquise",family:"Brillant",outline:zM,ratio:2,style:"brilliant",points:[[0,-1],[0,1]]},{id:"poire",label:"Poire",family:"Brillant",outline:th,ratio:1.5,style:"brilliant",points:[[0,-1]]},{id:"coeur",label:"C\u0153ur",family:"Brillant",outline:kM,ratio:1,style:"brilliant",points:[[0,.82]]},{id:"trillion",label:"Trillion",family:"Brillant",outline:VM,ratio:1,style:"brilliant",points:[[0,-1],[1,.75],[-1,.75]]},{id:"emeraude",label:"\xC9meraude",family:"\xC0 degr\xE9s",outline:ju(.26),ratio:1.4,style:"step",corners:!0},{id:"asscher",label:"Asscher",family:"\xC0 degr\xE9s",outline:ju(.32),ratio:1,style:"step",corners:!0},{id:"carre",label:"Carr\xE9",family:"\xC0 degr\xE9s",outline:Qu,ratio:1,style:"step",corners:!0},{id:"baguette",label:"Baguette",family:"\xC0 degr\xE9s",outline:Qu,ratio:2.4,style:"step",corners:!0},{id:"baguette-effilee",label:"Baguette effil\xE9e",family:"\xC0 degr\xE9s",outline:qM,ratio:2.4,style:"step",corners:!0},{id:"trapeze",label:"Trap\xE8ze",family:"\xC0 degr\xE9s",outline:XM,ratio:.8,style:"step",corners:!0},{id:"triangle",label:"Triangle",family:"\xC0 degr\xE9s",outline:HM,ratio:1,style:"step",corners:!0},{id:"kite",label:"Cerf-volant",family:"\xC0 degr\xE9s",outline:GM,ratio:1.3,style:"step",corners:!0},{id:"bouclier",label:"Bouclier",family:"\xC0 degr\xE9s",outline:WM,ratio:1,style:"step",corners:!0},{id:"losange",label:"Losange",family:"\xC0 degr\xE9s",outline:YM,ratio:1.3,style:"step",corners:!0},{id:"hexagone",label:"Hexagone",family:"\xC0 degr\xE9s",outline:Jd(6,Math.PI/6),ratio:1,style:"step",corners:!0},{id:"octogone",label:"Octogone",family:"\xC0 degr\xE9s",outline:Jd(8,Math.PI/8),ratio:1,style:"step",corners:!0},{id:"demi-lune",label:"Demi-lune",family:"\xC0 degr\xE9s",outline:$M,ratio:.6,style:"step"},{id:"obus",label:"Obus",family:"\xC0 degr\xE9s",outline:ZM,ratio:1.4,style:"step"},{id:"ancienne",label:"Taille ancienne (europ\xE9enne)",family:"Ancienne",outline:ys,ratio:1,style:"old"},{id:"coussin-ancien",label:"Coussin ancien (old mine)",family:"Ancienne",outline:Ju(2.8),ratio:1,style:"old"},{id:"rose",label:"Taille rose",family:"Ancienne",outline:ys,ratio:1,style:"rose"},{id:"briolette",label:"Briolette",family:"Fantaisie",outline:th,ratio:1.6,style:"briolette"},{id:"cabochon",label:"Cabochon rond",family:"Cabochon",outline:ys,ratio:1,style:"cabochon"},{id:"cabochon-ovale",label:"Cabochon ovale",family:"Cabochon",outline:ys,ratio:1.35,style:"cabochon"},{id:"cabochon-poire",label:"Cabochon poire",family:"Cabochon",outline:th,ratio:1.5,style:"cabochon"},{id:"perle",label:"Perle ronde",family:"Perle",outline:ys,ratio:1,style:"pearl"}],ao=i=>jd.find(t=>t.id===i)||jd[0];function KM(i){let t=0,e=0;return i.forEach(n=>{t+=n[0],e+=n[1]}),t/=i.length,e/=i.length,i.map(n=>[n[0]-t,n[1]-e])}function Yn(i,t,e=0){let n=[];for(let s=0;s<t;s++){let r=-Math.PI/2+e+s/t*2*Math.PI,o=Math.cos(r),a=Math.sin(r),c=[0,0],l=1e9;for(let u=0;u<i.length;u++){let f=i[u],h=i[(u+1)%i.length],d=h[0]-f[0],_=h[1]-f[1],M=o*_-a*d;if(Math.abs(M)<1e-9)continue;let m=(f[0]*_-f[1]*d)/M,p=(f[0]*a-f[1]*o)/M;m>0&&p>=-1e-5&&p<=1+1e-5&&m<l&&(l=m,c=[o*m,a*m])}n.push(c)}return n}function eh(i,t,e){let n=i[0],s=-1e9;for(let r of i){let o=r[0]*t+r[1]*e;o>s&&(s=o,n=r)}return n}function Ya(i,t){let e=t*i.ratio,n=KM(i.outline()),s=(t+e)/2,r=i.style,o=(y,E,N)=>[y[0]*E*t/2,N,y[1]*E*e/2],a=[],c=(y,E,N)=>a.push(...y,...E,...N),l=(y,E,N,L)=>{c(y,E,N),c(y,N,L)},u=(y,E,N=!1)=>{let L=(y-E)/2;for(let z=0;z<a.length;z+=9){let B=a[z],X=a[z+1],V=a[z+2],nt=a[z+3]-B,rt=a[z+4]-X,ht=a[z+5]-V,Dt=a[z+6]-B,Bt=a[z+7]-X,Z=a[z+8]-V,st=rt*Z-ht*Bt,vt=ht*Dt-nt*Z,yt=nt*Bt-rt*Dt,Ht=(B*3+nt+Dt)/3,kt=(X*3+rt+Bt)/3-L,Kt=(V*3+ht+Z)/3;if(st*Ht+vt*kt+yt*Kt<0)for(let Jt=0;Jt<3;Jt++){let Wt=a[z+3+Jt];a[z+3+Jt]=a[z+6+Jt],a[z+6+Jt]=Wt}}let U=new Ge;if(U.setAttribute("position",new pe(a,3)),N){let z=JM(U);return z.computeVertexNormals(),z.userData={crown:y,pav:E,poly:n,w:t,L:e},z}return U.computeVertexNormals(),U.userData={crown:y,pav:E,poly:n,w:t,L:e},U};if(r==="pearl"){let y=new tr(t/2,48,32);return y.userData={crown:t/2,pav:t/2,poly:n,w:t,L:e},y}if(r==="cabochon"){let y=Yn(n,64),E=.42*s,N=12,L=-.06*s,U=X=>y.map(V=>o(V,Math.cos(X*Math.PI/2),E*Math.sin(X*Math.PI/2)));for(let X=0;X<N;X++){let V=U(X/N),nt=U((X+1)/N);for(let rt=0;rt<64;rt++){let ht=(rt+1)%64;l(V[rt],nt[rt],nt[ht],V[ht])}}let z=y.map(X=>o(X,1,L)),B=U(0);for(let X=0;X<64;X++){let V=(X+1)%64;l(z[V],B[V],B[X],z[X]),c([0,L,0],z[V],z[X])}return u(E,-L,!0)}if(r==="rose"){let E=Yn(n,12),N=Yn(n,6,Math.PI/6),L=.4*s,U=-.04*s;for(let z=0;z<6;z++){let B=(z+1)%6,X=o(N[z],.55,L*.62),V=o(N[(z-1+6)%6],.55,L*.62),nt=o(E[2*z],1,0),rt=o(E[2*z+1],1,0),ht=o(E[(2*z+2)%(2*6)],1,0);c([0,L,0],o(N[B],.55,L*.62),X),c(X,nt,rt),c(X,rt,ht),c(V,nt,X);let Dt=o(E[2*z],1,U),Bt=o(E[2*z+1],1,U),Z=o(E[(2*z+2)%(2*6)],1,U);l(nt,Dt,Bt,rt),l(rt,Bt,Z,ht),c([0,U,0],Bt,Dt),c([0,U,0],Z,Bt)}return u(L,-U)}if(r==="briolette"){let E=[[0,-.55*e],[.36*t,-.42*e],[.5*t,-.12*e],[.42*t,.18*e],[.22*t,.42*e],[0,.55*e]];for(let N=0;N<E.length-1;N++)for(let L=0;L<12;L++){let U=N%2?.5:0,z=(L+U)/12*2*Math.PI,B=(L+1+U)/12*2*Math.PI,X=(L+.5+(N%2?0:.5))/12*2*Math.PI,[V,nt]=E[N],[rt,ht]=E[N+1],Dt=[V*Math.cos(z),nt,V*Math.sin(z)],Bt=[V*Math.cos(B),nt,V*Math.sin(B)],Z=[rt*Math.cos(X),ht,rt*Math.sin(X)],st=[rt*Math.cos(X-2*Math.PI/12),ht,rt*Math.sin(X-2*Math.PI/12)];c(Dt,Z,Bt),c(Dt,st,Z)}return u(.55*e,.55*e)}let f=r==="old",h=(r==="step"?.12:f?.2:.16)*s,d=(r==="step"?.42:.43)*s,_=.02*s,M=_/2+h,m=_/2,p=-_/2,v=-_/2-d,b=n.length<=8;if(r==="step"){let y=b?n:Yn(n,24),E=[[1,m],[.9,m+h*.4],[.8,m+h*.75],[.7,M]].map(([B,X])=>y.map(V=>o(V,B,X)));for(let B=0;B<3;B++)for(let X=0;X<y.length;X++){let V=(X+1)%y.length;l(E[B][X],E[B][V],E[B+1][V],E[B+1][X])}let N=E[3];for(let B=1;B<N.length-1;B++)c(N[0],N[B],N[B+1]);let L=y.map(B=>o(B,1,p));for(let B=0;B<y.length;B++){let X=(B+1)%y.length;l(E[0][B],E[0][X],L[X],L[B])}let U=[L,y.map(B=>o(B,.72,p-d*.35)),y.map(B=>o(B,.42,p-d*.7)),y.map(B=>o([B[0]*.25,B[1]],.12,v))];for(let B=0;B<3;B++)for(let X=0;X<y.length;X++){let V=(X+1)%y.length;l(U[B][V],U[B][X],U[B+1][X],U[B+1][V])}let z=U[3];for(let B=1;B<z.length-1;B++)c(z[0],z[B+1],z[B]);return u(h,d)}let S=f?8:16,A=f?.45:.56,w=Yn(n,2*S),T=Yn(n,S),D=Yn(n,S,Math.PI/S);if(r==="mixed"){let y=b?n:Yn(n,24),E=[[1,m],[.86,m+h*.5],[.72,M]].map(([U,z])=>y.map(B=>o(B,U,z)));for(let U=0;U<2;U++)for(let z=0;z<y.length;z++){let B=(z+1)%y.length;l(E[U][z],E[U][B],E[U+1][B],E[U+1][z])}let N=E[2];for(let U=1;U<N.length-1;U++)c(N[0],N[U],N[U+1]);let L=y.map(U=>o(U,1,p));for(let U=0;U<y.length;U++){let z=(U+1)%y.length;l(E[0][U],E[0][z],L[z],L[U])}for(let U=0;U<y.length;U++){let z=(U+1)%y.length,B=o([(y[U][0]+y[z][0])/2,(y[U][1]+y[z][1])/2],.5,v+d*.45);c(L[z],L[U],B),c(B,[0,v,0],L[z]),c(L[U],[0,v,0],B)}return u(h,d)}let k=f?.1:0;for(let y=0;y<S;y++){let E=(y+1)%S,N=(y-1+S)%S,L=o(T[y],A,M),U=o(T[E],A,M),z=o(D[y],.8,m+h*.42),B=o(D[N],.8,m+h*.42),X=o(w[2*y],1,m),V=o(w[2*y+1],1,m),nt=o(w[(2*y+2)%(2*S)],1,m);c([0,M,0],U,L),c(L,U,z),c(L,z,X),c(L,X,B),c(z,V,X),c(z,nt,V);let rt=o(w[2*y],1,p),ht=o(w[2*y+1],1,p),Dt=o(w[(2*y+2)%(2*S)],1,p);l(X,V,ht,rt),l(V,nt,Dt,ht);let Bt=v+d*.45,Z=o(T[y],.45,Bt),st=o(T[E],.45,Bt);if(c(rt,ht,Z),c(ht,Dt,st),c(ht,st,Z),k){let vt=o(T[y],k,v),yt=o(T[E],k,v);l(Z,st,yt,vt),c([0,v,0],vt,yt)}else c(Z,st,[0,v,0])}return u(h,d)}function JM(i){let t=i.attributes.position,e=new Map,n=[],s=[];for(let o=0;o<t.count;o++){let a=`${t.getX(o).toFixed(4)},${t.getY(o).toFixed(4)},${t.getZ(o).toFixed(4)}`,c=e.get(a);c===void 0&&(c=n.length/3,e.set(a,c),n.push(t.getX(o),t.getY(o),t.getZ(o))),s.push(c)}let r=new Ge;return r.setAttribute("position",new pe(n,3)),r.setIndex(s),r}var Mt=(i,t,e,n,s,r,o,a,c="facet",l="rond",u={})=>({id:i,name:t,group:e,ri:n,sg:s,disp:r,mohs:o,color:a,look:c,cut:l,...u}),Qd=[Mt("diamant","Diamant","Pr\xE9cieuses",2.417,3.52,.044,10,16777215),Mt("diamant-jaune","Diamant jaune (fancy)","Pr\xE9cieuses",2.417,3.52,.044,10,16767050,"facet","coussin"),Mt("diamant-rose","Diamant rose","Pr\xE9cieuses",2.417,3.52,.044,10,16757704,"facet","radiant"),Mt("diamant-bleu","Diamant bleu","Pr\xE9cieuses",2.417,3.52,.044,10,9421823,"facet","poire"),Mt("diamant-noir","Diamant noir","Pr\xE9cieuses",2.417,3.52,.044,10,1710620,"opaque"),Mt("rubis","Rubis","Pr\xE9cieuses",1.762,4,.018,9,13635630,"facet","ovale"),Mt("saphir","Saphir bleu","Pr\xE9cieuses",1.762,4,.018,9,2049480,"facet","coussin"),Mt("saphir-rose","Saphir rose","Pr\xE9cieuses",1.762,4,.018,9,16736162,"facet","ovale"),Mt("saphir-jaune","Saphir jaune","Pr\xE9cieuses",1.762,4,.018,9,16761370,"facet","coussin"),Mt("padparadscha","Saphir padparadscha","Pr\xE9cieuses",1.762,4,.018,9,16751226,"facet","ovale"),Mt("saphir-blanc","Saphir blanc","Pr\xE9cieuses",1.762,4,.018,9,16054015),Mt("emeraude","\xC9meraude","Pr\xE9cieuses",1.577,2.72,.014,7.75,1022546,"facet","emeraude"),Mt("alexandrite","Alexandrite","Fines",1.75,3.73,.015,8.5,3115626,"facet","coussin",{shift:10498154}),Mt("spinelle-rouge","Spinelle rouge","Fines",1.718,3.6,.02,8,14160956,"facet","coussin"),Mt("spinelle-rose","Spinelle rose","Fines",1.718,3.6,.02,8,16735380),Mt("spinelle-cobalt","Spinelle bleu cobalt","Fines",1.718,3.6,.02,8,2772479,"facet","ovale"),Mt("tanzanite","Tanzanite","Fines",1.7,3.35,.021,6.5,5918680,"facet","coussin"),Mt("paraiba","Tourmaline Para\xEDba","Fines",1.624,3.06,.017,7.25,1365712,"facet","poire"),Mt("rubellite","Rubellite","Fines",1.624,3.06,.017,7.25,14163818,"facet","ovale"),Mt("tourmaline-verte","Tourmaline verte","Fines",1.624,3.06,.017,7.25,3116874,"facet","emeraude"),Mt("indicolite","Indicolite","Fines",1.624,3.06,.017,7.25,2064296,"facet","emeraude"),Mt("tourmaline-melon","Tourmaline melon d\u2019eau","Fines",1.624,3.06,.017,7.25,15755914,"facet","baguette"),Mt("demantoide","Grenat d\xE9manto\xEFde","Fines",1.888,3.84,.057,6.75,6998042),Mt("tsavorite","Grenat tsavorite","Fines",1.74,3.61,.028,7.25,1224778,"facet","coussin"),Mt("spessartite","Grenat spessartite","Fines",1.8,4.15,.027,7.25,16738834),Mt("rhodolite","Grenat rhodolite","Fines",1.76,3.84,.026,7.25,11542362,"facet","ovale"),Mt("pyrope","Grenat pyrope","Fines",1.746,3.78,.022,7.25,9046554),Mt("almandin","Grenat almandin","Fines",1.79,4.05,.024,7.5,7999266,"facet","cabochon"),Mt("topaze-imperiale","Topaze imp\xE9riale","Fines",1.63,3.53,.014,8,16751162,"facet","poire"),Mt("topaze-bleue","Topaze bleue","Fines",1.619,3.53,.014,8,5949695,"facet","emeraude"),Mt("aigue-marine","Aigue-marine","Fines",1.577,2.72,.014,7.75,9426672,"facet","emeraude"),Mt("morganite","Morganite","Fines",1.585,2.8,.014,7.75,16234672,"facet","coussin"),Mt("heliodore","H\xE9liodore","Fines",1.577,2.72,.014,7.75,16044602,"facet","emeraude"),Mt("kunzite","Kunzite","Fines",1.666,3.18,.017,6.75,15771872,"facet","coussin"),Mt("peridot","P\xE9ridot","Fines",1.67,3.34,.02,6.75,10146078,"facet","ovale"),Mt("zircon","Zircon bleu","Fines",1.95,4.65,.039,7.25,3854568),Mt("chrysoberyl","Chrysob\xE9ryl","Fines",1.75,3.72,.015,8.5,14205498,"facet","coussin"),Mt("sphene","Sph\xE8ne","Fines",1.93,3.52,.051,5.25,11059770),Mt("benitoite","B\xE9nito\xEFte","Fines",1.77,3.68,.044,6.25,3824383,"facet","trillion"),Mt("amethyste","Am\xE9thyste","Fines",1.544,2.65,.013,7,9059032,"facet","ovale"),Mt("citrine","Citrine","Fines",1.544,2.65,.013,7,15901210,"facet","coussin"),Mt("quartz-fume","Quartz fum\xE9","Fines",1.544,2.65,.013,7,8018490,"facet","emeraude"),Mt("cristal","Cristal de roche","Fines",1.544,2.65,.013,7,16777215,"facet","briolette"),Mt("prasiolite","Prasiolite","Fines",1.544,2.65,.013,7,12117664,"facet","emeraude"),Mt("iolite","Iolite","Fines",1.542,2.61,.017,7.25,5921480,"facet","ovale"),Mt("apatite","Apatite","Fines",1.638,3.18,.013,5,1757384),Mt("opale-de-feu","Opale de feu","Fines",1.45,2,.01,6,16738842,"facet","ovale"),Mt("kyanite","Kyanite","Fines",1.72,3.68,.02,5.5,2775768,"facet","emeraude"),Mt("andalousite","Andalousite","Fines",1.64,3.17,.016,7.25,9071146,"facet","coussin"),Mt("diopside","Diopside de chrome","Fines",1.68,3.29,.016,5.5,1735210),Mt("sinhalite","Sinhalite","Fines",1.69,3.48,.018,6.5,11041322,"facet","ovale"),Mt("euclase","Euclase","Fines",1.655,3.1,.016,7.5,10148080),Mt("scapolite","Scapolite","Fines",1.55,2.68,.017,6,15913578),Mt("fluorite","Fluorite","Fines",1.434,3.18,.007,4,9071320,"facet","octogone"),Mt("saphir-etoile","Saphir \xE9toil\xE9","Cabochons & opaques",1.762,4,.018,9,2771624,"star","cabochon-ovale"),Mt("rubis-etoile","Rubis \xE9toil\xE9","Cabochons & opaques",1.762,4,.018,9,11016250,"star","cabochon"),Mt("oeil-de-chat","Chrysob\xE9ryl \u0153il-de-chat","Cabochons & opaques",1.75,3.72,.015,8.5,12098090,"cat","cabochon-ovale"),Mt("opale","Opale noble","Cabochons & opaques",1.45,2.1,.01,6,15265522,"opal","cabochon-ovale"),Mt("opale-noire","Opale noire","Cabochons & opaques",1.45,2.1,.01,6,1055274,"opal","cabochon-ovale"),Mt("jade","Jade jad\xE9ite","Cabochons & opaques",1.66,3.34,0,7,3123290,"opaque","cabochon"),Mt("turquoise","Turquoise","Cabochons & opaques",1.62,2.7,0,6,3852480,"opaque","cabochon-ovale"),Mt("lapis","Lapis-lazuli","Cabochons & opaques",1.5,2.8,0,5.5,1716122,"opaque","cabochon"),Mt("onyx","Onyx","Cabochons & opaques",1.54,2.6,0,7,789518,"opaque","cabochon-ovale"),Mt("cornaline","Cornaline","Cabochons & opaques",1.54,2.6,0,7,13124634,"opaque","cabochon-ovale"),Mt("chrysoprase","Chrysoprase","Cabochons & opaques",1.54,2.6,0,7,7002266,"opaque","cabochon"),Mt("calcedoine","Calc\xE9doine bleue","Cabochons & opaques",1.54,2.6,0,7,11057368,"opaque","cabochon-ovale"),Mt("pierre-de-lune","Pierre de lune","Cabochons & opaques",1.52,2.57,.012,6,15659768,"moon","cabochon-ovale"),Mt("labradorite","Labradorite","Cabochons & opaques",1.56,2.7,0,6.25,3820114,"opal","cabochon-ovale"),Mt("malachite","Malachite","Cabochons & opaques",1.8,3.8,0,3.75,1014346,"opaque","cabochon"),Mt("oeil-de-tigre","\u0152il-de-tigre","Cabochons & opaques",1.54,2.65,0,7,10119706,"cat","cabochon-ovale"),Mt("corail","Corail rouge","Cabochons & opaques",1.49,2.65,0,3.5,15221802,"opaque","cabochon"),Mt("perle-akoya","Perle Akoya","Perles",1.53,2.7,0,3,16183530,"pearl","perle"),Mt("perle-tahiti","Perle de Tahiti","Perles",1.53,2.7,0,3,2764596,"pearl","perle"),Mt("perle-sud","Perle des mers du Sud dor\xE9e","Perles",1.53,2.7,0,3,15255690,"pearl","perle"),Mt("perle-douce","Perle d\u2019eau douce","Perles",1.53,2.7,0,3,16050416,"pearl","perle"),Mt("moissanite","Moissanite","Synth\xE9tiques",2.65,3.22,.104,9.25,16448242),Mt("zircone","Zircone cubique","Synth\xE9tiques",2.15,5.8,.06,8.25,16777215),Mt("diamant-labo","Diamant de laboratoire","Synth\xE9tiques",2.417,3.52,.044,10,16777215)];var $a=i=>Qd.find(t=>t.id===i)||Qd[0];function jM(i,t){return i.userData.rays=t,i.onBeforeCompile=e=>{e.uniforms.hLocal={value:new C(0,1,0)},i.userData.shader=e,e.vertexShader=`varying vec3 vNLocal;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vNLocal = normal;`),e.fragmentShader=`varying vec3 vNLocal;
uniform vec3 hLocal;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 dl = normalize(vNLocal) - hLocal; float glow = exp(-dot(dl, dl) / 0.45), line = 0.0;
      for (int k = 0; k < ${t}; k++) { float a = 3.14159265 * float(k) / ${t}.0; float x = dot(dl, vec3(cos(a), 0.0, sin(a))); line += exp(-x * x / 0.0015); }
      totalEmissiveRadiance += vec3(1.0, 0.98, 0.94) * min(line, 1.4) * glow * 0.85;`)},i.customProgramCacheKey=()=>"phen"+t,i}function ih(i,t=6){let e=new Xt(i.color),n={};e.getHSL(n);let s=n.s<.12&&n.l>.85;switch(i.look){case"pearl":return new Bn({color:e,roughness:.28,metalness:0,clearcoat:.6,clearcoatRoughness:.15,iridescence:.75,iridescenceIOR:1.5,iridescenceThicknessRange:[250,600],sheen:.6,sheenColor:new Xt(16771312),envMapIntensity:1.1});case"opal":return new Bn({color:e,roughness:.3,clearcoat:1,clearcoatRoughness:.22,iridescence:1,iridescenceIOR:2.2,iridescenceThicknessRange:[200,900],envMapIntensity:1.3});case"moon":return new Bn({color:e,roughness:.3,clearcoatRoughness:.2,transmission:.55,thickness:t*.4,ior:i.ri,sheen:1,sheenColor:new Xt(10406143),sheenRoughness:.4,clearcoat:1,envMapIntensity:1.2});case"star":case"cat":return jM(new Bn({color:e,roughness:.3,clearcoat:1,clearcoatRoughness:.2,sheen:1,sheenColor:new Xt(16777215).lerp(e,.4),sheenRoughness:.25,envMapIntensity:1.2}),i.look==="star"?3:1);case"opaque":return new Bn({color:e,roughness:.32,clearcoat:1,clearcoatRoughness:.2,envMapIntensity:1,flatShading:i.cut==="rond"})}return new Bn({color:16777215,metalness:0,roughness:0,transmission:1,ior:i.ri,thickness:t*.7,dispersion:i.disp*25,attenuationColor:s?new Xt(16777215):e,attenuationDistance:s?1e6:t*(.35+n.l*.6),specularIntensity:1,specularColor:16777215,envMapIntensity:1.6,flatShading:!0,side:hn})}function QM(i){if(i.userData.planes)return i.userData.planes;let t=i.attributes.position,e=i.index,n=[],s=new C,r=new C,o=new C,a=new C,c=e?e.count:t.count;for(let l=0;l<c;l+=3){let u=e?e.getX(l):l,f=e?e.getX(l+1):l+1,h=e?e.getX(l+2):l+2;if(s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,f),o.fromBufferAttribute(t,h),a.subVectors(r,s).cross(o.clone().sub(s)),a.lengthSq()<1e-12)continue;a.normalize();let d=a.dot(s);n.some(_=>_[0]*a.x+_[1]*a.y+_[2]*a.z>.9995&&Math.abs(_[3]-d)<.001)||n.push([a.x,a.y,a.z,d])}return i.userData.planes=n}var nh=160,tb=`varying vec3 vLocal; varying vec3 vWorld;
void main() { vLocal = position; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,eb=`#define MAXP ${nh}
uniform vec4 planes[MAXP]; uniform int nPlanes; uniform samplerCube env; uniform vec3 camLocal; uniform vec3 ior3; uniform vec3 sigma; uniform float envGain; uniform mat3 rotW;
varying vec3 vLocal; varying vec3 vWorld;
vec3 toWorld(vec3 d) { return normalize(rotW * d); }
float fresnel(float ci, float ct, float n1, float n2) {
  float rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci); return 0.5 * (rs * rs + rp * rp);
}
float trace(vec3 p, vec3 d, vec3 nIn, float n, float sig, int ch) {
  float ci = -dot(d, nIn), st2 = (1.0 - ci * ci) / (n * n), ct = sqrt(max(0.0, 1.0 - st2));
  float F = fresnel(ci, ct, 1.0, n), acc = 0.0, thr = 1.0 - F;
  d = normalize(d / n + nIn * (ci / n - ct));
  for (int b = 0; b < 7; b++) {
    float tMin = 1e9; vec3 nOut = vec3(0.0);
    for (int i = 0; i < MAXP; i++) { if (i >= nPlanes) break; vec4 q = planes[i]; float den = dot(q.xyz, d);
      if (den > 1e-5) { float t = (q.w - dot(q.xyz, p)) / den; if (t > 1e-4 && t < tMin) { tMin = t; nOut = q.xyz; } } }
    if (tMin > 1e8) break;
    p += d * tMin; thr *= exp(-sig * tMin);
    float c1 = dot(d, nOut), s2 = n * n * (1.0 - c1 * c1);
    if (s2 >= 1.0) { d = reflect(d, nOut); continue; }                // r\xE9flexion totale interne
    float c2 = sqrt(1.0 - s2), Fo = fresnel(c1, c2, n, 1.0);
    vec3 dOut = normalize(n * d + nOut * (c2 - n * c1));
    vec3 e = textureCube(env, toWorld(dOut)).rgb;
    acc += thr * (1.0 - Fo) * (ch == 0 ? e.r : ch == 1 ? e.g : e.b);
    thr *= Fo; d = reflect(d, nOut);
  }
  return acc;
}
void main() {
  vec3 nIn = normalize(cross(dFdx(vLocal), dFdy(vLocal))), d = normalize(vLocal - camLocal);
  if (dot(nIn, d) > 0.0) nIn = -nIn;
  float ci = -dot(d, nIn), F = fresnel(ci, sqrt(max(0.0, 1.0 - (1.0 - ci * ci) / (ior3.g * ior3.g))), 1.0, ior3.g);
  vec3 refl = textureCube(env, toWorld(reflect(d, nIn))).rgb * F;
  vec3 col = vec3(trace(vLocal, d, nIn, ior3.r, sigma.r, 0), trace(vLocal, d, nIn, ior3.g, sigma.g, 1), trace(vLocal, d, nIn, ior3.b, sigma.b, 2));
  gl_FragColor = vec4((col + refl) * envGain, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function tp(i,t,e,n){if(t.look!=="facet"){let d=new de(i,ih(t,e));return d.material.userData.rays&&(d.onBeforeRender=(_,M,m)=>{let p=d.material.userData.shader;if(!p)return;d.updateMatrixWorld();let v=new C().setFromMatrixPosition(d.matrixWorld),b=d.getWorldQuaternion(new On).invert(),S=new C(-6,14,10).normalize(),A=new C().setFromMatrixPosition(m.matrixWorld).sub(v).normalize();p.uniforms.hLocal.value.copy(S.add(A).normalize().applyQuaternion(b))}),d}let s=QM(i).slice(0,nh),r=Array.from({length:nh},(d,_)=>new Le(...s[_]||[0,1,0,-1e3])),o=new Xt(t.color),a={};o.getHSL(a);let c=a.s<.12&&a.l>.85,l=d=>c?.004:-Math.log(Math.max(.03,d))/(e*.85),u=t.disp/2,f=new Xn({vertexShader:tb,fragmentShader:eb,uniforms:{planes:{value:r},nPlanes:{value:s.length},env:{value:n},camLocal:{value:new C},ior3:{value:new C(t.ri-u,t.ri,t.ri+u)},sigma:{value:new C(l(o.r),l(o.g),l(o.b))},envGain:{value:1},rotW:{value:new te}}});f.toneMapped=!0;let h=new de(i,f);return h.onBeforeRender=(d,_,M)=>{h.updateMatrixWorld(),f.uniforms.rotW.value.setFromMatrix4(h.matrixWorld),f.uniforms.camLocal.value.setFromMatrixPosition(M.matrixWorld).applyMatrix4(h.matrixWorld.clone().invert())},h}var Ja={jaune:{color:15844455,rough:.12,density:15.5,label:"Or jaune 18 ct"},gris:{color:15001064,rough:.08,density:15.9,label:"Or gris 18 ct rhodi\xE9"},rose:{color:15643290,rough:.12,density:15.2,label:"Or rose 18 ct"},platine:{color:14277336,rough:.1,density:21.4,label:"Platine 950"},palladium:{color:13619147,rough:.11,density:12,label:"Palladium 950"},argent:{color:15987180,rough:.09,density:10.4,label:"Argent 925"}};var ch={stage:3,size:54,metal:"jaune",shankStyle:"fendu",profile:"confort",gem:"diamant",cut:"rond",center:6.5,setting:"griffes",prongs:4,halo:1,haloStone:1.3,accentGem:"diamant",accentCut:"rond",pave:!0,paveStone:1.2,accent:"grains",bottomW:2.2,topW:1.7,bottomT:1.8,topT:1.5};function nb(i,t,e,n){let s=Math.cos(t),r=Math.sin(t),o=a=>[e*Math.sign(s)*Math.abs(s)**(2/a),n*Math.sign(r)*Math.abs(r)**(2/a)];switch(i){case"rond":return o(2);case"carre":return o(9);case"plat":return o(10);case"demi-jonc":return r>=0?[e*Math.sign(s)*Math.abs(s)**.8,-n+2*n*r**.9]:[e*Math.sign(s)*Math.abs(s)**.2,-n];case"couteau":return r>=0?[e*Math.sign(s)*Math.abs(s)**.3,-n+2*n*(.3+.7*(1-Math.abs(s)))*Math.min(1,r*6)]:[e*Math.sign(s)*Math.abs(s)**.2,-n];default:return o(3.2)}}function sh(i,t,{th0:e=-Math.PI,th1:n=Math.PI,closed:s=!0,N:r=260,M:o=32}={}){let a=[],c=[],l=s?r:r+1;for(let h=0;h<l;h++){let d=e+h/r*(n-e),_=i(d),M=Math.sin(d),m=Math.cos(d);for(let p=0;p<o;p++){let[v,b]=nb(t,p/o*2*Math.PI,_.a,_.b),S=_.r+b;a.push(M*S+(_.dx||0),m*S+(_.dy||0),_.z+v)}}let u=r;for(let h=0;h<u;h++)for(let d=0;d<o;d++){let _=s?(h+1)%r:h+1,M=h*o+d,m=_*o+d,p=_*o+(d+1)%o,v=h*o+(d+1)%o;c.push(M,m,p,M,p,v)}if(!s)for(let[h,d]of[[0,!0],[r,!1]]){let _=0,M=0,m=0;for(let v=0;v<o;v++)_+=a[(h*o+v)*3],M+=a[(h*o+v)*3+1],m+=a[(h*o+v)*3+2];let p=a.length/3;a.push(_/o,M/o,m/o);for(let v=0;v<o;v++){let b=h*o+v,S=h*o+(v+1)%o;d?c.push(p,b,S):c.push(p,S,b)}}let f=new Ge;return f.setAttribute("position",new pe(a,3)),f.setIndex(c),f.computeVertexNormals(),f}function Ka(i,t,e,n){let s=new Rn,r=t.clone().sub(i),o=r.length(),a=new de(new Ci(e,e,o,14,1),n);return a.position.copy(i).add(t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),s.add(a,zn(i,e,n),zn(t,e,n)),s}function zn(i,t,e){let n=new de(new tr(t,16,12),e);return n.position.copy(i),n}function Za(i,t,e,n=!1){let s=new Hr(i,n),r=Math.max(48,i.length*4),o=12,a=new _a(s,r,t,o,n);if(!n){let c=Array.from(a.attributes.position.array),l=Array.from(a.index.array);for(let[f,h]of[[0,!0],[r,!1]]){let d=s.getPointAt(f?1:0),_=c.length/3;c.push(d.x,d.y,d.z);for(let M=0;M<o;M++){let m=f*(o+1)+M,p=m+1;h?l.push(_,m,p):l.push(_,p,m)}}let u=new Ge;return u.setAttribute("position",new pe(c,3)),u.setIndex(l),u.computeVertexNormals(),new de(u,e)}return new de(a,e)}var Zi=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function rh(i,t,e,n,s,r=0,o=1,a=0){let c=i.length,l=Math.round(r*c),u=Math.round(o*c),f=r===0&&o===1,h=[],d=[],_=v=>{let b=i[(v+c)%c],S=i[(v+1)%c],A=i[(v-1+c)%c],w=S.x-A.x,T=S.z-A.z,D=Math.hypot(w,T)||1;return[T/D,-w/D]},M=f?c:u-l+1;for(let v=0;v<M;v++){let b=l+v,S=i[b%c],[A,w]=_(b),T=Math.sign(A*S.x+w*S.z)||1,D=A*T,k=w*T;h.push(S.x-D*a,n,S.z-k*a,S.x,e,S.z,S.x+D*t,e,S.z+k*t,S.x+D*t,n,S.z+k*t)}let m=f?c:M-1;for(let v=0;v<m;v++)for(let b=0;b<4;b++){let S=(v+1)%M,A=v*4+b,w=v*4+(b+1)%4,T=S*4+b,D=S*4+(b+1)%4;d.push(A,T,w,w,T,D)}if(!f)for(let[v,b]of[[0,!0],[M-1,!1]]){let S=v*4;b?d.push(S,S+1,S+2,S,S+2,S+3):d.push(S,S+2,S+1,S,S+3,S+2)}let p=new Ge;return p.setAttribute("position",new pe(h,3)),p.setIndex(d),p.computeVertexNormals(),new de(p,s)}function ep(i,t,e){let n=i.length;return i.map((s,r)=>{let o=i[(r+1)%n],a=i[(r-1+n)%n],c=o.x-a.x,l=o.z-a.z,u=Math.hypot(c,l)||1,f=l/u,h=-c/u;return f*s.x+h*s.z<0&&(f=-f,h=-h),new C(s.x+f*t,e,s.z+h*t)})}function ib(i,t){let e=i.length,n=i.map((a,c)=>a.distanceTo(i[(c+1)%e])),s=n.reduce((a,c)=>a+c,0),r=Math.max(3,Math.floor(s/t)),o=[];for(let a=0;a<r;a++){let c=a/r*s,l=0;for(;c>n[l];)c-=n[l],l++;o.push(i[l].clone().lerp(i[(l+1)%e],c/n[l]))}return o}var oh=new Map;var sb=i=>({...i,topT:i.shankStyle==="chevaliere"?2.4:i.topT});function rp(i,t){let e=ao(i==="briolette"?"poire":i),n=Ya(e,t),{crown:s,pav:r,poly:o,L:a}=n.userData;return{cut:e,geo:n,crown:s,pav:e.style==="pearl"?t*.18:r,poly:o,w:t,L:a}}function rb(i){let t=sb(i),e=t.thick||0,n=t.head||{},s=t.size/Math.PI/2,r=t.setting==="invisible",o=rp(r?"princesse":t.cut,t.center),a=r?o.pav/3:o.pav,c=(o.w+o.L)/2,l=s+t.topT+e,u=l+a+.35,f=l-.2,h=Math.min(1.5,.3*Math.min(o.w,o.L))*(n.bottom||1),d=u-.45*a,_=Yn(o.poly,64).map(T=>new C(T[0]*o.w/2,0,T[1]*o.L/2)),M=["clos","clos-ras","invisible"].includes(t.setting),m=Math.max(.45,.06*c)*(t.setting==="clos-ras"?1.6:1),p=t.haloStone,v=.45*p+e/2,b=[];for(let T=0;T<(t.noHead||["eternite","toi-et-moi"].includes(t.shankStyle)?0:t.halo);T++){let D=(M?m:0)+.12+p/2+.05+T*(p+.1),k=u-.3-T*.25;b.push({ring:ep(_,D,k),stoneY:k,frameY:k-.35*p})}let S=b.length?b[b.length-1].ring:ep(_,M?m:.6,0),A=Math.max(...S.map(T=>Math.hypot(T.x,T.z)))+(b.length?v:0),w=new C(...n.off||[0,0,0]);return{cfg:t,rin:s,S:o,pd:a,d:c,top:l,headY:u,lowY:f,lowR:h,railY:d,outline:_,bezel:M,e:m,halos:b,haloTube:v,outerR:A,off:w,t:e}}function lh(i,t,e){let n=ao(i),s=n.outline(),r;return n.corners&&s.length<=8?r=[4]:t==="couronne"?r=[6,8,10]:r=[3,4,5,6,8].filter(a=>a>=Math.max(3,(n.points||[]).length)),{count:r.includes(e)?e:r.reduce((a,c)=>Math.abs(c-e)<Math.abs(a-e)?c:a,r[0]),choices:r,fixed:r.length===1}}function np(i,t,e){let n=i.poly,s=o=>Math.atan2(o[1],o[0]);if(i.cut.corners&&n.length<=8)return[[1,1],[-1,1],[1,-1],[-1,-1]].map(([o,a])=>({p:eh(n,o*i.w,a*i.L),v:n.length<=4||e==="griffes-v"}));let r=Yn(n,t,Math.PI/t).map(o=>({p:o,v:e==="griffes-v"}));for(let o of i.cut.points||[]){let a=eh(n,o[0],o[1]),c=-1,l=1e9;r.forEach((u,f)=>{if(u.tip)return;let h=Math.abs(s(u.p)-s(a));h=Math.min(h,2*Math.PI-h),h<l&&(l=h,c=f)}),c>=0&&(r[c]={p:a,v:!0,tip:!0})}return r}function ip(i,t,e){let{metal:n}=t,s=i.H||{},r=i.t||0,o=i.S,a=i.setting,c=new C(...s.stoneOff||[0,0,0]),l=$a(i.gem),u=o.cut.style==="pearl",f=[];if(a==="invisible"){let v=o.w/3,b=Ya(ao("princesse"),v),S=b.userData.pav;for(let T=-1;T<=1;T++)for(let D=-1;D<=1;D++){let k=t.stone(b,l,v);k.position.set(T*v,i.girdleY,D*v).add(c),e(k,1,"gem",i.label+" \xB7 pierre",`stone:${i.id}`),f.push(v)}let A=i.girdleY-.1*S-.05,w=o.w/2;for(let T of[-.5,.5])e(Ka(new C(T*v,A,-w),new C(T*v,A,w),.18,n),1,"metal",i.label+" \xB7 treillis",`top:${i.id}`),e(Ka(new C(-w,A,T*v),new C(w,A,T*v),.18,n),1,"metal",i.label+" \xB7 treillis",`top:${i.id}`)}else{let v=t.stone(o.geo,l,o.w);v.position.set(0,i.girdleY,0).add(c),e(v,1,"gem",i.label+" \xB7 pierre",`stone:${i.id}`),f.push(o.w)}let h=(v,b)=>i.outline.map(S=>new C(S.x*v,b,S.z*v)),d=v=>new C(v[0]*o.w/2,0,v[1]*o.L/2),_=.82*(s.top||1),M=(s.prongR||.36)+r/2;if(u){let v=o.w/2,b=i.girdleY-.6*v,S=Math.sqrt(v*v-(.6*v)**2),A=i.outline.map(w=>new C(w.x/(o.w/2)*S,b,w.z/(o.L/2)*S));return e(rh(A,.4+r/2,i.lowY,b+.15,n),1,"metal",i.label+" \xB7 coupelle",`top:${i.id}`),f}if(a==="tension")return f;let m=()=>e(new de(new Gr(i.lowR,.32+r/2,14,64),n).rotateX(Math.PI/2).translateZ(-i.lowY),1,"metal",i.label+" \xB7 rail bas",`low:${i.id}`),p=(v,b)=>{let S=v.clone().setY(0).normalize(),A=S.clone().multiplyScalar(i.lowR).setY(i.lowY);e(Za([A,A.clone().lerp(v,.5).addScaledVector(S,.15),v],M,n).add(zn(A,M,n),zn(v,M,n)),1,"metal",i.label+" \xB7 montant",b)};if(a==="illusion"){let v=o.w/2,b=i.girdleY,S=new ma([new xt(v*.55,b-.1),new xt(v*1.75,b-.3),new xt(v*1.75,b-.75),new xt(v*.5,b-.95),new xt(v*.55,b-.1)],12);e(new de(S,t.facetMetal),1,"metal",i.label+" \xB7 plaque miroir",`top:${i.id}`);for(let A=0;A<4;A++){let w=i.outline[A*16+8];e(zn(w.clone().addScaledVector(w.clone().normalize(),.05).setY(b+.12),.2+r/2,n),1,"metal",i.label+" \xB7 grain",`prong:${i.id}`)}m();for(let A=0;A<4;A++){let w=A*Math.PI/2;p(new C(Math.cos(w)*v*1.2,b-.6,Math.sin(w)*v*1.2),`prong:${i.id}`)}}else if(a==="clos"||a==="clos-ras"||a==="invisible"){let v=a==="invisible"?o.crown/3:o.crown,b=a==="invisible"?o.pav/3:o.pav,S=i.girdleY+v*(a==="clos-ras"?.15:.35),A=i.girdleY-Math.min(1.2,.4*b)-(a==="invisible"?.3:0);e(rh(i.outline.map(w=>w.clone().add(c.clone().setY(0))),i.e+r/2,A,S,n,0,1,.3),1,"metal",i.label+" \xB7 serti clos",`top:${i.id}`),m();for(let w of np(o,4,"griffes"))p(d(w.p).addScaledVector(d(w.p).normalize(),i.e/2).setY(A+.1),`prong:${i.id}`)}else{m();let v=np(o,lh(o.cut.id,a,i.prongs).count,a),b=h(_,i.railY);if(a==="couronne"){let S=v.map(w=>Math.atan2(w.p[1]*o.L,w.p[0]*o.w)),A=i.girdleY-.35;b=b.map(w=>{let T=Math.atan2(w.z,w.x),D=Math.max(...S.map(k=>{let y=Math.abs(T-k);return y=Math.min(y,2*Math.PI-y),Math.exp(-((y/.32)**2))}));return w.setY(i.railY+(A-i.railY)*D)})}if(e(Za(b,.3+r/2,n,!0),1,"metal",i.label+" \xB7 rail haut",`top:${i.id}`),a==="demi-clos"){let S=i.girdleY+o.crown*.35;for(let[A,w]of[[.15,.35],[.65,.85]])e(rh(i.outline,i.e*.8+r/2,i.railY-.3,S,n,A,w,.3),1,"metal",i.label+" \xB7 demi-clos",`top:${i.id}`);for(let A of[16,48])p(i.outline[A].clone().addScaledVector(i.outline[A].clone().normalize(),i.e*.4).setY(i.railY-.2),`prong:${i.id}`);for(let A of[0,32])p(i.outline[A].clone().multiplyScalar(_).setY(i.railY),`prong:${i.id}`)}else v.forEach((S,A)=>{let w=(s.prong||{})[A+1]||{},T=w.len||s.len||1,D=w.bend??s.bend??0,k=(w.r||0)+(w.r?r/2:M)*(S.v?1.2:1),y=d(S.p),E=y.clone().normalize(),N=new C(-E.z,0,E.x),L=a==="griffes-doubles"?[-.45,.45]:[0];for(let U of L){let z=y.clone().addScaledVector(N,U),B=z.clone().normalize(),X=B.clone().multiplyScalar(i.lowR).setY(i.lowY),V=z.clone().multiplyScalar(_).setY(i.railY),nt=.3*(T-1),rt=z.clone().addScaledVector(B,.08-nt).setY(i.girdleY+.22+.25*(T-1)).add(c),ht=[X,X.clone().lerp(V,.5).addScaledVector(B,D),V,V.clone().lerp(rt,.5).addScaledVector(B,D*.7),rt],Dt=new Rn;if(Dt.add(Za(ht,k,n),zn(X,k,n)),a==="griffe-aigle"){let Bt=rt.clone().addScaledVector(B,-.7).setY(rt.y+.12),Z=new de(new ga(k,rt.distanceTo(Bt),12),n);Z.position.copy(rt).lerp(Bt,.5),Z.quaternion.setFromUnitVectors(new C(0,1,0),Bt.clone().sub(rt).normalize()),Dt.add(zn(rt,k,n),Z)}else S.v?Dt.add(zn(rt.clone().addScaledVector(N,.28),k+.04,n),zn(rt.clone().addScaledVector(N,-.28),k+.04,n),zn(rt,k+.02,n)):Dt.add(zn(rt,k+.06,n));e(Dt,1,"metal",`${i.label} \xB7 griffe ${A+1}`,`prong:${i.id}:${A+1}`)}})}if(i.halos&&i.halos.length){for(let S of i.halos)e(Za(S.ring.map(A=>A.clone().setY(S.frameY)),i.haloTube,n,!0),1,"metal",i.label+" \xB7 si\xE8ge de halo",`halo:${i.id}`);let v=i.halos[i.halos.length-1],b=Math.max(4,i.prongs);for(let S=0;S<b;S++){let A=Math.round((S+.5)/b*64+8)%64,w=["clos","clos-ras","invisible"].includes(a)?i.outline[A].clone().multiplyScalar(1).setY(v.frameY):i.outline[A].clone().multiplyScalar(_*.95).setY(i.railY);e(Ka(w,v.ring[A].clone().setY(v.frameY),.34+r/2,n),1,"metal",i.label+" \xB7 pont de halo",`halo:${i.id}`)}}return f}function op(i,t){let e=rb(i),n=e.cfg,s=new Rn,r=[],o=e.t,a=n.select||[],c=n.shankStyle,l=s,u=(L,U,z,B,X="")=>{if(U>n.stage)return;let V=a.some(nt=>X.startsWith(nt));L.traverse(nt=>{if(nt.isMesh){if(nt.userData.overlay){V&&(nt.visible=!1);return}r.push({mesh:nt,stage:U,kind:z,name:B,tag:X,picked:V}),V&&(nt.material=z==="gem"?t.selGem:t.sel)}}),l.add(L)},{metal:f}=t,h=[],d=$a(n.accentGem),_=n.noHead||c==="eternite"||c==="toi-et-moi",M=new Rn;M.position.copy(e.off),s.add(M);let m=c==="tension"?"tension":n.setting;_||(l=M,h.push(...ip({id:"main",label:"Chaton central",S:e.S,gem:n.gem,setting:m,prongs:n.prongs,girdleY:e.headY,lowY:e.lowY,lowR:e.lowR,railY:e.railY,outline:e.outline,halos:e.halos,haloTube:e.haloTube,t:o,H:n.head,top:e.top,e:e.e},t,u)),l=s);let p=n.follow!==!1,v=(n.shankBend||0)+(c==="croise"?2.4:c==="toi-et-moi"?1.4:0),b={droit:[2,2,1.7,1.7],inverse:[1.8,2.6,1.8,1.6]}[c]||[n.bottomW,n.topW,n.bottomT,n.topT],S={fendu:[-1,1],torsade:[-1,1],double:[-1,1]}[c]||[0],A=c==="tension"?(()=>{let L=Math.min(e.outline[16].x,-e.outline[48].x)-.1;return{th:Math.atan2(L,e.headY),rEnd:Math.hypot(e.headY,L)}})():null,w=[];for(let L of S){let U=B=>{let X=Math.atan2(Math.sin(B),Math.cos(B)),V=1-Math.abs(X)/Math.PI,nt=Math.abs(X),rt=(b[0]+(b[1]-b[0])*V+o)/2,ht=(b[2]+(b[3]-b[2])*V+o)/2;if(c==="chevaliere"){let st=Zi(1-nt/.9);rt+=(4.6-rt)*st,ht+=(1.2-ht)*st}if((c==="torsade"||c==="double")&&(rt=.72+o/2,ht=.72+o/2),c==="epaule"){let st=[.32,.5,.68].reduce((vt,yt)=>vt+Zi((yt-nt)/.035+.5),0);rt+=.16*st,ht+=.11*st}let Dt=p?Zi(1-nt/1.2):0,Bt=nt<=Math.PI/2?v*Math.sin(2*X):0,Z={a:rt,b:ht,dx:e.off.x*Dt,dy:e.off.y*Dt,z:e.off.z*Dt+Bt,r:e.rin+ht};if(c==="vague"&&(Z.z+=.9*Math.sin(6*X)*(1-Zi(1-nt/.6))),c==="cathedrale"&&(Z.r+=Zi(1-nt/.75)*(e.railY-e.rin-ht)),c==="fendu"){let st=1-Zi(nt/1.25);Z.r+=Zi(1-nt/.6)*(e.railY-e.rin-ht),Z.z+=L*st*e.outline.reduce((vt,yt)=>Math.max(vt,Math.abs(yt.z)),0)*.82}if(c==="torsade"){let vt=7*X;Z.z+=L*.5*Math.cos(vt),Z.r+=L*.5*.7*Math.sin(vt)}if(c==="double"&&(Z.z+=L*Math.min(1.3,e.lowR*.9)),A){let st=Zi(1-(nt-A.th)/.8);Z.r+=st*(A.rEnd-e.rin-ht)}return Z},z=A?sh(U,n.profile,{th0:A.th,th1:2*Math.PI-A.th,closed:!1}):sh(U,n.profile);u(new de(z,f),2,"metal",S.length>1?"Branche du corps":"Corps","shank"),w.push(U)}let T=(L,U)=>{let z=L(U),B=new C(Math.sin(U),Math.cos(U),0);return{p:z,n:B,top:B.clone().multiplyScalar(z.r+z.b).add(new C(z.dx,z.dy,z.z))}},D=c==="toi-et-moi"&&!(n.sides||[]).length?[{th:-.3,d:n.center*.8,cut:n.cut,gem:n.gem,label:"Chaton 1"},{th:.3,d:n.center*.8,cut:n.cut2||n.cut,gem:n.gem2||n.gem,label:"Chaton 2"}]:n.sides||[];D.forEach((L,U)=>{let z=w.map(Z=>T(Z,L.th)),B=z[0].n,X=z.reduce((Z,st)=>Z.add(st.top),new C).multiplyScalar(1/z.length),V=z.length>1?z[0].top.distanceTo(z[1].top)/2+.25:0,nt=rp(L.cut||"rond",L.d),rt=nt.pav,ht=new Rn;ht.quaternion.setFromUnitVectors(new C(0,1,0),B),ht.position.copy(X).add(new C(...L.off||[0,0,0])),s.add(ht),l=ht;let Dt=rt+.35+o,Bt=Yn(nt.poly,64).map(Z=>new C(Z[0]*nt.w/2,0,Z[1]*nt.L/2));ip({id:"side"+(U+1),label:L.label||`Chaton ${U+2}`,S:nt,gem:L.gem||n.gem,setting:L.setting||"griffes",prongs:L.prongs||4,girdleY:Dt,lowY:-.2,lowR:Math.max(V,Math.min(nt.w,nt.L)*.22*(L.bottom||1)),railY:Dt-.45*rt,outline:Bt,t:o,H:L,top:0,e:Math.max(.4,.06*nt.w)},t,u),h.push(L.d),l=s});let k=ao(n.accentCut||"rond"),y=L=>{let U=k.id+L;return oh.has(U)||oh.set(U,Ya(k,L)),oh.get(U)},E=L=>t.stone(y(L),d,L);for(let L of e.halos){let U=n.haloStone,z=ib(L.ring,U+.14);l=M,z.forEach((B,X)=>{let V=E(U);V.position.copy(B);let nt=z[(X+1)%z.length];V.rotation.y=-Math.atan2(nt.z-B.z,nt.x-B.x),u(V,3,"gem","Pierre de halo",`halostone:${X}`),h.push(U);let rt=z[(X+1)%z.length];u(zn(B.clone().lerp(rt,.5).setY(L.stoneY+.1),.22,f),3,"metal","Grain de halo","halograin")}),l=s}let N=c==="eternite";if(n.pave||N){let L=n.accent==="micro",U=n.accent==="etoile",z=L?.8:k.id==="baguette"?n.paveStone*.6:n.paveStone,B=z+(k.id==="rond"?.1:.02),X=B/(e.rin+n.topT+o),V=L?[-.42,.42]:[0];for(let nt of w.slice(0,c==="torsade"?1:w.length))for(let rt of N?[1]:[-1,1]){let ht=N?-Math.PI+.001:.05;if(A&&(ht=Math.max(ht,A.th+.12)),!N)for(;ht<1.2;){let st=T(nt,rt*ht).top;if(Math.hypot(st.x-e.off.x,st.z-e.off.z)-z/2>e.outerR+.25)break;ht+=.01}let Dt=N?Math.PI-X/2:1.05,Bt=st=>D.every(vt=>Math.abs(st-vt.th)*(e.rin+n.topT)>vt.d/2+z/2+.6),Z=[];for(;ht<Dt;ht+=X)Bt(rt*ht)&&Z.push(rt*ht);if(Z.forEach((st,vt)=>{let{n:yt,top:Ht}=T(nt,st);for(let Kt of V){let Jt=E(z);if(Jt.position.copy(Ht).add(new C(0,0,Kt)).addScaledVector(yt,U?-y(z).userData.crown-.02:-.12*z),Jt.quaternion.setFromUnitVectors(new C(0,1,0),yt),u(Jt,3,"gem","Pierre d\u2019accompagnement","pavestone"),h.push(z),U){let Wt=new de(new Gr(z/2+.02,.07,8,32),f);Wt.position.copy(Ht),Wt.quaternion.setFromUnitVectors(new C(0,0,1),yt),u(Wt,3,"metal","Serti \xE9toil\xE9","grain");let G=new C(Math.cos(st),-Math.sin(st),0),ze=new C(0,0,1);for(let ee=0;ee<6;ee++){let se=ee*Math.PI/3,zt=G.clone().multiplyScalar(Math.cos(se)).addScaledVector(ze,Math.sin(se)),_e=new de(new Gi(.5,.06,.07),t.facetMetal);_e.position.copy(Ht).addScaledVector(zt,z/2+.3),_e.quaternion.setFromRotationMatrix(new ie().makeBasis(zt,yt,zt.clone().cross(yt))),u(_e,3,"metal","Serti \xE9toil\xE9","grain")}}}let kt=[st-rt*X/2];vt===Z.length-1&&!N&&kt.push(st+rt*X/2);for(let Kt of kt){let Jt=T(nt,Kt).top;if(n.accent==="barrette")u(Ka(Jt.clone().add(new C(0,0,-z/2-.1)),Jt.clone().add(new C(0,0,z/2+.1)),.16,f),3,"metal","Barrette","grain");else if(n.accent!=="rail"&&!U)for(let Wt of L?[-.84,0,.84]:[-.38,.38])u(zn(Jt.clone().add(new C(0,0,Wt)),L?.2:.25,f),3,"metal","Grain","grain")}}),n.accent==="rail"&&Z.length){let st=Math.min(Z[0],Z[Z.length-1])-X/2,vt=Math.max(Z[0],Z[Z.length-1])+X/2;for(let yt of[-1,1]){let Ht=kt=>{let Kt=nt(kt);return{...Kt,a:.16+o/4,b:.3,r:Kt.r+Kt.b+.05,z:Kt.z+yt*(z/2+.12)}};u(new de(sh(Ht,"confort",N?{}:{th0:st,th1:vt,closed:!1,N:80,M:16}),f),3,"metal","Rail","grain")}}}}return s.updateMatrixWorld(!0),{group:s,parts:r,stones:h,G:e,head:M,splitGap:c==="fendu"?2*e.outline.reduce((L,U)=>Math.max(L,Math.abs(U.z)),0)*.82:0}}function ob(i){i.updateWorldMatrix(!0,!1);let t=i.geometry.clone().applyMatrix4(i.matrixWorld);if(!t.index){let e=t.attributes.position.count;t.setIndex([...Array(e).keys()])}return t.computeBoundingBox(),{g:t,bvh:new ro(t),box:t.boundingBox}}var ab=new C(.317,.837,.446).normalize();function cb(i,t){return i.raycast(new Ri(t,ab),hn).length%2===1}function sp(i,t,e){let n=i.g.attributes.position,s=Math.max(1,Math.floor(n.count/600)),r=new C,o={};for(let a=0;a<n.count;a+=s)if(r.fromBufferAttribute(n,a),!(!t.box.containsPoint(r)&&t.box.distanceToPoint(r)>e)&&(t.bvh.closestPointToPoint(r,o)&&o.distance<=e||cb(t.bvh,r)))return!0;return!1}function uh(i,t=.02){let e=i.map(c=>ob(c.mesh)),n=i.map((c,l)=>l),s=c=>n[c]===c?c:n[c]=s(n[c]);for(let c=0;c<i.length;c++)for(let l=c+1;l<i.length;l++)s(c)===s(l)||!e[c].box.clone().expandByScalar(t).intersectsBox(e[l].box)||(sp(e[c],e[l],t)||sp(e[l],e[c],t))&&(n[s(c)]=s(l));let r={};i.forEach((c,l)=>{let u=s(l);r[u]=(r[u]||0)+1});let o=Object.entries(r).sort((c,l)=>l[1]-c[1])[0][0],a=i.map((c,l)=>({...c,i:l})).filter(c=>String(s(c.i))!==o);return{total:i.length,blocks:Object.keys(r).length,floating:a,W:e}}function lb(){let i=new Vr;i.add(new de(new Gi(60,60,60),new ri({color:3815998,side:nn})));let t=(r,o,a,c,l,u)=>{let f=new de(new us(r,o),new ri({color:new Xt(1,1,1).multiplyScalar(u),side:hn}));f.position.set(a,c,l),f.lookAt(0,0,0),i.add(f)};for(let r=0;r<12;r++){let o=r/12*Math.PI*2;t(3.5,3.5,13*Math.cos(o),25,13*Math.sin(o),r%3?2.2:5)}t(6,26,-28,6,10,3.5),t(6,26,28,6,-6,2.8),t(20,4,0,2,29,2),t(5,5,18,18,18,8),t(4,4,-16,20,-16,7);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<140;r++){let o=n()*Math.PI*2,a=.15+n()*1.25,c=27,l=n()<.5?.05:2+n()*9,u=2+n()*4;t(u,u,c*Math.sin(a)*Math.cos(o),c*Math.cos(a),c*Math.sin(a)*Math.sin(o),l)}let s=new de(new us(60,60),new ri({color:10132122}));return s.rotation.x=-Math.PI/2,s.position.y=-29,i.add(s),i}var ah=null;function ub(){if(ah)return ah;let i=new la({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});i.setPixelRatio(2),i.toneMapping=du,i.toneMappingExposure=1,i.outputColorSpace=Hn;let t=lb(),e=new Qs(i),n=e.fromScene(t,.02,.1,100,{size:512}).texture;e.dispose();let s=new zr(512,{type:ms});return new Br(.1,100,s).update(i,t),ah={r:i,env:n,cube:s.texture}}function ap(i,t,e,{metal:n="jaune",bg:s=null}={}){let{r,env:o,cube:a}=ub();i.width=t*2,i.height=e*2;let c=new Vr;c.environment=o,s&&(c.background=new Xt(s));let l=new Xr(16777215,1.2);l.position.set(-6,14,10),c.add(l);let u=new Xr(16774374,.5);u.position.set(8,4,-6),c.add(u);let f=Ja[n]||Ja.jaune,h={metal:new Bn({color:f.color,metalness:1,roughness:f.rough,clearcoat:.35,clearcoatRoughness:.06,envMapIntensity:1.15}),gem:ih($a("diamant"),1.3),stone:(_,M,m)=>tp(_,M,m,a),facetMetal:null,float:new Wr({color:16726843,emissive:8392720,roughness:.4}),sel:new Bn({color:9225471,emissive:1458286,metalness:.7,roughness:.25,envMapIntensity:1}),selGem:new Bn({color:11129599,emissive:1920901,metalness:.8,roughness:.05,flatShading:!0})};return h.facetMetal=h.metal.clone(),h.facetMetal.flatShading=!0,{r,scene:c,mats:h,w:t,h:e,draw:_=>{r.setSize(t,e,!1),r.setClearColor(0,0),r.render(c,_);let M=i.getContext("2d");M.clearRect(0,0,i.width,i.height),M.drawImage(r.domElement,0,0,i.width,i.height)}}}var hb=window.Android||{onReady(){},onState(){},onPick(){},onMove(){},onReport(){},onFile(){},onViews(){},onError:i=>console.error(i)},pn=(i,t)=>{try{hb[i](typeof t=="string"?t:JSON.stringify(t))}catch(e){console.error(e)}},Ae={...ch},$n={tool:"choisir",select:[],ambiance:"studio"},cp=!1,De=null,Te=null,lp=null,mn,Ln,on=null,pi=!0,up=0,dp=null,hh=cd({locateFile:i=>i}).then(i=>(i.setup(),dp=i,i));hh.catch(i=>pn("onError","fusion du m\xE9tal indisponible : "+i));var ja=()=>document.getElementById("view");function pp(){let i=ja();return[i.clientWidth||400,i.clientHeight||400]}function fb(){if(De&&lp===Ae.metal)return;let[i,t]=pp();De=ap(document.createElement("canvas"),i,t,{metal:Ae.metal}),lp=Ae.metal;let e=De.r.domElement;e.parentNode!==ja()&&(ja().innerHTML="",ja().appendChild(e)),e.style.width="100%",e.style.height="100%",e.style.touchAction="none",mn||(mn=new Mn(32,i/t,1,500),mn.position.set(42,26,32),Ln=new Aa(mn,e),Ln.target.set(0,3,0),Ln.enableDamping=!0,Ln.minDistance=12,Ln.maxDistance=140,Ln.addEventListener("change",()=>{pi=!0}),pb(e)),pi=!0}function Qa({check:i=!0}={}){fb(),Te&&(De.scene.remove(Te.group),db(Te.group)),Te=op({...Ae,select:$n.select},De.mats),De.scene.add(Te.group),mb(),pi=!0;let t=Te.G,e={};Te.stones.forEach(o=>{let a=o.toFixed(2);e[a]=(e[a]||0)+1});let n=new Se().setFromObject(Te.group),s=n.getSize(new C),r={parts:Te.parts.length,stones:e,rin:t.rin,headY:t.headY,splitGap:Te.splitGap,checking:i,size:[s.x,s.y,s.z],headWidth:Ae.noHead?0:2*t.outerR,headHeight:n.max.y-t.rin,prongs:lh(t.S.cut.id,Ae.setting,Ae.prongs)};pn("onState",r),i&&(clearTimeout(up),up=setTimeout(()=>{let o=uh(Te.parts);o.floating.forEach(a=>{a.mesh.material=De.mats.float}),pi=!0,pn("onState",{...r,checking:!1,total:o.total,floating:[...new Set(o.floating.map(a=>a.name))],floatingCount:o.floating.length})},30))}function db(i){i.traverse(t=>{t.isMesh&&t.geometry&&!t.geometry.userData.planes&&t.geometry.dispose()})}function mp(){if(requestAnimationFrame(mp),!De||(Ln&&Ln.update()&&(pi=!0),!pi))return;let[i,t]=pp();De.r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),De.r.setSize(i,t,!1),mn.aspect=i/t,mn.updateProjectionMatrix(),gp($n.ambiance),De.r.render(De.scene,mn),pi=!1}requestAnimationFrame(mp);window.addEventListener("resize",()=>{pi=!0});var hp={studio:[null,1,16777215],jour:[15922165,1.15,16774888],bougie:[1314056,.8,16757611],clair:[16250611,1.05,16777215]};function gp(i){let[t,e,n]=hp[i]||hp.studio;De.scene.background=t==null?null:new Xt(t),De.r.toneMappingExposure=e,De.scene.children.forEach(s=>{s.isDirectionalLight&&s.color.set(n)})}function pb(i){let t=new ya,e=new xt,n=null,s=null,r=o=>{let a=i.getBoundingClientRect();e.set((o.clientX-a.left)/a.width*2-1,-(o.clientY-a.top)/a.height*2+1),t.setFromCamera(e,mn)};i.addEventListener("pointerdown",o=>{if(n={x:o.clientX,y:o.clientY},!on)return;r(o);let a=t.intersectObjects(on.handles,!1)[0];if(!a)return;Ln.enabled=!1;let c=a.object.userData.axis,l=on.group.position.clone(),u=l.clone().project(mn),f=l.clone().add(c).project(mn),h=i.getBoundingClientRect(),d=new xt((f.x-u.x)*h.width/2,-(f.y-u.y)*h.height/2);s={axis:c,sv:d,start:[...on.value()],x:o.clientX,y:o.clientY,last:0},i.setPointerCapture(o.pointerId)}),i.addEventListener("pointermove",o=>{if(!s)return;let a=new xt(o.clientX-s.x,o.clientY-s.y),c=a.dot(s.sv)/Math.max(1e-6,s.sv.lengthSq()),l=$n.step||.05,u=Math.round(c/l)*l,f=s.start.map((d,_)=>+(d+s.axis.getComponent(_)*u).toFixed(3));on.set(f);let h=performance.now();h-s.last>90&&(s.last=h,Qa({check:!1}),pn("onMove",{path:on.path,value:f,final:!1}))}),i.addEventListener("pointerup",o=>{if(s){Ln.enabled=!0;let l=on.value();s=null,Qa(),pn("onMove",{path:on.path,value:l,final:!0});return}if(!n||Math.hypot(o.clientX-n.x,o.clientY-n.y)>8||!Te)return;r(o);let a=t.intersectObjects(Te.parts.map(l=>l.mesh),!1)[0],c=a&&Te.parts.find(l=>l.mesh===a.object);pn("onPick",c?{tag:c.tag,name:c.name}:{tag:"",name:""})})}function mb(){if(on&&(De.scene.remove(on.group),on=null),$n.tool!=="deplacer"||!$n.moveTarget||!Te)return;let i=$n.moveTarget,t=new Rn,e=[],n,s,r;if(i==="head")n=()=>Ae.head?.off||[0,0,0],s=o=>{Ae.head={...Ae.head||{},off:o}},r=()=>new C(...n()).add(new C(0,Te.G.headY,0));else if(i==="stone")n=()=>Ae.head?.stoneOff||[0,0,0],s=o=>{Ae.head={...Ae.head||{},stoneOff:o}},r=()=>new C(...Ae.head?.off||[0,0,0]).add(new C(...n())).add(new C(0,Te.G.headY,0));else if(i.startsWith("side")){let o=+i.slice(4)-1;n=()=>Ae.sides?.[o]?.off||[0,0,0],s=a=>{Ae.sides=Ae.sides.map((c,l)=>l===o?{...c,off:a}:c)},r=()=>{let a=Te.parts.find(c=>c.tag===`stone:side${o+1}`);return a?a.mesh.getWorldPosition(new C):new C}}else return;for(let[o,a]of[[[1,0,0],16734802],[[0,1,0],6279546],[[0,0,1],5217791]]){let c=new C(...o),l=new va(c,new C,4.6,a,1.2,.7);l.traverse(f=>{f.material&&(f.material.depthTest=!1,f.material.transparent=!0),f.renderOrder=10});let u=new de(new Ci(.7,.7,5,8),new ri({visible:!1}));u.position.copy(c.clone().multiplyScalar(2.6)),u.quaternion.setFromUnitVectors(new C(0,1,0),c),u.userData.axis=c,t.add(l,u),e.push(u)}t.position.copy(r()),De.scene.add(t),on={group:t,handles:e,path:i,value:()=>[...n()],set:o=>{s(o),t.position.copy(r())}}}function fp({shrink:i=0,sprue:t=!1}={}){let{Manifold:e,Mesh:n}=dp,s=[],r=a=>{let c=a.attributes.position,l=a.index?new Uint32Array(a.index.array):Uint32Array.from({length:c.count},(f,h)=>h),u=new n({numProp:3,vertProperties:new Float32Array(c.array),triVerts:l});u.merge(),s.push(new e(u))};for(let a of Te.parts)a.kind==="metal"&&(a.mesh.updateWorldMatrix(!0,!1),r(a.mesh.geometry.clone().applyMatrix4(a.mesh.matrixWorld)));if(t){let a=-Te.G.rin-.4,c=new Ci(1.25,1.25,8,24);c.translate(0,a-4,0),r(c)}let o=e.union(s);return i&&(o=o.scale([1+i,1+i,1+i])),o}function gb(i){let t=i.getMesh(),e=t.vertProperties,n=t.triVerts,s=n.length/3,r=t.numProp,o=new ArrayBuffer(84+s*50),a=new DataView(o),c="Gems of Rod - Studio CAO - mm";for(let d=0;d<c.length;d++)a.setUint8(d,c.charCodeAt(d));a.setUint32(80,s,!0);let l=new C,u=new C,f=new C,h=new C;for(let d=0;d<s;d++){l.fromArray(e,n[3*d]*r),u.fromArray(e,n[3*d+1]*r),f.fromArray(e,n[3*d+2]*r),h.subVectors(u,l).cross(f.clone().sub(l)).normalize();let _=84+d*50;[h,l,u,f].forEach((M,m)=>{a.setFloat32(_+m*12,M.x,!0),a.setFloat32(_+m*12+4,M.y,!0),a.setFloat32(_+m*12+8,M.z,!0)})}return o}var _b=i=>{let t=new Uint8Array(i),e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode.apply(null,t.subarray(n,n+32768));return btoa(e)};function _p(i,t,e,n=$n.ambiance){let s=De.r.getPixelRatio();De.r.setPixelRatio(1),De.r.setSize(i,t,!1);let r=e||mn.clone();r.aspect=i/t,r.updateProjectionMatrix();let o=on&&on.group.visible;on&&(on.group.visible=!1),gp(n),De.r.render(De.scene,r);let a=De.r.domElement.toDataURL("image/png");return on&&(on.group.visible=o),De.r.setPixelRatio(s),pi=!0,a.split(",")[1]}function xb(){let i=new Se().setFromObject(Te.group),t=Te.G,e=[],n=[["FACE",[0,0,60],[0,1,0]],["PROFIL",[60,0,0],[0,1,0]],["DESSUS",[0,60,.001],[0,0,-1]]],s=600,r=660,o=1.6;for(let[a,c,l]of n){let[u,f,h,d]=a==="FACE"?[i.min.x,i.max.x,i.min.y,i.max.y]:a==="PROFIL"?[-i.max.z,-i.min.z,i.min.y,i.max.y]:[i.min.x,i.max.x,-i.max.z,-i.min.z],_=(f-u)/2+o,M=(d-h)/2+o;_/M>s/r?M=_*r/s:_=M*s/r;let m=(u+f)/2,p=(h+d)/2,v=new js(m-_,m+_,p+M,p-M,-200,200);v.up.set(...l),v.position.set(...c),v.lookAt(0,0,0),v.updateProjectionMatrix();let b=_p(s,r,v,"clair"),S=(w,T,D)=>{let k=new C(w,T,D).project(v);return[(k.x+1)/2*s,(1-k.y)/2*r]},A=[];a==="FACE"&&(A=[{a:S(-t.rin,0,0),b:S(t.rin,0,0),t:"\xD8 "+(2*t.rin).toFixed(2)},{a:S(i.max.x+1.5,i.max.y,0),b:S(i.max.x+1.5,i.min.y,0),t:(i.max.y-i.min.y).toFixed(2),v:!0}]),a==="PROFIL"&&(A=[{a:S(0,i.max.y+1,i.min.z),b:S(0,i.max.y+1,i.max.z),t:(i.max.z-i.min.z).toFixed(2)},{a:S(0,i.min.y-1.2,-Ae.bottomW/2),b:S(0,i.min.y-1.2,Ae.bottomW/2),t:(+Ae.bottomW).toFixed(2)}]),a==="DESSUS"&&!Ae.noHead&&(A=[{a:S(-t.S.w/2,20,t.outerR+1.5),b:S(t.S.w/2,20,t.outerR+1.5),t:"pierre "+t.S.w.toFixed(2)+" \xD7 "+t.S.L.toFixed(2)}]),e.push({name:a,png:b,w:s,h:r,dims:A})}return e}window.cad={load(i){let t=JSON.parse(i);Ae={...ch,...t.cfg},$n={...$n,...t.view||{}},Qa(),cp||(cp=!0,this.camera("iso"))},setView(i){$n={...$n,...JSON.parse(i)},Te&&Qa({check:!1})},camera(i){let t={iso:[42,26,32],face:[0,4,62],profil:[62,4,0],dessus:[0,64,.01],tete:[16,20,18]}[i]||[42,26,32],e=new Se().setFromObject(Te.group),n=e.getCenter(new C),s=Math.max(2,e.getSize(new C).length()/2),r=Math.min(mn.fov,2*Math.atan(Math.tan(mn.fov*Math.PI/360)*(mn.aspect>0?mn.aspect:.6))*180/Math.PI)*Math.PI/360,o=Math.min(Ln.maxDistance,Math.max(Ln.minDistance,1.15*s/Math.sin(r)));mn.position.copy(n).add(new C(...t).normalize().multiplyScalar(o)),Ln.target.copy(n),Ln.update(),pi=!0},report(){hh.then(()=>this._report(),i=>pn("onError","rapport : "+i))},_report(){try{let i=uh(Te.parts),t=fp(),e=t.volume(),n=Ja[Ae.metal],s={};Te.parts.filter(r=>r.kind==="gem").forEach(r=>{let o=r.name;s[o]=(s[o]||0)+1}),pn("onReport",{volume:e,grams:e/1e3*n.density,density:n.density,metal:n.label,watertight:!0,triangles:t.numTri(),parts:i.total,floating:[...new Set(i.floating.map(r=>r.name))],stones:Te.stones,topT:Ae.topT+(Ae.thick||0),prongD:2*((Ae.head?.prongR||.36)+(Ae.thick||0)/2)})}catch(i){pn("onError","rapport : "+i)}},exportStl(i){hh.then(()=>this._exportStl(i),t=>pn("onError","export : "+t))},_exportStl(i){try{let t=JSON.parse(i||"{}"),e=fp({shrink:t.shrink?.015:0,sprue:!!t.sprue});pn("onFile",{kind:"stl",data:_b(gb(e)),triangles:e.numTri(),volume:e.volume()})}catch(t){pn("onError","export : "+t)}},render(i){let t=JSON.parse(i||"{}");pn("onFile",{kind:"png",purpose:t.purpose||"rendu",data:_p(t.w||1080,t.h||1350,null,t.ambiance||$n.ambiance)})},views(){try{pn("onViews",xb())}catch(i){pn("onError","vues : "+i)}}};pn("onReady",{version:1});})();
