(()=>{var jc="160";var Fd=0,Zh=1,Od=2;var Df=1,th=2,Ui=3,cs=0,In=1,nn=2;var os=0,dr=1,Yr=2,$h=3,Jh=4,Bd=5,Ss=100,zd=101,Hd=102,Kh=103,Qh=104,kd=200,Gd=201,Vd=202,Wd=203,oc=204,ac=205,Xd=206,qd=207,Yd=208,Zd=209,$d=210,Jd=211,Kd=212,Qd=213,jd=214,tp=0,ep=1,np=2,da=3,ip=4,sp=5,rp=6,op=7,Uf=0,ap=1,lp=2,as=0,cp=1,hp=2,up=3,fp=4,dp=5,pp=6;var Nf=300,gr=301,_r=302,lc=303,cc=304,Qa=306,Zr=1e3,pi=1001,hc=1002,xn=1003,jh=1004;var El=1005;var ei=1006,mp=1007;var $r=1008;var ls=1009,gp=1010,_p=1011,eh=1012,Ff=1013,is=1014,ss=1015,Jr=1016,Of=1017,Bf=1018,bs=1020,xp=1021,mi=1023,yp=1024,vp=1025,Ts=1026,xr=1027,nh=1028,zf=1029,Mp=1030,Hf=1031,kf=1033,bl=33776,Tl=33777,wl=33778,Al=33779,tu=35840,eu=35841,nu=35842,iu=35843,Gf=36196,su=37492,ru=37496,ou=37808,au=37809,lu=37810,cu=37811,hu=37812,uu=37813,fu=37814,du=37815,pu=37816,mu=37817,gu=37818,_u=37819,xu=37820,yu=37821,Rl=36492,vu=36494,Mu=36495,Sp=36283,Su=36284,Eu=36285,bu=36286;var pa=2300,ma=2301,Cl=2302,Tu=2400,wu=2401,Au=2402;var Vf=3e3,ws=3001,Ep=3200,bp=3201,Wf=0,Tp=1,ni="",gn="srgb",zi="srgb-linear",ih="display-p3",ja="display-p3-linear",ga="linear",en="srgb",_a="rec709",xa="p3";var Vs=7680;var Ru=519,wp=512,Ap=513,Rp=514,Xf=515,Cp=516,Pp=517,Lp=518,Ip=519,uc=35044,sh=35048;var Cu="300 es",fc=1035,Oi=2e3,ya=2001,hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fa=Math.PI/180,dc=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function Pu(i){return(i&i-1)===0&&i!==0}function pc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],m=n[7],h=n[2],g=n[5],M=n[8],w=s[0],y=s[3],_=s[6],P=s[1],T=s[4],F=s[7],W=s[2],z=s[5],G=s[8];return r[0]=o*w+a*P+l*W,r[3]=o*y+a*T+l*z,r[6]=o*_+a*F+l*G,r[1]=c*w+d*P+m*W,r[4]=c*y+d*T+m*z,r[7]=c*_+d*F+m*G,r[2]=h*w+g*P+M*W,r[5]=h*y+g*T+M*z,r[8]=h*_+g*F+M*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=d*o-a*c,h=a*l-d*r,g=c*r-o*l,M=e*m+n*h+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=m*w,t[1]=(s*c-d*n)*w,t[2]=(a*n-s*o)*w,t[3]=h*w,t[4]=(d*e-s*l)*w,t[5]=(s*r-a*e)*w,t[6]=g*w,t[7]=(n*l-c*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Ce;function qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=va("canvas");return i.style.display="block",i}var Lu={};function Vr(i){i in Lu||(Lu[i]=!0,console.warn(i))}var Iu=new Ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Du=new Ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[zi]:{transfer:ga,primaries:_a,toReference:i=>i,fromReference:i=>i},[gn]:{transfer:en,primaries:_a,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ja]:{transfer:ga,primaries:xa,toReference:i=>i.applyMatrix3(Du),fromReference:i=>i.applyMatrix3(Iu)},[ih]:{transfer:en,primaries:xa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Du),fromReference:i=>i.applyMatrix3(Iu).convertLinearToSRGB()}},Np=new Set([zi,ja]),Ze={enabled:!0,_workingColorSpace:zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Np.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Po[t].toReference,s=Po[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Po[i].primaries},getTransfer:function(i){return i===ni?ga:Po[i].transfer}};function pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Il(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ma=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=va("canvas")),Ws.width=t.width,Ws.height=t.height;let n=Ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pr(e[n]/255)*255):e[n]=pr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,Sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Bi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,Kn=class i extends hs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=ei,o=$r,a=mi,l=ls,c=i.DEFAULT_ANISOTROPY,d=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Bi(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===ws?gn:ni),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===gn?ws:Vf}set encoding(t){Vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ws?gn:ni}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Nf;Kn.DEFAULT_ANISOTROPY=1;var bn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],m=l[8],h=l[1],g=l[5],M=l[9],w=l[2],y=l[6],_=l[10];if(Math.abs(d-h)<.01&&Math.abs(m-w)<.01&&Math.abs(M-y)<.01){if(Math.abs(d+h)<.1&&Math.abs(m+w)<.1&&Math.abs(M+y)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,F=(g+1)/2,W=(_+1)/2,z=(d+h)/4,G=(m+w)/4,j=(M+y)/4;return T>F&&T>W?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=z/n,r=G/n):F>W?F<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),n=z/s,r=j/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=G/r,s=j/r),this.set(n,s,r,e),this}let P=Math.sqrt((y-M)*(y-M)+(m-w)*(m-w)+(h-d)*(h-d));return Math.abs(P)<.001&&(P=1),this.x=(y-M)/P,this.y=(m-w)/P,this.z=(h-d)/P,this.w=Math.acos((c+g+_-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Vr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ws?gn:ni),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ea=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gc=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],h=r[o+0],g=r[o+1],M=r[o+2],w=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m;return}if(a===1){t[e+0]=h,t[e+1]=g,t[e+2]=M,t[e+3]=w;return}if(m!==w||l!==h||c!==g||d!==M){let y=1-a,_=l*h+c*g+d*M+m*w,P=_>=0?1:-1,T=1-_*_;if(T>Number.EPSILON){let W=Math.sqrt(T),z=Math.atan2(W,_*P);y=Math.sin(y*z)/W,a=Math.sin(a*z)/W}let F=a*P;if(l=l*y+h*F,c=c*y+g*F,d=d*y+M*F,m=m*y+w*F,y===1-a){let W=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=W,c*=W,d*=W,m*=W}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[o],h=r[o+1],g=r[o+2],M=r[o+3];return t[e]=a*M+d*m+l*g-c*h,t[e+1]=l*M+d*h+c*m-a*g,t[e+2]=c*M+d*g+a*h-l*m,t[e+3]=d*M-a*m-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),m=a(r/2),h=l(n/2),g=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=h*d*m+c*g*M,this._y=c*g*m-h*d*M,this._z=c*d*M+h*g*m,this._w=c*d*m-h*g*M;break;case"YXZ":this._x=h*d*m+c*g*M,this._y=c*g*m-h*d*M,this._z=c*d*M-h*g*m,this._w=c*d*m+h*g*M;break;case"ZXY":this._x=h*d*m-c*g*M,this._y=c*g*m+h*d*M,this._z=c*d*M+h*g*m,this._w=c*d*m-h*g*M;break;case"ZYX":this._x=h*d*m-c*g*M,this._y=c*g*m+h*d*M,this._z=c*d*M-h*g*m,this._w=c*d*m+h*g*M;break;case"YZX":this._x=h*d*m+c*g*M,this._y=c*g*m+h*d*M,this._z=c*d*M-h*g*m,this._w=c*d*m-h*g*M;break;case"XZY":this._x=h*d*m-c*g*M,this._y=c*g*m-h*d*M,this._z=c*d*M+h*g*m,this._w=c*d*m+h*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],m=e[10],h=n+a+m;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),m=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=o*m+this._w*h,this._x=n*m+this._x*h,this._y=s*m+this._y*h,this._z=r*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*d,this.y=n+l*d+a*c-r*m,this.z=s+l*m+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new k,Uu=new ii,ki=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Io.subVectors(this.max,Ur),Xs.subVectors(t.a,Ur),qs.subVectors(t.b,Ur),Ys.subVectors(t.c,Ur),Qi.subVectors(qs,Xs),ji.subVectors(Ys,qs),_s.subVectors(Xs,Ys);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!Nl(e,Xs,qs,Ys,Io)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,Xs,qs,Ys,Io))?!1:(Do.crossVectors(Qi,ji),e=[Do.x,Do.y,Do.z],Nl(e,Xs,qs,Ys,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new k,new k,new k,new k,new k,new k,new k,new k],ui=new k,Lo=new ki,Xs=new k,qs=new k,Ys=new k,Qi=new k,ji=new k,_s=new k,Ur=new k,Io=new k,Do=new k,xs=new k;function Nl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),d=n.dot(xs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Bp=new ki,Nr=new k,Fl=new k,Gi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Fl)),this.expandByPoint(Nr.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new k,Ol=new k,Uo=new k,ts=new k,Bl=new k,No=new k,zl=new k,Kr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=ts.dot(this.direction),l=-ts.dot(Uo),c=ts.lengthSq(),d=Math.abs(1-o*o),m,h,g,M;if(d>0)if(m=o*l-a,h=o*a-l,M=r*d,m>=0)if(h>=-M)if(h<=M){let w=1/d;m*=w,h*=w,g=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h<=-M?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c):h<=M?(m=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ol).addScaledVector(Uo,h),g}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Bl.subVectors(e,t),No.subVectors(n,t),zl.crossVectors(Bl,No);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);let l=a*this.direction.dot(No.crossVectors(ts,No));if(l<0)return null;let c=a*this.direction.dot(Bl.cross(ts));if(c<0||l+c>o)return null;let d=-a*ts.dot(zl);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(t,e,n,s,r,o,a,l,c,d,m,h,g,M,w,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,m,h,g,M,w,y)}set(t,e,n,s,r,o,a,l,c,d,m,h,g,M,w,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=d,_[10]=m,_[14]=h,_[3]=g,_[7]=M,_[11]=w,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=o*d,g=o*m,M=a*d,w=a*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=g+M*c,e[5]=h-w*c,e[9]=-a*l,e[2]=w-h*c,e[6]=M+g*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*d,g=l*m,M=c*d,w=c*m;e[0]=h+w*a,e[4]=M*a-g,e[8]=o*c,e[1]=o*m,e[5]=o*d,e[9]=-a,e[2]=g*a-M,e[6]=w+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*d,g=l*m,M=c*d,w=c*m;e[0]=h-w*a,e[4]=-o*m,e[8]=M+g*a,e[1]=g+M*a,e[5]=o*d,e[9]=w-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*d,g=o*m,M=a*d,w=a*m;e[0]=l*d,e[4]=M*c-g,e[8]=h*c+w,e[1]=l*m,e[5]=w*c+h,e[9]=g*c-M,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,g=o*c,M=a*l,w=a*c;e[0]=l*d,e[4]=w-h*m,e[8]=M*m+g,e[1]=m,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=g*m+M,e[10]=h-w*m}else if(t.order==="XZY"){let h=o*l,g=o*c,M=a*l,w=a*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=h*m+w,e[5]=o*d,e[9]=g*m-M,e[2]=M*m-g,e[6]=a*d,e[10]=w*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Hp)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),es.crossVectors(n,$n),es.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),es.crossVectors(n,$n)),es.normalize(),Fo.crossVectors($n,es),s[0]=es.x,s[4]=Fo.x,s[8]=$n.x,s[1]=es.y,s[5]=Fo.y,s[9]=$n.y,s[2]=es.z,s[6]=Fo.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],m=n[5],h=n[9],g=n[13],M=n[2],w=n[6],y=n[10],_=n[14],P=n[3],T=n[7],F=n[11],W=n[15],z=s[0],G=s[4],j=s[8],L=s[12],O=s[1],tt=s[5],lt=s[9],Ct=s[13],X=s[2],et=s[6],rt=s[10],_t=s[14],pt=s[3],ht=s[7],Mt=s[11],Tt=s[15];return r[0]=o*z+a*O+l*X+c*pt,r[4]=o*G+a*tt+l*et+c*ht,r[8]=o*j+a*lt+l*rt+c*Mt,r[12]=o*L+a*Ct+l*_t+c*Tt,r[1]=d*z+m*O+h*X+g*pt,r[5]=d*G+m*tt+h*et+g*ht,r[9]=d*j+m*lt+h*rt+g*Mt,r[13]=d*L+m*Ct+h*_t+g*Tt,r[2]=M*z+w*O+y*X+_*pt,r[6]=M*G+w*tt+y*et+_*ht,r[10]=M*j+w*lt+y*rt+_*Mt,r[14]=M*L+w*Ct+y*_t+_*Tt,r[3]=P*z+T*O+F*X+W*pt,r[7]=P*G+T*tt+F*et+W*ht,r[11]=P*j+T*lt+F*rt+W*Mt,r[15]=P*L+T*Ct+F*_t+W*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],m=t[6],h=t[10],g=t[14],M=t[3],w=t[7],y=t[11],_=t[15];return M*(+r*l*m-s*c*m-r*a*h+n*c*h+s*a*g-n*l*g)+w*(+e*l*g-e*c*h+r*o*h-s*o*g+s*c*d-r*l*d)+y*(+e*c*m-e*a*g-r*o*m+n*o*g+r*a*d-n*c*d)+_*(-s*a*d-e*l*m+e*a*h+s*o*m-n*o*h+n*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=t[9],h=t[10],g=t[11],M=t[12],w=t[13],y=t[14],_=t[15],P=m*y*c-w*h*c+w*l*g-a*y*g-m*l*_+a*h*_,T=M*h*c-d*y*c-M*l*g+o*y*g+d*l*_-o*h*_,F=d*w*c-M*m*c+M*a*g-o*w*g-d*a*_+o*m*_,W=M*m*l-d*w*l-M*a*h+o*w*h+d*a*y-o*m*y,z=e*P+n*T+s*F+r*W;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=P*G,t[1]=(w*h*r-m*y*r-w*s*g+n*y*g+m*s*_-n*h*_)*G,t[2]=(a*y*r-w*l*r+w*s*c-n*y*c-a*s*_+n*l*_)*G,t[3]=(m*l*r-a*h*r-m*s*c+n*h*c+a*s*g-n*l*g)*G,t[4]=T*G,t[5]=(d*y*r-M*h*r+M*s*g-e*y*g-d*s*_+e*h*_)*G,t[6]=(M*l*r-o*y*r-M*s*c+e*y*c+o*s*_-e*l*_)*G,t[7]=(o*h*r-d*l*r+d*s*c-e*h*c-o*s*g+e*l*g)*G,t[8]=F*G,t[9]=(M*m*r-d*w*r-M*n*g+e*w*g+d*n*_-e*m*_)*G,t[10]=(o*w*r-M*a*r+M*n*c-e*w*c-o*n*_+e*a*_)*G,t[11]=(d*a*r-o*m*r-d*n*c+e*m*c+o*n*g-e*a*g)*G,t[12]=W*G,t[13]=(d*w*s-M*m*s+M*n*h-e*w*h-d*n*y+e*m*y)*G,t[14]=(M*a*s-o*w*s-M*n*l+e*w*l+o*n*y-e*a*y)*G,t[15]=(o*m*s-d*a*s+d*n*l-e*m*l-o*n*h+e*a*h)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,m=a+a,h=r*c,g=r*d,M=r*m,w=o*d,y=o*m,_=a*m,P=l*c,T=l*d,F=l*m,W=n.x,z=n.y,G=n.z;return s[0]=(1-(w+_))*W,s[1]=(g+F)*W,s[2]=(M-T)*W,s[3]=0,s[4]=(g-F)*z,s[5]=(1-(h+_))*z,s[6]=(y+P)*z,s[7]=0,s[8]=(M+T)*G,s[9]=(y-P)*G,s[10]=(1-(h+w))*G,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zs.set(s[0],s[1],s[2]).length(),o=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let c=1/r,d=1/o,m=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=m,fi.elements[9]*=m,fi.elements[10]*=m,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Oi){let l=this.elements,c=2*r/(e-t),d=2*r/(n-s),m=(e+t)/(e-t),h=(n+s)/(n-s),g,M;if(a===Oi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ya)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi){let l=this.elements,c=1/(e-t),d=1/(n-s),m=1/(o-r),h=(e+t)*c,g=(n+s)*d,M,w;if(a===Oi)M=(o+r)*m,w=-2*m;else if(a===ya)M=r*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=w,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zs=new k,fi=new Be,zp=new k(0,0,0),Hp=new k(1,1,1),es=new k,Fo=new k,$n=new k,Nu=new Be,Fu=new ii,us=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],m=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Hn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,Ou=new k,$s=new ii,Li=new Be,Oo=new k,Fr=new k,Gp=new k,Vp=new ii,Bu=new k(1,0,0),zu=new k(0,1,0),Hu=new k(0,0,1),Wp={type:"added"},Xp={type:"removed"},Tn=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new us,n=new ii,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ce}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Fr,Oo,this.up):Li.lookAt(Oo,Fr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Li),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),m=o(t.shapes),h=o(t.skeletons),g=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new k(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new k,Ii=new k,Hl=new k,Di=new k,Js=new k,Ks=new k,ku=new k,kl=new k,Gl=new k,Vl=new k,Bo=!1,rs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Ii.subVectors(n,e),Hl.subVectors(t,e);let o=di.dot(di),a=di.dot(Ii),l=di.dot(Hl),c=Ii.dot(Ii),d=Ii.dot(Hl),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,g=(c*l-a*d)*h,M=(o*d-a*l)*h;return r.set(1-g-M,M,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getUV(t,e,n,s,r,o,a,l){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Ii.subVectors(t,e),di.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),di.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),kl.subVectors(t,n);let l=Js.dot(kl),c=Ks.dot(kl);if(l<=0&&c<=0)return e.copy(n);Gl.subVectors(t,s);let d=Js.dot(Gl),m=Ks.dot(Gl);if(d>=0&&m<=d)return e.copy(s);let h=l*m-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Js,o);Vl.subVectors(t,r);let g=Js.dot(Vl),M=Ks.dot(Vl);if(M>=0&&g<=M)return e.copy(r);let w=g*c-l*M;if(w<=0&&c>=0&&M<=0)return a=c/(c-M),e.copy(n).addScaledVector(Ks,a);let y=d*M-g*m;if(y<=0&&m-d>=0&&g-M>=0)return ku.subVectors(r,s),a=(m-d)/(m-d+(g-M)),e.copy(s).addScaledVector(ku,a);let _=1/(y+w+h);return o=w*_,a=h*_,e.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=Dp(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wl(o,r,t+1/3),this.g=Wl(o,r,t),this.b=Wl(o,r,t-1/3)}return Ze.toWorkingColorSpace(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}copyLinearToSRGB(t){return this.r=Il(t.r),this.g=Il(t.g),this.b=Il(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Ze.fromWorkingColorSpace(zn.copy(this),t),Math.round(Hn(zn.r*255,0,255))*65536+Math.round(Hn(zn.g*255,0,255))*256+Math.round(Hn(zn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.fromWorkingColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=d<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=gn){Ze.fromWorkingColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(zo);let n=Pl(ns.h,zo.h,e),s=Pl(ns.s,zo.s,e),r=Pl(ns.l,zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new te;te.NAMES=Yf;var qp=0,Ei=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=dr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vi=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var mn=new k,Ho=new Nt,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}};var Ta=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Yp=0,ti=new Be,Xl=new Tn,Qs=new k,Jn=new ki,Or=new ki,En=new k,Pe=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?wa:Ta)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Jn.min,Or.min),Jn.expandByPoint(En),En.addVectors(Jn.max,Or.max),Jn.expandByPoint(En)):(Jn.expandByPoint(Or.min),Jn.expandByPoint(Or.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)En.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),En.add(Qs)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],d=[];for(let O=0;O<a;O++)c[O]=new k,d[O]=new k;let m=new k,h=new k,g=new k,M=new Nt,w=new Nt,y=new Nt,_=new k,P=new k;function T(O,tt,lt){m.fromArray(s,O*3),h.fromArray(s,tt*3),g.fromArray(s,lt*3),M.fromArray(o,O*2),w.fromArray(o,tt*2),y.fromArray(o,lt*2),h.sub(m),g.sub(m),w.sub(M),y.sub(M);let Ct=1/(w.x*y.y-y.x*w.y);isFinite(Ct)&&(_.copy(h).multiplyScalar(y.y).addScaledVector(g,-w.y).multiplyScalar(Ct),P.copy(g).multiplyScalar(w.x).addScaledVector(h,-y.x).multiplyScalar(Ct),c[O].add(_),c[tt].add(_),c[lt].add(_),d[O].add(P),d[tt].add(P),d[lt].add(P))}let F=this.groups;F.length===0&&(F=[{start:0,count:n.length}]);for(let O=0,tt=F.length;O<tt;++O){let lt=F[O],Ct=lt.start,X=lt.count;for(let et=Ct,rt=Ct+X;et<rt;et+=3)T(n[et+0],n[et+1],n[et+2])}let W=new k,z=new k,G=new k,j=new k;function L(O){G.fromArray(r,O*3),j.copy(G);let tt=c[O];W.copy(tt),W.sub(G.multiplyScalar(G.dot(tt))).normalize(),z.crossVectors(j,tt);let Ct=z.dot(d[O])<0?-1:1;l[O*4]=W.x,l[O*4+1]=W.y,l[O*4+2]=W.z,l[O*4+3]=Ct}for(let O=0,tt=F.length;O<tt;++O){let lt=F[O],Ct=lt.start,X=lt.count;for(let et=Ct,rt=Ct+X;et<rt;et+=3)L(n[et+0]),L(n[et+1]),L(n[et+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,d=new k,m=new k;if(t)for(let h=0,g=t.count;h<g;h+=3){let M=t.getX(h+0),w=t.getX(h+1),y=t.getX(h+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,y),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,y),a.add(d),l.add(d),c.add(d),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,m=a.normalized,h=new c.constructor(l.length*d),g=0,M=0;for(let w=0,y=l.length;w<y;w++){a.isInterleavedBufferAttribute?g=l[w]*a.data.stride+a.offset:g=l[w]*d;for(let _=0;_<d;_++)h[M++]=c[g++]}return new ln(h,d,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,m=c.length;d<m;d++){let h=c[d],g=t(h,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,h=c.length;m<h;m++){let g=c[m];d.push(g.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],m=r[c];for(let h=0,g=m.length;h<g;h++)d.push(m[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new Be,ys=new Kr,ko=new Gi,Vu=new k,js=new k,tr=new k,er=new k,ql=new k,Go=new k,Vo=new Nt,Wo=new Nt,Xo=new Nt,Wu=new k,Xu=new k,qu=new k,qo=new k,Yo=new k,ee=class extends Tn{constructor(t=new Pe,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],m=r[l];d!==0&&(ql.fromBufferAttribute(m,t),o?Go.addScaledVector(ql,d):Go.addScaledVector(ql.sub(e),d))}e.add(Go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(ko.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ko,Vu)===null||ys.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,h=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,w=h.length;M<w;M++){let y=h[M],_=o[y.materialIndex],P=Math.max(y.start,g.start),T=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let F=P,W=T;F<W;F+=3){let z=a.getX(F),G=a.getX(F+1),j=a.getX(F+2);s=Zo(this,_,t,n,c,d,m,z,G,j),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),w=Math.min(a.count,g.start+g.count);for(let y=M,_=w;y<_;y+=3){let P=a.getX(y),T=a.getX(y+1),F=a.getX(y+2);s=Zo(this,o,t,n,c,d,m,P,T,F),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,w=h.length;M<w;M++){let y=h[M],_=o[y.materialIndex],P=Math.max(y.start,g.start),T=Math.min(l.count,Math.min(y.start+y.count,g.start+g.count));for(let F=P,W=T;F<W;F+=3){let z=F,G=F+1,j=F+2;s=Zo(this,_,t,n,c,d,m,z,G,j),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let y=M,_=w;y<_;y+=3){let P=y,T=y+1,F=y+2;s=Zo(this,o,t,n,c,d,m,P,T,F),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===cs,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,js),i.getVertexPosition(l,tr),i.getVertexPosition(c,er);let d=Zp(i,t,e,n,js,tr,er,qo);if(d){s&&(Vo.fromBufferAttribute(s,a),Wo.fromBufferAttribute(s,l),Xo.fromBufferAttribute(s,c),d.uv=rs.getInterpolation(qo,js,tr,er,Vo,Wo,Xo,new Nt)),r&&(Vo.fromBufferAttribute(r,a),Wo.fromBufferAttribute(r,l),Xo.fromBufferAttribute(r,c),d.uv1=rs.getInterpolation(qo,js,tr,er,Vo,Wo,Xo,new Nt),d.uv2=d.uv1),o&&(Wu.fromBufferAttribute(o,a),Xu.fromBufferAttribute(o,l),qu.fromBufferAttribute(o,c),d.normal=rs.getInterpolation(qo,js,tr,er,Wu,Xu,qu,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new k,materialIndex:0};rs.getNormal(js,tr,er,m.normal),d.face=m}return d}var sn=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],m=[],h=0,g=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(m,2));function M(w,y,_,P,T,F,W,z,G,j,L){let O=F/G,tt=W/j,lt=F/2,Ct=W/2,X=z/2,et=G+1,rt=j+1,_t=0,pt=0,ht=new k;for(let Mt=0;Mt<rt;Mt++){let Tt=Mt*tt-Ct;for(let Dt=0;Dt<et;Dt++){let at=Dt*O-lt;ht[w]=at*P,ht[y]=Tt*T,ht[_]=X,c.push(ht.x,ht.y,ht.z),ht[w]=0,ht[y]=0,ht[_]=z>0?1:-1,d.push(ht.x,ht.y,ht.z),m.push(Dt/G),m.push(1-Mt/j),_t+=1}}for(let Mt=0;Mt<j;Mt++)for(let Tt=0;Tt<G;Tt++){let Dt=h+Tt+et*Mt,at=h+Tt+et*(Mt+1),xt=h+(Tt+1)+et*(Mt+1),kt=h+(Tt+1)+et*Mt;l.push(Dt,at,kt),l.push(at,xt,kt),pt+=6}a.addGroup(g,pt,L),g+=pt,h+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let s in n)t[s]=n[s]}return t}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zf(i){return i.getRenderTarget()===null?i.outputColorSpace:Ze.workingColorSpace}var Jp={clone:yr,merge:Vn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Aa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,_c=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Wn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Wn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Wn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Wn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Wn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(m,h,g),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Ra=class extends Kn{constructor(t,e,n,s,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xc=class extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Vr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ws?gn:ni),this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:os});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===$r&&(e.minFilter=ei),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=new k,jp=new k,tm=new Ce,Ni=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Gi,$o=new k,Qr=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],m=s[6],h=s[7],g=s[8],M=s[9],w=s[10],y=s[11],_=s[12],P=s[13],T=s[14],F=s[15];if(n[0].setComponents(l-r,h-c,y-g,F-_).normalize(),n[1].setComponents(l+r,h+c,y+g,F+_).normalize(),n[2].setComponents(l+o,h+d,y+M,F+P).normalize(),n[3].setComponents(l-o,h-d,y-M,F-P).normalize(),n[4].setComponents(l-a,h-m,y-w,F-T).normalize(),e===Oi)n[5].setComponents(l+a,h+m,y+w,F+T).normalize();else if(e===ya)n[5].setComponents(a,m,w,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $f(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,d){let m=c.array,h=c.usage,g=m.byteLength,M=i.createBuffer();i.bindBuffer(d,M),i.bufferData(d,m,h),c.onUploadCallback();let w;if(m instanceof Float32Array)w=i.FLOAT;else if(m instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)w=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else w=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)w=i.SHORT;else if(m instanceof Uint32Array)w=i.UNSIGNED_INT;else if(m instanceof Int32Array)w=i.INT;else if(m instanceof Int8Array)w=i.BYTE;else if(m instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:M,type:w,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,d,m){let h=d.array,g=d._updateRange,M=d.updateRanges;if(i.bindBuffer(m,c),g.count===-1&&M.length===0&&i.bufferSubData(m,0,h),M.length!==0){for(let w=0,y=M.length;w<y;w++){let _=M[w];e?i.bufferSubData(m,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):i.bufferSubData(m,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}d.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(m,g.offset*h.BYTES_PER_ELEMENT,h,g.offset,g.count):i.bufferSubData(m,g.offset*h.BYTES_PER_ELEMENT,h.subarray(g.offset,g.offset+g.count)),g.count=-1),d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);d&&(i.deleteBuffer(d.buffer),n.delete(c))}function l(c,d){if(c.isGLBufferAttribute){let h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let m=n.get(c);if(m===void 0)n.set(c,s(c,d));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,c,d),m.version=c.version}}return{get:o,remove:a,update:l}}var Dn=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,m=t/a,h=e/l,g=[],M=[],w=[],y=[];for(let _=0;_<d;_++){let P=_*h-o;for(let T=0;T<c;T++){let F=T*m-r;M.push(F,-P,0),w.push(0,0,1),y.push(T/a),y.push(1-_/l)}}for(let _=0;_<l;_++)for(let P=0;P<a;P++){let T=P+c*_,F=P+c*(_+1),W=P+1+c*(_+1),z=P+1+c*_;g.push(T,F,z),g.push(F,W,z)}this.setIndex(g),this.setAttribute("position",new ce(M,3)),this.setAttribute("normal",new ce(w,3)),this.setAttribute("uv",new ce(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Tm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Um=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,$m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,n0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,_0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,y1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E1=`#define PHONG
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
}`,b1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,T1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,C1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,L1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,I1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,U1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,we={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:vm,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:Em,color_vertex:bm,common:Tm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Im,colorspace_pars_fragment:Dm,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:$m,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:km,fog_pars_fragment:Gm,gradientmap_pars_fragment:Vm,lightmap_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Km,lights_phong_fragment:Qm,lights_phong_pars_fragment:jm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:v0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:I0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:k0,skinning_pars_vertex:G0,skinning_vertex:V0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:$0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:Q0,uv_vertex:j0,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distanceRGBA_vert:c1,distanceRGBA_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:_1,meshlambert_frag:x1,meshmatcap_vert:y1,meshmatcap_frag:v1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:E1,meshphong_frag:b1,meshphysical_vert:T1,meshphysical_frag:w1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:L1,shadow_frag:I1,sprite_vert:D1,sprite_frag:U1},Wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Mi={basic:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Vn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Vn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Vn([Wt.points,Wt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Vn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Vn([Wt.common,Wt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Vn([Wt.sprite,Wt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Vn([Wt.common,Wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Vn([Wt.lights,Wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Mi.physical={uniforms:Vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Jo={r:0,b:0,g:0};function N1(i,t,e,n,s,r,o){let a=new te(0),l=r===!0?0:1,c,d,m=null,h=0,g=null;function M(y,_){let P=!1,T=_.isScene===!0?_.background:null;T&&T.isTexture&&(T=(_.backgroundBlurriness>0?e:t).get(T)),T===null?w(a,l):T&&T.isColor&&(w(T,1),P=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),T&&(T.isCubeTexture||T.mapping===Qa)?(d===void 0&&(d=new ee(new sn(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:yr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(W,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.toneMapped=Ze.getTransfer(T.colorSpace)!==en,(m!==T||h!==T.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=T,h=T.version,g=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ee(new Dn(2,2),new si({name:"BackgroundMaterial",uniforms:yr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(T.colorSpace)!==en,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(m!==T||h!==T.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,m=T,h=T.version,g=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function w(y,_){y.getRGB(Jo,Zf(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,w(a,l)},render:M}}function F1(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=y(null),c=l,d=!1;function m(X,et,rt,_t,pt){let ht=!1;if(o){let Mt=w(_t,rt,et);c!==Mt&&(c=Mt,g(c.object)),ht=_(X,_t,rt,pt),ht&&P(X,_t,rt,pt)}else{let Mt=et.wireframe===!0;(c.geometry!==_t.id||c.program!==rt.id||c.wireframe!==Mt)&&(c.geometry=_t.id,c.program=rt.id,c.wireframe=Mt,ht=!0)}pt!==null&&e.update(pt,i.ELEMENT_ARRAY_BUFFER),(ht||d)&&(d=!1,j(X,et,rt,_t),pt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function h(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(X){return n.isWebGL2?i.bindVertexArray(X):r.bindVertexArrayOES(X)}function M(X){return n.isWebGL2?i.deleteVertexArray(X):r.deleteVertexArrayOES(X)}function w(X,et,rt){let _t=rt.wireframe===!0,pt=a[X.id];pt===void 0&&(pt={},a[X.id]=pt);let ht=pt[et.id];ht===void 0&&(ht={},pt[et.id]=ht);let Mt=ht[_t];return Mt===void 0&&(Mt=y(h()),ht[_t]=Mt),Mt}function y(X){let et=[],rt=[],_t=[];for(let pt=0;pt<s;pt++)et[pt]=0,rt[pt]=0,_t[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:rt,attributeDivisors:_t,object:X,attributes:{},index:null}}function _(X,et,rt,_t){let pt=c.attributes,ht=et.attributes,Mt=0,Tt=rt.getAttributes();for(let Dt in Tt)if(Tt[Dt].location>=0){let xt=pt[Dt],kt=ht[Dt];if(kt===void 0&&(Dt==="instanceMatrix"&&X.instanceMatrix&&(kt=X.instanceMatrix),Dt==="instanceColor"&&X.instanceColor&&(kt=X.instanceColor)),xt===void 0||xt.attribute!==kt||kt&&xt.data!==kt.data)return!0;Mt++}return c.attributesNum!==Mt||c.index!==_t}function P(X,et,rt,_t){let pt={},ht=et.attributes,Mt=0,Tt=rt.getAttributes();for(let Dt in Tt)if(Tt[Dt].location>=0){let xt=ht[Dt];xt===void 0&&(Dt==="instanceMatrix"&&X.instanceMatrix&&(xt=X.instanceMatrix),Dt==="instanceColor"&&X.instanceColor&&(xt=X.instanceColor));let kt={};kt.attribute=xt,xt&&xt.data&&(kt.data=xt.data),pt[Dt]=kt,Mt++}c.attributes=pt,c.attributesNum=Mt,c.index=_t}function T(){let X=c.newAttributes;for(let et=0,rt=X.length;et<rt;et++)X[et]=0}function F(X){W(X,0)}function W(X,et){let rt=c.newAttributes,_t=c.enabledAttributes,pt=c.attributeDivisors;rt[X]=1,_t[X]===0&&(i.enableVertexAttribArray(X),_t[X]=1),pt[X]!==et&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](X,et),pt[X]=et)}function z(){let X=c.newAttributes,et=c.enabledAttributes;for(let rt=0,_t=et.length;rt<_t;rt++)et[rt]!==X[rt]&&(i.disableVertexAttribArray(rt),et[rt]=0)}function G(X,et,rt,_t,pt,ht,Mt){Mt===!0?i.vertexAttribIPointer(X,et,rt,pt,ht):i.vertexAttribPointer(X,et,rt,_t,pt,ht)}function j(X,et,rt,_t){if(n.isWebGL2===!1&&(X.isInstancedMesh||_t.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;T();let pt=_t.attributes,ht=rt.getAttributes(),Mt=et.defaultAttributeValues;for(let Tt in ht){let Dt=ht[Tt];if(Dt.location>=0){let at=pt[Tt];if(at===void 0&&(Tt==="instanceMatrix"&&X.instanceMatrix&&(at=X.instanceMatrix),Tt==="instanceColor"&&X.instanceColor&&(at=X.instanceColor)),at!==void 0){let xt=at.normalized,kt=at.itemSize,Jt=e.get(at);if(Jt===void 0)continue;let Gt=Jt.buffer,oe=Jt.type,Xt=Jt.bytesPerElement,$t=n.isWebGL2===!0&&(oe===i.INT||oe===i.UNSIGNED_INT||at.gpuType===Ff);if(at.isInterleavedBufferAttribute){let de=at.data,V=de.stride,Y=at.offset;if(de.isInstancedInterleavedBuffer){for(let ft=0;ft<Dt.locationSize;ft++)W(Dt.location+ft,de.meshPerAttribute);X.isInstancedMesh!==!0&&_t._maxInstanceCount===void 0&&(_t._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ft=0;ft<Dt.locationSize;ft++)F(Dt.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let ft=0;ft<Dt.locationSize;ft++)G(Dt.location+ft,kt/Dt.locationSize,oe,xt,V*Xt,(Y+kt/Dt.locationSize*ft)*Xt,$t)}else{if(at.isInstancedBufferAttribute){for(let de=0;de<Dt.locationSize;de++)W(Dt.location+de,at.meshPerAttribute);X.isInstancedMesh!==!0&&_t._maxInstanceCount===void 0&&(_t._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let de=0;de<Dt.locationSize;de++)F(Dt.location+de);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let de=0;de<Dt.locationSize;de++)G(Dt.location+de,kt/Dt.locationSize,oe,xt,kt*Xt,kt/Dt.locationSize*de*Xt,$t)}}else if(Mt!==void 0){let xt=Mt[Tt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(Dt.location,xt);break;case 3:i.vertexAttrib3fv(Dt.location,xt);break;case 4:i.vertexAttrib4fv(Dt.location,xt);break;default:i.vertexAttrib1fv(Dt.location,xt)}}}}z()}function L(){lt();for(let X in a){let et=a[X];for(let rt in et){let _t=et[rt];for(let pt in _t)M(_t[pt].object),delete _t[pt];delete et[rt]}delete a[X]}}function O(X){if(a[X.id]===void 0)return;let et=a[X.id];for(let rt in et){let _t=et[rt];for(let pt in _t)M(_t[pt].object),delete _t[pt];delete et[rt]}delete a[X.id]}function tt(X){for(let et in a){let rt=a[et];if(rt[X.id]===void 0)continue;let _t=rt[X.id];for(let pt in _t)M(_t[pt].object),delete _t[pt];delete rt[X.id]}}function lt(){Ct(),d=!0,c!==l&&(c=l,g(c.object))}function Ct(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:lt,resetDefaultState:Ct,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfProgram:tt,initAttributes:T,enableAttribute:F,disableUnusedAttributes:z}}function O1(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}function a(d,m){i.drawArrays(r,d,m),e.update(m,r,1)}function l(d,m,h){if(h===0)return;let g,M;if(s)g=i,M="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[M](r,d,m,h),e.update(m,r,h)}function c(d,m,h){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<h;M++)this.render(d[M],m[M]);else{g.multiDrawArraysWEBGL(r,d,0,m,0,h);let M=0;for(let w=0;w<h;w++)M+=m[w];e.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function B1(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let G=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),d=e.logarithmicDepthBuffer===!0,m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),w=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=h>0,F=o||t.has("OES_texture_float"),W=T&&F,z=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:d,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:M,maxAttributes:w,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:P,vertexTextures:T,floatFragmentTextures:F,floatVertexTextures:W,maxSamples:z}}function z1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ni,a=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let g=m.length!==0||h||n!==0||s;return s=h,n=m.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=d(m,h,0)},this.setState=function(m,h,g){let M=m.clippingPlanes,w=m.clipIntersection,y=m.clipShadows,_=i.get(m);if(!s||M===null||M.length===0||r&&!y)r?d(null):c();else{let P=r?0:n,T=P*4,F=_.clippingState||null;l.value=F,F=d(M,h,T,g);for(let W=0;W!==T;++W)F[W]=e[W];_.clippingState=F,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,h,g,M){let w=m!==null?m.length:0,y=null;if(w!==0){if(y=l.value,M!==!0||y===null){let _=g+w*4,P=h.matrixWorldInverse;a.getNormalMatrix(P),(y===null||y.length<_)&&(y=new Float32Array(_));for(let T=0,F=g;T!==w;++T,F+=4)o.copy(m[T]).applyMatrix4(P,a),o.normal.toArray(y,F),y[F+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,y}}function H1(i){let t=new WeakMap;function e(o,a){return a===lc?o.mapping=gr:a===cc&&(o.mapping=_r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xc(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ca=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hr=4,Yu=[.125,.215,.35,.446,.526,.582],Es=20,Zl=new Ca,Zu=new te,$l=null,Jl=0,Kl=0,Ms=(1+Math.sqrt(5))/2,sr=1/Ms,$u=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,Ms,sr),new k(0,Ms,-sr),new k(sr,0,Ms),new k(-sr,0,Ms),new k(Ms,sr,0),new k(-Ms,sr,0)],Pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,Jl,Kl),t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Jr,format:mi,colorSpace:zi,depthBuffer:!1},s=Ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(r)),this._blurMaterial=G1(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,n,s){let a=new Wn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,h=d.toneMapping;d.getClearColor(Zu),d.toneMapping=as,d.autoClear=!1;let g=new Vi({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),M=new ee(new sn,g),w=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,w=!0):(g.color.copy(Zu),w=!0);for(let _=0;_<6;_++){let P=_%3;P===0?(a.up.set(0,l[_],0),a.lookAt(c[_],0,0)):P===1?(a.up.set(0,0,l[_]),a.lookAt(0,c[_],0)):(a.up.set(0,l[_],0),a.lookAt(0,0,c[_]));let T=this._cubeSize;Ko(s,P*T,_>2?T:0,T,T),d.setRenderTarget(s),w&&d.render(M,a),d.render(t,a)}M.geometry.dispose(),M.material.dispose(),d.toneMapping=h,d.autoClear=m,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$u[(s-1)%$u.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,m=new ee(this._lodPlanes[s],c),h=c.uniforms,g=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Es-1),w=r/M,y=isFinite(r)?1+Math.floor(d*w):Es;y>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Es}`);let _=[],P=0;for(let G=0;G<Es;++G){let j=G/w,L=Math.exp(-j*j/2);_.push(L),G===0?P+=L:G<y&&(P+=2*L)}for(let G=0;G<_.length;G++)_[G]=_[G]/P;h.envMap.value=t.texture,h.samples.value=y,h.weights.value=_,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:T}=this;h.dTheta.value=M,h.mipInt.value=T-n;let F=this._sizeLods[s],W=3*F*(s>T-hr?s-T+hr:0),z=4*(this._cubeSize-F);Ko(e,W,z,3*F,2*F),l.setRenderTarget(e),l.render(m,Zl)}};function k1(i){let t=[],e=[],n=[],s=i,r=i-hr+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-hr?l=Yu[o-i+hr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,m=1+c,h=[d,d,m,d,m,m,d,d,m,m,d,m],g=6,M=6,w=3,y=2,_=1,P=new Float32Array(w*M*g),T=new Float32Array(y*M*g),F=new Float32Array(_*M*g);for(let z=0;z<g;z++){let G=z%3*2/3-1,j=z>2?0:-1,L=[G,j,0,G+2/3,j,0,G+2/3,j+1,0,G,j,0,G+2/3,j+1,0,G,j+1,0];P.set(L,w*M*z),T.set(h,y*M*z);let O=[z,z,z,z,z,z];F.set(O,_*M*z)}let W=new Pe;W.setAttribute("position",new ln(P,w)),W.setAttribute("uv",new ln(T,y)),W.setAttribute("faceIndex",new ln(F,_)),t.push(W),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ju(i,t,e){let n=new Hi(i,t,e);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function G1(i,t,e){let n=new Float32Array(Es),s=new k(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Ku(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Qu(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function V1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,d=l===gr||l===_r;if(c||d)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let m=t.get(a);return e===null&&(e=new Pa(i)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),t.set(a,m),m.texture}else{if(t.has(a))return t.get(a).texture;{let m=a.image;if(c&&m&&m.height>0||d&&m&&s(m)){e===null&&(e=new Pa(i));let h=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function W1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X1(i,t,e,n){let s={},r=new WeakMap;function o(m){let h=m.target;h.index!==null&&t.remove(h.index);for(let M in h.attributes)t.remove(h.attributes[M]);for(let M in h.morphAttributes){let w=h.morphAttributes[M];for(let y=0,_=w.length;y<_;y++)t.remove(w[y])}h.removeEventListener("dispose",o),delete s[h.id];let g=r.get(h);g&&(t.remove(g),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(m,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(m){let h=m.attributes;for(let M in h)t.update(h[M],i.ARRAY_BUFFER);let g=m.morphAttributes;for(let M in g){let w=g[M];for(let y=0,_=w.length;y<_;y++)t.update(w[y],i.ARRAY_BUFFER)}}function c(m){let h=[],g=m.index,M=m.attributes.position,w=0;if(g!==null){let P=g.array;w=g.version;for(let T=0,F=P.length;T<F;T+=3){let W=P[T+0],z=P[T+1],G=P[T+2];h.push(W,z,z,G,G,W)}}else if(M!==void 0){let P=M.array;w=M.version;for(let T=0,F=P.length/3-1;T<F;T+=3){let W=T+0,z=T+1,G=T+2;h.push(W,z,z,G,G,W)}}else return;let y=new(qf(h)?wa:Ta)(h,1);y.version=w;let _=r.get(m);_&&t.remove(_),r.set(m,y)}function d(m){let h=r.get(m);if(h){let g=m.index;g!==null&&h.version<g.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:d}}function q1(i,t,e,n){let s=n.isWebGL2,r;function o(g){r=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function d(g,M){i.drawElements(r,M,a,g*l),e.update(M,r,1)}function m(g,M,w){if(w===0)return;let y,_;if(s)y=i,_="drawElementsInstanced";else if(y=t.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[_](r,M,a,g*l,w),e.update(M,r,w)}function h(g,M,w){if(w===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<w;_++)this.render(g[_]/l,M[_]);else{y.multiDrawElementsWEBGL(r,M,0,a,g,0,w);let _=0;for(let P=0;P<w;P++)_+=M[P];e.update(_,r,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=m,this.renderMultiDraw=h}function Y1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z1(i,t){return i[0]-t[0]}function $1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function J1(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new bn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,d,m){let h=c.morphTargetInfluences;if(t.isWebGL2===!0){let g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,M=g!==void 0?g.length:0,w=r.get(d);if(w===void 0||w.count!==M){let X=function(){lt.dispose(),r.delete(d),d.removeEventListener("dispose",X)};w!==void 0&&w.texture.dispose();let P=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,F=d.morphAttributes.color!==void 0,W=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],G=d.morphAttributes.color||[],j=0;P===!0&&(j=1),T===!0&&(j=2),F===!0&&(j=3);let L=d.attributes.position.count*j,O=1;L>t.maxTextureSize&&(O=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let tt=new Float32Array(L*O*4*M),lt=new Ea(tt,L,O,M);lt.type=ss,lt.needsUpdate=!0;let Ct=j*4;for(let et=0;et<M;et++){let rt=W[et],_t=z[et],pt=G[et],ht=L*O*4*et;for(let Mt=0;Mt<rt.count;Mt++){let Tt=Mt*Ct;P===!0&&(o.fromBufferAttribute(rt,Mt),tt[ht+Tt+0]=o.x,tt[ht+Tt+1]=o.y,tt[ht+Tt+2]=o.z,tt[ht+Tt+3]=0),T===!0&&(o.fromBufferAttribute(_t,Mt),tt[ht+Tt+4]=o.x,tt[ht+Tt+5]=o.y,tt[ht+Tt+6]=o.z,tt[ht+Tt+7]=0),F===!0&&(o.fromBufferAttribute(pt,Mt),tt[ht+Tt+8]=o.x,tt[ht+Tt+9]=o.y,tt[ht+Tt+10]=o.z,tt[ht+Tt+11]=pt.itemSize===4?o.w:1)}}w={count:M,texture:lt,size:new Nt(L,O)},r.set(d,w),d.addEventListener("dispose",X)}let y=0;for(let P=0;P<h.length;P++)y+=h[P];let _=d.morphTargetsRelative?1:1-y;m.getUniforms().setValue(i,"morphTargetBaseInfluence",_),m.getUniforms().setValue(i,"morphTargetInfluences",h),m.getUniforms().setValue(i,"morphTargetsTexture",w.texture,e),m.getUniforms().setValue(i,"morphTargetsTextureSize",w.size)}else{let g=h===void 0?0:h.length,M=n[d.id];if(M===void 0||M.length!==g){M=[];for(let T=0;T<g;T++)M[T]=[T,0];n[d.id]=M}for(let T=0;T<g;T++){let F=M[T];F[0]=T,F[1]=h[T]}M.sort($1);for(let T=0;T<8;T++)T<g&&M[T][1]?(a[T][0]=M[T][0],a[T][1]=M[T][1]):(a[T][0]=Number.MAX_SAFE_INTEGER,a[T][1]=0);a.sort(Z1);let w=d.morphAttributes.position,y=d.morphAttributes.normal,_=0;for(let T=0;T<8;T++){let F=a[T],W=F[0],z=F[1];W!==Number.MAX_SAFE_INTEGER&&z?(w&&d.getAttribute("morphTarget"+T)!==w[W]&&d.setAttribute("morphTarget"+T,w[W]),y&&d.getAttribute("morphNormal"+T)!==y[W]&&d.setAttribute("morphNormal"+T,y[W]),s[T]=z,_+=z):(w&&d.hasAttribute("morphTarget"+T)===!0&&d.deleteAttribute("morphTarget"+T),y&&d.hasAttribute("morphNormal"+T)===!0&&d.deleteAttribute("morphNormal"+T),s[T]=0)}let P=d.morphTargetsRelative?1:1-_;m.getUniforms().setValue(i,"morphTargetBaseInfluence",P),m.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function K1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,m=t.get(l,d);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return m}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var La=class extends Kn{constructor(t,e,n,s,r,o,a,l,c,d){if(d=d!==void 0?d:Ts,d!==Ts&&d!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ts&&(n=is),n===void 0&&d===xr&&(n=bs),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jf=new Kn,Kf=new La(1,1);Kf.compareFunction=Xf;var Qf=new Ea,jf=new gc,td=new Ra,ju=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),vn(e,n)}}function ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),vn(e,n)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;ef.set(n),i.uniformMatrix4fv(this.addr,!1,ef),vn(e,n)}}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Kf:Jf;e.setTexture2D(t||r,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||td,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function _g(i){switch(i){case 5126:return Q1;case 35664:return j1;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function xg(i,t){i.uniform1fv(this.addr,t)}function yg(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sg(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tg(i,t){i.uniform1iv(this.addr,t)}function wg(i,t){i.uniform2iv(this.addr,t)}function Ag(i,t){i.uniform3iv(this.addr,t)}function Rg(i,t){i.uniform4iv(this.addr,t)}function Cg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Dg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jf,r[o])}function Ug(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function Ng(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||td,r[o])}function Fg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function Og(i){switch(i){case 5126:return xg;case 35664:return yg;case 35665:return vg;case 35666:return Mg;case 35674:return Sg;case 35675:return Eg;case 35676:return bg;case 5124:case 35670:return Tg;case 35667:case 35671:return wg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Lg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function rf(i,t){i.seq.push(t),i.map[t.id]=t}function Bg(i,t,e){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rf(e,c===void 0?new yc(a,i,t):new vc(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Mc(a),rf(e,m)),e=m}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Bg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zg=37297,Hg=0;function kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Gg(i){let t=Ze.getPrimaries(Ze.workingColorSpace),e=Ze.getPrimaries(i),n;switch(t===e?n="":t===xa&&e===_a?n="LinearDisplayP3ToLinearSRGB":t===_a&&e===xa&&(n="LinearSRGBToLinearDisplayP3"),i){case zi:case ja:return[n,"LinearTransferOETF"];case gn:case ih:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kg(i.getShaderSource(t),o)}else return s}function Vg(i,t){let e=Gg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wg(i,t){let e;switch(t){case cp:e="Linear";break;case hp:e="Reinhard";break;case up:e="OptimizedCineon";break;case fp:e="ACESFilmic";break;case pp:e="AgX";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ur).join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ur).join(`
`)}function Yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace($g,Kg)}var Jg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Kg(i,t){let e=we[t];if(e===void 0){let n=Jg.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(Qg,jg)}function jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case _r:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function i_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uf:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function s_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function r_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=t_(e),c=e_(e),d=n_(e),m=i_(e),h=s_(e),g=e.isWebGL2?"":Xg(e),M=qg(e),w=Yg(r),y=s.createProgram(),_,P,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ur).join(`
`),_.length>0&&(_+=`
`),P=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ur).join(`
`),P.length>0&&(P+=`
`)):(_=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),P=[g,uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?we.tonemapping_pars_fragment:"",e.toneMapping!==as?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Sc(o),o=lf(o,e),o=cf(o,e),a=Sc(a),a=lf(a,e),a=cf(a,e),o=hf(o),a=hf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,P=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);let F=T+_+o,W=T+P+a,z=of(s,s.VERTEX_SHADER,F),G=of(s,s.FRAGMENT_SHADER,W);s.attachShader(y,z),s.attachShader(y,G),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function j(lt){if(i.debug.checkShaderErrors){let Ct=s.getProgramInfoLog(y).trim(),X=s.getShaderInfoLog(z).trim(),et=s.getShaderInfoLog(G).trim(),rt=!0,_t=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,z,G);else{let pt=af(s,z,"vertex"),ht=af(s,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Program Info Log: `+Ct+`
`+pt+`
`+ht)}else Ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ct):(X===""||et==="")&&(_t=!1);_t&&(lt.diagnostics={runnable:rt,programLog:Ct,vertexShader:{log:X,prefix:_},fragmentShader:{log:et,prefix:P}})}s.deleteShader(z),s.deleteShader(G),L=new mr(s,y),O=Zg(s,y)}let L;this.getUniforms=function(){return L===void 0&&j(this),L};let O;this.getAttributes=function(){return O===void 0&&j(this),O};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(y,zg)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=z,this.fragmentShader=G,this}var o_=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}};function a_(i,t,e,n,s,r,o){let a=new ba,l=new Ec,c=[],d=s.isWebGL2,m=s.logarithmicDepthBuffer,h=s.vertexTextures,g=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(L){return L===0?"uv":`uv${L}`}function y(L,O,tt,lt,Ct){let X=lt.fog,et=Ct.geometry,rt=L.isMeshStandardMaterial?lt.environment:null,_t=(L.isMeshStandardMaterial?e:t).get(L.envMap||rt),pt=_t&&_t.mapping===Qa?_t.image.height:null,ht=M[L.type];L.precision!==null&&(g=s.getMaxPrecision(L.precision),g!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",g,"instead."));let Mt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Tt=Mt!==void 0?Mt.length:0,Dt=0;et.morphAttributes.position!==void 0&&(Dt=1),et.morphAttributes.normal!==void 0&&(Dt=2),et.morphAttributes.color!==void 0&&(Dt=3);let at,xt,kt,Jt;if(ht){let wn=Mi[ht];at=wn.vertexShader,xt=wn.fragmentShader}else at=L.vertexShader,xt=L.fragmentShader,l.update(L),kt=l.getVertexShaderID(L),Jt=l.getFragmentShaderID(L);let Gt=i.getRenderTarget(),oe=Ct.isInstancedMesh===!0,Xt=Ct.isBatchedMesh===!0,$t=!!L.map,de=!!L.matcap,V=!!_t,Y=!!L.aoMap,ft=!!L.lightMap,At=!!L.bumpMap,ct=!!L.normalMap,re=!!L.displacementMap,Kt=!!L.emissiveMap,D=!!L.metalnessMap,R=!!L.roughnessMap,K=L.anisotropy>0,yt=L.clearcoat>0,Z=L.iridescence>0,St=L.sheen>0,Ut=L.transmission>0,vt=K&&!!L.anisotropyMap,wt=yt&&!!L.clearcoatMap,se=yt&&!!L.clearcoatNormalMap,pe=yt&&!!L.clearcoatRoughnessMap,Et=Z&&!!L.iridescenceMap,Oe=Z&&!!L.iridescenceThicknessMap,be=St&&!!L.sheenColorMap,me=St&&!!L.sheenRoughnessMap,ne=!!L.specularMap,Qt=!!L.specularColorMap,ve=!!L.specularIntensityMap,Ne=Ut&&!!L.transmissionMap,Ke=Ut&&!!L.thicknessMap,Me=!!L.gradientMap,zt=!!L.alphaMap,q=L.alphaTest>0,Yt=!!L.alphaHash,Zt=!!L.extensions,ge=!!et.attributes.uv1,le=!!et.attributes.uv2,Xe=!!et.attributes.uv3,qe=as;return L.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(qe=i.toneMapping),{isWebGL2:d,shaderID:ht,shaderType:L.type,shaderName:L.name,vertexShader:at,fragmentShader:xt,defines:L.defines,customVertexShaderID:kt,customFragmentShaderID:Jt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:g,batching:Xt,instancing:oe,instancingColor:oe&&Ct.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:zi,map:$t,matcap:de,envMap:V,envMapMode:V&&_t.mapping,envMapCubeUVHeight:pt,aoMap:Y,lightMap:ft,bumpMap:At,normalMap:ct,displacementMap:h&&re,emissiveMap:Kt,normalMapObjectSpace:ct&&L.normalMapType===Tp,normalMapTangentSpace:ct&&L.normalMapType===Wf,metalnessMap:D,roughnessMap:R,anisotropy:K,anisotropyMap:vt,clearcoat:yt,clearcoatMap:wt,clearcoatNormalMap:se,clearcoatRoughnessMap:pe,iridescence:Z,iridescenceMap:Et,iridescenceThicknessMap:Oe,sheen:St,sheenColorMap:be,sheenRoughnessMap:me,specularMap:ne,specularColorMap:Qt,specularIntensityMap:ve,transmission:Ut,transmissionMap:Ne,thicknessMap:Ke,gradientMap:Me,opaque:L.transparent===!1&&L.blending===dr,alphaMap:zt,alphaTest:q,alphaHash:Yt,combine:L.combine,mapUv:$t&&w(L.map.channel),aoMapUv:Y&&w(L.aoMap.channel),lightMapUv:ft&&w(L.lightMap.channel),bumpMapUv:At&&w(L.bumpMap.channel),normalMapUv:ct&&w(L.normalMap.channel),displacementMapUv:re&&w(L.displacementMap.channel),emissiveMapUv:Kt&&w(L.emissiveMap.channel),metalnessMapUv:D&&w(L.metalnessMap.channel),roughnessMapUv:R&&w(L.roughnessMap.channel),anisotropyMapUv:vt&&w(L.anisotropyMap.channel),clearcoatMapUv:wt&&w(L.clearcoatMap.channel),clearcoatNormalMapUv:se&&w(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&w(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&w(L.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&w(L.iridescenceThicknessMap.channel),sheenColorMapUv:be&&w(L.sheenColorMap.channel),sheenRoughnessMapUv:me&&w(L.sheenRoughnessMap.channel),specularMapUv:ne&&w(L.specularMap.channel),specularColorMapUv:Qt&&w(L.specularColorMap.channel),specularIntensityMapUv:ve&&w(L.specularIntensityMap.channel),transmissionMapUv:Ne&&w(L.transmissionMap.channel),thicknessMapUv:Ke&&w(L.thicknessMap.channel),alphaMapUv:zt&&w(L.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(ct||K),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,vertexUv1s:ge,vertexUv2s:le,vertexUv3s:Xe,pointsUvs:Ct.isPoints===!0&&!!et.attributes.uv&&($t||zt),fog:!!X,useFog:L.fog===!0,fogExp2:X&&X.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:Ct.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Dt,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:L.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:$t&&L.map.isVideoTexture===!0&&Ze.getTransfer(L.map.colorSpace)===en,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===nn,flipSided:L.side===In,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionDerivatives:Zt&&L.extensions.derivatives===!0,extensionFragDepth:Zt&&L.extensions.fragDepth===!0,extensionDrawBuffers:Zt&&L.extensions.drawBuffers===!0,extensionShaderTextureLOD:Zt&&L.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Zt&&L.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()}}function _(L){let O=[];if(L.shaderID?O.push(L.shaderID):(O.push(L.customVertexShaderID),O.push(L.customFragmentShaderID)),L.defines!==void 0)for(let tt in L.defines)O.push(tt),O.push(L.defines[tt]);return L.isRawShaderMaterial===!1&&(P(O,L),T(O,L),O.push(i.outputColorSpace)),O.push(L.customProgramCacheKey),O.join()}function P(L,O){L.push(O.precision),L.push(O.outputColorSpace),L.push(O.envMapMode),L.push(O.envMapCubeUVHeight),L.push(O.mapUv),L.push(O.alphaMapUv),L.push(O.lightMapUv),L.push(O.aoMapUv),L.push(O.bumpMapUv),L.push(O.normalMapUv),L.push(O.displacementMapUv),L.push(O.emissiveMapUv),L.push(O.metalnessMapUv),L.push(O.roughnessMapUv),L.push(O.anisotropyMapUv),L.push(O.clearcoatMapUv),L.push(O.clearcoatNormalMapUv),L.push(O.clearcoatRoughnessMapUv),L.push(O.iridescenceMapUv),L.push(O.iridescenceThicknessMapUv),L.push(O.sheenColorMapUv),L.push(O.sheenRoughnessMapUv),L.push(O.specularMapUv),L.push(O.specularColorMapUv),L.push(O.specularIntensityMapUv),L.push(O.transmissionMapUv),L.push(O.thicknessMapUv),L.push(O.combine),L.push(O.fogExp2),L.push(O.sizeAttenuation),L.push(O.morphTargetsCount),L.push(O.morphAttributeCount),L.push(O.numDirLights),L.push(O.numPointLights),L.push(O.numSpotLights),L.push(O.numSpotLightMaps),L.push(O.numHemiLights),L.push(O.numRectAreaLights),L.push(O.numDirLightShadows),L.push(O.numPointLightShadows),L.push(O.numSpotLightShadows),L.push(O.numSpotLightShadowsWithMaps),L.push(O.numLightProbes),L.push(O.shadowMapType),L.push(O.toneMapping),L.push(O.numClippingPlanes),L.push(O.numClipIntersection),L.push(O.depthPacking)}function T(L,O){a.disableAll(),O.isWebGL2&&a.enable(0),O.supportsVertexTextures&&a.enable(1),O.instancing&&a.enable(2),O.instancingColor&&a.enable(3),O.matcap&&a.enable(4),O.envMap&&a.enable(5),O.normalMapObjectSpace&&a.enable(6),O.normalMapTangentSpace&&a.enable(7),O.clearcoat&&a.enable(8),O.iridescence&&a.enable(9),O.alphaTest&&a.enable(10),O.vertexColors&&a.enable(11),O.vertexAlphas&&a.enable(12),O.vertexUv1s&&a.enable(13),O.vertexUv2s&&a.enable(14),O.vertexUv3s&&a.enable(15),O.vertexTangents&&a.enable(16),O.anisotropy&&a.enable(17),O.alphaHash&&a.enable(18),O.batching&&a.enable(19),L.push(a.mask),a.disableAll(),O.fog&&a.enable(0),O.useFog&&a.enable(1),O.flatShading&&a.enable(2),O.logarithmicDepthBuffer&&a.enable(3),O.skinning&&a.enable(4),O.morphTargets&&a.enable(5),O.morphNormals&&a.enable(6),O.morphColors&&a.enable(7),O.premultipliedAlpha&&a.enable(8),O.shadowMapEnabled&&a.enable(9),O.useLegacyLights&&a.enable(10),O.doubleSided&&a.enable(11),O.flipSided&&a.enable(12),O.useDepthPacking&&a.enable(13),O.dithering&&a.enable(14),O.transmission&&a.enable(15),O.sheen&&a.enable(16),O.opaque&&a.enable(17),O.pointsUvs&&a.enable(18),O.decodeVideoTexture&&a.enable(19),L.push(a.mask)}function F(L){let O=M[L.type],tt;if(O){let lt=Mi[O];tt=Jp.clone(lt.uniforms)}else tt=L.uniforms;return tt}function W(L,O){let tt;for(let lt=0,Ct=c.length;lt<Ct;lt++){let X=c[lt];if(X.cacheKey===O){tt=X,++tt.usedTimes;break}}return tt===void 0&&(tt=new r_(i,O,L,r),c.push(tt)),tt}function z(L){if(--L.usedTimes===0){let O=c.indexOf(L);c[O]=c[c.length-1],c.pop(),L.destroy()}}function G(L){l.remove(L)}function j(){l.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:F,acquireProgram:W,releaseProgram:z,releaseShaderCache:G,programs:c,dispose:j}}function l_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function c_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,h,g,M,w,y){let _=i[t];return _===void 0?(_={id:m.id,object:m,geometry:h,material:g,groupOrder:M,renderOrder:m.renderOrder,z:w,group:y},i[t]=_):(_.id=m.id,_.object=m,_.geometry=h,_.material=g,_.groupOrder=M,_.renderOrder=m.renderOrder,_.z=w,_.group=y),t++,_}function a(m,h,g,M,w,y){let _=o(m,h,g,M,w,y);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):e.push(_)}function l(m,h,g,M,w,y){let _=o(m,h,g,M,w,y);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function c(m,h){e.length>1&&e.sort(m||c_),n.length>1&&n.sort(h||ff),s.length>1&&s.sort(h||ff)}function d(){for(let m=t,h=i.length;m<h;m++){let g=i[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function h_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new te};break;case"SpotLight":e={position:new k,direction:new k,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d_=0;function p_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m_(i,t){let e=new u_,n=f_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new k);let r=new k,o=new Be,a=new Be;function l(d,m){let h=0,g=0,M=0;for(let lt=0;lt<9;lt++)s.probe[lt].set(0,0,0);let w=0,y=0,_=0,P=0,T=0,F=0,W=0,z=0,G=0,j=0,L=0;d.sort(p_);let O=m===!0?Math.PI:1;for(let lt=0,Ct=d.length;lt<Ct;lt++){let X=d[lt],et=X.color,rt=X.intensity,_t=X.distance,pt=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)h+=et.r*rt*O,g+=et.g*rt*O,M+=et.b*rt*O;else if(X.isLightProbe){for(let ht=0;ht<9;ht++)s.probe[ht].addScaledVector(X.sh.coefficients[ht],rt);L++}else if(X.isDirectionalLight){let ht=e.get(X);if(ht.color.copy(X.color).multiplyScalar(X.intensity*O),X.castShadow){let Mt=X.shadow,Tt=n.get(X);Tt.shadowBias=Mt.bias,Tt.shadowNormalBias=Mt.normalBias,Tt.shadowRadius=Mt.radius,Tt.shadowMapSize=Mt.mapSize,s.directionalShadow[w]=Tt,s.directionalShadowMap[w]=pt,s.directionalShadowMatrix[w]=X.shadow.matrix,F++}s.directional[w]=ht,w++}else if(X.isSpotLight){let ht=e.get(X);ht.position.setFromMatrixPosition(X.matrixWorld),ht.color.copy(et).multiplyScalar(rt*O),ht.distance=_t,ht.coneCos=Math.cos(X.angle),ht.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),ht.decay=X.decay,s.spot[_]=ht;let Mt=X.shadow;if(X.map&&(s.spotLightMap[G]=X.map,G++,Mt.updateMatrices(X),X.castShadow&&j++),s.spotLightMatrix[_]=Mt.matrix,X.castShadow){let Tt=n.get(X);Tt.shadowBias=Mt.bias,Tt.shadowNormalBias=Mt.normalBias,Tt.shadowRadius=Mt.radius,Tt.shadowMapSize=Mt.mapSize,s.spotShadow[_]=Tt,s.spotShadowMap[_]=pt,z++}_++}else if(X.isRectAreaLight){let ht=e.get(X);ht.color.copy(et).multiplyScalar(rt),ht.halfWidth.set(X.width*.5,0,0),ht.halfHeight.set(0,X.height*.5,0),s.rectArea[P]=ht,P++}else if(X.isPointLight){let ht=e.get(X);if(ht.color.copy(X.color).multiplyScalar(X.intensity*O),ht.distance=X.distance,ht.decay=X.decay,X.castShadow){let Mt=X.shadow,Tt=n.get(X);Tt.shadowBias=Mt.bias,Tt.shadowNormalBias=Mt.normalBias,Tt.shadowRadius=Mt.radius,Tt.shadowMapSize=Mt.mapSize,Tt.shadowCameraNear=Mt.camera.near,Tt.shadowCameraFar=Mt.camera.far,s.pointShadow[y]=Tt,s.pointShadowMap[y]=pt,s.pointShadowMatrix[y]=X.shadow.matrix,W++}s.point[y]=ht,y++}else if(X.isHemisphereLight){let ht=e.get(X);ht.skyColor.copy(X.color).multiplyScalar(rt*O),ht.groundColor.copy(X.groundColor).multiplyScalar(rt*O),s.hemi[T]=ht,T++}}P>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Wt.LTC_FLOAT_1,s.rectAreaLTC2=Wt.LTC_FLOAT_2):(s.rectAreaLTC1=Wt.LTC_HALF_1,s.rectAreaLTC2=Wt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Wt.LTC_FLOAT_1,s.rectAreaLTC2=Wt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Wt.LTC_HALF_1,s.rectAreaLTC2=Wt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=g,s.ambient[2]=M;let tt=s.hash;(tt.directionalLength!==w||tt.pointLength!==y||tt.spotLength!==_||tt.rectAreaLength!==P||tt.hemiLength!==T||tt.numDirectionalShadows!==F||tt.numPointShadows!==W||tt.numSpotShadows!==z||tt.numSpotMaps!==G||tt.numLightProbes!==L)&&(s.directional.length=w,s.spot.length=_,s.rectArea.length=P,s.point.length=y,s.hemi.length=T,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.pointShadow.length=W,s.pointShadowMap.length=W,s.spotShadow.length=z,s.spotShadowMap.length=z,s.directionalShadowMatrix.length=F,s.pointShadowMatrix.length=W,s.spotLightMatrix.length=z+G-j,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=j,s.numLightProbes=L,tt.directionalLength=w,tt.pointLength=y,tt.spotLength=_,tt.rectAreaLength=P,tt.hemiLength=T,tt.numDirectionalShadows=F,tt.numPointShadows=W,tt.numSpotShadows=z,tt.numSpotMaps=G,tt.numLightProbes=L,s.version=d_++)}function c(d,m){let h=0,g=0,M=0,w=0,y=0,_=m.matrixWorldInverse;for(let P=0,T=d.length;P<T;P++){let F=d[P];if(F.isDirectionalLight){let W=s.directional[h];W.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(_),h++}else if(F.isSpotLight){let W=s.spot[M];W.position.setFromMatrixPosition(F.matrixWorld),W.position.applyMatrix4(_),W.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(_),M++}else if(F.isRectAreaLight){let W=s.rectArea[w];W.position.setFromMatrixPosition(F.matrixWorld),W.position.applyMatrix4(_),a.identity(),o.copy(F.matrixWorld),o.premultiply(_),a.extractRotation(o),W.halfWidth.set(F.width*.5,0,0),W.halfHeight.set(0,F.height*.5,0),W.halfWidth.applyMatrix4(a),W.halfHeight.applyMatrix4(a),w++}else if(F.isPointLight){let W=s.point[g];W.position.setFromMatrixPosition(F.matrixWorld),W.position.applyMatrix4(_),g++}else if(F.isHemisphereLight){let W=s.hemi[y];W.direction.setFromMatrixPosition(F.matrixWorld),W.direction.transformDirection(_),y++}}}return{setup:l,setupView:c,state:s}}function pf(i,t){let e=new m_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(m){n.push(m)}function a(m){s.push(m)}function l(m){e.setup(n,m)}function c(m){e.setupView(n,m)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g_(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new pf(i,t),e.set(r,[l])):o>=a.length?(l=new pf(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Tc=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},__=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function y_(i,t,e){let n=new Qr,s=new Nt,r=new Nt,o=new bn,a=new Tc({depthPacking:bp}),l=new wc,c={},d=e.maxTextureSize,m={[cs]:In,[In]:cs,[nn]:nn},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:__,fragmentShader:x_}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let M=new Pe;M.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ee(M,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let _=this.type;this.render=function(z,G,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||z.length===0)return;let L=i.getRenderTarget(),O=i.getActiveCubeFace(),tt=i.getActiveMipmapLevel(),lt=i.state;lt.setBlending(os),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);let Ct=_!==Ui&&this.type===Ui,X=_===Ui&&this.type!==Ui;for(let et=0,rt=z.length;et<rt;et++){let _t=z[et],pt=_t.shadow;if(pt===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(pt.autoUpdate===!1&&pt.needsUpdate===!1)continue;s.copy(pt.mapSize);let ht=pt.getFrameExtents();if(s.multiply(ht),r.copy(pt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ht.x),s.x=r.x*ht.x,pt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ht.y),s.y=r.y*ht.y,pt.mapSize.y=r.y)),pt.map===null||Ct===!0||X===!0){let Tt=this.type!==Ui?{minFilter:xn,magFilter:xn}:{};pt.map!==null&&pt.map.dispose(),pt.map=new Hi(s.x,s.y,Tt),pt.map.texture.name=_t.name+".shadowMap",pt.camera.updateProjectionMatrix()}i.setRenderTarget(pt.map),i.clear();let Mt=pt.getViewportCount();for(let Tt=0;Tt<Mt;Tt++){let Dt=pt.getViewport(Tt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),lt.viewport(o),pt.updateMatrices(_t,Tt),n=pt.getFrustum(),F(G,j,pt.camera,_t,this.type)}pt.isPointLightShadow!==!0&&this.type===Ui&&P(pt,j),pt.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(L,O,tt)};function P(z,G){let j=t.update(w);h.defines.VSM_SAMPLES!==z.blurSamples&&(h.defines.VSM_SAMPLES=z.blurSamples,g.defines.VSM_SAMPLES=z.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Hi(s.x,s.y)),h.uniforms.shadow_pass.value=z.map.texture,h.uniforms.resolution.value=z.mapSize,h.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(G,null,j,h,w,null),g.uniforms.shadow_pass.value=z.mapPass.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(G,null,j,g,w,null)}function T(z,G,j,L){let O=null,tt=j.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(tt!==void 0)O=tt;else if(O=j.isPointLight===!0?l:a,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let lt=O.uuid,Ct=G.uuid,X=c[lt];X===void 0&&(X={},c[lt]=X);let et=X[Ct];et===void 0&&(et=O.clone(),X[Ct]=et,G.addEventListener("dispose",W)),O=et}if(O.visible=G.visible,O.wireframe=G.wireframe,L===Ui?O.side=G.shadowSide!==null?G.shadowSide:G.side:O.side=G.shadowSide!==null?G.shadowSide:m[G.side],O.alphaMap=G.alphaMap,O.alphaTest=G.alphaTest,O.map=G.map,O.clipShadows=G.clipShadows,O.clippingPlanes=G.clippingPlanes,O.clipIntersection=G.clipIntersection,O.displacementMap=G.displacementMap,O.displacementScale=G.displacementScale,O.displacementBias=G.displacementBias,O.wireframeLinewidth=G.wireframeLinewidth,O.linewidth=G.linewidth,j.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let lt=i.properties.get(O);lt.light=j}return O}function F(z,G,j,L,O){if(z.visible===!1)return;if(z.layers.test(G.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&O===Ui)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,z.matrixWorld);let Ct=t.update(z),X=z.material;if(Array.isArray(X)){let et=Ct.groups;for(let rt=0,_t=et.length;rt<_t;rt++){let pt=et[rt],ht=X[pt.materialIndex];if(ht&&ht.visible){let Mt=T(z,ht,L,O);z.onBeforeShadow(i,z,G,j,Ct,Mt,pt),i.renderBufferDirect(j,null,Ct,Mt,z,pt),z.onAfterShadow(i,z,G,j,Ct,Mt,pt)}}}else if(X.visible){let et=T(z,X,L,O);z.onBeforeShadow(i,z,G,j,Ct,et,null),i.renderBufferDirect(j,null,Ct,et,z,null),z.onAfterShadow(i,z,G,j,Ct,et,null)}}let lt=z.children;for(let Ct=0,X=lt.length;Ct<X;Ct++)F(lt[Ct],G,j,L,O)}function W(z){z.target.removeEventListener("dispose",W);for(let j in c){let L=c[j],O=z.target.uuid;O in L&&(L[O].dispose(),delete L[O])}}}function v_(i,t,e){let n=e.isWebGL2;function s(){let q=!1,Yt=new bn,Zt=null,ge=new bn(0,0,0,0);return{setMask:function(le){Zt!==le&&!q&&(i.colorMask(le,le,le,le),Zt=le)},setLocked:function(le){q=le},setClear:function(le,Xe,qe,fn,wn){wn===!0&&(le*=fn,Xe*=fn,qe*=fn),Yt.set(le,Xe,qe,fn),ge.equals(Yt)===!1&&(i.clearColor(le,Xe,qe,fn),ge.copy(Yt))},reset:function(){q=!1,Zt=null,ge.set(-1,0,0,0)}}}function r(){let q=!1,Yt=null,Zt=null,ge=null;return{setTest:function(le){le?Xt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(le){Yt!==le&&!q&&(i.depthMask(le),Yt=le)},setFunc:function(le){if(Zt!==le){switch(le){case tp:i.depthFunc(i.NEVER);break;case ep:i.depthFunc(i.ALWAYS);break;case np:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case ip:i.depthFunc(i.EQUAL);break;case sp:i.depthFunc(i.GEQUAL);break;case rp:i.depthFunc(i.GREATER);break;case op:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=le}},setLocked:function(le){q=le},setClear:function(le){ge!==le&&(i.clearDepth(le),ge=le)},reset:function(){q=!1,Yt=null,Zt=null,ge=null}}}function o(){let q=!1,Yt=null,Zt=null,ge=null,le=null,Xe=null,qe=null,fn=null,wn=null;return{setTest:function(Ye){q||(Ye?Xt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Ye){Yt!==Ye&&!q&&(i.stencilMask(Ye),Yt=Ye)},setFunc:function(Ye,Mn,Xn){(Zt!==Ye||ge!==Mn||le!==Xn)&&(i.stencilFunc(Ye,Mn,Xn),Zt=Ye,ge=Mn,le=Xn)},setOp:function(Ye,Mn,Xn){(Xe!==Ye||qe!==Mn||fn!==Xn)&&(i.stencilOp(Ye,Mn,Xn),Xe=Ye,qe=Mn,fn=Xn)},setLocked:function(Ye){q=Ye},setClear:function(Ye){wn!==Ye&&(i.clearStencil(Ye),wn=Ye)},reset:function(){q=!1,Yt=null,Zt=null,ge=null,le=null,Xe=null,qe=null,fn=null,wn=null}}}let a=new s,l=new r,c=new o,d=new WeakMap,m=new WeakMap,h={},g={},M=new WeakMap,w=[],y=null,_=!1,P=null,T=null,F=null,W=null,z=null,G=null,j=null,L=new te(0,0,0),O=0,tt=!1,lt=null,Ct=null,X=null,et=null,rt=null,_t=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),pt=!1,ht=0,Mt=i.getParameter(i.VERSION);Mt.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Mt)[1]),pt=ht>=1):Mt.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Mt)[1]),pt=ht>=2);let Tt=null,Dt={},at=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),kt=new bn().fromArray(at),Jt=new bn().fromArray(xt);function Gt(q,Yt,Zt,ge){let le=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(q,Xe),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Zt;qe++)n&&(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)?i.texImage3D(Yt,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Yt+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Xe}let oe={};oe[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(oe[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xt(i.DEPTH_TEST),l.setFunc(da),Kt(!1),D(Zh),Xt(i.CULL_FACE),ct(os);function Xt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function $t(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function de(q,Yt){return g[q]!==Yt?(i.bindFramebuffer(q,Yt),g[q]=Yt,n&&(q===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Yt),q===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Yt)),!0):!1}function V(q,Yt){let Zt=w,ge=!1;if(q)if(Zt=M.get(Yt),Zt===void 0&&(Zt=[],M.set(Yt,Zt)),q.isWebGLMultipleRenderTargets){let le=q.texture;if(Zt.length!==le.length||Zt[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,qe=le.length;Xe<qe;Xe++)Zt[Xe]=i.COLOR_ATTACHMENT0+Xe;Zt.length=le.length,ge=!0}}else Zt[0]!==i.COLOR_ATTACHMENT0&&(Zt[0]=i.COLOR_ATTACHMENT0,ge=!0);else Zt[0]!==i.BACK&&(Zt[0]=i.BACK,ge=!0);ge&&(e.isWebGL2?i.drawBuffers(Zt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Zt))}function Y(q){return y!==q?(i.useProgram(q),y=q,!0):!1}let ft={[Ss]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};if(n)ft[Kh]=i.MIN,ft[Qh]=i.MAX;else{let q=t.get("EXT_blend_minmax");q!==null&&(ft[Kh]=q.MIN_EXT,ft[Qh]=q.MAX_EXT)}let At={[kd]:i.ZERO,[Gd]:i.ONE,[Vd]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(q,Yt,Zt,ge,le,Xe,qe,fn,wn,Ye){if(q===os){_===!0&&($t(i.BLEND),_=!1);return}if(_===!1&&(Xt(i.BLEND),_=!0),q!==Bd){if(q!==P||Ye!==tt){if((T!==Ss||z!==Ss)&&(i.blendEquation(i.FUNC_ADD),T=Ss,z=Ss),Ye)switch(q){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}F=null,W=null,G=null,j=null,L.set(0,0,0),O=0,P=q,tt=Ye}return}le=le||Yt,Xe=Xe||Zt,qe=qe||ge,(Yt!==T||le!==z)&&(i.blendEquationSeparate(ft[Yt],ft[le]),T=Yt,z=le),(Zt!==F||ge!==W||Xe!==G||qe!==j)&&(i.blendFuncSeparate(At[Zt],At[ge],At[Xe],At[qe]),F=Zt,W=ge,G=Xe,j=qe),(fn.equals(L)===!1||wn!==O)&&(i.blendColor(fn.r,fn.g,fn.b,wn),L.copy(fn),O=wn),P=q,tt=!1}function re(q,Yt){q.side===nn?$t(i.CULL_FACE):Xt(i.CULL_FACE);let Zt=q.side===In;Yt&&(Zt=!Zt),Kt(Zt),q.blending===dr&&q.transparent===!1?ct(os):ct(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);let ge=q.stencilWrite;c.setTest(ge),ge&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),K(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Xt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(q){lt!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),lt=q)}function D(q){q!==Fd?(Xt(i.CULL_FACE),q!==Ct&&(q===Zh?i.cullFace(i.BACK):q===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),Ct=q}function R(q){q!==X&&(pt&&i.lineWidth(q),X=q)}function K(q,Yt,Zt){q?(Xt(i.POLYGON_OFFSET_FILL),(et!==Yt||rt!==Zt)&&(i.polygonOffset(Yt,Zt),et=Yt,rt=Zt)):$t(i.POLYGON_OFFSET_FILL)}function yt(q){q?Xt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function Z(q){q===void 0&&(q=i.TEXTURE0+_t-1),Tt!==q&&(i.activeTexture(q),Tt=q)}function St(q,Yt,Zt){Zt===void 0&&(Tt===null?Zt=i.TEXTURE0+_t-1:Zt=Tt);let ge=Dt[Zt];ge===void 0&&(ge={type:void 0,texture:void 0},Dt[Zt]=ge),(ge.type!==q||ge.texture!==Yt)&&(Tt!==Zt&&(i.activeTexture(Zt),Tt=Zt),i.bindTexture(q,Yt||oe[q]),ge.type=q,ge.texture=Yt)}function Ut(){let q=Dt[Tt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(q){kt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),kt.copy(q))}function Ne(q){Jt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Jt.copy(q))}function Ke(q,Yt){let Zt=m.get(Yt);Zt===void 0&&(Zt=new WeakMap,m.set(Yt,Zt));let ge=Zt.get(q);ge===void 0&&(ge=i.getUniformBlockIndex(Yt,q.name),Zt.set(q,ge))}function Me(q,Yt){let ge=m.get(Yt).get(q);d.get(Yt)!==ge&&(i.uniformBlockBinding(Yt,ge,q.__bindingPointIndex),d.set(Yt,ge))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Tt=null,Dt={},g={},M=new WeakMap,w=[],y=null,_=!1,P=null,T=null,F=null,W=null,z=null,G=null,j=null,L=new te(0,0,0),O=0,tt=!1,lt=null,Ct=null,X=null,et=null,rt=null,kt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Xt,disable:$t,bindFramebuffer:de,drawBuffers:V,useProgram:Y,setBlending:ct,setMaterial:re,setFlipSided:Kt,setCullFace:D,setLineWidth:R,setPolygonOffset:K,setScissorTest:yt,activeTexture:Z,bindTexture:St,unbindTexture:Ut,compressedTexImage2D:vt,compressedTexImage3D:wt,texImage2D:ne,texImage3D:Qt,updateUBOMapping:Ke,uniformBlockBinding:Me,texStorage2D:be,texStorage3D:me,texSubImage2D:se,texSubImage3D:pe,compressedTexSubImage2D:Et,compressedTexSubImage3D:Oe,scissor:ve,viewport:Ne,reset:zt}}function M_(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,m,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,R){return g?new OffscreenCanvas(D,R):va("canvas")}function w(D,R,K,yt){let Z=1;if((D.width>yt||D.height>yt)&&(Z=yt/Math.max(D.width,D.height)),Z<1||R===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let St=R?pc:Math.floor,Ut=St(Z*D.width),vt=St(Z*D.height);m===void 0&&(m=M(Ut,vt));let wt=K?M(Ut,vt):m;return wt.width=Ut,wt.height=vt,wt.getContext("2d").drawImage(D,0,0,Ut,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Ut+"x"+vt+")."),wt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function y(D){return Pu(D.width)&&Pu(D.height)}function _(D){return a?!1:D.wrapS!==pi||D.wrapT!==pi||D.minFilter!==xn&&D.minFilter!==ei}function P(D,R){return D.generateMipmaps&&R&&D.minFilter!==xn&&D.minFilter!==ei}function T(D){i.generateMipmap(D)}function F(D,R,K,yt,Z=!1){if(a===!1)return R;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let St=R;if(R===i.RED&&(K===i.FLOAT&&(St=i.R32F),K===i.HALF_FLOAT&&(St=i.R16F),K===i.UNSIGNED_BYTE&&(St=i.R8)),R===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(St=i.R8UI),K===i.UNSIGNED_SHORT&&(St=i.R16UI),K===i.UNSIGNED_INT&&(St=i.R32UI),K===i.BYTE&&(St=i.R8I),K===i.SHORT&&(St=i.R16I),K===i.INT&&(St=i.R32I)),R===i.RG&&(K===i.FLOAT&&(St=i.RG32F),K===i.HALF_FLOAT&&(St=i.RG16F),K===i.UNSIGNED_BYTE&&(St=i.RG8)),R===i.RGBA){let Ut=Z?ga:Ze.getTransfer(yt);K===i.FLOAT&&(St=i.RGBA32F),K===i.HALF_FLOAT&&(St=i.RGBA16F),K===i.UNSIGNED_BYTE&&(St=Ut===en?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(St=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(St=i.RGB5_A1)}return(St===i.R16F||St===i.R32F||St===i.RG16F||St===i.RG32F||St===i.RGBA16F||St===i.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function W(D,R,K){return P(D,K)===!0||D.isFramebufferTexture&&D.minFilter!==xn&&D.minFilter!==ei?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function z(D){return D===xn||D===jh||D===El?i.NEAREST:i.LINEAR}function G(D){let R=D.target;R.removeEventListener("dispose",G),L(R),R.isVideoTexture&&d.delete(R)}function j(D){let R=D.target;R.removeEventListener("dispose",j),tt(R)}function L(D){let R=n.get(D);if(R.__webglInit===void 0)return;let K=D.source,yt=h.get(K);if(yt){let Z=yt[R.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&O(D),Object.keys(yt).length===0&&h.delete(K)}n.remove(D)}function O(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let K=D.source,yt=h.get(K);delete yt[R.__cacheKey],o.memory.textures--}function tt(D){let R=D.texture,K=n.get(D),yt=n.get(R);if(yt.__webglTexture!==void 0&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(K.__webglFramebuffer[Z]))for(let St=0;St<K.__webglFramebuffer[Z].length;St++)i.deleteFramebuffer(K.__webglFramebuffer[Z][St]);else i.deleteFramebuffer(K.__webglFramebuffer[Z]);K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer[Z])}else{if(Array.isArray(K.__webglFramebuffer))for(let Z=0;Z<K.__webglFramebuffer.length;Z++)i.deleteFramebuffer(K.__webglFramebuffer[Z]);else i.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&i.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let Z=0;Z<K.__webglColorRenderbuffer.length;Z++)K.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(K.__webglColorRenderbuffer[Z]);K.__webglDepthRenderbuffer&&i.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let Z=0,St=R.length;Z<St;Z++){let Ut=n.get(R[Z]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(R[Z])}n.remove(R),n.remove(D)}let lt=0;function Ct(){lt=0}function X(){let D=lt;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),lt+=1,D}function et(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function rt(D,R){let K=n.get(D);if(D.isVideoTexture&&re(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){let yt=D.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{kt(K,D,R);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+R)}function _t(D,R){let K=n.get(D);if(D.version>0&&K.__version!==D.version){kt(K,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+R)}function pt(D,R){let K=n.get(D);if(D.version>0&&K.__version!==D.version){kt(K,D,R);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+R)}function ht(D,R){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Jt(K,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+R)}let Mt={[Zr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},Tt={[xn]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[mp]:i.LINEAR_MIPMAP_NEAREST,[$r]:i.LINEAR_MIPMAP_LINEAR},Dt={[wp]:i.NEVER,[Ip]:i.ALWAYS,[Ap]:i.LESS,[Xf]:i.LEQUAL,[Rp]:i.EQUAL,[Lp]:i.GEQUAL,[Cp]:i.GREATER,[Pp]:i.NOTEQUAL};function at(D,R,K){if(K?(i.texParameteri(D,i.TEXTURE_WRAP_S,Mt[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Mt[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Mt[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Tt[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Tt[R.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(R.wrapS!==pi||R.wrapT!==pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,z(R.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,z(R.minFilter)),R.minFilter!==xn&&R.minFilter!==ei&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let yt=t.get("EXT_texture_filter_anisotropic");if(R.magFilter===xn||R.minFilter!==El&&R.minFilter!==$r||R.type===ss&&t.has("OES_texture_float_linear")===!1||a===!1&&R.type===Jr&&t.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(i.texParameterf(D,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function xt(D,R){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",G));let yt=R.source,Z=h.get(yt);Z===void 0&&(Z={},h.set(yt,Z));let St=et(R);if(St!==D.__cacheKey){Z[St]===void 0&&(Z[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),Z[St].usedTimes++;let Ut=Z[D.__cacheKey];Ut!==void 0&&(Z[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&O(R)),D.__cacheKey=St,D.__webglTexture=Z[St].texture}return K}function kt(D,R,K){let yt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(yt=i.TEXTURE_3D);let Z=xt(D,R),St=R.source;e.bindTexture(yt,D.__webglTexture,i.TEXTURE0+K);let Ut=n.get(St);if(St.version!==Ut.__version||Z===!0){e.activeTexture(i.TEXTURE0+K);let vt=Ze.getPrimaries(Ze.workingColorSpace),wt=R.colorSpace===ni?null:Ze.getPrimaries(R.colorSpace),se=R.colorSpace===ni||vt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let pe=_(R)&&y(R.image)===!1,Et=w(R.image,pe,!1,s.maxTextureSize);Et=Kt(R,Et);let Oe=y(Et)||a,be=r.convert(R.format,R.colorSpace),me=r.convert(R.type),ne=F(R.internalFormat,be,me,R.colorSpace,R.isVideoTexture);at(yt,R,Oe);let Qt,ve=R.mipmaps,Ne=a&&R.isVideoTexture!==!0&&ne!==Gf,Ke=Ut.__version===void 0||Z===!0,Me=W(R,Et,Oe);if(R.isDepthTexture)ne=i.DEPTH_COMPONENT,a?R.type===ss?ne=i.DEPTH_COMPONENT32F:R.type===is?ne=i.DEPTH_COMPONENT24:R.type===bs?ne=i.DEPTH24_STENCIL8:ne=i.DEPTH_COMPONENT16:R.type===ss&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===Ts&&ne===i.DEPTH_COMPONENT&&R.type!==eh&&R.type!==is&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=is,me=r.convert(R.type)),R.format===xr&&ne===i.DEPTH_COMPONENT&&(ne=i.DEPTH_STENCIL,R.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=bs,me=r.convert(R.type))),Ke&&(Ne?e.texStorage2D(i.TEXTURE_2D,1,ne,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,be,me,null));else if(R.isDataTexture)if(ve.length>0&&Oe){Ne&&Ke&&e.texStorage2D(i.TEXTURE_2D,Me,ne,ve[0].width,ve[0].height);for(let zt=0,q=ve.length;zt<q;zt++)Qt=ve[zt],Ne?e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Qt.width,Qt.height,be,me,Qt.data):e.texImage2D(i.TEXTURE_2D,zt,ne,Qt.width,Qt.height,0,be,me,Qt.data);R.generateMipmaps=!1}else Ne?(Ke&&e.texStorage2D(i.TEXTURE_2D,Me,ne,Et.width,Et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,be,me,Et.data)):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,be,me,Et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ne&&Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,ne,ve[0].width,ve[0].height,Et.depth);for(let zt=0,q=ve.length;zt<q;zt++)Qt=ve[zt],R.format!==mi?be!==null?Ne?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Qt.width,Qt.height,Et.depth,be,Qt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,ne,Qt.width,Qt.height,Et.depth,0,Qt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Qt.width,Qt.height,Et.depth,be,me,Qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,ne,Qt.width,Qt.height,Et.depth,0,be,me,Qt.data)}else{Ne&&Ke&&e.texStorage2D(i.TEXTURE_2D,Me,ne,ve[0].width,ve[0].height);for(let zt=0,q=ve.length;zt<q;zt++)Qt=ve[zt],R.format!==mi?be!==null?Ne?e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Qt.width,Qt.height,be,Qt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,ne,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Qt.width,Qt.height,be,me,Qt.data):e.texImage2D(i.TEXTURE_2D,zt,ne,Qt.width,Qt.height,0,be,me,Qt.data)}else if(R.isDataArrayTexture)Ne?(Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,ne,Et.width,Et.height,Et.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,be,me,Et.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,Et.width,Et.height,Et.depth,0,be,me,Et.data);else if(R.isData3DTexture)Ne?(Ke&&e.texStorage3D(i.TEXTURE_3D,Me,ne,Et.width,Et.height,Et.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,be,me,Et.data)):e.texImage3D(i.TEXTURE_3D,0,ne,Et.width,Et.height,Et.depth,0,be,me,Et.data);else if(R.isFramebufferTexture){if(Ke)if(Ne)e.texStorage2D(i.TEXTURE_2D,Me,ne,Et.width,Et.height);else{let zt=Et.width,q=Et.height;for(let Yt=0;Yt<Me;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ne,zt,q,0,be,me,null),zt>>=1,q>>=1}}else if(ve.length>0&&Oe){Ne&&Ke&&e.texStorage2D(i.TEXTURE_2D,Me,ne,ve[0].width,ve[0].height);for(let zt=0,q=ve.length;zt<q;zt++)Qt=ve[zt],Ne?e.texSubImage2D(i.TEXTURE_2D,zt,0,0,be,me,Qt):e.texImage2D(i.TEXTURE_2D,zt,ne,be,me,Qt);R.generateMipmaps=!1}else Ne?(Ke&&e.texStorage2D(i.TEXTURE_2D,Me,ne,Et.width,Et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,be,me,Et)):e.texImage2D(i.TEXTURE_2D,0,ne,be,me,Et);P(R,Oe)&&T(yt),Ut.__version=St.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Jt(D,R,K){if(R.image.length!==6)return;let yt=xt(D,R),Z=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let St=n.get(Z);if(Z.version!==St.__version||yt===!0){e.activeTexture(i.TEXTURE0+K);let Ut=Ze.getPrimaries(Ze.workingColorSpace),vt=R.colorSpace===ni?null:Ze.getPrimaries(R.colorSpace),wt=R.colorSpace===ni||Ut===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let se=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Et=[];for(let zt=0;zt<6;zt++)!se&&!pe?Et[zt]=w(R.image[zt],!1,!0,s.maxCubemapSize):Et[zt]=pe?R.image[zt].image:R.image[zt],Et[zt]=Kt(R,Et[zt]);let Oe=Et[0],be=y(Oe)||a,me=r.convert(R.format,R.colorSpace),ne=r.convert(R.type),Qt=F(R.internalFormat,me,ne,R.colorSpace),ve=a&&R.isVideoTexture!==!0,Ne=St.__version===void 0||yt===!0,Ke=W(R,Oe,be);at(i.TEXTURE_CUBE_MAP,R,be);let Me;if(se){ve&&Ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Qt,Oe.width,Oe.height);for(let zt=0;zt<6;zt++){Me=Et[zt].mipmaps;for(let q=0;q<Me.length;q++){let Yt=Me[q];R.format!==mi?me!==null?ve?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q,0,0,Yt.width,Yt.height,me,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q,Qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q,0,0,Yt.width,Yt.height,me,ne,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q,Qt,Yt.width,Yt.height,0,me,ne,Yt.data)}}}else{Me=R.mipmaps,ve&&Ne&&(Me.length>0&&Ke++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Qt,Et[0].width,Et[0].height));for(let zt=0;zt<6;zt++)if(pe){ve?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Et[zt].width,Et[zt].height,me,ne,Et[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Qt,Et[zt].width,Et[zt].height,0,me,ne,Et[zt].data);for(let q=0;q<Me.length;q++){let Zt=Me[q].image[zt].image;ve?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q+1,0,0,Zt.width,Zt.height,me,ne,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q+1,Qt,Zt.width,Zt.height,0,me,ne,Zt.data)}}else{ve?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,me,ne,Et[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Qt,me,ne,Et[zt]);for(let q=0;q<Me.length;q++){let Yt=Me[q];ve?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q+1,0,0,me,ne,Yt.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,q+1,Qt,me,ne,Yt.image[zt])}}}P(R,be)&&T(i.TEXTURE_CUBE_MAP),St.__version=Z.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Gt(D,R,K,yt,Z,St){let Ut=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),wt=F(K.internalFormat,Ut,vt,K.colorSpace);if(!n.get(R).__hasExternalTextures){let pe=Math.max(1,R.width>>St),Et=Math.max(1,R.height>>St);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,St,wt,pe,Et,R.depth,0,Ut,vt,null):e.texImage2D(Z,St,wt,pe,Et,0,Ut,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ct(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,Z,n.get(K).__webglTexture,0,At(R)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,Z,n.get(K).__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(D,R,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer&&!R.stencilBuffer){let yt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(K||ct(R)){let Z=R.depthTexture;Z&&Z.isDepthTexture&&(Z.type===ss?yt=i.DEPTH_COMPONENT32F:Z.type===is&&(yt=i.DEPTH_COMPONENT24));let St=At(R);ct(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,yt,R.width,R.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,St,yt,R.width,R.height)}else i.renderbufferStorage(i.RENDERBUFFER,yt,R.width,R.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(R.depthBuffer&&R.stencilBuffer){let yt=At(R);K&&ct(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,R.width,R.height):ct(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{let yt=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let Z=0;Z<yt.length;Z++){let St=yt[Z],Ut=r.convert(St.format,St.colorSpace),vt=r.convert(St.type),wt=F(St.internalFormat,Ut,vt,St.colorSpace),se=At(R);K&&ct(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,wt,R.width,R.height):ct(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,wt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),rt(R.depthTexture,0);let yt=n.get(R.depthTexture).__webglTexture,Z=At(R);if(R.depthTexture.format===Ts)ct(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(R.depthTexture.format===xr)ct(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function $t(D){let R=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Xt(R.__webglFramebuffer,D)}else if(K){R.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[yt]),R.__webglDepthbuffer[yt]=i.createRenderbuffer(),oe(R.__webglDepthbuffer[yt],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=i.createRenderbuffer(),oe(R.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(D,R,K){let yt=n.get(D);R!==void 0&&Gt(yt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&$t(D)}function V(D){let R=D.texture,K=n.get(D),yt=n.get(R);D.addEventListener("dispose",j),D.isWebGLMultipleRenderTargets!==!0&&(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=R.version,o.memory.textures++);let Z=D.isWebGLCubeRenderTarget===!0,St=D.isWebGLMultipleRenderTargets===!0,Ut=y(D)||a;if(Z){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let wt=0;wt<R.mipmaps.length;wt++)K.__webglFramebuffer[vt][wt]=i.createFramebuffer()}else K.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)K.__webglFramebuffer[vt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(St)if(s.drawBuffers){let vt=D.texture;for(let wt=0,se=vt.length;wt<se;wt++){let pe=n.get(vt[wt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&ct(D)===!1){let vt=St?R:[R];K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){let se=vt[wt];K.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[wt]);let pe=r.convert(se.format,se.colorSpace),Et=r.convert(se.type),Oe=F(se.internalFormat,pe,Et,se.colorSpace,D.isXRRenderTarget===!0),be=At(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,Oe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,K.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),at(i.TEXTURE_CUBE_MAP,R,Ut);for(let vt=0;vt<6;vt++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Gt(K.__webglFramebuffer[vt][wt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else Gt(K.__webglFramebuffer[vt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);P(R,Ut)&&T(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){let vt=D.texture;for(let wt=0,se=vt.length;wt<se;wt++){let pe=vt[wt],Et=n.get(pe);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),at(i.TEXTURE_2D,pe,Ut),Gt(K.__webglFramebuffer,D,pe,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),P(pe,Ut)&&T(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?vt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,yt.__webglTexture),at(vt,R,Ut),a&&R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)Gt(K.__webglFramebuffer[wt],D,R,i.COLOR_ATTACHMENT0,vt,wt);else Gt(K.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,vt,0);P(R,Ut)&&T(vt),e.unbindTexture()}D.depthBuffer&&$t(D)}function Y(D){let R=y(D)||a,K=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let yt=0,Z=K.length;yt<Z;yt++){let St=K[yt];if(P(St,R)){let Ut=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,vt=n.get(St).__webglTexture;e.bindTexture(Ut,vt),T(Ut),e.unbindTexture()}}}function ft(D){if(a&&D.samples>0&&ct(D)===!1){let R=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],K=D.width,yt=D.height,Z=i.COLOR_BUFFER_BIT,St=[],Ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(D),wt=D.isWebGLMultipleRenderTargets===!0;if(wt)for(let se=0;se<R.length;se++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let se=0;se<R.length;se++){St.push(i.COLOR_ATTACHMENT0+se),D.depthBuffer&&St.push(Ut);let pe=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(pe===!1&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),wt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[se]),pe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ut]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ut])),wt){let Et=n.get(R[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,K,yt,0,0,K,yt,Z,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let se=0;se<R.length;se++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,vt.__webglColorRenderbuffer[se]);let pe=n.get(R[se]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function At(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let R=n.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function re(D){let R=o.render.frame;d.get(D)!==R&&(d.set(D,R),D.update())}function Kt(D,R){let K=D.colorSpace,yt=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===fc||K!==zi&&K!==ni&&(Ze.getTransfer(K)===en?a===!1?t.has("EXT_sRGB")===!0&&yt===mi?(D.format=fc,D.minFilter=ei,D.generateMipmaps=!1):R=Ma.sRGBToLinear(R):(yt!==mi||Z!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}this.allocateTextureUnit=X,this.resetTextureUnits=Ct,this.setTexture2D=rt,this.setTexture2DArray=_t,this.setTexture3D=pt,this.setTextureCube=ht,this.rebindTextures=de,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=ct}function S_(i,t,e){let n=e.isWebGL2;function s(r,o=ni){let a,l=Ze.getTransfer(o);if(r===ls)return i.UNSIGNED_BYTE;if(r===Of)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Bf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===gp)return i.BYTE;if(r===_p)return i.SHORT;if(r===eh)return i.UNSIGNED_SHORT;if(r===Ff)return i.INT;if(r===is)return i.UNSIGNED_INT;if(r===ss)return i.FLOAT;if(r===Jr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===xp)return i.ALPHA;if(r===mi)return i.RGBA;if(r===yp)return i.LUMINANCE;if(r===vp)return i.LUMINANCE_ALPHA;if(r===Ts)return i.DEPTH_COMPONENT;if(r===xr)return i.DEPTH_STENCIL;if(r===fc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===nh)return i.RED;if(r===zf)return i.RED_INTEGER;if(r===Mp)return i.RG;if(r===Hf)return i.RG_INTEGER;if(r===kf)return i.RGBA_INTEGER;if(r===bl||r===Tl||r===wl||r===Al)if(l===en)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===bl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===bl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Al)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===tu||r===eu||r===nu||r===iu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===tu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===eu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===iu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===su||r===ru)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===su)return l===en?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ru)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ou||r===au||r===lu||r===cu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===_u||r===xu||r===yu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ou)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===au)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===cu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===uu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===du)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_u)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yu)return l===en?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rl||r===vu||r===Mu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Rl)return l===en?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sp||r===Su||r===Eu||r===bu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Rl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Su)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Eu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ac=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ln=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},E_={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let w of t.hand.values()){let y=e.getJointPose(w,n),_=this._getHandJoint(c,w);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=d.position.distanceTo(m.position),g=.02,M=.005;c.inputState.pinching&&h>g+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rc=class extends hs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,m=null,h=null,g=null,M=null,w=e.getContextAttributes(),y=null,_=null,P=[],T=[],F=new Nt,W=null,z=new Wn;z.layers.enable(1),z.viewport=new bn;let G=new Wn;G.layers.enable(2),G.viewport=new bn;let j=[z,G],L=new Ac;L.layers.enable(1),L.layers.enable(2);let O=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let xt=P[at];return xt===void 0&&(xt=new Wr,P[at]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(at){let xt=P[at];return xt===void 0&&(xt=new Wr,P[at]=xt),xt.getGripSpace()},this.getHand=function(at){let xt=P[at];return xt===void 0&&(xt=new Wr,P[at]=xt),xt.getHandSpace()};function lt(at){let xt=T.indexOf(at.inputSource);if(xt===-1)return;let kt=P[xt];kt!==void 0&&(kt.update(at.inputSource,at.frame,c||o),kt.dispatchEvent({type:at.type,data:at.inputSource}))}function Ct(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",Ct),s.removeEventListener("inputsourceschange",X);for(let at=0;at<P.length;at++){let xt=T[at];xt!==null&&(T[at]=null,P[at].disconnect(xt))}O=null,tt=null,t.setRenderTarget(y),g=null,h=null,m=null,s=null,_=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(W),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",Ct),s.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await e.makeXRCompatible(),W=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let xt={antialias:s.renderState.layers===void 0?w.antialias:!0,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Hi(g.framebufferWidth,g.framebufferHeight,{format:mi,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil})}else{let xt=null,kt=null,Jt=null;w.depth&&(Jt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=w.stencil?xr:Ts,kt=w.stencil?bs:is);let Gt={colorFormat:e.RGBA8,depthFormat:Jt,scaleFactor:r};m=new XRWebGLBinding(s,e),h=m.createProjectionLayer(Gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Hi(h.textureWidth,h.textureHeight,{format:mi,type:ls,depthTexture:new La(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0});let oe=t.properties.get(_);oe.__ignoreDepthValues=h.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(at){for(let xt=0;xt<at.removed.length;xt++){let kt=at.removed[xt],Jt=T.indexOf(kt);Jt>=0&&(T[Jt]=null,P[Jt].disconnect(kt))}for(let xt=0;xt<at.added.length;xt++){let kt=at.added[xt],Jt=T.indexOf(kt);if(Jt===-1){for(let oe=0;oe<P.length;oe++)if(oe>=T.length){T.push(kt),Jt=oe;break}else if(T[oe]===null){T[oe]=kt,Jt=oe;break}if(Jt===-1)break}let Gt=P[Jt];Gt&&Gt.connect(kt)}}let et=new k,rt=new k;function _t(at,xt,kt){et.setFromMatrixPosition(xt.matrixWorld),rt.setFromMatrixPosition(kt.matrixWorld);let Jt=et.distanceTo(rt),Gt=xt.projectionMatrix.elements,oe=kt.projectionMatrix.elements,Xt=Gt[14]/(Gt[10]-1),$t=Gt[14]/(Gt[10]+1),de=(Gt[9]+1)/Gt[5],V=(Gt[9]-1)/Gt[5],Y=(Gt[8]-1)/Gt[0],ft=(oe[8]+1)/oe[0],At=Xt*Y,ct=Xt*ft,re=Jt/(-Y+ft),Kt=re*-Y;xt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Kt),at.translateZ(re),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert();let D=Xt+re,R=$t+re,K=At-Kt,yt=ct+(Jt-Kt),Z=de*$t/R*D,St=V*$t/R*D;at.projectionMatrix.makePerspective(K,yt,Z,St,D,R),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}function pt(at,xt){xt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(xt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;L.near=G.near=z.near=at.near,L.far=G.far=z.far=at.far,(O!==L.near||tt!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,tt=L.far);let xt=at.parent,kt=L.cameras;pt(L,xt);for(let Jt=0;Jt<kt.length;Jt++)pt(kt[Jt],xt);kt.length===2?_t(L,z,G):L.projectionMatrix.copy(z.projectionMatrix),ht(at,L,xt)};function ht(at,xt,kt){kt===null?at.matrix.copy(xt.matrixWorld):(at.matrix.copy(kt.matrixWorld),at.matrix.invert(),at.matrix.multiply(xt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=dc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(at){l=at,h!==null&&(h.fixedFoveation=at),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=at)};let Mt=null;function Tt(at,xt){if(d=xt.getViewerPose(c||o),M=xt,d!==null){let kt=d.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let Jt=!1;kt.length!==L.cameras.length&&(L.cameras.length=0,Jt=!0);for(let Gt=0;Gt<kt.length;Gt++){let oe=kt[Gt],Xt=null;if(g!==null)Xt=g.getViewport(oe);else{let de=m.getViewSubImage(h,oe);Xt=de.viewport,Gt===0&&(t.setRenderTargetTextures(_,de.colorTexture,h.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(_))}let $t=j[Gt];$t===void 0&&($t=new Wn,$t.layers.enable(Gt),$t.viewport=new bn,j[Gt]=$t),$t.matrix.fromArray(oe.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(oe.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Gt===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Jt===!0&&L.cameras.push($t)}}for(let kt=0;kt<P.length;kt++){let Jt=T[kt],Gt=P[kt];Jt!==null&&Gt!==void 0&&Gt.update(Jt,xt,c||o)}Mt&&Mt(at,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),M=null}let Dt=new $f;Dt.setAnimationLoop(Tt),this.setAnimationLoop=function(at){Mt=at},this.dispose=function(){}}};function b_(i,t){function e(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,Zf(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,P,T,F){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(y,_):_.isMeshToonMaterial?(r(y,_),m(y,_)):_.isMeshPhongMaterial?(r(y,_),d(y,_)):_.isMeshStandardMaterial?(r(y,_),h(y,_),_.isMeshPhysicalMaterial&&g(y,_,F)):_.isMeshMatcapMaterial?(r(y,_),M(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),w(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(o(y,_),_.isLineDashedMaterial&&a(y,_)):_.isPointsMaterial?l(y,_,P,T):_.isSpriteMaterial?c(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,e(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===In&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,e(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===In&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,e(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,e(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let P=t.get(_).envMap;if(P&&(y.envMap.value=P,y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap){y.lightMap.value=_.lightMap;let T=i._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=_.lightMapIntensity*T,e(_.lightMap,y.lightMapTransform)}_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,y.aoMapTransform))}function o(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform))}function a(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function l(y,_,P,T){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*P,y.scale.value=T*.5,_.map&&(y.map.value=_.map,e(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function c(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function d(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function m(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function h(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,y.roughnessMapTransform)),t.get(_).envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function g(y,_,P){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===In&&y.clearcoatNormalScale.value.negate())),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,_){_.matcap&&(y.matcap.value=_.matcap)}function w(y,_){let P=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(P,T){let F=T.program;n.uniformBlockBinding(P,F)}function c(P,T){let F=s[P.id];F===void 0&&(M(P),F=d(P),s[P.id]=F,P.addEventListener("dispose",y));let W=T.program;n.updateUBOMapping(P,W);let z=t.render.frame;r[P.id]!==z&&(h(P),r[P.id]=z)}function d(P){let T=m();P.__bindingPointIndex=T;let F=i.createBuffer(),W=P.__size,z=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,W,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,F),F}function m(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(P){let T=s[P.id],F=P.uniforms,W=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let z=0,G=F.length;z<G;z++){let j=Array.isArray(F[z])?F[z]:[F[z]];for(let L=0,O=j.length;L<O;L++){let tt=j[L];if(g(tt,z,L,W)===!0){let lt=tt.__offset,Ct=Array.isArray(tt.value)?tt.value:[tt.value],X=0;for(let et=0;et<Ct.length;et++){let rt=Ct[et],_t=w(rt);typeof rt=="number"||typeof rt=="boolean"?(tt.__data[0]=rt,i.bufferSubData(i.UNIFORM_BUFFER,lt+X,tt.__data)):rt.isMatrix3?(tt.__data[0]=rt.elements[0],tt.__data[1]=rt.elements[1],tt.__data[2]=rt.elements[2],tt.__data[3]=0,tt.__data[4]=rt.elements[3],tt.__data[5]=rt.elements[4],tt.__data[6]=rt.elements[5],tt.__data[7]=0,tt.__data[8]=rt.elements[6],tt.__data[9]=rt.elements[7],tt.__data[10]=rt.elements[8],tt.__data[11]=0):(rt.toArray(tt.__data,X),X+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,lt,tt.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(P,T,F,W){let z=P.value,G=T+"_"+F;if(W[G]===void 0)return typeof z=="number"||typeof z=="boolean"?W[G]=z:W[G]=z.clone(),!0;{let j=W[G];if(typeof z=="number"||typeof z=="boolean"){if(j!==z)return W[G]=z,!0}else if(j.equals(z)===!1)return j.copy(z),!0}return!1}function M(P){let T=P.uniforms,F=0,W=16;for(let G=0,j=T.length;G<j;G++){let L=Array.isArray(T[G])?T[G]:[T[G]];for(let O=0,tt=L.length;O<tt;O++){let lt=L[O],Ct=Array.isArray(lt.value)?lt.value:[lt.value];for(let X=0,et=Ct.length;X<et;X++){let rt=Ct[X],_t=w(rt),pt=F%W;pt!==0&&W-pt<_t.boundary&&(F+=W-pt),lt.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=F,F+=_t.storage}}}let z=F%W;return z>0&&(F+=W-z),P.__size=F,P.__cache={},this}function w(P){let T={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(T.boundary=4,T.storage=4):P.isVector2?(T.boundary=8,T.storage=8):P.isVector3||P.isColor?(T.boundary=16,T.storage=12):P.isVector4?(T.boundary=16,T.storage=16):P.isMatrix3?(T.boundary=48,T.storage=48):P.isMatrix4?(T.boundary=64,T.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),T}function y(P){let T=P.target;T.removeEventListener("dispose",y);let F=o.indexOf(T.__bindingPointIndex);o.splice(F,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let P in s)i.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:l,update:c,dispose:_}}var jr=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=o;let g=new Uint32Array(4),M=new Int32Array(4),w=null,y=null,_=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this._useLegacyLights=!1,this.toneMapping=as,this.toneMappingExposure=1;let T=this,F=!1,W=0,z=0,G=null,j=-1,L=null,O=new bn,tt=new bn,lt=null,Ct=new te(0),X=0,et=e.width,rt=e.height,_t=1,pt=null,ht=null,Mt=new bn(0,0,et,rt),Tt=new bn(0,0,et,rt),Dt=!1,at=new Qr,xt=!1,kt=!1,Jt=null,Gt=new Be,oe=new Nt,Xt=new k,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return G===null?_t:1}let V=n;function Y(N,J){for(let nt=0;nt<N.length;nt++){let st=N[nt],it=e.getContext(st,J);if(it!==null)return it}return null}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),V===null){let J=["webgl2","webgl","experimental-webgl"];if(T.isWebGL1Renderer===!0&&J.shift(),V=Y(J,N),V===null)throw Y(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ft,At,ct,re,Kt,D,R,K,yt,Z,St,Ut,vt,wt,se,pe,Et,Oe,be,me,ne,Qt,ve,Ne;function Ke(){ft=new W1(V),At=new B1(V,ft,t),ft.init(At),Qt=new S_(V,ft,At),ct=new v_(V,ft,At),re=new Y1(V),Kt=new l_,D=new M_(V,ft,ct,Kt,At,Qt,re),R=new H1(T),K=new V1(T),yt=new em(V,At),ve=new F1(V,ft,yt,At),Z=new X1(V,yt,re,ve),St=new K1(V,Z,yt,re),be=new J1(V,At,D),pe=new z1(Kt),Ut=new a_(T,R,K,ft,At,ve,pe),vt=new b_(T,Kt),wt=new h_,se=new g_(ft,At),Oe=new N1(T,R,K,ct,St,h,l),Et=new y_(T,St,At),Ne=new T_(V,re,At,ct),me=new O1(V,ft,re,At),ne=new q1(V,ft,re,At),re.programs=Ut.programs,T.capabilities=At,T.extensions=ft,T.properties=Kt,T.renderLists=wt,T.shadowMap=Et,T.state=ct,T.info=re}Ke();let Me=new Rc(T,V);this.xr=Me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=ft.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ft.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(N){N!==void 0&&(_t=N,this.setSize(et,rt,!1))},this.getSize=function(N){return N.set(et,rt)},this.setSize=function(N,J,nt=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=N,rt=J,e.width=Math.floor(N*_t),e.height=Math.floor(J*_t),nt===!0&&(e.style.width=N+"px",e.style.height=J+"px"),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(et*_t,rt*_t).floor()},this.setDrawingBufferSize=function(N,J,nt){et=N,rt=J,_t=nt,e.width=Math.floor(N*nt),e.height=Math.floor(J*nt),this.setViewport(0,0,N,J)},this.getCurrentViewport=function(N){return N.copy(O)},this.getViewport=function(N){return N.copy(Mt)},this.setViewport=function(N,J,nt,st){N.isVector4?Mt.set(N.x,N.y,N.z,N.w):Mt.set(N,J,nt,st),ct.viewport(O.copy(Mt).multiplyScalar(_t).floor())},this.getScissor=function(N){return N.copy(Tt)},this.setScissor=function(N,J,nt,st){N.isVector4?Tt.set(N.x,N.y,N.z,N.w):Tt.set(N,J,nt,st),ct.scissor(tt.copy(Tt).multiplyScalar(_t).floor())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(N){ct.setScissorTest(Dt=N)},this.setOpaqueSort=function(N){pt=N},this.setTransparentSort=function(N){ht=N},this.getClearColor=function(N){return N.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(N=!0,J=!0,nt=!0){let st=0;if(N){let it=!1;if(G!==null){let Ft=G.texture.format;it=Ft===kf||Ft===Hf||Ft===zf}if(it){let Ft=G.texture.type,ie=Ft===ls||Ft===is||Ft===eh||Ft===bs||Ft===Of||Ft===Bf,he=Oe.getClearColor(),ue=Oe.getClearAlpha(),_e=he.r,ye=he.g,Se=he.b;ie?(g[0]=_e,g[1]=ye,g[2]=Se,g[3]=ue,V.clearBufferuiv(V.COLOR,0,g)):(M[0]=_e,M[1]=ye,M[2]=Se,M[3]=ue,V.clearBufferiv(V.COLOR,0,M))}else st|=V.COLOR_BUFFER_BIT}J&&(st|=V.DEPTH_BUFFER_BIT),nt&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),wt.dispose(),se.dispose(),Kt.dispose(),R.dispose(),K.dispose(),St.dispose(),ve.dispose(),Ne.dispose(),Ut.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",wn),Me.removeEventListener("sessionend",Ye),Jt&&(Jt.dispose(),Jt=null),Mn.stop()};function zt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let N=re.autoReset,J=Et.enabled,nt=Et.autoUpdate,st=Et.needsUpdate,it=Et.type;Ke(),re.autoReset=N,Et.enabled=J,Et.autoUpdate=nt,Et.needsUpdate=st,Et.type=it}function Yt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Zt(N){let J=N.target;J.removeEventListener("dispose",Zt),ge(J)}function ge(N){le(N),Kt.remove(N)}function le(N){let J=Kt.get(N).programs;J!==void 0&&(J.forEach(function(nt){Ut.releaseProgram(nt)}),N.isShaderMaterial&&Ut.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,nt,st,it,Ft){J===null&&(J=$t);let ie=it.isMesh&&it.matrixWorld.determinant()<0,he=nl(N,J,nt,st,it);ct.setMaterial(st,ie);let ue=nt.index,_e=1;if(st.wireframe===!0){if(ue=Z.getWireframeAttribute(nt),ue===void 0)return;_e=2}let ye=nt.drawRange,Se=nt.attributes.position,cn=ye.start*_e,An=(ye.start+ye.count)*_e;Ft!==null&&(cn=Math.max(cn,Ft.start*_e),An=Math.min(An,(Ft.start+Ft.count)*_e)),ue!==null?(cn=Math.max(cn,0),An=Math.min(An,ue.count)):Se!=null&&(cn=Math.max(cn,0),An=Math.min(An,Se.count));let dn=An-cn;if(dn<0||dn===1/0)return;ve.setup(it,st,he,nt,ue);let ai,Qe=me;if(ue!==null&&(ai=yt.get(ue),Qe=ne,Qe.setIndex(ai)),it.isMesh)st.wireframe===!0?(ct.setLineWidth(st.wireframeLinewidth*de()),Qe.setMode(V.LINES)):Qe.setMode(V.TRIANGLES);else if(it.isLine){let Ee=st.linewidth;Ee===void 0&&(Ee=1),ct.setLineWidth(Ee*de()),it.isLineSegments?Qe.setMode(V.LINES):it.isLineLoop?Qe.setMode(V.LINE_LOOP):Qe.setMode(V.LINE_STRIP)}else it.isPoints?Qe.setMode(V.POINTS):it.isSprite&&Qe.setMode(V.TRIANGLES);if(it.isBatchedMesh)Qe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else if(it.isInstancedMesh)Qe.renderInstances(cn,dn,it.count);else if(nt.isInstancedBufferGeometry){let Ee=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,_i=Math.min(nt.instanceCount,Ee);Qe.renderInstances(cn,dn,_i)}else Qe.render(cn,dn)};function Xe(N,J,nt){N.transparent===!0&&N.side===nn&&N.forceSinglePass===!1?(N.side=In,N.needsUpdate=!0,Is(N,J,nt),N.side=cs,N.needsUpdate=!0,Is(N,J,nt),N.side=nn):Is(N,J,nt)}this.compile=function(N,J,nt=null){nt===null&&(nt=N),y=se.get(nt),y.init(),P.push(y),nt.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),N!==nt&&N.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),y.setupLights(T._useLegacyLights);let st=new Set;return N.traverse(function(it){let Ft=it.material;if(Ft)if(Array.isArray(Ft))for(let ie=0;ie<Ft.length;ie++){let he=Ft[ie];Xe(he,nt,it),st.add(he)}else Xe(Ft,nt,it),st.add(Ft)}),P.pop(),y=null,st},this.compileAsync=function(N,J,nt=null){let st=this.compile(N,J,nt);return new Promise(it=>{function Ft(){if(st.forEach(function(ie){Kt.get(ie).currentProgram.isReady()&&st.delete(ie)}),st.size===0){it(N);return}setTimeout(Ft,10)}ft.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let qe=null;function fn(N){qe&&qe(N)}function wn(){Mn.stop()}function Ye(){Mn.start()}let Mn=new $f;Mn.setAnimationLoop(fn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(N){qe=N,Me.setAnimationLoop(N),N===null?Mn.stop():Mn.start()},Me.addEventListener("sessionstart",wn),Me.addEventListener("sessionend",Ye),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(J),J=Me.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,J,G),y=se.get(N,P.length),y.init(),P.push(y),Gt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),at.setFromProjectionMatrix(Gt),kt=this.localClippingEnabled,xt=pe.init(this.clippingPlanes,kt),w=wt.get(N,_.length),w.init(),_.push(w),Xn(N,J,0,T.sortObjects),w.finish(),T.sortObjects===!0&&w.sort(pt,ht),this.info.render.frame++,xt===!0&&pe.beginShadows();let nt=y.state.shadowsArray;if(Et.render(nt,N,J),xt===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Oe.render(w,N),y.setupLights(T._useLegacyLights),J.isArrayCamera){let st=J.cameras;for(let it=0,Ft=st.length;it<Ft;it++){let ie=st[it];Ar(w,N,ie,ie.viewport)}}else Ar(w,N,J);G!==null&&(D.updateMultisampleRenderTarget(G),D.updateRenderTargetMipmap(G)),N.isScene===!0&&N.onAfterRender(T,N,J),ve.resetDefaultState(),j=-1,L=null,P.pop(),P.length>0?y=P[P.length-1]:y=null,_.pop(),_.length>0?w=_[_.length-1]:w=null};function Xn(N,J,nt,st){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)nt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||at.intersectsSprite(N)){st&&Xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Gt);let ie=St.update(N),he=N.material;he.visible&&w.push(N,ie,he,nt,Xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||at.intersectsObject(N))){let ie=St.update(N),he=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Xt.copy(N.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Xt.copy(ie.boundingSphere.center)),Xt.applyMatrix4(N.matrixWorld).applyMatrix4(Gt)),Array.isArray(he)){let ue=ie.groups;for(let _e=0,ye=ue.length;_e<ye;_e++){let Se=ue[_e],cn=he[Se.materialIndex];cn&&cn.visible&&w.push(N,ie,cn,nt,Xt.z,Se)}}else he.visible&&w.push(N,ie,he,nt,Xt.z,null)}}let Ft=N.children;for(let ie=0,he=Ft.length;ie<he;ie++)Xn(Ft[ie],J,nt,st)}function Ar(N,J,nt,st){let it=N.opaque,Ft=N.transmissive,ie=N.transparent;y.setupLightsView(nt),xt===!0&&pe.setGlobalState(T.clippingPlanes,nt),Ft.length>0&&co(it,Ft,J,nt),st&&ct.viewport(O.copy(st)),it.length>0&&Ti(it,J,nt),Ft.length>0&&Ti(Ft,J,nt),ie.length>0&&Ti(ie,J,nt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function co(N,J,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Ft=At.isWebGL2;Jt===null&&(Jt=new Hi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")?Jr:ls,minFilter:$r,samples:Ft?4:0})),T.getDrawingBufferSize(oe),Ft?Jt.setSize(oe.x,oe.y):Jt.setSize(pc(oe.x),pc(oe.y));let ie=T.getRenderTarget();T.setRenderTarget(Jt),T.getClearColor(Ct),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear();let he=T.toneMapping;T.toneMapping=as,Ti(N,nt,st),D.updateMultisampleRenderTarget(Jt),D.updateRenderTargetMipmap(Jt);let ue=!1;for(let _e=0,ye=J.length;_e<ye;_e++){let Se=J[_e],cn=Se.object,An=Se.geometry,dn=Se.material,ai=Se.group;if(dn.side===nn&&cn.layers.test(st.layers)){let Qe=dn.side;dn.side=In,dn.needsUpdate=!0,Ls(cn,nt,st,An,dn,ai),dn.side=Qe,dn.needsUpdate=!0,ue=!0}}ue===!0&&(D.updateMultisampleRenderTarget(Jt),D.updateRenderTargetMipmap(Jt)),T.setRenderTarget(ie),T.setClearColor(Ct,X),T.toneMapping=he}function Ti(N,J,nt){let st=J.isScene===!0?J.overrideMaterial:null;for(let it=0,Ft=N.length;it<Ft;it++){let ie=N[it],he=ie.object,ue=ie.geometry,_e=st===null?ie.material:st,ye=ie.group;he.layers.test(nt.layers)&&Ls(he,J,nt,ue,_e,ye)}}function Ls(N,J,nt,st,it,Ft){N.onBeforeRender(T,J,nt,st,it,Ft),N.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),it.onBeforeRender(T,J,nt,st,N,Ft),it.transparent===!0&&it.side===nn&&it.forceSinglePass===!1?(it.side=In,it.needsUpdate=!0,T.renderBufferDirect(nt,J,st,it,N,Ft),it.side=cs,it.needsUpdate=!0,T.renderBufferDirect(nt,J,st,it,N,Ft),it.side=nn):T.renderBufferDirect(nt,J,st,it,N,Ft),N.onAfterRender(T,J,nt,st,it,Ft)}function Is(N,J,nt){J.isScene!==!0&&(J=$t);let st=Kt.get(N),it=y.state.lights,Ft=y.state.shadowsArray,ie=it.state.version,he=Ut.getParameters(N,it.state,Ft,J,nt),ue=Ut.getProgramCacheKey(he),_e=st.programs;st.environment=N.isMeshStandardMaterial?J.environment:null,st.fog=J.fog,st.envMap=(N.isMeshStandardMaterial?K:R).get(N.envMap||st.environment),_e===void 0&&(N.addEventListener("dispose",Zt),_e=new Map,st.programs=_e);let ye=_e.get(ue);if(ye!==void 0){if(st.currentProgram===ye&&st.lightsStateVersion===ie)return ho(N,he),ye}else he.uniforms=Ut.getUniforms(N),N.onBuild(nt,he,T),N.onBeforeCompile(he,T),ye=Ut.acquireProgram(he,ue),_e.set(ue,ye),st.uniforms=he.uniforms;let Se=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Se.clippingPlanes=pe.uniform),ho(N,he),st.needsLights=Un(N),st.lightsStateVersion=ie,st.needsLights&&(Se.ambientLightColor.value=it.state.ambient,Se.lightProbe.value=it.state.probe,Se.directionalLights.value=it.state.directional,Se.directionalLightShadows.value=it.state.directionalShadow,Se.spotLights.value=it.state.spot,Se.spotLightShadows.value=it.state.spotShadow,Se.rectAreaLights.value=it.state.rectArea,Se.ltc_1.value=it.state.rectAreaLTC1,Se.ltc_2.value=it.state.rectAreaLTC2,Se.pointLights.value=it.state.point,Se.pointLightShadows.value=it.state.pointShadow,Se.hemisphereLights.value=it.state.hemi,Se.directionalShadowMap.value=it.state.directionalShadowMap,Se.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Se.spotShadowMap.value=it.state.spotShadowMap,Se.spotLightMatrix.value=it.state.spotLightMatrix,Se.spotLightMap.value=it.state.spotLightMap,Se.pointShadowMap.value=it.state.pointShadowMap,Se.pointShadowMatrix.value=it.state.pointShadowMatrix),st.currentProgram=ye,st.uniformsList=null,ye}function Ds(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=mr.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function ho(N,J){let nt=Kt.get(N);nt.outputColorSpace=J.outputColorSpace,nt.batching=J.batching,nt.instancing=J.instancing,nt.instancingColor=J.instancingColor,nt.skinning=J.skinning,nt.morphTargets=J.morphTargets,nt.morphNormals=J.morphNormals,nt.morphColors=J.morphColors,nt.morphTargetsCount=J.morphTargetsCount,nt.numClippingPlanes=J.numClippingPlanes,nt.numIntersection=J.numClipIntersection,nt.vertexAlphas=J.vertexAlphas,nt.vertexTangents=J.vertexTangents,nt.toneMapping=J.toneMapping}function nl(N,J,nt,st,it){J.isScene!==!0&&(J=$t),D.resetTextureUnits();let Ft=J.fog,ie=st.isMeshStandardMaterial?J.environment:null,he=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:zi,ue=(st.isMeshStandardMaterial?K:R).get(st.envMap||ie),_e=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ye=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Se=!!nt.morphAttributes.position,cn=!!nt.morphAttributes.normal,An=!!nt.morphAttributes.color,dn=as;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(dn=T.toneMapping);let ai=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Qe=ai!==void 0?ai.length:0,Ee=Kt.get(st),_i=y.state.lights;if(xt===!0&&(kt===!0||N!==L)){let qn=N===L&&st.id===j;pe.setState(st,N,qn)}let Ge=!1;st.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==_i.state.version||Ee.outputColorSpace!==he||it.isBatchedMesh&&Ee.batching===!1||!it.isBatchedMesh&&Ee.batching===!0||it.isInstancedMesh&&Ee.instancing===!1||!it.isInstancedMesh&&Ee.instancing===!0||it.isSkinnedMesh&&Ee.skinning===!1||!it.isSkinnedMesh&&Ee.skinning===!0||it.isInstancedMesh&&Ee.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ee.instancingColor===!1&&it.instanceColor!==null||Ee.envMap!==ue||st.fog===!0&&Ee.fog!==Ft||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==pe.numPlanes||Ee.numIntersection!==pe.numIntersection)||Ee.vertexAlphas!==_e||Ee.vertexTangents!==ye||Ee.morphTargets!==Se||Ee.morphNormals!==cn||Ee.morphColors!==An||Ee.toneMapping!==dn||At.isWebGL2===!0&&Ee.morphTargetsCount!==Qe)&&(Ge=!0):(Ge=!0,Ee.__version=st.version);let xi=Ee.currentProgram;Ge===!0&&(xi=Is(st,J,it));let Us=!1,wi=!1,Xi=!1,Sn=xi.getUniforms(),li=Ee.uniforms;if(ct.useProgram(xi.program)&&(Us=!0,wi=!0,Xi=!0),st.id!==j&&(j=st.id,wi=!0),Us||L!==N){Sn.setValue(V,"projectionMatrix",N.projectionMatrix),Sn.setValue(V,"viewMatrix",N.matrixWorldInverse);let qn=Sn.map.cameraPosition;qn!==void 0&&qn.setValue(V,Xt.setFromMatrixPosition(N.matrixWorld)),At.logarithmicDepthBuffer&&Sn.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Sn.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),L!==N&&(L=N,wi=!0,Xi=!0)}if(it.isSkinnedMesh){Sn.setOptional(V,it,"bindMatrix"),Sn.setOptional(V,it,"bindMatrixInverse");let qn=it.skeleton;qn&&(At.floatVertexTextures?(qn.boneTexture===null&&qn.computeBoneTexture(),Sn.setValue(V,"boneTexture",qn.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}it.isBatchedMesh&&(Sn.setOptional(V,it,"batchingTexture"),Sn.setValue(V,"batchingTexture",it._matricesTexture,D));let fs=nt.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0&&At.isWebGL2===!0)&&be.update(it,nt,xi),(wi||Ee.receiveShadow!==it.receiveShadow)&&(Ee.receiveShadow=it.receiveShadow,Sn.setValue(V,"receiveShadow",it.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(li.envMap.value=ue,li.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),wi&&(Sn.setValue(V,"toneMappingExposure",T.toneMappingExposure),Ee.needsLights&&Rr(li,Xi),Ft&&st.fog===!0&&vt.refreshFogUniforms(li,Ft),vt.refreshMaterialUniforms(li,st,_t,rt,Jt),mr.upload(V,Ds(Ee),li,D)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(mr.upload(V,Ds(Ee),li,D),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Sn.setValue(V,"center",it.center),Sn.setValue(V,"modelViewMatrix",it.modelViewMatrix),Sn.setValue(V,"normalMatrix",it.normalMatrix),Sn.setValue(V,"modelMatrix",it.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let qn=st.uniformsGroups;for(let Cr=0,il=qn.length;Cr<il;Cr++)if(At.isWebGL2){let Pr=qn[Cr];Ne.update(Pr,xi),Ne.bind(Pr,xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return xi}function Rr(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function Un(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(N,J,nt){Kt.get(N.texture).__webglTexture=J,Kt.get(N.depthTexture).__webglTexture=nt;let st=Kt.get(N);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=nt===void 0,st.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,J){let nt=Kt.get(N);nt.__webglFramebuffer=J,nt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,nt=0){G=N,W=J,z=nt;let st=!0,it=null,Ft=!1,ie=!1;if(N){let ue=Kt.get(N);ue.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(V.FRAMEBUFFER,null),st=!1):ue.__webglFramebuffer===void 0?D.setupRenderTarget(N):ue.__hasExternalTextures&&D.rebindTextures(N,Kt.get(N.texture).__webglTexture,Kt.get(N.depthTexture).__webglTexture);let _e=N.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ie=!0);let ye=Kt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ye[J])?it=ye[J][nt]:it=ye[J],Ft=!0):At.isWebGL2&&N.samples>0&&D.useMultisampledRTT(N)===!1?it=Kt.get(N).__webglMultisampledFramebuffer:Array.isArray(ye)?it=ye[nt]:it=ye,O.copy(N.viewport),tt.copy(N.scissor),lt=N.scissorTest}else O.copy(Mt).multiplyScalar(_t).floor(),tt.copy(Tt).multiplyScalar(_t).floor(),lt=Dt;if(ct.bindFramebuffer(V.FRAMEBUFFER,it)&&At.drawBuffers&&st&&ct.drawBuffers(N,it),ct.viewport(O),ct.scissor(tt),ct.setScissorTest(lt),Ft){let ue=Kt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue.__webglTexture,nt)}else if(ie){let ue=Kt.get(N.texture),_e=J||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.__webglTexture,nt||0,_e)}j=-1},this.readRenderTargetPixels=function(N,J,nt,st,it,Ft,ie){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Kt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ie!==void 0&&(he=he[ie]),he){ct.bindFramebuffer(V.FRAMEBUFFER,he);try{let ue=N.texture,_e=ue.format,ye=ue.type;if(_e!==mi&&Qt.convert(_e)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Se=ye===Jr&&(ft.has("EXT_color_buffer_half_float")||At.isWebGL2&&ft.has("EXT_color_buffer_float"));if(ye!==ls&&Qt.convert(ye)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ye===ss&&(At.isWebGL2||ft.has("OES_texture_float")||ft.has("WEBGL_color_buffer_float")))&&!Se){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-st&&nt>=0&&nt<=N.height-it&&V.readPixels(J,nt,st,it,Qt.convert(_e),Qt.convert(ye),Ft)}finally{let ue=G!==null?Kt.get(G).__webglFramebuffer:null;ct.bindFramebuffer(V.FRAMEBUFFER,ue)}}},this.copyFramebufferToTexture=function(N,J,nt=0){let st=Math.pow(2,-nt),it=Math.floor(J.image.width*st),Ft=Math.floor(J.image.height*st);D.setTexture2D(J,0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,N.x,N.y,it,Ft),ct.unbindTexture()},this.copyTextureToTexture=function(N,J,nt,st=0){let it=J.image.width,Ft=J.image.height,ie=Qt.convert(nt.format),he=Qt.convert(nt.type);D.setTexture2D(nt,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,nt.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,nt.unpackAlignment),J.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,st,N.x,N.y,it,Ft,ie,he,J.image.data):J.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,st,N.x,N.y,J.mipmaps[0].width,J.mipmaps[0].height,ie,J.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,st,N.x,N.y,ie,he,J.image),st===0&&nt.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(N,J,nt,st,it=0){if(T.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=N.max.x-N.min.x+1,ie=N.max.y-N.min.y+1,he=N.max.z-N.min.z+1,ue=Qt.convert(st.format),_e=Qt.convert(st.type),ye;if(st.isData3DTexture)D.setTexture3D(st,0),ye=V.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)D.setTexture2DArray(st,0),ye=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,st.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,st.unpackAlignment);let Se=V.getParameter(V.UNPACK_ROW_LENGTH),cn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),An=V.getParameter(V.UNPACK_SKIP_PIXELS),dn=V.getParameter(V.UNPACK_SKIP_ROWS),ai=V.getParameter(V.UNPACK_SKIP_IMAGES),Qe=nt.isCompressedTexture?nt.mipmaps[it]:nt.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Qe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Qe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,N.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,N.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,N.min.z),nt.isDataTexture||nt.isData3DTexture?V.texSubImage3D(ye,it,J.x,J.y,J.z,Ft,ie,he,ue,_e,Qe.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(ye,it,J.x,J.y,J.z,Ft,ie,he,ue,Qe.data)):V.texSubImage3D(ye,it,J.x,J.y,J.z,Ft,ie,he,ue,_e,Qe),V.pixelStorei(V.UNPACK_ROW_LENGTH,Se),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,cn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,An),V.pixelStorei(V.UNPACK_SKIP_ROWS,dn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ai),it===0&&st.generateMipmaps&&V.generateMipmap(ye),ct.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),ct.unbindTexture()},this.resetState=function(){W=0,z=0,G=null,ct.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ih?"display-p3":"srgb",e.unpackColorSpace=Ze.workingColorSpace===ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===gn?ws:Vf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ws?gn:zi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Cc=class extends jr{};Cc.prototype.isWebGL1Renderer=!0;var Ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Da=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Pc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new k,Ua=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vr=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr,Br=new k,or=new k,ar=new k,lr=new Nt,zr=new Nt,ed=new Be,Qo=new k,Hr=new k,jo=new k,mf=new Nt,jl=new Nt,gf=new Nt,to=class extends Tn{constructor(t=new vr){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pc(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Ua(n,3,0,!1)),rr.setAttribute("uv",new Ua(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ta(Qo.set(-.5,-.5,0),ar,o,or,s,r),ta(Hr.set(.5,-.5,0),ar,o,or,s,r),ta(jo.set(.5,.5,0),ar,o,or,s,r),mf.set(0,0),jl.set(1,0),gf.set(1,1);let a=t.ray.intersectTriangle(Qo,Hr,jo,!1,Br);if(a===null&&(ta(Hr.set(-.5,.5,0),ar,o,or,s,r),jl.set(0,1),a=t.ray.intersectTriangle(Qo,jo,Hr,!1,Br),a===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:rs.getInterpolation(Br,Qo,Hr,jo,mf,jl,gf,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(i,t,e,n,s,r){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*lr.x-s*lr.y,zr.y=s*lr.x+r*lr.y):zr.copy(lr),i.copy(t),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(ed)}var Na=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,d=xn,m,h){super(null,o,a,l,c,d,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fa=class extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Be,_f=new Be,ea=[],xf=new ki,w_=new Be,kr=new ee,Gr=new Gi,bi=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),xf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Gr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),_f.multiplyMatrices(n,cr),kr.matrixWorld=_f,kr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var eo=class extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yf=new k,vf=new k,Mf=new Be,tc=new Kr,na=new Gi,Mr=class extends Tn{constructor(t=new Pe,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yf.fromBufferAttribute(e,s-1),vf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yf.distanceTo(vf);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Mf.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new k,d=new k,m=new k,h=new k,g=this.isLineSegments?2:1,M=n.index,y=n.attributes.position;if(M!==null){let _=Math.max(0,o.start),P=Math.min(M.count,o.start+o.count);for(let T=_,F=P-1;T<F;T+=g){let W=M.getX(T),z=M.getX(T+1);if(c.fromBufferAttribute(y,W),d.fromBufferAttribute(y,z),tc.distanceSqToSegment(c,d,h,m)>l)continue;h.applyMatrix4(this.matrixWorld);let j=t.ray.origin.distanceTo(h);j<t.near||j>t.far||e.push({distance:j,point:m.clone().applyMatrix4(this.matrixWorld),index:T,face:null,faceIndex:null,object:this})}}else{let _=Math.max(0,o.start),P=Math.min(y.count,o.start+o.count);for(let T=_,F=P-1;T<F;T+=g){if(c.fromBufferAttribute(y,T),d.fromBufferAttribute(y,T+1),tc.distanceSqToSegment(c,d,h,m)>l)continue;h.applyMatrix4(this.matrixWorld);let z=t.ray.origin.distanceTo(h);z<t.near||z>t.far||e.push({distance:z,point:m.clone().applyMatrix4(this.matrixWorld),index:T,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Sf=new k,Ef=new k,Wi=class extends Mr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sf.fromBufferAttribute(e,s),Ef.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sf.distanceTo(Ef);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bf=new Be,Lc=new Kr,ia=new Gi,sa=new k,no=class extends Tn{constructor(t=new Pe,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;bf.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,m=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let M=h,w=g;M<w;M++){let y=c.getX(M);sa.fromBufferAttribute(m,y),Tf(sa,y,l,s,t,e,this)}}else{let h=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let M=h,w=g;M<w;M++)sa.fromBufferAttribute(m,M),Tf(sa,M,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(i,t,e,n,s,r,o){let a=Lc.distanceSqToPoint(i);if(a<e){let l=new k;Lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Oa=class extends Kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],h=n[s+1]-d,g=(o-d)/h;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,l=new Be;for(let g=0;g<=t;g++){let M=g/t;s[g]=this.getTangentAt(M,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let M=Math.acos(Hn(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,M))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Hn(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let M=1;M<=t;M++)r[M].applyMatrix4(l.makeRotationAxis(s[M],g*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new Nt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=l-this.aX,g=c-this.aY;l=h*d-g*m+this.aX,c=h*m+g*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,m){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,g=(a-o)/d-(l-o)/(d+m)+(l-a)/m;h*=d,g*=d,s(o,a,h,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ra=new k,ec=new oh,nc=new oh,ic=new oh,Dc=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);let m=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(c.distanceToSquared(m),g),w=Math.pow(m.distanceToSquared(h),g),y=Math.pow(h.distanceToSquared(d),g);w<1e-4&&(w=1),M<1e-4&&(M=w),y<1e-4&&(y=w),ec.initNonuniformCatmullRom(c.x,m.x,h.x,d.x,M,w,y),nc.initNonuniformCatmullRom(c.y,m.y,h.y,d.y,M,w,y),ic.initNonuniformCatmullRom(c.z,m.z,h.z,d.z,M,w,y)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,m.x,h.x,d.x,this.tension),nc.initCatmullRom(c.y,m.y,h.y,d.y,this.tension),ic.initCatmullRom(c.z,m.z,h.z,d.z,this.tension));return n.set(ec.calc(l),nc.calc(l),ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function A_(i,t){let e=1-i;return e*e*t}function R_(i,t){return 2*(1-i)*i*t}function C_(i,t){return i*i*t}function Xr(i,t,e,n){return A_(i,t)+R_(i,e)+C_(i,n)}function P_(i,t){let e=1-i;return e*e*e*t}function L_(i,t){let e=1-i;return 3*e*e*i*t}function I_(i,t){return 3*(1-i)*i*i*t}function D_(i,t){return i*i*i*t}function qr(i,t,e,n,s){return P_(i,t)+L_(i,e)+I_(i,n)+D_(i,s)}var Ba=class extends ri{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends ri{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends ri{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends ri{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends ri{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends ri{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(wf(a,l.x,c.x,d.x,m.x),wf(a,l.y,c.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Dc,CubicBezierCurve:Ba,CubicBezierCurve3:Uc,EllipseCurve:io,LineCurve:za,LineCurve3:Nc,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Fc,SplineCurve:ka}),Bc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this}},Er=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ha(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ba(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new io(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ae=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],h=[],g=[],M=0,w=[],y=n/2,_=0;P(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(g,2));function P(){let F=new k,W=new k,z=0,G=(e-t)/n;for(let j=0;j<=r;j++){let L=[],O=j/r,tt=O*(e-t)+t;for(let lt=0;lt<=s;lt++){let Ct=lt/s,X=Ct*l+a,et=Math.sin(X),rt=Math.cos(X);W.x=tt*et,W.y=-O*n+y,W.z=tt*rt,m.push(W.x,W.y,W.z),F.set(et,G,rt).normalize(),h.push(F.x,F.y,F.z),g.push(Ct,1-O),L.push(M++)}w.push(L)}for(let j=0;j<s;j++)for(let L=0;L<r;L++){let O=w[L][j],tt=w[L+1][j],lt=w[L+1][j+1],Ct=w[L][j+1];d.push(O,tt,Ct),d.push(tt,lt,Ct),z+=6}c.addGroup(_,z,0),_+=z}function T(F){let W=M,z=new Nt,G=new k,j=0,L=F===!0?t:e,O=F===!0?1:-1;for(let lt=1;lt<=s;lt++)m.push(0,y*O,0),h.push(0,O,0),g.push(.5,.5),M++;let tt=M;for(let lt=0;lt<=s;lt++){let X=lt/s*l+a,et=Math.cos(X),rt=Math.sin(X);G.x=L*rt,G.y=y*O,G.z=L*et,m.push(G.x,G.y,G.z),h.push(0,O,0),z.x=et*.5+.5,z.y=rt*.5*O+.5,g.push(z.x,z.y),M++}for(let lt=0;lt<s;lt++){let Ct=W+lt,X=tt+lt;F===!0?d.push(X,X+1,Ct):d.push(X+1,X,Ct),j+=3}c.addGroup(_,j,F===!0?1:2),_+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qn=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let T=new k,F=new k,W=new k;for(let z=0;z<e.length;z+=3)g(e[z+0],T),g(e[z+1],F),g(e[z+2],W),l(T,F,W,P)}function l(P,T,F,W){let z=W+1,G=[];for(let j=0;j<=z;j++){G[j]=[];let L=P.clone().lerp(F,j/z),O=T.clone().lerp(F,j/z),tt=z-j;for(let lt=0;lt<=tt;lt++)lt===0&&j===z?G[j][lt]=L:G[j][lt]=L.clone().lerp(O,lt/tt)}for(let j=0;j<z;j++)for(let L=0;L<2*(z-j)-1;L++){let O=Math.floor(L/2);L%2===0?(h(G[j][O+1]),h(G[j+1][O]),h(G[j][O])):(h(G[j][O+1]),h(G[j+1][O+1]),h(G[j+1][O]))}}function c(P){let T=new k;for(let F=0;F<r.length;F+=3)T.x=r[F+0],T.y=r[F+1],T.z=r[F+2],T.normalize().multiplyScalar(P),r[F+0]=T.x,r[F+1]=T.y,r[F+2]=T.z}function d(){let P=new k;for(let T=0;T<r.length;T+=3){P.x=r[T+0],P.y=r[T+1],P.z=r[T+2];let F=y(P)/2/Math.PI+.5,W=_(P)/Math.PI+.5;o.push(F,1-W)}M(),m()}function m(){for(let P=0;P<o.length;P+=6){let T=o[P+0],F=o[P+2],W=o[P+4],z=Math.max(T,F,W),G=Math.min(T,F,W);z>.9&&G<.1&&(T<.2&&(o[P+0]+=1),F<.2&&(o[P+2]+=1),W<.2&&(o[P+4]+=1))}}function h(P){r.push(P.x,P.y,P.z)}function g(P,T){let F=P*3;T.x=t[F+0],T.y=t[F+1],T.z=t[F+2]}function M(){let P=new k,T=new k,F=new k,W=new k,z=new Nt,G=new Nt,j=new Nt;for(let L=0,O=0;L<r.length;L+=9,O+=6){P.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),F.set(r[L+6],r[L+7],r[L+8]),z.set(o[O+0],o[O+1]),G.set(o[O+2],o[O+3]),j.set(o[O+4],o[O+5]),W.copy(P).add(T).add(F).divideScalar(3);let tt=y(W);w(z,O+0,P,tt),w(G,O+2,T,tt),w(j,O+4,F,tt)}}function w(P,T,F,W){W<0&&P.x===1&&(o[T]=P.x-1),F.x===0&&F.z===0&&(o[T]=W/2/Math.PI+.5)}function y(P){return Math.atan2(P.z,-P.x)}function _(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Va=class i extends Ga{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oa=new k,aa=new k,sc=new k,la=new rs,so=class extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(fa*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],m=new Array(3),h={},g=[];for(let M=0;M<l;M+=3){o?(c[0]=o.getX(M),c[1]=o.getX(M+1),c[2]=o.getX(M+2)):(c[0]=M,c[1]=M+1,c[2]=M+2);let{a:w,b:y,c:_}=la;if(w.fromBufferAttribute(a,c[0]),y.fromBufferAttribute(a,c[1]),_.fromBufferAttribute(a,c[2]),la.getNormal(sc),m[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,m[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,m[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let P=0;P<3;P++){let T=(P+1)%3,F=m[P],W=m[T],z=la[d[P]],G=la[d[T]],j=`${F}_${W}`,L=`${W}_${F}`;L in h&&h[L]?(sc.dot(h[L].normal)<=r&&(g.push(z.x,z.y,z.z),g.push(G.x,G.y,G.z)),h[L]=null):j in h||(h[j]={index0:c[P],index1:c[T],normal:sc.clone()})}}for(let M in h)if(h[M]){let{index0:w,index1:y}=h[M];oa.fromBufferAttribute(a,w),aa.fromBufferAttribute(a,y),g.push(oa.x,oa.y,oa.z),g.push(aa.x,aa.y,aa.z)}this.setAttribute("position",new ce(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},As=class extends Er{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Er().fromJSON(s))}return this}},U_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,d,m,h,g;if(n&&(r=z_(i,t,r,e)),i.length>80*e){a=c=i[0],l=d=i[1];for(let M=e;M<s;M+=e)m=i[M],h=i[M+1],m<a&&(a=m),h<l&&(l=h),m>c&&(c=m),h>d&&(d=h);g=Math.max(c-a,d-l),g=g!==0?32767/g:0}return ro(r,o,e,a,l,g,0),o}};function nd(i,t,e,n,s){let r,o;if(s===J_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Af(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Af(r,i[r],i[r+1],o);return o&&el(o,o.next)&&(ao(o),o=o.next),o}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(el(e,e.next)||hn(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,o){if(!i)return;!o&&r&&W_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?F_(i,n,s,r):N_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=O_(Rs(i),t,e),ro(i,t,e,n,s,r,2)):o===2&&B_(i,t,e,n,s,r):ro(Rs(i),t,e,n,s,r,1);break}}}function N_(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=s<r?s<o?s:o:r<o?r:o,m=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,g=a>l?a>c?a:c:l>c?l:c,M=n.next;for(;M!==t;){if(M.x>=d&&M.x<=h&&M.y>=m&&M.y<=g&&fr(s,a,r,l,o,c,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function F_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,m=r.y,h=o.y,g=a<l?a<c?a:c:l<c?l:c,M=d<m?d<h?d:h:m<h?m:h,w=a>l?a>c?a:c:l>c?l:c,y=d>m?d>h?d:h:m>h?m:h,_=zc(g,M,t,e,n),P=zc(w,y,t,e,n),T=i.prevZ,F=i.nextZ;for(;T&&T.z>=_&&F&&F.z<=P;){if(T.x>=g&&T.x<=w&&T.y>=M&&T.y<=y&&T!==s&&T!==o&&fr(a,d,l,m,c,h,T.x,T.y)&&hn(T.prev,T,T.next)>=0||(T=T.prevZ,F.x>=g&&F.x<=w&&F.y>=M&&F.y<=y&&F!==s&&F!==o&&fr(a,d,l,m,c,h,F.x,F.y)&&hn(F.prev,F,F.next)>=0))return!1;F=F.nextZ}for(;T&&T.z>=_;){if(T.x>=g&&T.x<=w&&T.y>=M&&T.y<=y&&T!==s&&T!==o&&fr(a,d,l,m,c,h,T.x,T.y)&&hn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;F&&F.z<=P;){if(F.x>=g&&F.x<=w&&F.y>=M&&F.y<=y&&F!==s&&F!==o&&fr(a,d,l,m,c,h,F.x,F.y)&&hn(F.prev,F,F.next)>=0)return!1;F=F.nextZ}return!0}function O_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!el(s,r)&&id(s,n,n.next,r)&&oo(s,r)&&oo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ao(n),ao(n.next),n=i=r),n=n.next}while(n!==i);return Rs(n)}function B_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let l=sd(o,a);o=Rs(o,o.next),l=Rs(l,l.next),ro(o,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function z_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(q_(c));for(s.sort(H_),r=0;r<s.length;r++)e=k_(s[r],e);return e}function H_(i,t){return i.x-t.x}function k_(i,t){let e=G_(i,t);if(!e)return t;let n=sd(e,i);return Rs(n,n.next),Rs(e,e.next)}function G_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,d=1/0,m;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&fr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(m=Math.abs(o-e.y)/(r-e.x),oo(e,i)&&(m<d||m===d&&(e.x>s.x||e.x===s.x&&V_(s,e)))&&(s=e,d=m)),e=e.next;while(e!==a);return s}function V_(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function W_(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function q_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Y_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Z_(i,t)&&(oo(i,t)&&oo(t,i)&&$_(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||el(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function el(i,t){return i.x===t.x&&i.y===t.y}function id(i,t,e,n){let s=ha(hn(i,t,e)),r=ha(hn(i,t,n)),o=ha(hn(e,n,i)),a=ha(hn(e,n,t));return!!(s!==r&&o!==a||s===0&&ca(i,e,t)||r===0&&ca(i,n,t)||o===0&&ca(e,i,n)||a===0&&ca(e,t,n))}function ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ha(i){return i>0?1:i<0?-1:0}function Z_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function $_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sd(i,t){let e=new Hc(i.i,i.x,i.y),n=new Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Af(i,t,e,n){let s=new Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Rf(t),Cf(n,t);let o=t.length;e.forEach(Rf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cf(n,e[l]);let a=U_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Wa=class i extends Pe{constructor(t=new As([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:g-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:K_,T,F=!1,W,z,G,j;_&&(T=_.getSpacedPoints(d),F=!0,h=!1,W=_.computeFrenetFrames(d,!1),z=new k,G=new k,j=new k),h||(y=0,g=0,M=0,w=0);let L=a.extractPoints(c),O=L.shape,tt=L.holes;if(!Si.isClockWise(O)){O=O.reverse();for(let V=0,Y=tt.length;V<Y;V++){let ft=tt[V];Si.isClockWise(ft)&&(tt[V]=ft.reverse())}}let Ct=Si.triangulateShape(O,tt),X=O;for(let V=0,Y=tt.length;V<Y;V++){let ft=tt[V];O=O.concat(ft)}function et(V,Y,ft){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Y,ft)}let rt=O.length,_t=Ct.length;function pt(V,Y,ft){let At,ct,re,Kt=V.x-Y.x,D=V.y-Y.y,R=ft.x-V.x,K=ft.y-V.y,yt=Kt*Kt+D*D,Z=Kt*K-D*R;if(Math.abs(Z)>Number.EPSILON){let St=Math.sqrt(yt),Ut=Math.sqrt(R*R+K*K),vt=Y.x-D/St,wt=Y.y+Kt/St,se=ft.x-K/Ut,pe=ft.y+R/Ut,Et=((se-vt)*K-(pe-wt)*R)/(Kt*K-D*R);At=vt+Kt*Et-V.x,ct=wt+D*Et-V.y;let Oe=At*At+ct*ct;if(Oe<=2)return new Nt(At,ct);re=Math.sqrt(Oe/2)}else{let St=!1;Kt>Number.EPSILON?R>Number.EPSILON&&(St=!0):Kt<-Number.EPSILON?R<-Number.EPSILON&&(St=!0):Math.sign(D)===Math.sign(K)&&(St=!0),St?(At=-D,ct=Kt,re=Math.sqrt(yt)):(At=Kt,ct=D,re=Math.sqrt(yt/2))}return new Nt(At/re,ct/re)}let ht=[];for(let V=0,Y=X.length,ft=Y-1,At=V+1;V<Y;V++,ft++,At++)ft===Y&&(ft=0),At===Y&&(At=0),ht[V]=pt(X[V],X[ft],X[At]);let Mt=[],Tt,Dt=ht.concat();for(let V=0,Y=tt.length;V<Y;V++){let ft=tt[V];Tt=[];for(let At=0,ct=ft.length,re=ct-1,Kt=At+1;At<ct;At++,re++,Kt++)re===ct&&(re=0),Kt===ct&&(Kt=0),Tt[At]=pt(ft[At],ft[re],ft[Kt]);Mt.push(Tt),Dt=Dt.concat(Tt)}for(let V=0;V<y;V++){let Y=V/y,ft=g*Math.cos(Y*Math.PI/2),At=M*Math.sin(Y*Math.PI/2)+w;for(let ct=0,re=X.length;ct<re;ct++){let Kt=et(X[ct],ht[ct],At);Gt(Kt.x,Kt.y,-ft)}for(let ct=0,re=tt.length;ct<re;ct++){let Kt=tt[ct];Tt=Mt[ct];for(let D=0,R=Kt.length;D<R;D++){let K=et(Kt[D],Tt[D],At);Gt(K.x,K.y,-ft)}}}let at=M+w;for(let V=0;V<rt;V++){let Y=h?et(O[V],Dt[V],at):O[V];F?(G.copy(W.normals[0]).multiplyScalar(Y.x),z.copy(W.binormals[0]).multiplyScalar(Y.y),j.copy(T[0]).add(G).add(z),Gt(j.x,j.y,j.z)):Gt(Y.x,Y.y,0)}for(let V=1;V<=d;V++)for(let Y=0;Y<rt;Y++){let ft=h?et(O[Y],Dt[Y],at):O[Y];F?(G.copy(W.normals[V]).multiplyScalar(ft.x),z.copy(W.binormals[V]).multiplyScalar(ft.y),j.copy(T[V]).add(G).add(z),Gt(j.x,j.y,j.z)):Gt(ft.x,ft.y,m/d*V)}for(let V=y-1;V>=0;V--){let Y=V/y,ft=g*Math.cos(Y*Math.PI/2),At=M*Math.sin(Y*Math.PI/2)+w;for(let ct=0,re=X.length;ct<re;ct++){let Kt=et(X[ct],ht[ct],At);Gt(Kt.x,Kt.y,m+ft)}for(let ct=0,re=tt.length;ct<re;ct++){let Kt=tt[ct];Tt=Mt[ct];for(let D=0,R=Kt.length;D<R;D++){let K=et(Kt[D],Tt[D],At);F?Gt(K.x,K.y+T[d-1].y,T[d-1].x+ft):Gt(K.x,K.y,m+ft)}}}xt(),kt();function xt(){let V=s.length/3;if(h){let Y=0,ft=rt*Y;for(let At=0;At<_t;At++){let ct=Ct[At];oe(ct[2]+ft,ct[1]+ft,ct[0]+ft)}Y=d+y*2,ft=rt*Y;for(let At=0;At<_t;At++){let ct=Ct[At];oe(ct[0]+ft,ct[1]+ft,ct[2]+ft)}}else{for(let Y=0;Y<_t;Y++){let ft=Ct[Y];oe(ft[2],ft[1],ft[0])}for(let Y=0;Y<_t;Y++){let ft=Ct[Y];oe(ft[0]+rt*d,ft[1]+rt*d,ft[2]+rt*d)}}n.addGroup(V,s.length/3-V,0)}function kt(){let V=s.length/3,Y=0;Jt(X,Y),Y+=X.length;for(let ft=0,At=tt.length;ft<At;ft++){let ct=tt[ft];Jt(ct,Y),Y+=ct.length}n.addGroup(V,s.length/3-V,1)}function Jt(V,Y){let ft=V.length;for(;--ft>=0;){let At=ft,ct=ft-1;ct<0&&(ct=V.length-1);for(let re=0,Kt=d+y*2;re<Kt;re++){let D=rt*re,R=rt*(re+1),K=Y+At+D,yt=Y+ct+D,Z=Y+ct+R,St=Y+At+R;Xt(K,yt,Z,St)}}}function Gt(V,Y,ft){l.push(V),l.push(Y),l.push(ft)}function oe(V,Y,ft){$t(V),$t(Y),$t(ft);let At=s.length/3,ct=P.generateTopUV(n,s,At-3,At-2,At-1);de(ct[0]),de(ct[1]),de(ct[2])}function Xt(V,Y,ft,At){$t(V),$t(Y),$t(At),$t(Y),$t(ft),$t(At);let ct=s.length/3,re=P.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);de(re[0]),de(re[1]),de(re[3]),de(re[1]),de(re[2]),de(re[3])}function $t(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function de(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Q_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new i(n,t.options)}},K_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],m=t[n*3+2],h=t[s*3],g=t[s*3+1],M=t[s*3+2],w=t[r*3],y=t[r*3+1],_=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Nt(o,1-l),new Nt(c,1-m),new Nt(h,1-M),new Nt(w,1-_)]:[new Nt(a,1-l),new Nt(d,1-m),new Nt(g,1-M),new Nt(y,1-_)]}};function Q_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xa=class i extends Ga{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qa=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],d=[],m=t,h=(e-t)/s,g=new k,M=new Nt;for(let w=0;w<=s;w++){for(let y=0;y<=n;y++){let _=r+y/n*o;g.x=m*Math.cos(_),g.y=m*Math.sin(_),l.push(g.x,g.y,g.z),c.push(0,0,1),M.x=(g.x/e+1)/2,M.y=(g.y/e+1)/2,d.push(M.x,M.y)}m+=h}for(let w=0;w<s;w++){let y=w*(n+1);for(let _=0;_<n;_++){let P=_+y,T=P,F=P+n+1,W=P+n+2,z=P+1;a.push(T,F,z),a.push(F,W,z)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ya=class i extends Pe{constructor(t=new As([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function c(d){let m=s.length/3,h=d.extractPoints(e),g=h.shape,M=h.holes;Si.isClockWise(g)===!1&&(g=g.reverse());for(let y=0,_=M.length;y<_;y++){let P=M[y];Si.isClockWise(P)===!0&&(M[y]=P.reverse())}let w=Si.triangulateShape(g,M);for(let y=0,_=M.length;y<_;y++){let P=M[y];g=g.concat(P)}for(let y=0,_=g.length;y<_;y++){let P=g[y];s.push(P.x,P.y,0),r.push(0,0,1),o.push(P.x,P.y)}for(let y=0,_=w.length;y<_;y++){let P=w[y],T=P[0]+m,F=P[1]+m,W=P[2]+m;n.push(T,F,W),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return j_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function j_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var oi=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],m=new k,h=new k,g=[],M=[],w=[],y=[];for(let _=0;_<=n;_++){let P=[],T=_/n,F=0;_===0&&o===0?F=.5/e:_===n&&l===Math.PI&&(F=-.5/e);for(let W=0;W<=e;W++){let z=W/e;m.x=-t*Math.cos(s+z*r)*Math.sin(o+T*a),m.y=t*Math.cos(o+T*a),m.z=t*Math.sin(s+z*r)*Math.sin(o+T*a),M.push(m.x,m.y,m.z),h.copy(m).normalize(),w.push(h.x,h.y,h.z),y.push(z+F,1-T),P.push(c++)}d.push(P)}for(let _=0;_<n;_++)for(let P=0;P<e;P++){let T=d[_][P+1],F=d[_][P],W=d[_+1][P],z=d[_+1][P+1];(_!==0||o>0)&&g.push(T,F,z),(_!==n-1||l<Math.PI)&&g.push(F,W,z)}this.setIndex(g),this.setAttribute("position",new ce(M,3)),this.setAttribute("normal",new ce(w,3)),this.setAttribute("uv",new ce(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var br=class extends Ei{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function ua(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=t,a=2*e-n;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:o=t,l=2*n-e;break;case Au:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,g=this._weightNext,M=(n-e)/(s-e),w=M*M,y=w*M,_=-h*y+2*h*w-h*M,P=(1+h)*y+(-1.5-2*h)*w+(-.5+h)*M+1,T=(-1-g)*y+(1.5+g)*w+.5*M,F=g*y-g*w;for(let W=0;W!==a;++W)r[W]=_*o[d+W]+P*o[c+W]+T*o[l+W]+F*o[m+W];return r}},Gc=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(n-e)/(s-e),m=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*d;return r}},Vc=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,h=m-n,g=m+n;for(let M=0;M!==n;++M){let w=e[m+M];if(w!==e[h+M]||w!==e[g+M]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,h=o*n;for(let g=0;g!==n;++g)e[h+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=ma;var Cs=class extends gi{};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=pa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends gi{};Wc.prototype.ValueTypeName="color";var Xc=class extends gi{};Xc.prototype.ValueTypeName="number";var qc=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let d=c+a;c!==d;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends gi{InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.DefaultInterpolation=ma;lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends gi{};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=pa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends gi{};Yc.prototype.ValueTypeName="vector";var Zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,h=c.length;m<h;m+=2){let g=c[m],M=c[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return M}return null}}},ex=new Zc,$c=class{constructor(t){this.manager=t!==void 0?t:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Za=class extends Tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},$a=class extends Za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rc=new Be,Pf=new k,Lf=new k,Jc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pf),Lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lf),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kc=class extends Jc{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ka=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=If(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=If();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function If(){return(typeof performance>"u"?Date:performance).now()}var ah="\\[\\]\\.:\\/",nx=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",ix="[^"+ah.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",lh),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),lx=new RegExp("^"+sx+rx+ox+ax+"$"),cx=["material","materials","bones","map"],Qc=class{constructor(t,e,n){let s=n||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},an=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Qc;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);(async()=>{let i=u=>document.querySelector(u);function t(u){return function(){u|=0,u=u+1831565813|0;let p=Math.imul(u^u>>>15,1|u);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296}}let e=t(1945),n=(u=0,p=1)=>u+(p-u)*e(),s=u=>u[Math.floor(e()*u.length)],r=(u,p,f)=>Math.max(p,Math.min(f,u)),o=(u,p,f)=>u+(p-u)*f,a=(u,p,f)=>{let v=r((f-u)/(p-u),0,1);return v*v*(3-2*v)};function l(u,p){let f=Math.imul(u|0,374761393)+Math.imul(p|0,668265263)|0;return f=Math.imul(f^f>>>13,1274126177),f^=f>>>16,(f>>>0)/4294967295}function c(u,p){let f=Math.floor(u),v=Math.floor(p),E=u-f,b=p-v,C=E*E*(3-2*E),x=b*b*(3-2*b),S=l(f,v),A=l(f+1,v),U=l(f,v+1),B=l(f+1,v+1);return o(o(S,A,C),o(U,B,C),x)}function d(u){let p=2166136261;for(let f=0;f<u.length;f++)p^=u.charCodeAt(f),p=Math.imul(p,16777619);return p>>>0}let m=u=>{for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;return u},h=(u=0,p=0,f=0,v=0,E=1,b=1,C=1,x=0,S=0)=>new Be().compose(new k(u,p,f),new ii().setFromEuler(new us(x,v,S,"YXZ")),new k(E,b,C)),g=(u,p)=>new Be().multiplyMatrices(u,p);function M(u,p){if(p<=u[0][0])return u[0][1];for(let f=1;f<u.length;f++)if(p<=u[f][0]){let[v,E]=u[f-1],[b,C]=u[f];return o(E,C,(p-v)/(b-v))}return u[u.length-1][1]}try{await Promise.race([document.fonts.load("700 40px Caveat"),new Promise(u=>setTimeout(u,2500))])}catch{}let w="Caveat",y="#F04438",_="#F9F3EB",P=[[-873,750],[-843,738],[-839,729],[-842,556],[-821,554],[-818,482],[-791,461],[-794,444],[-802,435],[-799,433],[-783,440],[-773,442],[-767,437],[-761,443],[-742,449],[-723,438],[-696,437],[-684,425],[-658,412],[-648,385],[-619,388],[-545,339],[-516,328],[-519,322],[-536,328],[-522,317],[-511,304],[-509,305],[-499,297],[-502,288],[-500,285],[-501,276],[-503,273],[-501,271],[-498,275],[-494,273],[-525,222],[-527,217],[-526,213],[-507,188],[-480,176],[-473,164],[-457,158],[-450,177],[-443,186],[-420,171],[-415,153],[-417,146],[-419,144],[-413,131],[-410,121],[-399,109],[-381,78],[-366,58],[-364,57],[-358,58],[-283,43],[-279,52],[-241,42],[-233,53],[-225,53],[-207,77],[-157,65],[-145,19],[-54,17],[9,-4],[22,-30],[81,-33],[85,-20],[85,-18],[81,-17],[92,30],[91,31],[-66,77],[-105,81],[-201,103],[-198,118],[-209,130],[-205,133],[-247,176],[-259,192],[-268,209],[-278,212],[-285,221],[-291,233],[-293,240],[-294,254],[-300,262],[-299,267],[-310,267],[-319,280],[-334,293],[-340,303],[-339,306],[-344,317],[-345,327],[-349,334],[-355,335],[-357,344],[-365,351],[-367,359],[-350,354],[-352,361],[-357,360],[-360,364],[-354,367],[-363,371],[-366,369],[-371,372],[-362,377],[-366,378],[-366,382],[-371,383],[-374,385],[-372,388],[-374,392],[-370,395],[-371,398],[-365,398],[-362,402],[-358,398],[-355,398],[-353,403],[-349,403],[-342,410],[-341,415],[-333,418],[-342,437],[-355,448],[-367,446],[-371,443],[-378,445],[-377,448],[-383,452],[-384,448],[-391,445],[-407,465],[-405,468],[-422,479],[-423,492],[-432,495],[-438,507],[-504,526],[-534,541],[-548,533],[-553,543],[-584,523],[-602,493]],T=[[83,-27],[102,-31],[111,-36],[135,-38],[151,-30],[167,-14],[177,-10],[337,-8],[395,-19],[440,-30],[440,-14],[365,8],[185,7],[181,5],[164,2],[160,0],[148,-15],[136,-23],[132,-24],[112,-23],[85,-18]],F=[["pav",6.5,[[-335,41],[-323,45],[-242,29],[-235,31],[-152,13],[-49,8],[4,-11],[17,-37]],"Quai Leray"],["pav",6,[[17,-37],[89,-41]],"Quai du 11 Novembre 1918"],["road",8,[[89,-41],[93,-33],[97,-17],[103,7],[108,28],[109,45],[134,76],[155,86]],"Pont du 8 Mai 1945"],["road",7,[[109,45],[96,52],[9,77],[-17,82],[-63,85],[-103,91],[-163,108],[-174,112],[-188,121],[-254,192],[-279,242],[-293,291]],"Quai du Commandant l\u2019Herminier"],["pav",5,[[-148,-27],[-169,-24],[-252,-2],[-325,27],[-335,41],[-344,36],[-371,32],[-447,51],[-459,57]],"Rue des Sables"],["pav",4,[[-143,12],[-148,-27]],"Rue du M\xF4le"],["pav",5,[[17,-37],[-8,-44],[-137,-41],[-144,-40],[-148,-27]],"Rue de la Marine"],["road",6,[[89,-41],[86,-59],[26,-89],[21,-90],[-13,-83],[-60,-72],[-74,-73],[-189,-103],[-216,-87],[-232,-77],[-243,-74],[-268,-77],[-283,-75],[-331,-53],[-349,-37],[-348,-35],[-360,-18],[-394,5]],"Rue du Mar\xE9chal Foch"],["road",6,[[89,-41],[172,-42],[276,-40]],"Rue du Canal"],["road",8,[[155,86],[169,94],[181,96],[233,91],[250,92],[310,103],[398,84]],"Rue du G\xE9n\xE9ral de Gaulle"],["road",6,[[-394,5],[-421,22],[-456,38],[-460,45],[-459,57],[-468,64],[-479,78],[-515,135]],"Rue Fernand de Mun"],["road",5,[[-462,83],[-491,130],[-495,140]],"Place du Ch\xE2teau"],["road",5,[[-464,-64],[-453,-64],[-431,-48],[-394,5]],"Rue de la Terrasse"],["road",5,[[-283,-75],[-368,-91]],"Rue Georges Clemenceau"],["road",5,[[-256,-76],[-267,-98],[-281,-119],[-296,-135],[-326,-155]],"Rue Saint-Gilles"],["road",5,[[-62,200],[-177,268],[-211,328]],"Avenue du Parc"],["road",5,[[-42,219],[-62,200],[-77,171],[-131,200],[-155,208],[-171,207],[-184,213],[-197,225],[-260,306]],"Rue du Jardin Public"],["road",5,[[153,282],[145,277],[128,276],[110,271],[39,248],[-34,220],[-42,219]],"Rue Sadi Carnot"],["road",5,[[155,86],[146,141],[144,191],[159,280]],"Rue de la Source"],["pav",4,[[9,77],[12,88],[-9,104],[-49,122]],"Impasse de la Minoterie"]],W=[["pav",[[-241,42],[-233,37],[-152,18],[-145,19],[-157,65],[-207,77],[-225,53],[-233,53]],3.36],["pav",[[-368,35],[-349,38],[-337,54],[-366,58],[-370,53],[-361,45]],null],["asph",[[-237,31],[-229,35],[-152,18],[-152,13]],3.4],["asph",[[-9,80],[-10,76],[76,52],[78,57]],null]],z=[[-345,55],[-352,58],[-357,60],[-364,59],[-377,75],[-395,108],[-417,153]],G=[[[-12,62],[-13,59],[-1,56],[-1,55]],[[-4,56],[7,52]],[[87,16],[91,31]]],j=[[-443,60],[-445,60],[-449,63],[-450,61],[-455,62],[-457,65],[-455,70],[-450,71],[-447,90],[-450,90],[-453,93],[-454,96],[-453,99],[-451,101],[-447,102],[-433,122],[-432,127],[-428,130],[-420,129],[-418,123],[-420,117],[-413,109],[-415,107],[-412,105],[-408,99],[-402,85],[-400,72],[-401,61],[-399,60],[-400,57],[-403,55],[-406,55],[-409,52],[-409,49],[-414,45],[-418,47],[-421,51],[-439,57]],L=[[[163,30],[388,24],[365,8],[185,7]],[[-193,131],[-200,153],[-187,182],[-171,203],[-157,205],[-178,207],[-196,220],[-216,195],[-213,181],[-224,174],[-233,172]],[[-381,78],[-399,109],[-410,121],[-413,131],[-419,144],[-432,136],[-428,130],[-420,129],[-418,121],[-420,117],[-413,109],[-415,107],[-408,99],[-402,85],[-400,72],[-401,61],[-390,58]],[[-285,281],[-282,289],[-267,302],[-261,304],[-231,265],[-234,262],[-231,258],[-239,241],[-252,242],[-262,225],[-266,221],[-276,245]],[[-268,209],[-278,212],[-285,221],[-291,233],[-293,240],[-285,245],[-282,236],[-271,213]],[[-225,39],[-220,44],[-173,29]],[[-213,50],[-207,57],[-167,33]],[[-174,60],[-162,57],[-158,43],[-173,46]],[[-511,116],[-531,95],[-542,60],[-560,48],[-566,-4],[-540,-8],[-535,4],[-509,-2],[-487,83]],[[-412,84],[-435,71],[-438,59],[-419,50],[-407,56],[-400,72],[-402,85]],[[-453,93],[-457,70],[-450,71],[-447,90]]],O=[[-361,53],[-374,45],[-362,39],[-383,29],[-463,153],[-198,141],[-203,166],[-206,161],[-209,155],[-229,173],[-217,169],[-182,207],[-197,208],[-195,214],[-209,202],[-211,192],[-206,175],[-181,193],[4,-30],[28,-74],[42,-64]],tt=[["L\u2019Amphitrite","resto",-18,-17],["Le Cap Gourmand","resto",-25,-14],["Le Poisson Rouge","resto",-34,-13],["Bacconnais","poisson",-44,-7],["Tabac Presse du Vieux Port","tabac",-54,-4],["La Diablotine","epicerie",-57,-3],["Agence du Vieux-Port","agence",-62,-3],["C\u0153ur et Cr\xE8me","resto",-71,-4],["Maison La Goulue","boutique",-79,-4],["Causette","resto",-89,0],["Louise","glace",-95,-2],["Gabriel","mode",-103,-2],["Havaianas","mode",-114,-7],["Couleur Soleil","cadeaux",-120,-7],["Kalisson","mode",-126,-2],["Boulangerie du Port","boulange",-133,-1],["Sybarite","bar",-142,-21],["Votre Immobilier Pornicais","agence",-150,0],["Quai 34","resto",-166,8],["Beau Bazar","cadeaux",-177,6],["Jade","mode",-184,7],["CIC","banque",-195,9],["Le Cadran","bar",-209,12],["Marius","resto",-232,15],["Century 21","agence",-264,23],["Le Petit Nice","resto",-272,26],["One & Two","mode",-277,27],["P\xE2tisserie Gavet","patisserie",-281,28],["Le Blanc Glac\xE9","glace",-293,30],["H\xF4tel Beau Soleil","hotel",-299,31],["L\u2019Ana\u2019Gram","resto",-308,32],["R\xEAve de Glace","glace",-11,-24],["La Trinitaine","biscuit",-2,-49],["La Mie C\xE2line","boulange",3,-50],["Le Man\xE8ge \xE0 Gaufres","gaufre",14,-49],["L\u2019Atelier du Sandwich","snack",19,-49],["Agence de la Ria","agence",36,-52],["Agence du Littoral","agence",46,-54],["Le Snack","snack",63,-50],["Monbana","chocolat",67,-49],["Galerie Barbe Bleue","galerie",76,-49],["Banque Populaire","banque",96,-54],["Les D\xE9lices de Pornic","confiserie",99,-46],["Caf\xE9 du Port","cafe",115,13],["Office de Tourisme","tourisme",137,59],["Cr\xE9dit Agricole","banque",88,69],["Square Habitat","agence",81,70],["Maison Privat","agence",6,86],["Tambouille","epicerie",0,87],["L\u2019Autre Quai","resto",-6,89],["Pornic Fish & Chips","resto",-11,91],["Moody Bar","bar",-15,92],["Guy Hoquet","agence",-19,94],["Macif","agence",-30,97],["Cap \xE0 l\u2019Ouest","location",-38,99],["Veloc\u2019Ouest","velo",-49,93],["AG. Design","boutique",-57,94],["Caisse d\u2019\xC9pargne","banque",119,77],["Tabac de la Gare","tabac",144,102]],lt="-536,195,3,6,117;-535,252,6,3,132;-535,192,5,3,27;-531,-47,24,6,173;-530,-189,10,6,147;-526,-161,12,9,170;-526,-185,11,6,151;-526,-151,9,8,80|ho;-525,-127,19,4,8;-524,-180,13,5,150;-523,302,33,9,138;-520,-37,12,6,78|de;-519,165,40,7,122|re;-518,-175,10,8,54;-516,-65,12,16,73;-515,-129,6,4,10;-508,-166,6,4,75;-504,-147,12,7,168;-503,-155,11,7,76;-501,-118,12,4,95;-501,-139,8,8,168;-499,-187,9,5,163;-497,-97,9,7,93;-493,-129,10,16,124;-488,-82,16,11,88|Chalet Gautier;-487,-107,4,11,90;-487,-148,15,9,75;-484,-138,8,7,27;-481,-185,14,7,94;-479,-175,9,9,86;-478,-169,11,8,3;-477,-134,6,7,113;-477,-93,12,9,88;-476,-105,10,8,87;-476,-145,6,14,119;-475,-139,7,6,27;-474,-149,12,4,13;-472,-156,18,5,12;-471,-161,8,16,94;-467,-168,10,8,6;-466,-130,7,7,110;-465,-117,5,6,107;-464,-135,7,4,20;-463,-46,12,7,102;-463,-99,21,9,87;-462,-141,7,8,21;-461,-37,11,10,166;-459,-128,7,8,18;-459,-148,10,7,97;-457,-57,10,12,104;-457,-114,7,5,21;-457,-168,15,7,76;-455,-80,18,19,31;-454,-19,27,13,74;-452,-124,11,7,19;-451,43,5,8,150;-451,-45,5,4,135;-449,-147,9,11,178;-448,2,21,13,73;-447,-51,9,10,128;-447,-167,17,8,80;-446,-70,12,10,124;-443,75,15,23,159;-442,43,3,8,77;-441,-33,14,20,60;-441,-103,17,11,21;-441,-163,7,5,81;-440,-133,12,4,10;-439,-46,8,6,128;-439,-119,13,7,22;-439,-168,12,7,81;-438,150,21,7,34;-437,-68,16,6,128;-437,-126,7,4,104;-434,15,8,17,156;-433,-64,13,6,127;-432,39,8,6,167;-430,-57,9,7,127;-429,-135,12,9,3;-429,-118,12,7,104;-429,-149,12,11,85;-428,-168,12,9,90;-427,-127,6,8,101;-426,-142,8,5,0;-425,16,11,7,154;-424,-64,10,6,128;-424,-49,14,7,126;-424,-97,15,10,23;-423,117,21,17,139|Ch\xE2teau de Pornic;-422,8,15,8,58;-421,-72,12,7,28;-421,-170,8,13,172;-420,34,18,11,165;-419,-84,5,4,24;-419,-114,11,8,104;-418,-57,6,5,125;-416,-46,10,18,45;-416,-122,6,9,101;-416,-128,5,7,24;-416,-153,11,6,87;-415,4,18,6,58;-415,-171,14,4,84;-413,-140,6,10,86;-413,-115,6,12,27;-413,-145,12,5,3;-412,88,6,13,124;-412,-94,10,6,117;-412,-132,7,10,90;-411,-27,24,7,54|Maison des Arts - Salle Mac\xE9;-410,-43,7,3,135;-410,-75,8,17,125;-410,-170,11,4,85;-410,-153,11,6,87;-408,23,11,7,149;-408,-89,14,7,115;-408,-110,5,13,22;-408,-31,7,3,56;-407,30,11,10,77;-406,-174,16,7,82;-405,-80,14,9,26;-404,-149,14,5,88;-403,-26,6,4,54;-403,-132,6,5,108;-402,-126,6,6,172;-401,-107,10,8,113;-400,-175,14,6,79;-399,16,8,4,79;-399,-86,8,6,23;-399,-154,11,4,90;-399,-26,6,3,121;-398,48,15,7,69;-397,-134,7,9,17;-397,-90,10,6,21;-396,26,15,6,80;-395,-155,4,8,0;-394,-108,8,14,27;-393,42,8,5,164;-393,-6,9,7,47;-391,25,14,5,80;-391,-182,14,12,94;-390,-39,9,5,36;-390,-111,12,7,115;-389,-8,7,9,147;-389,-155,9,14,8;-384,-48,16,12,124;-384,-77,24,15,106|Halles;-384,-152,9,5,115;-383,-12,12,9,49;-383,-124,10,8,118;-380,-101,14,14,117;-379,15,20,15,148;-377,-42,9,14,38;-377,-115,7,7,129;-376,-22,16,13,48;-375,22,14,3,75;-374,55,11,26,53|La Fraiseraie;-374,-174,12,12,86;-373,-112,8,3,127;-372,-137,7,7,139;-372,-34,7,4,122;-372,-155,11,11,173;-369,13,24,12,76|Beau Site;-369,-109,8,6,125;-369,-149,7,7,120;-368,-118,12,6,39;-366,-28,8,15,135;-366,-1,5,5,66;-366,-131,9,5,50;-365,-64,8,12,119;-365,-39,11,9,33;-365,-126,16,7,41;-363,-101,13,6,120;-363,-76,11,15,8;-363,-158,12,7,113;-362,-119,6,7,132;-361,-52,29,8,37;-360,-136,8,7,37;-359,-34,10,9,36;-359,-100,13,9,119;-359,-82,8,10,101;-357,-140,8,4,32;-356,-155,5,4,22;-355,-14,8,7,51;-355,-68,7,4,99;-354,17,12,10,69|Plaisance;-353,-96,13,6,108;-353,-131,9,8,38;-353,-160,7,6,21;-352,-78,14,5,103;-349,-17,12,5,51;-348,-59,13,16,40|ci|H\xF4tel de Ville de Pornic;-348,-76,18,5,103;-348,-155,5,10,22;-347,12,27,5,69;-347,-138,9,10,34;-347,-173,12,12,16;-346,1,5,4,153;-346,-97,15,7,108;-345,-115,14,8,32;-345,-149,7,5,118;-344,-24,12,7,46;-344,-74,4,4,111;-343,8,12,5,67;-343,-7,8,4,63;-343,-102,5,3,17;-341,-74,15,9,106;-341,-155,8,6,23;-340,-95,4,14,18;-340,-122,12,7,32;-340,-145,6,8,41;-339,-31,16,8,46;-338,20,12,6,70;-336,-153,4,6,21;-336,-167,7,10,110;-335,-90,9,7,103;-335,-126,13,5,36;-334,-59,8,5,20;-334,-98,7,7,12;-333,18,7,15,159;-333,-151,8,4,120;-332,-133,13,9,42;-332,-33,20,10,45;-332,-103,8,6,27;-331,-174,11,6,117;-330,-43,13,6,58;-330,-112,11,11,34;-329,-141,7,6,39;-328,15,5,15,153;-328,-70,20,11,110;-325,-146,7,7,39;-325,-166,15,12,118;-324,-48,9,10,153;-323,12,18,7,66;-323,-123,8,12,126;-322,-139,12,5,127;-322,0,6,3,66;-322,-94,22,11,108;-321,-74,11,6,95;-320,-64,7,7,93;-320,-184,5,3,114;-317,-137,12,5,132;-317,-130,10,11,125;-316,-91,18,8,105;-316,-105,10,4,29;-315,-50,13,9,65;-315,-73,11,6,96;-315,-156,12,8,121;-314,10,9,17,160;-312,-68,9,5,157;-311,-117,7,7,30;-310,-135,7,7,36;-309,-74,7,6,9;-309,-109,16,8,28;-308,2,9,22,153;-308,-92,22,7,105;-306,30,12,19,70;-306,-53,9,12,159;-306,-123,10,7,137;-306,-152,12,11,130;-302,-73,8,6,8;-302,-148,11,8,85;-301,5,12,6,65;-299,-86,11,11,105;-299,-129,7,8,45;-298,-1,10,4,66;-297,-55,20,8,74;-296,-123,9,5,129;-295,26,13,5,70;-295,8,8,7,63|Ciboulette;-293,-172,6,9,41;-291,-160,15,5,131;-291,-121,7,5,141;-290,25,15,6,69;-290,-58,9,21,164;-290,-186,7,12,39;-289,3,11,9,62;-289,-155,13,6,137;-289,-170,8,4,133;-287,-135,9,9,56;-287,-116,9,7,54;-286,-182,7,11,48;-285,-150,11,6,137;-284,23,16,6,69;-284,-96,32,22,32|ch|\xC9glise Saint-Gilles;-283,-12,10,21,157;-283,-26,4,5,69;-283,-170,9,7,39;-281,-22,6,4,67;-281,-145,12,7,139;-280,21,6,17,158;-280,-130,15,6,153;-278,-177,7,7,138;-276,-64,22,15,168;-276,-57,5,11,90;-275,14,9,7,159;-273,23,6,11,162;-273,-120,10,6,146;-273,-172,7,7,138;-273,-152,8,6,137;-273,-143,6,6,48;-272,-129,25,8,147;-271,-8,15,8,65;-271,-39,12,9,148;-270,-19,20,6,161;-269,22,9,4,73|L'horizon;-269,-32,10,5,159;-268,12,7,6,70;-267,-117,18,6,148;-266,-27,6,9,72;-266,-149,11,7,138;-266,-164,16,8,44;-265,20,12,5,73;-265,-177,5,4,45;-263,-63,20,6,88;-263,-10,16,13,68;-263,10,6,7,162|Babiole;-262,-47,6,9,149;-262,-104,8,12,60;-262,-112,6,17,58;-261,19,13,5,73;-259,8,7,5,70;-259,-155,11,9,143;-256,-62,20,12,97;-255,14,18,10,72;-254,-94,17,16,58;-254,-148,9,6,143;-251,-118,7,7,155;-250,-141,10,8,156;-249,-85,14,5,142;-248,-12,12,11,163;-247,220,21,10,133|de;-247,-135,8,8,65;-247,-68,8,9,169;-244,-128,8,6,155;-244,-82,16,9,158;-243,-123,7,10,67;-242,-17,15,5,71;-241,-148,7,5,164;-239,-116,8,5,160;-239,-111,9,9,162;-239,-143,6,4,165;-237,-66,13,11,78;-235,302,20,11,162;-235,9,19,24,163|Marius;-235,-49,10,22,76;-235,-57,7,10,78;-234,-90,8,14,145;-233,-101,10,9,69;-232,-131,9,7,164;-231,-19,17,11,164;-231,261,3,5,39;-230,200,11,19,58;-229,215,6,17,149;-229,-141,4,7,172;-228,-120,6,6,169;-227,308,8,7,17;-227,-71,10,7,63;-225,-91,13,7,96;-225,-153,20,9,171;-223,-124,18,8,173;-222,5,24,6,77;-222,-147,19,5,178;-221,-113,11,17,85;-220,-25,12,18,169;-220,-169,5,11,90;-220,-162,9,13,87;-220,-141,7,15,90;-219,-69,19,7,68;-219,-106,14,9,178;-218,310,10,11,111;-218,-185,20,13,111;-217,-136,6,10,85;-217,-130,7,10,85;-214,-53,14,10,4;-213,233,7,4,54;-212,3,25,13,77;-211,-73,20,9,72;-209,282,14,8,122;-209,263,14,10,40;-208,-25,10,16,165;-205,-53,10,5,96;-205,-80,13,7,76;-203,-66,14,5,90;-199,-24,9,8,77;-198,-66,16,5,92;-198,-173,5,9,101;-198,-152,13,7,9;-198,-144,15,8,10;-197,-122,8,12,18;-197,-130,11,13,86;-197,-53,11,7,5;-197,-82,7,18,164;-196,318,9,4,22;-196,-1,23,17,77;-196,-166,12,6,8;-194,-138,5,17,90;-194,-117,8,5,77;-193,-190,10,7,18;-193,-25,7,7,169;-193,-158,20,7,7;-192,-183,15,7,18;-190,-174,7,19,108;-189,302,6,4,24;-188,265,9,11,42;-187,320,9,12,21;-187,-128,15,11,143;-187,-91,11,7,80;-187,-49,7,5,20;-186,3,14,6,76;-185,-14,8,7,166;-183,254,6,9,38;-183,-27,8,11,77;-182,-82,9,13,83;-181,-1,21,9,71;-180,244,20,8,59;-180,-94,8,4,0;-179,-89,9,6,0;-178,-142,10,6,143;-178,-76,20,8,167;-178,-133,10,7,56;-177,-116,10,5,17;-176,-112,8,14,104;-176,-151,4,5,140;-175,279,9,3,61;-175,303,14,4,30;-174,-28,7,6,77;-172,181,7,4,163;-172,-137,9,6,54;-172,-53,12,11,10;-171,302,7,3,30;-171,308,12,3,21;-171,-6,28,9,73;-171,-65,7,4,81;-171,-155,5,7,135;-170,224,14,10,153;-170,191,8,2,73;-170,-89,12,7,84;-170,-118,11,12,139;-170,155,10,5,74;-169,275,9,6,148;-168,-141,12,5,54;-168,-35,19,10,4;-166,-150,5,6,131;-166,8,9,3,170;-165,192,13,10,74;-165,-88,9,6,101;-165,-127,6,7,139;-164,-144,8,8,140;-161,270,8,8,58;-160,-119,5,5,74;-160,-108,21,13,15;-159,245,10,8,150;-159,187,5,5,73;-159,-55,17,9,118;-159,-87,8,5,101;-159,-148,8,5,53;-158,-128,12,6,56;-158,236,6,4,151;-157,153,12,20,72;-156,-74,8,6,90;-155,319,3,6,22;-155,296,11,20,45;-155,-35,9,8,90;-155,-86,8,5,98;-155,-154,12,11,147;-154,-133,5,11,146;-152,-18,7,10,171;-152,-5,14,8,84;-152,-120,6,7,105;-151,195,6,6,49;-150,235,10,8,61;-149,-85,7,5,98;-146,285,8,4,63;-146,-171,6,5,14;-145,-83,9,8,14;-145,233,5,3,66;-144,-54,12,12,95|Salle de la Marine;-144,-157,13,8,148;-143,291,6,4,61;-143,189,13,8,140;-143,-61,6,4,7;-142,-19,9,7,86;-141,-142,12,8,152;-140,316,5,7,61;-140,213,6,6,66;-140,174,7,5,167;-140,-4,12,7,87;-139,193,7,3,144;-137,229,11,10,65;-137,185,8,8,86;-137,145,6,4,70;-136,315,8,6,62;-136,-27,7,10,86;-135,269,25,16,151;-135,-33,8,9,86;-134,-11,8,25,176;-134,-173,3,6,63;-131,211,11,9,158;-129,293,21,8,149;-129,-51,12,11,96;-126,-170,15,16,65;-125,-132,11,5,159;-125,-62,12,7,102;-125,-49,5,5,7;-124,251,15,5,60;-124,-108,10,18,171|ch|Chapelle de l'H\xF4pital;-121,265,4,5,150;-121,-185,6,4,74;-121,315,6,4,110;-119,245,10,8,60;-119,178,14,11,152;-119,-19,39,22,87;-119,-179,6,5,61;-118,200,6,4,153;-117,316,10,12,18;-114,-50,13,10,0;-114,-173,8,8,152;-114,210,4,6,63;-113,216,8,12,60;-112,240,5,8,151;-111,-188,4,6,59;-110,259,7,4,150;-109,168,10,13,152;-109,-72,10,10,104;-109,-184,6,6,55;-108,167,11,2,149;-108,289,8,2,117;-108,204,8,6,61;-107,300,8,10,30;-107,-47,6,4,100;-105,238,8,10,149;-105,255,5,6,59;-105,-178,8,5,58;-103,289,9,11,27;-102,201,7,9,150;-102,117,12,10,75;-102,-29,8,2,0;-101,-185,14,9,61;-100,282,7,6,42;-99,-70,11,10,106;-98,193,8,8,58;-98,-10,14,20,0;-98,-32,9,14,90|Un th\xE9 \xE0 l'arsenic;-97,252,10,4,147;-97,161,7,3,58;-95,232,8,7,62;-95,208,6,3,63;-94,276,5,4,48;-93,269,6,3,139;-93,237,2,7,63;-92,207,6,3,59;-92,-58,30,9,105;-91,190,7,8,146;-90,164,11,10,150;-89,205,4,6,150;-89,277,10,9,48;-89,-48,6,6,0;-89,2,7,3,0;-88,246,9,4,148;-87,102,10,7,75;-86,203,4,6,150;-86,187,5,8,148;-85,229,16,7,60;-85,248,6,3,149;-84,-9,15,15,87;-84,-28,15,11,87;-83,-66,11,5,103;-82,182,8,5,147;-81,131,9,3,164;-80,125,13,7,165;-80,185,9,2,149;-80,-49,11,8,0;-80,-5,10,8,87;-79,268,12,9,51;-78,195,11,8,146;-78,102,14,10,75;-76,137,16,10,164;-75,-63,13,11,102;-75,-21,18,3,85;-74,237,6,4,59;-73,160,11,9,72;-73,223,6,17,149;-72,262,12,8,52;-72,-19,37,11,85;-71,145,8,3,75;-71,96,7,4,74;-70,1,10,4,0;-68,299,9,10,50;-68,232,6,4,149;-67,-64,10,5,109;-64,175,12,11,152;-64,96,9,8,74;-63,149,12,9,75;-62,186,8,8,60;-61,293,9,8,47;-61,-138,61,35,117|R\xE9sidence L'Ancre de Jade;-61,-28,19,13,85;-60,-14,11,13,85;-60,-49,8,29,90;-59,-5,8,13,85;-58,255,9,7,142;-57,225,9,10,152;-56,-63,15,18,84;-54,173,6,3,60;-53,179,9,4,151;-53,145,13,11,166;-53,96,14,11,165;-50,237,9,17,149;-49,127,5,5,75;-46,168,10,9,137;-45,288,16,9,51;-45,-22,34,12,85;-43,200,13,9,118;-43,104,20,9,164;-43,-53,8,4,90;-42,-48,5,6,0;-40,176,8,11,137;-40,142,8,11,172;-40,-65,16,12,82;-39,112,5,6,156;-38,276,11,9,54;-38,212,4,7,27;-36,170,9,3,43;-36,-176,13,3,58;-35,-50,10,7,87;-35,-24,31,8,84;-34,311,5,3,11;-34,111,5,5,162;-33,319,9,9,9;-31,179,6,4,45;-30,119,8,6,158;-30,-68,14,7,82;-28,264,13,8,59;-28,-49,8,7,82;-27,301,11,8,101;-27,201,15,11,97;-27,100,12,14,73;-27,-36,13,8,175;-26,216,9,6,103;-26,-22,22,10,86;-25,293,9,7,11;-24,117,6,4,72;-23,160,16,10,164;-21,116,4,6,164;-19,208,13,2,99;-19,175,11,6,161;-19,-73,15,9,167;-18,99,5,14,164;-18,-58,22,15,88;-17,236,8,14,112;-15,-23,13,9,88;-14,97,5,12,166;-12,217,11,10,23;-12,-154,17,6,68;-12,-33,16,12,176|Pornic Principal;-10,95,5,12,166;-9,-23,8,12,73|R\xEAve de Glace;-8,258,10,8,47;-8,-181,25,7,155;-7,243,8,2,23;-5,294,16,7,97;-5,93,10,7,73;-5,-124,12,17,94;-3,-108,21,18,0;-2,244,16,7,60;-2,279,8,5,8;-2,270,9,14,153;-1,-94,6,5,171;0,221,10,10,110;0,-147,9,8,153;1,-75,12,23,78;4,89,10,6,165;4,115,37,51,169|in;4,-139,10,10,66;4,-97,9,6,74;5,311,12,8,10;6,-49,10,2,0;6,-123,3,9,158;8,-59,23,19,173;9,247,15,7,16;11,-68,9,10,158;11,-99,12,7,63;12,254,13,3,0;14,303,7,8,139;14,-62,9,5,174;16,294,5,8,53;18,-80,12,8,120;23,232,14,14,94;24,296,17,7,142;24,260,19,8,90;24,-99,7,5,86|re|R\xEAve de jour;25,318,9,4,146;25,161,12,9,3;25,-75,15,6,112;26,-101,24,16,172;27,283,4,6,165;28,111,9,5,81|in;29,98,17,11,80|in;30,-103,12,4,114|re|R\xEAve de jour;33,255,8,8,90;34,125,8,8,166|si;34,-101,11,6,114|re;35,155,11,4,94;36,237,11,7,92;36,222,13,5,95;37,283,29,5,91;37,-157,17,16,157|ap;38,214,10,5,3;39,199,11,8,0;39,-56,20,14,2;40,218,4,5,97;40,-98,17,7,112;41,108,6,6,169;41,120,9,5,173|in;42,292,4,14,0;42,-144,13,8,157;45,264,14,6,90;45,230,16,5,95;45,144,8,12,93;47,319,20,9,47;47,91,26,35,171|in;47,-95,16,7,116;48,-69,11,9,103;49,242,15,7,6;51,201,9,12,0;53,-59,24,6,100;54,232,14,5,99;54,-91,16,9,116;57,179,11,9,3;57,-52,7,8,8|Marina;57,-128,8,6,165;58,-64,10,5,99;58,204,6,4,90;58,215,6,3,90;59,-184,10,12,163;60,277,8,13,90;60,301,17,7,3;60,-88,5,16,27;61,243,14,10,99;63,-57,17,5,90;64,224,10,2,3;64,-110,10,21,172;66,203,16,10,88;66,96,25,11,81|in;66,-166,9,13,74;67,320,4,11,8;67,220,11,5,4;68,181,14,7,92;68,-56,17,5,90;68,-130,9,3,77;70,247,9,7,99;71,231,10,4,92;71,-80,18,12,27;71,-190,11,9,72;73,-119,14,7,77;75,-155,10,5,72;76,308,12,5,95;76,284,6,4,95;76,289,7,3,4;76,-55,13,10,90;77,270,12,11,12;77,-138,18,7,165;78,177,12,8,92;78,-169,11,7,76;79,201,10,9,177;79,207,12,4,0;80,317,11,7,60|Ty Anou;80,284,9,5,90;80,251,3,6,0;80,299,6,4,95;81,-153,7,6,74;81,43,8,5,70|Carrousel gourmand;83,-74,9,12,27;84,281,10,3,94;84,-174,8,6,160;85,-103,9,8,162;86,310,6,11,0;86,179,13,9,92;86,-86,8,12,117;86,-142,7,6,164;87,270,6,6,104;87,-133,4,5,166;88,69,13,24,70|Cr\xE9dit Agricole;89,253,10,8,90;89,138,13,6,178;89,-91,3,10,117;89,-129,4,5,166;89,-155,10,8,165;90,300,19,6,86|Ker Mo\xEFsette;90,-72,16,7,118;91,-105,6,3,72;93,273,9,5,90;93,-144,7,6,165;94,-137,7,8,74;95,182,9,7,0;95,-104,5,11,162;95,-67,8,3,173;95,-123,12,7,166;96,-130,8,7,165;97,304,7,12,173;97,250,13,8,90;97,-83,11,8,163;99,205,10,11,87;100,-73,9,11,173;100,138,10,6,0;101,-103,17,12,74;101,-178,17,10,163;103,278,10,7,93;104,182,11,7,3;105,251,11,6,90;105,72,9,9,75;107,298,14,12,94;107,62,12,15,147;107,-145,10,9,166;108,132,7,3,176;108,-84,11,9,74;110,278,8,6,14;111,263,16,5,90;111,-132,12,9,75;111,-72,11,13,166;112,135,11,8,0;113,177,7,5,0;113,-53,37,16,177;114,-182,8,7,74;115,181,10,8,0;115,-148,5,5,77;116,144,21,6,23;116,-113,10,16,163;116,-143,6,4,75;116,-167,14,7,165;117,241,17,7,177;117,202,14,9,0;117,285,10,13,13;119,77,11,16,141|Caisse d'\xC9pargne;119,120,12,13,173;120,171,12,4,90;120,-134,7,11,163;122,14,11,21,86|re;122,-148,8,11,165;123,161,6,4,90;124,174,4,7,90;124,-78,10,8,72;125,137,13,8,84;126,119,12,5,85;127,218,15,6,88;127,-70,9,8,74;127,-116,13,12,163;128,205,11,9,83;128,233,11,5,90;128,-139,8,4,74;130,168,18,9,3;131,154,9,17,90;132,263,10,10,93;133,181,13,10,90|ho|Les Volets Bleus;135,93,17,13,37;135,162,5,10,96;135,140,11,9,6;136,132,9,6,9;136,159,8,2,4;137,59,14,11,178|Office de tourisme intercommunal de Pornic;138,203,13,8,83;138,210,9,3,177;139,111,9,8,98;140,122,10,5,96;140,-69,14,12,74;141,304,9,8,146;142,220,7,4,81;142,-50,21,9,178;144,242,27,8,79|Ker les Rosiers;144,102,13,6,121|Tabac de la Gare;145,314,6,3,170;146,317,6,3,166;147,-59,11,5,77;147,-156,42,20,75;150,269,10,7,79|Ker Huel;151,299,13,11,148;151,170,8,4,4;151,-133,14,6,165;152,182,8,17,0;153,201,16,7,81;153,-97,4,5,34;153,-116,20,14,165;154,312,12,5,171;156,319,10,6,5;156,191,7,4,94;156,135,9,9,95;157,123,9,5,9;159,235,9,7,81;159,118,12,5,7;160,165,8,7,7;160,129,14,5,7;161,143,5,10,6;161,155,14,8,96;161,-75,49,27,87|ga;162,218,6,15,80;162,104,14,10,8;162,117,13,11,8;162,-23,4,12,135;163,244,11,13,84;163,226,7,14,90;164,192,13,8,4;165,-31,20,13,1;167,210,12,11,3;167,60,47,8,178|Pornic;168,-142,44,7,83|ga;169,272,10,16,93;169,306,18,3,79;170,290,9,9,3;174,113,12,17,0|LCL;174,58,37,7,0|ro;176,319,5,8,79;177,304,16,18,169;177,294,3,6,171;177,193,12,8,7;177,185,14,8,7;177,-51,8,9,0|Not Cheraie;178,288,8,7,8;180,170,10,20,8;181,-24,29,7,91;182,274,10,9,96;182,-187,5,3,68;183,258,9,5,6;183,252,9,6,6;183,206,8,3,82;185,246,9,4,83;185,110,13,7,90;186,292,7,9,7;187,173,6,3,95;189,303,12,3,90;190,130,21,7,93;190,110,4,11,0;192,295,9,3,90;193,273,9,7,97;196,225,21,13,94;197,-30,16,6,92;197,-164,3,4,162;198,298,10,9,9;198,59,9,9,177;199,-165,14,61,159|ap;200,277,7,9,8;202,-49,7,9,0;202,-35,6,3,90;203,266,11,3,95;203,-23,7,4,0;203,-20,4,7,90;203,-16,7,3,4;203,-12,7,4,0;203,-30,6,4,0;203,-27,7,4,0;205,-60,4,9,74;206,211,7,3,9;207,299,9,9,9;207,-35,7,7,0;208,274,11,8,97;208,105,5,4,175;209,110,17,21,83;209,-51,7,12,0;212,-68,4,7,166;212,-107,14,38,160|ap;213,270,11,3,93;213,256,6,3,5;213,158,9,11,170;214,300,5,9,6;217,223,15,7,5;217,183,12,8,96;217,-51,12,6,90;218,301,9,5,99;218,256,4,6,98;220,239,10,8,6;220,266,6,3,5;220,274,6,12,5;221,248,9,8,97;223,209,13,12,97;223,302,5,9,6;224,-52,12,6,90;225,197,11,10,95;226,-135,41,5,70|ga;226,-27,18,6,91;227,302,5,9,6;228,189,7,5,4;229,158,18,6,84;229,109,17,20,82;233,303,8,9,8;234,-25,22,5,91;234,-47,4,6,0;235,159,21,6,83;236,133,4,4,83|se;236,58,9,3,90;239,-102,30,5,70|ga;240,275,8,7,97;240,-30,13,6,92;241,313,7,7,8;242,108,16,6,82;243,-63,15,10,90;245,-34,3,8,0;247,-47,5,7,0;248,219,10,8,6;248,227,10,8,5;248,236,14,7,4;248,-176,7,14,56;249,-26,6,7,0;249,-34,6,8,0;249,-182,18,37,57|sc;250,311,7,12,8;250,254,8,15,94;250,203,9,7,4;251,274,15,8,96;251,259,10,2,5;251,189,10,8,111;251,211,13,8,6;252,-56,25,6,90;253,244,10,15,96;255,-89,6,3,72;257,310,8,4,102;257,109,15,29,99;258,-24,20,6,91;259,118,15,1,9;261,104,15,3,10;262,193,12,8,21;263,-68,5,5,90;264,312,8,8,15;265,-54,10,8,90|Marie Galante;266,-23,21,8,91;266,-87,12,12,162;270,-54,6,6,3";function Ct(u,p){let f=[];for(let v=0;v<u.length;v++){let E=u[v],b=u[(v+1)%u.length];f.push({ax:E[0],az:E[1],bx:b[0],bz:b[1],minx:Math.min(E[0],b[0]),maxx:Math.max(E[0],b[0]),minz:Math.min(E[1],b[1]),maxz:Math.max(E[1],b[1]),i:v,walled:p?p(v):!0})}return{P:u,E:f}}let X=P.findIndex(u=>u[0]===-358&&u[1]===58),et=P.findIndex(u=>u[0]===-201&&u[1]===103),rt=Ct(P,u=>u>=X&&u<et),_t=Ct(T,()=>!0);function pt(u,p,f){let v=1e18,E=null,b=0,C=0;for(let x of u.E){let S=Math.max(x.minx-p,0,p-x.maxx),A=Math.max(x.minz-f,0,f-x.maxz);if(S*S+A*A>=v)continue;let U=x.bx-x.ax,B=x.bz-x.az,I=U*U+B*B||1,H=((p-x.ax)*U+(f-x.az)*B)/I;H=H<0?0:H>1?1:H;let $=x.ax+U*H,Q=x.az+B*H,ut=(p-$)*(p-$)+(f-Q)*(f-Q);ut<v&&(v=ut,E=x,b=$,C=Q)}return{d:Math.sqrt(v),e:E,qx:b,qz:C}}function ht(u,p,f){let v=u.P,E=!1;for(let b=0,C=v.length-1;b<v.length;C=b++){let x=v[b][0],S=v[b][1],A=v[C][0],U=v[C][1];S>f!=U>f&&p<(A-x)*(f-S)/(U-S)+x&&(E=!E)}return E}function Mt(u,p,f){let v=!1;for(let E=0,b=u.length-1;E<u.length;b=E++){let C=u[E][0],x=u[E][1],S=u[b][0],A=u[b][1];x>f!=A>f&&p<(S-C)*(f-x)/(A-x)+C&&(v=!v)}return v}function Tt(u,p){let f=pt(rt,u,p),v=pt(_t,u,p),E=ht(rt,u,p)||ht(_t,u,p),b=f.d<=v.d?f:v;return{sd:E?-b.d:b.d,walled:b.e.walled,near:b}}let Dt=(u,p)=>Tt(u,p).sd,at=[[-600,170],[-430,125],[-300,95],[-200,88],[-100,50],[0,32],[60,8],[200,0],[500,0]],xt={x:-428,z:92};function kt(u,p){let f=Tt(u,p),v=f.sd;if(v<0)return{h:-3,sd:v,walled:f.walled};if(f.walled&&v<3)return{h:-3,sd:v,walled:!0};let E=f.walled?3.3:Math.min(3.3,-1.4+v*.5),b=a(-30,30,p-M(at,u)),C=o(21,15,b);C=o(C,1.6,a(45,115,u)),u<-470&&(C=Math.min(C,12));let x=E+a(6,135,v)*C*(.75+.5*c(u*.008+3,p*.008));x+=(c(u*.045,p*.045)-.5)*1.6*a(12,45,v);let S=Math.hypot(u-xt.x,p-xt.z);return x=Math.max(x,E+8.5*Math.exp(-S*S/(2*34*34))*a(0,10,v)),{h:x,sd:v,walled:f.walled}}let Jt=(u,p)=>Math.max(kt(u,p).h,3.3),Gt=i("#c"),oe=new jr({canvas:Gt,antialias:!0,powerPreference:"high-performance"});oe.setPixelRatio(Math.min(devicePixelRatio,2)),oe.setSize(innerWidth,innerHeight),oe.shadowMap.enabled=!0,oe.shadowMap.type=th,oe.outputColorSpace=gn;let Xt=new Da;Xt.fog=new Ia(15262160,150,720);let $t=new Wn(55,innerWidth/innerHeight,.3,2800);addEventListener("resize",()=>{oe.setSize(innerWidth,innerHeight),$t.aspect=innerWidth/innerHeight,$t.updateProjectionMatrix()});let de=new Na(new Uint8Array([95,175,255]),3,1,nh);de.minFilter=de.magFilter=xn,de.needsUpdate=!0;let V=new Map;function Y(u,p={}){let f={color:u,gradientMap:de,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};if(p.map||p.emissiveMap)return new br({...f,...p});let v=String(u)+JSON.stringify(p);return V.has(v)||V.set(v,new br({...f,...p})),V.get(v)}let ft=2959925,At=new eo({color:ft,transparent:!0,opacity:.75,fog:!0}),ct=new Vi({color:ft,side:In,fog:!0}),re=[];function Kt(u,p,f=30){let v=new so(u,f);p&&v.applyMatrix4(p),re.push(v.attributes.position.array),v.dispose()}function D(u,p){let f=[];for(let v=0;v<u.length-1;v++){let E=u[v],b=u[v+1];f.push(E[0],typeof p=="function"?p(E):p,E[1],b[0],typeof p=="function"?p(b):p,b[1])}re.push(new Float32Array(f))}function R(u,p=30){let f=[];u.traverse(v=>{v.isMesh&&!v.userData.noInk&&f.push(v)}),f.forEach(v=>v.add(new Wi(new so(v.geometry,p),At)))}function K(u){let p=u.map(U=>U.index?U.toNonIndexed():U),f=0;p.forEach(U=>{U.attributes.normal||U.computeVertexNormals(),f+=U.attributes.position.count});let v=new Float32Array(f*3),E=new Float32Array(f*3),b=new Float32Array(f*2),C=p.every(U=>U.attributes.color),x=C?new Float32Array(f*3):null,S=0;for(let U of p){let B=U.attributes.position.count;v.set(U.attributes.position.array,S*3),E.set(U.attributes.normal.array,S*3),U.attributes.uv&&b.set(U.attributes.uv.array,S*2),C&&x.set(U.attributes.color.array,S*3),S+=B}let A=new Pe;return A.setAttribute("position",new ln(v,3)),A.setAttribute("normal",new ln(E,3)),A.setAttribute("uv",new ln(b,2)),C&&A.setAttribute("color",new ln(x,3)),A.computeBoundingSphere(),A}let yt=new Map;function Z(u,p,f,{ink:v=!0,thresh:E=30,shadow:b=!0}={}){let C=u.clone();C.applyMatrix4(f),v&&Kt(C,null,E);let x=p.uuid+(b?"s":"n");yt.has(x)||yt.set(x,{mat:p,geos:[],shadow:b}),yt.get(x).geos.push(C)}function St(){for(let u of yt.values())for(let p=0;p<u.geos.length;p+=1500){let f=new ee(K(u.geos.slice(p,p+1500)),u.mat);f.castShadow=u.shadow,f.receiveShadow=!0,Xt.add(f)}yt.clear()}function Ut(u,p){let f=new Oa(u);return f.colorSpace=gn,f.anisotropy=4,p&&(f.wrapS=f.wrapT=Zr),f}function vt(u,p){let f=document.createElement("canvas");return f.width=u,f.height=p,[f,f.getContext("2d")]}function wt(u,p,f,v,E,b=.8){u.beginPath(),u.moveTo(p+n(-b,b),f+n(-b,b));let C=(p+v)/2+n(-b,b),x=(f+E)/2+n(-b,b);u.quadraticCurveTo(C,x,v+n(-b,b),E+n(-b,b)),u.stroke()}function se(u,p,f,v,E,b=.8){wt(u,p,f,p+v,f,b),wt(u,p+v,f,p+v,f+E,b),wt(u,p+v,f+E,p,f+E,b),wt(u,p,f+E,p,f,b)}let pe={top:{value:new te},horizon:{value:new te},sunDir:{value:new k(1,.3,0)},sunColor:{value:new te},night:{value:0}},Et=new ee(new oi(2400,32,16),new si({uniforms:pe,side:In,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top, horizon, sunColor, sunDir; uniform float night; varying vec3 vDir;
  void main(){ vec3 d = normalize(vDir); float h = d.y;
    vec3 col = mix(horizon, top, smoothstep(-0.03, 0.5, h));
    float s = max(dot(d, normalize(sunDir)), 0.0);
    col += sunColor * pow(s, 18.0) * 0.22 * (1.0 - night*0.6);
    float disc = smoothstep(0.99935, 0.99955, s);
    float ring = smoothstep(0.9990, 0.99925, s) * (1.0 - smoothstep(0.99925, 0.99940, s));
    col = mix(col, mix(vec3(1.0,0.97,0.88), vec3(0.93,0.95,1.0), night), disc);
    col = mix(col, vec3(0.18,0.16,0.21), ring*0.45);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`}));Et.renderOrder=-10,Xt.add(Et);let Oe=new Pe;{let u=[];for(let p=0;p<900;p++){let f=n(),v=n(.06,1),E=f*Math.PI*2,b=Math.acos(v);u.push(Math.sin(b)*Math.cos(E)*2200,Math.cos(b)*2200,Math.sin(b)*Math.sin(E)*2200)}Oe.setAttribute("position",new ce(u,3))}let be=new no(Oe,new Sr({color:16774877,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));Xt.add(be);let me=new $a(13624304,10129272,.7);Xt.add(me);let ne=new Ja(16777215,1.2);ne.castShadow=!0,ne.shadow.mapSize.set(4096,4096),Object.assign(ne.shadow.camera,{left:-380,right:380,top:260,bottom:-260,near:10,far:1500}),ne.shadow.bias=-4e-4,ne.shadow.normalBias=.35,ne.target.position.set(-170,0,60),Xt.add(ne,ne.target);let Qt={time:{value:0},deep:{value:new te},shallow:{value:new te},lineCol:{value:new te},skyCol:{value:new te},fogColor:{value:new te},fogNear:{value:150},fogFar:{value:720},sunDir:{value:new k},sunColor:{value:new te}},ve=new ee(new Dn(4e3,4e3,1,1).rotateX(-Math.PI/2),new si({uniforms:Qt,fog:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float time, fogNear, fogFar; uniform vec3 deep, shallow, lineCol, skyCol, fogColor, sunDir, sunColor; varying vec3 vW;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y); }
  void main(){
    vec2 p = vW.xz; vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
    float big = noise(p*0.022 + vec2(time*0.012, -time*0.009));
    vec3 col = mix(deep, shallow, smoothstep(0.25, 0.85, big));
    float fres = pow(1.0 - max(V.y, 0.0), 3.0);
    col = mix(col, skyCol, fres*0.5);
    float n1 = noise(p*vec2(0.16,0.30) + vec2(time*0.11, time*0.045));
    float n2 = noise(p*vec2(0.26,0.14) - vec2(time*0.065, -time*0.09) + 13.0);
    float n = n1*0.6 + n2*0.4;
    float w = fwidth(n);
    float l1 = 1.0 - smoothstep(0.0, w*1.6, abs(n - 0.5));
    float l2 = 1.0 - smoothstep(0.0, w*1.2, abs(n - 0.64));
    float fade = 1.0 - smoothstep(50.0, 280.0, dist);
    col = mix(col, lineCol, (l1*0.5 + l2*0.26) * fade);
    vec3 N = normalize(vec3((n1-0.5)*0.5, 1.0, (n2-0.5)*0.5));
    vec3 Rf = reflect(-V, N);
    float lobe = pow(max(dot(Rf, normalize(sunDir)), 0.0), 30.0);
    float spark = step(0.86, noise(p*vec2(2.6,8.0) + vec2(time*0.5, -time*0.3)));
    col = mix(col, sunColor*1.05 + 0.1, step(0.5, lobe) * spark * 0.75 * (0.35 + 0.65*fade));
    col = mix(col, fogColor, smoothstep(fogNear, fogFar, dist));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`}));ve.position.set(-300,0,200),Xt.add(ve);function Ne(u="#cbbd9f",p=256,f=256,v=[42,22]){let[E,b]=vt(p,f);b.fillStyle=u,b.fillRect(0,0,p,f);let C=new te(u);for(let x=0,S=0;x<f;x+=v[1],S++){let A=S%2*-v[0]/2;for(;A<p;){let U=v[0]*n(.7,1.25),B=C.clone().offsetHSL(n(-.01,.01),n(-.04,.03),n(-.08,.06));b.fillStyle="#"+B.getHexString(),b.fillRect(A+1,x+1,U-2,v[1]-2);for(let I=0;I<U*v[1]/14;I++)b.fillStyle=`rgba(${n()<.5?40:255},${n()<.5?35:250},${n()<.5?30:240},${n(.04,.12)})`,b.fillRect(A+n(1,U-2),x+n(1,v[1]-2),n(1,2.5),n(1,2.5));b.fillStyle="rgba(255,255,255,.10)",b.fillRect(A+1,x+1,U-2,2),b.fillStyle="rgba(0,0,0,.10)",b.fillRect(A+1,x+v[1]-3,U-2,2),A+=U}}b.strokeStyle="rgba(55,48,44,.55)",b.lineWidth=1.4;for(let x=0,S=0;x<f;x+=v[1],S++)wt(b,0,x,p,x,.5);return E}function Ke(u){let[f,v]=vt(256,256),E=v.createImageData(256,256),b=E.data;for(let C=0;C<256;C++)for(let x=0;x<256;x++){let A=228+(c(x/22+u,C/22)*.55+c(x/6+u*3,C/6)*.3+Math.random()*.15)*27,U=(C*256+x)*4;b[U]=A,b[U+1]=A*.985,b[U+2]=A*.955,b[U+3]=255}return v.putImageData(E,0,0),f}let Me=[Ke(1),Ke(7),Ke(13)];function zt(){let[p,f]=vt(256,256);f.fillStyle="#4f5966",f.fillRect(0,0,256,256);let v=14,E=22;for(let b=0,C=0;b<256;b+=v,C++)for(let x=C%2*-E/2;x<256;x+=E){let S=n(30,46);f.fillStyle=`hsl(${n(205,222)},${n(7,15)}%,${S}%)`,f.beginPath(),f.moveTo(x+1,b),f.lineTo(x+E-1,b),f.lineTo(x+E-1,b+v-3),f.quadraticCurveTo(x+E/2,b+v+1,x+1,b+v-3),f.closePath(),f.fill(),f.fillStyle="rgba(255,255,255,.08)",f.fillRect(x+2,b+1,E-4,2),e()<.08&&(f.fillStyle="rgba(170,150,90,.35)",f.beginPath(),f.arc(x+n(4,E-4),b+n(3,10),n(1.5,3.5),0,7),f.fill())}f.strokeStyle="rgba(20,20,28,.55)",f.lineWidth=1.2;for(let b=0;b<256;b+=v)wt(f,0,b+v-2,256,b+v-2,.4);return p}function q(){let[p,f]=vt(256,256);f.fillStyle="#a8573a",f.fillRect(0,0,256,256);let v=16,E=24;for(let b=0;b<256;b+=E)for(let C=0,x=0;C<256;C+=v,x++){let S=n(10,22),A=n(38,52),U=f.createLinearGradient(C,0,C+v,0);U.addColorStop(0,`hsl(${S},48%,${A-10}%)`),U.addColorStop(.5,`hsl(${S},52%,${A+6}%)`),U.addColorStop(1,`hsl(${S},48%,${A-12}%)`),f.fillStyle=U,f.fillRect(C+.5,b,v-1,E-1),f.fillStyle="rgba(0,0,0,.25)",f.fillRect(C,b+E-3,v,3),e()<.1&&(f.fillStyle="rgba(60,70,40,.25)",f.fillRect(C+n(0,v-4),b+n(0,E-6),n(3,6),n(3,6)))}return p}function Yt(){let[u,p]=vt(64,256);p.fillStyle="#8d8b88",p.fillRect(0,0,64,256);for(let f=0;f<900;f++)p.fillStyle=`rgba(${n()<.5?40:230},${n()<.5?40:230},${n()<.5?40:230},.07)`,p.fillRect(n(0,64),n(0,256),2,2);p.fillStyle="#f1ede2";for(let f=10;f<256;f+=64)p.fillRect(30,f,4,30);return u}function Zt(u=[40,15,80]){let[p,f]=vt(256,256);f.fillStyle="#cfc5b2",f.fillRect(0,0,256,256);for(let v=0;v<256;v+=16)for(let E=v/16%2*16;E<256;E+=32){f.fillStyle=`hsl(${u[0]+n(-4,4)},${n(u[1]-5,u[1]+6)}%,${n(u[2]-6,u[2]+4)}%)`,f.fillRect(E+1,v+1,30,14);for(let b=0;b<8;b++)f.fillStyle=`rgba(0,0,0,${n(.03,.08)})`,f.fillRect(E+n(2,28),v+n(2,12),n(1,3),n(1,3))}return p}function ge(){let[u,p]=vt(128,128);p.fillStyle="#8e8c89",p.fillRect(0,0,128,128);for(let f=0;f<600;f++)p.fillStyle=`rgba(${n()<.5?40:230},${n()<.5?40:230},${n()<.5?40:230},.06)`,p.fillRect(n(0,128),n(0,128),2,2);return p.fillStyle="rgba(245,242,232,.85)",p.fillRect(0,0,128,3),u}let le=Ne("#b9ab95",256,256,[34,18]),Xe=Ut(zt(),!0),qe=Ut(q(),!0),fn=Ut(Yt(),!0),wn=Ut(Zt(),!0),Ye=Ut(ge(),!0),Mn=["#f6f3ec","#f2ece0","#efe6d4","#f7f4ee","#ece5d8","#f3ede2","#ebe1cf","#f5f1e9","#e8dfcf","#f0e7d7"],Xn=["#c9bba2","#bdae95","#cfc2aa","#b6a58a"],Ar=["#4a7fa8","#6c9a8b","#9aa7b0","#f3f2ec","#8a8f94","#3f6a8a","#8fb3c9","#5f8d74","#d8c9a3","#2f4f6f","#f3f2ec","#c7ccd0"],co=["#2f4f6f","#6b3f2a","#3e6b5c","#8a2f2a","#ece8de","#3a3d42"],Ti={resto:["#2f5d7c","#fff8ec","#2f5d7c","#f6efe2",1],bar:["#3a3640","#ffe7b8","#46424f","#efe6d6",1],cafe:["#1f3f57","#fff8ec","#1f3f57","#efe9dc",1],glace:["#e98aa8","#fffaf6","#e98aa8","#fff6f0",1],boulange:["#b9822b","#fff8ec","#c8902f","#fff6e6",0],patisserie:["#8a3b52","#fff2f4","#8a3b52","#fbe9ec",0],biscuit:["#2b4f8a","#fff8ec","#2b4f8a","#f4efe2",0],chocolat:["#5a3524","#f6e3c6","#5a3524","#f3e6d2",0],confiserie:["#c8463b","#fff6ee","#c8463b","#fff4ec",0],gaufre:["#d9a441","#3a2a1a","#d9a441","#fff6e6",1],snack:["#3c6e5a","#fff8ec","#3c6e5a","#f3ead8",1],poisson:["#2f6f8f","#ffffff","#2f6f8f","#eaf4f6",0],tabac:["#b23a2f","#ffffff",null,null,0],epicerie:["#5f8d4e","#fffaf0","#5f8d4e","#f3efe0",0],agence:["#46566a","#ffffff",null,null,0],banque:["#1d4f8f","#ffffff",null,null,0],boutique:["#6c5a7c","#fff8ec","#6c5a7c","#f3eef6",0],mode:["#3a3d42","#fffaf0","#3a3d42","#efeae4",0],cadeaux:["#2f8a8a","#fffaf0","#2f8a8a","#eef6f4",0],hotel:["#2f4f6f","#fff8ec",null,null,1],tourisme:["#0f6f8f","#ffffff",null,null,0],galerie:["#3a3640","#fffaf0",null,null,0],location:["#d0602f","#ffffff","#2f5d7c","#f6efe2",0],velo:["#2f8a4f","#ffffff",null,null,0]},Ls=new Set(["resto","hotel","banque","agence","galerie","poisson","chocolat","biscuit","patisserie","boutique"]);function Is(u,p){let[f,v]=vt(128,64);for(let b=0;b<8;b++)v.fillStyle=b%2?p:u,v.fillRect(b*16,0,16,64);for(let b=0;b<300;b++)v.fillStyle=`rgba(0,0,0,${n(.02,.06)})`,v.fillRect(n(0,128),n(0,64),1,n(2,6));let E=v.createLinearGradient(0,0,0,64);E.addColorStop(0,"rgba(255,255,255,.15)"),E.addColorStop(1,"rgba(0,0,0,.15)"),v.fillStyle=E,v.fillRect(0,0,128,64),v.fillStyle=u;for(let b=0;b<8;b++)v.beginPath(),v.arc(b*16+8,58,8,0,Math.PI),v.fill();return v.strokeStyle="rgba(45,42,53,.6)",v.lineWidth=1.5,wt(v,0,1,128,1,.4),f}let Ds=new Map;function ho(u,p){let f=u+p;return Ds.has(f)||Ds.set(f,Y(16777215,{map:Ut(Is(u,p)),side:nn})),Ds.get(f)}function nl(){let[u,p]=vt(64,64);p.fillStyle="#8f969c",p.fillRect(0,0,64,64),p.fillStyle="#f3f1ec",p.fillRect(12,10,40,50),p.fillStyle="#55697d",p.fillRect(16,14,32,44);let f=p.createLinearGradient(0,14,0,58);return f.addColorStop(0,"rgba(220,235,245,.45)"),f.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=f,p.fillRect(16,14,32,44),p.strokeStyle="#f3f1ec",p.lineWidth=2,wt(p,32,14,32,58,.2),wt(p,16,30,48,30,.2),wt(p,16,44,48,44,.2),p.strokeStyle="rgba(45,42,53,.8)",p.lineWidth=1.5,se(p,12,10,40,50,.4),u}let Rr=Y(16777215,{map:Ut(nl())}),Un=Y(16777215,{map:Xe}),N=Y(16777215,{map:qe});function J(u,p,f){let v=f.ppm||26,E=Math.max(48,Math.round(u*v)),b=Math.max(48,Math.round(p*v)),[C,x]=vt(E,b),[S,A]=vt(Math.ceil(E/4),Math.ceil(b/4));A.fillStyle="#000",A.fillRect(0,0,S.width,S.height),A.scale(S.width/E,S.height/b);let U=E/u,B=b/p,I=Ot=>Ot*U,H=Ot=>b-Ot*B,$=f.style==="pierre",Q="#d3c8b4",ut="#b9ad98";$?x.drawImage(Ne(f.wall,256,256,[Math.round(.55*v*1.6),Math.round(.32*v*1.6)]),0,0,E*1.6,b*1.6):(x.fillStyle=f.wall,x.fillRect(0,0,E,b)),x.globalCompositeOperation="multiply",x.fillStyle=x.createPattern(s(Me),"repeat"),x.fillRect(0,0,E,b),x.globalCompositeOperation="source-over";let mt=x.createLinearGradient(0,b,0,b-1.4*B);mt.addColorStop(0,"rgba(90,80,60,.22)"),mt.addColorStop(1,"rgba(90,80,60,0)"),x.fillStyle=mt,x.fillRect(0,b-1.4*B,E,1.4*B),x.fillStyle=ut,x.fillRect(0,H(.45),E,.45*B),x.strokeStyle="rgba(45,42,53,.45)",x.lineWidth=1;for(let Ot=0;Ot<E;Ot+=I(n(.8,1.3)))wt(x,Ot,H(.45),Ot,b,.3);if(x.lineCap="round",x.strokeStyle="rgba(45,42,53,.8)",x.lineWidth=1.5,f.quoin){for(let Ot=.45,Ht=0;Ot<p-.3;Ot+=.5,Ht++){let dt=Ht%2?.5:.8;for(let Bt of[0,E-I(dt)])x.fillStyle=Q,x.fillRect(Bt,H(Ot+.48),I(dt),.48*B),x.fillStyle="rgba(0,0,0,.08)",x.fillRect(Bt,H(Ot+.48)+.4*B,I(dt),.08*B),x.lineWidth=1,se(x,Bt,H(Ot+.48),I(dt),.48*B,.3)}x.lineWidth=1.5}if(x.fillStyle=$?Q:"rgba(255,255,255,.65)",x.fillRect(0,0,E,I(.34)),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,I(.34),E,I(.07)),f.dentils)for(let Ot=I(.1);Ot<E;Ot+=I(.28))x.fillStyle="rgba(0,0,0,.12)",x.fillRect(Ot,I(.18),I(.12),I(.12));wt(x,0,I(.34),E,I(.34),.4);let Pt=3.5,Rt=Math.max(1,Math.round((p-Pt-.4)/2.85)),ot=(p-Pt-.4)/Rt,Lt=Math.max(1,Math.floor(u/2.2)),jt=u/Lt,bt=()=>e()<.62,ae=f.surround??($||e()<.5);function It(Ot,Ht,dt,Bt,Re={}){let Vt=Ot-dt/2;if(f.shutter&&!Re.noShut)for(let Ue of[-1,1]){let We=Ue<0?Vt-dt/2-.06:Ot+dt/2+.06,Cn=dt/2,on=new te(f.shutter);x.fillStyle=f.shutter,x.fillRect(I(We),H(Ht+Bt),I(Cn),Bt*B),x.strokeStyle="#"+on.clone().offsetHSL(0,0,-.16).getHexString(),x.lineWidth=1;for(let Nn=.08;Nn<Bt;Nn+=.11)wt(x,I(We)+1,H(Ht+Nn),I(We+Cn)-1,H(Ht+Nn),.15);x.fillStyle="rgba(255,255,255,.12)",x.fillRect(I(We),H(Ht+Bt),2,Bt*B),x.strokeStyle="rgba(45,42,53,.75)",x.lineWidth=1.2,se(x,I(We),H(Ht+Bt),I(Cn),Bt*B,.3)}if(ae){x.fillStyle=Q,x.fillRect(I(Vt-.18),H(Ht+Bt+.24),I(dt+.36),(Bt+.36)*B),x.fillStyle="rgba(0,0,0,.07)",x.fillRect(I(Vt-.18),H(Ht+Bt+.24),I(dt+.36),.04*B),x.strokeStyle="rgba(45,42,53,.35)",x.lineWidth=1;for(let Ue=0;Ue<Bt;Ue+=.42)wt(x,I(Vt-.18),H(Ht+Ue),I(Vt),H(Ht+Ue),.1),wt(x,I(Vt+dt),H(Ht+Ue),I(Vt+dt+.18),H(Ht+Ue),.1);wt(x,I(Vt-.18),H(Ht+Bt+.06),I(Vt+dt+.18),H(Ht+Bt+.06),.1)}x.fillStyle="rgba(60,50,40,.35)",x.fillRect(I(Vt),H(Ht+Bt),I(dt),Bt*B);let ze=x.createLinearGradient(0,H(Ht+Bt),0,H(Ht));ze.addColorStop(0,"#7e97ad"),ze.addColorStop(.45,"#4c6176"),ze.addColorStop(1,"#33404d"),x.fillStyle=ze,x.fillRect(I(Vt+.07),H(Ht+Bt-.07),I(dt-.14),(Bt-.1)*B),e()<.4&&(x.fillStyle="rgba(240,232,214,.55)",x.fillRect(I(Vt+.07),H(Ht+Bt-.07),I((dt-.14)*n(.25,.45)),(Bt-.1)*B)),x.strokeStyle="rgba(255,255,255,.28)",x.lineWidth=3,wt(x,I(Vt+.2),H(Ht+.35),I(Vt+.5),H(Ht+Bt-.25),.2),x.strokeStyle="#f7f6f1",x.lineWidth=Math.max(2,.07*U),x.strokeRect(I(Vt+.05),H(Ht+Bt-.05),I(dt-.1),(Bt-.1)*B),x.lineWidth=Math.max(1.5,.045*U),wt(x,I(Ot),H(Ht),I(Ot),H(Ht+Bt),.1);let Yn=Re.rows||3;for(let Ue=1;Ue<Yn;Ue++)wt(x,I(Vt+.05),H(Ht+Bt*Ue/Yn),I(Vt+dt-.05),H(Ht+Bt*Ue/Yn),.1);if(x.fillStyle=Q,x.fillRect(I(Vt-.22),H(Ht),I(dt+.44),.12*B),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(I(Vt-.22),H(Ht)+.12*B,I(dt+.44),.05*B),!$&&e()<.5){let Ue=x.createLinearGradient(0,H(Ht),0,H(Ht-.9));Ue.addColorStop(0,"rgba(90,80,60,.16)"),Ue.addColorStop(1,"rgba(90,80,60,0)"),x.fillStyle=Ue,x.fillRect(I(Vt),H(Ht)+.17*B,I(dt),.8*B)}if(Re.balconnet){x.strokeStyle="#26282c",x.lineWidth=1.4;let Ue=Ht+.95;wt(x,I(Vt-.05),H(Ue),I(Vt+dt+.05),H(Ue),.1),wt(x,I(Vt-.05),H(Ht+.08),I(Vt+dt+.05),H(Ht+.08),.1);for(let We=Vt;We<=Vt+dt;We+=.12)wt(x,I(We),H(Ht+.08),I(We),H(Ue),.05);x.beginPath();for(let We=Vt+.1;We<Vt+dt;We+=.3)x.moveTo(I(We),H(Ue-.15)),x.arc(I(We+.1),H(Ue-.25),.08*U,Math.PI,0);x.stroke()}if(Re.flowers){x.fillStyle="#6b4a32",x.fillRect(I(Vt),H(Ht+.2),I(dt),.18*B);for(let Ue=0;Ue<dt*14;Ue++)x.fillStyle=s(["#d8343c","#e8505a","#f2f2ee","#c8264a","#4f8a3c","#5f9a48"]),x.beginPath(),x.arc(I(Vt+n(0,dt)),H(Ht+n(.2,.48)),n(.04,.08)*U,0,7),x.fill()}x.strokeStyle="rgba(45,42,53,.8)",x.lineWidth=1.4,se(x,I(Vt),H(Ht+Bt),I(dt),Bt*B,.3),bt()&&(A.fillStyle=s(["#ffd88f","#ffcf7a","#ffe2a8","#ffc46b"]),A.fillRect(I(Vt),H(Ht+Bt),I(dt),Bt*B))}let qt=e()<.55;for(let Ot=0;Ot<Rt;Ot++){let Ht=Ot===Rt-1,dt=Ht&&f.small?.8:.95,Bt=Ot===0&&qt?1.95:Ht&&f.small?1.15:1.5,Re=Pt+Ot*ot+(Ot===0&&qt?.35:.7);f.cordon&&Ot>0&&(x.fillStyle=Q,x.fillRect(0,H(Pt+Ot*ot+.12),E,.16*B),x.fillStyle="rgba(0,0,0,.12)",x.fillRect(0,H(Pt+Ot*ot-.04),E,.05*B));for(let Vt=0;Vt<Lt;Vt++)It((Vt+.5)*jt,Re,dt,Bt,{balconnet:Ot===0&&qt&&!f.balcony,flowers:e()<.18,rows:Bt>1.7?4:3});if(Ot===0&&f.balcony){let Vt=Re-.1;x.fillStyle=Q,x.fillRect(I(.2),H(Vt),I(u-.4),.16*B),x.fillStyle="rgba(0,0,0,.25)",x.fillRect(I(.2),H(Vt)+.16*B,I(u-.4),.12*B),x.strokeStyle="#26282c",x.lineWidth=1.4,wt(x,I(.3),H(Vt+1),I(u-.3),H(Vt+1),.2);for(let ze=.35;ze<u-.3;ze+=.13)wt(x,I(ze),H(Vt+.05),I(ze),H(Vt+1),.05);x.beginPath();for(let ze=.4;ze<u-.4;ze+=.35)x.moveTo(I(ze),H(Vt+.75)),x.arc(I(ze+.12),H(Vt+.62),.1*U,Math.PI,0);x.stroke()}}if(f.bigSign){let Ot=f.bigSign,Ht=.85*B,dt=f.bigSignFont||"Georgia, 'Times New Roman', serif";for(x.font=`700 ${Ht}px ${dt}`;x.measureText(Ot).width>I(u-.8)&&Ht>8;)Ht-=1,x.font=`700 ${Ht}px ${dt}`;x.textAlign="center",x.textBaseline="middle",x.fillStyle="rgba(0,0,0,.18)",x.fillText(Ot,E/2+2,H(p-.8)+2),x.fillStyle=f.bigSignColor||"#2f4f6f",x.fillText(Ot,E/2,H(p-.8)),A.fillStyle="#ffe0a0",A.font=x.font,A.textAlign="center",A.textBaseline="middle",A.fillText(Ot,E/2,H(p-.8))}let fe=f.shops||[];if(fe.length){let Ot=fe.length,Ht=u/Ot;fe.forEach((dt,Bt)=>{let Re=Bt*Ht+.2,Vt=(Bt+1)*Ht-.2,ze=Ti[dt.kind]||Ti.boutique,Yn=new te(ze[0]);x.fillStyle=ze[0],x.fillRect(I(Re),H(3.55),I(Vt-Re),3.55*B-.45*B),x.fillStyle="#"+Yn.clone().offsetHSL(0,0,.08).getHexString(),x.fillRect(I(Re),H(3.55),I(Vt-Re),.12*B),x.fillStyle="#"+Yn.clone().offsetHSL(0,0,-.08).getHexString(),x.fillRect(I(Re),H(2.78),I(Vt-Re),.06*B),x.fillStyle=ze[1],x.textAlign="center",x.textBaseline="middle";let Ue=Ls.has(dt.kind)?"Georgia, 'Times New Roman', serif":`${w}, cursive`,We=Ls.has(dt.kind)?600:700,Cn=(Ls.has(dt.kind)?.42:.5)*B;for(x.font=`${We} ${Cn}px ${Ue}`;x.measureText(dt.name).width>I(Vt-Re-.4)&&Cn>7;)Cn-=1,x.font=`${We} ${Cn}px ${Ue}`;x.fillText(dt.name,I((Re+Vt)/2),H(3.15));let on=Re+.28,Nn=Vt-.28,un=x.createLinearGradient(0,H(2.7),0,H(.5));un.addColorStop(0,"#6f8597"),un.addColorStop(.35,"#3d4c5b"),un.addColorStop(1,"#2a333c"),x.fillStyle=un,x.fillRect(I(on),H(2.7),I(Nn-on),2.2*B);for(let Zn=0;Zn<(Nn-on)*3;Zn++)x.fillStyle=s(["rgba(255,236,200,.35)","rgba(230,120,100,.35)","rgba(120,170,200,.35)","rgba(250,250,240,.3)"]),x.fillRect(I(n(on+.1,Nn-.4)),H(n(.6,1.3)),I(n(.15,.4)),n(.15,.5)*B);x.strokeStyle="rgba(255,255,255,.25)",x.lineWidth=4,wt(x,I(on+.3),H(.7),I(on+.9),H(2.5),.2),x.strokeStyle=ze[0],x.lineWidth=Math.max(3,.08*U);let gs=Math.max(1,Math.round((Nn-on)/1.4));for(let Zn=1;Zn<gs;Zn++){let Ie=on+(Nn-on)*Zn/gs;wt(x,I(Ie),H(.5),I(Ie),H(2.7),.1)}wt(x,I(on),H(2.15),I(Nn),H(2.15),.1),x.strokeStyle="rgba(45,42,53,.85)",x.lineWidth=1.5,se(x,I(Re),H(3.55),I(Vt-Re),3.1*B,.4),se(x,I(on),H(2.7),I(Nn-on),2.2*B,.3),A.fillStyle="#ffc878",A.fillRect(I(on),H(2.7),I(Nn-on),2.2*B),A.fillStyle="#ffe6b0",A.fillRect(I(Re),H(3.5),I(Vt-Re),.7*B)})}else{let Ot=Math.floor(e()*Lt);for(let Ht=0;Ht<Lt;Ht++){let dt=(Ht+.5)*jt;if(Ht===Ot){ae&&(x.fillStyle=Q,x.fillRect(I(dt-.78),H(2.95),I(1.56),2.5*B)),x.fillStyle=f.door,x.fillRect(I(dt-.55),H(2.35),I(1.1),1.9*B);let Bt=new te(f.door);x.fillStyle="#"+Bt.clone().offsetHSL(0,0,-.08).getHexString(),x.fillRect(I(dt-.45),H(2.2),I(.38),.7*B),x.fillRect(I(dt+.07),H(2.2),I(.38),.7*B),x.fillRect(I(dt-.45),H(1.3),I(.38),.7*B),x.fillRect(I(dt+.07),H(1.3),I(.38),.7*B),x.fillStyle="#4f667b",x.fillRect(I(dt-.55),H(2.85),I(1.1),.42*B),x.strokeStyle="#f3f1ec",x.lineWidth=1.5;for(let Re=1;Re<4;Re++)wt(x,I(dt-.55+1.1*Re/4),H(2.85),I(dt-.55+1.1*Re/4),H(2.43),.1);x.strokeStyle="rgba(45,42,53,.85)",se(x,I(dt-.55),H(2.85),I(1.1),2.4*B,.4),x.fillStyle="#c9a54a",x.fillRect(I(dt+.32),H(1.2),3,3),bt()&&(A.fillStyle="#ffd38a",A.fillRect(I(dt-.55),H(2.85),I(1.1),.42*B))}else It(dt,1,.95,1.45,{})}}return{c:C,e:S}}function nt(u,p,f,v=.35){let E=-u/2-v,b=u/2+v,C=p/2+v,x=-p/2-v,S=-f*v/(p/2),A=f,U=Math.hypot(p/2+v,f-S),B=[E,S,C,b,S,C,b,A,0,E,S,C,b,A,0,E,A,0,b,S,x,E,S,x,E,A,0,b,S,x,E,A,0,b,A,0],I=ut=>(ut-E)/3,H=U/3,$=[I(E),0,I(b),0,I(b),H,I(E),0,I(b),H,I(E),H,I(b),0,I(E),0,I(E),H,I(b),0,I(E),H,I(b),H],Q=new Pe;return Q.setAttribute("position",new ce(B,3)),Q.setAttribute("uv",new ce($,2)),Q.computeVertexNormals(),Q}function st(u,p,f){let v=[-u/2,0,-p/2,-u/2,0,p/2,-u/2,f,0,u/2,0,p/2,u/2,0,-p/2,u/2,f,0],E=new Pe;return E.setAttribute("position",new ce(v,3)),E.setAttribute("uv",new ce(new Array(12).fill(0),2)),E.computeVertexNormals(),E}function it(u,p,f,v=.35){let E=-u/2-v,b=u/2+v,C=-p/2-v,x=p/2+v,S=Math.min(u,p)/2,A=E+S,U=b-S,B=-f*v/S,I=[E,B,x],H=[b,B,x],$=[b,B,C],Q=[E,B,C],ut=[A,f,0],mt=[Math.max(U,A),f,0];if(p>u){let ot=C+S,Lt=x-S;ut=[0,f,Math.max(Lt,ot)],mt=[0,f,ot];let jt=[I,H,ut,H,$,mt,H,mt,ut,$,Q,mt,Q,I,ut,Q,ut,mt],bt=new Pe;return bt.setAttribute("position",new ce(jt.flat(),3)),bt.setAttribute("uv",new ce(jt.flatMap(ae=>[ae[0]/3,(ae[2]+ae[1])/3]),2)),bt.computeVertexNormals(),bt}let Pt=[I,H,mt,I,mt,ut,H,$,mt,$,Q,ut,$,ut,mt,Q,I,ut],Rt=new Pe;return Rt.setAttribute("position",new ce(Pt.flat(),3)),Rt.setAttribute("uv",new ce(Pt.flatMap(ot=>[ot[0]/3,(ot[2]+ot[1])/3]),2)),Rt.computeVertexNormals(),Rt}let Ft=new sn(1,1,1);function ie(u,p,f,v=6){let E=new sn(u,p,f),b=E.attributes.uv,C=[[f,p],[f,p],[u,f],[u,f],[u,p],[u,p]];for(let x=0;x<6;x++)for(let S=0;S<4;S++){let A=x*4+S;b.setXY(A,b.getX(A)*C[x][0]/v,b.getY(A)*C[x][1]/v)}return E}function he(u,p,f,v,E=6){let b=new Ae(u,p,f,v),C=b.attributes.uv,x=2*Math.PI*Math.max(u,p);for(let S=0;S<C.count;S++)C.setXY(S,C.getX(S)*x/E,C.getY(S)*f/E);return b}{let b=Math.round(348.57142857142856),C=Math.round(980/3.5),x=new Dn(1220,980,b,C).rotateX(-Math.PI/2);x.translate(-340/2,0,460/2);let S=x.attributes.position,A=new Float32Array(S.count*3),U=[new te("#8db46a"),new te("#79a35a"),new te("#a4c27c"),new te("#6d9a55")],B=new te("#d6ccb8"),I=new te("#a59a8a"),H=new te("#e2cfa4"),$=new te("#8f8570"),Q=new te;for(let mt=0;mt<S.count;mt++){let Pt=S.getX(mt),Rt=S.getZ(mt),ot=kt(Pt,Rt);S.setY(mt,ot.h);let Lt=c(Pt*.03,Rt*.03);ot.h<-2?Q.copy($):!ot.walled&&ot.h<1.4?Q.copy(H).lerp(I,Math.hypot(Pt-xt.x,Rt-xt.z)<70?.8:Lt*.5):ot.walled&&ot.sd<16&&Pt<140?Q.copy(B).offsetHSL(0,0,(Lt-.5)*.05):(Q.copy(U[Math.floor(c(Pt*.02+9,Rt*.02)*3.99)]).lerp(U[2],Lt*.4),Math.hypot(Pt-xt.x,Rt-xt.z)<55&&ot.sd<25&&Q.lerp(I,.3)),A[mt*3]=Q.r,A[mt*3+1]=Q.g,A[mt*3+2]=Q.b}x.setAttribute("color",new ln(A,3)),x.computeVertexNormals();let ut=new ee(x,Y(16777215,{vertexColors:!0}));ut.receiveShadow=!0,Xt.add(ut)}function ue(u,p=!1){let f=[],v=u.length;for(let E=0;E<v;E++){let b=u[E],C=u[E>0?E-1:p?v-1:E],x=u[E<v-1?E+1:p?0:E],S=E>0||p?[b[0]-C[0],b[1]-C[1]]:[x[0]-b[0],x[1]-b[1]],A=E<v-1||p?[x[0]-b[0],x[1]-b[1]]:S,U=Math.hypot(...S)||1,B=Math.hypot(...A)||1,I=[-S[1]/U,S[0]/U],H=[-A[1]/B,A[0]/B],$=[I[0]+H[0],I[1]+H[1]],Q=Math.hypot(...$)||1;$=[$[0]/Q,$[1]/Q];let ut=1/Math.max(.45,$[0]*I[0]+$[1]*I[1]);f.push([$[0]*ut,$[1]*ut])}return f}function _e(u,p){let f=[];for(let v=0;v<u.length-1;v++){let E=u[v],b=u[v+1],C=Math.hypot(b[0]-E[0],b[1]-E[1]),x=Math.max(1,Math.ceil(C/p));for(let S=0;S<x;S++)f.push([o(E[0],b[0],S/x),o(E[1],b[1],S/x)])}return f.push(u[u.length-1]),f}function ye(u,p,f,v,E,{uScale:b=4,vSpan:C=1,vertical:x=!1,yTop:S=0}={}){let A=ue(u),U=[],B=[],I=[],H=0;for(let ut=0;ut<u.length;ut++){ut>0&&(H+=Math.hypot(u[ut][0]-u[ut-1][0],u[ut][1]-u[ut-1][1]));let mt=u[ut],Pt=A[ut];if(x){let Rt=mt[0]+Pt[0]*p,ot=mt[1]+Pt[1]*p;U.push(Rt,v(mt),ot,Rt,S,ot)}else{let Rt=[mt[0]+Pt[0]*p,mt[1]+Pt[1]*p],ot=[mt[0]+Pt[0]*f,mt[1]+Pt[1]*f];U.push(Rt[0],v(Rt),Rt[1],ot[0],v(ot),ot[1])}B.push(H/b,0,H/b,C)}for(let ut=0;ut<u.length-1;ut++){let mt=ut*2,Pt=mt+1,Rt=mt+2,ot=mt+3;I.push(mt,Pt,Rt,Pt,ot,Rt)}let $=new Pe;$.setAttribute("position",new ce(U,3)),$.setAttribute("uv",new ce(B,2)),$.setIndex(I),$.computeVertexNormals();let Q=new ee($,E);return Q.receiveShadow=!0,Xt.add(Q),Q}let Se=Ut(Ne("#c9bb9c"),!0),cn=Y(16777215,{map:Se,side:nn}),An=Y(16777215,{map:wn,side:nn}),dn=Y(16777215,{map:fn,side:nn}),ai=Y(16777215,{map:Ye,side:nn}),Qe=Y("#e6dccb",{side:nn});{let u=_e(P.slice(X,et+1),3);ye(u,0,0,()=>-3,cn,{vertical:!0,yTop:3.3,uScale:5,vSpan:2.1}),ye(u,.25,-1.2,()=>3.37,Qe),ye(u,-1.2,-5.5,()=>3.35,An,{uScale:8,vSpan:.55}),D(u.map(p=>p),3.35),D(u,.04)}let Ee=u=>{let p=kt(u[0],u[1]);return(p.sd<4?Math.max(p.h,3.3):p.h)+.09};for(let[u,p,f]of F){let v=_e(f,3);ye(v,-p/2,p/2,Ee,u==="road"?dn:An,{uScale:u==="road"?12:6,vSpan:u==="road"?1:p/6})}for(let[u,p,f]of W){let v=p.map(A=>new Nt(A[0],A[1])),E=Si.triangulateShape(v,[]),b=[],C=[];for(let A of E)for(let U of A){let B=p[U];b.push(B[0],(f??Ee(B))+(u==="asph"?.03:0),B[1]),C.push(B[0]/(u==="asph"?5:6),B[1]/(u==="asph"?2.6:6))}let x=new Pe;x.setAttribute("position",new ce(b,3)),x.setAttribute("uv",new ce(C,2)),x.computeVertexNormals();let S=new ee(x,u==="asph"?ai:An);S.receiveShadow=!0,Xt.add(S),D([...p,p[0]],A=>(f??Ee(A))+.05)}let _i=[],Ge=lt.split(";").map(u=>{let[p,f="",v=""]=u.split("|"),[E,b,C,x,S]=p.split(",").map(Number),A=["ho","de","re","ci","ch","in","si","ap","ga","ro","se","sc","ho"];return{x:E,z:b,w:C,d:x,a:S*Math.PI/180,ty:A.includes(f)?f:"",name:A.includes(f)?v:f,shops:[]}}),xi=(u,p)=>Mt(j,u,p);for(let[u,p,f,v]of tt){let E=null,b=1e9;for(let C of Ge){let x=Math.cos(C.a),S=Math.sin(C.a),A=f-C.x,U=v-C.z,B=A*x+U*S,I=-A*S+U*x,H=Math.max(0,Math.abs(B)-C.w/2),$=Math.max(0,Math.abs(I)-C.d/2),Q=Math.hypot(H,$);Q<b&&(b=Q,E=C)}E&&b<12&&E.shops.push({name:u,kind:p,x:f,z:v})}let Us=new Set,wi=(u,p)=>Math.floor(u/3)+","+Math.floor(p/3),Xi=new Map;function Sn(u,p,f){let v=Math.round(u/2)*2+"|"+Math.round(p)+"|"+f+"|"+(Xi.size<40?Math.floor(e()*2):0);if(!Xi.has(v)){let E=Xn.includes(f),b={wall:f,style:E?"pierre":"enduit",shutter:e()<.8?s(Ar):null,door:s(co),quoin:e()<.35,small:!0,ppm:18,cordon:e()<.3,surround:E||e()<.4},C=J(Math.max(4,Math.round(u/2)*2),Math.round(p),b),x=Ut(C.c),S=Ut(C.e);for(let U of[x,S])U.repeat.set(1,(p+6)/p),U.offset.set(0,-6/p);let A=Y(16777215,{map:x,emissiveMap:S,emissive:16777215,emissiveIntensity:0});_i.push(A),Xi.set(v,A)}return Xi.get(v)}let li=[],fs=[];function qn(u){if(u.name==="La Fraiseraie"||u.ty==="ch"||u.ty==="si"||u.ty==="ro"||xi(u.x,u.z)||u.name==="Ch\xE2teau de Pornic")return;let p=u.x,f=u.z,v=Math.cos(u.a),E=Math.sin(u.a),b=-E,C=v,x=Dt(p+v*4,f+E*4)-Dt(p-v*4,f-E*4),S=Dt(p+b*4,f+C*4)-Dt(p-b*4,f-C*4),A,U,B,I,H,$;if(Math.abs(S)>=Math.abs(x)){let dt=S>0?-1:1;A=b*dt,U=C*dt,B=u.w,I=u.d}else{let dt=x>0?-1:1;A=v*dt,U=E*dt,B=u.d,I=u.w}let Q=Math.atan2(A,U);H=Math.cos(Q),$=-Math.sin(Q);let ut=Dt(p,f),mt=u.w*u.d,Pt=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([dt,Bt])=>Jt(p+v*u.w/2*dt+b*u.d/2*Bt,f+E*u.w/2*dt+C*u.d/2*Bt)),Rt=Math.min(...Pt);for(let dt=p-Math.max(u.w,u.d)/2;dt<p+Math.max(u.w,u.d)/2;dt+=3)for(let Bt=f-Math.max(u.w,u.d)/2;Bt<f+Math.max(u.w,u.d)/2;Bt+=3)Us.add(wi(dt,Bt));let ot=u.shops.length>0||ut<34&&p>-400&&p<145&&f>-75&&f<135&&mt>25,Lt=u.ty==="in",jt=u.ty==="ga"||u.name==="Pornic",bt=mt>520||u.ty==="ap"||u.ty==="sc";if(Lt){let dt=mt>800?17:10,Bt=h(p,Rt,f,-u.a);Z(ie(u.w,dt+6,u.d,5),Y(16777215,{map:Pr}),g(Bt,h(0,(dt+6)/2-6,0))),Z(it(u.w,u.d,2.2,.2),Y("#7d858c"),g(Bt,h(0,dt,0)),{thresh:25});return}if(jt){let Bt=h(p,Rt,f,-u.a);Z(ie(u.w,5.5+6,u.d,4),Y(16777215,{map:rd}),g(Bt,h(0,(5.5+6)/2-6,0))),Z(it(u.w,u.d,3,.5),Un,g(Bt,h(0,5.5,0)),{thresh:25});return}if(ot){let dt=B>12.5?Math.max(2,Math.round(B/7.2)):1,Bt=B/dt,Re=u.shops.map(Vt=>({...Vt,at:(Vt.x-p)*H+(Vt.z-f)*$+B/2}));for(let Vt=0;Vt<dt;Vt++){let ze=-B/2+Bt*(Vt+.5),Yn=p+H*ze,Ue=f+$*ze,We=Re.filter(De=>De.at>=Bt*Vt-.01&&De.at<Bt*(Vt+1)+.01||dt===1);dt>1&&Vt===dt-1&&Re.filter(De=>De.at>=B).forEach(De=>We.push(De)),dt>1&&Vt===0&&Re.filter(De=>De.at<0).forEach(De=>We.push(De));let Cn=[...new Map(We.map(De=>[De.name,De])).values()].slice(0,2),on=Cn.some(De=>De.name==="Caf\xE9 du Port"),un=3.6+(on?1:bt||e()<.55?3:e()<.6?2:4)*2.9+.4;Bt<4.5&&(un=Math.min(un,9.8));let gs=Cn.some(De=>De.kind==="hotel");gs&&(un=Math.max(un,13));let Zn=!on&&e()<.14,Ie={wall:on?"#eeeae1":s(Zn?Xn:Mn),style:Zn?"pierre":"enduit",shutter:e()<.8?s(Ar):null,door:s(co),balcony:e()<.3,quoin:e()<.4,small:e()<.5,shops:Cn,cordon:e()<.45,dentils:e()<.4,surround:Zn||e()<.55,bigSign:gs?Cn.find(De=>De.kind==="hotel").name:on?"Caf\xE9 du Port":null},pn=J(Bt,un,Ie),Ve=6,Pn=Ut(pn.c),Fn=Ut(pn.e);for(let De of[Pn,Fn])De.repeat.set(1,(un+Ve)/un),De.offset.set(0,-Ve/un);let jn=Y(16777215,{map:Pn,emissiveMap:Fn,emissive:16777215,emissiveIntensity:0});_i.push(jn);let _n=Y(Ie.wall),xe=h(Yn,Rt,Ue,Q),On=new ee(new sn(Bt,un+Ve,I),[_n,_n,_n,_n,jn,dt===1&&I<14?jn:_n]);if(On.matrixAutoUpdate=!1,On.matrix.copy(g(xe,h(0,(un+Ve)/2-Ve,0))),On.castShadow=On.receiveShadow=!0,Xt.add(On),Kt(On.geometry,On.matrix,30),on)Z(Ft,Y("#3a3d42"),g(xe,h(0,un+.2,0,0,Bt+.4,.4,I+.4)));else{let De=r(I*.3,2.4,4.6);if(Z(nt(Bt,I,De),e()<.1?N:Un,g(xe,h(0,un,0)),{thresh:25}),Z(st(Bt,I,De),_n,g(xe,h(0,un,0)),{ink:!1}),e()<.8&&Z(Ft,Y(s(["#e9e2d4","#c9b79a","#b8826a"])),g(xe,h((e()<.5?-1:1)*(Bt/2-.45),un+De+.3,-I*.05,0,.8,2,.9))),e()<.55&&Bt>4.5){let Fe=g(xe,h(0,un+De*.55-.4,I/2*.45));Z(Ft,Y("#f3efe6"),g(Fe,h(0,.7,0,0,1.5,1.4,1.6))),Z(new Dn(1.5,1.4),Rr,g(Fe,h(0,.7,.81)),{ink:!1}),Z(nt(1.6,1.5,.75,.12),Un,g(Fe,h(0,1.4,0,Math.PI/2)),{thresh:25})}}Cn.forEach((De,Fe)=>{let je=Ti[De.kind]||Ti.boutique,Ki=Bt/Cn.length,Gs=-Bt/2+Ki*(Fe+.5);je[2]&&Z(new Dn(Ki-.5,1.6),ho(je[2],je[3]),g(xe,h(Gs,2.42,I/2+.68,0,1,1,1,-1)),{thresh:20}),je[4]&&li.push({G:xe,ox:Gs,w:Ki,dp:I,kind:De.kind}),fs.push({x:Yn+H*Gs+A*(I/2+1),z:Ue+$*Gs+U*(I/2+1),name:De.name})})}return}let It=3.6+(bt?3:mt<70?1:e()<.6?2:1)*2.9+.4,qt=e()<.15?s(Xn):s(Mn),fe=e()<.25?N:Un,Ot=Sn(B,It,qt),Ht=h(p,Rt,f,Q);if(Z(new sn(B,It+6,I),Ot,g(Ht,h(0,(It+6)/2-6,0))),bt||I>15)Z(it(B,I,r(Math.min(B,I)*.28,2,5)),fe,g(Ht,h(0,It,0)),{thresh:25});else{let dt=r(I*.32,2.2,4.4);Z(nt(B,I,dt),fe,g(Ht,h(0,It,0)),{thresh:25}),Z(st(B,I,dt),Y(qt),g(Ht,h(0,It,0)),{ink:!1}),e()<.7&&Z(Ft,Y("#e9e2d4"),g(Ht,h((e()<.5?-1:1)*(B/2-.45),It+dt+.3,0,0,.8,2,.9)))}}function Cr(){let[u,p]=vt(128,128);p.fillStyle="#e4ddd0",p.fillRect(0,0,128,128),p.strokeStyle="rgba(45,42,53,.25)",p.lineWidth=1;for(let f=0;f<128;f+=8)wt(p,f,0,f,128,.3);p.fillStyle="#55677a";for(let f=18;f<128;f+=40)for(let v=12;v<128;v+=32)p.fillRect(v,f,12,16);p.strokeStyle="rgba(45,42,53,.8)";for(let f=18;f<128;f+=40)for(let v=12;v<128;v+=32)se(p,v,f,12,16,.4);return u}function il(){let[u,p]=vt(128,128);p.fillStyle="#efe4cf",p.fillRect(0,0,128,128),p.fillStyle="#b9826a",p.fillRect(0,0,128,10),p.fillRect(0,118,128,10);for(let f=10;f<128;f+=30)p.fillStyle="#fbfaf5",p.fillRect(f-2,46,22,52),p.fillStyle="#4f667b",p.fillRect(f,48,18,48),p.strokeStyle="rgba(45,42,53,.8)",p.lineWidth=1.5,se(p,f-2,46,22,52,.4);return u}let Pr=Ut(Cr(),!0),rd=Ut(il(),!0);for(let u of Ge)qn(u);{let u=Y("#f3efe6"),p=["#3c6e5a","#2f5d7c","#c8643b","#3a3640","#e9e4d8"],f=Y("#5b4a3a");for(let v of li){let E=Y(s(p)),b=v.kind==="resto"||v.kind==="cafe"||v.kind==="bar",C=Y(s(["#f6efe2","#2f5d7c","#c8643b","#efe6d6"]));for(let x=0;x<2;x++)for(let S=-v.w/2+1.2;S<=v.w/2-1.2;S+=2.4){let A=new k(v.ox+S,0,v.dp/2+2.3+x*2.4).applyMatrix4(v.G);if(Dt(A.x,A.z)<2.5)continue;let B=Jt(A.x,A.z);Z(new Ae(.45,.45,.07,12),u,h(A.x,B+.78,A.z),{thresh:40}),Z(new Ae(.05,.05,.75,5),f,h(A.x,B+.4,A.z),{ink:!1});for(let I of[0,Math.PI])Z(Ft,E,h(A.x+Math.cos(I)*.75,B+.45,A.z+Math.sin(I)*.75,I,.42,.07,.42)),Z(Ft,E,h(A.x+Math.cos(I)*.95,B+.72,A.z+Math.sin(I)*0,I,.06,.55,.42));b&&(x+Math.round(S))%2===0&&(Z(new Ae(.04,.04,2.4,5),f,h(A.x,B+1.2,A.z),{ink:!1}),Z(new Qn(1.6,.7,8,1,!0),C,h(A.x,B+2.5,A.z),{thresh:20}))}}}function od(u,p){let f=Jt(u,p),v=h(u,f,p,n(0,6));for(let b=0;b<6;b++)Z(new Ae(.22-.02*b,.25-.02*b,1.4,6),Y("#8a6e52"),g(v,h(b*.12,.7+b*1.35,0,0,1,1,1,0,-.06)),{ink:!1});let E=new Dn(3.6,.7).translate(1.8,0,0);for(let b=0;b<8;b++)Z(E,Y("#5f9a4e",{side:nn}),g(v,h(.7,8.4,0,b*Math.PI/4,1,1,1,0,-.45)),{thresh:20})}function uo(u,p,f={}){let E=Math.round(u*14),b=Math.round(p*14),[C,x]=vt(E,b);x.drawImage(le,0,0,256,256,0,0,Math.max(E,256),Math.max(E,256)*(256/256));for(let $=256;$<b;$+=256)x.drawImage(le,0,$,Math.max(E,256),256);for(let $=256;$<E;$+=256)for(let Q=0;Q<b;Q+=256)x.drawImage(le,$,Q,256,256);x.globalCompositeOperation="multiply",x.fillStyle=x.createPattern(Me[1],"repeat"),x.fillRect(0,0,E,b),x.globalCompositeOperation="source-over";let S=$=>$*14,A=$=>b-$*14,U="#d2c6b0";for(let $=1;$*4.2<p-1;$++)x.fillStyle=U,x.fillRect(0,A($*4.2+.25),E,.25*14),x.fillStyle="rgba(0,0,0,.2)",x.fillRect(0,A($*4.2),E,.08*14);let B=f.nWin??Math.max(1,Math.floor(u/4)),I=u/B;for(let $=0;$*4.2<p-2.5;$++)for(let Q=0;Q<B;Q++){if(f.skip&&f.skip(Q,$))continue;let ut=(Q+.5)*I,mt=$*4.2+1.3,Pt=1.3,Rt=$===0?1.9:2.2;x.fillStyle=U,x.fillRect(S(ut-Pt/2-.22),A(mt+Rt+.3),S(Pt+.44),(Rt+.55)*14);let ot=x.createLinearGradient(0,A(mt+Rt),0,A(mt));ot.addColorStop(0,"#6f8597"),ot.addColorStop(1,"#2e3843"),x.fillStyle=ot,x.fillRect(S(ut-Pt/2),A(mt+Rt),S(Pt),Rt*14),x.fillStyle=U,x.fillRect(S(ut-.07),A(mt+Rt),S(.14),Rt*14),x.fillRect(S(ut-Pt/2),A(mt+Rt*.68),S(Pt),.12*14),x.strokeStyle="rgba(45,42,53,.7)",x.lineWidth=1.3,se(x,S(ut-Pt/2-.22),A(mt+Rt+.3),S(Pt+.44),(Rt+.55)*14,.3)}if(f.machi){let $=p-1.8;x.fillStyle=U,x.fillRect(0,A(p),E,1*14),x.fillStyle="rgba(30,25,22,.75)";for(let Q=0;Q<E;Q+=S(.7))x.fillRect(Q+S(.12),A($+.8),S(.42),.55*14);x.fillStyle=U;for(let Q=0;Q<E;Q+=S(.7))x.fillRect(Q,A($+.8),S(.12),.9*14);x.strokeStyle="rgba(45,42,53,.7)",x.lineWidth=1.2,wt(x,0,A($),E,A($),.3),wt(x,0,A(p-1),E,A(p-1),.3)}return Ut(C)}{let u=Y(16777215,{map:Ut(le,!0)}),p=Y("#cbbfa9"),f=Y("#9a4f3a"),v=[...j,j[0]];for(let bt=0;bt<v.length-1;bt++){let[ae,It]=v[bt],[qt,fe]=v[bt+1],Ot=Math.hypot(qt-ae,fe-It);if(Ot<.5)continue;let Ht=Math.atan2(qt-ae,fe-It),dt=(ae+qt)/2,Bt=(It+fe)/2,Re=Jt(dt,Bt);Z(ie(1.6,9,Ot+.8),u,h(dt,Re-.5,Bt,Ht));for(let Vt=-Ot/2+.6;Vt<Ot/2;Vt+=1.6)Z(Ft,u,g(h(dt,Re+4.4,Bt,Ht),h(0,0,Vt,0,1.7,1,.8)),{thresh:30})}for(let[bt,ae]of[[-414,45],[-401,61],[-457,65]]){let It=Jt(bt,ae);Z(he(3,3.2,13,16),u,h(bt,It+1.5,ae),{thresh:40}),Z(new Ae(3.4,3.1,1.1,16),p,h(bt,It+8.4,ae),{thresh:40});for(let qt=0;qt<10;qt++){let fe=qt/10*Math.PI*2;Z(Ft,u,h(bt+Math.cos(fe)*3.1,It+9.4,ae+Math.sin(fe)*3.1,-fe,1,1.1,.7),{thresh:30})}}let E=Ge.find(bt=>bt.name==="Ch\xE2teau de Pornic")||{x:-423,z:117},b=-300-E.x,C=40-E.z,x=Math.hypot(b,C),S=b/x,A=C/x,U=Math.atan2(S,A),B=Jt(E.x,E.z)-.5,I=h(E.x,B,E.z,U),H=11,$=13,Q=17;Z(new sn(H,Q,$),Y(16777215,{map:uo(H,Q,{nWin:2})}),g(I,h(.5,Q/2,0))),Z(it(H,$,10,.5),Un,g(I,h(.5,Q,0)),{thresh:25});for(let bt of[-2.3,3.3]){let ae=g(I,h(bt,Q+2.6,$/2-1.6));Z(Ft,p,g(ae,h(0,0,0,0,1.8,3.2,1.6))),Z(new Dn(1.1,1.9),Rr,g(ae,h(0,-.2,.81)),{ink:!1}),Z(nt(1.6,2,1.4,.15),Un,g(ae,h(0,1.6,0,Math.PI/2)),{thresh:25})}let ut=5.4,mt=21,Pt=uo(2*Math.PI*ut,mt,{nWin:7,machi:!0,skip:(bt,ae)=>bt%2===1||ae===0&&bt!==3}),Rt=new Ae(ut,ut*1.04,mt,28);Z(Rt,Y(16777215,{map:Pt}),g(I,h(-H/2-ut+2.2,mt/2,1.5,Math.PI)),{thresh:40}),Z(new Ae(ut+.55,ut+.1,1.2,28),p,g(I,h(-H/2-ut+2.2,mt-1.9,1.5)),{thresh:40}),Z(new Qn(ut+.75,12.5,28),Un,g(I,h(-H/2-ut+2.2,mt+6.2,1.5)),{thresh:40}),Z(new Ae(.08,.14,3.6,6),Y("#3a3640"),g(I,h(-H/2-ut+2.2,mt+14,1.5)),{ink:!1}),Z(he(1.55,1.6,25,8,4),u,g(I,h(-H/2+1.2,12.5,$/2+.4)),{thresh:20}),Z(new Ae(1.85,1.55,.6,8),p,g(I,h(-H/2+1.2,25.2,$/2+.4)),{thresh:20}),Z(new Qn(1.95,6.5,8),Un,g(I,h(-H/2+1.2,28.7,$/2+.4)),{thresh:20}),Z(new Ae(.06,.1,2.2,5),Y("#3a3640"),g(I,h(-H/2+1.2,33,$/2+.4)),{ink:!1});let ot=9,Lt=12,jt=15.5;Z(new sn(ot,jt,Lt),Y(16777215,{map:uo(ot,jt,{nWin:2})}),g(I,h(H/2+ot/2+.5,jt/2,-.5))),Z(it(ot,Lt,8.5,.45),Un,g(I,h(H/2+ot/2+.5,jt,-.5)),{thresh:25});{let bt=g(I,h(H/2+ot/2+.5,jt+2.2,Lt/2-2.1));Z(Ft,p,g(bt,h(0,0,0,0,1.8,3,1.6))),Z(new Dn(1.1,1.8),Rr,g(bt,h(0,-.2,.81)),{ink:!1}),Z(nt(1.6,2,1.3,.15),Un,g(bt,h(0,1.5,0,Math.PI/2)),{thresh:25})}Z(new sn(14,12,9),Y(16777215,{map:uo(14,12,{nWin:3})}),g(I,h(2,6,-10))),Z(nt(14,9,5,.4),Un,g(I,h(2,12,-10)),{thresh:25});for(let[bt,ae,It]of[[-1.5,Q+7,-3],[3.8,Q+6.5,2.5],[H/2+ot/2+2.8,jt+6.2,-2.5],[-3,16,-10]])Z(Ft,f,g(I,h(bt,ae,It,0,.95,5.5,1.1))),Z(Ft,p,g(I,h(bt,ae+2.8,It,0,1.2,.3,1.35)));for(let bt=0;bt<3;bt++){let ae=-352+bt*2.2,It=50+bt*.6,qt=Jt(ae,It);Z(new Ae(.06,.08,9,5),Y("#f3f1ec"),h(ae,qt+4.5,It),{ink:!1});let[fe,Ot]=vt(48,30);[["#2f4f9c","#f6f3ea","#c8463b"],["#1d4f8f","#f6c52c","#1d4f8f"],["#f6f3ea","#1d1d1d","#f6f3ea"]][bt].forEach((dt,Bt)=>{Ot.fillStyle=dt,Ot.fillRect(Bt*16,0,16,30)}),Z(new Dn(1.9,1.2),Y(16777215,{map:Ut(fe),side:nn}),h(ae+.95,qt+8.2,It,.6),{thresh:10})}for(let bt of Ge.filter(ae=>xi(ae.x,ae.z)&&ae.name!=="Ch\xE2teau de Pornic"&&Math.hypot(ae.x-E.x,ae.z-E.z)>14)){let ae=Jt(bt.x,bt.z)-1,It=h(bt.x,ae,bt.z,-bt.a);Z(ie(bt.w,8,bt.d,6),u,g(It,h(0,4,0))),Z(it(bt.w,bt.d,4,.3),Un,g(It,h(0,8,0)),{thresh:25})}}let ch=[];{let bt=function(Ie,pn,Ve){let Fn=Math.round(Ie*28),jn=Math.round(pn*28),[_n,xe]=vt(Fn,jn),[On,De]=vt(Math.ceil(Fn/4),Math.ceil(jn/4));De.fillStyle="#000",De.fillRect(0,0,On.width,On.height),De.scale(On.width/Fn,On.height/jn);let Fe=ke=>ke*28,je=ke=>jn-ke*28;xe.fillStyle=Lt,xe.fillRect(0,0,Fn,jn),xe.globalCompositeOperation="multiply",xe.fillStyle=xe.createPattern(Me[2],"repeat"),xe.fillRect(0,0,Fn,jn),xe.globalCompositeOperation="source-over";let Ki=(ke,tn,He,$e)=>{xe.fillStyle=jt,xe.fillRect(Fe(ke),je(tn+$e),Fe(He),$e*28),xe.strokeStyle="rgba(240,230,210,.8)",xe.lineWidth=1;for(let Ri=tn;Ri<tn+$e;Ri+=.08)wt(xe,Fe(ke),je(Ri),Fe(ke+He),je(Ri),.05)};Ki(0,0,Ie,.6);for(let ke=.6,tn=0;ke<pn-.2;ke+=.32,tn++){let He=tn%2?.35:.6;Ki(0,ke,He,.24),Ki(Ie-He,ke,He,.24),xe.fillStyle="#efe6d4",xe.fillRect(0,je(ke+.32),Fe(He),.08*28),xe.fillRect(Fn-Fe(He),je(ke+.32),Fe(He),.08*28)}Ki(0,pn-.35,Ie,.35);let Gs=Ve?[[Ie*.2,1.3,2.8],[Ie*.5,0,3.1],[Ie*.8,1.3,2.8]]:(ke=>Array.from({length:ke},(tn,He)=>[Ie*(He+.5)/ke,.9,2.1]))(Math.max(1,Math.floor(Ie/3)));for(let[ke,tn,He]of Gs){let $e=Ve?1.7:1.5,Ri=tn===0;xe.fillStyle="#f3ede0",xe.fillRect(Fe(ke-$e/2-.15),je(tn+He+.15),Fe($e+.3),(He+.15)*28);let vl=xe.createLinearGradient(0,je(tn+He),0,je(tn));vl.addColorStop(0,"#8aa0b2"),vl.addColorStop(1,"#3a4652"),xe.fillStyle=vl,xe.fillRect(Fe(ke-$e/2),je(tn+He),Fe($e),He*28);for(let hi=0;hi<10;hi++)xe.fillStyle=s(["rgba(230,60,70,.45)","rgba(255,240,220,.35)","rgba(250,200,200,.4)"]),xe.fillRect(Fe(n(ke-$e/2,ke+$e/2-.3)),je(n(tn+.2,tn+1.2)),Fe(.25),.25*28);xe.strokeStyle=ot,xe.lineWidth=Math.max(3,.09*28),xe.strokeRect(Fe(ke-$e/2),je(tn+He),Fe($e),He*28),xe.lineWidth=Math.max(2,.05*28);let Ml=4,Yh=Ri?6:5;for(let hi=1;hi<Ml;hi++)wt(xe,Fe(ke-$e/2+$e*hi/Ml),je(tn+He),Fe(ke-$e/2+$e*hi/Ml),je(tn+(Ri?He*.62:0)),.05);for(let hi=1;hi<Yh;hi++){let Sl=tn+He*hi/Yh;Ri&&Sl<tn+He*.6||wt(xe,Fe(ke-$e/2),je(Sl),Fe(ke+$e/2),je(Sl),.05)}Ri&&(xe.fillStyle=ot,xe.fillRect(Fe(ke-$e/2),je(tn+He*.6),Fe($e),He*.6*28),xe.strokeStyle="#8f1528",xe.strokeRect(Fe(ke-$e/2+.15),je(tn+He*.55),Fe($e/2-.2),He*.45*28),xe.strokeRect(Fe(ke+.05),je(tn+He*.55),Fe($e/2-.2),He*.45*28)),xe.strokeStyle="rgba(45,42,53,.8)",xe.lineWidth=1.3,se(xe,Fe(ke-$e/2-.15),je(tn+He+.15),Fe($e+.3),(He+.15)*28,.3),De.fillStyle="#ffd4a0",De.fillRect(Fe(ke-$e/2),je(tn+He),Fe($e),He*28)}return{map:Ut(_n),em:Ut(On)}},u=Ge.find(Ie=>Ie.name==="La Fraiseraie")||{x:-374,z:55,w:11,d:26,a:53*Math.PI/180},p=u.x,f=u.z,v=Math.cos(u.a),E=Math.sin(u.a),b=-E,C=v,x=u.w>=u.d,S=x?v:b,A=x?E:C,U=Dt(p+S*9,f+A*9)<Dt(p-S*9,f-A*9)?1:-1,B=S*U,I=A*U,H=Math.min(u.w,u.d),$=Math.min(Math.max(u.w,u.d),20);H=Math.min(H,11);let Q=Math.atan2(B,I),ut=Jt(p,f),mt=h(p,ut,f,Q),Pt=4.6,Rt=4.4,ot="#c8213a",Lt="#f6efdf",jt="#b4553f",ae=bt(H,Pt,!0),It=bt($,Pt,!1),qt=Y(16777215,{map:ae.map,emissiveMap:ae.em,emissive:16777215,emissiveIntensity:0}),fe=Y(16777215,{map:It.map,emissiveMap:It.em,emissive:16777215,emissiveIntensity:0});_i.push(qt,fe);let Ot=new ee(new sn(H,Pt+3,$),[fe,fe,Y(Lt),Y(Lt),qt,fe]);Ot.matrixAutoUpdate=!1,Ot.matrix.copy(g(mt,h(0,(Pt+3)/2-3,0))),Ot.castShadow=Ot.receiveShadow=!0,Xt.add(Ot),Kt(Ot.geometry,Ot.matrix,30);{let Ie=Math.cos(Q),pn=-Math.sin(Q),Ve=-300-p,Pn=40-f,Fn=Ie*Ve+pn*Pn>0?1:-1,[jn,_n]=vt(1024,160);_n.fillStyle=Lt,_n.fillRect(0,0,1024,160),_n.strokeStyle=ot,_n.lineWidth=8,_n.strokeRect(6,6,1012,148),_n.fillStyle=ot,_n.textAlign="center",_n.textBaseline="middle",_n.font=`700 112px ${w}, 'Brush Script MT', cursive`,_n.fillText("La Fraiseraie",512,84);let xe=Ut(jn),On=Y(16777215,{map:xe,emissiveMap:xe,emissive:16777215,emissiveIntensity:0});_i.push(On),Z(new Dn(Math.min($*.7,12),1.25),On,g(mt,h(Fn*(H/2+.06),3.7,0,Fn*Math.PI/2)),{thresh:20})}Z(nt($+1.2,H,Rt,.9),N,g(mt,h(0,Pt,0,Math.PI/2)),{thresh:25});let[Ht,dt]=vt(640,260);dt.fillStyle=Lt,dt.fillRect(0,0,640,260),dt.globalCompositeOperation="multiply",dt.fillStyle=dt.createPattern(Me[0],"repeat"),dt.fillRect(0,0,640,260),dt.globalCompositeOperation="source-over",dt.fillStyle=ot,dt.textAlign="center",dt.textBaseline="middle",dt.font=`700 92px ${w}, 'Brush Script MT', cursive`,dt.fillText("La Fraiseraie",320,170),dt.fillStyle="#7a6a5a",dt.font="600 26px Georgia, serif",dt.fillText("L\u2019authentique du fruit",320,232);let Bt=new Pe;Bt.setAttribute("position",new ce([-H/2,0,0,H/2,0,0,0,Rt,0],3)),Bt.setAttribute("uv",new ce([0,0,1,0,.5,1],2)),Bt.computeVertexNormals();let Re=Y(16777215,{map:Ut(Ht),emissiveMap:Ut(Ht),emissive:0});Z(Bt,Re,g(mt,h(0,Pt,$/2+.02)),{thresh:20}),Z(Bt,Y(Lt),g(mt,h(0,Pt,-$/2-.02,Math.PI)),{ink:!1});let[Vt,ze]=vt(256,32);ze.fillStyle="#ffffff",ze.fillRect(0,0,256,14);for(let Ie=8;Ie<256;Ie+=16)ze.beginPath(),ze.arc(Ie,14,8,0,Math.PI),ze.fill(),ze.beginPath(),ze.arc(Ie,24,3,0,7),ze.fill();let Yn=Ut(Vt,!0),Ue=Y(16777215,{map:Yn,transparent:!0,alphaTest:.5,side:nn}),We=Math.hypot(H/2+.9,Rt+.9*Rt/(H/2)),Cn=Math.atan2(Rt,H/2);for(let Ie of[-1,1]){let pn=new Dn(We,.5);pn.translate(0,-.25,0);let Ve=pn.attributes.uv;for(let Pn=0;Pn<Ve.count;Pn++)Ve.setX(Pn,Ve.getX(Pn)*We*2);Yn.repeat.set(1,1),Z(pn,Ue,g(mt,h(Ie*H/4-.02*Ie,Pt+Rt/2+.05,$/2+.95,0,1,1,1,0,Ie*-Cn)),{ink:!1})}for(let Ie of[-1,1])Z(Ft,Y("#ffffff"),g(mt,h(Ie*(H/2-.3),Pt-.4,$/2+.5,0,.15,1.2,1,.6)),{thresh:30});let on=Y(ot),Nn=Y("#fbf6ee"),un=Y("#f3efe6"),gs=Y("#c8213a"),Zn=Y("#5b4a3a");for(let Ie=0;Ie<3;Ie++)for(let pn=-1;pn<=1;pn++){let Ve=new k(pn*3.2,0,$/2+3.2+Ie*3).applyMatrix4(mt);if(Dt(Ve.x,Ve.z)<2.5)continue;let Pn=Jt(Ve.x,Ve.z);Z(new Ae(.45,.45,.07,12),un,h(Ve.x,Pn+.78,Ve.z),{thresh:40}),Z(new Ae(.05,.05,.75,5),Zn,h(Ve.x,Pn+.4,Ve.z),{ink:!1});for(let Fn of[0,Math.PI])Z(Ft,gs,h(Ve.x+Math.cos(Fn+Q)*.75,Pn+.45,Ve.z-Math.sin(Fn+Q)*.75,Q+Fn,.42,.07,.42));Z(new Ae(.04,.04,2.4,5),Zn,h(Ve.x,Pn+1.2,Ve.z),{ink:!1}),Z(new Qn(1.5,.6,8,1,!0),(Ie+pn)%2?on:Nn,h(Ve.x,Pn+2.45,Ve.z),{thresh:20}),ch.push([Ve.x,Ve.z,Pn,Q])}for(let Ie of[-1,1]){let pn=new k(Ie*(H/2+1.8),0,$/2+1.5).applyMatrix4(mt);od(pn.x,pn.z)}}{let u=Ut(Ne("#d4c6aa",256,256,[40,22]),!0),p=Y(16777215,{map:u});for(let f of Ge.filter(v=>v.ty==="ch")){let v=Jt(f.x,f.z)-1,E=h(f.x,v,f.z,-f.a),b=f.w*f.d>400,C=Math.max(f.w,f.d),x=Math.min(f.w,f.d),S=f.w>=f.d,A=S?0:Math.PI/2,U=b?13:7;Z(ie(C*.82,U,x*.62),p,g(E,h(S?-C*.08:0,U/2,S?0:-C*.08,A))),Z(nt(C*.82,x*.62,b?7:4),Un,g(E,h(S?-C*.08:0,U,S?0:-C*.08,A)),{thresh:25});let B=S?C/2-x*.22:0,I=S?0:C/2-x*.22,H=b?8:3.6,$=b?30:12;Z(ie(H,$,H),p,g(E,h(B,$/2,I))),Z(new Qn(H*.74,b?24:7,8),Un,g(E,h(B,$+(b?12:3.5),I,Math.PI/8)),{thresh:20}),Z(new Ae(.08,.08,2.4,4),Y("#3a3640"),g(E,h(B,$+(b?25:7.8),I)),{ink:!1})}}for(let u of Ge.filter(p=>p.ty==="si")){let p=Jt(u.x,u.z);Z(he(4.2,4.2,24,18,5),Y(16777215,{map:Pr}),h(u.x,p+12,u.z),{thresh:40}),Z(new Qn(4.5,2.5,18),Y("#7d858c"),h(u.x,p+25.2,u.z),{thresh:40})}for(let u of Ge.filter(p=>p.ty==="ro")){let p=Jt(u.x,u.z),f=h(u.x,p,u.z,-u.a);Z(Ft,Y("#c8c2b6"),g(f,h(0,4.2,0,0,u.w,.3,u.d)));for(let v=-u.w/2+2;v<u.w/2;v+=5)Z(new Ae(.12,.12,4.2,6),Y("#3a5a4a"),g(f,h(v,2.1,0)),{ink:!1})}{let u=new As;u.moveTo(-5.5,-3.2),u.lineTo(5.5,-3.2),u.lineTo(5.5,3.38),u.lineTo(-5.5,3.38),u.lineTo(-5.5,-3.2);let p=new Er;p.moveTo(-3.4,-3.2),p.lineTo(-3.4,-.8),p.absarc(0,-.8,3.4,Math.PI,0,!0),p.lineTo(3.4,-3.2),p.lineTo(-3.4,-3.2),u.holes.push(p);let f=new Wa(u,{depth:20,bevelEnabled:!1,curveSegments:10}),v=Ut(Ne("#c4b495"),!0);v.repeat.set(1/5,1/3),Z(f,Y(16777215,{map:v}),h(84,0,-24.5,Math.PI/2),{thresh:35});for(let E of[-30,-19])Z(Ft,Y("#d9ccb1"),h(94,4,E,0,20,1.2,.6))}let fo=[];function hh(u,p,f,v=4,E=!0){let b=Y("#9b7b5c"),C=Y("#7a5c42"),x=_e(u,v),S=ue(x);for(let A=0;A<x.length-1;A++){let U=x[A],B=x[A+1],I=Math.hypot(B[0]-U[0],B[1]-U[1]),H=Math.atan2(B[0]-U[0],B[1]-U[1]),$=(U[0]+B[0])/2,Q=(U[1]+B[1])/2;Z(Ft,b,h($,f,Q,H,p,.25,I+.06),{thresh:30});for(let ut of[-1,1]){let mt=S[A],Pt=U[0]+mt[0]*ut*p/2.2,Rt=U[1]+mt[1]*ut*p/2.2;if(Z(new Ae(.16,.18,f+3.2,6),C,h(Pt,(f-3.2)/2,Rt),{ink:!1}),E&&fo.push([Pt,Rt,f]),E){Z(Ft,b,h(Pt,f+.7,Rt,0,.13,1.3,.13),{ink:!1});let ot=B[0]+S[A+1][0]*ut*p/2.2,Lt=B[1]+S[A+1][1]*ut*p/2.2;Z(Ft,b,h((Pt+ot)/2,f+1.3,(Rt+Lt)/2,H,.1,.1,I))}}}}hh(z.map(u=>[u[0]+1.5,u[1]+2]),3,3.1);for(let u of G)hh(u,2.4,1.6,3,!1);let ci=new Ln;{let u=Jt(91,41);ci.position.set(91,u,41);let p=new ee(new Ae(4.2,4.4,.6,24),Y("#f3e6c8"));p.position.y=.3,ci.add(p);let[f,v]=vt(256,64);for(let A=0;A<16;A++)v.fillStyle=A%2?"#c8463b":"#fff6e6",v.fillRect(A*16,0,16,64);let E=new ee(new Qn(4.8,2.6,16),Y(16777215,{map:Ut(f)}));E.position.y=5.4,ci.add(E);let b=new ee(new oi(.35,8,6),Y("#d9a441"));b.position.y=6.9,ci.add(b);let C=new Ln;ci.add(C),ci.userData.spin=C;let x=["#f6efe2","#e98aa8","#6c9a8b","#d9a441","#8fb3c9","#c8643b"];for(let A=0;A<8;A++){let U=A/8*Math.PI*2,B=new ee(new Ae(.05,.05,3.6,5),Y("#d9a441"));B.position.set(Math.cos(U)*3.1,2.4,Math.sin(U)*3.1),C.add(B);let I=new ee(new sn(1.1,.5,.32),Y(x[A%x.length]));I.position.set(Math.cos(U)*3.1,1.6,Math.sin(U)*3.1),I.rotation.y=-U+Math.PI/2,I.userData.ph=A,C.add(I)}let S=new ee(new Ae(1.1,1.1,3.6,12),Y("#2f5d7c"));S.position.y=2.4,ci.add(S),R(ci,35),Xt.add(ci)}let Ns=[];for(let u of O)Ns.push([u[0],u[1],n(1,1.3)]);for(let u=0;u<260;u++){let p=n(0,Math.PI*2),f=n(8,62),v=xt.x+Math.cos(p)*f,E=xt.z+Math.sin(p)*f*1.2+10;kt(v,E).sd>1.5&&Math.hypot(v+423,E-117)>15&&!Mt(j,v,E)?Ns.push([v,E,n(1.1,1.7)]):Mt(j,v,E)&&e()<.25&&Math.hypot(v+423,E-117)>16&&Ns.push([v,E,n(.9,1.3)])}for(let u of L){let p=u.map(A=>A[0]),f=u.map(A=>A[1]),v=Math.min(...p),E=Math.max(...p),b=Math.min(...f),C=Math.max(...f),x=(E-v)*(C-b),S=Math.min(90,Math.max(2,Math.round(x/90)));for(let A=0;A<S*2&&A<220;A++){let U=n(v,E),B=n(b,C);Mt(u,U,B)&&Ns.push([U,B,n(.9,1.5),B>150&&U<-150&&e()<.6?"pine":null])}}for(let u=-560;u<300;u+=11)for(let p=-250;p<520;p+=11){let f=u+n(-4,4),v=p+n(-4,4);if(Us.has(wi(f,v)))continue;let E=kt(f,v);if(E.sd<9||E.h<2.5)continue;let b=v>150&&f<-150?.35:v>40&&f<-60?.25:.12;e()<b&&Ns.push([f,v,n(.8,1.35),v>180&&e()<.5?"pine":null])}{let u=new Xa(1,1);{let S=u.attributes.position;for(let A=0;A<S.count;A++){let U=new k().fromBufferAttribute(S,A);U.multiplyScalar(1+(l(Math.round(U.x*50),Math.round(U.y*50+U.z*30))-.5)*.18),S.setXYZ(A,U.x,U.y,U.z)}u.computeVertexNormals()}let p=new Ae(.22,.32,1,6),f=[],v=[];for(let[S,A,U,B]of Ns){if(Us.has(wi(S,A))&&!O.some($=>$[0]===S))continue;let I=kt(S,A);if(I.sd<1.5)continue;let H=I.h;if(B==="pine"){let $=7*U;v.push([S,H+$/2,A,.9*U,$,.9*U]),f.push([S,H+$+.8*U,A,4.2*U,1.5*U,4.2*U,"#5f8a4e"]),f.push([S+1.5*U,H+$+.3*U,A+.8*U,2.8*U,1.1*U,2.8*U,"#6f9a58"])}else{let $=2.6*U;v.push([S,H+$/2,A,1*U,$,1*U]);let Q=s(["#6f9f52","#7fae5c","#5f8e4a","#8bb866","#6a9a5a"]);f.push([S,H+$+2.2*U,A,3*U,2.7*U,3*U,Q]),e()<.7&&f.push([S+n(-1.6,1.6)*U,H+$+1.4*U,A+n(-1.6,1.6)*U,2.1*U,1.9*U,2.1*U,Q]),e()<.5&&f.push([S+n(-1,1)*U,H+$+3.6*U,A+n(-1,1)*U,1.8*U,1.6*U,1.8*U,Q])}}let E=new bi(u,Y(16777215),f.length),b=new bi(u,ct,f.length),C=new bi(p,Y("#7b5b44"),v.length),x=new te;f.forEach(([S,A,U,B,I,H,$],Q)=>{E.setMatrixAt(Q,h(S,A,U,n(0,6),B,I,H)),b.setMatrixAt(Q,h(S,A,U,0,B+.22,I+.22,H+.22)),E.setColorAt(Q,x.set($).offsetHSL(0,n(-.03,.03),n(-.04,.04)))}),v.forEach(([S,A,U,B,I,H],$)=>C.setMatrixAt($,h(S,A,U,0,B,I,H))),E.castShadow=C.castShadow=!0,E.receiveShadow=!0,Xt.add(E,b,C)}{let u=new Va(1,0),p=[];for(let b=0;b<220;b++){let C=Math.floor(n(0,P.length-1));if(rt.E[C].walled)continue;let x=rt.E[C],S=n(0,1),A=o(x.ax,x.bx,S),U=o(x.az,x.bz,S);if(U>420||A<-640)continue;let B=-(x.bz-x.az),I=x.bx-x.ax,H=Math.hypot(B,I)||1,$=n(-4,2.5),Q=A+B/H*$,ut=U+I/H*$;p.push([Q,Math.max(kt(Q,ut).h,-1),ut,n(.8,2.6)])}let f=new bi(u,Y("#a69d8f"),p.length),v=new bi(u,ct,p.length),E=new te;p.forEach(([b,C,x,S],A)=>{let U=S*n(.5,.8);f.setMatrixAt(A,h(b,C,x,n(0,6),S,U,S*n(.8,1.2))),v.setMatrixAt(A,h(b,C,x,0,S+.15,U+.15,S+.15)),f.setColorAt(A,E.set("#a69d8f").offsetHSL(0,0,n(-.08,.06)))}),f.castShadow=!0,f.receiveShadow=!0,Xt.add(f,v)}let ad=(()=>{let[u,p]=vt(64,64),f=p.createRadialGradient(32,32,0,32,32,32);return f.addColorStop(0,"rgba(255,236,180,1)"),f.addColorStop(.3,"rgba(255,214,140,.55)"),f.addColorStop(1,"rgba(255,200,120,0)"),p.fillStyle=f,p.fillRect(0,0,64,64),Ut(u)})(),ld=(()=>{let[u,p]=vt(32,128),f=p.createLinearGradient(0,0,0,128);return f.addColorStop(0,"rgba(255,220,150,0)"),f.addColorStop(.15,"rgba(255,220,150,.9)"),f.addColorStop(1,"rgba(255,210,140,0)"),p.fillStyle=f,p.fillRect(8,0,16,128),Ut(u)})(),uh=[],sl=[];{let u=_e(P.slice(X,et+1),1),p=ue(u),f=[],v=[],E=0;for(let A=1;A<u.length;A++){E+=Math.hypot(u[A][0]-u[A-1][0],u[A][1]-u[A-1][1]);let U=u[A],B=p[A];if(E>16){E=0;let I=U[0]-B[0]*2.2,H=U[1]-B[1]*2.2;Dt(I,H)>1.5&&f.push([I,H])}A%9===0&&v.push([U[0]-B[0]*.6,U[1]-B[1]*.6])}let b=Y("#2f3b3a"),C=Y("#f2e6c4",{emissive:16767120,emissiveIntensity:0});_i.push(C);let x=new Ae(.35,.18,.7,6);for(let[A,U]of f){let B=Jt(A,U);Z(new Ae(.07,.11,4.4,6),b,h(A,B+2.2,U),{ink:!1}),Z(x,C,h(A,B+4.6,U),{thresh:30});let I=new to(new vr({map:ad,transparent:!0,opacity:0,depthWrite:!1,blending:Yr}));I.position.set(A,B+4.6,U),I.scale.set(5,5,5),Xt.add(I),uh.push(I);let H=new ee(new Dn(1.4,14),new Vi({map:ld,transparent:!0,opacity:0,depthWrite:!1,blending:Yr,fog:!1}));H.position.set(A,.06,U),H.userData.src=[A,U],Xt.add(H),sl.push(H)}let S=new Ae(.22,.28,.7,8);for(let[A,U]of v)Z(S,Y("#3b3d44"),h(A,3.65,U),{ink:!1})}let rl=new br({vertexColors:!0,gradientMap:de,side:nn});function fh(u,p,f,v,E){let C=[[1,1],[1,.55],[.93,.1],[.72,-.45],[.38,-.85],[0,-1]],x=C.length*2-1,S=[];for(let It=0;It<16;It++){let qt=It/15,fe=-u/2+qt*u,Ot=qt<.55?.78+.22*Math.sin(qt/.55*Math.PI/2):Math.pow(Math.cos((qt-.55)/.45*Math.PI/2),.85);Ot=Math.max(Ot,.02);let Ht=p/2*Ot,dt=f*.42+f*.32*qt*qt,Bt=-f*.58*(qt<.8?1:1-(qt-.8)/.2*.7),Re=[];for(let Vt=0;Vt<x;Vt++){let ze=Vt<C.length?Vt:x-1-Vt,Yn=Vt<C.length?1:-1,[Ue,We]=C[ze];Re.push(new k(fe,We>=0?We*dt:-We*Bt,Yn*Ht*Ue))}S.push(Re)}let A=[],U=[];S.forEach(It=>It.forEach(qt=>A.push(qt.x,qt.y,qt.z)));for(let It=0;It<15;It++)for(let qt=0;qt<x-1;qt++){let fe=It*x+qt,Ot=(It+1)*x+qt,Ht=(It+1)*x+qt+1,dt=It*x+qt+1;U.push(fe,Ot,Ht,fe,Ht,dt)}let B=new Pe;B.setAttribute("position",new ce(A,3)),B.setIndex(U),B.computeVertexNormals();let I=B.attributes.normal,H=[],$=[],Q=[],ut=new te(v),mt=new te(E),Pt=(It,qt,fe)=>{let Ot=S[It][qt];H.push(Ot.x,Ot.y,Ot.z);let Ht=It*x+qt;$.push(I.getX(Ht),I.getY(Ht),I.getZ(Ht)),Q.push(fe.r,fe.g,fe.b)};for(let It=0;It<15;It++)for(let qt=0;qt<x-1;qt++){let fe=qt===0||qt===x-2?mt:ut;Pt(It,qt,fe),Pt(It+1,qt,fe),Pt(It+1,qt+1,fe),Pt(It,qt,fe),Pt(It+1,qt+1,fe),Pt(It,qt+1,fe)}let Rt=new k;S[0].forEach(It=>Rt.add(It)),Rt.divideScalar(x);for(let It=0;It<x-1;It++)for(let qt of[Rt,S[0][It+1],S[0][It]])H.push(qt.x,qt.y,qt.z),$.push(-1,0,0),Q.push(ut.r,ut.g,ut.b);for(let It of[Rt,S[0][0],S[0][x-1]])H.push(It.x,It.y,It.z),$.push(-1,0,0),Q.push(ut.r,ut.g,ut.b);let ot=new Pe;ot.setAttribute("position",new ce(H,3)),ot.setAttribute("normal",new ce($,3)),ot.setAttribute("color",new ce(Q,3));let Lt=[];for(let It=0;It<15;It++){let qt=S[It][0],fe=S[It][x-1],Ot=S[It+1][x-1],Ht=S[It+1][0];for(let dt of[qt,fe,Ot,qt,Ot,Ht])Lt.push(dt.x,dt.y-.06,dt.z)}let jt=new Pe;jt.setAttribute("position",new ce(Lt,3)),jt.computeVertexNormals();let bt=[];for(let It=0;It<15;It++)for(let qt of[0,x-1]){let fe=S[It][qt],Ot=S[It+1][qt];bt.push(fe.x,fe.y,fe.z,Ot.x,Ot.y,Ot.z)}{let It=S[0][0],qt=S[0][x-1];bt.push(It.x,It.y,It.z,qt.x,qt.y,qt.z)}for(let It=0;It<x-1;It++){let qt=S[0][It],fe=S[0][It+1];bt.push(qt.x,qt.y,qt.z,fe.x,fe.y,fe.z)}for(let It of[2,x-3])for(let qt=0;qt<15;qt++){let fe=S[qt][It],Ot=S[qt+1][It];bt.push(fe.x,fe.y,fe.z,Ot.x,Ot.y,Ot.z)}let ae=new Pe;return ae.setAttribute("position",new ce(bt,3)),{hull:ot,deck:jt,sheerLine:ae}}let cd=Y("#a8835d"),po=Y("#c9a77a"),hd=Y("#d7c4a2"),ud=Y("#b8653e"),dh=Y("#f4f1ea"),ph=Y("#3b3d44");function fd(u){let p=new Ln,f=fh(u.L,u.B,u.D,u.hull,u.stripe),v=new ee(f.hull,rl);v.castShadow=!0,v.userData.noInk=!0,p.add(v);let E=new ee(f.deck,Y(u.deck||"#cfb48a",{side:nn}));E.userData.noInk=!0,p.add(E),p.add(new Wi(f.sheerLine,At));let b=u.D*.42+u.D*.32*.3;if(u.type==="sloop"){let x=u.L*.14,S=u.mast||u.L*1.15,A=new ee(new Ae(.07*u.L/7,.1*u.L/7,S,6),po);A.position.set(x,b+S/2,0),A.castShadow=!0,p.add(A);let U=u.L*.62,B=new ee(new Ae(.06,.06,U,6).rotateZ(Math.PI/2),po);B.position.set(x-U/2,b+1.1,0),p.add(B);let I=new ee(new Ae(.22,.16,U*.9,8).rotateZ(Math.PI/2),u.redSail?ud:hd);if(I.position.set(x-U/2,b+1.32,0),I.castShadow=!0,p.add(I),u.cabin){let Q=new ee(new sn(u.L*.28,.6,u.B*.55),dh);Q.position.set(-u.L*.02,b+.25,0),p.add(Q)}let H=[x,b+S,0,u.L/2-.1,b+.3,0,x,b+S,0,x-.3,b,u.B/2-.1,x,b+S,0,x-.3,b,-u.B/2+.1,x,b+S,0,-u.L/2+.2,b+.2,0],$=new Pe;$.setAttribute("position",new ce(H,3)),p.add(new Wi($,At))}else if(u.type==="peche"){let x=new ee(new sn(u.L*.22,1.6,u.B*.62),dh);x.position.set(-u.L*.08,b+.8,0),x.castShadow=!0,p.add(x);let S=new ee(new sn(u.L*.25,.15,u.B*.7),Y(u.stripe));S.position.set(-u.L*.08,b+1.65,0),p.add(S);let A=new ee(new sn(.05,.45,u.B*.5),Y("#4f667b"));A.position.set(-u.L*.08+u.L*.11+.01,b+1.15,0),A.userData.noInk=!0,p.add(A);let U=new ee(new Ae(.06,.07,3.2,5),ph);U.position.set(-u.L*.08,b+3.1,0),p.add(U);let B=new ee(new Ae(.04,.04,1.4,4).rotateX(Math.PI/2),ph);B.position.set(-u.L*.08,b+3.9,0),p.add(B)}else{let x=new ee(new sn(.25,.06,u.B*.85),cd);x.position.set(0,b-.1,0),p.add(x)}R(p,35);let C=new ee(f.hull,ct);return C.scale.set(1.025,1.06,1.07),p.add(C),p}function dd(u){u.updateMatrixWorld(!0);let p=new Be().copy(u.matrixWorld).invert(),f=new Map,v=[],E=[];u.traverse(C=>{let x=new Be().multiplyMatrices(p,C.matrixWorld);if(C.isMesh){let S=C.geometry.clone().applyMatrix4(x);if(C.material===ct){E.push(S);return}let A=C.material.uuid;f.has(A)||f.set(A,{mat:C.material,geos:[],shadow:C.castShadow});let U=f.get(A);U.geos.push(S),U.shadow=U.shadow||C.castShadow}else if(C.isLine){let S=C.geometry.attributes.position,A=new k,U=[];for(let B=0;B<S.count;B++)A.fromBufferAttribute(S,B).applyMatrix4(x),U.push(A.x,A.y,A.z);if(C.isLineSegments)v.push(...U);else for(let B=0;B<U.length/3-1;B++)v.push(U[B*3],U[B*3+1],U[B*3+2],U[B*3+3],U[B*3+4],U[B*3+5])}});let b=new Ln;for(let{mat:C,geos:x,shadow:S}of f.values()){let A=K(C===rl?x:x.map(B=>(B.deleteAttribute&&B.deleteAttribute("color"),B))),U=new ee(A,C);U.castShadow=S,b.add(U)}if(E.length&&b.add(new ee(K(E),ct)),v.length){let C=new Pe;C.setAttribute("position",new ce(v,3)),b.add(new Wi(C,At))}return b}let Ai=[],mo={x:62,z:4};{let u=[["#26272e","#c8643b"],["#2f5d7c","#f3efe6"],["#f4f1ea","#2f5d7c"],["#f4f1ea","#c8463b"],["#3c6e5a","#e9dcc0"],["#a94436","#f3efe6"],["#e9dcc0","#3a3640"],["#5c86ad","#f4f1ea"],["#f4f1ea","#3c6e5a"]],p=[],f=_e(P.slice(X,et+1),1),v=ue(f),E=0,b=n(10,18);for(let C=1;C<f.length;C++){if(E+=Math.hypot(f[C][0]-f[C-1][0],f[C][1]-f[C-1][1]),E<b)continue;E=0,b=n(12,20);let x=f[C],S=v[C],A=n(6.5,8.5),U=x[0]+S[0]*A,B=x[1]+S[1]*A,I=f[Math.min(C+1,f.length-1)][0]-f[C-1][0],H=f[Math.min(C+1,f.length-1)][1]-f[C-1][1];p.push([U,B,Math.atan2(H,I)+(e()<.5?Math.PI:0),S])}for(let C=0;C<45;C++){let x=n(-150,75),S=n(-20,85);p.push([x,S,Math.PI+n(-.2,.2),null])}for(let C=0;C<32;C++){let x=n(-410,-215),S=n(70,300);p.push([x,S,Math.PI*.75+n(-.3,.3),null])}for(let[C,x,S,A]of p){let U=Tt(C,x);if(U.sd>-5||A&&Dt(C+A[0]*14,x+A[1]*14)>-3||!A&&U.sd>-12||Math.hypot(C-mo.x,x-mo.z)<18||C>-215&&C<-145&&x>60&&x<110&&Math.abs(U.sd)<13||Ai.some(ut=>Math.hypot(ut.x-C,ut.z-x)<(ut.r||3)+6))continue;let B=e(),[I,H]=s(u),$;B<.55?$={type:"sloop",L:n(6.5,10.5),hull:I,stripe:H,cabin:e()<.5,redSail:e()<.45}:B<.82?$={type:"peche",L:n(7,10),hull:s(["#f4f1ea","#5c86ad","#3c6e5a","#c8463b"]),stripe:s(["#2f5d7c","#c8463b","#d9a441","#3c6e5a"])}:$={type:"annexe",L:n(3,3.8),hull:s(["#f4f1ea","#d9a441","#c8463b","#5c86ad"]),stripe:"#f4f1ea"},$.B=$.L*($.type==="annexe"?.42:.34),$.D=$.L*($.type==="annexe"?.17:.19);let Q=dd(fd($));if(Q.position.set(C,0,x),Q.rotation.y=-S,Xt.add(Q),Ai.push({obj:Q,x:C,z:x,rot:S,r:$.L*.42,hl:$.L*.42,hb:$.B/2,ph:n(0,6),L:$.L}),!A||e()<.25){let ut=new ee(new oi(.4,10,8),Y(e()<.7?"#f4f1ea":"#e8803c"));ut.position.set(C+Math.cos(S)*($.L*.5+2.5),.1,x+Math.sin(S)*($.L*.5+2.5)),R(ut,40),Xt.add(ut),Ai.push({obj:ut,x:ut.position.x,z:ut.position.z,rot:0,r:.6,hl:0,hb:.45,ph:n(0,6),buoy:!0})}}}let gt={x:mo.x,z:mo.z,heading:Math.PI,speed:0,sail:0,steer:0,roll:0,pitch:0,boomA:0,hoist:.12},Rn=new Ln,mh=5.2,pd=1.9,md=1;{let u=fh(mh,pd,md,_,"#202020"),p=new ee(u.hull,rl);p.castShadow=!0,Rn.add(p);let f=new ee(u.deck,Y("#d9bf92",{side:nn}));Rn.add(f),Rn.add(new Wi(u.sheerLine,At));let v=new ee(u.hull,ct);v.scale.set(1.03,1.07,1.08),Rn.add(v);let E=new ee(new sn(1.4,.25,1),Y("#a8835d"));E.position.set(-1.1,.42,0),Rn.add(E);let b=new ee(new sn(1.1,.06,.06),Y("#7a5c42"));b.position.set(-2.2,.62,0),Rn.add(b),Rn.userData.tiller=b,R(E,30)}let Fs=.55,Lr=6.6,Os=.55,go=new ee(new Ae(.06,.08,Lr,6),po);go.position.set(Fs,Os+Lr/2,0),go.castShadow=!0,Rn.add(go);let Bs=new Ln;Bs.position.set(Fs,Os+.75,0),Rn.add(Bs);let gh=new ee(new Ae(.05,.05,2.9,6).rotateZ(Math.PI/2),po);gh.position.set(-1.45,0,0),Bs.add(gh);let gd="M89.3477 0C107.045 0 122.583 3.23561 135.964 9.70605C149.56 16.1765 160.028 25.3426 167.365 37.2051C174.919 48.8518 177.296 62.3177 177.296 77.8467C177.296 79.28 176.413 80.299 174.647 80.9092C184.33 78.0886 194.94 76.6787 206.478 76.6787C223.987 76.6787 239.468 80.1433 252.921 87.0732C266.16 94.0032 276.517 103.748 283.99 116.309C291.25 128.869 294.88 143.379 294.88 159.838V225.456C294.88 242.131 291.25 256.858 283.99 269.635C276.517 282.195 266.16 291.941 252.921 298.871C239.468 305.801 223.987 309.266 206.478 309.266C188.968 309.266 173.593 306.017 160.354 299.521C146.902 292.807 136.546 283.495 129.286 271.584C121.813 259.673 118.075 245.921 118.075 230.329C118.075 228.976 118.847 228.04 120.392 227.521C110.843 230.13 100.859 231.399 89.3477 231.643C71.6509 231.643 56.0045 228.191 42.4082 221.289C29.0278 214.387 18.5604 204.682 11.0068 192.173C3.66911 179.448 0 164.78 0 148.173V82.8223C0 66.4305 3.66911 51.9793 11.0068 39.4697C18.5604 26.9603 29.0277 17.2543 42.4082 10.3525C56.0045 3.45089 71.651 0 89.3477 0ZM206.478 128.978C197.936 128.978 191.103 131.685 185.979 137.099C181.353 141.79 179.055 148.099 178.651 155.889C178.639 156.281 178.623 156.672 178.606 157.062C178.594 157.523 178.586 157.99 178.586 158.462C178.523 159.546 178.47 160.51 178.319 161.305C177.197 173.469 173.547 184.405 167.365 194.113C160.027 205.976 149.56 215.25 135.964 221.937C131.009 224.143 126.099 225.925 121.076 227.334C121.607 227.212 122.208 227.126 122.88 227.08L173.487 224.481C174.982 224.265 176.157 224.482 177.011 225.132C177.864 225.781 178.292 226.756 178.292 228.055C178.292 236.717 180.854 243.756 185.979 249.17C191.103 254.367 197.936 256.966 206.478 256.966C215.019 256.966 221.852 254.367 226.977 249.17C232.101 243.756 234.664 236.717 234.664 228.055V158.214C234.664 149.335 232.101 142.296 226.977 137.099C221.852 131.685 215.019 128.978 206.478 128.978ZM89.3477 52.0869C80.715 52.0869 73.8085 54.7828 68.6289 60.1748C63.4494 65.3512 60.8604 72.3612 60.8604 81.2041V150.762C60.8604 159.389 63.4497 166.398 68.6289 171.79C73.8085 176.966 80.715 179.555 89.3477 179.555C97.9803 179.555 104.887 176.966 110.066 171.79C114.361 167.319 116.873 161.736 117.606 155.041C117.653 153.544 117.731 152.063 117.839 150.599C117.844 150.415 117.857 150.238 117.881 150.067C118.946 136.536 122.635 124.442 129.286 114.035C136.546 102.124 146.902 92.9207 160.354 86.4238C164.661 84.3105 169.194 82.5421 173.952 81.1162C173.495 81.2334 172.992 81.3318 172.44 81.4053L121.292 84.6406H120.321C117.731 84.6406 116.437 83.4545 116.437 81.082C116.437 72.2392 115.246 65.3511 110.066 60.1748C104.887 54.7828 97.9803 52.0869 89.3477 52.0869Z";function _d(){let[p,f]=vt(1024,1024);f.fillStyle=y,f.fillRect(0,0,1024,1024);for(let B=0;B<5e3;B++)f.fillStyle=`rgba(${n()<.5?255:90},${n()<.5?240:30},${n()<.5?230:20},${n(0,.05)})`,f.fillRect(n(0,1024),n(0,1024),2,2);f.strokeStyle="rgba(120,20,15,.35)",f.lineWidth=3;for(let B=150;B<1024;B+=170)wt(f,0,B,1024,B-30,1.5);let v=600,E=Math.round(600*310/295),[b,C]=vt(v,E);C.scale(v/295,E/310),C.fillStyle=_,C.fill(new Path2D(gd));let x=.36,S=.22,A=.52,U=.42;for(let B=0;B<E;B++){let I=x+S/2-S*B/E,H=1-I*.92,$=U/H,Q=(1-I)*1024;f.drawImage(b,0,B,v,1,(A-$/2)*1024,Q,$*1024,1024*S/E+1)}return p}let qi=9,Yi=9,ol=new Dn(1,1,qi-1,Yi-1),al=new ee(ol,Y(16777215,{map:Ut(_d()),side:nn}));al.material.map.anisotropy=8,al.castShadow=!0,Bs.add(al);let _h=new Mr(new Pe().setAttribute("position",new ln(new Float32Array((qi+Yi+Yi)*3),3)),At);Bs.add(_h);let ll=new Dn(1,1,6,6),xh=new ee(ll,Y(_,{side:nn}));xh.castShadow=!0,Rn.add(xh);let cl=new Mr(new Pe().setAttribute("position",new ln(new Float32Array(4*3),3)),At);Rn.add(cl);let hl=new Pe;{let u=[];for(let p=0;p<6;p++){let f=p/6*.9,v=(p+1)/6*.9,E=.13*(1-p/6),b=.13*(1-(p+1)/6);u.push(f,E,0,f,-E,0,v,-b,0,f,E,0,v,-b,0,v,b,0)}hl.setAttribute("position",new ce(u,3)),hl.computeVertexNormals()}let _o=new ee(hl,Y(y,{side:nn}));_o.position.set(Fs,Os+Lr+.1,0),Rn.add(_o),R(go,40),Xt.add(Rn);function xd(u,p,f){let v=ol.attributes.position,E=(Lr-1)*gt.hoist,b=2.8,C=Math.sign(gt.boomA)||1;for(let Q=0;Q<Yi;Q++)for(let ut=0;ut<qi;ut++){let mt=ut/(qi-1),Pt=1-Q/(Yi-1),Rt=Q*qi+ut,ot=-mt*b*(1-Pt*.92),Lt=.1+Pt*E,jt=Math.sin(Math.PI*mt)*Math.sin(Math.PI*(Pt*.9+.05));v.setXYZ(Rt,ot,Lt,C*u*.55*jt+p*Math.sin(f*9+mt*6+Pt*3)*.12*mt)}v.needsUpdate=!0,ol.computeVertexNormals();let x=_h.geometry.attributes.position,S=0,A=(Q,ut)=>{let mt=ut*qi+Q;return[v.getX(mt),v.getY(mt),v.getZ(mt)]};for(let Q=0;Q<qi;Q++)x.setXYZ(S++,...A(Q,Yi-1));for(let Q=Yi-1;Q>=0;Q--)x.setXYZ(S++,...A(qi-1,Q));for(let Q=0;Q<Yi;Q++)x.setXYZ(S++,...A(0,Q));x.needsUpdate=!0;let U=ll.attributes.position,B=new k(mh/2-.25,Os+.25,0),I=new k(Fs+.05,Os+.3+(Lr*.82-.3)*gt.hoist,0);I.x=o(B.x,Fs+.05,.35+.65*gt.hoist);let H=new k(Fs+.25,Os+.55,C*(.35+u*.25));for(let Q=0;Q<7;Q++)for(let ut=0;ut<7;ut++){let mt=ut/6,Pt=1-Q/6,Rt=Q*7+ut,ot=B.clone().lerp(I,Pt),Lt=H.clone().lerp(I,Pt),jt=ot.lerp(Lt,mt);jt.z+=C*u*.35*Math.sin(Math.PI*mt)*Math.sin(Math.PI*(1-Pt))+p*Math.sin(f*10+mt*5)*.08*mt,U.setXYZ(Rt,jt.x,jt.y,jt.z)}U.needsUpdate=!0,ll.computeVertexNormals();let $=cl.geometry.attributes.position;[B,I,H,B].forEach((Q,ut)=>$.setXYZ(ut,Q.x,Q.y,Q.z)),$.needsUpdate=!0,cl.geometry.computeBoundingSphere()}let xo=[];function yh(){let u=new Ln,p=Y("#f7f6f2"),f=Y("#b7bec7"),v=Y("#2d2a35"),E=Y("#e3b43b"),b=new ee(new oi(.5,10,8),p);b.scale.set(1,.42,.42),u.add(b);let C=new ee(new oi(.17,8,6),p);C.position.set(.48,.1,0),u.add(C);let x=new ee(new Qn(.05,.22,5).rotateZ(-Math.PI/2),E);x.position.set(.68,.08,0),u.add(x);let S=new ee(new Qn(.16,.4,4).rotateZ(Math.PI/2),p);S.position.set(-.55,0,0),S.scale.set(1,.3,1),u.add(S);let A=[];for(let U of[1,-1]){let B=new Ln;B.position.set(.05,.05,U*.12);let I=new ee(new sn(.42,.03,.75),f);I.position.set(0,0,U*.38),B.add(I);let H=new Ln;H.position.set(0,0,U*.75),B.add(H);let $=new ee(new sn(.32,.025,.6),f);$.position.set(-.05,0,U*.3),H.add($);let Q=new ee(new sn(.2,.03,.22),v);Q.position.set(-.08,0,U*.65),H.add(Q),u.add(B),A.push({pv:B,w2:H,s:U})}return R(u,40),u.userData.wings=A,u}for(let u=0;u<9;u++){let p=yh();Xt.add(p);let f=n(-380,80),v=M(at,f)+n(-15,15);xo.push({obj:p,cx:f,cz:v,rx:n(20,55),rz:n(12,35),y:n(9,26),w:n(.08,.17)*(e()<.5?1:-1),ph:n(0,6),flapPh:n(0,6),perched:!1})}for(let u=0;u<6;u++){let p=yh();Xt.add(p);let f,v,E;if(u<4&&fo.length){let b=fo[Math.floor(n(0,fo.length))];f=b[0],E=b[1],v=b[2]+1.45}else{let b=X+Math.floor(n(0,et-X)),C=rt.E[b];f=o(C.ax,C.bx,.5),E=o(C.az,C.bz,.5),v=3.62}p.position.set(f,v,E),p.rotation.y=n(0,6),p.scale.setScalar(.8),p.userData.wings.forEach(({pv:b,w2:C,s:x})=>{b.rotation.y=-x*1.4,b.rotation.x=-x*.25,C.rotation.y=-x*.25}),xo.push({obj:p,perched:!0,ph:n(0,6)})}let ul=[];function yd(){let[u,p]=vt(320,160),f=[],v=Math.floor(n(5,9));for(let E=0;E<v;E++)f.push([n(60,260),n(70,105)-Math.sin(E/v*Math.PI)*n(10,30),n(26,48)]);return f.push([160,112,70]),p.lineWidth=7,p.strokeStyle="rgba(45,42,53,.55)",f.forEach(([E,b,C])=>{p.beginPath(),p.arc(E,Math.min(b,118),C,0,Math.PI*2),p.stroke()}),p.fillStyle="#fffdf8",f.forEach(([E,b,C])=>{p.beginPath(),p.arc(E,Math.min(b,118),C,0,Math.PI*2),p.fill()}),p.fillStyle="rgba(200,206,222,.35)",p.fillRect(30,112,260,16),p.clearRect(0,128,320,32),p.strokeStyle="rgba(45,42,53,.5)",p.lineWidth=3,p.beginPath(),p.moveTo(40,127),p.lineTo(285,127),p.stroke(),Ut(u)}for(let u=0;u<18;u++){let p=new vr({map:yd(),transparent:!0,fog:!1,depthWrite:!1}),f=new to(p),v=n(0,Math.PI*2),E=n(500,1100);f.position.set(-200+Math.cos(v)*E,n(130,260),100+Math.sin(v)*E);let b=n(110,220);f.scale.set(b,b/2,1),f.userData={a:v,r:E,v:n(.002,.006)*.12},Xt.add(f),ul.push(f)}let vd=new qa(.8,1,32).rotateX(-Math.PI/2),yo=[];for(let u=0;u<70;u++){let p=new ee(vd,new Vi({color:16513780,transparent:!0,opacity:0,depthWrite:!1,fog:!0}));p.visible=!1,Xt.add(p),yo.push({m:p,life:0,max:1,grow:1})}let Md=0;function zs(u,p,f,v,E,b){let C=yo[Md++%yo.length];C.m.position.set(u,.05,p),C.m.scale.setScalar(f),C.m.visible=!0,C.life=0,C.max=E,C.grow=v,C.op=b,C.s0=f}let kn={walkers:[],seated:[],meshes:{}};{let p=new Ae(.16,.2,.62,8).translate(0,.31,0),f=new oi(.12,10,8),v=new oi(.128,10,6,0,Math.PI*2,0,Math.PI*.55),E=new Ae(.075,.06,.86,6).translate(0,-.43,0),b=new Ae(.05,.042,.6,6).translate(0,-.3,0),[C,x]=vt(32,64);x.fillStyle="#ffffff",x.fillRect(0,0,32,64),x.fillStyle="#1d2f5a";for(let ot=4;ot<64;ot+=8)x.fillRect(0,ot,32,4);let S=(ot,Lt,jt)=>{let bt=new bi(ot,Lt,jt);return bt.instanceMatrix.setUsage(sh),bt.count=0,bt.castShadow=!0,bt.frustumCulled=!1,Xt.add(bt),bt};kn.meshes={torso:S(p,Y(16777215),260),stripe:S(p,Y(16777215,{map:Ut(C)}),260),head:S(f,Y(16777215),260),hair:S(v,Y(16777215),260),leg:S(E,Y(16777215),260*2),arm:S(b,Y(16777215),260*2)};let A=["#f4f1ea","#c8463b","#2f5d7c","#e9c46a","#6c9a8b","#3a3d42","#e98aa8","#8fb3c9","#f6efe2","#a94436","#4a7fa8"],U=["#2f4f6f","#3a3d42","#d8c9a3","#5c6f86","#efe8dc","#6b5a4a","#24324a"],B=["#f1cfb2","#e7b997","#c98f6a","#8d5a3c","#f6dcc7"],I=["#3a2a1e","#6b4a2a","#c9a36a","#1e1a18","#9a9a96","#d8c08a"],H=_e(P.slice(X,et+1),2),$=ue(H),Q=(ot,Lt)=>H.map((jt,bt)=>[jt[0]+$[bt][0]*ot,jt[1]+$[bt][1]*ot,Lt]).filter(jt=>Dt(jt[0],jt[1])>.8),ut=[{pts:Q(-3,3.36),n:28},{pts:Q(-6.2,3.36),n:24},{pts:_e(z.map(ot=>[ot[0]+1.5,ot[1]+2]),2).map(ot=>[ot[0],ot[1],3.24]),n:9},{pts:_e(F[3][2].slice(5),2).map(ot=>{let Lt=[ot[0]-2.5,ot[1]-2.5];return[Lt[0],Lt[1],kt(Lt[0],Lt[1]).h+.05]}).filter(ot=>ot[2]>2.5),n:7}],mt=[];for(let ot of ut){let Lt=[];for(let bt=0;bt<ot.pts.length;bt++)Lt.length&&Math.hypot(ot.pts[bt][0]-Lt[Lt.length-1][0],ot.pts[bt][1]-Lt[Lt.length-1][1])>6&&(Lt.length>8&&mt.push({pts:Lt,n:0}),Lt=[]),Lt.push(ot.pts[bt]);Lt.length>8&&mt.push({pts:Lt,n:0});let jt=mt.filter(bt=>!bt.counted).reduce((bt,ae)=>bt+ae.pts.length,0);for(let bt of mt)bt.counted||(bt.n=Math.max(1,Math.round(ot.n*bt.pts.length/jt)),bt.counted=!0)}for(let ot of mt){let Lt=[0];for(let jt=1;jt<ot.pts.length;jt++)Lt.push(Lt[jt-1]+Math.hypot(ot.pts[jt][0]-ot.pts[jt-1][0],ot.pts[jt][1]-ot.pts[jt-1][1]));ot.cum=Lt,ot.len=Lt[Lt.length-1];for(let jt=0;jt<ot.n;jt++)kn.walkers.push({P:ot,s:n(0,ot.len),dir:e()<.5?1:-1,v:n(.9,1.45),lat:n(-.9,.9),ph:n(0,6),pause:0,i:0,h:n(.92,1.08),w:n(.95,1.15)})}for(let ot of li)if(e()<.55){let Lt=new k(ot.ox+n(-ot.w/2+1,ot.w/2-1),0,ot.dp/2+2.3+(e()<.5?0:2.4)).applyMatrix4(ot.G),jt=Math.atan2(-(Lt.x-ot.G.elements[12]),-(Lt.z-ot.G.elements[14]))+n(-.6,.6);Dt(Lt.x,Lt.z)>2.5&&kn.seated.push({x:Lt.x,z:Lt.z,y:Jt(Lt.x,Lt.z),yaw:jt,h:n(.92,1.05),w:n(.95,1.15),ph:n(0,6)})}for(let[ot,Lt,jt,bt]of ch)for(let ae of[0,Math.PI])e()<.6&&kn.seated.push({x:ot+Math.cos(ae+bt)*.75,z:Lt-Math.sin(ae+bt)*.75,y:jt,yaw:bt+ae-Math.PI/2,h:n(.92,1.05),w:n(.95,1.15),ph:n(0,6)});let Pt=[...kn.walkers,...kn.seated].slice(0,260),Rt=new te;Pt.forEach((ot,Lt)=>{ot.idx=Lt,ot.striped=e()<.22;let jt=kn.meshes;(ot.striped?jt.stripe:jt.torso).setColorAt(Lt,Rt.set(ot.striped?"#ffffff":s(A))),(ot.striped?jt.torso:jt.stripe).setColorAt(Lt,Rt.set("#ffffff")),jt.head.setColorAt(Lt,Rt.set(s(B))),jt.hair.setColorAt(Lt,Rt.set(s(I)));let bt=s(U);jt.leg.setColorAt(Lt*2,Rt.set(bt)),jt.leg.setColorAt(Lt*2+1,Rt.set(bt));let ae=ot.striped?"#ffffff":s(B);jt.arm.setColorAt(Lt*2,Rt.set(ae)),jt.arm.setColorAt(Lt*2+1,Rt.set(ae))});for(let ot in kn.meshes){let Lt=kn.meshes[ot];Lt.count=ot==="leg"||ot==="arm"?Pt.length*2:Pt.length,Lt.instanceColor&&(Lt.instanceColor.needsUpdate=!0)}kn.all=Pt}let vh=new Be,Zi=new Be,vo=new ii,Mo=new us,So=new k,Eo=new k,Sd=new Be().makeScale(0,0,0);function ds(u,p,f,v,E,b,C,x){return Mo.set(E,0,0),vo.setFromEuler(Mo),So.set(p,f,v),Eo.set(b,C,x),vh.compose(So,vo,Eo),vh.premultiply(u)}function Mh(u,p,f,v,E,b,C){let x=kn.meshes,S=u.idx,A=u.h,U=u.w;Mo.set(0,E,0),vo.setFromEuler(Mo),So.set(p,f,v),Eo.set(1,1,1),Zi.compose(So,vo,Eo);let B=C?.48:.88*A,I=C?0:Math.abs(Math.sin(b))*.03,H=u.striped?x.stripe:x.torso,$=u.striped?x.torso:x.stripe;H.setMatrixAt(S,ds(Zi,0,B+I,0,C?-.08:0,1.15*U,A,.9*U)),$.setMatrixAt(S,Sd),x.head.setMatrixAt(S,ds(Zi,0,B+I+.62*A+.13,C?.03:0,0,1,1,1)),x.hair.setMatrixAt(S,ds(Zi,0,B+I+.62*A+.15,-.015,-.15,1,1,1));let Q=C?1.45:Math.sin(b)*.55;x.leg.setMatrixAt(S*2,ds(Zi,.09*U,B+I,0,C?-1.45:Q,1,A,1)),x.leg.setMatrixAt(S*2+1,ds(Zi,-.09*U,B+I,0,C?-1.45:-Q,1,A,1));let ut=C?-.7:-Math.sin(b)*.45;x.arm.setMatrixAt(S*2,ds(Zi,.23*U,B+I+.58*A,0,ut,1,A,1)),x.arm.setMatrixAt(S*2+1,ds(Zi,-.23*U,B+I+.58*A,0,C?-.7:-ut,1,A,1))}kn.seated.forEach(u=>{u.idx!==void 0&&Mh(u,u.x,u.y,u.z,u.yaw,0,!0)});function Ed(u,p){for(let f of kn.walkers){if(f.idx===void 0)continue;let v=f.P;for(f.pause>0?f.pause-=u:(f.s+=f.dir*f.v*u,e()<u*.02&&(f.pause=n(2,7))),f.s<0&&(f.s=0,f.dir=1),f.s>v.len&&(f.s=v.len,f.dir=-1);f.i<v.cum.length-2&&v.cum[f.i+1]<f.s;)f.i++;for(;f.i>0&&v.cum[f.i]>f.s;)f.i--;let E=v.pts[f.i],b=v.pts[f.i+1],C=v.cum[f.i+1]-v.cum[f.i]||1,x=(f.s-v.cum[f.i])/C,S=(b[0]-E[0])/C,A=(b[1]-E[1])/C,U=E[0]+(b[0]-E[0])*x-A*f.lat,B=E[1]+(b[1]-E[1])*x+S*f.lat,I=E[2]+(b[2]-E[2])*x,H=Math.atan2(S*f.dir,A*f.dir);f.ph+=f.pause>0?0:u*f.v*5.2,Mh(f,U,I,B,H,f.pause>0?0:f.ph,!1)}for(let f in kn.meshes)kn.meshes[f].instanceMatrix.needsUpdate=!0}let Te={schools:[],jumper:null,next:6,jump:null,drops:null};{let u=new As;u.moveTo(.28,0),u.quadraticCurveTo(.12,.09,-.12,.04),u.lineTo(-.24,.09),u.lineTo(-.2,0),u.lineTo(-.24,-.09),u.lineTo(-.12,-.04),u.quadraticCurveTo(.12,-.09,.28,0);let p=new Ya(u).rotateX(-Math.PI/2),f=6,v=8,E=new bi(p,new Vi({color:"#123040",transparent:!0,opacity:.42,depthWrite:!1,fog:!0}),f*v);E.instanceMatrix.setUsage(sh),E.frustumCulled=!1,Xt.add(E),Te.im=E;for(let U=0;U<f;U++){let B=[];for(let I=0;I<v;I++)B.push({r:n(.4,2.2),a:n(0,6),sp:n(.6,1.2),sz:n(.7,1.4)});Te.schools.push({x:0,z:0,life:0,max:1,f:B,vx:0,vz:0})}let b=new Ln,C=new ee(new oi(.5,12,8),Y("#c9d3da"));C.scale.set(.42,.13,.09),b.add(C);let x=new ee(new oi(.5,12,8,0,Math.PI*2,0,Math.PI*.45),Y("#4f6576"));x.scale.set(.41,.13,.088),x.position.y=.005,b.add(x);let S=new ee(new Qn(.08,.16,4).rotateZ(Math.PI/2),Y("#8a9aa6"));S.scale.set(1,1,.25),S.position.x=-.25,b.add(S),R(b,40),b.visible=!1,Xt.add(b),Te.jumper=b;let A=new Pe;A.setAttribute("position",new ln(new Float32Array(40*3),3)),Te.drops=new no(A,new Sr({color:"#f4fbfd",size:.12,transparent:!0,opacity:.9,depthWrite:!1})),Te.drops.visible=!1,Te.drops.frustumCulled=!1,Xt.add(Te.drops),Te.dv=new Float32Array(40*3)}function Sh(u,p,f,v,E=3){for(let b=0;b<12;b++){let C=n(0,Math.PI*2),x=n(f,v),S=u+Math.cos(C)*x,A=p+Math.sin(C)*x;if(Dt(S,A)<-E)return[S,A]}return null}function Eh(u,p,f=1){zs(u,p,.3,1.6,1.6,.55*f),zs(u,p,.15,.9,1,.45*f);let v=Te.drops.geometry.attributes.position;for(let E=0;E<40;E++){v.setXYZ(E,u+n(-.15,.15),.05,p+n(-.15,.15));let b=n(0,6.28),C=n(.4,1.6);Te.dv[E*3]=Math.cos(b)*C,Te.dv[E*3+1]=n(1.8,3.6),Te.dv[E*3+2]=Math.sin(b)*C}if(v.needsUpdate=!0,Te.drops.visible=!0,Te.dropT=0,rn&&!$i){let E=new k(u,0,p).sub($t.position),b=E.length(),C=new k().setFromMatrixColumn($t.matrixWorld,0);rn.splash(E.normalize().dot(C),.5*r(18/b,.12,1)*f)}}let bh=new Be,Th=new ii,wh=new us,Ah=new k,Rh=new k;function bd(u,p){if(Te.schools.forEach((f,v)=>{if(f.life+=u,f.life>f.max){let C=Sh(gt.x,gt.z,7,32,3);if(C){f.x=C[0],f.z=C[1],f.life=0,f.max=n(7,14);let x=n(0,6.28);f.vx=Math.cos(x)*n(.4,.9),f.vz=Math.sin(x)*n(.4,.9)}else f.life=f.max-1}f.x+=f.vx*u,f.z+=f.vz*u,Dt(f.x,f.z)>-2&&(f.vx*=-1,f.vz*=-1);let E=a(0,1.5,f.life)*(1-a(f.max-1.5,f.max,f.life)),b=Math.atan2(f.vz,f.vx);f.f.forEach((C,x)=>{C.a+=u*C.sp*.6;let S=f.x+Math.cos(C.a)*C.r*.6+Math.cos(b)*C.r*.4,A=f.z+Math.sin(C.a)*C.r*.6+Math.sin(b)*C.r*.4;wh.set(0,-(b+Math.sin(p*6+x)*.25),0),Th.setFromEuler(wh),Ah.set(S,.03,A);let U=C.sz*E;Rh.set(U,1,U),bh.compose(Ah,Th,Rh),Te.im.setMatrixAt(v*f.f.length+x,bh)})}),Te.im.instanceMatrix.needsUpdate=!0,Te.next-=u,!Te.jump&&Te.next<=0&&vi){let f=new k;$t.getWorldDirection(f),f.y=0,f.normalize();let v=[$t.position.x+f.x*n(14,32),$t.position.z+f.z*n(14,32)],E=Sh(v[0],v[1],0,10,3);if(E){let b=n(0,6.28);Te.jump={x0:E[0],z0:E[1],dx:Math.cos(b)*n(1.6,2.6),dz:Math.sin(b)*n(1.6,2.6),t:0,T:n(.8,1.05),H:n(.8,1.4),n:e()<.25?2:1},Eh(E[0],E[1],.7),Te.jumper.visible=!0}Te.next=n(4,11)}if(Te.jump){let f=Te.jump;f.t+=u;let v=f.t/f.T;if(v>=1)Eh(f.x0+f.dx,f.z0+f.dz,1),Te.jumper.visible=!1,f.n>1?(f.n--,f.t=0,f.x0+=f.dx,f.z0+=f.dz,Te.jumper.visible=!0):Te.jump=null;else{let E=-.2+4*f.H*v*(1-v),b=4*f.H*(1-2*v),C=Te.jumper;C.position.set(f.x0+f.dx*v,E,f.z0+f.dz*v),C.rotation.set(0,-Math.atan2(f.dz,f.dx),0,"YXZ"),C.rotation.z=Math.atan2(b,Math.hypot(f.dx,f.dz)/f.T)*.9,C.rotation.x=Math.sin(p*30)*.12}}if(Te.drops.visible){Te.dropT+=u;let f=Te.drops.geometry.attributes.position;for(let v=0;v<40;v++)Te.dv[v*3+1]-=9.8*u,f.setXYZ(v,f.getX(v)+Te.dv[v*3]*u,Math.max(-.1,f.getY(v)+Te.dv[v*3+1]*u),f.getZ(v)+Te.dv[v*3+2]*u);f.needsUpdate=!0,Te.drops.material.opacity=.9*(1-a(.5,1.1,Te.dropT)),Te.dropT>1.2&&(Te.drops.visible=!1)}}let ps=[{name:"matin",top:"#79b0dc",horizon:"#f4e7cf",fog:"#e9e0cb",sun:"#fff0d2",sunI:1.35,el:17,az:22,hs:"#d4e5f0",hg:"#a29579",hI:.75,deep:"#2e6e8e",shallow:"#4f97ab",line:"#eef7f4",night:0},{name:"apr\xE8s-midi",top:"#5a9fdc",horizon:"#dcecf4",fog:"#d4e5ee",sun:"#ffffff",sunI:1.45,el:52,az:95,hs:"#d8e9f5",hg:"#9a9078",hI:.8,deep:"#276a8f",shallow:"#47a2b9",line:"#f2fbfb",night:0},{name:"soir dor\xE9",top:"#6c8cc4",horizon:"#ffc489",fog:"#f1c398",sun:"#ffb870",sunI:1.25,el:7,az:150,hs:"#f2c9a6",hg:"#7a6658",hI:.7,deep:"#3a5878",shallow:"#b98266",line:"#ffe4bd",night:0},{name:"nuit",top:"#0a1430",horizon:"#26365c",fog:"#1c2948",sun:"#a8bce6",sunI:.38,el:38,az:125,hs:"#3a4d7c",hg:"#151a26",hI:.5,deep:"#0f2238",shallow:"#1b3553",line:"#7891bd",night:1}],Hs=0,Le={},ms={};function fl(u,p){for(let E of["top","horizon","fog","sun","hs","hg","deep","shallow","line"])(p[E]||(p[E]=new te)).set(u[E]);let f=u.el*Math.PI/180,v=u.az*Math.PI/180;(p.dir||(p.dir=new k)).set(Math.cos(f)*Math.cos(v),Math.sin(f),Math.cos(f)*Math.sin(v)),p.sunI=u.sunI,p.hI=u.hI,p.night=u.night}fl(ps[0],Le),fl(ps[0],ms);let Td=new te("#ffffff"),wd=new te("#6d7aa6"),Ad=new te("#ffd2a8"),Rd=new te("#0d1222");function Cd(u){let p=1-Math.exp(-u*1.2);for(let E of["top","horizon","fog","sun","hs","hg","deep","shallow","line"])Le[E].lerp(ms[E],p);Le.dir.lerp(ms.dir,p).normalize(),Le.sunI=o(Le.sunI,ms.sunI,p),Le.hI=o(Le.hI,ms.hI,p),Le.night=o(Le.night,ms.night,p),pe.top.value.copy(Le.top),pe.horizon.value.copy(Le.horizon),pe.sunDir.value.copy(Le.dir),pe.sunColor.value.copy(Le.sun),pe.night.value=Le.night,Xt.fog.color.copy(Le.fog),Xt.fog.near=o(150,70,Le.night),Xt.fog.far=o(720,480,Le.night),Qt.deep.value.copy(Le.deep),Qt.shallow.value.copy(Le.shallow),Qt.lineCol.value.copy(Le.line),Qt.skyCol.value.copy(Le.horizon).lerp(Le.top,.3),Qt.fogColor.value.copy(Le.fog),Qt.fogNear.value=Xt.fog.near,Qt.fogFar.value=Xt.fog.far,Qt.sunDir.value.copy(Le.dir),Qt.sunColor.value.copy(Le.sun),ne.color.copy(Le.sun),ne.intensity=Le.sunI,ne.position.copy(ne.target.position).addScaledVector(Le.dir,700),me.color.copy(Le.hs),me.groundColor.copy(Le.hg),me.intensity=Le.hI,be.material.opacity=a(.4,1,Le.night)*.9;let f=ps[Hs].name==="soir dor\xE9",v=a(.15,.9,Le.night)+(f?.25:0)*(1-Le.night);for(let E of _i)E.emissiveIntensity=v*1.05;for(let E of uh)E.material.opacity=v*.9;for(let E of sl)E.material.opacity=v*.55;At.color.setHex(ft).lerp(Rd,Le.night*.5);for(let E of ul)E.material.color.copy(Td).lerp(wd,Le.night),f&&E.material.color.lerp(Ad,.35*(1-Le.night))}class Pd{constructor(){let p=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=p.createGain(),this.master.gain.value=0;let f=p.createDynamicsCompressor();f.threshold.value=-18,f.ratio.value=3,this.master.connect(f),f.connect(p.destination),this.master.gain.linearRampToValueAtTime(.9,p.currentTime+3),this.sfx=p.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master);let v=p.sampleRate*6;this.pink=p.createBuffer(2,v,p.sampleRate),this.brown=p.createBuffer(2,v,p.sampleRate);for(let x=0;x<2;x++){let S=this.pink.getChannelData(x),A=this.brown.getChannelData(x),U=0,B=0,I=0,H=0,$=0,Q=0,ut=0,mt=0;for(let Pt=0;Pt<v;Pt++){let Rt=Math.random()*2-1;U=.99886*U+Rt*.0555179,B=.99332*B+Rt*.0750759,I=.969*I+Rt*.153852,H=.8665*H+Rt*.3104856,$=.55*$+Rt*.5329522,Q=-.7616*Q-Rt*.016898,S[Pt]=(U+B+I+H+$+Q+ut+Rt*.5362)*.11,ut=Rt*.115926,mt=(mt+.02*Rt)/1.02,A[Pt]=mt*3.5}}this.surf(-.7),this.surf(.7),this.wash=this.loop(this.pink,"bandpass",900,.7,0),this.washG=this.wash.g;let E=this.loop(this.pink,"bandpass",500,.6,.03);this.windG=E.g;let b=p.createOscillator();b.frequency.value=.06;let C=p.createGain();C.gain.value=260,b.connect(C),C.connect(E.f.frequency),b.start(),this.lapBoost=1,this.lapLoop(),this.gullTimer(),this.halyardLoop()}loop(p,f,v,E,b){let C=this.ctx,x=C.createBufferSource();x.buffer=p,x.loop=!0;let S=C.createBiquadFilter();S.type=f,S.frequency.value=v,S.Q.value=E;let A=C.createGain();return A.gain.value=b,x.connect(S),S.connect(A),A.connect(this.master),x.start(0,Math.random()*5),{s:x,f:S,g:A}}surf(p){let f=this.ctx,{g:v,f:E}=this.loop(this.brown,"lowpass",420,.5,.05);v.disconnect();let b=f.createStereoPanner();b.pan.value=p,v.connect(b),b.connect(this.master);let C=()=>{let x=f.currentTime,S=n(2.2,3.5),A=n(3.5,6);v.gain.cancelScheduledValues(x),v.gain.setValueAtTime(v.gain.value,x),v.gain.linearRampToValueAtTime(n(.16,.3),x+S),v.gain.linearRampToValueAtTime(n(.04,.07),x+S+A),E.frequency.setValueAtTime(380,x),E.frequency.linearRampToValueAtTime(n(520,700),x+S),E.frequency.linearRampToValueAtTime(360,x+S+A),setTimeout(C,(S+A+n(.2,2))*1e3)};setTimeout(C,n(0,3e3))}lapLoop(){let p=this.ctx,f=()=>{let v=p.currentTime+.02,E=p.createBufferSource();E.buffer=this.pink;let b=p.createBiquadFilter();b.type="bandpass",b.frequency.value=n(380,1100),b.Q.value=n(.8,2);let C=p.createGain(),x=n(.05,.14)*this.lapBoost;C.gain.setValueAtTime(0,v),C.gain.linearRampToValueAtTime(x,v+n(.03,.08)),C.gain.exponentialRampToValueAtTime(5e-4,v+n(.25,.6));let S=p.createStereoPanner();S.pan.value=n(-.85,.85),E.connect(b),b.connect(C),C.connect(S),S.connect(this.master),E.start(v,n(0,5),.8),setTimeout(f,n(160,900))};f()}gullTimer(){let p=()=>{this.onGull&&this.onGull(),setTimeout(p,n(4500,13e3))};setTimeout(p,2500)}gull(p=0,f=.15){let v=this.ctx,E=v.createStereoPanner();E.pan.value=r(p,-1,1),E.connect(this.sfx);let b=v.createBiquadFilter();b.type="highpass",b.frequency.value=650,b.connect(E);let C=1+Math.floor(Math.random()*5),x=1050+Math.random()*450,S=v.currentTime+.03;for(let A=0;A<C;A++){let U=A===0&&Math.random()<.65,B=U?.42+Math.random()*.22:.15+Math.random()*.08,I=x*(U?.72:.88),H=x*(U?1.32:1.22),$=x*(U?.78:.85),Q=v.createOscillator();Q.type="sawtooth";let ut=v.createOscillator();ut.type="triangle",[[Q,1],[ut,2.02]].forEach(([jt,bt])=>{jt.frequency.setValueAtTime(I*bt,S),jt.frequency.linearRampToValueAtTime(H*bt,S+B*.3),jt.frequency.exponentialRampToValueAtTime($*bt,S+B)});let mt=v.createOscillator();mt.frequency.value=32+Math.random()*12;let Pt=v.createGain();Pt.gain.value=U?55:30,mt.connect(Pt),Pt.connect(Q.frequency);let Rt=v.createBiquadFilter();Rt.type="bandpass",Rt.frequency.value=1900+Math.random()*500,Rt.Q.value=1.3;let ot=v.createGain();ot.gain.setValueAtTime(0,S),ot.gain.linearRampToValueAtTime(f,S+.03),ot.gain.setValueAtTime(f*.85,S+B*.6),ot.gain.exponentialRampToValueAtTime(5e-4,S+B);let Lt=v.createGain();Lt.gain.value=.4,ut.connect(Lt),Lt.connect(Rt),Q.connect(Rt),Rt.connect(ot),ot.connect(b),[Q,ut,mt].forEach(jt=>{jt.start(S),jt.stop(S+B+.05)}),S+=B+.05+Math.random()*.09}}tink(p,f){let v=this.ctx,E=v.currentTime+.01,b=n(2300,3900),C=v.createStereoPanner();C.pan.value=p,C.connect(this.sfx);for(let[x,S,A]of[[1,1,.5],[2.76,.4,.25],[5.4,.15,.12]]){let U=v.createOscillator();U.frequency.value=b*x;let B=v.createGain();B.gain.setValueAtTime(f*S,E),B.gain.exponentialRampToValueAtTime(3e-4,E+A),U.connect(B),B.connect(C),U.start(E),U.stop(E+A+.05)}}halyardLoop(){let p=()=>{let f=1+Math.floor(n(0,3)),v=n(-.8,.8),E=n(.012,.035);for(let b=0;b<f;b++)setTimeout(()=>this.tink(v,E),b*n(140,380));setTimeout(p,n(2500,8e3))};setTimeout(p,1500)}bell(){let p=this.ctx;[0,.42].forEach((f,v)=>{let E=p.currentTime+f,b=v?1040:1046;for(let[C,x,S]of[[1,.22,2.6],[2,.12,1.8],[2.42,.08,1.4],[3,.06,1.1],[4.16,.04,.8],[5.43,.03,.6]]){let A=p.createOscillator();A.frequency.value=b*C;let U=p.createGain();U.gain.setValueAtTime(0,E),U.gain.linearRampToValueAtTime(x,E+.005),U.gain.exponentialRampToValueAtTime(2e-4,E+S),A.connect(U),U.connect(this.sfx),A.start(E),A.stop(E+S+.05)}})}bump(p){let f=this.ctx,v=f.currentTime,E=f.createOscillator();E.type="sine",E.frequency.setValueAtTime(110,v),E.frequency.exponentialRampToValueAtTime(55,v+.25);let b=f.createGain();b.gain.setValueAtTime(.25*p,v),b.gain.exponentialRampToValueAtTime(5e-4,v+.35),E.connect(b),b.connect(this.sfx),E.start(v),E.stop(v+.4);let C=f.createBufferSource();C.buffer=this.pink;let x=f.createBiquadFilter();x.type="lowpass",x.frequency.value=500;let S=f.createGain();S.gain.setValueAtTime(.3*p,v),S.gain.exponentialRampToValueAtTime(5e-4,v+.3),C.connect(x),x.connect(S),S.connect(this.sfx),C.start(v,n(0,4),.4)}splash(p,f){let v=this.ctx,E=v.currentTime,b=v.createStereoPanner();b.pan.value=r(p,-1,1),b.connect(this.sfx);let C=v.createBufferSource();C.buffer=this.pink;let x=v.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(1400,E),x.frequency.exponentialRampToValueAtTime(500,E+.25),x.Q.value=.9;let S=v.createGain();S.gain.setValueAtTime(0,E),S.gain.linearRampToValueAtTime(.5*f,E+.01),S.gain.exponentialRampToValueAtTime(5e-4,E+.45),C.connect(x),x.connect(S),S.connect(b),C.start(E,n(0,4),.5);let A=v.createOscillator();A.type="sine",A.frequency.setValueAtTime(520,E),A.frequency.exponentialRampToValueAtTime(140,E+.12);let U=v.createGain();U.gain.setValueAtTime(.18*f,E),U.gain.exponentialRampToValueAtTime(5e-4,E+.18),A.connect(U),U.connect(b),A.start(E),A.stop(E+.2)}setMotion(p){let f=this.ctx.currentTime;this.washG.gain.setTargetAtTime(Math.min(Math.abs(p)/5.5,1)*.22,f,.3),this.windG.gain.setTargetAtTime(.03+Math.min(Math.abs(p)/6,1)*.03,f,.5)}mute(p){let f=this.ctx.currentTime;this.master.gain.cancelScheduledValues(f),this.master.gain.setTargetAtTime(p?0:.9,f,.3)}}let rn=null,$i=!1,yi={left:!1,right:!1,up:!1,down:!1},bo={ArrowLeft:"left",KeyA:"left",KeyQ:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",KeyZ:"up",ArrowDown:"down",KeyS:"down"},vi=!1;addEventListener("keydown",u=>{if(bo[u.code]){yi[bo[u.code]]=!0,u.preventDefault();return}if(!vi){(u.code==="Enter"||u.code==="Space")&&!i("#go").disabled&&(u.preventDefault(),Ro());return}if(u.repeat)return;let p=(u.key||"").toLowerCase();u.code==="Space"?(u.preventDefault(),Id()):p==="f"?Oh():p==="c"?Ch():p==="t"?Ph():p==="m"?Lh():p==="h"?Ih():p==="p"&&document.body.classList.toggle("photo")}),addEventListener("keyup",u=>{bo[u.code]&&(yi[bo[u.code]]=!1)}),addEventListener("blur",()=>{for(let u in yi)yi[u]=!1}),document.querySelectorAll("#touch button").forEach(u=>{let p=u.dataset.k;u.addEventListener("pointerdown",f=>{f.preventDefault(),yi[p]=!0,u.setPointerCapture(f.pointerId)});for(let f of["pointerup","pointercancel","pointerleave"])u.addEventListener(f,()=>yi[p]=!1)}),matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");let Ir=0,Ld=["cam\xE9ra : suivi","cam\xE9ra : de haut","cam\xE9ra : fl\xE2nerie"];function Ch(){Ir=(Ir+1)%3,zh(Ld[Ir])}function Ph(){Hs=(Hs+1)%ps.length,fl(ps[Hs],ms),i("#bTime").textContent=ps[Hs].name,zh(ps[Hs].name)}function Lh(){$i=!$i,rn&&rn.mute($i),i("#bSound").textContent=$i?"son : non":"son : oui"}let To=!0;function Ih(){To=!To,i("#help").style.opacity=To?1:0}function Id(){rn&&!$i&&rn.bell(),zs(gt.x,gt.z,1,7,2.2,.6)}let dl=document.documentElement,Dh=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);function Uh(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}let Nh=window.top!==window.self,Fh=!1;function Oh(){try{if(Nh){window.parent.postMessage({cfl:"fs-toggle"},"*"),Gt.focus({preventScroll:!0});return}Uh()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):Dh?(dl.requestFullscreen||dl.webkitRequestFullscreen).call(dl):window.top!==window.self&&window.open(location.href,"_blank")}catch{}Gt.focus({preventScroll:!0})}function wo(){let u=Uh()||Fh;i("#bFull").textContent=u?"quitter plein \xE9cran":"plein \xE9cran",Gt.style.touchAction=Nh&&!u?"pan-y":"none"}wo(),document.addEventListener("fullscreenchange",wo),document.addEventListener("webkitfullscreenchange",wo),!Dh&&window.top===window.self&&(i("#bFull").style.display="none"),i("#bFull").onclick=Oh,i("#bCam").onclick=()=>{Ch(),Gt.focus({preventScroll:!0})},i("#bTime").onclick=()=>{Ph(),Gt.focus({preventScroll:!0})},i("#bSound").onclick=()=>{Lh(),Gt.focus({preventScroll:!0})};let Bh=null;function zh(u){let p=i("#toast");p.textContent=u,p.style.opacity=1,clearTimeout(Bh),Bh=setTimeout(()=>p.style.opacity=0,1400)}let ks=null,pl=0,ml=0,Ji=1;Gt.addEventListener("pointerdown",u=>{ks={x:u.clientX,y:u.clientY},Gt.focus({preventScroll:!0})}),addEventListener("pointermove",u=>{ks&&(pl-=(u.clientX-ks.x)*.006,ml=r(ml+(u.clientY-ks.y)*.004,-.35,.9),ks={x:u.clientX,y:u.clientY})}),addEventListener("pointerup",()=>ks=null),Gt.addEventListener("wheel",u=>{u.preventDefault(),Ji=r(Ji*Math.exp(u.deltaY*.001),.45,2.6)},{passive:!1});let gl=[{n:"Caf\xE9 du Port",s:"au bout du vieux port, au pied du pont du 8 Mai 1945",x:74,z:8,r:22},{n:"Quai du 11 Novembre 1918",s:"La Trinitaine, Monbana, la Mie C\xE2line\u2026",x:50,z:-16,r:16},{n:"Le vieux port",s:"l\xE0 o\xF9 dorment les bateaux de p\xEAche",x:0,z:35,r:22},{n:"Quai Leray",s:"L\u2019Amphitrite, Causette, Quai 34, Le Cadran\u2026",x:-80,z:26,r:24},{n:"Quai du Commandant l\u2019Herminier",s:"Fish & Chips, Moody Bar, L\u2019Autre Quai",x:-25,z:62,r:14},{n:"Place du M\xF4le",s:"le goulet entre les deux quais",x:-182,z:88,r:16},{n:"H\xF4tel Beau Soleil",s:"au bout du Quai Leray",x:-305,z:62,r:18},{n:"La Fraiseraie",s:"glaces et sorbets, Place du Petit Nice",x:-352,z:74,r:14},{n:"Promenade sur pilotis",s:"le chemin de bois jusqu\u2019au ch\xE2teau",x:-372,z:88,r:16},{n:"Ch\xE2teau de Pornic",s:"la forteresse des seigneurs de Retz",x:-392,z:135,r:22},{n:"Plage du Ch\xE2teau",s:"sable dor\xE9 au pied des remparts",x:-450,z:205,r:26},{n:"Corniche de Gourmalon",s:"pins parasols et villas",x:-240,z:150,r:24},{n:"Vers le large",s:"\u2026 mais aujourd\u2019hui, on reste au port",x:-430,z:300,r:34}],_l=null,Hh=null;function kh(u){let p=i("#place");p.querySelector(".n").textContent=u.n,p.querySelector(".s").textContent=u.s,p.style.opacity=1,clearTimeout(Hh),Hh=setTimeout(()=>p.style.opacity=0,3800)}let Gh=Math.atan2(-1,.15);function Ao(u,p,f){return .07*Math.sin(.35*u+1.1*f)+.05*Math.sin(.27*p-.9*f+.05*u)+.035*Math.sin(.6*(u+p)+1.7*f)}let Vh=0;function Dd(u,p){let f=(yi.right?1:0)-(yi.left?1:0);gt.steer=o(gt.steer,f,1-Math.exp(-u*5)),yi.up&&(gt.sail=Math.min(1,gt.sail+u*.55)),yi.down&&(gt.sail=Math.max(-.25,gt.sail-u*.7));let v=m(Gh-gt.heading),E=gt.sail>0?a(.45,1.3,Math.abs(v)):0,b=gt.sail>0?gt.sail*5.6*(.62+.38*E):gt.sail*4.5;gt.speed=o(gt.speed,b,1-Math.exp(-u*.55));let C=(.28+.5*Math.min(Math.abs(gt.speed)/3.5,1))*Math.sign(gt.speed||1);gt.heading=m(gt.heading+gt.steer*C*u);let x=gt.x+Math.cos(gt.heading)*gt.speed*u,S=gt.z+Math.sin(gt.heading)*gt.speed*u,A=0;for(let I=0;I<2;I++){let H=pt(rt,x,S),$=ht(rt,x,S),ut=x<-340&&x>-425&&S>50&&S<160?5.5:3.2;if(!$||H.d<ut){let mt=x-H.qx,Pt=S-H.qz,Rt=Math.hypot(mt,Pt)||1;$||(mt=-mt,Pt=-Pt),x=H.qx+mt/Rt*ut,S=H.qz+Pt/Rt*ut,A=Math.max(A,Math.abs(gt.speed))}}S>330&&(S=330,A=Math.max(A,.3)),x<-540&&(x=-540,A=Math.max(A,.3));for(let I of Ai){let H=-I.obj.rotation.y,$=Math.cos(H),Q=Math.sin(H),ut=I.obj.position.x,mt=I.obj.position.z,Pt=x-ut,Rt=S-mt,ot=r(Pt*$+Rt*Q,-I.hl,I.hl),Lt=Pt-$*ot,jt=Rt-Q*ot,bt=Math.hypot(Lt,jt),ae=I.hb+1.75;bt<ae&&bt>1e-4&&(x=ut+$*ot+Lt/bt*ae,S=mt+Q*ot+jt/bt*ae,A=Math.max(A,Math.abs(gt.speed)*.8),I.kick=(I.kick||0)+.6)}A>.6&&(gt.speed*=.55,rn&&!$i&&p-Vh>.6&&(rn.bump(r(A/4,.2,1)),Vh=p)),gt.x=x,gt.z=S,gt.roll=o(gt.roll,-gt.steer*Math.abs(gt.speed)*.035-Math.sign(v)*E*gt.sail*.09,1-Math.exp(-u*2));let U=gt.sail<=0?0:-Math.sign(v)*o(.12,1.25,a(.4,Math.PI,Math.abs(v)));gt.boomA=o(gt.boomA,U,1-Math.exp(-u*1.6)),gt.hoist=o(gt.hoist,gt.sail>0?.4+.6*gt.sail:.12,1-Math.exp(-u*1.4));let B=gt.sail>0?(1-E)*.9+.08:.35;return{fill:gt.sail>0?E*(.35+.65*gt.sail):0,flap:B,rel:v}}St();{let u=0;re.forEach(b=>u+=b.length);let p=new Float32Array(u),f=0;re.forEach(b=>{p.set(b,f),f+=b.length});let v=new Pe;v.setAttribute("position",new ln(p,3));let E=new Wi(v,At);E.frustumCulled=!1,Xt.add(E)}let xl=0,Dr=new k(30,30,60),yl=new k(110,8,14);$t.position.copy(Dr);let Ud=new Ka;function Ro(){if(!vi){vi=!0,i("#intro").style.opacity=0,setTimeout(()=>i("#intro").remove(),1300);try{rn=new Pd,$i&&rn.mute(!0),rn.onGull=()=>{let u=xo.filter(b=>!b.perched),f=u[Math.floor(Math.random()*u.length)].obj.position.clone().sub($t.position),v=f.length(),E=new k().setFromMatrixColumn($t.matrixWorld,0);rn.gull(f.normalize().dot(E),.2*r(35/v,.18,1)),Math.random()<.3&&setTimeout(()=>rn.gull(n(-.8,.8),.06),n(500,1500))}}catch(u){console.warn("audio",u)}Gt.focus({preventScroll:!0}),setTimeout(()=>{To&&Ih()},25e3),setTimeout(()=>kh(gl[0]),1200),_l=gl[0]}}i("#go").onclick=Ro;let Wh=!1;addEventListener("message",u=>{if(u.source!==window.parent||!u.data||typeof u.data.cfl!="string")return;let p=u.data.cfl;if(p==="start"){if(Gt.focus({preventScroll:!0}),vi)return;let f=i("#go");f&&!f.disabled?Ro():Wh=!0}else p==="fs-on"||p==="fs-off"?(Fh=p==="fs-on",wo(),Gt.focus({preventScroll:!0})):p==="hidden"?rn&&rn.ctx.state==="running"&&rn.ctx.suspend():p==="visible"&&rn&&rn.ctx.state!=="running"&&rn.ctx.resume()}),["pointerdown","keydown"].forEach(u=>addEventListener(u,()=>{rn&&rn.ctx.state==="suspended"&&!document.hidden&&rn.ctx.resume()},!0)),addEventListener("pointerdown",()=>{document.activeElement!==Gt&&Gt.focus({preventScroll:!0})},!0);let Co=0;function Xh(){let u=Math.min(Ud.getDelta(),.05);qh(u),oe.render(Xt,$t),window.__fpsN=(window.__fpsN||0)+1,Co>(window.__fpsT||0)+2&&(window.__fps=window.__fpsN/2,window.__fpsN=0,window.__fpsT=Co),requestAnimationFrame(Xh)}window.__sim=u=>{for(let p=0;p<u*30;p++)qh(1/30)};let Nd=new k,ux=new k;function qh(u){Co+=u;let p=Co;Qt.time.value=p,Cd(u);let f={fill:0,flap:.3,rel:0};vi&&(f=Dd(u,p));let v=Ao(gt.x,gt.z,p);gt.pitch=o(gt.pitch,(Ao(gt.x+Math.cos(gt.heading)*2,gt.z+Math.sin(gt.heading)*2,p)-Ao(gt.x-Math.cos(gt.heading)*2,gt.z-Math.sin(gt.heading)*2,p))*.25,.1),Rn.position.set(gt.x,v-.05,gt.z),Rn.rotation.order="YXZ",Rn.rotation.set(gt.roll+Math.sin(p*.9)*.015,-gt.heading,gt.pitch),Bs.rotation.y=gt.boomA,xd(f.fill,f.flap,p),Rn.userData.tiller.rotation.y=gt.steer*.5;{let S=_o.geometry.attributes.position,A=m(Gh+Math.PI-gt.heading);_o.rotation.y=-A;for(let U=0;U<S.count;U++){let B=S.getX(U);S.setZ(U,Math.sin(p*8-B*5)*.08*B)}S.needsUpdate=!0}if(vi&&Math.abs(gt.speed)>.5)for(gt.wakeAcc=(gt.wakeAcc||0)+u*Math.abs(gt.speed);gt.wakeAcc>2.2;){gt.wakeAcc-=2.2;let S=Math.cos(gt.heading),A=Math.sin(gt.heading);zs(gt.x-S*2.7,gt.z-A*2.7,.45,1.6,2.4,.32);for(let U of[-1,1])zs(gt.x+S*1.4-A*U*1,gt.z+A*1.4+S*U*1,.22,1.1,1.3,.3)}if(e()<u*.6&&Ai.length){let S=Ai[Math.floor(e()*Ai.length)];zs(S.obj.position.x+n(-2,2),S.obj.position.z+n(-2,2),.4,2,3,.25)}for(let S of yo){if(!S.m.visible)continue;S.life+=u;let A=S.life/S.max;if(A>=1){S.m.visible=!1;continue}S.m.scale.setScalar(S.s0+S.grow*A),S.m.material.opacity=S.op*(1-A)*(1-A)}for(let S of Ai){let A=S.obj;S.kick=(S.kick||0)*Math.exp(-u*1.5),A.position.y=Ao(S.x,S.z,p)-(S.buoy?0:.02),S.buoy||(A.rotation.order="YXZ",A.rotation.y=-(S.rot+Math.sin(p*.13+S.ph)*.06),A.rotation.x=Math.sin(p*.8+S.ph)*.03+Math.sin(p*3)*.03*S.kick,A.rotation.z=Math.sin(p*.6+S.ph*2)*.015)}for(let S of xo){let A=S.obj;if(S.perched){A.rotation.y+=Math.sin(p*.5+S.ph)*.002,A.children[1].position.y=.1+(Math.sin(p*2.1+S.ph)>.92?.06:0);continue}let U=p*S.w+S.ph,B=S.cx+Math.cos(U)*S.rx,I=S.cz+Math.sin(U)*S.rz,H=S.y+Math.sin(U*2.3)*2,$=-Math.sin(U)*S.rx*S.w,Q=Math.cos(U)*S.rz*S.w;A.position.set(B,H,I),A.rotation.order="YXZ",A.rotation.y=-Math.atan2(Q,$),A.rotation.x=-Math.sign(S.w)*.35;let mt=Math.sin(p*.35+S.ph*3)>-.1?Math.sin(p*1.5+S.flapPh)*.05+.08:Math.sin(p*9+S.flapPh)*.55;A.userData.wings.forEach(({pv:Pt,w2:Rt,s:ot})=>{Pt.rotation.x=-ot*mt,Rt.rotation.x=-ot*mt*.6})}Ed(u,p),bd(u,p),ci.userData.spin.rotation.y=p*.45,ci.userData.spin.children.forEach(S=>{S.userData.ph!==void 0&&(S.position.y=1.6+Math.sin(p*2.2+S.userData.ph)*.35)});for(let S of ul)S.userData.a+=S.userData.v*u,S.position.x=-200+Math.cos(S.userData.a)*S.userData.r,S.position.z=100+Math.sin(S.userData.a)*S.userData.r;for(let S of sl){let[A,U]=S.userData.src,B=$t.position.x-A,I=$t.position.z-U,H=Math.atan2(B,I);S.rotation.set(-Math.PI/2,H,0,"YXZ");let $=Math.hypot(B,I)||1;S.position.set(A+B/$*8.5,.06,U+I/$*8.5)}let E=Nd.set(Math.cos(gt.heading),0,Math.sin(gt.heading)),b=new k(gt.x,1.8,gt.z),C;if(vi){let S,A,U=Math.atan2(E.z,E.x)+Math.PI+pl;if(Ir===0?(S=16*Ji,A=6.2*Ji):Ir===1?(S=34*Ji,A=24*Ji):(S=22*Ji,A=7*Ji,U=p*.06+pl),A<18)for(let B of[0,.35,-.35,.7,-.7,1.05,-1.05]){let I=U+B;if(Dt(gt.x+Math.cos(I)*S,gt.z+Math.sin(I)*S)<-1.5){U=I;break}}if(C=new k(gt.x+Math.cos(U)*S,Math.max(2.2,A*(1+ml*1.6)),gt.z+Math.sin(U)*S),C.y<18){for(let B=0;B<6&&Dt(C.x,C.z)>-1.5&&Math.hypot(C.x-gt.x,C.z-gt.z)>9;B++)C.x=o(C.x,gt.x,.25),C.z=o(C.z,gt.z,.25);Dt(C.x,C.z)>-1.5&&(C.y=Math.max(C.y,13))}C.y=Math.max(C.y,kt(C.x,C.z).h+2.5),b.addScaledVector(E,3)}else{xl+=u;let S=xl*.05+3.6;C=new k(70+Math.cos(S)*55,24+Math.sin(xl*.1)*4,10+Math.sin(S)*45),b.set(105,7,12)}let x=1-Math.exp(-u*(vi?2.6:1.2));if(Dr.lerp(C,x),yl.lerp(b,x),window.__camOverride&&(Dr.copy(window.__camOverride[0]),yl.copy(window.__camOverride[1])),$t.position.copy(Dr),$t.lookAt(yl),Et.position.copy($t.position),be.position.copy($t.position),rn&&rn.setMotion(gt.speed),vi)for(let S of gl)Math.hypot(gt.x-S.x,gt.z-S.z)<S.r&&_l!==S&&(_l=S,kh(S));{let S=gt.sail<=0?0:Math.ceil(gt.sail*4-1e-6);document.querySelectorAll("#sail .bar i").forEach((A,U)=>A.classList.toggle("on",U<S)),i("#sail").firstChild.textContent=gt.sail<0?"en arri\xE8re ":"voile "}}requestAnimationFrame(Xh),i("#go").disabled=!1,i("#loading").textContent="Mettez le son, c\u2019est mieux.",Wh&&Ro(),window.__ready=!0,window.__tp=(u,p,f,v)=>{gt.x=u,gt.z=p,gt.heading=f,v||(gt.sail=0,gt.speed=0),Dr.set(u-Math.cos(f)*14,6,p-Math.sin(f)*14)},window.__info=()=>({calls:oe.info.render.calls,tris:oe.info.render.triangles,geos:oe.info.memory.geometries,tex:oe.info.memory.textures,boats:Ai.length,signs:fs.length}),window.__signs=fs,window.__jump=()=>{Te.next=0},window.__cam=(u,p,f,v,E,b)=>{window.__camOverride=[new k(u,p,f),new k(v,E,b)]}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
