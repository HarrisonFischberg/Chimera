var Wg=Object.defineProperty;var _e=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Gg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},fc=(n,e)=>{for(var t in e)Wg(n,t,{get:e[t],enumerable:!0})};function Fd(n,e,t,i,r){let s=Math.max(1,Math.ceil(r*24)),o=()=>new Float32Array(s),a=o(),l=o(),c=o(),u=o(),d=60/(i>0&&Number.isFinite(i)?i:110),h=Math.min(4.8,Math.max(2.1,d*(d<.53?8:4))),f=n.events.filter(x=>x[0]<r).sort((x,B)=>x[0]-B[0]),p=Array.from(t).reduce((x,B)=>Math.imul(x,31)+B.charCodeAt(0)>>>0,7),g=0,m=0;for(let[x,,B,R,F]of f){let T=n.programs[F]<0&&([35,36].includes(B)?a:[37,38,39,40].includes(B)?l:null),O=Math.max(0,Math.round(x*24)),k=Ko(R/112),Y=T===a?3:T===l?2:1;if(O<s&&(u[O]+=k*Y),x<16&&(g+=Math.cos(x*2*Math.PI/d)*Y,m+=Math.sin(x*2*Math.PI/d)*Y),T)for(let te=0;te<12&&O+te<s;te++)T[O+te]=Math.max(T[O+te],k*Math.exp(-te*(T===a?.32:.47)))}let y=Math.atan2(m,g)/(Math.PI*2),S=o(),b=o(),v=o(),E=e.map(x=>String(x[2]||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()),M=new Set(E.filter((x,B)=>x.length>=5&&E.indexOf(x)!==B));e.forEach(([x,B],R)=>{if(B<=0||x>=r)return;let F=Math.max(0,Math.round(x*24)),I=Math.min(s,Math.ceil(B*24));S[F]=1;for(let T=F;T<I;T++)v[T]++,M.has(E[R])&&(b[T]=1)});for(let{t:x,frames:B}of n.voices){let R=Math.round(x*24);for(let F=0;F<B.length;F++){let I=R+F;I<0||I>=s||(c[I]=Math.max(c[I],Ko(Math.sqrt(Math.max(0,B[F][6]||0)*48))))}}for(let x=0;x<s;x++)n.voices.length||(c[x]=Ko(v[x])),x&&(c[x]=Math.max(c[x],c[x-1]*.72));let C=[],_=0,w=0,L=0,z=0,D=!1,A=!1;for(;_<s;){let x=C.length,B=C[x-1],R=_/24,F=[1,1,.75,1.25,1,.75,1,.5][(x+p)%8],I=Math.max(1.55,h*F),T=-1/0,O=s;for(let Re=_+Math.round(Math.max(1.35,I*.58)*24);Re<Math.min(s,_+Math.ceil(I*1.4*24));Re++){let ke=Re/24/d-y,Ke=S[Re]*1.45+Math.min(1,u[Re]/5)+.29*Math.cos(2*Math.PI*ke)-1.9*Math.abs((Re-_)/24-I)/I;Ke>T&&(T=Ke,O=Re)}s-O<24&&(O=s);let k=Math.min(r,O/24),Y=0,te=0,ue=0;for(let Re=_;Re<O;Re++)(v[Re]||c[Re]>.15)&&Y++,te+=b[Re],v[Re]>1&&ue++;let V=Y>(O-_)*.26||Y>24*.91,X=te>(O-_)*.3;for((R-z>=h*4||(X!==D||V!==A)&&R-z>=h*1.6)&&(L++,z=R),D=X,A=V;w<f.length&&f[w][0]+f[w][1]<=R;)w++;let J=0,j=0,Q=0,ee=0;for(let Re=w;Re<f.length&&f[Re][0]<k;Re++){let[ke,Ke,,at,He,At]=f[Re],si=n.programs[He];if(ke+Ke<=R||!at)continue;let on=at/100*(ke<R?.35:1);si<0?Q+=on:si>=24&&si<32?J+=on*(At?.length?3:1):si>=32&&si<40?j+=on:ee+=on}let ye=[["guitar",J],["piano",ee],["drums",Q*.52],["duel",J&&j?Math.sqrt(J*j)*1.8:0]].map(([Re,ke],Ke)=>({name:Re,score:Math.sqrt(ke)*(B?.subject===Re?.18:1)*((p+x)%4===Ke?2:1)})).sort((Re,ke)=>ke.score-Re.score),Ce=ye[0].score?ye[0].name:"abstract";(V||!ye[0].score&&Y)&&(Ce=B?.subject!=="choir"&&(ue>4||X&&x%2===1||x%7===2)?"choir":"vocal");let Le=(p+x*5+Math.floor(x/6)*3)%6,Ue=qg[(X?p+2:p+L)%4],Me=Ce==="vocal"&&x%5===4&&ye[0].score>0?ye[0].name:null;C.push({start:R,end:k,index:x,set:Ue,accompaniment:Me,hue:(p+L*53+(X?116:0))%360,angle:Le,subject:Ce}),_=O}let P=0;return(x,B)=>{for(;P+1<C.length&&x>=C[P].end;)P++;for(;P>0&&x<C[P].start;)P--;let R=C[P],F=Math.max(0,Math.min(s-1,Math.floor(x*24)));return{...R,t:x,energy:B,beat:x/d-y,u:Ko((x-R.start)/(R.end-R.start||1)),kick:a[F],snare:l[F],voice:c[F]}}}var qg,Ko,Bd=_e(()=>{qg=["arena","tunnel","cathedral","eclipse"],Ko=n=>Math.min(1,Math.max(0,n))});function Od(n,e){let{t,u:i,beat:r,kick:s,snare:o,energy:a,voice:l,hue:c,set:u,index:d,angle:h}=e,f=Ge(h+.47*t)*43+Ge(d*2.2)*75*(i-.5),p=640+f,g=302+31*Ge(h*.6+t*.37),m=u==="eclipse"?497:540,y=(A,P,x=1)=>"hsla("+(c+A)+",96%,"+P+"%,"+x+")",S=y(0,65),b=y(118,67),v="#effbff",E="#06051a",M=y(42,9);n.save(),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.fillStyle="#030411",n.fillRect(0,0,1280,720);function C(A,P,x){n.strokeStyle=A,n.lineWidth=P,n.globalAlpha=x,n.stroke()}function _(A,P,x,B,R,F=1,I=1){n.beginPath(),n.moveTo(A,P),n.lineTo(x,B),C(R,F,I)}function w(A,P,x,B,R,F,I,T=0){n.beginPath(),n.ellipse(A,P,x,B,T,0,Ji*2),C(R,F,I)}function L(A,P,x,B,R,F){n.save(),n.translate(A,P),n.scale(x,B);let I=n.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,y(R,76)),I.addColorStop(.14,y(R,59,.58)),I.addColorStop(.44,y(R,50,.23)),I.addColorStop(1,y(R,42,0)),n.fillStyle=I,n.globalAlpha=F,n.fillRect(-1,-1,2,2),n.restore()}function z(A,P,x,B,R,F,I){let T=n.createLinearGradient(A,P,x,B);T.addColorStop(0,y(F,83,.88)),T.addColorStop(.28,y(F,60,.26)),T.addColorStop(1,y(F,39,0)),n.beginPath(),n.moveTo(A-4,P),n.lineTo(A+4,P),n.lineTo(x+R,B),n.lineTo(x-R,B),n.closePath(),n.globalAlpha=I,n.fillStyle=T,n.fill(),L(A,P,73,64,F,.65),L(A,P,148,4,F,.48),_(A-6,P,A+6,P,v,4,.92)}n.globalCompositeOperation="lighter";for(let A of[-1,1]){let P=A>0?118:0;L(p+A*461,316,525,596,P,.37+a*.21),L(p+A*384,m,398,98,P,.46+s*.3)}if(u==="tunnel"){for(let A=0;A<16;A++){let P=A*Ji/8+.06*r;_(p+178*an(P),g+103*Ge(P),p+1030*an(P),g+599*Ge(P),A%2?S:b,A%2?.8:2,.18)}for(let A=18;A>=0;A--){let P=A+1-Is(r*.62),x=1500/(1.1+P),B=p+Ge(.13*t+P*.26)*37,R=Ge(t*.6-P*.14)*.24,F=(A+pc(r*.62))%3,I=F?S:b,T=Math.min(.95,x/500);n.beginPath();for(let O=0;O<=8;O++){let k=(O+.5)*Ji/4+R;n.lineTo(B+x*an(k),g+.645*x*Ge(k))}C(I,x*.036,T*.1),C(I,x*.012,T*.34),C(I,1.2+s*2,T),F===0&&C(v,.8,T)}}else if(u==="eclipse"){let A=239+21*i+6*s;L(p,g,480,456,78,.53+a*.32);for(let P=0;P<220;P++){let x=P*Ji/110+t*.042,B=A+(P%5===0?30:10)+12*(Ge(x*14+t)+1)*(a+l);_(p+an(x)*A,g+Ge(x)*A,p+an(x)*B,g+Ge(x)*B,P%5?S:b,P%5?1:2,.46)}for(let P=0;P<4;P++)w(p,g,A+P*5,A+P*5,P%2?S:b,P?1:5,.71);for(let P=0;P<4;P++){let x=-.32+.12*an(t*.48)+P*.026;w(p,g,545+P*13,102+P*9,P%2?b:S,1.3,.6,x);let B=t*.51+P*1.9;L(p+(545+P*13)*an(B)*an(x)-(102+P*9)*Ge(B)*Ge(x),g+(545+P*13)*an(B)*Ge(x)+(102+P*9)*Ge(B)*an(x),35,35,P%2?118:0,.94)}n.globalCompositeOperation="source-over",n.fillStyle=E,n.globalAlpha=1,n.beginPath(),n.arc(p,g,A-2,0,2*Ji),n.fill();for(let P=0;P<3;P++){n.beginPath(),n.moveTo(0,m);for(let x=0;x<=80;x++){let B=x+f*.014*(P+1);n.lineTo(x*16,m-32+13*P-(42+36*Ge(B*.27+P)+19*Ge(B*.71)+7*Ge(B*1.6))*Ld(x-40)/30)}n.lineTo(1280,m),n.fillStyle=y(51,14-4*P),n.fill()}n.globalCompositeOperation="lighter"}else if(u==="cathedral")for(let A of[-1,1]){let P=A===1?118:0,x=A===1?b:S;for(let B=0;B<6;B++){let R=250+B*65+18*i,F=p+A*R,I=204-B*10;for(let T of[0,8,14])n.beginPath(),n.moveTo(F+T*A,535),n.lineTo(F+T*A,I),n.bezierCurveTo(F+T*A,I-130,p+A*171,100-B*46,p,-12-B*35),C(x,T?1.4:7,T?.63:.18);for(let T=0;T<6;T++){let O=F+A*(22+T*7),k=I+52+53*an(B*1.3+T*.3+t*.9)+27*Ge(r+T*.58)-56*l;_(O,k,O,530,x,5,.24),_(O,k,O,530,x,1,.61),_(O-2,k,O+2,k,v,2,.82)}L(F+A*27,313,68,290,P,.28)}z(p+A*431,52,p+A*(211+Ge(t)*160),550,115,P,.75)}else for(let A of[-1,1]){let P=A===1?118:0,x=A===1?b:S;for(let R=0;R<20;R++){let F=p+A*(297+18*R+pc(R/5)*12+i*21),I=6+18*(.5+.5*Ge(R*.53+t*1.9))*(.47+a)+12*l+6*s;n.fillStyle=x;for(let T=0;T<37;T++)n.globalAlpha=T<I?.26+.25*Ge(R*.26+T*.22+r):.065,n.fillRect(F,516-T*(10+R*.08),14,7);_(F,516-I*(10+R*.08),F+13,516-I*(10+R*.08),x,2,.87)}for(let R=0;R<4;R++){let F=p+A*(225+R*128+f*.25),I=38+R*19;_(F-72,I-17,F+72,I+4,x,2,.31),z(F,I,p+A*(364+245*Ge(t*.92+R*.63)),m,114,P,.63+.29*o)}let B=p+A*467;for(let R=0;R<9;R++)_(B,523,p+A*(R*57+145*Ge(t*.73)),35+Ge(t+R*.31)*115,x,1,.23+.36*s);L(B,519,92,109,P,.88)}for(let[A,P,x,B]of Dd){let R=Is(A+t*.012*(x-.5))*1280,F=Is(P-t*.017*x)*m;n.globalAlpha=.2+.18*an(r+B*33)+x*.21,n.fillStyle=B>.5?S:v,n.fillRect(R,F,1+x,1+x)}n.globalCompositeOperation="source-over",n.globalAlpha=1,n.fillStyle=M,n.fillRect(0,m,1280,720-m),n.globalCompositeOperation="lighter";for(let A of[-1,1]){let P=A>0?b:S,x=A>0?118:0;L(p+A*395,m,246,198,x,.57+s*.3);for(let B=0;B<12;B++){let R=p+A*(192+B*39);_(R,m,R+A*159,720,P,6,.047)}}for(let A=0;A<14;A++){let P=m+179*((A+Is(r*.4))/14)**2;_(0,P,1280,P,S,1,.23)}for(let A=0;A<3;A++)w(p,548,312+A*51,28+A*8,A%2?S:b,2,.42);n.globalCompositeOperation="source-over",n.globalAlpha=1;let D=n.createRadialGradient(p,g,128,p,g,454);if(D.addColorStop(0,"#030413e8"),D.addColorStop(.57,"#04021572"),D.addColorStop(1,"#01011000"),n.fillStyle=D,n.fillRect(0,0,1280,720),u==="arena"||u==="cathedral")for(let A=0;A<110;A++){let[P,x,B,R]=Dd[A],F=1280*P,I=617+79*B+12*Ge(r*Ji+x*12)+65*(1-Ld(P-.5)*2),T=6+11*B;n.fillStyle=E,n.beginPath(),n.arc(F,I,T,0,2*Ji),n.fill(),_(F,I+T,F,737,E,T*2.95),R>.71&&_(F,I+2*T,F+36*Ge(r*.87+A),I-52-20*Ge(t*3+x*11),E,8),R<.25&&_(F-2,I-38,F+9,I-34,A%2?S:b,6,.83)}n.restore()}var Ge,an,Ji,Ld,pc,Is,Dd,Nd=_e(()=>{({sin:Ge,cos:an,PI:Ji,abs:Ld,floor:pc}=Math),Is=n=>n-pc(n),Dd=Array.from({length:460},(n,e)=>{let t=i=>Is(Ge(e*715+i*113)*7517.72);return[t(1),t(2),t(3),t(4)]})});function Xg(n,e,t,i,r){n.save(),n.translate(e,t),n.scale(i/100,i/100),n.strokeStyle="#ffe8b2",n.fillStyle="#100f24bd",n.beginPath(),n.arc(0,0,100,0,Ti),n.fill(),n.stroke(),n.lineWidth=2,n.beginPath(),n.arc(0,0,94,0,Ti),n.stroke();for(let s=0;s<60;s++)n.rotate(Ti/60),n.lineWidth=s%5===0?3:1,n.beginPath(),n.moveTo(0,89),n.lineTo(0,s%5===0?75:85),n.stroke();for(let[s,o,a]of[[.16*r-1,48,6],[1.92*r,71,3],[Math.floor(r*12)*Ti/60,85,1]])n.lineWidth=a,n.beginPath(),n.moveTo(-8*gn(s),8*Ud(s)),n.lineTo(o*gn(s),-o*Ud(s)),n.stroke();n.restore()}function Jo(n,e,t){let{motif:i,t:r,u:s,index:o}=e,a=t>640?273:1007;if(n.save(),i==="rockfall"){let l=e.angle==="aerial"?383:494;t<640&&(n.translate(1280,0),n.scale(-1,1)),n.fillStyle="#252743",n.beginPath(),n.moveTo(0,l-328),n.lineTo(214,l-155),n.lineTo(241,l-112),n.lineTo(463,l),n.lineTo(0,l),n.fill();for(let c of Qi.slice(0,92)){let u=kd((s-.45*c.y)*1.9),d=u*u,h=18+c.x*147+d*(182+c.z*117),f=l-(1-d)*(296-c.x*84)+c.y*37-46*Math.abs(gn(u*8))*(1-u);n.save(),n.translate(h,f),n.rotate(c.phase+u*5);let p=5+22*c.z;n.scale(p,p),n.fillStyle=c.x>.54?"#171a35":"#363657",n.beginPath(),n.moveTo(-1,0),n.lineTo(-.3,-1),n.lineTo(.7,-.65),n.lineTo(1,.5),n.lineTo(.1,1),n.lineTo(-.85,.6),n.fill(),n.fillStyle="#ac8795",n.beginPath(),n.moveTo(-1,0),n.lineTo(-.3,-1),n.lineTo(.7,-.65),n.lineTo(-.24,-.54),n.fill(),n.restore()}for(let c of Qi.slice(0,36)){let u=kd(2.2*s-.7-c.x);n.fillStyle="#dcad9955",n.globalAlpha=gn(u*mc),n.beginPath(),n.arc(210+220*c.z+100*u,l+23*c.x-91*u*c.y,45*u+22,0,Ti),n.fill()}}if(i==="clock"&&(n.globalAlpha=.52,Xg(n,a,195,115+26*s,r)),i==="birds"){n.fillStyle=e.mood==="dark"?"#ffdda9":"#161a32";for(let l=0;l<14;l++){let c=Qi[l],u=10+24*c.z,d=gn(r*(4+c.z*2)+c.phase),h=Mi(1500*c.x+r*(60+44*c.z),1500)-110,f=40+180*c.y+19*gn(r*1.33+c.phase);n.save(),n.translate(h,f),n.scale(u,u),n.beginPath(),n.moveTo(-1,-.5*d),n.quadraticCurveTo(-.48,-.45,0,0),n.quadraticCurveTo(.46,-.45,1,-.5*d),n.quadraticCurveTo(.4,-.27,0,.16),n.quadraticCurveTo(-.45,-.25,-1,-.5*d),n.fill(),n.restore()}}if(i==="stars"){for(let h of Qi)n.globalAlpha=(.6+.4*gn(h.phase+r*2))*(.2+h.z*.8),n.fillStyle="#fff2d2",n.fillRect(h.x*1280,h.y*340,1+2*h.z,1+2*h.z);let l=Mi(r*.53,1),c=1280-l*1340,u=10+300*l;n.globalAlpha=gn(mc*l);let d=n.createLinearGradient(c,u,c+242,u-55);d.addColorStop(0,"#ffffff"),d.addColorStop(1,"#baffff00"),n.strokeStyle=d,n.lineWidth=2.5,n.beginPath(),n.moveTo(c,u),n.lineTo(c+242,u-55),n.stroke()}if(i==="lightning"){n.globalAlpha=.94*Math.exp(-Math.abs(s-.32)*23),n.strokeStyle="#e6faff",n.lineWidth=3,n.beginPath(),n.moveTo(a,0);for(let l=1;l<17;l++)n.lineTo(a+75*(Fs(o+l)-.5)+l*3,l*17);n.stroke()}n.restore()}function Qo(n,e){let{motif:t,t:i,world:r,mood:s}=e;if(n.save(),t==="rain"||t==="lightning"||t==="none"&&s==="dark"&&r==="city"){n.lineWidth=1.2,n.strokeStyle="#c6eeff65",n.beginPath();for(let o of Qi){let a=.35+o.z,l=Mi(o.x*1360-i*144*a,1360)-40,c=Mi(o.y*800+i*945*a,800)-40;n.moveTo(l,c),n.lineTo(l-4*a,c+26*a)}n.stroke(),n.lineWidth=1,n.strokeStyle="#a4e6ff66";for(let o of Qi.slice(0,32)){let a=Mi(i*1.7+o.phase,1);n.globalAlpha=1-a,n.beginPath(),n.ellipse(o.x*1280,530+o.y*190,a*26,a*3,0,0,Ti),n.stroke()}}else if(["flowers","wind","snow","fire","hearts"].includes(t)){let o=t==="fire",a=t==="hearts",l=t==="snow";if(n.fillStyle=o?"#ffb052":a?"#ff94ab":l?"#fff9ed":t==="flowers"?"#ffbdc7":"#f6af65",o){let c=n.createLinearGradient(0,350,0,710);c.addColorStop(0,"#ff540000"),c.addColorStop(1,"#ff540083"),n.save(),n.fillStyle=c,n.fillRect(0,350,1280,370),n.restore()}for(let c=0;c<(a?16:o||l?158:49);c++){let u=Qi[c],d=.3+u.z,h=Mi(u.x*1400+i*d*(t==="wind"?240:34)+45*gn(u.phase+i),1400)-60,f=Mi(u.y*800+i*d*(o?-155:a?-45:62),800)-40;n.globalAlpha=(.28+u.z*.58)*(o?.74+.24*gn(6*i+u.phase):1),n.beginPath(),a?(n.moveTo(h,f),n.bezierCurveTo(h-18*d,f-11*d,h-5*d,f-18*d,h,f-10*d),n.bezierCurveTo(h+5*d,f-18*d,h+18*d,f-11*d,h,f)):n.ellipse(h,f,d*(l?2:o?1.6:7),d*(o?4:2),l?0:o?.2:i+u.phase,0,Ti),n.fill()}}n.restore()}var mc,gn,Ud,Ti,kd,Mi,Fs,Qi,gc=_e(()=>{({PI:mc,sin:gn,cos:Ud}=Math),Ti=2*mc,kd=n=>Math.max(0,Math.min(1,n)),Mi=(n,e)=>n-e*Math.floor(n/e),Fs=n=>Mi(gn(37.41*n+11.7)*42132.774,1),Qi=Array.from({length:225},(n,e)=>({x:Fs(e),y:Fs(e+311),z:Fs(e+696),phase:Ti*Fs(e+92)}))});function yc(n,e){return n.find(([,t])=>t.test(e))?.[0]}function xc(n){let e=String(n||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),t=yc(Yg,e),i=yc($g,e)??(t==="birds"?"coast":void 0),r=yc(jg,e),s=/\b(walk\w*|run\w*|travel\w*|step\w*|dance|street\w*)\b/.test(e)?"profile":/\b(leave|leaving|away|goodbye|follow\w*|road|going|go|escape)\b/.test(e)?"follow":/\b(eyes?|look|face|kiss|breath\w*|listen|smile|love|cry|whisper)\b/.test(e)?"close":/\b(sky|skies|high|fly\w*|wings?|rise|stars?|heaven|aerials|birds?)\b/.test(e)?"aerial":/\b(fall\w*|down|ground|thunder\w*|knees?)\b/.test(e)?"low":void 0;return{key:e,motif:t,world:i,mood:r,angle:s}}function Vd(n,e,t,i){let r=Number.isFinite(t)&&t>0?t:110,s=60/r,o=Math.min(6,Math.max(2.6,s*(r<90?4:8))),a=xc(e),l=n.filter(([y,S,b])=>S>0&&y<i&&S>y&&b).map(([y,S,b])=>({s:y,e:S,...xc(b)})).sort((y,S)=>y.s-S.s),c=!l.some(y=>y.world||y.mood||y.motif||y.angle),u=new Map,d=[];if(!Number.isFinite(i))return d;let h=0,f=a.world??"city",p=0,g=a.mood??"cold",m=0;for(;h<i;){let y=d.length,S=d[y-1],b=o*[1,1,.75,1.25,1,.75,1,1.25][y%8],v=h+b,E=l.filter(te=>te.s-h>=1.9&&Math.abs(te.s-v)<o*.44),M=te=>Math.abs(te.s-v)-(te.world||te.motif?o*.29:0),C=E.sort((te,ue)=>M(te)-M(ue))[0]?.s??Math.max(h+2,Math.round(v/s)*s);i-C<1.3&&(C=i);let _=l.filter(te=>te.s<C&&te.e>h),w=te=>Math.min(te.e,C)-Math.max(te.s,h);_.sort((te,ue)=>w(ue)-w(te));let L=_[0],z=!c&&L&&L.s>=h&&L.key.length>7?u.get(L.key):void 0,D=!L,A=Math.floor(h/(4*o)),P=_.find(te=>te.world)?.world;(P||z)&&(m=h);let x=D||c||h-m>=o*6,B=D?l.find(te=>te.s>=C&&te.s-C<o):void 0,R=A===0&&a.world?a.world:Zg[A%4],F=P??z?.world??B?.world??(x?R:void 0);F&&F!==f&&(y===0||h-p>=o*1.65)&&(f=F,p=h,m=h);let T=_.find(te=>te.motif)?.motif??z?.motif??(D&&y%3===0?a.motif:void 0)??"none";g=L?.mood??z?.mood??B?.mood??(x?(A===0?a.mood:void 0)??Kg[A%4]:g);let O=z?.angle??L?.angle??Mr[y%Mr.length];y===0?O="wide":y===1&&f==="city"&&!L?.angle?O="profile":h===p&&!L?.angle&&(O="aerial");let k=l.find(te=>Math.abs(te.s-C)<.01)?.angle;(O===S?.angle||!L?.angle&&y>0&&O===k)&&(O=Mr.slice(y%Mr.length).concat(Mr.slice(0,y%Mr.length)).find(ue=>ue!==S?.angle&&ue!==k));let Y={start:h,end:C,index:y,angle:O,mood:g,motif:T,world:f};d.push(Y),L&&L.s>=h&&!u.has(L.key)&&u.set(L.key,Y),h=C}return d}var $g,Yg,jg,zd,Mr,Zg,Kg,bc=_e(()=>{$g=[["city",/\b(streets?|city|town|hometown|traffic|avenue|train|stations?|subway|bars?|windows?|houses?|stores?|neon|downtown|sidewalk|cars?|home)\b/],["coast",/\b(seas?|ocean|waves?|water|shore|beach|river|tide|sail\w*|ship|islands?|swim\w*|drown\w*|waterfall|harbou?r|sands?|coast)\b/],["mountain",/\b(landslide|mountains?|hills?|valley|peaks?|climb\w*|trees?|forest|woods?|meadow|fields?|leaves|countryside|wild|snow|rocky)\b/],["cosmos",/\b(sky|skies|stars?|galaxy|space|void|cosmos|universe|planets?|moon\w*|heaven\w*|aerials|orbit|eternity|infinity|satellites?)\b/]],Yg=[["rockfall",/\b(landslide|avalanche|earthquake|tumbling rocks)\b/],["lightning",/\b(lightning|thunder\w*|storm\w*|electric\w*|flash\w*)\b/],["rain",/\b(rain\w*|tears?|cry|cries|crying|weep\w*|drip\w*|pouring|wet)\b/],["fire",/\b(fire\w*|burn\w*|flames?|sparks?|ashes|smoke|hell|heat|inferno)\b/],["birds",/\b(birds?|fly\w*|flew|wings?|doves?|eagles?|soar\w*|feathers?|ravens?|swallows?)\b/],["snow",/\b(freeze|freezing|snow\w*|winter|frost\w*|ice|frozen|chill\w*)\b/],["clock",/\b(clocks?|time|hour\w*|minutes?|seconds?|tick\w*|moments?|years?|midnight|late|yesterday)\b/],["flowers",/\b(bloom\w*|flowers?|roses?|garden|petals?|spring|blossoms?|daisies)\b/],["wind",/\b(wind|winds|breeze|blow\w*|leaves|hurricane|haze|whisper\w*)\b/],["stars",/\b(stars?|sky|skies|glitter\w*|heaven\w*|moon\w*|shine|shining|lights?|galaxy|dream\w*|fantasy)\b/],["hearts",/\b(love\w*|loving|hearts?|kiss\w*|darling|romance|sweetheart|honey|embrace)\b/]],jg=[["dark",/\b(dark\w*|black|night\w*|death|dead|die|dying|hell|blood|scared|fear|killed|suicide|pain|thunder\w*|shadows?|scars?|lonely|alone)\b/],["cold",/\b(blue|cold|winter|gone|empty|tears?|rain\w*|cry\w*|leave|leaving|lost|goodbye|snow|farewell|sad\w*|sorry|missing)\b/],["bright",/\b(day\w*|sun\w*|morning|rise|wake|happy|free\w*|joy|laugh\w*|dance|dancing|smile\w*|fly\w*|shine|aerials)\b/],["warm",/\b(love\w*|heart\w*|home|kiss\w*|fire|remember|gold\w*|summer|hold|mama|family|dream\w*|tonight|hope)\b/]];zd=n=>xc(n).motif??"none",Mr=["wide","follow","profile","close","low","aerial","profile","follow","low","close","wide","aerial"],Zg=["city","mountain","coast","cosmos"],Kg=["cold","warm","bright","dark"]});function Wd(n){if(wc.has(n))return wc.get(n);let e=new OffscreenCanvas(384,1152),t=e.getContext("2d"),i=vc[n],r=n*713;function s(a,l,c,u,d){t.fillStyle=d,t.fillRect(a,l,c,u)}s(0,0,384,1152,["#162239","#1f1e37","#271d36"][n%3]);for(let a=0;a<1200;a++)s(384*It(a),1152*It(a+89),24,2,"#ffffff08");for(let a=0;a<960;a+=120){s(0,a,384,14,"#0b1123"),s(0,a,384,2,"#9bc7ff50");for(let l=0;l<5;l++){let c=16+l*74,u=r+a+l;s(c,a+27,55,78,"#050e21"),It(u)>.52&&(s(c+3,a+31,48,69,It(u+7)>.6?"#ffbc75a0":i+"55"),s(c+3,a+31,48,It(u+6)*54,"#15172dd9"),s(c+3,a+96,48,3,"#ffd294bb")),s(c+26,a+29,4,75,"#081426"),s(c,a+67,55,4,"#081426"),s(c-4,a+105,63,4,"#37415c")}if((n+a/120)%3===0){s(8,a+85,368,4,"#0b1021"),s(8,a+111,368,6,"#0b1021");for(let l=9;l<376;l+=9)s(l,a+85,2,28,"#0b1021")}}s(0,960,384,192,"#0a0d1c");let o=t.createLinearGradient(0,1010,0,1140);o.addColorStop(0,i),o.addColorStop(1,"#191632"),s(12,1022,360,116,o);for(let a=20;a<370;a+=9)s(a,1108-32*It(a+n),7,59,"#141429ac");for(let a=10;a<=370;a+=60)s(a,1020,7,120,"#090c1a");return s(8,1052,370,4,"#0d1125"),s(180,1083,4,20,"#ffffff"),t.shadowColor=i,t.shadowBlur=14,s(9,1013,366,4,i),s(9,963,366,3,i),t.textAlign="center",t.font="bold 37px sans-serif",t.fillStyle=i,t.fillText(Sc[n].split("").join(" "),192,1003),t.shadowBlur=0,s(0,1140,384,12,"#222339"),s(8,1141,368,2,i),wc.set(n,e),e}function Bs(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"a8"),s.addColorStop(.26,r+"40"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function qd(n,e){n.save();let{angle:t,t:i,u:r,mood:s,index:o}=e,a=t==="profile",l=t==="close",c=t==="aerial",u=t==="low",d=t==="follow",h=s==="warm"||s==="bright",p=h?"#ff9460":s==="cold"?"#5ddffc":"#ff5d9e",g=o%2?1:-1,m=c?100:u?461:l?334:a?370:d?302-51*r:330-60*r,y=640+g*(c?240:d?80:l?310:160)*Jg(r*2.6),S=u?566:l?960:716,b=c?4.95:u?.54:l?1.26:1.62,v=(d?1:-1)*1.45*i,E=x=>S/x,M=x=>m+b*E(x),C=(x,B,R,F,I)=>{n.fillStyle=I,n.fillRect(x,B,R,F)},_=(x,...B)=>{n.fillStyle=x,n.beginPath(),n.moveTo(B[0],B[1]);for(let R=2;R<B.length;R+=2)n.lineTo(B[R],B[R+1]);n.closePath(),n.fill()},w=n.createLinearGradient(0,0,0,Tr(220,m));w.addColorStop(0,"#090e2c"),w.addColorStop(.55,h?"#92395e":"#34336f"),w.addColorStop(1,p),C(0,0,1280,720,w),Bs(n,y,m-60,262,p);for(let x=0;x<3;x++){let B=[32,50,76][x],R=(y-640)*(.62+.1*x)-(a?i*18*(x+1):0);for(let F=ea(-R/B);F*B+R<1280;F++){let I=F*B+R,T=(.15+It(F+40*x)*.7)*Tr(110,m)*(1-.22*x),O=m-T;C(I,O,B-1,T+2,["#483760","#29264b","#141832"][x]),F%3===0&&(C(I+B*.71,O-19,2,19,"#252242"),C(I+B*.71,O-19,2,2,"#ff8a83"));for(let k=0;k<9;k++)C(I+4+It(F*61+k)*(B-10),O+It(k*75+F)*T,3,2,k%2?p+"84":"#c8eaff73")}}let L=n.createLinearGradient(0,m,0,720);L.addColorStop(0,h?"#915171":"#495285"),L.addColorStop(.25,"#242440"),L.addColorStop(1,"#090d20"),C(0,m,1280,720-m,L);let z=(x,B,R,F,I)=>{if(x+R<0||x-R>1280||B>720)return;let T=n.createLinearGradient(0,B,0,B+F);T.addColorStop(0,I+"60"),T.addColorStop(1,I+"00"),_(T,x-R*.45,B,x+R*.45,B,x+R,B+F,x-R,B+F);for(let O=0;O<13;O++)C(x-R*.7+It(O+90)*R,B+F*It(O),R*It(O+76),1+It(O+92)*2,"#080e28a1")},D=(x,B,R,F)=>{x<-R||x>1280+R||(C(x-R*.045,B-3.6*R,R*.09,3.6*R,"#080f21"),C(x-R*.095,B-.65*R,R*.19,.65*R,"#111328"),C(x,B-3.6*R,F*R*.7,R*.06,"#0b1026"),C(x+.4*R*F,B-3.57*R,.35*R*F,.06*R,"#fffcca"),Bs(n,x+.58*R*F,B-3.54*R,R*.93,"#ffd193"),_("#ffda8a0c",x+.4*R*F,B-3.51*R,x+.7*R*F,B-3.51*R,x+2*R*F,B,x-R*F,B))};if(a){let x=112+18*r,B=570,R=Un(i*165,5376)*x/112+60*r;for(let F=ea(R/(8*x));F*8*x-R<1280;F++){let I=F*8*x-R,T=Un(F,6);n.drawImage(Wd(T),I,B-24*x,8*x+1,24*x),z(I+4*x,B,x*4,x*3,vc[T]),D(I+1.4*x,B+12,x,1)}for(let F=0;F<10;F++){let I=F*200-Un(R,200);_("#07091c80",I,B,I+2,B,I+2+(I-640)*.48,720,I+(I-640)*.48,720)}return C(0,669,1280,3,"#918a9766"),C(0,672,1280,9,"#080d1b"),n.restore(),{x:500+148*r,y:618,height:335+48*r,facing:"right"}}for(let x of[-1,1]){let B=(720-m)/b*x;_("#11132899",y,m,y+B*3.6,720,y+B*7,720),_("#8591ab87",y,m,y+B*3.56,720,y+B*3.6,720),_("#ffbd6661",y,m,y+B*.21,720,y+B*.24,720);for(let R=0;R<12;R++){let F=.5+R*5-Un(v,5);if(F<=.3)continue;let I=x*E(F),T=x*E(F+2.2);_("#e5eaff73",y+2.92*I,M(F),y+3*I,M(F),y+3*T,M(F+2.2),y+2.92*T,M(F+2.2))}}let A=20-Un(v+8,20);if(A>.4)for(let x=-7;x<7;x++){let B=E(A),R=E(A+2.3);_("#c2d9ff4d",y+x*.49*B,M(A),y+(x*.49+.31)*B,M(A),y+(x*.49+.31)*R,M(A+2.3),y+x*.49*R,M(A+2.3))}for(let x=0;x<380;x++){let B=m+Un(It(x+37)+v*.013,1)*(720-m);C(It(x)*1280,B,It(x+5)*38,1,x%2?"#8495e825":"#07081e65")}for(let x of[-1,1]){for(let R=11;R>=-1;R--){let F=R*8-Un(v,8)+x*1.2,I=Un(R+ea(v/8)+x*7,6);if(F+8<1)continue;let T=y+x*5.4*E(F+8);if(T<0||T>1280)continue;let O=Tr(F,5.4*S/(x>0?1281-y:y+1)),k=E(O),Y=y+x*5.4*k,te=Wd(I),ue=vc[I],V=_c(260,Tr(1,Math.ceil(Hd(T-Y)/3)));for(let fe=0;fe<V;fe++){let ye=S/(k+(E(F+8)-k)*fe/V),Ce=S/(k+(E(F+8)-k)*(fe+1)/V),Le=y+x*5.4*E(ye),Ue=y+x*5.4*E(Ce);if(_c(Le,Ue)>1280||Tr(Le,Ue)<0)continue;let Me=E((Ce+ye)*.5);n.drawImage(te,(x===1?F+8-Ce:ye-F)*48,0,(Ce-ye)*48,1152,_c(Le,Ue),m+(b-24)*Me,Hd(Ue-Le)+.65,24*Me)}let X=E((O+F+8)/2),J=y+x*5.4*X;if(F>25&&_("#5355824a",Y,M(F),T,M(F+8),T,m+(b-24)*E(F+8),Y,m+(b-24)*k),z(J,m+b*X,1.4*X,6*X,ue),F<1||F<O*.67)continue;let j=E(F),Q=y+x*4.85*j,ee=M(F)-5.6*j;C(Q-.34*j,ee,.68*j,2.65*j,"#090e21"),C(Q-.31*j,ee,.62*j,2.6*j,ue),C(Q-.28*j,ee+.03*j,.56*j,2.54*j,"#19152d"),n.font="bold "+Tr(1,.38*j)+"px sans-serif",n.fillStyle=ue,n.textAlign="center",n.textBaseline="middle";for(let fe=0;fe<Sc[I].length;fe++)n.fillText(Sc[I][fe],Q,ee+(.35+.46*fe)*j);Bs(n,Q,ee+1.25*j,1.5*j,ue),I%2===0&&D(y+x*3.95*j,M(F),j,-x)}let B=Un(10+x*6-i*(x<0?5:-4)-v,18);for(let R=3;R>=0;R--){let F=B+R*18;if(F<.65)continue;let I=E(F),T=y+x*2.1*I,O=M(F),k=x===-1?"#fff1c5":"#ff4a63";_("#0a1022",T-.85*I,O,T-.85*I,O-.65*I,T-.52*I,O-1.13*I,T+.52*I,O-1.13*I,T+.85*I,O-.65*I,T+.85*I,O),_("#314166",T-.62*I,O-.69*I,T-.46*I,O-1.06*I,T+.46*I,O-1.06*I,T+.62*I,O-.69*I),C(T-.8*I,O-.23*I,1.6*I,.025*I,"#7494ad"),C(T-.18*I,O-.33*I,.36*I,.12*I,"#aba2b0"),C(T-.52*I,O-1.13*I,1.04*I,.025*I,"#8486ad");for(let Y of[-1,1])C(T+Y*.72*I-.11*I,O-.15*I,.22*I,.15*I,"#050616"),C(T+Y*.81*I-.12*I,O-.77*I,.24*I,.085*I,"#13142b");for(let Y of[-1,1]){let te=T+Y*.55*I;z(te,O,.18*I,2.2*I,k),Bs(n,te,O-.51*I,.6*I,k),C(te-.16*I,O-.55*I,.32*I,.075*I,k)}}}Bs(n,y,m,c?133:84,h?"#f7ab83":"#8288cd");let P=l?890+120*r:c?126+45*r:u?435+67*r:d?345+55*r:228+78*r;return n.restore(),{x:y+g*(l?60:45)*Gd(r*2.7),y:m+b*P/1.78,height:P,facing:d?"back":"front"}}var Gd,Jg,Hd,ea,_c,Tr,Un,It,vc,Sc,wc,Xd=_e(()=>{({sin:Gd,cos:Jg,abs:Hd,floor:ea,min:_c,max:Tr}=Math),Un=(n,e)=>n-e*ea(n/e),It=n=>Un(Gd(73.27*n+17.1)*4151.73,1),vc=["#65f7fc","#ff5d89","#ffba66","#bb99ff","#62ebcf","#ff8158"],Sc=["VINYL","RUBY","DINER","LUNA","METRO","HOTEL"],wc=new Map});function Ze(n){let e=Ei(n*127.1+311.7)*43758.5453;return e-Zd(e)}function Ac(n){let e=Zd(n),t=n-e;return Ze(e)+(Ze(e+1)-Ze(e))*t}function Kd(n,e){let{t,u:i,angle:r,world:s}=e,o=s==="cosmos",a=s==="coast",l=r==="aerial",c=r==="low",[u,d,h,f,p,g,m]=$d[e.mood]||$d.cold,[y,S,b,v]=jd[r]||jd.wide,E=l?205:c?468:r==="close"?396:338,M=(i-.5)*(r==="profile"?550:r==="close"?240:116),C=1+(l?-.18:.14)*(i-.5),_=e.index%3===2,w=E,L=(r==="low"?325:r==="close"?940:r==="wide"?817:866)-M*.09,z=w-(o?160:l?75:c?167:102),D=o?l?92:163:r==="close"?90:58,A=e.index%5*53;function P(T,O,...k){let Y=n.createLinearGradient(0,T,0,O);return k.forEach((te,ue)=>Y.addColorStop(ue/(k.length-1),te)),Y}function x(T,O,k,Y){let te=n.createRadialGradient(T,O,0,T,O,k);te.addColorStop(0,Y),te.addColorStop(1,Y.slice(0,7)+"00"),n.fillStyle=te,n.fillRect(T-k,O-k,2*k,2*k)}function B(T,O,k,Y){n.fillStyle=Y,n.beginPath(),n.arc(T,O,k,0,Yd),n.fill()}function R(T,...O){n.fillStyle=T,n.beginPath(),n.moveTo(O[0],O[1]);for(let k=2;k<O.length;k+=2)n.lineTo(O[k],O[k+1]);n.closePath(),n.fill()}if(n.save(),_&&(n.translate(1280,0),n.scale(-1,1)),n.fillStyle=P(0,w,o?"#050621":u,o?u:d,o?d:h),n.fillRect(0,0,1280,720),o||e.mood==="dark"||e.mood==="cold"){if(o)for(let T=0;T<11;T++)x(T*140-M*.18,240+106*Ei(T*.64+2),210,d+"45");n.fillStyle=f;for(let T=0;T<(o?410:92);T++){let O=Ze(T)*1420-70-M*.12,k=Ze(T+271)*w,Y=Ze(T+318);n.globalAlpha=(.65+.3*Qg(T+t*1.3))*(1-k/w),n.fillRect(O,k,.6+Y,.6+Y),Y>.971&&(n.fillRect(O-2,k,6,1),n.fillRect(O,k-2,1,6))}n.globalAlpha=1}if(x(L,z,D*(o?2:6),h+"ad"),o){let T=function(k,Y){for(let te=0;te<16;te++){let ue=D*(1.43+te*.062);n.strokeStyle=[h+"83",d+"93",f+"58"][te%3],n.lineWidth=1+Ze(te)*4,n.beginPath(),n.ellipse(0,0,ue,ue*.233,0,k,Y),n.stroke()}};n.save(),n.translate(L,z),n.rotate(-.26),T(Mc,Yd);let O=n.createRadialGradient(-D*.62,-D*.81,0,0,0,D*1.05);O.addColorStop(0,f),O.addColorStop(.23,h),O.addColorStop(.5,d),O.addColorStop(.83,u),O.addColorStop(1,m),B(0,0,D,O),n.save(),n.clip();for(let k=0;k<39;k++)n.fillStyle=k%2?f+"0d":m+"18",n.fillRect(-D,(Ze(k)*2-1)*D,D*2,1+Ze(k+16)*7);n.restore(),T(0,Mc),n.restore(),B(318-M*.28,z+64,26,P(z+38,z+90,h,d,u)),x(318-M*.28,z+64,65,h+"22")}else{B(L,z,D,P(z-D,z+D,f,h));for(let T=0;T<27;T++){let O=Ze(T+7)*1700-270-M*.21+Ei(t*.13)*11,k=w*(.36+.58*Ze(T)),Y=80+Ze(T+52)*263;R(T%3?f+"21":d+"39",O,k,O+Y*.7,k-2-Ze(T+1)*9,O+Y,k+1)}}n.translate(640,w),n.scale(C,C),n.translate(-640,-w);for(let T=0;T<3;T++){let Y=function(te){let ue=(te+O)/k+T*97+A,V=30+Ac(ue)*128+Ac(ue*3)*37+Ac(ue*13)*10;return w+T*45-V*(a?.51*Math.min(1,Ls(te-L)/460):o?.67:1)},O=M*(.11+T*.11),k=174-T*35;n.globalAlpha=[.41,.71,1][T],n.fillStyle=[p,p,g][T],n.beginPath(),n.moveTo(-120,830);for(let te=-120;te<=1404;te+=4)n.lineTo(te,Y(te));if(n.lineTo(1404,830),n.fill(),!a)for(let te=-15;te<19;te++){let ue=te*k-O;if(ue<-120||ue>1400||Y(ue)>Y(ue-50)||Y(ue)>Y(ue+50))continue;let V=ue<L?1:-1,X=Y(ue);R(f+"33",ue,X+1,ue+V*21,Y(ue+V*21)+2,ue+V*62,Y(ue+V*62)+5,ue+V*86,X+85,ue+V*36,X+39,ue+V*42,X+61)}n.globalAlpha=1,n.fillStyle=P(w-113+T*45,w+26+T*45,h+"00",h+"43"),n.fillRect(-120,w-113+T*45,1520,148)}if(a){n.fillStyle=P(w,w+275,d,g,m),n.fillRect(-120,w,1520,550);let T=(L-640)/C+640;for(let ue=0;ue<435;ue++){let V=Ze(ue)**2,X=w+V*231,J=Ze(ue+65)*1670-175-M*(.15+V*.5)+Ei(t*1.7+ue)*V*17;n.fillStyle=ue%2?h+"37":m+"4d",n.fillRect(J,X,10+V*70*Ze(ue+1),.65+V*2),ue%2&&(n.fillStyle=f+(ue%3?"78":"d0"),n.fillRect(T+(Ze(ue+93)-.5)*(90+V*265)+Ei(t*3+ue)*10,X,2+Ze(ue+44)*23,1+V*1.5))}let O=239-M*.36,k=w+21;R(m,-120,w-47,O-80,w-10,O+32,w-7,O+88,k-8,O+161,k+6,O+252,k+21,-120,k+28),n.save(),n.translate(O,w-4),R(m,-24,0,-11,-124,11,-124,24,0),R(f+"ac",-1,0,2,-124,11,-124,24,0),n.fillStyle=m,n.fillRect(-20,-127,40,6),n.fillRect(-14,-148,28,22),R(m,-20,-148,0,-163,20,-148),n.fillStyle=f,n.fillRect(-9,-145,18,15);let Y=Ei(t*.68)*525,te=n.createLinearGradient(0,-139,Y||1,-139);te.addColorStop(0,f+"65"),te.addColorStop(1,f+"00"),R(te,0,-139,Y,-180,Y,-61),x(0,-137,54,f+"d9");for(let ue=0;ue<3;ue++){let V=-87-ue*62;n.fillStyle=m,n.fillRect(V-26,-27,52,28),R(m,V-32,-26,V,-45,V+32,-26),n.fillStyle=h,n.fillRect(V-18,-21,10,8),n.fillRect(V+6,-21,10,8)}n.restore();for(let ue=0;ue<18;ue++){let V=Ze(ue+5)*1600-152-M*.61,X=w+70+Ze(ue+38)*151,J=10+Ze(ue+205)*50;Ls(V-T)<137||(R(m,V-J,X,V-J*.5,X-J*.47,V+J*.23,X-J*.65,V+J,X+4),n.fillStyle=f+"91",n.fillRect(V-J-6,X+3,2*J+14+Ei(t*2+ue)*14,1.8))}}if(!a&&!o)for(let T=0;T<2;T++)for(let O=-36;O<106;O++){let k=O*19-M*(.52+T*.25),Y=w+141+T*51-Ls(k-650)*.16+Ei(O*.23)*12,te=(.38+Ze(O+22)*.73)*(51+Ls(k-650)*.144)*(1+T*.47);n.fillStyle=T?m:g,n.fillRect(k-10,Y,21,489),n.beginPath(),n.moveTo(k,Y-te);for(let ue of[-1,1]){n.moveTo(k,Y-te);for(let V=1;V<=5;V++)n.lineTo(k+ue*te*(.06+V*.019),Y-te*(1-V*.18)),n.lineTo(k+ue*te*.03,Y-te*(1-V*.155));n.lineTo(k,Y+8),n.closePath()}n.fill()}n.restore(),n.save(),_&&(n.translate(1280,0),n.scale(-1,1));let F=l?383:c?539:494,I=r==="profile"?-300:640+M*.64;n.fillStyle=P(F,740,g,m),n.fillRect(0,F,1280,720-F);for(let T=0;T<48;T++){let O=Ze(T)*1940-330-M*(.66+Ze(T)*.3),k=14+Ze(T+64)*95;!a&&Ls(O-I)<107||(R(m,O-k,F+6,O-k*.5,F-k*.28,O+k*.23,F-k*.46,O+k,F+6),R(p,O-k,F+6,O-k*.5,F-k*.28,O+k*.23,F-k*.46,O-k*.47,F-k*.2))}if(r==="profile"){for(let T=-4;T<15;T++){let O=T*135-M;R(m,O,F,O+2,F,O-63,720,O-73,720)}n.fillStyle=h+"90",n.fillRect(0,F+28,1280,3)}else{for(let T of[-1,1]){let O=I+T*43,k=I+T*900;R(m,O,F,k,720,T<0?0:1280,720,T<0?0:1280,F),R(o?h:p,O,F,k,720,k+T*24,720,O+T*2,F);for(let Y=0;Y<10;Y++){let te=((Y+i*2)%10/10)**2;n.fillStyle=o?f:h+"b8",n.fillRect(O+T*896*te,F+(720-F)*te,1+te*24,1+te*6)}}if(!o){for(let T=0;T<134;T++){let O=((Ze(T+49)+i*.16)%1)**2,k=I+(Ze(T+54)-.5)*(75+1610*O);n.fillStyle=T%2?h+"21":m+"6c",n.fillRect(k,F+(720-F)*O,(1+23*O)*Ze(T+207),1+O)}if(!a)for(let T=0;T<6;T++){let O=(T+i*1.6)%6/6,k=O+.056;R(h+"99",I-3-7*O*O,F+(720-F)*O*O,I+3+7*O*O,F+(720-F)*O*O,I+3+7*k*k,F+(720-F)*k*k,I-3-7*k*k,F+(720-F)*k*k)}}if(o){for(let T=-4;T<=4;T++)R(d,I+T*9,F,I+T*180,720,I+T*180+2,720);for(let T=0;T<13;T++)n.fillStyle=d,n.fillRect(0,F+(720-F)*((T+i*2)%13/13)**2,1280,1)}}return n.restore(),{x:_?1280-y:y,y:S,height:b,facing:_&&v==="right"?"left":v}}var $d,Ei,Qg,Mc,Zd,Ls,Kv,Yd,jd,Jd=_e(()=>{$d={warm:["#262052","#bf5461","#ffb865","#ffeed3","#94485b","#3e2442","#19132b"],cold:["#0d2655","#397ea7","#f5acaa","#fff3ce","#495687","#232e57","#10132d"],dark:["#040c29","#16436a","#44c4bc","#e8fff0","#205073","#18203f","#070d23"],bright:["#245b9d","#55bbcc","#fff0b2","#fffae3","#518f9c","#234e62","#11223d"]},{sin:Ei,cos:Qg,PI:Mc,floor:Zd,abs:Ls,pow:Kv}=Math,Yd=Mc*2;jd={wide:[333,557,172,"back"],follow:[583,602,414,"back"],profile:[444,590,349,"right"],close:[404,1e3,865,"front"],low:[710,666,527,"front"],aerial:[586,526,123,"back"]}});function Qd(n,e,t,i=!1){let{x:r,y:s,height:o,facing:a}=t,{t:l,energy:c,beat:u,mood:d,singing:h}=e,{sin:f,cos:p,PI:g,sqrt:m}=Math,y=a==="left"||a==="right",S=a==="back",b="#131429",v=d==="warm"||d==="bright"?"#ffe8a0":"#6ffaff",E="#ffe6bc",M=i?"#228993":"#ca3649",C=i?"#104159":"#712343",_=i?"#98ffe7":"#ff9461",w=i?"#ae6556":"#e49c7a",L=i?"#6b3847":"#9e5359",z=2*g*(.68*l+.11*u)+(i?2.35:0),{gesture:D,strength:A}=e,P=h||S?A:0,x=y||D==="walk"?1:1-P,B=f(z)*x,R=p(z)**2*x,F=f(l*4.1)+(c||0)*1.5,I=180-5*R,T=f(z+.6),O=y?0:4*B;function k(Q,ee,fe=b,ye=1.5){let Ce=new Path2D(Q);ee&&(n.fillStyle=ee,n.fill(Ce)),fe&&(n.lineWidth=ye,n.strokeStyle=fe,n.stroke(Ce))}function Y(Q,ee,fe=1.5){k(Q,"",ee,fe)}function te(Q,ee,fe,ye,Ce){n.beginPath(),n.ellipse(Q,ee,fe,ye,0,0,2*g),n.fillStyle=Ce,n.fill()}function ue(Q,ee,fe,ye,Ce,Le,Ue,Me,Re){let ke=Math.hypot(fe-Q,ye-ee);n.save(),n.translate(Q,ee),n.rotate(Math.atan2(Q-fe,ye-ee)),k(`M${-Ce} 0Q0 ${-1.7*Ce} ${Ce} 0L${Le} ${ke}Q0 ${ke+1.4*Le} ${-Le} ${ke}Z`,Ue),k(`M${-Ce} 0L${-.2*Ce} ${ke*.48}L${-.6*Le} ${ke*.7}L${Le*.5} ${ke}L${-Le} ${ke}Z`,Me,""),Y(`M${Ce} 0L${Le} ${ke*.84}`,Re,1.3),n.restore()}n.save(),n.translate(r,s),n.scale((a==="left"?-1:1)*o/360,o/360),n.lineJoin="round",n.lineCap="round",te(-4,-1,y?76:50,7,"#080d2080"),n.translate(O,-360);function V(Q){let ee=Q*B,fe=Math.max(0,Q*p(z))*x,ye=y?0:Q*16,Ce=I,Le=y?ee*54:Q*14-O,Ue=345-20*fe*fe-(y?0:(S?1:-1)*ee*3),Me=(Ue-Ce)/2,Re=(Le-ye)/2,ke=m(Math.max(0,7056-Me*Me-Re*Re)),Ke=ye+Re+(y?ke:Q*(2+3*fe)),at=Ce+Me-(y?ke*Re/Me:ee*9),He=y&&Q<0;ue(ye,Ce,Ke,at,16,11,He?b:"#303250",b,"#665776"),ue(Ke,at,Le,Ue,12,8,He?b:"#2c304e",b,He?"#51426a":v),n.save(),n.translate(Le,Ue),n.rotate(fe*.37*(y?1:Q)),y||n.scale(Q*.73,1),k("M-10 -9L8 -8L11 0Q14 4 23 5Q27 6 26 13L-10 13Z","#19213e"),k("M-10 8Q2 11 26 8L26 14L-11 14Z",E),Y("M-9 -6L6 -5M6 0L12 -2M10 4L16 2",_,2.2),Y("M-8 1L1 6L8 4",v),n.restore()}function X(Q){let ee=-Q*B,fe=!y||Q>0,ye=y?3:Q*38,Ce=I-105+Q*T*2,Le=y?ee*.52-.1:Q*.17,Ue=y?.28+ee*.52:-Q*.14,Me=0;if(Q===1&&!y&&P){let He;D==="reach"&&(He=[2.45,2.82]),D==="wave"&&(He=[1.69,2.94+.4*f(6*l)]),D==="heart"&&!S&&(He=[-.06,-2.44]),He&&(Le+=(He[0]-Le)*P,Ue+=(He[1]-Ue)*P,Me=Ue)}let Re=ye+55*f(Le),ke=Ce+55*p(Le),Ke=Re+45*f(Ue),at=ke+(45-(y?0:ee*10))*p(Ue);n.save(),n.translate(Ke,at),n.rotate(Me?-Me:y?-ee*.32:Q*.1),k("M-6 -3Q-10 9 -4 18L2 20L7 15L6 9L9 14Q12 5 5 0Z",fe?w:L),Y("M-4 13L-2 18M0 13L1 18",L,1),n.restore(),ue(ye,Ce,Re,ke,14,11,fe?M:C,C,fe?_:b),ue(Re,ke,Ke,at,13,9,fe?M:C,C,fe?_:b),Y(`M${Re-8} ${ke-4}l13 3m-8 3l7 3`,C,2),n.save(),n.translate(Ke,at),n.rotate(-Ue),Y("M-8 -3l16 1",b,6),Y("M-8 -5l15 1",_,1.7),n.restore()}y&&X(-1);let J=y?-44-5*F:-9-5*F;k(`M-30 ${I-31}L${J-45} ${I+63}Q${J} ${I+46} 43 ${I+58}L24 ${I-30}Z`,C),V(y||B>0?-1:1),V(y||B>0?1:-1),n.save(),n.translate(0,I-180),n.rotate(y?.038:-T*.025),y&&n.scale(.72,1);let j=J*(y?1.4:1);if(k(`M-41 72L-13 57L15 57L40 72L31 140L${y?31:49+F*2} 228L13 235L2 176L-9 231L${j-48} ${233+F*4}Q-31 170 -33 129Z`,M),k(`M-40 82L-18 118L-23 137L-10 148L${j-23} 221L${j-48} ${233+F*4}Q-31 170 -33 129Z`,C,""),Y(`M-41 72L-33 129Q-31 170 ${j-48} ${233+F*4}L-12 231`,v,2),Y("M13 58L39 72L31 130",_,3),S||y?(k("M-38 76L33 78L32 109L-4 117L-34 110Z",C),Y("M-31 105L-5 111L27 105",_,2),k("M-31 61Q-7 43 24 64Q25 84 0 98Q-30 89 -31 61Z","#283253"),Y("M-27 61Q-15 80 3 90",v),Y("M0 121L0 170",C)):(k("M-22 65L-2 57L22 65L8 148L14 174L-12 174L-8 135Z","#212942"),k("M-20 56L-30 82L-18 86L-23 98L-5 139L-11 79Z",_),k("M19 56L30 82L19 84L24 94L8 133L10 74Z",C),Y("M0 85L0 145M-23 163L-34 182M22 163L34 182",E)),Y("M-31 145Q-2 152 30 145",C,7),Y("M-31 143L-9 146",_),n.restore(),y||X(-1),X(1),n.save(),n.translate(y?10:2*T,I-180+34),n.rotate(.04*f(l*2.2)-.03*c+(D==="reach"?-.15:D==="heart"?.12:0)*P),k("M-11 2L9 2L12 25L0 34L-14 25Z",L),y||i){let Q=-67-8*F;k(`M-8 20Q-39 19 ${Q} ${39+F*6}L${Q-24} ${38+F*5}Q-51 54 -14 37Z`,i?"#ffbd5e":"#6be7de")}if(k("M-23 20Q0 29 22 19L18 35Q0 41 -23 32Z",i?"#fbb15a":"#66c9cb"),Y("M-20 25L1 33L20 26","#294153",2),i&&k("M-12 -26Q-40 -30 -39 2Q-43 26 -61 35Q-22 27 -26 6L-8 -6Z","#452039"),k("M-22 1Q-29 -28 -5 -31Q21 -36 22 -4L19 13L6 21L-12 16Z",b),!S){k(y?"M-9 -19L17 -17L19 -4L25 4L20 5L16 20L6 21L-7 12L-14 -1Z":"M-18 -12Q1 -29 19 -16L17 4L13 13L3 21L-4 20L-17 7Z",w),k(y?"M-11 -12L5 -14L-2 5L6 20L-9 10Z":"M-18 -12L5 -16L-9 -3L-4 14L5 20L-4 20L-17 7Z",L,""),te(-16,1,4,6,w),te(-16,6,2,2,E);for(let ee of y?[14]:[-8,10]){let fe=D==="heart"&&P>.76||Math.sin(l*1.72+(i?2:0))>.994;Y(`M${ee-4} -5l7 -1`,b,2),fe||(te(ee,-1,3.8,1.8,E),te(ee+1,-1,1.7,2.1,b)),Y(`M${ee-4} -1q3 -3 7 -1`,b,1.4)}y||Y("M3 0L1 5L5 5",L,1.2);let Q=h?4*(e.mouth??Math.abs(f(l*12))):0;Q?te(y?15:3,11,4.8,Q,b):Y(y?"M11 10L18 11":"M-3 10Q3 12 9 10",b),Y(y?"M18 -12L19 -4L25 4L21 4":"M18 -13L17 4L13 13L5 19",E)}k(S?"M-24 7Q-35 -14 -20 -23L-27 -23Q-4 -44 17 -28L15 -34Q33 -20 20 10L15 5L10 19L5 14L-10 18L-21 9Z":"M-22 16L-25 4L-32 6L-25 -9L-35 -6L-24 -22L-30 -24Q-15 -36 4 -32L1 -37Q26 -32 25 -12L14 -19L7 -8L3 -15L-13 -3L-11 -13L-20 -1Z",i?"#46253e":"#1e203c"),Y("M-26 -9Q-19 -28 1 -31M-20 -21L-30 -23",v,2),Y("M-14 -18Q-3 -31 13 -26M-17 -13L-10 -19",i?"#b9564b":"#494578",2),Y("M6 -32Q22 -27 24 -15",_,2.5),n.restore(),n.restore()}var ef=_e(()=>{});function Ec(n,e){n.lineCap=n.lineJoin="round";function t(a,l){n.fillStyle=a,n.fill(),l&&(n.strokeStyle=e,n.lineWidth=l,n.stroke())}function i(a,l,c,u,d,h=0,f=0){n.beginPath(),n.ellipse(a,l,c,u,f,0,2*tf),t(d,h)}function r(a,l,c,u,d,h,f=0){n.beginPath(),n.roundRect(a,l,c,u,d),t(h,f)}function s(a,l,c,u,d,h){n.strokeStyle=d,n.lineWidth=h,n.beginPath(),n.moveTo(a,l),n.lineTo(c,u),n.stroke()}function o(a,l,c=0){let u=new Path2D(a);l&&(n.fillStyle=l,n.fill(u)),c&&(n.lineWidth=c,n.strokeStyle=e,n.stroke(u))}return{oval:i,box:r,line:s,shape:o}}function rf(n,e){let{world:t,angle:i,t:r,u:s,index:o,mood:a}=e,l=t==="cosmos",c=t==="city",u=t==="coast",d=i==="profile",h=i==="aerial",f=i==="low",p=i==="close",g=i==="follow",m=l||a==="dark",y=a==="warm",{oval:S,box:b,line:v}=Ec(n,"#513765"),E=h?270:f?515:425,M=d?422+346*s:p?570+145*s:640+wt(o*7.1)*163*(1-s),C=h?187-46*s:p?704+84*s:d?352:f?438+77*s:g?361+54*s:258+64*s,_=p?762+76*s:h?514-s*36:605,w=(d?540:g?-210:140)*s+o*215,L=h?372:f?560:496,z=n.createLinearGradient(0,0,0,E);if(z.addColorStop(0,m?"#4136a4":y?"#ff7a89":"#39c9fb"),z.addColorStop(1,m?"#ef91e3":y?"#ffe48b":"#fff4c2"),n.fillStyle=z,n.fillRect(0,0,1280,720),m)for(let A=0;A<120;A++){let P=yn(317*A-w*.12,1280),x=yn(121*A,E),B=2+wt(A+r*3);S(P,x,B,B,Et),A%9===0&&(v(P,x-B*3,P,x+B*3,Et,2),v(P-B*3,x,P+B*3,x,Et,2))}let D=M>640?265:1e3;if(S(D,151,105,105,"#ffffff40"),S(D,151,87,87,m?"#fff1bf":"#ffdd57",5),l)S(D,151,108,18,"#f49053",3,-.26),S(D-10,127,74,61,"#ffe7a6"),S(284,254+wt(r)*8,46,46,"#ff83c4",4),S(264,246+wt(r)*8,12,10,"#d261ad");else for(let A=0;A<6;A++){let P=yn(A*319-w*.18+r*13,1770)-230,x=72+A%3*83;b(P-99,x,192,31,16,Et);for(let B=-1;B<=1;B++)S(P+42*B,x+1,32,B?30:56,Et)}for(let A=0;A<13;A++){let P=yn(A*156-w*.26,2028)-324;if(c){let x=161+82*wt(A*21);b(P,E-x,141,x+250,20,m?"#8855aa":"#78b7d8");for(let B=0;B<4;B++)for(let R=0;R<4;R++)b(P+10+B*32,E-x+23+R*40,18,24,6,"#ffffff59")}else{let x=(u?88:205)+68*Ds(A*1.42);S(P,E+74,231,x+94,l?"#8463cc":A%2?"#54c2aa":"#62d5b6",4),!u&&!l&&S(P-42,E-x+22,14,33,"#a1efba",0,.48)}}if(c)for(let A=0;A<9;A++){let P=yn(A*282-w,2538)-365;if(P>1280)continue;let x=[Os,nf,Tc,"#bfa1ff"][A%4],B=L-310-64*wt(A*11);b(P,B,281,L-B+10,17,x,5),b(P-6,B-8,292,25,9,Et,4);for(let R=0;R<3;R++)b(P+19+R*86,B+31,70,61,12,"#4c4688",4),b(P+24+R*86,B+36,60,18,6,"#aa9ae7"),v(P+54+R*86,B+32,P+54+R*86,B+90,Et,5);b(P+14,L-154,253,155,7,"#534287",5);for(let R=0;R<3;R++)b(P+22+R*82,L-141,70,131,4,m?"#ffd477":"#81edf4",3),v(P+35+R*82,L-51,P+77+R*82,L-100,"#ffffff96",12);for(let R=0;R<8;R++)b(P-2+36*R,L-180,36,62,14,R%2?Et:x,3)}else if(u){b(0,E-38,1280,320,0,"#25bcca");for(let x=0;x<94;x++){let B=yn(141*x-w*.73+20*wt(x+r*2),1410)-110;v(B,E-32+x%9*12,B+49+x%43,E-32+x%9*12,x%3?"#8df6e0":Et,4)}let A=yn(r*26-w*.4,1500)-90;n.save(),n.translate(A,E-16+5*wt(r*2)),n.rotate(wt(r)*.08);let{shape:P}=Ec(n,xn);P("M-62 0L65 0L36 29H-32Z",Os,4),P("M0 -108L50 -13L0 -13Z",Et,4),P("M-10 -91L-48 -13H-10Z",Tc,4),n.restore()}else if(!l)for(let A=0;A<16;A++){let P=yn(141*A-w*.86,2256)-207,x=84+49*Ds(A);v(P,L,P,L-x,"#713d55",24),S(P,L-x,67,85,"#208d8e",4),S(P-8,L-x-28,57,62,"#81dd69"),S(P-33,L-x-45,9,18,"#cbffa1",0,.6)}if(b(0,L,1280,720-L,0,l?"#ac8bea":c?"#ffba91":u?"#ffdd97":"#b1ed64"),v(0,L,1280,L,"#513765",4),c){for(let A=0;A<10;A++){let P=yn(A*204-w*1.28,2040)-370;v(P,L,P+(P-640)*.46,720,"#d47b80",3)}v(0,L+121,1280,L+121,"#d47b80",4)}else for(let A=0;A<55;A++){let P=yn(A*278-w*1.3,1450)-90,x=L+18+yn(A*47,700-L);if(S(P,x,9+A%22,5,"#532a7438"),l||u)S(P,x-4,10,5,Et);else for(let B=-1;B<=1;B++)v(P,x,P+9*B,x-11+4*Math.abs(B),"#63b952",4)}return{x:M,y:_,height:C,facing:d?"right":g?"back":"front"}}function sf(n,e,t,i=!1){let{oval:r,line:s,box:o,shape:a}=Ec(n,xn),{x:l,y:c,height:u,facing:d}=t,h=d==="right",f=d==="back",p=i?Os:"#147acb",g=i?Tc:nf,m=i?"#d8bafc":"#ff9841",y=2*tf*(.81*e.t+.11*e.beat)+(i?2.4:0),S=e.singing?e.strength:0,b=e.gesture==="walk"||h?1:1-S,v=wt(y)*b,E=Ds(y)**2*9*b+3*e.energy;n.save(),n.translate(l,c),n.scale(u/300,u/300),r(0,-2,87,11,"#39154b55");function M(C,_,w,L,z,D){s(C,_,w,L,xn,z+8),s(C,_,w,L,D,z)}if(n.translate(0,-300),!i){n.save(),n.translate(-36,228),n.rotate(.19*wt(y));for(let[C,_]of[[xn,27],[m,18]])n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-36,16,-70,-6,-57,-41),n.strokeStyle=C,n.lineWidth=_,n.stroke();r(-57,-41,10,11,Et),n.restore()}for(let C of[-1,1]){let _=h?C*42*v:C*24,w=286-23*Math.max(0,C*Ds(y))*b;M(C*18,218-E,_,w,23,"#544185"),o(_-19,w-18,47,31,14,Et,5),o(_-18,w-15,35,19,9,g),s(_-15,w+4,_+23,w+4,xn,3)}n.translate(0,-E),o(-50,145,100,94,32,p,6),o(-31,198,62,27,13,g,4),f||s(0,171,0,197,xn,4);for(let C of[-1,1]){let _=.35+(h?-v*C*.96:C*v*.26);C===1&&e.gesture==="heart"&&(_-=S*1.31),(e.gesture==="reach"||e.gesture==="wave"&&C===1)&&(_+=(1.9+.21*wt(e.t*8))*S);let w=C*(42+60*wt(_)),L=173+60*Ds(_);M(39*C,171,w,L,24,p),r(w,L,17,17,Et,5),r(w-C*12,L-5,7,7,Et)}n.translate(h?9:0,98),n.rotate(.07*wt(y)+.03*e.energy);for(let C of[-1,1])n.save(),n.scale(C,1),i?(r(57,-58,24,52,m,6,.63+.12*wt(y)),r(57,-58,11,39,Os,0,.63+.12*wt(y))):(a("M25 -58 Q71 -125 78 -76 L81 -10 Z",m,6),a("M42 -54 L69 -79 L70 -31Z","#ff6d71")),n.restore();if(r(0,0,91,77,m,6),!i)for(let C of[-1,0,1])r(C*17,-58,6,13,"#e3642b",0,-C*.25);if(!f){n.save(),n.translate(h?27:0,0),n.scale(h?.73:1,1),r(0,28,65,42,Et);let C=wt(e.t*2.4+(i?1:0))>.991;for(let w of[-1,1])r(w*55,21,14,8,"#ff8782"),C?s(w*33-13,0,w*33+13,0,xn,5):(r(w*33,-7,19,27,"white",4),r(w*33+(h?7:2),-3,12,19,xn),r(w*33+5,-11,5,7,"white")),s(w*32-7,-43,w*32+8,-45+3*w,xn,5);r(0,12,8,6,xn);let _=e.singing?23*(e.mouth??Math.abs(wt(12*e.t))):0;_>2?(r(0,34,16,6+_*.6,xn),r(0,37+_*.32,11,3+_*.17,Os)):a("M-17 27Q0 44 17 27","",5),n.restore()}for(let C of[-1,1])h&&C===1||(o(C*84-14,-26,29,61,14,g,5),s(C*84,-13,C*84,11,Et,6));n.restore()}var wt,Ds,tf,xn,Et,Os,Tc,nf,yn,of=_e(()=>{({sin:wt,cos:Ds,PI:tf}=Math),xn="#301e49",Et="#fff6d9",Os="#ff5872",Tc="#ffbd34",nf="#48e2c7",yn=(n,e)=>(n%e+e)%e});function af(n){n.lineCap="round",n.lineJoin="round";function e(r,s=2,o=Je,a=""){n.beginPath(),n.moveTo(r[0],r[1]);for(let l=2;l<r.length;l+=2){let c=r[l],u=r[l+1],d=Ht(l+r.length)-.5;n.quadraticCurveTo((r[l-2]+c)/2+3*d,(r[l-1]+u)/2-4*d,c,u)}a&&(n.closePath(),n.fillStyle=a,n.fill()),s&&(n.strokeStyle=o,n.lineWidth=s,n.stroke())}function t(r,s,o,a,l=Wt,c=2,u=Je,d=0){n.beginPath(),n.ellipse(r,s,o,a,d,0,Ns*2),l&&(n.fillStyle=l,n.fill()),c&&(n.lineWidth=c,n.strokeStyle=u,n.stroke())}function i(r,s,o){e([r,s-o,r+o*.22,s-o*.18,r+o,s,r+o*.2,s+o*.2,r,s+o,r-o*.17,s+o*.2,r-o,s,r-o*.25,s-o*.2],1.8,Je,na)}return{path:e,oval:t,star:i}}function lf(n,e){let{world:t,angle:i,t:r,u:s}=e,o=i==="aerial",a=i==="low",l=i==="profile",c=i==="close",u=i==="follow",d=t==="coast",h=t==="cosmos",f=o?228:a?437:l?422:342,p=(s-.5)*(l?710:204),g=640+p*.55*(e.index%2?1:-1),{path:m,oval:y,star:S}=af(n);n.save(),n.fillStyle="#fcf6e6",n.fillRect(0,0,1280,720);for(let _=24;_<720;_+=34)m([0,_,1280,_],1.3,"#87b5cc60");for(let _ of[76,81])m([_,0,_,720],1.4,"#d7585866");for(let _=72;_<720;_+=185)y(31,_,10,10,"#d4cfbf",1,"#cfc4ae");let b=932-p*.09,v=o?96:147,E=h?109:69;if(y(b,v,E,E,na,0),y(b-5,v-3,E+1,E-2,"",3),h){y(b,v,181,26,"",4,Je,-.29),y(b,v,197,29,"",1.7,Je,-.29);for(let _=0;_<47;_++)S(90+Ht(_)*1180-p*.06,22+Ht(_+119)*(f-32),3+9*Ht(_+12)+2*Ot(r+_));y(265,153,51,51,Wt,3);for(let _=0;_<6;_++)y(267+33*er(_),152+31*Ot(_*3.4),6+_,4,"#cecac6",1)}else{for(let _=0;_<15;_++){let w=_*Ns*2/15+.08*r;m([b+er(w)*83,v+Ot(w)*83,b+er(w)*(95+_%3*8),v+Ot(w)*(95+_%3*8)],3)}for(let _=0;_<4;_++){let w=65+373*_-p*.15+Ot(.45*r+_)*8,L=62+Ht(_)*88;n.save(),n.translate(w,L),n.scale(.68+_*.12,.68+_*.12);let z=new Path2D("M0 24 Q-7 -16 39 -6 C45 -60 112 -59 123 -8 Q169 -21 173 21 Z");n.fillStyle=Wt,n.fill(z),n.strokeStyle=Je,n.lineWidth=2.4,n.stroke(z),m([10,31,86,30],1.5),n.restore()}}if(t==="city")for(let _=0;_<2;_++){let w=_?143:71,L=(_?.76:.25)*p,z=_?Je:"#77818e";for(let D=Rc(L/w)-1;D*w-L<1300;D++){let A=D*w-L,P=f-(_?102:118)-Ht(D+33*_)*(o?72:154);if(m([A,f,A+2,P,A+w-2,P-3,A+w,f+2],_?3:1.6,z,_?Wt:"#e1e8e6"),D%3===0&&(m([A+22,P-2,A+20,P-45,A+22,P-11,A+46,P-12],2,z),y(A+20,P-46,4,4,Us,1)),_&&P<f-99){m([A+8,f,A+8,f-58,A+w-8,f-58,A+w-9,f],2,Je,"#e3f2ee");for(let x=0;x<8;x++){let B=A+8+x*16;m([B,f-64,B+16,f-64,B+20,f-43,B-4,f-43],1.4,Je,x%2?Wt:D%2?ta:Us)}m([A+64,f-43,A+64,f,A+62,f,A+62,f-41],2)}for(let x=P+15;x<(_?f-82:f-14);x+=27)for(let B=0;B<(_?4:3);B++){let R=A+11+B*(_?32:20);m([R,x,R+11,x-1,R+12,x+14,R,x+15],1.3,z,Ht(D*2+B+x)>.76?na:Wt)}}}else if(d){m([0,f,1280,f+3,1280,560,0,560],2,Je,"#c7e4e7");for(let L=0;L<95;L++){let z=Ht(L)*1320-40+12*Ot(L+r)-p*.1,D=f+10+Ht(L+124)*167;m([z,D,z+11,D-5,z+22,D,z+33,D-4,z+44,D],1.6,L%3?ta:Je)}let _=313-p*.25,w=f+37+4*Ot(r*2);m([_-88,w,_+88,w-5,_+58,w+24,_-59,w+24],3,Je,Us),m([_,w,_,w-170,_+71,w-18,_,w-14],3,Je,Wt),m([_-8,w-145,_-76,w-19,_-9,w-18],3,Je,na)}else{for(let _=-2;_<7;_++){let w=_*267-p*.38,L=f-95-Ht(_)*115;m([w-200,f+11,w,L,w+195,f+8],3,Je,_%2?"#c0dde0":Wt),m([w-58,L+(f+11-L)*.29,w,L,w+57,L+(f+8-L)*.292,w+27,L+34,w+17,L+51,w-16,L+29],2,Je,Wt);for(let z=0;z<8;z++)m([w-69-10*z,L+92+z*9,w-34-8*z,L+76+z*10],1.4)}if(!h)for(let _=-2;_<29;_++){let w=_*55-p*.51,L=55+85*Ht(_+34);m([w,f-L,w-29,f,w+29,f],2,Je,_%3?Wt:ta),m([w,f-L*.58,w,f+12],2)}}let M=d?Math.max(f+65,500):f+10;m([0,M,1280,M+2,1280,726,0,726],3,Je,Wt);for(let _=0;_<62;_++){let w=Cc(Ht(_)*1400-p,1400)-60,L=M+6+Ht(_+180)*(707-M);m([w,L,w+8+17*Ht(_+46),L-2],1.1,"#878791")}if(l){for(let _=0;_<9;_++){let w=_*212-Cc(p,212);m([w,M,w-79,659],2)}m([0,658,1280,658],3)}else for(let _ of[-1,1]){m([g+_*57,M,g+_*617,720],3);for(let w=0;w<7;w++){let L=Cc(w+s*(u?1:-1)*2,7)/7;m([g+_*(63+570*L*L),M+(720-M)*L*L,g+_*(73+570*L*L),M+4+(720-M)*L*L],2)}}n.restore();let C=c?843+95*s:a?524:o?164+35*s:l?383:u?395+61*s:256+62*s;return{x:c?450+85*s:l?454+238*s:g,y:c?C+86:o?517:a?615:596,height:C,facing:l?"right":u||o?"back":"front"}}function cf(n,e,t,i=!1){let{x:r,y:s,height:o,facing:a}=t,l=a==="right",c=a==="back",{path:u,oval:d,star:h}=af(n),f=e.t,p=(f*.71+e.beat*.104)*2*Ns+(i?2.4:0),g=i?ta:Us,m=e.gesture==="walk"?0:e.strength,y=l?1:1-m,S=Ot(p)*y,b=-130-7*er(p)**2*y,v=b-97;n.save(),n.translate(r,s),n.scale(o/360,o/360),d(0,1,60,6,"#22243935",0);for(let M of[-1,1]){let C=y*Math.max(0,er(p)*M),_=l?58*M*S:M*29+6*S,w=-12-28*C,L=l?_*.5+20+21*C:M*21+7*S;u([0,b,L,b+57,_,w],10),d(_+(l?10:9*M),w+4,19,8,Je,2,Je,C*.38),u([_-10,w+10,_+11,w+10],2,Wt)}u([0,b,l?5:3*S,b-50,0,v],11);for(let M of[-1,1]){let C=-S*M,_=l?.77*C-.15:M*.61,w=l?.65*C+.46:M*(.22+.56*C);if(M===1&&m){let P=e.gesture==="reach"?[2.01,2.65]:e.gesture==="wave"?[1.57,2.84+.48*Ot(f*8)]:e.gesture==="heart"?[.92,-2.2]:null;P&&(_+=(P[0]-_)*m,w+=(P[1]-w)*m)}let L=52*Ot(_),z=v+17+52*er(_),D=L+50*Ot(w),A=z+50*er(w);u([0,v+17,L,z,D,A],9),d(D,A,8,9,Je,1)}let E=Ot(6*f)*9;if(u([-5,v,-51,v+8,-91,v+E,-81,v+11+E,-96,v+20+E,-58,v+23,0,v+12],2,Je,g),n.save(),n.translate(l?6:0,v-63),n.rotate(.07*S+(e.gesture==="reach"?-.17*m:0)),d(0,0,62,61,Wt,6),d(-2,-1,61,59,"",1,Je,.08),!c){let M=Ot(f*1.64+(i?2:0))>.992;for(let w of l?[39]:[-23,23])d(w,-3,5,M?1:10,Je,1),u([w-8,-24,w+7,-26+3*S],3),d(w+3,15,9,4,"#f49e87",0);let C=e.singing?e.mouth??Math.abs(Ot(13*f)):0,_=l?39:0;C>.09?(d(_,25,11,4+10*C,Je,1),d(_,27+7*C,6,2,Us,0)):u([_-12,18,_-4,24,_+5,24,_+12,18],3)}n.beginPath(),n.arc(0,0,68,Ns,Ns*2),n.lineWidth=8,n.strokeStyle=Je,n.stroke();for(let M of l?[-1]:[-1,1]){let C=M*(l?23:62);d(C,1,14,23,g,4),d(C,0,5,11,"",2,Wt)}i&&h(-36,-49,15),n.restore(),d(0,v+2,25,10,g,3),n.restore()}var Ot,er,Rc,Ns,Je,Wt,ta,Us,na,Ht,Cc,uf=_e(()=>{({sin:Ot,cos:er,floor:Rc,PI:Ns}=Math),Je="#202338",Wt="#fff9e9",ta="#4797b6",Us="#e54a3f",na="#ffc844",Ht=n=>{let e=Ot(n*78.34+9.1)*41571;return e-Rc(e)},Cc=(n,e)=>n-Rc(n/e)*e});function df(n){function e(s,o,a,l,c,u=0){n.fillStyle=s,n.beginPath(),n.ellipse(o,a,l,c,u,0,ks*2),n.fill()}function t(s,...o){n.fillStyle=s,n.beginPath(),n.moveTo(o[0],o[1]);for(let a=2;a<o.length;a+=2)n.lineTo(o[a],o[a+1]);n.closePath(),n.fill()}function i(s,o,...a){n.strokeStyle=s,n.lineWidth=o,n.beginPath(),n.moveTo(a[0],a[1]);for(let l=2;l<a.length;l+=2)n.lineTo(a[l],a[l+1]);n.stroke()}function r(s,o,a,l){t(l,s-a,o,s-a*.13,o-a*.1,s,o-1.5*a,s+a*.13,o-a*.12,s+a,o,s+a*.12,o+a*.12,s,o+a*1.5,s-a*.1,o+a*.12)}return{ellipse:e,poly:t,stroke:i,spark:r}}function t1(n){if(!ra){ra=new OffscreenCanvas(240,240);let e=ra.getContext("2d");for(let t=0;t<8900;t++)e.fillStyle=t%2?"#26122e19":"#fff8d527",e.fillRect(240*bn(t),240*bn(t+9530),1+bn(t+503)*1.6,1)}n.fillStyle=n.createPattern(ra,"repeat"),n.fillRect(0,0,1280,720)}function ff(n,e){let{world:t,mood:i,t:r,u:s,index:o,angle:a}=e,{ellipse:l,poly:c,stroke:u,spark:d}=df(n),h=a==="aerial",f=a==="low",p=a==="profile",g=a==="close",m=t==="cosmos",y=t==="coast",S=t==="city",b=i==="dark"||m,v=b?"#392e58":i==="warm"?"#f89768":i==="bright"?"#ffcd59":"#72caca",E=h?284:f?516:g?475:p?462:410,M=p?s*720:(s-.5)*(o%2?-240:240);n.save(),n.fillStyle=v,n.fillRect(0,0,1280,720);let C=(o%3===2?310:923)-M*.09,_=E*(h?.39:.43);for(let D=0;D<14;D++)n.save(),n.translate(C,_),n.rotate(2*ks*D/14+r*.012),c("#ffefb016",0,0,1600,0,1600,230),n.restore();l(m?tr:b?nr:Gt,C,_,h?87:129,h?87:129),m&&(n.strokeStyle=sa,n.lineWidth=13,n.beginPath(),n.ellipse(C,_,235,35,-.33,0,ks*2),n.stroke(),l(nr,C+116,_-51,19,19));for(let D=0;D<32;D++){let A=bn(D)*1460-55-M*.13,P=E*bn(D+87)*.91;!m&&D%4===1?c("#fff6d55a",A-80,P,A+126,P-7,A+180,P+2):d(A,P,(5+bn(D+33)*16)*(1+.16*kn(r*2+D)),D%4===0?tr:Gt)}if(S){for(let D=0;D<2;D++){let A=D?140:81;for(let P=-4;P<17;P++){let x=P*A-M*(D?.72:.22),B=bn(P+24*D+o),R=(D?75:113)+B*E*.5,F=E-R,I=D?[Er,vt,"#9d3946","#187a80"][Math.abs(P)%4]:"#2b526781",T=(B-.5)*39;if(c(I,x,E,x+T,F,x+A*.92+T,F-25,x+A,E),u(I,3,x+T+A*.5,F,x+T+A*.5,F-53),!!D){l(tr,x+T+A*.5,F-53,5,5);for(let O=0;O<(R-24)/27;O++){let k=x+T*(1-(O*27+6)/R);for(let Y=0;Y<4;Y++)n.fillStyle=bn(P*120+O*7+Y)>.62?nr:"#ffedc549",n.fillRect(k+12+27*Y,F+8+O*27,17,10)}}}}for(let D=-1;D<6;D++){let A=D*406-M;u(vt,6,A,E+19,A+18,E-244,A+95,E-258),l(vt,A+90,E-257,38,9,-.08),l(Gt,A+90,E-251,27,4,-.08),c("#ffe99527",A+65,E-249,A+111,E-249,A+202,E,A-42,E)}}else if(y){c(Er,0,E-70,1280,E-86,1280,720,0,720);for(let D=0;D<91;D++){let A=bn(D+90)*1530-M*.25,P=E-67+bn(D)*134;u(D%3?sa:Gt,2,A,P,A+49+kn(r+D)*19,P-2)}for(let D=0;D<3;D++){let A=178+393*D-M*.36+kn(r*.37)*18,P=E-34+13*kn(D+r);c(vt,A-48,P,A+57,P,A+32,P+12,A-31,P+12),c(Gt,A-34,P-8,A+4,P-124,A+4,P-8),c(tr,A+11,P-8,A+11,P-96,A+51,P-8)}}else for(let D=-2;D<10;D++){let A=D*203-M*.26,P=E*(.3+bn(D)*.44);c(D%2?Er:"#4b4164",A-200,E+40,A,P,A+240,E+39),c(vt,A,P,A+32,E+39,A+240,E+39),m||c(Gt,A-39,P+(E-P+40)*.195,A,P,A+47,P+(E-P+39)*.195,A+17,P+19,A-3,P+37,A-18,P+26)}let w=y?E+67:E;c(m?"#4e4369":S?"#4c3946":"#ae5943",0,w,1280,w,1280,720,0,720);let L=590-M*.27;for(let D=-6;D<=6;D++){let A=p?D*188+511-M%188:L+D*51;u("#f7dfab53",2,A,w,p?A-95:L+D*330,720)}for(let D=0;D<7;D++){let A=w+(720-w)*((D+s*1.7)%7/7)**2;u("#ffdb914a",2,0,A,1280,A-3)}if(!S)for(let D=-3;D<13;D++){let A=D*182-M*.87;if(A>235&&A<1045)continue;let P=w+61;u(vt,9,A,P,A+38,P-304);for(let x=0;x<5;x++){let B=A+19+x*4,R=P-160-x*36;m?d(B,R,20+x*6,x%2?sa:tr):l(x%2?vt:Er,B,R,70-x*6,19,x%2?.39:-.39)}}return t1(n),n.restore(),{wide:{x:501+100*s,y:584,height:267+52*s,facing:"front"},follow:{x:680-s*91,y:608,height:408-44*s,facing:"back"},aerial:{x:430+320*s,y:454+55*s,height:172-40*s,facing:"back"},profile:{x:493+259*s,y:609,height:390,facing:"right"},low:{x:695-95*s,y:676,height:535+70*s,facing:"front"},close:{x:o%3===2?861:444,y:1025,height:909+50*s,facing:"front"}}[a]}function pf(n,e,t,i=!1){let{poly:r,ellipse:s,stroke:o,spark:a}=df(n),l=t.facing==="back",c=t.facing==="right"||t.facing==="left",u=hf((e.t*.71+e.beat*.12)*12)*ks/6+(i?ks:0),d=e.gesture==="walk"?0:e.strength,h=kn(u)*(1-d),f=ia(u)**2*(1-d),p=i?sa:tr,g=i?Er:"#9a2943",m=i?"#ca7348":e1;n.save(),n.translate(t.x,t.y),n.scale((t.facing==="left"?-1:1)*t.height/300,t.height/300),s("#1e182ba1",0,0,62,7),n.translate(0,-300),n.lineJoin="round";for(let v of[-1,1]){let E=Math.max(0,v*ia(u))*(1-d),M=c?v*h*55:v*(22+8*h),C=c?M*.54+19*E:v*15,_=292-E*21;o(vt,c?11:14,v*8,158,C,221,M,_-5),r(Gt,M-7,_-10,M+6,_-10,M+6,_,M-7,_);let w=c?1:v;r(vt,M-8*w,_-5,M+4*w,_-6,M+30*w,_+5,M-9*w,_+7)}n.translate(0,-5*f);function y(v){let E=v*(c?8:27),M=v*h,C=c?-.6*M:v*.36,_=c?.57-.8*M:-v*.12;if(v===1&&d){let A=e.gesture==="heart"?[-.05,-2.59]:e.gesture==="reach"?[2.28,2.98]:e.gesture==="wave"?[1.4,2.96+.41*kn(u)]:null;A&&(C+=(A[0]-C)*d,_+=(A[1]-_)*d)}let w=E+41*kn(C),L=97+41*ia(C),z=w+39*kn(_),D=L+39*ia(_)-6*M;o(g,14,E,96,w,L,z,D),o(p,9,E+1,96,w+2,L,z+1,D),n.save(),n.translate(z,D),n.rotate(-_),s(m,0,9,7,11),s(m,-6,6,3,6,.5),n.fillStyle=Gt,n.fillRect(-8,-4,16,7),n.restore()}c&&y(-1);let S=c?7:h*3;n.save(),n.translate(S,0),r(m,-12,60,11,59,14,102,-11,102),r(p,-36,92,0,81,35,90,22,144,i?44:30,178,-28,184,-22,138),r(g,-36,92,-21,100,-12,155,-28,184,-22,138),l?o(Gt,2,-23,95,1,105,24,95):(r(Gt,-19,86,14,82,3,133),r(vt,-2,88,7,87,10,121,3,133,-2,123,1,97),r(nr,-23,85,-14,83,2,133,-22,113,-14,105),o(vt,2,3,133,1,174),s(Gt,-4,143,2,2),s(Gt,-4,154,2,2),r(Gt,15,110,20,104,28,108)),n.save(),n.translate(c?10:1,44),n.rotate(-.06+.06*h-(e.gesture==="reach"?.19*d:0));let b=i?"#581e3c":vt;if(i&&(s(b,-10,-18,39,32),s(b,-28,-35,22,16)),r(b,-33,-26,18,-37,31,-16,21,15,-28,27),l)s(b,0,-4,32,28);else{r(m,-24,-19,23,-23,26,-1,c?41:29,4,25,9,28,27,3,39,-20,18),s(m,-22,5,8,9),i&&s(nr,-24,13,4,5),r(b,-24,2,-35,-32,0,-37,38,-45,25,-21,-9,-10,-17,9);let v=c?[17]:[-8,15];for(let C of v)s(Gt,C,-2,9,10),kn(e.t*2.22)>.991?o(vt,2,C-7,-1,C+7,-2):s(vt,C+(c?4:2),-1,3,7),o(vt,3,C-9,-12,C+8,-15);c||r("#a83a35",6,-3,13,8,4,8);let E=e.singing?Math.round((e.mouth??.5)*4):0,M=c?19:9;E?(s(vt,M,18,10,3+E*1.6,-.1),s(tr,M,19+E,6,E)):o(vt,2,M-10,18,M+4,19,M+9,16)}i?a(-26,-26,9,nr):(r(Er,-30,-28,-26,-48,12,-52,22,-23),r(nr,-29,-34,18,-39,21,-30,-29,-24),s(vt,-2,-27,43,5,-.13)),n.restore(),n.restore(),c||y(-1),y(1),n.restore()}var vt,Gt,e1,tr,nr,sa,Er,ia,kn,ks,hf,bn,ra,mf=_e(()=>{vt="#211c32",Gt="#fff1c7",e1="#f6a779",tr="#e55040",nr="#ffbd43",sa="#63cfc0",Er="#125665",{cos:ia,sin:kn,PI:ks,floor:hf}=Math,bn=n=>{let e=kn(n*42.74)*1871;return e-hf(e)}});function xf(n){return Object.hasOwn(gf,n)?gf[n]:yf}var yf,gf,bf=_e(()=>{Xd();Jd();ef();of();uf();mf();yf={scene:(n,e)=>e.world==="city"?qd(n,e):Kd(n,e),actor:Qd},gf={anime:yf,cartoon:{scene:rf,actor:sf},stick:{scene:lf,actor:cf},retro:{scene:ff,actor:pf}}});async function _f(n,e,t,i,r,s){let o=xf(s.artStyle),a=s.artStyle==="stick",l=s.artStyle==="retro",c=s.artStyle==="cartoon",u=l?"Georgia, serif":c?"Trebuchet MS, sans-serif":"Studio, sans-serif",d=s.frames/s.hz,h=Vd(e,t,r,d),f=s.scene?.mouth,p=n.getContext("2d",{alpha:!1}),g=new FontFace("Studio",'url("./dm.woff2")');try{await g.load(),self.fonts.add(g)}catch{}let m=p.createRadialGradient(640,328,220,640,328,760);m.addColorStop(0,"#07081500"),m.addColorStop(1,"#06051b73");let y=p.createLinearGradient(0,503,0,720);y.addColorStop(0,"#08081800"),y.addColorStop(1,"#030316e8");let S=0;function b(C,_,w,L,z=1130){p.font="bold "+w+"px "+u,(c||a)&&(p.strokeStyle=a?"#fffef6":"#241233",p.lineWidth=a?6:8,p.lineJoin="round",p.strokeText(C,640,_,z)),p.fillStyle=a?"#161b28":L,p.fillText(C,640,_,z)}function v(C){if(p.font="bold 37px "+u,p.measureText(C).width<1120)return[C];let _=-1;for(let w=0;w<C.length;w++)C[w]===" "&&Math.abs(w-C.length/2)<Math.abs(_-C.length/2)&&(_=w);return _<0?[C]:[C.slice(0,_),C.slice(_+1)]}let E=e.map(([,,C])=>{let _=String(C).toLowerCase();return/\b(sky|skies|stars?|reach|heaven|hands up|high|rise|fly|wings?)\b/.test(_)?"reach":/\b(heart|love|hold|feel|alone|mama|sorry|pain|cry|poor)\b/.test(_)?"heart":/\b(bye|goodbye|hello|farewell|wave)\b/.test(_)?"wave":/\b(sleep|dream|eyes|stay|still|wait|stop|listen)\b/.test(_)?"still":"walk"}),M=e.map(C=>v(String(C[2]||"")));return(C,_)=>{for(;h[S+1]?.start<=C;)S++;let w=h[S],L=C-w.start,z=L/(w.end-w.start),D=e.findLastIndex(([T,O])=>C>=T&&C<O),A=E[D]||"walk",P=D<0?0:oa(Math.min(C-e[D][0],e[D][1]-C)*2.6),x={...w,gesture:A,strength:P,t:C,energy:_,u:z,beat:C*(r||110)/60,singing:D>=0,mouth:f?oa(f[2*Math.floor(C*24)]/175):void 0};p.save(),p.save();let B=o.scene(p,x);if(p.restore(),Jo(p,x,B.x),p.save(),o.actor(p,x,B),p.restore(),Qo(p,x),!a&&!c&&(p.fillStyle=m,p.fillRect(0,0,1280,720)),D>=0||C<3.4)if(a||(p.fillStyle=y,p.fillRect(0,503,1280,217)),p.textAlign="center",p.textBaseline="middle",p.shadowColor="#040412",p.shadowBlur=a||c?0:8,D>=0){let T=M[D];T.forEach((O,k)=>b(O,648-(T.length-1-k)*43,37,"#fff8ed"))}else p.globalAlpha=oa((3.4-C)*2),b(t,595,49,"#fff9ec"),b(i,650,24,"#ffdec1");p.restore();let R=S&&w.world!==h[S-1].world?1-L/.22:0,F=h[S+1]&&h[S+1].world!==w.world?1-(w.end-C)/.16:0,I=oa(Math.max(R*.72,F*.72,1-(d-C)/.52));I>0&&(p.fillStyle="rgba(6,6,23,"+I+")",p.fillRect(0,0,1280,720))}}var oa,wf=_e(()=>{bc();bf();gc();oa=n=>Math.max(0,Math.min(1,n))});function n1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function i1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gu(...n){let e="THREE."+n.shift();Wr?Wr("log",e,...n):console.log(e,...n)}function up(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=up(n);let e="THREE."+n.shift();if(Wr)Wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=up(n);let e="THREE."+n.shift();if(Wr)Wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pa(...n){let e=n.join(" ");e in vf||(vf[e]=!0,lt(...n))}function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Pe(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function s1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function o1(n,e,t){return n!==e?(t-n)/(e-n):0}function Xs(n,e,t){return(1-t)*n+t*e}function a1(n,e,t,i){return Xs(n,e,1-Math.exp(-t*i))}function l1(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function c1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function u1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function h1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function d1(n,e){return n+Math.random()*(e-n)}function f1(n){return n*(.5-Math.random())}function p1(n){n!==void 0&&(Sf=n);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m1(n){return n*qs}function g1(n){return n*Ys}function y1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function x1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function el(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(n,e){if(e.constructor===Float32Array)return n;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Du(n,e){if(e.constructor===Float32Array)return n;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function _1(){let n={enabled:!0,workingColorSpace:du,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ca&&(r.r=hi(r.r),r.g=hi(r.g),r.b=hi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ca&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Iu?fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[du]:{primaries:e,whitePoint:i,transfer:fu,toXYZ:Mf,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:Mf,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}function Dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Wc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rr.fromArray(n,s);let a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),u=i.dot(rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Df(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function D1(n,e,t,i,r,s,o,a){let l;if(e.side===Zf?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===bu,a),l===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:n}}function va(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ya),n.getVertexPosition(l,xa),n.getVertexPosition(c,ba);let u=D1(n,e,t,i,ya,xa,ba,Uf);if(u){let d=new H;Bi.getBarycoord(Uf,ya,xa,ba,d),r&&(u.uv=Bi.getInterpolatedAttribute(r,a,l,c,d,new nt)),s&&(u.uv1=Bi.getInterpolatedAttribute(s,a,l,c,d,new nt)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};Bi.getNormal(ya,xa,ba,h.normal),u.face=h,u.barycoord=d}return u}function Nu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Vf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(r)===!0?!1:(t.add(i),t.add(r),!0)}function tl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Hf(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Hf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Dt(n){let e={};for(let t=0;t<n.length;t++){let i=tl(n[t]);for(let r in i)e[r]=i[r]}return e}function Hf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function O1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fp(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function k1(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function z1(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=fp(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=k1(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}var Yf,jf,bu,Zf,Kf,_u,Jf,wu,Qf,ep,Qc,eu,tu,Ia,nu,iu,ru,su,vu,tp,np,Su,Au,Mu,Tu,Eu,Cu,Ru,Pu,ip,ou,Gs,au,rp,sp,op,ap,lp,$s,Fa,Ea,lu,cu,uu,hu,Iu,un,du,fu,Ca,Ra,cp,Fu,Qa,Vr,pu,vf,Wr,r1,Li,Ft,Sf,qs,Ys,Ou,nt,hn,H,Pc,Af,Ie,Ic,Mf,Tf,cn,Cr,Ba,w1,La,v1,Bc,Gr,Jt,st,Rr,_n,S1,A1,Ci,aa,Zt,Ef,Cf,Hn,Da,M1,Rf,Pr,oi,la,zs,T1,E1,Pf,If,Ff,Bf,C1,Ir,Lc,Sn,or,dp,Ri,ca,ot,Bt,js,Zs,wn,ai,Oc,li,Fr,Br,Lf,Nc,Uc,kc,zc,Vc,Hc,Bi,Qt,ci,vn,ua,Lr,Dr,Or,Pi,Ii,ir,Vs,ha,da,rr,dt,fa,R1,Vn,Oa,Na,Di,P1,Hs,Gc,di,I1,ln,qc,Nr,Kt,Ws,St,qr,Ua,Nt,Lt,Xc,F1,B1,ka,L1,Ks,ui,$c,pa,ma,za,Va,Of,sr,ga,Nf,ya,xa,ba,Yc,_a,Uf,wa,Js,Ha,kf,zf,jc,Zc,Kc,Qs,eo,nl,N1,U1,to,Oi,Wa,Ga,qa,Xa,en,Ni,$a,Ya,ja,no,Ui,Za,Ka,pp,Ja,Aa,Ma,zn,io,Fi,qf,Xf,ki,ro,so,Uu,V1,ku,H1,W1,G1,q1,X1,$1,Y1,yu,tt,pS,An,xu,$f,Ta,kr,zr,Jc,j1,Z1,oo,zu=_e(()=>{Yf=1,jf=3,bu=0,Zf=1,Kf=1,_u=5,Jf=100,wu=104,Qf=204,ep=205,Qc=0,eu=1,tu=2,Ia=3,nu=4,iu=5,ru=6,su=7,vu=0,tp=1,np=2,Su=1,Au=2,Mu=3,Tu=4,Eu=5,Cu=6,Ru=7,Pu=300,ip=302,ou=1e3,Gs=1001,au=1002,rp=1006,sp=1008,op=1009,ap=1015,lp=1023,$s=2300,Fa=2301,Ea=2302,lu=2303,cu=2400,uu=2401,hu=2402,Iu="",un="srgb",du="srgb-linear",fu="linear",Ca="srgb",Ra=7680,cp=519,Fu=35044,Qa=35048,Vr=2e3,pu=2001;vf={},Wr=null;r1={[Qc]:Qc,[tu]:ru,[nu]:nu,[Ia]:iu,[eu]:eu,[ru]:tu,[su]:su,[iu]:Ia},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,qs=Math.PI/180,Ys=180/Math.PI;Ou={DEG2RAD:qs,RAD2DEG:Ys,generateUUID:zi,clamp:Pe,euclideanModulo:Bu,mapLinear:s1,inverseLerp:o1,lerp:Xs,damp:a1,pingpong:l1,smoothstep:c1,smootherstep:u1,randInt:h1,randFloat:d1,randFloatSpread:f1,seededRandom:p1,degToRad:m1,radToDeg:g1,isPowerOfTwo:y1,ceilPowerOfTwo:x1,floorPowerOfTwo:hp,setQuaternionFromProperEuler:b1,normalize:Du,denormalize:Lu},nt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(d!==g||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let y=1-a;if(m<.9995){let S=Math.acos(m),b=Math.sin(S);y=Math.sin(y*S)/b,a=Math.sin(a*S)/b,l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+g*a}else{l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+g*a;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new H,Af=new hn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],g=r[0],m=r[3],y=r[6],S=r[1],b=r[4],v=r[7],E=r[2],M=r[5],C=r[8];return s[0]=o*g+a*S+l*E,s[3]=o*m+a*b+l*M,s[6]=o*y+a*v+l*C,s[1]=c*g+u*S+d*E,s[4]=c*m+u*b+d*M,s[7]=c*y+u*v+d*C,s[2]=h*g+f*S+p*E,s[5]=h*m+f*b+p*M,s[8]=h*y+f*v+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return Pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return Pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Ie,Mf=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);cn=_1();Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cr===void 0&&(Cr=mu("canvas")),Cr.width=e.width,Cr.height=e.height;let r=Cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},w1=0,La=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fc(r[o].image)):s.push(Fc(r[o]))}else s=Fc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};v1=0,Bc=new H,Gr=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gs,r=Gs,s=rp,o=sp,a=lp,l=op,c=n.DEFAULT_ANISOTROPY,u=Iu){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=zi(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ou:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case au:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ou:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case au:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gr.DEFAULT_IMAGE=null;Gr.DEFAULT_MAPPING=Pu;Gr.DEFAULT_ANISOTROPY=1;Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],m=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,E=(y+1)/2,M=(u+h)/4,C=(d+g)/4,_=(p+m)/4;return b>v&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=M/i,s=C/i):v>E?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=_/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=C/s,r=_/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(d-g)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this.w=Pe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this.w=Pe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},st=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,g,m)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=h,y[3]=f,y[7]=p,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h-g*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S1,e,A1)}lookAt(e,t,i){let r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Ci.crossVectors(i,Zt),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Ci.crossVectors(i,Zt)),Ci.normalize(),aa.crossVectors(Zt,Ci),r[0]=Ci.x,r[4]=aa.x,r[8]=Zt.x,r[1]=Ci.y,r[5]=aa.y,r[9]=Zt.y,r[2]=Ci.z,r[6]=aa.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],g=i[6],m=i[10],y=i[14],S=i[3],b=i[7],v=i[11],E=i[15],M=r[0],C=r[4],_=r[8],w=r[12],L=r[1],z=r[5],D=r[9],A=r[13],P=r[2],x=r[6],B=r[10],R=r[14],F=r[3],I=r[7],T=r[11],O=r[15];return s[0]=o*M+a*L+l*P+c*F,s[4]=o*C+a*z+l*x+c*I,s[8]=o*_+a*D+l*B+c*T,s[12]=o*w+a*A+l*R+c*O,s[1]=u*M+d*L+h*P+f*F,s[5]=u*C+d*z+h*x+f*I,s[9]=u*_+d*D+h*B+f*T,s[13]=u*w+d*A+h*R+f*O,s[2]=p*M+g*L+m*P+y*F,s[6]=p*C+g*z+m*x+y*I,s[10]=p*_+g*D+m*B+y*T,s[14]=p*w+g*A+m*R+y*O,s[3]=S*M+b*L+v*P+E*F,s[7]=S*C+b*z+v*x+E*I,s[11]=S*_+b*D+v*B+E*T,s[15]=S*w+b*A+v*R+E*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],g=e[7],m=e[11],y=e[15],S=l*f-c*h,b=a*f-c*d,v=a*h-l*d,E=o*f-c*u,M=o*h-l*u,C=o*d-a*u;return t*(g*S-m*b+y*v)-i*(p*S-m*E+y*M)+r*(p*b-g*E+y*C)-s*(p*v-g*M+m*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],g=e[13],m=e[14],y=e[15],S=t*a-i*o,b=t*l-r*o,v=t*c-s*o,E=i*l-r*a,M=i*c-s*a,C=r*c-s*l,_=u*g-d*p,w=u*m-h*p,L=u*y-f*p,z=d*m-h*g,D=d*y-f*g,A=h*y-f*m,P=S*A-b*D+v*z+E*L-M*w+C*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/P;return e[0]=(a*A-l*D+c*z)*x,e[1]=(r*D-i*A-s*z)*x,e[2]=(g*C-m*M+y*E)*x,e[3]=(h*M-d*C-f*E)*x,e[4]=(l*L-o*A-c*w)*x,e[5]=(t*A-r*L+s*w)*x,e[6]=(m*v-p*C-y*b)*x,e[7]=(u*C-h*v+f*b)*x,e[8]=(o*D-a*L+c*_)*x,e[9]=(i*L-t*D-s*_)*x,e[10]=(p*M-g*v+y*S)*x,e[11]=(d*v-u*M-f*S)*x,e[12]=(a*w-o*z-l*_)*x,e[13]=(t*z-i*w+r*_)*x,e[14]=(g*b-p*E-m*S)*x,e[15]=(u*E-d*b+h*S)*x,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,g=o*u,m=o*d,y=a*d,S=l*c,b=l*u,v=l*d,E=i.x,M=i.y,C=i.z;return r[0]=(1-(g+y))*E,r[1]=(f+v)*E,r[2]=(p-b)*E,r[3]=0,r[4]=(f-v)*M,r[5]=(1-(h+y))*M,r[6]=(m+S)*M,r[7]=0,r[8]=(p+b)*C,r[9]=(m-S)*C,r[10]=(1-(h+g))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Rr.set(r[0],r[1],r[2]).length(),a=Rr.set(r[4],r[5],r[6]).length(),l=Rr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_n.copy(this);let c=1/o,u=1/a,d=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Vr,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Vr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===pu)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vr,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Vr)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===pu)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new H,_n=new st,S1=new H(0,0,0),A1=new H(1,1,1),Ci=new H,aa=new H,Zt=new H,Ef=new st,Cf=new hn,Hn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M1=0,Rf=new H,Pr=new hn,oi=new st,la=new H,zs=new H,T1=new H,E1=new hn,Pf=new H(1,0,0),If=new H(0,1,0),Ff=new H(0,0,1),Bf={type:"added"},C1={type:"removed"},Ir={type:"childadded",child:null},Lc={type:"childremoved",child:null},Sn=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Hn,i=new hn,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Ie}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?la.copy(e):la.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(zs,la,this.up):oi.lookAt(la,zs,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(oi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C1),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,T1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,E1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new H(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;or=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ca={h:0,s:0,l:0};ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,cn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=cn.workingColorSpace){return this.r=e,this.g=t,this.b=i,cn.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=cn.workingColorSpace){if(e=Bu(e,1),t=Pe(t,0,1),i=Pe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Dc(o,s,e+1/3),this.g=Dc(o,s,e),this.b=Dc(o,s,e-1/3)}return cn.colorSpaceToWorking(this,r),this}setStyle(e,t=un){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=dp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return cn.workingToColorSpace(Bt.copy(this),e),Math.round(Pe(Bt.r*255,0,255))*65536+Math.round(Pe(Bt.g*255,0,255))*256+Math.round(Pe(Bt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=cn.workingColorSpace){cn.workingToColorSpace(Bt.copy(this),t);let i=Bt.r,r=Bt.g,s=Bt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=cn.workingColorSpace){return cn.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=un){cn.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,r=Bt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ca);let i=Xs(Ri.h,ca.h,t),r=Xs(Ri.s,ca.s,t),s=Xs(Ri.l,ca.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new ot;ot.NAMES=dp;js=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new H,ai=new H,Oc=new H,li=new H,Fr=new H,Br=new H,Lf=new H,Nc=new H,Uc=new H,kc=new H,zc=new Jt,Vc=new Jt,Hc=new Jt,Bi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wn.subVectors(e,t),r.cross(wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wn.subVectors(r,t),ai.subVectors(i,t),Oc.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(ai),l=wn.dot(Oc),c=ai.dot(ai),u=ai.dot(Oc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return zc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,i),Hc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zc,s.x),o.addScaledVector(Vc,s.y),o.addScaledVector(Hc,s.z),o}static isFrontFacing(e,t,i,r){return wn.subVectors(i,t),ai.subVectors(e,t),wn.cross(ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),wn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Fr.subVectors(r,i),Br.subVectors(s,i),Nc.subVectors(e,i);let l=Fr.dot(Nc),c=Br.dot(Nc);if(l<=0&&c<=0)return t.copy(i);Uc.subVectors(e,r);let u=Fr.dot(Uc),d=Br.dot(Uc);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Fr,o);kc.subVectors(e,s);let f=Fr.dot(kc),p=Br.dot(kc);if(p>=0&&f<=p)return t.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Br,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Lf.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Lf,a);let y=1/(m+g+h);return o=g*y,a=h*y,t.copy(i).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),ha.subVectors(this.max,Vs),Lr.subVectors(e.a,Vs),Dr.subVectors(e.b,Vs),Or.subVectors(e.c,Vs),Pi.subVectors(Dr,Lr),Ii.subVectors(Or,Dr),ir.subVectors(Lr,Or);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ir.z,ir.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ir.z,0,-ir.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ir.y,ir.x,0];return!Wc(t,Lr,Dr,Or,ha)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Lr,Dr,Or,ha))?!1:(da.crossVectors(Pi,Ii),t=[da.x,da.y,da.z],Wc(t,Lr,Dr,Or,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new H,new H,new H,new H,new H,new H,new H,new H],vn=new H,ua=new Qt,Lr=new H,Dr=new H,Or=new H,Pi=new H,Ii=new H,ir=new H,Vs=new H,ha=new H,da=new H,rr=new H;dt=new H,fa=new nt,R1=0,Vn=class extends Li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=ap,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}},Oa=class extends Vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Na=class extends Vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Di=class extends Vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},P1=new Qt,Hs=new H,Gc=new H,di=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(Gc)),this.expandByPoint(Hs.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I1=0,ln=new st,qc=new Sn,Nr=new H,Kt=new Qt,Ws=new Qt,St=new H,qr=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n1(e)?Na:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ie().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Di(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Kt.min,Ws.min),Kt.expandByPoint(St),St.addVectors(Kt.max,Ws.max),Kt.expandByPoint(St)):(Kt.expandByPoint(Ws.min),Kt.expandByPoint(Ws.max))}Kt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)St.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(St));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)St.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),St.add(Nr)),r=Math.max(r,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)a[w]=new H,l[w]=new H;let u=new H,d=new H,h=new H,f=new nt,p=new nt,g=new nt,m=new H,y=new H;function S(w,L,z){c[w]=c[L]=c[z]=1,u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,z),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,z),d.sub(u),h.sub(u),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(D),y.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(D),a[w].add(m),a[L].add(m),a[z].add(m),l[w].add(y),l[L].add(y),l[z].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,L=b.length;w<L;++w){let z=b[w],D=z.start,A=z.count;for(let P=D,x=D+A;P<x;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new H,E=new H,M=new H,C=new H;function _(w){M.fromBufferAttribute(r,w),C.copy(M);let L=a[w];v.copy(L),v.sub(M.multiplyScalar(M.dot(L))).normalize(),E.crossVectors(C,L);let D=E.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,D)}for(let w=0,L=i.count;w<L;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let y=0;y<u;y++)h[p++]=c[f++]}return new Vn(h,u,d)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Nt=new H,Lt=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?el(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.data.array)}},Xc=new H,F1=new H,B1=new Ie,ka=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xc.subVectors(i,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Xc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||B1.getNormalMatrix(e),r=this.coplanarPoint(Xc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L1=0,Ks=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Kf,this.side=bu,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qf,this.blendDst=ep,this.blendEquation=Jf,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ka().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=new H,$c=new H,pa=new H,ma=new H,za=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$c.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ma.copy(this.origin).sub($c);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($c).addScaledVector(pa,h),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let i=ui.dot(this.direction),r=ui.dot(ui)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,y=i.x-o.x,S=i.y-o.y,b=i.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(u),C,_,w,L,z,D,A,P,x,B,R,F;if(v>=E&&v>=M?(w=l,D=d,x=p,F=y,l>=0?(C=c,_=u,L=h,z=f,A=g,P=m,B=S,R=b):(C=u,_=c,L=f,z=h,A=m,P=g,B=b,R=S)):E>=M?(w=c,D=h,x=g,F=S,c>=0?(C=u,_=l,L=f,z=d,A=m,P=p,B=b,R=y):(C=l,_=u,L=d,z=f,A=p,P=m,B=y,R=b)):(w=u,D=f,x=m,F=b,u>=0?(C=l,_=c,L=d,z=h,A=p,P=g,B=y,R=S):(C=c,_=l,L=h,z=d,A=g,P=p,B=S,R=y)),w===0)return null;let I=C/w,T=_/w,O=1/w,k=L-I*D,Y=z-T*D,te=A-I*x,ue=P-T*x,V=B-I*F,X=R-T*F,J=V*ue-X*te,j=k*X-Y*V,Q=te*Y-ue*k;if(r){if(J<0||j<0||Q<0)return null}else if((J<0||j<0||Q<0)&&(J>0||j>0||Q>0))return null;let ee=J+j+Q;if(ee===0)return null;let fe=O*(J*D+j*x+Q*F);return(ee>0?fe<0:fe>0)?null:this.at(fe/ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Va=class extends Ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new st,sr=new za,ga=new di,Nf=new H,ya=new H,xa=new H,ba=new H,Yc=new H,_a=new H,Uf=new H,wa=new H,Js=class extends Sn{constructor(e=new qr,t=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){_a.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Yc.fromBufferAttribute(d,e),o?_a.addScaledVector(Yc,u):_a.addScaledVector(Yc.sub(t),u))}t.add(_a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),sr.copy(e.ray).recast(e.near),!(ga.containsPoint(sr.origin)===!1&&(sr.intersectSphere(ga,Nf)===null||sr.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Of.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Of),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],y=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,E=b;v<E;v+=3){let M=a.getX(v),C=a.getX(v+1),_=a.getX(v+2);r=va(this,y,e,i,c,u,d,M,C,_),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,y=g;m<y;m+=3){let S=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);r=va(this,o,e,i,c,u,d,S,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],y=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,E=b;v<E;v+=3){let M=v,C=v+1,_=v+2;r=va(this,y,e,i,c,u,d,M,C,_),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,y=g;m<y;m+=3){let S=m,b=m+1,v=m+2;r=va(this,o,e,i,c,u,d,S,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Ha=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new nt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,l=new st;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Pe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Pe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};kf=new H,zf=new H,jc=new Nu,Zc=new Nu,Kc=new Nu,Qs=class extends Ha{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(zf.subVectors(r[0],r[1]).add(r[0]),c=zf);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(kf.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),jc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,g,m),Zc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,g,m),Kc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Zc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Kc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(jc.calc(l),Zc.calc(l),Kc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},eo=class extends qr{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new H,s=new H;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,g=h+f;p<g;p+=3)for(let m=0;m<3;m++){let y=a.getX(p+m),S=a.getX(p+(m+1)%3);r.fromBufferAttribute(o,y),s.fromBufferAttribute(o,S),Vf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,d=3*a+(c+1)%3;r.fromBufferAttribute(o,u),s.fromBufferAttribute(o,d),Vf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Di(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};nl={clone:tl,merge:Dt},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,to=class extends Ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tl(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(r.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};Oi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Oi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:s=e,a=2*t-i;break;case hu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=e,l=2*i-t;break;case hu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),g=p*p,m=g*p,y=-h*m+2*h*g-h*p,S=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,b=(-1-f)*m+(1.5+f)*g+.5*p,v=f*m-f*g;for(let E=0;E!==a;++E)s[E]=y*o[u+E]+S*o[c+E]+b*o[l+E]+v*o[d+E];return s}},Ga=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},qa=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xa=class extends Oi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],y=f*h+p*2,S=d[y],b=d[y+1],v=e*h+p*2,E=u[v],M=u[v+1],C=z1(i,t,S,E,r);s[p]=fp(C,g,b,M,m)}return s}};en=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Sa(e.settings)&&(i.settings={inTangents:Ur(e.settings.inTangents,Array),outTangents:Ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Sa(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Sa(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&i1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ea,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Sa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Fa;Ni=class extends en{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=$s;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;$a=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};$a.prototype.ValueTypeName="color";Ya=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};Ya.prototype.ValueTypeName="number";ja=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},no=class extends en{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;Ui=class extends en{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=$s;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;Za=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};Za.prototype.ValueTypeName="vector";Ka=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Ka,Ja=class{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";Aa=new H,Ma=new hn,zn=new H,io=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ma,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ma,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Aa,Ma,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ma,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new H,qf=new nt,Xf=new nt,ki=class extends io{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Xf),t.subVectors(Xf,qf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ro=class extends io{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},so=class extends qr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Uu="\\[\\]\\.:\\/",V1=new RegExp("["+Uu+"]","g"),ku="[^"+Uu+"]",H1="[^"+Uu.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",ku),G1=/(WCOD+)?/.source.replace("WCOD",H1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),X1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),$1=new RegExp("^"+W1+G1+q1+X1+"$"),Y1=["material","materials","bones","map"],yu=class{constructor(e,t,i){let r=i||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(e){let t=$1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Y1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=yu;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];pS=new Float32Array(1),An=class extends Ua{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}},$f=new H,Ta=new H,kr=new H,zr=new H,Jc=new H,j1=new H,Z1=new H,oo=class{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){$f.subVectors(e,this.start),Ta.subVectors(this.end,this.start);let i=Ta.dot(Ta);if(i===0)return 0;let s=Ta.dot($f)/i;return t&&(s=Pe(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=j1,i=Z1){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;kr.subVectors(c,a),zr.subVectors(u,l),Jc.subVectors(a,l);let d=kr.dot(kr),h=zr.dot(zr),f=zr.dot(Jc);if(d<=r&&h<=r)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(d<=r)s=0,o=f/h,o=Pe(o,0,1);else{let p=kr.dot(Jc);if(h<=r)o=0,s=Pe(-p/d,0,1);else{let g=kr.dot(zr),m=d*h-g*g;m!==0?s=Pe((g*f-p*h)/m,0,1):s=0,o=(g*s+f)/h,o<0?(o=0,s=Pe(-p/d,0,1)):o>1&&(o=1,s=Pe((g-p)/d,0,1))}}return t.copy(a).addScaledVector(kr,s),i.copy(l).addScaledVector(zr,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});var K1,J1,Q1,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,dy,fy,py,my,gy,yy,xy,by,_y,wy,vy,Sy,Ay,My,Ty,Ey,Cy,Ry,Py,Iy,Fy,By,Ly,Dy,Oy,Ny,Uy,ky,zy,Vy,Hy,Wy,Gy,qy,Xy,$y,Yy,jy,Zy,Ky,Jy,Qy,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,dx,fx,px,mx,gx,yx,xx,bx,_x,wx,vx,Sx,Ax,Mx,Tx,Ex,Cx,Rx,Px,Ix,Fx,Bx,Lx,Dx,Ox,Nx,Ux,kx,zx,Vx,Hx,Wx,Gx,qx,Xx,$x,Yx,jx,Zx,Kx,Jx,Qx,eb,tb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,yb,xb,bb,_b,wb,vb,Sb,Ab,Mb,Tb,Eb,Cb,Rb,Ne,ge,ar,Pb,cC,uC,hC,dC,fC,pC,mC,gC,Ib,yC,lr=_e(()=>{zu();zu();K1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,Q1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iy=`#ifdef USE_AOMAP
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
#endif`,ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_y=`#define PI 3.141592653589793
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
} // validated`,wy=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,My=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$y=`PhysicalMaterial material;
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
#endif`,Yy=`uniform sampler2D dfgLUT;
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
}`,jy=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,db=`#define LAMBERT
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,yb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,bb=`#define PHONG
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
}`,_b=`#define STANDARD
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
}`,wb=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Eb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:K1,alphahash_pars_fragment:J1,alphamap_fragment:Q1,alphamap_pars_fragment:ey,alphatest_fragment:ty,alphatest_pars_fragment:ny,aomap_fragment:iy,aomap_pars_fragment:ry,batching_pars_vertex:sy,batching_vertex:oy,begin_vertex:ay,beginnormal_vertex:ly,bsdfs:cy,iridescence_fragment:uy,bumpmap_pars_fragment:hy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:py,clipping_planes_vertex:my,color_fragment:gy,color_pars_fragment:yy,color_pars_vertex:xy,color_vertex:by,common:_y,defaultnormal_vertex:wy,displacementmap_pars_vertex:vy,displacementmap_vertex:Sy,emissivemap_fragment:Ay,emissivemap_pars_fragment:My,colorspace_fragment:Ty,colorspace_pars_fragment:Ey,envmap_fragment:Cy,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Py,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Hy,envmap_vertex:Fy,fog_vertex:By,fog_pars_vertex:Ly,fog_fragment:Dy,fog_pars_fragment:Oy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Uy,lights_lambert_fragment:ky,lights_lambert_pars_fragment:zy,lights_pars_begin:Vy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Gy,lights_phong_fragment:qy,lights_phong_pars_fragment:Xy,lights_physical_fragment:$y,lights_physical_pars_fragment:Yy,lights_fragment_begin:jy,lights_fragment_maps:Zy,lights_fragment_end:Ky,lightprobes_pars_fragment:Jy,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:rx,map_particle_fragment:sx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:ux,morphnormal_vertex:hx,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:yx,normal_vertex:xx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:Sx,opaque_fragment:Ax,packing:Mx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Bx,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Ox,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:kx,specularmap_fragment:zx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Wx,transmission_fragment:Gx,transmission_pars_fragment:qx,uv_pars_fragment:Xx,uv_pars_vertex:$x,uv_vertex:Yx,worldpos_vertex:jx,background_vert:Zx,background_frag:Kx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distance_vert:rb,distance_frag:sb,equirect_vert:ob,equirect_frag:ab,linedashed_vert:lb,linedashed_frag:cb,meshbasic_vert:ub,meshbasic_frag:hb,meshlambert_vert:db,meshlambert_frag:fb,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:yb,meshphong_vert:xb,meshphong_frag:bb,meshphysical_vert:_b,meshphysical_frag:wb,meshtoon_vert:vb,meshtoon_frag:Sb,points_vert:Ab,points_frag:Mb,shadow_vert:Tb,shadow_frag:Eb,sprite_vert:Cb,sprite_frag:Rb},ge={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},ar={basic:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Dt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Dt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Dt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Dt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Dt([ge.points,ge.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Dt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Dt([ge.common,ge.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Dt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Dt([ge.sprite,ge.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Dt([ge.common,ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Dt([ge.lights,ge.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};ar.physical={uniforms:Dt([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};Pb=new Ie;Pb.set(-1,0,0,0,1,0,0,0,1);cC={[Su]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Ru]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"},uC=new Float32Array(16),hC=new Float32Array(9),dC=new Float32Array(4),fC={[Su]:"Linear",[Au]:"Reinhard",[Mu]:"Cineon",[Tu]:"ACESFilmic",[Cu]:"AgX",[Ru]:"Neutral",[Eu]:"Custom"},pC={[Yf]:"SHADOWMAP_TYPE_PCF",[jf]:"SHADOWMAP_TYPE_VSM"},mC={[ip]:"ENVMAP_MODE_REFRACTION"},gC={[vu]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"},Ib=new Ie;Ib.set(-1,0,0,0,1,0,0,0,1);yC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183])});function mp(n){return Xr||(Xr=(async()=>{let e;if(n&&typeof n!="string")e=await WebAssembly.compile(n);else{let t=n??"/chimera/voice.wasm",i=await fetch(t);if(!i.ok)throw new Error(`engine: ${t}: HTTP ${i.status}`);e=await WebAssembly.compile(await i.arrayBuffer())}if(WebAssembly.Module.imports(e).length)throw new Error("engine: the wasm module must not have imports");Hu=(await WebAssembly.instantiate(e,{})).exports,Fb=e})(),Xr.catch(()=>Xr=null),Xr)}function Bb(){if(!Hu)throw new Error("engine not loaded (await initChimera())");return Hu}function cr(n,e={}){let t=Bb(),i=Lb.encode(JSON.stringify({fn:n,...e})),r=t.chimera_alloc(i.length);new Uint8Array(t.memory.buffer,r,i.length).set(i);let s=t.chimera_call(r,i.length);t.chimera_free(r,i.length);let o=Db.decode(new Uint8Array(t.memory.buffer,t.chimera_result_ptr(),t.chimera_result_len())),a=JSON.parse(o);if(s!==0)throw new Error(`engine ${n}: ${a.error}`);return a}var Fb,Hu,Xr,Lb,Db,Wu=_e(()=>{Fb=null,Hu=null,Xr=null;Lb=new TextEncoder,Db=new TextDecoder});function gp(n){let e="";for(let t=0;t<n.length;){let i=n[t],r;i<128?(r=i,t+=1):i<224?(r=(i&31)<<6|n[t+1]&63,t+=2):i<240?(r=(i&15)<<12|(n[t+1]&63)<<6|n[t+2]&63,t+=3):(r=(i&7)<<18|(n[t+1]&63)<<12|(n[t+2]&63)<<6|n[t+3]&63,t+=4),e+=String.fromCodePoint(r)}return e}var Ob,_C,yp=_e(()=>{Ob=["jaw","tbX","tbY","ttX","ttY","ttCurl","root","lipAp","lipProt","lipWidth","labiodental","velum","larynx","epilarynx","ventricular","lateral","dorsum","abduction","closure","breath","f0","vibrato"],_C=Object.fromEntries(Ob.map((n,e)=>[n,e]))});function xp(n,e){let[t,i,r,s,o,a,l,c,u,d,h,f,p,g,m,y]=n,S=Nb,b=D=>Float32Array.from(n.subarray(S,S+=D)),v=b(f),E=b(p),M=b(g),C=b(p+g),_=b(p+g),w=b(m),L=b(m),z=[];for(let D=0;D<y;D++)z.push(gp(e.subarray(D*25+1,D*25+1+e[D*25])));return{t:{artic:v,phAreas:E,orAreas:M,phLen:t,orLen:i,pressureRms:C,flow:_,velumPort:r,glottalArea:w,glottalFlow:L,f0:s,voicing:o,pLung:a,outRms:l,noiseLevel:c,noiseNode:u,gate:d,clock:h,active:z},nPh:p,nOr:g}}var Nb,bp=_e(()=>{yp();Nb=16});var _p,wp=_e(()=>{_p={songbird:{view:{x0:-4,x1:14,y0:-6,y1:8},silhouette:[[-3.2,-1.2],[-1.6,-3.4],[1.6,-4.6],[5.2,-4.4],[7.8,-2.6],[9,-.4],[9.6,1.8],[10.4,2.4],[12.8,2.6],[10.6,3],[9.8,3.6],[9.2,4.6],[7.6,5.2],[6,4.6],[4.2,2.8],[2,2],[-.2,1.6],[-3.6,1.4],[-3.4,.2]],parts:[{shade:.2,pts:[[8.6,4],[8.95,4.3],[9.2,4],[8.95,3.7]]}],tubes:[{tube:"bronchusL",path:[[3.4,-1.9],[4.4,-1.4]],label:"Left bronchus",inView:!1},{tube:"bronchusR",path:[[3.4,-.9],[4.4,-1.2]],label:"Right bronchus",inView:!1},{tube:"trachea",path:[[4.4,-1.3],[5.6,-.4],[6.8,.8],[7.8,1.9],[8.6,2.5]],label:"Trachea"},{tube:"beak",path:[[9.4,2.75],[10.6,2.75],[12.4,2.7]],label:"Beak"}],tubeScale:1.6,sources:[{key:"left",at:[4.2,-1.6],label:"Left voice"},{key:"right",at:[4.2,-1],label:"Right voice"}]},seal:{view:{x0:-60,x1:60,y0:-30,y1:30},silhouette:[[-58,-2],[-50,-8],[-30,-14],[-5,-16],[20,-14],[38,-10],[48,-6],[55,-3],[58,1],[56,5],[50,8],[42,10],[30,11],[10,13],[-15,13],[-35,10],[-50,6],[-56,3],[-62,8],[-64,4],[-60,0],[-64,-4],[-62,-8]],parts:[{shade:.15,pts:[[47,4],[48.5,5],[50,4],[48.5,3]]}],tubes:[{tube:"trachea",path:[[8,-4],[20,-3],[30,-2]],label:"Trachea"},{tube:"pharynx",path:[[30,-2],[38,0],[44,1.5]],label:"Pharynx"},{tube:"oral",path:[[44,1.5],[50,.5],[57,-.5]],label:"Mouth"}],tubeScale:1.3,sources:[{key:"glottis",at:[30,-2],label:"Larynx"}]},alligator:{view:{x0:-120,x1:120,y0:-40,y1:40},silhouette:[[-118,2],[-90,-4],[-60,-8],[-30,-14],[0,-16],[30,-14],[50,-10],[70,-8],[95,-5],[114,-3],[118,0],[115,3],[98,5],[75,7],[52,9],[40,12],[20,14],[-10,14],[-40,11],[-70,7],[-100,4]],parts:[{shade:.15,pts:[[54,9],[56,11],[58,9],[56,8]]}],tubes:[{tube:"trachea",path:[[0,-6],[18,-5],[36,-4]],label:"Trachea"},{tube:"pharynx",path:[[36,-4],[46,-2],[54,0]],label:"Pharynx"},{tube:"oral",path:[[54,0],[80,-1],[112,-1]],label:"Mouth"},{tube:"nasal",path:[[54,2],[80,4],[113,2]],label:"Nostrils"}],tubeScale:1.05,sources:[{key:"glottis",at:[36,-4],label:"Larynx"}]},elephant:{view:{x0:-170,x1:170,y0:-170,y1:130},silhouette:[[-160,20],[-150,70],[-110,105],[-40,118],[30,115],[70,100],[95,112],[120,108],[140,85],[148,55],[146,25],[140,5],[132,-20],[128,-60],[122,-110],[118,-150],[108,-152],[112,-100],[110,-50],[104,-20],[96,-5],[80,0],[70,-10],[66,-90],[40,-95],[44,-30],[-90,-30],[-95,-95],[-125,-95],[-122,-10],[-150,-5]],parts:[{shade:.15,pts:[[118,62],[122,66],[126,62],[122,58]]},{shade:.62,pts:[[70,100],[40,60],[55,25],[85,40],[95,80]]}],tubes:[{tube:"trachea",path:[[40,20],[70,30],[95,38]],label:"Trachea"},{tube:"pharynx",path:[[95,38],[112,50],[124,58]],label:"Pharynx"},{tube:"oral",path:[[124,58],[130,42],[134,30]],label:"Mouth"},{tube:"trunk",path:[[136,70],[142,40],[136,0],[128,-50],[120,-100],[113,-148]],label:"Trunk"}],tubeScale:3,sources:[{key:"glottis",at:[95,38],label:"Vocal folds"},{key:"lips",at:[136,70],label:"Trunk valve"}]}}});function Ap(n,e){return cr("model",{body:n,sampleRate:e})}function Mp(n){cr("dropModel",{model:n.model})}function Tp(n,e){return cr("frame",{model:n.model,artic:e})}function Ep(n,e){return cr("apply",{model:n.model,artic:e})}function Cp(n,e){return cr("transfer",{model:n.model,artic:e})}var Ut,ao,EC,CC,RC,lo,PC,IC,FC,BC,LC,DC,vp,OC,Sp,NC,il,Gu=_e(()=>{Wu();wp();Ut=cr("catalog"),ao=Ut.neutral,EC=Ut.bodies.male,CC=Ut.bodies.female,RC=Ut.bodies.child,lo=Ut.articKeys,PC=Ut.articSpecs,IC=Ut.defaultSource,FC=Ut.exhaleLabel,BC=Ut.bassNote,LC=Ut.beatSounds,DC=Ut.beatPresets,vp=Ut.vowelTargets,OC=Ut.demoSongs,Sp=Ut.vowels,NC=Ut.creatures.map(n=>({...n,visual:_p[n.id]})),il=class{scale;ph;constructor(e){this.scale=e.scale,this.ph=e.pharynx}P(e,t){let i=this.scale,r=e>.5?.5+(e-.5)*.86:e,s=t<7?7-(7-t)*this.ph:t;return{x:r*i,y:s*i}}unP(e,t){let i=this.scale,r=e/i,s=t/i;return r>.5&&(r=.5+(r-.5)/.86),s<7&&(s=7-(7-s)/this.ph),{x:r,y:s}}}});function Rp(n,e,t){let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=o=>Math.round((i>>o&255)*(1-t)+(r>>o&255)*t);return"#"+[16,8,0].map(o=>s(o).toString(16).padStart(2,"0")).join("")}function Xu(n){let e=Math.max(0,Math.min(1,n));for(let t=1;t<fi.length;t++)if(e<=fi[t][0])return Rp(fi[t-1][1],fi[t][1],(e-fi[t-1][0])/(fi[t][0]-fi[t-1][0]));return fi[fi.length-1][1]}var me,kC,qu,fi,zC,$u,$r=_e(()=>{me={blue:"#4fb6f2",blueMid:"#3487c4",blueDim:"#1f5f8c",frame:"#133954",green:"#5be381",red:"#ff5d40",pink:"#ff73cf",white:"#eef6f8",amber:"#ffb340"},kC=[me.green,me.red,me.pink,me.white];qu=n=>Rp(n,"#ffffff",.55),fi=[[0,"#3a2408"],[.35,"#c9822a"],[.6,"#ffb340"],[.82,"#ffe39a"],[1,"#fff8ec"]];zC={black:"#000000",console:"#000000",inset:"#000000",line:me.frame,text:me.blue,textDim:me.blueMid,caliper:me.amber,caliperDim:"rgba(255, 179, 64, 0.45)",fat:"#bdbdbd",skin:"#a8a8a8",muscle:"#5d5d5d",tongue:"#6b6b6b",brain:"#7c7c7c",marrow:"#b2b2b2",cortex:"#1c1c1c",cartilage:"#3e3e3e",mucosa:"#8f8f8f",tooth:"#101010"},$u=n=>{if(!(n>0))return 0;let e=Math.log10(40),t=Math.log10(4e3);return Math.max(0,Math.min(1,(Math.log10(n)-e)/(t-e)))}});function Mn(n,e){if(n.length<3)return n.slice();let t=[];for(let i=0;i<n.length-1;i++){let r=n[Math.max(0,i-1)],s=n[i],o=n[i+1],a=n[Math.min(n.length-1,i+2)];for(let l=0;l<e;l++){let c=l/e,u=c*c,d=u*c;t.push({x:.5*(2*s.x+(-r.x+o.x)*c+(2*r.x-5*s.x+4*o.x-a.x)*u+(-r.x+3*s.x-3*o.x+a.x)*d),y:.5*(2*s.y+(-r.y+o.y)*c+(2*r.y-5*s.y+4*o.y-a.y)*u+(-r.y+3*s.y-3*o.y+a.y)*d)})}}return t.push(n[n.length-1]),t}var Pp,rl,Yu=_e(()=>{Pp=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),rl=(n,e,t)=>{let i=Math.sin(t),r=Math.cos(t),s=n.x-e.x,o=n.y-e.y;return{x:e.x+s*r-o*i,y:e.y+s*i+o*r}}});function sl(n,e=2){let t=n.length>1&&n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n.slice();for(let i=0;i<e;i++){let r=[];for(let s=0;s<t.length;s++){let o=t[s],a=t[(s+1)%t.length];r.push([o[0]*.75+a[0]*.25,o[1]*.75+a[1]*.25],[o[0]*.25+a[0]*.75,o[1]*.25+a[1]*.75])}t=r}return t.length?[...t,t[0]]:t}var GC,qC,ol=_e(()=>{$r();GC=new Set([me.blueDim,me.blueMid,me.frame]),qC=typeof CanvasRenderingContext2D<"u"&&"letterSpacing"in CanvasRenderingContext2D.prototype});var Ip,al,ur,ju=_e(()=>{lr();Ip=new Qt,al=new H,ur=class extends so{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Di(e,3)),this.setAttribute("uv",new Di(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new An(t,6,1);return this.setAttribute("instanceStart",new Lt(i,3,0)),this.setAttribute("instanceEnd",new Lt(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new An(t,6,1);return this.setAttribute("instanceColorStart",new Lt(i,3,0)),this.setAttribute("instanceColorEnd",new Lt(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new eo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ip.setFromBufferAttribute(t),this.boundingBox.union(Ip))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)al.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(al)),al.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(al));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var Yr,Zu=_e(()=>{lr();ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new nt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ar.line={uniforms:nl.merge([ge.common,ge.fog,ge.line]),vertexShader:`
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
		`};Yr=class extends to{constructor(e){super({type:"LineMaterial",uniforms:nl.clone(ar.line.uniforms),vertexShader:ar.line.vertexShader,fragmentShader:ar.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function Dp(n,e,t){return Gn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Gn.multiplyScalar(1/Gn.w),Gn.x=hr/t.width,Gn.y=hr/t.height,Gn.applyMatrix4(n.projectionMatrixInverse),Gn.multiplyScalar(1/Gn.w),Math.abs(Math.max(Gn.x,Gn.y))}function kb(n,e){let t=n.matrixWorld,i=n.geometry,r=i.attributes.instanceStart,s=i.attributes.instanceEnd,o=Math.min(i.instanceCount,r.count);for(let a=0,l=o;a<l;a++){Pt.start.fromBufferAttribute(r,a),Pt.end.fromBufferAttribute(s,a),Pt.applyMatrix4(t);let c=new H,u=new H;qn.distanceSqToSegment(Pt.start,Pt.end,u,c),u.distanceTo(c)<hr*.5&&e.push({point:u,pointOnLine:c,distance:qn.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function zb(n,e,t){let i=e.projectionMatrix,s=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;qn.at(1,Wn),Wn.w=1,Wn.applyMatrix4(e.matrixWorldInverse),Wn.applyMatrix4(i),Wn.multiplyScalar(1/Wn.w),Wn.x*=s.x/2,Wn.y*=s.y/2,Wn.z=0,Ju.copy(Wn),Qu.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,f=u;h<f;h++){if(Ct.fromBufferAttribute(l,h),Rt.fromBufferAttribute(c,h),Ct.w=1,Rt.w=1,Ct.applyMatrix4(Qu),Rt.applyMatrix4(Qu),Ct.z>d&&Rt.z>d)continue;if(Ct.z>d){let b=Ct.z-Rt.z,v=(Ct.z-d)/b;Ct.lerp(Rt,v)}else if(Rt.z>d){let b=Rt.z-Ct.z,v=(Rt.z-d)/b;Rt.lerp(Ct,v)}Ct.applyMatrix4(i),Rt.applyMatrix4(i),Ct.multiplyScalar(1/Ct.w),Rt.multiplyScalar(1/Rt.w),Ct.x*=s.x/2,Ct.y*=s.y/2,Rt.x*=s.x/2,Rt.y*=s.y/2,Pt.start.copy(Ct),Pt.start.z=0,Pt.end.copy(Rt),Pt.end.z=0;let g=Pt.closestPointToPointParameter(Ju,!0);Pt.at(g,Lp);let m=Ou.lerp(Ct.z,Rt.z,g),y=m>=-1&&m<=1,S=Ju.distanceTo(Lp)<hr*.5;if(y&&S){Pt.start.fromBufferAttribute(l,h),Pt.end.fromBufferAttribute(c,h),Pt.start.applyMatrix4(o),Pt.end.applyMatrix4(o);let b=new H,v=new H;qn.distanceSqToSegment(Pt.start,Pt.end,v,b),t.push({point:v,pointOnLine:b,distance:qn.origin.distanceTo(v),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}var Ku,Fp,Bp,Ct,Rt,Wn,Ju,Qu,Pt,Lp,ll,cl,Gn,qn,hr,ul,Op=_e(()=>{lr();ju();Zu();Ku=new Jt,Fp=new H,Bp=new H,Ct=new Jt,Rt=new Jt,Wn=new Jt,Ju=new H,Qu=new st,Pt=new oo,Lp=new H,ll=new Qt,cl=new di,Gn=new Jt;ul=class extends Js{constructor(e=new ur,t=new Yr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Fp.fromBufferAttribute(t,o),Bp.fromBufferAttribute(i,o),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Fp.distanceTo(Bp);let s=new An(r,2,1);return e.setAttribute("instanceDistanceStart",new Lt(s,1,0)),e.setAttribute("instanceDistanceEnd",new Lt(s,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;qn=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;hr=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),cl.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=hr*.5;else{let d=Math.max(r.near,cl.distanceToPoint(qn.origin));c=Dp(r,d,l.resolution)}if(cl.radius+=c,qn.intersectsSphere(cl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ll.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=hr*.5;else{let d=Math.max(r.near,ll.distanceToPoint(qn.origin));u=Dp(r,d,l.resolution)}ll.expandByScalar(u),qn.intersectsBox(ll)!==!1&&(i?kb(this,t):zb(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Ku),this.material.uniforms.resolution.value.set(Ku.z,Ku.w))}}});var Up={};fc(Up,{Beams:()=>uo,Poly:()=>co});function eh(n){let e=Np.get(n);if(!e){let t=parseInt(n.slice(1),16);e=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255],Np.set(n,e)}return e}var hl,co,th,Np,uo,nh=_e(()=>{lr();Op();ju();Zu();$r();hl=[.6,.85,1.05,1.3,1.6,2.1,2.6,3.2],co=class{a=new Float32Array(3*256);n=0;reset(){return this.n=0,this}p(e,t,i){if(3*this.n+3>this.a.length){let s=new Float32Array(this.a.length*2);s.set(this.a),this.a=s}let r=3*this.n++;return this.a[r]=e,this.a[r+1]=t,this.a[r+2]=i,this}},th=class{constructor(e){this.material=e;this.mesh=new ul(this.geo,e),this.mesh.frustumCulled=!1,this.grow(2048)}material;mesh;geo=new ur;pos=new Float32Array(0);col=new Float32Array(0);pb=null;cb=null;cap=0;n=0;grow(e){let t=new Float32Array(e*6),i=new Float32Array(e*6);t.set(this.pos.subarray(0,this.n*6)),i.set(this.col.subarray(0,this.n*6)),this.pos=t,this.col=i,this.cap=e,this.geo.dispose(),this.geo=new ur;let r=this.pb=new An(t,6,1).setUsage(Qa),s=this.cb=new An(i,6,1).setUsage(Qa);this.geo.setAttribute("instanceStart",new Lt(r,3,0)),this.geo.setAttribute("instanceEnd",new Lt(r,3,3)),this.geo.setAttribute("instanceColorStart",new Lt(s,3,0)),this.geo.setAttribute("instanceColorEnd",new Lt(s,3,3)),this.mesh.geometry=this.geo}seg(e,t,i,r,s,o,a,l,c){this.n>=this.cap&&this.grow(this.cap*2);let u=this.n++*6,d=this.pos,h=this.col;d[u]=e,d[u+1]=t,d[u+2]=i,d[u+3]=r,d[u+4]=s,d[u+5]=o,h[u]=h[u+3]=a,h[u+1]=h[u+4]=l,h[u+2]=h[u+5]=c}commit(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.pb,this.cb])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*6),e.needsUpdate=!0}dispose(){this.geo.dispose(),this.material.dispose()}},Np=new Map;uo=class{group=new or;batches;gain=1;fade=null;constructor(){this.batches=hl.map(e=>{let t=new Yr({linewidth:e,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});t.blending=_u,t.blendEquation=wu,t.fog=!0;let i=new th(t);return this.group.add(i.mesh),i})}setResolution(e,t){for(let i of this.batches)i.material.resolution.set(e,t)}begin(){for(let e of this.batches)e.n=0}end(){for(let e of this.batches)e.commit()}batch(e){let t=0;for(let i=1;i<hl.length;i++)Math.abs(hl[i]-e)<Math.abs(hl[t]-e)&&(t=i);return this.batches[t]}line(e,t,i,r,s={}){if(t<2)return;let o=s.alpha??1;this.strokes(e,t,eh(i),o,this.batch(r),s.close??!1),s.hot&&this.strokes(e,t,eh(qu(i)),o,this.batch(r*.42),s.close??!1)}poly(e,t,i,r={}){this.line(e.a,e.n,t,i,r)}seg(e,t,i,r,s,o,a,l,c=1){let[u,d,h]=eh(a);this.put(this.batch(l),e,t,i,r,s,o,u*c,d*c,h*c)}put(e,t,i,r,s,o,a,l,c,u){let d=this.gain;if(this.fade){let h=Math.min(1,Math.max(0,((i+o)/2-this.fade.y)/this.fade.band));if(h<=0)return;d*=h*h*(3-2*h)}e.seg(t,i,r,s,o,a,l*d,c*d,u*d)}strokes(e,t,[i,r,s],o,a,l){i*=o,r*=o,s*=o;for(let c=0;c<t-1;c++){let u=3*c;this.put(a,e[u],e[u+1],e[u+2],e[u+3],e[u+4],e[u+5],i,r,s)}if(l){let c=3*(t-1);this.put(a,e[c],e[c+1],e[c+2],e[0],e[1],e[2],i,r,s)}}dispose(){for(let e of this.batches)e.dispose()}}});function fo(n,e){let t=n.tract;return-Math.max(-.2,Math.min(3,e))*t.scale/Pp(t.P(-2.5,10.5),t.P(6.95,7.75))}function sh(n,e){let t=n.tract,i=t.P(-2.5,10.5),r=fo(n,e.jaw);return(s,o)=>rl(t.P(s,o),i,r)}function ih(n,e,t,i=0,r=40){let s=Math.cos(-i),o=Math.sin(-i),a=[];for(let l=0;l<=r;l++){let c=l/r*Math.PI*2,u=Math.cos(c)*e,d=Math.sin(c)*t;a.push({x:n.x+u*s-d*o,y:n.y+u*o+d*s})}return a}function Vb(n,e,t){let i=Math.min(n.x,e.x),r=Math.max(n.x,e.x),s=Math.min(n.y,e.y),o=Math.max(n.y,e.y),a=Math.min(t,(r-i)/2,(o-s)/2),l=[],c=(u,d,h)=>{for(let f=0;f<=6;f++){let p=h+f/6*(Math.PI/2);l.push({x:u+Math.cos(p)*a,y:d+Math.sin(p)*a})}};return c(r-a,o-a,0),c(i+a,o-a,Math.PI/2),c(i+a,s+a,Math.PI),c(r-a,s+a,3*Math.PI/2),l.push(l[0]),l}function fl(n){let e=n.tract.scale,t=n.bodyParams.pharynx;return(i,r)=>({x:i*e,y:(r<7?7-(7-r)*t:r)*e})}function pl(n,e,t){let i=n.tract,r=(w,L)=>i.P(w,L),s=sh(n,t),o=i.scale,a=t.larynx*o,l=fl(n),c=e.upperLip.slice(7),u=e.lowerLip.slice(7),d=Mn([l(2.3,-4.6),l(2.38,-1.5),l(2.52,.4),l(3,1.7),s(5.3,3),s(7.25,3.35),s(7.95,4.6),s(7.55,5.7)],4),h=Mn([c[c.length-1],l(7.05,10.6),l(7.75,10.78),l(8.75,11.05),l(9.25,11.65),l(8.95,12.6),l(8.35,13.9),l(7.7,15),l(7.95,16.1),l(7.9,18.1),l(6.9,20.5)],4),f=Mn([l(6.9,20.5),l(3,22.9),l(-2.2,22.7),l(-6.9,19.6),l(-8.7,15.4),l(-8.3,11.9),l(-7.4,8.9),l(-6.8,4.8),l(-6.6,0),l(-6.6,-4.6)],4),p=[];for(let w=0;w<9;w++){let L=-4.4+w*1.75;if(L>10.5)break;let z=dl(L)-2.25;p.push(Vb(r(z,L+1.4),r(z+1.6,L),.32*o))}let m=[[1,9.6],[1.8,9.92],[2.7,10.18],[3.6,10.3],[4.4,10.25],[5.1,10.05],[5.7,9.72],[6.15,9.36],[6.55,9.15],[7,9.6]].map(([w,L])=>i.P(w,L)),y=e.jawBone.filter(w=>w.x>.8*o),S=e.glottis,b={x:r(1.6,0).x,y:r(0,2.9).y+.6*a},v=[];for(let w=0;w<4;w++){let L=S.y-(.9+w*1)*o;if(L<-4.4)break;v.push([{x:S.x+.8*o,y:L},{x:S.x+1.05*o,y:L-.05},{x:S.x+1.05*o,y:L-.5*o},{x:S.x+.82*o,y:L-.45*o},{x:S.x+.8*o,y:L}])}let E=s(6,5.45),M=e.tongueCenter,C=[];for(let w=0;w<=16;w++){let L=Math.PI*(.18+.9*w/16),z={x:M.x+Math.cos(L)*e.tongueRadius*1.25,y:M.y+Math.sin(L)*e.tongueRadius*1.25},D={x:M.x,y:(M.y+E.y)/2},A=[];for(let P=0;P<=12;P++){let x=P/12;A.push({x:(1-x)*(1-x)*E.x+2*(1-x)*x*D.x+x*x*z.x,y:(1-x)*(1-x)*E.y+2*(1-x)*x*D.y+x*x*z.y})}C.push(A)}let _={x:dl(S.y/o)*o,y:S.y};return{f:e,model:n,skinLower:[...d,...u.slice().reverse()],skinUpper:[...c,...h.slice(1),...f.slice(1)],inset:Mn([l(1.85,-4.6),l(1.9,-.8),l(2.3,1.6),s(5.2,3.6),s(6.9,3.9),s(7.4,4.9),s(7.2,5.9),l(6.6,9.9),l(7.6,10.9),l(8.55,11.5),l(8.1,13.4),l(7.25,15.2),l(7.45,18),l(3,22.2),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.6,12),l(-6.7,8.7),l(-6.1,4.6),l(-6,-4.6)],3),skull:Mn([l(7,16.2),l(7.3,18.5),l(6,20.7),l(3,22.1),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.4,12.6),l(-4.6,12.2),l(-2.2,13.3),l(1,13.7),l(4.1,14.1),l(6.2,14.9)],4),brain:Mn([l(6.55,16.3),l(6.75,18.4),l(5.5,20.1),l(2.8,21.4),l(-1.9,21.3),l(-5.8,18.8),l(-7.1,15.4),l(-6.7,13.1),l(-4.4,12.8),l(-2.1,13.9),l(1,14.3),l(4,14.7),l(5.9,15.4)],4),sulcus:Mn([l(5.4,19.4),l(2.4,20.5),l(-1.4,20.4),l(-4.8,18.4)],4),eye:ih(l(6.5,15.4),1.1*o,.95*o),eyeC:l(6.5,15.4),vertebrae:p,cords:[[r(-5.3,-4.6),r(-4.5,-4.6),r(-4.5,11.8),r(-5.1,12.4),r(-5.6,11.6)],[r(-5.1,-4.6),r(-4.7,-4.6),r(-4.72,11.4),r(-5.15,11.6)]],nasal:Mn([l(.3,11.2),l(1.1,10.25),l(2.7,10.75),l(4.6,10.85),l(6.4,10.65),l(7.6,10.85),l(8.45,11.3),l(8,12.2),l(6.7,13.4),l(4.4,13.9),l(1.8,13.6),l(.2,12.6)],4),turbinates:[[3,11.45,2.1,.32],[3.5,12.45,1.9,.3],[4,13.3,1.45,.22]].map(([w,L,z,D])=>ih(l(w,L),z*o,D*o,-.04)),palOral:m,palNasal:m.map(w=>({x:w.x,y:w.y+.55*o})),jawLower:y,jawUpper:y.map(w=>({x:w.x,y:w.y+.75*o})),hyoid:ih(b,.5*o,.28*o,.3,28),thyroid:[{x:S.x+.75*o,y:S.y-1.6*o},{x:S.x+1.75*o,y:S.y-.6*o},{x:S.x+1.95*o,y:S.y+1.2*o},{x:S.x+1.45*o,y:S.y+1.9*o},{x:S.x+1.15*o,y:S.y+1.1*o},{x:S.x+1.3*o,y:S.y-.4*o},{x:S.x+.75*o,y:S.y-1.6*o}],trachea:[[{x:S.x-.65*o,y:S.y},{x:S.x-.75*o,y:-4.8}],[{x:S.x+.75*o,y:S.y},{x:S.x+.95*o,y:-4.8}]],rings:v,outerWall:e.outer.filter(w=>w.y>S.y||w.x>0),glottisWall:[_,e.outer.find(w=>w.y>S.y)??_],fibres:C,folds:[[{x:S.x-.62*o,y:S.y+.05},{x:S.x-.1,y:S.y+.12*o},{x:S.x-.62*o,y:S.y+.32*o},{x:S.x-.62*o,y:S.y+.05}],[{x:S.x+.72*o,y:S.y+.05},{x:S.x+.12,y:S.y+.12*o},{x:S.x+.72*o,y:S.y+.32*o},{x:S.x+.72*o,y:S.y+.05}]],lowerTeeth:[...e.lowerTeeth,s(6.8,6),s(6.4,6.2),e.lowerTeeth[0]]}}var rh,dl,ho,oh=_e(()=>{Yu();rh={x0:-7.5,x1:10.25,y0:-4.55,y1:19.9};dl=n=>-1.2-.025*n;ho=class{pitch=0;yaw=0;toPitch=0;toYaw=0;next=2;update(e,t,i){if(i)this.toPitch=i.pitch,this.toYaw=i.yaw,this.next=e+.8;else if(e>=this.next){let s=Math.random()<.35;this.toPitch=s?0:(Math.random()*2-1)*.55,this.toYaw=s?0:(Math.random()*2-1)*.9,this.next=e+1.2+Math.random()*3.5}let r=1-Math.exp(-t*28);this.pitch+=(this.toPitch-this.pitch)*r,this.yaw+=(this.toYaw-this.yaw)*r}}});var kp=_e(()=>{$r();ol()});function Gb(n){let e=n.t.pressureRms,t=n.nPh+n.nOr-3;return t>=n.nPh&&t<e.length?e[t]/980.665:0}var ml,ah,gl,po,jr,lh=_e(()=>{ml=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},ah=(n,e,t)=>Math.max(e,Math.min(t,n)),gl=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-i/t)),po=class{constructor(e,t){this.hz=e;this.damping=t}hz;damping;x=0;v=0;step(e,t){let i=2*Math.PI*this.hz,r=Math.max(1,Math.ceil(t/.008)),s=t/r;for(let o=0;o<r;o++)this.v+=(i*i*(e-this.x)-2*this.damping*i*this.v)*s,this.x+=this.v*s;return this.x}};jr=class{puff=0;brow=0;lid=0;lookUp=0;content=0;nod=0;tilt=0;clock=0;cheeks=new po(6.5,.32);nodSpring=new po(2.4,.42);tiltSpring=new po(3.2,.3);ref=NaN;fast=NaN;held=0;hold=0;nextBlink=1.5+Math.random()*2;blinkAt=-1;secondBlink=!1;lastStep=-1;update(e,t){this.clock+=t;let i=e?.t,r=!!i&&i.voicing>.45&&i.gate>.3&&i.f0>30&&i.outRms>.004,s=e?ml(1.5,7,Gb(e)):0;this.puff=ah(this.cheeks.step(s,t),-.35,1.25);let o=0,a=0;if(r){let p=Math.log2(i.f0);(!Number.isFinite(this.ref)||Math.abs(12*(p-this.ref))>14)&&(this.ref=this.fast=p),this.ref=gl(this.ref,p,5,t),Math.abs(12*(p-this.fast))>2.5&&(this.fast=p,this.held=0),this.fast=gl(this.fast,p,.35,t),this.held+=t,o=12*(p-this.ref),a=12*(p-this.fast)}else this.held=0;let l=(r?ah(o/6,-.7,1):0)+.3*this.content;this.brow=gl(this.brow,l,r?.12:.45,t),this.lookUp=.32*Math.max(0,this.brow);let c=r?.92*ml(.9,1.9,this.held)*ml(.15,.55,this.brow):0;this.hold=gl(this.hold,c,c>this.hold?.35:.08,t),this.clock>=this.nextBlink&&this.hold<.2&&(this.blinkAt=this.clock,this.secondBlink=!this.secondBlink&&Math.random()<.18,this.nextBlink=this.clock+(this.secondBlink?.28:2+Math.random()*4.5));let u=(this.clock-this.blinkAt)/.17,d=this.blinkAt>=0&&u<1?Math.sin(Math.PI*u)**.7:0;this.lid=Math.max(d,this.hold,.95*this.content);let h=e?.beatStep??-1;if(h>=0&&this.lastStep>=0&&h!==this.lastStep){let p=h<this.lastStep;(p||Math.floor(h/4)!==Math.floor(this.lastStep/4))&&(this.nodSpring.v-=p||Math.floor(h/16)!==Math.floor(this.lastStep/16)?1.3:.8)}this.lastStep=h,this.nod=this.nodSpring.step(.13*this.brow,t);let f=ml(.6,2,this.held)*.07*Math.sin(this.clock*1.7);this.tilt=this.tiltSpring.step(f+.05*ah(a,-1.5,1.5),t)}}});function ch(n,e,t){let i=n.tract,r=sh(n,t),s={x:(e.upperLip[6].x+e.lowerLip[6].x)/2+.15,y:(e.upperLip[6].y+e.lowerLip[6].y)/2};return[{id:"tongue",pos:e.tongueCenter,label:"Tongue body"},{id:"tip",pos:e.tip,label:"Tongue tip"},{id:"jaw",pos:r(7.5,4.9),label:"Jaw"},{id:"lips",pos:s,label:"Lips"},{id:"velum",pos:e.velum[Math.floor(e.velum.length/2)],label:"Soft palate"},{id:"larynx",pos:{x:e.glottis.x+1.2*i.scale,y:e.glottis.y},label:"Larynx"}]}var A3,zp=_e(()=>{$r();ol();oh();kp();lh();A3={x0:-9.4,x1:rh.x1,y0:rh.y0,y1:23.5}});var $p={};fc($p,{APP_DRAWING:()=>Xp,Anatomy3D:()=>gh,REST_ARTIC:()=>yh});function Xn(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let[i,r]=n[t-1],[s,o]=n[t];return r+(o-r)*(e-i)/(s-i)}return n[n.length-1][1]}function mo(n,e,t=!1){let i=Math.min(1,Math.abs(e)/n.W),r=Math.pow(1-Math.pow(i,n.pf),1/n.pf);return n.xw+(n.Fs-n.xw)*r+(t?0:n.E*qp(e/n.wf))}function n_(n,e){let t=e>n.xw,i=t?(e-n.xw)/Math.max(1e-6,n.Fs-n.xw):(n.xw-e)/Math.max(1e-6,n.xw-n.Bk),r=t?n.pf:$n;return n.W*Math.pow(Math.max(0,1-Math.pow(Math.min(1,i),r)),1/r)}function i_(n,e,t){t.length=0;let i=12,r=10,s=16;for(let a=0;a<i;a++){let l=Math.PI-a/i*(Math.PI/2);t.push(n.xw-(n.xw-n.Bk)*Math.pow(Math.abs(Math.cos(l)),2/$n),n.W*Math.pow(Math.sin(l),2/$n))}let o=Math.asin(Math.min(1,Math.pow(e/n.W,n.pf/2)));for(let a=0;a<r;a++){let l=Math.PI/2-a/r*(Math.PI/2-o),c=n.W*Math.pow(Math.sin(l),2/n.pf);t.push(n.xw+(n.Fs-n.xw)*Math.pow(Math.cos(l),2/n.pf)+n.E*qp(c/n.wf),c)}for(let a=0;a<=s;a++){let l=e*(1-a/s);t.push(mo(n,l),l)}}function fh(n,e,t,i){let r=t/n,s=i/n,o=s>=7?s:7-(7-s)/e,a=1-tn(7.6,9.1,o),l=Xn(Gp,r),c=tn(l-1.5,l+.15,o),u=Xn(jb,o),d=tn(u-.7,u+.9,r);return a*c*d}function ph(n,e,t,i){let r=t/n,s=i/n,o=s>=7?s:7-(7-s)/e,a=((r-5.2)/2.3)**2+((o-8.3)/2.4)**2;return a<1?(1-a)**2:0}function uh(n,e,t,i){if(e===0||i===0)return[0,0];let r=e*i*n;return[s_*r,Math.sign(t)*r_*r*tn(.4*n,2.6*n,Math.abs(t))]}function o_(n,e,t){let i=e.length;if(e.every(Boolean))return[t?[...n,n[0],n[1],n[2]]:n];let r=[],s=t?e.indexOf(!1)+1:0,o=[];for(let a=0;a<i;a++){let l=(s+a)%i;e[l]?o.push(n[3*l],n[3*l+1],n[3*l+2]):(o.length>=6&&r.push(o),o=[])}return o.length>=6&&r.push(o),r}function a_(n,e){let t=[0];for(let o=1;o<n.length;o++)t.push(t[o-1]+Math.hypot(n[o].x-n[o-1].x,n[o].y-n[o-1].y));let i=t[t.length-1],r=[],s=0;for(let o=0;o<e;o++){let a=i*o/(e-1);for(;s<n.length-2&&t[s+1]<a;)s++;let l=(a-t[s])/Math.max(1e-9,t[s+1]-t[s]);r.push({x:n[s].x+(n[s+1].x-n[s].x)*l,y:n[s].y+(n[s+1].y-n[s].y)*l})}return r}function yl(n,e,t){let i=t*e[e.length-1],r=0;for(;r<n.length-2&&e[r+1]<i;)r++;let s=(i-e[r])/Math.max(1e-9,e[r+1]-e[r]);return{x:n[r].x+(n[r+1].x-n[r].x)*s,y:n[r].y+(n[r+1].y-n[r].y)*s}}function l_(n){let e=n.tract,t=e.scale,i=n.bodyParams.pharynx,r=fl(n),s=V=>r(0,V).y,o=V=>V/t>=7?V/t:7-(7-V/t)/i,a=(V,X)=>e.P(V,X),l=yh,c=n.frame(l),u=pl(n,c,l),d=[...u.skinLower,...u.skinUpper],h=new xl(d,.08*t,(V,X,J)=>{let j=o(V),Q=j>=3.4&&j<=16.1?Xn(Xb,j)*t:1/0,ee=Math.min(X,Q),fe=2.2+.4*tn(2.5,3.5,j)*(1-tn(17,18.5,j));return{F:X,Bk:J,Fs:ee,W:Xn(qb,j)*t,xw:J+(ee-J)*Xn(Yb,j),E:X-ee,wf:Xn($b,j)*t,pf:fe}}),f=a(-2.5,10.5),p=c.upperLip[c.upperLip.length-1].y,g=c.lowerLip[c.lowerLip.length-1].y,m=t_*t,y=(V,X,J,j)=>X>g&&X<p&&Math.abs(J)<m&&V>j.xw,S=[],b=(V,X,J)=>{for(let j of o_(V,X,J)){let Q=j.length/3,ee=new Float32Array(Q),fe=new Float32Array(Q);for(let ye=0;ye<Q;ye++)ee[ye]=fh(t,i,j[3*ye],j[3*ye+1]),fe[ye]=ph(t,i,j[3*ye],j[3*ye+1]);S.push({a:new Float32Array(j),w:ee,c:fe})}},v=[],E=1.4*t;for(let V=h.y0+.25*t;V<h.y1-.2*t;V+=E){let X=h.at(V);if(!X||X.W<.2*t)continue;i_(X,Math.min(.6*X.W,3.6*t),v);let J=[],j=[],Q=v.length/2;for(let ee=0;ee<Q;ee++)J.push(v[2*ee],V,v[2*ee+1]);for(let ee=Q-2;ee>0;ee--)J.push(v[2*ee],V,-v[2*ee+1]);for(let ee=0;ee<J.length/3;ee++)j.push(!y(J[3*ee],V,J[3*ee+2],X));b(J,j,!0)}let M=.3*t;for(let V of[-3.6,-2.4,-1.2,1.2,2.4,3.6].map(X=>X*t)){let X=[],J=[];for(let j=h.y0+.1*t;j<=h.y1;j+=M){let Q=h.at(j);if(!Q||Math.abs(V)>.97*Q.W){b(X,J,!1),X=[],J=[];continue}let ee=mo(Q,V);X.push(ee,j,V),J.push(!y(ee,j,V,Q))}b(X,J,!1)}for(let V of[.5,.8].map(X=>X*Math.PI))for(let X of[1,-1]){let J=[],j=[];for(let Q=h.y0+.1*t;Q<=h.y1;Q+=M){let ee=h.at(Q);!ee||ee.W<.2*t||(J.push(ee.xw-(ee.xw-ee.Bk)*Math.pow(Math.abs(Math.cos(V)),2/$n),Q,X*ee.W*Math.pow(Math.sin(V),2/$n)),j.push(!0))}b(J,j,!1)}let C=[],_=[],w=(V,X,J,j,Q,ee=!1,fe)=>{let ye=new pi;Q(ye),V.push({lines:ye.lines,color:X,width:J,alpha:j,hot:ee,kind:fe})},L=(V,X,J,j)=>{let Q=Mn(X.map(([ee,fe])=>r(ee,fe)),4);Q.forEach((ee,fe)=>{let ye=h.at(ee.y);V.p(ee.x,ee.y,j*((ye?n_(ye,ee.x):0)+J(fe,Q.length)))}),V.end()};w(C,me.blueDim,1.05,.9,V=>{for(let X of[1,-1]){L(V,[[-2.55,13.4],[-2.85,14.75],[-3.65,15.45],[-4.6,15.25],[-5.2,14.25],[-5.4,12.8],[-5.05,11.3],[-4.55,10.2],[-3.95,9.55],[-3.35,9.65],[-3,10.35]],(j,Q)=>(.25+1.2*Math.sin(Math.PI*j/(Q-1))**1.5)*t,X),L(V,[[-3.15,14.3],[-3.95,14.45],[-4.55,13.5],[-4.6,12.1],[-4.15,11.05]],()=>.55*t,X),L(V,[[-2.7,11.2],[-2.55,11.85],[-2.75,12.35]],()=>.35*t,X);let J=[];for(let j=0;j<=16;j++)J.push([-3.5+.6*Math.cos(j/16*Math.PI*2),12+.85*Math.sin(j/16*Math.PI*2)]);L(V,J,()=>.12*t,X)}},!1,"outer"),w(C,me.blueMid,1,.8,V=>{for(let X of[1,-1]){for(let j=14.6;j>=11.3;j-=.15){let Q=s(j),ee=h.at(Q);if(!ee)continue;let fe=X*(.3+1.05*(14.6-j)/3.3)*t;V.p(mo(ee,fe),Q,fe)}V.end();let J=[[7.95,11.05,.95],[7.4,11.15,1.45],[7.25,11.6,1.55],[7.55,12.1,1.35],[8.2,12.15,1]];for(let[j,Q,ee]of J)V.p(j*t,s(Q),X*ee*t);V.end()}},!1,"feature"),w(C,me.blueMid,1,.9,V=>{for(let X of[1,-1])V.ellipse([8.05*t,s(10.98),X*.62*t],[.42*t,.04*t,0],[0,0,.26*t],16)},!1,"feature");let z=new xl(u.brain,.08*t,(V,X,J)=>({F:X,Bk:J,Fs:X,W:Xn(Zb,o(V))*t,xw:J+(X-J)*.48,E:0,wf:1,pf:2.3}));w(C,me.blueMid,.85,.32,V=>{for(let X=z.y0+.6*t;X<z.y1-.15*t;X+=1.5*t){let J=z.at(X);if(J){for(let j=0;j<=48;j++){let Q=j/48*Math.PI*2,ee=Math.cos(Q),fe=Math.sin(Q),ye=ee>=0?J.pf:$n,Ce=ee>=0?J.xw+(J.Fs-J.xw)*Math.pow(ee,2/ye):J.xw-(J.xw-J.Bk)*Math.pow(-ee,2/ye);V.p(Ce,X,Math.sign(fe)*J.W*Math.pow(Math.abs(fe),2/ye))}V.end()}}for(let X of[.3,.7].map(J=>J*Math.PI))for(let J of[1,-1]){for(let j=z.y0;j<=z.y1;j+=.3*t){let Q=z.at(j);if(!Q)continue;let ee=Math.cos(X),fe=Math.sin(X),ye=ee>=0?Q.pf:$n,Ce=ee>=0?Q.xw+(Q.Fs-Q.xw)*Math.pow(ee,2/ye):Q.xw-(Q.xw-Q.Bk)*Math.pow(-ee,2/ye);V.p(Ce,j,J*Q.W*Math.pow(fe,2/ye))}V.end()}},!1,"brain"),w(C,me.blueDim,.9,.6,V=>{for(let X=0;X<9;X++){let J=-4.4+X*1.75;if(J>10.5)break;let j=dl(J)-2.25,Q=a(j,J+.08),ee=a(j,J+1.32),fe=a(j+.8,0).x,ye=.8*t,Ce=1.05*t;for(let Me of[Q.y,ee.y])V.ellipse([fe,Me,0],[ye,0,0],[0,0,Ce],24);for(let Me of[.25,.75,1.25,1.75].map(Re=>Re*Math.PI))V.p(fe+ye*Math.cos(Me),Q.y,Ce*Math.sin(Me)).p(fe+ye*Math.cos(Me),ee.y,Ce*Math.sin(Me)).end();let Le=(Q.y+ee.y)/2,Ue=fe-2.15*t;V.ellipse([Ue,Le,0],[.72*t,0,0],[0,0,.88*t],20);for(let Me of[1,-1])V.p(fe-.7*t,Le,Me*.55*t).p(Ue+.45*t,Le,Me*.72*t).end(),V.p(fe-.5*t,Le,Me*.95*t).p(fe-.9*t,Le-.1*t,Me*2.3*t).end();V.p(Ue-.72*t,Le,0).p(Ue-1.8*t,Le-.55*t,0).end()}},!1,"spine"),w(C,me.blueDim,.85,.5,V=>{let X=a(-4.9,0).x;for(let J=-4.4;J<=11;J+=1.75)V.ellipse([X,a(0,J).y,0],[.42*t,0,0],[0,0,.6*t],16);for(let J of[1,-1])V.p(X,a(0,-4.6).y,J*.6*t).p(X,a(0,11.4).y,J*.6*t).end()},!1,"spine"),w(C,me.blueDim,.9,.7,V=>{for(let X of[1,-1]){for(let J of u.nasal)V.p(J.x,J.y,X*1.2*t);V.end(!0);for(let J of u.turbinates){for(let j of J)V.p(j.x,j.y,X*.95*t);V.end()}}});let D=(V,X,J)=>{let j=[];for(let Q=0;Q<=60;Q++){let ee=J*Q/60;j.push({x:V-X*Math.pow(ee/J,1.85),y:ee})}return{pts:j,cum:mh(j)}},A=(V,X,J,j,Q,ee,fe)=>{let ye=D(X,J,j),Ce=ye.cum[ye.cum.length-1],Le=Q.reduce((Me,Re)=>Me+Re[0],0),Ue=.97*Ce/(Le*t);for(let Me of[1,-1]){let Re=0;for(let[ke,Ke,at]of Q){let He=ke*t*Ue,At=Ke*t,si=at*t,on=(Re+He/2)/Ce;Re+=He;let vi=yl(ye.pts,ye.cum,on),jt=yl(ye.pts,ye.cum,Math.min(1,on+.01)),Si=yl(ye.pts,ye.cum,Math.max(0,on-.01)),Ai=jt.x-Si.x,Sr=jt.y-Si.y,$o=Math.hypot(Ai,Sr)||1;Ai/=$o,Sr/=$o;let ac=Sr,Rs=-Ai,Yo=ee(vi.y/j),$i=(Be,Mt,Ar=0)=>[vi.x+Ai*Be-ac*Ar,Yo+fe*Mt,Me*(vi.y+Sr*Be-Rs*Ar)];for(let[Be,Mt]of[[-.5,0],[-.5,.55],[-.38,1],[0,1.08],[.38,1],[.5,.55],[.5,0]])V.p(...$i(Be*He,Mt*At));V.end(!0);for(let[Be,Mt]of[[-.45,.1],[.45,.1],[.45,.9],[-.45,.9]])V.p(...$i(Be*He,0,Mt*si));V.end(!0)}}},P=a(7.3,0).x,x=4.2*t,B=2.65*t;w(C,me.blue,1,.8,V=>A(V,P,x,B,Qb,X=>(7.95+.3*X*X)*t,1),!1,"bone"),w(C,me.blueMid,1,.6,V=>{for(let X of[0,2,4,5,6,7]){let J=u.palOral[X],j=Math.max(0,(P-J.x)/x),Q=(j>=1?B:B*Math.pow(j,1/1.85))-.45*t,ee=(8.95+.3*Math.min(1,Q/B)**2)*t;if(!(Q<.6*t||J.y<ee+.15*t)){for(let fe=0;fe<=20;fe++){let ye=Q*(fe/10-1);V.p(J.x,ee+(J.y-ee)*Math.pow(1-Math.pow(Math.abs(ye)/Q,2.4),.7),ye)}V.end()}}});let R=(V,X,J)=>{let j=a(V,X);return[j.x,j.y,J*t]},F=(V,X,J)=>{let j=X.map(([Q,ee,fe])=>R(Q,ee,J*fe));for(let Q=0;Q<j.length-1;Q++){let ee=j[Math.max(0,Q-1)],fe=j[Q],ye=j[Q+1],Ce=j[Math.min(j.length-1,Q+2)];for(let Le=0;Le<4;Le++){let Ue=Le/4,Me=Ue*Ue,Re=Me*Ue,ke=(Ke,at,He,At)=>.5*(2*at+(-Ke+He)*Ue+(2*Ke-5*at+4*He-At)*Me+(-Ke+3*at-3*He+At)*Re);V.p(ke(ee[0],fe[0],ye[0],Ce[0]),ke(ee[1],fe[1],ye[1],Ce[1]),ke(ee[2],fe[2],ye[2],Ce[2]))}}V.p(...j[j.length-1]),V.end()};w(_,me.red,1.25,.9,V=>{for(let X of[1,-1]){F(V,[[6.4,4.6,0],[5.6,4.45,1.5],[4.5,4.4,2.6],[3.2,4.5,3.5],[1.8,4.85,4.15],[.4,5.6,4.6],[-.55,6.6,4.85],[-.9,7.6,4.9],[-1.45,8.9,4.95],[-1.9,9.7,5],[-2.15,10.2,5]],X),F(V,[[-1.8,10.25,4.95],[-.9,9.4,4.85],[.15,10.1,4.6],[.6,8.9,4.35],[1.1,7.7,4],[1.9,7.2,3.55]],X);let J=R(-2.5,10.5,X*4.95);V.ellipse(J,[.45*t,0,0],[0,.12*t,.85*t],16)}}),w(_,me.red,1,.55,V=>{for(let X of[1,-1]){F(V,[[1.9,7.2,3.55],[3,7.15,3.15],[4.3,7.1,2.6],[5.4,7.05,1.85],[6.2,7.05,1.05],[6.72,7.15,0]],X);for(let[J,j,Q,ee,fe]of[[3,3.15,3.2,4.5,3.5],[5.4,1.85,5.6,4.45,1.5],[1.9,3.55,1.8,4.85,4.15]])F(V,[[J,7.15,j],[(J+Q)/2,5.9,(j+fe)/2+.15],[Q,ee,fe]],X)}});let I=new pi;F(I,[[7.25,6.75,0],[7.4,5.4,0],[6.4,4.6,0],[5.6,5,0],[5.9,6.2,0],[6.45,6.55,0]],1);let T=I.lines[0],O=a(6.98,0).x,k=4*t,Y=2.5*t;w(_,me.blue,1,.8,V=>A(V,O,k,Y,e_,X=>(7.75+.45*Math.pow(X,1.5))*t,-1));let te=r(6.15,15.35),ue=new H(.3*t,(h.y0+h.y1)/2,0);return{model:n,head:h,condyle:f,lipHalf:m,lipTop:p,lipBottom:g,center:ue,shell:S,fixed:C,jaw:_,chin:T,eyes:[[te.x,te.y,3.15*t],[te.x,te.y,-3.15*t]],eyeR:1.05*t}}function hh(n,e,t,i){let r=n-t.x,s=e-t.y,o=Math.cos(i),a=Math.sin(i);return[t.x+r*o-s*a,t.y+r*a+s*o]}function dh(n,e,t){let i=0,r=1/0;for(let s=0;s<e.length;s++){let o=Math.abs(e[s]-t);o<r&&(r=o,i=s)}return n[i]??0}var tn,Vp,qb,Xb,$b,Yb,Gp,jb,Zb,Kb,Jb,Qb,e_,t_,$n,qp,xl,pi,r_,s_,mh,c_,yh,Xp,gh,Hp,Wp,Zr,Yp=_e(()=>{lr();Gu();$r();Yu();ol();nh();oh();zp();lh();tn=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Vp=n=>Math.max(0,Math.min(1,n));qb=[[-4.6,5.3],[0,5.4],[2.5,5.5],[4.5,5.25],[6.5,5.5],[8.5,6.1],[10.5,6.6],[12.5,7],[15,7.3],[17.5,7.65],[19.5,7.4],[21,6.5],[22.2,4.6],[23,1]],Xb=[[3.4,5.9],[4.6,6.2],[5.7,6.15],[6.5,6.2],[8,6.35],[9.5,6.35],[10.6,6.55],[11.6,6.75],[12.6,6.9],[13.9,7.15],[15,7.45],[16.1,7.95]],$b=[[3.4,2],[4.6,2.2],[5.7,2.4],[6.5,2.6],[10.6,1.7],[11,1.75],[11.65,1.2],[12.6,.95],[13.9,.75],[15,.9],[16.1,1.6]],Yb=[[-4.6,.5],[3,.5],[6,.42],[12,.42],[16,.45],[23,.45]],Gp=[[-3,8.5],[-1.6,8],[-.6,6.4],[1.2,4.6],[3.5,3.6],[5.3,3],[7.3,3.3],[8.6,4.4]],jb=[[6,-.6],[7.4,-.8],[9.6,-1.9],[10.6,-2.5],[12,-2.6]],Zb=[[12.3,4],[13,5.6],[14.5,6.4],[16.5,6.9],[18.5,6.6],[20,5.4],[21,3.6],[21.45,.5]],Kb=[[0,1.5],[.15,1.9],[.35,2.35],[.6,2.45],[.8,2.2],[.92,1.5],[1,.55]],Jb=[[0,1.3],[.35,1.1],[.7,.9],[.9,.55],[1,.25]],Qb=[[.85,1.05,.7],[.68,.95,.65],[.78,1.1,.8],[.7,.85,.9],[.68,.8,.9],[1,.75,1.1],[.92,.7,1.05]],e_=[[.54,.9,.6],[.6,.92,.62],[.7,1,.75],[.7,.85,.8],[.72,.8,.85],[1.1,.72,1.05],[1.05,.7,1]],t_=3,$n=2.2,qp=n=>Math.abs(n)<1?(1-n*n)**2:0;xl=class{constructor(e,t,i){this.dy=t;let r=1/0,s=-1/0;for(let o of e)r=Math.min(r,o.y),s=Math.max(s,o.y);this.y0=r,this.y1=s;for(let o=r;o<=s;o+=t){let a=-1/0,l=1/0;for(let c=0;c<e.length-1;c++){let u=e[c],d=e[c+1];if(u.y>o==d.y>o)continue;let h=u.x+(d.x-u.x)*(o-u.y)/(d.y-u.y);a=Math.max(a,h),l=Math.min(l,h)}this.rows.push(a>l?i(o,a,l):null)}}dy;rows=[];y0;y1;at(e){let t=(e-this.y0)/this.dy,i=Math.floor(t);if(i<0||i>=this.rows.length-1)return null;let r=this.rows[i],s=this.rows[i+1];if(!r||!s)return r??s;let o=t-i,a=(l,c)=>l+(c-l)*o;return{F:a(r.F,s.F),Bk:a(r.Bk,s.Bk),Fs:a(r.Fs,s.Fs),W:a(r.W,s.W),xw:a(r.xw,s.xw),E:a(r.E,s.E),wf:a(r.wf,s.wf),pf:a(r.pf,s.pf)}}},pi=class{lines=[];cur=[];p(e,t,i){return this.cur.push(e,t,i),this}end(e=!1){e&&this.cur.length>=3&&this.cur.push(this.cur[0],this.cur[1],this.cur[2]),this.cur.length>=6&&this.lines.push(new Float32Array(this.cur)),this.cur=[]}ellipse(e,t,i,r=24,s=0,o=Math.PI*2){for(let a=0;a<=r;a++){let l=s+(o-s)*a/r,c=Math.cos(l),u=Math.sin(l);this.p(e[0]+t[0]*c+i[0]*u,e[1]+t[1]*c+i[1]*u,e[2]+t[2]*c+i[2]*u)}this.end()}};r_=1.7,s_=.55;mh=n=>{let e=[0];for(let t=1;t<n.length;t++)e.push(e[t-1]+Math.hypot(n[t].x-n[t-1].x,n[t].y-n[t-1].y));return e};c_=[.09,.06,.03],yh={...ao,jaw:0,lipAp:0,labiodental:0},Xp={inner:1,bone:1,outline:1,shell:1,features:1,lipSkin:!0,mounted:!1,fade:null},gh=class{scene=new Zs;camera=new ki(24,1,5,2e3);beams=new uo;rest=null;w=1;h=1;compact=!1;centred=!1;drawing={...Xp};facing=1;gazeAtCamera=!1;clock=0;gaze=new ho;face=new jr;eye=new H;turn=new hn;euler=new Hn;strobe=0;tmp=new co;particles=[];echoes=[];lastEcho=-1;sparkSeed=7;k=1;ring={n:0,s:new Float64Array(80),cx:new Float64Array(80),cy:new Float64Array(80),ux:new Float64Array(80),uy:new Float64Array(80),a:new Float64Array(80),b:new Float64Array(80)};v3=new H;right=new H;toHead=new st;caliper=null;constructor(){this.scene.add(this.beams.group),this.scene.fog=new js(0,50,100);for(let e=0;e<200;e++)this.particles.push({s:Math.random()*17,u:Math.random()*2-1,v:Math.random()*2-1,life:Math.random(),px:NaN,py:NaN,pz:NaN})}get headGroup(){return this.beams.group}headShape(e){let t=this.restFor(e).head;return{y0:t.y0,y1:t.y1,at:i=>t.at(i)}}skinAt(e,t,i){let r=this.restFor(e),s=r.head.at(t);if(!s)return null;let o=e.tract.scale,a=e.bodyParams.pharynx,l=E=>{let M=Math.min(Math.PI,Math.abs(i)),C=i<0?-1:1;if(M<=Math.PI/2){let _=E.W*Math.pow(Math.sin(M),2/E.pf);return{x:mo(E,_),z:C*_}}return{x:E.xw-(E.xw-E.Bk)*Math.pow(Math.abs(Math.cos(M)),2/$n),z:C*E.W*Math.pow(Math.sin(M),2/$n)}},c=l(s),u=t/o>=7?t/o:7-(7-t/o)/a,d=c.x/o,h=tn(-3.6,-2.2,d);if(h<=0||u>11)return{...c,face:0};let f=Math.min(d,7.5-8.1*Math.pow(Math.min(1,Math.abs(c.z)/o/5),1.6)),p=Xn(Gp,Math.min(8.6,f)),g=1.6-1.25*tn(1,6,f),m=tn(p-.25,p-.25+g,u);if(m>=1)return{...c,face:h};let y=2.3,S=(u>y?y>=7?y:7-(7-y)*a:u)*o,b=l(r.head.at(u>y?S:t)??s),v=1-h*(1-m);return{x:b.x+(c.x-b.x)*v,z:b.z+(c.z-b.z)*v,face:h*m}}skinTurn(e,t,i,r){let s=this.restFor(e).head.at(t);if(!s)return Math.atan2(r,i);let o=Math.min(1,Math.abs(r)/s.W);return(r<0?-1:1)*(i>=s.xw?Math.asin(Math.pow(o,s.pf/2)):Math.PI-Math.asin(Math.pow(o,$n/2)))}skinWeights(e,t,i){let r=e.tract.scale,s=e.bodyParams.pharynx;return{jaw:fh(r,s,t,i),cheek:ph(r,s,t,i)}}skinNow(e,t,i,r,s,o){let a=this.restFor(e),l=e.tract.scale,c=fo(e,t.jaw),u=a.condyle;for(let d=0;d<r.length;d++){let h=i[3*d+2],[f,p]=uh(l,s[d],h,this.face.puff),[g,m]=r[d]?hh(i[3*d]+f,i[3*d+1],u,c*r[d]):[i[3*d]+f,i[3*d+1]];o[3*d]=g,o[3*d+1]=m,o[3*d+2]=h+p}}lipBox(e){let t=this.restFor(e);return{bottom:t.lipBottom,top:t.lipTop,half:t.lipHalf}}lipEdges(e,t=yh,i=24){let r=this.restFor(e),{pt:s,Wm:o,open:a}=this.lipPatch(r,e,e.frame(t),t,fo(e,t.jaw)),l=new Float32Array(3*(i+1)),c=new Float32Array(3*(i+1));for(let u=0;u<=i;u++){let d=-o+2*o*u/i;l.set(s(!0,0,d),3*u),c.set(a&&u>0&&u<i?s(!1,0,d):l.subarray(3*u,3*u+3),3*u)}return{upper:l,lower:c}}pivot(e){return this.pivotOf(this.restFor(e),e.tract.scale,new H)}pivotOf(e,t,i){return i.set(-2.4*t,e.head.y0+.42*(e.condyle.y-e.head.y0),0)}dispose(){this.beams.dispose()}resetMotion(){this.face=new jr,this.echoes=[],this.lastEcho=-1,this.strobe=0;for(let e of this.particles)e.px=NaN}resize(e,t){this.w=e,this.h=t,this.compact=e<560,this.camera.aspect=e/t,this.compact||this.centred?this.camera.clearViewOffset():this.camera.setViewOffset(e,t,.1*e,0,e,t),this.camera.updateProjectionMatrix(),this.beams.setResolution(e,t);for(let i of this.particles)i.px=NaN}poses(e){let t=this.restFor(e),i=Math.tan(this.camera.fov*Math.PI/360),r=1.1*Math.max(15.2/i,11/(i*Math.max(.3,this.camera.aspect))),s=t.center.clone(),o=this.facing>0?.62:Math.PI-.62,a=.2;return{target:s,home:s.clone().add(new H(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(r)),side:s.clone().add(new H(0,0,this.facing*r))}}restFor(e){return(!this.rest||this.rest.model!==e)&&(this.rest=l_(e)),this.rest}project(e,t,i,r=this.camera){let s=this.v3.set(e,t,i).applyMatrix4(this.beams.group.matrixWorld).project(r);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}pxPerCmAt(e,t,i,r=this.camera){let s=this.right.setFromMatrixColumn(r.matrixWorld,0).transformDirection(this.toHead.copy(this.beams.group.matrixWorld).invert()),[o,a]=this.project(e,t,i,r),[l,c]=this.project(e+s.x,t+s.y,i+s.z,r);return Math.hypot(l-o,c-a)}crown(e){let t=this.restFor(e),i=e.tract.scale,r=t.head.at(t.head.y1-1.2*i),s=r?(r.F+r.Bk)/2:t.center.x,[o,a]=this.project(s,t.head.y1,0);return{x:o,y:a,cmPx:this.pxPerCmAt(s,t.head.y1,0)}}faceView(e,t,i,r=this.camera){let s=ch(e,t,i).find(o=>o.id==="lips").pos;return{handles:ch,X:o=>this.project(o.x,o.y,0,r)[0],Y:o=>this.project(o.x,o.y,0,r)[1],pxPerCm:this.pxPerCmAt(s.x,s.y,0,r)}}update(e,t,i,r,s,o){this.clock+=o;let a=this.restFor(e),l=e.tract.scale,c=this.face;this.headPose(a,l);let u=fo(e,i.jaw),d=a.condyle,h=this.beams,f=this.camera.position.distanceTo(a.center),p=this.scene.fog;p.near=f-3*l,p.far=f+30*l,h.begin();let g=(R,F=0)=>{let I=new Float32Array(R.length*3);return R.forEach((T,O)=>{I[3*O]=T.x,I[3*O+1]=T.y,I[3*O+2]=F}),I},m=this.v3.copy(this.eye).sub(a.center).normalize(),y=tn(.25,.8,Math.abs(m.z)),S=.22+.78*y,b=.45+.55*y,v=(R,F,I,T={},O=S)=>h.line(g(R),R.length,F,I,{...T,alpha:(T.alpha??1)*O}),E=(R,F,I)=>I===0?[R,F]:hh(R,F,d,I);this.k=l;let M=this.drawing,C=M.parts?.pop,_=C??Math.min(1.35,1+.45*Math.max(0,M.features-1));h.fade=M.fade;for(let R of a.fixed){let F=R.kind==="feature";h.gain=F?M.features:R.kind==="bone"?M.bone:R.kind==="outer"?M.parts?.ears??1:R.kind==="brain"?M.parts?.brain??M.inner:R.kind==="spine"?M.parts?.spine??M.inner:M.inner;let I=F&&M.features>1?me.blue:R.color;for(let T of R.lines)h.line(T,T.length/3,I,F?R.width*_:R.width,{alpha:R.alpha,hot:R.hot})}h.gain=M.bone;for(let R of a.jaw)for(let F of R.lines){let I=this.tmp.reset();for(let T=0;T<F.length;T+=3){let[O,k]=E(F[T],F[T+1],u);I.p(O,k,F[T+2])}h.poly(I,R.color,R.width,{alpha:R.alpha,hot:R.hot})}h.gain=M.shell;for(let R of M.shell>0?a.shell:[]){let F=this.tmp.reset();for(let I=0;I<R.w.length;I++){let T=R.a[3*I+2],[O,k]=uh(l,R.c[I],T,c.puff),[Y,te]=E(R.a[3*I]+O,R.a[3*I+1],u*R.w[I]);F.p(Y,te,T+k)}h.poly(F,me.blueDim,.85,{alpha:.42})}let w=pl(e,t,i);if(h.gain=M.parts?.skull??M.inner,v(w.inset,me.blueDim,.9,{alpha:.5}),v(w.skull,me.blueDim,.9,{close:!0,alpha:.6}),h.gain=M.parts?.brain??M.inner,v(w.brain,me.blueMid,1,{close:!0,alpha:.75}),v(w.sulcus,me.blueDim,.9),h.gain=M.inner,v(w.nasal,me.blueMid,1,{close:!0}),v(w.palOral,me.blueMid,1.1),v(w.palNasal,me.blueMid,1.1),h.gain=M.outline,v(w.skinLower,me.blue,1.5),v(w.skinUpper,me.blue,1.5),h.gain=M.inner,v(w.outerWall,me.blue,1.4,{hot:!0}),v(t.inner,me.blue,1.3,{alpha:.9}),v(w.glottisWall,me.blue,1.2,{alpha:.8}),h.gain=M.features,this.eyes(a,o,_),C){let R=O=>fl(e)(0,O).y,F=R(10.9),I=R(15),T=[];for(let O of w.skinUpper)if(O.y>=F&&O.y<=I)T.push(O);else if(T.length)break;T.length>1&&h.line(g(T),T.length,me.blue,1.4*_)}h.gain=M.inner,this.airway(e,t,r,s,l),this.velum(t,l),this.epiglottis(t,l,b),this.larynx(e,t,i,r,l,o,a.head.y0,S);let L=g(t.tongue),z=(R,F)=>g(sl(R.map(I=>[I.x,I.y]),F).map(([I,T])=>({x:I,y:T}))),D=z(t.upperLip,2),A=z(t.lowerLip,2);h.gain=M.features;let P=this.lips(a,e,t,i,u,_),x=a.chin,B=new Float32Array(x.length);for(let R=0;R<x.length;R+=3){let[F,I]=E(x[R],x[R+1],u);B[R]=F,B[R+1]=I}if(r&&this.clock-this.lastEcho>=.028){this.lastEcho=this.clock;let R=[{a:L,color:me.green},{a:B,color:me.red},{a:D,color:me.pink},{a:A,color:me.pink}];for(P&&R.push({a:P,color:me.pink}),this.echoes.push({t:this.clock,lines:R});this.echoes.length&&this.clock-this.echoes[0].t>.12;)this.echoes.shift()}h.gain=M.inner,r&&c_.forEach((R,F)=>{let I=this.nearestEcho(this.clock-R);if(I)for(let T of I.lines)h.line(T.a,T.a.length/3,T.color,1,{alpha:(.1+.07*F)*b})}),this.tongue(t,i,l),h.line(L,t.tongue.length,me.green,1.6,{hot:!0,alpha:b}),h.gain=M.bone,h.line(B,B.length/3,me.red,1.5,{hot:!0,alpha:b}),h.gain=1,h.line(D,D.length/3,me.pink,1.5,{hot:!0,alpha:b}),h.line(A,A.length/3,me.pink,1.5,{hot:!0,alpha:b}),h.gain=M.inner,v(sl(t.velum.map(R=>[R.x,R.y]),3).map(([R,F])=>({x:R,y:F})),me.white,1.25,{alpha:.92},b),s.particles&&r&&this.drawParticles(e,t,r,o),r&&this.drawTurbulence(e,t,r),this.caliper=null,h.gain=1,s.calipers&&this.drawCaliper(t),h.end()}nearestEcho(e){let t=null,i=.016;for(let r of this.echoes){let s=Math.abs(r.t-e);s<i&&(i=s,t=r)}return t}headPose(e,t){let i=this.beams.group,r=this.pivotOf(e,t,this.v3);this.drawing.mounted?this.turn.identity():this.turn.setFromEuler(this.euler.set(this.face.tilt,0,this.face.nod)),i.quaternion.copy(this.turn),i.position.copy(r).sub(r.applyQuaternion(this.turn)),i.updateMatrixWorld(!0),this.eye.copy(this.camera.position),i.worldToLocal(this.eye)}eyes(e,t,i=1){let r=this.gaze,s=this.face,o=this.eye,a;if(this.gazeAtCamera){let[p,g]=e.eyes,m=o.x-(p[0]+g[0])/2,y=o.y-(p[1]+g[1])/2,S=o.z-(p[2]+g[2])/2,b=(v,E)=>Math.max(-E,Math.min(E,v));a={pitch:b(Math.atan2(y,Math.hypot(m,S)),.55),yaw:b(Math.atan2(S,m),.9)}}r.update(this.clock,t,a);let l=e.eyeR,c=r.pitch+(a?0:1.3*s.lookUp),u=[Math.cos(c)*Math.cos(r.yaw),Math.sin(c),Math.cos(c)*Math.sin(r.yaw)],d=p=>{let g=Math.abs(p[1])>.9?[1,0,0]:[0,1,0],m=Wp(Hp(g,p));return[m,Hp(p,m)]},h=1-tn(.4,.9,s.lid),f=Math.max(0,s.brow);for(let p of e.eyes){let g=Wp([o.x-p[0],o.y-p[1],o.z-p[2]]),[m,y]=d(g),S=new pi;S.ellipse(p,Zr(m,l),Zr(y,l),36);let[b,v]=d(u),E=[p[0]+u[0]*l*.86,p[1]+u[1]*l*.86,p[2]+u[2]*l*.86];S.ellipse(E,Zr(b,l*.5),Zr(v,l*.5),24);let M=[p[0]+u[0]*l*.97,p[1]+u[1]*l*.97,p[2]+u[2]*l*.97];S.ellipse(M,Zr(b,l*.2),Zr(v,l*.2),14);let C=Math.sign(p[2]),_=(P,x,B)=>P*(1-x*x)+.06*x*C*B,w=P=>{for(let x=0;x<=16;x++){let B=-1+x/8,R=C*B*.95,F=_(-.36,B,-1),I=P?_(.5+.2*f,B,1)*(1-s.lid)+(F+.03)*s.lid:F;S.p(p[0]+1.04*l*Math.cos(I)*Math.cos(R),p[1]+1.04*l*Math.sin(I),p[2]+1.04*l*Math.cos(I)*Math.sin(R))}S.end()};w(!0),w(!1);let L=.3*s.brow,z=.28*Math.max(0,-s.brow),D=.22*s.lid*f;for(let P=0;P<=12;P++){let x=-1+P/6,B=C*(.15+x*.62),R=(1-x)/2,F=.82+.12*(1-x*x)-.06*x+L+(D-z)*R;S.p(p[0]+1.32*l*Math.cos(F)*Math.cos(B),p[1]+1.32*l*Math.sin(F),p[2]+1.32*l*Math.cos(F)*Math.sin(B))}S.end();let A=[[me.blueMid,1,.35],[me.blue,1,.9*h],[me.blue,1,.7*h],[me.blue,1.25,.95],[me.blue,1.05,.75],[me.blueMid,1.3,.8]];S.lines.forEach((P,x)=>this.beams.line(P,P.length/3,A[x][0],A[x][1]*i,{alpha:A[x][2]}))}}lips(e,t,i,r,s,o=1){let a=t.tract.scale,l=this.beams,c=this.tmp,{pt:u,Wm:d,Wl:h,open:f}=this.lipPatch(e,t,i,r,s),p=(y,S,b,v,E)=>{c.reset();for(let M=0;M<=E;M++){let C=b+(v-b)*M/E;c.p(...u(y,S(C),C))}return c},g=[.66,.88];for(let y of[!0,!1]){for(let v of this.drawing.lipSkin?g:[])l.poly(p(y,()=>v,-h,h,24),me.blueDim,.85,{alpha:.42});for(let v of this.drawing.lipSkin?[-.8,-.5,.5,.8].map(E=>E*h):[]){c.reset();for(let E=0;E<=8;E++)c.p(...u(y,.45+.55*E/8,v));l.poly(c,me.blueDim,.85,{alpha:.42})}let S=Math.min(h,d+.3*a),b=v=>{let E=Math.sqrt(Math.max(0,1-(v/S)**2)),M=y?-.07*Math.exp(-((v/(.32*a))**2))+.05*Math.exp(-(((Math.abs(v)-.55*a)/(.3*a))**2)):0;return Math.max(0,(y?.42:.45)*E+M*E)};l.poly(p(y,b,-S,S,28),me.pink,1.3*o,{alpha:.95}),l.poly(p(y,v=>.45*b(v),-S,S,28),me.pink,1*o,{alpha:.45})}for(let y of[1,-1])l.poly(p(!0,()=>0,y*d,y*h,6),me.pink,1*o,{alpha:.6});let m=24;c.reset();for(let y=0;y<=m;y++)c.p(...u(!0,0,-d+2*d*y/m));if(f)for(let y=m-1;y>0;y--)c.p(...u(!1,0,-d+2*d*y/m));return l.poly(c,me.pink,this.drawing.parts?.pop?2.1*o:2.1,{hot:!0,close:f}),f?c.a.slice(0,c.n*3):null}lipPatch(e,t,i,r,s){let o=t.tract.scale,a=e.condyle,l=e.head,c=t.bodyParams.pharynx,u=e.lipHalf,d=Math.max(.3*o,(1.1+(t.bodyParams.lipWidth-1.1)*Vp(r.lipWidth))*o/2),h=i.upperLip.slice(6),f=i.lowerLip.slice(6).map(z=>rl(z,a,-s)),p=mh(h),g=mh(f),m=h[0],y=f[0],S=(m.y+y.y)/2,b=(z,D)=>{let A=l.at(z);return A?mo(A,D,!0):0},v=m.x-b(m.y,0),E=y.x-b(y.y,0),M=(v+E)/2,C=h[h.length-1].y,_=f[f.length-1].y,w=(z,D,A)=>{let P=Math.sqrt(Math.max(0,1-(A/d)**2)),x=yl(z?h:f,z?p:g,D),B=z?m:y,R=z?C:_,F=S+(B.y-S)*P,I=R-B.y,T=F+(x.y-B.y)*(R-F)/(Math.abs(I)<1e-4?1e-4:I),O=Math.pow(Math.max(0,1-(A/u)**2),1.5),k=x.x-b(x.y,0)+(M-(z?v:E))*(1-P)*(1-D),Y=b(T,A)+k*O,te=z?.5*(1-P)*(1-D):.5*(1+P)+.5*(1-P)*D,ue=te+(fh(o,c,Y,T)-te)*tn(d,u,Math.abs(A)),[V,X]=uh(o,ph(o,c,Y,T),A,this.face.puff),[J,j]=ue?hh(Y+V,T,a,s*ue):[Y+V,T];return[J,j,A+X]},L=i.upperLip[6].y-i.lowerLip[6].y>.02*o;return{pt:w,Wm:d,Wl:u,open:L}}tongue(e,t,i){let r=e.tongue,s=0,o=1/0;r.forEach((f,p)=>{let g=(f.x-e.tip.x)**2+(f.y-e.tip.y)**2;g<o&&(o=g,s=p)});let a=22,l=a_(r.slice(0,s+1),a),c=Vp(t.lateral),u=l.map((f,p)=>{let g=l[Math.max(0,p-1)],m=l[Math.min(a-1,p+1)],y=m.x-g.x,S=m.y-g.y,b=Math.hypot(y,S)||1;y/=b,S/=b;let v=p/(a-1);return{p:f,nx:-S,ny:y,W:Xn(Kb,v)*i,h:(Xn(Jb,v)+.8*c*tn(.45,.8,v))*i}}),d=(f,p)=>{let g=f.h*(1-Math.cos(p));return[f.p.x-f.nx*g,f.p.y-f.ny*g,f.W*Math.sin(p)]},h=this.tmp;for(let f=1;f<a-1;f+=2){h.reset();for(let p=0;p<=12;p++)h.p(...d(u[f],-Math.PI/2+Math.PI*p/12));this.beams.poly(h,me.green,1,{alpha:.5})}for(let f of[-Math.PI/2,-Math.PI/4,Math.PI/4,Math.PI/2]){h.reset();for(let p of u)h.p(...d(p,f));this.beams.poly(h,me.green,Math.abs(f)>1?1.25:1,{alpha:Math.abs(f)>1?.8:.45})}}airway(e,t,i,r,s){let o=t.grid,a=this.ring;if(a.n=0,o.length<2)return;let l=i?e.nodeS(i.t.phLen,i.t.orLen):null,c=r.pressure&&i&&l&&l.length===i.t.pressureRms.length,u=-1,d=0;for(let g=0;g<o.length&&a.n<a.s.length;g++){let m=o[g],y=m.outer.x-m.inner.x,S=m.outer.y-m.inner.y,b=Math.hypot(y,S);b>1e-4&&(u=y/b,d=S/b);let v=m.d/2,E=a.n++;a.s[E]=m.s,a.cx[E]=m.outer.x-u*v,a.cy[E]=m.outer.y-d*v,a.ux[E]=u,a.uy[E]=d,a.a[E]=v,a.b[E]=m.d>.01?Math.min(3.5*s,2*m.area/(Math.PI*m.d)):0}let h=this.tmp,f=this.eye;for(let g=0;g<a.n;g+=2){h.reset();for(let E=0;E<=24;E++){let M=E/24*Math.PI*2,C=Math.cos(M)*a.a[g],_=Math.sin(M)*a.b[g];h.p(a.cx[g]+a.ux[g]*C,a.cy[g]+a.uy[g]*C,_)}let m=f.x-a.cx[g],y=f.y-a.cy[g],S=f.z,b=Math.abs(a.uy[g]*m-a.ux[g]*y)/(Math.hypot(m,y,S)||1),v=1-.65*b*b;if(c){let E=Math.pow($u(dh(i.t.pressureRms,l,a.s[g])),.85);this.beams.poly(h,Xu(E),.85,{alpha:(.25+.65*E)*v})}else this.beams.poly(h,me.blueDim,.85,{alpha:(r.grid?.8:.45)*v})}for(let g of[1,-1]){h.reset();for(let m=0;m<a.n;m++)h.p(a.cx[m],a.cy[m],g*a.b[m]);this.beams.poly(h,me.blue,1,{alpha:.55})}let p=t.glottis;for(let g of[.3,.65]){let m=p.x+(a.cx[0]-p.x)*g,y=p.y+(a.cy[0]-p.y)*g,S=(.55+.25*g)*s;h.reset();for(let b=0;b<=20;b++)h.p(m+S*Math.cos(b/20*Math.PI*2),y,S*Math.sin(b/20*Math.PI*2));this.beams.poly(h,me.blueDim,.9,{alpha:.6})}}airPoint(e,t,i,r){let s=this.ring;if(s.n<2)return null;if(t<=s.s[0]){let h=Math.max(0,t/Math.max(.01,s.s[0])),f=e.glottis;return[f.x+(s.cx[0]-f.x)*h+i*.3*this.k,f.y+(s.cy[0]-f.y)*h,r*.45*this.k]}let o=0,a=s.n-1;if(t>=s.s[a])return null;for(;a-o>1;){let h=o+a>>1;s.s[h]<=t?o=h:a=h}let l=(t-s.s[o])/Math.max(1e-6,s.s[a]-s.s[o]),c=h=>h[o]+(h[a]-h[o])*l,u=c(s.a)*i*.82,d=c(s.b)*r*.82;return[c(s.cx)+c(s.ux)*u,c(s.cy)+c(s.uy)*u,d]}drawParticles(e,t,i,r){let s=i.t,o=e.nodeS(s.phLen,s.orLen),a=new Float32Array(s.phAreas.length+s.orAreas.length);a.set(s.phAreas,0),a.set(s.orAreas,s.phAreas.length);let l=t.lipS;for(let c of this.particles){let u=dh(s.flow,o,c.s),d=Math.max(.05,dh(a,o,c.s)),h=u/d,f=Math.sign(h)*2.2*Math.log1p(Math.abs(h)/30);if(c.s+=f*r,c.life-=r*.25,(c.s>l||c.s<0||c.life<=0||Math.abs(h)<3)&&!(Math.abs(h)<3&&c.life>0)){c.s=Math.random()*.8,c.u=Math.random()*2-1,c.v=Math.random()*2-1,c.life=.6+Math.random()*.8,c.px=NaN;continue}let p=this.airPoint(t,c.s,c.u,c.v);if(p){if(Number.isFinite(c.px)){let g=Math.min(2,Math.floor(Math.min(1,Math.abs(f)/6)*Math.min(1,c.life)*3));this.beams.seg(c.px,c.py,c.pz,p[0],p[1],p[2],"#ffe2a8",1.05,.16+.2*g)}[c.px,c.py,c.pz]=p}}}drawTurbulence(e,t,i){let r=i.t;if(!(r.noiseLevel>1)||r.noiseNode<0)return;let s=e.branchS(r.noiseNode,r.phLen,r.orLen);if(s<0)return;let o=Math.min(1,Math.log10(r.noiseLevel)/3.2);if(o<=.05)return;let a=this.sparkSeed=this.sparkSeed*16807%2147483647,l=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<40;c++){let u=this.airPoint(t,s+.2+l()*1.2,l()*2-1,l()*2-1);if(!u)continue;let d=.02+l()*.05;this.beams.seg(u[0]-d,u[1],u[2],u[0]+d,u[1],u[2],"#f4fbff",1.6,.15+.7*o*l())}}drawCaliper(e){let t=this.ring,i=-1,r=1/0;for(let a=2;a<e.grid.length-1;a++)e.grid[a].area<r&&(r=e.grid[a].area,i=a);if(i<0||r>=1.2||i>=t.n)return;let s=this.tmp.reset();for(let a=0;a<=24;a++){let l=a/24*Math.PI*2,c=Math.cos(l)*t.a[i],u=Math.sin(l)*t.b[i];s.p(t.cx[i]+t.ux[i]*c,t.cy[i]+t.uy[i]*c,u)}this.beams.poly(s,me.white,1.3,{hot:!0});let o=e.grid[i];this.caliper={x:o.outer.x,y:o.outer.y,z:0,area:r}}velum(e,t){let i=e.velum,r=Math.floor(i.length/2)-1,s=[];for(let l=0;l<=r;l++){let c=i[l],u=i[i.length-1-l],d=c.x-u.x,h=c.y-u.y,f=Math.hypot(d,h)||1;d/=f,h/=f;let p=l/r;s.push({x:(c.x+u.x)/2,y:(c.y+u.y)/2,nx:d,ny:h,W:(1.95-1.5*Math.pow(p,1.5))*t,droop:.45*t*p})}let o=(l,c)=>{let u=.12*t*(1-c*c)-l.droop*c*c;return[l.x+l.nx*u,l.y+l.ny*u,l.W*c]},a=this.tmp;for(let l of[1,3,5,7,9].filter(c=>c<=r)){a.reset();for(let c=0;c<=12;c++)a.p(...o(s[l],-1+c/6));this.beams.poly(a,me.white,1,{alpha:.5})}for(let l of[-1,1]){a.reset();for(let c of s)a.p(...o(c,l));this.beams.poly(a,me.white,1,{alpha:.65})}}epiglottis(e,t,i){let[r,s]=e.epiglottis,o=s.x-r.x,a=s.y-r.y,l=Math.hypot(o,a)||1;o/=l,a/=l;let c={x:-a,y:o},u=f=>(.22+.9*Math.pow(Math.sin(f*Math.PI/2),1.3))*t,d=this.tmp.reset(),h=10;for(let f=0;f<=h;f++){let p=f/h,g=u(p),m=.28*t*(g/(1.12*t));d.p(r.x+o*l*p+c.x*m,r.y+a*l*p+c.y*m,g)}for(let f=1;f<12;f++){let p=u(1)*(1-2*f/12),g=.28*t*(Math.abs(p)/(1.12*t))**2;d.p(s.x+c.x*g+o*.08*t*(1-(p/u(1))**2),s.y+c.y*g+a*.08*t*(1-(p/u(1))**2),p)}for(let f=h;f>=0;f--){let p=f/h,g=u(p),m=.28*t*(g/(1.12*t));d.p(r.x+o*l*p+c.x*m,r.y+a*l*p+c.y*m,-g)}this.beams.poly(d,me.blue,1.1,{alpha:.75}),this.beams.line(new Float32Array([r.x,r.y,0,s.x,s.y,0]),2,me.blue,2.1,{alpha:.85*i})}larynx(e,t,i,r,s,o,a,l){let c=t.glottis,u=this.beams,d=new pi,h=(M,C,_)=>[c.x+M*s,c.y+C*s,_*s],f=(M,C=!1)=>{for(let[_,w,L]of M)d.p(...h(_,w,L));d.end(C)};for(let M of[1,-1])f([[1.45,1.75,0],[.75,2,M*1.2],[-.5,1.95,M*1.9],[-.6,-.6,M*1.85],[.25,-.85,M*1.5],[1.05,-.8,M*.55],[1.2,-.75,0],[1.6,.05,0],[1.9,1.15,0],[1.45,1.75,0]]),f([[-.5,1.95,M*1.9],[-.7,2.85,M*1.85]]),f([[-.6,-.6,M*1.85],[-.45,-1.25,M*1.7]]);for(let[M,C]of[[-1.75,.15],[-1.4,1.1]]){for(let _=0;_<=28;_++){let w=_/28*Math.PI*2;d.p(...h(.1+1*Math.cos(w),M+C*(1-Math.cos(w))/2,1.1*Math.sin(w)))}d.end()}for(let M of d.lines)u.line(M,M.length/3,me.blueMid,1,{alpha:.85});let p=new pi,g=c.y-2.1*s,m=c.x+.08*s;for(let M=g;M>a;M-=.5*s)p.ellipse([m,M,0],[.82*s,0,0],[0,0,.95*s],20,-.8*Math.PI,.8*Math.PI);for(let M of[1,-1])p.p(m,g,M*.95*s).p(m,a,M*.95*s).end();for(let M of p.lines)u.line(M,M.length/3,me.blueDim,.9,{alpha:.85});for(let M of[1,-1])u.line(new Float32Array([m+M*.82*s,c.y,0,m+M*.82*s,a,0]),2,me.blueMid,1,{alpha:l});let y=new pi,S={x:e.tract.P(1.6,0).x,y:e.tract.P(0,2.9).y+.6*i.larynx*s};for(let M of[-.16,.16]){for(let C=0;C<=20;C++){let _=-1+C/10;y.p(S.x+(.35-.65*_*_)*s,S.y+M*s,1.15*_*s)}y.end();for(let C of[1,-1])y.p(S.x-.3*s,S.y+M*s,C*1.15*s).p(S.x-2.8*s,S.y+(.7+M)*s,C*2.05*s).end()}for(let M of y.lines)u.line(M,M.length/3,me.blueMid,1,{alpha:.85});let b=r?.t.glottalArea,v=0;if(b&&b.length){this.strobe=(this.strobe+o/1.8)%1;let M=.02;for(let C=0;C<b.length;C++)M=Math.max(M,b[C]);v=Math.min(.45*s,b[Math.floor(this.strobe*b.length)%b.length]/(1.3*s)*2.2),Number.isFinite(v)||(v=0)}let E=new pi;for(let M of[1,-1])E.p(...h(.72,.1,0)).p(...h(-.55,.1,M*(.06+v/s))).end(),E.p(...h(.72,0,0)).p(...h(-.6,0,M*.62)).end(),E.p(...h(.65,.45,0)).p(...h(-.5,.45,M*.45)).end(),E.ellipse(h(-.72,.15,M*(.3+v/s)),[.18*s,0,0],[0,.12*s,.12*s],10);E.lines.forEach((M,C)=>u.line(M,M.length/3,C%4===0?me.white:me.blueMid,C%4===0?1.3:1,{alpha:C%4===2?.6:.9,hot:C%4===0}))}};Hp=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Wp=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Zr=(n,e)=>[n[0]*e,n[1]*e,n[2]*e]});function Zp(n){let e=jp(n.female),t=jp(n.child);return[["male",(1-t)*(1-e)],["female",(1-t)*e],["child",t]]}var jp,Kp=_e(()=>{jp=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):0});var Jp={};fc(Jp,{VoiceModel:()=>xh});var u_,xh,Qp=_e(()=>{Gu();Kp();u_=new Set(["\u027F","\u0285","u\u0320","\u028A\u0320","\xE6\u031E","u\u031D","\u0251\u0320"]),xh=class{body;bodyParams;tract;vowels;nPh;nOr;model;cacheKey="";cacheFrame=null;tfKey="";tf=null;constructor(e,t){this.body=e,this.model=Ap(e,t),this.bodyParams=this.model.body,this.tract=new il(this.bodyParams),this.nPh=this.model.nPh,this.nOr=this.model.nOr;let i=Zp(e).filter(([,r])=>r>0).map(([r,s])=>({w:s,table:vp[r]??{}}));this.vowels=Sp.filter(r=>!u_.has(r.ipa)&&i.every(s=>s.table[r.ipa])).map(r=>{let s=a=>{let l=0,c=0;for(let u of i){let d=a(u.table[r.ipa]);d!==void 0&&(l+=u.w*d,c+=u.w)}return c>0?l/c:void 0},o={};for(let a of lo){let l=s(c=>c.artic[a]);l!==void 0&&(o[a]=l)}return{ipa:r.ipa,example:r.example,F1:s(a=>a.formants[0]),F2:s(a=>a.formants[1]),artic:o}})}dispose(){Mp(this.model)}static articFromArray(e){let t={...ao};return lo.forEach((i,r)=>t[i]=e[r]),t}frame(e){let t=lo.map(i=>e[i].toFixed(3)).join(",");return(t!==this.cacheKey||!this.cacheFrame)&&(this.cacheFrame=Tp(this.model,e),this.cacheKey=t),this.cacheFrame}areas(e){return Ep(this.model,e)}transfer(e){let t=lo.map(i=>e[i].toFixed(2)).join(",");return t===this.tfKey&&this.tf?this.tf:(this.tf=Cp(this.model,e),this.tfKey=t,this.tf)}articForFormants(e,t){let i=this.vowels.map(l=>{let c=Math.log(e/l.F1)*2.2,u=Math.log(t/l.F2),d=Math.hypot(c,u);return{v:l,w:1/Math.pow(d+.02,3)}});i.sort((l,c)=>c.w-l.w);let r=i.slice(0,4),s=r.reduce((l,c)=>l+c.w,0),o=["tbX","tbY","jaw","lipAp","lipProt","lipWidth","root","larynx","ttCurl"],a={};for(let l of o){let c=0;for(let{v:u,w:d}of r)c+=(u.artic[l]??ao[l])*d;a[l]=c/s}return a}nodeS(e,t){let i=this.nPh,r=this.nOr,s=new Float64Array(i+r);for(let o=0;o<i;o++)s[o]=(o+.5)/i*e;for(let o=0;o<r;o++)s[i+o]=e+(o+.5)/r*t;return s}branchS(e,t,i){let r=this.model.pharynxBranches,s=this.model.oralBranches;return e>=r.base&&e<r.base+r.n-1?(e-r.base+1)/r.n*t:e>=s.base&&e<s.base+s.n-1?t+(e-s.base+1)/s.n*i:e===this.model.glottisPort?.2:-1}}});async function em(n,e,t,i,r,s,o){if(o.story&&o.artStyle!=="chimera")return _f(n,t,i,r,s,o);let a=n.getContext("2d",{alpha:!1,willReadFrequently:!0}),l=Array.from({length:16},()=>[]);for(let[W,G,se,ie,ae,he]of e.events){let le=e.programs[ae],oe=le<0?9:le>=24&&le<32?2:le>=32&&le<40?6:0,re=oe===6?[28,33,38,43]:[40,45,50,55,59,64];l[oe].push([W,oe===9&&se===35?36:se,G,ie,6-Math.max(0,re.findLastIndex(U=>se>=U)),he||[]])}l.forEach(W=>W.sort((G,se)=>G[0]-se[0]));let c=e.voices.sort((W,G)=>W.t-G.t).map(({t:W,body:G,frames:se})=>({t:W,body:G,frames:se,end:W+se.length/24,track:{indexAt:ie=>Math.floor(ie*24),message:ie=>se[ie]?{...xp(se[ie],new Uint8Array(100)),type:"telemetry",load:0,body:{female:+(G==="female"),child:+(G==="child")}}:null}})),u=(1093882441^i.length)>>>0;Math.random=()=>(u=Math.imul(1664525,u)+1013904223>>>0,u/4294967296),await mp("/chimera/voice.wasm");let{Anatomy3D:d,REST_ARTIC:h}=await Promise.resolve().then(()=>(Yp(),$p)),{VoiceModel:f}=await Promise.resolve().then(()=>(Qp(),Jp)),{Beams:p,Poly:g}=await Promise.resolve().then(()=>(nh(),Up)),m=1280,y=720,S=24,{sin:b,cos:v,PI:E,max:M,min:C,exp:_}=Math,w=W=>M(0,C(1,W)),L=W=>w(W)**2*(3-2*w(W)),z=["male","female"].map((W,G)=>new f({female:G,child:0},48e3)),D=[0,1,2,3].map(()=>{let W=new d;return W.centred=!0,W.resize(600,600),W}),A=H,P=a.createImageData(m,y),x=P.data,B=new OffscreenCanvas(160,90),R=B.getContext("2d",{willReadFrequently:!0});function F(W,G,se,ie,ae,he,le,oe,re,U=1){G.updateMatrixWorld(),se.updateMatrixWorld();let q=new st().set(he/2,0,0,ie,0,-he/2/(G.aspect||1),0,ae,0,0,1,0,0,0,0,1).multiply(G.projectionMatrix).multiply(G.matrixWorldInverse).multiply(se.matrixWorld).elements;for(let xe of W.batches){let be=xe.pos,pe=xe.col,Ae=190*le*C(1.7,U*xe.material.linewidth);for(let ne=0;ne<xe.n*6;ne+=6){let Se=q[3]*be[ne]+q[7]*be[ne+1]+q[11]*be[ne+2]+q[15],Te=q[3]*be[ne+3]+q[7]*be[ne+4]+q[11]*be[ne+5]+q[15];if(Se<=.01||Te<=.01)continue;let We=(q[0]*be[ne]+q[4]*be[ne+1]+q[8]*be[ne+2]+q[12])/Se,Fe=(q[1]*be[ne]+q[5]*be[ne+1]+q[9]*be[ne+2]+q[13])/Se,Qe=(q[0]*be[ne+3]+q[4]*be[ne+4]+q[8]*be[ne+5]+q[12])/Te-We,et=(q[1]*be[ne+3]+q[5]*be[ne+4]+q[9]*be[ne+5]+q[13])/Te-Fe,xt=Math.ceil(M(Ce(Qe),Ce(et)));if(!xt||xt>3e3)continue;Qe/=xt,et/=xt;let Ye=Ae*pe[ne]*oe[0],je=Ae*pe[ne+1]*oe[1],On=Ae*pe[ne+2]*oe[2];for(let Zo=0;Zo<xt;Zo++,We+=Qe,Fe+=et){if(We<0||We>=1279||Fe<0||Fe>=719)continue;let Zi=((Fe|0)*1280+(We|0))*4,bt=We-(We|0),Ki=Fe-(Fe|0);ce(Zi,(1-bt)*(1-Ki),Ye,je,On),ce(Zi+4,bt*(1-Ki),Ye,je,On),ce(Zi+5120,(1-bt)*Ki,Ye,je,On),ce(Zi+5124,bt*Ki,Ye,je,On)}}}function ce(xe,be,pe,Ae,ne){x[xe]+=pe*be,x[xe+1]+=Ae*be,x[xe+2]+=ne*be}}function I(W,G,se,ie=1,ae=1){W.line(G.flat(),G.length,se,ie,{alpha:ae})}let T=new p,O=new ki(35,m/y,.1,1200),k="#fbc374",Y="#befdec",te="#ed83fa",ue="#fcf6df",V="#5652cf";function X(W,G,se,ie,ae,he,le,oe=.8,re=1){let U=[[W,G,se],[W+ie,G,se],[W+ie,G,se+he],[W,G,se+he],[W,G,se]],$=U.map(([q,ce,xe])=>[q,ce+ae,xe]);I(T,U,le,re,oe*.54),I(T,$,le,re,oe);for(let q=0;q<4;q++)I(T,[U[q],$[q]],le,re,oe*.77)}function J(W,G,se,ie,ae,he=1,le=.8){let oe=[];for(let re=0;re<=42;re++)oe.push([W+ie*v(re*E/21),G,se+ie*b(re*E/21)]);I(T,oe,ae,he,le)}function j(W,G){let se={};for(let ie of G)for(let[ae,he,le]of l[ie]){let oe=W-ae;if(oe<-.05)break;oe<le+.42&&(se[he]=M(se[he]||0,L((oe+.05)*16)*(.74+.26*_(-7*oe))*_(-M(0,oe-le)*12)))}return se}function Q(W,G,se,ie=0,ae=null){T.begin();let he={},le={},oe=l[2],re=ae&&!ae.left;re&&(oe=l[6]);let U=re?[28,33,38,43]:[40,45,50,55,59,64];for(let[ne,Se,Te,We,Fe,Qe]of oe){if(ne>W+.02)break;if(!Fe||ne+Te<W-.12)continue;let et=6-Fe;if(Qe.length){let xt=Qe[0],Ye=Qe.at(-1),je=w((W-ne)/Te);for(let On of Qe)if(On[0]<=je)xt=On;else{Ye=On;break}le[et]=.24*(xt[1]+(Ye[1]-xt[1])*(je-xt[0])/M(.001,Ye[0]-xt[0]))}he[et]=[Se-U[et],w(1-M(0,W-ne-Te)*8)]}let $=[[-4,-2.5],[-2,-5],[1,-4],[2,-6],[-1,-8],[-5,-7.8],[-10,-6.6],[-16,-9.3],[-21,-9],[-24,-6],[-25,0],[-24,6],[-21,9],[-16,9.3],[-10,6.6],[-6,7.5],[-3,7],[0,5],[0,4],[-2,3],[-4,2.5]].map(([ne,Se])=>new A(ne,0,Se)),q=new Qs($,!0).getPoints(154);for(let ne=0;ne<7;ne++)I(T,q.map(Se=>[Se.x,-2.3+ne*.38,Se.z]),ne===6?k:te,ne===6?2:1.2,ne===6?1:.66);for(let ne=0;ne<q.length;ne+=3){let Se=q[ne];I(T,[[Se.x,0,Se.z],[Se.x,-2.3,Se.z]],te,1,.64)}for(let ne of[.93,.74])I(T,q.map(Se=>[(Se.x+12)*ne-12,.04,Se.z*ne]),te,1.2,.78);X(-5,0,-1.83,32,.45,3.66,Y);let ce=ne=>-16+43*2**(-ne/12);for(let ne=0;ne<=24;ne++){let Se=ce(ne);I(T,[[Se,.49,-1.8],[Se,.49,1.8]],ue,1.2,.85),[3,5,7,9,12,15,17,19,21,24].includes(ne)&&J((Se+ce(ne-1))/2,.5,0,.22,ue,1.55)}for(let ne of[-15,-11.5,-8]){X(ne-1,0,-2.1,2,.48,4.2,k);for(let Se=0;Se<U.length;Se++)J(ne,.52,Se*.56-1.4,.17,ue)}for(let[ne,Se]of[[-19,5],[-16,4.5],[-13,4]])for(let Te=0;Te<4;Te++)J(ne,.22*Te,Se,.71,k);X(-19,0,-2,2,.6,4,Y),X(-17,.4,-1.92,.6,.4,3.84,ue);for(let ne of[-1,1])I(T,[[27,0,ne*1.8],[30,0,ne*2.3],[35,0,ne*1.45],[36,0,0]],te,2);for(let ne=0;ne<U.length;ne++){let[Se,Te]=he[ne]||[0,0],We=ce(M(0,Se)),Fe=re?(ne-1.5)*.78:(ne-2.5)*.55,Qe=[];for(let Ye=0;Ye<=72;Ye++){let je=Ye/72;Qe.push([-16+(We+16)*je,.75+Te*.24*b(je*E)*b(71*W+ne),Fe+je*(le[ne]||0)+Te*.18*b(E*je)*b(94*W)])}I(T,Qe,Te>.06?k:Y,1.25+Te*1.8,.7+Te);let et=re?29+ne%2*3.5:29+ne%3*2.4,xt=ne<U.length/2?-1:1;if(I(T,[[We,.75,Fe+(le[ne]||0)],[27,.75,Fe],[et,.4,xt*1.16],[et,0,xt*2.85]],ue),J(et,.5,xt*1.2,.35,k),X(et-.4,0,xt*2.85,.8,.34,.5,Y),Te>.05)for(let Ye=1;Ye<5;Ye++)J(We,.82,Fe+(le[ne]||0),.21+Ye*.25*Te,k,1.7,Te*(1-Ye*.16))}if(ae){F(T,ji,Ar(ae.mat),640,360,1280,ae.focus*1.18,ae.left?[1.28,.94,.66]:[.49,1.47,1.46],ae.d,1.01);return}let xe=[65,29,33,63][se]*(1.2-.38*G),be=[.28,-.85,1.05,-.45][se]+.49*G,pe=[1.18,.4,.46,.86][se],Ae=new A([1,-12,13+8*b(W*.69),-4][se]+G*3,0,0);O.position.copy(Ae).add(new A(b(be)*v(pe),b(pe),v(be)*v(pe)).multiplyScalar(xe)),O.lookAt(Ae),O.rotateZ((ie||1)*(-.29+.09*b(W*.7))),F(T,O,T.group,640+ie*286,346-ie*86,ie?686:1280,1.18,ie<0?[.58,1.15,1.55]:[1,1,1],xe,1.2)}function ee(W,G,se,ie=!1){T.begin();let ae=j(W,[9]);for(let[oe,re,U,$,q,ce]of[[0,-2,0,4,5,36],[-5,1,2,2.9,1.8,38],[5,0,2,3.3,5,41],[-2.5,4,-2,2.4,3,47],[3,4,-2,2.6,3,45],[-9,4,1,3,.42,42],[8,6,-3,4,.56,51],[-7,8,-5,4,.68,49],[4,9,-6,3,.6,57]]){let xe=M(ae[ce]||0,ce==42?ae[46]||0:ce==38?ae[37]||0:ce==41?ae[43]||0:ce==45&&ae[48]||0),be=ce>=49||ce==42?k:Y;if(ce===36){for(let pe=0;pe<11;pe++){let Ae=[];for(let ne=0;ne<=52;ne++){let Se=ne*E/26;Ae.push([4.5*b(Se),4.5*v(Se)-2,3-pe*.66+xe*.3])}I(T,Ae,pe%5?V:Y,1.55)}for(let pe=0;pe<22;pe++){let Ae=pe*E/11;I(T,[[4.5*b(Ae),4.5*v(Ae)-2,-3.6],[4.5*b(Ae),4.5*v(Ae)-2,3],[0,-2,2.9-xe]],xe>.18?te:ue,1,.57)}continue}re-=xe*.39;for(let pe=0;pe<10;pe++)J(oe,re-q*pe/9,U,$*(q<1?.1+pe*.1:1),pe==0&&xe?ue:be,1.36,pe%3?.39:.93);for(let pe=0;pe<16;pe++){let Ae=pe*E/8,ne=oe+$*v(Ae),Se=U+$*b(Ae);I(T,[[ne,re-q,Se],[q<1?oe:ne,re,q<1?U:Se]],be,1.2,.68),q>1&&I(T,[[ne,re,Se],[oe,re-.46*xe,U]],ue,1,.35+xe*.58)}for(let pe=0;pe<3;pe++){let Ae=pe*E*2/3;I(T,[[oe,re,U],[oe,-5,U],[oe+2*v(Ae),-7,U+2*b(Ae)]],V,1.4)}if(xe)for(let pe=0;pe<5;pe++)J(oe,re+.14+pe*(1-xe)*2,U,$*(.35+pe*.24),te,2.2,xe)}let he=(se-1)*1.12+(G-.5)*1.19,le=(se===2?25:37)-G*6;O.position.set(b(he)*le,18+se*6,v(he)*le),O.lookAt(0,2,0),F(T,O,T.group,ie?890:640,380,ie?706:1280,1.19,[1,1,1],42,1.25)}function fe(W,G,se,ie=!1){T.begin();let ae=j(W,[0,14]),he=-26;for(let $=21;$<=108;$++){let q=[1,3,6,8,10].includes($%12),ce=ae[$]||0,xe=q?V:Y,be=q?4.7:8.4,pe=q?1.05:.38,Ae=he+(q?0:.5),ne=q?.54:.95;if(X(Ae-ne/2,pe-.8-ce*.33,0,ne,.8,be,ce>.08?k:xe,ce>.08?1:.62,q?1.6:1.05),ce>.04){for(let Te=0;Te<10;Te++)I(T,[[Ae-ne*.46+Te*ne*.1,pe-ce*.33,0],[Ae-ne*.46+Te*ne*.1,pe-ce*.33,be]],k,1.5,ce*.7);for(let Te=0;Te<6;Te++)I(T,[[Ae+.2*b(Te),1,-.9],[Ae+b(Te*8+W)*.37,1+ce*(1+Te*.8),-1]],ue,.9,ce*.6)}let Se=-6-24*((109-$)/88)**1.65;for(let Te=-1;Te<2;Te++)I(T,[[Ae+Te*.1,.13,-1.3],[Ae+Te*.09+.06*ce*b(W*112),.19+ce*.22,Se*.53],[Ae+Te*.1,.13,Se]],ce>.06?k:V,1,.28+ce*.78);q||he++}X(-27,-1,-1,54,2,1,k,.88),X(-27,-1.3,8.5,54,.4,.5,Y);for(let $ of[-27,26])X($,-1.2,0,1,2.3,9.1,Y);for(let $ of[-26,-11,5,25])I(T,[[$,1,-1],[$-1,1,-6-23*((26-$)/52)**1.5]],k,2,.8);for(let $=0;$<4;$++)I(T,[[-27,$*.54,0],[-27,$*.54,-31],[-23,$*.54,-32],[-14,$*.54,-29],[-8,$*.54,-25],[0,$*.54,-19],[8,$*.54,-14],[21,$*.54,-12],[26,$*.54,-10],[27,$*.54,-8],[27,$*.54,0]],Y,1.45);for(let $ of[-25,25])X($,-17,5,1,16,1,V);let le=new A(2*b(W*.48),0,2),oe=[30,19,43,24][se],re=[-.71,.86,.11,-.29][se]+.31*(G-.5),U=[.45,.32,.98,1.31][se];O.position.copy(le).add(new A(b(re)*v(U),b(U),v(re)*v(U)).multiplyScalar(oe*(1.12-.21*G))),O.lookAt(le),F(T,O,T.group,ie?890:640,ie?350:338,ie?681:1280,1.06,[1,1,1],oe,1.1)}let{sqrt:ye,abs:Ce,pow:Le,floor:Ue}=Math,Me=2*E,Re=(W,G,se)=>W+(G-W)*se,ke="#6042ac",Ke="#54f8ec",at="#ed61ca",He="#f9fcff",At="#fdc37a",si="#a1cbff",on=new ro(0,1280,0,720,.1,200);on.position.z=10,on.aspect=1280/720;function vi(W=1){F(T,on,T.group,640,360,1280,W,[1,1,1],10)}function jt(W,G,se,ie,ae=1,he=1){let le=[];for(let oe=0;oe<=G;oe++)le.push(se(oe/G));I(W,le,ie,ae,he)}function Si(W){let G=b(W*111.78327+.93)*39417.43;return G-Ue(G)}function Ai(W,G,se,ie,ae,he,le=1,oe=.5,re=1){jt(T,96,U=>[W+se*v(ie+ae*U),G+se*re*b(ie+ae*U),0],he,le,oe)}function Sr(W,G,se,ie=0){T.begin();for(let ae=1;ae<510;ae++){let he=(Si(ae+120)+.007*W+ie*.18)%1,le=Si(91+ae)*Me+.014*W,oe=(.1+he*he*1.43)*638,re=640+oe*v(le)*1.28,U=305+oe*b(le);if(re<0||re>1280||U<0||U>720)continue;let $=ae%5==0?At:ae%2?si:Ke,q=.46+.5*b(ae+1.66*W),ce=.76+1.2*he+q;I(T,[[re,U,0],[re+ce*(1+se*2)*v(le),U+ce*(1+se*2)*b(le),0]],$,.89,.51+.26*q),ae%41==1&&(I(T,[[re-ce*2,U,0],[re+ce*2,U,0]],$,.9,.75),I(T,[[re,U-ce*2,0],[re,U+ce*2,0]],He,1))}vi(G)}function $o(W,G,se,ie,ae,he,le){T.begin();let oe=.078*W;for(let re=0;re<8;re++)Ai(G,se,ie*(1+re*.012),oe+re*.45,re===0?Me:3.6+re*.21,re==0?He:re<4?At:at,re==0?2:1.16,re==0?.82:.56-re*.038);for(let re=0;re<38;re++){let U=(re+.5)/38*1.97-.985,$=ye(1-U*U)*ie,q=Math.abs(U)>.65?te:at;I(T,[[G-$,se+U*ie,0],[G+$,se+U*ie,0]],q,1.14,he*(.52+.43*U))}for(let re=0;re<205;re++){let U=Me*re/205+oe*.77,$=(.15+.85*Si(re))*M(0,.4+.6*b(U*2-W*.71))*(.38+ae*.85),q=ie*(1.05+.12*$);I(T,[[G+ie*v(U),se+ie*b(U),0],[G+q*v(U),se+q*b(U),0]],re%5?at:At,.87,.41+.34*$)}for(let re=0;re<3;re++)Ai(G,se,ie*(1.21+re*.035),re*2.03-oe*1.9,.74+re*.39,Y,.94,.27);vi(le)}function ac(W,G,se,ie,ae,he,le,oe){T.begin();let re=le?at:Ke,U=oe?.track.message(oe.track.indexAt(W-oe.t))?.t.glottalFlow;for(let $=0;$<6;$++){let q=($%2?-.19:.13)*W+1.76*$,ce=ie*(.96+.035*$+ae*.022);Ai(G,se,ce,q,$==1?5.87:2.51+$*.24,$===1?re:$%2?ke:At,1.4,$==1?.74:.41)}for(let $=0;$<192;$++){let q=Me*$/192-.039*W,ce=ie*1.15,xe=U?Math.tanh(Math.abs(U[Math.round($*(U.length-1)/191)])*5):0,be=ce+ie*(.018+.15*xe+($%8==0?.042:0))*(1+ae*.18);I(T,[[G+ce*v(q),se+ce*b(q),0],[G+be*v(q),se+be*b(q),0]],$%8==0?He:re,1.13,.58)}vi(he)}function Rs(W,G,se,ie,ae=!1){let he=G?.track.message(G.track.indexAt(W-G.t))?.t.glottalFlow;T.begin();for(let le=0;le<19;le++){let oe=le/18-.5;jt(T,175,re=>{let U=re*Me,$=oe*165,q=U*1.54+W*.51+oe*1.47,ce=380+$*b(q*.81)+b(q)*91+b(U*3.05-W*.57+oe)*31,xe=(he?Math.tanh(he[Ue(re*(he.length-1))]*6):b(U*15+W)*se)*32;return[re*1280,ce+xe*(.78+.55*oe),0]},le==9?He:le%5===0?ae?k:Ke:ae?at:V,le==9?1.25:.91,.44)}vi(ie)}function Yo(W,G,se,ie,ae){let he=W.beams,le=ae?At:Ke,oe=ae?at:V;for(let U=0;U<63;U++){let $=Me*U/63,q=.5-.5*v($),ce=b($),xe=Si(U+18),be=ae?5.3+4.4*xe:7.2+6.4*xe;jt(he,27,pe=>{let Ae=pe*1.64,ne=b(Ae),Se=b(se*.9+U*.71+pe*4),Te=-2.55+10.55*v($+.32*(1-pe))*ne-q*Le(pe,3)*(ae?3.2:6.8+xe*3.5)-1.42*(1-pe),We=25.3-8.43*(1-v(Ae))+.5*xe+(ae?3.7:1.8)*b(E*pe)-q*be*Le(pe,3.6),Fe=8.81*b($+.32*(1-pe))*ne;return ae?(We+=1.53*b(7*$+pe*7)*b(E*pe),Fe+=ce*.72*pe):(Te+=.73*Se*q*pe,We+=.67*ce*b(pe*9+U)*pe,Fe+=1.14*q*b(se*1.32+pe*9+U*.84)*pe),[G*Te,G*We,G*Fe]},U%6===1?le:U%7===0?At:oe,U%6===1?1.53:1.01,U%6===1?.92:.61)}for(let U of[-1,1]){let $=U*9.54;for(let q=0;q<6;q++)jt(he,44,ce=>{let xe=ce*Me,be=1.42+q*.335;return[(-3.14+be*v(xe))*G,(8.66+be*b(xe))*G,($+U*.18*(6-q))*G]},q===5?He:q%2?le:At,1.32,.87);for(let q=0;q<19;q++){let ce=Me*q/19;I(he,[1.25,2.49+ie*Si(q)*.47].map(xe=>[(-3.14+v(ce)*xe)*G,(8.66+b(ce)*xe)*G,($+1.18*U)*G]),oe,1,.73)}for(let q=0;q<3;q++)jt(he,26,ce=>[G*(-4-6*b(ce*E)+2*ce+q*.36),G*(5.61-18*ce),G*($+U*(q*.41+1.52*b(se*.77+ce*2)*ce))],q==1?le:At,1.24,.78);if(ae)for(let q=0;q<3;q++){let ce=-4.3+q*1.73;I(he,[[ce*G,10*G,$*G],[ce*G,(17.4+q*2.7)*G,$*1.18*G]],le,1.56)}}function re(U,$){let q=5.41+U*U*(14+1.77*v(4*$));return[G*(q*v($)-1.77),G*(-4.6-10.7*U-(1.7+4*U)*v($)+.62*b(6*$)*U),G*q*1.24*b($)]}for(let U=0;U<22;U++)jt(he,68,$=>re(U/21,Me*$),U<=2?He:U%5===0?le:oe,U<3?1.41:1.01,U<3?.87:.54);for(let U=0;U<54;U++)jt(he,14,$=>re($,Me*U/54),U%4?oe:le,1.09,U%4?.47:.82)}function $i(W,G,se,ie,ae,he,le,oe,re,U=!1){let $=D[+U],q=z[+(G?.body==="female")],ce=q.tract.scale,xe=$.camera,be=G?.track.message(G.track.indexAt(W-G.t))||null,pe=be?f.articFromArray(be.t.artic):h,Ae=$.poses(q).target,ne=78*ce;if(le+=.045*b(1.15*W)-.08*re,he+=.061*b(W*1.03)+.058*re,xe.position.copy(Ae).add(new A(b(he)*v(le),b(le),v(he)*v(le)).multiplyScalar(ne)),xe.lookAt(Ae),xe.rotateZ(.042*b(1.41*W)-.068*re),xe.updateMatrixWorld(),$.face.update(be,1/S),$.update(q,q.frame(pe),pe,be,{pressure:!0,particles:!0,grid:!1,calipers:!1},1/S),Yo($,ce,W,re,U),Ce(v(he))>.29){let Se=$.beams,Te=Se.gain;Se.gain=Te*L((Ce(v(he))-.29)/.35);let We=(Fe,Qe,et)=>[ce*(15.7+Fe-Qe*.22),ce*(6.3+Qe),ce*et];for(let Fe=-7;Fe<=7;Fe++){let Qe=2.18*ye(1-(Fe/7.5)**2);jt(Se,28,et=>We(Qe*v(Me*et),Fe*.39,Qe*b(Me*et)),Fe%3?At:He,1.4,.86)}for(let Fe=0;Fe<12;Fe++){let Qe=Me*Fe/12;jt(Se,16,et=>We(2.18*b(E*et)*v(Qe),2.94*v(E*et),2.18*b(E*et)*b(Qe)),At,1,.71)}for(let Fe of[-.52,.52])I(Se,[We(0,-2.6,Fe),We(0,-8,Fe),We(4,-14,Fe),We(4,-34,Fe)],Y,1.7,.86);for(let Fe=0;Fe<4;Fe++)jt(Se,24,Qe=>We(1.16*v(Me*Qe),-2.8-Fe*.31,1.16*b(Me*Qe)),Ke,1.4);Se.gain=Te}F($.beams,xe,$.headGroup,se,ie,ae,oe*.97,U?[.73,1.35,1.33]:[1.07,.84,1.47],ne,ae>730?1.25:1.12)}let Be=(W,G,se)=>new A(W,G,se),Mt=()=>new st;function Ar(W){let G=new or;return G.matrixAutoUpdate=!1,G.matrix.copy(W),G.matrixWorldNeedsUpdate=!0,G}function Yi(W,G,se=1,ie=.8){I(T,W.map(ae=>ae.toArray()),G,se,ie)}function Ad(W,G,se=.7,ie=20,ae=6){let he=Array.from({length:ie},()=>[]);for(let le=0;le<W.length;le++){let[oe,re,U]=W[le],$=W[C(W.length-1,le+1)][0].clone().sub(W[M(0,le-1)][0]).normalize(),q=Be(0,0,1).cross($).normalize(),ce=$.clone().cross(q).normalize(),xe=[];for(let be=0;be<ie;be++){let pe=be*2*E/ie,Ae=oe.clone().addScaledVector(q,v(pe)*re).addScaledVector(ce,b(pe)*U);xe.push(Ae),he[be].push(Ae)}Yi([...xe,xe[0]],G,le==0||le==W.length-1?1.5:1,se)}for(let le=0;le<ae;le++)Yi(he[Math.floor(ie*le/ae)],G,1.2,se)}function Dn(W,G,se,ie,ae,he=.74,le=6){Ad(Array.from({length:le},(oe,re)=>{let U=re/(le-1),$=se*(1-U)+ie*U+.012*b(E*U);return[W.clone().lerp(G,U),$,$*.93]}),ae,he,14,6)}function Dg(W,G){let se=l[G],ie=0;for(;ie<se.length-1&&se[ie+1][0]<=W;)ie++;let[ae,he,le,oe,re,U]=se[ie],$=M(0,W-ae),q=([Ae,ne,Se,Te,We])=>-16+43*2**(-(ne-(G===6?[0,0,0,43,38,33,28]:[0,64,59,55,50,45,40])[We])/12),ce=q(se[M(0,ie-1)]),xe=q(se[ie]),be=L(($+.026)/.069),pe=0;for(let Ae=1;Ae<U.length;Ae++){let[ne,Se]=U[Ae-1],[Te,We]=U[Ae];if(pe=Se+(We-Se)*w(($/le-ne)/M(.01,Te-ne)),$/le<=Te)break}return{x:ce*(1-be)+xe*be,z:(3.5-re)*.55+.24*pe,pulse:_(-$*13),pluck:b(C(1,$/.108)*E)*(ie%2?1:-1),fret:xe}}let ji=new ki(33,16/9,.05,100);function Md(W,G,se,ie,ae){let he=G<0,le=he?2:6,oe=Dg(W,le),re=he?"#ed61ca":"#54f8ec",U=he?"#ffcb76":"#b0f7ff",$=he?"#c96b39":"#317b95",q=l[9],ce=0;for(;ce<q.length-1&&q[ce+1][0]<=W;)ce++;let xe=G+(ce+(W-q[ce][0])*2)*.005+W*.52,be=b(xe),pe=b(xe*2),Ae=0;for(let Oe=ce;Oe>0&&W-q[Oe][0]<.37;Oe--)(q[Oe][1]===36||q[Oe][1]===38)&&(Ae=M(Ae,_(-9*(W-q[Oe][0]))));pe=pe*.68-.9*Ae;let ne=se===1,Se=se===2,Te=-G,We=ne?-G:G,Fe=ne?.579:Se?1.29:1.65,Qe=ne?.47:Se?he?.27:E-.29:.51+.09*b(xe*.33),et=Mt().makeTranslation(We*Fe,0,Se?-G*.48:G*.14).multiply(Mt().makeRotationY(Te*Qe)).multiply(Mt().makeScale(Te,1,1)),xt=(ne?.054:.148)+.088*be,Ye=Be(.075*be,1.84+.043*pe,0),je=Ye.clone().add(Be(xt,1.17,.04+.13*be)),On=Ye.clone().add(Be(.32,.06+.048*be,.49)),Zo=(ne?.55:Se?.33:he?.37:.54)+.095*Ae+.094*b(xe*.57)+.035*pe,Zi=Mt().makeTranslation(...On.toArray()).multiply(Mt().makeRotationZ(Zo)).multiply(Mt().makeRotationX(E/2)).multiply(Mt().makeScale(.045,.045,.045)),bt=(Oe,_t,Tt)=>Be(Oe,_t,Tt).applyMatrix4(Zi);T.begin();for(let Oe of[-1,1]){let _t=Ye.clone().add(Be(Oe*.231,-.04,0)),Tt=Be(Oe*(.44+.06*be),.99,.17+.125*Oe+.072*pe),ct=Be(Oe*(ne?Oe>0?.82:.31:.65),.16,Oe*.23);Dn(_t,Tt,.224,.151,$,.7,10),Dn(Tt,ct,.155,.214,$,.65,9),Dn(ct.clone().add(Be(0,.086,0)),ct.clone().add(Be(Oe*.06,-.092,.39)),.163,.108,U,.7,6);for(let mn=0;mn<3;mn++)Dn(ct.clone().add(Be(0,.04*mn,0)),ct.clone().add(Be(0,.04*mn+.021,0)),.22,.22,re,.72,2)}Ad([[Ye.clone().add(Be(0,-.17,0)),.37,.25],[Ye,.433,.27],[Ye.clone().lerp(je,.23),.38,.24],[Ye.clone().lerp(je,.52),.432,.277],[Ye.clone().lerp(je,.81),.532,.273],[je.clone().add(Be(0,-.05,0)),.48,.214],[je,.22,.19]],re,.74,26,14);for(let Oe=0;Oe<4;Oe++)Dn(Ye.clone().add(Be(0,Oe*.027,0)),Ye.clone().add(Be(0,Oe*.027+.01,0)),.428,.428,U,.44,2);for(let Oe of[-1,1]){let _t=je.clone().add(Be(Oe*.19,0,.1));Yi([_t,je.clone().add(Be(Oe*.34,-.27,.25)),je.clone().add(Be(Oe*.16,-.22,.27)),je.clone().add(Be(0,-.5,.31)),_t],U,1.7);for(let Tt=0;Tt<6;Tt++){let ct=je.clone().add(Be(Oe*(.09+.068*Tt),-.34,.306));Yi([ct,ct.clone().add(Be(.045*be,-.132-.062*b(Tt),0))],U,1.2,.67)}}for(let Oe=0;Oe<5;Oe++)Yi([bt(-20+Oe*.6,0,-4),je.clone().add(Be(.21+Oe*.026,0,.23)),je.clone().add(Be(.22+Oe*.025,.023,-.215)),bt(-3,0,-2)],U,1.22,.75);for(let Oe of[-1,1]){let _t=bt(-18,0,6.9),Tt=[_t];for(let ct=1;ct<=40;ct++){let mn=ct/40;Tt.push(Be(_t.x-.34*b(mn*E*1.4)-mn*.3+.025*Oe,_t.y*(1-mn)**2+.02,_t.z-.96*mn+.075*b(ct*2)))}Yi(Tt,U,1.35,.78)}let Ki=je.clone().add(Be(.07+.056*be,.057,.069));Dn(je.clone().add(Be(0,-.095,0)),Ki.clone().add(Be(0,.22,0)),.152,.158,U,.61);for(let Oe of[-1,1]){let _t=Oe<0,Tt=je.clone().add(Be(Oe*.49,-.11,0)),ct=_t?bt(-13.4,2.2,-1.64+oe.pluck*1.52):bt(oe.x+1.37,.1,3.46),mn=Tt.clone().lerp(ct,.51),Rd=ct.clone().sub(Tt).normalize(),cc=_t?Be(-1.1,-.12,.13):Be(.51,-1,-.17);cc.addScaledVector(Rd,-cc.dot(Rd)).normalize();let uc=mn.addScaledVector(cc,Math.sqrt(M(.028,.378-Tt.distanceToSquared(ct)*.25)));Dn(Tt,uc,.175,.122,re,.72,9),Dn(uc,ct,.118,.072,U,.74,7),Dn(uc.clone().lerp(ct,.82),ct,.096,.089,re,.99,4);let Pd=_t?bt(-11.8,2,oe.pluck*1.76):bt(oe.x+.66,1.44,2.16);Dn(ct,Pd,.088,.095,U,.96,4);for(let Nn=0;Nn<5;Nn++){let Id=oe.x+(Nn-1)*.79,hc=_t?bt(-11.5+Nn*.51,2.22,oe.pluck*1.73+Nn*.26):bt(Id,2.05,1.79),dc=_t?bt(-10.4+Nn*.33,1.03,oe.z+oe.pluck*1.64+Nn*.28):bt(Id,Nn==1?.78:1.36,oe.z+.18*Math.abs(Nn-1));Nn==4&&!_t&&(hc=bt(oe.x+2,-1,-.98),dc=bt(oe.x+1.33,.5,-1.93)),Yi([Pd,hc,hc.clone().lerp(dc,.61).add(Be(0,.015,.037)),dc],ue,2.32,1)}}F(T,ji,Ar(et),640,360,1280,ae*.88,[1,1,1],ie,1.15);let Ps=D[he?2:3],Cd=z[0];Ps.readyStage||(Ps.update(Cd,Cd.frame(h),h,null,{pressure:!1,particles:!1,grid:!1,calipers:!1},1/S),Yo(Ps,1,W,0,he),Ps.readyStage=!0);let Hg=et.clone().multiply(Mt().makeTranslation(...Ki.toArray())).multiply(Mt().makeRotationZ(-.144-.165*be+.128*oe.pulse)).multiply(Mt().makeRotationY(-E/2+.27+.33*v(xe*.31))).multiply(Mt().makeScale(.03,.03,.03));F(Ps.beams,ji,Ar(Hg),640,360,1280,.89*ae,he?[1.23,.94,.7]:[.72,1.05,1.24],ie,.95),Q(W,0,0,he?1:-1,{mat:et.clone().multiply(Zi),d:ie,focus:ae,left:he})}function Og(W,G,se){let ie=[0,0,2,2,1,1,0,2,0,1,2,0][se%12],ae=[0,1,2,3,0,4,2,1,3,2,4,0][se%12],he=ae===3?1:ae===4?-1:0,le=[8.89,7.13,7.98,5.39,5.52][ae]*(1.05-.105*G),oe=[-.26,.42,.17,-.32,.27][ae]+(G-.5)*.63;ie===1?oe*=.42:ie===0&&(oe*=.69);let re=Be(he*(ie===1?.72:1.04),[2.03,2.55,2.15,2.51,2.36][ae],0);ji.position.copy(re).add(Be(le*b(oe),[.45,-1.57,1.91,-.67,.18][ae]+.53*b(W*.5),le*v(oe))),ji.lookAt(re),ji.rotateZ(.05*b(W*.75)+he*.067),T.begin();for(let U=0;U<19;U++)I(T,[[-8,-.06,2-U*.64],[8,-.06,2-U*.64]],V,1,.49-U*.019);for(let U=-10;U<=10;U++)I(T,[[U*.69,-.06,2],[U*.69,-.06,-10]],V,1,.45);for(let U of[-3.3,3.3]){let $=U<0?te:Y;for(let q=0;q<5;q++)J(U*.41,.023,0,1.31+q*.051,$,1.32,.5);X(U-1.03,0,-2.18,2.06,2.72,.95,$,.49);for(let q of[.61,1.85])for(let ce=0;ce<5;ce++){let xe=[];for(let be=0;be<=40;be++){let pe=be*E/20,Ae=.55-.087*ce;xe.push([U+Ae*v(pe),q+Ae*b(pe),-1.21])}I(T,xe,$,1.15,.36)}}F(T,ji,T.group,640,360,1280,.76,[1,1,1],le,1),Md(W,-1,ie,le,he>0?.86:1),Md(W,1,ie,le,he<0?.86:1)}let Td=t.map(([,,W])=>zd(W)),Ng=new Uint32Array(x.buffer),jo=new OffscreenCanvas(m,y),Ug=jo.getContext("2d",{alpha:!1,willReadFrequently:!0}),kg=Fd(e,t,i,s,o.frames/o.hz),Ed=new FontFace("Studio",'url("./dm.woff2")');try{await Ed.load(),self.fonts.add(Ed)}catch{}let lc=a.createLinearGradient(0,514,0,720);lc.addColorStop(0,"#02020a00"),lc.addColorStop(1,"#02020af5"),a.font="bold 40px Studio,sans-serif";let zg=t.map(([,,W])=>{if(a.measureText(W).width<1110)return[W];let G=W.split(" "),se=G.findIndex((ie,ae)=>G.slice(0,ae).join(" ").length>=W.length*.46);return se>0?[G.slice(0,se).join(" "),G.slice(se).join(" ")]:[W]});function Vg(W,G,se){let{t:ie,angle:ae,u:he,energy:le,voice:oe,kick:re}=W,U=L(he),$=1+.023*re+.035*oe;if(W.accompaniment){$i(ie,G,322,310,(453+71*U)*$,.44+.52*U,.06,1,le),W.accompaniment==="piano"?fe(ie,he,2,!0):W.accompaniment==="drums"?ee(ie,he,1,!0):Q(ie,he,0,1);return}if(W.subject==="choir"){let Ae=303+62*b(he*E),ne=455*$;$i(ie,G,640-Ae,306,ne*(.89+.19*U),.58+.46*U,.13,1,le),$i(ie,se||G,640+Ae,306,ne*(1.08-.19*U),2.56-.46*U,.06,.96,le,!0),Rs(ie,G,le,.2,!0);return}let q=[500+210*U,805-90*U,600+55*U,421+69*U,866-115*U,640][ae],ce=[522+143*U,705-172*U,544+207*U,638+50*U,568+103*U,488+102*U][ae]*$,xe=[.33+.96*U,2.69-.91*U,1.25+.64*U,.14+.47*U,2.94-.35*U,.76+1.51*U][ae],be=[.16-.22*U,.02,-.14+.2*U,.1,.19-.25*U,.32-.49*U][ae],pe=298+12*b(ie*1.7)+.12*(ce-560);(ae===2||ae===5)&&ac(ie,q,pe,238+32*oe,le,.46,ae===2,G),ae%2===1&&Rs(ie,G,le,.18,!1),$i(ie,G,q,pe,ce,xe,be,1,le)}return(W,G,se)=>{let ie=kg(W,G),{angle:ae,u:he,kick:le,subject:oe}=ie;if(Ng.fill(4278190080),Sr(W,.55,G*.2,ie.beat*.032),oe==="vocal"||oe==="choir"){let U=c.filter(q=>q.t<=W&&q.end>W),$=q=>q.frames[q.track.indexAt(W-q.t)]?.[6]||0;U.sort((q,ce)=>$(ce)-$(q)),Vg(ie,U[0],U[1])}else oe==="abstract"?($o(W,640,315,185+27*G,G,.58,.7),Rs(W,null,G,.85,!0)):oe==="piano"?fe(W,he,ae%4):oe==="guitar"?Q(W,he,ae%4):oe==="duel"?Og(W,he,ie.index):ee(W,he,ae%3);Ug.putImageData(P,0,0),a.save(),Od(a,ie);let re=t.findLastIndex(([U,$])=>W>=U&&W<$);if(re>=0&&Td[re]!=="none"){let U={...ie,motif:Td[re],world:"concert"};Jo(a,U,ae%2?820:450),Qo(a,U)}if(a.globalCompositeOperation="lighter",ie.set==="tunnel"&&oe==="vocal"&&!ie.accompaniment){a.globalAlpha=.18;for(let U of[0,1280])a.save(),a.translate(U+254,126),a.scale(-.4,.51),a.drawImage(jo,0,0),a.restore()}if(a.globalAlpha=.96,a.drawImage(jo,0,0),R.drawImage(jo,0,0,160,90),a.globalAlpha=.48+G*.19,a.drawImage(B,0,0,m,y),a.globalAlpha=.18+.07*le,a.translate(0,720),a.scale(1,-.19),a.drawImage(B,0,0,m,y),a.restore(),a.save(),a.fillStyle=lc,a.fillRect(0,514,m,206),a.textAlign="center",a.textBaseline="middle",a.shadowColor="#05050d",a.shadowBlur=9,re>=0){let U=t[re][0],$=L((W-U)*6),q=zg[re];a.font="bold 40px Studio,sans-serif",a.fillStyle=He,a.globalAlpha=.55+$*.45,q.forEach((ce,xe)=>a.fillText(ce,640,644+(xe-q.length+1)*45+(1-$)*10,1130)),a.fillStyle="hsl("+ie.hue+" 95% 79%)",a.fillRect(597,682,86,2)}else(W<5||se-W<3)&&(a.font="bold 47px Studio,sans-serif",a.fillStyle=He,a.fillText(i,640,601,1120),a.font="bold 22px Studio,sans-serif",a.fillStyle=Ke,a.fillText(r,640,655,1070));a.restore(),se-W<.65&&(a.fillStyle="rgba(0,0,0,"+w(1-(se-W)/.65)+")",a.fillRect(0,0,m,y))}}var tm=_e(()=>{Bd();Nd();gc();bc();wf();lr();Wu();bp()});function N(n){if(!n)throw new Error("Assertion failed.")}var h_,bl,yo,Sh,rm,sm,d_,_l,nm,om,Kr,am,ut,Yn,Ah,de,jn,qe,mt,f_,ht,Tn,En,Cn,wl,Jr,mi,Mh,Th,Eh,Hi,gt,Ch,xo,lm,ft,cm,vl,Sl,Qr,Rh,um,p_,hm,Zn,dm,go,bh,gi,_h,Wi,wh,fm,vh,pm,Al,mm,m_,nn,es,gm,ym,xm,Ph,bm,ts,_m,im,wm,vm,Ml,Vi,Sm,pt=_e(()=>{h_=Math.PI/180,bl=180/Math.PI,yo=n=>{let e=(n%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${n}.`)},Sh=[1,0,0,0,1,0,0,0,1],rm=(n,e,t)=>{let[i,r,,s,o]=n,a=Math.abs(i)*e+Math.abs(s)*t,l=Math.abs(r)*e+Math.abs(o)*t;return Kr(Kr(nm(-e/2,-t/2),n),nm(a/2,l/2))},sm=n=>{let[e,t]=n,i=Math.atan2(t,d_(n)?-e:e);return yo(Sl(i*bl,90))},d_=n=>{let[e,t,,i,r]=n;return e*r-t*i<0},_l=n=>{let e=n*h_,t=Math.round(Math.cos(e)),i=Math.round(Math.sin(e));return[t,i,0,-i,t,0,0,0,1]},nm=(n,e)=>[1,0,0,0,1,0,n,e,1],om=(n,e)=>[n,0,0,0,e,0,0,0,1],Kr=(n,e)=>{let t=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)t[3*i+r]=n[3*i]*e[r]+n[3*i+1]*e[3+r]+n[3*i+2]*e[6+r];return t},am=(n,e,t,i)=>({rotation:yo(n+(e?-t:t)),flip:e!==i}),ut=n=>n&&n[n.length-1],Yn=n=>n>=0&&n<2**32,Ah=n=>n>=-(2**31)&&n<2**31,de=n=>{let e=0;for(;n.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+n.readBits(e)},jn=n=>{let e=de(n);return e%2===0?-(e/2):(e+1)/2},qe=n=>n.constructor===Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n),mt=n=>n.constructor===DataView?n:ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n),f_=typeof globalThis.TextEncoder<"u"?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(e=""){let t=new Uint8Array(3*e.length),i=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);if(s<128)t[i++]=s;else if(s<2048)t[i++]=192|s>>6,t[i++]=128|s&63;else if(s<55296||s>57343)t[i++]=224|s>>12,t[i++]=128|s>>6&63,t[i++]=128|s&63;else{let o=r+1<e.length?e.charCodeAt(r+1):0;s<56320&&o>=56320&&o<=57343?(s=65536+(s-55296<<10)+(o-56320),r++,t[i++]=240|s>>18,t[i++]=128|s>>12&63,t[i++]=128|s>>6&63,t[i++]=128|s&63):(t[i++]=239,t[i++]=191,t[i++]=189)}}return t.slice(0,i)}},ht=new f_,Tn={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},En={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Cn={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},wl=n=>!n||n.primaries==null&&n.transfer==null&&n.matrix==null&&n.fullRange==null,Jr=n=>n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer||ArrayBuffer.isView(n),mi=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,t=new Promise(r=>{let s=!1;e=()=>{s||(r(),this.pending--,s=!0)}}),i=this.currentPromise;return this.currentPromise=t,this.pending++,await i,e}},Mh=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join(""),Th=n=>(n=n>>1&1431655765|(n&1431655765)<<1,n=n>>2&858993459|(n&858993459)<<2,n=n>>4&252645135|(n&252645135)<<4,n=n>>8&16711935|(n&16711935)<<8,n=n>>16&65535|(n&65535)<<16,n>>>0),Eh=(n,e,t)=>{let i=0,r=n.length-1,s=-1;for(;i<=r;){let o=i+(r-i+1)/2|0;t(n[o])<=e?(s=o,i=o+1):r=o-1}return s},Hi=()=>{let n,e;return{promise:new Promise((i,r)=>{n=i,e=r}),resolve:n,reject:e}},gt=n=>{throw new Error(`Unexpected value: ${n}`)},Ch=(n,e,t)=>{let i=n.getUint8(e),r=n.getUint8(e+1),s=n.getUint8(e+2);return t?i|r<<8|s<<16:i<<16|r<<8|s},xo=(n,e,t,i)=>{t=t>>>0,t=t&16777215,i?(n.setUint8(e,t&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t>>>16&255)):(n.setUint8(e,t>>>16&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t&255))},lm=(n,e,t,i)=>{t=ft(t,-8388608,8388607),t<0&&(t=t+16777216&16777215),xo(n,e,t,i)},ft=(n,e,t)=>Math.max(e,Math.min(t,n)),cm=(n,e,t)=>n+(e-n)*t,vl="und",Sl=(n,e)=>Math.round(n/e)*e,Qr=(n,e)=>Math.round(n*e)/e,Rh=(n,e)=>Math.floor(n*e)/e,um=n=>{let e=0;for(;n!==0;)n&=n-1,e++;return e},p_=/^[a-z]{3}$/,hm=n=>p_.test(n),Zn=1e6*(1+Number.EPSILON),dm=(n,e)=>{let t=n<0?-1:1;n=Math.abs(n);let i=0,r=1,s=1,o=0,a=n;for(;;){let l=Math.floor(a),c=l*s+i,u=l*o+r;if(u>e)return{num:t*s,den:o};if(i=s,r=o,s=c,o=u,a=1/(a-l),!isFinite(a))break}return{num:t*s,den:o}},go=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}},bh=null,gi=()=>bh!==null?bh:bh=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),_h=null,Wi=()=>_h!==null?_h:_h=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),wh=null,fm=()=>wh!==null?wh:wh=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent))),vh=null,pm=()=>{if(vh!==null)return vh;if(typeof navigator>"u")return null;let n=/\bChrome\/(\d+)/.exec(navigator.userAgent);return n?vh=Number(n[1]):null},Al=n=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${n} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${n} is not available in this environment.`,mm=n=>n instanceof DOMException&&n.name==="QuotaExceededError"&&/reclaimed/i.test(n.message),m_=(async()=>{})().constructor,nn=n=>n instanceof m_||n instanceof Promise?!0:typeof n?.then=="function",es=function*(n){for(let e in n){let t=n[e];t!==void 0&&(yield{key:e,value:t})}},gm=n=>{switch(n.toLowerCase()){case"image/jpeg":case"image/jpg":return".jpg";case"image/png":return".png";case"image/gif":return".gif";case"image/webp":return".webp";case"image/bmp":return".bmp";case"image/svg+xml":return".svg";case"image/tiff":return".tiff";case"image/avif":return".avif";case"image/x-icon":case"image/vnd.microsoft.icon":return".ico";default:return null}},ym=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},xm=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},Ph=n=>typeof n=="number"&&!Number.isNaN(n),bm=(n,e)=>{let t=-1,i=1/0;for(let r=0;r<n.length;r++){let s=e(n[r]);(t===-1||s<i)&&(i=s,t=r)}return t},ts=n=>{N(Number.isInteger(n.num)),N(Number.isInteger(n.den)),N(n.den!==0);let e=Math.abs(n.num),t=Math.abs(n.den);for(;t!==0;){let r=e%t;e=t,t=r}let i=e||1;return{num:n.num/i,den:n.den/i}},_m=(n,e)=>{if(typeof n!="object"||!n)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)},im=new Map,wm=(n,e)=>{let t=globalThis[Symbol.for("mediabunny:workerUrl")];if(t!==void 0&&typeof t!="string"&&!(t instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(t!==void 0)return new Worker(t,{name:n});let i=im.get(e);return i||(i=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),im.set(e,i)),new Worker(i,{name:n})},vm=n=>new Promise(e=>setTimeout(e,n)),Ml=n=>Array.isArray(n)?n:[n],Vi=class{constructor(){this._listeners=new Map}on(e,t,i){this._listeners.has(e)||this._listeners.set(e,new Set);let r={fn:t,once:i?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,i]=e,r=this._listeners.get(t);if(r){for(let s of[...r])if(r.has(s)){s.once&&r.delete(s);try{s.fn(i)}catch(o){console.error(o)}}}}},Sm=n=>n!==null&&typeof n=="object"&&Object.getPrototypeOf(n)===Object.prototype&&Object.values(n).every(e=>typeof e=="string")});var Rn,Xe,yi=_e(()=>{pt();(function(n){n[n.Silent=0]="Silent",n[n.Errors=1]="Errors",n[n.Warnings=2]="Warnings",n[n.Info=3]="Info"})(Rn||(Rn={}));Xe=class n{constructor(){}static get level(){return n._level}static set level(e){if(e!==Rn.Silent&&e!==Rn.Errors&&e!==Rn.Warnings&&e!==Rn.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");n._level=e}static get _emitter(){return n._emitterInstance??=new Vi}static on(e,t,i){return n._emitter.on(e,t,i)}static _error(...e){n._emitter._emit("error",e),n._level>=Rn.Errors&&console.error(...e)}static _warn(...e){n._emitter._emit("warn",e),n._level>=Rn.Warnings&&console.warn(...e)}static _info(...e){n._emitter._emit("info",e),n._level>=Rn.Info&&console.info(...e)}};Xe._level=Rn.Info;Xe._emitterInstance=null});var bo,_o,Am,Mm,Tl=_e(()=>{pt();bo=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof t!="string")throw new TypeError("mimeType must be a string.")}},_o=class{constructor(e,t,i,r){if(this.data=e,this.mimeType=t,this.name=i,this.description=r,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!==void 0&&typeof t!="string")throw new TypeError("mimeType, when provided, must be a string.");if(i!==void 0&&typeof i!="string")throw new TypeError("name, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("description, when provided, must be a string.")}},Am=n=>{if(!n||typeof n!="object")throw new TypeError("tags must be an object.");if(n.title!==void 0&&typeof n.title!="string")throw new TypeError("tags.title, when provided, must be a string.");if(n.description!==void 0&&typeof n.description!="string")throw new TypeError("tags.description, when provided, must be a string.");if(n.artist!==void 0&&typeof n.artist!="string")throw new TypeError("tags.artist, when provided, must be a string.");if(n.album!==void 0&&typeof n.album!="string")throw new TypeError("tags.album, when provided, must be a string.");if(n.albumArtist!==void 0&&typeof n.albumArtist!="string")throw new TypeError("tags.albumArtist, when provided, must be a string.");if(n.trackNumber!==void 0&&(!Number.isInteger(n.trackNumber)||n.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(n.tracksTotal!==void 0&&(!Number.isInteger(n.tracksTotal)||n.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(n.discNumber!==void 0&&(!Number.isInteger(n.discNumber)||n.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(n.discsTotal!==void 0&&(!Number.isInteger(n.discsTotal)||n.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(n.genre!==void 0&&typeof n.genre!="string")throw new TypeError("tags.genre, when provided, must be a string.");if(n.date!==void 0&&(!(n.date instanceof Date)||Number.isNaN(n.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(n.creationTime!==void 0&&n.creationTime!==null&&(!(n.creationTime instanceof Date)||Number.isNaN(n.creationTime.getTime())))throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");if(n.beatsPerMinute!==void 0&&(!Number.isInteger(n.beatsPerMinute)||n.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(n.lyrics!==void 0&&typeof n.lyrics!="string")throw new TypeError("tags.lyrics, when provided, must be a string.");if(n.images!==void 0){if(!Array.isArray(n.images))throw new TypeError("tags.images, when provided, must be an array.");for(let e of n.images){if(!e||typeof e!="object")throw new TypeError("Each image in tags.images must be an object.");if(!(e.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if(typeof e.mimeType!="string")throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(e.kind))throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");if(e.name!==void 0&&typeof e.name!="string")throw new TypeError("Each image.name, when provided, must be a string.");if(e.description!==void 0&&typeof e.description!="string")throw new TypeError("Each image.description, when provided, must be a string.")}}if(n.comment!==void 0&&typeof n.comment!="string")throw new TypeError("tags.comment, when provided, must be a string.");if(n.raw!==void 0){if(!n.raw||typeof n.raw!="object")throw new TypeError("tags.raw, when provided, must be an object.");for(let e of Object.values(n.raw))if(e!==null&&typeof e!="string"&&!(Array.isArray(e)&&e.every(t=>typeof t=="string"))&&!(e instanceof Uint8Array)&&!(Array.isArray(e)&&e.every(t=>t instanceof Uint8Array))&&!(e instanceof bo)&&!(e instanceof _o)&&!Sm(e))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.")}},Mm=n=>{if(!n||typeof n!="object")throw new TypeError("disposition must be an object.");if(n.default!==void 0&&typeof n.default!="boolean")throw new TypeError("disposition.default must be a boolean.");if(n.primary!==void 0&&typeof n.primary!="boolean")throw new TypeError("disposition.primary must be a boolean.");if(n.forced!==void 0&&typeof n.forced!="boolean")throw new TypeError("disposition.forced must be a boolean.");if(n.original!==void 0&&typeof n.original!="boolean")throw new TypeError("disposition.original must be a boolean.");if(n.commentary!==void 0&&typeof n.commentary!="boolean")throw new TypeError("disposition.commentary must be a boolean.");if(n.hearingImpaired!==void 0&&typeof n.hearingImpaired!="boolean")throw new TypeError("disposition.hearingImpaired must be a boolean.");if(n.visuallyImpaired!==void 0&&typeof n.visuallyImpaired!="boolean")throw new TypeError("disposition.visuallyImpaired must be a boolean.")}});var $e,wo=_e(()=>{$e=class n{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(i-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new n(this.bytes);return e.pos=this.pos,e}}});var Kn,ns,g_,dr,Ih,Fh,is,Tm,Em,Bh,Cm,Rm,Pm,Im,rs,Fm,vo,ss=_e(()=>{wo();Kn=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],ns=[-1,1,2,3,4,5,6,8],g_=[1,2,3,4,6,7,17,19,20,21,22],dr=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new $e(n),t=Ih(e),{frequencyIndex:i,sampleRate:r}=Fh(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=ns[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=Fh(e).sampleRate,a=Ih(e),a===22&&e.skipBits(4));let u=1024,d=null;if(g_.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=Fm(e),o=vo(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}Ih(e)===5&&e.readBits(1)&&(c=Fh(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:i,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},Ih=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},Fh=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<Kn.length?Kn[e]:null}},is=n=>{let e=n.objectType===5||n.objectType===29,t=n.objectType===29,i=e?n.outputSampleRate/2:n.outputSampleRate,r=t?1:n.outputNumberOfChannels,s=n.programConfigElement?0:ns.indexOf(r);if(s===-1)throw new TypeError(`Unsupported number of channels: ${n.outputNumberOfChannels}`);let o=16;n.objectType>=32&&(o+=6),Bh(i)===15&&(o+=24),e&&(o+=9,Bh(n.outputSampleRate)===15&&(o+=24));let a=Math.ceil(o/8)+(n.programConfigElement?Rm(n.programConfigElement):0),l=new Uint8Array(a),c=new $e(l);return Tm(c,n.objectType),Em(c,i),c.writeBits(4,s),e&&(Em(c,n.outputSampleRate),Tm(c,2)),c.writeBits(3,0),n.programConfigElement&&Pm(c,n.programConfigElement),l.subarray(0,Math.ceil(c.pos/8))},Tm=(n,e)=>{e<32?n.writeBits(5,e):(n.writeBits(5,31),n.writeBits(6,e-32))},Em=(n,e)=>{let t=Bh(e);n.writeBits(4,t),t===15&&n.writeBits(24,e)},Bh=n=>{let e=Kn.indexOf(n);return e===-1?15:e},Cm=n=>{let{coreObjectType:e,frequencyIndex:t,frameLength:i}=n,{channelConfiguration:r,programConfigElement:s}=n;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=Kn.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(i!==1024)throw new Error(`AAC frame length ${i} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?Rm(s):0)),a=new $e(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),Pm(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},Rm=n=>64+n.comment.byteLength,Pm=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength},Im=(n,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);n.pos=30,n.writeBits(13,e)},rs=n=>{let e=new $e(n);if(e.readBits(3)!==5)return null;let t=Fm(e),i=e.pos/8;if(i>n.byteLength)throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");return{programConfigElement:t,size:i}},Fm=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),s=n.readBits(4),o=n.readBits(4),a=n.readBits(2),l=n.readBits(3),c=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=M=>Array.from({length:M},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),p=f(r),g=f(s),m=f(o),y=Array.from({length:a},()=>n.readBits(4)),S=Array.from({length:l},()=>n.readBits(4)),b=Array.from({length:c},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let v=n.readBits(8),E=n.bytes.slice(n.pos/8,n.pos/8+v);return n.pos+=8*v,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:p,sideElements:g,backElements:m,lfeElementTags:y,assocDataElementTags:S,ccElements:b,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:E}},vo=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length)});var Bm,Lm,Dm=_e(()=>{Bm=[48e3,44100,32e3],Lm=[24e3,22050,16e3]});var y_,fr,Lh=_e(()=>{y_="1.66.7",fr=`Mediabunny v${y_}`});var Om,qt,El=_e(()=>{pt();Om=new Uint8Array(0),qt=class n{constructor(e,t,i,r,s=-1,o,a){if(this.data=e,this.type=t,this.timestamp=i,this.duration=r,this.sequenceNumber=s,e===Om&&o===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(o===void 0&&(o=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(i))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(r)||r<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(s))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(o)||o<0)throw new TypeError("byteLength must be a non-negative integer.");if(a!==void 0&&(typeof a!="object"||!a))throw new TypeError("sideData, when provided, must be an object.");if(a?.alpha!==void 0&&!(a.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(a?.alphaByteLength!==void 0&&(!Number.isInteger(a.alphaByteLength)||a.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=o,this.sideData=a??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Om}get microsecondTimestamp(){return Math.trunc(Zn*this.timestamp)}get microsecondDuration(){return Math.trunc(Zn*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,t){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let i=new Uint8Array(e.byteLength);return e.copyTo(i),new n(i,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,t)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new n(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}}});var Nm,Um,km=_e(()=>{Nm=2082844800,Um=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isQuickTime?"quicktime":"mp4");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings)];t+=`; codecs="${i.join(", ")}"`}return t}});var So,Cl,Dh,zm,Oh=_e(()=>{os();So=8,Cl=16,Dh=n=>{let e=0;for(let t=0;t<4;t++){e<<=7;let i=xi(n);if(e|=i&127,(i&128)===0)break}return e},zm=n=>{if(xi(n)!==3)throw new Error("Invalid esds: expected ES_Descriptor.");Dh(n),n.skip(2);let t=xi(n),i=(t&128)!==0,r=(t&64)!==0,s=(t&32)!==0;if(i&&n.skip(2),r){let d=xi(n);n.skip(d)}if(s&&n.skip(2),xi(n)!==4)throw new Error("Invalid esds: expected DecoderConfigDescriptor.");let a=Dh(n),l=n.filePos,c=xi(n);n.skip(12);let u=null;if(a>n.filePos-l){if(xi(n)!==5)throw new Error("Invalid esds: expected DecoderSpecificInfo.");let h=Dh(n);u=Rl(n,h)}return{objectTypeIndication:c,decoderSpecificInfo:u}}});var Jn,pr,as,dn,Z,x_,b_,dR,Pl,Uh,kh,Gi,Il,zh,Hm,__,fR,Wm,Gm=_e(()=>{pt();Jn=class{constructor(e){this.value=e}},pr=class{constructor(e){this.value=e}},as=class{constructor(e){this.value=e}},dn=class{constructor(e){this.value=e}};(function(n){n[n.EBML=440786851]="EBML",n[n.EBMLVersion=17030]="EBMLVersion",n[n.EBMLReadVersion=17143]="EBMLReadVersion",n[n.EBMLMaxIDLength=17138]="EBMLMaxIDLength",n[n.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",n[n.DocType=17026]="DocType",n[n.DocTypeVersion=17031]="DocTypeVersion",n[n.DocTypeReadVersion=17029]="DocTypeReadVersion",n[n.Void=236]="Void",n[n.Segment=408125543]="Segment",n[n.SeekHead=290298740]="SeekHead",n[n.Seek=19899]="Seek",n[n.SeekID=21419]="SeekID",n[n.SeekPosition=21420]="SeekPosition",n[n.Duration=17545]="Duration",n[n.Info=357149030]="Info",n[n.TimestampScale=2807729]="TimestampScale",n[n.DateUTC=17505]="DateUTC",n[n.Title=31657]="Title",n[n.MuxingApp=19840]="MuxingApp",n[n.WritingApp=22337]="WritingApp",n[n.Tracks=374648427]="Tracks",n[n.TrackEntry=174]="TrackEntry",n[n.TrackNumber=215]="TrackNumber",n[n.TrackUID=29637]="TrackUID",n[n.TrackType=131]="TrackType",n[n.FlagEnabled=185]="FlagEnabled",n[n.FlagDefault=136]="FlagDefault",n[n.FlagForced=21930]="FlagForced",n[n.FlagOriginal=21934]="FlagOriginal",n[n.FlagHearingImpaired=21931]="FlagHearingImpaired",n[n.FlagVisualImpaired=21932]="FlagVisualImpaired",n[n.FlagCommentary=21935]="FlagCommentary",n[n.FlagLacing=156]="FlagLacing",n[n.MaxBlockAdditionID=21998]="MaxBlockAdditionID",n[n.Name=21358]="Name",n[n.Language=2274716]="Language",n[n.LanguageBCP47=2274717]="LanguageBCP47",n[n.CodecID=134]="CodecID",n[n.CodecPrivate=25506]="CodecPrivate",n[n.CodecDelay=22186]="CodecDelay",n[n.SeekPreRoll=22203]="SeekPreRoll",n[n.DefaultDuration=2352003]="DefaultDuration",n[n.Video=224]="Video",n[n.PixelWidth=176]="PixelWidth",n[n.PixelHeight=186]="PixelHeight",n[n.DisplayWidth=21680]="DisplayWidth",n[n.DisplayHeight=21690]="DisplayHeight",n[n.DisplayUnit=21682]="DisplayUnit",n[n.StereoMode=21432]="StereoMode",n[n.AlphaMode=21440]="AlphaMode",n[n.Audio=225]="Audio",n[n.SamplingFrequency=181]="SamplingFrequency",n[n.OutputSamplingFrequency=30901]="OutputSamplingFrequency",n[n.Channels=159]="Channels",n[n.BitDepth=25188]="BitDepth",n[n.SimpleBlock=163]="SimpleBlock",n[n.BlockGroup=160]="BlockGroup",n[n.Block=161]="Block",n[n.BlockAdditions=30113]="BlockAdditions",n[n.BlockMore=166]="BlockMore",n[n.BlockAdditional=165]="BlockAdditional",n[n.BlockAddID=238]="BlockAddID",n[n.BlockDuration=155]="BlockDuration",n[n.ReferenceBlock=251]="ReferenceBlock",n[n.Cluster=524531317]="Cluster",n[n.Timestamp=231]="Timestamp",n[n.Cues=475249515]="Cues",n[n.CuePoint=187]="CuePoint",n[n.CueTime=179]="CueTime",n[n.CueTrackPositions=183]="CueTrackPositions",n[n.CueTrack=247]="CueTrack",n[n.CueClusterPosition=241]="CueClusterPosition",n[n.CueRelativePosition=240]="CueRelativePosition",n[n.Colour=21936]="Colour",n[n.MatrixCoefficients=21937]="MatrixCoefficients",n[n.TransferCharacteristics=21946]="TransferCharacteristics",n[n.Primaries=21947]="Primaries",n[n.Range=21945]="Range",n[n.Projection=30320]="Projection",n[n.ProjectionType=30321]="ProjectionType",n[n.ProjectionPoseYaw=30323]="ProjectionPoseYaw",n[n.ProjectionPosePitch=30324]="ProjectionPosePitch",n[n.ProjectionPoseRoll=30325]="ProjectionPoseRoll",n[n.Attachments=423732329]="Attachments",n[n.AttachedFile=24999]="AttachedFile",n[n.FileDescription=18046]="FileDescription",n[n.FileName=18030]="FileName",n[n.FileMediaType=18016]="FileMediaType",n[n.FileData=18012]="FileData",n[n.FileUID=18094]="FileUID",n[n.Chapters=272869232]="Chapters",n[n.Tags=307544935]="Tags",n[n.Tag=29555]="Tag",n[n.Targets=25536]="Targets",n[n.TargetTypeValue=26826]="TargetTypeValue",n[n.TargetType=25546]="TargetType",n[n.TagTrackUID=25541]="TagTrackUID",n[n.TagEditionUID=25545]="TagEditionUID",n[n.TagChapterUID=25540]="TagChapterUID",n[n.TagAttachmentUID=25542]="TagAttachmentUID",n[n.SimpleTag=26568]="SimpleTag",n[n.TagName=17827]="TagName",n[n.TagLanguage=17530]="TagLanguage",n[n.TagString=17543]="TagString",n[n.TagBinary=17541]="TagBinary",n[n.ContentEncodings=28032]="ContentEncodings",n[n.ContentEncoding=25152]="ContentEncoding",n[n.ContentEncodingOrder=20529]="ContentEncodingOrder",n[n.ContentEncodingScope=20530]="ContentEncodingScope",n[n.ContentCompression=20532]="ContentCompression",n[n.ContentCompAlgo=16980]="ContentCompAlgo",n[n.ContentCompSettings=16981]="ContentCompSettings",n[n.ContentEncryption=20533]="ContentEncryption"})(Z||(Z={}));x_=[Z.EBML,Z.Segment],b_=[Z.SeekHead,Z.Info,Z.Cluster,Z.Tracks,Z.Cues,Z.Attachments,Z.Chapters,Z.Tags],dR=[...x_,...b_],Pl=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,Uh=n=>n<1n<<8n?1:n<1n<<16n?2:n<1n<<24n?3:n<1n<<32n?4:n<1n<<40n?5:n<1n<<48n?6:n<1n<<56n?7:8,kh=n=>n>=-64&&n<64?1:n>=-8192&&n<8192?2:n>=-(1<<20)&&n<1<<20?3:n>=-(1<<27)&&n<1<<27?4:n>=-(2**34)&&n<2**34?5:6,Gi=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML varint size not supported "+n)},Il=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}writeByte(e){this.helperView.setUint8(0,e),this.writer.write(this.helper.subarray(0,1))}writeFloat32(e){this.helperView.setFloat32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeFloat64(e){this.helperView.setFloat64(0,e,!1),this.writer.write(this.helper)}writeUnsignedInt(e,t=Pl(e)){let i=0;switch(t){case 6:this.helperView.setUint8(i++,e/2**40|0);case 5:this.helperView.setUint8(i++,e/2**32|0);case 4:this.helperView.setUint8(i++,e>>24);case 3:this.helperView.setUint8(i++,e>>16);case 2:this.helperView.setUint8(i++,e>>8);case 1:this.helperView.setUint8(i++,e);break;default:throw new Error("Bad unsigned int size "+t)}this.writer.write(this.helper.subarray(0,i))}writeUnsignedBigInt(e,t=Uh(e)){let i=0;for(let r=t-1;r>=0;r--)this.helperView.setUint8(i++,Number(e>>BigInt(r*8)&0xffn));this.writer.write(this.helper.subarray(0,i))}writeSignedInt(e,t=kh(e)){e<0&&(e+=2**(t*8)),this.writeUnsignedInt(e,t)}writeVarInt(e,t=Gi(e)){if(e>=2**(7*t)-1)throw new Error(`EBML variable-size integer ${e} doesn't fit into ${t} bytes.`);let i=0;switch(t){case 1:this.helperView.setUint8(i++,128|e);break;case 2:this.helperView.setUint8(i++,64|e>>8),this.helperView.setUint8(i++,e);break;case 3:this.helperView.setUint8(i++,32|e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 4:this.helperView.setUint8(i++,16|e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 5:this.helperView.setUint8(i++,8|e/2**32&7),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 6:this.helperView.setUint8(i++,4|e/2**40&3),this.helperView.setUint8(i++,e/2**32|0),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;default:throw new Error("Bad EBML varint size "+t)}this.writer.write(this.helper.subarray(0,i))}writeAsciiString(e){this.writer.write(new Uint8Array(e.split("").map(t=>t.charCodeAt(0))))}writeEBML(e){if(e!==null)if(e instanceof Uint8Array)this.writer.write(e);else if(Array.isArray(e))for(let t of e)this.writeEBML(t);else if(this.offsets.set(e,this.writer.getPos()),this.writeUnsignedInt(e.id),Array.isArray(e.data))if(e.size===void 0)this.writeVarInt(zh(e.data)),this.dataOffsets.set(e,this.writer.getPos()),this.writeEBML(e.data);else{let t=this.writer.getPos(),i=e.size===-1?1:e.size;e.size===-1?this.writeByte(255):this.writer.seek(this.writer.getPos()+i);let r=this.writer.getPos();if(this.dataOffsets.set(e,r),this.writeEBML(e.data),e.size!==-1){let s=this.writer.getPos()-r,o=this.writer.getPos();this.writer.seek(t),this.writeVarInt(s,i),this.writer.seek(o)}}else if(typeof e.data=="number"){let t=e.size??Pl(e.data);this.writeVarInt(t),this.writeUnsignedInt(e.data,t)}else if(typeof e.data=="bigint"){let t=e.size??Uh(e.data);this.writeVarInt(t),this.writeUnsignedBigInt(e.data,t)}else if(typeof e.data=="string")this.writeVarInt(e.data.length),this.writeAsciiString(e.data);else if(e.data instanceof Uint8Array)this.writeVarInt(e.data.byteLength,e.size),this.writer.write(e.data);else if(e.data instanceof Jn)this.writeVarInt(4),this.writeFloat32(e.data.value);else if(e.data instanceof pr)this.writeVarInt(8),this.writeFloat64(e.data.value);else if(e.data instanceof as){let t=e.size??kh(e.data.value);this.writeVarInt(t),this.writeSignedInt(e.data.value,t)}else if(e.data instanceof dn){let t=ht.encode(e.data.value);this.writeVarInt(t.length),this.writer.write(t)}else gt(e.data)}},zh=n=>{if(n===null)return 0;if(n instanceof Uint8Array)return n.byteLength;if(Array.isArray(n))return n.reduce((i,r)=>i+zh(r),0);let e,t;return Array.isArray(n.data)?(e=zh(n.data),t=n.size===void 0?Gi(e):n.size===-1?1:n.size):typeof n.data=="number"?(e=n.size??Pl(n.data),t=Gi(e)):typeof n.data=="bigint"?(e=n.size??Uh(n.data),t=Gi(e)):typeof n.data=="string"?(e=n.data.length,t=Gi(e)):n.data instanceof Uint8Array?(e=n.data.byteLength,t=n.size??Gi(e)):n.data instanceof Jn?(e=4,t=1):n.data instanceof pr?(e=8,t=1):n.data instanceof as?(e=n.size??kh(n.data.value),t=Gi(e)):(N(n.data instanceof dn),e=ht.encode(n.data.value).length,t=Gi(e)),Pl(n.id)+t+e},Hm=Date.UTC(2001,0,1),__=8,fR=2*__,Wm={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"}});var qm,Xm=_e(()=>{qm=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isWebM?"webm":"x-matroska");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings.filter(Boolean))];t+=`; codecs="${i.join(", ")}"`}return t}});var w_,v_,$m,Ym,Eo,Qn,Bl,S_,bi,A_,M_,Ao,jm,Zm,ls,Mo,Km,Ll,Vh,Jm,T_,Co,Qm,E_,C_,R_,Fl,qi,rn,Pn,mr,e0,t0,To,n0,P_,i0,Ro=_e(()=>{pt();yi();w_=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},v_=(function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i});xm();$m=-1/0,Ym=-1/0,Eo=null;typeof FinalizationRegistry<"u"&&(Eo=new FinalizationRegistry(n=>{let e=performance.now();n.type==="video"?(e-$m>=1e3&&(Xe._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),$m=e),typeof VideoFrame<"u"&&n.data instanceof VideoFrame&&n.data.close()):(e-Ym>=1e3&&(Xe._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),Ym=e),typeof AudioData<"u"&&n.data instanceof AudioData&&n.data.close())}));Qn=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},Bl=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],S_=new Set(Bl),bi=class n{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(Zn*this.timestamp)}get microsecondDuration(){return Math.trunc(Zn*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,t){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.format===void 0||!S_.has(t.format))throw new TypeError("init.format must be one of: "+Bl.join(", "));if(!Number.isInteger(t.codedWidth)||t.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(t.codedHeight)||t.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let o of t.layout){if(!o||typeof o!="object"||Array.isArray(o))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(o.offset)||o.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(o.stride)||o.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let s=Co(t.format).length;if(t.layout.length!==s)throw new TypeError(`init.layout must have ${s} entries for format ${t.format}.`)}if(t.visibleRect!==void 0&&Vh(t.visibleRect),t.displayWidth!==void 0&&(!Number.isInteger(t.displayWidth)||t.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(t.displayHeight!==void 0&&(!Number.isInteger(t.displayHeight)||t.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(t.displayWidth!==void 0!=(t.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=t.format,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0;let i=t.layout??T_(t.format,t.codedWidth,t.codedHeight),r=t.colorSpace??null;r===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?r={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:r={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:t.visibleRect?.left??0,top:t.visibleRect?.top??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},t.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?t.displayWidth:t.displayHeight,this.squarePixelHeight=this.rotation%180===0?t.displayHeight:t.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=t._doNotCopy?qe(e):qe(e).slice(),this._layout=i,this.colorSpace=new ls(r)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(t?.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t?.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(t?.timestamp!==void 0&&!Number.isFinite(t?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(t?.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");t?.visibleRect!==void 0&&Vh(t.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=t?.rotation??0,this.flip=t?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=t?.timestamp??e.timestamp/1e6,this.duration=t?.duration??(e.duration??0)/1e6;let{primaries:i,transfer:r,matrix:s,fullRange:o}=e.colorSpace;this.colorSpace=new ls({primaries:i!==null&&i in Tn?i:null,transfer:r!==null&&r in En?r:null,matrix:s!==null&&s in Cn?s:null,fullRange:o})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.visibleRect!==void 0&&Vh(t.visibleRect),typeof VideoFrame<"u")return new n(new VideoFrame(e,{timestamp:Math.trunc(t.timestamp*Zn),duration:Math.trunc((t.duration??0)*Zn)||void 0,visibleRect:t.visibleRect&&{x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height}}),t);let i=0,r=0;if("naturalWidth"in e?(i=e.naturalWidth,r=e.naturalHeight):"videoWidth"in e?(i=e.videoWidth,r=e.videoHeight):"width"in e&&(i=Number(e.width),r=Number(e.height)),!i||!r)throw new TypeError("Could not determine dimensions.");let s=t.visibleRect??{left:0,top:0,width:i,height:r},o=new OffscreenCanvas(s.width,s.height),a=o.getContext("2d",{alpha:Wi(),willReadFrequently:!0});if(!a)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");a.drawImage(e,-s.left,-s.top),this._data=o,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:s.width,height:s.height},this.squarePixelWidth=s.width,this.squarePixelHeight=s.height,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=new ls({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Qn){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!Bl.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=t?.encodeOptions??{},this.pixelAspectRatio=ts({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),Eo?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return N(this._data!==null),this._data instanceof Qn?new n(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):Mo(this._data)?new n(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(N(this._layout),new n(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new n(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(Eo?.unregister(this),this._data instanceof Qn?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Mo(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(Jm(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return Mo(this._data)?this._data.allocationSize(e):Qm(this,e).allocationSize}async copyTo(e,t={}){if(!Jr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(Jm(t),this._closed)throw new Error("VideoSample is closed.");if((t.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(N(this._data!==null),Mo(this._data))return this._data.copyTo(e,t);if(t.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(t.format))if(this._data instanceof Qn){let c={stack:[],error:void 0,hasError:!1};try{let u=w_(c,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},t.colorSpace??"srgb"),!1);if(!(u instanceof n))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,t)}catch(u){c.error=u,c.hasError=!0}finally{v_(c)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let c=this.toVideoFrame();try{return await c.copyTo(e,t)}finally{c.close()}}let i=Qm(this,t);N(this.format);let r=qe(e);if(r.byteLength<i.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${i.allocationSize}, Available: ${r.byteLength}`);let s=Co(this.format),o;if(this._data instanceof Qn){let c=this._data.getDataPlanes();if(nn(c)&&(c=await c),!Array.isArray(c)||c.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');o=c}else if(this._data instanceof Uint8Array)N(this._layout),N(this._layout.length===s.length),o=this._layout.map((c,u)=>{let d=Math.ceil((this.visibleRect.top+this.visibleRect.height)/s[u].heightDivisor);return{data:this._data.subarray(c.offset,c.offset+c.stride*d),stride:c.stride}});else{let u=this._data.getContext("2d");N(u);let d=u.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:qe(d.data),stride:4*this.codedWidth}]}let a=[],l=s.length;for(let c=0;c<l;c++){let u=i.computedLayouts[c],d=o[c].stride,h=o[c].data,f=u.sourceTop*d;f+=u.sourceLeftBytes;let p=u.destinationOffset,g=u.sourceWidthBytes,m={offset:p,stride:u.destinationStride};for(let y=0;y<u.sourceHeight;y++){if(f+g>h.byteLength)throw new Error("Source buffer OOB read.");if(p+g>r.byteLength)throw new Error("Destination buffer OOB write.");let S=h.subarray(f,f+g);r.set(S,p),f+=d,p+=u.destinationStride}a.push(m)}if(t.format!==void 0){let c=this.format.startsWith("RGB")!==t.format.startsWith("RGB"),u=this.format.includes("X")&&t.format.includes("A");if(c||u){let d=i.computedLayouts[0];for(let h=0;h<d.sourceHeight;h++){let f=d.destinationOffset+h*d.destinationStride,p=f+d.sourceWidthBytes;for(let g=f;g<p;g+=4){if(c){let m=r[g],y=r[g+2];r[g]=y,r[g+2]=m}u&&(r[g+3]=255)}}}}return a}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");N(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Qn){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let t=this._data.getDataPlanes();if(nn(t))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let i=t.reduce((a,l)=>a+l.data.byteLength,0),r=new Uint8Array(i),s=0,o=[];for(let a of t)r.set(a.data,s),o.push(s),s+=a.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((a,l)=>({offset:o[l],stride:a.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return Mo(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(N(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,i,r,s,o,a,l,c){let u=0,d=0,h=this.displayWidth,f=this.displayHeight,p=0,g=0,m=this.displayWidth,y=this.displayHeight;if(o!==void 0?(u=t,d=i,h=r,f=s,p=o,g=a,l!==void 0?(m=l,y=c):(m=h,y=f)):(p=t,g=i,r!==void 0&&(m=r,y=s)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(d))throw new TypeError("sy must be a number.");if(!Number.isFinite(h)||h<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(p))throw new TypeError("dx must be a number.");if(!Number.isFinite(g))throw new TypeError("dy must be a number.");if(!Number.isFinite(m)||m<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(y)||y<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:d,sWidth:h,sHeight:f}=this._unmapSourceRegion(u,d,h,f,this.rotation,this.flip));let S=this.toCanvasImageSource();e.save();let b=p+m/2,v=g+y/2;e.translate(b,v),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let E=this.rotation%180===0?1:m/y;e.scale(1/E,E),e.drawImage(S,u,d,h,f,-m/2,-y/2,m,y),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(t.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");t.crop!==void 0&&Ll(t.crop,"options.");let i=e.canvas.width,r=e.canvas.height,s=t.rotation??this.rotation,o=t.flip??this.flip,[a,l]=s%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=t.crop;c&&(c=Km(c,a,l));let u,d,h,f,{sx:p,sy:g,sWidth:m,sHeight:y}=this._unmapSourceRegion(c?.left??0,c?.top??0,c?.width??a,c?.height??l,s,o);if(t.fit==="fill")u=0,d=0,h=i,f=r;else{let[v,E]=c?[c.width,c.height]:[a,l],M=t.fit==="contain"?Math.min(i/v,r/E):Math.max(i/v,r/E);h=v*M,f=E*M,u=(i-h)/2,d=(r-f)/2}let S=this.toCanvasImageSource();e.save();let b=s%180===0?1:h/f;e.translate(i/2,r/2),o&&e.scale(-1,1),e.rotate(s*Math.PI/180),e.scale(1/b,b),e.translate(-i/2,-r/2),e.drawImage(S,p,g,m,y,u,d,h,f),e.restore()}_unmapSourceRegion(e,t,i,r,s,o){return o&&(e=(s%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-i),s===90?[e,t,i,r]=[t,this.squarePixelHeight-e-i,r,i]:s===180?[e,t]=[this.squarePixelWidth-e-i,this.squarePixelHeight-t-r]:s===270&&([e,t,i,r]=[this.squarePixelWidth-t-r,e,r,i]),{sx:e,sy:t,sWidth:i,sHeight:r}}_drawWithFitAndMipmapping(e,t,i){let r=e.width,s=e.height,[o,a]=i.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=i.crop?i.crop.width:o,c=i.crop?i.crop.height:a,u=0;2*r<l&&2*s<c&&(u=Math.floor(Math.log2(Math.min(l/r,c/s))));let d=r*2**u,h=s*2**u,{canvas:f,context:p,isNew:g}=u>0?Zm(d,h):{canvas:e,context:t,isNew:i.targetIsFresh};p.imageSmoothingQuality="high",i.fillBlack?(p.fillStyle="black",p.fillRect(0,0,d,h)):g||p.clearRect(0,0,d,h),this.drawWithFit(p,{fit:i.fit,rotation:i.rotation,flip:i.flip,crop:i.crop}),p.globalCompositeOperation="copy";for(let m=u;m>1;m--){let y=r*2**m,S=s*2**m;p.drawImage(f,0,0,y,S,0,0,y/2,S/2)}p.globalCompositeOperation="source-over",u>0&&(t.imageSmoothingQuality="high",t.globalCompositeOperation="copy",t.drawImage(f,0,0,2*r,2*s,0,0,r,s),t.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(N(this._data!==null),this._data instanceof Qn||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&Ll(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:t,flip:i}=am(this.rotation,this.flip,e.rotate??0,e.flip??!1),[r,s]=t%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=e.crop;o&&(o=Km(o,r,s));let a=o?o.width:r,l=o?o.height:s,c=a/l,u,d;e.width!==void 0&&e.height===void 0?(u=e.width,d=u/c):e.width===void 0&&e.height!==void 0?(d=e.height,u=d*c):e.width!==void 0&&e.height!==void 0?(u=e.width,d=e.height):(u=a,d=l),u=Sl(u,e.roundDimensionsTo??1),d=Sl(d,e.roundDimensionsTo??1);let h={width:u,height:d,fit:e.fit??"fill",rotation:t,flip:i,crop:o??{left:0,top:0,width:r,height:s},alpha:e.alpha??"keep"};for(let m of A_){let y=m(this,h);if(nn(y)&&(y=await y),y!==null)return y}let{canvas:f,context:p,isNew:g}=Zm(h.width,h.height);return this._drawWithFitAndMipmapping(f,p,{fit:h.fit,rotation:h.rotation,flip:h.flip,crop:h.crop,targetIsFresh:g,fillBlack:h.alpha==="discard"}),new n(f,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},A_=[],M_=3,Ao=[],jm=0,Zm=(n,e)=>{for(let r of Ao)if(r.canvas.width===n&&r.canvas.height===e)return r.age=jm++,{canvas:r.canvas,context:r.context,isNew:!1};let t;if(typeof OffscreenCanvas<"u")t=new OffscreenCanvas(n,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");t=document.createElement("canvas"),t.width=n,t.height=e}let i=t.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!i)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return Ao.length>=M_&&Ao.splice(bm(Ao,r=>r.age),1),Ao.push({canvas:t,context:i,age:jm++}),{canvas:t,context:i,isNew:!0}},ls=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let t=Object.keys(Tn);if(e.primaries!=null&&!t.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);let i=Object.keys(En);if(e.transfer!=null&&!i.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${i.join(", ")}.`);let r=Object.keys(Cn);if(e.matrix!=null&&!r.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},Mo=n=>typeof VideoFrame<"u"&&n instanceof VideoFrame,Km=(n,e,t)=>{let i=Math.min(n.left,e),r=Math.min(n.top,t),s=Math.min(n.width,e-i),o=Math.min(n.height,t-r);return N(s>=0),N(o>=0),{left:i,top:r,width:s,height:o}},Ll=(n,e)=>{if(!n||typeof n!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},Vh=n=>{if(_m(n,"init.visibleRect"),n.width===0||n.height===0)throw new TypeError("init.visibleRect must not be empty.")},Jm=n=>{if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(n.colorSpace!==void 0&&!["display-p3","srgb"].includes(n.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(n.format!==void 0&&typeof n.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(n.layout!==void 0){if(!Array.isArray(n.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of n.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(n.rect!==void 0){if(!n.rect||typeof n.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(n.rect.x!==void 0&&(!Number.isInteger(n.rect.x)||n.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(n.rect.y!==void 0&&(!Number.isInteger(n.rect.y)||n.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(n.rect.width!==void 0&&(!Number.isInteger(n.rect.width)||n.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(n.rect.height!==void 0&&(!Number.isInteger(n.rect.height)||n.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},T_=(n,e,t)=>{let i=Co(n),r=[],s=0;for(let o of i){let a=Math.ceil(e/o.widthDivisor),l=Math.ceil(t/o.heightDivisor),c=a*o.sampleBytes,u=c*l;r.push({offset:s,stride:c}),s+=u}return r},Co=n=>{let e=(t,i,r,s,o)=>{let a=[{sampleBytes:t,widthDivisor:1,heightDivisor:1},{sampleBytes:i,widthDivisor:r,heightDivisor:s},{sampleBytes:i,widthDivisor:r,heightDivisor:s}];return o&&a.push({sampleBytes:t,widthDivisor:1,heightDivisor:1}),a};switch(n){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:gt(n),N(!1)}},Qm=(n,e)=>{let t={x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height},i=e.rect,r=E_(t,i,n.visibleRect.left+n.visibleRect.width,n.visibleRect.top+n.visibleRect.height,n.format),s=e.layout,o;if(!e.format||e.format===n.format)o=n.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))o=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return R_(r,o,s)},E_=(n,e,t,i,r)=>{let s={...n};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>t)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>i)throw new TypeError("visibleRect exceeds codedHeight.");s.x=e.x||0,s.y=e.y||0,s.width=e.width||0,s.height=e.height||0}if(!C_(r,s))throw new TypeError("visibleRect alignment is invalid for the format.");return s},C_=(n,e)=>{if(n===null)return!0;let t=Co(n);for(let i=0;i<t.length;i++){let r=t[i],s=r.widthDivisor,o=r.heightDivisor;if((e.x||0)%s!==0||(e.y||0)%o!==0)return!1}return!0},R_=(n,e,t)=>{let i=Co(e),r=i.length;if(t!==void 0&&t.length!==r)throw new TypeError(`Layout must have ${r} planes.`);let s=0,o=[],a=[];for(let l=0;l<r;l++){let c=i[l],u=c.sampleBytes,d=c.widthDivisor,h=c.heightDivisor,f={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(f.sourceTop=Math.ceil(Math.trunc(n.y||0)/h),f.sourceHeight=Math.ceil(Math.trunc(n.height||0)/h),f.sourceLeftBytes=Math.floor(Math.trunc(n.x||0)/d)*u,f.sourceWidthBytes=Math.ceil(Math.trunc(n.width||0)/d)*u,t!==void 0){let m=t[l];if(m.stride<f.sourceWidthBytes)throw new TypeError(`Stride for plane ${l} is too small.`);f.destinationOffset=m.offset,f.destinationStride=m.stride}else f.destinationOffset=s,f.destinationStride=f.sourceWidthBytes;let g=f.destinationStride*f.sourceHeight+f.destinationOffset;if(g>4294967295)throw new TypeError("Allocation size exceeds limit.");a.push(g),s=Math.max(s,g);for(let m=0;m<l;m++){let y=o[m];if(!(a[l]<=y.destinationOffset||a[m]<=f.destinationOffset))throw new TypeError("Planes overlap.")}o.push(f)}return{allocationSize:s,computedLayouts:o}},Fl=new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]),qi=class{constructor(){this._referenceCount=0}},rn=class n{get microsecondTimestamp(){return Math.trunc(Zn*this.timestamp)}get microsecondDuration(){return Math.trunc(Zn*this.duration)}constructor(e){if(this._closed=!1,To(e)){if(e.format===null)throw new TypeError("AudioData with null format is not supported.");this._data=e,this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=e.numberOfFrames,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp/1e6,this.duration=e.numberOfFrames/e.sampleRate}else if(e instanceof qi){if(this.format=e.getFormat(),!Fl.has(this.format))throw new TypeError("getFormat() must return an AudioSampleFormat.");if(this.sampleRate=e.getSampleRate(),!Number.isInteger(this.sampleRate)||this.sampleRate<=0)throw new TypeError("getSampleRate() must return a positive integer.");if(this.numberOfFrames=e.getNumberOfFrames(),!Number.isInteger(this.numberOfFrames)||this.numberOfFrames<0)throw new TypeError("getNumberOfFrames() must return a non-negative integer.");if(this.numberOfChannels=e.getNumberOfChannels(),!Number.isInteger(this.numberOfChannels)||this.numberOfChannels<=0)throw new TypeError("getNumberOfChannels() must return a positive integer.");if(this.timestamp=e.getTimestamp(),!Number.isFinite(this.timestamp))throw new TypeError("getTimestamp() must return a finite number.");this.duration=this.numberOfFrames/this.sampleRate,this._data=e,e._referenceCount++}else{if(!e||typeof e!="object")throw new TypeError("Invalid AudioDataInit: must be an object.");if(!Fl.has(e.format))throw new TypeError("Invalid AudioDataInit: invalid format.");if(!Number.isFinite(e.sampleRate)||e.sampleRate<=0)throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");if(!Number.isInteger(e.numberOfChannels)||e.numberOfChannels<=0)throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");if(!Number.isFinite(e?.timestamp))throw new TypeError("init.timestamp must be a number.");let t=e.data.byteLength/(Pn(e.format)*e.numberOfChannels);if(!Number.isInteger(t))throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=t,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp,this.duration=t/e.sampleRate;let i;if(e.data instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e.data instanceof SharedArrayBuffer)i=new Uint8Array(e.data);else if(ArrayBuffer.isView(e.data))i=new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength);else throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");let r=this.numberOfFrames*this.numberOfChannels*Pn(this.format);if(i.byteLength<r)throw new TypeError("Invalid AudioDataInit: insufficient data size.");this._data=e._doNotCopy?i:i.slice()}Eo?.register(this,{type:"audio",data:this._data},this)}allocationSize(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(e.planeIndex)||e.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(e.format!==void 0&&!Fl.has(e.format))throw new TypeError("Invalid format.");if(e.frameOffset!==void 0&&(!Number.isInteger(e.frameOffset)||e.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(e.frameCount!==void 0&&(!Number.isInteger(e.frameCount)||e.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let t=e.format??this.format,i=e.frameOffset??0;if(i>0&&i>=this.numberOfFrames)throw new RangeError("frameOffset out of range");let r=e.frameCount!==void 0?e.frameCount:this.numberOfFrames-i;if(r>this.numberOfFrames-i)throw new RangeError("frameCount out of range");let s=Pn(t),o=mr(t);if(o&&e.planeIndex>=this.numberOfChannels)throw new RangeError("planeIndex out of range");if(!o&&e.planeIndex!==0)throw new RangeError("planeIndex out of range");return(o?r:r*this.numberOfChannels)*s}copyTo(e,t){if(!Jr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(t.planeIndex)||t.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(t.format!==void 0&&!Fl.has(t.format))throw new TypeError("Invalid format.");if(t.frameOffset!==void 0&&(!Number.isInteger(t.frameOffset)||t.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(t.frameCount!==void 0&&(!Number.isInteger(t.frameCount)||t.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let{format:i,frameCount:r,frameOffset:s}=t,{planeIndex:o}=t,a=this.format,l=i??this.format;if(!l)throw new Error("Destination format not determined");let c=this.numberOfFrames,u=this.numberOfChannels,d=s??0;if(d>0&&d>=c)throw new RangeError("frameOffset out of range");let h=r!==void 0?r:c-d;if(h>c-d)throw new RangeError("frameCount out of range");let f=Pn(l),p=mr(l);if(p&&o>=u)throw new RangeError("planeIndex out of range");if(!p&&o!==0)throw new RangeError("planeIndex out of range");let m=(p?h:h*u)*f;if(e.byteLength<m)throw new RangeError("Destination buffer is too small");let y=mt(e),S=t0(l);if(To(this._data))if(gi()&&u>2&&l!==a){P_(this._data,y,a,l,u,o,d,h);return}else try{this._data.copyTo(e,{planeIndex:o,frameOffset:d,frameCount:h,format:l});return}catch(_){if(l==="f32-planar")throw _;a="f32-planar"}let b=e0(a),v=Pn(a),E=mr(a),M;if(this._data instanceof qi){let _=w=>{let L=this._data.getDataPlane(w);if(!(L instanceof Uint8Array))throw new TypeError("getDataPlane() must return a Uint8Array.");let z=c*v*(E?1:u);if(L.byteLength!==z)throw new TypeError(`Data plane ${w} has invalid size. Expected exactly ${z} bytes, got ${L.byteLength} bytes.`);return L};if(E)if(p)M=_(o),o=0;else{M=new Uint8Array(c*v*u);for(let w=0;w<u;w++){let L=_(w);M.set(L,w*c*v)}}else M=_(0)}else if(this._data instanceof Uint8Array)M=this._data;else if(N(a==="f32-planar"),p)M=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:o})),this._data.copyTo(M,{format:"f32-planar",planeIndex:o}),o=0;else{M=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:0})*u);for(let _=0;_<u;_++)this._data.copyTo(M.subarray(_*c*v,(_+1)*c*v),{format:"f32-planar",planeIndex:_})}let C=mt(M);for(let _=0;_<h;_++)if(p){let w=_*f,L;E?L=(o*c+(_+d))*v:L=((_+d)*u+o)*v;let z=b(C,L);S(y,w,z)}else for(let w=0;w<u;w++){let z=(_*u+w)*f,D;E?D=(w*c+(_+d))*v:D=((_+d)*u+w)*v;let A=b(C,D);S(y,z,A)}}clone(){if(this._closed)throw new Error("AudioSample is closed.");if(this._data instanceof qi){let e=new n(this._data);return e.setTimestamp(this.timestamp),e}else if(To(this._data)){let e=new n(this._data.clone());return e.setTimestamp(this.timestamp),e}else return new n({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp,data:this._data,_doNotCopy:!0})}trim(e,t=this.numberOfFrames){if(!Number.isInteger(e)||e<0)throw new TypeError("startFrame must be a non-negative integer.");if(!Number.isInteger(t)||t<0)throw new TypeError("endFrame must be a non-negative integer.");if(e>this.numberOfFrames)throw new RangeError("startFrame out of range.");if(t>this.numberOfFrames)throw new RangeError("endFrame out of range.");if(t<e)throw new RangeError("endFrame must not be less than startFrame.");if(this._closed)throw new Error("AudioSample is closed.");let i=t-e,r=Pn(this.format),s;if(mr(this.format)){let o=i*r;if(s=new Uint8Array(o*this.numberOfChannels),i>0)for(let a=0;a<this.numberOfChannels;a++)this.copyTo(s.subarray(a*o,(a+1)*o),{planeIndex:a,format:this.format,frameOffset:e,frameCount:i})}else s=new Uint8Array(i*this.numberOfChannels*r),i>0&&this.copyTo(s,{planeIndex:0,format:this.format,frameOffset:e,frameCount:i});return new n({data:s,format:this.format,sampleRate:this.sampleRate,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp+e/this.sampleRate,_doNotCopy:!0})}close(){this._closed||(Eo?.unregister(this),this._data instanceof qi?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):To(this._data)?this._data.close():this._data=new Uint8Array(0),this._closed=!0)}toAudioData(){if(this._closed)throw new Error("AudioSample is closed.");return this._data instanceof qi?this._createAudioDataFromData():To(this._data)?this._data.timestamp===this.microsecondTimestamp?this._data.clone():this._createAudioDataFromData():new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:this._data.buffer instanceof ArrayBuffer?this._data:this._data.slice()})}_createAudioDataFromData(){if(mr(this.format)){let e=this.allocationSize({planeIndex:0,format:this.format}),t=new ArrayBuffer(e*this.numberOfChannels);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(new Uint8Array(t,i*e,e),{planeIndex:i,format:this.format});return new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:t})}else{let e=new ArrayBuffer(this.allocationSize({planeIndex:0,format:this.format}));return this.copyTo(e,{planeIndex:0,format:this.format}),new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:e})}}toAudioBuffer(){if(this._closed)throw new Error("AudioSample is closed.");let e=new AudioBuffer({numberOfChannels:this.numberOfChannels,length:this.numberOfFrames,sampleRate:this.sampleRate}),t=new Float32Array(this.allocationSize({planeIndex:0,format:"f32-planar"})/4);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(t,{planeIndex:i,format:"f32-planar"}),e.copyToChannel(t,i);return e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}[Symbol.dispose](){this.close()}static*_fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(i/r),l=0,c=o;for(;c>0;){let u=Math.min(a,c),d=new Float32Array(r*u);for(let h=0;h<r;h++)e.copyFromChannel(d.subarray(h*u,(h+1)*u),h,l);yield new n({format:"f32-planar",sampleRate:s,numberOfFrames:u,numberOfChannels:r,timestamp:t+l/s,data:d,_doNotCopy:!0}),l+=u,c-=u}}static fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(i/r),l=0,c=o,u=[];for(;c>0;){let d=Math.min(a,c),h=new Float32Array(r*d);for(let p=0;p<r;p++)e.copyFromChannel(h.subarray(p*d,(p+1)*d),p,l);let f=new n({format:"f32-planar",sampleRate:s,numberOfFrames:d,numberOfChannels:r,timestamp:t+l/s,data:h,_doNotCopy:!0});u.push(f),l+=d,c-=d}return u}},Pn=n=>{switch(n){case"u8":case"u8-planar":return 1;case"s16":case"s16-planar":return 2;case"s32":case"s32-planar":return 4;case"f32":case"f32-planar":return 4;default:throw new Error("Unknown AudioSampleFormat")}},mr=n=>{switch(n){case"u8-planar":case"s16-planar":case"s32-planar":case"f32-planar":return!0;default:return!1}},e0=n=>{switch(n){case"u8":case"u8-planar":return(e,t)=>(e.getUint8(t)-128)/128;case"s16":case"s16-planar":return(e,t)=>e.getInt16(t,!0)/32768;case"s32":case"s32-planar":return(e,t)=>e.getInt32(t,!0)/2147483648;case"f32":case"f32-planar":return(e,t)=>e.getFloat32(t,!0)}},t0=n=>{switch(n){case"u8":case"u8-planar":return(e,t,i)=>e.setUint8(t,ft(Math.round(i*128)+128,0,255));case"s16":case"s16-planar":return(e,t,i)=>e.setInt16(t,ft(Math.round(i*32768),-32768,32767),!0);case"s32":case"s32-planar":return(e,t,i)=>e.setInt32(t,ft(Math.round(i*2147483648),-2147483648,2147483647),!0);case"f32":case"f32-planar":return(e,t,i)=>e.setFloat32(t,i,!0)}},To=n=>typeof AudioData<"u"&&n instanceof AudioData,n0=n=>{switch(n){case"u8-planar":return"u8";case"s16-planar":return"s16";case"s32-planar":return"s32";case"f32-planar":return"f32";default:return n}},P_=(n,e,t,i,r,s,o,a)=>{let l=e0(t),c=t0(i),u=Pn(t),d=Pn(i),h=mr(t);if(mr(i))if(h){let p=new ArrayBuffer(a*u),g=mt(p);n.copyTo(p,{planeIndex:s,frameOffset:o,frameCount:a,format:t});for(let m=0;m<a;m++){let y=m*u,S=m*d,b=l(g,y);c(e,S,b)}}else{let p=new ArrayBuffer(a*r*u),g=mt(p);n.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let m=0;m<a;m++){let y=(m*r+s)*u,S=m*d,b=l(g,y);c(e,S,b)}}else if(h){let p=a*u,g=new ArrayBuffer(p),m=mt(g);for(let y=0;y<r;y++){n.copyTo(g,{planeIndex:y,frameOffset:o,frameCount:a,format:t});for(let S=0;S<a;S++){let b=S*u,v=(S*r+y)*d,E=l(m,b);c(e,v,E)}}}else{let p=new ArrayBuffer(a*r*u),g=mt(p);n.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let m=0;m<a;m++)for(let y=0;y<r;y++){let S=m*r+y,b=S*u,v=S*d,E=l(g,b);c(e,v,E)}}},i0=(n,e)=>{let t=n.allocationSize({format:e,planeIndex:0}),i=new ArrayBuffer(t);return n.copyTo(i,{format:e,planeIndex:0}),new rn({data:i,format:e,numberOfChannels:n.numberOfChannels,sampleRate:n.sampleRate,timestamp:n.timestamp,duration:n.duration,_doNotCopy:!0})}});var Dl,Ol,o0,a0,Wh,l0,c0,Gh,kt,r0,I_,Hh,s0,qh,Nl,Xh,Po,Ul=_e(()=>{_i();kl();pt();Ro();Dl=new Map,Ol=new Map,o0=n=>{if(!n||typeof n!="object")throw new TypeError("Encoding config must be an object.");if(!Xt.includes(n.codec))throw new TypeError(`Invalid video codec '${n.codec}'. Must be one of: ${Xt.join(", ")}.`);let e=n.bitrate;if(n.quality===void 0&&e===void 0)throw new TypeError("config.quality must be provided.");if(n.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(n.quality!==void 0&&!(n.quality instanceof kt))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof kt)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(n.keyFrameInterval!==void 0&&(!Number.isFinite(n.keyFrameInterval)||n.keyFrameInterval<0))throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");if(n.sizeChangeBehavior!==void 0&&!["deny","passThrough","fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");if(n.transform!==void 0){if(typeof n.transform!="object"||!n.transform)throw new TypeError("config.transform, when provided, must be an object.");if(n.transform.width!==void 0&&(!Number.isInteger(n.transform.width)||n.transform.width<=0))throw new TypeError("config.transform.width, when provided, must be a positive integer.");if(n.transform.height!==void 0&&(!Number.isInteger(n.transform.height)||n.transform.height<=0))throw new TypeError("config.transform.height, when provided, must be a positive integer.");if(n.transform.fit!==void 0&&!["fill","contain","cover"].includes(n.transform.fit))throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');if(n.transform.width!==void 0&&n.transform.height!==void 0&&n.transform.fit===void 0&&!["fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");if(n.transform.fit!==void 0&&["fill","contain","cover"].includes(n.sizeChangeBehavior)&&n.transform.fit!==n.sizeChangeBehavior)throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");if(n.transform.rotate!==void 0&&![0,90,180,270].includes(n.transform.rotate))throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");if(n.transform.flip!==void 0&&typeof n.transform.flip!="boolean")throw new TypeError("config.transform.flip, when provided, must be a boolean.");if(n.transform.crop!==void 0&&Ll(n.transform.crop,"config.transform."),n.transform.alpha!==void 0&&!["keep","discard"].includes(n.transform.alpha))throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");if(n.transform.process!==void 0&&typeof n.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.");if(n.transform.frameRate!==void 0&&(!Number.isFinite(n.transform.frameRate)||n.transform.frameRate<=0))throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");if(n.transform.force!==void 0&&typeof n.transform.force!="boolean")throw new TypeError("config.transform.force, when provided, must be a boolean.")}if(n.onEncodedPacket!==void 0&&typeof n.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(n.onEncoderConfig!==void 0&&typeof n.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(n.onEncodedSample!==void 0&&typeof n.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");a0(n.codec,n)},a0=(n,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");if(e.alpha!==void 0&&!["discard","keep"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.latencyMode!==void 0&&!["quality","realtime"].includes(e.latencyMode))throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Io(e.fullCodecString)!==n)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${n}).`);if(e.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(e.hardwareAcceleration))throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(e.scalabilityMode!==void 0&&typeof e.scalabilityMode!="string")throw new TypeError("scalabilityMode, when provided, must be a string.");if(e.contentHint!==void 0&&typeof e.contentHint!="string")throw new TypeError("contentHint, when provided, must be a string.")},Wh=n=>{let e=n.bitrateMode,t=n.quality._toVideoRateControl(n.codec,n.width,n.height,e),i=(s,o,a)=>({codec:n.fullCodecString??u0(n.codec,n.width,n.height,a,n.alpha==="keep"),width:n.width,height:n.height,displayWidth:n.squarePixelWidth,displayHeight:n.squarePixelHeight,bitrate:s,bitrateMode:o,alpha:n.alpha??"discard",framerate:n.framerate,latencyMode:n.latencyMode,hardwareAcceleration:n.hardwareAcceleration,scalabilityMode:n.scalabilityMode,contentHint:n.contentHint,...d0(n.codec)}),r=[];return t.quantizer!==null&&r.push({config:i(void 0,"quantizer",t.bitrate),quantizer:t.quantizer}),t.bitrateMode!=="quantizer"&&r.push({config:i(t.bitrate,t.bitrateMode,t.bitrate),quantizer:null}),N(r.length>0),r},l0=n=>{if(!n||typeof n!="object")throw new TypeError("Encoding config must be an object.");if(!In.includes(n.codec))throw new TypeError(`Invalid audio codec '${n.codec}'. Must be one of: ${In.join(", ")}.`);let e=n.bitrate;if(n.quality===void 0&&e===void 0&&!(yt.includes(n.codec)||n.codec==="flac"||n.codec==="truehd"))throw new TypeError("config.quality must be provided for compressed audio codecs.");if(n.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(n.quality!==void 0&&!(n.quality instanceof kt))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof kt)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(n.transform!==void 0){if(typeof n.transform!="object"||!n.transform)throw new TypeError("config.transform, when provided, must be an object.");if(n.transform.numberOfChannels!==void 0&&(!Number.isInteger(n.transform.numberOfChannels)||n.transform.numberOfChannels<=0))throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");if(n.transform.sampleRate!==void 0&&(!Number.isInteger(n.transform.sampleRate)||n.transform.sampleRate<=0))throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");if(n.transform.sampleFormat!==void 0&&!["u8","s16","s32","f32"].includes(n.transform.sampleFormat))throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");if(n.transform.process!==void 0&&typeof n.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.")}if(n.onEncodedPacket!==void 0&&typeof n.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(n.onEncoderConfig!==void 0&&typeof n.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(n.onEncodedSample!==void 0&&typeof n.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");c0(n.codec,n)},c0=(n,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Io(e.fullCodecString)!==n)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${n}).`)},Gh=n=>{let e=n.bitrateMode;return{codec:n.fullCodecString??h0(n.codec),numberOfChannels:n.numberOfChannels,sampleRate:n.sampleRate,bitrate:n.quality?._toAudioBitrate(n.codec,n.numberOfChannels),bitrateMode:n.quality?._bitrateMode??e,...zl(n.codec)}},kt=class{constructor(e){if((typeof e=="number"||typeof e=="string")&&(e={quality:e}),!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.bitrateMode!==void 0&&!["constant","variable"].includes(e.bitrateMode))throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");if("quality"in e){if(typeof e.quality=="string"?!Object.prototype.hasOwnProperty.call(r0,e.quality):typeof e.quality!="number"||Number.isNaN(e.quality))throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");if(e.preferBitrate!==void 0&&typeof e.preferBitrate!="boolean")throw new TypeError("options.preferBitrate, when provided, must be a boolean.");if("bitrate"in e||"quantizer"in e)throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");this._quality=typeof e.quality=="string"?r0[e.quality]:e.quality,this._preferBitrate=e.preferBitrate??!1,this._bitrate=void 0,this._quantizer=void 0}else{if(e.bitrate!==void 0&&(!Number.isInteger(e.bitrate)||e.bitrate<=0))throw new TypeError("options.bitrate, when provided, must be a positive integer.");if(e.quantizer!==void 0&&(!Number.isInteger(e.quantizer)||e.quantizer<0))throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");if(e.bitrate===void 0&&e.quantizer===void 0)throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");if("preferBitrate"in e)throw new TypeError("options.preferBitrate can only be combined with options.quality.");this._quality=void 0,this._preferBitrate=!1,this._bitrate=e.bitrate,this._quantizer=e.quantizer}this._bitrateMode=e.bitrateMode}_toVideoRateControl(e,t,i,r){let s=I_[e],o=null,a=this._bitrateMode??r??"variable";if(this._quantizer!==void 0){if(s)if(this._quantizer<s.min||this._quantizer>s.max){if(this._bitrate===void 0)throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${s.min} and ${s.max}.`)}else o=this._quantizer,this._bitrate===void 0&&(a="quantizer");else if(this._bitrate===void 0)throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)}else this._bitrate===void 0&&s&&!this._preferBitrate&&(N(this._quality!==void 0),o=ft(Math.round(cm(s.worst,s.best,this._quality)),s.min,s.max));let l;if(this._bitrate!==void 0)l=this._bitrate;else{let c=this._quality;c===void 0&&(N(o!==null&&s),c=ft((o-s.worst)/(s.best-s.worst),0,1)),l=s0(e,t,i,Hh(c))}return{quantizer:o,bitrate:l,bitrateMode:a}}_toVideoBitrate(e,t,i){return this._bitrate!==void 0?this._bitrate:(N(this._quality!==void 0),s0(e,t,i,Hh(this._quality)))}_toAudioBitrate(e,t){if(yt.includes(e)||e==="flac"||e==="truehd")return;if(this._bitrate!==void 0)return this._bitrate;if(this._quality===void 0)throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");let i=Hh(this._quality),s={aac:128e3,opus:64e3,mp3:16e4,vorbis:64e3,ac3:384e3,eac3:192e3,dts:768e3}[e];if(!s)throw new Error(`Unhandled codec: ${e}`);let o=s*i;return(e==="opus"||e==="vorbis")&&(o*=t/2),e==="aac"?o=[96e3,128e3,16e4,192e3].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l):e==="opus"||e==="vorbis"?o=Math.max(6e3,o):e==="mp3"&&(o=[8e3,16e3,24e3,32e3,4e4,48e3,64e3,8e4,96e3,112e3,128e3,16e4,192e3,224e3,256e3,32e4].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l)),Math.round(o/1e3)*1e3}},r0={"very-low":0,low:.25,medium:.5,high:.75,"very-high":1},I_={avc:{min:0,max:51,worst:41,best:16},hevc:{min:0,max:51,worst:41,best:16},vp9:(pm()??1/0)<145?{min:0,max:63,worst:52,best:20}:{min:0,max:255,worst:208,best:80},av1:{min:0,max:255,worst:208,best:80}},Hh=n=>.3*Math.exp(2.5538*n),s0=(n,e,t,i)=>{let r=e*t,s=1920*1080,o=3e6,a=Math.pow(r/s,.95),l=o*a,c={avc:1,hevc:.6,vp9:.6,av1:.4,vp8:1.2,prores:22e7/o},d=l*c[n]*i;return Math.ceil(d/1e3)*1e3},qh=(n,e)=>{if(n==="avc")return{avc:{quantizer:e}};if(n==="hevc")return{hevc:{quantizer:e}};if(n==="vp9")return{vp9:{quantizer:e}};if(n==="av1")return{av1:{quantizer:e}};N(!1)},Nl=async(n,e={})=>{let{width:t=1280,height:i=720,quality:r,bitrate:s,frameRate:o,...a}=e;if(!Xt.includes(n))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("width must be a positive integer.");if(!Number.isInteger(i)||i<=0)throw new TypeError("height must be a positive integer.");if(r!==void 0&&!(r instanceof kt))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof kt)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer or a quality.");if(o!==void 0&&(!Number.isFinite(o)||o<=0))throw new TypeError("frameRate, when provided, must be a finite positive number.");a0(n,a);let l=Po(r,s)??new kt("medium"),c;try{c=Wh({codec:n,width:t,height:i,quality:l,framerate:o,...a,alpha:"discard"})}catch{return!1}let u=JSON.stringify(c),d=Dl.get(u);if(d)return d;let h=(async()=>{for(let{config:p}of c)if(cs.some(g=>g.supports(n,p)))return!0;if(typeof VideoEncoder>"u"||(t%2===1||i%2===1)&&(n==="avc"||n==="hevc"))return!1;for(let{config:p,quantizer:g}of c){try{if(!(await VideoEncoder.isConfigSupported(p)).supported)continue}catch{continue}if(!Wi()||await new Promise(async y=>{let S=new VideoEncoder({output:()=>{},error:()=>y(!1)});try{S.configure(p);let b=new Uint8Array(t*i*4),v=new VideoFrame(b,{format:"RGBA",codedWidth:t,codedHeight:i,timestamp:0});S.encode(v,g!==null?qh(n,g):void 0),v.close(),await S.flush(),y(!0)}catch{y(!1)}finally{S.state!=="closed"&&S.close()}}))return!0}return!1})();return Dl.set(u,h),h},Xh=async(n,e={})=>{let{numberOfChannels:t=2,sampleRate:i=48e3,quality:r,bitrate:s,...o}=e;if(!In.includes(n))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("numberOfChannels must be a positive integer.");if(!Number.isInteger(i)||i<=0)throw new TypeError("sampleRate must be a positive integer.");if(r!==void 0&&!(r instanceof kt))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof kt)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer.");c0(n,o);let a=Po(r,s)??new kt("medium"),l=Gh({codec:n,numberOfChannels:t,sampleRate:i,quality:a,...o}),c=JSON.stringify(l),u=Ol.get(c);if(u)return u;let d=(async()=>{if(us.some(h=>h.supports(n,l))||yt.includes(n))return!0;if(typeof AudioEncoder>"u")return!1;try{return(await AudioEncoder.isConfigSupported(l)).supported===!0}catch{return!1}})();return Ol.set(c,d),d},Po=(n,e)=>{if(n!==void 0)return n;if(e!==void 0)return e instanceof kt?e:new kt({bitrate:e})}});var Vl,hs,cs,us,$h,kl=_e(()=>{Ul();yi();Vl=class{static supports(e,t){return!1}},hs=class{static supports(e,t){return!1}},cs=[],us=[],$h=n=>{if(n.prototype instanceof Vl){let e=n;if(cs.includes(e)){Xe._warn("Video encoder already registered.");return}cs.push(e),Dl.clear()}else if(n.prototype instanceof hs){let e=n;if(us.includes(e)){Xe._warn("Audio encoder already registered.");return}us.push(e),Ol.clear()}else throw new TypeError("Encoder must be a CustomVideoEncoder or CustomAudioEncoder.")}});var f0,p0,m0=_e(()=>{f0=n=>{let i=n>>2,r=4096,s=0,o=12,a=0;for(i<0&&(i=-i,s=128),i+=33,i>8191&&(i=8191);(i&r)!==r&&o>=5;)r>>=1,o--;return a=i>>o-4&15,~(s|o-5<<4|a)&255},p0=n=>{let t=2048,i=0,r=11,s=0,o=n>>3;for(o<0?o=-o-1:i=128,o>4095&&(o=4095);(o&t)!==t&&r>=5;)t>>=1,r--;return s=o>>(r===4?1:r-4)&15,(i|r-4<<4|s)^85}});var ti,Yh,Rl,xi,Nh,os=_e(()=>{pt();ti=class n{constructor(e,t,i,r,s){this.bytes=e,this.view=t,this.offset=i,this.start=r,this.end=s,this.bufferPos=r-i}static tempFromBytes(e){return new n(e,mt(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,t=this.end-e){if(e<this.start||e+t>this.end)throw new RangeError("Slicing outside of original slice.");return new n(this.bytes,this.view,this.offset,e,e+t)}},Yh=(n,e)=>{if(e<0||n.filePos<n.start||n.filePos+e>n.end)throw new RangeError(`Tried reading [${n.filePos}, ${n.filePos+e}), but slice is [${n.start}, ${n.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Rl=(n,e)=>{Yh(n,e);let t=n.bytes.subarray(n.bufferPos,n.bufferPos+e);return n.bufferPos+=e,t},xi=n=>(Yh(n,1),n.view.getUint8(n.bufferPos++)),Nh=n=>{Yh(n,2);let e=n.view.getUint16(n.bufferPos,!1);return n.bufferPos+=2,e}});var Xi,ds,fs,jh=_e(()=>{wo();ss();os();Xi=7,ds=9,fs=n=>{let e=n.filePos;if(n.remainingLength<Xi)return null;let t=Rl(n,Xi),i=new $e(t);if(i.readBits(12)!==4095||(i.skipBits(1),i.readBits(2)!==0))return null;let o=i.readBits(1),a=i.readBits(2)+1,l=i.readBits(4);if(l>=Kn.length)return null;i.skipBits(1);let c=i.readBits(3);i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let u=i.readBits(13);i.skipBits(11);let d=i.readBits(2)+1;if(d!==1)return null;let h=null;if(o===0){if(n.remainingLength<2)return null;h=Nh(n)}return u<n.filePos-e?null:{objectType:a,samplingFrequencyIndex:l,channelConfiguration:c,frameLength:u,numberOfAacFrames:d,crcCheck:h,startPos:e}}});var wi,zt,ps,v0,B_,S0,Hl,WR,A0,Wl,Gl,Zh,Kh,M0,T0,g0,L_,E0,C0,ql,D_,O_,N_,U_,k_,z_,y0,R0,x0,V_,P0,I0,F0,B0,Xl,H_,L0,D0,O0,b0,N0,GR,qR,XR,U0,k0,z0,W_,G_,q_,_0,X_,$_,Y_,j_,Z_,w0,K_,J_,Q_,ew,tw,V0,nw,iw,rw,H0,Bo=_e(()=>{_i();pt();yi();Dm();wo();(function(n){n[n.NON_IDR_SLICE=1]="NON_IDR_SLICE",n[n.SLICE_DPA=2]="SLICE_DPA",n[n.SLICE_DPB=3]="SLICE_DPB",n[n.SLICE_DPC=4]="SLICE_DPC",n[n.IDR=5]="IDR",n[n.SEI=6]="SEI",n[n.SPS=7]="SPS",n[n.PPS=8]="PPS",n[n.AUD=9]="AUD",n[n.SPS_EXT=13]="SPS_EXT"})(wi||(wi={}));(function(n){n[n.RASL_N=8]="RASL_N",n[n.RASL_R=9]="RASL_R",n[n.BLA_W_LP=16]="BLA_W_LP",n[n.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",n[n.VPS_NUT=32]="VPS_NUT",n[n.SPS_NUT=33]="SPS_NUT",n[n.PPS_NUT=34]="PPS_NUT",n[n.AUD_NUT=35]="AUD_NUT",n[n.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",n[n.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(zt||(zt={}));ps=function*(n){let e=0,t=-1;for(;e<n.length-2;){let i=n.indexOf(0,e);if(i===-1||i>=n.length-2)break;e=i;let r=0;if(e+3<n.length&&n[e+1]===0&&n[e+2]===0&&n[e+3]===1?r=4:n[e+1]===0&&n[e+2]===1&&(r=3),r===0){e++;continue}t!==-1&&e>t&&(yield{offset:t,length:e-t}),t=e+r,e=t}t!==-1&&t<n.length&&(yield{offset:t,length:n.length-t})},v0=function*(n,e){let t=0,i=new DataView(n.buffer,n.byteOffset,n.byteLength);for(;t+e<=n.length;){let r;e===1?r=i.getUint8(t):e===2?r=i.getUint16(t,!1):e===3?r=Ch(i,t,!1):(N(e===4),r=i.getUint32(t,!1)),t+=e,yield{offset:t,length:r},t+=r}},B_=(n,e)=>{if(e.description){let r=(qe(e.description)[4]&3)+1;return v0(n,r)}else return ps(n)},S0=n=>n&31,Hl=n=>{let e=new Uint8Array(n.length),t=n.length,i=0;for(let r=0;r<t;r++)r+2<t&&n[r]===0&&n[r+1]===0&&n[r+2]===3?(e[i++]=0,e[i++]=0,r+=2):e[i++]=n[r];return e.subarray(0,i)},WR=new Uint8Array([0,0,0,1]),A0=(n,e)=>{let t=n.reduce((s,o)=>s+e+o.byteLength,0),i=new Uint8Array(t),r=0;for(let s of n){let o=new DataView(i.buffer,i.byteOffset,i.byteLength);switch(e){case 1:o.setUint8(r,s.byteLength);break;case 2:o.setUint16(r,s.byteLength,!1);break;case 3:xo(o,r,s.byteLength,!1);break;case 4:o.setUint32(r,s.byteLength,!1);break}r+=e,i.set(s,r),r+=s.byteLength}return i},Wl=n=>{try{let e=[],t=[],i=[];for(let a of ps(n)){let l=n.subarray(a.offset,a.offset+a.length),c=S0(l[0]);c===wi.SPS&&e.length<31?e.push(l):c===wi.PPS&&t.length<255?t.push(l):c===wi.SPS_EXT&&i.length<255&&i.push(l)}if(e.length===0||t.length===0)return null;let r=e[0],s=T0(r);if(!s)return null;let o=Kh(s.profileIdc);return{configurationVersion:1,avcProfileIndication:s.profileIdc,profileCompatibility:s.constraintFlags,avcLevelIndication:s.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:t,chromaFormat:o?s.chromaFormatIdc:null,bitDepthLumaMinus8:o?s.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?s.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?i:null}}catch(e){return Xe._error("Error building AVC Decoder Configuration Record:",e),null}},Gl=n=>{let e=[];e.push(n.configurationVersion),e.push(n.avcProfileIndication),e.push(n.profileCompatibility),e.push(n.avcLevelIndication),e.push(252|n.lengthSizeMinusOne&3),e.push(224|n.sequenceParameterSets.length&31);for(let t of n.sequenceParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}e.push(n.pictureParameterSets.length);for(let t of n.pictureParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}if(Kh(n.avcProfileIndication)&&n.chromaFormat!==null){N(n.bitDepthLumaMinus8!==null),N(n.bitDepthChromaMinus8!==null),N(n.sequenceParameterSetExt!==null),e.push(252|n.chromaFormat&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.sequenceParameterSetExt.length);for(let t of n.sequenceParameterSetExt){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}}return new Uint8Array(e)},Zh=n=>{try{let e=mt(n),t=0,i=e.getUint8(t++),r=e.getUint8(t++),s=e.getUint8(t++),o=e.getUint8(t++),a=e.getUint8(t++)&3,l=e.getUint8(t++)&31,c=[];for(let f=0;f<l;f++){let p=e.getUint16(t,!1);t+=2,c.push(n.subarray(t,t+p)),t+=p}let u=e.getUint8(t++),d=[];for(let f=0;f<u;f++){let p=e.getUint16(t,!1);t+=2,d.push(n.subarray(t,t+p)),t+=p}let h={configurationVersion:i,avcProfileIndication:r,profileCompatibility:s,avcLevelIndication:o,lengthSizeMinusOne:a,sequenceParameterSets:c,pictureParameterSets:d,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(Kh(r)&&t+4<=n.length){let f=e.getUint8(t++)&3,p=e.getUint8(t++)&7,g=e.getUint8(t++)&7,m=e.getUint8(t++);h.chromaFormat=f,h.bitDepthLumaMinus8=p,h.bitDepthChromaMinus8=g;let y=[];for(let S=0;S<m;S++){let b=e.getUint16(t,!1);t+=2,y.push(n.subarray(t,t+b)),t+=b}h.sequenceParameterSetExt=y}return h}catch(e){return Xe._error("Error deserializing AVC Decoder Configuration Record:",e),null}},Kh=n=>n!==66&&n!==77&&n!==88,M0={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},T0=n=>{try{let e=Hl(n),t=new $e(e);if(t.skipBits(1),t.skipBits(2),t.readBits(5)!==7)return null;let r=t.readAlignedByte(),s=t.readAlignedByte(),o=t.readAlignedByte();de(t);let a=1,l=0,c=0,u=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(a=de(t),a===3&&(u=t.readBits(1)),l=de(t),c=de(t),t.skipBits(1),t.readBits(1))){for(let R=0;R<(a!==3?8:12);R++)if(t.readBits(1)){let I=R<6?16:64,T=8,O=8;for(let k=0;k<I;k++){if(O!==0){let Y=jn(t);O=(T+Y+256)%256}T=O===0?T:O}}}de(t);let d=de(t);if(d===0)de(t);else if(d===1){t.skipBits(1),jn(t),jn(t);let B=de(t);for(let R=0;R<B;R++)jn(t)}let h=de(t);t.skipBits(1);let f=de(t),p=de(t),g=t.readBits(1);g||t.skipBits(1);let m=16*(f+1),y=16*(2-g)*(p+1),S=m,b=y;if(t.skipBits(1),t.readBits(1)){let B=de(t),R=de(t),F=de(t),I=de(t),T,O;if((u===0?a:0)===0)T=1,O=2-g;else{let Y=a===3?1:2,te=a===1?2:1;T=Y,O=te*(2-g)}S-=T*(B+R),b-=O*(F+I)}if(S<=0||b<=0)return null;let E=2,M=2,C=2,_=0,w={num:1,den:1},L=null,z=null,D=null,A=null,P=t.pos;if(t.readBits(1)){if(t.readBits(1)){let Y=t.readBits(8);if(Y===255)w={num:t.readBits(16),den:t.readBits(16)};else{let te=M0[Y];te&&(w=te)}}t.readBits(1)&&t.skipBits(1),t.readBits(1)&&(t.skipBits(3),_=t.readBits(1),t.readBits(1)&&(E=t.readBits(8),M=t.readBits(8),C=t.readBits(8))),t.readBits(1)&&(de(t),de(t)),t.readBits(1)&&(t.skipBits(32),t.skipBits(32),t.skipBits(1));let O=t.readBits(1);O&&g0(t);let k=t.readBits(1);k&&g0(t),(O||k)&&t.skipBits(1),t.skipBits(1),D=t.pos,A=t.readBits(1),A&&(t.skipBits(1),de(t),de(t),de(t),de(t),L=Math.min(de(t),16),z=Math.min(de(t),16))}if(L===null){N(z===null);let B=s&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&B)L=0,z=0;else{let R=f+1,F=p+1,I=(2-g)*F,T=o===11&&B&&(r===66||r===77||r===88),O=Fo.find(Y=>Y.level>=(T?10:o))??ut(Fo),k=Math.min(Math.floor(O.maxDpbMbs/(R*I)),16);L=k,z=Math.min(Math.max(k,h),16)}}return N(z!==null),{emulationUnpreventedBytes:e,profileIdc:r,constraintFlags:s,levelIdc:o,frameMbsOnlyFlag:g,chromaFormatIdc:a,bitDepthLumaMinus8:l,bitDepthChromaMinus8:c,codedWidth:m,codedHeight:y,displayWidth:S,displayHeight:b,pixelAspectRatio:w,colourPrimaries:E,matrixCoefficients:C,transferCharacteristics:M,fullRangeFlag:_,numReorderFrames:L,maxDecFrameBuffering:z,vuiParametersFlagBitOffset:P,bitstreamRestrictionFlagBitOffset:D,bitstreamRestrictionFlag:A}}catch(e){return Xe._error("Error parsing AVC SPS:",e),null}},g0=n=>{let e=de(n);n.skipBits(4),n.skipBits(4);for(let t=0;t<=e;t++)de(n),de(n),n.skipBits(1);n.skipBits(5),n.skipBits(5),n.skipBits(5),n.skipBits(5)},L_=(n,e)=>{if(e.description){let r=(qe(e.description)[21]&3)+1;return v0(n,r)}else return ps(n)},E0=n=>n>>1&63,C0=n=>{try{let e=new $e(Hl(n));e.skipBits(16),e.readBits(4);let t=e.readBits(3),i=e.readBits(1),{general_profile_space:r,general_tier_flag:s,general_profile_idc:o,general_profile_compatibility_flags:a,general_constraint_indicator_flags:l,general_level_idc:c}=D_(e,t);de(e);let u=de(e),d=0;u===3&&(d=e.readBits(1));let h=de(e),f=de(e),p=h,g=f;if(e.readBits(1)){let A=de(e),P=de(e),x=de(e),B=de(e),R=1,F=1,I=d===0?u:0;I===1?(R=2,F=2):I===2&&(R=2,F=1),p-=(A+P)*R,g-=(x+B)*F}if(p<=0||g<=0)return null;let m=de(e),y=de(e),S=de(e),v=e.readBits(1)?0:t,E=0;for(let A=v;A<=t;A++)de(e),E=de(e),de(e);de(e),de(e),de(e),de(e),de(e),de(e),e.readBits(1)&&e.readBits(1)&&O_(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),de(e),de(e),e.skipBits(1));let M=de(e);if(N_(e,M),e.readBits(1)){let A=de(e);for(let P=0;P<A;P++)e.skipBits(S+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let C=2,_=2,w=2,L=0,z=0,D={num:1,den:1};if(e.readBits(1)){let A=k_(e,t);D=A.pixelAspectRatio,C=A.colourPrimaries,_=A.transferCharacteristics,w=A.matrixCoefficients,L=A.fullRangeFlag,z=A.minSpatialSegmentationIdc}return{displayWidth:p,displayHeight:g,pixelAspectRatio:D,colourPrimaries:C,transferCharacteristics:_,matrixCoefficients:w,fullRangeFlag:L,maxDecFrameBuffering:Math.min(E+1,16),spsMaxSubLayersMinus1:t,spsTemporalIdNestingFlag:i,generalProfileSpace:r,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:a,generalConstraintIndicatorFlags:l,generalLevelIdc:c,chromaFormatIdc:u,bitDepthLumaMinus8:m,bitDepthChromaMinus8:y,minSpatialSegmentationIdc:z}}catch(e){return Xe._error("Error parsing HEVC SPS:",e),null}},ql=n=>{try{let e=[],t=[],i=[],r=[],s=[];for(let d of ps(n)){let h=n.subarray(d.offset,d.offset+d.length),f=E0(h[0]);f===zt.VPS_NUT&&e.length<65535?e.push(h):f===zt.SPS_NUT&&t.length<65535?t.push(h):f===zt.PPS_NUT&&i.length<65535?i.push(h):f===zt.PREFIX_SEI_NUT&&r.length<65535?r.push(h):f===zt.SUFFIX_SEI_NUT&&s.length<65535&&s.push(h)}if(t.length===0||i.length===0)return null;let a=C0(t[0]);if(!a)return null;let l=0;if(i.length>0){let d=i[0],h=new $e(Hl(d));h.skipBits(16),de(h),de(h),h.skipBits(1),h.skipBits(1),h.skipBits(3),h.skipBits(1),h.skipBits(1),de(h),de(h),jn(h),h.skipBits(1),h.skipBits(1),h.readBits(1)&&de(h),jn(h),jn(h),h.skipBits(1),h.skipBits(1),h.skipBits(1),h.skipBits(1);let f=h.readBits(1),p=h.readBits(1);!f&&!p?l=0:f&&!p?l=2:!f&&p?l=3:l=0}let c=[...e.length?[{arrayCompleteness:1,nalUnitType:zt.VPS_NUT,nalUnits:e}]:[],...t.length?[{arrayCompleteness:1,nalUnitType:zt.SPS_NUT,nalUnits:t}]:[],...i.length?[{arrayCompleteness:1,nalUnitType:zt.PPS_NUT,nalUnits:i}]:[],...r.length?[{arrayCompleteness:0,nalUnitType:zt.PREFIX_SEI_NUT,nalUnits:r}]:[],...s.length?[{arrayCompleteness:0,nalUnitType:zt.SUFFIX_SEI_NUT,nalUnits:s}]:[]];return{configurationVersion:1,generalProfileSpace:a.generalProfileSpace,generalTierFlag:a.generalTierFlag,generalProfileIdc:a.generalProfileIdc,generalProfileCompatibilityFlags:a.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:a.generalConstraintIndicatorFlags,generalLevelIdc:a.generalLevelIdc,minSpatialSegmentationIdc:a.minSpatialSegmentationIdc,parallelismType:l,chromaFormatIdc:a.chromaFormatIdc,bitDepthLumaMinus8:a.bitDepthLumaMinus8,bitDepthChromaMinus8:a.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:a.spsMaxSubLayersMinus1+1,temporalIdNested:a.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:c}}catch(e){return Xe._error("Error building HEVC Decoder Configuration Record:",e),null}},D_=(n,e)=>{let t=n.readBits(2),i=n.readBits(1),r=n.readBits(5),s=0;for(let u=0;u<32;u++)s=s<<1|n.readBits(1);let o=new Uint8Array(6);for(let u=0;u<6;u++)o[u]=n.readBits(8);let a=n.readBits(8),l=[],c=[];for(let u=0;u<e;u++)l.push(n.readBits(1)),c.push(n.readBits(1));if(e>0)for(let u=e;u<8;u++)n.skipBits(2);for(let u=0;u<e;u++)l[u]&&n.skipBits(88),c[u]&&n.skipBits(8);return{general_profile_space:t,general_tier_flag:i,general_profile_idc:r,general_profile_compatibility_flags:s,general_constraint_indicator_flags:o,general_level_idc:a}},O_=n=>{for(let e=0;e<4;e++)for(let t=0;t<(e===3?2:6);t++)if(!n.readBits(1))de(n);else{let r=Math.min(64,1<<4+(e<<1));e>1&&jn(n);for(let s=0;s<r;s++)jn(n)}},N_=(n,e)=>{let t=[];for(let i=0;i<e;i++)t[i]=U_(n,i,e,t)},U_=(n,e,t,i)=>{let r=0,s=0,o=0;if(e!==0&&(s=n.readBits(1)),s){if(e===t){let l=de(n);o=e-(l+1)}else o=e-1;n.readBits(1),de(n);let a=i[o]??0;for(let l=0;l<=a;l++)(n.readBits(1)||n.readBits(1))&&r++}else{let a=de(n),l=de(n);for(let c=0;c<a;c++)de(n),n.readBits(1);for(let c=0;c<l;c++)de(n),n.readBits(1);r=a+l}return r},k_=(n,e)=>{let t=2,i=2,r=2,s=0,o=0,a={num:1,den:1};if(n.readBits(1)){let l=n.readBits(8);if(l===255)a={num:n.readBits(16),den:n.readBits(16)};else{let c=M0[l];c&&(a=c)}}return n.readBits(1)&&n.readBits(1),n.readBits(1)&&(n.readBits(3),s=n.readBits(1),n.readBits(1)&&(t=n.readBits(8),i=n.readBits(8),r=n.readBits(8))),n.readBits(1)&&(de(n),de(n)),n.readBits(1),n.readBits(1),n.readBits(1),n.readBits(1)&&(de(n),de(n),de(n),de(n)),n.readBits(1)&&(n.readBits(32),n.readBits(32),n.readBits(1)&&de(n),n.readBits(1)&&z_(n,!0,e)),n.readBits(1)&&(n.readBits(1),n.readBits(1),n.readBits(1),o=de(n),de(n),de(n),de(n),de(n)),{pixelAspectRatio:a,colourPrimaries:t,transferCharacteristics:i,matrixCoefficients:r,fullRangeFlag:s,minSpatialSegmentationIdc:o}},z_=(n,e,t)=>{let i=!1,r=!1,s=!1;e&&(i=n.readBits(1)===1,r=n.readBits(1)===1,(i||r)&&(s=n.readBits(1)===1,s&&(n.readBits(8),n.readBits(5),n.readBits(1),n.readBits(5)),n.readBits(4),n.readBits(4),s&&n.readBits(4),n.readBits(5),n.readBits(5),n.readBits(5)));for(let o=0;o<=t;o++){let a=n.readBits(1)===1,l=!0;a||(l=n.readBits(1)===1);let c=!1;l?de(n):c=n.readBits(1)===1;let u=1;c||(u=de(n)+1),i&&y0(n,u,s),r&&y0(n,u,s)}},y0=(n,e,t)=>{for(let i=0;i<e;i++)de(n),de(n),t&&(de(n),de(n)),n.readBits(1)},R0=n=>{let e=[];e.push(n.configurationVersion),e.push((n.generalProfileSpace&3)<<6|(n.generalTierFlag&1)<<5|n.generalProfileIdc&31),e.push(n.generalProfileCompatibilityFlags>>>24&255),e.push(n.generalProfileCompatibilityFlags>>>16&255),e.push(n.generalProfileCompatibilityFlags>>>8&255),e.push(n.generalProfileCompatibilityFlags&255),e.push(...n.generalConstraintIndicatorFlags),e.push(n.generalLevelIdc&255),e.push(240|n.minSpatialSegmentationIdc>>8&15),e.push(n.minSpatialSegmentationIdc&255),e.push(252|n.parallelismType&3),e.push(252|n.chromaFormatIdc&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.avgFrameRate>>8&255),e.push(n.avgFrameRate&255),e.push((n.constantFrameRate&3)<<6|(n.numTemporalLayers&7)<<3|(n.temporalIdNested&1)<<2|n.lengthSizeMinusOne&3),e.push(n.arrays.length&255);for(let t of n.arrays){e.push((t.arrayCompleteness&1)<<7|0|t.nalUnitType&63),e.push(t.nalUnits.length>>8&255),e.push(t.nalUnits.length&255);for(let i of t.nalUnits){e.push(i.length>>8&255),e.push(i.length&255);for(let r=0;r<i.length;r++)e.push(i[r])}}return new Uint8Array(e)};(function(n){n[n.audAllowed=0]="audAllowed",n[n.beforeFirstVcl=1]="beforeFirstVcl",n[n.afterFirstVcl=2]="afterFirstVcl",n[n.eoBitstreamAllowed=3]="eoBitstreamAllowed",n[n.noMoreDataAllowed=4]="noMoreDataAllowed"})(x0||(x0={}));V_={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},P0=n=>{let e=new $e(n);if(e.readBits(2)!==2)return null;let i=e.readBits(1),s=(e.readBits(1)<<1)+i;if(s===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let c=8;s>=2&&(c=e.readBits(1)?12:10);let u=e.readBits(3),d=0,h=0;if(u!==7)if(h=e.readBits(1),s===1||s===3){let _=e.readBits(1),w=e.readBits(1);d=!_&&!w?3:_&&!w?2:1,e.skipBits(1)}else d=1;else d=3,h=1,(s===1||s===3)&&e.skipBits(1);let f=e.readBits(16),p=e.readBits(16),g=f+1,m=p+1,y=g*m,S=ut(gr).level;for(let C of gr)if(y<=C.maxPictureSize){S=C.level;break}let b=V_[u],v=b?.colourPrimaries??2,E=b?.transferCharacteristics??2,M=b?.matrixCoefficients??2;return{profile:s,level:S,bitDepth:c,chromaSubsampling:d,videoFullRangeFlag:h,colourPrimaries:v,transferCharacteristics:E,matrixCoefficients:M}},I0=function*(n){let e=new $e(n),t=()=>{let i=0;for(let r=0;r<8;r++){let s=e.readAlignedByte();if(i+=(s&127)*2**(r*7),!(s&128))break;if(r===7&&s&128)return null}return i>2**32-1?null:i};for(;e.getBitsLeft()>=8;){e.skipBits(1);let i=e.readBits(4),r=e.readBits(1),s=e.readBits(1);e.skipBits(1),r&&e.skipBits(8);let o;if(s){let a=t();if(a===null)return;o=a}else o=Math.floor(e.getBitsLeft()/8);N(e.pos%8===0),yield{type:i,data:n.subarray(e.pos/8,e.pos/8+o)},e.skipBits(o*8)}},F0=n=>{for(let{type:e,data:t}of I0(n)){if(e!==1)continue;let i=new $e(t),r=i.readBits(3),s=i.readBits(1),o=i.readBits(1),a=0,l=0,c=0;if(o)a=i.readBits(5);else{let L=i.readBits(1),z=0;if(L){if(i.skipBits(32),i.skipBits(32),i.readBits(1)){let x=0;for(;x<32&&!i.readBits(1);)x++;x<32&&i.skipBits(x)}z=i.readBits(1),z&&(c=i.readBits(5),i.skipBits(32),i.skipBits(5),i.skipBits(5))}let D=i.readBits(1),A=i.readBits(5);for(let P=0;P<=A;P++){i.skipBits(12);let x=i.readBits(5);if(P===0&&(a=x),x>7){let B=i.readBits(1);P===0&&(l=B)}if(z&&i.readBits(1)){let R=c+1;i.skipBits(R),i.skipBits(R),i.skipBits(1)}D&&i.readBits(1)&&i.skipBits(4)}}let u=i.readBits(4),d=i.readBits(4),h=u+1;i.skipBits(h);let f=d+1;i.skipBits(f);let p=0;if(o?p=0:p=i.readBits(1),p&&(i.skipBits(4),i.skipBits(3)),i.skipBits(1),i.skipBits(1),i.skipBits(1),!o){i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let L=i.readBits(1);L&&(i.skipBits(1),i.skipBits(1));let z=i.readBits(1),D=0;z?D=2:D=i.readBits(1),D>0&&(i.readBits(1)||i.skipBits(1)),L&&i.skipBits(3)}i.skipBits(1),i.skipBits(1),i.skipBits(1);let g=i.readBits(1),m=8;r===2&&g?m=i.readBits(1)?12:10:r<=2&&(m=g?10:8);let y=0;r!==1&&(y=i.readBits(1));let S=2,b=2,v=2;i.readBits(1)&&(S=i.readBits(8),b=i.readBits(8),v=i.readBits(8));let M=0,C=1,_=1,w=0;return y?M=i.readBits(1):S===1&&b===13&&v===0?(M=1,C=0,_=0):(M=i.readBits(1),r===0?(C=1,_=1):r===1?(C=0,_=0):m===12?(C=i.readBits(1),_=C?i.readBits(1):0):(C=1,_=0),C&&_&&(w=i.readBits(2))),{profile:r,level:a,tier:l,bitDepth:m,monochrome:y,chromaSubsamplingX:C,chromaSubsamplingY:_,chromaSamplePosition:w,videoFullRangeFlag:M,colourPrimaries:S,transferCharacteristics:b,matrixCoefficients:v}}return null},B0=n=>n.colourPrimaries!==2||n.transferCharacteristics!==2||n.matrixCoefficients!==2,Xl=n=>{if(n.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=mt(n),t=e.getUint8(9),i=e.getUint16(10,!0),r=e.getUint32(12,!0),s=e.getInt16(16,!0),o=e.getUint8(18),a=null;return o&&(a=n.subarray(19)),{outputChannelCount:t,preSkip:i,inputSampleRate:r,outputGain:s,channelMappingFamily:o,channelMappingTable:a}},H_=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],L0=n=>{let e=n[0]>>3,t=n[0]&3,i;return t===0?i=1:t===1||t===2?i=2:i=n[1]&63,{durationInSamples:H_[e]*i}},D0=(n,e,t)=>{switch(n){case"avc":{for(let i of B_(t,e)){let r=t[i.offset],s=S0(r);if(s>=wi.NON_IDR_SLICE&&s<=wi.SLICE_DPC)return"delta";if(s===wi.IDR)return"key";if(s===wi.SEI&&!fm()){let o=t.subarray(i.offset,i.offset+i.length),a=Hl(o),l=1;do{let c=0;for(;;){let h=a[l++];if(h===void 0||(c+=h,h<255))break}let u=0;for(;;){let h=a[l++];if(h===void 0||(u+=h,h<255))break}if(c===6){let h=new $e(a);h.pos=8*l;let f=-1;try{f=de(h)}catch{}let p=h.readBits(1);if(f===0&&p===1)return"key"}l+=u}while(l<a.length-1)}}return"delta"}case"hevc":{for(let i of L_(t,e)){let r=E0(t[i.offset]);if(r<zt.BLA_W_LP)return"delta";if(r<=zt.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(t[0]&1)===0?"key":"delta";case"vp9":{let i=new $e(t);if(i.readBits(2)!==2)return null;let r=i.readBits(1);return(i.readBits(1)<<1)+r===3&&i.skipBits(1),i.readBits(1)?null:i.readBits(1)===0?"key":"delta"}case"av1":{let i=!1;for(let{type:r,data:s}of I0(t))if(r===1){let o=new $e(s);o.skipBits(4),i=!!o.readBits(1)}else if(r===3||r===6||r===7){if(i)return"key";let o=new $e(s);if(o.readBits(1))return null;let l=o.readBits(2),c=o.readBits(1);return l===0&&c===1?"key":"delta"}return null}case"prores":return"key";default:gt(n),N(!1)}},O0=(n,e)=>n==="truehd"?(e.byteLength>=8?mt(e).getUint32(4):null)===4168249274?"key":"delta":"key";(function(n){n[n.STREAMINFO=0]="STREAMINFO",n[n.VORBIS_COMMENT=4]="VORBIS_COMMENT",n[n.PICTURE=6]="PICTURE"})(b0||(b0={}));N0=n=>{if(n.length<7||n[0]!==11||n[1]!==119)return null;let e=new $e(n);e.skipBits(16),e.skipBits(16);let t=e.readBits(2);if(t===3)return null;let i=e.readBits(6),r=e.readBits(5);if(r>8)return null;let s=e.readBits(3),o=e.readBits(3);(o&1)!==0&&o!==1&&e.skipBits(2),(o&4)!==0&&e.skipBits(2),o===2&&e.skipBits(2);let a=e.readBits(1),l=Math.floor(i/2);return{fscod:t,bsid:r,bsmod:s,acmod:o,lfeon:a,bitRateCode:l}},GR=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,288*2,384,418,288*2,448,486,336*2,448,488,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2],qR=new Uint8Array([5,4,65,67,45,51]),XR=new Uint8Array([5,4,69,65,67,51]),U0=[1,2,3,6],k0=n=>{if(n.length<6||n[0]!==11||n[1]!==119)return null;let e=new $e(n);e.skipBits(16);let t=e.readBits(2);if(e.skipBits(3),t!==0&&t!==2)return null;let i=e.readBits(11),r=e.readBits(2),s=0,o;r===3?(s=e.readBits(2),o=3):o=e.readBits(2);let a=e.readBits(3),l=e.readBits(1),c=e.readBits(5);if(c<11||c>16)return null;let u=U0[o],d;r<3?d=Bm[r]/1e3:d=Lm[s]/1e3;let h=Math.round((i+1)*d/(u*16)),f=0,p=0,g=0,m=2*(i+1);for(;m+2<=n.length&&(e.seekToByte(m),!(e.readBits(16)!==2935||e.readBits(2)!==1));){e.skipBits(3);let S=e.readBits(11);e.skipBits(4);let b=e.readBits(3);if(e.skipBits(11),e.readBits(1)&&e.skipBits(8),b===0&&(e.skipBits(5),e.readBits(1)&&e.skipBits(8)),e.readBits(1)){let v=e.readBits(16);for(let E=0;E<8;E++)v&1<<10-E&&(g|=1<<E);v&2&&(g|=256)}p++,m+=2*(S+1)}return{dataRate:h,substreams:[{fscod:r,fscod2:s,bsid:c,bsmod:f,acmod:a,lfeon:l,numDepSub:p,chanLoc:g}]}},z0=n=>{let e=[],t=0;for(;t<n.length;){if(t+6>n.length||n[t]!==11||n[t+1]!==119)return null;let i=n[t+2]>>6,r=(n[t+2]&7)<<8|n[t+3],o=n[t+4]>>6===3?3:n[t+4]>>4&3,a=n[t+5]>>3,l=2*(r+1);if(a<=10||t+l>n.length)return null;if(i===1){let c=ut(e);if(!c)return null;c.size+=l}else e.push({offset:t,size:l,blockCount:U0[o]});t+=l}return e},W_=1683496997,G_=18,q_=10,_0=32,X_=20,$_=8,Y_=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],j_=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Z_=[16,16,20,20,0,24,24,0],w0=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],K_=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],J_=8,Q_=[32e3,44100,48e3,0],ew=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],tw=[512,1024,2048,4096],V0=n=>{let e=nw(n),t=mt(n),i=e?Math.ceil(e.frameSize/4)*4:0,r=null;for(;i+4<=n.length&&t.getUint32(i)===W_;){let o=iw(n.subarray(i));if(!o)break;r??=o,i+=o.frameSize}if(e)return{frameSize:r?i:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:r!==null};if(!r?.asset)return null;let{asset:s}=r;return{frameSize:i,sampleRate:s.sampleRate,numberOfChannels:s.numberOfChannels,sampleCount:s.sampleCount,channelLayout:s.channelLayout,pcmResolution:s.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},nw=n=>{if(n.length<G_||n[0]!==127||n[1]!==254||n[2]!==128||n[3]!==1)return null;let e=new $e(n);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==_0-1)return null;let t=e.readBits(1),i=e.readBits(7)+1;if(i%$_!==0)return null;let r=e.readBits(14)+1;if(r<96)return null;let s=e.readBits(6);if(s>=w0.length)return null;let o=Y_[e.readBits(4)];if(o===0)return null;let a=j_[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let l=e.readBits(3),c=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),t&&e.skipBits(16),e.skipBits(7);let d=Z_[e.readBits(3)];if(d===0)return null;let h=u!==0;return{frameSize:r,sampleRate:o,numberOfChannels:w0[s]+(h?1:0),sampleCount:i*_0,channelLayout:K_[s]|(h?J_:0),amode:s,lfePresent:h,bitRate:a,pcmResolution:d,extAudioId:c?l:null}},iw=n=>{if(n.length<q_||n[0]!==100||n[1]!==88||n[2]!==32||n[3]!==37)return null;let e=new $e(n);e.skipBits(32),e.skipBits(8);let t=e.readBits(2),i=e.readBits(1),r=8+4*i,s=16+4*i;e.skipBits(r);let o=e.readBits(s)+1,a={frameSize:o,asset:null};if(!e.readBits(1))return a;let l=Q_[e.readBits(2)],c=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,d=e.readBits(3)+1,h=[];for(let y=0;y<u;y++)h.push(e.readBits(t+1));for(let y of h)e.skipBits(8*um(y));if(e.readBits(1)){e.skipBits(2);let y=e.readBits(2)+1<<2,S=e.readBits(2)+1;e.skipBits(S*y)}for(let y=0;y<d;y++)e.skipBits(s);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let f=e.readBits(5)+1,p=ew[e.readBits(4)],g=e.readBits(8)+1,m=0;if(e.readBits(1)&&(g>2&&e.skipBits(1),g>6&&e.skipBits(1),e.readBits(1))){let y=e.readBits(2)+1<<2;m=e.readBits(y)}return l===0||e.getBitsLeft()<0?a:{frameSize:o,asset:{sampleRate:p,numberOfChannels:g,sampleCount:Math.round(c*p/l),channelLayout:m,pcmResolution:f}}},rw={0:2,2:4,6:3},H0=n=>{let e=new Uint8Array(X_),t=mt(e);t.setUint32(0,n.sampleRate),t.setUint32(4,n.bitRate),t.setUint32(8,n.bitRate),e[12]=n.pcmResolution;let i=0;if(n.core&&!n.hasExtensions){let{extAudioId:s}=n.core;i=s===null?1:rw[s]??0}let r=new $e(e);return r.seekToByte(13),r.writeBits(2,Math.max(tw.indexOf(n.sampleCount),0)),r.writeBits(5,i),r.writeBits(1,n.core?.lfePresent?1:0),r.writeBits(6,n.core?.amode??0),r.writeBits(14,n.core?n.core.frameSize-1:0),r.writeBits(1,0),r.writeBits(3,0),r.writeBits(16,n.channelLayout),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(5,0),e}});var ms,sw,W0,$l,Yl=_e(()=>{ms=/<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g,sw=/(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/,W0=n=>{let e=sw.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])},$l=n=>{let e=Math.round(1e3*n),t=Math.floor(e/(3600*1e3)),i=Math.floor(e%(3600*1e3)/(60*1e3)),r=Math.floor(e%(60*1e3)/1e3),s=e%1e3;return t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+":"+r.toString().padStart(2,"0")+"."+s.toString().padStart(3,"0")}});var jl,G0=_e(()=>{pt();Ro();jl=class{constructor(e){this.sourceSampleRate=null,this.sourceNumberOfChannels=null,this.startTime=null,this.bufferStartFrame=0,this.maxWrittenFrame=null,this.targetSampleRate=e.targetSampleRate,this.targetNumberOfChannels=e.targetNumberOfChannels,this.onSample=e.onSample,this.bufferSizeInFrames=Math.floor(this.targetSampleRate*5),this.bufferSizeInSamples=this.bufferSizeInFrames*this.targetNumberOfChannels}doChannelMixerSetup(){N(this.sourceNumberOfChannels!==null);let e=this.sourceNumberOfChannels,t=this.targetNumberOfChannels;e===1&&t===2?this.channelMixer=(i,r)=>i[r*e]:e===1&&t===4?this.channelMixer=(i,r,s)=>i[r*e]*+(s<2):e===1&&t===6?this.channelMixer=(i,r,s)=>i[r*e]*+(s===2):e===2&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return .5*(i[s]+i[s+1])}:e===2&&t===4?this.channelMixer=(i,r,s)=>s<2?i[r*e+s]:0:e===2&&t===6?this.channelMixer=(i,r,s)=>s<2?i[r*e+s]:0:e===4&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return .25*(i[s]+i[s+1]+i[s+2]+i[s+3])}:e===4&&t===2?this.channelMixer=(i,r,s)=>{let o=r*e;return .5*(i[o+s]+i[o+s+2])}:e===4&&t===6?this.channelMixer=(i,r,s)=>{let o=r*e;return s<2?i[o+s]:s===2||s===3?0:i[o+s-2]}:e===6&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return Math.SQRT1_2*(i[s]+i[s+1])+i[s+2]+.5*(i[s+4]+i[s+5])}:e===6&&t===2?this.channelMixer=(i,r,s)=>{let o=r*e;return i[o+s]+Math.SQRT1_2*(i[o+2]+i[o+s+4])}:e===6&&t===4?this.channelMixer=(i,r,s)=>{let o=r*e;return s<2?i[o+s]+Math.SQRT1_2*i[o+2]:i[o+s+2]}:this.channelMixer=(i,r,s)=>s<e?i[r*e+s]:0}ensureTempBufferSize(e){let t=this.tempSourceBuffer.length;for(;t<e;)t*=2;if(t!==this.tempSourceBuffer.length){let i=new Float32Array(t);i.set(this.tempSourceBuffer),this.tempSourceBuffer=i}}async add(e){if(this.sourceSampleRate===null){this.sourceSampleRate=e.sampleRate,this.sourceNumberOfChannels=e.numberOfChannels,this.startTime=e.timestamp;let c=Math.ceil(this.targetSampleRate/this.sourceSampleRate);this.bufferCapacityInFrames=this.bufferSizeInFrames+c,this.outputBuffer=new Float32Array(this.bufferCapacityInFrames*this.targetNumberOfChannels),this.tempSourceBuffer=new Float32Array(this.sourceSampleRate*this.sourceNumberOfChannels),this.doChannelMixerSetup()}N(this.startTime!==null);let t=e.numberOfFrames*e.numberOfChannels;this.ensureTempBufferSize(t);let i=e.allocationSize({planeIndex:0,format:"f32"}),r=new Float32Array(this.tempSourceBuffer.buffer,0,i/4);e.copyTo(r,{planeIndex:0,format:"f32"});let s=Math.round((e.timestamp-this.startTime)*this.sourceSampleRate),o=s+e.numberOfFrames,a=Math.floor((s-1)*this.targetSampleRate/this.sourceSampleRate)+1,l=Math.ceil(o*this.targetSampleRate/this.sourceSampleRate);for(let c=a;c<l;c++){if(c<this.bufferStartFrame)continue;for(;c>=this.bufferStartFrame+this.bufferCapacityInFrames;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames;let u=c-this.bufferStartFrame;N(u<this.bufferCapacityInFrames);let d=c*this.sourceSampleRate/this.targetSampleRate-s,h=Math.floor(d),f=Math.ceil(d),p=d-h;for(let g=0;g<this.targetNumberOfChannels;g++){let m=0,y=0;h>=0&&h<e.numberOfFrames&&(m=this.channelMixer(r,h,g)),f>=0&&f<e.numberOfFrames&&(y=this.channelMixer(r,f,g));let S=m+p*(y-m),b=u*this.targetNumberOfChannels+g;this.outputBuffer[b]+=S}this.maxWrittenFrame===null?this.maxWrittenFrame=u:this.maxWrittenFrame=Math.max(this.maxWrittenFrame,u)}}async finalizeCurrentBuffer(){if(this.maxWrittenFrame===null)return;N(this.startTime!==null);let e=Math.min(this.maxWrittenFrame+1,this.bufferSizeInFrames)*this.targetNumberOfChannels,t=new Float32Array(e);t.set(this.outputBuffer.subarray(0,e));let i=new rn({format:"f32",sampleRate:this.targetSampleRate,numberOfChannels:this.targetNumberOfChannels,timestamp:this.startTime+this.bufferStartFrame/this.targetSampleRate,data:t,_doNotCopy:!0});await this.onSample(i),this.outputBuffer.copyWithin(0,this.bufferSizeInSamples),this.outputBuffer.fill(0,this.outputBuffer.length-this.bufferSizeInSamples),this.maxWrittenFrame=this.maxWrittenFrame>=this.bufferSizeInFrames?this.maxWrittenFrame-this.bufferSizeInFrames:null}async finalize(){for(;this.maxWrittenFrame!==null;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames}}});var ow,aw,gs,ys,q0,ed,X0,lw,td,cw,Do,xs,Jh,nd,Qh,uw,hw,$0,Y0,Oo,No,id=_e(()=>{ss();_i();pt();m0();kl();El();Ro();Ul();G0();Bo();yi();Oh();os();ow=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},aw=(function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i}),gs=class{constructor(){this._connectedTrack=null,this._closingPromise=null,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if(this._connectedTrack.output.state==="canceled")throw new Error("Output has been canceled.");if(this._connectedTrack.output.state==="finalizing"||this._connectedTrack.output.state==="finalized")throw new Error("Output has been finalized.");if(this._connectedTrack.output.state==="pending")throw new Error("Output has not started.");if(this._closingPromise)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(e){}close(){if(this._closingPromise)return;let e=this._connectedTrack;if(!e)throw new Error("Cannot call close without connecting the source to an output track.");if(e.output.state==="pending")throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),!(e.output.state==="finalizing"||e.output.state==="finalized")&&await e.output._muxer.onTrackClose(e)})(),this._closingPromise.catch(()=>{})}async _flushOrWaitForOngoingClose(e){return this._closingPromise??=this._flushAndClose(e)}},ys=class extends gs{constructor(e){if(super(),!Xt.includes(e))throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${Xt.join(", ")}.`);this._codec=e}},q0=(n,e)=>{if(n.metadata.hasOnlyKeyPackets&&e.type!=="key")throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")},ed=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.encoderConfig=null,this.encodersReclaimed=!1,this.muxer=null,this.lastMultipleOfKeyFrameInterval=null,this.emittedEncoderPackets=0,this.chunkTimestampsAreShiftedByDuration=!1,this.codedWidth=null,this.codedHeight=null,this.outputWidth=null,this.outputHeight=null,this.addMutex=new mi,this.frameRateLastSample=null,this.frameRateLastTimestamp=null,this.frameRateLastEndTimestamp=null,this.preciseTimings=[],this.customEncoder=null,this.customEncoderCallSerializer=new go,this.customEncoderQueueSize=0,this.defaultEncodeOptions={},this.alphaEncoder=null,this.splitter=null,this.splitterCreationFailed=!1,this.alphaFrameQueue=[],this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t,i){let r=e,s=null;try{if(this.checkForEncoderError(),s=await this.addMutex.acquire(),this.closed)return;let o=this.encodingConfig,a=o.sizeChangeBehavior??"deny",l=!1;if(this.codedWidth!==null&&this.codedHeight!==null){if((e.codedWidth!==this.codedWidth||e.codedHeight!==this.codedHeight)&&(l=!0,a==="deny"))throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`)}else this.codedWidth=e.codedWidth,this.codedHeight=e.codedHeight;if(o.transform?.width!==void 0||o.transform?.height!==void 0||o.transform?.rotate!==void 0||o.transform?.flip!==void 0||o.transform?.crop!==void 0||o.transform?.alpha==="discard"||o.transform?.force===!0||l&&a!=="passThrough"){let h=o.transform?.width,f=o.transform?.height,p=o.transform?.fit??"fill";a!=="deny"&&a!=="passThrough"&&(p=a),l&&a!=="passThrough"&&(N(this.outputWidth),N(this.outputHeight),h=this.outputWidth,f=this.outputHeight);let g=await e.transform({width:h,height:f,roundDimensionsTo:2,crop:o.transform?.crop,rotate:o.transform?.rotate,flip:o.transform?.flip,fit:p,alpha:o.transform?.alpha});(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=g.displayWidth,this.outputHeight=g.displayHeight),t&&e.close(),e=g,t=!0}else(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=e.codedWidth,this.outputHeight=e.codedHeight);let d=o.transform?.frameRate;if(d!==void 0){let h=e.timestamp+e.duration,f=Rh(e.timestamp,d);if(this.frameRateLastSample!==null)if(f<=this.frameRateLastTimestamp){this.frameRateLastSample.close(),this.frameRateLastSample=e.clone(),this.frameRateLastEndTimestamp=h;return}else await this.padFrameRate(f,i);if(e===r){let p=e.clone();t&&e.close(),e=p,t=!0}e.setTimestamp(f),e.setDuration(1/d),this.frameRateLastSample?.close(),this.frameRateLastSample=e.clone(),this.frameRateLastTimestamp=f,this.frameRateLastEndTimestamp=h}await this.processAndEncode(e,i)}finally{s?.(),t&&e.close()}}async processAndEncode(e,t){let i=this.encodingConfig,r;if(i.transform?.process){let s=i.transform.process(e);if(nn(s)&&(s=await s),s===null)return;Array.isArray(s)||(s=[s]);let o=[];try{for(let a of s)a instanceof bi?o.push(a):typeof VideoFrame<"u"&&a instanceof VideoFrame?o.push(new bi(a)):o.push(new bi(a,{timestamp:e.timestamp,duration:e.duration}))}catch(a){for(let l of o)l!==e&&l.close();for(let l of s)(l instanceof bi&&l!==e||typeof VideoFrame<"u"&&l instanceof VideoFrame)&&l.close();throw a}r=o}else r=[e];try{for(let s of r){if(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(s),this.encoderInitialized||await this.ensureEncoderPromise),N(this.encoderInitialized),this.closed)break;this.encodersReclaimed&&this.recreateWebCodecsEncoders();let o=this.encodingConfig.keyFrameInterval??2,a=Math.floor(s.timestamp/o),l={...this.defaultEncodeOptions,...s.encodeOptions,...t},c={...l,keyFrame:l.keyFrame!==void 0?l.keyFrame:o===0||a!==this.lastMultipleOfKeyFrameInterval};if(this.lastMultipleOfKeyFrameInterval=a,this.encodingConfig.onEncodedSample?.(s),this.customEncoder){this.customEncoderQueueSize++;let u=s.clone(),d=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(u,c)).catch(h=>this.setError(h)).finally(()=>{this.customEncoderQueueSize--,u.close()});this.customEncoderQueueSize>=4&&await d}else{N(this.encoder);let u=s.toVideoFrame(),d=Eh(this.preciseTimings,u.timestamp,f=>f.microsecondTimestamp),h=d!==-1?this.preciseTimings[d]:null;if(h&&h.microsecondTimestamp===u.timestamp?(h.timestamp!==s.timestamp&&(h.timestampIsValid=!1),h.duration!==s.duration&&(h.durationIsValid=!1)):(this.preciseTimings.splice(d+1,0,{microsecondTimestamp:u.timestamp,timestamp:s.timestamp,duration:s.duration,timestampIsValid:!0,durationIsValid:!0}),this.preciseTimings.length>128&&this.preciseTimings.shift()),this.alphaEncoder)if(!!u.format&&!u.format.includes("A")||this.splitterCreationFailed){this.alphaFrameQueue.push(null);try{this.encoder.encode(u,c)}finally{u.close()}}else{this.splitter||(this.splitter=new td);let{colorFrame:p,alphaFrame:g}=await this.splitter.split(u);this.alphaFrameQueue.push(g);try{this.encoder.encode(p,c)}finally{p.close()}}else try{this.encoder.encode(u,c)}finally{u.close()}this.encoder.encodeQueueSize>=4&&await new Promise(f=>this.encoder.addEventListener("dequeue",f,{once:!0}))}await this.lastMuxerPromise}}finally{for(let s of r)s!==e&&s.close()}}async padFrameRate(e,t){let i=this.encodingConfig.transform.frameRate;N(this.frameRateLastSample);let r=Math.round((e-this.frameRateLastTimestamp)*i);for(let s=1;s<r;s++){let o={stack:[],error:void 0,hasError:!1};try{let a=ow(o,this.frameRateLastSample.clone(),!1);a.setTimestamp(this.frameRateLastTimestamp+s/i),a.setDuration(1/i),await this.processAndEncode(a,t)}catch(a){o.error=a,o.hasError=!0}finally{aw(o)}}}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let t=Po(this.encodingConfig.quality,this.encodingConfig.bitrate);N(t!==void 0);let i=Wh({...this.encodingConfig,quality:t,width:e.codedWidth,height:e.codedHeight,squarePixelWidth:e.squarePixelWidth,squarePixelHeight:e.squarePixelHeight,framerate:this.source._connectedTrack?.metadata.frameRate}),r=null,s;for(let a of i){let l=a.config;if(this.encodingConfig.onEncoderConfig?.(l),s=cs.find(u=>u.supports(this.encodingConfig.codec,l)),s){r=a;break}if(typeof VideoEncoder>"u")continue;if(l.alpha="discard",this.encodingConfig.alpha==="keep"&&(l.latencyMode="quality"),(l.width%2===1||l.height%2===1)&&(this.encodingConfig.codec==="avc"||this.encodingConfig.codec==="hevc"))throw new Error(`The dimensions ${l.width}x${l.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);try{if((await VideoEncoder.isConfigSupported(l)).supported){r=a;break}}catch{}}if(!r){if(typeof VideoEncoder>"u")throw new Error(Al("VideoEncoder"));let a=i[0].config,l=i.map(({config:c,quantizer:u})=>u!==null?`quantizer ${u}`:`${c.bitrate} bps`);throw new Error(`This specific encoder configuration (${a.codec}, ${l.join(" / ")}, ${a.width}x${a.height}, hardware acceleration: ${a.hardwareAcceleration??"no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`)}let o=r.config;r.quantizer!==null?this.defaultEncodeOptions=qh(this.encodingConfig.codec,r.quantizer):this.source._nominalBitrate=o.bitrate??null,s?(this.customEncoder=new s,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=o,this.customEncoder.onPacket=(a,l)=>{if(!(a instanceof qt))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(l!==void 0&&(!l||typeof l!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");q0(this.source._connectedTrack,a),this.encodingConfig.onEncodedPacket?.(a,l),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,a,l).catch(c=>{this.setError(c)})},this.customEncoder.onError=a=>{this.setError(a)},await this.customEncoder.init()):(this.encoderConfig=o,this.encodingConfig.codec==="avc"&&Wi()&&(this.chunkTimestampsAreShiftedByDuration=await lw()),this.createWebCodecsEncoders()),N(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}createWebCodecsEncoders(){let e=this.encoderConfig;N(e);let t=[],i=[],r=0,s=0,o=(l,c)=>{if(mm(l)){this.encodersReclaimed=!0;return}l.stack=c,this.setError(l)},a=new Error("Encoding error").stack;if(this.encoder=new VideoEncoder({output:(l,c)=>{try{if(!this.alphaEncoder){this.addPacket(l,null,c);return}let u=this.alphaFrameQueue.shift();N(u!==void 0),u?(this.alphaEncoder.encode(u,{...this.defaultEncodeOptions,keyFrame:l.type==="key"}),s++,u.close(),t.push({chunk:l,meta:c})):s===0?this.addPacket(l,null,c):(i.push(r+s),t.push({chunk:l,meta:c}))}catch(u){this.setError(u)}},error:l=>o(l,a)}),this.encoder.configure(e),this.encodingConfig.alpha==="keep"){let l=new Error("Encoding error").stack;this.alphaEncoder=new VideoEncoder({output:(c,u)=>{try{s--;let d=t.shift();for(N(d!==void 0),this.addPacket(d.chunk,c,d.meta),r++;i.length>0&&i[0]===r;){i.shift();let h=t.shift();N(h!==void 0),this.addPacket(h.chunk,null,h.meta)}}catch(d){this.setError(d)}},error:c=>o(c,l)}),this.alphaEncoder.configure(e)}}addPacket(e,t,i){let r={};if(t){let d=new Uint8Array(t.byteLength);t.copyTo(d),r.alpha=d}let s=qt.fromEncodedChunk(e,r),o=this.encoderConfig;if(N(o),i?.decoderConfig&&(i.decoderConfig.codec=j0({width:o.width,height:o.height,codec:this.encodingConfig.codec,codecDescription:i.decoderConfig.description?qe(i.decoderConfig.description):null,colorSpace:i.decoderConfig.colorSpace??null,avcType:o.codec.includes("avc1.")?1:o.codec.includes("avc3.")?3:null,avcCodecInfo:this.encodingConfig.codec==="avc"&&!i.decoderConfig.description?Wl(s.data):null,hevcType:o.codec.includes("hev1.")?"hev1":o.codec.includes("hvc1.")?"hvc1":null,hevcCodecInfo:this.encodingConfig.codec==="hevc"&&!i.decoderConfig.description?ql(s.data):null,vp9CodecInfo:this.encodingConfig.codec==="vp9"?P0(s.data):null,av1CodecInfo:this.encodingConfig.codec==="av1"?F0(s.data):null,proresFormat:null}),this.encodingConfig.codec==="avc"&&i.decoderConfig.description&&Wi())){let d=Zh(qe(i.decoderConfig.description)),h=d?.sequenceParameterSets[0];if(h&&h[0]===h[1]){N(d),h=h.subarray(1);let f=d.pictureParameterSets[0];f&&(f=f.subarray(1));let p=Gl({...d,sequenceParameterSets:[h],pictureParameterSets:f?[f]:[]});i.decoderConfig.description=p}}let a=e.timestamp;this.chunkTimestampsAreShiftedByDuration&&(a-=e.duration??0,s=s.clone({timestamp:a/1e6}));let l=Eh(this.preciseTimings,a,d=>d.microsecondTimestamp),c=l!==-1?this.preciseTimings[l]:null,u=null;this.emittedEncoderPackets===0&&s.type==="delta"&&i?.decoderConfig&&(u=D0(this.encodingConfig.codec,i.decoderConfig,s.data)),(c&&c.microsecondTimestamp===a||u!==null)&&(s=s.clone({timestamp:c?.timestampIsValid?c.timestamp:void 0,duration:c?.durationIsValid?c.duration:void 0,type:u??void 0})),q0(this.source._connectedTrack,s),this.encodingConfig.onEncodedPacket?.(s,i),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,s,i).catch(d=>{this.setError(d)}),this.emittedEncoderPackets++}recreateWebCodecsEncoders(){N(this.encoder),this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(e=>e?.close()),this.alphaFrameQueue.length=0,this.encodersReclaimed=!1,this.lastMultipleOfKeyFrameInterval=null,this.createWebCodecsEncoders()}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{if(this.frameRateLastSample){let i=this.encodingConfig.transform.frameRate,r=Rh(this.frameRateLastEndTimestamp,i);await this.padFrameRate(r)}}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&!this.encodersReclaimed&&(await this.encoder.flush(),await this.alphaEncoder?.flush(),await vm(25)))}finally{this.closed=!0,this.frameRateLastSample?.close(),this.frameRateLastSample=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&(this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(t=>t?.close()),this.alphaFrameQueue.length=0,this.splitter?.close())}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},X0=null,lw=()=>X0??=(async()=>{let n=null,e=new VideoEncoder({output:t=>{n??=t.timestamp},error:()=>{}});try{e.configure({codec:"avc1.64001f",width:1280,height:720});let t=new VideoFrame(new Uint8Array(1280*720*1.5),{format:"I420",codedWidth:1280,codedHeight:720,timestamp:0,duration:500});e.encode(t,{keyFrame:!0}),t.close(),await e.flush()}catch{return X0=null,!1}finally{e.state!=="closed"&&e.close()}return n===500})(),td=class{constructor(){this.worker=null,this.pendingRequests=new Map,this.nextRequestId=0}split(e){this.worker||(this.worker=wm("color-alpha-splitter",cw),this.worker.addEventListener("message",r=>{let s=r.data,o=this.pendingRequests.get(s.id);o&&(this.pendingRequests.delete(s.id),"error"in s?o.reject(new Error(s.error)):o.resolve({colorFrame:s.colorFrame,alphaFrame:s.alphaFrame}))}),this.worker.addEventListener("error",r=>{let s=new Error(r.message||"Color/alpha splitter worker error.");for(let o of this.pendingRequests.values())o.reject(s);this.pendingRequests.clear()}));let t=this.nextRequestId++,i=Hi();return this.pendingRequests.set(t,i),this.worker.postMessage({id:t,sourceFrame:e},{transfer:[e]}),i.promise}close(){this.worker?.terminate(),this.worker=null;let e=new Error("Color/alpha splitter closed.");for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}},cw=()=>{let n=null,e=Promise.resolve();self.addEventListener("message",s=>{let{id:o,sourceFrame:a}=s.data;e=e.then(async()=>{try{let{colorFrame:l,alphaFrame:c}=await t(a);self.postMessage({id:o,colorFrame:l,alphaFrame:c},{transfer:[l,c]})}catch(l){self.postMessage({id:o,error:l.message})}finally{a.close()}})});let t=async s=>{let o=s.format;if(!o)throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");let a=s.allocationSize();if((!n||n.byteLength!==a)&&(n=new Uint8Array(a)),await s.copyTo(n),o==="RGBA"||o==="BGRA")return i(n,o,s);if(o==="I420A"||o==="I420AP10"||o==="I420AP12"||o==="I422A"||o==="I422AP10"||o==="I422AP12"||o==="I444A"||o==="I444AP10"||o==="I444AP12")return r(n,o,s);throw new Error(`CPU color/alpha splitting does not support format '${o}'.`)},i=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=l*c,d=Math.ceil(l/2),h=Math.ceil(c/2),f=u+d*h*2,p=new Uint8Array(f);for(let S=0,b=3;S<u;S++,b+=4)p[S]=s[b];p.fill(128,u);let g=new VideoFrame(s,{format:o==="RGBA"?"RGBX":"BGRX",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0}),m={format:"I420",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[p.buffer]},y=new VideoFrame(p,m);return{colorFrame:g,alphaFrame:y}},r=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=o.includes("P10"),d=o.includes("P12"),h=u||d?2:1,f,p;o.startsWith("I420")?(f=Math.ceil(l/2),p=Math.ceil(c/2)):o.startsWith("I422")?(f=Math.ceil(l/2),p=c):(f=l,p=c);let g=l*c,m=f*p,y=g*h,S=m*h,b=g*h,v=y+S*2,E=o.replace("A",""),M=Math.ceil(l/2),C=Math.ceil(c/2),_=M*C,w=_*h,L=b+2*w,z=new Uint8Array(L),D=v;z.set(s.subarray(D,D+b),0);let A=b,P=u?512:d?2048:128;h===1?z.fill(P,A):new Uint16Array(z.buffer,A,2*_).fill(P);let x=u?"I420P10":d?"I420P12":"I420",B=new VideoFrame(s.subarray(0,v),{format:E,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:a.colorSpace}),R={format:x,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[z.buffer]},F=new VideoFrame(z,R);return{colorFrame:B,alphaFrame:F}}},Do=class extends ys{constructor(e,t){if(!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas))throw new TypeError("canvas must be an HTMLCanvasElement or OffscreenCanvas.");o0(t),super(t.codec),this._encoder=new ed(this,t),this._canvas=e}add(e,t=0,i){if(!Number.isFinite(e))throw new TypeError("timestamp must be a finite number.");if(!Number.isFinite(t)||t<0)throw new TypeError("duration must be a non-negative number.");this._ensureValidAdd();let r=new bi(this._canvas,{timestamp:e,duration:t});return this._encoder.add(r,!0,i)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},xs=class extends gs{constructor(e){if(super(),!In.includes(e))throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${In.join(", ")}.`);this._codec=e}},Jh=2048,nd=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.muxer=null,this.lastNumberOfChannels=null,this.lastSampleRate=null,this.addMutex=new mi,this.isPcmEncoder=!1,this.outputSampleSize=null,this.writeOutputValue=null,this.pcmMeta=null,this.pcmStartTimestamp=0,this.pcmEmittedFrames=0,this.pcmReadBuffer=new ArrayBuffer(0),this.pcmScratchView=null,this.pcmScratchFrames=0,this.customEncoder=null,this.customEncoderCallSerializer=new go,this.customEncoderQueueSize=0,this.lastEndSampleIndex=null,this.resampler=null,this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t){let i=null;try{if(this.checkForEncoderError(),i=await this.addMutex.acquire(),this.closed)return;if(this.lastNumberOfChannels!==null&&this.lastSampleRate!==null){if(e.numberOfChannels!==this.lastNumberOfChannels||e.sampleRate!==this.lastSampleRate)throw new Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${e.numberOfChannels} channels at ${e.sampleRate} Hz.`)}else this.lastNumberOfChannels=e.numberOfChannels,this.lastSampleRate=e.sampleRate;let r=this.encodingConfig;r.transform?.numberOfChannels!==void 0||r.transform?.sampleRate!==void 0?(this.resampler||(this.resampler=new jl({targetNumberOfChannels:r.transform.numberOfChannels??e.numberOfChannels,targetSampleRate:r.transform.sampleRate??e.sampleRate,onSample:async o=>{await this.processAndEncode(o,!0)}})),await this.resampler.add(e)):await this.processAndEncode(e,t)}finally{i?.(),t&&e.close()}}async processAndEncode(e,t){let i=this.encodingConfig;if(i.transform?.sampleFormat!==void 0&&n0(e.format)!==i.transform.sampleFormat){let r=i0(e,i.transform.sampleFormat);t&&e.close(),e=r,t=!0}if(i.transform?.process)try{let r=i.transform.process(e);if(nn(r)&&(r=await r),r===null)return;Array.isArray(r)||(r=[r]);try{for(let s of r)if(!(s instanceof rn))throw new TypeError("The audio process function must return an AudioSample, null, or an array of AudioSamples.");for(let s of r)await this.encodeSample(s,s!==e)}finally{for(let s of r)s instanceof rn&&s!==e&&s.close()}}finally{t&&e.close()}else await this.encodeSample(e,t)}async encodeSample(e,t){try{if(e.numberOfFrames===0||(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(e),this.encoderInitialized||await this.ensureEncoderPromise),N(this.encoderInitialized),this.closed))return;{let i=Math.round(e.timestamp*e.sampleRate),r=Math.round((e.timestamp+e.duration)*e.sampleRate);if(this.lastEndSampleIndex===null)this.lastEndSampleIndex=r;else{let s=i-this.lastEndSampleIndex;if(s>=64){let o=Pn(e.format)*e.numberOfChannels,a=new Uint8Array(o*Math.min(s,e.sampleRate));(e.format==="u8"||e.format==="u8-planar")&&a.fill(2**7);let l=s;for(;l>0;){let c=Math.min(l,e.sampleRate),u=new rn({data:a.subarray(0,o*c),_doNotCopy:!0,format:e.format,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,numberOfFrames:c,timestamp:this.lastEndSampleIndex/e.sampleRate});await this.encodeSample(u,!0),l-=c}}this.lastEndSampleIndex+=e.numberOfFrames}}if(this.encodingConfig.onEncodedSample?.(e),this.customEncoder){this.customEncoderQueueSize++;let i=e.clone(),r=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(i)).catch(s=>this.setError(s)).finally(()=>{this.customEncoderQueueSize--,i.close()});this.customEncoderQueueSize>=4&&await r,await this.lastMuxerPromise}else if(this.isPcmEncoder)await this.doPcmEncoding(e,t);else{N(this.encoder),this.checkForEncoderError();let i=e.toAudioData();try{this.encoder.encode(i)}finally{i.close()}t&&e.close(),this.encoder.encodeQueueSize>=4&&await new Promise(r=>this.encoder.addEventListener("dequeue",r,{once:!0})),await this.lastMuxerPromise}}finally{t&&e.close()}}async doPcmEncoding(e,t){N(this.outputSampleSize),N(this.writeOutputValue);let{numberOfChannels:i,numberOfFrames:r,sampleRate:s,timestamp:o}=e;this.pcmMeta||(this.pcmMeta={decoderConfig:{codec:this.encodingConfig.codec,numberOfChannels:i,sampleRate:s}},this.pcmStartTimestamp=o);let a=e.format==="s32"||e.format==="s32-planar",l=a?"s32":"f32",c=a?1/2147483648:1,u=e.allocationSize({planeIndex:0,format:l});this.pcmReadBuffer.byteLength<u&&(this.pcmReadBuffer=new ArrayBuffer(u));let d=a?new Int32Array(this.pcmReadBuffer,0,u/4):new Float32Array(this.pcmReadBuffer,0,u/4);e.copyTo(d,{planeIndex:0,format:l}),t&&e.close();let h=0;for(;h<r;){this.pcmScratchView??=new DataView(new ArrayBuffer(Jh*i*this.outputSampleSize));let f=Math.min(Jh-this.pcmScratchFrames,r-h),p=this.pcmScratchFrames*i,g=h*i;for(let m=0;m<f*i;m++)this.writeOutputValue(this.pcmScratchView,(p+m)*this.outputSampleSize,d[g+m]*c);this.pcmScratchFrames+=f,h+=f,this.pcmScratchFrames===Jh&&await this.emitPcmScratchPacket()}}async emitPcmScratchPacket(){N(this.outputSampleSize),N(this.pcmScratchView),N(this.pcmMeta?.decoderConfig);let{numberOfChannels:e,sampleRate:t}=this.pcmMeta.decoderConfig,i=this.pcmScratchFrames*e*this.outputSampleSize,r=new qt(new Uint8Array(this.pcmScratchView.buffer,0,i),"key",this.pcmStartTimestamp+this.pcmEmittedFrames/t,this.pcmScratchFrames/t);this.pcmEmittedFrames+=this.pcmScratchFrames,this.pcmScratchView=null,this.pcmScratchFrames=0,this.encodingConfig.onEncodedPacket?.(r,this.pcmMeta),await this.muxer.addEncodedAudioPacket(this.source._connectedTrack,r,this.pcmMeta)}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let{format:t,numberOfChannels:i,sampleRate:r,timestamp:s}=e,o=Po(this.encodingConfig.quality,this.encodingConfig.bitrate),a=Gh({numberOfChannels:i,sampleRate:r,...this.encodingConfig,quality:o});this.encodingConfig.onEncoderConfig?.(a),this.source._nominalBitrate=a.bitrate??null;let l=us.find(c=>c.supports(this.encodingConfig.codec,a));if(l)this.customEncoder=new l,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=a,this.customEncoder.onPacket=(c,u)=>{if(!(c instanceof qt))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(u!==void 0&&(!u||typeof u!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");this.encodingConfig.onEncodedPacket?.(c,u),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,c,u).catch(d=>{this.setError(d)})},this.customEncoder.onError=c=>{this.setError(c)},await this.customEncoder.init();else if(yt.includes(this.encodingConfig.codec))this.initPcmEncoder();else{if(typeof AudioEncoder>"u")throw new Error(Al("AudioEncoder"));let c;try{c=(await AudioEncoder.isConfigSupported(a)).supported??!1}catch{c=!1}if(!c)throw new Error(`This specific encoder configuration (${a.codec}, ${a.bitrate} bps, ${a.numberOfChannels} channels, ${a.sampleRate} Hz) is not supported in this environment. Consider using another codec or changing your audio parameters.`);let u=0;try{u=await uw(this.encodingConfig.codec,a.codec)}catch(p){Xe._error(`Couldn't detect the encoder priming delay for ${a.codec}. The encoded audio may be slightly out of sync.`,p)}let d=u/a.sampleRate,h=0,f=new Error("Encoding error").stack;this.encoder=new AudioEncoder({output:(p,g)=>{try{if(g?.decoderConfig&&(Y0(this.encodingConfig.codec,a,g.decoderConfig),this.encodingConfig.codec==="opus"&&g.decoderConfig.description)){let y=qe(g.decoderConfig.description);h=Xl(y).preSkip/Lo}let m=qt.fromEncodedChunk(p);m=m.clone({timestamp:Qr(m.timestamp-d-h,a.sampleRate),duration:p.duration!=null?Qr(m.duration,a.sampleRate):void 0}),Wi()&&(h=0),this.encodingConfig.onEncodedPacket?.(m,g),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,m,g).catch(y=>{this.setError(y)})}catch(m){this.setError(m)}},error:p=>{p.stack=f,this.setError(p)}}),this.encoder.configure(a),this.encodingConfig.codec==="aac"&&gi()&&$0(this.encoder,t,i,r,s)}N(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}initPcmEncoder(){this.isPcmEncoder=!0;let e=this.encodingConfig.codec,{dataType:t,sampleSize:i,littleEndian:r}=$t(e);switch(this.outputSampleSize=i,i){case 1:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint8(o,ft(Math.round(a*128)+128,0,255)):t==="signed"?this.writeOutputValue=(s,o,a)=>{s.setInt8(o,ft(Math.round(a*128),-128,127))}:t==="ulaw"?this.writeOutputValue=(s,o,a)=>{let l=ft(Math.round(a*32768),-32768,32767);s.setUint8(o,f0(l))}:t==="alaw"?this.writeOutputValue=(s,o,a)=>{let l=ft(Math.round(a*32768),-32768,32767);s.setUint8(o,p0(l))}:N(!1);break;case 2:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint16(o,ft(Math.round(a*32768)+32768,0,65535),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt16(o,ft(Math.round(a*32768),-32768,32767),r):N(!1);break;case 3:t==="unsigned"?this.writeOutputValue=(s,o,a)=>xo(s,o,ft(Math.round(a*8388608)+8388608,0,16777215),r):t==="signed"?this.writeOutputValue=(s,o,a)=>lm(s,o,ft(Math.round(a*8388608),-8388608,8388607),r):N(!1);break;case 4:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint32(o,ft(Math.round(a*2147483648)+2147483648,0,4294967295),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt32(o,ft(Math.round(a*2147483648),-2147483648,2147483647),r):t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat32(o,a,r):N(!1);break;case 8:t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat64(o,a,r):N(!1);break;default:gt(i),N(!1)}}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{this.resampler&&await this.resampler.finalize(),this.pcmScratchFrames>0&&await this.emitPcmScratchPacket()}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&await this.encoder.flush())}finally{this.closed=!0,this.resampler=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&this.encoder.state!=="closed"&&this.encoder.close()}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.isPcmEncoder?this.addMutex.pending:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},Qh=new Map,uw=(n,e)=>{let t=Qh.get(e);return t||(t=(async()=>{let s={codec:e,numberOfChannels:1,sampleRate:48e3,...zl(n)},o=4096,a=2*o,l="f32-planar",c=[],u=null,d=null,h=-1/0,f=0,p=null,g=new AudioEncoder({output:(v,E)=>{E?.decoderConfig&&(u??=E.decoderConfig),c.push(v)},error:v=>{p??=v}}),m=v=>{for(let E=0;E<v.length;E++)v[E]>h&&(h=v[E],d=f+E);f+=v.length};try{g.configure(s),n==="aac"&&gi()&&$0(g,l,1,48e3,0);let v=new Float32Array(1*a);v[o]=1;let E=new AudioData({data:v,format:l,numberOfChannels:1,numberOfFrames:a,sampleRate:48e3,timestamp:0});if(g.encode(E),E.close(),await g.flush(),p)throw p}catch(v){throw p??v}finally{g.state!=="closed"&&g.close()}N(u&&c.length>0);let y=u;Y0(n,s,y);let S=async()=>{if(typeof AudioDecoder>"u")throw new Error(Al("AudioDecoder"));let v=new AudioDecoder({output:E=>{try{let M=new Float32Array(E.numberOfFrames);E.copyTo(M,{planeIndex:0,format:l}),m(M)}finally{E.close()}},error:E=>{p??=E}});try{v.configure(y);for(let E of c)v.decode(E);if(await v.flush(),p)throw p;N(d!==null)}finally{v.state!=="closed"&&v.close()}};try{await S()}catch(v){let E=p??v;if(n!=="aac"||typeof OfflineAudioContext>"u")throw E;try{let M=hw(c,y),_=await new OfflineAudioContext(1,1,48e3).decodeAudioData(M);d=null,h=-1/0,f=0,m(_.getChannelData(0)),N(d!==null)}catch{throw E}}N(d!==null);let b=Math.round(c[0].timestamp/1e6*48e3);return d-o+b})(),Qh.set(e,t),t.catch(()=>Qh.delete(e)),t)},hw=(n,e)=>{N(e.description);let t=dr(qe(e.description)),{header:i,bitstream:r}=Cm(t),s=new Uint8Array(n.reduce((a,l)=>a+i.byteLength+l.byteLength,0)),o=0;for(let a of n){let l=i.byteLength+a.byteLength;Im(r,l),s.set(i,o),a.copyTo(s.subarray(o+i.byteLength,o+l)),o+=l}return s.buffer},$0=(n,e,t,i,r)=>{let o=Pn(e),a=new Uint8Array(o*1024*t);(e==="u8"||e==="u8-planar")&&a.fill(2**7);let l=new AudioData({data:a,format:e,numberOfChannels:t,numberOfFrames:1024,sampleRate:i,timestamp:Math.round(1e6*(r-1024/i))});n.encode(l),l.close()},Y0=(n,e,t)=>{if(n==="aac"){if(t.description&&t.description.byteLength>0&&qe(t.description)[0]===3){let{decoderSpecificInfo:r}=zm(ti.tempFromBytes(qe(t.description)));t.description=r??void 0}let i=!1;if(!t.description||t.description.byteLength<2?i=!0:i=dr(qe(t.description)).objectType===0,i){let r=Number(ut(e.codec.split(".")));t.description=is({objectType:r,outputNumberOfChannels:t.numberOfChannels,outputSampleRate:t.sampleRate,programConfigElement:null})}}},Oo=class extends xs{constructor(e){l0(e),super(e.codec),this._encoder=new nd(this,e)}add(e){if(!(e instanceof rn))throw new TypeError("audioSample must be an AudioSample.");return this._ensureValidAdd(),this._encoder.add(e,!1)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},No=class extends gs{constructor(e){if(super(),!ei.includes(e))throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${ei.join(", ")}.`);this._codec=e}}});var Xt,yt,ko,In,ei,Fo,Z0,gr,Zl,K0,J0,Uo,rd,dw,u0,Q0,Kl,j0,h0,eg,Lo,sd,tg,$t,Io,d0,zl,fw,pw,mw,gw,yw,bs,xw,_s,Jl,_i=_e(()=>{ss();Bo();pt();Xt=["avc","hevc","vp9","av1","vp8","prores"],yt=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],ko=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],In=[...ko,...yt],ei=["webvtt"],Fo=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Z0=[{maxPictureSize:36864,maxBitrate:128e3,tier:"L",level:30},{maxPictureSize:122880,maxBitrate:15e5,tier:"L",level:60},{maxPictureSize:245760,maxBitrate:3e6,tier:"L",level:63},{maxPictureSize:552960,maxBitrate:6e6,tier:"L",level:90},{maxPictureSize:983040,maxBitrate:1e7,tier:"L",level:93},{maxPictureSize:2228224,maxBitrate:12e6,tier:"L",level:120},{maxPictureSize:2228224,maxBitrate:3e7,tier:"H",level:120},{maxPictureSize:2228224,maxBitrate:2e7,tier:"L",level:123},{maxPictureSize:2228224,maxBitrate:5e7,tier:"H",level:123},{maxPictureSize:8912896,maxBitrate:25e6,tier:"L",level:150},{maxPictureSize:8912896,maxBitrate:1e8,tier:"H",level:150},{maxPictureSize:8912896,maxBitrate:4e7,tier:"L",level:153},{maxPictureSize:8912896,maxBitrate:16e7,tier:"H",level:153},{maxPictureSize:8912896,maxBitrate:6e7,tier:"L",level:156},{maxPictureSize:8912896,maxBitrate:24e7,tier:"H",level:156},{maxPictureSize:35651584,maxBitrate:6e7,tier:"L",level:180},{maxPictureSize:35651584,maxBitrate:24e7,tier:"H",level:180},{maxPictureSize:35651584,maxBitrate:12e7,tier:"L",level:183},{maxPictureSize:35651584,maxBitrate:48e7,tier:"H",level:183},{maxPictureSize:35651584,maxBitrate:24e7,tier:"L",level:186},{maxPictureSize:35651584,maxBitrate:8e8,tier:"H",level:186}],gr=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],Zl=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],K0=".01.01.01.01.00",J0=".0.110.01.01.01.0",Uo=["ap4x","ap4h","apch","apcn","apcs","apco"],rd=["dtsc","dtsh","dtsl","dtse"],dw=[{fourCc:"apco",bitrate:45e6,alpha:!1},{fourCc:"apcs",bitrate:102e6,alpha:!1},{fourCc:"apcn",bitrate:147e6,alpha:!1},{fourCc:"apch",bitrate:22e7,alpha:!1},{fourCc:"ap4h",bitrate:33e7,alpha:!0},{fourCc:"ap4x",bitrate:5e8,alpha:!0}],u0=(n,e,t,i,r)=>{if(n==="avc"){let s=gi(),o=s?66:100,a=Math.ceil(e/16)*Math.ceil(t/16),l=Fo.find(f=>a<=f.maxMacroblocks&&i<=f.maxBitrate)??ut(Fo),c=l?l.level:0,u=o.toString(16).padStart(2,"0"),d=s?"40":"00",h=c.toString(16).padStart(2,"0");return`avc1.${u}${d}${h}`}else if(n==="hevc"){let l=e*t,c=Z0.find(d=>l<=d.maxPictureSize&&i<=d.maxBitrate)??ut(Z0);return`hvc1.1.6.${c.tier}${c.level}.B0`}else{if(n==="vp8")return"vp8";if(n==="vp9"){let o=e*t;return`vp09.00.${(gr.find(c=>o<=c.maxPictureSize&&i<=c.maxBitrate)??ut(gr)).level.toString().padStart(2,"0")}.08`}else if(n==="av1"){let o=e*t,a=Zl.find(u=>o<=u.maxPictureSize&&e<=u.maxHSize&&t<=u.maxVSize&&i<=u.maxBitrate)??ut(Zl);return`av01.0.${a.level.toString().padStart(2,"0")}${a.tier}.08`}else if(n==="prores"){let o=Math.pow(e*t/2073600,.95),a=dw.filter(u=>u.alpha===r),l=a[0].fourCc,c=1/0;for(let{fourCc:u,bitrate:d}of a){let h=Math.abs(d*o-i);h<c&&(c=h,l=u)}return l}else gt(n)}throw new TypeError(`Unhandled codec '${String(n)}'.`)},Q0=n=>{let e=n.split("."),t=Number(e[1]),i=Number(e[2]),r=Number(e[3]),s=e[4]?Number(e[4]):1;return[1,1,t,2,1,i,3,1,r,4,1,s]},Kl=n=>{let e=n.split("."),r=(1<<7)+1,s=Number(e[1]),o=e[2],a=Number(o.slice(0,-1)),l=(s<<5)+a,c=o.slice(-1)==="H"?1:0,u=Number(e[3]),d=u===8?0:1,h=u===12?1:0,f=e[4]?Number(e[4]):0,p=e[5]?Number(e[5][0]):1,g=e[5]?Number(e[5][1]):1,m=e[5]?Number(e[5][2]):0,y=(c<<7)+(d<<6)+(h<<5)+(f<<4)+(p<<3)+(g<<2)+m;return[r,l,y,0]},j0=n=>{let{codec:e,codecDescription:t,colorSpace:i,avcCodecInfo:r,hevcCodecInfo:s,vp9CodecInfo:o,av1CodecInfo:a,proresFormat:l}=n;if(e==="avc"){if(N(n.avcType!==null),r){let c=new Uint8Array([r.avcProfileIndication,r.profileCompatibility,r.avcLevelIndication]);return`avc${n.avcType}.${Mh(c)}`}if(!t||t.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${n.avcType}.${Mh(t.subarray(1,4))}`}else if(e==="hevc"){N(n.hevcType!==null);let c,u,d,h,f,p;if(s)c=s.generalProfileSpace,u=s.generalProfileIdc,d=Th(s.generalProfileCompatibilityFlags),h=s.generalTierFlag,f=s.generalLevelIdc,p=[...s.generalConstraintIndicatorFlags];else{if(!t||t.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let m=mt(t),y=m.getUint8(1);c=y>>6&3,u=y&31,d=Th(m.getUint32(2)),h=y>>5&1,f=m.getUint8(12),p=[];for(let S=0;S<6;S++)p.push(m.getUint8(6+S))}let g=`${n.hevcType}.`;for(g+=["","A","B","C"][c]+u,g+=".",g+=d.toString(16).toUpperCase(),g+=".",g+=h===0?"L":"H",g+=f;p.length>0&&p[p.length-1]===0;)p.pop();return p.length>0&&(g+=".",g+=p.map(m=>m.toString(16).toUpperCase()).join(".")),g}else{if(e==="vp8")return"vp8";if(e==="vp9"){let c=n.width*n.height,u=ut(gr).level;for(let v of gr)if(c<=v.maxPictureSize){u=v.level;break}if(!o)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let d=o.profile.toString().padStart(2,"0"),h=(o.level===0?u:o.level).toString().padStart(2,"0"),f=o.bitDepth.toString().padStart(2,"0"),p=o.chromaSubsampling.toString().padStart(2,"0"),g=o.colourPrimaries.toString().padStart(2,"0"),m=o.transferCharacteristics.toString().padStart(2,"0"),y=o.matrixCoefficients.toString().padStart(2,"0"),S=o.videoFullRangeFlag.toString().padStart(2,"0"),b=`vp09.${d}.${h}.${f}.${p}`;return b+=`.${g}.${m}.${y}.${S}`,b.endsWith(K0)&&(b=b.slice(0,-K0.length)),b}else if(e==="av1"){if(!a){let v=n.width*n.height,E=ut(Zl).level;for(let M of Zl)if(v<=M.maxPictureSize&&n.width<=M.maxHSize&&n.height<=M.maxVSize){E=M.level;break}return`av01.0.${E.toString().padStart(2,"0")}M.08`}let c=a.profile,u=a.level.toString().padStart(2,"0"),d=a.tier?"H":"M",h=a.bitDepth.toString().padStart(2,"0"),f=a.monochrome?"1":"0",p=100*a.chromaSubsamplingX+10*a.chromaSubsamplingY+1*(a.chromaSubsamplingX&&a.chromaSubsamplingY?a.chromaSamplePosition:0),g,m,y,S;B0(a)?(g=a.colourPrimaries,m=a.transferCharacteristics,y=a.matrixCoefficients,S=a.videoFullRangeFlag):(g=i?.primaries?Tn[i.primaries]:1,m=i?.transfer?En[i.transfer]:1,y=i?.matrix?Cn[i.matrix]:1,S=i?.fullRange?1:0);let b=`av01.${c}.${u}${d}.${h}`;return b+=`.${f}.${p.toString().padStart(3,"0")}`,b+=`.${g.toString().padStart(2,"0")}`,b+=`.${m.toString().padStart(2,"0")}`,b+=`.${y.toString().padStart(2,"0")}`,b+=`.${S}`,b.endsWith(J0)&&(b=b.slice(0,-J0.length)),b}else{if(e==="prores")return l??"apch";e!==null&&gt(e)}}throw new TypeError(`Unhandled codec '${e}'.`)},h0=n=>{if(n==="aac")return"mp4a.40.2";if(n==="mp3")return"mp3";if(n==="opus")return"opus";if(n==="vorbis")return"vorbis";if(n==="flac")return"flac";if(n==="ac3")return"ac-3";if(n==="eac3")return"ec-3";if(n==="dts")return"dtsc";if(n==="truehd")return"mlpa";if(yt.includes(n))return n;throw new TypeError(`Unhandled codec '${n}'.`)},eg=(n,e)=>{switch(n){case"aac":{if(!e.description)return 1024/e.sampleRate;let t=dr(qe(e.description));if(t.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return t.frameLength/t.coreSampleRate}case"opus":return sd;case"mp3":{let{sampleRate:t,numberOfChannels:i}=e,r=t>=32e3,s=r?1152:576,o=r?32e3:8e3,a=r?511:255,l=r?i===1?17:32:i===1?9:17,u=Math.floor(s/8*o/t)-4-l;return(1+Math.ceil(a/u))*s/t}case"vorbis":{N(e.description);let t=qe(e.description),i=1,r=2;for(;r>0;)t[i++]<255&&r--;return(1<<(t[i+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:gt(n),N(!1)}},Lo=48e3,sd=.4,tg=/^pcm-([usf])(\d+)(be)?$/,$t=n=>{if(N(yt.includes(n)),n==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(n==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=tg.exec(n);N(e);let t;e[1]==="u"?t="unsigned":e[1]==="s"?t="signed":t="float";let i=Number(e[2])/8,r=e[3]!=="be",s=n==="pcm-u8"?2**7:0;return{dataType:t,sampleSize:i,littleEndian:r,silentValue:s}},Io=n=>n.startsWith("avc1")||n.startsWith("avc3")?"avc":n.startsWith("hev1")||n.startsWith("hvc1")?"hevc":n==="vp8"?"vp8":n.startsWith("vp09")?"vp9":n.startsWith("av01")?"av1":Uo.includes(n)?"prores":n==="mp3"||n==="mp4a.69"||n==="mp4a.6B"||n==="mp4a.6b"||n==="mp4a.40.34"?"mp3":n.startsWith("mp4a.40.")||n==="mp4a.67"?"aac":n==="opus"||n==="Opus"?"opus":n==="vorbis"?"vorbis":n==="flac"||n==="fLaC"?"flac":n==="ac-3"||n==="ac3"?"ac3":n==="ec-3"||n==="eac3"?"eac3":rd.includes(n)?"dts":n==="mlpa"?"truehd":n==="ulaw"?"ulaw":n==="alaw"?"alaw":tg.test(n)?n:n==="webvtt"?"webvtt":null,d0=n=>n==="avc"?{avc:{format:"avc"}}:n==="hevc"?{hevc:{format:"hevc"}}:{},zl=n=>n==="aac"?{aac:{format:"aac"}}:n==="opus"?{opus:{format:"opus"}}:{},fw=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Uo],pw=/^(avc1|avc3)\.[0-9a-fA-F]{6}$/,mw=/^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,gw=/^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,yw=/^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,bs=(n,e)=>{if(!n)throw new TypeError("Video chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Video chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Video chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!fw.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.codedWidth)||n.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(n.decoderConfig.codedHeight)||n.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(n.decoderConfig.displayAspectWidth!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectWidth)||n.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectHeight!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectHeight)||n.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectWidth!==void 0!=(n.decoderConfig.displayAspectHeight!==void 0))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(n.decoderConfig.description!==void 0&&!Jr(n.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.colorSpace!==void 0){let{colorSpace:t}=n.decoderConfig;if(typeof t!="object")throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");let i=Object.keys(Tn);if(t.primaries!=null&&!i.includes(t.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${i.join(", ")}.`);let r=Object.keys(En);if(t.transfer!=null&&!r.includes(t.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${r.join(", ")}.`);let s=Object.keys(Cn);if(t.matrix!=null&&!s.includes(t.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);if(t.fullRange!=null&&typeof t.fullRange!="boolean")throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(n.decoderConfig.codec.startsWith("avc1")||n.decoderConfig.codec.startsWith("avc3")){if(!pw.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(n.decoderConfig.codec.startsWith("hev1")||n.decoderConfig.codec.startsWith("hvc1")){if(!mw.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(n.decoderConfig.codec.startsWith("vp8")){if(n.decoderConfig.codec!=="vp8")throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')}else if(n.decoderConfig.codec.startsWith("vp09")){if(!gw.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')}else if(n.decoderConfig.codec.startsWith("av01")){if(!yw.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')}else if(Uo.some(t=>n.decoderConfig.codec.startsWith(t))&&!Uo.some(t=>n.decoderConfig.codec===t))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Uo.join(", ")}.`);if(e!==null&&Io(n.decoderConfig.codec)!==e)throw new TypeError(`Video chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},xw=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts","mlpa"],_s=(n,e)=>{if(!n)throw new TypeError("Audio chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Audio chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!xw.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.sampleRate)||n.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(n.decoderConfig.numberOfChannels)||n.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(n.decoderConfig.description!==void 0&&!Jr(n.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.codec.startsWith("mp4a")&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b"){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.40.42","mp4a.67"].includes(n.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("mp3")||n.decoderConfig.codec.startsWith("mp4a")){if(n.decoderConfig.codec!=="mp3"&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b")throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')}else if(n.decoderConfig.codec.startsWith("opus")){if(n.decoderConfig.codec!=="opus")throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');if(n.decoderConfig.description&&n.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(n.decoderConfig.codec.startsWith("vorbis")){if(n.decoderConfig.codec!=="vorbis")throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');if(!n.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("flac")){if(n.decoderConfig.codec!=="flac")throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');if(!n.decoderConfig.description||n.decoderConfig.description.byteLength<42)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("ac-3")||n.decoderConfig.codec.startsWith("ac3")){if(n.decoderConfig.codec!=="ac-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')}else if(n.decoderConfig.codec.startsWith("ec-3")||n.decoderConfig.codec.startsWith("eac3")){if(n.decoderConfig.codec!=="ec-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')}else if(n.decoderConfig.codec.startsWith("dts")){if(!rd.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${rd.join(", ")}.`)}else if(n.decoderConfig.codec.startsWith("mlpa")){if(n.decoderConfig.codec!=="mlpa")throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".')}else if((n.decoderConfig.codec.startsWith("pcm")||n.decoderConfig.codec.startsWith("ulaw")||n.decoderConfig.codec.startsWith("alaw"))&&!yt.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${yt.join(", ")}).`);if(e!==null&&Io(n.decoderConfig.codec)!==e)throw new TypeError(`Audio chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},Jl=n=>{if(!n)throw new TypeError("Subtitle metadata must be provided.");if(typeof n!="object")throw new TypeError("Subtitle metadata must be an object.");if(!n.config)throw new TypeError("Subtitle metadata must include a config object.");if(typeof n.config!="object")throw new TypeError("Subtitle metadata config must be an object.");if(typeof n.config.description!="string")throw new TypeError("Subtitle metadata config description must be a string.")}});var ws,od,ad=_e(()=>{pt();ws=class{constructor(e){this.mutex=new mi,this.trackPacketOrderValidators=new WeakMap,this.output=e}async onTrackClose(e){}validateTimestamp(e,t,i){let r=this.trackPacketOrderValidators.get(e);r||(r=new od,this.trackPacketOrderValidators.set(e,r));let s=i?"key":"delta";if(r.digest(t,s))return;if(r.maxTimestamp===null)throw new Error("First packet must be a key packet.");let o=s==="key"?r.maxTimestamp:r.maxTimestampBeforeLastKeyPacket;throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${o}s.`)}},od=class{constructor(){this.maxTimestamp=null,this.maxTimestampBeforeLastKeyPacket=null}check(e,t){if(this.maxTimestamp===null)return t==="key";let i=t==="key"?this.maxTimestamp:this.maxTimestampBeforeLastKeyPacket;return i===null||e>=i}digest(e,t){return this.check(e,t)?(t==="key"&&(this.maxTimestampBeforeLastKeyPacket=this.maxTimestamp),this.maxTimestamp=Math.max(this.maxTimestamp??-1/0,e),!0):!1}}});var yr,Ee,sn,it,we,zo,sg,K,Bn,Ln,ng,bw,og,fn,ld,cd,ze,ag,ve,De,lg,hd,dd,Vo,cg,vs,_w,ww,vw,Sw,Aw,Mw,Tw,Ew,fd,Cw,Rw,Pw,Iw,Fw,Bw,Lw,Dw,Ow,Nw,Uw,pd,kw,zw,Vw,Hw,ig,Ww,Gw,qw,ud,ni,Xw,$w,Yw,jw,ii,ug,hg,Zw,Kw,Jw,Qw,ev,tv,nv,iv,rv,sv,ov,dg,av,lv,md,cv,fg,uv,hv,dv,fv,pg,pv,mv,mg,gg,yg,gv,yv,ri,rg,xv,xg,bv,_v,Fn,wv,vv,bg,Sv,Av,Mv,_g,wg=_e(()=>{pt();_i();Yl();gd();Bo();Tl();wo();Lh();yr=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(e){this.helperView.setUint32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(e){this.helperView.setUint32(0,Math.floor(e/2**32),!1),this.helperView.setUint32(4,e,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)this.helperView.setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.writer.write(this.helper);e.length%8!==0&&this.writer.write(this.helper.subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.writer.getPos()),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.writer.write(e.contents);else{let t=this.writer.getPos();if(this.writeBoxHeader(e,0),e.contents&&this.writer.write(e.contents),e.children)for(let s of e.children)s&&this.writeBox(s);let i=this.writer.getPos(),r=e.size??i-t;this.writer.seek(t),this.writeBoxHeader(e,r),this.writer.seek(i)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.offsets.get(e);N(t!==void 0);let i=this.writer.getPos();this.writer.seek(t),this.writeBox(e),this.writer.seek(i)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let i of e.children)i&&(t+=this.measureBox(i));return t}}},Ee=new Uint8Array(8),sn=new DataView(Ee.buffer),it=n=>[(n%256+256)%256],we=n=>(sn.setUint16(0,n,!1),[Ee[0],Ee[1]]),zo=n=>(sn.setInt16(0,n,!1),[Ee[0],Ee[1]]),sg=n=>(sn.setUint32(0,n,!1),[Ee[1],Ee[2],Ee[3]]),K=n=>(sn.setUint32(0,n,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),Bn=n=>(sn.setInt32(0,n,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),Ln=n=>(sn.setUint32(0,Math.floor(n/2**32),!1),sn.setUint32(4,n,!1),[Ee[0],Ee[1],Ee[2],Ee[3],Ee[4],Ee[5],Ee[6],Ee[7]]),ng=n=>(sn.setInt32(0,Math.floor(n/2**32),!1),sn.setUint32(4,n,!1),[Ee[0],Ee[1],Ee[2],Ee[3],Ee[4],Ee[5],Ee[6],Ee[7]]),bw=n=>(sn.setFloat64(0,n,!1),[Ee[0],Ee[1],Ee[2],Ee[3],Ee[4],Ee[5],Ee[6],Ee[7]]),og=n=>(sn.setInt16(0,2**8*n,!1),[Ee[0],Ee[1]]),fn=n=>(sn.setInt32(0,2**16*n,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),ld=n=>(sn.setInt32(0,2**30*n,!1),[Ee[0],Ee[1],Ee[2],Ee[3]]),cd=(n,e)=>{let t=[],i=n;do{let r=i&127;i>>=7,t.length>0&&(r|=128),t.push(r),e!==void 0&&e--}while(i>0||e);return t.reverse()},ze=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},ag=n=>[fn(n[0]),fn(n[1]),ld(n[2]),fn(n[3]),fn(n[4]),ld(n[5]),fn(n[6]),fn(n[7]),ld(n[8])],ve=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),De=(n,e,t,i,r)=>ve(n,[it(e),sg(t),i??[]],r),lg=n=>n.isQuickTime?ve("ftyp",[ze("qt  "),K(512),ze("qt  ")]):n.fragmented?n.cmaf?ve("ftyp",[ze("iso5"),K(512),ze("iso5"),ze("iso6"),ze("mp41"),ze("cmfc"),ze("dash")]):ve("ftyp",[ze("iso5"),K(512),ze("iso5"),ze("iso6"),ze("mp41")]):ve("ftyp",[ze("isom"),K(512),ze("isom"),n.holdsAvc?ze("avc1"):[],ze("mp41")]),hd=()=>ve("styp",[ze("iso5"),K(0),ze("iso5"),ze("iso6"),ze("mp41"),ze("cmfc"),ze("dash")]),dd=(n,e)=>{N(e<2**31);let t=Math.max(0,n.minWrittenTimestamp),i=Math.max(0,n.maxWrittenEndTimestamp-t);Number.isFinite(i)||(i=0);let r=Ve(i,Yt);if(r>=2**32)throw new Error("CMAF segments must be shorter than 20.712612 hours.");return De("sidx",1,0,[K(1),K(Yt),Ln(Ve(t,Yt)),Ln(0),we(0),we(1),K(e),K(r),K(0)])},Vo=n=>({type:"mdat",largeSize:n}),cg=n=>({type:"free",size:n}),vs=n=>ve("moov",void 0,[_w(n.creationTime,n.trackDatas),...n.trackDatas.map(e=>ww(e,n.creationTime)),n.isFragmented?av(n.trackDatas):null,gv(n)]),_w=(n,e)=>{let t=Math.max(0,...e.map(o=>Math.max(0,Ve(xr(o),Yt)+Ve(o.startTimestampOffset??0,Yt)))),i=Math.max(0,...e.map(o=>o.track.id))+1,r=!Yn(n)||!Yn(t),s=r?Ln:K;return De("mvhd",+r,0,[s(n),s(n),K(Yt),s(t),fn(1),og(1),Array(10).fill(0),ag(Sh),Array(24).fill(0),K(i)])},ww=(n,e)=>{let t=vg(n),i=n.startTimestampOffset!==null&&n.startTimestampOffset!==0;return ve("trak",void 0,[vw(n,e),i?Sw(n):null,Aw(n,e),t.name!==void 0?ve("udta",void 0,[ve("name",[...ht.encode(t.name)])]):null])},vw=(n,e)=>{let t=Math.max(0,Ve(xr(n),Yt)+Ve(n.startTimestampOffset??0,Yt)),i=!Yn(e)||!Yn(t),r=i?Ln:K,s;if(n.type==="video"&&n.track.metadata.transformationMatrix)s=n.track.metadata.transformationMatrix;else if(n.type==="video"){let{rotation:l,flip:c}=n.track.metadata,u=Kr(_l(l??0),om(c?-1:1,1));s=rm(u,n.info.width,n.info.height)}else s=Sh;let o=2;n.track.metadata.disposition?.default!==!1&&(o|=1);let a=n.type==="video"?0:n.type==="audio"?1:n.type==="subtitle"?2:gt(n);return De("tkhd",+i,o,[r(e),r(e),K(n.track.id),K(0),r(t),Array(8).fill(0),we(0),we(a),og(n.type==="audio"?1:0),we(0),ag(s),fn(n.type==="video"?n.info.width:0),fn(n.type==="video"?n.info.height:0)])},Sw=n=>{let e=n.startTimestampOffset;if(N(e!==null),e>0){let t=Ve(e,Yt),i=Ve(xr(n),Yt),r=!Yn(t)||!Yn(i),s=r?Ln:K,o=r?ng:Bn;return ve("edts",void 0,[De("elst",r?1:0,0,[K(2),s(t),o(-1),fn(1),s(i),o(0),fn(1)])])}else{let t=Ve(-e,n.timescale),i=Math.max(0,Ve(xr(n),Yt)+Ve(e,Yt)),r=!Ah(t)||!Yn(i),s=r?Ln:K,o=r?ng:Bn;return ve("edts",void 0,[De("elst",r?1:0,0,[K(1),s(i),o(t),fn(1)])])}},Aw=(n,e)=>ve("mdia",void 0,[Mw(n,e),fd(!0,Tw[n.type],Ew[n.type],void 0,n.muxer.isQuickTime),Cw(n)]),Mw=(n,e)=>{let t=Ve(xr(n),n.timescale),i=!Yn(e)||!Yn(t),r=i?Ln:K;return De("mdhd",+i,0,[r(e),r(e),K(n.timescale),r(t),we(_g(n.track.metadata.languageCode??vl)),we(0)])},Tw={video:"vide",audio:"soun",subtitle:"text"},Ew={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},fd=(n,e,t,i="\0\0\0\0",r=!1)=>De("hdlr",0,0,[n?ze("mhlr"):K(0),ze(e),ze(i),K(0),K(0),r?[it(t.length),ze(t)]:ze(t,!0)]),Cw=n=>ve("minf",void 0,[Fw[n.type](),Bw(),Ow(n)]),Rw=()=>De("vmhd",0,1,[we(0),we(0),we(0),we(0)]),Pw=()=>De("smhd",0,0,[we(0),we(0)]),Iw=()=>De("nmhd",0,0),Fw={video:Rw,audio:Pw,subtitle:Iw},Bw=()=>ve("dinf",void 0,[Lw()]),Lw=()=>De("dref",0,0,[K(1)],[Dw()]),Dw=()=>De("url ",0,1),Ow=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return ve("stbl",void 0,[Nw(n),ev(n),e?sv(n):null,e?ov(n):null,nv(n),iv(n),rv(n),tv(n),...dg(n.samples,!1)])},Nw=n=>{let e;if(n.type==="video")e=Uw(wv(n.track.source._codec,n.info.decoderConfig.codec),n);else if(n.type==="audio"){let t=bg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime);N(t),e=Gw(t,n)}else n.type==="subtitle"&&(e=Jw(Av[n.track.source._codec],n));return N(e),De("stsd",0,0,[K(1)],[e])},Uw=(n,e)=>ve(n,[Array(6).fill(0),we(1),we(0),we(0),Array(12).fill(0),we(e.info.width),we(e.info.height),K(4718592),K(4718592),K(0),we(1),it(fr.length),ze(fr),Array(31-fr.length).fill(0),we(e.info.hasAlphaChannel?32:24),zo(65535)],[vv[e.track.source._codec]?.(e)??null,kw(e),wl(e.info.decoderConfig.colorSpace)?null:zw(e),pd(e)]),pd=n=>n.avgBitrate===0&&n.maxBitrate===0?null:ve("btrt",[K(0),K(n.maxBitrate),K(n.avgBitrate)]),kw=n=>n.info.pixelAspectRatio.num===n.info.pixelAspectRatio.den?null:ve("pasp",[K(n.info.pixelAspectRatio.num),K(n.info.pixelAspectRatio.den)]),zw=n=>{let e=n.info.decoderConfig.colorSpace;return ve("colr",[ze(n.muxer.isQuickTime?"nclc":"nclx"),we(e?.primaries!=null?Tn[e.primaries]:2),we(e?.transfer!=null?En[e.transfer]:2),we(e?.matrix!=null?Cn[e.matrix]:2),n.muxer.isQuickTime?[]:it((e?.fullRange?1:0)<<7)])},Vw=n=>n.info.decoderConfig&&ve("avcC",[...qe(n.info.decoderConfig.description)]),Hw=n=>n.info.decoderConfig&&ve("hvcC",[...qe(n.info.decoderConfig.description)]),ig=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig,t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),s=t[3]?Number(t[3]):8,o=t[4]?Number(t[4]):1,a=t[8]?Number(t[8]):Number(e.colorSpace?.fullRange??0),l=(s<<4)+(o<<1)+a,c=t[5]?Number(t[5]):e.colorSpace?.primaries?Tn[e.colorSpace.primaries]:1,u=t[6]?Number(t[6]):e.colorSpace?.transfer?En[e.colorSpace.transfer]:1,d=t[7]?Number(t[7]):e.colorSpace?.matrix?Cn[e.colorSpace.matrix]:1;return De("vpcC",1,0,[it(i),it(r),it(l),it(c),it(u),it(d),we(0)])},Ww=n=>ve("av1C",Kl(n.info.decoderConfig.codec)),Gw=(n,e)=>{let t=0,i,r=16,s=e.info.sampleRate,o=Sv(e.track.source._codec,e.muxer.isQuickTime)?.(e)??null,a=yt.includes(e.track.source._codec);if(a){let l=e.track.source._codec,{sampleSize:c}=$t(l);r=8*c}else if(e.track.source._codec==="flac"){let l=e.info.decoderConfig?.description;N(l);let c=new $e(qe(l));for(c.skipBits(167),r=c.readBits(5)+1;s>=2**16;)s=Math.floor(s/2)}if(e.muxer.isQuickTime&&e.track.source._codec!=="truehd"&&(t=e.info.sampleRate<2**16&&e.info.numberOfChannels<=2?1:2),t===0)i=[Array(6).fill(0),we(1),we(t),we(0),K(0),we(e.info.numberOfChannels),we(r),we(0),we(0),e.track.source._codec==="truehd"?K(e.info.sampleRate):[we(s<2**16?s:0),we(0)]];else if(t===1){let l=a?0:-2;i=[Array(6).fill(0),we(1),we(t),we(0),K(0),we(e.info.numberOfChannels),we(Math.min(r,16)),zo(l),we(0),we(e.info.sampleRate<2**16?e.info.sampleRate:0),we(0),a?[K(1),K(r/8),K(e.info.numberOfChannels*r/8)]:[K(0),K(0),K(0)],K(2)]}else if(t===2){let l=0;if(a){let{dataType:c,littleEndian:u}=$t(e.track.source._codec);c!=="ulaw"&&c!=="alaw"&&(n="lpcm",o=null,l=(c==="float"?1:0)|(u?0:2)|(c==="signed"?4:0)|8)}i=[Array(6).fill(0),we(1),we(t),we(0),K(0),we(3),we(16),zo(-2),we(0),K(65536),K(72),bw(e.info.sampleRate),K(e.info.numberOfChannels),K(2130706432),a?[K(r),K(l),K(e.info.numberOfChannels*r/8),K(1)]:[K(0),K(0),K(0),K(0)]]}else gt(t),N(!1);return ve(n,i,[(n==="ipcm"||n==="fpcm")&&e.info.sampleRate>=2**16?qw(e):null,o,pd(e)])},qw=n=>De("srat",0,0,[K(n.info.sampleRate)]),ud=n=>{let e;switch(n.track.source._codec){case"aac":e=64;break;case"mp3":e=107;break;case"vorbis":e=221;break;default:throw new Error(`Unhandled audio codec: ${n.track.source._codec}`)}let t=[...it(e),...it(21),...sg(0),...K(n.maxBitrate),...K(n.avgBitrate)];if(n.info.decoderConfig.description){let i=qe(n.info.decoderConfig.description);t=[...t,...it(5),...cd(i.byteLength),...i]}return t=[...we(1),...it(0),...it(4),...cd(t.length),...t,...it(6),...it(1),...it(2)],t=[...it(3),...cd(t.length),...t],De("esds",0,0,t)},ni=n=>ve("wave",void 0,[Xw(n),n.track.source._codec==="ac3"?ug(n):n.track.source._codec==="eac3"?hg(n):$w(n),ve("\0\0\0\0")]),Xw=n=>ve("frma",[ze(bg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime))]),$w=n=>{let{littleEndian:e}=$t(n.track.source._codec);return ve("enda",[we(+e)])},Yw=n=>{let e=n.info.numberOfChannels,t=312,i=n.info.sampleRate,r=0,s=0,o=new Uint8Array(0),a=n.info.decoderConfig?.description;if(a){N(a.byteLength>=18);let l=qe(a),c=Xl(l);e=c.outputChannelCount,t=c.preSkip,i=c.inputSampleRate,r=c.outputGain,s=c.channelMappingFamily,c.channelMappingTable&&(o=c.channelMappingTable)}return ve("dOps",[it(0),it(e),we(t),K(i),zo(r),it(s),...o])},jw=n=>{let e=n.info.decoderConfig?.description;N(e);let t=qe(e);return De("dfLa",0,0,[...t.subarray(4)])},ii=n=>{let{littleEndian:e,sampleSize:t}=$t(n.track.source._codec),i=+e;return De("pcmC",0,0,[it(i),it(8*t)])},ug=n=>{N(n.info.primingPacket);let e=N0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");let t=new Uint8Array(3),i=new $e(t);return i.writeBits(2,e.fscod),i.writeBits(5,e.bsid),i.writeBits(3,e.bsmod),i.writeBits(3,e.acmod),i.writeBits(1,e.lfeon),i.writeBits(5,e.bitRateCode),i.writeBits(5,0),ve("dac3",[...t])},hg=n=>{N(n.info.primingPacket);let e=k0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let t=16;for(let o of e.substreams)t+=23,o.numDepSub>0?t+=9:t+=1;let i=Math.ceil(t/8),r=new Uint8Array(i),s=new $e(r);s.writeBits(13,e.dataRate),s.writeBits(3,e.substreams.length-1);for(let o of e.substreams)s.writeBits(2,o.fscod),s.writeBits(5,o.bsid),s.writeBits(1,0),s.writeBits(1,0),s.writeBits(3,o.bsmod),s.writeBits(3,o.acmod),s.writeBits(1,o.lfeon),s.writeBits(3,0),s.writeBits(4,o.numDepSub),o.numDepSub>0?s.writeBits(9,o.chanLoc):s.writeBits(1,0);return ve("dec3",[...r])},Zw=n=>{N(n.info.primingPacket);let e=V0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return ve("ddts",[...H0(e)])},Kw=n=>{N(n.info.primingPacket);let e=n.info.primingPacket.data;if(O0("truehd",e)!=="key")throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");let t=mt(e),i=t.getUint32(8),r=t.getUint16(18)&32767;return ve("dmlp",[K(i),we(r<<1),K(0)])},Jw=(n,e)=>ve(n,[Array(6).fill(0),we(1)],[Mv[e.track.source._codec](e),pd(e)]),Qw=n=>ve("vttC",[...ht.encode(n.info.config.description)]),ev=n=>De("stts",0,0,[K(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[K(e.sampleCount),K(e.sampleDelta)])]),tv=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return De("stss",0,0,[K(e.length),e.map(([t])=>K(t+1))])},nv=n=>De("stsc",0,0,[K(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[K(e.firstChunk),K(e.samplesPerChunk),K(1)])]),iv=n=>{if(n.type==="audio"&&n.info.requiresPcmTransformation){let{sampleSize:e}=$t(n.track.source._codec);return De("stsz",0,0,[K(e*n.info.numberOfChannels),K(n.samples.reduce((t,i)=>t+Ve(i.duration,n.timescale),0))])}return De("stsz",0,0,[K(0),K(n.samples.length),n.samples.map(e=>K(e.size))])},rv=n=>n.finalizedChunks.length>0&&ut(n.finalizedChunks).offset>=2**32?De("co64",0,0,[K(n.finalizedChunks.length),n.finalizedChunks.map(e=>Ln(e.offset))]):De("stco",0,0,[K(n.finalizedChunks.length),n.finalizedChunks.map(e=>K(e.offset))]),sv=n=>De("ctts",1,0,[K(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[K(e.sampleCount),Bn(e.sampleCompositionTimeOffset)])]),ov=n=>{if(N(n.compositionTimeOffsetTable.length>0),n.samples.length===0)return null;let e=1/0,t=-1/0,i=1/0,r=-1/0;for(let o=0;o<n.compositionTimeOffsetTable.length;o++){let a=n.compositionTimeOffsetTable[o];e=Math.min(e,a.sampleCompositionTimeOffset),t=Math.max(t,a.sampleCompositionTimeOffset)}for(let o=0;o<n.samples.length;o++){let a=n.samples[o];i=Math.min(i,Ve(a.timestamp,n.timescale)),r=Math.max(r,Ve(a.timestamp+a.duration,n.timescale))}let s=Math.max(-e,0);return r>=2**31?null:De("cslg",0,0,[Bn(s),Bn(e),Bn(t),Bn(i),Bn(r)])},dg=(n,e)=>{let t=[];for(let s of n)if(t.length===0)t.push({sampleCount:1,prerollSamples:s.prerollSamples});else{let o=t[t.length-1];o.prerollSamples===s.prerollSamples?o.sampleCount++:t.push({sampleCount:1,prerollSamples:s.prerollSamples})}let i=t.filter(s=>s.prerollSamples!==0);if(i.length===0)return[];let r=e?65537:1;return[De("sgpd",1,0,[ze("roll"),K(2),K(i.length),...i.map(s=>zo(s.prerollSamples))]),De("sbgp",0,0,[ze("roll"),K(t.length),...t.map(s=>[K(s.sampleCount),K(s.prerollSamples!==0?r++:0)])])]},av=n=>ve("mvex",void 0,n.map(lv)),lv=n=>De("trex",0,0,[K(n.track.id),K(1),K(0),K(0),K(0)]),md=(n,e)=>ve("moof",void 0,[cv(n),...e.map(uv)]),cv=n=>De("mfhd",0,0,[K(n)]),fg=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},uv=n=>ve("traf",void 0,[hv(n),dv(n),fv(n),...dg(n.currentChunk.samples,!0)]),hv=n=>{N(n.currentChunk);let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:fg(t)};return De("tfhd",0,e,[K(n.track.id),K(i.duration),K(i.size),K(i.flags)])},dv=n=>(N(n.currentChunk),De("tfdt",1,0,[Ln(Ve(n.currentChunk.samples[0].decodeTimestamp,n.timescale))])),fv=n=>{N(n.currentChunk);let e=n.currentChunk.offset-n.currentChunk.moofOffset||0;N(Ah(e));let t=n.currentChunk.samples.map(m=>m.timescaleUnitsToNextSample),i=n.currentChunk.samples.map(m=>m.size),r=n.currentChunk.samples.map(fg),s=n.currentChunk.samples.map(m=>Ve(m.timestamp-m.decodeTimestamp,n.timescale)),o=new Set(t),a=new Set(i),l=new Set(r),c=new Set(s),u=l.size===2&&r.lastIndexOf(r[0])===0,d=o.size>1,h=a.size>1,f=!u&&l.size>1,p=c.size>1||[...c].some(m=>m!==0),g=0;return g|=1,g|=4*+u,g|=256*+d,g|=512*+h,g|=1024*+f,g|=2048*+p,De("trun",1,g,[K(n.currentChunk.samples.length),Bn(e),u?K(r[0]):[],n.currentChunk.samples.map((m,y)=>[d?K(t[y]):[],h?K(i[y]):[],f?K(r[y]):[],p?Bn(s[y]):[]])])},pg=n=>ve("mfra",void 0,[...n.map(pv),mv()]),pv=n=>De("tfra",1,0,[K(n.track.id),K(63),K(n.tfraEntries.length),n.tfraEntries.map(t=>[Ln(Ve(t.timestamp,n.timescale)),Ln(t.moofOffset),K(t.trafIndex+1),K(1),K(t.sampleIndex+1)])]),mv=()=>De("mfro",0,0,[K(0)]),mg=()=>ve("vtte"),gg=(n,e,t,i,r)=>ve("vttc",void 0,[r!==null?ve("vsid",[Bn(r)]):null,t!==null?ve("iden",[...ht.encode(t)]):null,e!==null?ve("ctim",[...ht.encode($l(e))]):null,i!==null?ve("sttg",[...ht.encode(i)]):null,ve("payl",[...ht.encode(n)])]),yg=n=>ve("vtta",[...ht.encode(n)]),gv=n=>{let e=[],t=n.format._options.metadataFormat??"auto",i=n.output._metadataTags;if(t==="mdir"||t==="auto"&&!n.isQuickTime){let r=bv(i);r&&e.push(r)}else if(t==="mdta"){let r=_v(i);r&&e.push(r)}else(t==="udta"||t==="auto"&&n.isQuickTime)&&yv(e,n.output._metadataTags);return e.length===0?null:ve("udta",void 0,e)},yv=(n,e)=>{for(let{key:t,value:i}of es(e))switch(t){case"title":n.push(ri("\xA9nam",i));break;case"description":n.push(ri("\xA9des",i));break;case"artist":n.push(ri("\xA9ART",i));break;case"album":n.push(ri("\xA9alb",i));break;case"albumArtist":n.push(ri("albr",i));break;case"genre":n.push(ri("\xA9gen",i));break;case"date":n.push(ri("\xA9day",i.toISOString().slice(0,10)));break;case"comment":n.push(ri("\xA9cmt",i));break;case"lyrics":n.push(ri("\xA9lyr",i));break;case"raw":break;case"creationTime":break;case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:gt(t)}if(e.raw)for(let t in e.raw){let i=e.raw[t];i==null||t.length!==4||n.some(r=>r.type===t)||(typeof i=="string"?n.push(ri(t,i)):i instanceof Uint8Array&&n.push(ve(t,Array.from(i))))}},ri=(n,e)=>{let t=ht.encode(e);return ve(n,[we(t.length),we(_g("und")),Array.from(t)])},rg={"image/jpeg":13,"image/png":14,"image/bmp":27},xv=new Set(["HMMT","loci","chpl"]),xg=(n,e)=>{let t=[];for(let{key:i,value:r}of es(n))switch(i){case"title":t.push({key:e?"title":"\xA9nam",value:Fn(r)});break;case"description":t.push({key:e?"description":"\xA9des",value:Fn(r)});break;case"artist":t.push({key:e?"artist":"\xA9ART",value:Fn(r)});break;case"album":t.push({key:e?"album":"\xA9alb",value:Fn(r)});break;case"albumArtist":t.push({key:e?"album_artist":"aART",value:Fn(r)});break;case"comment":t.push({key:e?"comment":"\xA9cmt",value:Fn(r)});break;case"genre":t.push({key:e?"genre":"\xA9gen",value:Fn(r)});break;case"beatsPerMinute":e||t.push({key:"tmpo",value:ve("data",[K(21),K(0),we(r)])});break;case"lyrics":t.push({key:e?"lyrics":"\xA9lyr",value:Fn(r)});break;case"date":t.push({key:e?"date":"\xA9day",value:Fn(r.toISOString().slice(0,10))});break;case"images":for(let s of r)s.kind==="coverFront"&&t.push({key:"covr",value:ve("data",[K(rg[s.mimeType]??0),K(0),Array.from(s.data)])});break;case"trackNumber":if(e){let s=n.tracksTotal!==void 0?`${r}/${n.tracksTotal}`:r.toString();t.push({key:"track",value:Fn(s)})}else t.push({key:"trkn",value:ve("data",[K(0),K(0),we(0),we(r),we(n.tracksTotal??0),we(0)])});break;case"discNumber":e||t.push({key:"disk",value:ve("data",[K(0),K(0),we(0),we(r),we(n.discsTotal??0),we(0)])});break;case"tracksTotal":case"discsTotal":break;case"raw":break;case"creationTime":break;default:gt(i)}if(n.raw)for(let i in n.raw){let r=n.raw[i];r==null||!e&&(i.length!==4||xv.has(i))||t.some(s=>s.key===i)||(typeof r=="string"?t.push({key:i,value:Fn(r)}):r instanceof Uint8Array?t.push({key:i,value:ve("data",[K(0),K(0),Array.from(r)])}):r instanceof bo&&t.push({key:i,value:ve("data",[K(rg[r.mimeType]??0),K(0),Array.from(r.data)])}))}return t},bv=n=>{let e=xg(n,!1);return e.length===0?null:De("meta",0,0,void 0,[fd(!1,"mdir","","appl"),ve("ilst",void 0,e.map(t=>ve(t.key,void 0,[t.value])))])},_v=n=>{let e=xg(n,!0);return e.length===0?null:ve("meta",void 0,[fd(!1,"mdta",""),De("keys",0,0,[K(e.length)],e.map(t=>ve("mdta",[...ht.encode(t.key)]))),ve("ilst",void 0,e.map((t,i)=>{let r=String.fromCharCode(...K(i+1));return ve(r,void 0,[t.value])}))])},Fn=n=>ve("data",[K(1),K(0),...ht.encode(n)]),wv=(n,e)=>{switch(n){case"avc":return e.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return e}},vv={avc:Vw,hevc:Hw,vp8:ig,vp9:ig,av1:Ww,prores:null},bg=(n,e,t)=>{switch(n){case"aac":return"mp4a";case"mp3":return t?".mp3":"mp4a";case"opus":return"Opus";case"vorbis":return"mp4a";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return e;case"truehd":return"mlpa"}if(t)switch(n){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":return"in24";case"pcm-s24be":return"in24";case"pcm-s32":return"in32";case"pcm-s32be":return"in32";case"pcm-f32":return"fl32";case"pcm-f32be":return"fl32";case"pcm-f64":return"fl64";case"pcm-f64be":return"fl64"}else switch(n){case"pcm-s16":return"ipcm";case"pcm-s16be":return"ipcm";case"pcm-s24":return"ipcm";case"pcm-s24be":return"ipcm";case"pcm-s32":return"ipcm";case"pcm-s32be":return"ipcm";case"pcm-f32":return"fpcm";case"pcm-f32be":return"fpcm";case"pcm-f64":return"fpcm";case"pcm-f64be":return"fpcm"}},Sv=(n,e)=>{switch(n){case"aac":return ud;case"mp3":return e?null:ud;case"opus":return Yw;case"vorbis":return ud;case"flac":return jw;case"ac3":return e?ni:ug;case"eac3":return e?ni:hg;case"dts":return Zw;case"truehd":return Kw}if(e)switch(n){case"pcm-s24":return ni;case"pcm-s24be":return ni;case"pcm-s32":return ni;case"pcm-s32be":return ni;case"pcm-f32":return ni;case"pcm-f32be":return ni;case"pcm-f64":return ni;case"pcm-f64be":return ni}else switch(n){case"pcm-s16":return ii;case"pcm-s16be":return ii;case"pcm-s24":return ii;case"pcm-s24be":return ii;case"pcm-s32":return ii;case"pcm-s32be":return ii;case"pcm-f32":return ii;case"pcm-f32be":return ii;case"pcm-f64":return ii;case"pcm-f64be":return ii}return null},Av={webvtt:"wvtt"},Mv={webvtt:Qw},_g=n=>{N(n.length===3);let e=0;for(let t=0;t<3;t++)e<<=5,e+=n.charCodeAt(t)-96;return e}});var br,yd=_e(()=>{pt();br=class{constructor(e,t){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,e._writerAcquired)throw new Error("Can't have multiple Writers for the same Target.");if(e._closed)throw new Error("Can't create a Writer for a Target that has already been closed.");this.target=e,e._setMonotonicity(t),e._writerAcquired=!0}start(){N(!this.started),this.target._start(),this.started=!0}write(e){N(this.started&&!this.finalized),this.maybeTrackWrites(e),this.target._write(e,this.pos),this.pos+=e.byteLength}seek(e){this.pos=e}getPos(){return this.pos}async flush(){return N(this.started&&!this.finalized),this.target._flush()}async finalize(){N(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(e){if(!this.trackedWrites)return;let t=this.getPos();if(t<this.trackedStart){if(t+e.byteLength<=this.trackedStart)return;e=e.subarray(this.trackedStart-t),t=this.trackedStart}let i=t+e.byteLength-this.trackedStart,r=this.trackedWrites.byteLength;for(;r<i;)r*=2;if(r!==this.trackedWrites.byteLength){let s=new Uint8Array(r);s.set(this.trackedWrites,0),this.trackedWrites=s}this.trackedWrites.set(e,t-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,t+e.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(2**10),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");let t={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,t}}});var Vt,xd,bd,_r,Tv,Ev,Ho,Ql,wr,ec=_e(()=>{pt();Vt=class extends Vi{constructor(){super(...arguments),this._writerAcquired=!1,this._closed=!1,this._monotonicity=null,this.onwrite=null}_close(){return this._closed=!0,this._release()}_setMonotonicity(e){this._monotonicity!==!1&&(this._monotonicity=e)}_dispatchWrite(e,t){this.onwrite?.(e,t),this._emit("write",{start:e,end:t})}slice(e){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");return new Ql(this,e)}},xd=2**16,bd=2**32,_r=class extends Vt{constructor(e={}){if(super(),this.buffer=null,this._maxPos=0,!e||typeof e!="object")throw new TypeError("BufferTarget options, when provided, must be an object.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=e,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(xd,{maxByteLength:bd})}catch{this._buffer=new ArrayBuffer(xd),this._supportsResize=!1}else this._buffer=new ArrayBuffer(xd);this._bytes=new Uint8Array(this._buffer)}_ensureSize(e){N(this._buffer),N(this._bytes);let t=this._buffer.byteLength;for(;t<e;)t*=2;if(t!==this._buffer.byteLength){if(t>bd)throw new Error(`ArrayBuffer exceeded maximum size of ${bd} bytes. Please consider using another target.`);if(this._supportsResize)this._buffer.resize(t);else{let i=new ArrayBuffer(t),r=new Uint8Array(i);r.set(this._bytes,0),this._buffer=i,this._bytes=r}}}_start(){}_write(e,t){N(this._bytes),this._ensureSize(t+e.byteLength),this._bytes.set(e,t),this._maxPos=Math.max(this._maxPos,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){}async _finalize(){N(this._buffer),"transferToFixedLength"in this._buffer?this.buffer=this._buffer.transferToFixedLength(this._maxPos):this.buffer=this._buffer.slice(0,this._maxPos),this._buffer=null,this._bytes=null,this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _release(){}_getSlice(e,t){return N(this._bytes),this._bytes.slice(e,t)}},Tv=2**24,Ev=2,Ho=class extends Vt{constructor(e,t={}){if(super(),this._sections=[],this._lastWriteEnd=0,this._lastFlushEnd=0,this._streamWriter=null,this._writeError=null,this._chunks=[],!(e instanceof WritableStream))throw new TypeError("StreamTarget requires a WritableStream instance.");if(t!=null&&typeof t!="object")throw new TypeError("StreamTarget options, when provided, must be an object.");if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");this._writable=e,this._options=t,this._chunked=t.chunked??!1,this._chunkSize=t.chunkSize??Tv}_start(){this._streamWriter=this._writable.getWriter()}_write(e,t){if(t>this._lastWriteEnd){let i=t-this._lastWriteEnd;this._write(new Uint8Array(i),this._lastWriteEnd)}this._sections.push({data:e.slice(),start:t}),this._lastWriteEnd=Math.max(this._lastWriteEnd,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){if(this._writeError!==null)throw this._writeError;if(N(this._streamWriter),this._sections.length===0)return;let e=[],t=[...this._sections].sort((i,r)=>i.start-r.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let i=1;i<t.length;i++){let r=e[e.length-1],s=t[i];s.start<=r.start+r.size?r.size=Math.max(r.size,s.start+s.data.byteLength-r.start):e.push({start:s.start,size:s.data.byteLength})}for(let i of e){i.data=new Uint8Array(i.size);for(let r of this._sections)i.start<=r.start&&r.start<i.start+i.size&&i.data.set(r.data,r.start-i.start);if(this._streamWriter.desiredSize!==null&&this._streamWriter.desiredSize<=0&&await this._streamWriter.ready,this._chunked)this._writeDataIntoChunks(i.data,i.start),this._tryToFlushChunks();else{if(this._monotonicity===!0&&i.start!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");this._streamWriter.write({type:"write",data:i.data,position:i.start}).catch(r=>{this._writeError??=r}),this._lastFlushEnd=i.start+i.data.byteLength}}this._sections.length=0}_writeDataIntoChunks(e,t){for(;;){let i=this._chunks.findIndex(l=>l.start<=t&&t<l.start+this._chunkSize);i===-1&&(i=this._createChunk(t));let r=this._chunks[i],s=t-r.start,o=e.subarray(0,Math.min(this._chunkSize-s,e.byteLength));r.data.set(o,s);let a={start:s,end:s+o.byteLength};if(this._insertSectionIntoChunk(r,a),r.written[0].start===0&&r.written[0].end===this._chunkSize&&(r.shouldFlush=!0),this._chunks.length>Ev){for(let l=0;l<this._chunks.length-1;l++)this._chunks[l].shouldFlush=!0;this._tryToFlushChunks()}if(o.byteLength===e.byteLength)break;e=e.subarray(o.byteLength),t+=o.byteLength}}_insertSectionIntoChunk(e,t){let i=0,r=e.written.length-1,s=-1;for(;i<=r;){let o=Math.floor(i+(r-i+1)/2);e.written[o].start<=t.start?(i=o+1,s=o):r=o-1}for(e.written.splice(s+1,0,t),(s===-1||e.written[s].end<t.start)&&s++;s<e.written.length-1&&e.written[s].end>=e.written[s+1].start;)e.written[s].end=Math.max(e.written[s].end,e.written[s+1].end),e.written.splice(s+1,1)}_createChunk(e){let i={start:Math.floor(e/this._chunkSize)*this._chunkSize,data:new Uint8Array(this._chunkSize),written:[],shouldFlush:!1};return this._chunks.push(i),this._chunks.sort((r,s)=>r.start-s.start),this._chunks.indexOf(i)}_tryToFlushChunks(e=!1){N(this._streamWriter);for(let t=0;t<this._chunks.length;t++){let i=this._chunks[t];if(!(!i.shouldFlush&&!e)){for(let r of i.written){let s=i.start+r.start;if(this._monotonicity===!0&&s!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");let o=r.start!==0||r.end!==i.data.byteLength,a;o&&gi()?a=i.data.slice(r.start,r.end):a=i.data.subarray(r.start,r.end),this._streamWriter.write({type:"write",data:a,position:s}).catch(l=>{this._writeError??=l}),this._lastFlushEnd=i.start+r.end}this._chunks.splice(t--,1)}}}async _finalize(){if(this._chunked&&this._tryToFlushChunks(!0),this._writeError!==null)throw this._writeError;N(this._streamWriter),await this._streamWriter.ready,await this._streamWriter.close(),this._emit("finalized")}async _release(){let e=this._streamWriter??this._writable.getWriter();e.desiredSize!==null&&await e.close()}},Ql=class extends Vt{constructor(e,t){super(),this._baseTarget=e,this._offset=t}_start(){}_write(e,t){this._baseTarget._write(e,this._offset+t),this._dispatchWrite(t,t+e.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _release(){}_setMonotonicity(e){super._setMonotonicity(e),this._baseTarget._setMonotonicity(e)}},wr=class{constructor(e,t){if(this.rootPath=e,this.getTarget=t,typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof t!="function")throw new TypeError("getTarget must be a function.")}}});var Yt,Sg,vg,Ve,xr,tc,gd=_e(()=>{wg();ad();yd();ec();pt();Wo();Yl();ss();_i();jh();os();Bo();km();Oh();Yt=57600,Sg=.5,vg=n=>{let e={},t=n.track;return t.metadata.name!==void 0&&(e.name=t.metadata.name),e},Ve=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},xr=n=>{if(n.samples.length===0)return 0;let e=1/0,t=-1/0;for(let i=0;i<n.samples.length;i++){let r=n.samples[i];r.timestamp<e&&(e=r.timestamp),r.timestamp+r.duration>t&&(t=r.timestamp+r.duration)}return e===1/0?0:t-e},tc=class extends ws{constructor(e,t){super(e),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new _r,this.auxWriter=new br(this.auxTarget,!1),this.auxBoxWriter=new yr(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=Hi(),this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=t,this.formatOptions={...t._options},this.isQuickTime=t instanceof As,this.isCmaf=t instanceof Ss,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(t instanceof Ss?1/0:1),this.auxWriter.start()}async start(){let e=await this.mutex.acquire();try{let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime;if(this.creationTime=t?Math.floor(t.getTime()/1e3)+Nm:0,t&&this.creationTime<=0)throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter(r=>this.formatOptions.fastStart!==void 0?this.formatOptions.fastStart==="in-memory"||this.formatOptions.fastStart==="fragmented":r instanceof _r),this.boxWriter=new yr(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof _r?"in-memory":!1),this.isFragmented=this.fastStart==="fragmented"),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");let r=await this.output._getInitTarget(),s=new br(r,!0);s.start(),this.initWriter=s,this.initBoxWriter=new yr(s)}let i=this.output.tracks.some(r=>r.isVideoTrack()&&r.source._codec==="avc");{let r=this.initBoxWriter??this.boxWriter;if(N(r),this.formatOptions.onFtyp&&r.writer.startTrackingWrites(),r.writeBox(lg({isQuickTime:this.isQuickTime,holdsAvc:i,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){let{data:s,start:o}=r.writer.stopTrackingWrites();this.formatOptions.onFtyp(s,o)}this.ftypSize=r.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if(this.fastStart!=="in-memory")if(this.fastStart==="reserve")for(let r of this.output.tracks){if(r.metadata.maximumPacketCount===void 0)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");if(r.metadata.maximumPacketCount>2**32-1)throw new Error(`Track #${r.id} has a maximumPacketCount of ${r.metadata.maximumPacketCount}, which exceeds the maximum of ${2**32-1} packets per track that a non-fragmented file can hold.`)}else this.isFragmented||(N(this.writer),N(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Vo(!0),this.boxWriter.writeBox(this.mdat));await this.writer?.flush();for(let r of this.output.tracks)r.isVideoTrack()&&r.metadata.decoderConfig?this.getVideoTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig}):r.isAudioTrack()&&r.metadata.decoderConfig&&this.getAudioTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig})}finally{e()}}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Um({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(f=>f.track===e);if(r)return r;bs(i,e.source._codec),N(i),N(i.decoderConfig);let s={...i.decoderConfig};N(s.codedWidth!==void 0),N(s.codedHeight!==void 0);let o=!1;if(e.source._codec==="avc"&&!s.description){if(!t)throw new Error("No AVC description provided; you must therefore provide a priming packet.");let f=Wl(t.data);if(!f)throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");s.description=Gl(f),o=!0}else if(e.source._codec==="hevc"&&!s.description){if(!t)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");let f=ql(t.data);if(!f)throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");s.description=R0(f),o=!0}let a=dm(1/(e.metadata.frameRate??Yt),1e6).den,l=s.displayAspectWidth,c=s.displayAspectHeight,u=l===void 0||c===void 0?{num:1,den:1}:ts({num:l*s.codedHeight,den:c*s.codedWidth}),d=s.codec==="ap4h"||s.codec==="ap4x",h={muxer:this,track:e,type:"video",info:{width:s.codedWidth,height:s.codedHeight,pixelAspectRatio:u,decoderConfig:s,requiresAnnexBTransformation:o,hasAlphaChannel:d},timescale:a,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(h),this.trackDatas.sort((f,p)=>f.track.id-p.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),h}getAudioTrackData(e,t,i){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;_s(i,e.source._codec),N(i),N(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=fs(ti.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?Xi:ds,h=rs(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=vo(u)}else c=ns[l.channelConfiguration];s.description=is({objectType:l.objectType,outputSampleRate:Kn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}if(!t){if(e.source._codec==="ac3"||e.source._codec==="eac3")throw new Error("AC-3/E-AC-3 require a priming packet.");if(e.source._codec==="dts")throw new Error("DTS requires a priming packet.");if(e.source._codec==="truehd")throw new Error("TrueHD requires a priming packet.")}let a={muxer:this,track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresPcmTransformation:!this.isFragmented&&yt.includes(e.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:o,primingPacket:t,pendingEac3Packets:[],preroll:{packetCount:0,accumulatedAudioSamples:0,audioSampleDurationHistory:[]}},timescale:s.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;Jl(t),N(t),N(t.config);let r={muxer:this,track:e,type:"subtitle",info:{config:t.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i),o=t.data;if(s.info.requiresAnnexBTransformation){let l=[...ps(o)].map(c=>o.subarray(c.offset,c.offset+c.length));if(l.length===0)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");o=A0(l,4)}this.validateTimestamp(s.track,t.timestamp,t.type==="key");let a=this.createSampleForTrack(s,o,t.timestamp,t.duration,t.type,0);await this.registerSample(s,a)}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let h=fs(ti.tempFromBytes(o));if(!h)throw new Error("Expected ADTS frame, didn't get one.");let f=h.crcCheck===null?Xi:ds;if(o=o.subarray(f),h.channelConfiguration===0){let p=rs(o);p&&(o=o.subarray(p.size))}}if(this.validateTimestamp(s.track,t.timestamp,t.type==="key"),e.source._codec==="eac3"){let h=z0(o),f=h?h.reduce((m,y)=>m+y.blockCount,0):6,p=s.info.pendingEac3Packets,g=p.reduce((m,y)=>m+y.blockCount,0)+f;if(g>6)throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");p.push({packet:t,blockCount:f}),g===6&&await this.writePendingEac3Packets(s);return}let a=t.timestamp,l=t.duration;if(s.info.requiresPcmTransformation){let f=$t(s.info.decoderConfig.codec).sampleSize*s.info.numberOfChannels;if(l=o.byteLength/f/s.info.sampleRate,s.info.expectedNextPcmPacketTimestamp!==null){let p=a-s.info.expectedNextPcmPacketTimestamp;if(p<.01)a=s.info.expectedNextPcmPacketTimestamp;else{let g=await this.padWithSilence(s,s.info.expectedNextPcmPacketTimestamp,p);a=s.info.expectedNextPcmPacketTimestamp+g}}s.info.expectedNextPcmPacketTimestamp=a+l}let{preroll:c}=s.info,u=0;if(e.source._codec==="aac"||e.source._codec==="vorbis")u=-Math.min(1,c.packetCount);else if(e.source._codec==="mp3")u=-Math.min(2,c.packetCount);else if(e.source._codec==="opus"){let h=Math.round(sd*Lo);u=-c.audioSampleDurationHistory.length;let f=L0(o);for(c.accumulatedAudioSamples+=f.durationInSamples,c.audioSampleDurationHistory.push(f.durationInSamples);c.accumulatedAudioSamples-c.audioSampleDurationHistory[0]>=h;)c.accumulatedAudioSamples-=c.audioSampleDurationHistory.shift(),N(c.audioSampleDurationHistory.length>0)}c.packetCount++;let d=this.createSampleForTrack(s,o,a,l,t.type,u);await this.registerSample(s,d)}finally{r()}}async padWithSilence(e,t,i){let r=Ve(i,e.timescale),{sampleSize:s,silentValue:o}=$t(e.info.decoderConfig.codec),a=s*e.info.numberOfChannels,l=new Uint8Array(a*Math.min(r,e.timescale)).fill(o);for(let c=0;c<r;c+=e.timescale){let u=Math.min(r-c,e.timescale),d=this.createSampleForTrack(e,l.subarray(0,a*u),t+c/e.timescale,u/e.timescale,"key",0);await this.registerSample(e,d)}return r/e.timescale}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);if(this.validateTimestamp(s.track,t.timestamp,!0),e.source._codec==="webvtt"){let o=Ve(t.timestamp,s.timescale)/s.timescale,a=Ve(t.timestamp+t.duration,s.timescale)/s.timescale;a>o&&s.cueQueue.push({cue:t,start:o,end:a}),await this.processWebVTTCues(s,o)}}finally{r()}}async processWebVTTCues(e,t){for(;e.cueQueue.length>0;){e.lastCueEndTimestamp??=Math.min(0,e.cueQueue[0].start);let i=new Set([]);for(let{start:c,end:u}of e.cueQueue)N(c<=t),N(e.lastCueEndTimestamp<=u),i.add(Math.max(c,e.lastCueEndTimestamp)),i.add(u);let r=[...i].sort((c,u)=>c-u),s=r[0],o=r[1]??s;if(t<o)break;if(e.lastCueEndTimestamp<s){this.auxWriter.seek(0);let c=mg();this.auxBoxWriter.writeBox(c);let u=this.auxTarget._getSlice(0,this.auxWriter.getPos()),d=this.createSampleForTrack(e,u,e.lastCueEndTimestamp,s-e.lastCueEndTimestamp,"key",0);await this.registerSample(e,d),e.lastCueEndTimestamp=s}this.auxWriter.seek(0);for(let c=0;c<e.cueQueue.length;c++){let{cue:u,start:d,end:h}=e.cueQueue[c];if(d>=o)break;ms.lastIndex=0;let f=ms.test(u.text),p=e.cueToSourceId.get(u);if(p===void 0&&o<h&&(p=e.nextSourceId++,e.cueToSourceId.set(u,p)),u.notes){let m=yg(u.notes);this.auxBoxWriter.writeBox(m)}let g=gg(u.text,f?s:null,u.identifier??null,u.settings??null,p??null);this.auxBoxWriter.writeBox(g),h===o&&e.cueQueue.splice(c--,1)}let a=this.auxTarget._getSlice(0,this.auxWriter.getPos()),l=this.createSampleForTrack(e,a,s,o-s,"key",0);await this.registerSample(e,l),e.lastCueEndTimestamp=o}}createSampleForTrack(e,t,i,r,s,o){return{timestamp:i,decodeTimestamp:i,duration:r,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:Ve(r,e.timescale),prerollSamples:o}}processTimestamps(e,t){if(e.timestampProcessingQueue.length===0)return;if(e.type==="audio"&&e.info.requiresPcmTransformation){N(!this.isFragmented),e.startTimestampOffset??=e.timestampProcessingQueue[0].timestamp;let l=0;for(let c=0;c<e.timestampProcessingQueue.length;c++){let u=e.timestampProcessingQueue[c],d=Ve(u.duration,e.timescale);l+=d}if(e.timeToSampleTable.length===0)e.timeToSampleTable.push({sampleCount:l,sampleDelta:1});else{let c=ut(e.timeToSampleTable);c.sampleCount+=l}e.timestampProcessingQueue.length=0;return}let i=e.timestampProcessingQueue,r=i.map(l=>l.timestamp).sort((l,c)=>l-c),s=Ve(r[0],e.timescale);this.isFragmented?e.startTimestampOffset??=Math.min(r[0],0):e.startTimestampOffset??=r[0];let o;e.lastTimescaleUnits===null?o=s:(N(e.lastSample),o=Math.round(e.lastTimescaleUnits)+e.lastSample.timescaleUnitsToNextSample);let a=0;for(let l=0;l<i.length;l++){let c=i[l],u=o+Ve(r[l],e.timescale)-s;c.decodeTimestamp=u/e.timescale;let d=Ve(c.timestamp,e.timescale)-u,h=Ve(c.duration,e.timescale);if(e.lastTimescaleUnits!==null){N(e.lastSample);let f=Ve(c.decodeTimestamp,e.timescale,!1),p=Math.round(f-e.lastTimescaleUnits);if(N(p>=0),e.lastTimescaleUnits+=p,e.lastSample.timescaleUnitsToNextSample=p,a=p,!this.isFragmented){let g=ut(e.timeToSampleTable);if(N(g),g.sampleCount===1){g.sampleDelta=p;let y=e.timeToSampleTable[e.timeToSampleTable.length-2];y&&y.sampleDelta===p&&(y.sampleCount++,e.timeToSampleTable.pop(),g=y)}else g.sampleDelta!==p&&(g.sampleCount--,e.timeToSampleTable.push(g={sampleCount:1,sampleDelta:p}));g.sampleDelta===h?g.sampleCount++:e.timeToSampleTable.push({sampleCount:1,sampleDelta:h});let m=ut(e.compositionTimeOffsetTable);N(m),m.sampleCompositionTimeOffset===d?m.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d})}}else e.lastTimescaleUnits=Ve(c.decodeTimestamp,e.timescale,!1),this.isFragmented||(e.timeToSampleTable.push({sampleCount:1,sampleDelta:h}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d}));e.lastSample=c}if(e.timestampProcessingQueue.length=0,N(e.lastSample),N(e.lastTimescaleUnits!==null),t){let c=Ve(t.timestamp,e.timescale)-Math.round(e.lastTimescaleUnits);e.lastSample.timescaleUnitsToNextSample=c>0?c:a}}async registerSample(e,t){t.type==="key"&&this.processTimestamps(e,t),e.timestampProcessingQueue.push(t),e.sampleQueue.push(t),await this.interleaveSamples()}async addSampleToTrack(e,t){if(!this.isFragmented&&(e.samples.push(t),this.fastStart==="reserve")){let r=e.track.metadata.maximumPacketCount;if(N(r!==void 0),e.samples.length>r)throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${r}). Either add fewer packets or increase the maximum packet count.`)}let i=!1;if(!e.currentChunk)i=!0;else{e.currentChunk.startTimestamp=Math.min(e.currentChunk.startTimestamp,t.timestamp);let r=t.timestamp-e.currentChunk.startTimestamp;if(this.isFragmented){let s=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.sampleQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),o=this.wroteFragmentedHeader||this.trackDatas.every(a=>a.startTimestampOffset!==null||this.closedTracks.has(a.track));r>=this.minimumFragmentDuration&&s&&t.timestamp>this.maxWrittenTimestamp&&o&&(i=!0,await this.finalizeFragment())}else i=r>=Sg}if(i){if(!this.isFragmented){let r=this.trackDatas.filter(s=>s.currentChunk&&t.timestamp-s.currentChunk.startTimestamp>=Sg).sort((s,o)=>s.currentChunk.startTimestamp-o.currentChunk.startTimestamp);for(let s of r)await this.finalizeCurrentChunk(s)}e.currentChunk={startTimestamp:t.timestamp,samples:[],offset:null,moofOffset:null}}N(e.currentChunk),e.currentChunk.samples.push(t),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,t.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,t.timestamp+t.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,t.timestamp))}async finalizeCurrentChunk(e){N(!this.isFragmented),N(this.writer);let t=e.currentChunk;N(t),e.currentChunk=null,e.finalizedChunks.push(t);let i=t.samples.length;if(e.type==="audio"&&e.info.requiresPcmTransformation&&(i=t.samples.reduce((r,s)=>r+Ve(s.duration,e.timescale),0)),(e.compactlyCodedChunkTable.length===0||ut(e.compactlyCodedChunkTable).samplesPerChunk!==i)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:i}),this.fastStart==="in-memory"){t.offset=0,this.finalizedChunks.push(t);return}t.offset=this.writer.getPos();for(let r of t.samples)N(r.data),this.writer.write(r.data),r.data=null;t.samples.length=0,await this.writer.flush()}async interleaveSamples(e=!1){if(!(!e&&!this.allTracksAreKnown())){this.fastStart==="reserve"&&!this.mdat&&await this.createFastStartReserveMdat();e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.sampleQueue.length===0&&!this.closedTracks.has(s.track))break e;s.sampleQueue.length>0&&s.sampleQueue[0].timestamp<i&&(t=s,i=s.sampleQueue[0].timestamp)}if(!t)break;let r=t.sampleQueue.shift();await this.addSampleToTrack(t,r)}}}async finalizeFragment(e=!this.isCmaf){if(N(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;let f=this.initBoxWriter??this.boxWriter;N(f),this.formatOptions.onMoov&&f.writer.startTrackingWrites(),this.ensureOneEnabledTrack();let p=vs(this);if(f.writeBox(p),this.formatOptions.onMoov){let{data:g,start:m}=f.writer.stopTrackingWrites();this.formatOptions.onMoov(g,m)}if(this.isCmaf){N(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new yr(this.writer);let g=this.boxWriter.measureBox(hd()),m=this.boxWriter.measureBox(dd(this,0));this.segmentHeaderSize=g+m,this.writer.seek(this.segmentHeaderSize)}}N(this.writer),N(this.boxWriter);let t=this.trackDatas.filter(f=>f.currentChunk);if(t.length===0){e&&await this.writer.flush();return}let i=this.nextFragmentNumber++,r=md(i,t),s=this.writer.getPos(),o=s+this.boxWriter.measureBox(r),a=o+So,l=1/0;for(let f=0;f<t.length;f++){let p=t[f];N(p.currentChunk),N(p.startTimestampOffset!==null),l=Math.min(l,p.currentChunk.startTimestamp),p.currentChunk.offset=a,p.currentChunk.moofOffset=s,p.currentChunk.startTimestamp-=p.startTimestampOffset;for(let g of p.currentChunk.samples)a+=g.size,g.timestamp-=p.startTimestampOffset,g.decodeTimestamp-=p.startTimestampOffset}let c=a-o,u=c>=2**32;if(u){for(let f of t)f.currentChunk.offset+=Cl-So;c+=Cl-So}if(ut(t).currentChunk.offset-s>=2**31)throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");this.formatOptions.onMoof&&this.writer.startTrackingWrites();let d=md(i,t);if(this.boxWriter.writeBox(d),this.formatOptions.onMoof){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(f,p,l)}N(this.writer.getPos()===o),this.formatOptions.onMdat&&this.writer.startTrackingWrites();let h=Vo(u);h.size=c,this.boxWriter.writeBox(h),this.writer.seek(o+(u?Cl:So));for(let f of t)for(let p of f.currentChunk.samples)this.writer.write(p.data),p.data=null;if(this.formatOptions.onMdat){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(f,p)}for(let f=0;f<t.length;f++){let p=t[f];if(N(p.currentChunk),!this.isCmaf){let g=p.currentChunk.samples.findIndex(m=>m.type==="key");g!==-1&&p.tfraEntries.push({timestamp:p.currentChunk.samples[g].timestamp,moofOffset:s,trafIndex:f,sampleIndex:g})}p.currentChunk=null}e&&await this.writer.flush()}async createFastStartReserveMdat(){N(this.writer),N(this.boxWriter),this.ensureOneEnabledTrack();let e=vs(this),i=this.boxWriter.measureBox(e)+this.computeSampleTableSizeUpperBound()+4096;N(this.ftypSize!==null),this.writer.seek(this.ftypSize+i),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Vo(!0),this.boxWriter.writeBox(this.mdat)}computeSampleTableSizeUpperBound(){N(this.fastStart==="reserve");let e=0;for(let t of this.trackDatas){let i=t.track.metadata.maximumPacketCount;N(i!==void 0),e+=8*Math.ceil(2/3*i),e+=4*i,e+=8*Math.ceil(2/3*i),e+=12*Math.ceil(2/3*i),e+=4*i,e+=8*i,t.type==="audio"&&(e+=2*i,e+=8*i)}return e}async onTrackClose(e){let t=await this.mutex.acquire();try{let i=this.trackDatas.find(r=>r.track===e);i?.type==="subtitle"&&e.source._codec==="webvtt"&&await this.processWebVTTCues(i,1/0),i?.type==="audio"&&i.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(i),this.closedTracks.add(e),i&&this.processTimestamps(i),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveSamples()}finally{t()}}ensureOneEnabledTrack(){for(let e of["video","audio","subtitle"]){let t=this.trackDatas.filter(r=>r.type===e);if(t.length===0)continue;if(!t.some(r=>r.track.metadata.disposition?.default!==!1)){let r=t[0];r.track.metadata.disposition={...r.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){N(this.isFragmented);let e=await this.mutex.acquire();try{for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),this.processTimestamps(t);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{e()}}async writePendingEac3Packets(e){let t=e.info.pendingEac3Packets.map(o=>o.packet);e.info.pendingEac3Packets.length=0;let i=t[0].data;if(t.length>1){i=new Uint8Array(t.reduce((a,l)=>a+l.data.byteLength,0));let o=0;for(let a of t)i.set(a.data,o),o+=a.data.byteLength}let r=t.reduce((o,a)=>o+a.duration,0),s=this.createSampleForTrack(e,i,t[0].timestamp,r,"key",0);await this.registerSample(e,s)}async finalize(){let e=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack();for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),t.type==="audio"&&t.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(t),this.closedTracks.add(t.track),this.processTimestamps(t);if(await this.interleaveSamples(!0),this.isFragmented)await this.finalizeFragment(!1);else{let t=this.trackDatas.filter(i=>i.currentChunk).sort((i,r)=>i.currentChunk.startTimestamp-r.currentChunk.startTimestamp);for(let i of t)await this.finalizeCurrentChunk(i);for(let i of this.trackDatas){let r=xr(i);if(r>0){let l=0;for(let c of i.samples)l+=c.size;i.avgBitrate=Math.round(8*l/r)}else i.avgBitrate=0;let s=0,o=0,a=0;for(let l=0;l<i.samples.length;l++){let c=i.samples[l];for(o+=c.size;c.decodeTimestamp-i.samples[s].decodeTimestamp>=1;)o-=i.samples[s].size,s++;a=Math.max(a,o)}if(i.maxBitrate=8*a,i.startTimestampOffset!==null)for(let l=0;l<i.samples.length;l++){let c=i.samples[l];c.timestamp-=i.startTimestampOffset,c.decodeTimestamp-=i.startTimestampOffset}}}if(N(this.writer),N(this.boxWriter),this.fastStart==="in-memory"){this.mdat=Vo(!1);let t,i=null;for(;;){let s=this.boxWriter.measureBox(vs(this)),o=this.boxWriter.measureBox(this.mdat),a=s+o;if(a===i)break;i=a,t=o;let l=this.writer.getPos()+a;for(let c of this.finalizedChunks){c.offset=l;for(let{data:u}of c.samples)N(u),l+=u.byteLength,t+=u.byteLength}t>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();let r=vs(this);if(this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=t,this.boxWriter.writeBox(this.mdat);for(let s of this.finalizedChunks){for(let o of s.samples)N(o.data),this.writer.write(o.data),o.data=null;await this.writer.flush()}if(this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}}else if(this.isFragmented)if(this.isCmaf){let t=this.segmentHeaderSize!==null?this.writer.getPos()-this.segmentHeaderSize:0;if(t>=2**31)throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");this.writer.seek(0),this.boxWriter.writeBox(hd()),this.boxWriter.writeBox(dd(this,t))}else{let t=this.writer.getPos(),i=pg(this.trackDatas);this.boxWriter.writeBox(i);let r=this.writer.getPos()-t;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(r)}else{N(this.mdat);let t=this.boxWriter.offsets.get(this.mdat);N(t!==void 0);let i=this.writer.getPos()-t;if(this.mdat.size=i,this.mdat.largeSize=i>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}let r=vs(this);if(this.fastStart==="reserve"){N(this.ftypSize!==null);let s=this.boxWriter.offsets.get(this.mdat)-this.ftypSize,o=this.boxWriter.measureBox(r);if(o+8>s)throw new Error(`The moov box (${o} bytes) plus a free box (8 bytes) exceed the space reserved for them (${s} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);this.writer.seek(this.ftypSize+o),this.boxWriter.writeBox(cg(s-o)),this.writer.seek(this.ftypSize)}if(this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}}e()}}});var Cv,Rv,Ag,Pv,Iv,nc,Mg=_e(()=>{pt();Gm();Xm();Wo();Yl();ss();_i();jh();os();ad();Tl();yi();Lh();Cv=-(2**15),Rv=2**15-1,Ag=6,Pv=6,Iv={video:1,audio:2,subtitle:17},nc=class extends ws{constructor(e,t){super(e),this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=Hi(),this.segment=null,this.segmentInfo=null,this.seekHead=null,this.tracksElement=null,this.tagsElement=null,this.attachmentsElement=null,this.segmentDuration=null,this.cues=null,this.currentClusterBlocks=[],this.currentClusterStartMsTimestamp=null,this.currentClusterMaxMsTimestamp=null,this.endTimestamp=-1/0,this.warnedAboutTooNegativeTimestamp=!1,this.format=t}async start(){let e=await this.mutex.acquire();try{this.writer=await this.output._getRootWriter(!!this.format._options.appendOnly),this.ebmlWriter=new Il(this.writer),this.writeEBMLHeader(),this.createSegmentInfo(),this.createCues(),await this.writer.flush();for(let t of this.output.tracks)t.isVideoTrack()&&t.metadata.decoderConfig?this.getVideoTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig}):t.isAudioTrack()&&t.metadata.decoderConfig&&this.getAudioTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig})}finally{e()}}writeEBMLHeader(){this.format._options.onEbmlHeader&&this.writer.startTrackingWrites();let e={id:Z.EBML,data:[{id:Z.EBMLVersion,data:1},{id:Z.EBMLReadVersion,data:1},{id:Z.EBMLMaxIDLength,data:4},{id:Z.EBMLMaxSizeLength,data:8},{id:Z.DocType,data:this.format instanceof pn?"webm":"matroska"},{id:Z.DocTypeVersion,data:4},{id:Z.DocTypeReadVersion,data:2}]};if(this.ebmlWriter.writeEBML(e),this.format._options.onEbmlHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onEbmlHeader(t,i)}}maybeCreateSeekHead(e){if(this.format._options.appendOnly)return;let t=new Uint8Array([28,83,187,107]),i=new Uint8Array([21,73,169,102]),r=new Uint8Array([22,84,174,107]),s=new Uint8Array([25,65,164,105]),o=new Uint8Array([18,84,195,103]),a={id:Z.SeekHead,data:[{id:Z.Seek,data:[{id:Z.SeekID,data:i},{id:Z.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.segmentInfo)-this.segmentDataOffset:0}]},{id:Z.Seek,data:[{id:Z.SeekID,data:r},{id:Z.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tracksElement)-this.segmentDataOffset:0}]},this.attachmentsElement?{id:Z.Seek,data:[{id:Z.SeekID,data:s},{id:Z.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.attachmentsElement)-this.segmentDataOffset:0}]}:null,this.tagsElement?{id:Z.Seek,data:[{id:Z.SeekID,data:o},{id:Z.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tagsElement)-this.segmentDataOffset:0}]}:null,{id:Z.Seek,data:[{id:Z.SeekID,data:t},{id:Z.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.cues)-this.segmentDataOffset:0}]}]};this.seekHead=a}createSegmentInfo(){let e={id:Z.Duration,data:new pr(0)};this.segmentDuration=e;let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime,i=null;if(t){let s=1000000n*BigInt(t.getTime()-Hm);if(BigInt.asIntN(64,s)!==s)throw new Error("creationTime is out of the range representable by Matroska files.");i={id:Z.DateUTC,size:8,data:BigInt.asUintN(64,s)}}let r={id:Z.Info,data:[{id:Z.TimestampScale,data:1e6},this.format._options.appendOnly?null:e,i,{id:Z.MuxingApp,data:fr},{id:Z.WritingApp,data:fr}]};this.segmentInfo=r}createTracks(){let e={id:Z.Tracks,data:[]};this.tracksElement=e;for(let t of this.trackDatas){let i=Wm[t.track.source._codec];N(i),t.type==="audio"&&t.track.source._codec==="dts"?t.info.decoderConfig.codec==="dtse"?i="A_DTS/EXPRESS":t.info.decoderConfig.codec==="dtsl"&&(i="A_DTS/LOSSLESS"):t.type==="subtitle"&&this.format instanceof pn&&(i="D_WEBVTT/SUBTITLES");let r=0;if(t.type==="audio"){let s=eg(t.track.source._codec,t.info.decoderConfig);r=Math.round(1e9*s)}e.data.push({id:Z.TrackEntry,data:[{id:Z.TrackNumber,data:t.track.id},{id:Z.TrackUID,data:t.track.id},{id:Z.TrackType,data:Iv[t.type]},t.track.metadata.disposition?.default===!1?{id:Z.FlagDefault,data:0}:null,t.track.metadata.disposition?.forced?{id:Z.FlagForced,data:1}:null,t.track.metadata.disposition?.hearingImpaired?{id:Z.FlagHearingImpaired,data:1}:null,t.track.metadata.disposition?.visuallyImpaired?{id:Z.FlagVisualImpaired,data:1}:null,t.track.metadata.disposition?.original?{id:Z.FlagOriginal,data:1}:null,t.track.metadata.disposition?.commentary?{id:Z.FlagCommentary,data:1}:null,{id:Z.FlagLacing,data:0},t.type==="video"&&t.info.alphaMode||t.type==="subtitle"&&!(this.format instanceof pn)?{id:Z.MaxBlockAdditionID,data:1}:null,{id:Z.Language,data:t.track.metadata.languageCode??vl},{id:Z.CodecID,data:i},t.codecPrivate?{id:Z.CodecPrivate,data:qe(t.codecPrivate)}:null,t.type==="audio"&&t.info.codecDelay?{id:Z.CodecDelay,data:Math.round(1e9*t.info.codecDelay)}:null,r>0?{id:Z.SeekPreRoll,data:r}:null,t.track.metadata.name!==void 0?{id:Z.Name,data:new dn(t.track.metadata.name)}:null,t.type==="video"?this.videoSpecificTrackInfo(t):null,t.type==="audio"?this.audioSpecificTrackInfo(t):null,t.type==="subtitle"?this.subtitleSpecificTrackInfo(t):null]})}}videoSpecificTrackInfo(e){let{frameRate:t,transformationMatrix:i}=e.track.metadata,r=[t?{id:Z.DefaultDuration,data:Math.round(1e9/t)}:null],s,o,a;if(i){s=sm(i);let p=Kr(_l(-s),i);o=Math.sign(p[0]),a=Math.sign(p[4]),a===-1&&(a=1,o=-o,s=yo(s+180))}else s=e.track.metadata.rotation??0,o=e.track.metadata.flip?-1:1,a=1;let l=s?yo(o===-1?s:-s):0,c=Math.round(Math.acos(o)*bl),u=Math.round(Math.acos(a)*bl),d=!!e.info.aspectRatio&&e.info.aspectRatio.num*e.info.height!==e.info.aspectRatio.den*e.info.width,h=e.info.decoderConfig.colorSpace,f={id:Z.Video,data:[{id:Z.PixelWidth,data:e.info.width},{id:Z.PixelHeight,data:e.info.height},d?{id:Z.DisplayWidth,data:e.info.aspectRatio.num}:null,d?{id:Z.DisplayHeight,data:e.info.aspectRatio.den}:null,d?{id:Z.DisplayUnit,data:3}:null,e.info.alphaMode?{id:Z.AlphaMode,data:1}:null,wl(h)?null:{id:Z.Colour,data:[{id:Z.MatrixCoefficients,data:h?.matrix!=null?Cn[h.matrix]:2},{id:Z.TransferCharacteristics,data:h?.transfer!=null?En[h.transfer]:2},{id:Z.Primaries,data:h?.primaries!=null?Tn[h.primaries]:2},{id:Z.Range,data:h?.fullRange!=null?h.fullRange?2:1:0}]},l||c||u?{id:Z.Projection,data:[{id:Z.ProjectionType,data:0},c?{id:Z.ProjectionPoseYaw,data:new Jn(c)}:null,u?{id:Z.ProjectionPosePitch,data:new Jn(u)}:null,l?{id:Z.ProjectionPoseRoll,data:new Jn((l+180)%360-180)}:null]}:null]};return r.push(f),r}audioSpecificTrackInfo(e){let t=yt.includes(e.track.source._codec)?$t(e.track.source._codec):null,i=e.info.sampleRate;return e.track.source._codec==="aac"&&(N(e.codecPrivate),i=dr(qe(e.codecPrivate)).coreSampleRate??i),[{id:Z.Audio,data:[{id:Z.SamplingFrequency,data:new Jn(i)},i!==e.info.sampleRate?{id:Z.OutputSamplingFrequency,data:new Jn(e.info.sampleRate)}:null,{id:Z.Channels,data:e.info.numberOfChannels},t?{id:Z.BitDepth,data:8*t.sampleSize}:null]}]}subtitleSpecificTrackInfo(e){return[]}maybeCreateTags(){let e=[],t=(s,o)=>{e.push({id:Z.SimpleTag,data:[{id:Z.TagName,data:new dn(s)},typeof o=="string"?{id:Z.TagString,data:new dn(o)}:{id:Z.TagBinary,data:o}]})},i=this.output._metadataTags,r=new Set;for(let{key:s,value:o}of es(i))switch(s){case"title":t("TITLE",o),r.add("TITLE");break;case"description":t("DESCRIPTION",o),r.add("DESCRIPTION");break;case"artist":t("ARTIST",o),r.add("ARTIST");break;case"album":t("ALBUM",o),r.add("ALBUM");break;case"albumArtist":t("ALBUM_ARTIST",o),r.add("ALBUM_ARTIST");break;case"genre":t("GENRE",o),r.add("GENRE");break;case"beatsPerMinute":t("BPM",o.toString()),r.add("BPM");break;case"comment":t("COMMENT",o),r.add("COMMENT");break;case"lyrics":t("LYRICS",o),r.add("LYRICS");break;case"date":t("DATE",o.toISOString().slice(0,10)),r.add("DATE");break;case"trackNumber":{let a=i.tracksTotal!==void 0?`${o}/${i.tracksTotal}`:o.toString();t("PART_NUMBER",a),r.add("PART_NUMBER")}break;case"discNumber":{let a=i.discsTotal!==void 0?`${o}/${i.discsTotal}`:o.toString();t("DISC",a),r.add("DISC")}break;case"tracksTotal":case"discsTotal":break;case"images":case"raw":case"creationTime":break;default:gt(s)}if(i.raw)for(let s in i.raw){let o=i.raw[s];o==null||r.has(s)||(typeof o=="string"||o instanceof Uint8Array)&&t(s,o)}e.length!==0&&(this.tagsElement={id:Z.Tags,data:[{id:Z.Tag,data:[{id:Z.Targets,data:[{id:Z.TargetTypeValue,data:50},{id:Z.TargetType,data:"MOVIE"}]},...e]}]})}maybeCreateAttachments(){let e=this.output._metadataTags,t=[],i=new Set,r=e.images??[];for(let s of r){let o=s.name;o===void 0&&(o=(s.kind==="coverFront"?"cover":s.kind==="coverBack"?"back":"image")+(gm(s.mimeType)??""));let a;for(;;){a=0n;for(let l=0;l<8;l++)a<<=8n,a|=BigInt(Math.floor(Math.random()*256));if(a!==0n&&!i.has(a))break}i.add(a),t.push({id:Z.AttachedFile,data:[s.description!==void 0?{id:Z.FileDescription,data:new dn(s.description)}:null,{id:Z.FileName,data:new dn(o)},{id:Z.FileMediaType,data:s.mimeType},{id:Z.FileData,data:s.data},{id:Z.FileUID,data:a}]})}for(let[s,o]of Object.entries(e.raw??{}))!(o instanceof _o)||!/^\d+$/.test(s)||r.find(l=>l.mimeType===o.mimeType&&ym(l.data,o.data))||t.push({id:Z.AttachedFile,data:[o.description!==void 0?{id:Z.FileDescription,data:new dn(o.description)}:null,{id:Z.FileName,data:new dn(o.name??"")},{id:Z.FileMediaType,data:o.mimeType??""},{id:Z.FileData,data:o.data},{id:Z.FileUID,data:BigInt(s)}]});t.length!==0&&(this.attachmentsElement={id:Z.Attachments,data:t})}createSegment(){this.createTracks(),this.maybeCreateTags(),this.maybeCreateAttachments(),this.maybeCreateSeekHead(!1);let e={id:Z.Segment,size:this.format._options.appendOnly?-1:Ag,data:[this.seekHead,this.segmentInfo,this.tracksElement,this.attachmentsElement,this.tagsElement]};if(this.segment=e,this.format._options.onSegmentHeader&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(e),this.format._options.onSegmentHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onSegmentHeader(t,i)}}createCues(){this.cues={id:Z.Cues,data:[]}}get segmentDataOffset(){return N(this.segment),this.ebmlWriter.dataOffsets.get(this.segment)}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return qm({isWebM:this.format instanceof pn,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(c=>c.track===e);if(r)return r;bs(i,e.source._codec),N(i),N(i.decoderConfig),N(i.decoderConfig.codedWidth!==void 0),N(i.decoderConfig.codedHeight!==void 0);let s=i.decoderConfig.displayAspectWidth,o=i.decoderConfig.displayAspectHeight,a=s===void 0||o===void 0?null:ts({num:s,den:o}),l={track:e,type:"video",info:{width:i.decoderConfig.codedWidth,height:i.decoderConfig.codedHeight,aspectRatio:a,decoderConfig:i.decoderConfig,alphaMode:e.metadata.canBeTransparent||(t?!!t.sideData.alpha:null)},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:i.decoderConfig.description??null};return e.source._codec==="vp9"?l.codecPrivate=new Uint8Array(Q0(l.info.decoderConfig.codec)):e.source._codec==="av1"?l.codecPrivate=new Uint8Array(Kl(l.info.decoderConfig.codec)):e.source._codec==="prores"&&(l.codecPrivate=ht.encode(i.decoderConfig.codec)),this.trackDatas.push(l),this.trackDatas.sort((c,u)=>c.track.id-u.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),l}getAudioTrackData(e,t,i){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;_s(i,e.source._codec),N(i),N(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=fs(ti.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?Xi:ds,h=rs(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=vo(u)}else c=ns[l.channelConfiguration];s.description=is({objectType:l.objectType,outputSampleRate:Kn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}let a={track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresAdtsStripping:o,codecDelay:null},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:s.description??null};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;Jl(t),N(t),N(t.config);let r={track:e,type:"subtitle",info:{config:t.config},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:ht.encode(t.config.description)};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i);s.info.alphaMode??=!!t.sideData.alpha;let o=t.data;if(e.source._codec==="prores"){if(o.byteLength<8)throw new Error("ProRes packet too small, expected at least 8 bytes.");o=o.subarray(8)}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a);let l=t.timestamp,c=t.duration;e.metadata.frameRate!==void 0&&(l=Qr(l,e.metadata.frameRate),c=Qr(c,e.metadata.frameRate));let u=s.info.alphaMode?t.sideData.alpha??null:null,d=this.createInternalChunk(o,l,c,t.type,u);s.chunkQueue.push(d),await this.interleaveChunks()}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let c=fs(ti.tempFromBytes(o));if(!c)throw new Error("Expected ADTS frame, didn't get one.");let u=c.crcCheck===null?Xi:ds;if(o=o.subarray(u),c.channelConfiguration===0){let d=rs(o);d&&(o=o.subarray(d.size))}}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a),s.info.codecDelay??=Math.max(-t.timestamp,0);let l=this.createInternalChunk(o,t.timestamp+s.info.codecDelay,t.duration,t.type);s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);this.validateTimestamp(s.track,t.timestamp,!0);let o=t.text,a=Math.round(t.timestamp*1e3);ms.lastIndex=0,o=o.replace(ms,c=>{let d=W0(c.slice(1,-1))-a;return`<${$l(d/1e3)}>`});let l;if(this.format instanceof pn){let c=ht.encode(`${t.identifier??""}
${t.settings??""}
${o}`);l=this.createInternalChunk(c,t.timestamp,t.duration,"key")}else{let c=ht.encode(o),u=`${t.settings??""}
${t.identifier??""}
${t.notes??""}`;l=this.createInternalChunk(c,t.timestamp,t.duration,"key",u.trim()?ht.encode(u):null)}s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async interleaveChunks(e=!1){if(!(!e&&!this.allTracksAreKnown())){e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.chunkQueue.length===0&&!this.closedTracks.has(s.track))break e;s.chunkQueue.length>0&&s.chunkQueue[0].timestamp<i&&(t=s,i=s.chunkQueue[0].timestamp)}if(!t)break;let r=t.chunkQueue.shift();this.addBlock(t,r)}e||await this.writer.flush()}}createInternalChunk(e,t,i,r,s=null){return{data:e,type:r,timestamp:t,duration:i,additions:s}}addBlock(e,t){this.segment||this.createSegment();let i=Math.round(1e3*t.timestamp),r=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.chunkQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),s=!1;if(this.currentClusterStartMsTimestamp===null)s=!0;else{N(this.currentClusterMaxMsTimestamp!==null);let a=i-this.currentClusterStartMsTimestamp;s=r&&i>this.currentClusterMaxMsTimestamp&&a>=1e3*(this.format._options.minimumClusterDuration??1)||a>Rv}if(s&&this.startNewCluster(i),i-this.currentClusterStartMsTimestamp<Cv){if(!this.warnedAboutTooNegativeTimestamp){let a=this.format instanceof pn?"WebM":"Matroska";Xe._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${a}.`),this.warnedAboutTooNegativeTimestamp=!0}return}this.currentClusterBlocks.push({trackData:e,chunk:t,msTimestamp:i,previousMsTimestamp:e.lastWrittenMsTimestamp}),this.endTimestamp=Math.max(this.endTimestamp,i+Math.round(1e3*t.duration)),e.lastWrittenMsTimestamp=i,this.currentClusterMaxMsTimestamp=Math.max(this.currentClusterMaxMsTimestamp,i)}startNewCluster(e){this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster();let t=Math.max(0,e);this.currentClusterStartMsTimestamp=t,this.currentClusterMaxMsTimestamp=t}writeCurrentCluster(){N(this.currentClusterStartMsTimestamp!==null);let e=this.currentClusterStartMsTimestamp,t=new Map,i=new Map;for(let u of this.currentClusterBlocks){u.chunk.type==="key"&&!t.has(u.trackData)&&t.set(u.trackData,u);let d=i.get(u.trackData);(!d||u.msTimestamp>=d.msTimestamp)&&i.set(u.trackData,u)}let r=new Map;for(let u of this.currentClusterBlocks)r.set(u,this.createBlockElement(u,e,i.get(u.trackData)===u));let s={id:Z.Cluster,size:this.format._options.appendOnly?-1:Pv,data:[{id:Z.Timestamp,data:e},...r.values()]};if(this.format._options.onCluster&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(s),this.currentClusterBlocks=[],this.format._options.onCluster){let{data:u,start:d}=this.writer.stopTrackingWrites();this.format._options.onCluster(u,d,e/1e3)}let o=this.ebmlWriter.offsets.get(s)-this.segmentDataOffset,a=this.ebmlWriter.dataOffsets.get(s),l=new Map;for(let u of t.values())l.has(u.msTimestamp)||l.set(u.msTimestamp,[]),l.get(u.msTimestamp).push(u);let c=[...l.entries()].sort((u,d)=>u[0]-d[0]);for(let[u,d]of c)N(this.cues),this.cues.data.push({id:Z.CuePoint,data:[{id:Z.CueTime,data:Math.max(0,u)},...d.map(h=>{let f=this.ebmlWriter.offsets.get(r.get(h));return{id:Z.CueTrackPositions,data:[{id:Z.CueTrack,data:h.trackData.track.id},{id:Z.CueClusterPosition,data:o},{id:Z.CueRelativePosition,data:f-a}]}})]})}createBlockElement(e,t,i){let{trackData:r,chunk:s,msTimestamp:o}=e,a=new Uint8Array(4),l=new DataView(a.buffer);l.setUint8(0,128|r.track.id),l.setInt16(1,o-t,!1);let c=Math.round(1e3*s.duration);return!!s.additions||r.type==="subtitle"||i&&c>0?{id:Z.BlockGroup,data:[{id:Z.Block,data:[a,s.data]},s.type==="delta"?{id:Z.ReferenceBlock,data:new as(e.previousMsTimestamp-o)}:null,s.additions?{id:Z.BlockAdditions,data:[{id:Z.BlockMore,data:[{id:Z.BlockAddID,data:1},{id:Z.BlockAdditional,data:s.additions}]}]}:null,c>0?{id:Z.BlockDuration,data:c}:null]}:(l.setUint8(3,+(s.type==="key")<<7),{id:Z.SimpleBlock,data:[a,s.data]})}async onTrackClose(e){let t=await this.mutex.acquire();try{this.closedTracks.add(e),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveChunks()}finally{t()}}async finalize(){let e=await this.mutex.acquire();try{this.allTracksKnown.resolve();for(let t of this.trackDatas)this.closedTracks.add(t.track);if(this.segment||this.createSegment(),await this.interleaveChunks(!0),this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster(),N(this.cues),this.ebmlWriter.writeEBML(this.cues),!this.format._options.appendOnly){let t=this.writer.getPos()-this.segmentDataOffset;this.writer.seek(this.ebmlWriter.offsets.get(this.segment)+4),this.ebmlWriter.writeVarInt(t,Ag);let i=Math.max(this.endTimestamp,0);this.segmentDuration.data=new pr(i),this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)),this.ebmlWriter.writeEBML(this.segmentDuration),N(this.seekHead),this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)),this.maybeCreateSeekHead(!0),this.ebmlWriter.writeEBML(this.seekHead)}}finally{e()}}}});var vr,Ms,Ts,Ss,As,Go,pn,Wo=_e(()=>{_i();gd();Mg();pt();vr=class{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}get requiresMaximumPacketCount(){return!1}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter(e=>Xt.includes(e))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter(e=>In.includes(e))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter(e=>ei.includes(e))}_codecUnsupportedHint(e){return""}_isFragmentedIsobmff(){return!1}_withoutXingHeader(){return this}},Ms=class extends vr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.fastStart!==void 0&&![!1,"in-memory","reserve","fragmented"].includes(e.fastStart))throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");if(e.minimumFragmentDuration!==void 0&&(!Ph(e.minimumFragmentDuration)||e.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(e.onFtyp!==void 0&&typeof e.onFtyp!="function")throw new TypeError("options.onFtyp, when provided, must be a function.");if(e.onMoov!==void 0&&typeof e.onMoov!="function")throw new TypeError("options.onMoov, when provided, must be a function.");if(e.onMdat!==void 0&&typeof e.onMdat!="function")throw new TypeError("options.onMdat, when provided, must be a function.");if(e.onMoof!==void 0&&typeof e.onMoof!="function")throw new TypeError("options.onMoof, when provided, must be a function.");if(e.metadataFormat!==void 0&&!["mdir","mdta","udta","auto"].includes(e.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");super(),this._options=e}getSupportedTrackCounts(){return{video:{min:0,max:4294967295},audio:{min:0,max:4294967295},subtitle:{min:0,max:4294967295},total:{min:0,max:4294967295}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}get requiresMaximumPacketCount(){return this._options.fastStart==="reserve"}_createMuxer(e){return new tc(e,this)}_isFragmentedIsobmff(){return this._options.fastStart==="fragmented"}},Ts=class extends Ms{constructor(e){super(e)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Xt,...ko,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ei]}_codecUnsupportedHint(e){return new As().getSupportedCodecs().includes(e)?" Switching to MOV will grant support for this codec.":""}},Ss=class extends Ms{constructor(e){super(e)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Xt,...ko,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...ei]}},As=class extends Ms{constructor(e){super(e)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Xt,...In]}_codecUnsupportedHint(e){return new Ts().getSupportedCodecs().includes(e)?" Switching to MP4 will grant support for this codec.":""}},Go=class extends vr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.appendOnly!==void 0&&typeof e.appendOnly!="boolean")throw new TypeError("options.appendOnly, when provided, must be a boolean.");if(e.minimumClusterDuration!==void 0&&(!Ph(e.minimumClusterDuration)||e.minimumClusterDuration<0))throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");if(e.onEbmlHeader!==void 0&&typeof e.onEbmlHeader!="function")throw new TypeError("options.onEbmlHeader, when provided, must be a function.");if(e.onSegmentHeader!==void 0&&typeof e.onSegmentHeader!="function")throw new TypeError("options.onSegmentHeader, when provided, must be a function.");if(e.onCluster!==void 0&&typeof e.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");super(),this._options=e}_createMuxer(e){return new nc(e,this)}get _name(){return"Matroska"}getSupportedTrackCounts(){return{video:{min:0,max:127},audio:{min:0,max:127},subtitle:{min:0,max:127},total:{min:0,max:127}}}get fileExtension(){return".mkv"}get mimeType(){return"video/x-matroska"}getSupportedCodecs(){return[...Xt,...ko,...yt.filter(e=>!["pcm-s8","pcm-f32be","pcm-f64be","ulaw","alaw"].includes(e)),...ei]}get supportsVideoTransformationMetadata(){return!1}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"prefer-non-negative"}},pn=class extends Go{constructor(e){super(e)}getSupportedCodecs(){return[...Xt.filter(e=>["vp8","vp9","av1"].includes(e)),...In.filter(e=>["opus","vorbis"].includes(e)),...ei]}get _name(){return"WebM"}get fileExtension(){return".webm"}get mimeType(){return"video/webm"}_codecUnsupportedHint(e){return new Go().getSupportedCodecs().includes(e)?" Switching to MKV will grant support for this codec.":""}}});var Tg,Es,ic,rc,sc,Cs,_d,qo,Eg=_e(()=>{pt();Tl();Wo();id();ec();yd();yi();El();_i();Tg=["video","audio","subtitle"],Es=class n{constructor(e,t,i,r,s){this.id=e,this.output=t,this.type=i,this.source=r,this.metadata=s}isVideoTrack(){return this.type==="video"}isAudioTrack(){return this.type==="audio"}isSubtitleTrack(){return this.type==="subtitle"}canBePairedWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrack.");if(this===e)return!1;let t=Ml(this.metadata.group),i=Ml(e.metadata.group);for(let r of t)if(this.type!==e.type&&i.some(a=>r===a)||i.some(a=>r._pairedGroups.has(a)))return!0;return!1}},ic=class extends Es{constructor(e,t,i,r){super(e,t,"video",i,r)}},rc=class extends Es{constructor(e,t,i,r){super(e,t,"audio",i,r)}},sc=class extends Es{constructor(e,t,i,r){super(e,t,"subtitle",i,r)}},Cs=class n{constructor(){this._pairedGroups=new Set}pairWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrackGroup.");if(this===e)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(e),e._pairedGroups.add(this)}},_d=n=>{if(!n||typeof n!="object")throw new TypeError("metadata must be an object.");if(n.languageCode!==void 0&&!hm(n.languageCode))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");if(n.name!==void 0&&typeof n.name!="string")throw new TypeError("metadata.name, when provided, must be a string.");if(n.disposition!==void 0&&Mm(n.disposition),n.maximumPacketCount!==void 0&&(!Number.isInteger(n.maximumPacketCount)||n.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(n.bitrate!==void 0&&(!Number.isFinite(n.bitrate)||n.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(n.averageBitrate!==void 0&&(!Number.isFinite(n.averageBitrate)||n.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(n.group!==void 0&&!(n.group instanceof Cs)&&(!Array.isArray(n.group)||n.group.some(e=>!(e instanceof Cs))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")},qo=class extends Vi{get target(){let e="Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";if(this._rootTargetPromise)throw new TypeError(e);let t=this._getRootTarget();if(nn(t))throw t.catch(()=>{}),new TypeError(e);return t}constructor(e){if(super(),this.state="pending",this.defaultTrackGroup=new Cs,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._targetsClosed=!1,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._canceled=Hi(),this._finalizePromise=null,this._mutex=new mi,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!(e.format instanceof vr))throw new TypeError("options.format must be an OutputFormat.");if(!(e.target instanceof Vt||e.target instanceof wr))throw new TypeError("options.target must be a Target or a PathedTarget.");if(e.target instanceof Vt&&this._rememberTarget(e.target),e.initTarget!==void 0&&!(e.initTarget instanceof Vt)&&typeof e.initTarget!="function")throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=e.format,this._target=e.target,this._onFinalize=e.onFinalize??null,this._initTarget=e.initTarget??null,this._initTarget instanceof Vt&&this._rememberTarget(this._initTarget),this._muxer=e.format._createMuxer(this)}_getTargetValidated(e){N(this._target instanceof wr);let t=this._target.getTarget(e),i=r=>{if(!(r instanceof Vt))throw new TypeError("getTarget must return a Target.");return r};return nn(t)?t.then(i):i(t)}async _getTarget(e){N(this._target instanceof wr);let t=await this._getTargetValidated(e);if(this._emit("target",{target:t,request:e,isRoot:e.isRoot}),this._targetsClosed)throw await t._close(),new Error(this.state==="canceled"?"Output has been canceled.":"Output has already been finalized.");return this._rememberTarget(t),t}_rememberTarget(e){this._unfinalizedTargets.add(e),e.on("finalized",()=>this._unfinalizedTargets.delete(e),{once:!0})}async _getInitTarget(){if(N(this._initTarget!==null),this._initTarget instanceof Vt)return this._initTarget;let e=await this._initTarget();if(!(e instanceof Vt))throw new TypeError("initTarget must return or resolve to a Target.");return this._targetsClosed?await e._close():this._rememberTarget(e),e}_hasInitTarget(){return this._initTarget!==null}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof Vt)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;let e={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},t=this._getTargetValidated(e),i=r=>(this._targetsClosed?r._close().catch(()=>{}):this._rememberTarget(r),this._emit("target",{target:r,request:e,isRoot:!0}),this._rootTarget=r,r);return nn(t)?this._rootTargetPromise=t.then(i):i(t)}_getRootWriter(e){return this._rootWriterPromise??=(async()=>{let t=await this._getRootTarget(),i=new br(t,typeof e=="boolean"?e:e(t));return i.start(),i})()}addVideoTrack(e,t={}){if(!(e instanceof ys))throw new TypeError("source must be a VideoSource.");if(_d(t),t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("metadata.flip, when provided, must be a boolean.");if(t.transformationMatrix!==void 0&&(!Array.isArray(t.transformationMatrix)||t.transformationMatrix.length!==9||!t.transformationMatrix.every(r=>Number.isFinite(r))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(t.frameRate!==void 0&&(!Number.isFinite(t.frameRate)||t.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);if(t.hasOnlyKeyPackets!==void 0&&typeof t.hasOnlyKeyPackets!="boolean")throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(t.canBeTransparent!==void 0&&typeof t.canBeTransparent!="boolean")throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(t.decoderConfig!==void 0&&bs({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof qt))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new ic(this.tracks.length+1,this,e,i))}addAudioTrack(e,t={}){if(!(e instanceof xs))throw new TypeError("source must be an AudioSource.");if(_d(t),t.decoderConfig!==void 0&&_s({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof qt))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new rc(this.tracks.length+1,this,e,i))}addSubtitleTrack(e,t={}){if(!(e instanceof No))throw new TypeError("source must be a SubtitleSource.");_d(t);let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new sc(this.tracks.length+1,this,e,i))}setMetadataTags(e){if(Am(e),this.state!=="pending")throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=e}_addTrack(e){if(this.state!=="pending")throw new Error("Cannot add track after output has been started or canceled.");if(e.source._connectedTrack)throw new Error("Source is already used for a track.");let t=this.format.getSupportedTrackCounts(),i=this.tracks.reduce((o,a)=>o+(a.type===e.type?1:0),0),r=t[e.type].max;if(i===r)throw new Error(r===0?`${this.format._name} does not support ${e.type} tracks.`:`${this.format._name} does not support more than ${r} ${e.type} track${r===1?"":"s"}.`);let s=t.total.max;if(this.tracks.length===s)throw new Error(`${this.format._name} does not support more than ${s} track${s===1?"":"s"} in total.`);if(e.isVideoTrack()){let o=this.format.getSupportedVideoCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isAudioTrack()){let o=this.format.getSupportedAudioCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isSubtitleTrack()){let o=this.format.getSupportedSubtitleCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}return this.tracks.push(e),e.source._connectedTrack=e,e}hasEnoughTracks(){let e=this.format.getSupportedTrackCounts();for(let i of Tg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)return!1}let t=e.total.min;return!(this.tracks.length<t)}async start(){let e=this.format.getSupportedTrackCounts();for(let i of Tg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)throw new Error(s===e[i].max?`${this.format._name} requires exactly ${s} ${i} track${s===1?"":"s"}.`:`${this.format._name} requires at least ${s} ${i} track${s===1?"":"s"}.`)}let t=e.total.min;if(this.tracks.length<t)throw new Error(t===e.total.max?`${this.format._name} requires exactly ${t} track${t===1?"":"s"}.`:`${this.format._name} requires at least ${t} track${t===1?"":"s"}.`);if(this._cancelPromise||this.state==="canceled")throw new Error("Output has been canceled.");return this._startPromise?(Xe._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";let i=this._mutex.acquire();try{try{await this._muxer.start();let r=this.tracks.map(s=>s.source._start());await Promise.all(r)}finally{(await i)()}}catch(r){throw await this.cancel(),r}})()}getMimeType(){return Promise.race([this._muxer.getMimeType(),this._canceled.promise.then(()=>{throw new Error("Output has been canceled.")})])}async cancel(){if(this._cancelPromise||this.state==="canceled")return this._cancelPromise??void 0;if(this.state==="finalized"){Xe._warn("Output has already been finalized.");return}else if(this._finalizePromise)return this._finalizePromise.catch(()=>{});return this._cancelPromise=(async()=>{let e=await this._mutex.acquire();try{this.state="canceled",this._canceled.resolve();let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!0).catch(()=>{}));await Promise.all(t),this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(i=>i._close().catch(()=>{}))),this._unfinalizedTargets.clear()}finally{e()}})()}async finalize(){if(this.state==="pending")throw new Error("Cannot finalize before starting.");if(this._cancelPromise||this.state==="canceled")throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Xe._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{let e=await this._mutex.acquire();try{this.state="finalizing";let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!1));if(await Promise.all(t),await this._muxer.finalize(),this._rootWriterPromise){let i=await this._rootWriterPromise;i.finalized||(await i.flush(),await i.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(t){throw this.state="canceled",this._canceled.resolve(),t}finally{this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(t=>t._close().catch(()=>{}))),this._unfinalizedTargets.clear(),e()}})()}}});var Cg,oc=_e(()=>{yi();Eg();Wo();id();Ul();ec();yi();El();Ro();kl();Cg=Symbol.for("mediabunny loaded");globalThis[Cg]&&Xe._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[Cg]=!0});function Xo(n){if(!n)throw new Error("Assertion failed.")}var Pg,Sd,Fv,Bv,Lv,wd,vd,Dv,Ov,Nv,Uv,kv,zv,Vv,Hv,Wv,Rg,Fg,Bg,Lg=_e(()=>{oc();oc();Pg=class Ig{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(i-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new Ig(this.bytes);return e.pos=this.pos,e}},Sd=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Fv=[-1,1,2,3,4,5,6,8],Bv=[1,2,3,4,6,7,17,19,20,21,22],Lv=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new Pg(n),t=wd(e),{frequencyIndex:i,sampleRate:r}=vd(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=Fv[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=vd(e).sampleRate,a=wd(e),a===22&&e.skipBits(4));let u=1024,d=null;if(Bv.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=kv(e),o=zv(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}wd(e)===5&&e.readBits(1)&&(c=vd(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:i,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},wd=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},vd=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<Sd.length?Sd[e]:null}},Dv=n=>{let{coreObjectType:e,frequencyIndex:t,frameLength:i}=n,{channelConfiguration:r,programConfigElement:s}=n;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=Sd.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(i!==1024)throw new Error(`AAC frame length ${i} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?Ov(s):0)),a=new Pg(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),Nv(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},Ov=n=>64+n.comment.byteLength,Nv=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength},Uv=(n,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);n.pos=30,n.writeBits(13,e)},kv=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),s=n.readBits(4),o=n.readBits(4),a=n.readBits(2),l=n.readBits(3),c=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=M=>Array.from({length:M},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),p=f(r),g=f(s),m=f(o),y=Array.from({length:a},()=>n.readBits(4)),S=Array.from({length:l},()=>n.readBits(4)),b=Array.from({length:c},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let v=n.readBits(8),E=n.bytes.slice(n.pos/8,n.pos/8+v);return n.pos+=8*v,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:p,sideElements:g,backElements:m,lfeElementTags:y,assocDataElementTags:S,ccElements:b,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:E}},zv=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length),Vv=()=>new Worker("/chimera/aac.js"),Hv=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Wv=class extends hs{constructor(){super(...arguments),this.worker=null,this.workerError=null,this.nextMessageId=0,this.pendingMessages=new Map,this.ctx=0,this.encoderFrameSize=0,this.sampleRate=0,this.numberOfChannels=0,this.chunkMetadata={},this.useAdts=!1,this.adtsHeaderTemplate=null,this.description=null,this.pendingBuffer=new Float32Array(2**16),this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.inFlightEncode=null}static supports(n,e){return n==="aac"&&e.numberOfChannels>=1&&e.numberOfChannels<=8&&Hv.includes(e.sampleRate)&&e.bitrate!==void 0}async init(){this.worker=await Vv();let n=s=>{let o=this.pendingMessages.get(s.id);Xo(o!==void 0),this.pendingMessages.delete(s.id),s.success?o.resolve(s.data):o.reject(s.error)},e=s=>{this.workerError=s;for(let o of this.pendingMessages.values())o.reject(s);this.pendingMessages.clear(),this.worker?.terminate(),this.worker=null};if(this.worker.addEventListener)this.worker.addEventListener("message",s=>n(s.data)),this.worker.addEventListener("error",s=>{e(new Error(s.message||"AAC encoder worker failed to load or crashed."))});else{let s=this.worker;s.on("message",n),s.on("error",e)}Xo(this.config.bitrate!==void 0),this.sampleRate=this.config.sampleRate,this.numberOfChannels=this.config.numberOfChannels;let t=await this.sendCommand({type:"init",data:{numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,bitrate:this.config.bitrate}});this.ctx=t.ctx,this.encoderFrameSize=t.frameSize;let i=new Uint8Array(t.extradata),r=this.config.aac;if(this.useAdts=r?.format==="adts",this.useAdts){let s=Lv(i);this.adtsHeaderTemplate=Dv(s)}this.description=this.useAdts?null:i,this.resetInternalState()}resetInternalState(){this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.chunkMetadata={decoderConfig:{codec:"mp4a.40.2",numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,...this.description?{description:this.description}:{}}}}async encode(n){this.nextSampleTimestampInSamples===null&&(this.nextSampleTimestampInSamples=Math.round(n.timestamp*this.sampleRate));let e=this.numberOfChannels,t=n.numberOfFrames,i=n.allocationSize({format:"f32",planeIndex:0}),r=new Uint8Array(i);n.copyTo(r,{format:"f32",planeIndex:0});let s=new Float32Array(r.buffer),o=(this.pendingFrames+t)*e;if(o>this.pendingBuffer.length){let l=this.pendingBuffer.length;for(;l<o;)l*=2;let c=new Float32Array(l);c.set(this.pendingBuffer.subarray(0,this.pendingFrames*e)),this.pendingBuffer=c}this.pendingBuffer.set(s,this.pendingFrames*e),this.pendingFrames+=t;let a=0;for(;this.pendingFrames-a>=this.encoderFrameSize;)await this.encodeOneFrame(a),a+=this.encoderFrameSize;this.pendingBuffer.copyWithin(0,a*e,this.pendingFrames*e),this.pendingFrames-=a}async flush(){if(this.pendingFrames>0){let e=this.numberOfChannels,t=this.encoderFrameSize,i=this.pendingFrames*e,r=t*e;this.pendingBuffer.fill(0,i,r),this.pendingFrames=0,await this.encodeOneFrame(0)}await this.inFlightEncode,this.inFlightEncode=null;let n=await this.sendCommand({type:"flush",data:{ctx:this.ctx}});this.emitPackets(n.packets),this.resetInternalState()}close(){this.worker?.terminate()}async encodeOneFrame(n){Xo(this.nextSampleTimestampInSamples!==null);let e=this.numberOfChannels,i=this.pendingBuffer.slice(n*e,(n+this.encoderFrameSize)*e).buffer,r=this.sendCommand({type:"encode",data:{ctx:this.ctx,audioData:i,timestamp:this.nextSampleTimestampInSamples}},[i]).then(o=>this.emitPackets(o.packets));r.catch(()=>{}),this.nextSampleTimestampInSamples+=this.encoderFrameSize;let s=this.inFlightEncode;this.inFlightEncode=r,await s}emitPackets(n){for(let e of n){let t=new Uint8Array(e.encodedData);if(this.useAdts){Xo(this.adtsHeaderTemplate!==null);let{header:r,bitstream:s}=this.adtsHeaderTemplate,o=r.byteLength+t.byteLength;Uv(s,o);let a=new Uint8Array(o);a.set(r,0),a.set(t,r.byteLength),t=a}let i=new qt(t,"key",e.pts/this.sampleRate,e.duration/this.sampleRate);this.onPacket(i,this.chunkMetadata),this.chunkMetadata={}}}sendCommand(n,e){return new Promise((t,i)=>{if(this.workerError){i(this.workerError);return}let r=this.nextMessageId++;this.pendingMessages.set(r,{resolve:t,reject:i}),Xo(this.worker),e?this.worker.postMessage({id:r,command:n},e):this.worker.postMessage({id:r,command:n})})}},Rg=!1,Fg=()=>{Rg||(Rg=!0,$h(Wv))};Bg=Symbol.for("@mediabunny/aac-encoder loaded");globalThis[Bg]&&Xe._error(`[WARNING]
@mediabunny/aac-encoder was loaded twice. This will likely cause the encoder not to work correctly. Check if multiple dependencies are importing different versions of @mediabunny/aac-encoder, or if something is being bundled incorrectly.`);globalThis[Bg]=!0});var Gv=Gg(()=>{tm();oc();Lg();self.onmessage=async({data:{params:n}})=>{try{let{frames:e,hz:t,scene:i,lines:r,title:s,artist:o,bpm:a}=n,l=e/t,c=24,u=Math.ceil(l*c),h=n.performer&&n.quality==="full"?{width:1920,height:1080,bitrate:64e5}:{width:1280,height:720,bitrate:32e5},f=await Nl("avc",h);if(!f&&!await Nl("vp9",h))throw Error("Video encoding needs a browser with WebCodecs. Try current Chrome or Safari.");let p=f?"aac":"opus",g={sampleRate:t,numberOfChannels:2,bitrate:16e4};f&&!await Xh(p,g)&&Fg();let m=new OffscreenCanvas(h.width,h.height),y=await em(m,i,r,s,o,a,n),S=new Blob,b=new Ho(new WritableStream({write({position:_,data:w}){if(_>S.size)throw Error("Unexpected gap in encoded video.");S=new Blob([S.slice(0,_),w,S.slice(_+w.length)])}}),{chunked:!0,chunkSize:4194304}),v=new qo({target:b,format:f?new Ts({fastStart:!1}):new pn}),E=new Do(m,{codec:f?"avc":"vp9",bitrate:h.bitrate,keyFrameInterval:2}),M=new Oo({codec:p,bitrate:g.bitrate});v.addVideoTrack(E,{frameRate:c}),v.addAudioTrack(M),await v.start();let C;for(let _=0;_<u;_++){let w=_/c,L=_%c*t/c;if(_%c===0){postMessage({message:"Animating your video \xB7 "+Math.floor(_*100/u)+"%",progress:_/u}),C=await new Promise(A=>{self.onmessage=P=>A(P.data),postMessage({offset:w*t})});let D=new rn({format:"f32",data:C,numberOfChannels:2,sampleRate:t,timestamp:w});await M.add(D),D.close()}let z=0;for(let D=L*2;D<Math.min(C.length,(L+t/c)*2);D++)z+=C[D]**2;y(w,Math.min(1,Math.sqrt(z*c/(2*t))*5),l),await E.add(w,Math.min(1/c,l-w))}postMessage({message:"Finishing your download\u2026",progress:.999}),await v.finalize(),postMessage({result:{bytes:S,ext:f?"mp4":"webm"}})}catch(e){console.error(e),postMessage({error:e.message||"Video export failed."})}}});export default Gv();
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
