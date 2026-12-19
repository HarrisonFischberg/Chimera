var Hm=Object.defineProperty;var ye=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Wm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},bl=(i,e)=>{for(var t in e)Hm(i,t,{get:e[t],enumerable:!0})};var _h,wh=ye(()=>{_h={Deer:["Velvet alto","female",14,-.08,5.1],Fox:["Bright tenor","male",10,.46,5.7],Rabbit:["Flute soprano","female",7,.5,6.2],Bear:["Dark bass","male",18,-.64,4.3],Panda:["Soft baritone","male",9,-.44,4.9],Koala:["Mellow alto","female",8,-.39,4.6],Cat:["Silky soprano","female",19,.26,5.9],Dog:["Open tenor","male",12,.18,5.3],Wolf:["Low tremolo","male",29,-.32,4.8],Lion:["Bold baritone","male",23,.2,4.6],Tiger:["Sharp tenor","male",16,.67,5.6],Cow:["Round contralto","female",19,-.6,4.4],Pig:["Reedy alto","female",13,.67,6.1],Horse:["Folk tenor","male",21,-.06,5.4],Sheep:["Flutter soprano","female",31,.09,6.7],Goat:["Rustic tenor","male",33,.45,6.4],Giraffe:["Lyrical soprano","female",24,.19,5.4],Raccoon:["Nasal tenor","male",6,.7,6.3],Mouse:["Bell soprano","female",5,.82,6.8],Otter:["Smooth tenor","male",7,-.17,5.2]}});async function vh(i,e,t,n,r,s){let o=i.getContext("2d",{alpha:!1}),a=await createImageBitmap(await(await fetch("./cast/portraits.webp")).blob()),l=Object.keys(_h),c=new FontFace("Studio",'url("./dm.woff2")');await c.load(),self.fonts.add(c);let u=["#73f1c8","#ffb874"],d="#f5f7fb",h="#adb3c1",f=s.roles.filter(E=>s.players[E]?.program!==-2),{sin:p,cos:m,PI:g}=Math,y=(E,P,A)=>{o.beginPath(),o.arc(E,P,A,0,g*2)};function _(E,P,A,D,U,K){let J=l.indexOf(E),ie=a.width/5;o.save(),y(P,A,D),o.clip(),o.globalAlpha=K,o.drawImage(a,J%5*ie,Math.floor(J/5)*ie,ie,ie,P-D,A-D,D*2,D*2),o.restore(),y(P,A,D+5),o.strokeStyle=U,o.lineWidth=2,o.stroke()}function x(E,P,A,D,U,K,J="center"){o.font="bold "+D+"px Studio, sans-serif",o.textAlign=J,o.textBaseline="middle",o.fillStyle=U,o.fillText(E,P,A,K)}let b=o.createLinearGradient(0,0,0,720);b.addColorStop(0,"#101423"),b.addColorStop(1,"#07090e");let v=[0,0],w=-1;return(E,P,A)=>{for(;w+1<e.length&&e[w+1][0]<=E;)w++;let D=e[w]?.[1]>=E?e[w]:null,U=D?s.parts[w]:null,K=E*(r||120)/60,J=P*(.65+.35*m(K*2*g));o.fillStyle=b,o.fillRect(0,0,1280,720),s.singers.forEach((ie,q)=>{let he=q?870:410,O=u[q],re=U&&U!==(q?"a":"b");v[q]+=((re?1:0)-v[q])*.4;let z=v[q],L=o.createRadialGradient(he,220,80,he,220,360);L.addColorStop(0,O),L.addColorStop(1,O+"00"),o.fillStyle=L,o.globalAlpha=.12+z*(.25+.12*J),o.fillRect(he-360,0,720,580),o.globalAlpha=1;let ge=95+z*(8+6*J);for(let Te=0;Te<88;Te++){let Ae=g*Te/44,Be=4+(5+z*22)*J*(1+p(4*Ae+K*2)*m(12*Ae-K));o.beginPath(),o.moveTo(he+(ge+12)*m(Ae),220+(ge+12)*p(Ae)),o.lineTo(he+(ge+12+Be)*m(Ae),220+(ge+12+Be)*p(Ae)),o.lineWidth=3,o.strokeStyle=O+(z>.5?"bd":"44"),o.stroke()}_(ie,he,220,ge,O,.65+.35*z),x(ie,he,386,31,O,310)}),x(t,48,46,26,d,740,"left"),x(n,1232,46,21,h,400,"right"),x(U==="harmony"?"HARMONY":U==="both"?"UNISON":"\xD7",640,220,U==="both"||U==="harmony"?17:38,d,130),x(D?.[2]||t,640,474,43,D?d:h,1140),f.length&&(o.fillStyle="#ffffff0c",o.fillRect(0,550,1280,154),f.forEach((ie,q)=>{let he=s.players[ie].name,O=640+240*(q-(f.length-1)/2);_(he,O-62,624,35+3*J,"#768090",1),x(ie.toUpperCase(),O-4,608,16,h,110,"left"),x(he,O-4,636,24,d,118,"left")})),o.fillStyle=u[0],o.fillRect(0,714,1280*E/A,6)}}var Sh=ye(()=>{wh()});function Gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oc(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function dd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=dd(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=dd(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oo(...i){let e=i.join(" ");e in Ah||(Ah[e]=!0,$e(...i))}function gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[n&255]+xt[n>>8&255]+xt[n>>16&255]+xt[n>>24&255]).toLowerCase()}function ve(i,e,t){return Math.max(e,Math.min(t,i))}function Sc(i,e){return(i%e+e)%e}function $m(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function os(i,e,t){return(1-t)*i+t*e}function jm(i,e,t,n){return os(i,e,1-Math.exp(-t*n))}function Zm(i,e=1){return e-Math.abs(Sc(i,e*2)-e)}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e0(i,e){return i+Math.random()*(e-i)}function t0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(Mh=i);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(i){return i*ss}function r0(i){return i*ls}function s0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function o0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function a0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ac(i,e){if(e.constructor===Float32Array)return i;let t=oa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mc(i,e){if(e.constructor===Float32Array)return i;let t=oa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function l0(){let i={enabled:!0,workingColorSpace:nc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Do&&(r.r=Gn(r.r),r.g=Gn(r.g),r.b=Gn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Do&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wc?ic:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nc]:{primaries:e,whitePoint:n,transfer:ic,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}function Ml(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Bl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ii.fromArray(i,s);let a=r.x*Math.abs(Ii.x)+r.y*Math.abs(Ii.y)+r.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Nh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function S0(i,e,t,n,r,s,o,a){let l;if(e.side===Jh?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===cc,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function Co(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,Ao),i.getVertexPosition(c,Mo);let u=S0(i,e,t,n,So,Ao,Mo,zh);if(u){let d=new T;ci.getBarycoord(zh,So,Ao,Mo,d),r&&(u.uv=ci.getInterpolatedAttribute(r,a,l,c,d,new Ve)),s&&(u.uv1=ci.getInterpolatedAttribute(s,a,l,c,d,new Ve)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,l,c,d,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new T,materialIndex:0};ci.getNormal(So,Ao,Mo,h.normal),u.face=h,u.barycoord=d}return u}function Ec(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}function Wh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function aa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Gh(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Gh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function wt(i){let e={};for(let t=0;t<i.length;t++){let n=aa(i[t]);for(let r in n)e[r]=n[r]}return e}function Gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function md(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function E0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function C0(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=md(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=E0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}var Zh,Kh,cc,Jh,Qh,uc,ed,hc,td,nd,Wl,Gl,ql,No,Xl,$l,Yl,jl,dc,id,rd,fc,pc,mc,gc,yc,xc,bc,_c,sd,Zl,rs,Kl,od,ad,ld,cd,ud,as,Uo,Bo,Jl,Ql,ec,tc,wc,$t,nc,ic,Do,Lo,hd,vc,sa,hr,rc,Ah,fr,Xm,ui,xt,Mh,ss,ls,Tc,Ve,Yt,T,_l,Th,Se,wl,Eh,Ch,Xt,Ji,ko,c0,zo,u0,Sl,pr,Ot,Ge,Qi,Qt,h0,d0,ri,fo,Dt,Rh,Ph,wn,Vo,f0,Ih,er,kn,po,es,p0,m0,Fh,Bh,Dh,Lh,g0,tr,Al,nn,Bi,pd,si,mo,qe,bt,cs,us,en,zn,Tl,Vn,nr,ir,Oh,El,Cl,Rl,Pl,Il,Fl,ci,Nt,Hn,tn,go,rr,sr,or,oi,ai,Pi,ts,yo,xo,Ii,Je,bo,y0,_n,Ho,Wo,hi,x0,ns,Dl,qn,b0,qt,Ll,ar,Lt,is,lt,mr,Go,St,_t,Ol,_0,w0,qo,v0,hs,Wn,Nl,_o,wo,Xo,$o,Uh,Fi,vo,kh,So,Ao,Mo,Ul,To,zh,Eo,ds,Yo,Vh,Hh,kl,zl,Vl,fs,ps,la,M0,T0,ms,di,jo,Zo,Ko,Jo,Ut,fi,Qo,ea,ta,gs,pi,na,ia,gd,ra,Po,Io,bn,ys,li,$h,Yh,mi,xs,bs,Cc,R0,Rc,P0,I0,F0,B0,D0,L0,O0,ac,ze,N1,rn,lc,jh,Fo,cr,ur,Hl,N0,U0,_s,Pc=ye(()=>{Zh=1,Kh=3,cc=0,Jh=1,Qh=1,uc=5,ed=100,hc=104,td=204,nd=205,Wl=0,Gl=1,ql=2,No=3,Xl=4,$l=5,Yl=6,jl=7,dc=0,id=1,rd=2,fc=1,pc=2,mc=3,gc=4,yc=5,xc=6,bc=7,_c=300,sd=302,Zl=1e3,rs=1001,Kl=1002,od=1006,ad=1008,ld=1009,cd=1015,ud=1023,as=2300,Uo=2301,Bo=2302,Jl=2303,Ql=2400,ec=2401,tc=2402,wc="",$t="srgb",nc="srgb-linear",ic="linear",Do="srgb",Lo=7680,hd=519,vc=35044,sa=35048,hr=2e3,rc=2001;Ah={},fr=null;Xm={[Wl]:Wl,[ql]:Yl,[Xl]:Xl,[No]:$l,[Gl]:Gl,[Yl]:ql,[jl]:jl,[$l]:No},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,ss=Math.PI/180,ls=180/Math.PI;Tc={DEG2RAD:ss,RAD2DEG:ls,generateUUID:gi,clamp:ve,euclideanModulo:Sc,mapLinear:$m,inverseLerp:Ym,lerp:os,damp:jm,pingpong:Zm,smoothstep:Km,smootherstep:Jm,randInt:Qm,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:r0,isPowerOfTwo:s0,ceilPowerOfTwo:o0,floorPowerOfTwo:fd,setQuaternionFromProperEuler:a0,normalize:Mc,denormalize:Ac},Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(d!==m||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*m;g<0&&(h=-h,f=-f,p=-p,m=-m,g=-g);let y=1-a;if(g<.9995){let _=Math.acos(g),x=Math.sin(_);y=Math.sin(y*_)/x,a=Math.sin(a*_)/x,l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+m*a}else{l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+m*a;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),h=l(n/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this.z=ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this.z=ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new T,Th=new Yt,Se=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=r[0],g=r[3],y=r[6],_=r[1],x=r[4],b=r[7],v=r[2],w=r[5],E=r[8];return s[0]=o*m+a*_+l*v,s[3]=o*g+a*x+l*w,s[6]=o*y+a*b+l*E,s[1]=c*m+u*_+d*v,s[4]=c*g+u*x+d*w,s[7]=c*y+u*b+d*E,s[2]=h*m+f*_+p*v,s[5]=h*g+f*x+p*w,s[8]=h*y+f*b+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*c-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(e,t)),this}rotate(e){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Se,Eh=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt=l0();ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=sc("canvas")),Ji.width=e.width,Ji.height=e.height;let r=Ji.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,zo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vl(r[o].image)):s.push(vl(r[o]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};u0=0,Sl=new T,pr=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rs,r=rs,s=od,o=ad,a=ud,l=ld,c=i.DEFAULT_ANISOTROPY,u=wc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=gi(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null;pr.DEFAULT_MAPPING=_c;pr.DEFAULT_ANISOTROPY=1;Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],m=l[2],g=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,b=(f+1)/2,v=(y+1)/2,w=(u+h)/4,E=(d+m)/4,P=(p+g)/4;return x>b&&x>v?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=w/n,s=E/n):b>v?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=w/r,s=P/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=E/s,r=P/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-m)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ve(this.x,e.x,t.x),this.y=ve(this.y,e.y,t.y),this.z=ve(this.z,e.z,t.z),this.w=ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ve(this.x,e,t),this.y=ve(this.y,e,t),this.z=ve(this.z,e,t),this.w=ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,d,h,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,h,f,p,m,g)}set(e,t,n,r,s,o,a,l,c,u,d,h,f,p,m,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=h,y[3]=f,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qi.setFromMatrixColumn(e,0).length(),s=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,d0)}lookAt(e,t,n){let r=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),ri.crossVectors(n,Dt),ri.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),ri.crossVectors(n,Dt)),ri.normalize(),fo.crossVectors(Dt,ri),r[0]=ri.x,r[4]=fo.x,r[8]=Dt.x,r[1]=ri.y,r[5]=fo.y,r[9]=Dt.y,r[2]=ri.z,r[6]=fo.z,r[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],y=n[14],_=n[3],x=n[7],b=n[11],v=n[15],w=r[0],E=r[4],P=r[8],A=r[12],D=r[1],U=r[5],K=r[9],J=r[13],ie=r[2],q=r[6],he=r[10],O=r[14],re=r[3],z=r[7],L=r[11],ge=r[15];return s[0]=o*w+a*D+l*ie+c*re,s[4]=o*E+a*U+l*q+c*z,s[8]=o*P+a*K+l*he+c*L,s[12]=o*A+a*J+l*O+c*ge,s[1]=u*w+d*D+h*ie+f*re,s[5]=u*E+d*U+h*q+f*z,s[9]=u*P+d*K+h*he+f*L,s[13]=u*A+d*J+h*O+f*ge,s[2]=p*w+m*D+g*ie+y*re,s[6]=p*E+m*U+g*q+y*z,s[10]=p*P+m*K+g*he+y*L,s[14]=p*A+m*J+g*O+y*ge,s[3]=_*w+x*D+b*ie+v*re,s[7]=_*E+x*U+b*q+v*z,s[11]=_*P+x*K+b*he+v*L,s[15]=_*A+x*J+b*O+v*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],y=e[15],_=l*f-c*h,x=a*f-c*d,b=a*h-l*d,v=o*f-c*u,w=o*h-l*u,E=o*d-a*u;return t*(m*_-g*x+y*b)-n*(p*_-g*v+y*w)+r*(p*x-m*v+y*E)-s*(p*b-m*w+g*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],y=e[15],_=t*a-n*o,x=t*l-r*o,b=t*c-s*o,v=n*l-r*a,w=n*c-s*a,E=r*c-s*l,P=u*m-d*p,A=u*g-h*p,D=u*y-f*p,U=d*g-h*m,K=d*y-f*m,J=h*y-f*g,ie=_*J-x*K+b*U+v*D-w*A+E*P;if(ie===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/ie;return e[0]=(a*J-l*K+c*U)*q,e[1]=(r*K-n*J-s*U)*q,e[2]=(m*E-g*w+y*v)*q,e[3]=(h*w-d*E-f*v)*q,e[4]=(l*D-o*J-c*A)*q,e[5]=(t*J-r*D+s*A)*q,e[6]=(g*b-p*E-y*x)*q,e[7]=(u*E-h*b+f*x)*q,e[8]=(o*K-a*D+c*P)*q,e[9]=(n*D-t*K-s*P)*q,e[10]=(p*w-m*b+y*_)*q,e[11]=(d*b-u*w-f*_)*q,e[12]=(a*A-o*U-l*P)*q,e[13]=(t*U-n*A+r*P)*q,e[14]=(m*x-p*v-g*_)*q,e[15]=(u*v-d*x+h*_)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,m=o*u,g=o*d,y=a*d,_=l*c,x=l*u,b=l*d,v=n.x,w=n.y,E=n.z;return r[0]=(1-(m+y))*v,r[1]=(f+b)*v,r[2]=(p-x)*v,r[3]=0,r[4]=(f-b)*w,r[5]=(1-(h+y))*w,r[6]=(g+_)*w,r[7]=0,r[8]=(p+x)*E,r[9]=(g-_)*E,r[10]=(1-(h+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Qi.set(r[0],r[1],r[2]).length(),a=Qi.set(r[4],r[5],r[6]).length(),l=Qi.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Qt.copy(this);let c=1/o,u=1/a,d=1/l;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=u,Qt.elements[5]*=u,Qt.elements[6]*=u,Qt.elements[8]*=d,Qt.elements[9]*=d,Qt.elements[10]*=d,t.setFromRotationMatrix(Qt),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=hr,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===hr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===rc)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hr,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===hr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===rc)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qi=new T,Qt=new Ge,h0=new T(0,0,0),d0=new T(1,1,1),ri=new T,fo=new T,Dt=new T,Rh=new Ge,Ph=new Yt,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f0=0,Ih=new T,er=new Yt,kn=new Ge,po=new T,es=new T,p0=new T,m0=new Yt,Fh=new T(1,0,0),Bh=new T(0,1,0),Dh=new T(0,0,1),Lh={type:"added"},g0={type:"removed"},tr={type:"childadded",child:null},Al={type:"childremoved",child:null},nn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new wn,n=new Yt,r=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Se}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(es,po,this.up):kn.lookAt(po,es,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(kn),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),tr.child=e,this.dispatchEvent(tr),tr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new T(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bi=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},mo={h:0,s:0,l:0};qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xt.workingColorSpace){if(e=Sc(e,1),t=ve(t,0,1),n=ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ml(o,s,e+1/3),this.g=Ml(o,s,e),this.b=Ml(o,s,e-1/3)}return Xt.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function n(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Xt.workingToColorSpace(bt.copy(this),e),Math.round(ve(bt.r*255,0,255))*65536+Math.round(ve(bt.g*255,0,255))*256+Math.round(ve(bt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.workingToColorSpace(bt.copy(this),t);let n=bt.r,r=bt.g,s=bt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xt.workingColorSpace){return Xt.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=$t){Xt.workingToColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,r=bt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(mo);let n=os(si.h,mo.h,t),r=os(si.s,mo.s,t),s=os(si.l,mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new qe;qe.NAMES=pd;cs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},en=new T,zn=new T,Tl=new T,Vn=new T,nr=new T,ir=new T,Oh=new T,El=new T,Cl=new T,Rl=new T,Pl=new Ot,Il=new Ot,Fl=new Ot,ci=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),en.subVectors(e,t),r.cross(en);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){en.subVectors(r,t),zn.subVectors(n,t),Tl.subVectors(e,t);let o=en.dot(en),a=en.dot(zn),l=en.dot(Tl),c=zn.dot(zn),u=zn.dot(Tl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Pl.setScalar(0),Il.setScalar(0),Fl.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pl,s.x),o.addScaledVector(Il,s.y),o.addScaledVector(Fl,s.z),o}static isFrontFacing(e,t,n,r){return en.subVectors(n,t),zn.subVectors(e,t),en.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),en.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;nr.subVectors(r,n),ir.subVectors(s,n),El.subVectors(e,n);let l=nr.dot(El),c=ir.dot(El);if(l<=0&&c<=0)return t.copy(n);Cl.subVectors(e,r);let u=nr.dot(Cl),d=ir.dot(Cl);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(nr,o);Rl.subVectors(e,s);let f=nr.dot(Rl),p=ir.dot(Rl);if(p>=0&&f<=p)return t.copy(s);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ir,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Oh.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Oh,a);let y=1/(g+m+h);return o=m*y,a=h*y,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),yo.subVectors(this.max,ts),rr.subVectors(e.a,ts),sr.subVectors(e.b,ts),or.subVectors(e.c,ts),oi.subVectors(sr,rr),ai.subVectors(or,sr),Pi.subVectors(rr,or);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Pi.z,Pi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Pi.z,0,-Pi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Pi.y,Pi.x,0];return!Bl(t,rr,sr,or,yo)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,rr,sr,or,yo))?!1:(xo.crossVectors(oi,ai),t=[xo.x,xo.y,xo.z],Bl(t,rr,sr,or,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new T,new T,new T,new T,new T,new T,new T,new T],tn=new T,go=new Nt,rr=new T,sr=new T,or=new T,oi=new T,ai=new T,Pi=new T,ts=new T,yo=new T,xo=new T,Ii=new T;Je=new T,bo=new Ve,y0=0,_n=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=cd,this.version=0,this._normalizationScale=e!==void 0?oa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Je.fromBufferAttribute(this,t),Je.applyMatrix3(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Je.fromBufferAttribute(this,t),Je.applyMatrix4(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Je.fromBufferAttribute(this,t),Je.applyNormalMatrix(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Je.fromBufferAttribute(this,t),Je.transformDirection(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ac(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mc(e,this.array)}},Ho=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Wo=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hi=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=new Nt,ns=new T,Dl=new T,qn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);let t=ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ns,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(Dl)),this.expandByPoint(ns.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b0=0,qt=new Ge,Ll=new nn,ar=new T,Lt=new Nt,is=new Nt,lt=new T,mr=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gm(e)?Wo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Se().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hi(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Lt.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];is.setFromBufferAttribute(a),this.morphTargetsRelative?(lt.addVectors(Lt.min,is.min),Lt.expandByPoint(lt),lt.addVectors(Lt.max,is.max),Lt.expandByPoint(lt)):(Lt.expandByPoint(is.min),Lt.expandByPoint(is.max))}Lt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(lt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)lt.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),lt.add(ar)),r=Math.max(r,n.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new T,l[A]=new T;let u=new T,d=new T,h=new T,f=new Ve,p=new Ve,m=new Ve,g=new T,y=new T;function _(A,D,U){c[A]=c[D]=c[U]=1,u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),h.fromBufferAttribute(n,U),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,U),d.sub(u),h.sub(u),p.sub(f),m.sub(f);let K=1/(p.x*m.y-m.x*p.y);isFinite(K)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(K),y.copy(h).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(K),a[A].add(g),a[D].add(g),a[U].add(g),l[A].add(y),l[D].add(y),l[U].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,D=x.length;A<D;++A){let U=x[A],K=U.start,J=U.count;for(let ie=K,q=K+J;ie<q;ie+=3)_(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}let b=new T,v=new T,w=new T,E=new T;function P(A){w.fromBufferAttribute(r,A),E.copy(w);let D=a[A];b.copy(D),b.sub(w.multiplyScalar(w.dot(D))).normalize(),v.crossVectors(E,D);let K=v.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,K)}for(let A=0,D=n.count;A<D;++A)c[A]&&P(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new T,s=new T,o=new T,a=new T,l=new T,c=new T,u=new T,d=new T;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lt.fromBufferAttribute(e,t),lt.normalize(),e.setXYZ(t,lt.x,lt.y,lt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let y=0;y<u;y++)h[p++]=c[f++]}return new _n(h,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};St=new T,_t=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?oa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){oc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ac(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mc(e,this.data.array)}},Ol=new T,_0=new T,w0=new Se,qo=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ol.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ol),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||w0.getNormalMatrix(e),r=this.coplanarPoint(Ol).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v0=0,hs=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Qh,this.side=cc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=nd,this.blendEquation=ed,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qo().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wn=new T,Nl=new T,_o=new T,wo=new T,Xo=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=wo.dot(this.direction),l=-wo.dot(_o),c=wo.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nl).addScaledVector(_o,h),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),r=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,m=t.y-o.y,g=t.z-o.z,y=n.x-o.x,_=n.y-o.y,x=n.z-o.z,b=Math.abs(l),v=Math.abs(c),w=Math.abs(u),E,P,A,D,U,K,J,ie,q,he,O,re;if(b>=v&&b>=w?(A=l,K=d,q=p,re=y,l>=0?(E=c,P=u,D=h,U=f,J=m,ie=g,he=_,O=x):(E=u,P=c,D=f,U=h,J=g,ie=m,he=x,O=_)):v>=w?(A=c,K=h,q=m,re=_,c>=0?(E=u,P=l,D=f,U=d,J=g,ie=p,he=x,O=y):(E=l,P=u,D=d,U=f,J=p,ie=g,he=y,O=x)):(A=u,K=f,q=g,re=x,u>=0?(E=l,P=c,D=d,U=h,J=p,ie=m,he=y,O=_):(E=c,P=l,D=h,U=d,J=m,ie=p,he=_,O=y)),A===0)return null;let z=E/A,L=P/A,ge=1/A,Te=D-z*K,Ae=U-L*K,Be=J-z*q,rt=ie-L*q,N=he-z*re,W=O-L*re,G=N*rt-W*Be,$=Te*W-Ae*N,se=Be*Ae-rt*Te;if(r){if(G<0||$<0||se<0)return null}else if((G<0||$<0||se<0)&&(G>0||$>0||se>0))return null;let ne=G+$+se;if(ne===0)return null;let be=ge*(G*K+$*q+se*re);return(ne>0?be<0:be>0)?null:this.at(be/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$o=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uh=new Ge,Fi=new Xo,vo=new qn,kh=new T,So=new T,Ao=new T,Mo=new T,Ul=new T,To=new T,zh=new T,Eo=new T,ds=class extends nn{constructor(e=new mr,t=new $o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){To.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Ul.fromBufferAttribute(d,e),o?To.addScaledVector(Ul,u):To.addScaledVector(Ul.sub(t),u))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),!(vo.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(vo,kh)===null||Fi.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Uh.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],y=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,v=x;b<v;b+=3){let w=a.getX(b),E=a.getX(b+1),P=a.getX(b+2);r=Co(this,y,e,n,c,u,d,w,E,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let _=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);r=Co(this,o,e,n,c,u,d,_,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],y=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,v=x;b<v;b+=3){let w=b,E=b+1,P=b+2;r=Co(this,y,e,n,c,u,d,w,E,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let _=g,x=g+1,b=g+2;r=Co(this,o,e,n,c,u,d,_,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Yo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ve:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,r=[],s=[],o=[],a=new T,l=new Ge;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new T)}s[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ve(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};Vh=new T,Hh=new T,kl=new Ec,zl=new Ec,Vl=new Ec,fs=class extends Yo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Hh.subVectors(r[0],r[1]).add(r[0]),c=Hh);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),kl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,m,g),zl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,m,g),Vl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),zl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Vl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(kl.calc(l),zl.calc(l),Vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ps=class extends mr{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,s=new T;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,m=h+f;p<m;p+=3)for(let g=0;g<3;g++){let y=a.getX(p+g),_=a.getX(p+(g+1)%3);r.fromBufferAttribute(o,y),s.fromBufferAttribute(o,_),Wh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,d=3*a+(c+1)%3;r.fromBufferAttribute(o,u),s.fromBufferAttribute(o,d),Wh(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new hi(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};la={clone:aa,merge:wt},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ms=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new T().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};di=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends di{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ec:s=e,a=2*t-n;break;case tc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:o=e,l=2*n-t;break;case tc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,y=-h*g+2*h*m-h*p,_=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,x=(-1-f)*g+(1.5+f)*m+.5*p,b=f*g-f*m;for(let v=0;v!==a;++v)s[v]=y*o[u+v]+_*o[c+v]+x*o[l+v]+b*o[d+v];return s}},Zo=class extends di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Ko=class extends di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends di{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(r-t),m=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*m+o[l+g]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],y=f*h+p*2,_=d[y],x=d[y+1],b=e*h+p*2,v=u[b],w=u[b+1],E=C0(n,t,_,v,r);s[p]=md(E,m,x,w,g)}return s}};Ut=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ro(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ro(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ro(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&qm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ro(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Ut.prototype.ValueTypeName="";Ut.prototype.TimeBufferType=Float32Array;Ut.prototype.ValueBufferType=Float32Array;Ut.prototype.DefaultInterpolation=Uo;fi=class extends Ut{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=as;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;Qo=class extends Ut{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName="color";ea=class extends Ut{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName="number";ta=class extends di{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(s,0,o,c-a,o,c,l);return s}},gs=class extends Ut{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;pi=class extends Ut{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=as;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;na=class extends Ut{constructor(e,t,n,r){super(e,t,n,r)}};na.prototype.ValueTypeName="vector";ia=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new ia,ra=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";Po=new T,Io=new Yt,bn=new T,ys=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=hr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,Io,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Po,Io,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new T,$h=new Ve,Yh=new Ve,mi=class extends ys{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,$h,Yh),t.subVectors(Yh,$h)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ss*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=class extends ys{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bs=class extends mr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cc="\\[\\]\\.:\\/",R0=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",P0="[^"+Cc.replace("\\.","")+"]",I0=/((?:WC+[\/:])*)/.source.replace("WC",Rc),F0=/(WCOD+)?/.source.replace("WCOD",P0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),L0=new RegExp("^"+I0+F0+B0+D0+"$"),O0=["material","materials","bones","map"],ac=class{constructor(e,t,n){let r=n||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ze=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(e){let t=L0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);O0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ac;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];N1=new Float32Array(1),rn=class extends Go{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}},jh=new T,Fo=new T,cr=new T,ur=new T,Hl=new T,N0=new T,U0=new T,_s=class{constructor(e=new T,t=new T){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){jh.subVectors(e,this.start),Fo.subVectors(this.end,this.start);let n=Fo.dot(Fo);if(n===0)return 0;let s=Fo.dot(jh)/n;return t&&(s=ve(s,0,1)),s}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=N0,n=U0){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;cr.subVectors(c,a),ur.subVectors(u,l),Hl.subVectors(a,l);let d=cr.dot(cr),h=ur.dot(ur),f=ur.dot(Hl);if(d<=r&&h<=r)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(d<=r)s=0,o=f/h,o=ve(o,0,1);else{let p=cr.dot(Hl);if(h<=r)o=0,s=ve(-p/d,0,1);else{let m=cr.dot(ur),g=d*h-m*m;g!==0?s=ve((m*f-p*h)/g,0,1):s=0,o=(m*s+f)/h,o<0?(o=0,s=ve(-p/d,0,1)):o>1&&(o=1,s=ve((m-p)/d,0,1))}}return t.copy(a).addScaledVector(cr,s),n.copy(l).addScaledVector(ur,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});var k0,z0,V0,H0,W0,G0,q0,X0,$0,Y0,j0,Z0,K0,J0,Q0,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,ug,hg,dg,fg,pg,mg,gg,yg,xg,bg,_g,wg,vg,Sg,Ag,Mg,Tg,Eg,Cg,Rg,Pg,Ig,Fg,Bg,Dg,Lg,Og,Ng,Ug,kg,zg,Vg,Hg,Wg,Gg,qg,Xg,$g,Yg,jg,Zg,Kg,Jg,Qg,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,dy,fy,py,my,gy,yy,xy,by,_y,wy,vy,Sy,Ay,My,Ty,Ey,Cy,Ry,Py,Iy,Fy,By,Dy,Ly,Oy,Ny,Uy,ky,zy,Vy,Hy,Wy,Gy,qy,Xy,$y,Yy,jy,Zy,Ky,Jy,Qy,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,dx,fx,px,mx,gx,yx,Re,le,Di,xx,FT,BT,DT,LT,OT,NT,UT,kT,bx,zT,Li=ye(()=>{Pc();Pc();k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sy=`float getShadowMask() {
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
}`,Ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform float backgroundBlurriness;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,hx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:k0,alphahash_pars_fragment:z0,alphamap_fragment:V0,alphamap_pars_fragment:H0,alphatest_fragment:W0,alphatest_pars_fragment:G0,aomap_fragment:q0,aomap_pars_fragment:X0,batching_pars_vertex:$0,batching_vertex:Y0,begin_vertex:j0,beginnormal_vertex:Z0,bsdfs:K0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:rg,color_pars_fragment:sg,color_pars_vertex:og,color_vertex:ag,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:hg,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:yg,envmap_pars_fragment:xg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:wg,fog_pars_vertex:vg,fog_fragment:Sg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Fg,lights_phong_fragment:Bg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Og,lights_fragment_begin:Ng,lights_fragment_maps:Ug,lights_fragment_end:kg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Gg,map_fragment:qg,map_pars_fragment:Xg,map_particle_fragment:$g,map_particle_pars_fragment:Yg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Kg,morphcolor_vertex:Jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:ry,normal_pars_vertex:sy,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:hy,opaque_fragment:dy,packing:fy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:yy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:wy,shadowmap_vertex:vy,shadowmask_pars_fragment:Sy,skinbase_vertex:Ay,skinning_pars_vertex:My,skinning_vertex:Ty,skinnormal_vertex:Ey,specularmap_fragment:Cy,specularmap_pars_fragment:Ry,tonemapping_fragment:Py,tonemapping_pars_fragment:Iy,transmission_fragment:Fy,transmission_pars_fragment:By,uv_pars_fragment:Dy,uv_pars_vertex:Ly,uv_vertex:Oy,worldpos_vertex:Ny,background_vert:Uy,background_frag:ky,backgroundCube_vert:zy,backgroundCube_frag:Vy,cube_vert:Hy,cube_frag:Wy,depth_vert:Gy,depth_frag:qy,distance_vert:Xy,distance_frag:$y,equirect_vert:Yy,equirect_frag:jy,linedashed_vert:Zy,linedashed_frag:Ky,meshbasic_vert:Jy,meshbasic_frag:Qy,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:rx,meshnormal_frag:sx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:ux,meshtoon_frag:hx,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:yx},le={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Di={basic:{uniforms:wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:wt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:wt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:wt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new qe(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:wt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:wt([le.points,le.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:wt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:wt([le.common,le.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:wt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:wt([le.sprite,le.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:wt([le.common,le.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:wt([le.lights,le.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Di.physical={uniforms:wt([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};xx=new Se;xx.set(-1,0,0,0,1,0,0,0,1);FT={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"},BT=new Float32Array(16),DT=new Float32Array(9),LT=new Float32Array(4),OT={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[xc]:"AgX",[bc]:"Neutral",[yc]:"Custom"},NT={[Zh]:"SHADOWMAP_TYPE_PCF",[Kh]:"SHADOWMAP_TYPE_VSM"},UT={[sd]:"ENVMAP_MODE_REFRACTION"},kT={[dc]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"},bx=new Se;bx.set(-1,0,0,0,1,0,0,0,1);zT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183])});function yd(i){return gr||(gr=(async()=>{let e;if(i&&typeof i!="string")e=await WebAssembly.compile(i);else{let t=i??"/chimera/voice.wasm",n=await fetch(t);if(!n.ok)throw new Error(`engine: ${t}: HTTP ${n.status}`);e=await WebAssembly.compile(await n.arrayBuffer())}if(WebAssembly.Module.imports(e).length)throw new Error("engine: the wasm module must not have imports");Fc=(await WebAssembly.instantiate(e,{})).exports,_x=e})(),gr.catch(()=>gr=null),gr)}function wx(){if(!Fc)throw new Error("engine not loaded (await initChimera())");return Fc}function Oi(i,e={}){let t=wx(),n=vx.encode(JSON.stringify({fn:i,...e})),r=t.chimera_alloc(n.length);new Uint8Array(t.memory.buffer,r,n.length).set(n);let s=t.chimera_call(r,n.length);t.chimera_free(r,n.length);let o=Sx.decode(new Uint8Array(t.memory.buffer,t.chimera_result_ptr(),t.chimera_result_len())),a=JSON.parse(o);if(s!==0)throw new Error(`engine ${i}: ${a.error}`);return a}var _x,Fc,gr,vx,Sx,Bc=ye(()=>{_x=null,Fc=null,gr=null;vx=new TextEncoder,Sx=new TextDecoder});function xd(i){let e="";for(let t=0;t<i.length;){let n=i[t],r;n<128?(r=n,t+=1):n<224?(r=(n&31)<<6|i[t+1]&63,t+=2):n<240?(r=(n&15)<<12|(i[t+1]&63)<<6|i[t+2]&63,t+=3):(r=(n&7)<<18|(i[t+1]&63)<<12|(i[t+2]&63)<<6|i[t+3]&63,t+=4),e+=String.fromCodePoint(r)}return e}var Ax,WT,bd=ye(()=>{Ax=["jaw","tbX","tbY","ttX","ttY","ttCurl","root","lipAp","lipProt","lipWidth","labiodental","velum","larynx","epilarynx","ventricular","lateral","dorsum","abduction","closure","breath","f0","vibrato"],WT=Object.fromEntries(Ax.map((i,e)=>[i,e]))});function _d(i,e){let[t,n,r,s,o,a,l,c,u,d,h,f,p,m,g,y]=i,_=Mx,x=K=>Float32Array.from(i.subarray(_,_+=K)),b=x(f),v=x(p),w=x(m),E=x(p+m),P=x(p+m),A=x(g),D=x(g),U=[];for(let K=0;K<y;K++)U.push(xd(e.subarray(K*25+1,K*25+1+e[K*25])));return{t:{artic:b,phAreas:v,orAreas:w,phLen:t,orLen:n,pressureRms:E,flow:P,velumPort:r,glottalArea:A,glottalFlow:D,f0:s,voicing:o,pLung:a,outRms:l,noiseLevel:c,noiseNode:u,gate:d,clock:h,active:U},nPh:p,nOr:m}}var Mx,wd=ye(()=>{bd();Mx=16});var vd,Sd=ye(()=>{vd={songbird:{view:{x0:-4,x1:14,y0:-6,y1:8},silhouette:[[-3.2,-1.2],[-1.6,-3.4],[1.6,-4.6],[5.2,-4.4],[7.8,-2.6],[9,-.4],[9.6,1.8],[10.4,2.4],[12.8,2.6],[10.6,3],[9.8,3.6],[9.2,4.6],[7.6,5.2],[6,4.6],[4.2,2.8],[2,2],[-.2,1.6],[-3.6,1.4],[-3.4,.2]],parts:[{shade:.2,pts:[[8.6,4],[8.95,4.3],[9.2,4],[8.95,3.7]]}],tubes:[{tube:"bronchusL",path:[[3.4,-1.9],[4.4,-1.4]],label:"Left bronchus",inView:!1},{tube:"bronchusR",path:[[3.4,-.9],[4.4,-1.2]],label:"Right bronchus",inView:!1},{tube:"trachea",path:[[4.4,-1.3],[5.6,-.4],[6.8,.8],[7.8,1.9],[8.6,2.5]],label:"Trachea"},{tube:"beak",path:[[9.4,2.75],[10.6,2.75],[12.4,2.7]],label:"Beak"}],tubeScale:1.6,sources:[{key:"left",at:[4.2,-1.6],label:"Left voice"},{key:"right",at:[4.2,-1],label:"Right voice"}]},seal:{view:{x0:-60,x1:60,y0:-30,y1:30},silhouette:[[-58,-2],[-50,-8],[-30,-14],[-5,-16],[20,-14],[38,-10],[48,-6],[55,-3],[58,1],[56,5],[50,8],[42,10],[30,11],[10,13],[-15,13],[-35,10],[-50,6],[-56,3],[-62,8],[-64,4],[-60,0],[-64,-4],[-62,-8]],parts:[{shade:.15,pts:[[47,4],[48.5,5],[50,4],[48.5,3]]}],tubes:[{tube:"trachea",path:[[8,-4],[20,-3],[30,-2]],label:"Trachea"},{tube:"pharynx",path:[[30,-2],[38,0],[44,1.5]],label:"Pharynx"},{tube:"oral",path:[[44,1.5],[50,.5],[57,-.5]],label:"Mouth"}],tubeScale:1.3,sources:[{key:"glottis",at:[30,-2],label:"Larynx"}]},alligator:{view:{x0:-120,x1:120,y0:-40,y1:40},silhouette:[[-118,2],[-90,-4],[-60,-8],[-30,-14],[0,-16],[30,-14],[50,-10],[70,-8],[95,-5],[114,-3],[118,0],[115,3],[98,5],[75,7],[52,9],[40,12],[20,14],[-10,14],[-40,11],[-70,7],[-100,4]],parts:[{shade:.15,pts:[[54,9],[56,11],[58,9],[56,8]]}],tubes:[{tube:"trachea",path:[[0,-6],[18,-5],[36,-4]],label:"Trachea"},{tube:"pharynx",path:[[36,-4],[46,-2],[54,0]],label:"Pharynx"},{tube:"oral",path:[[54,0],[80,-1],[112,-1]],label:"Mouth"},{tube:"nasal",path:[[54,2],[80,4],[113,2]],label:"Nostrils"}],tubeScale:1.05,sources:[{key:"glottis",at:[36,-4],label:"Larynx"}]},elephant:{view:{x0:-170,x1:170,y0:-170,y1:130},silhouette:[[-160,20],[-150,70],[-110,105],[-40,118],[30,115],[70,100],[95,112],[120,108],[140,85],[148,55],[146,25],[140,5],[132,-20],[128,-60],[122,-110],[118,-150],[108,-152],[112,-100],[110,-50],[104,-20],[96,-5],[80,0],[70,-10],[66,-90],[40,-95],[44,-30],[-90,-30],[-95,-95],[-125,-95],[-122,-10],[-150,-5]],parts:[{shade:.15,pts:[[118,62],[122,66],[126,62],[122,58]]},{shade:.62,pts:[[70,100],[40,60],[55,25],[85,40],[95,80]]}],tubes:[{tube:"trachea",path:[[40,20],[70,30],[95,38]],label:"Trachea"},{tube:"pharynx",path:[[95,38],[112,50],[124,58]],label:"Pharynx"},{tube:"oral",path:[[124,58],[130,42],[134,30]],label:"Mouth"},{tube:"trunk",path:[[136,70],[142,40],[136,0],[128,-50],[120,-100],[113,-148]],label:"Trunk"}],tubeScale:3,sources:[{key:"glottis",at:[95,38],label:"Vocal folds"},{key:"lips",at:[136,70],label:"Trunk valve"}]}}});function Td(i,e){return Oi("model",{body:i,sampleRate:e})}function Ed(i){Oi("dropModel",{model:i.model})}function Cd(i,e){return Oi("frame",{model:i.model,artic:e})}function Rd(i,e){return Oi("apply",{model:i.model,artic:e})}function Pd(i,e){return Oi("transfer",{model:i.model,artic:e})}var At,ws,ZT,KT,JT,vs,QT,eE,tE,nE,iE,rE,Ad,sE,Md,oE,ca,Dc=ye(()=>{Bc();Sd();At=Oi("catalog"),ws=At.neutral,ZT=At.bodies.male,KT=At.bodies.female,JT=At.bodies.child,vs=At.articKeys,QT=At.articSpecs,eE=At.defaultSource,tE=At.exhaleLabel,nE=At.bassNote,iE=At.beatSounds,rE=At.beatPresets,Ad=At.vowelTargets,sE=At.demoSongs,Md=At.vowels,oE=At.creatures.map(i=>({...i,visual:vd[i.id]})),ca=class{scale;ph;constructor(e){this.scale=e.scale,this.ph=e.pharynx}P(e,t){let n=this.scale,r=e>.5?.5+(e-.5)*.86:e,s=t<7?7-(7-t)*this.ph:t;return{x:r*n,y:s*n}}unP(e,t){let n=this.scale,r=e/n,s=t/n;return r>.5&&(r=.5+(r-.5)/.86),s<7&&(s=7-(7-s)/this.ph),{x:r,y:s}}}});function Id(i,e,t){let n=parseInt(i.slice(1),16),r=parseInt(e.slice(1),16),s=o=>Math.round((n>>o&255)*(1-t)+(r>>o&255)*t);return"#"+[16,8,0].map(o=>s(o).toString(16).padStart(2,"0")).join("")}function Oc(i){let e=Math.max(0,Math.min(1,i));for(let t=1;t<Xn.length;t++)if(e<=Xn[t][0])return Id(Xn[t-1][1],Xn[t][1],(e-Xn[t-1][0])/(Xn[t][0]-Xn[t-1][0]));return Xn[Xn.length-1][1]}var ae,lE,Lc,Xn,cE,Nc,yr=ye(()=>{ae={blue:"#4fb6f2",blueMid:"#3487c4",blueDim:"#1f5f8c",frame:"#133954",green:"#5be381",red:"#ff5d40",pink:"#ff73cf",white:"#eef6f8",amber:"#ffb340"},lE=[ae.green,ae.red,ae.pink,ae.white];Lc=i=>Id(i,"#ffffff",.55),Xn=[[0,"#3a2408"],[.35,"#c9822a"],[.6,"#ffb340"],[.82,"#ffe39a"],[1,"#fff8ec"]];cE={black:"#000000",console:"#000000",inset:"#000000",line:ae.frame,text:ae.blue,textDim:ae.blueMid,caliper:ae.amber,caliperDim:"rgba(255, 179, 64, 0.45)",fat:"#bdbdbd",skin:"#a8a8a8",muscle:"#5d5d5d",tongue:"#6b6b6b",brain:"#7c7c7c",marrow:"#b2b2b2",cortex:"#1c1c1c",cartilage:"#3e3e3e",mucosa:"#8f8f8f",tooth:"#101010"},Nc=i=>{if(!(i>0))return 0;let e=Math.log10(40),t=Math.log10(4e3);return Math.max(0,Math.min(1,(Math.log10(i)-e)/(t-e)))}});function sn(i,e){if(i.length<3)return i.slice();let t=[];for(let n=0;n<i.length-1;n++){let r=i[Math.max(0,n-1)],s=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<e;l++){let c=l/e,u=c*c,d=u*c;t.push({x:.5*(2*s.x+(-r.x+o.x)*c+(2*r.x-5*s.x+4*o.x-a.x)*u+(-r.x+3*s.x-3*o.x+a.x)*d),y:.5*(2*s.y+(-r.y+o.y)*c+(2*r.y-5*s.y+4*o.y-a.y)*u+(-r.y+3*s.y-3*o.y+a.y)*d)})}}return t.push(i[i.length-1]),t}var Fd,ua,Uc=ye(()=>{Fd=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),ua=(i,e,t)=>{let n=Math.sin(t),r=Math.cos(t),s=i.x-e.x,o=i.y-e.y;return{x:e.x+s*r-o*n,y:e.y+s*n+o*r}}});function ha(i,e=2){let t=i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):i.slice();for(let n=0;n<e;n++){let r=[];for(let s=0;s<t.length;s++){let o=t[s],a=t[(s+1)%t.length];r.push([o[0]*.75+a[0]*.25,o[1]*.75+a[1]*.25],[o[0]*.25+a[0]*.75,o[1]*.25+a[1]*.75])}t=r}return t.length?[...t,t[0]]:t}var fE,pE,da=ye(()=>{yr();fE=new Set([ae.blueDim,ae.blueMid,ae.frame]),pE=typeof CanvasRenderingContext2D<"u"&&"letterSpacing"in CanvasRenderingContext2D.prototype});var Bd,fa,Ni,kc=ye(()=>{Li();Bd=new Nt,fa=new T,Ni=class extends bs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new hi(e,3)),this.setAttribute("uv",new hi(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new rn(t,6,1);return this.setAttribute("instanceStart",new _t(n,3,0)),this.setAttribute("instanceEnd",new _t(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new rn(t,6,1);return this.setAttribute("instanceColorStart",new _t(n,3,0)),this.setAttribute("instanceColorEnd",new _t(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ps(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Bd.setFromBufferAttribute(t),this.boundingBox.union(Bd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)fa.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fa)),fa.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(fa));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var xr,zc=ye(()=>{Li();le.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ve},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Di.line={uniforms:la.merge([le.common,le.fog,le.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};xr=class extends ms{constructor(e){super({type:"LineMaterial",uniforms:la.clone(Di.line.uniforms),vertexShader:Di.line.vertexShader,fragmentShader:Di.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function Nd(i,e,t){return Sn.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Sn.multiplyScalar(1/Sn.w),Sn.x=Ui/t.width,Sn.y=Ui/t.height,Sn.applyMatrix4(i.projectionMatrixInverse),Sn.multiplyScalar(1/Sn.w),Math.abs(Math.max(Sn.x,Sn.y))}function Ex(i,e){let t=i.matrixWorld,n=i.geometry,r=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,r.count);for(let a=0,l=o;a<l;a++){pt.start.fromBufferAttribute(r,a),pt.end.fromBufferAttribute(s,a),pt.applyMatrix4(t);let c=new T,u=new T;An.distanceSqToSegment(pt.start,pt.end,u,c),u.distanceTo(c)<Ui*.5&&e.push({point:u,pointOnLine:c,distance:An.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function Cx(i,e,t){let n=e.projectionMatrix,s=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;An.at(1,vn),vn.w=1,vn.applyMatrix4(e.matrixWorldInverse),vn.applyMatrix4(n),vn.multiplyScalar(1/vn.w),vn.x*=s.x/2,vn.y*=s.y/2,vn.z=0,Hc.copy(vn),Wc.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,f=u;h<f;h++){if(dt.fromBufferAttribute(l,h),ft.fromBufferAttribute(c,h),dt.w=1,ft.w=1,dt.applyMatrix4(Wc),ft.applyMatrix4(Wc),dt.z>d&&ft.z>d)continue;if(dt.z>d){let x=dt.z-ft.z,b=(dt.z-d)/x;dt.lerp(ft,b)}else if(ft.z>d){let x=ft.z-dt.z,b=(ft.z-d)/x;ft.lerp(dt,b)}dt.applyMatrix4(n),ft.applyMatrix4(n),dt.multiplyScalar(1/dt.w),ft.multiplyScalar(1/ft.w),dt.x*=s.x/2,dt.y*=s.y/2,ft.x*=s.x/2,ft.y*=s.y/2,pt.start.copy(dt),pt.start.z=0,pt.end.copy(ft),pt.end.z=0;let m=pt.closestPointToPointParameter(Hc,!0);pt.at(m,Od);let g=Tc.lerp(dt.z,ft.z,m),y=g>=-1&&g<=1,_=Hc.distanceTo(Od)<Ui*.5;if(y&&_){pt.start.fromBufferAttribute(l,h),pt.end.fromBufferAttribute(c,h),pt.start.applyMatrix4(o),pt.end.applyMatrix4(o);let x=new T,b=new T;An.distanceSqToSegment(pt.start,pt.end,b,x),t.push({point:b,pointOnLine:x,distance:An.origin.distanceTo(b),object:i,face:null,faceIndex:h,uv:null,uv1:null})}}}var Vc,Dd,Ld,dt,ft,vn,Hc,Wc,pt,Od,pa,ma,Sn,An,Ui,ga,Ud=ye(()=>{Li();kc();zc();Vc=new Ot,Dd=new T,Ld=new T,dt=new Ot,ft=new Ot,vn=new Ot,Hc=new T,Wc=new Ge,pt=new _s,Od=new T,pa=new Nt,ma=new qn,Sn=new Ot;ga=class extends ds{constructor(e=new Ni,t=new xr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Dd.fromBufferAttribute(t,o),Ld.fromBufferAttribute(n,o),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Dd.distanceTo(Ld);let s=new rn(r,2,1);return e.setAttribute("instanceDistanceStart",new _t(s,1,0)),e.setAttribute("instanceDistanceEnd",new _t(s,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;An=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Ui=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),ma.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Ui*.5;else{let d=Math.max(r.near,ma.distanceToPoint(An.origin));c=Nd(r,d,l.resolution)}if(ma.radius+=c,An.intersectsSphere(ma)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),pa.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Ui*.5;else{let d=Math.max(r.near,pa.distanceToPoint(An.origin));u=Nd(r,d,l.resolution)}pa.expandByScalar(u),An.intersectsBox(pa)!==!1&&(n?Ex(this,t):Cx(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Vc),this.material.uniforms.resolution.value.set(Vc.z,Vc.w))}}});var zd={};bl(zd,{Beams:()=>As,Poly:()=>Ss});function Gc(i){let e=kd.get(i);if(!e){let t=parseInt(i.slice(1),16);e=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255],kd.set(i,e)}return e}var ya,Ss,qc,kd,As,Xc=ye(()=>{Li();Ud();kc();zc();yr();ya=[.6,.85,1.05,1.3,1.6,2.1,2.6,3.2],Ss=class{a=new Float32Array(3*256);n=0;reset(){return this.n=0,this}p(e,t,n){if(3*this.n+3>this.a.length){let s=new Float32Array(this.a.length*2);s.set(this.a),this.a=s}let r=3*this.n++;return this.a[r]=e,this.a[r+1]=t,this.a[r+2]=n,this}},qc=class{constructor(e){this.material=e;this.mesh=new ga(this.geo,e),this.mesh.frustumCulled=!1,this.grow(2048)}material;mesh;geo=new Ni;pos=new Float32Array(0);col=new Float32Array(0);pb=null;cb=null;cap=0;n=0;grow(e){let t=new Float32Array(e*6),n=new Float32Array(e*6);t.set(this.pos.subarray(0,this.n*6)),n.set(this.col.subarray(0,this.n*6)),this.pos=t,this.col=n,this.cap=e,this.geo.dispose(),this.geo=new Ni;let r=this.pb=new rn(t,6,1).setUsage(sa),s=this.cb=new rn(n,6,1).setUsage(sa);this.geo.setAttribute("instanceStart",new _t(r,3,0)),this.geo.setAttribute("instanceEnd",new _t(r,3,3)),this.geo.setAttribute("instanceColorStart",new _t(s,3,0)),this.geo.setAttribute("instanceColorEnd",new _t(s,3,3)),this.mesh.geometry=this.geo}seg(e,t,n,r,s,o,a,l,c){this.n>=this.cap&&this.grow(this.cap*2);let u=this.n++*6,d=this.pos,h=this.col;d[u]=e,d[u+1]=t,d[u+2]=n,d[u+3]=r,d[u+4]=s,d[u+5]=o,h[u]=h[u+3]=a,h[u+1]=h[u+4]=l,h[u+2]=h[u+5]=c}commit(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.pb,this.cb])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*6),e.needsUpdate=!0}dispose(){this.geo.dispose(),this.material.dispose()}},kd=new Map;As=class{group=new Bi;batches;gain=1;fade=null;constructor(){this.batches=ya.map(e=>{let t=new xr({linewidth:e,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});t.blending=uc,t.blendEquation=hc,t.fog=!0;let n=new qc(t);return this.group.add(n.mesh),n})}setResolution(e,t){for(let n of this.batches)n.material.resolution.set(e,t)}begin(){for(let e of this.batches)e.n=0}end(){for(let e of this.batches)e.commit()}batch(e){let t=0;for(let n=1;n<ya.length;n++)Math.abs(ya[n]-e)<Math.abs(ya[t]-e)&&(t=n);return this.batches[t]}line(e,t,n,r,s={}){if(t<2)return;let o=s.alpha??1;this.strokes(e,t,Gc(n),o,this.batch(r),s.close??!1),s.hot&&this.strokes(e,t,Gc(Lc(n)),o,this.batch(r*.42),s.close??!1)}poly(e,t,n,r={}){this.line(e.a,e.n,t,n,r)}seg(e,t,n,r,s,o,a,l,c=1){let[u,d,h]=Gc(a);this.put(this.batch(l),e,t,n,r,s,o,u*c,d*c,h*c)}put(e,t,n,r,s,o,a,l,c,u){let d=this.gain;if(this.fade){let h=Math.min(1,Math.max(0,((n+o)/2-this.fade.y)/this.fade.band));if(h<=0)return;d*=h*h*(3-2*h)}e.seg(t,n,r,s,o,a,l*d,c*d,u*d)}strokes(e,t,[n,r,s],o,a,l){n*=o,r*=o,s*=o;for(let c=0;c<t-1;c++){let u=3*c;this.put(a,e[u],e[u+1],e[u+2],e[u+3],e[u+4],e[u+5],n,r,s)}if(l){let c=3*(t-1);this.put(a,e[c],e[c+1],e[c+2],e[0],e[1],e[2],n,r,s)}}dispose(){for(let e of this.batches)e.dispose()}}});function Ts(i,e){let t=i.tract;return-Math.max(-.2,Math.min(3,e))*t.scale/Fd(t.P(-2.5,10.5),t.P(6.95,7.75))}function jc(i,e){let t=i.tract,n=t.P(-2.5,10.5),r=Ts(i,e.jaw);return(s,o)=>ua(t.P(s,o),n,r)}function $c(i,e,t,n=0,r=40){let s=Math.cos(-n),o=Math.sin(-n),a=[];for(let l=0;l<=r;l++){let c=l/r*Math.PI*2,u=Math.cos(c)*e,d=Math.sin(c)*t;a.push({x:i.x+u*s-d*o,y:i.y+u*o+d*s})}return a}function Rx(i,e,t){let n=Math.min(i.x,e.x),r=Math.max(i.x,e.x),s=Math.min(i.y,e.y),o=Math.max(i.y,e.y),a=Math.min(t,(r-n)/2,(o-s)/2),l=[],c=(u,d,h)=>{for(let f=0;f<=6;f++){let p=h+f/6*(Math.PI/2);l.push({x:u+Math.cos(p)*a,y:d+Math.sin(p)*a})}};return c(r-a,o-a,0),c(n+a,o-a,Math.PI/2),c(n+a,s+a,Math.PI),c(r-a,s+a,3*Math.PI/2),l.push(l[0]),l}function ba(i){let e=i.tract.scale,t=i.bodyParams.pharynx;return(n,r)=>({x:n*e,y:(r<7?7-(7-r)*t:r)*e})}function _a(i,e,t){let n=i.tract,r=(A,D)=>n.P(A,D),s=jc(i,t),o=n.scale,a=t.larynx*o,l=ba(i),c=e.upperLip.slice(7),u=e.lowerLip.slice(7),d=sn([l(2.3,-4.6),l(2.38,-1.5),l(2.52,.4),l(3,1.7),s(5.3,3),s(7.25,3.35),s(7.95,4.6),s(7.55,5.7)],4),h=sn([c[c.length-1],l(7.05,10.6),l(7.75,10.78),l(8.75,11.05),l(9.25,11.65),l(8.95,12.6),l(8.35,13.9),l(7.7,15),l(7.95,16.1),l(7.9,18.1),l(6.9,20.5)],4),f=sn([l(6.9,20.5),l(3,22.9),l(-2.2,22.7),l(-6.9,19.6),l(-8.7,15.4),l(-8.3,11.9),l(-7.4,8.9),l(-6.8,4.8),l(-6.6,0),l(-6.6,-4.6)],4),p=[];for(let A=0;A<9;A++){let D=-4.4+A*1.75;if(D>10.5)break;let U=xa(D)-2.25;p.push(Rx(r(U,D+1.4),r(U+1.6,D),.32*o))}let g=[[1,9.6],[1.8,9.92],[2.7,10.18],[3.6,10.3],[4.4,10.25],[5.1,10.05],[5.7,9.72],[6.15,9.36],[6.55,9.15],[7,9.6]].map(([A,D])=>n.P(A,D)),y=e.jawBone.filter(A=>A.x>.8*o),_=e.glottis,x={x:r(1.6,0).x,y:r(0,2.9).y+.6*a},b=[];for(let A=0;A<4;A++){let D=_.y-(.9+A*1)*o;if(D<-4.4)break;b.push([{x:_.x+.8*o,y:D},{x:_.x+1.05*o,y:D-.05},{x:_.x+1.05*o,y:D-.5*o},{x:_.x+.82*o,y:D-.45*o},{x:_.x+.8*o,y:D}])}let v=s(6,5.45),w=e.tongueCenter,E=[];for(let A=0;A<=16;A++){let D=Math.PI*(.18+.9*A/16),U={x:w.x+Math.cos(D)*e.tongueRadius*1.25,y:w.y+Math.sin(D)*e.tongueRadius*1.25},K={x:w.x,y:(w.y+v.y)/2},J=[];for(let ie=0;ie<=12;ie++){let q=ie/12;J.push({x:(1-q)*(1-q)*v.x+2*(1-q)*q*K.x+q*q*U.x,y:(1-q)*(1-q)*v.y+2*(1-q)*q*K.y+q*q*U.y})}E.push(J)}let P={x:xa(_.y/o)*o,y:_.y};return{f:e,model:i,skinLower:[...d,...u.slice().reverse()],skinUpper:[...c,...h.slice(1),...f.slice(1)],inset:sn([l(1.85,-4.6),l(1.9,-.8),l(2.3,1.6),s(5.2,3.6),s(6.9,3.9),s(7.4,4.9),s(7.2,5.9),l(6.6,9.9),l(7.6,10.9),l(8.55,11.5),l(8.1,13.4),l(7.25,15.2),l(7.45,18),l(3,22.2),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.6,12),l(-6.7,8.7),l(-6.1,4.6),l(-6,-4.6)],3),skull:sn([l(7,16.2),l(7.3,18.5),l(6,20.7),l(3,22.1),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.4,12.6),l(-4.6,12.2),l(-2.2,13.3),l(1,13.7),l(4.1,14.1),l(6.2,14.9)],4),brain:sn([l(6.55,16.3),l(6.75,18.4),l(5.5,20.1),l(2.8,21.4),l(-1.9,21.3),l(-5.8,18.8),l(-7.1,15.4),l(-6.7,13.1),l(-4.4,12.8),l(-2.1,13.9),l(1,14.3),l(4,14.7),l(5.9,15.4)],4),sulcus:sn([l(5.4,19.4),l(2.4,20.5),l(-1.4,20.4),l(-4.8,18.4)],4),eye:$c(l(6.5,15.4),1.1*o,.95*o),eyeC:l(6.5,15.4),vertebrae:p,cords:[[r(-5.3,-4.6),r(-4.5,-4.6),r(-4.5,11.8),r(-5.1,12.4),r(-5.6,11.6)],[r(-5.1,-4.6),r(-4.7,-4.6),r(-4.72,11.4),r(-5.15,11.6)]],nasal:sn([l(.3,11.2),l(1.1,10.25),l(2.7,10.75),l(4.6,10.85),l(6.4,10.65),l(7.6,10.85),l(8.45,11.3),l(8,12.2),l(6.7,13.4),l(4.4,13.9),l(1.8,13.6),l(.2,12.6)],4),turbinates:[[3,11.45,2.1,.32],[3.5,12.45,1.9,.3],[4,13.3,1.45,.22]].map(([A,D,U,K])=>$c(l(A,D),U*o,K*o,-.04)),palOral:g,palNasal:g.map(A=>({x:A.x,y:A.y+.55*o})),jawLower:y,jawUpper:y.map(A=>({x:A.x,y:A.y+.75*o})),hyoid:$c(x,.5*o,.28*o,.3,28),thyroid:[{x:_.x+.75*o,y:_.y-1.6*o},{x:_.x+1.75*o,y:_.y-.6*o},{x:_.x+1.95*o,y:_.y+1.2*o},{x:_.x+1.45*o,y:_.y+1.9*o},{x:_.x+1.15*o,y:_.y+1.1*o},{x:_.x+1.3*o,y:_.y-.4*o},{x:_.x+.75*o,y:_.y-1.6*o}],trachea:[[{x:_.x-.65*o,y:_.y},{x:_.x-.75*o,y:-4.8}],[{x:_.x+.75*o,y:_.y},{x:_.x+.95*o,y:-4.8}]],rings:b,outerWall:e.outer.filter(A=>A.y>_.y||A.x>0),glottisWall:[P,e.outer.find(A=>A.y>_.y)??P],fibres:E,folds:[[{x:_.x-.62*o,y:_.y+.05},{x:_.x-.1,y:_.y+.12*o},{x:_.x-.62*o,y:_.y+.32*o},{x:_.x-.62*o,y:_.y+.05}],[{x:_.x+.72*o,y:_.y+.05},{x:_.x+.12,y:_.y+.12*o},{x:_.x+.72*o,y:_.y+.32*o},{x:_.x+.72*o,y:_.y+.05}]],lowerTeeth:[...e.lowerTeeth,s(6.8,6),s(6.4,6.2),e.lowerTeeth[0]]}}var Yc,xa,Ms,Zc=ye(()=>{Uc();Yc={x0:-7.5,x1:10.25,y0:-4.55,y1:19.9};xa=i=>-1.2-.025*i;Ms=class{pitch=0;yaw=0;toPitch=0;toYaw=0;next=2;update(e,t,n){if(n)this.toPitch=n.pitch,this.toYaw=n.yaw,this.next=e+.8;else if(e>=this.next){let s=Math.random()<.35;this.toPitch=s?0:(Math.random()*2-1)*.55,this.toYaw=s?0:(Math.random()*2-1)*.9,this.next=e+1.2+Math.random()*3.5}let r=1-Math.exp(-t*28);this.pitch+=(this.toPitch-this.pitch)*r,this.yaw+=(this.toYaw-this.yaw)*r}}});var Vd=ye(()=>{yr();da()});function Fx(i){let e=i.t.pressureRms,t=i.nPh+i.nOr-3;return t>=i.nPh&&t<e.length?e[t]/980.665:0}var wa,Kc,va,Es,br,Jc=ye(()=>{wa=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Kc=(i,e,t)=>Math.max(e,Math.min(t,i)),va=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-n/t)),Es=class{constructor(e,t){this.hz=e;this.damping=t}hz;damping;x=0;v=0;step(e,t){let n=2*Math.PI*this.hz,r=Math.max(1,Math.ceil(t/.008)),s=t/r;for(let o=0;o<r;o++)this.v+=(n*n*(e-this.x)-2*this.damping*n*this.v)*s,this.x+=this.v*s;return this.x}};br=class{puff=0;brow=0;lid=0;lookUp=0;content=0;nod=0;tilt=0;clock=0;cheeks=new Es(6.5,.32);nodSpring=new Es(2.4,.42);tiltSpring=new Es(3.2,.3);ref=NaN;fast=NaN;held=0;hold=0;nextBlink=1.5+Math.random()*2;blinkAt=-1;secondBlink=!1;lastStep=-1;update(e,t){this.clock+=t;let n=e?.t,r=!!n&&n.voicing>.45&&n.gate>.3&&n.f0>30&&n.outRms>.004,s=e?wa(1.5,7,Fx(e)):0;this.puff=Kc(this.cheeks.step(s,t),-.35,1.25);let o=0,a=0;if(r){let p=Math.log2(n.f0);(!Number.isFinite(this.ref)||Math.abs(12*(p-this.ref))>14)&&(this.ref=this.fast=p),this.ref=va(this.ref,p,5,t),Math.abs(12*(p-this.fast))>2.5&&(this.fast=p,this.held=0),this.fast=va(this.fast,p,.35,t),this.held+=t,o=12*(p-this.ref),a=12*(p-this.fast)}else this.held=0;let l=(r?Kc(o/6,-.7,1):0)+.3*this.content;this.brow=va(this.brow,l,r?.12:.45,t),this.lookUp=.32*Math.max(0,this.brow);let c=r?.92*wa(.9,1.9,this.held)*wa(.15,.55,this.brow):0;this.hold=va(this.hold,c,c>this.hold?.35:.08,t),this.clock>=this.nextBlink&&this.hold<.2&&(this.blinkAt=this.clock,this.secondBlink=!this.secondBlink&&Math.random()<.18,this.nextBlink=this.clock+(this.secondBlink?.28:2+Math.random()*4.5));let u=(this.clock-this.blinkAt)/.17,d=this.blinkAt>=0&&u<1?Math.sin(Math.PI*u)**.7:0;this.lid=Math.max(d,this.hold,.95*this.content);let h=e?.beatStep??-1;if(h>=0&&this.lastStep>=0&&h!==this.lastStep){let p=h<this.lastStep;(p||Math.floor(h/4)!==Math.floor(this.lastStep/4))&&(this.nodSpring.v-=p||Math.floor(h/16)!==Math.floor(this.lastStep/16)?1.3:.8)}this.lastStep=h,this.nod=this.nodSpring.step(.13*this.brow,t);let f=wa(.6,2,this.held)*.07*Math.sin(this.clock*1.7);this.tilt=this.tiltSpring.step(f+.05*Kc(a,-1.5,1.5),t)}}});function Qc(i,e,t){let n=i.tract,r=jc(i,t),s={x:(e.upperLip[6].x+e.lowerLip[6].x)/2+.15,y:(e.upperLip[6].y+e.lowerLip[6].y)/2};return[{id:"tongue",pos:e.tongueCenter,label:"Tongue body"},{id:"tip",pos:e.tip,label:"Tongue tip"},{id:"jaw",pos:r(7.5,4.9),label:"Jaw"},{id:"lips",pos:s,label:"Lips"},{id:"velum",pos:e.velum[Math.floor(e.velum.length/2)],label:"Soft palate"},{id:"larynx",pos:{x:e.glottis.x+1.2*n.scale,y:e.glottis.y},label:"Larynx"}]}var $E,Hd=ye(()=>{yr();da();Zc();Vd();Jc();$E={x0:-9.4,x1:Yc.x1,y0:Yc.y0,y1:23.5}});var jd={};bl(jd,{APP_DRAWING:()=>Yd,Anatomy3D:()=>ou,REST_ARTIC:()=>au});function Mn(i,e){if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*(e-n)/(s-n)}return i[i.length-1][1]}function Cs(i,e,t=!1){let n=Math.min(1,Math.abs(e)/i.W),r=Math.pow(1-Math.pow(n,i.pf),1/i.pf);return i.xw+(i.Fs-i.xw)*r+(t?0:i.E*$d(e/i.wf))}function Gx(i,e){let t=e>i.xw,n=t?(e-i.xw)/Math.max(1e-6,i.Fs-i.xw):(i.xw-e)/Math.max(1e-6,i.xw-i.Bk),r=t?i.pf:Tn;return i.W*Math.pow(Math.max(0,1-Math.pow(Math.min(1,n),r)),1/r)}function qx(i,e,t){t.length=0;let n=12,r=10,s=16;for(let a=0;a<n;a++){let l=Math.PI-a/n*(Math.PI/2);t.push(i.xw-(i.xw-i.Bk)*Math.pow(Math.abs(Math.cos(l)),2/Tn),i.W*Math.pow(Math.sin(l),2/Tn))}let o=Math.asin(Math.min(1,Math.pow(e/i.W,i.pf/2)));for(let a=0;a<r;a++){let l=Math.PI/2-a/r*(Math.PI/2-o),c=i.W*Math.pow(Math.sin(l),2/i.pf);t.push(i.xw+(i.Fs-i.xw)*Math.pow(Math.cos(l),2/i.pf)+i.E*$d(c/i.wf),c)}for(let a=0;a<=s;a++){let l=e*(1-a/s);t.push(Cs(i,l),l)}}function iu(i,e,t,n){let r=t/i,s=n/i,o=s>=7?s:7-(7-s)/e,a=1-kt(7.6,9.1,o),l=Mn(Xd,r),c=kt(l-1.5,l+.15,o),u=Mn(Nx,o),d=kt(u-.7,u+.9,r);return a*c*d}function ru(i,e,t,n){let r=t/i,s=n/i,o=s>=7?s:7-(7-s)/e,a=((r-5.2)/2.3)**2+((o-8.3)/2.4)**2;return a<1?(1-a)**2:0}function eu(i,e,t,n){if(e===0||n===0)return[0,0];let r=e*n*i;return[$x*r,Math.sign(t)*Xx*r*kt(.4*i,2.6*i,Math.abs(t))]}function Yx(i,e,t){let n=e.length;if(e.every(Boolean))return[t?[...i,i[0],i[1],i[2]]:i];let r=[],s=t?e.indexOf(!1)+1:0,o=[];for(let a=0;a<n;a++){let l=(s+a)%n;e[l]?o.push(i[3*l],i[3*l+1],i[3*l+2]):(o.length>=6&&r.push(o),o=[])}return o.length>=6&&r.push(o),r}function jx(i,e){let t=[0];for(let o=1;o<i.length;o++)t.push(t[o-1]+Math.hypot(i[o].x-i[o-1].x,i[o].y-i[o-1].y));let n=t[t.length-1],r=[],s=0;for(let o=0;o<e;o++){let a=n*o/(e-1);for(;s<i.length-2&&t[s+1]<a;)s++;let l=(a-t[s])/Math.max(1e-9,t[s+1]-t[s]);r.push({x:i[s].x+(i[s+1].x-i[s].x)*l,y:i[s].y+(i[s+1].y-i[s].y)*l})}return r}function Sa(i,e,t){let n=t*e[e.length-1],r=0;for(;r<i.length-2&&e[r+1]<n;)r++;let s=(n-e[r])/Math.max(1e-9,e[r+1]-e[r]);return{x:i[r].x+(i[r+1].x-i[r].x)*s,y:i[r].y+(i[r+1].y-i[r].y)*s}}function Zx(i){let e=i.tract,t=e.scale,n=i.bodyParams.pharynx,r=ba(i),s=N=>r(0,N).y,o=N=>N/t>=7?N/t:7-(7-N/t)/n,a=(N,W)=>e.P(N,W),l=au,c=i.frame(l),u=_a(i,c,l),d=[...u.skinLower,...u.skinUpper],h=new Aa(d,.08*t,(N,W,G)=>{let $=o(N),se=$>=3.4&&$<=16.1?Mn(Dx,$)*t:1/0,ne=Math.min(W,se),be=2.2+.4*kt(2.5,3.5,$)*(1-kt(17,18.5,$));return{F:W,Bk:G,Fs:ne,W:Mn(Bx,$)*t,xw:G+(ne-G)*Mn(Ox,$),E:W-ne,wf:Mn(Lx,$)*t,pf:be}}),f=a(-2.5,10.5),p=c.upperLip[c.upperLip.length-1].y,m=c.lowerLip[c.lowerLip.length-1].y,g=Wx*t,y=(N,W,G,$)=>W>m&&W<p&&Math.abs(G)<g&&N>$.xw,_=[],x=(N,W,G)=>{for(let $ of Yx(N,W,G)){let se=$.length/3,ne=new Float32Array(se),be=new Float32Array(se);for(let we=0;we<se;we++)ne[we]=iu(t,n,$[3*we],$[3*we+1]),be[we]=ru(t,n,$[3*we],$[3*we+1]);_.push({a:new Float32Array($),w:ne,c:be})}},b=[],v=1.4*t;for(let N=h.y0+.25*t;N<h.y1-.2*t;N+=v){let W=h.at(N);if(!W||W.W<.2*t)continue;qx(W,Math.min(.6*W.W,3.6*t),b);let G=[],$=[],se=b.length/2;for(let ne=0;ne<se;ne++)G.push(b[2*ne],N,b[2*ne+1]);for(let ne=se-2;ne>0;ne--)G.push(b[2*ne],N,-b[2*ne+1]);for(let ne=0;ne<G.length/3;ne++)$.push(!y(G[3*ne],N,G[3*ne+2],W));x(G,$,!0)}let w=.3*t;for(let N of[-3.6,-2.4,-1.2,1.2,2.4,3.6].map(W=>W*t)){let W=[],G=[];for(let $=h.y0+.1*t;$<=h.y1;$+=w){let se=h.at($);if(!se||Math.abs(N)>.97*se.W){x(W,G,!1),W=[],G=[];continue}let ne=Cs(se,N);W.push(ne,$,N),G.push(!y(ne,$,N,se))}x(W,G,!1)}for(let N of[.5,.8].map(W=>W*Math.PI))for(let W of[1,-1]){let G=[],$=[];for(let se=h.y0+.1*t;se<=h.y1;se+=w){let ne=h.at(se);!ne||ne.W<.2*t||(G.push(ne.xw-(ne.xw-ne.Bk)*Math.pow(Math.abs(Math.cos(N)),2/Tn),se,W*ne.W*Math.pow(Math.sin(N),2/Tn)),$.push(!0))}x(G,$,!1)}let E=[],P=[],A=(N,W,G,$,se,ne=!1,be)=>{let we=new $n;se(we),N.push({lines:we.lines,color:W,width:G,alpha:$,hot:ne,kind:be})},D=(N,W,G,$)=>{let se=sn(W.map(([ne,be])=>r(ne,be)),4);se.forEach((ne,be)=>{let we=h.at(ne.y);N.p(ne.x,ne.y,$*((we?Gx(we,ne.x):0)+G(be,se.length)))}),N.end()};A(E,ae.blueDim,1.05,.9,N=>{for(let W of[1,-1]){D(N,[[-2.55,13.4],[-2.85,14.75],[-3.65,15.45],[-4.6,15.25],[-5.2,14.25],[-5.4,12.8],[-5.05,11.3],[-4.55,10.2],[-3.95,9.55],[-3.35,9.65],[-3,10.35]],($,se)=>(.25+1.2*Math.sin(Math.PI*$/(se-1))**1.5)*t,W),D(N,[[-3.15,14.3],[-3.95,14.45],[-4.55,13.5],[-4.6,12.1],[-4.15,11.05]],()=>.55*t,W),D(N,[[-2.7,11.2],[-2.55,11.85],[-2.75,12.35]],()=>.35*t,W);let G=[];for(let $=0;$<=16;$++)G.push([-3.5+.6*Math.cos($/16*Math.PI*2),12+.85*Math.sin($/16*Math.PI*2)]);D(N,G,()=>.12*t,W)}},!1,"outer"),A(E,ae.blueMid,1,.8,N=>{for(let W of[1,-1]){for(let $=14.6;$>=11.3;$-=.15){let se=s($),ne=h.at(se);if(!ne)continue;let be=W*(.3+1.05*(14.6-$)/3.3)*t;N.p(Cs(ne,be),se,be)}N.end();let G=[[7.95,11.05,.95],[7.4,11.15,1.45],[7.25,11.6,1.55],[7.55,12.1,1.35],[8.2,12.15,1]];for(let[$,se,ne]of G)N.p($*t,s(se),W*ne*t);N.end()}},!1,"feature"),A(E,ae.blueMid,1,.9,N=>{for(let W of[1,-1])N.ellipse([8.05*t,s(10.98),W*.62*t],[.42*t,.04*t,0],[0,0,.26*t],16)},!1,"feature");let U=new Aa(u.brain,.08*t,(N,W,G)=>({F:W,Bk:G,Fs:W,W:Mn(Ux,o(N))*t,xw:G+(W-G)*.48,E:0,wf:1,pf:2.3}));A(E,ae.blueMid,.85,.32,N=>{for(let W=U.y0+.6*t;W<U.y1-.15*t;W+=1.5*t){let G=U.at(W);if(G){for(let $=0;$<=48;$++){let se=$/48*Math.PI*2,ne=Math.cos(se),be=Math.sin(se),we=ne>=0?G.pf:Tn,ct=ne>=0?G.xw+(G.Fs-G.xw)*Math.pow(ne,2/we):G.xw-(G.xw-G.Bk)*Math.pow(-ne,2/we);N.p(ct,W,Math.sign(be)*G.W*Math.pow(Math.abs(be),2/we))}N.end()}}for(let W of[.3,.7].map(G=>G*Math.PI))for(let G of[1,-1]){for(let $=U.y0;$<=U.y1;$+=.3*t){let se=U.at($);if(!se)continue;let ne=Math.cos(W),be=Math.sin(W),we=ne>=0?se.pf:Tn,ct=ne>=0?se.xw+(se.Fs-se.xw)*Math.pow(ne,2/we):se.xw-(se.xw-se.Bk)*Math.pow(-ne,2/we);N.p(ct,$,G*se.W*Math.pow(be,2/we))}N.end()}},!1,"brain"),A(E,ae.blueDim,.9,.6,N=>{for(let W=0;W<9;W++){let G=-4.4+W*1.75;if(G>10.5)break;let $=xa(G)-2.25,se=a($,G+.08),ne=a($,G+1.32),be=a($+.8,0).x,we=.8*t,ct=1.05*t;for(let De of[se.y,ne.y])N.ellipse([be,De,0],[we,0,0],[0,0,ct],24);for(let De of[.25,.75,1.25,1.75].map(Un=>Un*Math.PI))N.p(be+we*Math.cos(De),se.y,ct*Math.sin(De)).p(be+we*Math.cos(De),ne.y,ct*Math.sin(De)).end();let mt=(se.y+ne.y)/2,vt=be-2.15*t;N.ellipse([vt,mt,0],[.72*t,0,0],[0,0,.88*t],20);for(let De of[1,-1])N.p(be-.7*t,mt,De*.55*t).p(vt+.45*t,mt,De*.72*t).end(),N.p(be-.5*t,mt,De*.95*t).p(be-.9*t,mt-.1*t,De*2.3*t).end();N.p(vt-.72*t,mt,0).p(vt-1.8*t,mt-.55*t,0).end()}},!1,"spine"),A(E,ae.blueDim,.85,.5,N=>{let W=a(-4.9,0).x;for(let G=-4.4;G<=11;G+=1.75)N.ellipse([W,a(0,G).y,0],[.42*t,0,0],[0,0,.6*t],16);for(let G of[1,-1])N.p(W,a(0,-4.6).y,G*.6*t).p(W,a(0,11.4).y,G*.6*t).end()},!1,"spine"),A(E,ae.blueDim,.9,.7,N=>{for(let W of[1,-1]){for(let G of u.nasal)N.p(G.x,G.y,W*1.2*t);N.end(!0);for(let G of u.turbinates){for(let $ of G)N.p($.x,$.y,W*.95*t);N.end()}}});let K=(N,W,G)=>{let $=[];for(let se=0;se<=60;se++){let ne=G*se/60;$.push({x:N-W*Math.pow(ne/G,1.85),y:ne})}return{pts:$,cum:su($)}},J=(N,W,G,$,se,ne,be)=>{let we=K(W,G,$),ct=we.cum[we.cum.length-1],mt=se.reduce((De,Un)=>De+Un[0],0),vt=.97*ct/(mt*t);for(let De of[1,-1]){let Un=0;for(let[Si,Wt,Gt]of se){let gt=Si*t*vt,Ft=Wt*t,fl=Gt*t,Ai=(Un+gt/2)/ct;Un+=gt;let ti=Sa(we.pts,we.cum,Ai),mn=Sa(we.pts,we.cum,Math.min(1,Ai+.01)),ni=Sa(we.pts,we.cum,Math.max(0,Ai-.01)),ii=mn.x-ni.x,Zi=mn.y-ni.y,oo=Math.hypot(ii,Zi)||1;ii/=oo,Zi/=oo;let pl=Zi,ao=-ii,lo=ne(ti.y/$),co=(Me,ut,Ki=0)=>[ti.x+ii*Me-pl*Ki,lo+be*ut,De*(ti.y+Zi*Me-ao*Ki)];for(let[Me,ut]of[[-.5,0],[-.5,.55],[-.38,1],[0,1.08],[.38,1],[.5,.55],[.5,0]])N.p(...co(Me*gt,ut*Ft));N.end(!0);for(let[Me,ut]of[[-.45,.1],[.45,.1],[.45,.9],[-.45,.9]])N.p(...co(Me*gt,0,ut*fl));N.end(!0)}}},ie=a(7.3,0).x,q=4.2*t,he=2.65*t;A(E,ae.blue,1,.8,N=>J(N,ie,q,he,Vx,W=>(7.95+.3*W*W)*t,1),!1,"bone"),A(E,ae.blueMid,1,.6,N=>{for(let W of[0,2,4,5,6,7]){let G=u.palOral[W],$=Math.max(0,(ie-G.x)/q),se=($>=1?he:he*Math.pow($,1/1.85))-.45*t,ne=(8.95+.3*Math.min(1,se/he)**2)*t;if(!(se<.6*t||G.y<ne+.15*t)){for(let be=0;be<=20;be++){let we=se*(be/10-1);N.p(G.x,ne+(G.y-ne)*Math.pow(1-Math.pow(Math.abs(we)/se,2.4),.7),we)}N.end()}}});let O=(N,W,G)=>{let $=a(N,W);return[$.x,$.y,G*t]},re=(N,W,G)=>{let $=W.map(([se,ne,be])=>O(se,ne,G*be));for(let se=0;se<$.length-1;se++){let ne=$[Math.max(0,se-1)],be=$[se],we=$[se+1],ct=$[Math.min($.length-1,se+2)];for(let mt=0;mt<4;mt++){let vt=mt/4,De=vt*vt,Un=De*vt,Si=(Wt,Gt,gt,Ft)=>.5*(2*Gt+(-Wt+gt)*vt+(2*Wt-5*Gt+4*gt-Ft)*De+(-Wt+3*Gt-3*gt+Ft)*Un);N.p(Si(ne[0],be[0],we[0],ct[0]),Si(ne[1],be[1],we[1],ct[1]),Si(ne[2],be[2],we[2],ct[2]))}}N.p(...$[$.length-1]),N.end()};A(P,ae.red,1.25,.9,N=>{for(let W of[1,-1]){re(N,[[6.4,4.6,0],[5.6,4.45,1.5],[4.5,4.4,2.6],[3.2,4.5,3.5],[1.8,4.85,4.15],[.4,5.6,4.6],[-.55,6.6,4.85],[-.9,7.6,4.9],[-1.45,8.9,4.95],[-1.9,9.7,5],[-2.15,10.2,5]],W),re(N,[[-1.8,10.25,4.95],[-.9,9.4,4.85],[.15,10.1,4.6],[.6,8.9,4.35],[1.1,7.7,4],[1.9,7.2,3.55]],W);let G=O(-2.5,10.5,W*4.95);N.ellipse(G,[.45*t,0,0],[0,.12*t,.85*t],16)}}),A(P,ae.red,1,.55,N=>{for(let W of[1,-1]){re(N,[[1.9,7.2,3.55],[3,7.15,3.15],[4.3,7.1,2.6],[5.4,7.05,1.85],[6.2,7.05,1.05],[6.72,7.15,0]],W);for(let[G,$,se,ne,be]of[[3,3.15,3.2,4.5,3.5],[5.4,1.85,5.6,4.45,1.5],[1.9,3.55,1.8,4.85,4.15]])re(N,[[G,7.15,$],[(G+se)/2,5.9,($+be)/2+.15],[se,ne,be]],W)}});let z=new $n;re(z,[[7.25,6.75,0],[7.4,5.4,0],[6.4,4.6,0],[5.6,5,0],[5.9,6.2,0],[6.45,6.55,0]],1);let L=z.lines[0],ge=a(6.98,0).x,Te=4*t,Ae=2.5*t;A(P,ae.blue,1,.8,N=>J(N,ge,Te,Ae,Hx,W=>(7.75+.45*Math.pow(W,1.5))*t,-1));let Be=r(6.15,15.35),rt=new T(.3*t,(h.y0+h.y1)/2,0);return{model:i,head:h,condyle:f,lipHalf:g,lipTop:p,lipBottom:m,center:rt,shell:_,fixed:E,jaw:P,chin:L,eyes:[[Be.x,Be.y,3.15*t],[Be.x,Be.y,-3.15*t]],eyeR:1.05*t}}function tu(i,e,t,n){let r=i-t.x,s=e-t.y,o=Math.cos(n),a=Math.sin(n);return[t.x+r*o-s*a,t.y+r*a+s*o]}function nu(i,e,t){let n=0,r=1/0;for(let s=0;s<e.length;s++){let o=Math.abs(e[s]-t);o<r&&(r=o,n=s)}return i[n]??0}var kt,Wd,Bx,Dx,Lx,Ox,Xd,Nx,Ux,kx,zx,Vx,Hx,Wx,Tn,$d,Aa,$n,Xx,$x,su,Kx,au,Yd,ou,Gd,qd,_r,Zd=ye(()=>{Li();Dc();yr();Uc();da();Xc();Zc();Hd();Jc();kt=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Wd=i=>Math.max(0,Math.min(1,i));Bx=[[-4.6,5.3],[0,5.4],[2.5,5.5],[4.5,5.25],[6.5,5.5],[8.5,6.1],[10.5,6.6],[12.5,7],[15,7.3],[17.5,7.65],[19.5,7.4],[21,6.5],[22.2,4.6],[23,1]],Dx=[[3.4,5.9],[4.6,6.2],[5.7,6.15],[6.5,6.2],[8,6.35],[9.5,6.35],[10.6,6.55],[11.6,6.75],[12.6,6.9],[13.9,7.15],[15,7.45],[16.1,7.95]],Lx=[[3.4,2],[4.6,2.2],[5.7,2.4],[6.5,2.6],[10.6,1.7],[11,1.75],[11.65,1.2],[12.6,.95],[13.9,.75],[15,.9],[16.1,1.6]],Ox=[[-4.6,.5],[3,.5],[6,.42],[12,.42],[16,.45],[23,.45]],Xd=[[-3,8.5],[-1.6,8],[-.6,6.4],[1.2,4.6],[3.5,3.6],[5.3,3],[7.3,3.3],[8.6,4.4]],Nx=[[6,-.6],[7.4,-.8],[9.6,-1.9],[10.6,-2.5],[12,-2.6]],Ux=[[12.3,4],[13,5.6],[14.5,6.4],[16.5,6.9],[18.5,6.6],[20,5.4],[21,3.6],[21.45,.5]],kx=[[0,1.5],[.15,1.9],[.35,2.35],[.6,2.45],[.8,2.2],[.92,1.5],[1,.55]],zx=[[0,1.3],[.35,1.1],[.7,.9],[.9,.55],[1,.25]],Vx=[[.85,1.05,.7],[.68,.95,.65],[.78,1.1,.8],[.7,.85,.9],[.68,.8,.9],[1,.75,1.1],[.92,.7,1.05]],Hx=[[.54,.9,.6],[.6,.92,.62],[.7,1,.75],[.7,.85,.8],[.72,.8,.85],[1.1,.72,1.05],[1.05,.7,1]],Wx=3,Tn=2.2,$d=i=>Math.abs(i)<1?(1-i*i)**2:0;Aa=class{constructor(e,t,n){this.dy=t;let r=1/0,s=-1/0;for(let o of e)r=Math.min(r,o.y),s=Math.max(s,o.y);this.y0=r,this.y1=s;for(let o=r;o<=s;o+=t){let a=-1/0,l=1/0;for(let c=0;c<e.length-1;c++){let u=e[c],d=e[c+1];if(u.y>o==d.y>o)continue;let h=u.x+(d.x-u.x)*(o-u.y)/(d.y-u.y);a=Math.max(a,h),l=Math.min(l,h)}this.rows.push(a>l?n(o,a,l):null)}}dy;rows=[];y0;y1;at(e){let t=(e-this.y0)/this.dy,n=Math.floor(t);if(n<0||n>=this.rows.length-1)return null;let r=this.rows[n],s=this.rows[n+1];if(!r||!s)return r??s;let o=t-n,a=(l,c)=>l+(c-l)*o;return{F:a(r.F,s.F),Bk:a(r.Bk,s.Bk),Fs:a(r.Fs,s.Fs),W:a(r.W,s.W),xw:a(r.xw,s.xw),E:a(r.E,s.E),wf:a(r.wf,s.wf),pf:a(r.pf,s.pf)}}},$n=class{lines=[];cur=[];p(e,t,n){return this.cur.push(e,t,n),this}end(e=!1){e&&this.cur.length>=3&&this.cur.push(this.cur[0],this.cur[1],this.cur[2]),this.cur.length>=6&&this.lines.push(new Float32Array(this.cur)),this.cur=[]}ellipse(e,t,n,r=24,s=0,o=Math.PI*2){for(let a=0;a<=r;a++){let l=s+(o-s)*a/r,c=Math.cos(l),u=Math.sin(l);this.p(e[0]+t[0]*c+n[0]*u,e[1]+t[1]*c+n[1]*u,e[2]+t[2]*c+n[2]*u)}this.end()}};Xx=1.7,$x=.55;su=i=>{let e=[0];for(let t=1;t<i.length;t++)e.push(e[t-1]+Math.hypot(i[t].x-i[t-1].x,i[t].y-i[t-1].y));return e};Kx=[.09,.06,.03],au={...ws,jaw:0,lipAp:0,labiodental:0},Yd={inner:1,bone:1,outline:1,shell:1,features:1,lipSkin:!0,mounted:!1,fade:null},ou=class{scene=new us;camera=new mi(24,1,5,2e3);beams=new As;rest=null;w=1;h=1;compact=!1;centred=!1;drawing={...Yd};facing=1;gazeAtCamera=!1;clock=0;gaze=new Ms;face=new br;eye=new T;turn=new Yt;euler=new wn;strobe=0;tmp=new Ss;particles=[];echoes=[];lastEcho=-1;sparkSeed=7;k=1;ring={n:0,s:new Float64Array(80),cx:new Float64Array(80),cy:new Float64Array(80),ux:new Float64Array(80),uy:new Float64Array(80),a:new Float64Array(80),b:new Float64Array(80)};v3=new T;right=new T;toHead=new Ge;caliper=null;constructor(){this.scene.add(this.beams.group),this.scene.fog=new cs(0,50,100);for(let e=0;e<200;e++)this.particles.push({s:Math.random()*17,u:Math.random()*2-1,v:Math.random()*2-1,life:Math.random(),px:NaN,py:NaN,pz:NaN})}get headGroup(){return this.beams.group}headShape(e){let t=this.restFor(e).head;return{y0:t.y0,y1:t.y1,at:n=>t.at(n)}}skinAt(e,t,n){let r=this.restFor(e),s=r.head.at(t);if(!s)return null;let o=e.tract.scale,a=e.bodyParams.pharynx,l=v=>{let w=Math.min(Math.PI,Math.abs(n)),E=n<0?-1:1;if(w<=Math.PI/2){let P=v.W*Math.pow(Math.sin(w),2/v.pf);return{x:Cs(v,P),z:E*P}}return{x:v.xw-(v.xw-v.Bk)*Math.pow(Math.abs(Math.cos(w)),2/Tn),z:E*v.W*Math.pow(Math.sin(w),2/Tn)}},c=l(s),u=t/o>=7?t/o:7-(7-t/o)/a,d=c.x/o,h=kt(-3.6,-2.2,d);if(h<=0||u>11)return{...c,face:0};let f=Math.min(d,7.5-8.1*Math.pow(Math.min(1,Math.abs(c.z)/o/5),1.6)),p=Mn(Xd,Math.min(8.6,f)),m=1.6-1.25*kt(1,6,f),g=kt(p-.25,p-.25+m,u);if(g>=1)return{...c,face:h};let y=2.3,_=(u>y?y>=7?y:7-(7-y)*a:u)*o,x=l(r.head.at(u>y?_:t)??s),b=1-h*(1-g);return{x:x.x+(c.x-x.x)*b,z:x.z+(c.z-x.z)*b,face:h*g}}skinTurn(e,t,n,r){let s=this.restFor(e).head.at(t);if(!s)return Math.atan2(r,n);let o=Math.min(1,Math.abs(r)/s.W);return(r<0?-1:1)*(n>=s.xw?Math.asin(Math.pow(o,s.pf/2)):Math.PI-Math.asin(Math.pow(o,Tn/2)))}skinWeights(e,t,n){let r=e.tract.scale,s=e.bodyParams.pharynx;return{jaw:iu(r,s,t,n),cheek:ru(r,s,t,n)}}skinNow(e,t,n,r,s,o){let a=this.restFor(e),l=e.tract.scale,c=Ts(e,t.jaw),u=a.condyle;for(let d=0;d<r.length;d++){let h=n[3*d+2],[f,p]=eu(l,s[d],h,this.face.puff),[m,g]=r[d]?tu(n[3*d]+f,n[3*d+1],u,c*r[d]):[n[3*d]+f,n[3*d+1]];o[3*d]=m,o[3*d+1]=g,o[3*d+2]=h+p}}lipBox(e){let t=this.restFor(e);return{bottom:t.lipBottom,top:t.lipTop,half:t.lipHalf}}lipEdges(e,t=au,n=24){let r=this.restFor(e),{pt:s,Wm:o,open:a}=this.lipPatch(r,e,e.frame(t),t,Ts(e,t.jaw)),l=new Float32Array(3*(n+1)),c=new Float32Array(3*(n+1));for(let u=0;u<=n;u++){let d=-o+2*o*u/n;l.set(s(!0,0,d),3*u),c.set(a&&u>0&&u<n?s(!1,0,d):l.subarray(3*u,3*u+3),3*u)}return{upper:l,lower:c}}pivot(e){return this.pivotOf(this.restFor(e),e.tract.scale,new T)}pivotOf(e,t,n){return n.set(-2.4*t,e.head.y0+.42*(e.condyle.y-e.head.y0),0)}dispose(){this.beams.dispose()}resetMotion(){this.face=new br,this.echoes=[],this.lastEcho=-1,this.strobe=0;for(let e of this.particles)e.px=NaN}resize(e,t){this.w=e,this.h=t,this.compact=e<560,this.camera.aspect=e/t,this.compact||this.centred?this.camera.clearViewOffset():this.camera.setViewOffset(e,t,.1*e,0,e,t),this.camera.updateProjectionMatrix(),this.beams.setResolution(e,t);for(let n of this.particles)n.px=NaN}poses(e){let t=this.restFor(e),n=Math.tan(this.camera.fov*Math.PI/360),r=1.1*Math.max(15.2/n,11/(n*Math.max(.3,this.camera.aspect))),s=t.center.clone(),o=this.facing>0?.62:Math.PI-.62,a=.2;return{target:s,home:s.clone().add(new T(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(r)),side:s.clone().add(new T(0,0,this.facing*r))}}restFor(e){return(!this.rest||this.rest.model!==e)&&(this.rest=Zx(e)),this.rest}project(e,t,n,r=this.camera){let s=this.v3.set(e,t,n).applyMatrix4(this.beams.group.matrixWorld).project(r);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}pxPerCmAt(e,t,n,r=this.camera){let s=this.right.setFromMatrixColumn(r.matrixWorld,0).transformDirection(this.toHead.copy(this.beams.group.matrixWorld).invert()),[o,a]=this.project(e,t,n,r),[l,c]=this.project(e+s.x,t+s.y,n+s.z,r);return Math.hypot(l-o,c-a)}crown(e){let t=this.restFor(e),n=e.tract.scale,r=t.head.at(t.head.y1-1.2*n),s=r?(r.F+r.Bk)/2:t.center.x,[o,a]=this.project(s,t.head.y1,0);return{x:o,y:a,cmPx:this.pxPerCmAt(s,t.head.y1,0)}}faceView(e,t,n,r=this.camera){let s=Qc(e,t,n).find(o=>o.id==="lips").pos;return{handles:Qc,X:o=>this.project(o.x,o.y,0,r)[0],Y:o=>this.project(o.x,o.y,0,r)[1],pxPerCm:this.pxPerCmAt(s.x,s.y,0,r)}}update(e,t,n,r,s,o){this.clock+=o;let a=this.restFor(e),l=e.tract.scale,c=this.face;this.headPose(a,l);let u=Ts(e,n.jaw),d=a.condyle,h=this.beams,f=this.camera.position.distanceTo(a.center),p=this.scene.fog;p.near=f-3*l,p.far=f+30*l,h.begin();let m=(O,re=0)=>{let z=new Float32Array(O.length*3);return O.forEach((L,ge)=>{z[3*ge]=L.x,z[3*ge+1]=L.y,z[3*ge+2]=re}),z},g=this.v3.copy(this.eye).sub(a.center).normalize(),y=kt(.25,.8,Math.abs(g.z)),_=.22+.78*y,x=.45+.55*y,b=(O,re,z,L={},ge=_)=>h.line(m(O),O.length,re,z,{...L,alpha:(L.alpha??1)*ge}),v=(O,re,z)=>z===0?[O,re]:tu(O,re,d,z);this.k=l;let w=this.drawing,E=w.parts?.pop,P=E??Math.min(1.35,1+.45*Math.max(0,w.features-1));h.fade=w.fade;for(let O of a.fixed){let re=O.kind==="feature";h.gain=re?w.features:O.kind==="bone"?w.bone:O.kind==="outer"?w.parts?.ears??1:O.kind==="brain"?w.parts?.brain??w.inner:O.kind==="spine"?w.parts?.spine??w.inner:w.inner;let z=re&&w.features>1?ae.blue:O.color;for(let L of O.lines)h.line(L,L.length/3,z,re?O.width*P:O.width,{alpha:O.alpha,hot:O.hot})}h.gain=w.bone;for(let O of a.jaw)for(let re of O.lines){let z=this.tmp.reset();for(let L=0;L<re.length;L+=3){let[ge,Te]=v(re[L],re[L+1],u);z.p(ge,Te,re[L+2])}h.poly(z,O.color,O.width,{alpha:O.alpha,hot:O.hot})}h.gain=w.shell;for(let O of w.shell>0?a.shell:[]){let re=this.tmp.reset();for(let z=0;z<O.w.length;z++){let L=O.a[3*z+2],[ge,Te]=eu(l,O.c[z],L,c.puff),[Ae,Be]=v(O.a[3*z]+ge,O.a[3*z+1],u*O.w[z]);re.p(Ae,Be,L+Te)}h.poly(re,ae.blueDim,.85,{alpha:.42})}let A=_a(e,t,n);if(h.gain=w.parts?.skull??w.inner,b(A.inset,ae.blueDim,.9,{alpha:.5}),b(A.skull,ae.blueDim,.9,{close:!0,alpha:.6}),h.gain=w.parts?.brain??w.inner,b(A.brain,ae.blueMid,1,{close:!0,alpha:.75}),b(A.sulcus,ae.blueDim,.9),h.gain=w.inner,b(A.nasal,ae.blueMid,1,{close:!0}),b(A.palOral,ae.blueMid,1.1),b(A.palNasal,ae.blueMid,1.1),h.gain=w.outline,b(A.skinLower,ae.blue,1.5),b(A.skinUpper,ae.blue,1.5),h.gain=w.inner,b(A.outerWall,ae.blue,1.4,{hot:!0}),b(t.inner,ae.blue,1.3,{alpha:.9}),b(A.glottisWall,ae.blue,1.2,{alpha:.8}),h.gain=w.features,this.eyes(a,o,P),E){let O=ge=>ba(e)(0,ge).y,re=O(10.9),z=O(15),L=[];for(let ge of A.skinUpper)if(ge.y>=re&&ge.y<=z)L.push(ge);else if(L.length)break;L.length>1&&h.line(m(L),L.length,ae.blue,1.4*P)}h.gain=w.inner,this.airway(e,t,r,s,l),this.velum(t,l),this.epiglottis(t,l,x),this.larynx(e,t,n,r,l,o,a.head.y0,_);let D=m(t.tongue),U=(O,re)=>m(ha(O.map(z=>[z.x,z.y]),re).map(([z,L])=>({x:z,y:L}))),K=U(t.upperLip,2),J=U(t.lowerLip,2);h.gain=w.features;let ie=this.lips(a,e,t,n,u,P),q=a.chin,he=new Float32Array(q.length);for(let O=0;O<q.length;O+=3){let[re,z]=v(q[O],q[O+1],u);he[O]=re,he[O+1]=z}if(r&&this.clock-this.lastEcho>=.028){this.lastEcho=this.clock;let O=[{a:D,color:ae.green},{a:he,color:ae.red},{a:K,color:ae.pink},{a:J,color:ae.pink}];for(ie&&O.push({a:ie,color:ae.pink}),this.echoes.push({t:this.clock,lines:O});this.echoes.length&&this.clock-this.echoes[0].t>.12;)this.echoes.shift()}h.gain=w.inner,r&&Kx.forEach((O,re)=>{let z=this.nearestEcho(this.clock-O);if(z)for(let L of z.lines)h.line(L.a,L.a.length/3,L.color,1,{alpha:(.1+.07*re)*x})}),this.tongue(t,n,l),h.line(D,t.tongue.length,ae.green,1.6,{hot:!0,alpha:x}),h.gain=w.bone,h.line(he,he.length/3,ae.red,1.5,{hot:!0,alpha:x}),h.gain=1,h.line(K,K.length/3,ae.pink,1.5,{hot:!0,alpha:x}),h.line(J,J.length/3,ae.pink,1.5,{hot:!0,alpha:x}),h.gain=w.inner,b(ha(t.velum.map(O=>[O.x,O.y]),3).map(([O,re])=>({x:O,y:re})),ae.white,1.25,{alpha:.92},x),s.particles&&r&&this.drawParticles(e,t,r,o),r&&this.drawTurbulence(e,t,r),this.caliper=null,h.gain=1,s.calipers&&this.drawCaliper(t),h.end()}nearestEcho(e){let t=null,n=.016;for(let r of this.echoes){let s=Math.abs(r.t-e);s<n&&(n=s,t=r)}return t}headPose(e,t){let n=this.beams.group,r=this.pivotOf(e,t,this.v3);this.drawing.mounted?this.turn.identity():this.turn.setFromEuler(this.euler.set(this.face.tilt,0,this.face.nod)),n.quaternion.copy(this.turn),n.position.copy(r).sub(r.applyQuaternion(this.turn)),n.updateMatrixWorld(!0),this.eye.copy(this.camera.position),n.worldToLocal(this.eye)}eyes(e,t,n=1){let r=this.gaze,s=this.face,o=this.eye,a;if(this.gazeAtCamera){let[p,m]=e.eyes,g=o.x-(p[0]+m[0])/2,y=o.y-(p[1]+m[1])/2,_=o.z-(p[2]+m[2])/2,x=(b,v)=>Math.max(-v,Math.min(v,b));a={pitch:x(Math.atan2(y,Math.hypot(g,_)),.55),yaw:x(Math.atan2(_,g),.9)}}r.update(this.clock,t,a);let l=e.eyeR,c=r.pitch+(a?0:1.3*s.lookUp),u=[Math.cos(c)*Math.cos(r.yaw),Math.sin(c),Math.cos(c)*Math.sin(r.yaw)],d=p=>{let m=Math.abs(p[1])>.9?[1,0,0]:[0,1,0],g=qd(Gd(m,p));return[g,Gd(p,g)]},h=1-kt(.4,.9,s.lid),f=Math.max(0,s.brow);for(let p of e.eyes){let m=qd([o.x-p[0],o.y-p[1],o.z-p[2]]),[g,y]=d(m),_=new $n;_.ellipse(p,_r(g,l),_r(y,l),36);let[x,b]=d(u),v=[p[0]+u[0]*l*.86,p[1]+u[1]*l*.86,p[2]+u[2]*l*.86];_.ellipse(v,_r(x,l*.5),_r(b,l*.5),24);let w=[p[0]+u[0]*l*.97,p[1]+u[1]*l*.97,p[2]+u[2]*l*.97];_.ellipse(w,_r(x,l*.2),_r(b,l*.2),14);let E=Math.sign(p[2]),P=(ie,q,he)=>ie*(1-q*q)+.06*q*E*he,A=ie=>{for(let q=0;q<=16;q++){let he=-1+q/8,O=E*he*.95,re=P(-.36,he,-1),z=ie?P(.5+.2*f,he,1)*(1-s.lid)+(re+.03)*s.lid:re;_.p(p[0]+1.04*l*Math.cos(z)*Math.cos(O),p[1]+1.04*l*Math.sin(z),p[2]+1.04*l*Math.cos(z)*Math.sin(O))}_.end()};A(!0),A(!1);let D=.3*s.brow,U=.28*Math.max(0,-s.brow),K=.22*s.lid*f;for(let ie=0;ie<=12;ie++){let q=-1+ie/6,he=E*(.15+q*.62),O=(1-q)/2,re=.82+.12*(1-q*q)-.06*q+D+(K-U)*O;_.p(p[0]+1.32*l*Math.cos(re)*Math.cos(he),p[1]+1.32*l*Math.sin(re),p[2]+1.32*l*Math.cos(re)*Math.sin(he))}_.end();let J=[[ae.blueMid,1,.35],[ae.blue,1,.9*h],[ae.blue,1,.7*h],[ae.blue,1.25,.95],[ae.blue,1.05,.75],[ae.blueMid,1.3,.8]];_.lines.forEach((ie,q)=>this.beams.line(ie,ie.length/3,J[q][0],J[q][1]*n,{alpha:J[q][2]}))}}lips(e,t,n,r,s,o=1){let a=t.tract.scale,l=this.beams,c=this.tmp,{pt:u,Wm:d,Wl:h,open:f}=this.lipPatch(e,t,n,r,s),p=(y,_,x,b,v)=>{c.reset();for(let w=0;w<=v;w++){let E=x+(b-x)*w/v;c.p(...u(y,_(E),E))}return c},m=[.66,.88];for(let y of[!0,!1]){for(let b of this.drawing.lipSkin?m:[])l.poly(p(y,()=>b,-h,h,24),ae.blueDim,.85,{alpha:.42});for(let b of this.drawing.lipSkin?[-.8,-.5,.5,.8].map(v=>v*h):[]){c.reset();for(let v=0;v<=8;v++)c.p(...u(y,.45+.55*v/8,b));l.poly(c,ae.blueDim,.85,{alpha:.42})}let _=Math.min(h,d+.3*a),x=b=>{let v=Math.sqrt(Math.max(0,1-(b/_)**2)),w=y?-.07*Math.exp(-((b/(.32*a))**2))+.05*Math.exp(-(((Math.abs(b)-.55*a)/(.3*a))**2)):0;return Math.max(0,(y?.42:.45)*v+w*v)};l.poly(p(y,x,-_,_,28),ae.pink,1.3*o,{alpha:.95}),l.poly(p(y,b=>.45*x(b),-_,_,28),ae.pink,1*o,{alpha:.45})}for(let y of[1,-1])l.poly(p(!0,()=>0,y*d,y*h,6),ae.pink,1*o,{alpha:.6});let g=24;c.reset();for(let y=0;y<=g;y++)c.p(...u(!0,0,-d+2*d*y/g));if(f)for(let y=g-1;y>0;y--)c.p(...u(!1,0,-d+2*d*y/g));return l.poly(c,ae.pink,this.drawing.parts?.pop?2.1*o:2.1,{hot:!0,close:f}),f?c.a.slice(0,c.n*3):null}lipPatch(e,t,n,r,s){let o=t.tract.scale,a=e.condyle,l=e.head,c=t.bodyParams.pharynx,u=e.lipHalf,d=Math.max(.3*o,(1.1+(t.bodyParams.lipWidth-1.1)*Wd(r.lipWidth))*o/2),h=n.upperLip.slice(6),f=n.lowerLip.slice(6).map(U=>ua(U,a,-s)),p=su(h),m=su(f),g=h[0],y=f[0],_=(g.y+y.y)/2,x=(U,K)=>{let J=l.at(U);return J?Cs(J,K,!0):0},b=g.x-x(g.y,0),v=y.x-x(y.y,0),w=(b+v)/2,E=h[h.length-1].y,P=f[f.length-1].y,A=(U,K,J)=>{let ie=Math.sqrt(Math.max(0,1-(J/d)**2)),q=Sa(U?h:f,U?p:m,K),he=U?g:y,O=U?E:P,re=_+(he.y-_)*ie,z=O-he.y,L=re+(q.y-he.y)*(O-re)/(Math.abs(z)<1e-4?1e-4:z),ge=Math.pow(Math.max(0,1-(J/u)**2),1.5),Te=q.x-x(q.y,0)+(w-(U?b:v))*(1-ie)*(1-K),Ae=x(L,J)+Te*ge,Be=U?.5*(1-ie)*(1-K):.5*(1+ie)+.5*(1-ie)*K,rt=Be+(iu(o,c,Ae,L)-Be)*kt(d,u,Math.abs(J)),[N,W]=eu(o,ru(o,c,Ae,L),J,this.face.puff),[G,$]=rt?tu(Ae+N,L,a,s*rt):[Ae+N,L];return[G,$,J+W]},D=n.upperLip[6].y-n.lowerLip[6].y>.02*o;return{pt:A,Wm:d,Wl:u,open:D}}tongue(e,t,n){let r=e.tongue,s=0,o=1/0;r.forEach((f,p)=>{let m=(f.x-e.tip.x)**2+(f.y-e.tip.y)**2;m<o&&(o=m,s=p)});let a=22,l=jx(r.slice(0,s+1),a),c=Wd(t.lateral),u=l.map((f,p)=>{let m=l[Math.max(0,p-1)],g=l[Math.min(a-1,p+1)],y=g.x-m.x,_=g.y-m.y,x=Math.hypot(y,_)||1;y/=x,_/=x;let b=p/(a-1);return{p:f,nx:-_,ny:y,W:Mn(kx,b)*n,h:(Mn(zx,b)+.8*c*kt(.45,.8,b))*n}}),d=(f,p)=>{let m=f.h*(1-Math.cos(p));return[f.p.x-f.nx*m,f.p.y-f.ny*m,f.W*Math.sin(p)]},h=this.tmp;for(let f=1;f<a-1;f+=2){h.reset();for(let p=0;p<=12;p++)h.p(...d(u[f],-Math.PI/2+Math.PI*p/12));this.beams.poly(h,ae.green,1,{alpha:.5})}for(let f of[-Math.PI/2,-Math.PI/4,Math.PI/4,Math.PI/2]){h.reset();for(let p of u)h.p(...d(p,f));this.beams.poly(h,ae.green,Math.abs(f)>1?1.25:1,{alpha:Math.abs(f)>1?.8:.45})}}airway(e,t,n,r,s){let o=t.grid,a=this.ring;if(a.n=0,o.length<2)return;let l=n?e.nodeS(n.t.phLen,n.t.orLen):null,c=r.pressure&&n&&l&&l.length===n.t.pressureRms.length,u=-1,d=0;for(let m=0;m<o.length&&a.n<a.s.length;m++){let g=o[m],y=g.outer.x-g.inner.x,_=g.outer.y-g.inner.y,x=Math.hypot(y,_);x>1e-4&&(u=y/x,d=_/x);let b=g.d/2,v=a.n++;a.s[v]=g.s,a.cx[v]=g.outer.x-u*b,a.cy[v]=g.outer.y-d*b,a.ux[v]=u,a.uy[v]=d,a.a[v]=b,a.b[v]=g.d>.01?Math.min(3.5*s,2*g.area/(Math.PI*g.d)):0}let h=this.tmp,f=this.eye;for(let m=0;m<a.n;m+=2){h.reset();for(let v=0;v<=24;v++){let w=v/24*Math.PI*2,E=Math.cos(w)*a.a[m],P=Math.sin(w)*a.b[m];h.p(a.cx[m]+a.ux[m]*E,a.cy[m]+a.uy[m]*E,P)}let g=f.x-a.cx[m],y=f.y-a.cy[m],_=f.z,x=Math.abs(a.uy[m]*g-a.ux[m]*y)/(Math.hypot(g,y,_)||1),b=1-.65*x*x;if(c){let v=Math.pow(Nc(nu(n.t.pressureRms,l,a.s[m])),.85);this.beams.poly(h,Oc(v),.85,{alpha:(.25+.65*v)*b})}else this.beams.poly(h,ae.blueDim,.85,{alpha:(r.grid?.8:.45)*b})}for(let m of[1,-1]){h.reset();for(let g=0;g<a.n;g++)h.p(a.cx[g],a.cy[g],m*a.b[g]);this.beams.poly(h,ae.blue,1,{alpha:.55})}let p=t.glottis;for(let m of[.3,.65]){let g=p.x+(a.cx[0]-p.x)*m,y=p.y+(a.cy[0]-p.y)*m,_=(.55+.25*m)*s;h.reset();for(let x=0;x<=20;x++)h.p(g+_*Math.cos(x/20*Math.PI*2),y,_*Math.sin(x/20*Math.PI*2));this.beams.poly(h,ae.blueDim,.9,{alpha:.6})}}airPoint(e,t,n,r){let s=this.ring;if(s.n<2)return null;if(t<=s.s[0]){let h=Math.max(0,t/Math.max(.01,s.s[0])),f=e.glottis;return[f.x+(s.cx[0]-f.x)*h+n*.3*this.k,f.y+(s.cy[0]-f.y)*h,r*.45*this.k]}let o=0,a=s.n-1;if(t>=s.s[a])return null;for(;a-o>1;){let h=o+a>>1;s.s[h]<=t?o=h:a=h}let l=(t-s.s[o])/Math.max(1e-6,s.s[a]-s.s[o]),c=h=>h[o]+(h[a]-h[o])*l,u=c(s.a)*n*.82,d=c(s.b)*r*.82;return[c(s.cx)+c(s.ux)*u,c(s.cy)+c(s.uy)*u,d]}drawParticles(e,t,n,r){let s=n.t,o=e.nodeS(s.phLen,s.orLen),a=new Float32Array(s.phAreas.length+s.orAreas.length);a.set(s.phAreas,0),a.set(s.orAreas,s.phAreas.length);let l=t.lipS;for(let c of this.particles){let u=nu(s.flow,o,c.s),d=Math.max(.05,nu(a,o,c.s)),h=u/d,f=Math.sign(h)*2.2*Math.log1p(Math.abs(h)/30);if(c.s+=f*r,c.life-=r*.25,(c.s>l||c.s<0||c.life<=0||Math.abs(h)<3)&&!(Math.abs(h)<3&&c.life>0)){c.s=Math.random()*.8,c.u=Math.random()*2-1,c.v=Math.random()*2-1,c.life=.6+Math.random()*.8,c.px=NaN;continue}let p=this.airPoint(t,c.s,c.u,c.v);if(p){if(Number.isFinite(c.px)){let m=Math.min(2,Math.floor(Math.min(1,Math.abs(f)/6)*Math.min(1,c.life)*3));this.beams.seg(c.px,c.py,c.pz,p[0],p[1],p[2],"#ffe2a8",1.05,.16+.2*m)}[c.px,c.py,c.pz]=p}}}drawTurbulence(e,t,n){let r=n.t;if(!(r.noiseLevel>1)||r.noiseNode<0)return;let s=e.branchS(r.noiseNode,r.phLen,r.orLen);if(s<0)return;let o=Math.min(1,Math.log10(r.noiseLevel)/3.2);if(o<=.05)return;let a=this.sparkSeed=this.sparkSeed*16807%2147483647,l=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<40;c++){let u=this.airPoint(t,s+.2+l()*1.2,l()*2-1,l()*2-1);if(!u)continue;let d=.02+l()*.05;this.beams.seg(u[0]-d,u[1],u[2],u[0]+d,u[1],u[2],"#f4fbff",1.6,.15+.7*o*l())}}drawCaliper(e){let t=this.ring,n=-1,r=1/0;for(let a=2;a<e.grid.length-1;a++)e.grid[a].area<r&&(r=e.grid[a].area,n=a);if(n<0||r>=1.2||n>=t.n)return;let s=this.tmp.reset();for(let a=0;a<=24;a++){let l=a/24*Math.PI*2,c=Math.cos(l)*t.a[n],u=Math.sin(l)*t.b[n];s.p(t.cx[n]+t.ux[n]*c,t.cy[n]+t.uy[n]*c,u)}this.beams.poly(s,ae.white,1.3,{hot:!0});let o=e.grid[n];this.caliper={x:o.outer.x,y:o.outer.y,z:0,area:r}}velum(e,t){let n=e.velum,r=Math.floor(n.length/2)-1,s=[];for(let l=0;l<=r;l++){let c=n[l],u=n[n.length-1-l],d=c.x-u.x,h=c.y-u.y,f=Math.hypot(d,h)||1;d/=f,h/=f;let p=l/r;s.push({x:(c.x+u.x)/2,y:(c.y+u.y)/2,nx:d,ny:h,W:(1.95-1.5*Math.pow(p,1.5))*t,droop:.45*t*p})}let o=(l,c)=>{let u=.12*t*(1-c*c)-l.droop*c*c;return[l.x+l.nx*u,l.y+l.ny*u,l.W*c]},a=this.tmp;for(let l of[1,3,5,7,9].filter(c=>c<=r)){a.reset();for(let c=0;c<=12;c++)a.p(...o(s[l],-1+c/6));this.beams.poly(a,ae.white,1,{alpha:.5})}for(let l of[-1,1]){a.reset();for(let c of s)a.p(...o(c,l));this.beams.poly(a,ae.white,1,{alpha:.65})}}epiglottis(e,t,n){let[r,s]=e.epiglottis,o=s.x-r.x,a=s.y-r.y,l=Math.hypot(o,a)||1;o/=l,a/=l;let c={x:-a,y:o},u=f=>(.22+.9*Math.pow(Math.sin(f*Math.PI/2),1.3))*t,d=this.tmp.reset(),h=10;for(let f=0;f<=h;f++){let p=f/h,m=u(p),g=.28*t*(m/(1.12*t));d.p(r.x+o*l*p+c.x*g,r.y+a*l*p+c.y*g,m)}for(let f=1;f<12;f++){let p=u(1)*(1-2*f/12),m=.28*t*(Math.abs(p)/(1.12*t))**2;d.p(s.x+c.x*m+o*.08*t*(1-(p/u(1))**2),s.y+c.y*m+a*.08*t*(1-(p/u(1))**2),p)}for(let f=h;f>=0;f--){let p=f/h,m=u(p),g=.28*t*(m/(1.12*t));d.p(r.x+o*l*p+c.x*g,r.y+a*l*p+c.y*g,-m)}this.beams.poly(d,ae.blue,1.1,{alpha:.75}),this.beams.line(new Float32Array([r.x,r.y,0,s.x,s.y,0]),2,ae.blue,2.1,{alpha:.85*n})}larynx(e,t,n,r,s,o,a,l){let c=t.glottis,u=this.beams,d=new $n,h=(w,E,P)=>[c.x+w*s,c.y+E*s,P*s],f=(w,E=!1)=>{for(let[P,A,D]of w)d.p(...h(P,A,D));d.end(E)};for(let w of[1,-1])f([[1.45,1.75,0],[.75,2,w*1.2],[-.5,1.95,w*1.9],[-.6,-.6,w*1.85],[.25,-.85,w*1.5],[1.05,-.8,w*.55],[1.2,-.75,0],[1.6,.05,0],[1.9,1.15,0],[1.45,1.75,0]]),f([[-.5,1.95,w*1.9],[-.7,2.85,w*1.85]]),f([[-.6,-.6,w*1.85],[-.45,-1.25,w*1.7]]);for(let[w,E]of[[-1.75,.15],[-1.4,1.1]]){for(let P=0;P<=28;P++){let A=P/28*Math.PI*2;d.p(...h(.1+1*Math.cos(A),w+E*(1-Math.cos(A))/2,1.1*Math.sin(A)))}d.end()}for(let w of d.lines)u.line(w,w.length/3,ae.blueMid,1,{alpha:.85});let p=new $n,m=c.y-2.1*s,g=c.x+.08*s;for(let w=m;w>a;w-=.5*s)p.ellipse([g,w,0],[.82*s,0,0],[0,0,.95*s],20,-.8*Math.PI,.8*Math.PI);for(let w of[1,-1])p.p(g,m,w*.95*s).p(g,a,w*.95*s).end();for(let w of p.lines)u.line(w,w.length/3,ae.blueDim,.9,{alpha:.85});for(let w of[1,-1])u.line(new Float32Array([g+w*.82*s,c.y,0,g+w*.82*s,a,0]),2,ae.blueMid,1,{alpha:l});let y=new $n,_={x:e.tract.P(1.6,0).x,y:e.tract.P(0,2.9).y+.6*n.larynx*s};for(let w of[-.16,.16]){for(let E=0;E<=20;E++){let P=-1+E/10;y.p(_.x+(.35-.65*P*P)*s,_.y+w*s,1.15*P*s)}y.end();for(let E of[1,-1])y.p(_.x-.3*s,_.y+w*s,E*1.15*s).p(_.x-2.8*s,_.y+(.7+w)*s,E*2.05*s).end()}for(let w of y.lines)u.line(w,w.length/3,ae.blueMid,1,{alpha:.85});let x=r?.t.glottalArea,b=0;if(x&&x.length){this.strobe=(this.strobe+o/1.8)%1;let w=.02;for(let E=0;E<x.length;E++)w=Math.max(w,x[E]);b=Math.min(.45*s,x[Math.floor(this.strobe*x.length)%x.length]/(1.3*s)*2.2),Number.isFinite(b)||(b=0)}let v=new $n;for(let w of[1,-1])v.p(...h(.72,.1,0)).p(...h(-.55,.1,w*(.06+b/s))).end(),v.p(...h(.72,0,0)).p(...h(-.6,0,w*.62)).end(),v.p(...h(.65,.45,0)).p(...h(-.5,.45,w*.45)).end(),v.ellipse(h(-.72,.15,w*(.3+b/s)),[.18*s,0,0],[0,.12*s,.12*s],10);v.lines.forEach((w,E)=>u.line(w,w.length/3,E%4===0?ae.white:ae.blueMid,E%4===0?1.3:1,{alpha:E%4===2?.6:.9,hot:E%4===0}))}};Gd=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],qd=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},_r=(i,e)=>[i[0]*e,i[1]*e,i[2]*e]});function Jd(i){let e=Kd(i.female),t=Kd(i.child);return[["male",(1-t)*(1-e)],["female",(1-t)*e],["child",t]]}var Kd,Qd=ye(()=>{Kd=i=>Number.isFinite(i)?Math.min(1,Math.max(0,i)):0});var ef={};bl(ef,{VoiceModel:()=>lu});var Jx,lu,tf=ye(()=>{Dc();Qd();Jx=new Set(["\u027F","\u0285","u\u0320","\u028A\u0320","\xE6\u031E","u\u031D","\u0251\u0320"]),lu=class{body;bodyParams;tract;vowels;nPh;nOr;model;cacheKey="";cacheFrame=null;tfKey="";tf=null;constructor(e,t){this.body=e,this.model=Td(e,t),this.bodyParams=this.model.body,this.tract=new ca(this.bodyParams),this.nPh=this.model.nPh,this.nOr=this.model.nOr;let n=Jd(e).filter(([,r])=>r>0).map(([r,s])=>({w:s,table:Ad[r]??{}}));this.vowels=Md.filter(r=>!Jx.has(r.ipa)&&n.every(s=>s.table[r.ipa])).map(r=>{let s=a=>{let l=0,c=0;for(let u of n){let d=a(u.table[r.ipa]);d!==void 0&&(l+=u.w*d,c+=u.w)}return c>0?l/c:void 0},o={};for(let a of vs){let l=s(c=>c.artic[a]);l!==void 0&&(o[a]=l)}return{ipa:r.ipa,example:r.example,F1:s(a=>a.formants[0]),F2:s(a=>a.formants[1]),artic:o}})}dispose(){Ed(this.model)}static articFromArray(e){let t={...ws};return vs.forEach((n,r)=>t[n]=e[r]),t}frame(e){let t=vs.map(n=>e[n].toFixed(3)).join(",");return(t!==this.cacheKey||!this.cacheFrame)&&(this.cacheFrame=Cd(this.model,e),this.cacheKey=t),this.cacheFrame}areas(e){return Rd(this.model,e)}transfer(e){let t=vs.map(n=>e[n].toFixed(2)).join(",");return t===this.tfKey&&this.tf?this.tf:(this.tf=Pd(this.model,e),this.tfKey=t,this.tf)}articForFormants(e,t){let n=this.vowels.map(l=>{let c=Math.log(e/l.F1)*2.2,u=Math.log(t/l.F2),d=Math.hypot(c,u);return{v:l,w:1/Math.pow(d+.02,3)}});n.sort((l,c)=>c.w-l.w);let r=n.slice(0,4),s=r.reduce((l,c)=>l+c.w,0),o=["tbX","tbY","jaw","lipAp","lipProt","lipWidth","root","larynx","ttCurl"],a={};for(let l of o){let c=0;for(let{v:u,w:d}of r)c+=(u.artic[l]??ws[l])*d;a[l]=c/s}return a}nodeS(e,t){let n=this.nPh,r=this.nOr,s=new Float64Array(n+r);for(let o=0;o<n;o++)s[o]=(o+.5)/n*e;for(let o=0;o<r;o++)s[n+o]=e+(o+.5)/r*t;return s}branchS(e,t,n){let r=this.model.pharynxBranches,s=this.model.oralBranches;return e>=r.base&&e<r.base+r.n-1?(e-r.base+1)/r.n*t:e>=s.base&&e<s.base+s.n-1?t+(e-s.base+1)/s.n*n:e===this.model.glottisPort?.2:-1}}});async function nf(i,e,t,n,r,s,o){if(o.ensemble)return vh(i,t,n,r,s,o.ensemble);let a=i.getContext("2d",{alpha:!1,willReadFrequently:!0}),l=Array.from({length:16},()=>[]);for(let[C,I,Z,X,ee,oe]of e.events){let Y=e.programs[ee],Q=Y<0?9:Y>=24&&Y<32?2:Y>=32&&Y<40?6:0,k=Q===6?[28,33,38,43]:[40,45,50,55,59,64];l[Q].push([C,Q===9&&Z===35?36:Z,I,X,6-Math.max(0,k.findLastIndex(M=>Z>=M)),oe||[]])}l.forEach(C=>C.sort((I,Z)=>I[0]-Z[0]));let c=e.voices.sort((C,I)=>C.t-I.t).map(({t:C,body:I,frames:Z})=>({t:C,body:I,end:C+Z.length/24,track:{indexAt:X=>Math.floor(X*24),message:X=>Z[X]?{..._d(Z[X],new Uint8Array(100)),type:"telemetry",load:0,body:{female:+(I==="female"),child:+(I==="child")}}:null}})),u=(1093882441^n.length)>>>0;Math.random=()=>(u=Math.imul(1664525,u)+1013904223>>>0,u/4294967296),await yd("/chimera/voice.wasm");let{Anatomy3D:d,REST_ARTIC:h}=await Promise.resolve().then(()=>(Zd(),jd)),{VoiceModel:f}=await Promise.resolve().then(()=>(tf(),ef)),{Beams:p,Poly:m}=await Promise.resolve().then(()=>(Xc(),zd)),g=1280,y=720,_=24,{sin:x,cos:b,PI:v,max:w,min:E,exp:P}=Math,A=C=>w(0,E(1,C)),D=C=>A(C)**2*(3-2*A(C)),U=["male","female"].map((C,I)=>new f({female:I,child:0},48e3)),K=[0,1,2,3].map(()=>{let C=new d;return C.centred=!0,C.resize(600,600),C}),J=T,ie=a.createImageData(g,y),q=ie.data,he=new OffscreenCanvas(160,90),O=he.getContext("2d",{willReadFrequently:!0});function re(C,I,Z,X,ee,oe,Y,Q,k,M=1){I.updateMatrixWorld(),Z.updateMatrixWorld();let R=new Ge().set(oe/2,0,0,X,0,-oe/2/(I.aspect||1),0,ee,0,0,1,0,0,0,0,1).multiply(I.projectionMatrix).multiply(I.matrixWorldInverse).multiply(Z.matrixWorld).elements;for(let pe of C.batches){let j=pe.pos,ue=pe.col,_e=190*Y*E(1.7,M*pe.material.linewidth);for(let H=0;H<pe.n*6;H+=6){let me=R[3]*j[H]+R[7]*j[H+1]+R[11]*j[H+2]+R[15],Fe=R[3]*j[H+3]+R[7]*j[H+4]+R[11]*j[H+5]+R[15];if(me<=.01||Fe<=.01)continue;let Xe=(R[0]*j[H]+R[4]*j[H+1]+R[8]*j[H+2]+R[12])/me,Ye=(R[1]*j[H]+R[5]*j[H+1]+R[9]*j[H+2]+R[13])/me,Bt=(R[0]*j[H+3]+R[4]*j[H+4]+R[8]*j[H+5]+R[12])/Fe-Xe,yt=(R[1]*j[H+3]+R[5]*j[H+4]+R[9]*j[H+5]+R[13])/Fe-Ye,st=Math.ceil(w(ct(Bt),ct(yt)));if(!st||st>3e3)continue;Bt/=st,yt/=st;let Ue=_e*ue[H]*Q[0],ke=_e*ue[H+1]*Q[1],yn=_e*ue[H+2]*Q[2];for(let ho=0;ho<st;ho++,Xe+=Bt,Ye+=yt){if(Xe<0||Xe>=1279||Ye<0||Ye>=719)continue;let Ci=((Ye|0)*1280+(Xe|0))*4,ot=Xe-(Xe|0),Ri=Ye-(Ye|0);ce(Ci,(1-ot)*(1-Ri),Ue,ke,yn),ce(Ci+4,ot*(1-Ri),Ue,ke,yn),ce(Ci+5120,(1-ot)*Ri,Ue,ke,yn),ce(Ci+5124,ot*Ri,Ue,ke,yn)}}}function ce(pe,j,ue,_e,H){q[pe]+=ue*j,q[pe+1]+=_e*j,q[pe+2]+=H*j}}function z(C,I,Z,X=1,ee=1){C.line(I.flat(),I.length,Z,X,{alpha:ee})}let L=new p,ge=new mi(35,g/y,.1,1200),Te="#fbc374",Ae="#befdec",Be="#ed83fa",rt="#fcf6df",N="#5652cf";function W(C,I,Z,X,ee,oe,Y,Q=.8,k=1){let M=[[C,I,Z],[C+X,I,Z],[C+X,I,Z+oe],[C,I,Z+oe],[C,I,Z]],V=M.map(([R,ce,pe])=>[R,ce+ee,pe]);z(L,M,Y,k,Q*.54),z(L,V,Y,k,Q);for(let R=0;R<4;R++)z(L,[M[R],V[R]],Y,k,Q*.77)}function G(C,I,Z,X,ee,oe=1,Y=.8){let Q=[];for(let k=0;k<=42;k++)Q.push([C+X*b(k*v/21),I,Z+X*x(k*v/21)]);z(L,Q,ee,oe,Y)}function $(C,I){let Z={};for(let X of I)for(let[ee,oe,Y]of l[X]){let Q=C-ee;if(Q<-.05)break;Q<Y+.42&&(Z[oe]=w(Z[oe]||0,D((Q+.05)*16)*(.74+.26*P(-7*Q))*P(-w(0,Q-Y)*12)))}return Z}function se(C,I,Z,X=0,ee=null){L.begin();let oe={},Y={},Q=l[2],k=ee&&!ee.left;k&&(Q=l[6]);let M=k?[28,33,38,43]:[40,45,50,55,59,64];for(let[H,me,Fe,Xe,Ye,Bt]of Q){if(H>C+.02)break;if(!Ye||H+Fe<C-.12)continue;let yt=6-Ye;if(Bt.length){let st=Bt[0],Ue=Bt.at(-1),ke=A((C-H)/Fe);for(let yn of Bt)if(yn[0]<=ke)st=yn;else{Ue=yn;break}Y[yt]=.24*(st[1]+(Ue[1]-st[1])*(ke-st[0])/w(.001,Ue[0]-st[0]))}oe[yt]=[me-M[yt],A(1-w(0,C-H-Fe)*8)]}let V=[[-4,-2.5],[-2,-5],[1,-4],[2,-6],[-1,-8],[-5,-7.8],[-10,-6.6],[-16,-9.3],[-21,-9],[-24,-6],[-25,0],[-24,6],[-21,9],[-16,9.3],[-10,6.6],[-6,7.5],[-3,7],[0,5],[0,4],[-2,3],[-4,2.5]].map(([H,me])=>new J(H,0,me)),R=new fs(V,!0).getPoints(154);for(let H=0;H<7;H++)z(L,R.map(me=>[me.x,-2.3+H*.38,me.z]),H===6?Te:Be,H===6?2:1.2,H===6?1:.66);for(let H=0;H<R.length;H+=3){let me=R[H];z(L,[[me.x,0,me.z],[me.x,-2.3,me.z]],Be,1,.64)}for(let H of[.93,.74])z(L,R.map(me=>[(me.x+12)*H-12,.04,me.z*H]),Be,1.2,.78);W(-5,0,-1.83,32,.45,3.66,Ae);let ce=H=>-16+43*2**(-H/12);for(let H=0;H<=24;H++){let me=ce(H);z(L,[[me,.49,-1.8],[me,.49,1.8]],rt,1.2,.85),[3,5,7,9,12,15,17,19,21,24].includes(H)&&G((me+ce(H-1))/2,.5,0,.22,rt,1.55)}for(let H of[-15,-11.5,-8]){W(H-1,0,-2.1,2,.48,4.2,Te);for(let me=0;me<M.length;me++)G(H,.52,me*.56-1.4,.17,rt)}for(let[H,me]of[[-19,5],[-16,4.5],[-13,4]])for(let Fe=0;Fe<4;Fe++)G(H,.22*Fe,me,.71,Te);W(-19,0,-2,2,.6,4,Ae),W(-17,.4,-1.92,.6,.4,3.84,rt);for(let H of[-1,1])z(L,[[27,0,H*1.8],[30,0,H*2.3],[35,0,H*1.45],[36,0,0]],Be,2);for(let H=0;H<M.length;H++){let[me,Fe]=oe[H]||[0,0],Xe=ce(w(0,me)),Ye=k?(H-1.5)*.78:(H-2.5)*.55,Bt=[];for(let Ue=0;Ue<=72;Ue++){let ke=Ue/72;Bt.push([-16+(Xe+16)*ke,.75+Fe*.24*x(ke*v)*x(71*C+H),Ye+ke*(Y[H]||0)+Fe*.18*x(v*ke)*x(94*C)])}z(L,Bt,Fe>.06?Te:Ae,1.25+Fe*1.8,.7+Fe);let yt=k?29+H%2*3.5:29+H%3*2.4,st=H<M.length/2?-1:1;if(z(L,[[Xe,.75,Ye+(Y[H]||0)],[27,.75,Ye],[yt,.4,st*1.16],[yt,0,st*2.85]],rt),G(yt,.5,st*1.2,.35,Te),W(yt-.4,0,st*2.85,.8,.34,.5,Ae),Fe>.05)for(let Ue=1;Ue<5;Ue++)G(Xe,.82,Ye+(Y[H]||0),.21+Ue*.25*Fe,Te,1.7,Fe*(1-Ue*.16))}if(ee){re(L,Ti,Ki(ee.mat),640,360,1280,ee.focus*1.18,ee.left?[1.28,.94,.66]:[.49,1.47,1.46],ee.d,1.01);return}let pe=[65,29,33,63][Z]*(1.2-.38*I),j=[.28,-.85,1.05,-.45][Z]+.49*I,ue=[1.18,.4,.46,.86][Z],_e=new J([1,-12,13+8*x(C*.69),-4][Z]+I*3,0,0);ge.position.copy(_e).add(new J(x(j)*b(ue),x(ue),b(j)*b(ue)).multiplyScalar(pe)),ge.lookAt(_e),ge.rotateZ((X||1)*(-.29+.09*x(C*.7))),re(L,ge,L.group,640+X*286,346-X*86,X?686:1280,1.18,X<0?[.58,1.15,1.55]:[1,1,1],pe,1.2)}function ne(C,I,Z){L.begin();let X=$(C,[9]);for(let[Y,Q,k,M,V,R]of[[0,-2,0,4,5,36],[-5,1,2,2.9,1.8,38],[5,0,2,3.3,5,41],[-2.5,4,-2,2.4,3,47],[3,4,-2,2.6,3,45],[-9,4,1,3,.42,42],[8,6,-3,4,.56,51],[-7,8,-5,4,.68,49],[4,9,-6,3,.6,57]]){let ce=w(X[R]||0,R==42?X[46]||0:R==38?X[37]||0:R==41?X[43]||0:R==45&&X[48]||0),pe=R>=49||R==42?Te:Ae;if(R===36){for(let j=0;j<11;j++){let ue=[];for(let _e=0;_e<=52;_e++){let H=_e*v/26;ue.push([4.5*x(H),4.5*b(H)-2,3-j*.66+ce*.3])}z(L,ue,j%5?N:Ae,1.55)}for(let j=0;j<22;j++){let ue=j*v/11;z(L,[[4.5*x(ue),4.5*b(ue)-2,-3.6],[4.5*x(ue),4.5*b(ue)-2,3],[0,-2,2.9-ce]],ce>.18?Be:rt,1,.57)}continue}Q-=ce*.39;for(let j=0;j<10;j++)G(Y,Q-V*j/9,k,M*(V<1?.1+j*.1:1),j==0&&ce?rt:pe,1.36,j%3?.39:.93);for(let j=0;j<16;j++){let ue=j*v/8,_e=Y+M*b(ue),H=k+M*x(ue);z(L,[[_e,Q-V,H],[V<1?Y:_e,Q,V<1?k:H]],pe,1.2,.68),V>1&&z(L,[[_e,Q,H],[Y,Q-.46*ce,k]],rt,1,.35+ce*.58)}for(let j=0;j<3;j++){let ue=j*v*2/3;z(L,[[Y,Q,k],[Y,-5,k],[Y+2*b(ue),-7,k+2*x(ue)]],N,1.4)}if(ce)for(let j=0;j<5;j++)G(Y,Q+.14+j*(1-ce)*2,k,M*(.35+j*.24),Be,2.2,ce)}let ee=(Z-1)*1.12+(I-.5)*1.19,oe=(Z===2?25:37)-I*6;ge.position.set(x(ee)*oe,18+Z*6,b(ee)*oe),ge.lookAt(0,2,0),re(L,ge,L.group,640,380,1280,1.19,[1,1,1],42,1.25)}function be(C,I,Z){L.begin();let X=$(C,[0,14]),ee=-26;for(let M=21;M<=108;M++){let V=[1,3,6,8,10].includes(M%12),R=X[M]||0,ce=V?N:Ae,pe=V?4.7:8.4,j=V?1.05:.38,ue=ee+(V?0:.5),_e=V?.54:.95;if(W(ue-_e/2,j-.8-R*.33,0,_e,.8,pe,R>.08?Te:ce,R>.08?1:.62,V?1.6:1.05),R>.04){for(let me=0;me<10;me++)z(L,[[ue-_e*.46+me*_e*.1,j-R*.33,0],[ue-_e*.46+me*_e*.1,j-R*.33,pe]],Te,1.5,R*.7);for(let me=0;me<6;me++)z(L,[[ue+.2*x(me),1,-.9],[ue+x(me*8+C)*.37,1+R*(1+me*.8),-1]],rt,.9,R*.6)}let H=-6-24*((109-M)/88)**1.65;for(let me=-1;me<2;me++)z(L,[[ue+me*.1,.13,-1.3],[ue+me*.09+.06*R*x(C*112),.19+R*.22,H*.53],[ue+me*.1,.13,H]],R>.06?Te:N,1,.28+R*.78);V||ee++}W(-27,-1,-1,54,2,1,Te,.88),W(-27,-1.3,8.5,54,.4,.5,Ae);for(let M of[-27,26])W(M,-1.2,0,1,2.3,9.1,Ae);for(let M of[-26,-11,5,25])z(L,[[M,1,-1],[M-1,1,-6-23*((26-M)/52)**1.5]],Te,2,.8);for(let M=0;M<4;M++)z(L,[[-27,M*.54,0],[-27,M*.54,-31],[-23,M*.54,-32],[-14,M*.54,-29],[-8,M*.54,-25],[0,M*.54,-19],[8,M*.54,-14],[21,M*.54,-12],[26,M*.54,-10],[27,M*.54,-8],[27,M*.54,0]],Ae,1.45);for(let M of[-25,25])W(M,-17,5,1,16,1,N);let oe=new J(2*x(C*.48),0,2),Y=[30,19,43,24][Z],Q=[-.71,.86,.11,-.29][Z]+.31*(I-.5),k=[.45,.32,.98,1.31][Z];ge.position.copy(oe).add(new J(x(Q)*b(k),x(k),b(Q)*b(k)).multiplyScalar(Y*(1.12-.21*I))),ge.lookAt(oe),re(L,ge,L.group,640,338,1280,1.06,[1,1,1],Y,1.1)}let{sqrt:we,abs:ct,pow:mt,floor:vt}=Math,De=2*v,Un=(C,I,Z)=>C+(I-C)*Z,Si="#6042ac",Wt="#54f8ec",Gt="#ed61ca",gt="#f9fcff",Ft="#fdc37a",fl="#a1cbff",Ai=new xs(0,1280,0,720,.1,200);Ai.position.z=10,Ai.aspect=1280/720;function ti(C=1){re(L,Ai,L.group,640,360,1280,C,[1,1,1],10)}function mn(C,I,Z,X,ee=1,oe=1){let Y=[];for(let Q=0;Q<=I;Q++)Y.push(Z(Q/I));z(C,Y,X,ee,oe)}function ni(C){let I=x(C*111.78327+.93)*39417.43;return I-vt(I)}function ii(C,I,Z,X,ee,oe,Y=1,Q=.5,k=1){mn(L,96,M=>[C+Z*b(X+ee*M),I+Z*k*x(X+ee*M),0],oe,Y,Q)}function Zi(C,I,Z,X=0){L.begin();for(let ee=1;ee<510;ee++){let oe=(ni(ee+120)+.007*C+X*.18)%1,Y=ni(91+ee)*De+.014*C,Q=(.1+oe*oe*1.43)*638,k=640+Q*b(Y)*1.28,M=305+Q*x(Y);if(k<0||k>1280||M<0||M>720)continue;let V=ee%5==0?Ft:ee%2?fl:Wt,R=.46+.5*x(ee+1.66*C),ce=.76+1.2*oe+R;z(L,[[k,M,0],[k+ce*(1+Z*2)*b(Y),M+ce*(1+Z*2)*x(Y),0]],V,.89,.51+.26*R),ee%41==1&&(z(L,[[k-ce*2,M,0],[k+ce*2,M,0]],V,.9,.75),z(L,[[k,M-ce*2,0],[k,M+ce*2,0]],gt,1))}ti(I)}function oo(C,I,Z,X,ee,oe,Y){L.begin();let Q=.078*C;for(let k=0;k<8;k++)ii(I,Z,X*(1+k*.012),Q+k*.45,k===0?De:3.6+k*.21,k==0?gt:k<4?Ft:Gt,k==0?2:1.16,k==0?.82:.56-k*.038);for(let k=0;k<38;k++){let M=(k+.5)/38*1.97-.985,V=we(1-M*M)*X,R=Math.abs(M)>.65?Be:Gt;z(L,[[I-V,Z+M*X,0],[I+V,Z+M*X,0]],R,1.14,oe*(.52+.43*M))}for(let k=0;k<205;k++){let M=De*k/205+Q*.77,V=(.15+.85*ni(k))*w(0,.4+.6*x(M*2-C*.71))*(.38+ee*.85),R=X*(1.05+.12*V);z(L,[[I+X*b(M),Z+X*x(M),0],[I+R*b(M),Z+R*x(M),0]],k%5?Gt:Ft,.87,.41+.34*V)}for(let k=0;k<3;k++)ii(I,Z,X*(1.21+k*.035),k*2.03-Q*1.9,.74+k*.39,Ae,.94,.27);ti(Y)}function pl(C,I,Z,X,ee,oe,Y,Q){L.begin();let k=Y?Gt:Wt,M=Q?.track.message(Q.track.indexAt(C-Q.t))?.t.glottalFlow;for(let V=0;V<6;V++){let R=(V%2?-.19:.13)*C+1.76*V,ce=X*(.96+.035*V+ee*.022);ii(I,Z,ce,R,V==1?5.87:2.51+V*.24,V===1?k:V%2?Si:Ft,1.4,V==1?.74:.41)}for(let V=0;V<192;V++){let R=De*V/192-.039*C,ce=X*1.15,pe=M?Math.tanh(Math.abs(M[Math.round(V*(M.length-1)/191)])*5):0,j=ce+X*(.018+.15*pe+(V%8==0?.042:0))*(1+ee*.18);z(L,[[I+ce*b(R),Z+ce*x(R),0],[I+j*b(R),Z+j*x(R),0]],V%8==0?gt:k,1.13,.58)}ti(oe)}function ao(C,I,Z,X,ee=!1){let oe=I?.track.message(I.track.indexAt(C-I.t))?.t.glottalFlow;L.begin();for(let Y=0;Y<19;Y++){let Q=Y/18-.5;mn(L,175,k=>{let M=k*De,V=Q*165,R=M*1.54+C*.51+Q*1.47,ce=380+V*x(R*.81)+x(R)*91+x(M*3.05-C*.57+Q)*31,pe=(oe?Math.tanh(oe[vt(k*(oe.length-1))]*6):x(M*15+C)*Z)*32;return[k*1280,ce+pe*(.78+.55*Q),0]},Y==9?gt:Y%5===0?ee?Te:Wt:ee?Gt:N,Y==9?1.25:.91,.44)}ti(X)}function lo(C,I,Z,X,ee){let oe=C.beams,Y=ee?Ft:Wt,Q=ee?Gt:N;for(let M=0;M<63;M++){let V=De*M/63,R=.5-.5*b(V),ce=x(V),pe=ni(M+18),j=ee?5.3+4.4*pe:7.2+6.4*pe;mn(oe,27,ue=>{let _e=ue*1.64,H=x(_e),me=x(Z*.9+M*.71+ue*4),Fe=-2.55+10.55*b(V+.32*(1-ue))*H-R*mt(ue,3)*(ee?3.2:6.8+pe*3.5)-1.42*(1-ue),Xe=25.3-8.43*(1-b(_e))+.5*pe+(ee?3.7:1.8)*x(v*ue)-R*j*mt(ue,3.6),Ye=8.81*x(V+.32*(1-ue))*H;return ee?(Xe+=1.53*x(7*V+ue*7)*x(v*ue),Ye+=ce*.72*ue):(Fe+=.73*me*R*ue,Xe+=.67*ce*x(ue*9+M)*ue,Ye+=1.14*R*x(Z*1.32+ue*9+M*.84)*ue),[I*Fe,I*Xe,I*Ye]},M%6===1?Y:M%7===0?Ft:Q,M%6===1?1.53:1.01,M%6===1?.92:.61)}for(let M of[-1,1]){let V=M*9.54;for(let R=0;R<6;R++)mn(oe,44,ce=>{let pe=ce*De,j=1.42+R*.335;return[(-3.14+j*b(pe))*I,(8.66+j*x(pe))*I,(V+M*.18*(6-R))*I]},R===5?gt:R%2?Y:Ft,1.32,.87);for(let R=0;R<19;R++){let ce=De*R/19;z(oe,[1.25,2.49+X*ni(R)*.47].map(pe=>[(-3.14+b(ce)*pe)*I,(8.66+x(ce)*pe)*I,(V+1.18*M)*I]),Q,1,.73)}for(let R=0;R<3;R++)mn(oe,26,ce=>[I*(-4-6*x(ce*v)+2*ce+R*.36),I*(5.61-18*ce),I*(V+M*(R*.41+1.52*x(Z*.77+ce*2)*ce))],R==1?Y:Ft,1.24,.78);if(ee)for(let R=0;R<3;R++){let ce=-4.3+R*1.73;z(oe,[[ce*I,10*I,V*I],[ce*I,(17.4+R*2.7)*I,V*1.18*I]],Y,1.56)}}function k(M,V){let R=5.41+M*M*(14+1.77*b(4*V));return[I*(R*b(V)-1.77),I*(-4.6-10.7*M-(1.7+4*M)*b(V)+.62*x(6*V)*M),I*R*1.24*x(V)]}for(let M=0;M<22;M++)mn(oe,68,V=>k(M/21,De*V),M<=2?gt:M%5===0?Y:Q,M<3?1.41:1.01,M<3?.87:.54);for(let M=0;M<54;M++)mn(oe,14,V=>k(V,De*M/54),M%4?Q:Y,1.09,M%4?.47:.82)}function co(C,I,Z,X,ee,oe,Y,Q,k,M=!1){let V=K[+M],R=U[+(I?.body==="female")],ce=R.tract.scale,pe=V.camera,j=I?.track.message(I.track.indexAt(C-I.t))||null,ue=j?f.articFromArray(j.t.artic):h,_e=V.poses(R).target,H=78*ce;Y+=.045*x(1.15*C)-.08*k,oe+=.061*x(C*1.03)+.058*k,pe.position.copy(_e).add(new J(x(oe)*b(Y),x(Y),b(oe)*b(Y)).multiplyScalar(H)),pe.lookAt(_e),pe.rotateZ(.042*x(1.41*C)-.068*k),pe.updateMatrixWorld(),V.face.update(j,1/_),V.update(R,R.frame(ue),ue,j,{pressure:!0,particles:!0,grid:!1,calipers:!1},1/_),lo(V,ce,C,k,M),re(V.beams,pe,V.headGroup,Z,X,ee,Q*.97,M?[.73,1.35,1.33]:[1.07,.84,1.47],H,ee>730?1.25:1.12)}let Me=(C,I,Z)=>new J(C,I,Z),ut=()=>new Ge;function Ki(C){let I=new Bi;return I.matrixAutoUpdate=!1,I.matrix.copy(C),I.matrixWorldNeedsUpdate=!0,I}function Mi(C,I,Z=1,X=.8){z(L,C.map(ee=>ee.toArray()),I,Z,X)}function ph(C,I,Z=.7,X=20,ee=6){let oe=Array.from({length:X},()=>[]);for(let Y=0;Y<C.length;Y++){let[Q,k,M]=C[Y],V=C[E(C.length-1,Y+1)][0].clone().sub(C[w(0,Y-1)][0]).normalize(),R=Me(0,0,1).cross(V).normalize(),ce=V.clone().cross(R).normalize(),pe=[];for(let j=0;j<X;j++){let ue=j*2*v/X,_e=Q.clone().addScaledVector(R,b(ue)*k).addScaledVector(ce,x(ue)*M);pe.push(_e),oe[j].push(_e)}Mi([...pe,pe[0]],I,Y==0||Y==C.length-1?1.5:1,Z)}for(let Y=0;Y<ee;Y++)Mi(oe[Math.floor(X*Y/ee)],I,1.2,Z)}function gn(C,I,Z,X,ee,oe=.74,Y=6){ph(Array.from({length:Y},(Q,k)=>{let M=k/(Y-1),V=Z*(1-M)+X*M+.012*x(v*M);return[C.clone().lerp(I,M),V,V*.93]}),ee,oe,14,6)}function Um(C,I){let Z=l[I],X=0;for(;X<Z.length-1&&Z[X+1][0]<=C;)X++;let[ee,oe,Y,Q,k,M]=Z[X],V=w(0,C-ee),R=([_e,H,me,Fe,Xe])=>-16+43*2**(-(H-(I===6?[0,0,0,43,38,33,28]:[0,64,59,55,50,45,40])[Xe])/12),ce=R(Z[w(0,X-1)]),pe=R(Z[X]),j=D((V+.026)/.069),ue=0;for(let _e=1;_e<M.length;_e++){let[H,me]=M[_e-1],[Fe,Xe]=M[_e];if(ue=me+(Xe-me)*A((V/Y-H)/w(.01,Fe-H)),V/Y<=Fe)break}return{x:ce*(1-j)+pe*j,z:(3.5-k)*.55+.24*ue,pulse:P(-V*13),pluck:x(E(1,V/.108)*v)*(X%2?1:-1),fret:pe}}let Ti=new mi(33,16/9,.05,100);function mh(C,I,Z,X,ee){let oe=I<0,Y=oe?2:6,Q=Um(C,Y),k=oe?"#ed61ca":"#54f8ec",M=oe?"#ffcb76":"#b0f7ff",V=oe?"#c96b39":"#317b95",R=l[9],ce=0;for(;ce<R.length-1&&R[ce+1][0]<=C;)ce++;let pe=I+(ce+(C-R[ce][0])*2)*.005+C*.52,j=x(pe),ue=x(pe*2),_e=0;for(let Ce=ce;Ce>0&&C-R[Ce][0]<.37;Ce--)(R[Ce][1]===36||R[Ce][1]===38)&&(_e=w(_e,P(-9*(C-R[Ce][0]))));ue=ue*.68-.9*_e;let H=Z===1,me=Z===2,Fe=-I,Xe=H?-I:I,Ye=H?.579:me?1.29:1.65,Bt=H?.47:me?oe?.27:v-.29:.51+.09*x(pe*.33),yt=ut().makeTranslation(Xe*Ye,0,me?-I*.48:I*.14).multiply(ut().makeRotationY(Fe*Bt)).multiply(ut().makeScale(Fe,1,1)),st=(H?.054:.148)+.088*j,Ue=Me(.075*j,1.84+.043*ue,0),ke=Ue.clone().add(Me(st,1.17,.04+.13*j)),yn=Ue.clone().add(Me(.32,.06+.048*j,.49)),ho=(H?.55:me?.33:oe?.37:.54)+.095*_e+.094*x(pe*.57)+.035*ue,Ci=ut().makeTranslation(...yn.toArray()).multiply(ut().makeRotationZ(ho)).multiply(ut().makeRotationX(v/2)).multiply(ut().makeScale(.045,.045,.045)),ot=(Ce,at,ht)=>Me(Ce,at,ht).applyMatrix4(Ci);L.begin();for(let Ce of[-1,1]){let at=Ue.clone().add(Me(Ce*.231,-.04,0)),ht=Me(Ce*(.44+.06*j),.99,.17+.125*Ce+.072*ue),je=Me(Ce*(H?Ce>0?.82:.31:.65),.16,Ce*.23);gn(at,ht,.224,.151,V,.7,10),gn(ht,je,.155,.214,V,.65,9),gn(je.clone().add(Me(0,.086,0)),je.clone().add(Me(Ce*.06,-.092,.39)),.163,.108,M,.7,6);for(let Jt=0;Jt<3;Jt++)gn(je.clone().add(Me(0,.04*Jt,0)),je.clone().add(Me(0,.04*Jt+.021,0)),.22,.22,k,.72,2)}ph([[Ue.clone().add(Me(0,-.17,0)),.37,.25],[Ue,.433,.27],[Ue.clone().lerp(ke,.23),.38,.24],[Ue.clone().lerp(ke,.52),.432,.277],[Ue.clone().lerp(ke,.81),.532,.273],[ke.clone().add(Me(0,-.05,0)),.48,.214],[ke,.22,.19]],k,.74,26,14);for(let Ce=0;Ce<4;Ce++)gn(Ue.clone().add(Me(0,Ce*.027,0)),Ue.clone().add(Me(0,Ce*.027+.01,0)),.428,.428,M,.44,2);for(let Ce of[-1,1]){let at=ke.clone().add(Me(Ce*.19,0,.1));Mi([at,ke.clone().add(Me(Ce*.34,-.27,.25)),ke.clone().add(Me(Ce*.16,-.22,.27)),ke.clone().add(Me(0,-.5,.31)),at],M,1.7);for(let ht=0;ht<6;ht++){let je=ke.clone().add(Me(Ce*(.09+.068*ht),-.34,.306));Mi([je,je.clone().add(Me(.045*j,-.132-.062*x(ht),0))],M,1.2,.67)}}for(let Ce=0;Ce<5;Ce++)Mi([ot(-20+Ce*.6,0,-4),ke.clone().add(Me(.21+Ce*.026,0,.23)),ke.clone().add(Me(.22+Ce*.025,.023,-.215)),ot(-3,0,-2)],M,1.22,.75);for(let Ce of[-1,1]){let at=ot(-18,0,6.9),ht=[at];for(let je=1;je<=40;je++){let Jt=je/40;ht.push(Me(at.x-.34*x(Jt*v*1.4)-Jt*.3+.025*Ce,at.y*(1-Jt)**2+.02,at.z-.96*Jt+.075*x(je*2)))}Mi(ht,M,1.35,.78)}let Ri=ke.clone().add(Me(.07+.056*j,.057,.069));gn(ke.clone().add(Me(0,-.095,0)),Ri.clone().add(Me(0,.22,0)),.152,.158,M,.61);for(let Ce of[-1,1]){let at=Ce<0,ht=ke.clone().add(Me(Ce*.49,-.11,0)),je=at?ot(-13.4,2.2,-1.64+Q.pluck*1.52):ot(Q.x+1.37,.1,3.46),Jt=ht.clone().lerp(je,.51),yh=je.clone().sub(ht).normalize(),ml=at?Me(-1.1,-.12,.13):Me(.51,-1,-.17);ml.addScaledVector(yh,-ml.dot(yh)).normalize();let gl=Jt.addScaledVector(ml,Math.sqrt(w(.028,.378-ht.distanceToSquared(je)*.25)));gn(ht,gl,.175,.122,k,.72,9),gn(gl,je,.118,.072,M,.74,7),gn(gl.clone().lerp(je,.82),je,.096,.089,k,.99,4);let xh=at?ot(-11.8,2,Q.pluck*1.76):ot(Q.x+.66,1.44,2.16);gn(je,xh,.088,.095,M,.96,4);for(let xn=0;xn<5;xn++){let bh=Q.x+(xn-1)*.79,yl=at?ot(-11.5+xn*.51,2.22,Q.pluck*1.73+xn*.26):ot(bh,2.05,1.79),xl=at?ot(-10.4+xn*.33,1.03,Q.z+Q.pluck*1.64+xn*.28):ot(bh,xn==1?.78:1.36,Q.z+.18*Math.abs(xn-1));xn==4&&!at&&(yl=ot(Q.x+2,-1,-.98),xl=ot(Q.x+1.33,.5,-1.93)),Mi([xh,yl,yl.clone().lerp(xl,.61).add(Me(0,.015,.037)),xl],rt,2.32,1)}}re(L,Ti,Ki(yt),640,360,1280,ee*.88,[1,1,1],X,1.15);let Qr=K[oe?2:3],gh=U[0];Qr.readyStage||(Qr.update(gh,gh.frame(h),h,null,{pressure:!1,particles:!1,grid:!1,calipers:!1},1/_),lo(Qr,1,C,0,oe),Qr.readyStage=!0);let Vm=yt.clone().multiply(ut().makeTranslation(...Ri.toArray())).multiply(ut().makeRotationZ(-.144-.165*j+.128*Q.pulse)).multiply(ut().makeRotationY(-v/2+.27+.33*b(pe*.31))).multiply(ut().makeScale(.03,.03,.03));re(Qr.beams,Ti,Ki(Vm),640,360,1280,.89*ee,oe?[1.23,.94,.7]:[.72,1.05,1.24],X,.95),se(C,0,0,oe?1:-1,{mat:yt.clone().multiply(Ci),d:X,focus:ee,left:oe})}function km(C,I,Z){let X=[0,0,2,2,1,1,0,2,0,1,2,0][Z%12],ee=[0,1,2,3,0,4,2,1,3,2,4,0][Z%12],oe=ee===3?1:ee===4?-1:0,Y=[8.89,7.13,7.98,5.39,5.52][ee]*(1.05-.105*I),Q=[-.26,.42,.17,-.32,.27][ee]+(I-.5)*.63;X===1?Q*=.42:X===0&&(Q*=.69);let k=Me(oe*(X===1?.72:1.04),[2.03,2.55,2.15,2.51,2.36][ee],0);Ti.position.copy(k).add(Me(Y*x(Q),[.45,-1.57,1.91,-.67,.18][ee]+.53*x(C*.5),Y*b(Q))),Ti.lookAt(k),Ti.rotateZ(.05*x(C*.75)+oe*.067),L.begin();for(let M=0;M<19;M++)z(L,[[-8,-.06,2-M*.64],[8,-.06,2-M*.64]],N,1,.49-M*.019);for(let M=-10;M<=10;M++)z(L,[[M*.69,-.06,2],[M*.69,-.06,-10]],N,1,.45);for(let M of[-3.3,3.3]){let V=M<0?Be:Ae;for(let R=0;R<5;R++)G(M*.41,.023,0,1.31+R*.051,V,1.32,.5);W(M-1.03,0,-2.18,2.06,2.72,.95,V,.49);for(let R of[.61,1.85])for(let ce=0;ce<5;ce++){let pe=[];for(let j=0;j<=40;j++){let ue=j*v/20,_e=.55-.087*ce;pe.push([M+_e*b(ue),R+_e*x(ue),-1.21])}z(L,pe,V,1.15,.36)}}re(L,Ti,L.group,640,360,1280,.76,[1,1,1],Y,1),mh(C,-1,X,Y,oe>0?.86:1),mh(C,1,X,Y,oe<0?.86:1)}let uo=w(2.2,E(6,480/s)),Ei=[],zm=new Uint32Array(q.buffer);return(C,I,Z)=>{zm.fill(4278781188);let X=vt(C/uo),ee=C/uo-X,oe=X%4;if(!Ei[X]){let k=X*uo,M=k+uo,V=pe=>l[pe].some(([j,,ue])=>j<M&&j+ue>k),R=[0,2,9].filter(V);V(2)&&V(6)&&l[9].length&&R.push(3);let ce=c.some(pe=>pe.t<M-.25&&pe.end>k+.25);Ei[X]=ce&&(X%5!==4||!R.length)?"voice":R[X%R.length]??"wave"}if(Zi(C,.75,I*.14),Ei[X]==="voice"){let k=c.findLast(V=>V.t<=C&&V.end>C),M=640+x(X*1.7)*120*b(ee*v);ao(C,k,I,.21,oe===1),pl(C,M,310,252+12*I,I,.52,oe===1,k),co(C,k,M,310,490+165*(oe%2?1-ee:ee),[.45,2.55,1.45,1.94][oe]+(ee-.5)*.84,.1*b(C*.65),1,I)}else oo(C,640,300,196+12*I,I,.6,.48),Ei[X]===0?be(C,ee,oe):Ei[X]===2?se(C,ee,oe):Ei[X]===3?km(C,ee,X):Ei[X]===9?ne(C,ee,oe%3):ao(C,null,I,1);a.putImageData(ie,0,0),O.drawImage(i,0,0,160,90),a.globalCompositeOperation="lighter",a.globalAlpha=.66,a.drawImage(he,0,0,g,y),a.globalCompositeOperation="source-over",a.globalAlpha=1;let Y=t.findLast(([k,M])=>C>=k&&C<M),Q=a.createLinearGradient(0,515,0,720);Q.addColorStop(0,"#02040900"),Q.addColorStop(1,"#020409fc"),a.fillStyle=Q,a.fillRect(0,515,1280,205),a.textAlign="center",(Y||C<4||Z-C<3)&&(a.fillStyle=gt,a.font="600 38px sans-serif",a.fillText(Y?.[2]||n,640,638,1160),a.fillStyle=Wt,a.font="500 17px sans-serif",a.fillText(Y?n:r,640,679,1050)),a.fillStyle=Wt,a.fillRect(0,717,1280*C/Z,3),Z-C<.65&&(a.fillStyle="rgba(0,0,0,"+A(1-(Z-C)/.65)+")",a.fillRect(0,0,g,y))}}var rf=ye(()=>{Sh();Li();Bc();wd()});function S(i){if(!i)throw new Error("Assertion failed.")}var Qx,Ma,Ps,fu,af,lf,eb,Ta,sf,cf,wr,uf,Ze,En,pu,te,Cn,Le,tt,tb,Ke,on,an,ln,Ea,vr,Yn,mu,gu,yu,xi,nt,xu,Is,hf,Qe,df,Ca,Ra,Sr,bu,ff,nb,pf,Rn,mf,Rs,cu,jn,uu,bi,hu,gf,du,yf,Pa,xf,ib,zt,Ar,bf,_f,wf,_u,vf,Mr,Sf,of,Af,Mf,Ia,yi,Tf,et=ye(()=>{Qx=Math.PI/180,Ma=180/Math.PI,Ps=i=>{let e=(i%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${i}.`)},fu=[1,0,0,0,1,0,0,0,1],af=(i,e,t)=>{let[n,r,,s,o]=i,a=Math.abs(n)*e+Math.abs(s)*t,l=Math.abs(r)*e+Math.abs(o)*t;return wr(wr(sf(-e/2,-t/2),i),sf(a/2,l/2))},lf=i=>{let[e,t]=i,n=Math.atan2(t,eb(i)?-e:e);return Ps(Ra(n*Ma,90))},eb=i=>{let[e,t,,n,r]=i;return e*r-t*n<0},Ta=i=>{let e=i*Qx,t=Math.round(Math.cos(e)),n=Math.round(Math.sin(e));return[t,n,0,-n,t,0,0,0,1]},sf=(i,e)=>[1,0,0,0,1,0,i,e,1],cf=(i,e)=>[i,0,0,0,e,0,0,0,1],wr=(i,e)=>{let t=new Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++)t[3*n+r]=i[3*n]*e[r]+i[3*n+1]*e[3+r]+i[3*n+2]*e[6+r];return t},uf=(i,e,t,n)=>({rotation:Ps(i+(e?-t:t)),flip:e!==n}),Ze=i=>i&&i[i.length-1],En=i=>i>=0&&i<2**32,pu=i=>i>=-(2**31)&&i<2**31,te=i=>{let e=0;for(;i.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+i.readBits(e)},Cn=i=>{let e=te(i);return e%2===0?-(e/2):(e+1)/2},Le=i=>i.constructor===Uint8Array?i:ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):new Uint8Array(i),tt=i=>i.constructor===DataView?i:ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i),tb=typeof globalThis.TextEncoder<"u"?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(e=""){let t=new Uint8Array(3*e.length),n=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);if(s<128)t[n++]=s;else if(s<2048)t[n++]=192|s>>6,t[n++]=128|s&63;else if(s<55296||s>57343)t[n++]=224|s>>12,t[n++]=128|s>>6&63,t[n++]=128|s&63;else{let o=r+1<e.length?e.charCodeAt(r+1):0;s<56320&&o>=56320&&o<=57343?(s=65536+(s-55296<<10)+(o-56320),r++,t[n++]=240|s>>18,t[n++]=128|s>>12&63,t[n++]=128|s>>6&63,t[n++]=128|s&63):(t[n++]=239,t[n++]=191,t[n++]=189)}}return t.slice(0,n)}},Ke=new tb,on={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},an={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ln={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ea=i=>!i||i.primaries==null&&i.transfer==null&&i.matrix==null&&i.fullRange==null,vr=i=>i instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&i instanceof SharedArrayBuffer||ArrayBuffer.isView(i),Yn=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,t=new Promise(r=>{let s=!1;e=()=>{s||(r(),this.pending--,s=!0)}}),n=this.currentPromise;return this.currentPromise=t,this.pending++,await n,e}},mu=i=>[...i].map(e=>e.toString(16).padStart(2,"0")).join(""),gu=i=>(i=i>>1&1431655765|(i&1431655765)<<1,i=i>>2&858993459|(i&858993459)<<2,i=i>>4&252645135|(i&252645135)<<4,i=i>>8&16711935|(i&16711935)<<8,i=i>>16&65535|(i&65535)<<16,i>>>0),yu=(i,e,t)=>{let n=0,r=i.length-1,s=-1;for(;n<=r;){let o=n+(r-n+1)/2|0;t(i[o])<=e?(s=o,n=o+1):r=o-1}return s},xi=()=>{let i,e;return{promise:new Promise((n,r)=>{i=n,e=r}),resolve:i,reject:e}},nt=i=>{throw new Error(`Unexpected value: ${i}`)},xu=(i,e,t)=>{let n=i.getUint8(e),r=i.getUint8(e+1),s=i.getUint8(e+2);return t?n|r<<8|s<<16:n<<16|r<<8|s},Is=(i,e,t,n)=>{t=t>>>0,t=t&16777215,n?(i.setUint8(e,t&255),i.setUint8(e+1,t>>>8&255),i.setUint8(e+2,t>>>16&255)):(i.setUint8(e,t>>>16&255),i.setUint8(e+1,t>>>8&255),i.setUint8(e+2,t&255))},hf=(i,e,t,n)=>{t=Qe(t,-8388608,8388607),t<0&&(t=t+16777216&16777215),Is(i,e,t,n)},Qe=(i,e,t)=>Math.max(e,Math.min(t,i)),df=(i,e,t)=>i+(e-i)*t,Ca="und",Ra=(i,e)=>Math.round(i/e)*e,Sr=(i,e)=>Math.round(i*e)/e,bu=(i,e)=>Math.floor(i*e)/e,ff=i=>{let e=0;for(;i!==0;)i&=i-1,e++;return e},nb=/^[a-z]{3}$/,pf=i=>nb.test(i),Rn=1e6*(1+Number.EPSILON),mf=(i,e)=>{let t=i<0?-1:1;i=Math.abs(i);let n=0,r=1,s=1,o=0,a=i;for(;;){let l=Math.floor(a),c=l*s+n,u=l*o+r;if(u>e)return{num:t*s,den:o};if(n=s,r=o,s=c,o=u,a=1/(a-l),!isFinite(a))break}return{num:t*s,den:o}},Rs=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}},cu=null,jn=()=>cu!==null?cu:cu=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),uu=null,bi=()=>uu!==null?uu:uu=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),hu=null,gf=()=>hu!==null?hu:hu=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent))),du=null,yf=()=>{if(du!==null)return du;if(typeof navigator>"u")return null;let i=/\bChrome\/(\d+)/.exec(navigator.userAgent);return i?du=Number(i[1]):null},Pa=i=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${i} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${i} is not available in this environment.`,xf=i=>i instanceof DOMException&&i.name==="QuotaExceededError"&&/reclaimed/i.test(i.message),ib=(async()=>{})().constructor,zt=i=>i instanceof ib||i instanceof Promise?!0:typeof i?.then=="function",Ar=function*(i){for(let e in i){let t=i[e];t!==void 0&&(yield{key:e,value:t})}},bf=i=>{switch(i.toLowerCase()){case"image/jpeg":case"image/jpg":return".jpg";case"image/png":return".png";case"image/gif":return".gif";case"image/webp":return".webp";case"image/bmp":return".bmp";case"image/svg+xml":return".svg";case"image/tiff":return".tiff";case"image/avif":return".avif";case"image/x-icon":case"image/vnd.microsoft.icon":return".ico";default:return null}},_f=(i,e)=>{if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0},wf=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},_u=i=>typeof i=="number"&&!Number.isNaN(i),vf=(i,e)=>{let t=-1,n=1/0;for(let r=0;r<i.length;r++){let s=e(i[r]);(t===-1||s<n)&&(n=s,t=r)}return t},Mr=i=>{S(Number.isInteger(i.num)),S(Number.isInteger(i.den)),S(i.den!==0);let e=Math.abs(i.num),t=Math.abs(i.den);for(;t!==0;){let r=e%t;e=t,t=r}let n=e||1;return{num:i.num/n,den:i.den/n}},Sf=(i,e)=>{if(typeof i!="object"||!i)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(i.left)||i.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(i.top)||i.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(i.width)||i.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(i.height)||i.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)},of=new Map,Af=(i,e)=>{let t=globalThis[Symbol.for("mediabunny:workerUrl")];if(t!==void 0&&typeof t!="string"&&!(t instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(t!==void 0)return new Worker(t,{name:i});let n=of.get(e);return n||(n=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),of.set(e,n)),new Worker(n,{name:i})},Mf=i=>new Promise(e=>setTimeout(e,i)),Ia=i=>Array.isArray(i)?i:[i],yi=class{constructor(){this._listeners=new Map}on(e,t,n){this._listeners.has(e)||this._listeners.set(e,new Set);let r={fn:t,once:n?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,n]=e,r=this._listeners.get(t);if(r){for(let s of[...r])if(r.has(s)){s.once&&r.delete(s);try{s.fn(n)}catch(o){console.error(o)}}}}},Tf=i=>i!==null&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype&&Object.values(i).every(e=>typeof e=="string")});var cn,Oe,Zn=ye(()=>{et();(function(i){i[i.Silent=0]="Silent",i[i.Errors=1]="Errors",i[i.Warnings=2]="Warnings",i[i.Info=3]="Info"})(cn||(cn={}));Oe=class i{constructor(){}static get level(){return i._level}static set level(e){if(e!==cn.Silent&&e!==cn.Errors&&e!==cn.Warnings&&e!==cn.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");i._level=e}static get _emitter(){return i._emitterInstance??=new yi}static on(e,t,n){return i._emitter.on(e,t,n)}static _error(...e){i._emitter._emit("error",e),i._level>=cn.Errors&&console.error(...e)}static _warn(...e){i._emitter._emit("warn",e),i._level>=cn.Warnings&&console.warn(...e)}static _info(...e){i._emitter._emit("info",e),i._level>=cn.Info&&console.info(...e)}};Oe._level=cn.Info;Oe._emitterInstance=null});var Fs,Bs,Ef,Cf,Fa=ye(()=>{et();Fs=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof t!="string")throw new TypeError("mimeType must be a string.")}},Bs=class{constructor(e,t,n,r){if(this.data=e,this.mimeType=t,this.name=n,this.description=r,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!==void 0&&typeof t!="string")throw new TypeError("mimeType, when provided, must be a string.");if(n!==void 0&&typeof n!="string")throw new TypeError("name, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("description, when provided, must be a string.")}},Ef=i=>{if(!i||typeof i!="object")throw new TypeError("tags must be an object.");if(i.title!==void 0&&typeof i.title!="string")throw new TypeError("tags.title, when provided, must be a string.");if(i.description!==void 0&&typeof i.description!="string")throw new TypeError("tags.description, when provided, must be a string.");if(i.artist!==void 0&&typeof i.artist!="string")throw new TypeError("tags.artist, when provided, must be a string.");if(i.album!==void 0&&typeof i.album!="string")throw new TypeError("tags.album, when provided, must be a string.");if(i.albumArtist!==void 0&&typeof i.albumArtist!="string")throw new TypeError("tags.albumArtist, when provided, must be a string.");if(i.trackNumber!==void 0&&(!Number.isInteger(i.trackNumber)||i.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(i.tracksTotal!==void 0&&(!Number.isInteger(i.tracksTotal)||i.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(i.discNumber!==void 0&&(!Number.isInteger(i.discNumber)||i.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(i.discsTotal!==void 0&&(!Number.isInteger(i.discsTotal)||i.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(i.genre!==void 0&&typeof i.genre!="string")throw new TypeError("tags.genre, when provided, must be a string.");if(i.date!==void 0&&(!(i.date instanceof Date)||Number.isNaN(i.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(i.creationTime!==void 0&&i.creationTime!==null&&(!(i.creationTime instanceof Date)||Number.isNaN(i.creationTime.getTime())))throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");if(i.beatsPerMinute!==void 0&&(!Number.isInteger(i.beatsPerMinute)||i.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(i.lyrics!==void 0&&typeof i.lyrics!="string")throw new TypeError("tags.lyrics, when provided, must be a string.");if(i.images!==void 0){if(!Array.isArray(i.images))throw new TypeError("tags.images, when provided, must be an array.");for(let e of i.images){if(!e||typeof e!="object")throw new TypeError("Each image in tags.images must be an object.");if(!(e.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if(typeof e.mimeType!="string")throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(e.kind))throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");if(e.name!==void 0&&typeof e.name!="string")throw new TypeError("Each image.name, when provided, must be a string.");if(e.description!==void 0&&typeof e.description!="string")throw new TypeError("Each image.description, when provided, must be a string.")}}if(i.comment!==void 0&&typeof i.comment!="string")throw new TypeError("tags.comment, when provided, must be a string.");if(i.raw!==void 0){if(!i.raw||typeof i.raw!="object")throw new TypeError("tags.raw, when provided, must be an object.");for(let e of Object.values(i.raw))if(e!==null&&typeof e!="string"&&!(Array.isArray(e)&&e.every(t=>typeof t=="string"))&&!(e instanceof Uint8Array)&&!(Array.isArray(e)&&e.every(t=>t instanceof Uint8Array))&&!(e instanceof Fs)&&!(e instanceof Bs)&&!Tf(e))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.")}},Cf=i=>{if(!i||typeof i!="object")throw new TypeError("disposition must be an object.");if(i.default!==void 0&&typeof i.default!="boolean")throw new TypeError("disposition.default must be a boolean.");if(i.primary!==void 0&&typeof i.primary!="boolean")throw new TypeError("disposition.primary must be a boolean.");if(i.forced!==void 0&&typeof i.forced!="boolean")throw new TypeError("disposition.forced must be a boolean.");if(i.original!==void 0&&typeof i.original!="boolean")throw new TypeError("disposition.original must be a boolean.");if(i.commentary!==void 0&&typeof i.commentary!="boolean")throw new TypeError("disposition.commentary must be a boolean.");if(i.hearingImpaired!==void 0&&typeof i.hearingImpaired!="boolean")throw new TypeError("disposition.hearingImpaired must be a boolean.");if(i.visuallyImpaired!==void 0&&typeof i.visuallyImpaired!="boolean")throw new TypeError("disposition.visuallyImpaired must be a boolean.")}});var Ne,Ds=ye(()=>{Ne=class i{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,n=7-(this.pos&7),r=(t&1<<n)>>n;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let n=0;n<e;n++)t=2*t+this.readBit();return t}writeBits(e,t){let n=this.pos+e;for(let r=this.pos;r<n;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(n-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=n}copyBits(e,t){let n=0;for(n;n<e-7;n+=8)this.writeBits(8,t.readBits(8));let r=e-n;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new i(this.bytes);return e.pos=this.pos,e}}});var Pn,Tr,rb,ki,wu,vu,Er,Rf,Pf,Su,If,Ff,Bf,Df,Cr,Lf,Ls,Rr=ye(()=>{Ds();Pn=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Tr=[-1,1,2,3,4,5,6,8],rb=[1,2,3,4,6,7,17,19,20,21,22],ki=i=>{if(!i||i.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new Ne(i),t=wu(e),{frequencyIndex:n,sampleRate:r}=vu(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=Tr[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=vu(e).sampleRate,a=wu(e),a===22&&e.skipBits(4));let u=1024,d=null;if(rb.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=Lf(e),o=Ls(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}wu(e)===5&&e.readBits(1)&&(c=vu(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:n,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},wu=i=>{let e=i.readBits(5);return e===31?32+i.readBits(6):e},vu=i=>{let e=i.readBits(4);return e===15?{frequencyIndex:e,sampleRate:i.readBits(24)}:{frequencyIndex:e,sampleRate:e<Pn.length?Pn[e]:null}},Er=i=>{let e=i.objectType===5||i.objectType===29,t=i.objectType===29,n=e?i.outputSampleRate/2:i.outputSampleRate,r=t?1:i.outputNumberOfChannels,s=i.programConfigElement?0:Tr.indexOf(r);if(s===-1)throw new TypeError(`Unsupported number of channels: ${i.outputNumberOfChannels}`);let o=16;i.objectType>=32&&(o+=6),Su(n)===15&&(o+=24),e&&(o+=9,Su(i.outputSampleRate)===15&&(o+=24));let a=Math.ceil(o/8)+(i.programConfigElement?Ff(i.programConfigElement):0),l=new Uint8Array(a),c=new Ne(l);return Rf(c,i.objectType),Pf(c,n),c.writeBits(4,s),e&&(Pf(c,i.outputSampleRate),Rf(c,2)),c.writeBits(3,0),i.programConfigElement&&Bf(c,i.programConfigElement),l.subarray(0,Math.ceil(c.pos/8))},Rf=(i,e)=>{e<32?i.writeBits(5,e):(i.writeBits(5,31),i.writeBits(6,e-32))},Pf=(i,e)=>{let t=Su(e);i.writeBits(4,t),t===15&&i.writeBits(24,e)},Su=i=>{let e=Pn.indexOf(i);return e===-1?15:e},If=i=>{let{coreObjectType:e,frequencyIndex:t,frameLength:n}=i,{channelConfiguration:r,programConfigElement:s}=i;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=Pn.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(n!==1024)throw new Error(`AAC frame length ${n} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?Ff(s):0)),a=new Ne(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),Bf(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},Ff=i=>64+i.comment.byteLength,Bf=(i,e)=>{i.writeBits(4,e.elementInstanceTag),i.writeBits(2,e.objectType),i.writeBits(4,e.samplingFrequencyIndex),i.writeBits(4,e.frontElements.length),i.writeBits(4,e.sideElements.length),i.writeBits(4,e.backElements.length),i.writeBits(2,e.lfeElementTags.length),i.writeBits(3,e.assocDataElementTags.length),i.writeBits(4,e.ccElements.length),i.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&i.writeBits(4,e.monoMixdownElementNumber),i.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&i.writeBits(4,e.stereoMixdownElementNumber),i.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(i.writeBits(2,e.matrixMixdown.index),i.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])i.writeBits(1,+t.isCpe),i.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])i.writeBits(4,t);for(let t of e.ccElements)i.writeBits(1,+t.isIndependentlySwitched),i.writeBits(4,t.tagSelect);i.pos=8*Math.ceil(i.pos/8),i.writeBits(8,e.comment.byteLength),i.bytes.set(e.comment,i.pos/8),i.pos+=8*e.comment.byteLength},Df=(i,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);i.pos=30,i.writeBits(13,e)},Cr=i=>{let e=new Ne(i);if(e.readBits(3)!==5)return null;let t=Lf(e),n=e.pos/8;if(n>i.byteLength)throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");return{programConfigElement:t,size:n}},Lf=i=>{let e=i.readBits(4),t=i.readBits(2),n=i.readBits(4),r=i.readBits(4),s=i.readBits(4),o=i.readBits(4),a=i.readBits(2),l=i.readBits(3),c=i.readBits(4),u=i.readBits(1)?i.readBits(4):null,d=i.readBits(1)?i.readBits(4):null,h=i.readBits(1)?{index:i.readBits(2),pseudoSurroundEnabled:!!i.readBits(1)}:null,f=w=>Array.from({length:w},()=>({isCpe:!!i.readBits(1),tagSelect:i.readBits(4)})),p=f(r),m=f(s),g=f(o),y=Array.from({length:a},()=>i.readBits(4)),_=Array.from({length:l},()=>i.readBits(4)),x=Array.from({length:c},()=>({isIndependentlySwitched:!!i.readBits(1),tagSelect:i.readBits(4)}));i.pos=8*Math.ceil(i.pos/8);let b=i.readBits(8),v=i.bytes.slice(i.pos/8,i.pos/8+b);return i.pos+=8*b,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:n,frontElements:p,sideElements:m,backElements:g,lfeElementTags:y,assocDataElementTags:_,ccElements:x,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:v}},Ls=i=>[...i.frontElements,...i.sideElements,...i.backElements].reduce((t,n)=>t+(n.isCpe?2:1),i.lfeElementTags.length)});var Of,Nf,Uf=ye(()=>{Of=[48e3,44100,32e3],Nf=[24e3,22050,16e3]});var sb,zi,Au=ye(()=>{sb="1.66.7",zi=`Mediabunny v${sb}`});var kf,Ct,Ba=ye(()=>{et();kf=new Uint8Array(0),Ct=class i{constructor(e,t,n,r,s=-1,o,a){if(this.data=e,this.type=t,this.timestamp=n,this.duration=r,this.sequenceNumber=s,e===kf&&o===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(o===void 0&&(o=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(n))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(r)||r<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(s))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(o)||o<0)throw new TypeError("byteLength must be a non-negative integer.");if(a!==void 0&&(typeof a!="object"||!a))throw new TypeError("sideData, when provided, must be an object.");if(a?.alpha!==void 0&&!(a.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(a?.alphaByteLength!==void 0&&(!Number.isInteger(a.alphaByteLength)||a.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=o,this.sideData=a??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===kf}get microsecondTimestamp(){return Math.trunc(Rn*this.timestamp)}get microsecondDuration(){return Math.trunc(Rn*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,t){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let n=new Uint8Array(e.byteLength);return e.copyTo(n),new i(n,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,t)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new i(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}}});var zf,Vf,Hf=ye(()=>{zf=2082844800,Vf=i=>{let t=(i.hasVideo?"video/":i.hasAudio?"audio/":"application/")+(i.isQuickTime?"quicktime":"mp4");if(i.codecStrings.length>0){let n=[...new Set(i.codecStrings)];t+=`; codecs="${n.join(", ")}"`}return t}});var Os,Da,Mu,Wf,Tu=ye(()=>{Pr();Os=8,Da=16,Mu=i=>{let e=0;for(let t=0;t<4;t++){e<<=7;let n=Kn(i);if(e|=n&127,(n&128)===0)break}return e},Wf=i=>{if(Kn(i)!==3)throw new Error("Invalid esds: expected ES_Descriptor.");Mu(i),i.skip(2);let t=Kn(i),n=(t&128)!==0,r=(t&64)!==0,s=(t&32)!==0;if(n&&i.skip(2),r){let d=Kn(i);i.skip(d)}if(s&&i.skip(2),Kn(i)!==4)throw new Error("Invalid esds: expected DecoderConfigDescriptor.");let a=Mu(i),l=i.filePos,c=Kn(i);i.skip(12);let u=null;if(a>i.filePos-l){if(Kn(i)!==5)throw new Error("Invalid esds: expected DecoderSpecificInfo.");let h=Mu(i);u=La(i,h)}return{objectTypeIndication:c,decoderSpecificInfo:u}}});var In,Vi,Ir,jt,F,ob,ab,I2,Oa,Cu,Ru,_i,Na,Pu,qf,lb,F2,Xf,$f=ye(()=>{et();In=class{constructor(e){this.value=e}},Vi=class{constructor(e){this.value=e}},Ir=class{constructor(e){this.value=e}},jt=class{constructor(e){this.value=e}};(function(i){i[i.EBML=440786851]="EBML",i[i.EBMLVersion=17030]="EBMLVersion",i[i.EBMLReadVersion=17143]="EBMLReadVersion",i[i.EBMLMaxIDLength=17138]="EBMLMaxIDLength",i[i.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",i[i.DocType=17026]="DocType",i[i.DocTypeVersion=17031]="DocTypeVersion",i[i.DocTypeReadVersion=17029]="DocTypeReadVersion",i[i.Void=236]="Void",i[i.Segment=408125543]="Segment",i[i.SeekHead=290298740]="SeekHead",i[i.Seek=19899]="Seek",i[i.SeekID=21419]="SeekID",i[i.SeekPosition=21420]="SeekPosition",i[i.Duration=17545]="Duration",i[i.Info=357149030]="Info",i[i.TimestampScale=2807729]="TimestampScale",i[i.DateUTC=17505]="DateUTC",i[i.Title=31657]="Title",i[i.MuxingApp=19840]="MuxingApp",i[i.WritingApp=22337]="WritingApp",i[i.Tracks=374648427]="Tracks",i[i.TrackEntry=174]="TrackEntry",i[i.TrackNumber=215]="TrackNumber",i[i.TrackUID=29637]="TrackUID",i[i.TrackType=131]="TrackType",i[i.FlagEnabled=185]="FlagEnabled",i[i.FlagDefault=136]="FlagDefault",i[i.FlagForced=21930]="FlagForced",i[i.FlagOriginal=21934]="FlagOriginal",i[i.FlagHearingImpaired=21931]="FlagHearingImpaired",i[i.FlagVisualImpaired=21932]="FlagVisualImpaired",i[i.FlagCommentary=21935]="FlagCommentary",i[i.FlagLacing=156]="FlagLacing",i[i.MaxBlockAdditionID=21998]="MaxBlockAdditionID",i[i.Name=21358]="Name",i[i.Language=2274716]="Language",i[i.LanguageBCP47=2274717]="LanguageBCP47",i[i.CodecID=134]="CodecID",i[i.CodecPrivate=25506]="CodecPrivate",i[i.CodecDelay=22186]="CodecDelay",i[i.SeekPreRoll=22203]="SeekPreRoll",i[i.DefaultDuration=2352003]="DefaultDuration",i[i.Video=224]="Video",i[i.PixelWidth=176]="PixelWidth",i[i.PixelHeight=186]="PixelHeight",i[i.DisplayWidth=21680]="DisplayWidth",i[i.DisplayHeight=21690]="DisplayHeight",i[i.DisplayUnit=21682]="DisplayUnit",i[i.StereoMode=21432]="StereoMode",i[i.AlphaMode=21440]="AlphaMode",i[i.Audio=225]="Audio",i[i.SamplingFrequency=181]="SamplingFrequency",i[i.OutputSamplingFrequency=30901]="OutputSamplingFrequency",i[i.Channels=159]="Channels",i[i.BitDepth=25188]="BitDepth",i[i.SimpleBlock=163]="SimpleBlock",i[i.BlockGroup=160]="BlockGroup",i[i.Block=161]="Block",i[i.BlockAdditions=30113]="BlockAdditions",i[i.BlockMore=166]="BlockMore",i[i.BlockAdditional=165]="BlockAdditional",i[i.BlockAddID=238]="BlockAddID",i[i.BlockDuration=155]="BlockDuration",i[i.ReferenceBlock=251]="ReferenceBlock",i[i.Cluster=524531317]="Cluster",i[i.Timestamp=231]="Timestamp",i[i.Cues=475249515]="Cues",i[i.CuePoint=187]="CuePoint",i[i.CueTime=179]="CueTime",i[i.CueTrackPositions=183]="CueTrackPositions",i[i.CueTrack=247]="CueTrack",i[i.CueClusterPosition=241]="CueClusterPosition",i[i.CueRelativePosition=240]="CueRelativePosition",i[i.Colour=21936]="Colour",i[i.MatrixCoefficients=21937]="MatrixCoefficients",i[i.TransferCharacteristics=21946]="TransferCharacteristics",i[i.Primaries=21947]="Primaries",i[i.Range=21945]="Range",i[i.Projection=30320]="Projection",i[i.ProjectionType=30321]="ProjectionType",i[i.ProjectionPoseYaw=30323]="ProjectionPoseYaw",i[i.ProjectionPosePitch=30324]="ProjectionPosePitch",i[i.ProjectionPoseRoll=30325]="ProjectionPoseRoll",i[i.Attachments=423732329]="Attachments",i[i.AttachedFile=24999]="AttachedFile",i[i.FileDescription=18046]="FileDescription",i[i.FileName=18030]="FileName",i[i.FileMediaType=18016]="FileMediaType",i[i.FileData=18012]="FileData",i[i.FileUID=18094]="FileUID",i[i.Chapters=272869232]="Chapters",i[i.Tags=307544935]="Tags",i[i.Tag=29555]="Tag",i[i.Targets=25536]="Targets",i[i.TargetTypeValue=26826]="TargetTypeValue",i[i.TargetType=25546]="TargetType",i[i.TagTrackUID=25541]="TagTrackUID",i[i.TagEditionUID=25545]="TagEditionUID",i[i.TagChapterUID=25540]="TagChapterUID",i[i.TagAttachmentUID=25542]="TagAttachmentUID",i[i.SimpleTag=26568]="SimpleTag",i[i.TagName=17827]="TagName",i[i.TagLanguage=17530]="TagLanguage",i[i.TagString=17543]="TagString",i[i.TagBinary=17541]="TagBinary",i[i.ContentEncodings=28032]="ContentEncodings",i[i.ContentEncoding=25152]="ContentEncoding",i[i.ContentEncodingOrder=20529]="ContentEncodingOrder",i[i.ContentEncodingScope=20530]="ContentEncodingScope",i[i.ContentCompression=20532]="ContentCompression",i[i.ContentCompAlgo=16980]="ContentCompAlgo",i[i.ContentCompSettings=16981]="ContentCompSettings",i[i.ContentEncryption=20533]="ContentEncryption"})(F||(F={}));ob=[F.EBML,F.Segment],ab=[F.SeekHead,F.Info,F.Cluster,F.Tracks,F.Cues,F.Attachments,F.Chapters,F.Tags],I2=[...ob,...ab],Oa=i=>i<256?1:i<65536?2:i<1<<24?3:i<2**32?4:i<2**40?5:6,Cu=i=>i<1n<<8n?1:i<1n<<16n?2:i<1n<<24n?3:i<1n<<32n?4:i<1n<<40n?5:i<1n<<48n?6:i<1n<<56n?7:8,Ru=i=>i>=-64&&i<64?1:i>=-8192&&i<8192?2:i>=-(1<<20)&&i<1<<20?3:i>=-(1<<27)&&i<1<<27?4:i>=-(2**34)&&i<2**34?5:6,_i=i=>{if(i<127)return 1;if(i<16383)return 2;if(i<(1<<21)-1)return 3;if(i<(1<<28)-1)return 4;if(i<2**35-1)return 5;if(i<2**42-1)return 6;throw new Error("EBML varint size not supported "+i)},Na=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}writeByte(e){this.helperView.setUint8(0,e),this.writer.write(this.helper.subarray(0,1))}writeFloat32(e){this.helperView.setFloat32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeFloat64(e){this.helperView.setFloat64(0,e,!1),this.writer.write(this.helper)}writeUnsignedInt(e,t=Oa(e)){let n=0;switch(t){case 6:this.helperView.setUint8(n++,e/2**40|0);case 5:this.helperView.setUint8(n++,e/2**32|0);case 4:this.helperView.setUint8(n++,e>>24);case 3:this.helperView.setUint8(n++,e>>16);case 2:this.helperView.setUint8(n++,e>>8);case 1:this.helperView.setUint8(n++,e);break;default:throw new Error("Bad unsigned int size "+t)}this.writer.write(this.helper.subarray(0,n))}writeUnsignedBigInt(e,t=Cu(e)){let n=0;for(let r=t-1;r>=0;r--)this.helperView.setUint8(n++,Number(e>>BigInt(r*8)&0xffn));this.writer.write(this.helper.subarray(0,n))}writeSignedInt(e,t=Ru(e)){e<0&&(e+=2**(t*8)),this.writeUnsignedInt(e,t)}writeVarInt(e,t=_i(e)){if(e>=2**(7*t)-1)throw new Error(`EBML variable-size integer ${e} doesn't fit into ${t} bytes.`);let n=0;switch(t){case 1:this.helperView.setUint8(n++,128|e);break;case 2:this.helperView.setUint8(n++,64|e>>8),this.helperView.setUint8(n++,e);break;case 3:this.helperView.setUint8(n++,32|e>>16),this.helperView.setUint8(n++,e>>8),this.helperView.setUint8(n++,e);break;case 4:this.helperView.setUint8(n++,16|e>>24),this.helperView.setUint8(n++,e>>16),this.helperView.setUint8(n++,e>>8),this.helperView.setUint8(n++,e);break;case 5:this.helperView.setUint8(n++,8|e/2**32&7),this.helperView.setUint8(n++,e>>24),this.helperView.setUint8(n++,e>>16),this.helperView.setUint8(n++,e>>8),this.helperView.setUint8(n++,e);break;case 6:this.helperView.setUint8(n++,4|e/2**40&3),this.helperView.setUint8(n++,e/2**32|0),this.helperView.setUint8(n++,e>>24),this.helperView.setUint8(n++,e>>16),this.helperView.setUint8(n++,e>>8),this.helperView.setUint8(n++,e);break;default:throw new Error("Bad EBML varint size "+t)}this.writer.write(this.helper.subarray(0,n))}writeAsciiString(e){this.writer.write(new Uint8Array(e.split("").map(t=>t.charCodeAt(0))))}writeEBML(e){if(e!==null)if(e instanceof Uint8Array)this.writer.write(e);else if(Array.isArray(e))for(let t of e)this.writeEBML(t);else if(this.offsets.set(e,this.writer.getPos()),this.writeUnsignedInt(e.id),Array.isArray(e.data))if(e.size===void 0)this.writeVarInt(Pu(e.data)),this.dataOffsets.set(e,this.writer.getPos()),this.writeEBML(e.data);else{let t=this.writer.getPos(),n=e.size===-1?1:e.size;e.size===-1?this.writeByte(255):this.writer.seek(this.writer.getPos()+n);let r=this.writer.getPos();if(this.dataOffsets.set(e,r),this.writeEBML(e.data),e.size!==-1){let s=this.writer.getPos()-r,o=this.writer.getPos();this.writer.seek(t),this.writeVarInt(s,n),this.writer.seek(o)}}else if(typeof e.data=="number"){let t=e.size??Oa(e.data);this.writeVarInt(t),this.writeUnsignedInt(e.data,t)}else if(typeof e.data=="bigint"){let t=e.size??Cu(e.data);this.writeVarInt(t),this.writeUnsignedBigInt(e.data,t)}else if(typeof e.data=="string")this.writeVarInt(e.data.length),this.writeAsciiString(e.data);else if(e.data instanceof Uint8Array)this.writeVarInt(e.data.byteLength,e.size),this.writer.write(e.data);else if(e.data instanceof In)this.writeVarInt(4),this.writeFloat32(e.data.value);else if(e.data instanceof Vi)this.writeVarInt(8),this.writeFloat64(e.data.value);else if(e.data instanceof Ir){let t=e.size??Ru(e.data.value);this.writeVarInt(t),this.writeSignedInt(e.data.value,t)}else if(e.data instanceof jt){let t=Ke.encode(e.data.value);this.writeVarInt(t.length),this.writer.write(t)}else nt(e.data)}},Pu=i=>{if(i===null)return 0;if(i instanceof Uint8Array)return i.byteLength;if(Array.isArray(i))return i.reduce((n,r)=>n+Pu(r),0);let e,t;return Array.isArray(i.data)?(e=Pu(i.data),t=i.size===void 0?_i(e):i.size===-1?1:i.size):typeof i.data=="number"?(e=i.size??Oa(i.data),t=_i(e)):typeof i.data=="bigint"?(e=i.size??Cu(i.data),t=_i(e)):typeof i.data=="string"?(e=i.data.length,t=_i(e)):i.data instanceof Uint8Array?(e=i.data.byteLength,t=i.size??_i(e)):i.data instanceof In?(e=4,t=1):i.data instanceof Vi?(e=8,t=1):i.data instanceof Ir?(e=i.size??Ru(i.data.value),t=_i(e)):(S(i.data instanceof jt),e=Ke.encode(i.data.value).length,t=_i(e)),Oa(i.id)+t+e},qf=Date.UTC(2001,0,1),lb=8,F2=2*lb,Xf={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"}});var Yf,jf=ye(()=>{Yf=i=>{let t=(i.hasVideo?"video/":i.hasAudio?"audio/":"application/")+(i.isWebM?"webm":"x-matroska");if(i.codecStrings.length>0){let n=[...new Set(i.codecStrings.filter(Boolean))];t+=`; codecs="${n.join(", ")}"`}return t}});var cb,ub,Zf,Kf,zs,Fn,ka,hb,Jn,db,fb,Ns,Jf,Qf,Fr,Us,ep,za,Iu,tp,pb,Vs,np,mb,gb,yb,Ua,wi,Vt,un,Hi,ip,rp,ks,sp,xb,op,Hs=ye(()=>{et();Zn();cb=function(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(r=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");r&&(n=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e},ub=(function(i){return function(e){function t(o){e.error=e.hasError?new i(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var n,r=0;function s(){for(;n=e.stack.pop();)try{if(!n.async&&r===1)return r=0,e.stack.push(n),Promise.resolve().then(s);if(n.dispose){var o=n.dispose.call(n.value);if(n.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n});wf();Zf=-1/0,Kf=-1/0,zs=null;typeof FinalizationRegistry<"u"&&(zs=new FinalizationRegistry(i=>{let e=performance.now();i.type==="video"?(e-Zf>=1e3&&(Oe._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),Zf=e),typeof VideoFrame<"u"&&i.data instanceof VideoFrame&&i.data.close()):(e-Kf>=1e3&&(Oe._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),Kf=e),typeof AudioData<"u"&&i.data instanceof AudioData&&i.data.close())}));Fn=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},ka=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],hb=new Set(ka),Jn=class i{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(Rn*this.timestamp)}get microsecondDuration(){return Math.trunc(Rn*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,t){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.format===void 0||!hb.has(t.format))throw new TypeError("init.format must be one of: "+ka.join(", "));if(!Number.isInteger(t.codedWidth)||t.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(t.codedHeight)||t.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let o of t.layout){if(!o||typeof o!="object"||Array.isArray(o))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(o.offset)||o.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(o.stride)||o.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let s=Vs(t.format).length;if(t.layout.length!==s)throw new TypeError(`init.layout must have ${s} entries for format ${t.format}.`)}if(t.visibleRect!==void 0&&Iu(t.visibleRect),t.displayWidth!==void 0&&(!Number.isInteger(t.displayWidth)||t.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(t.displayHeight!==void 0&&(!Number.isInteger(t.displayHeight)||t.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(t.displayWidth!==void 0!=(t.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=t.format,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0;let n=t.layout??pb(t.format,t.codedWidth,t.codedHeight),r=t.colorSpace??null;r===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?r={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:r={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:t.visibleRect?.left??0,top:t.visibleRect?.top??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},t.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?t.displayWidth:t.displayHeight,this.squarePixelHeight=this.rotation%180===0?t.displayHeight:t.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=t._doNotCopy?Le(e):Le(e).slice(),this._layout=n,this.colorSpace=new Fr(r)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(t?.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t?.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(t?.timestamp!==void 0&&!Number.isFinite(t?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(t?.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");t?.visibleRect!==void 0&&Iu(t.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=t?.rotation??0,this.flip=t?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=t?.timestamp??e.timestamp/1e6,this.duration=t?.duration??(e.duration??0)/1e6;let{primaries:n,transfer:r,matrix:s,fullRange:o}=e.colorSpace;this.colorSpace=new Fr({primaries:n!==null&&n in on?n:null,transfer:r!==null&&r in an?r:null,matrix:s!==null&&s in ln?s:null,fullRange:o})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.visibleRect!==void 0&&Iu(t.visibleRect),typeof VideoFrame<"u")return new i(new VideoFrame(e,{timestamp:Math.trunc(t.timestamp*Rn),duration:Math.trunc((t.duration??0)*Rn)||void 0,visibleRect:t.visibleRect&&{x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height}}),t);let n=0,r=0;if("naturalWidth"in e?(n=e.naturalWidth,r=e.naturalHeight):"videoWidth"in e?(n=e.videoWidth,r=e.videoHeight):"width"in e&&(n=Number(e.width),r=Number(e.height)),!n||!r)throw new TypeError("Could not determine dimensions.");let s=t.visibleRect??{left:0,top:0,width:n,height:r},o=new OffscreenCanvas(s.width,s.height),a=o.getContext("2d",{alpha:bi(),willReadFrequently:!0});if(!a)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");a.drawImage(e,-s.left,-s.top),this._data=o,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:s.width,height:s.height},this.squarePixelWidth=s.width,this.squarePixelHeight=s.height,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=new Fr({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Fn){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!ka.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=t?.encodeOptions??{},this.pixelAspectRatio=Mr({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),zs?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return S(this._data!==null),this._data instanceof Fn?new i(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):Us(this._data)?new i(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(S(this._layout),new i(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new i(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(zs?.unregister(this),this._data instanceof Fn?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Us(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(tp(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return Us(this._data)?this._data.allocationSize(e):np(this,e).allocationSize}async copyTo(e,t={}){if(!vr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(tp(t),this._closed)throw new Error("VideoSample is closed.");if((t.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(S(this._data!==null),Us(this._data))return this._data.copyTo(e,t);if(t.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(t.format))if(this._data instanceof Fn){let c={stack:[],error:void 0,hasError:!1};try{let u=cb(c,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},t.colorSpace??"srgb"),!1);if(!(u instanceof i))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,t)}catch(u){c.error=u,c.hasError=!0}finally{ub(c)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let c=this.toVideoFrame();try{return await c.copyTo(e,t)}finally{c.close()}}let n=np(this,t);S(this.format);let r=Le(e);if(r.byteLength<n.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${n.allocationSize}, Available: ${r.byteLength}`);let s=Vs(this.format),o;if(this._data instanceof Fn){let c=this._data.getDataPlanes();if(zt(c)&&(c=await c),!Array.isArray(c)||c.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');o=c}else if(this._data instanceof Uint8Array)S(this._layout),S(this._layout.length===s.length),o=this._layout.map((c,u)=>{let d=Math.ceil((this.visibleRect.top+this.visibleRect.height)/s[u].heightDivisor);return{data:this._data.subarray(c.offset,c.offset+c.stride*d),stride:c.stride}});else{let u=this._data.getContext("2d");S(u);let d=u.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:Le(d.data),stride:4*this.codedWidth}]}let a=[],l=s.length;for(let c=0;c<l;c++){let u=n.computedLayouts[c],d=o[c].stride,h=o[c].data,f=u.sourceTop*d;f+=u.sourceLeftBytes;let p=u.destinationOffset,m=u.sourceWidthBytes,g={offset:p,stride:u.destinationStride};for(let y=0;y<u.sourceHeight;y++){if(f+m>h.byteLength)throw new Error("Source buffer OOB read.");if(p+m>r.byteLength)throw new Error("Destination buffer OOB write.");let _=h.subarray(f,f+m);r.set(_,p),f+=d,p+=u.destinationStride}a.push(g)}if(t.format!==void 0){let c=this.format.startsWith("RGB")!==t.format.startsWith("RGB"),u=this.format.includes("X")&&t.format.includes("A");if(c||u){let d=n.computedLayouts[0];for(let h=0;h<d.sourceHeight;h++){let f=d.destinationOffset+h*d.destinationStride,p=f+d.sourceWidthBytes;for(let m=f;m<p;m+=4){if(c){let g=r[m],y=r[m+2];r[m]=y,r[m+2]=g}u&&(r[m+3]=255)}}}}return a}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");S(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Fn){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let t=this._data.getDataPlanes();if(zt(t))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let n=t.reduce((a,l)=>a+l.data.byteLength,0),r=new Uint8Array(n),s=0,o=[];for(let a of t)r.set(a.data,s),o.push(s),s+=a.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((a,l)=>({offset:o[l],stride:a.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return Us(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(S(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,n,r,s,o,a,l,c){let u=0,d=0,h=this.displayWidth,f=this.displayHeight,p=0,m=0,g=this.displayWidth,y=this.displayHeight;if(o!==void 0?(u=t,d=n,h=r,f=s,p=o,m=a,l!==void 0?(g=l,y=c):(g=h,y=f)):(p=t,m=n,r!==void 0&&(g=r,y=s)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(d))throw new TypeError("sy must be a number.");if(!Number.isFinite(h)||h<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(p))throw new TypeError("dx must be a number.");if(!Number.isFinite(m))throw new TypeError("dy must be a number.");if(!Number.isFinite(g)||g<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(y)||y<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:d,sWidth:h,sHeight:f}=this._unmapSourceRegion(u,d,h,f,this.rotation,this.flip));let _=this.toCanvasImageSource();e.save();let x=p+g/2,b=m+y/2;e.translate(x,b),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let v=this.rotation%180===0?1:g/y;e.scale(1/v,v),e.drawImage(_,u,d,h,f,-g/2,-y/2,g,y),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(t.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");t.crop!==void 0&&za(t.crop,"options.");let n=e.canvas.width,r=e.canvas.height,s=t.rotation??this.rotation,o=t.flip??this.flip,[a,l]=s%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=t.crop;c&&(c=ep(c,a,l));let u,d,h,f,{sx:p,sy:m,sWidth:g,sHeight:y}=this._unmapSourceRegion(c?.left??0,c?.top??0,c?.width??a,c?.height??l,s,o);if(t.fit==="fill")u=0,d=0,h=n,f=r;else{let[b,v]=c?[c.width,c.height]:[a,l],w=t.fit==="contain"?Math.min(n/b,r/v):Math.max(n/b,r/v);h=b*w,f=v*w,u=(n-h)/2,d=(r-f)/2}let _=this.toCanvasImageSource();e.save();let x=s%180===0?1:h/f;e.translate(n/2,r/2),o&&e.scale(-1,1),e.rotate(s*Math.PI/180),e.scale(1/x,x),e.translate(-n/2,-r/2),e.drawImage(_,p,m,g,y,u,d,h,f),e.restore()}_unmapSourceRegion(e,t,n,r,s,o){return o&&(e=(s%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-n),s===90?[e,t,n,r]=[t,this.squarePixelHeight-e-n,r,n]:s===180?[e,t]=[this.squarePixelWidth-e-n,this.squarePixelHeight-t-r]:s===270&&([e,t,n,r]=[this.squarePixelWidth-t-r,e,r,n]),{sx:e,sy:t,sWidth:n,sHeight:r}}_drawWithFitAndMipmapping(e,t,n){let r=e.width,s=e.height,[o,a]=n.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=n.crop?n.crop.width:o,c=n.crop?n.crop.height:a,u=0;2*r<l&&2*s<c&&(u=Math.floor(Math.log2(Math.min(l/r,c/s))));let d=r*2**u,h=s*2**u,{canvas:f,context:p,isNew:m}=u>0?Qf(d,h):{canvas:e,context:t,isNew:n.targetIsFresh};p.imageSmoothingQuality="high",n.fillBlack?(p.fillStyle="black",p.fillRect(0,0,d,h)):m||p.clearRect(0,0,d,h),this.drawWithFit(p,{fit:n.fit,rotation:n.rotation,flip:n.flip,crop:n.crop}),p.globalCompositeOperation="copy";for(let g=u;g>1;g--){let y=r*2**g,_=s*2**g;p.drawImage(f,0,0,y,_,0,0,y/2,_/2)}p.globalCompositeOperation="source-over",u>0&&(t.imageSmoothingQuality="high",t.globalCompositeOperation="copy",t.drawImage(f,0,0,2*r,2*s,0,0,r,s),t.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(S(this._data!==null),this._data instanceof Fn||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&za(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:t,flip:n}=uf(this.rotation,this.flip,e.rotate??0,e.flip??!1),[r,s]=t%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=e.crop;o&&(o=ep(o,r,s));let a=o?o.width:r,l=o?o.height:s,c=a/l,u,d;e.width!==void 0&&e.height===void 0?(u=e.width,d=u/c):e.width===void 0&&e.height!==void 0?(d=e.height,u=d*c):e.width!==void 0&&e.height!==void 0?(u=e.width,d=e.height):(u=a,d=l),u=Ra(u,e.roundDimensionsTo??1),d=Ra(d,e.roundDimensionsTo??1);let h={width:u,height:d,fit:e.fit??"fill",rotation:t,flip:n,crop:o??{left:0,top:0,width:r,height:s},alpha:e.alpha??"keep"};for(let g of db){let y=g(this,h);if(zt(y)&&(y=await y),y!==null)return y}let{canvas:f,context:p,isNew:m}=Qf(h.width,h.height);return this._drawWithFitAndMipmapping(f,p,{fit:h.fit,rotation:h.rotation,flip:h.flip,crop:h.crop,targetIsFresh:m,fillBlack:h.alpha==="discard"}),new i(f,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},db=[],fb=3,Ns=[],Jf=0,Qf=(i,e)=>{for(let r of Ns)if(r.canvas.width===i&&r.canvas.height===e)return r.age=Jf++,{canvas:r.canvas,context:r.context,isNew:!1};let t;if(typeof OffscreenCanvas<"u")t=new OffscreenCanvas(i,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");t=document.createElement("canvas"),t.width=i,t.height=e}let n=t.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!n)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return Ns.length>=fb&&Ns.splice(vf(Ns,r=>r.age),1),Ns.push({canvas:t,context:n,age:Jf++}),{canvas:t,context:n,isNew:!0}},Fr=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let t=Object.keys(on);if(e.primaries!=null&&!t.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);let n=Object.keys(an);if(e.transfer!=null&&!n.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${n.join(", ")}.`);let r=Object.keys(ln);if(e.matrix!=null&&!r.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},Us=i=>typeof VideoFrame<"u"&&i instanceof VideoFrame,ep=(i,e,t)=>{let n=Math.min(i.left,e),r=Math.min(i.top,t),s=Math.min(i.width,e-n),o=Math.min(i.height,t-r);return S(s>=0),S(o>=0),{left:n,top:r,width:s,height:o}},za=(i,e)=>{if(!i||typeof i!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(i.left)||i.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(i.top)||i.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(i.width)||i.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(i.height)||i.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},Iu=i=>{if(Sf(i,"init.visibleRect"),i.width===0||i.height===0)throw new TypeError("init.visibleRect must not be empty.")},tp=i=>{if(!i||typeof i!="object")throw new TypeError("options must be an object.");if(i.colorSpace!==void 0&&!["display-p3","srgb"].includes(i.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(i.format!==void 0&&typeof i.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(i.layout!==void 0){if(!Array.isArray(i.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of i.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(i.rect!==void 0){if(!i.rect||typeof i.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(i.rect.x!==void 0&&(!Number.isInteger(i.rect.x)||i.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(i.rect.y!==void 0&&(!Number.isInteger(i.rect.y)||i.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(i.rect.width!==void 0&&(!Number.isInteger(i.rect.width)||i.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(i.rect.height!==void 0&&(!Number.isInteger(i.rect.height)||i.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},pb=(i,e,t)=>{let n=Vs(i),r=[],s=0;for(let o of n){let a=Math.ceil(e/o.widthDivisor),l=Math.ceil(t/o.heightDivisor),c=a*o.sampleBytes,u=c*l;r.push({offset:s,stride:c}),s+=u}return r},Vs=i=>{let e=(t,n,r,s,o)=>{let a=[{sampleBytes:t,widthDivisor:1,heightDivisor:1},{sampleBytes:n,widthDivisor:r,heightDivisor:s},{sampleBytes:n,widthDivisor:r,heightDivisor:s}];return o&&a.push({sampleBytes:t,widthDivisor:1,heightDivisor:1}),a};switch(i){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:nt(i),S(!1)}},np=(i,e)=>{let t={x:i.visibleRect.left,y:i.visibleRect.top,width:i.visibleRect.width,height:i.visibleRect.height},n=e.rect,r=mb(t,n,i.visibleRect.left+i.visibleRect.width,i.visibleRect.top+i.visibleRect.height,i.format),s=e.layout,o;if(!e.format||e.format===i.format)o=i.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))o=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return yb(r,o,s)},mb=(i,e,t,n,r)=>{let s={...i};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>t)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>n)throw new TypeError("visibleRect exceeds codedHeight.");s.x=e.x||0,s.y=e.y||0,s.width=e.width||0,s.height=e.height||0}if(!gb(r,s))throw new TypeError("visibleRect alignment is invalid for the format.");return s},gb=(i,e)=>{if(i===null)return!0;let t=Vs(i);for(let n=0;n<t.length;n++){let r=t[n],s=r.widthDivisor,o=r.heightDivisor;if((e.x||0)%s!==0||(e.y||0)%o!==0)return!1}return!0},yb=(i,e,t)=>{let n=Vs(e),r=n.length;if(t!==void 0&&t.length!==r)throw new TypeError(`Layout must have ${r} planes.`);let s=0,o=[],a=[];for(let l=0;l<r;l++){let c=n[l],u=c.sampleBytes,d=c.widthDivisor,h=c.heightDivisor,f={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(f.sourceTop=Math.ceil(Math.trunc(i.y||0)/h),f.sourceHeight=Math.ceil(Math.trunc(i.height||0)/h),f.sourceLeftBytes=Math.floor(Math.trunc(i.x||0)/d)*u,f.sourceWidthBytes=Math.ceil(Math.trunc(i.width||0)/d)*u,t!==void 0){let g=t[l];if(g.stride<f.sourceWidthBytes)throw new TypeError(`Stride for plane ${l} is too small.`);f.destinationOffset=g.offset,f.destinationStride=g.stride}else f.destinationOffset=s,f.destinationStride=f.sourceWidthBytes;let m=f.destinationStride*f.sourceHeight+f.destinationOffset;if(m>4294967295)throw new TypeError("Allocation size exceeds limit.");a.push(m),s=Math.max(s,m);for(let g=0;g<l;g++){let y=o[g];if(!(a[l]<=y.destinationOffset||a[g]<=f.destinationOffset))throw new TypeError("Planes overlap.")}o.push(f)}return{allocationSize:s,computedLayouts:o}},Ua=new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]),wi=class{constructor(){this._referenceCount=0}},Vt=class i{get microsecondTimestamp(){return Math.trunc(Rn*this.timestamp)}get microsecondDuration(){return Math.trunc(Rn*this.duration)}constructor(e){if(this._closed=!1,ks(e)){if(e.format===null)throw new TypeError("AudioData with null format is not supported.");this._data=e,this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=e.numberOfFrames,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp/1e6,this.duration=e.numberOfFrames/e.sampleRate}else if(e instanceof wi){if(this.format=e.getFormat(),!Ua.has(this.format))throw new TypeError("getFormat() must return an AudioSampleFormat.");if(this.sampleRate=e.getSampleRate(),!Number.isInteger(this.sampleRate)||this.sampleRate<=0)throw new TypeError("getSampleRate() must return a positive integer.");if(this.numberOfFrames=e.getNumberOfFrames(),!Number.isInteger(this.numberOfFrames)||this.numberOfFrames<0)throw new TypeError("getNumberOfFrames() must return a non-negative integer.");if(this.numberOfChannels=e.getNumberOfChannels(),!Number.isInteger(this.numberOfChannels)||this.numberOfChannels<=0)throw new TypeError("getNumberOfChannels() must return a positive integer.");if(this.timestamp=e.getTimestamp(),!Number.isFinite(this.timestamp))throw new TypeError("getTimestamp() must return a finite number.");this.duration=this.numberOfFrames/this.sampleRate,this._data=e,e._referenceCount++}else{if(!e||typeof e!="object")throw new TypeError("Invalid AudioDataInit: must be an object.");if(!Ua.has(e.format))throw new TypeError("Invalid AudioDataInit: invalid format.");if(!Number.isFinite(e.sampleRate)||e.sampleRate<=0)throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");if(!Number.isInteger(e.numberOfChannels)||e.numberOfChannels<=0)throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");if(!Number.isFinite(e?.timestamp))throw new TypeError("init.timestamp must be a number.");let t=e.data.byteLength/(un(e.format)*e.numberOfChannels);if(!Number.isInteger(t))throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=t,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp,this.duration=t/e.sampleRate;let n;if(e.data instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e.data instanceof SharedArrayBuffer)n=new Uint8Array(e.data);else if(ArrayBuffer.isView(e.data))n=new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength);else throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");let r=this.numberOfFrames*this.numberOfChannels*un(this.format);if(n.byteLength<r)throw new TypeError("Invalid AudioDataInit: insufficient data size.");this._data=e._doNotCopy?n:n.slice()}zs?.register(this,{type:"audio",data:this._data},this)}allocationSize(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(e.planeIndex)||e.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(e.format!==void 0&&!Ua.has(e.format))throw new TypeError("Invalid format.");if(e.frameOffset!==void 0&&(!Number.isInteger(e.frameOffset)||e.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(e.frameCount!==void 0&&(!Number.isInteger(e.frameCount)||e.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let t=e.format??this.format,n=e.frameOffset??0;if(n>0&&n>=this.numberOfFrames)throw new RangeError("frameOffset out of range");let r=e.frameCount!==void 0?e.frameCount:this.numberOfFrames-n;if(r>this.numberOfFrames-n)throw new RangeError("frameCount out of range");let s=un(t),o=Hi(t);if(o&&e.planeIndex>=this.numberOfChannels)throw new RangeError("planeIndex out of range");if(!o&&e.planeIndex!==0)throw new RangeError("planeIndex out of range");return(o?r:r*this.numberOfChannels)*s}copyTo(e,t){if(!vr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(t.planeIndex)||t.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(t.format!==void 0&&!Ua.has(t.format))throw new TypeError("Invalid format.");if(t.frameOffset!==void 0&&(!Number.isInteger(t.frameOffset)||t.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(t.frameCount!==void 0&&(!Number.isInteger(t.frameCount)||t.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let{format:n,frameCount:r,frameOffset:s}=t,{planeIndex:o}=t,a=this.format,l=n??this.format;if(!l)throw new Error("Destination format not determined");let c=this.numberOfFrames,u=this.numberOfChannels,d=s??0;if(d>0&&d>=c)throw new RangeError("frameOffset out of range");let h=r!==void 0?r:c-d;if(h>c-d)throw new RangeError("frameCount out of range");let f=un(l),p=Hi(l);if(p&&o>=u)throw new RangeError("planeIndex out of range");if(!p&&o!==0)throw new RangeError("planeIndex out of range");let g=(p?h:h*u)*f;if(e.byteLength<g)throw new RangeError("Destination buffer is too small");let y=tt(e),_=rp(l);if(ks(this._data))if(jn()&&u>2&&l!==a){xb(this._data,y,a,l,u,o,d,h);return}else try{this._data.copyTo(e,{planeIndex:o,frameOffset:d,frameCount:h,format:l});return}catch(P){if(l==="f32-planar")throw P;a="f32-planar"}let x=ip(a),b=un(a),v=Hi(a),w;if(this._data instanceof wi){let P=A=>{let D=this._data.getDataPlane(A);if(!(D instanceof Uint8Array))throw new TypeError("getDataPlane() must return a Uint8Array.");let U=c*b*(v?1:u);if(D.byteLength!==U)throw new TypeError(`Data plane ${A} has invalid size. Expected exactly ${U} bytes, got ${D.byteLength} bytes.`);return D};if(v)if(p)w=P(o),o=0;else{w=new Uint8Array(c*b*u);for(let A=0;A<u;A++){let D=P(A);w.set(D,A*c*b)}}else w=P(0)}else if(this._data instanceof Uint8Array)w=this._data;else if(S(a==="f32-planar"),p)w=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:o})),this._data.copyTo(w,{format:"f32-planar",planeIndex:o}),o=0;else{w=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:0})*u);for(let P=0;P<u;P++)this._data.copyTo(w.subarray(P*c*b,(P+1)*c*b),{format:"f32-planar",planeIndex:P})}let E=tt(w);for(let P=0;P<h;P++)if(p){let A=P*f,D;v?D=(o*c+(P+d))*b:D=((P+d)*u+o)*b;let U=x(E,D);_(y,A,U)}else for(let A=0;A<u;A++){let U=(P*u+A)*f,K;v?K=(A*c+(P+d))*b:K=((P+d)*u+A)*b;let J=x(E,K);_(y,U,J)}}clone(){if(this._closed)throw new Error("AudioSample is closed.");if(this._data instanceof wi){let e=new i(this._data);return e.setTimestamp(this.timestamp),e}else if(ks(this._data)){let e=new i(this._data.clone());return e.setTimestamp(this.timestamp),e}else return new i({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp,data:this._data,_doNotCopy:!0})}trim(e,t=this.numberOfFrames){if(!Number.isInteger(e)||e<0)throw new TypeError("startFrame must be a non-negative integer.");if(!Number.isInteger(t)||t<0)throw new TypeError("endFrame must be a non-negative integer.");if(e>this.numberOfFrames)throw new RangeError("startFrame out of range.");if(t>this.numberOfFrames)throw new RangeError("endFrame out of range.");if(t<e)throw new RangeError("endFrame must not be less than startFrame.");if(this._closed)throw new Error("AudioSample is closed.");let n=t-e,r=un(this.format),s;if(Hi(this.format)){let o=n*r;if(s=new Uint8Array(o*this.numberOfChannels),n>0)for(let a=0;a<this.numberOfChannels;a++)this.copyTo(s.subarray(a*o,(a+1)*o),{planeIndex:a,format:this.format,frameOffset:e,frameCount:n})}else s=new Uint8Array(n*this.numberOfChannels*r),n>0&&this.copyTo(s,{planeIndex:0,format:this.format,frameOffset:e,frameCount:n});return new i({data:s,format:this.format,sampleRate:this.sampleRate,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp+e/this.sampleRate,_doNotCopy:!0})}close(){this._closed||(zs?.unregister(this),this._data instanceof wi?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):ks(this._data)?this._data.close():this._data=new Uint8Array(0),this._closed=!0)}toAudioData(){if(this._closed)throw new Error("AudioSample is closed.");return this._data instanceof wi?this._createAudioDataFromData():ks(this._data)?this._data.timestamp===this.microsecondTimestamp?this._data.clone():this._createAudioDataFromData():new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:this._data.buffer instanceof ArrayBuffer?this._data:this._data.slice()})}_createAudioDataFromData(){if(Hi(this.format)){let e=this.allocationSize({planeIndex:0,format:this.format}),t=new ArrayBuffer(e*this.numberOfChannels);for(let n=0;n<this.numberOfChannels;n++)this.copyTo(new Uint8Array(t,n*e,e),{planeIndex:n,format:this.format});return new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:t})}else{let e=new ArrayBuffer(this.allocationSize({planeIndex:0,format:this.format}));return this.copyTo(e,{planeIndex:0,format:this.format}),new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:e})}}toAudioBuffer(){if(this._closed)throw new Error("AudioSample is closed.");let e=new AudioBuffer({numberOfChannels:this.numberOfChannels,length:this.numberOfFrames,sampleRate:this.sampleRate}),t=new Float32Array(this.allocationSize({planeIndex:0,format:"f32-planar"})/4);for(let n=0;n<this.numberOfChannels;n++)this.copyTo(t,{planeIndex:n,format:"f32-planar"}),e.copyToChannel(t,n);return e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}[Symbol.dispose](){this.close()}static*_fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let n=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(n/r),l=0,c=o;for(;c>0;){let u=Math.min(a,c),d=new Float32Array(r*u);for(let h=0;h<r;h++)e.copyFromChannel(d.subarray(h*u,(h+1)*u),h,l);yield new i({format:"f32-planar",sampleRate:s,numberOfFrames:u,numberOfChannels:r,timestamp:t+l/s,data:d,_doNotCopy:!0}),l+=u,c-=u}}static fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let n=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(n/r),l=0,c=o,u=[];for(;c>0;){let d=Math.min(a,c),h=new Float32Array(r*d);for(let p=0;p<r;p++)e.copyFromChannel(h.subarray(p*d,(p+1)*d),p,l);let f=new i({format:"f32-planar",sampleRate:s,numberOfFrames:d,numberOfChannels:r,timestamp:t+l/s,data:h,_doNotCopy:!0});u.push(f),l+=d,c-=d}return u}},un=i=>{switch(i){case"u8":case"u8-planar":return 1;case"s16":case"s16-planar":return 2;case"s32":case"s32-planar":return 4;case"f32":case"f32-planar":return 4;default:throw new Error("Unknown AudioSampleFormat")}},Hi=i=>{switch(i){case"u8-planar":case"s16-planar":case"s32-planar":case"f32-planar":return!0;default:return!1}},ip=i=>{switch(i){case"u8":case"u8-planar":return(e,t)=>(e.getUint8(t)-128)/128;case"s16":case"s16-planar":return(e,t)=>e.getInt16(t,!0)/32768;case"s32":case"s32-planar":return(e,t)=>e.getInt32(t,!0)/2147483648;case"f32":case"f32-planar":return(e,t)=>e.getFloat32(t,!0)}},rp=i=>{switch(i){case"u8":case"u8-planar":return(e,t,n)=>e.setUint8(t,Qe(Math.round(n*128)+128,0,255));case"s16":case"s16-planar":return(e,t,n)=>e.setInt16(t,Qe(Math.round(n*32768),-32768,32767),!0);case"s32":case"s32-planar":return(e,t,n)=>e.setInt32(t,Qe(Math.round(n*2147483648),-2147483648,2147483647),!0);case"f32":case"f32-planar":return(e,t,n)=>e.setFloat32(t,n,!0)}},ks=i=>typeof AudioData<"u"&&i instanceof AudioData,sp=i=>{switch(i){case"u8-planar":return"u8";case"s16-planar":return"s16";case"s32-planar":return"s32";case"f32-planar":return"f32";default:return i}},xb=(i,e,t,n,r,s,o,a)=>{let l=ip(t),c=rp(n),u=un(t),d=un(n),h=Hi(t);if(Hi(n))if(h){let p=new ArrayBuffer(a*u),m=tt(p);i.copyTo(p,{planeIndex:s,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++){let y=g*u,_=g*d,x=l(m,y);c(e,_,x)}}else{let p=new ArrayBuffer(a*r*u),m=tt(p);i.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++){let y=(g*r+s)*u,_=g*d,x=l(m,y);c(e,_,x)}}else if(h){let p=a*u,m=new ArrayBuffer(p),g=tt(m);for(let y=0;y<r;y++){i.copyTo(m,{planeIndex:y,frameOffset:o,frameCount:a,format:t});for(let _=0;_<a;_++){let x=_*u,b=(_*r+y)*d,v=l(g,x);c(e,b,v)}}}else{let p=new ArrayBuffer(a*r*u),m=tt(p);i.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++)for(let y=0;y<r;y++){let _=g*r+y,x=_*u,b=_*d,v=l(m,x);c(e,b,v)}}},op=(i,e)=>{let t=i.allocationSize({format:e,planeIndex:0}),n=new ArrayBuffer(t);return i.copyTo(n,{format:e,planeIndex:0}),new Vt({data:n,format:e,numberOfChannels:i.numberOfChannels,sampleRate:i.sampleRate,timestamp:i.timestamp,duration:i.duration,_doNotCopy:!0})}});var Va,Ha,cp,up,Bu,hp,dp,Du,Mt,ap,bb,Fu,lp,Lu,Wa,Ou,Ws,Ga=ye(()=>{Qn();qa();et();Hs();Va=new Map,Ha=new Map,cp=i=>{if(!i||typeof i!="object")throw new TypeError("Encoding config must be an object.");if(!Rt.includes(i.codec))throw new TypeError(`Invalid video codec '${i.codec}'. Must be one of: ${Rt.join(", ")}.`);let e=i.bitrate;if(i.quality===void 0&&e===void 0)throw new TypeError("config.quality must be provided.");if(i.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(i.quality!==void 0&&!(i.quality instanceof Mt))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof Mt)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(i.keyFrameInterval!==void 0&&(!Number.isFinite(i.keyFrameInterval)||i.keyFrameInterval<0))throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");if(i.sizeChangeBehavior!==void 0&&!["deny","passThrough","fill","contain","cover"].includes(i.sizeChangeBehavior))throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");if(i.transform!==void 0){if(typeof i.transform!="object"||!i.transform)throw new TypeError("config.transform, when provided, must be an object.");if(i.transform.width!==void 0&&(!Number.isInteger(i.transform.width)||i.transform.width<=0))throw new TypeError("config.transform.width, when provided, must be a positive integer.");if(i.transform.height!==void 0&&(!Number.isInteger(i.transform.height)||i.transform.height<=0))throw new TypeError("config.transform.height, when provided, must be a positive integer.");if(i.transform.fit!==void 0&&!["fill","contain","cover"].includes(i.transform.fit))throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');if(i.transform.width!==void 0&&i.transform.height!==void 0&&i.transform.fit===void 0&&!["fill","contain","cover"].includes(i.sizeChangeBehavior))throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");if(i.transform.fit!==void 0&&["fill","contain","cover"].includes(i.sizeChangeBehavior)&&i.transform.fit!==i.sizeChangeBehavior)throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");if(i.transform.rotate!==void 0&&![0,90,180,270].includes(i.transform.rotate))throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");if(i.transform.flip!==void 0&&typeof i.transform.flip!="boolean")throw new TypeError("config.transform.flip, when provided, must be a boolean.");if(i.transform.crop!==void 0&&za(i.transform.crop,"config.transform."),i.transform.alpha!==void 0&&!["keep","discard"].includes(i.transform.alpha))throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");if(i.transform.process!==void 0&&typeof i.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.");if(i.transform.frameRate!==void 0&&(!Number.isFinite(i.transform.frameRate)||i.transform.frameRate<=0))throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");if(i.transform.force!==void 0&&typeof i.transform.force!="boolean")throw new TypeError("config.transform.force, when provided, must be a boolean.")}if(i.onEncodedPacket!==void 0&&typeof i.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(i.onEncoderConfig!==void 0&&typeof i.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(i.onEncodedSample!==void 0&&typeof i.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");up(i.codec,i)},up=(i,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");if(e.alpha!==void 0&&!["discard","keep"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.latencyMode!==void 0&&!["quality","realtime"].includes(e.latencyMode))throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Gs(e.fullCodecString)!==i)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${i}).`);if(e.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(e.hardwareAcceleration))throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(e.scalabilityMode!==void 0&&typeof e.scalabilityMode!="string")throw new TypeError("scalabilityMode, when provided, must be a string.");if(e.contentHint!==void 0&&typeof e.contentHint!="string")throw new TypeError("contentHint, when provided, must be a string.")},Bu=i=>{let e=i.bitrateMode,t=i.quality._toVideoRateControl(i.codec,i.width,i.height,e),n=(s,o,a)=>({codec:i.fullCodecString??fp(i.codec,i.width,i.height,a,i.alpha==="keep"),width:i.width,height:i.height,displayWidth:i.squarePixelWidth,displayHeight:i.squarePixelHeight,bitrate:s,bitrateMode:o,alpha:i.alpha??"discard",framerate:i.framerate,latencyMode:i.latencyMode,hardwareAcceleration:i.hardwareAcceleration,scalabilityMode:i.scalabilityMode,contentHint:i.contentHint,...mp(i.codec)}),r=[];return t.quantizer!==null&&r.push({config:n(void 0,"quantizer",t.bitrate),quantizer:t.quantizer}),t.bitrateMode!=="quantizer"&&r.push({config:n(t.bitrate,t.bitrateMode,t.bitrate),quantizer:null}),S(r.length>0),r},hp=i=>{if(!i||typeof i!="object")throw new TypeError("Encoding config must be an object.");if(!hn.includes(i.codec))throw new TypeError(`Invalid audio codec '${i.codec}'. Must be one of: ${hn.join(", ")}.`);let e=i.bitrate;if(i.quality===void 0&&e===void 0&&!(it.includes(i.codec)||i.codec==="flac"||i.codec==="truehd"))throw new TypeError("config.quality must be provided for compressed audio codecs.");if(i.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(i.quality!==void 0&&!(i.quality instanceof Mt))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof Mt)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(i.transform!==void 0){if(typeof i.transform!="object"||!i.transform)throw new TypeError("config.transform, when provided, must be an object.");if(i.transform.numberOfChannels!==void 0&&(!Number.isInteger(i.transform.numberOfChannels)||i.transform.numberOfChannels<=0))throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");if(i.transform.sampleRate!==void 0&&(!Number.isInteger(i.transform.sampleRate)||i.transform.sampleRate<=0))throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");if(i.transform.sampleFormat!==void 0&&!["u8","s16","s32","f32"].includes(i.transform.sampleFormat))throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");if(i.transform.process!==void 0&&typeof i.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.")}if(i.onEncodedPacket!==void 0&&typeof i.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(i.onEncoderConfig!==void 0&&typeof i.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(i.onEncodedSample!==void 0&&typeof i.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");dp(i.codec,i)},dp=(i,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Gs(e.fullCodecString)!==i)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${i}).`)},Du=i=>{let e=i.bitrateMode;return{codec:i.fullCodecString??pp(i.codec),numberOfChannels:i.numberOfChannels,sampleRate:i.sampleRate,bitrate:i.quality?._toAudioBitrate(i.codec,i.numberOfChannels),bitrateMode:i.quality?._bitrateMode??e,...Xa(i.codec)}},Mt=class{constructor(e){if((typeof e=="number"||typeof e=="string")&&(e={quality:e}),!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.bitrateMode!==void 0&&!["constant","variable"].includes(e.bitrateMode))throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");if("quality"in e){if(typeof e.quality=="string"?!Object.prototype.hasOwnProperty.call(ap,e.quality):typeof e.quality!="number"||Number.isNaN(e.quality))throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");if(e.preferBitrate!==void 0&&typeof e.preferBitrate!="boolean")throw new TypeError("options.preferBitrate, when provided, must be a boolean.");if("bitrate"in e||"quantizer"in e)throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");this._quality=typeof e.quality=="string"?ap[e.quality]:e.quality,this._preferBitrate=e.preferBitrate??!1,this._bitrate=void 0,this._quantizer=void 0}else{if(e.bitrate!==void 0&&(!Number.isInteger(e.bitrate)||e.bitrate<=0))throw new TypeError("options.bitrate, when provided, must be a positive integer.");if(e.quantizer!==void 0&&(!Number.isInteger(e.quantizer)||e.quantizer<0))throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");if(e.bitrate===void 0&&e.quantizer===void 0)throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");if("preferBitrate"in e)throw new TypeError("options.preferBitrate can only be combined with options.quality.");this._quality=void 0,this._preferBitrate=!1,this._bitrate=e.bitrate,this._quantizer=e.quantizer}this._bitrateMode=e.bitrateMode}_toVideoRateControl(e,t,n,r){let s=bb[e],o=null,a=this._bitrateMode??r??"variable";if(this._quantizer!==void 0){if(s)if(this._quantizer<s.min||this._quantizer>s.max){if(this._bitrate===void 0)throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${s.min} and ${s.max}.`)}else o=this._quantizer,this._bitrate===void 0&&(a="quantizer");else if(this._bitrate===void 0)throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)}else this._bitrate===void 0&&s&&!this._preferBitrate&&(S(this._quality!==void 0),o=Qe(Math.round(df(s.worst,s.best,this._quality)),s.min,s.max));let l;if(this._bitrate!==void 0)l=this._bitrate;else{let c=this._quality;c===void 0&&(S(o!==null&&s),c=Qe((o-s.worst)/(s.best-s.worst),0,1)),l=lp(e,t,n,Fu(c))}return{quantizer:o,bitrate:l,bitrateMode:a}}_toVideoBitrate(e,t,n){return this._bitrate!==void 0?this._bitrate:(S(this._quality!==void 0),lp(e,t,n,Fu(this._quality)))}_toAudioBitrate(e,t){if(it.includes(e)||e==="flac"||e==="truehd")return;if(this._bitrate!==void 0)return this._bitrate;if(this._quality===void 0)throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");let n=Fu(this._quality),s={aac:128e3,opus:64e3,mp3:16e4,vorbis:64e3,ac3:384e3,eac3:192e3,dts:768e3}[e];if(!s)throw new Error(`Unhandled codec: ${e}`);let o=s*n;return(e==="opus"||e==="vorbis")&&(o*=t/2),e==="aac"?o=[96e3,128e3,16e4,192e3].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l):e==="opus"||e==="vorbis"?o=Math.max(6e3,o):e==="mp3"&&(o=[8e3,16e3,24e3,32e3,4e4,48e3,64e3,8e4,96e3,112e3,128e3,16e4,192e3,224e3,256e3,32e4].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l)),Math.round(o/1e3)*1e3}},ap={"very-low":0,low:.25,medium:.5,high:.75,"very-high":1},bb={avc:{min:0,max:51,worst:41,best:16},hevc:{min:0,max:51,worst:41,best:16},vp9:(yf()??1/0)<145?{min:0,max:63,worst:52,best:20}:{min:0,max:255,worst:208,best:80},av1:{min:0,max:255,worst:208,best:80}},Fu=i=>.3*Math.exp(2.5538*i),lp=(i,e,t,n)=>{let r=e*t,s=1920*1080,o=3e6,a=Math.pow(r/s,.95),l=o*a,c={avc:1,hevc:.6,vp9:.6,av1:.4,vp8:1.2,prores:22e7/o},d=l*c[i]*n;return Math.ceil(d/1e3)*1e3},Lu=(i,e)=>{if(i==="avc")return{avc:{quantizer:e}};if(i==="hevc")return{hevc:{quantizer:e}};if(i==="vp9")return{vp9:{quantizer:e}};if(i==="av1")return{av1:{quantizer:e}};S(!1)},Wa=async(i,e={})=>{let{width:t=1280,height:n=720,quality:r,bitrate:s,frameRate:o,...a}=e;if(!Rt.includes(i))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("width must be a positive integer.");if(!Number.isInteger(n)||n<=0)throw new TypeError("height must be a positive integer.");if(r!==void 0&&!(r instanceof Mt))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof Mt)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer or a quality.");if(o!==void 0&&(!Number.isFinite(o)||o<=0))throw new TypeError("frameRate, when provided, must be a finite positive number.");up(i,a);let l=Ws(r,s)??new Mt("medium"),c;try{c=Bu({codec:i,width:t,height:n,quality:l,framerate:o,...a,alpha:"discard"})}catch{return!1}let u=JSON.stringify(c),d=Va.get(u);if(d)return d;let h=(async()=>{for(let{config:p}of c)if(Br.some(m=>m.supports(i,p)))return!0;if(typeof VideoEncoder>"u"||(t%2===1||n%2===1)&&(i==="avc"||i==="hevc"))return!1;for(let{config:p,quantizer:m}of c){try{if(!(await VideoEncoder.isConfigSupported(p)).supported)continue}catch{continue}if(!bi()||await new Promise(async y=>{let _=new VideoEncoder({output:()=>{},error:()=>y(!1)});try{_.configure(p);let x=new Uint8Array(t*n*4),b=new VideoFrame(x,{format:"RGBA",codedWidth:t,codedHeight:n,timestamp:0});_.encode(b,m!==null?Lu(i,m):void 0),b.close(),await _.flush(),y(!0)}catch{y(!1)}finally{_.state!=="closed"&&_.close()}}))return!0}return!1})();return Va.set(u,h),h},Ou=async(i,e={})=>{let{numberOfChannels:t=2,sampleRate:n=48e3,quality:r,bitrate:s,...o}=e;if(!hn.includes(i))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("numberOfChannels must be a positive integer.");if(!Number.isInteger(n)||n<=0)throw new TypeError("sampleRate must be a positive integer.");if(r!==void 0&&!(r instanceof Mt))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof Mt)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer.");dp(i,o);let a=Ws(r,s)??new Mt("medium"),l=Du({codec:i,numberOfChannels:t,sampleRate:n,quality:a,...o}),c=JSON.stringify(l),u=Ha.get(c);if(u)return u;let d=(async()=>{if(Dr.some(h=>h.supports(i,l))||it.includes(i))return!0;if(typeof AudioEncoder>"u")return!1;try{return(await AudioEncoder.isConfigSupported(l)).supported===!0}catch{return!1}})();return Ha.set(c,d),d},Ws=(i,e)=>{if(i!==void 0)return i;if(e!==void 0)return e instanceof Mt?e:new Mt({bitrate:e})}});var $a,Lr,Br,Dr,Nu,qa=ye(()=>{Ga();Zn();$a=class{static supports(e,t){return!1}},Lr=class{static supports(e,t){return!1}},Br=[],Dr=[],Nu=i=>{if(i.prototype instanceof $a){let e=i;if(Br.includes(e)){Oe._warn("Video encoder already registered.");return}Br.push(e),Va.clear()}else if(i.prototype instanceof Lr){let e=i;if(Dr.includes(e)){Oe._warn("Audio encoder already registered.");return}Dr.push(e),Ha.clear()}else throw new TypeError("Encoder must be a CustomVideoEncoder or CustomAudioEncoder.")}});var gp,yp,xp=ye(()=>{gp=i=>{let n=i>>2,r=4096,s=0,o=12,a=0;for(n<0&&(n=-n,s=128),n+=33,n>8191&&(n=8191);(n&r)!==r&&o>=5;)r>>=1,o--;return a=n>>o-4&15,~(s|o-5<<4|a)&255},yp=i=>{let t=2048,n=0,r=11,s=0,o=i>>3;for(o<0?o=-o-1:n=128,o>4095&&(o=4095);(o&t)!==t&&r>=5;)t>>=1,r--;return s=o>>(r===4?1:r-4)&15,(n|r-4<<4|s)^85}});var Dn,Uu,La,Kn,Eu,Pr=ye(()=>{et();Dn=class i{constructor(e,t,n,r,s){this.bytes=e,this.view=t,this.offset=n,this.start=r,this.end=s,this.bufferPos=r-n}static tempFromBytes(e){return new i(e,tt(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,t=this.end-e){if(e<this.start||e+t>this.end)throw new RangeError("Slicing outside of original slice.");return new i(this.bytes,this.view,this.offset,e,e+t)}},Uu=(i,e)=>{if(e<0||i.filePos<i.start||i.filePos+e>i.end)throw new RangeError(`Tried reading [${i.filePos}, ${i.filePos+e}), but slice is [${i.start}, ${i.end}). This is likely an internal error, please report it alongside the file that caused it.`)},La=(i,e)=>{Uu(i,e);let t=i.bytes.subarray(i.bufferPos,i.bufferPos+e);return i.bufferPos+=e,t},Kn=i=>(Uu(i,1),i.view.getUint8(i.bufferPos++)),Eu=i=>{Uu(i,2);let e=i.view.getUint16(i.bufferPos,!1);return i.bufferPos+=2,e}});var vi,Or,Nr,ku=ye(()=>{Ds();Rr();Pr();vi=7,Or=9,Nr=i=>{let e=i.filePos;if(i.remainingLength<vi)return null;let t=La(i,vi),n=new Ne(t);if(n.readBits(12)!==4095||(n.skipBits(1),n.readBits(2)!==0))return null;let o=n.readBits(1),a=n.readBits(2)+1,l=n.readBits(4);if(l>=Pn.length)return null;n.skipBits(1);let c=n.readBits(3);n.skipBits(1),n.skipBits(1),n.skipBits(1),n.skipBits(1);let u=n.readBits(13);n.skipBits(11);let d=n.readBits(2)+1;if(d!==1)return null;let h=null;if(o===0){if(i.remainingLength<2)return null;h=Eu(i)}return u<i.filePos-e?null:{objectType:a,samplingFrequencyIndex:l,channelConfiguration:c,frameLength:u,numberOfAacFrames:d,crcCheck:h,startPos:e}}});var ei,Tt,Ur,Mp,wb,Tp,Ya,lC,Ep,ja,Za,zu,Vu,Cp,Rp,bp,vb,Pp,Ip,Ka,Sb,Ab,Mb,Tb,Eb,Cb,_p,Fp,wp,Rb,Bp,Dp,Lp,Op,Ja,Pb,Np,Up,kp,vp,zp,cC,uC,hC,Vp,Hp,Wp,Ib,Fb,Bb,Sp,Db,Lb,Ob,Nb,Ub,Ap,kb,zb,Vb,Hb,Wb,Gp,Gb,qb,Xb,qp,Xs=ye(()=>{Qn();et();Zn();Uf();Ds();(function(i){i[i.NON_IDR_SLICE=1]="NON_IDR_SLICE",i[i.SLICE_DPA=2]="SLICE_DPA",i[i.SLICE_DPB=3]="SLICE_DPB",i[i.SLICE_DPC=4]="SLICE_DPC",i[i.IDR=5]="IDR",i[i.SEI=6]="SEI",i[i.SPS=7]="SPS",i[i.PPS=8]="PPS",i[i.AUD=9]="AUD",i[i.SPS_EXT=13]="SPS_EXT"})(ei||(ei={}));(function(i){i[i.RASL_N=8]="RASL_N",i[i.RASL_R=9]="RASL_R",i[i.BLA_W_LP=16]="BLA_W_LP",i[i.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",i[i.VPS_NUT=32]="VPS_NUT",i[i.SPS_NUT=33]="SPS_NUT",i[i.PPS_NUT=34]="PPS_NUT",i[i.AUD_NUT=35]="AUD_NUT",i[i.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",i[i.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(Tt||(Tt={}));Ur=function*(i){let e=0,t=-1;for(;e<i.length-2;){let n=i.indexOf(0,e);if(n===-1||n>=i.length-2)break;e=n;let r=0;if(e+3<i.length&&i[e+1]===0&&i[e+2]===0&&i[e+3]===1?r=4:i[e+1]===0&&i[e+2]===1&&(r=3),r===0){e++;continue}t!==-1&&e>t&&(yield{offset:t,length:e-t}),t=e+r,e=t}t!==-1&&t<i.length&&(yield{offset:t,length:i.length-t})},Mp=function*(i,e){let t=0,n=new DataView(i.buffer,i.byteOffset,i.byteLength);for(;t+e<=i.length;){let r;e===1?r=n.getUint8(t):e===2?r=n.getUint16(t,!1):e===3?r=xu(n,t,!1):(S(e===4),r=n.getUint32(t,!1)),t+=e,yield{offset:t,length:r},t+=r}},wb=(i,e)=>{if(e.description){let r=(Le(e.description)[4]&3)+1;return Mp(i,r)}else return Ur(i)},Tp=i=>i&31,Ya=i=>{let e=new Uint8Array(i.length),t=i.length,n=0;for(let r=0;r<t;r++)r+2<t&&i[r]===0&&i[r+1]===0&&i[r+2]===3?(e[n++]=0,e[n++]=0,r+=2):e[n++]=i[r];return e.subarray(0,n)},lC=new Uint8Array([0,0,0,1]),Ep=(i,e)=>{let t=i.reduce((s,o)=>s+e+o.byteLength,0),n=new Uint8Array(t),r=0;for(let s of i){let o=new DataView(n.buffer,n.byteOffset,n.byteLength);switch(e){case 1:o.setUint8(r,s.byteLength);break;case 2:o.setUint16(r,s.byteLength,!1);break;case 3:Is(o,r,s.byteLength,!1);break;case 4:o.setUint32(r,s.byteLength,!1);break}r+=e,n.set(s,r),r+=s.byteLength}return n},ja=i=>{try{let e=[],t=[],n=[];for(let a of Ur(i)){let l=i.subarray(a.offset,a.offset+a.length),c=Tp(l[0]);c===ei.SPS&&e.length<31?e.push(l):c===ei.PPS&&t.length<255?t.push(l):c===ei.SPS_EXT&&n.length<255&&n.push(l)}if(e.length===0||t.length===0)return null;let r=e[0],s=Rp(r);if(!s)return null;let o=Vu(s.profileIdc);return{configurationVersion:1,avcProfileIndication:s.profileIdc,profileCompatibility:s.constraintFlags,avcLevelIndication:s.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:t,chromaFormat:o?s.chromaFormatIdc:null,bitDepthLumaMinus8:o?s.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?s.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?n:null}}catch(e){return Oe._error("Error building AVC Decoder Configuration Record:",e),null}},Za=i=>{let e=[];e.push(i.configurationVersion),e.push(i.avcProfileIndication),e.push(i.profileCompatibility),e.push(i.avcLevelIndication),e.push(252|i.lengthSizeMinusOne&3),e.push(224|i.sequenceParameterSets.length&31);for(let t of i.sequenceParameterSets){let n=t.byteLength;e.push(n>>8),e.push(n&255);for(let r=0;r<n;r++)e.push(t[r])}e.push(i.pictureParameterSets.length);for(let t of i.pictureParameterSets){let n=t.byteLength;e.push(n>>8),e.push(n&255);for(let r=0;r<n;r++)e.push(t[r])}if(Vu(i.avcProfileIndication)&&i.chromaFormat!==null){S(i.bitDepthLumaMinus8!==null),S(i.bitDepthChromaMinus8!==null),S(i.sequenceParameterSetExt!==null),e.push(252|i.chromaFormat&3),e.push(248|i.bitDepthLumaMinus8&7),e.push(248|i.bitDepthChromaMinus8&7),e.push(i.sequenceParameterSetExt.length);for(let t of i.sequenceParameterSetExt){let n=t.byteLength;e.push(n>>8),e.push(n&255);for(let r=0;r<n;r++)e.push(t[r])}}return new Uint8Array(e)},zu=i=>{try{let e=tt(i),t=0,n=e.getUint8(t++),r=e.getUint8(t++),s=e.getUint8(t++),o=e.getUint8(t++),a=e.getUint8(t++)&3,l=e.getUint8(t++)&31,c=[];for(let f=0;f<l;f++){let p=e.getUint16(t,!1);t+=2,c.push(i.subarray(t,t+p)),t+=p}let u=e.getUint8(t++),d=[];for(let f=0;f<u;f++){let p=e.getUint16(t,!1);t+=2,d.push(i.subarray(t,t+p)),t+=p}let h={configurationVersion:n,avcProfileIndication:r,profileCompatibility:s,avcLevelIndication:o,lengthSizeMinusOne:a,sequenceParameterSets:c,pictureParameterSets:d,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(Vu(r)&&t+4<=i.length){let f=e.getUint8(t++)&3,p=e.getUint8(t++)&7,m=e.getUint8(t++)&7,g=e.getUint8(t++);h.chromaFormat=f,h.bitDepthLumaMinus8=p,h.bitDepthChromaMinus8=m;let y=[];for(let _=0;_<g;_++){let x=e.getUint16(t,!1);t+=2,y.push(i.subarray(t,t+x)),t+=x}h.sequenceParameterSetExt=y}return h}catch(e){return Oe._error("Error deserializing AVC Decoder Configuration Record:",e),null}},Vu=i=>i!==66&&i!==77&&i!==88,Cp={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Rp=i=>{try{let e=Ya(i),t=new Ne(e);if(t.skipBits(1),t.skipBits(2),t.readBits(5)!==7)return null;let r=t.readAlignedByte(),s=t.readAlignedByte(),o=t.readAlignedByte();te(t);let a=1,l=0,c=0,u=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(a=te(t),a===3&&(u=t.readBits(1)),l=te(t),c=te(t),t.skipBits(1),t.readBits(1))){for(let O=0;O<(a!==3?8:12);O++)if(t.readBits(1)){let z=O<6?16:64,L=8,ge=8;for(let Te=0;Te<z;Te++){if(ge!==0){let Ae=Cn(t);ge=(L+Ae+256)%256}L=ge===0?L:ge}}}te(t);let d=te(t);if(d===0)te(t);else if(d===1){t.skipBits(1),Cn(t),Cn(t);let he=te(t);for(let O=0;O<he;O++)Cn(t)}let h=te(t);t.skipBits(1);let f=te(t),p=te(t),m=t.readBits(1);m||t.skipBits(1);let g=16*(f+1),y=16*(2-m)*(p+1),_=g,x=y;if(t.skipBits(1),t.readBits(1)){let he=te(t),O=te(t),re=te(t),z=te(t),L,ge;if((u===0?a:0)===0)L=1,ge=2-m;else{let Ae=a===3?1:2,Be=a===1?2:1;L=Ae,ge=Be*(2-m)}_-=L*(he+O),x-=ge*(re+z)}if(_<=0||x<=0)return null;let v=2,w=2,E=2,P=0,A={num:1,den:1},D=null,U=null,K=null,J=null,ie=t.pos;if(t.readBits(1)){if(t.readBits(1)){let Ae=t.readBits(8);if(Ae===255)A={num:t.readBits(16),den:t.readBits(16)};else{let Be=Cp[Ae];Be&&(A=Be)}}t.readBits(1)&&t.skipBits(1),t.readBits(1)&&(t.skipBits(3),P=t.readBits(1),t.readBits(1)&&(v=t.readBits(8),w=t.readBits(8),E=t.readBits(8))),t.readBits(1)&&(te(t),te(t)),t.readBits(1)&&(t.skipBits(32),t.skipBits(32),t.skipBits(1));let ge=t.readBits(1);ge&&bp(t);let Te=t.readBits(1);Te&&bp(t),(ge||Te)&&t.skipBits(1),t.skipBits(1),K=t.pos,J=t.readBits(1),J&&(t.skipBits(1),te(t),te(t),te(t),te(t),D=Math.min(te(t),16),U=Math.min(te(t),16))}if(D===null){S(U===null);let he=s&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&he)D=0,U=0;else{let O=f+1,re=p+1,z=(2-m)*re,L=o===11&&he&&(r===66||r===77||r===88),ge=qs.find(Ae=>Ae.level>=(L?10:o))??Ze(qs),Te=Math.min(Math.floor(ge.maxDpbMbs/(O*z)),16);D=Te,U=Math.min(Math.max(Te,h),16)}}return S(U!==null),{emulationUnpreventedBytes:e,profileIdc:r,constraintFlags:s,levelIdc:o,frameMbsOnlyFlag:m,chromaFormatIdc:a,bitDepthLumaMinus8:l,bitDepthChromaMinus8:c,codedWidth:g,codedHeight:y,displayWidth:_,displayHeight:x,pixelAspectRatio:A,colourPrimaries:v,matrixCoefficients:E,transferCharacteristics:w,fullRangeFlag:P,numReorderFrames:D,maxDecFrameBuffering:U,vuiParametersFlagBitOffset:ie,bitstreamRestrictionFlagBitOffset:K,bitstreamRestrictionFlag:J}}catch(e){return Oe._error("Error parsing AVC SPS:",e),null}},bp=i=>{let e=te(i);i.skipBits(4),i.skipBits(4);for(let t=0;t<=e;t++)te(i),te(i),i.skipBits(1);i.skipBits(5),i.skipBits(5),i.skipBits(5),i.skipBits(5)},vb=(i,e)=>{if(e.description){let r=(Le(e.description)[21]&3)+1;return Mp(i,r)}else return Ur(i)},Pp=i=>i>>1&63,Ip=i=>{try{let e=new Ne(Ya(i));e.skipBits(16),e.readBits(4);let t=e.readBits(3),n=e.readBits(1),{general_profile_space:r,general_tier_flag:s,general_profile_idc:o,general_profile_compatibility_flags:a,general_constraint_indicator_flags:l,general_level_idc:c}=Sb(e,t);te(e);let u=te(e),d=0;u===3&&(d=e.readBits(1));let h=te(e),f=te(e),p=h,m=f;if(e.readBits(1)){let J=te(e),ie=te(e),q=te(e),he=te(e),O=1,re=1,z=d===0?u:0;z===1?(O=2,re=2):z===2&&(O=2,re=1),p-=(J+ie)*O,m-=(q+he)*re}if(p<=0||m<=0)return null;let g=te(e),y=te(e),_=te(e),b=e.readBits(1)?0:t,v=0;for(let J=b;J<=t;J++)te(e),v=te(e),te(e);te(e),te(e),te(e),te(e),te(e),te(e),e.readBits(1)&&e.readBits(1)&&Ab(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),te(e),te(e),e.skipBits(1));let w=te(e);if(Mb(e,w),e.readBits(1)){let J=te(e);for(let ie=0;ie<J;ie++)e.skipBits(_+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let E=2,P=2,A=2,D=0,U=0,K={num:1,den:1};if(e.readBits(1)){let J=Eb(e,t);K=J.pixelAspectRatio,E=J.colourPrimaries,P=J.transferCharacteristics,A=J.matrixCoefficients,D=J.fullRangeFlag,U=J.minSpatialSegmentationIdc}return{displayWidth:p,displayHeight:m,pixelAspectRatio:K,colourPrimaries:E,transferCharacteristics:P,matrixCoefficients:A,fullRangeFlag:D,maxDecFrameBuffering:Math.min(v+1,16),spsMaxSubLayersMinus1:t,spsTemporalIdNestingFlag:n,generalProfileSpace:r,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:a,generalConstraintIndicatorFlags:l,generalLevelIdc:c,chromaFormatIdc:u,bitDepthLumaMinus8:g,bitDepthChromaMinus8:y,minSpatialSegmentationIdc:U}}catch(e){return Oe._error("Error parsing HEVC SPS:",e),null}},Ka=i=>{try{let e=[],t=[],n=[],r=[],s=[];for(let d of Ur(i)){let h=i.subarray(d.offset,d.offset+d.length),f=Pp(h[0]);f===Tt.VPS_NUT&&e.length<65535?e.push(h):f===Tt.SPS_NUT&&t.length<65535?t.push(h):f===Tt.PPS_NUT&&n.length<65535?n.push(h):f===Tt.PREFIX_SEI_NUT&&r.length<65535?r.push(h):f===Tt.SUFFIX_SEI_NUT&&s.length<65535&&s.push(h)}if(t.length===0||n.length===0)return null;let a=Ip(t[0]);if(!a)return null;let l=0;if(n.length>0){let d=n[0],h=new Ne(Ya(d));h.skipBits(16),te(h),te(h),h.skipBits(1),h.skipBits(1),h.skipBits(3),h.skipBits(1),h.skipBits(1),te(h),te(h),Cn(h),h.skipBits(1),h.skipBits(1),h.readBits(1)&&te(h),Cn(h),Cn(h),h.skipBits(1),h.skipBits(1),h.skipBits(1),h.skipBits(1);let f=h.readBits(1),p=h.readBits(1);!f&&!p?l=0:f&&!p?l=2:!f&&p?l=3:l=0}let c=[...e.length?[{arrayCompleteness:1,nalUnitType:Tt.VPS_NUT,nalUnits:e}]:[],...t.length?[{arrayCompleteness:1,nalUnitType:Tt.SPS_NUT,nalUnits:t}]:[],...n.length?[{arrayCompleteness:1,nalUnitType:Tt.PPS_NUT,nalUnits:n}]:[],...r.length?[{arrayCompleteness:0,nalUnitType:Tt.PREFIX_SEI_NUT,nalUnits:r}]:[],...s.length?[{arrayCompleteness:0,nalUnitType:Tt.SUFFIX_SEI_NUT,nalUnits:s}]:[]];return{configurationVersion:1,generalProfileSpace:a.generalProfileSpace,generalTierFlag:a.generalTierFlag,generalProfileIdc:a.generalProfileIdc,generalProfileCompatibilityFlags:a.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:a.generalConstraintIndicatorFlags,generalLevelIdc:a.generalLevelIdc,minSpatialSegmentationIdc:a.minSpatialSegmentationIdc,parallelismType:l,chromaFormatIdc:a.chromaFormatIdc,bitDepthLumaMinus8:a.bitDepthLumaMinus8,bitDepthChromaMinus8:a.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:a.spsMaxSubLayersMinus1+1,temporalIdNested:a.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:c}}catch(e){return Oe._error("Error building HEVC Decoder Configuration Record:",e),null}},Sb=(i,e)=>{let t=i.readBits(2),n=i.readBits(1),r=i.readBits(5),s=0;for(let u=0;u<32;u++)s=s<<1|i.readBits(1);let o=new Uint8Array(6);for(let u=0;u<6;u++)o[u]=i.readBits(8);let a=i.readBits(8),l=[],c=[];for(let u=0;u<e;u++)l.push(i.readBits(1)),c.push(i.readBits(1));if(e>0)for(let u=e;u<8;u++)i.skipBits(2);for(let u=0;u<e;u++)l[u]&&i.skipBits(88),c[u]&&i.skipBits(8);return{general_profile_space:t,general_tier_flag:n,general_profile_idc:r,general_profile_compatibility_flags:s,general_constraint_indicator_flags:o,general_level_idc:a}},Ab=i=>{for(let e=0;e<4;e++)for(let t=0;t<(e===3?2:6);t++)if(!i.readBits(1))te(i);else{let r=Math.min(64,1<<4+(e<<1));e>1&&Cn(i);for(let s=0;s<r;s++)Cn(i)}},Mb=(i,e)=>{let t=[];for(let n=0;n<e;n++)t[n]=Tb(i,n,e,t)},Tb=(i,e,t,n)=>{let r=0,s=0,o=0;if(e!==0&&(s=i.readBits(1)),s){if(e===t){let l=te(i);o=e-(l+1)}else o=e-1;i.readBits(1),te(i);let a=n[o]??0;for(let l=0;l<=a;l++)(i.readBits(1)||i.readBits(1))&&r++}else{let a=te(i),l=te(i);for(let c=0;c<a;c++)te(i),i.readBits(1);for(let c=0;c<l;c++)te(i),i.readBits(1);r=a+l}return r},Eb=(i,e)=>{let t=2,n=2,r=2,s=0,o=0,a={num:1,den:1};if(i.readBits(1)){let l=i.readBits(8);if(l===255)a={num:i.readBits(16),den:i.readBits(16)};else{let c=Cp[l];c&&(a=c)}}return i.readBits(1)&&i.readBits(1),i.readBits(1)&&(i.readBits(3),s=i.readBits(1),i.readBits(1)&&(t=i.readBits(8),n=i.readBits(8),r=i.readBits(8))),i.readBits(1)&&(te(i),te(i)),i.readBits(1),i.readBits(1),i.readBits(1),i.readBits(1)&&(te(i),te(i),te(i),te(i)),i.readBits(1)&&(i.readBits(32),i.readBits(32),i.readBits(1)&&te(i),i.readBits(1)&&Cb(i,!0,e)),i.readBits(1)&&(i.readBits(1),i.readBits(1),i.readBits(1),o=te(i),te(i),te(i),te(i),te(i)),{pixelAspectRatio:a,colourPrimaries:t,transferCharacteristics:n,matrixCoefficients:r,fullRangeFlag:s,minSpatialSegmentationIdc:o}},Cb=(i,e,t)=>{let n=!1,r=!1,s=!1;e&&(n=i.readBits(1)===1,r=i.readBits(1)===1,(n||r)&&(s=i.readBits(1)===1,s&&(i.readBits(8),i.readBits(5),i.readBits(1),i.readBits(5)),i.readBits(4),i.readBits(4),s&&i.readBits(4),i.readBits(5),i.readBits(5),i.readBits(5)));for(let o=0;o<=t;o++){let a=i.readBits(1)===1,l=!0;a||(l=i.readBits(1)===1);let c=!1;l?te(i):c=i.readBits(1)===1;let u=1;c||(u=te(i)+1),n&&_p(i,u,s),r&&_p(i,u,s)}},_p=(i,e,t)=>{for(let n=0;n<e;n++)te(i),te(i),t&&(te(i),te(i)),i.readBits(1)},Fp=i=>{let e=[];e.push(i.configurationVersion),e.push((i.generalProfileSpace&3)<<6|(i.generalTierFlag&1)<<5|i.generalProfileIdc&31),e.push(i.generalProfileCompatibilityFlags>>>24&255),e.push(i.generalProfileCompatibilityFlags>>>16&255),e.push(i.generalProfileCompatibilityFlags>>>8&255),e.push(i.generalProfileCompatibilityFlags&255),e.push(...i.generalConstraintIndicatorFlags),e.push(i.generalLevelIdc&255),e.push(240|i.minSpatialSegmentationIdc>>8&15),e.push(i.minSpatialSegmentationIdc&255),e.push(252|i.parallelismType&3),e.push(252|i.chromaFormatIdc&3),e.push(248|i.bitDepthLumaMinus8&7),e.push(248|i.bitDepthChromaMinus8&7),e.push(i.avgFrameRate>>8&255),e.push(i.avgFrameRate&255),e.push((i.constantFrameRate&3)<<6|(i.numTemporalLayers&7)<<3|(i.temporalIdNested&1)<<2|i.lengthSizeMinusOne&3),e.push(i.arrays.length&255);for(let t of i.arrays){e.push((t.arrayCompleteness&1)<<7|0|t.nalUnitType&63),e.push(t.nalUnits.length>>8&255),e.push(t.nalUnits.length&255);for(let n of t.nalUnits){e.push(n.length>>8&255),e.push(n.length&255);for(let r=0;r<n.length;r++)e.push(n[r])}}return new Uint8Array(e)};(function(i){i[i.audAllowed=0]="audAllowed",i[i.beforeFirstVcl=1]="beforeFirstVcl",i[i.afterFirstVcl=2]="afterFirstVcl",i[i.eoBitstreamAllowed=3]="eoBitstreamAllowed",i[i.noMoreDataAllowed=4]="noMoreDataAllowed"})(wp||(wp={}));Rb={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},Bp=i=>{let e=new Ne(i);if(e.readBits(2)!==2)return null;let n=e.readBits(1),s=(e.readBits(1)<<1)+n;if(s===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let c=8;s>=2&&(c=e.readBits(1)?12:10);let u=e.readBits(3),d=0,h=0;if(u!==7)if(h=e.readBits(1),s===1||s===3){let P=e.readBits(1),A=e.readBits(1);d=!P&&!A?3:P&&!A?2:1,e.skipBits(1)}else d=1;else d=3,h=1,(s===1||s===3)&&e.skipBits(1);let f=e.readBits(16),p=e.readBits(16),m=f+1,g=p+1,y=m*g,_=Ze(Wi).level;for(let E of Wi)if(y<=E.maxPictureSize){_=E.level;break}let x=Rb[u],b=x?.colourPrimaries??2,v=x?.transferCharacteristics??2,w=x?.matrixCoefficients??2;return{profile:s,level:_,bitDepth:c,chromaSubsampling:d,videoFullRangeFlag:h,colourPrimaries:b,transferCharacteristics:v,matrixCoefficients:w}},Dp=function*(i){let e=new Ne(i),t=()=>{let n=0;for(let r=0;r<8;r++){let s=e.readAlignedByte();if(n+=(s&127)*2**(r*7),!(s&128))break;if(r===7&&s&128)return null}return n>2**32-1?null:n};for(;e.getBitsLeft()>=8;){e.skipBits(1);let n=e.readBits(4),r=e.readBits(1),s=e.readBits(1);e.skipBits(1),r&&e.skipBits(8);let o;if(s){let a=t();if(a===null)return;o=a}else o=Math.floor(e.getBitsLeft()/8);S(e.pos%8===0),yield{type:n,data:i.subarray(e.pos/8,e.pos/8+o)},e.skipBits(o*8)}},Lp=i=>{for(let{type:e,data:t}of Dp(i)){if(e!==1)continue;let n=new Ne(t),r=n.readBits(3),s=n.readBits(1),o=n.readBits(1),a=0,l=0,c=0;if(o)a=n.readBits(5);else{let D=n.readBits(1),U=0;if(D){if(n.skipBits(32),n.skipBits(32),n.readBits(1)){let q=0;for(;q<32&&!n.readBits(1);)q++;q<32&&n.skipBits(q)}U=n.readBits(1),U&&(c=n.readBits(5),n.skipBits(32),n.skipBits(5),n.skipBits(5))}let K=n.readBits(1),J=n.readBits(5);for(let ie=0;ie<=J;ie++){n.skipBits(12);let q=n.readBits(5);if(ie===0&&(a=q),q>7){let he=n.readBits(1);ie===0&&(l=he)}if(U&&n.readBits(1)){let O=c+1;n.skipBits(O),n.skipBits(O),n.skipBits(1)}K&&n.readBits(1)&&n.skipBits(4)}}let u=n.readBits(4),d=n.readBits(4),h=u+1;n.skipBits(h);let f=d+1;n.skipBits(f);let p=0;if(o?p=0:p=n.readBits(1),p&&(n.skipBits(4),n.skipBits(3)),n.skipBits(1),n.skipBits(1),n.skipBits(1),!o){n.skipBits(1),n.skipBits(1),n.skipBits(1),n.skipBits(1);let D=n.readBits(1);D&&(n.skipBits(1),n.skipBits(1));let U=n.readBits(1),K=0;U?K=2:K=n.readBits(1),K>0&&(n.readBits(1)||n.skipBits(1)),D&&n.skipBits(3)}n.skipBits(1),n.skipBits(1),n.skipBits(1);let m=n.readBits(1),g=8;r===2&&m?g=n.readBits(1)?12:10:r<=2&&(g=m?10:8);let y=0;r!==1&&(y=n.readBits(1));let _=2,x=2,b=2;n.readBits(1)&&(_=n.readBits(8),x=n.readBits(8),b=n.readBits(8));let w=0,E=1,P=1,A=0;return y?w=n.readBits(1):_===1&&x===13&&b===0?(w=1,E=0,P=0):(w=n.readBits(1),r===0?(E=1,P=1):r===1?(E=0,P=0):g===12?(E=n.readBits(1),P=E?n.readBits(1):0):(E=1,P=0),E&&P&&(A=n.readBits(2))),{profile:r,level:a,tier:l,bitDepth:g,monochrome:y,chromaSubsamplingX:E,chromaSubsamplingY:P,chromaSamplePosition:A,videoFullRangeFlag:w,colourPrimaries:_,transferCharacteristics:x,matrixCoefficients:b}}return null},Op=i=>i.colourPrimaries!==2||i.transferCharacteristics!==2||i.matrixCoefficients!==2,Ja=i=>{if(i.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=tt(i),t=e.getUint8(9),n=e.getUint16(10,!0),r=e.getUint32(12,!0),s=e.getInt16(16,!0),o=e.getUint8(18),a=null;return o&&(a=i.subarray(19)),{outputChannelCount:t,preSkip:n,inputSampleRate:r,outputGain:s,channelMappingFamily:o,channelMappingTable:a}},Pb=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],Np=i=>{let e=i[0]>>3,t=i[0]&3,n;return t===0?n=1:t===1||t===2?n=2:n=i[1]&63,{durationInSamples:Pb[e]*n}},Up=(i,e,t)=>{switch(i){case"avc":{for(let n of wb(t,e)){let r=t[n.offset],s=Tp(r);if(s>=ei.NON_IDR_SLICE&&s<=ei.SLICE_DPC)return"delta";if(s===ei.IDR)return"key";if(s===ei.SEI&&!gf()){let o=t.subarray(n.offset,n.offset+n.length),a=Ya(o),l=1;do{let c=0;for(;;){let h=a[l++];if(h===void 0||(c+=h,h<255))break}let u=0;for(;;){let h=a[l++];if(h===void 0||(u+=h,h<255))break}if(c===6){let h=new Ne(a);h.pos=8*l;let f=-1;try{f=te(h)}catch{}let p=h.readBits(1);if(f===0&&p===1)return"key"}l+=u}while(l<a.length-1)}}return"delta"}case"hevc":{for(let n of vb(t,e)){let r=Pp(t[n.offset]);if(r<Tt.BLA_W_LP)return"delta";if(r<=Tt.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(t[0]&1)===0?"key":"delta";case"vp9":{let n=new Ne(t);if(n.readBits(2)!==2)return null;let r=n.readBits(1);return(n.readBits(1)<<1)+r===3&&n.skipBits(1),n.readBits(1)?null:n.readBits(1)===0?"key":"delta"}case"av1":{let n=!1;for(let{type:r,data:s}of Dp(t))if(r===1){let o=new Ne(s);o.skipBits(4),n=!!o.readBits(1)}else if(r===3||r===6||r===7){if(n)return"key";let o=new Ne(s);if(o.readBits(1))return null;let l=o.readBits(2),c=o.readBits(1);return l===0&&c===1?"key":"delta"}return null}case"prores":return"key";default:nt(i),S(!1)}},kp=(i,e)=>i==="truehd"?(e.byteLength>=8?tt(e).getUint32(4):null)===4168249274?"key":"delta":"key";(function(i){i[i.STREAMINFO=0]="STREAMINFO",i[i.VORBIS_COMMENT=4]="VORBIS_COMMENT",i[i.PICTURE=6]="PICTURE"})(vp||(vp={}));zp=i=>{if(i.length<7||i[0]!==11||i[1]!==119)return null;let e=new Ne(i);e.skipBits(16),e.skipBits(16);let t=e.readBits(2);if(t===3)return null;let n=e.readBits(6),r=e.readBits(5);if(r>8)return null;let s=e.readBits(3),o=e.readBits(3);(o&1)!==0&&o!==1&&e.skipBits(2),(o&4)!==0&&e.skipBits(2),o===2&&e.skipBits(2);let a=e.readBits(1),l=Math.floor(n/2);return{fscod:t,bsid:r,bsmod:s,acmod:o,lfeon:a,bitRateCode:l}},cC=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,288*2,384,418,288*2,448,486,336*2,448,488,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2],uC=new Uint8Array([5,4,65,67,45,51]),hC=new Uint8Array([5,4,69,65,67,51]),Vp=[1,2,3,6],Hp=i=>{if(i.length<6||i[0]!==11||i[1]!==119)return null;let e=new Ne(i);e.skipBits(16);let t=e.readBits(2);if(e.skipBits(3),t!==0&&t!==2)return null;let n=e.readBits(11),r=e.readBits(2),s=0,o;r===3?(s=e.readBits(2),o=3):o=e.readBits(2);let a=e.readBits(3),l=e.readBits(1),c=e.readBits(5);if(c<11||c>16)return null;let u=Vp[o],d;r<3?d=Of[r]/1e3:d=Nf[s]/1e3;let h=Math.round((n+1)*d/(u*16)),f=0,p=0,m=0,g=2*(n+1);for(;g+2<=i.length&&(e.seekToByte(g),!(e.readBits(16)!==2935||e.readBits(2)!==1));){e.skipBits(3);let _=e.readBits(11);e.skipBits(4);let x=e.readBits(3);if(e.skipBits(11),e.readBits(1)&&e.skipBits(8),x===0&&(e.skipBits(5),e.readBits(1)&&e.skipBits(8)),e.readBits(1)){let b=e.readBits(16);for(let v=0;v<8;v++)b&1<<10-v&&(m|=1<<v);b&2&&(m|=256)}p++,g+=2*(_+1)}return{dataRate:h,substreams:[{fscod:r,fscod2:s,bsid:c,bsmod:f,acmod:a,lfeon:l,numDepSub:p,chanLoc:m}]}},Wp=i=>{let e=[],t=0;for(;t<i.length;){if(t+6>i.length||i[t]!==11||i[t+1]!==119)return null;let n=i[t+2]>>6,r=(i[t+2]&7)<<8|i[t+3],o=i[t+4]>>6===3?3:i[t+4]>>4&3,a=i[t+5]>>3,l=2*(r+1);if(a<=10||t+l>i.length)return null;if(n===1){let c=Ze(e);if(!c)return null;c.size+=l}else e.push({offset:t,size:l,blockCount:Vp[o]});t+=l}return e},Ib=1683496997,Fb=18,Bb=10,Sp=32,Db=20,Lb=8,Ob=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Nb=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Ub=[16,16,20,20,0,24,24,0],Ap=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],kb=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],zb=8,Vb=[32e3,44100,48e3,0],Hb=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Wb=[512,1024,2048,4096],Gp=i=>{let e=Gb(i),t=tt(i),n=e?Math.ceil(e.frameSize/4)*4:0,r=null;for(;n+4<=i.length&&t.getUint32(n)===Ib;){let o=qb(i.subarray(n));if(!o)break;r??=o,n+=o.frameSize}if(e)return{frameSize:r?n:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:r!==null};if(!r?.asset)return null;let{asset:s}=r;return{frameSize:n,sampleRate:s.sampleRate,numberOfChannels:s.numberOfChannels,sampleCount:s.sampleCount,channelLayout:s.channelLayout,pcmResolution:s.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Gb=i=>{if(i.length<Fb||i[0]!==127||i[1]!==254||i[2]!==128||i[3]!==1)return null;let e=new Ne(i);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==Sp-1)return null;let t=e.readBits(1),n=e.readBits(7)+1;if(n%Lb!==0)return null;let r=e.readBits(14)+1;if(r<96)return null;let s=e.readBits(6);if(s>=Ap.length)return null;let o=Ob[e.readBits(4)];if(o===0)return null;let a=Nb[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let l=e.readBits(3),c=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),t&&e.skipBits(16),e.skipBits(7);let d=Ub[e.readBits(3)];if(d===0)return null;let h=u!==0;return{frameSize:r,sampleRate:o,numberOfChannels:Ap[s]+(h?1:0),sampleCount:n*Sp,channelLayout:kb[s]|(h?zb:0),amode:s,lfePresent:h,bitRate:a,pcmResolution:d,extAudioId:c?l:null}},qb=i=>{if(i.length<Bb||i[0]!==100||i[1]!==88||i[2]!==32||i[3]!==37)return null;let e=new Ne(i);e.skipBits(32),e.skipBits(8);let t=e.readBits(2),n=e.readBits(1),r=8+4*n,s=16+4*n;e.skipBits(r);let o=e.readBits(s)+1,a={frameSize:o,asset:null};if(!e.readBits(1))return a;let l=Vb[e.readBits(2)],c=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,d=e.readBits(3)+1,h=[];for(let y=0;y<u;y++)h.push(e.readBits(t+1));for(let y of h)e.skipBits(8*ff(y));if(e.readBits(1)){e.skipBits(2);let y=e.readBits(2)+1<<2,_=e.readBits(2)+1;e.skipBits(_*y)}for(let y=0;y<d;y++)e.skipBits(s);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let f=e.readBits(5)+1,p=Hb[e.readBits(4)],m=e.readBits(8)+1,g=0;if(e.readBits(1)&&(m>2&&e.skipBits(1),m>6&&e.skipBits(1),e.readBits(1))){let y=e.readBits(2)+1<<2;g=e.readBits(y)}return l===0||e.getBitsLeft()<0?a:{frameSize:o,asset:{sampleRate:p,numberOfChannels:m,sampleCount:Math.round(c*p/l),channelLayout:g,pcmResolution:f}}},Xb={0:2,2:4,6:3},qp=i=>{let e=new Uint8Array(Db),t=tt(e);t.setUint32(0,i.sampleRate),t.setUint32(4,i.bitRate),t.setUint32(8,i.bitRate),e[12]=i.pcmResolution;let n=0;if(i.core&&!i.hasExtensions){let{extAudioId:s}=i.core;n=s===null?1:Xb[s]??0}let r=new Ne(e);return r.seekToByte(13),r.writeBits(2,Math.max(Wb.indexOf(i.sampleCount),0)),r.writeBits(5,n),r.writeBits(1,i.core?.lfePresent?1:0),r.writeBits(6,i.core?.amode??0),r.writeBits(14,i.core?i.core.frameSize-1:0),r.writeBits(1,0),r.writeBits(3,0),r.writeBits(16,i.channelLayout),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(5,0),e}});var kr,$b,Xp,Qa,el=ye(()=>{kr=/<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g,$b=/(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/,Xp=i=>{let e=$b.exec(i);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])},Qa=i=>{let e=Math.round(1e3*i),t=Math.floor(e/(3600*1e3)),n=Math.floor(e%(3600*1e3)/(60*1e3)),r=Math.floor(e%(60*1e3)/1e3),s=e%1e3;return t.toString().padStart(2,"0")+":"+n.toString().padStart(2,"0")+":"+r.toString().padStart(2,"0")+"."+s.toString().padStart(3,"0")}});var tl,$p=ye(()=>{et();Hs();tl=class{constructor(e){this.sourceSampleRate=null,this.sourceNumberOfChannels=null,this.startTime=null,this.bufferStartFrame=0,this.maxWrittenFrame=null,this.targetSampleRate=e.targetSampleRate,this.targetNumberOfChannels=e.targetNumberOfChannels,this.onSample=e.onSample,this.bufferSizeInFrames=Math.floor(this.targetSampleRate*5),this.bufferSizeInSamples=this.bufferSizeInFrames*this.targetNumberOfChannels}doChannelMixerSetup(){S(this.sourceNumberOfChannels!==null);let e=this.sourceNumberOfChannels,t=this.targetNumberOfChannels;e===1&&t===2?this.channelMixer=(n,r)=>n[r*e]:e===1&&t===4?this.channelMixer=(n,r,s)=>n[r*e]*+(s<2):e===1&&t===6?this.channelMixer=(n,r,s)=>n[r*e]*+(s===2):e===2&&t===1?this.channelMixer=(n,r)=>{let s=r*e;return .5*(n[s]+n[s+1])}:e===2&&t===4?this.channelMixer=(n,r,s)=>s<2?n[r*e+s]:0:e===2&&t===6?this.channelMixer=(n,r,s)=>s<2?n[r*e+s]:0:e===4&&t===1?this.channelMixer=(n,r)=>{let s=r*e;return .25*(n[s]+n[s+1]+n[s+2]+n[s+3])}:e===4&&t===2?this.channelMixer=(n,r,s)=>{let o=r*e;return .5*(n[o+s]+n[o+s+2])}:e===4&&t===6?this.channelMixer=(n,r,s)=>{let o=r*e;return s<2?n[o+s]:s===2||s===3?0:n[o+s-2]}:e===6&&t===1?this.channelMixer=(n,r)=>{let s=r*e;return Math.SQRT1_2*(n[s]+n[s+1])+n[s+2]+.5*(n[s+4]+n[s+5])}:e===6&&t===2?this.channelMixer=(n,r,s)=>{let o=r*e;return n[o+s]+Math.SQRT1_2*(n[o+2]+n[o+s+4])}:e===6&&t===4?this.channelMixer=(n,r,s)=>{let o=r*e;return s<2?n[o+s]+Math.SQRT1_2*n[o+2]:n[o+s+2]}:this.channelMixer=(n,r,s)=>s<e?n[r*e+s]:0}ensureTempBufferSize(e){let t=this.tempSourceBuffer.length;for(;t<e;)t*=2;if(t!==this.tempSourceBuffer.length){let n=new Float32Array(t);n.set(this.tempSourceBuffer),this.tempSourceBuffer=n}}async add(e){if(this.sourceSampleRate===null){this.sourceSampleRate=e.sampleRate,this.sourceNumberOfChannels=e.numberOfChannels,this.startTime=e.timestamp;let c=Math.ceil(this.targetSampleRate/this.sourceSampleRate);this.bufferCapacityInFrames=this.bufferSizeInFrames+c,this.outputBuffer=new Float32Array(this.bufferCapacityInFrames*this.targetNumberOfChannels),this.tempSourceBuffer=new Float32Array(this.sourceSampleRate*this.sourceNumberOfChannels),this.doChannelMixerSetup()}S(this.startTime!==null);let t=e.numberOfFrames*e.numberOfChannels;this.ensureTempBufferSize(t);let n=e.allocationSize({planeIndex:0,format:"f32"}),r=new Float32Array(this.tempSourceBuffer.buffer,0,n/4);e.copyTo(r,{planeIndex:0,format:"f32"});let s=Math.round((e.timestamp-this.startTime)*this.sourceSampleRate),o=s+e.numberOfFrames,a=Math.floor((s-1)*this.targetSampleRate/this.sourceSampleRate)+1,l=Math.ceil(o*this.targetSampleRate/this.sourceSampleRate);for(let c=a;c<l;c++){if(c<this.bufferStartFrame)continue;for(;c>=this.bufferStartFrame+this.bufferCapacityInFrames;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames;let u=c-this.bufferStartFrame;S(u<this.bufferCapacityInFrames);let d=c*this.sourceSampleRate/this.targetSampleRate-s,h=Math.floor(d),f=Math.ceil(d),p=d-h;for(let m=0;m<this.targetNumberOfChannels;m++){let g=0,y=0;h>=0&&h<e.numberOfFrames&&(g=this.channelMixer(r,h,m)),f>=0&&f<e.numberOfFrames&&(y=this.channelMixer(r,f,m));let _=g+p*(y-g),x=u*this.targetNumberOfChannels+m;this.outputBuffer[x]+=_}this.maxWrittenFrame===null?this.maxWrittenFrame=u:this.maxWrittenFrame=Math.max(this.maxWrittenFrame,u)}}async finalizeCurrentBuffer(){if(this.maxWrittenFrame===null)return;S(this.startTime!==null);let e=Math.min(this.maxWrittenFrame+1,this.bufferSizeInFrames)*this.targetNumberOfChannels,t=new Float32Array(e);t.set(this.outputBuffer.subarray(0,e));let n=new Vt({format:"f32",sampleRate:this.targetSampleRate,numberOfChannels:this.targetNumberOfChannels,timestamp:this.startTime+this.bufferStartFrame/this.targetSampleRate,data:t,_doNotCopy:!0});await this.onSample(n),this.outputBuffer.copyWithin(0,this.bufferSizeInSamples),this.outputBuffer.fill(0,this.outputBuffer.length-this.bufferSizeInSamples),this.maxWrittenFrame=this.maxWrittenFrame>=this.bufferSizeInFrames?this.maxWrittenFrame-this.bufferSizeInFrames:null}async finalize(){for(;this.maxWrittenFrame!==null;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames}}});var Yb,jb,zr,Vr,Yp,Gu,jp,Zb,qu,Kb,Ys,Hr,Hu,Xu,Wu,Jb,Qb,Zp,Kp,js,Zs,$u=ye(()=>{Rr();Qn();et();xp();qa();Ba();Hs();Ga();$p();Xs();Zn();Tu();Pr();Yb=function(i,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var n,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");n=e[Symbol.asyncDispose]}if(n===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");n=e[Symbol.dispose],t&&(r=n)}if(typeof n!="function")throw new TypeError("Object not disposable.");r&&(n=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),i.stack.push({value:e,dispose:n,async:t})}else t&&i.stack.push({async:!0});return e},jb=(function(i){return function(e){function t(o){e.error=e.hasError?new i(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var n,r=0;function s(){for(;n=e.stack.pop();)try{if(!n.async&&r===1)return r=0,e.stack.push(n),Promise.resolve().then(s);if(n.dispose){var o=n.dispose.call(n.value);if(n.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(i,e,t){var n=new Error(t);return n.name="SuppressedError",n.error=i,n.suppressed=e,n}),zr=class{constructor(){this._connectedTrack=null,this._closingPromise=null,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if(this._connectedTrack.output.state==="canceled")throw new Error("Output has been canceled.");if(this._connectedTrack.output.state==="finalizing"||this._connectedTrack.output.state==="finalized")throw new Error("Output has been finalized.");if(this._connectedTrack.output.state==="pending")throw new Error("Output has not started.");if(this._closingPromise)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(e){}close(){if(this._closingPromise)return;let e=this._connectedTrack;if(!e)throw new Error("Cannot call close without connecting the source to an output track.");if(e.output.state==="pending")throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),!(e.output.state==="finalizing"||e.output.state==="finalized")&&await e.output._muxer.onTrackClose(e)})(),this._closingPromise.catch(()=>{})}async _flushOrWaitForOngoingClose(e){return this._closingPromise??=this._flushAndClose(e)}},Vr=class extends zr{constructor(e){if(super(),!Rt.includes(e))throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${Rt.join(", ")}.`);this._codec=e}},Yp=(i,e)=>{if(i.metadata.hasOnlyKeyPackets&&e.type!=="key")throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")},Gu=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.encoderConfig=null,this.encodersReclaimed=!1,this.muxer=null,this.lastMultipleOfKeyFrameInterval=null,this.emittedEncoderPackets=0,this.chunkTimestampsAreShiftedByDuration=!1,this.codedWidth=null,this.codedHeight=null,this.outputWidth=null,this.outputHeight=null,this.addMutex=new Yn,this.frameRateLastSample=null,this.frameRateLastTimestamp=null,this.frameRateLastEndTimestamp=null,this.preciseTimings=[],this.customEncoder=null,this.customEncoderCallSerializer=new Rs,this.customEncoderQueueSize=0,this.defaultEncodeOptions={},this.alphaEncoder=null,this.splitter=null,this.splitterCreationFailed=!1,this.alphaFrameQueue=[],this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t,n){let r=e,s=null;try{if(this.checkForEncoderError(),s=await this.addMutex.acquire(),this.closed)return;let o=this.encodingConfig,a=o.sizeChangeBehavior??"deny",l=!1;if(this.codedWidth!==null&&this.codedHeight!==null){if((e.codedWidth!==this.codedWidth||e.codedHeight!==this.codedHeight)&&(l=!0,a==="deny"))throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`)}else this.codedWidth=e.codedWidth,this.codedHeight=e.codedHeight;if(o.transform?.width!==void 0||o.transform?.height!==void 0||o.transform?.rotate!==void 0||o.transform?.flip!==void 0||o.transform?.crop!==void 0||o.transform?.alpha==="discard"||o.transform?.force===!0||l&&a!=="passThrough"){let h=o.transform?.width,f=o.transform?.height,p=o.transform?.fit??"fill";a!=="deny"&&a!=="passThrough"&&(p=a),l&&a!=="passThrough"&&(S(this.outputWidth),S(this.outputHeight),h=this.outputWidth,f=this.outputHeight);let m=await e.transform({width:h,height:f,roundDimensionsTo:2,crop:o.transform?.crop,rotate:o.transform?.rotate,flip:o.transform?.flip,fit:p,alpha:o.transform?.alpha});(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=m.displayWidth,this.outputHeight=m.displayHeight),t&&e.close(),e=m,t=!0}else(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=e.codedWidth,this.outputHeight=e.codedHeight);let d=o.transform?.frameRate;if(d!==void 0){let h=e.timestamp+e.duration,f=bu(e.timestamp,d);if(this.frameRateLastSample!==null)if(f<=this.frameRateLastTimestamp){this.frameRateLastSample.close(),this.frameRateLastSample=e.clone(),this.frameRateLastEndTimestamp=h;return}else await this.padFrameRate(f,n);if(e===r){let p=e.clone();t&&e.close(),e=p,t=!0}e.setTimestamp(f),e.setDuration(1/d),this.frameRateLastSample?.close(),this.frameRateLastSample=e.clone(),this.frameRateLastTimestamp=f,this.frameRateLastEndTimestamp=h}await this.processAndEncode(e,n)}finally{s?.(),t&&e.close()}}async processAndEncode(e,t){let n=this.encodingConfig,r;if(n.transform?.process){let s=n.transform.process(e);if(zt(s)&&(s=await s),s===null)return;Array.isArray(s)||(s=[s]);let o=[];try{for(let a of s)a instanceof Jn?o.push(a):typeof VideoFrame<"u"&&a instanceof VideoFrame?o.push(new Jn(a)):o.push(new Jn(a,{timestamp:e.timestamp,duration:e.duration}))}catch(a){for(let l of o)l!==e&&l.close();for(let l of s)(l instanceof Jn&&l!==e||typeof VideoFrame<"u"&&l instanceof VideoFrame)&&l.close();throw a}r=o}else r=[e];try{for(let s of r){if(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(s),this.encoderInitialized||await this.ensureEncoderPromise),S(this.encoderInitialized),this.closed)break;this.encodersReclaimed&&this.recreateWebCodecsEncoders();let o=this.encodingConfig.keyFrameInterval??2,a=Math.floor(s.timestamp/o),l={...this.defaultEncodeOptions,...s.encodeOptions,...t},c={...l,keyFrame:l.keyFrame!==void 0?l.keyFrame:o===0||a!==this.lastMultipleOfKeyFrameInterval};if(this.lastMultipleOfKeyFrameInterval=a,this.encodingConfig.onEncodedSample?.(s),this.customEncoder){this.customEncoderQueueSize++;let u=s.clone(),d=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(u,c)).catch(h=>this.setError(h)).finally(()=>{this.customEncoderQueueSize--,u.close()});this.customEncoderQueueSize>=4&&await d}else{S(this.encoder);let u=s.toVideoFrame(),d=yu(this.preciseTimings,u.timestamp,f=>f.microsecondTimestamp),h=d!==-1?this.preciseTimings[d]:null;if(h&&h.microsecondTimestamp===u.timestamp?(h.timestamp!==s.timestamp&&(h.timestampIsValid=!1),h.duration!==s.duration&&(h.durationIsValid=!1)):(this.preciseTimings.splice(d+1,0,{microsecondTimestamp:u.timestamp,timestamp:s.timestamp,duration:s.duration,timestampIsValid:!0,durationIsValid:!0}),this.preciseTimings.length>128&&this.preciseTimings.shift()),this.alphaEncoder)if(!!u.format&&!u.format.includes("A")||this.splitterCreationFailed){this.alphaFrameQueue.push(null);try{this.encoder.encode(u,c)}finally{u.close()}}else{this.splitter||(this.splitter=new qu);let{colorFrame:p,alphaFrame:m}=await this.splitter.split(u);this.alphaFrameQueue.push(m);try{this.encoder.encode(p,c)}finally{p.close()}}else try{this.encoder.encode(u,c)}finally{u.close()}this.encoder.encodeQueueSize>=4&&await new Promise(f=>this.encoder.addEventListener("dequeue",f,{once:!0}))}await this.lastMuxerPromise}}finally{for(let s of r)s!==e&&s.close()}}async padFrameRate(e,t){let n=this.encodingConfig.transform.frameRate;S(this.frameRateLastSample);let r=Math.round((e-this.frameRateLastTimestamp)*n);for(let s=1;s<r;s++){let o={stack:[],error:void 0,hasError:!1};try{let a=Yb(o,this.frameRateLastSample.clone(),!1);a.setTimestamp(this.frameRateLastTimestamp+s/n),a.setDuration(1/n),await this.processAndEncode(a,t)}catch(a){o.error=a,o.hasError=!0}finally{jb(o)}}}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let t=Ws(this.encodingConfig.quality,this.encodingConfig.bitrate);S(t!==void 0);let n=Bu({...this.encodingConfig,quality:t,width:e.codedWidth,height:e.codedHeight,squarePixelWidth:e.squarePixelWidth,squarePixelHeight:e.squarePixelHeight,framerate:this.source._connectedTrack?.metadata.frameRate}),r=null,s;for(let a of n){let l=a.config;if(this.encodingConfig.onEncoderConfig?.(l),s=Br.find(u=>u.supports(this.encodingConfig.codec,l)),s){r=a;break}if(typeof VideoEncoder>"u")continue;if(l.alpha="discard",this.encodingConfig.alpha==="keep"&&(l.latencyMode="quality"),(l.width%2===1||l.height%2===1)&&(this.encodingConfig.codec==="avc"||this.encodingConfig.codec==="hevc"))throw new Error(`The dimensions ${l.width}x${l.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);try{if((await VideoEncoder.isConfigSupported(l)).supported){r=a;break}}catch{}}if(!r){if(typeof VideoEncoder>"u")throw new Error(Pa("VideoEncoder"));let a=n[0].config,l=n.map(({config:c,quantizer:u})=>u!==null?`quantizer ${u}`:`${c.bitrate} bps`);throw new Error(`This specific encoder configuration (${a.codec}, ${l.join(" / ")}, ${a.width}x${a.height}, hardware acceleration: ${a.hardwareAcceleration??"no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`)}let o=r.config;r.quantizer!==null?this.defaultEncodeOptions=Lu(this.encodingConfig.codec,r.quantizer):this.source._nominalBitrate=o.bitrate??null,s?(this.customEncoder=new s,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=o,this.customEncoder.onPacket=(a,l)=>{if(!(a instanceof Ct))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(l!==void 0&&(!l||typeof l!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");Yp(this.source._connectedTrack,a),this.encodingConfig.onEncodedPacket?.(a,l),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,a,l).catch(c=>{this.setError(c)})},this.customEncoder.onError=a=>{this.setError(a)},await this.customEncoder.init()):(this.encoderConfig=o,this.encodingConfig.codec==="avc"&&bi()&&(this.chunkTimestampsAreShiftedByDuration=await Zb()),this.createWebCodecsEncoders()),S(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}createWebCodecsEncoders(){let e=this.encoderConfig;S(e);let t=[],n=[],r=0,s=0,o=(l,c)=>{if(xf(l)){this.encodersReclaimed=!0;return}l.stack=c,this.setError(l)},a=new Error("Encoding error").stack;if(this.encoder=new VideoEncoder({output:(l,c)=>{try{if(!this.alphaEncoder){this.addPacket(l,null,c);return}let u=this.alphaFrameQueue.shift();S(u!==void 0),u?(this.alphaEncoder.encode(u,{...this.defaultEncodeOptions,keyFrame:l.type==="key"}),s++,u.close(),t.push({chunk:l,meta:c})):s===0?this.addPacket(l,null,c):(n.push(r+s),t.push({chunk:l,meta:c}))}catch(u){this.setError(u)}},error:l=>o(l,a)}),this.encoder.configure(e),this.encodingConfig.alpha==="keep"){let l=new Error("Encoding error").stack;this.alphaEncoder=new VideoEncoder({output:(c,u)=>{try{s--;let d=t.shift();for(S(d!==void 0),this.addPacket(d.chunk,c,d.meta),r++;n.length>0&&n[0]===r;){n.shift();let h=t.shift();S(h!==void 0),this.addPacket(h.chunk,null,h.meta)}}catch(d){this.setError(d)}},error:c=>o(c,l)}),this.alphaEncoder.configure(e)}}addPacket(e,t,n){let r={};if(t){let d=new Uint8Array(t.byteLength);t.copyTo(d),r.alpha=d}let s=Ct.fromEncodedChunk(e,r),o=this.encoderConfig;if(S(o),n?.decoderConfig&&(n.decoderConfig.codec=Jp({width:o.width,height:o.height,codec:this.encodingConfig.codec,codecDescription:n.decoderConfig.description?Le(n.decoderConfig.description):null,colorSpace:n.decoderConfig.colorSpace??null,avcType:o.codec.includes("avc1.")?1:o.codec.includes("avc3.")?3:null,avcCodecInfo:this.encodingConfig.codec==="avc"&&!n.decoderConfig.description?ja(s.data):null,hevcType:o.codec.includes("hev1.")?"hev1":o.codec.includes("hvc1.")?"hvc1":null,hevcCodecInfo:this.encodingConfig.codec==="hevc"&&!n.decoderConfig.description?Ka(s.data):null,vp9CodecInfo:this.encodingConfig.codec==="vp9"?Bp(s.data):null,av1CodecInfo:this.encodingConfig.codec==="av1"?Lp(s.data):null,proresFormat:null}),this.encodingConfig.codec==="avc"&&n.decoderConfig.description&&bi())){let d=zu(Le(n.decoderConfig.description)),h=d?.sequenceParameterSets[0];if(h&&h[0]===h[1]){S(d),h=h.subarray(1);let f=d.pictureParameterSets[0];f&&(f=f.subarray(1));let p=Za({...d,sequenceParameterSets:[h],pictureParameterSets:f?[f]:[]});n.decoderConfig.description=p}}let a=e.timestamp;this.chunkTimestampsAreShiftedByDuration&&(a-=e.duration??0,s=s.clone({timestamp:a/1e6}));let l=yu(this.preciseTimings,a,d=>d.microsecondTimestamp),c=l!==-1?this.preciseTimings[l]:null,u=null;this.emittedEncoderPackets===0&&s.type==="delta"&&n?.decoderConfig&&(u=Up(this.encodingConfig.codec,n.decoderConfig,s.data)),(c&&c.microsecondTimestamp===a||u!==null)&&(s=s.clone({timestamp:c?.timestampIsValid?c.timestamp:void 0,duration:c?.durationIsValid?c.duration:void 0,type:u??void 0})),Yp(this.source._connectedTrack,s),this.encodingConfig.onEncodedPacket?.(s,n),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,s,n).catch(d=>{this.setError(d)}),this.emittedEncoderPackets++}recreateWebCodecsEncoders(){S(this.encoder),this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(e=>e?.close()),this.alphaFrameQueue.length=0,this.encodersReclaimed=!1,this.lastMultipleOfKeyFrameInterval=null,this.createWebCodecsEncoders()}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{if(this.frameRateLastSample){let n=this.encodingConfig.transform.frameRate,r=bu(this.frameRateLastEndTimestamp,n);await this.padFrameRate(r)}}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&!this.encodersReclaimed&&(await this.encoder.flush(),await this.alphaEncoder?.flush(),await Mf(25)))}finally{this.closed=!0,this.frameRateLastSample?.close(),this.frameRateLastSample=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&(this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(t=>t?.close()),this.alphaFrameQueue.length=0,this.splitter?.close())}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},jp=null,Zb=()=>jp??=(async()=>{let i=null,e=new VideoEncoder({output:t=>{i??=t.timestamp},error:()=>{}});try{e.configure({codec:"avc1.64001f",width:1280,height:720});let t=new VideoFrame(new Uint8Array(1280*720*1.5),{format:"I420",codedWidth:1280,codedHeight:720,timestamp:0,duration:500});e.encode(t,{keyFrame:!0}),t.close(),await e.flush()}catch{return jp=null,!1}finally{e.state!=="closed"&&e.close()}return i===500})(),qu=class{constructor(){this.worker=null,this.pendingRequests=new Map,this.nextRequestId=0}split(e){this.worker||(this.worker=Af("color-alpha-splitter",Kb),this.worker.addEventListener("message",r=>{let s=r.data,o=this.pendingRequests.get(s.id);o&&(this.pendingRequests.delete(s.id),"error"in s?o.reject(new Error(s.error)):o.resolve({colorFrame:s.colorFrame,alphaFrame:s.alphaFrame}))}),this.worker.addEventListener("error",r=>{let s=new Error(r.message||"Color/alpha splitter worker error.");for(let o of this.pendingRequests.values())o.reject(s);this.pendingRequests.clear()}));let t=this.nextRequestId++,n=xi();return this.pendingRequests.set(t,n),this.worker.postMessage({id:t,sourceFrame:e},{transfer:[e]}),n.promise}close(){this.worker?.terminate(),this.worker=null;let e=new Error("Color/alpha splitter closed.");for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}},Kb=()=>{let i=null,e=Promise.resolve();self.addEventListener("message",s=>{let{id:o,sourceFrame:a}=s.data;e=e.then(async()=>{try{let{colorFrame:l,alphaFrame:c}=await t(a);self.postMessage({id:o,colorFrame:l,alphaFrame:c},{transfer:[l,c]})}catch(l){self.postMessage({id:o,error:l.message})}finally{a.close()}})});let t=async s=>{let o=s.format;if(!o)throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");let a=s.allocationSize();if((!i||i.byteLength!==a)&&(i=new Uint8Array(a)),await s.copyTo(i),o==="RGBA"||o==="BGRA")return n(i,o,s);if(o==="I420A"||o==="I420AP10"||o==="I420AP12"||o==="I422A"||o==="I422AP10"||o==="I422AP12"||o==="I444A"||o==="I444AP10"||o==="I444AP12")return r(i,o,s);throw new Error(`CPU color/alpha splitting does not support format '${o}'.`)},n=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=l*c,d=Math.ceil(l/2),h=Math.ceil(c/2),f=u+d*h*2,p=new Uint8Array(f);for(let _=0,x=3;_<u;_++,x+=4)p[_]=s[x];p.fill(128,u);let m=new VideoFrame(s,{format:o==="RGBA"?"RGBX":"BGRX",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0}),g={format:"I420",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[p.buffer]},y=new VideoFrame(p,g);return{colorFrame:m,alphaFrame:y}},r=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=o.includes("P10"),d=o.includes("P12"),h=u||d?2:1,f,p;o.startsWith("I420")?(f=Math.ceil(l/2),p=Math.ceil(c/2)):o.startsWith("I422")?(f=Math.ceil(l/2),p=c):(f=l,p=c);let m=l*c,g=f*p,y=m*h,_=g*h,x=m*h,b=y+_*2,v=o.replace("A",""),w=Math.ceil(l/2),E=Math.ceil(c/2),P=w*E,A=P*h,D=x+2*A,U=new Uint8Array(D),K=b;U.set(s.subarray(K,K+x),0);let J=x,ie=u?512:d?2048:128;h===1?U.fill(ie,J):new Uint16Array(U.buffer,J,2*P).fill(ie);let q=u?"I420P10":d?"I420P12":"I420",he=new VideoFrame(s.subarray(0,b),{format:v,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:a.colorSpace}),O={format:q,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[U.buffer]},re=new VideoFrame(U,O);return{colorFrame:he,alphaFrame:re}}},Ys=class extends Vr{constructor(e,t){if(!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas))throw new TypeError("canvas must be an HTMLCanvasElement or OffscreenCanvas.");cp(t),super(t.codec),this._encoder=new Gu(this,t),this._canvas=e}add(e,t=0,n){if(!Number.isFinite(e))throw new TypeError("timestamp must be a finite number.");if(!Number.isFinite(t)||t<0)throw new TypeError("duration must be a non-negative number.");this._ensureValidAdd();let r=new Jn(this._canvas,{timestamp:e,duration:t});return this._encoder.add(r,!0,n)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},Hr=class extends zr{constructor(e){if(super(),!hn.includes(e))throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${hn.join(", ")}.`);this._codec=e}},Hu=2048,Xu=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.muxer=null,this.lastNumberOfChannels=null,this.lastSampleRate=null,this.addMutex=new Yn,this.isPcmEncoder=!1,this.outputSampleSize=null,this.writeOutputValue=null,this.pcmMeta=null,this.pcmStartTimestamp=0,this.pcmEmittedFrames=0,this.pcmReadBuffer=new ArrayBuffer(0),this.pcmScratchView=null,this.pcmScratchFrames=0,this.customEncoder=null,this.customEncoderCallSerializer=new Rs,this.customEncoderQueueSize=0,this.lastEndSampleIndex=null,this.resampler=null,this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t){let n=null;try{if(this.checkForEncoderError(),n=await this.addMutex.acquire(),this.closed)return;if(this.lastNumberOfChannels!==null&&this.lastSampleRate!==null){if(e.numberOfChannels!==this.lastNumberOfChannels||e.sampleRate!==this.lastSampleRate)throw new Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${e.numberOfChannels} channels at ${e.sampleRate} Hz.`)}else this.lastNumberOfChannels=e.numberOfChannels,this.lastSampleRate=e.sampleRate;let r=this.encodingConfig;r.transform?.numberOfChannels!==void 0||r.transform?.sampleRate!==void 0?(this.resampler||(this.resampler=new tl({targetNumberOfChannels:r.transform.numberOfChannels??e.numberOfChannels,targetSampleRate:r.transform.sampleRate??e.sampleRate,onSample:async o=>{await this.processAndEncode(o,!0)}})),await this.resampler.add(e)):await this.processAndEncode(e,t)}finally{n?.(),t&&e.close()}}async processAndEncode(e,t){let n=this.encodingConfig;if(n.transform?.sampleFormat!==void 0&&sp(e.format)!==n.transform.sampleFormat){let r=op(e,n.transform.sampleFormat);t&&e.close(),e=r,t=!0}if(n.transform?.process)try{let r=n.transform.process(e);if(zt(r)&&(r=await r),r===null)return;Array.isArray(r)||(r=[r]);try{for(let s of r)if(!(s instanceof Vt))throw new TypeError("The audio process function must return an AudioSample, null, or an array of AudioSamples.");for(let s of r)await this.encodeSample(s,s!==e)}finally{for(let s of r)s instanceof Vt&&s!==e&&s.close()}}finally{t&&e.close()}else await this.encodeSample(e,t)}async encodeSample(e,t){try{if(e.numberOfFrames===0||(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(e),this.encoderInitialized||await this.ensureEncoderPromise),S(this.encoderInitialized),this.closed))return;{let n=Math.round(e.timestamp*e.sampleRate),r=Math.round((e.timestamp+e.duration)*e.sampleRate);if(this.lastEndSampleIndex===null)this.lastEndSampleIndex=r;else{let s=n-this.lastEndSampleIndex;if(s>=64){let o=un(e.format)*e.numberOfChannels,a=new Uint8Array(o*Math.min(s,e.sampleRate));(e.format==="u8"||e.format==="u8-planar")&&a.fill(2**7);let l=s;for(;l>0;){let c=Math.min(l,e.sampleRate),u=new Vt({data:a.subarray(0,o*c),_doNotCopy:!0,format:e.format,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,numberOfFrames:c,timestamp:this.lastEndSampleIndex/e.sampleRate});await this.encodeSample(u,!0),l-=c}}this.lastEndSampleIndex+=e.numberOfFrames}}if(this.encodingConfig.onEncodedSample?.(e),this.customEncoder){this.customEncoderQueueSize++;let n=e.clone(),r=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(n)).catch(s=>this.setError(s)).finally(()=>{this.customEncoderQueueSize--,n.close()});this.customEncoderQueueSize>=4&&await r,await this.lastMuxerPromise}else if(this.isPcmEncoder)await this.doPcmEncoding(e,t);else{S(this.encoder),this.checkForEncoderError();let n=e.toAudioData();try{this.encoder.encode(n)}finally{n.close()}t&&e.close(),this.encoder.encodeQueueSize>=4&&await new Promise(r=>this.encoder.addEventListener("dequeue",r,{once:!0})),await this.lastMuxerPromise}}finally{t&&e.close()}}async doPcmEncoding(e,t){S(this.outputSampleSize),S(this.writeOutputValue);let{numberOfChannels:n,numberOfFrames:r,sampleRate:s,timestamp:o}=e;this.pcmMeta||(this.pcmMeta={decoderConfig:{codec:this.encodingConfig.codec,numberOfChannels:n,sampleRate:s}},this.pcmStartTimestamp=o);let a=e.format==="s32"||e.format==="s32-planar",l=a?"s32":"f32",c=a?1/2147483648:1,u=e.allocationSize({planeIndex:0,format:l});this.pcmReadBuffer.byteLength<u&&(this.pcmReadBuffer=new ArrayBuffer(u));let d=a?new Int32Array(this.pcmReadBuffer,0,u/4):new Float32Array(this.pcmReadBuffer,0,u/4);e.copyTo(d,{planeIndex:0,format:l}),t&&e.close();let h=0;for(;h<r;){this.pcmScratchView??=new DataView(new ArrayBuffer(Hu*n*this.outputSampleSize));let f=Math.min(Hu-this.pcmScratchFrames,r-h),p=this.pcmScratchFrames*n,m=h*n;for(let g=0;g<f*n;g++)this.writeOutputValue(this.pcmScratchView,(p+g)*this.outputSampleSize,d[m+g]*c);this.pcmScratchFrames+=f,h+=f,this.pcmScratchFrames===Hu&&await this.emitPcmScratchPacket()}}async emitPcmScratchPacket(){S(this.outputSampleSize),S(this.pcmScratchView),S(this.pcmMeta?.decoderConfig);let{numberOfChannels:e,sampleRate:t}=this.pcmMeta.decoderConfig,n=this.pcmScratchFrames*e*this.outputSampleSize,r=new Ct(new Uint8Array(this.pcmScratchView.buffer,0,n),"key",this.pcmStartTimestamp+this.pcmEmittedFrames/t,this.pcmScratchFrames/t);this.pcmEmittedFrames+=this.pcmScratchFrames,this.pcmScratchView=null,this.pcmScratchFrames=0,this.encodingConfig.onEncodedPacket?.(r,this.pcmMeta),await this.muxer.addEncodedAudioPacket(this.source._connectedTrack,r,this.pcmMeta)}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let{format:t,numberOfChannels:n,sampleRate:r,timestamp:s}=e,o=Ws(this.encodingConfig.quality,this.encodingConfig.bitrate),a=Du({numberOfChannels:n,sampleRate:r,...this.encodingConfig,quality:o});this.encodingConfig.onEncoderConfig?.(a),this.source._nominalBitrate=a.bitrate??null;let l=Dr.find(c=>c.supports(this.encodingConfig.codec,a));if(l)this.customEncoder=new l,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=a,this.customEncoder.onPacket=(c,u)=>{if(!(c instanceof Ct))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(u!==void 0&&(!u||typeof u!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");this.encodingConfig.onEncodedPacket?.(c,u),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,c,u).catch(d=>{this.setError(d)})},this.customEncoder.onError=c=>{this.setError(c)},await this.customEncoder.init();else if(it.includes(this.encodingConfig.codec))this.initPcmEncoder();else{if(typeof AudioEncoder>"u")throw new Error(Pa("AudioEncoder"));let c;try{c=(await AudioEncoder.isConfigSupported(a)).supported??!1}catch{c=!1}if(!c)throw new Error(`This specific encoder configuration (${a.codec}, ${a.bitrate} bps, ${a.numberOfChannels} channels, ${a.sampleRate} Hz) is not supported in this environment. Consider using another codec or changing your audio parameters.`);let u=0;try{u=await Jb(this.encodingConfig.codec,a.codec)}catch(p){Oe._error(`Couldn't detect the encoder priming delay for ${a.codec}. The encoded audio may be slightly out of sync.`,p)}let d=u/a.sampleRate,h=0,f=new Error("Encoding error").stack;this.encoder=new AudioEncoder({output:(p,m)=>{try{if(m?.decoderConfig&&(Kp(this.encodingConfig.codec,a,m.decoderConfig),this.encodingConfig.codec==="opus"&&m.decoderConfig.description)){let y=Le(m.decoderConfig.description);h=Ja(y).preSkip/$s}let g=Ct.fromEncodedChunk(p);g=g.clone({timestamp:Sr(g.timestamp-d-h,a.sampleRate),duration:p.duration!=null?Sr(g.duration,a.sampleRate):void 0}),bi()&&(h=0),this.encodingConfig.onEncodedPacket?.(g,m),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,g,m).catch(y=>{this.setError(y)})}catch(g){this.setError(g)}},error:p=>{p.stack=f,this.setError(p)}}),this.encoder.configure(a),this.encodingConfig.codec==="aac"&&jn()&&Zp(this.encoder,t,n,r,s)}S(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}initPcmEncoder(){this.isPcmEncoder=!0;let e=this.encodingConfig.codec,{dataType:t,sampleSize:n,littleEndian:r}=Pt(e);switch(this.outputSampleSize=n,n){case 1:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint8(o,Qe(Math.round(a*128)+128,0,255)):t==="signed"?this.writeOutputValue=(s,o,a)=>{s.setInt8(o,Qe(Math.round(a*128),-128,127))}:t==="ulaw"?this.writeOutputValue=(s,o,a)=>{let l=Qe(Math.round(a*32768),-32768,32767);s.setUint8(o,gp(l))}:t==="alaw"?this.writeOutputValue=(s,o,a)=>{let l=Qe(Math.round(a*32768),-32768,32767);s.setUint8(o,yp(l))}:S(!1);break;case 2:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint16(o,Qe(Math.round(a*32768)+32768,0,65535),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt16(o,Qe(Math.round(a*32768),-32768,32767),r):S(!1);break;case 3:t==="unsigned"?this.writeOutputValue=(s,o,a)=>Is(s,o,Qe(Math.round(a*8388608)+8388608,0,16777215),r):t==="signed"?this.writeOutputValue=(s,o,a)=>hf(s,o,Qe(Math.round(a*8388608),-8388608,8388607),r):S(!1);break;case 4:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint32(o,Qe(Math.round(a*2147483648)+2147483648,0,4294967295),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt32(o,Qe(Math.round(a*2147483648),-2147483648,2147483647),r):t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat32(o,a,r):S(!1);break;case 8:t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat64(o,a,r):S(!1);break;default:nt(n),S(!1)}}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{this.resampler&&await this.resampler.finalize(),this.pcmScratchFrames>0&&await this.emitPcmScratchPacket()}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&await this.encoder.flush())}finally{this.closed=!0,this.resampler=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&this.encoder.state!=="closed"&&this.encoder.close()}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.isPcmEncoder?this.addMutex.pending:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},Wu=new Map,Jb=(i,e)=>{let t=Wu.get(e);return t||(t=(async()=>{let s={codec:e,numberOfChannels:1,sampleRate:48e3,...Xa(i)},o=4096,a=2*o,l="f32-planar",c=[],u=null,d=null,h=-1/0,f=0,p=null,m=new AudioEncoder({output:(b,v)=>{v?.decoderConfig&&(u??=v.decoderConfig),c.push(b)},error:b=>{p??=b}}),g=b=>{for(let v=0;v<b.length;v++)b[v]>h&&(h=b[v],d=f+v);f+=b.length};try{m.configure(s),i==="aac"&&jn()&&Zp(m,l,1,48e3,0);let b=new Float32Array(1*a);b[o]=1;let v=new AudioData({data:b,format:l,numberOfChannels:1,numberOfFrames:a,sampleRate:48e3,timestamp:0});if(m.encode(v),v.close(),await m.flush(),p)throw p}catch(b){throw p??b}finally{m.state!=="closed"&&m.close()}S(u&&c.length>0);let y=u;Kp(i,s,y);let _=async()=>{if(typeof AudioDecoder>"u")throw new Error(Pa("AudioDecoder"));let b=new AudioDecoder({output:v=>{try{let w=new Float32Array(v.numberOfFrames);v.copyTo(w,{planeIndex:0,format:l}),g(w)}finally{v.close()}},error:v=>{p??=v}});try{b.configure(y);for(let v of c)b.decode(v);if(await b.flush(),p)throw p;S(d!==null)}finally{b.state!=="closed"&&b.close()}};try{await _()}catch(b){let v=p??b;if(i!=="aac"||typeof OfflineAudioContext>"u")throw v;try{let w=Qb(c,y),P=await new OfflineAudioContext(1,1,48e3).decodeAudioData(w);d=null,h=-1/0,f=0,g(P.getChannelData(0)),S(d!==null)}catch{throw v}}S(d!==null);let x=Math.round(c[0].timestamp/1e6*48e3);return d-o+x})(),Wu.set(e,t),t.catch(()=>Wu.delete(e)),t)},Qb=(i,e)=>{S(e.description);let t=ki(Le(e.description)),{header:n,bitstream:r}=If(t),s=new Uint8Array(i.reduce((a,l)=>a+n.byteLength+l.byteLength,0)),o=0;for(let a of i){let l=n.byteLength+a.byteLength;Df(r,l),s.set(n,o),a.copyTo(s.subarray(o+n.byteLength,o+l)),o+=l}return s.buffer},Zp=(i,e,t,n,r)=>{let o=un(e),a=new Uint8Array(o*1024*t);(e==="u8"||e==="u8-planar")&&a.fill(2**7);let l=new AudioData({data:a,format:e,numberOfChannels:t,numberOfFrames:1024,sampleRate:n,timestamp:Math.round(1e6*(r-1024/n))});i.encode(l),l.close()},Kp=(i,e,t)=>{if(i==="aac"){if(t.description&&t.description.byteLength>0&&Le(t.description)[0]===3){let{decoderSpecificInfo:r}=Wf(Dn.tempFromBytes(Le(t.description)));t.description=r??void 0}let n=!1;if(!t.description||t.description.byteLength<2?n=!0:n=ki(Le(t.description)).objectType===0,n){let r=Number(Ze(e.codec.split(".")));t.description=Er({objectType:r,outputNumberOfChannels:t.numberOfChannels,outputSampleRate:t.sampleRate,programConfigElement:null})}}},js=class extends Hr{constructor(e){hp(e),super(e.codec),this._encoder=new Xu(this,e)}add(e){if(!(e instanceof Vt))throw new TypeError("audioSample must be an AudioSample.");return this._ensureValidAdd(),this._encoder.add(e,!1)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},Zs=class extends zr{constructor(e){if(super(),!Bn.includes(e))throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${Bn.join(", ")}.`);this._codec=e}}});var Rt,it,Js,hn,Bn,qs,Qp,Wi,nl,em,tm,Ks,Yu,e_,fp,nm,il,Jp,pp,im,$s,ju,rm,Pt,Gs,mp,Xa,t_,n_,i_,r_,s_,Wr,o_,Gr,rl,Qn=ye(()=>{Rr();Xs();et();Rt=["avc","hevc","vp9","av1","vp8","prores"],it=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Js=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],hn=[...Js,...it],Bn=["webvtt"],qs=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Qp=[{maxPictureSize:36864,maxBitrate:128e3,tier:"L",level:30},{maxPictureSize:122880,maxBitrate:15e5,tier:"L",level:60},{maxPictureSize:245760,maxBitrate:3e6,tier:"L",level:63},{maxPictureSize:552960,maxBitrate:6e6,tier:"L",level:90},{maxPictureSize:983040,maxBitrate:1e7,tier:"L",level:93},{maxPictureSize:2228224,maxBitrate:12e6,tier:"L",level:120},{maxPictureSize:2228224,maxBitrate:3e7,tier:"H",level:120},{maxPictureSize:2228224,maxBitrate:2e7,tier:"L",level:123},{maxPictureSize:2228224,maxBitrate:5e7,tier:"H",level:123},{maxPictureSize:8912896,maxBitrate:25e6,tier:"L",level:150},{maxPictureSize:8912896,maxBitrate:1e8,tier:"H",level:150},{maxPictureSize:8912896,maxBitrate:4e7,tier:"L",level:153},{maxPictureSize:8912896,maxBitrate:16e7,tier:"H",level:153},{maxPictureSize:8912896,maxBitrate:6e7,tier:"L",level:156},{maxPictureSize:8912896,maxBitrate:24e7,tier:"H",level:156},{maxPictureSize:35651584,maxBitrate:6e7,tier:"L",level:180},{maxPictureSize:35651584,maxBitrate:24e7,tier:"H",level:180},{maxPictureSize:35651584,maxBitrate:12e7,tier:"L",level:183},{maxPictureSize:35651584,maxBitrate:48e7,tier:"H",level:183},{maxPictureSize:35651584,maxBitrate:24e7,tier:"L",level:186},{maxPictureSize:35651584,maxBitrate:8e8,tier:"H",level:186}],Wi=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],nl=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],em=".01.01.01.01.00",tm=".0.110.01.01.01.0",Ks=["ap4x","ap4h","apch","apcn","apcs","apco"],Yu=["dtsc","dtsh","dtsl","dtse"],e_=[{fourCc:"apco",bitrate:45e6,alpha:!1},{fourCc:"apcs",bitrate:102e6,alpha:!1},{fourCc:"apcn",bitrate:147e6,alpha:!1},{fourCc:"apch",bitrate:22e7,alpha:!1},{fourCc:"ap4h",bitrate:33e7,alpha:!0},{fourCc:"ap4x",bitrate:5e8,alpha:!0}],fp=(i,e,t,n,r)=>{if(i==="avc"){let s=jn(),o=s?66:100,a=Math.ceil(e/16)*Math.ceil(t/16),l=qs.find(f=>a<=f.maxMacroblocks&&n<=f.maxBitrate)??Ze(qs),c=l?l.level:0,u=o.toString(16).padStart(2,"0"),d=s?"40":"00",h=c.toString(16).padStart(2,"0");return`avc1.${u}${d}${h}`}else if(i==="hevc"){let l=e*t,c=Qp.find(d=>l<=d.maxPictureSize&&n<=d.maxBitrate)??Ze(Qp);return`hvc1.1.6.${c.tier}${c.level}.B0`}else{if(i==="vp8")return"vp8";if(i==="vp9"){let o=e*t;return`vp09.00.${(Wi.find(c=>o<=c.maxPictureSize&&n<=c.maxBitrate)??Ze(Wi)).level.toString().padStart(2,"0")}.08`}else if(i==="av1"){let o=e*t,a=nl.find(u=>o<=u.maxPictureSize&&e<=u.maxHSize&&t<=u.maxVSize&&n<=u.maxBitrate)??Ze(nl);return`av01.0.${a.level.toString().padStart(2,"0")}${a.tier}.08`}else if(i==="prores"){let o=Math.pow(e*t/2073600,.95),a=e_.filter(u=>u.alpha===r),l=a[0].fourCc,c=1/0;for(let{fourCc:u,bitrate:d}of a){let h=Math.abs(d*o-n);h<c&&(c=h,l=u)}return l}else nt(i)}throw new TypeError(`Unhandled codec '${String(i)}'.`)},nm=i=>{let e=i.split("."),t=Number(e[1]),n=Number(e[2]),r=Number(e[3]),s=e[4]?Number(e[4]):1;return[1,1,t,2,1,n,3,1,r,4,1,s]},il=i=>{let e=i.split("."),r=(1<<7)+1,s=Number(e[1]),o=e[2],a=Number(o.slice(0,-1)),l=(s<<5)+a,c=o.slice(-1)==="H"?1:0,u=Number(e[3]),d=u===8?0:1,h=u===12?1:0,f=e[4]?Number(e[4]):0,p=e[5]?Number(e[5][0]):1,m=e[5]?Number(e[5][1]):1,g=e[5]?Number(e[5][2]):0,y=(c<<7)+(d<<6)+(h<<5)+(f<<4)+(p<<3)+(m<<2)+g;return[r,l,y,0]},Jp=i=>{let{codec:e,codecDescription:t,colorSpace:n,avcCodecInfo:r,hevcCodecInfo:s,vp9CodecInfo:o,av1CodecInfo:a,proresFormat:l}=i;if(e==="avc"){if(S(i.avcType!==null),r){let c=new Uint8Array([r.avcProfileIndication,r.profileCompatibility,r.avcLevelIndication]);return`avc${i.avcType}.${mu(c)}`}if(!t||t.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${i.avcType}.${mu(t.subarray(1,4))}`}else if(e==="hevc"){S(i.hevcType!==null);let c,u,d,h,f,p;if(s)c=s.generalProfileSpace,u=s.generalProfileIdc,d=gu(s.generalProfileCompatibilityFlags),h=s.generalTierFlag,f=s.generalLevelIdc,p=[...s.generalConstraintIndicatorFlags];else{if(!t||t.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let g=tt(t),y=g.getUint8(1);c=y>>6&3,u=y&31,d=gu(g.getUint32(2)),h=y>>5&1,f=g.getUint8(12),p=[];for(let _=0;_<6;_++)p.push(g.getUint8(6+_))}let m=`${i.hevcType}.`;for(m+=["","A","B","C"][c]+u,m+=".",m+=d.toString(16).toUpperCase(),m+=".",m+=h===0?"L":"H",m+=f;p.length>0&&p[p.length-1]===0;)p.pop();return p.length>0&&(m+=".",m+=p.map(g=>g.toString(16).toUpperCase()).join(".")),m}else{if(e==="vp8")return"vp8";if(e==="vp9"){let c=i.width*i.height,u=Ze(Wi).level;for(let b of Wi)if(c<=b.maxPictureSize){u=b.level;break}if(!o)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let d=o.profile.toString().padStart(2,"0"),h=(o.level===0?u:o.level).toString().padStart(2,"0"),f=o.bitDepth.toString().padStart(2,"0"),p=o.chromaSubsampling.toString().padStart(2,"0"),m=o.colourPrimaries.toString().padStart(2,"0"),g=o.transferCharacteristics.toString().padStart(2,"0"),y=o.matrixCoefficients.toString().padStart(2,"0"),_=o.videoFullRangeFlag.toString().padStart(2,"0"),x=`vp09.${d}.${h}.${f}.${p}`;return x+=`.${m}.${g}.${y}.${_}`,x.endsWith(em)&&(x=x.slice(0,-em.length)),x}else if(e==="av1"){if(!a){let b=i.width*i.height,v=Ze(nl).level;for(let w of nl)if(b<=w.maxPictureSize&&i.width<=w.maxHSize&&i.height<=w.maxVSize){v=w.level;break}return`av01.0.${v.toString().padStart(2,"0")}M.08`}let c=a.profile,u=a.level.toString().padStart(2,"0"),d=a.tier?"H":"M",h=a.bitDepth.toString().padStart(2,"0"),f=a.monochrome?"1":"0",p=100*a.chromaSubsamplingX+10*a.chromaSubsamplingY+1*(a.chromaSubsamplingX&&a.chromaSubsamplingY?a.chromaSamplePosition:0),m,g,y,_;Op(a)?(m=a.colourPrimaries,g=a.transferCharacteristics,y=a.matrixCoefficients,_=a.videoFullRangeFlag):(m=n?.primaries?on[n.primaries]:1,g=n?.transfer?an[n.transfer]:1,y=n?.matrix?ln[n.matrix]:1,_=n?.fullRange?1:0);let x=`av01.${c}.${u}${d}.${h}`;return x+=`.${f}.${p.toString().padStart(3,"0")}`,x+=`.${m.toString().padStart(2,"0")}`,x+=`.${g.toString().padStart(2,"0")}`,x+=`.${y.toString().padStart(2,"0")}`,x+=`.${_}`,x.endsWith(tm)&&(x=x.slice(0,-tm.length)),x}else{if(e==="prores")return l??"apch";e!==null&&nt(e)}}throw new TypeError(`Unhandled codec '${e}'.`)},pp=i=>{if(i==="aac")return"mp4a.40.2";if(i==="mp3")return"mp3";if(i==="opus")return"opus";if(i==="vorbis")return"vorbis";if(i==="flac")return"flac";if(i==="ac3")return"ac-3";if(i==="eac3")return"ec-3";if(i==="dts")return"dtsc";if(i==="truehd")return"mlpa";if(it.includes(i))return i;throw new TypeError(`Unhandled codec '${i}'.`)},im=(i,e)=>{switch(i){case"aac":{if(!e.description)return 1024/e.sampleRate;let t=ki(Le(e.description));if(t.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return t.frameLength/t.coreSampleRate}case"opus":return ju;case"mp3":{let{sampleRate:t,numberOfChannels:n}=e,r=t>=32e3,s=r?1152:576,o=r?32e3:8e3,a=r?511:255,l=r?n===1?17:32:n===1?9:17,u=Math.floor(s/8*o/t)-4-l;return(1+Math.ceil(a/u))*s/t}case"vorbis":{S(e.description);let t=Le(e.description),n=1,r=2;for(;r>0;)t[n++]<255&&r--;return(1<<(t[n+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:nt(i),S(!1)}},$s=48e3,ju=.4,rm=/^pcm-([usf])(\d+)(be)?$/,Pt=i=>{if(S(it.includes(i)),i==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(i==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=rm.exec(i);S(e);let t;e[1]==="u"?t="unsigned":e[1]==="s"?t="signed":t="float";let n=Number(e[2])/8,r=e[3]!=="be",s=i==="pcm-u8"?2**7:0;return{dataType:t,sampleSize:n,littleEndian:r,silentValue:s}},Gs=i=>i.startsWith("avc1")||i.startsWith("avc3")?"avc":i.startsWith("hev1")||i.startsWith("hvc1")?"hevc":i==="vp8"?"vp8":i.startsWith("vp09")?"vp9":i.startsWith("av01")?"av1":Ks.includes(i)?"prores":i==="mp3"||i==="mp4a.69"||i==="mp4a.6B"||i==="mp4a.6b"||i==="mp4a.40.34"?"mp3":i.startsWith("mp4a.40.")||i==="mp4a.67"?"aac":i==="opus"||i==="Opus"?"opus":i==="vorbis"?"vorbis":i==="flac"||i==="fLaC"?"flac":i==="ac-3"||i==="ac3"?"ac3":i==="ec-3"||i==="eac3"?"eac3":Yu.includes(i)?"dts":i==="mlpa"?"truehd":i==="ulaw"?"ulaw":i==="alaw"?"alaw":rm.test(i)?i:i==="webvtt"?"webvtt":null,mp=i=>i==="avc"?{avc:{format:"avc"}}:i==="hevc"?{hevc:{format:"hevc"}}:{},Xa=i=>i==="aac"?{aac:{format:"aac"}}:i==="opus"?{opus:{format:"opus"}}:{},t_=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Ks],n_=/^(avc1|avc3)\.[0-9a-fA-F]{6}$/,i_=/^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,r_=/^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,s_=/^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,Wr=(i,e)=>{if(!i)throw new TypeError("Video chunk metadata must be provided.");if(typeof i!="object")throw new TypeError("Video chunk metadata must be an object.");if(!i.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if(typeof i.decoderConfig!="object")throw new TypeError("Video chunk metadata decoder configuration must be an object.");if(typeof i.decoderConfig.codec!="string")throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!t_.some(t=>i.decoderConfig.codec.startsWith(t)))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(i.decoderConfig.codedWidth)||i.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(i.decoderConfig.codedHeight)||i.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(i.decoderConfig.displayAspectWidth!==void 0&&(!Number.isInteger(i.decoderConfig.displayAspectWidth)||i.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(i.decoderConfig.displayAspectHeight!==void 0&&(!Number.isInteger(i.decoderConfig.displayAspectHeight)||i.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(i.decoderConfig.displayAspectWidth!==void 0!=(i.decoderConfig.displayAspectHeight!==void 0))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(i.decoderConfig.description!==void 0&&!vr(i.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(i.decoderConfig.colorSpace!==void 0){let{colorSpace:t}=i.decoderConfig;if(typeof t!="object")throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");let n=Object.keys(on);if(t.primaries!=null&&!n.includes(t.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${n.join(", ")}.`);let r=Object.keys(an);if(t.transfer!=null&&!r.includes(t.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${r.join(", ")}.`);let s=Object.keys(ln);if(t.matrix!=null&&!s.includes(t.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);if(t.fullRange!=null&&typeof t.fullRange!="boolean")throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(i.decoderConfig.codec.startsWith("avc1")||i.decoderConfig.codec.startsWith("avc3")){if(!n_.test(i.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(i.decoderConfig.codec.startsWith("hev1")||i.decoderConfig.codec.startsWith("hvc1")){if(!i_.test(i.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(i.decoderConfig.codec.startsWith("vp8")){if(i.decoderConfig.codec!=="vp8")throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')}else if(i.decoderConfig.codec.startsWith("vp09")){if(!r_.test(i.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')}else if(i.decoderConfig.codec.startsWith("av01")){if(!s_.test(i.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')}else if(Ks.some(t=>i.decoderConfig.codec.startsWith(t))&&!Ks.some(t=>i.decoderConfig.codec===t))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ks.join(", ")}.`);if(e!==null&&Gs(i.decoderConfig.codec)!==e)throw new TypeError(`Video chunk metadata decoder configuration codec string '${i.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},o_=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts","mlpa"],Gr=(i,e)=>{if(!i)throw new TypeError("Audio chunk metadata must be provided.");if(typeof i!="object")throw new TypeError("Audio chunk metadata must be an object.");if(!i.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if(typeof i.decoderConfig!="object")throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if(typeof i.decoderConfig.codec!="string")throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!o_.some(t=>i.decoderConfig.codec.startsWith(t)))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(i.decoderConfig.sampleRate)||i.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(i.decoderConfig.numberOfChannels)||i.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(i.decoderConfig.description!==void 0&&!vr(i.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(i.decoderConfig.codec.startsWith("mp4a")&&i.decoderConfig.codec!=="mp4a.69"&&i.decoderConfig.codec!=="mp4a.6B"&&i.decoderConfig.codec!=="mp4a.6b"){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.40.42","mp4a.67"].includes(i.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(i.decoderConfig.codec.startsWith("mp3")||i.decoderConfig.codec.startsWith("mp4a")){if(i.decoderConfig.codec!=="mp3"&&i.decoderConfig.codec!=="mp4a.69"&&i.decoderConfig.codec!=="mp4a.6B"&&i.decoderConfig.codec!=="mp4a.6b")throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')}else if(i.decoderConfig.codec.startsWith("opus")){if(i.decoderConfig.codec!=="opus")throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');if(i.decoderConfig.description&&i.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(i.decoderConfig.codec.startsWith("vorbis")){if(i.decoderConfig.codec!=="vorbis")throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');if(!i.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(i.decoderConfig.codec.startsWith("flac")){if(i.decoderConfig.codec!=="flac")throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');if(!i.decoderConfig.description||i.decoderConfig.description.byteLength<42)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(i.decoderConfig.codec.startsWith("ac-3")||i.decoderConfig.codec.startsWith("ac3")){if(i.decoderConfig.codec!=="ac-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')}else if(i.decoderConfig.codec.startsWith("ec-3")||i.decoderConfig.codec.startsWith("eac3")){if(i.decoderConfig.codec!=="ec-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')}else if(i.decoderConfig.codec.startsWith("dts")){if(!Yu.includes(i.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Yu.join(", ")}.`)}else if(i.decoderConfig.codec.startsWith("mlpa")){if(i.decoderConfig.codec!=="mlpa")throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".')}else if((i.decoderConfig.codec.startsWith("pcm")||i.decoderConfig.codec.startsWith("ulaw")||i.decoderConfig.codec.startsWith("alaw"))&&!it.includes(i.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${it.join(", ")}).`);if(e!==null&&Gs(i.decoderConfig.codec)!==e)throw new TypeError(`Audio chunk metadata decoder configuration codec string '${i.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},rl=i=>{if(!i)throw new TypeError("Subtitle metadata must be provided.");if(typeof i!="object")throw new TypeError("Subtitle metadata must be an object.");if(!i.config)throw new TypeError("Subtitle metadata must include a config object.");if(typeof i.config!="object")throw new TypeError("Subtitle metadata config must be an object.");if(typeof i.config.description!="string")throw new TypeError("Subtitle metadata config description must be a string.")}});var qr,Zu,Ku=ye(()=>{et();qr=class{constructor(e){this.mutex=new Yn,this.trackPacketOrderValidators=new WeakMap,this.output=e}async onTrackClose(e){}validateTimestamp(e,t,n){let r=this.trackPacketOrderValidators.get(e);r||(r=new Zu,this.trackPacketOrderValidators.set(e,r));let s=n?"key":"delta";if(r.digest(t,s))return;if(r.maxTimestamp===null)throw new Error("First packet must be a key packet.");let o=s==="key"?r.maxTimestamp:r.maxTimestampBeforeLastKeyPacket;throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${o}s.`)}},Zu=class{constructor(){this.maxTimestamp=null,this.maxTimestampBeforeLastKeyPacket=null}check(e,t){if(this.maxTimestamp===null)return t==="key";let n=t==="key"?this.maxTimestamp:this.maxTimestampBeforeLastKeyPacket;return n===null||e>=n}digest(e,t){return this.check(e,t)?(t==="key"&&(this.maxTimestampBeforeLastKeyPacket=this.maxTimestamp),this.maxTimestamp=Math.max(this.maxTimestamp??-1/0,e),!0):!1}}});var Gi,xe,Ht,He,de,Qs,lm,B,fn,pn,sm,a_,cm,Zt,Ju,Qu,Pe,um,fe,Ee,hm,th,nh,eo,dm,Xr,l_,c_,u_,h_,d_,f_,p_,m_,ih,g_,y_,x_,b_,__,w_,v_,S_,A_,M_,T_,rh,E_,C_,R_,P_,om,I_,F_,B_,eh,Ln,D_,L_,O_,N_,On,fm,pm,U_,k_,z_,V_,H_,W_,G_,q_,X_,$_,Y_,mm,j_,Z_,sh,K_,gm,J_,Q_,e1,t1,ym,n1,i1,xm,bm,_m,r1,s1,Nn,am,o1,wm,a1,l1,dn,c1,u1,vm,h1,d1,f1,Sm,Am=ye(()=>{et();Qn();el();oh();Xs();Fa();Ds();Au();Gi=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(e){this.helperView.setUint32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(e){this.helperView.setUint32(0,Math.floor(e/2**32),!1),this.helperView.setUint32(4,e,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)this.helperView.setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.writer.write(this.helper);e.length%8!==0&&this.writer.write(this.helper.subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.writer.getPos()),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.writer.write(e.contents);else{let t=this.writer.getPos();if(this.writeBoxHeader(e,0),e.contents&&this.writer.write(e.contents),e.children)for(let s of e.children)s&&this.writeBox(s);let n=this.writer.getPos(),r=e.size??n-t;this.writer.seek(t),this.writeBoxHeader(e,r),this.writer.seek(n)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.offsets.get(e);S(t!==void 0);let n=this.writer.getPos();this.writer.seek(t),this.writeBox(e),this.writer.seek(n)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let n of e.children)n&&(t+=this.measureBox(n));return t}}},xe=new Uint8Array(8),Ht=new DataView(xe.buffer),He=i=>[(i%256+256)%256],de=i=>(Ht.setUint16(0,i,!1),[xe[0],xe[1]]),Qs=i=>(Ht.setInt16(0,i,!1),[xe[0],xe[1]]),lm=i=>(Ht.setUint32(0,i,!1),[xe[1],xe[2],xe[3]]),B=i=>(Ht.setUint32(0,i,!1),[xe[0],xe[1],xe[2],xe[3]]),fn=i=>(Ht.setInt32(0,i,!1),[xe[0],xe[1],xe[2],xe[3]]),pn=i=>(Ht.setUint32(0,Math.floor(i/2**32),!1),Ht.setUint32(4,i,!1),[xe[0],xe[1],xe[2],xe[3],xe[4],xe[5],xe[6],xe[7]]),sm=i=>(Ht.setInt32(0,Math.floor(i/2**32),!1),Ht.setUint32(4,i,!1),[xe[0],xe[1],xe[2],xe[3],xe[4],xe[5],xe[6],xe[7]]),a_=i=>(Ht.setFloat64(0,i,!1),[xe[0],xe[1],xe[2],xe[3],xe[4],xe[5],xe[6],xe[7]]),cm=i=>(Ht.setInt16(0,2**8*i,!1),[xe[0],xe[1]]),Zt=i=>(Ht.setInt32(0,2**16*i,!1),[xe[0],xe[1],xe[2],xe[3]]),Ju=i=>(Ht.setInt32(0,2**30*i,!1),[xe[0],xe[1],xe[2],xe[3]]),Qu=(i,e)=>{let t=[],n=i;do{let r=n&127;n>>=7,t.length>0&&(r|=128),t.push(r),e!==void 0&&e--}while(n>0||e);return t.reverse()},Pe=(i,e=!1)=>{let t=Array(i.length).fill(null).map((n,r)=>i.charCodeAt(r));return e&&t.push(0),t},um=i=>[Zt(i[0]),Zt(i[1]),Ju(i[2]),Zt(i[3]),Zt(i[4]),Ju(i[5]),Zt(i[6]),Zt(i[7]),Ju(i[8])],fe=(i,e,t)=>({type:i,contents:e&&new Uint8Array(e.flat(10)),children:t}),Ee=(i,e,t,n,r)=>fe(i,[He(e),lm(t),n??[]],r),hm=i=>i.isQuickTime?fe("ftyp",[Pe("qt  "),B(512),Pe("qt  ")]):i.fragmented?i.cmaf?fe("ftyp",[Pe("iso5"),B(512),Pe("iso5"),Pe("iso6"),Pe("mp41"),Pe("cmfc"),Pe("dash")]):fe("ftyp",[Pe("iso5"),B(512),Pe("iso5"),Pe("iso6"),Pe("mp41")]):fe("ftyp",[Pe("isom"),B(512),Pe("isom"),i.holdsAvc?Pe("avc1"):[],Pe("mp41")]),th=()=>fe("styp",[Pe("iso5"),B(0),Pe("iso5"),Pe("iso6"),Pe("mp41"),Pe("cmfc"),Pe("dash")]),nh=(i,e)=>{S(e<2**31);let t=Math.max(0,i.minWrittenTimestamp),n=Math.max(0,i.maxWrittenEndTimestamp-t);Number.isFinite(n)||(n=0);let r=Ie(n,It);if(r>=2**32)throw new Error("CMAF segments must be shorter than 20.712612 hours.");return Ee("sidx",1,0,[B(1),B(It),pn(Ie(t,It)),pn(0),de(0),de(1),B(e),B(r),B(0)])},eo=i=>({type:"mdat",largeSize:i}),dm=i=>({type:"free",size:i}),Xr=i=>fe("moov",void 0,[l_(i.creationTime,i.trackDatas),...i.trackDatas.map(e=>c_(e,i.creationTime)),i.isFragmented?j_(i.trackDatas):null,r1(i)]),l_=(i,e)=>{let t=Math.max(0,...e.map(o=>Math.max(0,Ie(qi(o),It)+Ie(o.startTimestampOffset??0,It)))),n=Math.max(0,...e.map(o=>o.track.id))+1,r=!En(i)||!En(t),s=r?pn:B;return Ee("mvhd",+r,0,[s(i),s(i),B(It),s(t),Zt(1),cm(1),Array(10).fill(0),um(fu),Array(24).fill(0),B(n)])},c_=(i,e)=>{let t=Mm(i),n=i.startTimestampOffset!==null&&i.startTimestampOffset!==0;return fe("trak",void 0,[u_(i,e),n?h_(i):null,d_(i,e),t.name!==void 0?fe("udta",void 0,[fe("name",[...Ke.encode(t.name)])]):null])},u_=(i,e)=>{let t=Math.max(0,Ie(qi(i),It)+Ie(i.startTimestampOffset??0,It)),n=!En(e)||!En(t),r=n?pn:B,s;if(i.type==="video"&&i.track.metadata.transformationMatrix)s=i.track.metadata.transformationMatrix;else if(i.type==="video"){let{rotation:l,flip:c}=i.track.metadata,u=wr(Ta(l??0),cf(c?-1:1,1));s=af(u,i.info.width,i.info.height)}else s=fu;let o=2;i.track.metadata.disposition?.default!==!1&&(o|=1);let a=i.type==="video"?0:i.type==="audio"?1:i.type==="subtitle"?2:nt(i);return Ee("tkhd",+n,o,[r(e),r(e),B(i.track.id),B(0),r(t),Array(8).fill(0),de(0),de(a),cm(i.type==="audio"?1:0),de(0),um(s),Zt(i.type==="video"?i.info.width:0),Zt(i.type==="video"?i.info.height:0)])},h_=i=>{let e=i.startTimestampOffset;if(S(e!==null),e>0){let t=Ie(e,It),n=Ie(qi(i),It),r=!En(t)||!En(n),s=r?pn:B,o=r?sm:fn;return fe("edts",void 0,[Ee("elst",r?1:0,0,[B(2),s(t),o(-1),Zt(1),s(n),o(0),Zt(1)])])}else{let t=Ie(-e,i.timescale),n=Math.max(0,Ie(qi(i),It)+Ie(e,It)),r=!pu(t)||!En(n),s=r?pn:B,o=r?sm:fn;return fe("edts",void 0,[Ee("elst",r?1:0,0,[B(1),s(n),o(t),Zt(1)])])}},d_=(i,e)=>fe("mdia",void 0,[f_(i,e),ih(!0,p_[i.type],m_[i.type],void 0,i.muxer.isQuickTime),g_(i)]),f_=(i,e)=>{let t=Ie(qi(i),i.timescale),n=!En(e)||!En(t),r=n?pn:B;return Ee("mdhd",+n,0,[r(e),r(e),B(i.timescale),r(t),de(Sm(i.track.metadata.languageCode??Ca)),de(0)])},p_={video:"vide",audio:"soun",subtitle:"text"},m_={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},ih=(i,e,t,n="\0\0\0\0",r=!1)=>Ee("hdlr",0,0,[i?Pe("mhlr"):B(0),Pe(e),Pe(n),B(0),B(0),r?[He(t.length),Pe(t)]:Pe(t,!0)]),g_=i=>fe("minf",void 0,[__[i.type](),w_(),A_(i)]),y_=()=>Ee("vmhd",0,1,[de(0),de(0),de(0),de(0)]),x_=()=>Ee("smhd",0,0,[de(0),de(0)]),b_=()=>Ee("nmhd",0,0),__={video:y_,audio:x_,subtitle:b_},w_=()=>fe("dinf",void 0,[v_()]),v_=()=>Ee("dref",0,0,[B(1)],[S_()]),S_=()=>Ee("url ",0,1),A_=i=>{let e=i.compositionTimeOffsetTable.length>1||i.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return fe("stbl",void 0,[M_(i),H_(i),e?$_(i):null,e?Y_(i):null,G_(i),q_(i),X_(i),W_(i),...mm(i.samples,!1)])},M_=i=>{let e;if(i.type==="video")e=T_(c1(i.track.source._codec,i.info.decoderConfig.codec),i);else if(i.type==="audio"){let t=vm(i.track.source._codec,i.info.decoderConfig.codec,i.muxer.isQuickTime);S(t),e=F_(t,i)}else i.type==="subtitle"&&(e=z_(d1[i.track.source._codec],i));return S(e),Ee("stsd",0,0,[B(1)],[e])},T_=(i,e)=>fe(i,[Array(6).fill(0),de(1),de(0),de(0),Array(12).fill(0),de(e.info.width),de(e.info.height),B(4718592),B(4718592),B(0),de(1),He(zi.length),Pe(zi),Array(31-zi.length).fill(0),de(e.info.hasAlphaChannel?32:24),Qs(65535)],[u1[e.track.source._codec]?.(e)??null,E_(e),Ea(e.info.decoderConfig.colorSpace)?null:C_(e),rh(e)]),rh=i=>i.avgBitrate===0&&i.maxBitrate===0?null:fe("btrt",[B(0),B(i.maxBitrate),B(i.avgBitrate)]),E_=i=>i.info.pixelAspectRatio.num===i.info.pixelAspectRatio.den?null:fe("pasp",[B(i.info.pixelAspectRatio.num),B(i.info.pixelAspectRatio.den)]),C_=i=>{let e=i.info.decoderConfig.colorSpace;return fe("colr",[Pe(i.muxer.isQuickTime?"nclc":"nclx"),de(e?.primaries!=null?on[e.primaries]:2),de(e?.transfer!=null?an[e.transfer]:2),de(e?.matrix!=null?ln[e.matrix]:2),i.muxer.isQuickTime?[]:He((e?.fullRange?1:0)<<7)])},R_=i=>i.info.decoderConfig&&fe("avcC",[...Le(i.info.decoderConfig.description)]),P_=i=>i.info.decoderConfig&&fe("hvcC",[...Le(i.info.decoderConfig.description)]),om=i=>{if(!i.info.decoderConfig)return null;let e=i.info.decoderConfig,t=e.codec.split("."),n=Number(t[1]),r=Number(t[2]),s=t[3]?Number(t[3]):8,o=t[4]?Number(t[4]):1,a=t[8]?Number(t[8]):Number(e.colorSpace?.fullRange??0),l=(s<<4)+(o<<1)+a,c=t[5]?Number(t[5]):e.colorSpace?.primaries?on[e.colorSpace.primaries]:1,u=t[6]?Number(t[6]):e.colorSpace?.transfer?an[e.colorSpace.transfer]:1,d=t[7]?Number(t[7]):e.colorSpace?.matrix?ln[e.colorSpace.matrix]:1;return Ee("vpcC",1,0,[He(n),He(r),He(l),He(c),He(u),He(d),de(0)])},I_=i=>fe("av1C",il(i.info.decoderConfig.codec)),F_=(i,e)=>{let t=0,n,r=16,s=e.info.sampleRate,o=h1(e.track.source._codec,e.muxer.isQuickTime)?.(e)??null,a=it.includes(e.track.source._codec);if(a){let l=e.track.source._codec,{sampleSize:c}=Pt(l);r=8*c}else if(e.track.source._codec==="flac"){let l=e.info.decoderConfig?.description;S(l);let c=new Ne(Le(l));for(c.skipBits(167),r=c.readBits(5)+1;s>=2**16;)s=Math.floor(s/2)}if(e.muxer.isQuickTime&&e.track.source._codec!=="truehd"&&(t=e.info.sampleRate<2**16&&e.info.numberOfChannels<=2?1:2),t===0)n=[Array(6).fill(0),de(1),de(t),de(0),B(0),de(e.info.numberOfChannels),de(r),de(0),de(0),e.track.source._codec==="truehd"?B(e.info.sampleRate):[de(s<2**16?s:0),de(0)]];else if(t===1){let l=a?0:-2;n=[Array(6).fill(0),de(1),de(t),de(0),B(0),de(e.info.numberOfChannels),de(Math.min(r,16)),Qs(l),de(0),de(e.info.sampleRate<2**16?e.info.sampleRate:0),de(0),a?[B(1),B(r/8),B(e.info.numberOfChannels*r/8)]:[B(0),B(0),B(0)],B(2)]}else if(t===2){let l=0;if(a){let{dataType:c,littleEndian:u}=Pt(e.track.source._codec);c!=="ulaw"&&c!=="alaw"&&(i="lpcm",o=null,l=(c==="float"?1:0)|(u?0:2)|(c==="signed"?4:0)|8)}n=[Array(6).fill(0),de(1),de(t),de(0),B(0),de(3),de(16),Qs(-2),de(0),B(65536),B(72),a_(e.info.sampleRate),B(e.info.numberOfChannels),B(2130706432),a?[B(r),B(l),B(e.info.numberOfChannels*r/8),B(1)]:[B(0),B(0),B(0),B(0)]]}else nt(t),S(!1);return fe(i,n,[(i==="ipcm"||i==="fpcm")&&e.info.sampleRate>=2**16?B_(e):null,o,rh(e)])},B_=i=>Ee("srat",0,0,[B(i.info.sampleRate)]),eh=i=>{let e;switch(i.track.source._codec){case"aac":e=64;break;case"mp3":e=107;break;case"vorbis":e=221;break;default:throw new Error(`Unhandled audio codec: ${i.track.source._codec}`)}let t=[...He(e),...He(21),...lm(0),...B(i.maxBitrate),...B(i.avgBitrate)];if(i.info.decoderConfig.description){let n=Le(i.info.decoderConfig.description);t=[...t,...He(5),...Qu(n.byteLength),...n]}return t=[...de(1),...He(0),...He(4),...Qu(t.length),...t,...He(6),...He(1),...He(2)],t=[...He(3),...Qu(t.length),...t],Ee("esds",0,0,t)},Ln=i=>fe("wave",void 0,[D_(i),i.track.source._codec==="ac3"?fm(i):i.track.source._codec==="eac3"?pm(i):L_(i),fe("\0\0\0\0")]),D_=i=>fe("frma",[Pe(vm(i.track.source._codec,i.info.decoderConfig.codec,i.muxer.isQuickTime))]),L_=i=>{let{littleEndian:e}=Pt(i.track.source._codec);return fe("enda",[de(+e)])},O_=i=>{let e=i.info.numberOfChannels,t=312,n=i.info.sampleRate,r=0,s=0,o=new Uint8Array(0),a=i.info.decoderConfig?.description;if(a){S(a.byteLength>=18);let l=Le(a),c=Ja(l);e=c.outputChannelCount,t=c.preSkip,n=c.inputSampleRate,r=c.outputGain,s=c.channelMappingFamily,c.channelMappingTable&&(o=c.channelMappingTable)}return fe("dOps",[He(0),He(e),de(t),B(n),Qs(r),He(s),...o])},N_=i=>{let e=i.info.decoderConfig?.description;S(e);let t=Le(e);return Ee("dfLa",0,0,[...t.subarray(4)])},On=i=>{let{littleEndian:e,sampleSize:t}=Pt(i.track.source._codec),n=+e;return Ee("pcmC",0,0,[He(n),He(8*t)])},fm=i=>{S(i.info.primingPacket);let e=zp(i.info.primingPacket.data);if(!e)throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");let t=new Uint8Array(3),n=new Ne(t);return n.writeBits(2,e.fscod),n.writeBits(5,e.bsid),n.writeBits(3,e.bsmod),n.writeBits(3,e.acmod),n.writeBits(1,e.lfeon),n.writeBits(5,e.bitRateCode),n.writeBits(5,0),fe("dac3",[...t])},pm=i=>{S(i.info.primingPacket);let e=Hp(i.info.primingPacket.data);if(!e)throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let t=16;for(let o of e.substreams)t+=23,o.numDepSub>0?t+=9:t+=1;let n=Math.ceil(t/8),r=new Uint8Array(n),s=new Ne(r);s.writeBits(13,e.dataRate),s.writeBits(3,e.substreams.length-1);for(let o of e.substreams)s.writeBits(2,o.fscod),s.writeBits(5,o.bsid),s.writeBits(1,0),s.writeBits(1,0),s.writeBits(3,o.bsmod),s.writeBits(3,o.acmod),s.writeBits(1,o.lfeon),s.writeBits(3,0),s.writeBits(4,o.numDepSub),o.numDepSub>0?s.writeBits(9,o.chanLoc):s.writeBits(1,0);return fe("dec3",[...r])},U_=i=>{S(i.info.primingPacket);let e=Gp(i.info.primingPacket.data);if(!e)throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return fe("ddts",[...qp(e)])},k_=i=>{S(i.info.primingPacket);let e=i.info.primingPacket.data;if(kp("truehd",e)!=="key")throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");let t=tt(e),n=t.getUint32(8),r=t.getUint16(18)&32767;return fe("dmlp",[B(n),de(r<<1),B(0)])},z_=(i,e)=>fe(i,[Array(6).fill(0),de(1)],[f1[e.track.source._codec](e),rh(e)]),V_=i=>fe("vttC",[...Ke.encode(i.info.config.description)]),H_=i=>Ee("stts",0,0,[B(i.timeToSampleTable.length),i.timeToSampleTable.map(e=>[B(e.sampleCount),B(e.sampleDelta)])]),W_=i=>{if(i.samples.every(t=>t.type==="key"))return null;let e=[...i.samples.entries()].filter(([,t])=>t.type==="key");return Ee("stss",0,0,[B(e.length),e.map(([t])=>B(t+1))])},G_=i=>Ee("stsc",0,0,[B(i.compactlyCodedChunkTable.length),i.compactlyCodedChunkTable.map(e=>[B(e.firstChunk),B(e.samplesPerChunk),B(1)])]),q_=i=>{if(i.type==="audio"&&i.info.requiresPcmTransformation){let{sampleSize:e}=Pt(i.track.source._codec);return Ee("stsz",0,0,[B(e*i.info.numberOfChannels),B(i.samples.reduce((t,n)=>t+Ie(n.duration,i.timescale),0))])}return Ee("stsz",0,0,[B(0),B(i.samples.length),i.samples.map(e=>B(e.size))])},X_=i=>i.finalizedChunks.length>0&&Ze(i.finalizedChunks).offset>=2**32?Ee("co64",0,0,[B(i.finalizedChunks.length),i.finalizedChunks.map(e=>pn(e.offset))]):Ee("stco",0,0,[B(i.finalizedChunks.length),i.finalizedChunks.map(e=>B(e.offset))]),$_=i=>Ee("ctts",1,0,[B(i.compositionTimeOffsetTable.length),i.compositionTimeOffsetTable.map(e=>[B(e.sampleCount),fn(e.sampleCompositionTimeOffset)])]),Y_=i=>{if(S(i.compositionTimeOffsetTable.length>0),i.samples.length===0)return null;let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let o=0;o<i.compositionTimeOffsetTable.length;o++){let a=i.compositionTimeOffsetTable[o];e=Math.min(e,a.sampleCompositionTimeOffset),t=Math.max(t,a.sampleCompositionTimeOffset)}for(let o=0;o<i.samples.length;o++){let a=i.samples[o];n=Math.min(n,Ie(a.timestamp,i.timescale)),r=Math.max(r,Ie(a.timestamp+a.duration,i.timescale))}let s=Math.max(-e,0);return r>=2**31?null:Ee("cslg",0,0,[fn(s),fn(e),fn(t),fn(n),fn(r)])},mm=(i,e)=>{let t=[];for(let s of i)if(t.length===0)t.push({sampleCount:1,prerollSamples:s.prerollSamples});else{let o=t[t.length-1];o.prerollSamples===s.prerollSamples?o.sampleCount++:t.push({sampleCount:1,prerollSamples:s.prerollSamples})}let n=t.filter(s=>s.prerollSamples!==0);if(n.length===0)return[];let r=e?65537:1;return[Ee("sgpd",1,0,[Pe("roll"),B(2),B(n.length),...n.map(s=>Qs(s.prerollSamples))]),Ee("sbgp",0,0,[Pe("roll"),B(t.length),...t.map(s=>[B(s.sampleCount),B(s.prerollSamples!==0?r++:0)])])]},j_=i=>fe("mvex",void 0,i.map(Z_)),Z_=i=>Ee("trex",0,0,[B(i.track.id),B(1),B(0),B(0),B(0)]),sh=(i,e)=>fe("moof",void 0,[K_(i),...e.map(J_)]),K_=i=>Ee("mfhd",0,0,[B(i)]),gm=i=>{let e=0,t=0,n=0,r=0,s=i.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|n<<8|r},J_=i=>fe("traf",void 0,[Q_(i),e1(i),t1(i),...mm(i.currentChunk.samples,!0)]),Q_=i=>{S(i.currentChunk);let e=0;e|=8,e|=16,e|=32,e|=131072;let t=i.currentChunk.samples[1]??i.currentChunk.samples[0],n={duration:t.timescaleUnitsToNextSample,size:t.size,flags:gm(t)};return Ee("tfhd",0,e,[B(i.track.id),B(n.duration),B(n.size),B(n.flags)])},e1=i=>(S(i.currentChunk),Ee("tfdt",1,0,[pn(Ie(i.currentChunk.samples[0].decodeTimestamp,i.timescale))])),t1=i=>{S(i.currentChunk);let e=i.currentChunk.offset-i.currentChunk.moofOffset||0;S(pu(e));let t=i.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),n=i.currentChunk.samples.map(g=>g.size),r=i.currentChunk.samples.map(gm),s=i.currentChunk.samples.map(g=>Ie(g.timestamp-g.decodeTimestamp,i.timescale)),o=new Set(t),a=new Set(n),l=new Set(r),c=new Set(s),u=l.size===2&&r.lastIndexOf(r[0])===0,d=o.size>1,h=a.size>1,f=!u&&l.size>1,p=c.size>1||[...c].some(g=>g!==0),m=0;return m|=1,m|=4*+u,m|=256*+d,m|=512*+h,m|=1024*+f,m|=2048*+p,Ee("trun",1,m,[B(i.currentChunk.samples.length),fn(e),u?B(r[0]):[],i.currentChunk.samples.map((g,y)=>[d?B(t[y]):[],h?B(n[y]):[],f?B(r[y]):[],p?fn(s[y]):[]])])},ym=i=>fe("mfra",void 0,[...i.map(n1),i1()]),n1=i=>Ee("tfra",1,0,[B(i.track.id),B(63),B(i.tfraEntries.length),i.tfraEntries.map(t=>[pn(Ie(t.timestamp,i.timescale)),pn(t.moofOffset),B(t.trafIndex+1),B(1),B(t.sampleIndex+1)])]),i1=()=>Ee("mfro",0,0,[B(0)]),xm=()=>fe("vtte"),bm=(i,e,t,n,r)=>fe("vttc",void 0,[r!==null?fe("vsid",[fn(r)]):null,t!==null?fe("iden",[...Ke.encode(t)]):null,e!==null?fe("ctim",[...Ke.encode(Qa(e))]):null,n!==null?fe("sttg",[...Ke.encode(n)]):null,fe("payl",[...Ke.encode(i)])]),_m=i=>fe("vtta",[...Ke.encode(i)]),r1=i=>{let e=[],t=i.format._options.metadataFormat??"auto",n=i.output._metadataTags;if(t==="mdir"||t==="auto"&&!i.isQuickTime){let r=a1(n);r&&e.push(r)}else if(t==="mdta"){let r=l1(n);r&&e.push(r)}else(t==="udta"||t==="auto"&&i.isQuickTime)&&s1(e,i.output._metadataTags);return e.length===0?null:fe("udta",void 0,e)},s1=(i,e)=>{for(let{key:t,value:n}of Ar(e))switch(t){case"title":i.push(Nn("\xA9nam",n));break;case"description":i.push(Nn("\xA9des",n));break;case"artist":i.push(Nn("\xA9ART",n));break;case"album":i.push(Nn("\xA9alb",n));break;case"albumArtist":i.push(Nn("albr",n));break;case"genre":i.push(Nn("\xA9gen",n));break;case"date":i.push(Nn("\xA9day",n.toISOString().slice(0,10)));break;case"comment":i.push(Nn("\xA9cmt",n));break;case"lyrics":i.push(Nn("\xA9lyr",n));break;case"raw":break;case"creationTime":break;case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:nt(t)}if(e.raw)for(let t in e.raw){let n=e.raw[t];n==null||t.length!==4||i.some(r=>r.type===t)||(typeof n=="string"?i.push(Nn(t,n)):n instanceof Uint8Array&&i.push(fe(t,Array.from(n))))}},Nn=(i,e)=>{let t=Ke.encode(e);return fe(i,[de(t.length),de(Sm("und")),Array.from(t)])},am={"image/jpeg":13,"image/png":14,"image/bmp":27},o1=new Set(["HMMT","loci","chpl"]),wm=(i,e)=>{let t=[];for(let{key:n,value:r}of Ar(i))switch(n){case"title":t.push({key:e?"title":"\xA9nam",value:dn(r)});break;case"description":t.push({key:e?"description":"\xA9des",value:dn(r)});break;case"artist":t.push({key:e?"artist":"\xA9ART",value:dn(r)});break;case"album":t.push({key:e?"album":"\xA9alb",value:dn(r)});break;case"albumArtist":t.push({key:e?"album_artist":"aART",value:dn(r)});break;case"comment":t.push({key:e?"comment":"\xA9cmt",value:dn(r)});break;case"genre":t.push({key:e?"genre":"\xA9gen",value:dn(r)});break;case"beatsPerMinute":e||t.push({key:"tmpo",value:fe("data",[B(21),B(0),de(r)])});break;case"lyrics":t.push({key:e?"lyrics":"\xA9lyr",value:dn(r)});break;case"date":t.push({key:e?"date":"\xA9day",value:dn(r.toISOString().slice(0,10))});break;case"images":for(let s of r)s.kind==="coverFront"&&t.push({key:"covr",value:fe("data",[B(am[s.mimeType]??0),B(0),Array.from(s.data)])});break;case"trackNumber":if(e){let s=i.tracksTotal!==void 0?`${r}/${i.tracksTotal}`:r.toString();t.push({key:"track",value:dn(s)})}else t.push({key:"trkn",value:fe("data",[B(0),B(0),de(0),de(r),de(i.tracksTotal??0),de(0)])});break;case"discNumber":e||t.push({key:"disk",value:fe("data",[B(0),B(0),de(0),de(r),de(i.discsTotal??0),de(0)])});break;case"tracksTotal":case"discsTotal":break;case"raw":break;case"creationTime":break;default:nt(n)}if(i.raw)for(let n in i.raw){let r=i.raw[n];r==null||!e&&(n.length!==4||o1.has(n))||t.some(s=>s.key===n)||(typeof r=="string"?t.push({key:n,value:dn(r)}):r instanceof Uint8Array?t.push({key:n,value:fe("data",[B(0),B(0),Array.from(r)])}):r instanceof Fs&&t.push({key:n,value:fe("data",[B(am[r.mimeType]??0),B(0),Array.from(r.data)])}))}return t},a1=i=>{let e=wm(i,!1);return e.length===0?null:Ee("meta",0,0,void 0,[ih(!1,"mdir","","appl"),fe("ilst",void 0,e.map(t=>fe(t.key,void 0,[t.value])))])},l1=i=>{let e=wm(i,!0);return e.length===0?null:fe("meta",void 0,[ih(!1,"mdta",""),Ee("keys",0,0,[B(e.length)],e.map(t=>fe("mdta",[...Ke.encode(t.key)]))),fe("ilst",void 0,e.map((t,n)=>{let r=String.fromCharCode(...B(n+1));return fe(r,void 0,[t.value])}))])},dn=i=>fe("data",[B(1),B(0),...Ke.encode(i)]),c1=(i,e)=>{switch(i){case"avc":return e.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return e}},u1={avc:R_,hevc:P_,vp8:om,vp9:om,av1:I_,prores:null},vm=(i,e,t)=>{switch(i){case"aac":return"mp4a";case"mp3":return t?".mp3":"mp4a";case"opus":return"Opus";case"vorbis":return"mp4a";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return e;case"truehd":return"mlpa"}if(t)switch(i){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":return"in24";case"pcm-s24be":return"in24";case"pcm-s32":return"in32";case"pcm-s32be":return"in32";case"pcm-f32":return"fl32";case"pcm-f32be":return"fl32";case"pcm-f64":return"fl64";case"pcm-f64be":return"fl64"}else switch(i){case"pcm-s16":return"ipcm";case"pcm-s16be":return"ipcm";case"pcm-s24":return"ipcm";case"pcm-s24be":return"ipcm";case"pcm-s32":return"ipcm";case"pcm-s32be":return"ipcm";case"pcm-f32":return"fpcm";case"pcm-f32be":return"fpcm";case"pcm-f64":return"fpcm";case"pcm-f64be":return"fpcm"}},h1=(i,e)=>{switch(i){case"aac":return eh;case"mp3":return e?null:eh;case"opus":return O_;case"vorbis":return eh;case"flac":return N_;case"ac3":return e?Ln:fm;case"eac3":return e?Ln:pm;case"dts":return U_;case"truehd":return k_}if(e)switch(i){case"pcm-s24":return Ln;case"pcm-s24be":return Ln;case"pcm-s32":return Ln;case"pcm-s32be":return Ln;case"pcm-f32":return Ln;case"pcm-f32be":return Ln;case"pcm-f64":return Ln;case"pcm-f64be":return Ln}else switch(i){case"pcm-s16":return On;case"pcm-s16be":return On;case"pcm-s24":return On;case"pcm-s24be":return On;case"pcm-s32":return On;case"pcm-s32be":return On;case"pcm-f32":return On;case"pcm-f32be":return On;case"pcm-f64":return On;case"pcm-f64be":return On}return null},d1={webvtt:"wvtt"},f1={webvtt:V_},Sm=i=>{S(i.length===3);let e=0;for(let t=0;t<3;t++)e<<=5,e+=i.charCodeAt(t)-96;return e}});var Xi,ah=ye(()=>{et();Xi=class{constructor(e,t){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,e._writerAcquired)throw new Error("Can't have multiple Writers for the same Target.");if(e._closed)throw new Error("Can't create a Writer for a Target that has already been closed.");this.target=e,e._setMonotonicity(t),e._writerAcquired=!0}start(){S(!this.started),this.target._start(),this.started=!0}write(e){S(this.started&&!this.finalized),this.maybeTrackWrites(e),this.target._write(e,this.pos),this.pos+=e.byteLength}seek(e){this.pos=e}getPos(){return this.pos}async flush(){return S(this.started&&!this.finalized),this.target._flush()}async finalize(){S(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(e){if(!this.trackedWrites)return;let t=this.getPos();if(t<this.trackedStart){if(t+e.byteLength<=this.trackedStart)return;e=e.subarray(this.trackedStart-t),t=this.trackedStart}let n=t+e.byteLength-this.trackedStart,r=this.trackedWrites.byteLength;for(;r<n;)r*=2;if(r!==this.trackedWrites.byteLength){let s=new Uint8Array(r);s.set(this.trackedWrites,0),this.trackedWrites=s}this.trackedWrites.set(e,t-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,t+e.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(2**10),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");let t={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,t}}});var Et,lh,ch,$i,p1,m1,to,sl,Yi,ol=ye(()=>{et();Et=class extends yi{constructor(){super(...arguments),this._writerAcquired=!1,this._closed=!1,this._monotonicity=null,this.onwrite=null}_close(){return this._closed=!0,this._release()}_setMonotonicity(e){this._monotonicity!==!1&&(this._monotonicity=e)}_dispatchWrite(e,t){this.onwrite?.(e,t),this._emit("write",{start:e,end:t})}slice(e){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");return new sl(this,e)}},lh=2**16,ch=2**32,$i=class extends Et{constructor(e={}){if(super(),this.buffer=null,this._maxPos=0,!e||typeof e!="object")throw new TypeError("BufferTarget options, when provided, must be an object.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=e,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(lh,{maxByteLength:ch})}catch{this._buffer=new ArrayBuffer(lh),this._supportsResize=!1}else this._buffer=new ArrayBuffer(lh);this._bytes=new Uint8Array(this._buffer)}_ensureSize(e){S(this._buffer),S(this._bytes);let t=this._buffer.byteLength;for(;t<e;)t*=2;if(t!==this._buffer.byteLength){if(t>ch)throw new Error(`ArrayBuffer exceeded maximum size of ${ch} bytes. Please consider using another target.`);if(this._supportsResize)this._buffer.resize(t);else{let n=new ArrayBuffer(t),r=new Uint8Array(n);r.set(this._bytes,0),this._buffer=n,this._bytes=r}}}_start(){}_write(e,t){S(this._bytes),this._ensureSize(t+e.byteLength),this._bytes.set(e,t),this._maxPos=Math.max(this._maxPos,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){}async _finalize(){S(this._buffer),"transferToFixedLength"in this._buffer?this.buffer=this._buffer.transferToFixedLength(this._maxPos):this.buffer=this._buffer.slice(0,this._maxPos),this._buffer=null,this._bytes=null,this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _release(){}_getSlice(e,t){return S(this._bytes),this._bytes.slice(e,t)}},p1=2**24,m1=2,to=class extends Et{constructor(e,t={}){if(super(),this._sections=[],this._lastWriteEnd=0,this._lastFlushEnd=0,this._streamWriter=null,this._writeError=null,this._chunks=[],!(e instanceof WritableStream))throw new TypeError("StreamTarget requires a WritableStream instance.");if(t!=null&&typeof t!="object")throw new TypeError("StreamTarget options, when provided, must be an object.");if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");this._writable=e,this._options=t,this._chunked=t.chunked??!1,this._chunkSize=t.chunkSize??p1}_start(){this._streamWriter=this._writable.getWriter()}_write(e,t){if(t>this._lastWriteEnd){let n=t-this._lastWriteEnd;this._write(new Uint8Array(n),this._lastWriteEnd)}this._sections.push({data:e.slice(),start:t}),this._lastWriteEnd=Math.max(this._lastWriteEnd,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){if(this._writeError!==null)throw this._writeError;if(S(this._streamWriter),this._sections.length===0)return;let e=[],t=[...this._sections].sort((n,r)=>n.start-r.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let n=1;n<t.length;n++){let r=e[e.length-1],s=t[n];s.start<=r.start+r.size?r.size=Math.max(r.size,s.start+s.data.byteLength-r.start):e.push({start:s.start,size:s.data.byteLength})}for(let n of e){n.data=new Uint8Array(n.size);for(let r of this._sections)n.start<=r.start&&r.start<n.start+n.size&&n.data.set(r.data,r.start-n.start);if(this._streamWriter.desiredSize!==null&&this._streamWriter.desiredSize<=0&&await this._streamWriter.ready,this._chunked)this._writeDataIntoChunks(n.data,n.start),this._tryToFlushChunks();else{if(this._monotonicity===!0&&n.start!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");this._streamWriter.write({type:"write",data:n.data,position:n.start}).catch(r=>{this._writeError??=r}),this._lastFlushEnd=n.start+n.data.byteLength}}this._sections.length=0}_writeDataIntoChunks(e,t){for(;;){let n=this._chunks.findIndex(l=>l.start<=t&&t<l.start+this._chunkSize);n===-1&&(n=this._createChunk(t));let r=this._chunks[n],s=t-r.start,o=e.subarray(0,Math.min(this._chunkSize-s,e.byteLength));r.data.set(o,s);let a={start:s,end:s+o.byteLength};if(this._insertSectionIntoChunk(r,a),r.written[0].start===0&&r.written[0].end===this._chunkSize&&(r.shouldFlush=!0),this._chunks.length>m1){for(let l=0;l<this._chunks.length-1;l++)this._chunks[l].shouldFlush=!0;this._tryToFlushChunks()}if(o.byteLength===e.byteLength)break;e=e.subarray(o.byteLength),t+=o.byteLength}}_insertSectionIntoChunk(e,t){let n=0,r=e.written.length-1,s=-1;for(;n<=r;){let o=Math.floor(n+(r-n+1)/2);e.written[o].start<=t.start?(n=o+1,s=o):r=o-1}for(e.written.splice(s+1,0,t),(s===-1||e.written[s].end<t.start)&&s++;s<e.written.length-1&&e.written[s].end>=e.written[s+1].start;)e.written[s].end=Math.max(e.written[s].end,e.written[s+1].end),e.written.splice(s+1,1)}_createChunk(e){let n={start:Math.floor(e/this._chunkSize)*this._chunkSize,data:new Uint8Array(this._chunkSize),written:[],shouldFlush:!1};return this._chunks.push(n),this._chunks.sort((r,s)=>r.start-s.start),this._chunks.indexOf(n)}_tryToFlushChunks(e=!1){S(this._streamWriter);for(let t=0;t<this._chunks.length;t++){let n=this._chunks[t];if(!(!n.shouldFlush&&!e)){for(let r of n.written){let s=n.start+r.start;if(this._monotonicity===!0&&s!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");let o=r.start!==0||r.end!==n.data.byteLength,a;o&&jn()?a=n.data.slice(r.start,r.end):a=n.data.subarray(r.start,r.end),this._streamWriter.write({type:"write",data:a,position:s}).catch(l=>{this._writeError??=l}),this._lastFlushEnd=n.start+r.end}this._chunks.splice(t--,1)}}}async _finalize(){if(this._chunked&&this._tryToFlushChunks(!0),this._writeError!==null)throw this._writeError;S(this._streamWriter),await this._streamWriter.ready,await this._streamWriter.close(),this._emit("finalized")}async _release(){let e=this._streamWriter??this._writable.getWriter();e.desiredSize!==null&&await e.close()}},sl=class extends Et{constructor(e,t){super(),this._baseTarget=e,this._offset=t}_start(){}_write(e,t){this._baseTarget._write(e,this._offset+t),this._dispatchWrite(t,t+e.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _release(){}_setMonotonicity(e){super._setMonotonicity(e),this._baseTarget._setMonotonicity(e)}},Yi=class{constructor(e,t){if(this.rootPath=e,this.getTarget=t,typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof t!="function")throw new TypeError("getTarget must be a function.")}}});var It,Tm,Mm,Ie,qi,al,oh=ye(()=>{Am();Ku();ah();ol();et();no();el();Rr();Qn();ku();Pr();Xs();Hf();Tu();It=57600,Tm=.5,Mm=i=>{let e={},t=i.track;return t.metadata.name!==void 0&&(e.name=t.metadata.name),e},Ie=(i,e,t=!0)=>{let n=i*e;return t?Math.round(n):n},qi=i=>{if(i.samples.length===0)return 0;let e=1/0,t=-1/0;for(let n=0;n<i.samples.length;n++){let r=i.samples[n];r.timestamp<e&&(e=r.timestamp),r.timestamp+r.duration>t&&(t=r.timestamp+r.duration)}return e===1/0?0:t-e},al=class extends qr{constructor(e,t){super(e),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new $i,this.auxWriter=new Xi(this.auxTarget,!1),this.auxBoxWriter=new Gi(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=xi(),this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=t,this.formatOptions={...t._options},this.isQuickTime=t instanceof Yr,this.isCmaf=t instanceof $r,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(t instanceof $r?1/0:1),this.auxWriter.start()}async start(){let e=await this.mutex.acquire();try{let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime;if(this.creationTime=t?Math.floor(t.getTime()/1e3)+zf:0,t&&this.creationTime<=0)throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter(r=>this.formatOptions.fastStart!==void 0?this.formatOptions.fastStart==="in-memory"||this.formatOptions.fastStart==="fragmented":r instanceof $i),this.boxWriter=new Gi(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof $i?"in-memory":!1),this.isFragmented=this.fastStart==="fragmented"),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");let r=await this.output._getInitTarget(),s=new Xi(r,!0);s.start(),this.initWriter=s,this.initBoxWriter=new Gi(s)}let n=this.output.tracks.some(r=>r.isVideoTrack()&&r.source._codec==="avc");{let r=this.initBoxWriter??this.boxWriter;if(S(r),this.formatOptions.onFtyp&&r.writer.startTrackingWrites(),r.writeBox(hm({isQuickTime:this.isQuickTime,holdsAvc:n,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){let{data:s,start:o}=r.writer.stopTrackingWrites();this.formatOptions.onFtyp(s,o)}this.ftypSize=r.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if(this.fastStart!=="in-memory")if(this.fastStart==="reserve")for(let r of this.output.tracks){if(r.metadata.maximumPacketCount===void 0)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");if(r.metadata.maximumPacketCount>2**32-1)throw new Error(`Track #${r.id} has a maximumPacketCount of ${r.metadata.maximumPacketCount}, which exceeds the maximum of ${2**32-1} packets per track that a non-fragmented file can hold.`)}else this.isFragmented||(S(this.writer),S(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=eo(!0),this.boxWriter.writeBox(this.mdat));await this.writer?.flush();for(let r of this.output.tracks)r.isVideoTrack()&&r.metadata.decoderConfig?this.getVideoTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig}):r.isAudioTrack()&&r.metadata.decoderConfig&&this.getAudioTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig})}finally{e()}}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Vf({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,n){let r=this.trackDatas.find(f=>f.track===e);if(r)return r;Wr(n,e.source._codec),S(n),S(n.decoderConfig);let s={...n.decoderConfig};S(s.codedWidth!==void 0),S(s.codedHeight!==void 0);let o=!1;if(e.source._codec==="avc"&&!s.description){if(!t)throw new Error("No AVC description provided; you must therefore provide a priming packet.");let f=ja(t.data);if(!f)throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");s.description=Za(f),o=!0}else if(e.source._codec==="hevc"&&!s.description){if(!t)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");let f=Ka(t.data);if(!f)throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");s.description=Fp(f),o=!0}let a=mf(1/(e.metadata.frameRate??It),1e6).den,l=s.displayAspectWidth,c=s.displayAspectHeight,u=l===void 0||c===void 0?{num:1,den:1}:Mr({num:l*s.codedHeight,den:c*s.codedWidth}),d=s.codec==="ap4h"||s.codec==="ap4x",h={muxer:this,track:e,type:"video",info:{width:s.codedWidth,height:s.codedHeight,pixelAspectRatio:u,decoderConfig:s,requiresAnnexBTransformation:o,hasAlphaChannel:d},timescale:a,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(h),this.trackDatas.sort((f,p)=>f.track.id-p.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),h}getAudioTrackData(e,t,n){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;Gr(n,e.source._codec),S(n),S(n.decoderConfig);let s={...n.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=Nr(Dn.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?vi:Or,h=Cr(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=Ls(u)}else c=Tr[l.channelConfiguration];s.description=Er({objectType:l.objectType,outputSampleRate:Pn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}if(!t){if(e.source._codec==="ac3"||e.source._codec==="eac3")throw new Error("AC-3/E-AC-3 require a priming packet.");if(e.source._codec==="dts")throw new Error("DTS requires a priming packet.");if(e.source._codec==="truehd")throw new Error("TrueHD requires a priming packet.")}let a={muxer:this,track:e,type:"audio",info:{numberOfChannels:n.decoderConfig.numberOfChannels,sampleRate:n.decoderConfig.sampleRate,decoderConfig:s,requiresPcmTransformation:!this.isFragmented&&it.includes(e.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:o,primingPacket:t,pendingEac3Packets:[],preroll:{packetCount:0,accumulatedAudioSamples:0,audioSampleDurationHistory:[]}},timescale:s.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let n=this.trackDatas.find(s=>s.track===e);if(n)return n;rl(t),S(t),S(t.config);let r={muxer:this,track:e,type:"subtitle",info:{config:t.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,n){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,n),o=t.data;if(s.info.requiresAnnexBTransformation){let l=[...Ur(o)].map(c=>o.subarray(c.offset,c.offset+c.length));if(l.length===0)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");o=Ep(l,4)}this.validateTimestamp(s.track,t.timestamp,t.type==="key");let a=this.createSampleForTrack(s,o,t.timestamp,t.duration,t.type,0);await this.registerSample(s,a)}finally{r()}}async addEncodedAudioPacket(e,t,n){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,n),o=t.data;if(s.info.requiresAdtsStripping){let h=Nr(Dn.tempFromBytes(o));if(!h)throw new Error("Expected ADTS frame, didn't get one.");let f=h.crcCheck===null?vi:Or;if(o=o.subarray(f),h.channelConfiguration===0){let p=Cr(o);p&&(o=o.subarray(p.size))}}if(this.validateTimestamp(s.track,t.timestamp,t.type==="key"),e.source._codec==="eac3"){let h=Wp(o),f=h?h.reduce((g,y)=>g+y.blockCount,0):6,p=s.info.pendingEac3Packets,m=p.reduce((g,y)=>g+y.blockCount,0)+f;if(m>6)throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");p.push({packet:t,blockCount:f}),m===6&&await this.writePendingEac3Packets(s);return}let a=t.timestamp,l=t.duration;if(s.info.requiresPcmTransformation){let f=Pt(s.info.decoderConfig.codec).sampleSize*s.info.numberOfChannels;if(l=o.byteLength/f/s.info.sampleRate,s.info.expectedNextPcmPacketTimestamp!==null){let p=a-s.info.expectedNextPcmPacketTimestamp;if(p<.01)a=s.info.expectedNextPcmPacketTimestamp;else{let m=await this.padWithSilence(s,s.info.expectedNextPcmPacketTimestamp,p);a=s.info.expectedNextPcmPacketTimestamp+m}}s.info.expectedNextPcmPacketTimestamp=a+l}let{preroll:c}=s.info,u=0;if(e.source._codec==="aac"||e.source._codec==="vorbis")u=-Math.min(1,c.packetCount);else if(e.source._codec==="mp3")u=-Math.min(2,c.packetCount);else if(e.source._codec==="opus"){let h=Math.round(ju*$s);u=-c.audioSampleDurationHistory.length;let f=Np(o);for(c.accumulatedAudioSamples+=f.durationInSamples,c.audioSampleDurationHistory.push(f.durationInSamples);c.accumulatedAudioSamples-c.audioSampleDurationHistory[0]>=h;)c.accumulatedAudioSamples-=c.audioSampleDurationHistory.shift(),S(c.audioSampleDurationHistory.length>0)}c.packetCount++;let d=this.createSampleForTrack(s,o,a,l,t.type,u);await this.registerSample(s,d)}finally{r()}}async padWithSilence(e,t,n){let r=Ie(n,e.timescale),{sampleSize:s,silentValue:o}=Pt(e.info.decoderConfig.codec),a=s*e.info.numberOfChannels,l=new Uint8Array(a*Math.min(r,e.timescale)).fill(o);for(let c=0;c<r;c+=e.timescale){let u=Math.min(r-c,e.timescale),d=this.createSampleForTrack(e,l.subarray(0,a*u),t+c/e.timescale,u/e.timescale,"key",0);await this.registerSample(e,d)}return r/e.timescale}async addSubtitleCue(e,t,n){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,n);if(this.validateTimestamp(s.track,t.timestamp,!0),e.source._codec==="webvtt"){let o=Ie(t.timestamp,s.timescale)/s.timescale,a=Ie(t.timestamp+t.duration,s.timescale)/s.timescale;a>o&&s.cueQueue.push({cue:t,start:o,end:a}),await this.processWebVTTCues(s,o)}}finally{r()}}async processWebVTTCues(e,t){for(;e.cueQueue.length>0;){e.lastCueEndTimestamp??=Math.min(0,e.cueQueue[0].start);let n=new Set([]);for(let{start:c,end:u}of e.cueQueue)S(c<=t),S(e.lastCueEndTimestamp<=u),n.add(Math.max(c,e.lastCueEndTimestamp)),n.add(u);let r=[...n].sort((c,u)=>c-u),s=r[0],o=r[1]??s;if(t<o)break;if(e.lastCueEndTimestamp<s){this.auxWriter.seek(0);let c=xm();this.auxBoxWriter.writeBox(c);let u=this.auxTarget._getSlice(0,this.auxWriter.getPos()),d=this.createSampleForTrack(e,u,e.lastCueEndTimestamp,s-e.lastCueEndTimestamp,"key",0);await this.registerSample(e,d),e.lastCueEndTimestamp=s}this.auxWriter.seek(0);for(let c=0;c<e.cueQueue.length;c++){let{cue:u,start:d,end:h}=e.cueQueue[c];if(d>=o)break;kr.lastIndex=0;let f=kr.test(u.text),p=e.cueToSourceId.get(u);if(p===void 0&&o<h&&(p=e.nextSourceId++,e.cueToSourceId.set(u,p)),u.notes){let g=_m(u.notes);this.auxBoxWriter.writeBox(g)}let m=bm(u.text,f?s:null,u.identifier??null,u.settings??null,p??null);this.auxBoxWriter.writeBox(m),h===o&&e.cueQueue.splice(c--,1)}let a=this.auxTarget._getSlice(0,this.auxWriter.getPos()),l=this.createSampleForTrack(e,a,s,o-s,"key",0);await this.registerSample(e,l),e.lastCueEndTimestamp=o}}createSampleForTrack(e,t,n,r,s,o){return{timestamp:n,decodeTimestamp:n,duration:r,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:Ie(r,e.timescale),prerollSamples:o}}processTimestamps(e,t){if(e.timestampProcessingQueue.length===0)return;if(e.type==="audio"&&e.info.requiresPcmTransformation){S(!this.isFragmented),e.startTimestampOffset??=e.timestampProcessingQueue[0].timestamp;let l=0;for(let c=0;c<e.timestampProcessingQueue.length;c++){let u=e.timestampProcessingQueue[c],d=Ie(u.duration,e.timescale);l+=d}if(e.timeToSampleTable.length===0)e.timeToSampleTable.push({sampleCount:l,sampleDelta:1});else{let c=Ze(e.timeToSampleTable);c.sampleCount+=l}e.timestampProcessingQueue.length=0;return}let n=e.timestampProcessingQueue,r=n.map(l=>l.timestamp).sort((l,c)=>l-c),s=Ie(r[0],e.timescale);this.isFragmented?e.startTimestampOffset??=Math.min(r[0],0):e.startTimestampOffset??=r[0];let o;e.lastTimescaleUnits===null?o=s:(S(e.lastSample),o=Math.round(e.lastTimescaleUnits)+e.lastSample.timescaleUnitsToNextSample);let a=0;for(let l=0;l<n.length;l++){let c=n[l],u=o+Ie(r[l],e.timescale)-s;c.decodeTimestamp=u/e.timescale;let d=Ie(c.timestamp,e.timescale)-u,h=Ie(c.duration,e.timescale);if(e.lastTimescaleUnits!==null){S(e.lastSample);let f=Ie(c.decodeTimestamp,e.timescale,!1),p=Math.round(f-e.lastTimescaleUnits);if(S(p>=0),e.lastTimescaleUnits+=p,e.lastSample.timescaleUnitsToNextSample=p,a=p,!this.isFragmented){let m=Ze(e.timeToSampleTable);if(S(m),m.sampleCount===1){m.sampleDelta=p;let y=e.timeToSampleTable[e.timeToSampleTable.length-2];y&&y.sampleDelta===p&&(y.sampleCount++,e.timeToSampleTable.pop(),m=y)}else m.sampleDelta!==p&&(m.sampleCount--,e.timeToSampleTable.push(m={sampleCount:1,sampleDelta:p}));m.sampleDelta===h?m.sampleCount++:e.timeToSampleTable.push({sampleCount:1,sampleDelta:h});let g=Ze(e.compositionTimeOffsetTable);S(g),g.sampleCompositionTimeOffset===d?g.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d})}}else e.lastTimescaleUnits=Ie(c.decodeTimestamp,e.timescale,!1),this.isFragmented||(e.timeToSampleTable.push({sampleCount:1,sampleDelta:h}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d}));e.lastSample=c}if(e.timestampProcessingQueue.length=0,S(e.lastSample),S(e.lastTimescaleUnits!==null),t){let c=Ie(t.timestamp,e.timescale)-Math.round(e.lastTimescaleUnits);e.lastSample.timescaleUnitsToNextSample=c>0?c:a}}async registerSample(e,t){t.type==="key"&&this.processTimestamps(e,t),e.timestampProcessingQueue.push(t),e.sampleQueue.push(t),await this.interleaveSamples()}async addSampleToTrack(e,t){if(!this.isFragmented&&(e.samples.push(t),this.fastStart==="reserve")){let r=e.track.metadata.maximumPacketCount;if(S(r!==void 0),e.samples.length>r)throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${r}). Either add fewer packets or increase the maximum packet count.`)}let n=!1;if(!e.currentChunk)n=!0;else{e.currentChunk.startTimestamp=Math.min(e.currentChunk.startTimestamp,t.timestamp);let r=t.timestamp-e.currentChunk.startTimestamp;if(this.isFragmented){let s=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.sampleQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),o=this.wroteFragmentedHeader||this.trackDatas.every(a=>a.startTimestampOffset!==null||this.closedTracks.has(a.track));r>=this.minimumFragmentDuration&&s&&t.timestamp>this.maxWrittenTimestamp&&o&&(n=!0,await this.finalizeFragment())}else n=r>=Tm}if(n){if(!this.isFragmented){let r=this.trackDatas.filter(s=>s.currentChunk&&t.timestamp-s.currentChunk.startTimestamp>=Tm).sort((s,o)=>s.currentChunk.startTimestamp-o.currentChunk.startTimestamp);for(let s of r)await this.finalizeCurrentChunk(s)}e.currentChunk={startTimestamp:t.timestamp,samples:[],offset:null,moofOffset:null}}S(e.currentChunk),e.currentChunk.samples.push(t),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,t.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,t.timestamp+t.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,t.timestamp))}async finalizeCurrentChunk(e){S(!this.isFragmented),S(this.writer);let t=e.currentChunk;S(t),e.currentChunk=null,e.finalizedChunks.push(t);let n=t.samples.length;if(e.type==="audio"&&e.info.requiresPcmTransformation&&(n=t.samples.reduce((r,s)=>r+Ie(s.duration,e.timescale),0)),(e.compactlyCodedChunkTable.length===0||Ze(e.compactlyCodedChunkTable).samplesPerChunk!==n)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:n}),this.fastStart==="in-memory"){t.offset=0,this.finalizedChunks.push(t);return}t.offset=this.writer.getPos();for(let r of t.samples)S(r.data),this.writer.write(r.data),r.data=null;t.samples.length=0,await this.writer.flush()}async interleaveSamples(e=!1){if(!(!e&&!this.allTracksAreKnown())){this.fastStart==="reserve"&&!this.mdat&&await this.createFastStartReserveMdat();e:for(;;){let t=null,n=1/0;for(let s of this.trackDatas){if(!e&&s.sampleQueue.length===0&&!this.closedTracks.has(s.track))break e;s.sampleQueue.length>0&&s.sampleQueue[0].timestamp<n&&(t=s,n=s.sampleQueue[0].timestamp)}if(!t)break;let r=t.sampleQueue.shift();await this.addSampleToTrack(t,r)}}}async finalizeFragment(e=!this.isCmaf){if(S(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;let f=this.initBoxWriter??this.boxWriter;S(f),this.formatOptions.onMoov&&f.writer.startTrackingWrites(),this.ensureOneEnabledTrack();let p=Xr(this);if(f.writeBox(p),this.formatOptions.onMoov){let{data:m,start:g}=f.writer.stopTrackingWrites();this.formatOptions.onMoov(m,g)}if(this.isCmaf){S(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Gi(this.writer);let m=this.boxWriter.measureBox(th()),g=this.boxWriter.measureBox(nh(this,0));this.segmentHeaderSize=m+g,this.writer.seek(this.segmentHeaderSize)}}S(this.writer),S(this.boxWriter);let t=this.trackDatas.filter(f=>f.currentChunk);if(t.length===0){e&&await this.writer.flush();return}let n=this.nextFragmentNumber++,r=sh(n,t),s=this.writer.getPos(),o=s+this.boxWriter.measureBox(r),a=o+Os,l=1/0;for(let f=0;f<t.length;f++){let p=t[f];S(p.currentChunk),S(p.startTimestampOffset!==null),l=Math.min(l,p.currentChunk.startTimestamp),p.currentChunk.offset=a,p.currentChunk.moofOffset=s,p.currentChunk.startTimestamp-=p.startTimestampOffset;for(let m of p.currentChunk.samples)a+=m.size,m.timestamp-=p.startTimestampOffset,m.decodeTimestamp-=p.startTimestampOffset}let c=a-o,u=c>=2**32;if(u){for(let f of t)f.currentChunk.offset+=Da-Os;c+=Da-Os}if(Ze(t).currentChunk.offset-s>=2**31)throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");this.formatOptions.onMoof&&this.writer.startTrackingWrites();let d=sh(n,t);if(this.boxWriter.writeBox(d),this.formatOptions.onMoof){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(f,p,l)}S(this.writer.getPos()===o),this.formatOptions.onMdat&&this.writer.startTrackingWrites();let h=eo(u);h.size=c,this.boxWriter.writeBox(h),this.writer.seek(o+(u?Da:Os));for(let f of t)for(let p of f.currentChunk.samples)this.writer.write(p.data),p.data=null;if(this.formatOptions.onMdat){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(f,p)}for(let f=0;f<t.length;f++){let p=t[f];if(S(p.currentChunk),!this.isCmaf){let m=p.currentChunk.samples.findIndex(g=>g.type==="key");m!==-1&&p.tfraEntries.push({timestamp:p.currentChunk.samples[m].timestamp,moofOffset:s,trafIndex:f,sampleIndex:m})}p.currentChunk=null}e&&await this.writer.flush()}async createFastStartReserveMdat(){S(this.writer),S(this.boxWriter),this.ensureOneEnabledTrack();let e=Xr(this),n=this.boxWriter.measureBox(e)+this.computeSampleTableSizeUpperBound()+4096;S(this.ftypSize!==null),this.writer.seek(this.ftypSize+n),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=eo(!0),this.boxWriter.writeBox(this.mdat)}computeSampleTableSizeUpperBound(){S(this.fastStart==="reserve");let e=0;for(let t of this.trackDatas){let n=t.track.metadata.maximumPacketCount;S(n!==void 0),e+=8*Math.ceil(2/3*n),e+=4*n,e+=8*Math.ceil(2/3*n),e+=12*Math.ceil(2/3*n),e+=4*n,e+=8*n,t.type==="audio"&&(e+=2*n,e+=8*n)}return e}async onTrackClose(e){let t=await this.mutex.acquire();try{let n=this.trackDatas.find(r=>r.track===e);n?.type==="subtitle"&&e.source._codec==="webvtt"&&await this.processWebVTTCues(n,1/0),n?.type==="audio"&&n.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(n),this.closedTracks.add(e),n&&this.processTimestamps(n),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveSamples()}finally{t()}}ensureOneEnabledTrack(){for(let e of["video","audio","subtitle"]){let t=this.trackDatas.filter(r=>r.type===e);if(t.length===0)continue;if(!t.some(r=>r.track.metadata.disposition?.default!==!1)){let r=t[0];r.track.metadata.disposition={...r.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){S(this.isFragmented);let e=await this.mutex.acquire();try{for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),this.processTimestamps(t);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{e()}}async writePendingEac3Packets(e){let t=e.info.pendingEac3Packets.map(o=>o.packet);e.info.pendingEac3Packets.length=0;let n=t[0].data;if(t.length>1){n=new Uint8Array(t.reduce((a,l)=>a+l.data.byteLength,0));let o=0;for(let a of t)n.set(a.data,o),o+=a.data.byteLength}let r=t.reduce((o,a)=>o+a.duration,0),s=this.createSampleForTrack(e,n,t[0].timestamp,r,"key",0);await this.registerSample(e,s)}async finalize(){let e=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack();for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),t.type==="audio"&&t.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(t),this.closedTracks.add(t.track),this.processTimestamps(t);if(await this.interleaveSamples(!0),this.isFragmented)await this.finalizeFragment(!1);else{let t=this.trackDatas.filter(n=>n.currentChunk).sort((n,r)=>n.currentChunk.startTimestamp-r.currentChunk.startTimestamp);for(let n of t)await this.finalizeCurrentChunk(n);for(let n of this.trackDatas){let r=qi(n);if(r>0){let l=0;for(let c of n.samples)l+=c.size;n.avgBitrate=Math.round(8*l/r)}else n.avgBitrate=0;let s=0,o=0,a=0;for(let l=0;l<n.samples.length;l++){let c=n.samples[l];for(o+=c.size;c.decodeTimestamp-n.samples[s].decodeTimestamp>=1;)o-=n.samples[s].size,s++;a=Math.max(a,o)}if(n.maxBitrate=8*a,n.startTimestampOffset!==null)for(let l=0;l<n.samples.length;l++){let c=n.samples[l];c.timestamp-=n.startTimestampOffset,c.decodeTimestamp-=n.startTimestampOffset}}}if(S(this.writer),S(this.boxWriter),this.fastStart==="in-memory"){this.mdat=eo(!1);let t,n=null;for(;;){let s=this.boxWriter.measureBox(Xr(this)),o=this.boxWriter.measureBox(this.mdat),a=s+o;if(a===n)break;n=a,t=o;let l=this.writer.getPos()+a;for(let c of this.finalizedChunks){c.offset=l;for(let{data:u}of c.samples)S(u),l+=u.byteLength,t+=u.byteLength}t>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();let r=Xr(this);if(this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=t,this.boxWriter.writeBox(this.mdat);for(let s of this.finalizedChunks){for(let o of s.samples)S(o.data),this.writer.write(o.data),o.data=null;await this.writer.flush()}if(this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}}else if(this.isFragmented)if(this.isCmaf){let t=this.segmentHeaderSize!==null?this.writer.getPos()-this.segmentHeaderSize:0;if(t>=2**31)throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");this.writer.seek(0),this.boxWriter.writeBox(th()),this.boxWriter.writeBox(nh(this,t))}else{let t=this.writer.getPos(),n=ym(this.trackDatas);this.boxWriter.writeBox(n);let r=this.writer.getPos()-t;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(r)}else{S(this.mdat);let t=this.boxWriter.offsets.get(this.mdat);S(t!==void 0);let n=this.writer.getPos()-t;if(this.mdat.size=n,this.mdat.largeSize=n>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}let r=Xr(this);if(this.fastStart==="reserve"){S(this.ftypSize!==null);let s=this.boxWriter.offsets.get(this.mdat)-this.ftypSize,o=this.boxWriter.measureBox(r);if(o+8>s)throw new Error(`The moov box (${o} bytes) plus a free box (8 bytes) exceed the space reserved for them (${s} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);this.writer.seek(this.ftypSize+o),this.boxWriter.writeBox(dm(s-o)),this.writer.seek(this.ftypSize)}if(this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}}e()}}});var g1,y1,Em,x1,b1,ll,Cm=ye(()=>{et();$f();jf();no();el();Rr();Qn();ku();Pr();Ku();Fa();Zn();Au();g1=-(2**15),y1=2**15-1,Em=6,x1=6,b1={video:1,audio:2,subtitle:17},ll=class extends qr{constructor(e,t){super(e),this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=xi(),this.segment=null,this.segmentInfo=null,this.seekHead=null,this.tracksElement=null,this.tagsElement=null,this.attachmentsElement=null,this.segmentDuration=null,this.cues=null,this.currentClusterBlocks=[],this.currentClusterStartMsTimestamp=null,this.currentClusterMaxMsTimestamp=null,this.endTimestamp=-1/0,this.warnedAboutTooNegativeTimestamp=!1,this.format=t}async start(){let e=await this.mutex.acquire();try{this.writer=await this.output._getRootWriter(!!this.format._options.appendOnly),this.ebmlWriter=new Na(this.writer),this.writeEBMLHeader(),this.createSegmentInfo(),this.createCues(),await this.writer.flush();for(let t of this.output.tracks)t.isVideoTrack()&&t.metadata.decoderConfig?this.getVideoTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig}):t.isAudioTrack()&&t.metadata.decoderConfig&&this.getAudioTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig})}finally{e()}}writeEBMLHeader(){this.format._options.onEbmlHeader&&this.writer.startTrackingWrites();let e={id:F.EBML,data:[{id:F.EBMLVersion,data:1},{id:F.EBMLReadVersion,data:1},{id:F.EBMLMaxIDLength,data:4},{id:F.EBMLMaxSizeLength,data:8},{id:F.DocType,data:this.format instanceof Kt?"webm":"matroska"},{id:F.DocTypeVersion,data:4},{id:F.DocTypeReadVersion,data:2}]};if(this.ebmlWriter.writeEBML(e),this.format._options.onEbmlHeader){let{data:t,start:n}=this.writer.stopTrackingWrites();this.format._options.onEbmlHeader(t,n)}}maybeCreateSeekHead(e){if(this.format._options.appendOnly)return;let t=new Uint8Array([28,83,187,107]),n=new Uint8Array([21,73,169,102]),r=new Uint8Array([22,84,174,107]),s=new Uint8Array([25,65,164,105]),o=new Uint8Array([18,84,195,103]),a={id:F.SeekHead,data:[{id:F.Seek,data:[{id:F.SeekID,data:n},{id:F.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.segmentInfo)-this.segmentDataOffset:0}]},{id:F.Seek,data:[{id:F.SeekID,data:r},{id:F.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tracksElement)-this.segmentDataOffset:0}]},this.attachmentsElement?{id:F.Seek,data:[{id:F.SeekID,data:s},{id:F.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.attachmentsElement)-this.segmentDataOffset:0}]}:null,this.tagsElement?{id:F.Seek,data:[{id:F.SeekID,data:o},{id:F.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tagsElement)-this.segmentDataOffset:0}]}:null,{id:F.Seek,data:[{id:F.SeekID,data:t},{id:F.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.cues)-this.segmentDataOffset:0}]}]};this.seekHead=a}createSegmentInfo(){let e={id:F.Duration,data:new Vi(0)};this.segmentDuration=e;let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime,n=null;if(t){let s=1000000n*BigInt(t.getTime()-qf);if(BigInt.asIntN(64,s)!==s)throw new Error("creationTime is out of the range representable by Matroska files.");n={id:F.DateUTC,size:8,data:BigInt.asUintN(64,s)}}let r={id:F.Info,data:[{id:F.TimestampScale,data:1e6},this.format._options.appendOnly?null:e,n,{id:F.MuxingApp,data:zi},{id:F.WritingApp,data:zi}]};this.segmentInfo=r}createTracks(){let e={id:F.Tracks,data:[]};this.tracksElement=e;for(let t of this.trackDatas){let n=Xf[t.track.source._codec];S(n),t.type==="audio"&&t.track.source._codec==="dts"?t.info.decoderConfig.codec==="dtse"?n="A_DTS/EXPRESS":t.info.decoderConfig.codec==="dtsl"&&(n="A_DTS/LOSSLESS"):t.type==="subtitle"&&this.format instanceof Kt&&(n="D_WEBVTT/SUBTITLES");let r=0;if(t.type==="audio"){let s=im(t.track.source._codec,t.info.decoderConfig);r=Math.round(1e9*s)}e.data.push({id:F.TrackEntry,data:[{id:F.TrackNumber,data:t.track.id},{id:F.TrackUID,data:t.track.id},{id:F.TrackType,data:b1[t.type]},t.track.metadata.disposition?.default===!1?{id:F.FlagDefault,data:0}:null,t.track.metadata.disposition?.forced?{id:F.FlagForced,data:1}:null,t.track.metadata.disposition?.hearingImpaired?{id:F.FlagHearingImpaired,data:1}:null,t.track.metadata.disposition?.visuallyImpaired?{id:F.FlagVisualImpaired,data:1}:null,t.track.metadata.disposition?.original?{id:F.FlagOriginal,data:1}:null,t.track.metadata.disposition?.commentary?{id:F.FlagCommentary,data:1}:null,{id:F.FlagLacing,data:0},t.type==="video"&&t.info.alphaMode||t.type==="subtitle"&&!(this.format instanceof Kt)?{id:F.MaxBlockAdditionID,data:1}:null,{id:F.Language,data:t.track.metadata.languageCode??Ca},{id:F.CodecID,data:n},t.codecPrivate?{id:F.CodecPrivate,data:Le(t.codecPrivate)}:null,t.type==="audio"&&t.info.codecDelay?{id:F.CodecDelay,data:Math.round(1e9*t.info.codecDelay)}:null,r>0?{id:F.SeekPreRoll,data:r}:null,t.track.metadata.name!==void 0?{id:F.Name,data:new jt(t.track.metadata.name)}:null,t.type==="video"?this.videoSpecificTrackInfo(t):null,t.type==="audio"?this.audioSpecificTrackInfo(t):null,t.type==="subtitle"?this.subtitleSpecificTrackInfo(t):null]})}}videoSpecificTrackInfo(e){let{frameRate:t,transformationMatrix:n}=e.track.metadata,r=[t?{id:F.DefaultDuration,data:Math.round(1e9/t)}:null],s,o,a;if(n){s=lf(n);let p=wr(Ta(-s),n);o=Math.sign(p[0]),a=Math.sign(p[4]),a===-1&&(a=1,o=-o,s=Ps(s+180))}else s=e.track.metadata.rotation??0,o=e.track.metadata.flip?-1:1,a=1;let l=s?Ps(o===-1?s:-s):0,c=Math.round(Math.acos(o)*Ma),u=Math.round(Math.acos(a)*Ma),d=!!e.info.aspectRatio&&e.info.aspectRatio.num*e.info.height!==e.info.aspectRatio.den*e.info.width,h=e.info.decoderConfig.colorSpace,f={id:F.Video,data:[{id:F.PixelWidth,data:e.info.width},{id:F.PixelHeight,data:e.info.height},d?{id:F.DisplayWidth,data:e.info.aspectRatio.num}:null,d?{id:F.DisplayHeight,data:e.info.aspectRatio.den}:null,d?{id:F.DisplayUnit,data:3}:null,e.info.alphaMode?{id:F.AlphaMode,data:1}:null,Ea(h)?null:{id:F.Colour,data:[{id:F.MatrixCoefficients,data:h?.matrix!=null?ln[h.matrix]:2},{id:F.TransferCharacteristics,data:h?.transfer!=null?an[h.transfer]:2},{id:F.Primaries,data:h?.primaries!=null?on[h.primaries]:2},{id:F.Range,data:h?.fullRange!=null?h.fullRange?2:1:0}]},l||c||u?{id:F.Projection,data:[{id:F.ProjectionType,data:0},c?{id:F.ProjectionPoseYaw,data:new In(c)}:null,u?{id:F.ProjectionPosePitch,data:new In(u)}:null,l?{id:F.ProjectionPoseRoll,data:new In((l+180)%360-180)}:null]}:null]};return r.push(f),r}audioSpecificTrackInfo(e){let t=it.includes(e.track.source._codec)?Pt(e.track.source._codec):null,n=e.info.sampleRate;return e.track.source._codec==="aac"&&(S(e.codecPrivate),n=ki(Le(e.codecPrivate)).coreSampleRate??n),[{id:F.Audio,data:[{id:F.SamplingFrequency,data:new In(n)},n!==e.info.sampleRate?{id:F.OutputSamplingFrequency,data:new In(e.info.sampleRate)}:null,{id:F.Channels,data:e.info.numberOfChannels},t?{id:F.BitDepth,data:8*t.sampleSize}:null]}]}subtitleSpecificTrackInfo(e){return[]}maybeCreateTags(){let e=[],t=(s,o)=>{e.push({id:F.SimpleTag,data:[{id:F.TagName,data:new jt(s)},typeof o=="string"?{id:F.TagString,data:new jt(o)}:{id:F.TagBinary,data:o}]})},n=this.output._metadataTags,r=new Set;for(let{key:s,value:o}of Ar(n))switch(s){case"title":t("TITLE",o),r.add("TITLE");break;case"description":t("DESCRIPTION",o),r.add("DESCRIPTION");break;case"artist":t("ARTIST",o),r.add("ARTIST");break;case"album":t("ALBUM",o),r.add("ALBUM");break;case"albumArtist":t("ALBUM_ARTIST",o),r.add("ALBUM_ARTIST");break;case"genre":t("GENRE",o),r.add("GENRE");break;case"beatsPerMinute":t("BPM",o.toString()),r.add("BPM");break;case"comment":t("COMMENT",o),r.add("COMMENT");break;case"lyrics":t("LYRICS",o),r.add("LYRICS");break;case"date":t("DATE",o.toISOString().slice(0,10)),r.add("DATE");break;case"trackNumber":{let a=n.tracksTotal!==void 0?`${o}/${n.tracksTotal}`:o.toString();t("PART_NUMBER",a),r.add("PART_NUMBER")}break;case"discNumber":{let a=n.discsTotal!==void 0?`${o}/${n.discsTotal}`:o.toString();t("DISC",a),r.add("DISC")}break;case"tracksTotal":case"discsTotal":break;case"images":case"raw":case"creationTime":break;default:nt(s)}if(n.raw)for(let s in n.raw){let o=n.raw[s];o==null||r.has(s)||(typeof o=="string"||o instanceof Uint8Array)&&t(s,o)}e.length!==0&&(this.tagsElement={id:F.Tags,data:[{id:F.Tag,data:[{id:F.Targets,data:[{id:F.TargetTypeValue,data:50},{id:F.TargetType,data:"MOVIE"}]},...e]}]})}maybeCreateAttachments(){let e=this.output._metadataTags,t=[],n=new Set,r=e.images??[];for(let s of r){let o=s.name;o===void 0&&(o=(s.kind==="coverFront"?"cover":s.kind==="coverBack"?"back":"image")+(bf(s.mimeType)??""));let a;for(;;){a=0n;for(let l=0;l<8;l++)a<<=8n,a|=BigInt(Math.floor(Math.random()*256));if(a!==0n&&!n.has(a))break}n.add(a),t.push({id:F.AttachedFile,data:[s.description!==void 0?{id:F.FileDescription,data:new jt(s.description)}:null,{id:F.FileName,data:new jt(o)},{id:F.FileMediaType,data:s.mimeType},{id:F.FileData,data:s.data},{id:F.FileUID,data:a}]})}for(let[s,o]of Object.entries(e.raw??{}))!(o instanceof Bs)||!/^\d+$/.test(s)||r.find(l=>l.mimeType===o.mimeType&&_f(l.data,o.data))||t.push({id:F.AttachedFile,data:[o.description!==void 0?{id:F.FileDescription,data:new jt(o.description)}:null,{id:F.FileName,data:new jt(o.name??"")},{id:F.FileMediaType,data:o.mimeType??""},{id:F.FileData,data:o.data},{id:F.FileUID,data:BigInt(s)}]});t.length!==0&&(this.attachmentsElement={id:F.Attachments,data:t})}createSegment(){this.createTracks(),this.maybeCreateTags(),this.maybeCreateAttachments(),this.maybeCreateSeekHead(!1);let e={id:F.Segment,size:this.format._options.appendOnly?-1:Em,data:[this.seekHead,this.segmentInfo,this.tracksElement,this.attachmentsElement,this.tagsElement]};if(this.segment=e,this.format._options.onSegmentHeader&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(e),this.format._options.onSegmentHeader){let{data:t,start:n}=this.writer.stopTrackingWrites();this.format._options.onSegmentHeader(t,n)}}createCues(){this.cues={id:F.Cues,data:[]}}get segmentDataOffset(){return S(this.segment),this.ebmlWriter.dataOffsets.get(this.segment)}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Yf({isWebM:this.format instanceof Kt,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,n){let r=this.trackDatas.find(c=>c.track===e);if(r)return r;Wr(n,e.source._codec),S(n),S(n.decoderConfig),S(n.decoderConfig.codedWidth!==void 0),S(n.decoderConfig.codedHeight!==void 0);let s=n.decoderConfig.displayAspectWidth,o=n.decoderConfig.displayAspectHeight,a=s===void 0||o===void 0?null:Mr({num:s,den:o}),l={track:e,type:"video",info:{width:n.decoderConfig.codedWidth,height:n.decoderConfig.codedHeight,aspectRatio:a,decoderConfig:n.decoderConfig,alphaMode:e.metadata.canBeTransparent||(t?!!t.sideData.alpha:null)},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:n.decoderConfig.description??null};return e.source._codec==="vp9"?l.codecPrivate=new Uint8Array(nm(l.info.decoderConfig.codec)):e.source._codec==="av1"?l.codecPrivate=new Uint8Array(il(l.info.decoderConfig.codec)):e.source._codec==="prores"&&(l.codecPrivate=Ke.encode(n.decoderConfig.codec)),this.trackDatas.push(l),this.trackDatas.sort((c,u)=>c.track.id-u.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),l}getAudioTrackData(e,t,n){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;Gr(n,e.source._codec),S(n),S(n.decoderConfig);let s={...n.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=Nr(Dn.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?vi:Or,h=Cr(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=Ls(u)}else c=Tr[l.channelConfiguration];s.description=Er({objectType:l.objectType,outputSampleRate:Pn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}let a={track:e,type:"audio",info:{numberOfChannels:n.decoderConfig.numberOfChannels,sampleRate:n.decoderConfig.sampleRate,decoderConfig:s,requiresAdtsStripping:o,codecDelay:null},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:s.description??null};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let n=this.trackDatas.find(s=>s.track===e);if(n)return n;rl(t),S(t),S(t.config);let r={track:e,type:"subtitle",info:{config:t.config},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:Ke.encode(t.config.description)};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,n){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,n);s.info.alphaMode??=!!t.sideData.alpha;let o=t.data;if(e.source._codec==="prores"){if(o.byteLength<8)throw new Error("ProRes packet too small, expected at least 8 bytes.");o=o.subarray(8)}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a);let l=t.timestamp,c=t.duration;e.metadata.frameRate!==void 0&&(l=Sr(l,e.metadata.frameRate),c=Sr(c,e.metadata.frameRate));let u=s.info.alphaMode?t.sideData.alpha??null:null,d=this.createInternalChunk(o,l,c,t.type,u);s.chunkQueue.push(d),await this.interleaveChunks()}finally{r()}}async addEncodedAudioPacket(e,t,n){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,n),o=t.data;if(s.info.requiresAdtsStripping){let c=Nr(Dn.tempFromBytes(o));if(!c)throw new Error("Expected ADTS frame, didn't get one.");let u=c.crcCheck===null?vi:Or;if(o=o.subarray(u),c.channelConfiguration===0){let d=Cr(o);d&&(o=o.subarray(d.size))}}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a),s.info.codecDelay??=Math.max(-t.timestamp,0);let l=this.createInternalChunk(o,t.timestamp+s.info.codecDelay,t.duration,t.type);s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async addSubtitleCue(e,t,n){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,n);this.validateTimestamp(s.track,t.timestamp,!0);let o=t.text,a=Math.round(t.timestamp*1e3);kr.lastIndex=0,o=o.replace(kr,c=>{let d=Xp(c.slice(1,-1))-a;return`<${Qa(d/1e3)}>`});let l;if(this.format instanceof Kt){let c=Ke.encode(`${t.identifier??""}
${t.settings??""}
${o}`);l=this.createInternalChunk(c,t.timestamp,t.duration,"key")}else{let c=Ke.encode(o),u=`${t.settings??""}
${t.identifier??""}
${t.notes??""}`;l=this.createInternalChunk(c,t.timestamp,t.duration,"key",u.trim()?Ke.encode(u):null)}s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async interleaveChunks(e=!1){if(!(!e&&!this.allTracksAreKnown())){e:for(;;){let t=null,n=1/0;for(let s of this.trackDatas){if(!e&&s.chunkQueue.length===0&&!this.closedTracks.has(s.track))break e;s.chunkQueue.length>0&&s.chunkQueue[0].timestamp<n&&(t=s,n=s.chunkQueue[0].timestamp)}if(!t)break;let r=t.chunkQueue.shift();this.addBlock(t,r)}e||await this.writer.flush()}}createInternalChunk(e,t,n,r,s=null){return{data:e,type:r,timestamp:t,duration:n,additions:s}}addBlock(e,t){this.segment||this.createSegment();let n=Math.round(1e3*t.timestamp),r=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.chunkQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),s=!1;if(this.currentClusterStartMsTimestamp===null)s=!0;else{S(this.currentClusterMaxMsTimestamp!==null);let a=n-this.currentClusterStartMsTimestamp;s=r&&n>this.currentClusterMaxMsTimestamp&&a>=1e3*(this.format._options.minimumClusterDuration??1)||a>y1}if(s&&this.startNewCluster(n),n-this.currentClusterStartMsTimestamp<g1){if(!this.warnedAboutTooNegativeTimestamp){let a=this.format instanceof Kt?"WebM":"Matroska";Oe._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${a}.`),this.warnedAboutTooNegativeTimestamp=!0}return}this.currentClusterBlocks.push({trackData:e,chunk:t,msTimestamp:n,previousMsTimestamp:e.lastWrittenMsTimestamp}),this.endTimestamp=Math.max(this.endTimestamp,n+Math.round(1e3*t.duration)),e.lastWrittenMsTimestamp=n,this.currentClusterMaxMsTimestamp=Math.max(this.currentClusterMaxMsTimestamp,n)}startNewCluster(e){this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster();let t=Math.max(0,e);this.currentClusterStartMsTimestamp=t,this.currentClusterMaxMsTimestamp=t}writeCurrentCluster(){S(this.currentClusterStartMsTimestamp!==null);let e=this.currentClusterStartMsTimestamp,t=new Map,n=new Map;for(let u of this.currentClusterBlocks){u.chunk.type==="key"&&!t.has(u.trackData)&&t.set(u.trackData,u);let d=n.get(u.trackData);(!d||u.msTimestamp>=d.msTimestamp)&&n.set(u.trackData,u)}let r=new Map;for(let u of this.currentClusterBlocks)r.set(u,this.createBlockElement(u,e,n.get(u.trackData)===u));let s={id:F.Cluster,size:this.format._options.appendOnly?-1:x1,data:[{id:F.Timestamp,data:e},...r.values()]};if(this.format._options.onCluster&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(s),this.currentClusterBlocks=[],this.format._options.onCluster){let{data:u,start:d}=this.writer.stopTrackingWrites();this.format._options.onCluster(u,d,e/1e3)}let o=this.ebmlWriter.offsets.get(s)-this.segmentDataOffset,a=this.ebmlWriter.dataOffsets.get(s),l=new Map;for(let u of t.values())l.has(u.msTimestamp)||l.set(u.msTimestamp,[]),l.get(u.msTimestamp).push(u);let c=[...l.entries()].sort((u,d)=>u[0]-d[0]);for(let[u,d]of c)S(this.cues),this.cues.data.push({id:F.CuePoint,data:[{id:F.CueTime,data:Math.max(0,u)},...d.map(h=>{let f=this.ebmlWriter.offsets.get(r.get(h));return{id:F.CueTrackPositions,data:[{id:F.CueTrack,data:h.trackData.track.id},{id:F.CueClusterPosition,data:o},{id:F.CueRelativePosition,data:f-a}]}})]})}createBlockElement(e,t,n){let{trackData:r,chunk:s,msTimestamp:o}=e,a=new Uint8Array(4),l=new DataView(a.buffer);l.setUint8(0,128|r.track.id),l.setInt16(1,o-t,!1);let c=Math.round(1e3*s.duration);return!!s.additions||r.type==="subtitle"||n&&c>0?{id:F.BlockGroup,data:[{id:F.Block,data:[a,s.data]},s.type==="delta"?{id:F.ReferenceBlock,data:new Ir(e.previousMsTimestamp-o)}:null,s.additions?{id:F.BlockAdditions,data:[{id:F.BlockMore,data:[{id:F.BlockAddID,data:1},{id:F.BlockAdditional,data:s.additions}]}]}:null,c>0?{id:F.BlockDuration,data:c}:null]}:(l.setUint8(3,+(s.type==="key")<<7),{id:F.SimpleBlock,data:[a,s.data]})}async onTrackClose(e){let t=await this.mutex.acquire();try{this.closedTracks.add(e),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveChunks()}finally{t()}}async finalize(){let e=await this.mutex.acquire();try{this.allTracksKnown.resolve();for(let t of this.trackDatas)this.closedTracks.add(t.track);if(this.segment||this.createSegment(),await this.interleaveChunks(!0),this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster(),S(this.cues),this.ebmlWriter.writeEBML(this.cues),!this.format._options.appendOnly){let t=this.writer.getPos()-this.segmentDataOffset;this.writer.seek(this.ebmlWriter.offsets.get(this.segment)+4),this.ebmlWriter.writeVarInt(t,Em);let n=Math.max(this.endTimestamp,0);this.segmentDuration.data=new Vi(n),this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)),this.ebmlWriter.writeEBML(this.segmentDuration),S(this.seekHead),this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)),this.maybeCreateSeekHead(!0),this.ebmlWriter.writeEBML(this.seekHead)}}finally{e()}}}});var ji,jr,Zr,$r,Yr,io,Kt,no=ye(()=>{Qn();oh();Cm();et();ji=class{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}get requiresMaximumPacketCount(){return!1}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter(e=>Rt.includes(e))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter(e=>hn.includes(e))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter(e=>Bn.includes(e))}_codecUnsupportedHint(e){return""}_isFragmentedIsobmff(){return!1}_withoutXingHeader(){return this}},jr=class extends ji{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.fastStart!==void 0&&![!1,"in-memory","reserve","fragmented"].includes(e.fastStart))throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");if(e.minimumFragmentDuration!==void 0&&(!_u(e.minimumFragmentDuration)||e.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(e.onFtyp!==void 0&&typeof e.onFtyp!="function")throw new TypeError("options.onFtyp, when provided, must be a function.");if(e.onMoov!==void 0&&typeof e.onMoov!="function")throw new TypeError("options.onMoov, when provided, must be a function.");if(e.onMdat!==void 0&&typeof e.onMdat!="function")throw new TypeError("options.onMdat, when provided, must be a function.");if(e.onMoof!==void 0&&typeof e.onMoof!="function")throw new TypeError("options.onMoof, when provided, must be a function.");if(e.metadataFormat!==void 0&&!["mdir","mdta","udta","auto"].includes(e.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");super(),this._options=e}getSupportedTrackCounts(){return{video:{min:0,max:4294967295},audio:{min:0,max:4294967295},subtitle:{min:0,max:4294967295},total:{min:0,max:4294967295}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}get requiresMaximumPacketCount(){return this._options.fastStart==="reserve"}_createMuxer(e){return new al(e,this)}_isFragmentedIsobmff(){return this._options.fastStart==="fragmented"}},Zr=class extends jr{constructor(e){super(e)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Rt,...Js,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Bn]}_codecUnsupportedHint(e){return new Yr().getSupportedCodecs().includes(e)?" Switching to MOV will grant support for this codec.":""}},$r=class extends jr{constructor(e){super(e)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Rt,...Js,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Bn]}},Yr=class extends jr{constructor(e){super(e)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Rt,...hn]}_codecUnsupportedHint(e){return new Zr().getSupportedCodecs().includes(e)?" Switching to MP4 will grant support for this codec.":""}},io=class extends ji{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.appendOnly!==void 0&&typeof e.appendOnly!="boolean")throw new TypeError("options.appendOnly, when provided, must be a boolean.");if(e.minimumClusterDuration!==void 0&&(!_u(e.minimumClusterDuration)||e.minimumClusterDuration<0))throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");if(e.onEbmlHeader!==void 0&&typeof e.onEbmlHeader!="function")throw new TypeError("options.onEbmlHeader, when provided, must be a function.");if(e.onSegmentHeader!==void 0&&typeof e.onSegmentHeader!="function")throw new TypeError("options.onSegmentHeader, when provided, must be a function.");if(e.onCluster!==void 0&&typeof e.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");super(),this._options=e}_createMuxer(e){return new ll(e,this)}get _name(){return"Matroska"}getSupportedTrackCounts(){return{video:{min:0,max:127},audio:{min:0,max:127},subtitle:{min:0,max:127},total:{min:0,max:127}}}get fileExtension(){return".mkv"}get mimeType(){return"video/x-matroska"}getSupportedCodecs(){return[...Rt,...Js,...it.filter(e=>!["pcm-s8","pcm-f32be","pcm-f64be","ulaw","alaw"].includes(e)),...Bn]}get supportsVideoTransformationMetadata(){return!1}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"prefer-non-negative"}},Kt=class extends io{constructor(e){super(e)}getSupportedCodecs(){return[...Rt.filter(e=>["vp8","vp9","av1"].includes(e)),...hn.filter(e=>["opus","vorbis"].includes(e)),...Bn]}get _name(){return"WebM"}get fileExtension(){return".webm"}get mimeType(){return"video/webm"}_codecUnsupportedHint(e){return new io().getSupportedCodecs().includes(e)?" Switching to MKV will grant support for this codec.":""}}});var Rm,Kr,cl,ul,hl,Jr,uh,ro,Pm=ye(()=>{et();Fa();no();$u();ol();ah();Zn();Ba();Qn();Rm=["video","audio","subtitle"],Kr=class i{constructor(e,t,n,r,s){this.id=e,this.output=t,this.type=n,this.source=r,this.metadata=s}isVideoTrack(){return this.type==="video"}isAudioTrack(){return this.type==="audio"}isSubtitleTrack(){return this.type==="subtitle"}canBePairedWith(e){if(!(e instanceof i))throw new TypeError("other must be an OutputTrack.");if(this===e)return!1;let t=Ia(this.metadata.group),n=Ia(e.metadata.group);for(let r of t)if(this.type!==e.type&&n.some(a=>r===a)||n.some(a=>r._pairedGroups.has(a)))return!0;return!1}},cl=class extends Kr{constructor(e,t,n,r){super(e,t,"video",n,r)}},ul=class extends Kr{constructor(e,t,n,r){super(e,t,"audio",n,r)}},hl=class extends Kr{constructor(e,t,n,r){super(e,t,"subtitle",n,r)}},Jr=class i{constructor(){this._pairedGroups=new Set}pairWith(e){if(!(e instanceof i))throw new TypeError("other must be an OutputTrackGroup.");if(this===e)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(e),e._pairedGroups.add(this)}},uh=i=>{if(!i||typeof i!="object")throw new TypeError("metadata must be an object.");if(i.languageCode!==void 0&&!pf(i.languageCode))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");if(i.name!==void 0&&typeof i.name!="string")throw new TypeError("metadata.name, when provided, must be a string.");if(i.disposition!==void 0&&Cf(i.disposition),i.maximumPacketCount!==void 0&&(!Number.isInteger(i.maximumPacketCount)||i.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(i.bitrate!==void 0&&(!Number.isFinite(i.bitrate)||i.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(i.averageBitrate!==void 0&&(!Number.isFinite(i.averageBitrate)||i.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(i.group!==void 0&&!(i.group instanceof Jr)&&(!Array.isArray(i.group)||i.group.some(e=>!(e instanceof Jr))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")},ro=class extends yi{get target(){let e="Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";if(this._rootTargetPromise)throw new TypeError(e);let t=this._getRootTarget();if(zt(t))throw t.catch(()=>{}),new TypeError(e);return t}constructor(e){if(super(),this.state="pending",this.defaultTrackGroup=new Jr,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._targetsClosed=!1,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._canceled=xi(),this._finalizePromise=null,this._mutex=new Yn,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!(e.format instanceof ji))throw new TypeError("options.format must be an OutputFormat.");if(!(e.target instanceof Et||e.target instanceof Yi))throw new TypeError("options.target must be a Target or a PathedTarget.");if(e.target instanceof Et&&this._rememberTarget(e.target),e.initTarget!==void 0&&!(e.initTarget instanceof Et)&&typeof e.initTarget!="function")throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=e.format,this._target=e.target,this._onFinalize=e.onFinalize??null,this._initTarget=e.initTarget??null,this._initTarget instanceof Et&&this._rememberTarget(this._initTarget),this._muxer=e.format._createMuxer(this)}_getTargetValidated(e){S(this._target instanceof Yi);let t=this._target.getTarget(e),n=r=>{if(!(r instanceof Et))throw new TypeError("getTarget must return a Target.");return r};return zt(t)?t.then(n):n(t)}async _getTarget(e){S(this._target instanceof Yi);let t=await this._getTargetValidated(e);if(this._emit("target",{target:t,request:e,isRoot:e.isRoot}),this._targetsClosed)throw await t._close(),new Error(this.state==="canceled"?"Output has been canceled.":"Output has already been finalized.");return this._rememberTarget(t),t}_rememberTarget(e){this._unfinalizedTargets.add(e),e.on("finalized",()=>this._unfinalizedTargets.delete(e),{once:!0})}async _getInitTarget(){if(S(this._initTarget!==null),this._initTarget instanceof Et)return this._initTarget;let e=await this._initTarget();if(!(e instanceof Et))throw new TypeError("initTarget must return or resolve to a Target.");return this._targetsClosed?await e._close():this._rememberTarget(e),e}_hasInitTarget(){return this._initTarget!==null}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof Et)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;let e={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},t=this._getTargetValidated(e),n=r=>(this._targetsClosed?r._close().catch(()=>{}):this._rememberTarget(r),this._emit("target",{target:r,request:e,isRoot:!0}),this._rootTarget=r,r);return zt(t)?this._rootTargetPromise=t.then(n):n(t)}_getRootWriter(e){return this._rootWriterPromise??=(async()=>{let t=await this._getRootTarget(),n=new Xi(t,typeof e=="boolean"?e:e(t));return n.start(),n})()}addVideoTrack(e,t={}){if(!(e instanceof Vr))throw new TypeError("source must be a VideoSource.");if(uh(t),t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("metadata.flip, when provided, must be a boolean.");if(t.transformationMatrix!==void 0&&(!Array.isArray(t.transformationMatrix)||t.transformationMatrix.length!==9||!t.transformationMatrix.every(r=>Number.isFinite(r))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(t.frameRate!==void 0&&(!Number.isFinite(t.frameRate)||t.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);if(t.hasOnlyKeyPackets!==void 0&&typeof t.hasOnlyKeyPackets!="boolean")throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(t.canBeTransparent!==void 0&&typeof t.canBeTransparent!="boolean")throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(t.decoderConfig!==void 0&&Wr({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof Ct))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let n={...t};return n.group??=this.defaultTrackGroup,this._addTrack(new cl(this.tracks.length+1,this,e,n))}addAudioTrack(e,t={}){if(!(e instanceof Hr))throw new TypeError("source must be an AudioSource.");if(uh(t),t.decoderConfig!==void 0&&Gr({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof Ct))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let n={...t};return n.group??=this.defaultTrackGroup,this._addTrack(new ul(this.tracks.length+1,this,e,n))}addSubtitleTrack(e,t={}){if(!(e instanceof Zs))throw new TypeError("source must be a SubtitleSource.");uh(t);let n={...t};return n.group??=this.defaultTrackGroup,this._addTrack(new hl(this.tracks.length+1,this,e,n))}setMetadataTags(e){if(Ef(e),this.state!=="pending")throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=e}_addTrack(e){if(this.state!=="pending")throw new Error("Cannot add track after output has been started or canceled.");if(e.source._connectedTrack)throw new Error("Source is already used for a track.");let t=this.format.getSupportedTrackCounts(),n=this.tracks.reduce((o,a)=>o+(a.type===e.type?1:0),0),r=t[e.type].max;if(n===r)throw new Error(r===0?`${this.format._name} does not support ${e.type} tracks.`:`${this.format._name} does not support more than ${r} ${e.type} track${r===1?"":"s"}.`);let s=t.total.max;if(this.tracks.length===s)throw new Error(`${this.format._name} does not support more than ${s} track${s===1?"":"s"} in total.`);if(e.isVideoTrack()){let o=this.format.getSupportedVideoCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isAudioTrack()){let o=this.format.getSupportedAudioCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isSubtitleTrack()){let o=this.format.getSupportedSubtitleCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}return this.tracks.push(e),e.source._connectedTrack=e,e}hasEnoughTracks(){let e=this.format.getSupportedTrackCounts();for(let n of Rm){let r=this.tracks.reduce((o,a)=>o+(a.type===n?1:0),0),s=e[n].min;if(r<s)return!1}let t=e.total.min;return!(this.tracks.length<t)}async start(){let e=this.format.getSupportedTrackCounts();for(let n of Rm){let r=this.tracks.reduce((o,a)=>o+(a.type===n?1:0),0),s=e[n].min;if(r<s)throw new Error(s===e[n].max?`${this.format._name} requires exactly ${s} ${n} track${s===1?"":"s"}.`:`${this.format._name} requires at least ${s} ${n} track${s===1?"":"s"}.`)}let t=e.total.min;if(this.tracks.length<t)throw new Error(t===e.total.max?`${this.format._name} requires exactly ${t} track${t===1?"":"s"}.`:`${this.format._name} requires at least ${t} track${t===1?"":"s"}.`);if(this._cancelPromise||this.state==="canceled")throw new Error("Output has been canceled.");return this._startPromise?(Oe._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";let n=this._mutex.acquire();try{try{await this._muxer.start();let r=this.tracks.map(s=>s.source._start());await Promise.all(r)}finally{(await n)()}}catch(r){throw await this.cancel(),r}})()}getMimeType(){return Promise.race([this._muxer.getMimeType(),this._canceled.promise.then(()=>{throw new Error("Output has been canceled.")})])}async cancel(){if(this._cancelPromise||this.state==="canceled")return this._cancelPromise??void 0;if(this.state==="finalized"){Oe._warn("Output has already been finalized.");return}else if(this._finalizePromise)return this._finalizePromise.catch(()=>{});return this._cancelPromise=(async()=>{let e=await this._mutex.acquire();try{this.state="canceled",this._canceled.resolve();let t=this.tracks.map(n=>n.source._flushOrWaitForOngoingClose(!0).catch(()=>{}));await Promise.all(t),this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(n=>n._close().catch(()=>{}))),this._unfinalizedTargets.clear()}finally{e()}})()}async finalize(){if(this.state==="pending")throw new Error("Cannot finalize before starting.");if(this._cancelPromise||this.state==="canceled")throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Oe._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{let e=await this._mutex.acquire();try{this.state="finalizing";let t=this.tracks.map(n=>n.source._flushOrWaitForOngoingClose(!1));if(await Promise.all(t),await this._muxer.finalize(),this._rootWriterPromise){let n=await this._rootWriterPromise;n.finalized||(await n.flush(),await n.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(t){throw this.state="canceled",this._canceled.resolve(),t}finally{this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(t=>t._close().catch(()=>{}))),this._unfinalizedTargets.clear(),e()}})()}}});var Im,dl=ye(()=>{Zn();Pm();no();$u();Ga();ol();Zn();Ba();Hs();qa();Im=Symbol.for("mediabunny loaded");globalThis[Im]&&Oe._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[Im]=!0});function so(i){if(!i)throw new Error("Assertion failed.")}var Bm,fh,_1,w1,v1,hh,dh,S1,A1,M1,T1,E1,C1,R1,P1,I1,Fm,Lm,Om,Nm=ye(()=>{dl();dl();Bm=class Dm{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,n=7-(this.pos&7),r=(t&1<<n)>>n;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let n=0;n<e;n++)t=2*t+this.readBit();return t}writeBits(e,t){let n=this.pos+e;for(let r=this.pos;r<n;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(n-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=n}copyBits(e,t){let n=0;for(n;n<e-7;n+=8)this.writeBits(8,t.readBits(8));let r=e-n;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new Dm(this.bytes);return e.pos=this.pos,e}},fh=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],_1=[-1,1,2,3,4,5,6,8],w1=[1,2,3,4,6,7,17,19,20,21,22],v1=i=>{if(!i||i.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new Bm(i),t=hh(e),{frequencyIndex:n,sampleRate:r}=dh(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=_1[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=dh(e).sampleRate,a=hh(e),a===22&&e.skipBits(4));let u=1024,d=null;if(w1.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=E1(e),o=C1(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}hh(e)===5&&e.readBits(1)&&(c=dh(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:n,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},hh=i=>{let e=i.readBits(5);return e===31?32+i.readBits(6):e},dh=i=>{let e=i.readBits(4);return e===15?{frequencyIndex:e,sampleRate:i.readBits(24)}:{frequencyIndex:e,sampleRate:e<fh.length?fh[e]:null}},S1=i=>{let{coreObjectType:e,frequencyIndex:t,frameLength:n}=i,{channelConfiguration:r,programConfigElement:s}=i;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=fh.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(n!==1024)throw new Error(`AAC frame length ${n} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?A1(s):0)),a=new Bm(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),M1(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},A1=i=>64+i.comment.byteLength,M1=(i,e)=>{i.writeBits(4,e.elementInstanceTag),i.writeBits(2,e.objectType),i.writeBits(4,e.samplingFrequencyIndex),i.writeBits(4,e.frontElements.length),i.writeBits(4,e.sideElements.length),i.writeBits(4,e.backElements.length),i.writeBits(2,e.lfeElementTags.length),i.writeBits(3,e.assocDataElementTags.length),i.writeBits(4,e.ccElements.length),i.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&i.writeBits(4,e.monoMixdownElementNumber),i.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&i.writeBits(4,e.stereoMixdownElementNumber),i.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(i.writeBits(2,e.matrixMixdown.index),i.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])i.writeBits(1,+t.isCpe),i.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])i.writeBits(4,t);for(let t of e.ccElements)i.writeBits(1,+t.isIndependentlySwitched),i.writeBits(4,t.tagSelect);i.pos=8*Math.ceil(i.pos/8),i.writeBits(8,e.comment.byteLength),i.bytes.set(e.comment,i.pos/8),i.pos+=8*e.comment.byteLength},T1=(i,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);i.pos=30,i.writeBits(13,e)},E1=i=>{let e=i.readBits(4),t=i.readBits(2),n=i.readBits(4),r=i.readBits(4),s=i.readBits(4),o=i.readBits(4),a=i.readBits(2),l=i.readBits(3),c=i.readBits(4),u=i.readBits(1)?i.readBits(4):null,d=i.readBits(1)?i.readBits(4):null,h=i.readBits(1)?{index:i.readBits(2),pseudoSurroundEnabled:!!i.readBits(1)}:null,f=w=>Array.from({length:w},()=>({isCpe:!!i.readBits(1),tagSelect:i.readBits(4)})),p=f(r),m=f(s),g=f(o),y=Array.from({length:a},()=>i.readBits(4)),_=Array.from({length:l},()=>i.readBits(4)),x=Array.from({length:c},()=>({isIndependentlySwitched:!!i.readBits(1),tagSelect:i.readBits(4)}));i.pos=8*Math.ceil(i.pos/8);let b=i.readBits(8),v=i.bytes.slice(i.pos/8,i.pos/8+b);return i.pos+=8*b,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:n,frontElements:p,sideElements:m,backElements:g,lfeElementTags:y,assocDataElementTags:_,ccElements:x,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:v}},C1=i=>[...i.frontElements,...i.sideElements,...i.backElements].reduce((t,n)=>t+(n.isCpe?2:1),i.lfeElementTags.length),R1=()=>new Worker("/chimera/aac.js"),P1=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],I1=class extends Lr{constructor(){super(...arguments),this.worker=null,this.workerError=null,this.nextMessageId=0,this.pendingMessages=new Map,this.ctx=0,this.encoderFrameSize=0,this.sampleRate=0,this.numberOfChannels=0,this.chunkMetadata={},this.useAdts=!1,this.adtsHeaderTemplate=null,this.description=null,this.pendingBuffer=new Float32Array(2**16),this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.inFlightEncode=null}static supports(i,e){return i==="aac"&&e.numberOfChannels>=1&&e.numberOfChannels<=8&&P1.includes(e.sampleRate)&&e.bitrate!==void 0}async init(){this.worker=await R1();let i=s=>{let o=this.pendingMessages.get(s.id);so(o!==void 0),this.pendingMessages.delete(s.id),s.success?o.resolve(s.data):o.reject(s.error)},e=s=>{this.workerError=s;for(let o of this.pendingMessages.values())o.reject(s);this.pendingMessages.clear(),this.worker?.terminate(),this.worker=null};if(this.worker.addEventListener)this.worker.addEventListener("message",s=>i(s.data)),this.worker.addEventListener("error",s=>{e(new Error(s.message||"AAC encoder worker failed to load or crashed."))});else{let s=this.worker;s.on("message",i),s.on("error",e)}so(this.config.bitrate!==void 0),this.sampleRate=this.config.sampleRate,this.numberOfChannels=this.config.numberOfChannels;let t=await this.sendCommand({type:"init",data:{numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,bitrate:this.config.bitrate}});this.ctx=t.ctx,this.encoderFrameSize=t.frameSize;let n=new Uint8Array(t.extradata),r=this.config.aac;if(this.useAdts=r?.format==="adts",this.useAdts){let s=v1(n);this.adtsHeaderTemplate=S1(s)}this.description=this.useAdts?null:n,this.resetInternalState()}resetInternalState(){this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.chunkMetadata={decoderConfig:{codec:"mp4a.40.2",numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,...this.description?{description:this.description}:{}}}}async encode(i){this.nextSampleTimestampInSamples===null&&(this.nextSampleTimestampInSamples=Math.round(i.timestamp*this.sampleRate));let e=this.numberOfChannels,t=i.numberOfFrames,n=i.allocationSize({format:"f32",planeIndex:0}),r=new Uint8Array(n);i.copyTo(r,{format:"f32",planeIndex:0});let s=new Float32Array(r.buffer),o=(this.pendingFrames+t)*e;if(o>this.pendingBuffer.length){let l=this.pendingBuffer.length;for(;l<o;)l*=2;let c=new Float32Array(l);c.set(this.pendingBuffer.subarray(0,this.pendingFrames*e)),this.pendingBuffer=c}this.pendingBuffer.set(s,this.pendingFrames*e),this.pendingFrames+=t;let a=0;for(;this.pendingFrames-a>=this.encoderFrameSize;)await this.encodeOneFrame(a),a+=this.encoderFrameSize;this.pendingBuffer.copyWithin(0,a*e,this.pendingFrames*e),this.pendingFrames-=a}async flush(){if(this.pendingFrames>0){let e=this.numberOfChannels,t=this.encoderFrameSize,n=this.pendingFrames*e,r=t*e;this.pendingBuffer.fill(0,n,r),this.pendingFrames=0,await this.encodeOneFrame(0)}await this.inFlightEncode,this.inFlightEncode=null;let i=await this.sendCommand({type:"flush",data:{ctx:this.ctx}});this.emitPackets(i.packets),this.resetInternalState()}close(){this.worker?.terminate()}async encodeOneFrame(i){so(this.nextSampleTimestampInSamples!==null);let e=this.numberOfChannels,n=this.pendingBuffer.slice(i*e,(i+this.encoderFrameSize)*e).buffer,r=this.sendCommand({type:"encode",data:{ctx:this.ctx,audioData:n,timestamp:this.nextSampleTimestampInSamples}},[n]).then(o=>this.emitPackets(o.packets));r.catch(()=>{}),this.nextSampleTimestampInSamples+=this.encoderFrameSize;let s=this.inFlightEncode;this.inFlightEncode=r,await s}emitPackets(i){for(let e of i){let t=new Uint8Array(e.encodedData);if(this.useAdts){so(this.adtsHeaderTemplate!==null);let{header:r,bitstream:s}=this.adtsHeaderTemplate,o=r.byteLength+t.byteLength;T1(s,o);let a=new Uint8Array(o);a.set(r,0),a.set(t,r.byteLength),t=a}let n=new Ct(t,"key",e.pts/this.sampleRate,e.duration/this.sampleRate);this.onPacket(n,this.chunkMetadata),this.chunkMetadata={}}}sendCommand(i,e){return new Promise((t,n)=>{if(this.workerError){n(this.workerError);return}let r=this.nextMessageId++;this.pendingMessages.set(r,{resolve:t,reject:n}),so(this.worker),e?this.worker.postMessage({id:r,command:i},e):this.worker.postMessage({id:r,command:i})})}},Fm=!1,Lm=()=>{Fm||(Fm=!0,Nu(I1))};Om=Symbol.for("@mediabunny/aac-encoder loaded");globalThis[Om]&&Oe._error(`[WARNING]
@mediabunny/aac-encoder was loaded twice. This will likely cause the encoder not to work correctly. Check if multiple dependencies are importing different versions of @mediabunny/aac-encoder, or if something is being bundled incorrectly.`);globalThis[Om]=!0});var F1=Wm(()=>{rf();dl();Nm();self.onmessage=async({data:{params:i}})=>{try{let{frames:e,hz:t,scene:n,lines:r,title:s,artist:o,bpm:a}=i,l=e/t,c=24,u=Math.ceil(l*c),h=i.performer&&i.quality==="full"?{width:1920,height:1080,bitrate:64e5}:{width:1280,height:720,bitrate:32e5},f=await Wa("avc",h);if(!f&&!await Wa("vp9",h))throw Error("Video encoding needs a browser with WebCodecs. Try current Chrome or Safari.");let p=f?"aac":"opus",m={sampleRate:t,numberOfChannels:2,bitrate:16e4};f&&!await Ou(p,m)&&Lm();let g=new OffscreenCanvas(h.width,h.height),y=await nf(g,n,r,s,o,a,i),_=new Blob,x=new to(new WritableStream({write({position:P,data:A}){if(P>_.size)throw Error("Unexpected gap in encoded video.");_=new Blob([_.slice(0,P),A,_.slice(P+A.length)])}}),{chunked:!0,chunkSize:4194304}),b=new ro({target:x,format:f?new Zr({fastStart:!1}):new Kt}),v=new Ys(g,{codec:f?"avc":"vp9",bitrate:h.bitrate,keyFrameInterval:2}),w=new js({codec:p,bitrate:m.bitrate});b.addVideoTrack(v,{frameRate:c}),b.addAudioTrack(w),await b.start();let E;for(let P=0;P<u;P++){let A=P/c,D=P%c*t/c;if(P%c===0){postMessage({message:"Animating your video \xB7 "+Math.floor(P*100/u)+"%",progress:P/u}),E=await new Promise(J=>{self.onmessage=ie=>J(ie.data),postMessage({offset:A*t})});let K=new Vt({format:"f32",data:E,numberOfChannels:2,sampleRate:t,timestamp:A});await w.add(K),K.close()}let U=0;for(let K=D*2;K<Math.min(E.length,(D+t/c)*2);K++)U+=E[K]**2;y(A,Math.min(1,Math.sqrt(U*c/(2*t))*5),l),await v.add(A,Math.min(1/c,l-A))}postMessage({message:"Finishing your download\u2026",progress:.999}),await b.finalize(),postMessage({result:{bytes:_,ext:f?"mp4":"webm"}})}catch(e){console.error(e),postMessage({error:e.message||"Video export failed."})}}});export default F1();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

mediabunny/dist/modules/src/misc.js:
mediabunny/dist/modules/src/logging.js:
mediabunny/dist/modules/src/metadata.js:
mediabunny/dist/modules/shared/bitstream.js:
mediabunny/dist/modules/shared/aac-misc.js:
mediabunny/dist/modules/shared/ac3-misc.js:
mediabunny/dist/modules/src/version.js:
mediabunny/dist/modules/src/packet.js:
mediabunny/dist/modules/src/isobmff/isobmff-misc.js:
mediabunny/dist/modules/src/isobmff/isobmff-reader.js:
mediabunny/dist/modules/src/matroska/ebml.js:
mediabunny/dist/modules/src/matroska/matroska-misc.js:
mediabunny/dist/modules/src/sample.js:
mediabunny/dist/modules/src/encode.js:
mediabunny/dist/modules/src/custom-coder.js:
mediabunny/dist/modules/src/pcm.js:
mediabunny/dist/modules/src/reader.js:
mediabunny/dist/modules/src/adts/adts-reader.js:
mediabunny/dist/modules/src/codec-data.js:
mediabunny/dist/modules/src/subtitles.js:
mediabunny/dist/modules/src/resample.js:
mediabunny/dist/modules/src/media-source.js:
mediabunny/dist/modules/src/codec.js:
mediabunny/dist/modules/src/muxer.js:
mediabunny/dist/modules/src/isobmff/isobmff-boxes.js:
mediabunny/dist/modules/src/writer.js:
mediabunny/dist/modules/src/target.js:
mediabunny/dist/modules/src/isobmff/isobmff-muxer.js:
mediabunny/dist/modules/src/matroska/matroska-muxer.js:
mediabunny/dist/modules/src/output-format.js:
mediabunny/dist/modules/src/output.js:
mediabunny/dist/modules/src/index.js:
@mediabunny/aac-encoder/dist/bundles/mediabunny-aac-encoder.mjs:
  (*!
   * Copyright (c) 2026-present, Vanilagy and contributors
   *
   * This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at https://mozilla.org/MPL/2.0/.
   *)
*/
