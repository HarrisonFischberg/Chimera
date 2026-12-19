var Ag=Object.defineProperty;var xe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Mg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},oc=(n,e)=>{for(var t in e)Ag(n,t,{get:e[t],enumerable:!0})};function ac(n,e){return n.find(([,t])=>t.test(e))?.[0]}function bd(n){let e=String(n||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),t=ac(Eg,e),i=ac(Tg,e)??(t==="birds"?"coast":void 0),r=ac(Cg,e),s=/\b(walk\w*|run\w*|travel\w*|step\w*|dance|street\w*)\b/.test(e)?"profile":/\b(leave|leaving|away|goodbye|follow\w*|road|going|go|escape)\b/.test(e)?"follow":/\b(eyes?|look|face|kiss|breath\w*|listen|smile|love|cry|whisper)\b/.test(e)?"close":/\b(sky|skies|high|fly\w*|wings?|rise|stars?|heaven|aerials|birds?)\b/.test(e)?"aerial":/\b(fall\w*|down|ground|thunder\w*|knees?)\b/.test(e)?"low":void 0;return{key:e,motif:t,world:i,mood:r,angle:s}}function _d(n,e,t,i){let r=Number.isFinite(t)&&t>0?t:110,s=60/r,o=Math.min(6,Math.max(2.6,s*(r<90?4:8))),a=bd(e),l=n.filter(([y,S,x])=>S>0&&y<i&&S>y&&x).map(([y,S,x])=>({s:y,e:S,...bd(x)})).sort((y,S)=>y.s-S.s),c=!l.some(y=>y.world||y.mood||y.motif||y.angle),u=new Map,d=[];if(!Number.isFinite(i))return d;let h=0,f=a.world??"city",p=0,m=a.mood??"cold",g=0;for(;h<i;){let y=d.length,S=d[y-1],x=o*[1,1,.75,1.25,1,.75,1,1.25][y%8],w=h+x,A=l.filter(ee=>ee.s-h>=1.9&&Math.abs(ee.s-w)<o*.44),v=ee=>Math.abs(ee.s-w)-(ee.world||ee.motif?o*.29:0),E=A.sort((ee,se)=>v(ee)-v(se))[0]?.s??Math.max(h+2,Math.round(w/s)*s);i-E<1.3&&(E=i);let b=l.filter(ee=>ee.s<E&&ee.e>h),_=ee=>Math.min(ee.e,E)-Math.max(ee.s,h);b.sort((ee,se)=>_(se)-_(ee));let R=b[0],U=!c&&R&&R.s>=h&&R.key.length>7?u.get(R.key):void 0,F=!R,C=Math.floor(h/(4*o)),L=b.find(ee=>ee.world)?.world;(L||U)&&(g=h);let T=F||c||h-g>=o*6,N=F?l.find(ee=>ee.s>=E&&ee.s-E<o):void 0,P=C===0&&a.world?a.world:Rg[C%4],B=L??U?.world??N?.world??(T?P:void 0);B&&B!==f&&(y===0||h-p>=o*1.65)&&(f=B,p=h,g=h);let M=b.find(ee=>ee.motif)?.motif??U?.motif??(F&&y%3===0?a.motif:void 0)??"none";m=R?.mood??U?.mood??N?.mood??(T?(C===0?a.mood:void 0)??Pg[C%4]:m);let O=U?.angle??R?.angle??wr[y%wr.length];y===0?O="wide":y===1&&f==="city"&&!R?.angle?O="profile":h===p&&!R?.angle&&(O="aerial");let V=l.find(ee=>Math.abs(ee.s-E)<.01)?.angle;(O===S?.angle||!R?.angle&&y>0&&O===V)&&(O=wr.slice(y%wr.length).concat(wr.slice(0,y%wr.length)).find(se=>se!==S?.angle&&se!==V));let K={start:h,end:E,index:y,angle:O,mood:m,motif:M,world:f};d.push(K),R&&R.s>=h&&!u.has(R.key)&&u.set(R.key,K),h=E}return d}var Tg,Eg,Cg,wr,Rg,Pg,wd=xe(()=>{Tg=[["city",/\b(streets?|city|town|hometown|traffic|avenue|train|stations?|subway|bars?|windows?|houses?|stores?|neon|downtown|sidewalk|cars?|home)\b/],["coast",/\b(seas?|ocean|waves?|water|shore|beach|river|tide|sail\w*|ship|islands?|swim\w*|drown\w*|waterfall|harbou?r|sands?|coast)\b/],["mountain",/\b(landslide|mountains?|hills?|valley|peaks?|climb\w*|trees?|forest|woods?|meadow|fields?|leaves|countryside|wild|snow|rocky)\b/],["cosmos",/\b(sky|skies|stars?|galaxy|space|void|cosmos|universe|planets?|moon\w*|heaven\w*|aerials|orbit|eternity|infinity|satellites?)\b/]],Eg=[["rockfall",/\b(landslide|avalanche|earthquake|tumbling rocks)\b/],["lightning",/\b(lightning|thunder\w*|storm\w*|electric\w*|flash\w*)\b/],["rain",/\b(rain\w*|tears?|cry|cries|crying|weep\w*|drip\w*|pouring|wet)\b/],["fire",/\b(fire\w*|burn\w*|flames?|sparks?|ashes|smoke|hell|heat|inferno)\b/],["birds",/\b(birds?|fly\w*|flew|wings?|doves?|eagles?|soar\w*|feathers?|ravens?|swallows?)\b/],["snow",/\b(freeze|freezing|snow\w*|winter|frost\w*|ice|frozen|chill\w*)\b/],["clock",/\b(clocks?|time|hour\w*|minutes?|seconds?|tick\w*|moments?|years?|midnight|late|yesterday)\b/],["flowers",/\b(bloom\w*|flowers?|roses?|garden|petals?|spring|blossoms?|daisies)\b/],["wind",/\b(wind|winds|breeze|blow\w*|leaves|hurricane|haze|whisper\w*)\b/],["stars",/\b(stars?|sky|skies|glitter\w*|heaven\w*|moon\w*|shine|shining|lights?|galaxy|dream\w*|fantasy)\b/],["hearts",/\b(love\w*|loving|hearts?|kiss\w*|darling|romance|sweetheart|honey|embrace)\b/]],Cg=[["dark",/\b(dark\w*|black|night\w*|death|dead|die|dying|hell|blood|scared|fear|killed|suicide|pain|thunder\w*|shadows?|scars?|lonely|alone)\b/],["cold",/\b(blue|cold|winter|gone|empty|tears?|rain\w*|cry\w*|leave|leaving|lost|goodbye|snow|farewell|sad\w*|sorry|missing)\b/],["bright",/\b(day\w*|sun\w*|morning|rise|wake|happy|free\w*|joy|laugh\w*|dance|dancing|smile\w*|fly\w*|shine|aerials)\b/],["warm",/\b(love\w*|heart\w*|home|kiss\w*|fire|remember|gold\w*|summer|hold|mama|family|dream\w*|tonight|hope)\b/]];wr=["wide","follow","profile","close","low","aerial","profile","follow","low","close","wide","aerial"],Rg=["city","mountain","coast","cosmos"],Pg=["cold","warm","bright","dark"]});function Sd(n){if(cc.has(n))return cc.get(n);let e=new OffscreenCanvas(384,1152),t=e.getContext("2d"),i=uc[n],r=n*713;function s(a,l,c,u,d){t.fillStyle=d,t.fillRect(a,l,c,u)}s(0,0,384,1152,["#162239","#1f1e37","#271d36"][n%3]);for(let a=0;a<1200;a++)s(384*Ct(a),1152*Ct(a+89),24,2,"#ffffff08");for(let a=0;a<960;a+=120){s(0,a,384,14,"#0b1123"),s(0,a,384,2,"#9bc7ff50");for(let l=0;l<5;l++){let c=16+l*74,u=r+a+l;s(c,a+27,55,78,"#050e21"),Ct(u)>.52&&(s(c+3,a+31,48,69,Ct(u+7)>.6?"#ffbc75a0":i+"55"),s(c+3,a+31,48,Ct(u+6)*54,"#15172dd9"),s(c+3,a+96,48,3,"#ffd294bb")),s(c+26,a+29,4,75,"#081426"),s(c,a+67,55,4,"#081426"),s(c-4,a+105,63,4,"#37415c")}if((n+a/120)%3===0){s(8,a+85,368,4,"#0b1021"),s(8,a+111,368,6,"#0b1021");for(let l=9;l<376;l+=9)s(l,a+85,2,28,"#0b1021")}}s(0,960,384,192,"#0a0d1c");let o=t.createLinearGradient(0,1010,0,1140);o.addColorStop(0,i),o.addColorStop(1,"#191632"),s(12,1022,360,116,o);for(let a=20;a<370;a+=9)s(a,1108-32*Ct(a+n),7,59,"#141429ac");for(let a=10;a<=370;a+=60)s(a,1020,7,120,"#090c1a");return s(8,1052,370,4,"#0d1125"),s(180,1083,4,20,"#ffffff"),t.shadowColor=i,t.shadowBlur=14,s(9,1013,366,4,i),s(9,963,366,3,i),t.textAlign="center",t.font="bold 37px sans-serif",t.fillStyle=i,t.fillText(hc[n].split("").join(" "),192,1003),t.shadowBlur=0,s(0,1140,384,12,"#222339"),s(8,1141,368,2,i),cc.set(n,e),e}function Ts(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"a8"),s.addColorStop(.26,r+"40"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function Md(n,e){n.save();let{angle:t,t:i,u:r,mood:s,index:o}=e,a=t==="profile",l=t==="close",c=t==="aerial",u=t==="low",d=t==="follow",h=s==="warm"||s==="bright",p=h?"#ff9460":s==="cold"?"#5ddffc":"#ff5d9e",m=o%2?1:-1,g=c?100:u?461:l?334:a?370:d?302-51*r:330-60*r,y=640+m*(c?240:d?80:l?310:160)*Ig(r*2.6),S=u?566:l?960:716,x=c?4.95:u?.54:l?1.26:1.62,w=(d?1:-1)*1.45*i,A=T=>S/T,v=T=>g+x*A(T),E=(T,N,P,B,I)=>{n.fillStyle=I,n.fillRect(T,N,P,B)},b=(T,...N)=>{n.fillStyle=T,n.beginPath(),n.moveTo(N[0],N[1]);for(let P=2;P<N.length;P+=2)n.lineTo(N[P],N[P+1]);n.closePath(),n.fill()},_=n.createLinearGradient(0,0,0,vr(220,g));_.addColorStop(0,"#090e2c"),_.addColorStop(.55,h?"#92395e":"#34336f"),_.addColorStop(1,p),E(0,0,1280,720,_),Ts(n,y,g-60,262,p);for(let T=0;T<3;T++){let N=[32,50,76][T],P=(y-640)*(.62+.1*T)-(a?i*18*(T+1):0);for(let B=$o(-P/N);B*N+P<1280;B++){let I=B*N+P,M=(.15+Ct(B+40*T)*.7)*vr(110,g)*(1-.22*T),O=g-M;E(I,O,N-1,M+2,["#483760","#29264b","#141832"][T]),B%3===0&&(E(I+N*.71,O-19,2,19,"#252242"),E(I+N*.71,O-19,2,2,"#ff8a83"));for(let V=0;V<9;V++)E(I+4+Ct(B*61+V)*(N-10),O+Ct(V*75+B)*M,3,2,V%2?p+"84":"#c8eaff73")}}let R=n.createLinearGradient(0,g,0,720);R.addColorStop(0,h?"#915171":"#495285"),R.addColorStop(.25,"#242440"),R.addColorStop(1,"#090d20"),E(0,g,1280,720-g,R);let U=(T,N,P,B,I)=>{if(T+P<0||T-P>1280||N>720)return;let M=n.createLinearGradient(0,N,0,N+B);M.addColorStop(0,I+"60"),M.addColorStop(1,I+"00"),b(M,T-P*.45,N,T+P*.45,N,T+P,N+B,T-P,N+B);for(let O=0;O<13;O++)E(T-P*.7+Ct(O+90)*P,N+B*Ct(O),P*Ct(O+76),1+Ct(O+92)*2,"#080e28a1")},F=(T,N,P,B)=>{T<-P||T>1280+P||(E(T-P*.045,N-3.6*P,P*.09,3.6*P,"#080f21"),E(T-P*.095,N-.65*P,P*.19,.65*P,"#111328"),E(T,N-3.6*P,B*P*.7,P*.06,"#0b1026"),E(T+.4*P*B,N-3.57*P,.35*P*B,.06*P,"#fffcca"),Ts(n,T+.58*P*B,N-3.54*P,P*.93,"#ffd193"),b("#ffda8a0c",T+.4*P*B,N-3.51*P,T+.7*P*B,N-3.51*P,T+2*P*B,N,T-P*B,N))};if(a){let T=112+18*r,N=570,P=Dn(i*165,5376)*T/112+60*r;for(let B=$o(P/(8*T));B*8*T-P<1280;B++){let I=B*8*T-P,M=Dn(B,6);n.drawImage(Sd(M),I,N-24*T,8*T+1,24*T),U(I+4*T,N,T*4,T*3,uc[M]),F(I+1.4*T,N+12,T,1)}for(let B=0;B<10;B++){let I=B*200-Dn(P,200);b("#07091c80",I,N,I+2,N,I+2+(I-640)*.48,720,I+(I-640)*.48,720)}return E(0,669,1280,3,"#918a9766"),E(0,672,1280,9,"#080d1b"),n.restore(),{x:500+148*r,y:618,height:335+48*r,facing:"right"}}for(let T of[-1,1]){let N=(720-g)/x*T;b("#11132899",y,g,y+N*3.6,720,y+N*7,720),b("#8591ab87",y,g,y+N*3.56,720,y+N*3.6,720),b("#ffbd6661",y,g,y+N*.21,720,y+N*.24,720);for(let P=0;P<12;P++){let B=.5+P*5-Dn(w,5);if(B<=.3)continue;let I=T*A(B),M=T*A(B+2.2);b("#e5eaff73",y+2.92*I,v(B),y+3*I,v(B),y+3*M,v(B+2.2),y+2.92*M,v(B+2.2))}}let C=20-Dn(w+8,20);if(C>.4)for(let T=-7;T<7;T++){let N=A(C),P=A(C+2.3);b("#c2d9ff4d",y+T*.49*N,v(C),y+(T*.49+.31)*N,v(C),y+(T*.49+.31)*P,v(C+2.3),y+T*.49*P,v(C+2.3))}for(let T=0;T<380;T++){let N=g+Dn(Ct(T+37)+w*.013,1)*(720-g);E(Ct(T)*1280,N,Ct(T+5)*38,1,T%2?"#8495e825":"#07081e65")}for(let T of[-1,1]){for(let P=11;P>=-1;P--){let B=P*8-Dn(w,8)+T*1.2,I=Dn(P+$o(w/8)+T*7,6);if(B+8<1)continue;let M=y+T*5.4*A(B+8);if(M<0||M>1280)continue;let O=vr(B,5.4*S/(T>0?1281-y:y+1)),V=A(O),K=y+T*5.4*V,ee=Sd(I),se=uc[I],z=lc(260,vr(1,Math.ceil(vd(M-K)/3)));for(let de=0;de<z;de++){let be=S/(V+(A(B+8)-V)*de/z),Re=S/(V+(A(B+8)-V)*(de+1)/z),Ie=y+T*5.4*A(be),De=y+T*5.4*A(Re);if(lc(Ie,De)>1280||vr(Ie,De)<0)continue;let Ce=A((Re+be)*.5);n.drawImage(ee,(T===1?B+8-Re:be-B)*48,0,(Re-be)*48,1152,lc(Ie,De),g+(x-24)*Ce,vd(De-Ie)+.65,24*Ce)}let q=A((O+B+8)/2),J=y+T*5.4*q;if(B>25&&b("#5355824a",K,v(B),M,v(B+8),M,g+(x-24)*A(B+8),K,g+(x-24)*V),U(J,g+x*q,1.4*q,6*q,se),B<1||B<O*.67)continue;let j=A(B),Z=y+T*4.85*j,Q=v(B)-5.6*j;E(Z-.34*j,Q,.68*j,2.65*j,"#090e21"),E(Z-.31*j,Q,.62*j,2.6*j,se),E(Z-.28*j,Q+.03*j,.56*j,2.54*j,"#19152d"),n.font="bold "+vr(1,.38*j)+"px sans-serif",n.fillStyle=se,n.textAlign="center",n.textBaseline="middle";for(let de=0;de<hc[I].length;de++)n.fillText(hc[I][de],Z,Q+(.35+.46*de)*j);Ts(n,Z,Q+1.25*j,1.5*j,se),I%2===0&&F(y+T*3.95*j,v(B),j,-T)}let N=Dn(10+T*6-i*(T<0?5:-4)-w,18);for(let P=3;P>=0;P--){let B=N+P*18;if(B<.65)continue;let I=A(B),M=y+T*2.1*I,O=v(B),V=T===-1?"#fff1c5":"#ff4a63";b("#0a1022",M-.85*I,O,M-.85*I,O-.65*I,M-.52*I,O-1.13*I,M+.52*I,O-1.13*I,M+.85*I,O-.65*I,M+.85*I,O),b("#314166",M-.62*I,O-.69*I,M-.46*I,O-1.06*I,M+.46*I,O-1.06*I,M+.62*I,O-.69*I),E(M-.8*I,O-.23*I,1.6*I,.025*I,"#7494ad"),E(M-.18*I,O-.33*I,.36*I,.12*I,"#aba2b0"),E(M-.52*I,O-1.13*I,1.04*I,.025*I,"#8486ad");for(let K of[-1,1])E(M+K*.72*I-.11*I,O-.15*I,.22*I,.15*I,"#050616"),E(M+K*.81*I-.12*I,O-.77*I,.24*I,.085*I,"#13142b");for(let K of[-1,1]){let ee=M+K*.55*I;U(ee,O,.18*I,2.2*I,V),Ts(n,ee,O-.51*I,.6*I,V),E(ee-.16*I,O-.55*I,.32*I,.075*I,V)}}}Ts(n,y,g,c?133:84,h?"#f7ab83":"#8288cd");let L=l?890+120*r:c?126+45*r:u?435+67*r:d?345+55*r:228+78*r;return n.restore(),{x:y+m*(l?60:45)*Ad(r*2.7),y:g+x*L/1.78,height:L,facing:d?"back":"front"}}var Ad,Ig,vd,$o,lc,vr,Dn,Ct,uc,hc,cc,Td=xe(()=>{({sin:Ad,cos:Ig,abs:vd,floor:$o,min:lc,max:vr}=Math),Dn=(n,e)=>n-e*$o(n/e),Ct=n=>Dn(Ad(73.27*n+17.1)*4151.73,1),uc=["#65f7fc","#ff5d89","#ffba66","#bb99ff","#62ebcf","#ff8158"],hc=["VINYL","RUBY","DINER","LUNA","METRO","HOTEL"],cc=new Map});function Ge(n){let e=wi(n*127.1+311.7)*43758.5453;return e-Pd(e)}function dc(n){let e=Pd(n),t=n-e;return Ge(e)+(Ge(e+1)-Ge(e))*t}function Id(n,e){let{t,u:i,angle:r,world:s}=e,o=s==="cosmos",a=s==="coast",l=r==="aerial",c=r==="low",[u,d,h,f,p,m,g]=Ed[e.mood]||Ed.cold,[y,S,x,w]=Rd[r]||Rd.wide,A=l?205:c?468:r==="close"?396:338,v=(i-.5)*(r==="profile"?550:r==="close"?240:116),E=1+(l?-.18:.14)*(i-.5),b=e.index%3===2,_=A,R=(r==="low"?325:r==="close"?940:r==="wide"?817:866)-v*.09,U=_-(o?160:l?75:c?167:102),F=o?l?92:163:r==="close"?90:58,C=e.index%5*53;function L(M,O,...V){let K=n.createLinearGradient(0,M,0,O);return V.forEach((ee,se)=>K.addColorStop(se/(V.length-1),ee)),K}function T(M,O,V,K){let ee=n.createRadialGradient(M,O,0,M,O,V);ee.addColorStop(0,K),ee.addColorStop(1,K.slice(0,7)+"00"),n.fillStyle=ee,n.fillRect(M-V,O-V,2*V,2*V)}function N(M,O,V,K){n.fillStyle=K,n.beginPath(),n.arc(M,O,V,0,Cd),n.fill()}function P(M,...O){n.fillStyle=M,n.beginPath(),n.moveTo(O[0],O[1]);for(let V=2;V<O.length;V+=2)n.lineTo(O[V],O[V+1]);n.closePath(),n.fill()}if(n.save(),b&&(n.translate(1280,0),n.scale(-1,1)),n.fillStyle=L(0,_,o?"#050621":u,o?u:d,o?d:h),n.fillRect(0,0,1280,720),o||e.mood==="dark"||e.mood==="cold"){if(o)for(let M=0;M<11;M++)T(M*140-v*.18,240+106*wi(M*.64+2),210,d+"45");n.fillStyle=f;for(let M=0;M<(o?410:92);M++){let O=Ge(M)*1420-70-v*.12,V=Ge(M+271)*_,K=Ge(M+318);n.globalAlpha=(.65+.3*Fg(M+t*1.3))*(1-V/_),n.fillRect(O,V,.6+K,.6+K),K>.971&&(n.fillRect(O-2,V,6,1),n.fillRect(O,V-2,1,6))}n.globalAlpha=1}if(T(R,U,F*(o?2:6),h+"ad"),o){let M=function(V,K){for(let ee=0;ee<16;ee++){let se=F*(1.43+ee*.062);n.strokeStyle=[h+"83",d+"93",f+"58"][ee%3],n.lineWidth=1+Ge(ee)*4,n.beginPath(),n.ellipse(0,0,se,se*.233,0,V,K),n.stroke()}};n.save(),n.translate(R,U),n.rotate(-.26),M(fc,Cd);let O=n.createRadialGradient(-F*.62,-F*.81,0,0,0,F*1.05);O.addColorStop(0,f),O.addColorStop(.23,h),O.addColorStop(.5,d),O.addColorStop(.83,u),O.addColorStop(1,g),N(0,0,F,O),n.save(),n.clip();for(let V=0;V<39;V++)n.fillStyle=V%2?f+"0d":g+"18",n.fillRect(-F,(Ge(V)*2-1)*F,F*2,1+Ge(V+16)*7);n.restore(),M(0,fc),n.restore(),N(318-v*.28,U+64,26,L(U+38,U+90,h,d,u)),T(318-v*.28,U+64,65,h+"22")}else{N(R,U,F,L(U-F,U+F,f,h));for(let M=0;M<27;M++){let O=Ge(M+7)*1700-270-v*.21+wi(t*.13)*11,V=_*(.36+.58*Ge(M)),K=80+Ge(M+52)*263;P(M%3?f+"21":d+"39",O,V,O+K*.7,V-2-Ge(M+1)*9,O+K,V+1)}}n.translate(640,_),n.scale(E,E),n.translate(-640,-_);for(let M=0;M<3;M++){let K=function(ee){let se=(ee+O)/V+M*97+C,z=30+dc(se)*128+dc(se*3)*37+dc(se*13)*10;return _+M*45-z*(a?.51*Math.min(1,Es(ee-R)/460):o?.67:1)},O=v*(.11+M*.11),V=174-M*35;n.globalAlpha=[.41,.71,1][M],n.fillStyle=[p,p,m][M],n.beginPath(),n.moveTo(-120,830);for(let ee=-120;ee<=1404;ee+=4)n.lineTo(ee,K(ee));if(n.lineTo(1404,830),n.fill(),!a)for(let ee=-15;ee<19;ee++){let se=ee*V-O;if(se<-120||se>1400||K(se)>K(se-50)||K(se)>K(se+50))continue;let z=se<R?1:-1,q=K(se);P(f+"33",se,q+1,se+z*21,K(se+z*21)+2,se+z*62,K(se+z*62)+5,se+z*86,q+85,se+z*36,q+39,se+z*42,q+61)}n.globalAlpha=1,n.fillStyle=L(_-113+M*45,_+26+M*45,h+"00",h+"43"),n.fillRect(-120,_-113+M*45,1520,148)}if(a){n.fillStyle=L(_,_+275,d,m,g),n.fillRect(-120,_,1520,550);let M=(R-640)/E+640;for(let se=0;se<435;se++){let z=Ge(se)**2,q=_+z*231,J=Ge(se+65)*1670-175-v*(.15+z*.5)+wi(t*1.7+se)*z*17;n.fillStyle=se%2?h+"37":g+"4d",n.fillRect(J,q,10+z*70*Ge(se+1),.65+z*2),se%2&&(n.fillStyle=f+(se%3?"78":"d0"),n.fillRect(M+(Ge(se+93)-.5)*(90+z*265)+wi(t*3+se)*10,q,2+Ge(se+44)*23,1+z*1.5))}let O=239-v*.36,V=_+21;P(g,-120,_-47,O-80,_-10,O+32,_-7,O+88,V-8,O+161,V+6,O+252,V+21,-120,V+28),n.save(),n.translate(O,_-4),P(g,-24,0,-11,-124,11,-124,24,0),P(f+"ac",-1,0,2,-124,11,-124,24,0),n.fillStyle=g,n.fillRect(-20,-127,40,6),n.fillRect(-14,-148,28,22),P(g,-20,-148,0,-163,20,-148),n.fillStyle=f,n.fillRect(-9,-145,18,15);let K=wi(t*.68)*525,ee=n.createLinearGradient(0,-139,K||1,-139);ee.addColorStop(0,f+"65"),ee.addColorStop(1,f+"00"),P(ee,0,-139,K,-180,K,-61),T(0,-137,54,f+"d9");for(let se=0;se<3;se++){let z=-87-se*62;n.fillStyle=g,n.fillRect(z-26,-27,52,28),P(g,z-32,-26,z,-45,z+32,-26),n.fillStyle=h,n.fillRect(z-18,-21,10,8),n.fillRect(z+6,-21,10,8)}n.restore();for(let se=0;se<18;se++){let z=Ge(se+5)*1600-152-v*.61,q=_+70+Ge(se+38)*151,J=10+Ge(se+205)*50;Es(z-M)<137||(P(g,z-J,q,z-J*.5,q-J*.47,z+J*.23,q-J*.65,z+J,q+4),n.fillStyle=f+"91",n.fillRect(z-J-6,q+3,2*J+14+wi(t*2+se)*14,1.8))}}if(!a&&!o)for(let M=0;M<2;M++)for(let O=-36;O<106;O++){let V=O*19-v*(.52+M*.25),K=_+141+M*51-Es(V-650)*.16+wi(O*.23)*12,ee=(.38+Ge(O+22)*.73)*(51+Es(V-650)*.144)*(1+M*.47);n.fillStyle=M?g:m,n.fillRect(V-10,K,21,489),n.beginPath(),n.moveTo(V,K-ee);for(let se of[-1,1]){n.moveTo(V,K-ee);for(let z=1;z<=5;z++)n.lineTo(V+se*ee*(.06+z*.019),K-ee*(1-z*.18)),n.lineTo(V+se*ee*.03,K-ee*(1-z*.155));n.lineTo(V,K+8),n.closePath()}n.fill()}n.restore(),n.save(),b&&(n.translate(1280,0),n.scale(-1,1));let B=l?383:c?539:494,I=r==="profile"?-300:640+v*.64;n.fillStyle=L(B,740,m,g),n.fillRect(0,B,1280,720-B);for(let M=0;M<48;M++){let O=Ge(M)*1940-330-v*(.66+Ge(M)*.3),V=14+Ge(M+64)*95;!a&&Es(O-I)<107||(P(g,O-V,B+6,O-V*.5,B-V*.28,O+V*.23,B-V*.46,O+V,B+6),P(p,O-V,B+6,O-V*.5,B-V*.28,O+V*.23,B-V*.46,O-V*.47,B-V*.2))}if(r==="profile"){for(let M=-4;M<15;M++){let O=M*135-v;P(g,O,B,O+2,B,O-63,720,O-73,720)}n.fillStyle=h+"90",n.fillRect(0,B+28,1280,3)}else{for(let M of[-1,1]){let O=I+M*43,V=I+M*900;P(g,O,B,V,720,M<0?0:1280,720,M<0?0:1280,B),P(o?h:p,O,B,V,720,V+M*24,720,O+M*2,B);for(let K=0;K<10;K++){let ee=((K+i*2)%10/10)**2;n.fillStyle=o?f:h+"b8",n.fillRect(O+M*896*ee,B+(720-B)*ee,1+ee*24,1+ee*6)}}if(!o){for(let M=0;M<134;M++){let O=((Ge(M+49)+i*.16)%1)**2,V=I+(Ge(M+54)-.5)*(75+1610*O);n.fillStyle=M%2?h+"21":g+"6c",n.fillRect(V,B+(720-B)*O,(1+23*O)*Ge(M+207),1+O)}if(!a)for(let M=0;M<6;M++){let O=(M+i*1.6)%6/6,V=O+.056;P(h+"99",I-3-7*O*O,B+(720-B)*O*O,I+3+7*O*O,B+(720-B)*O*O,I+3+7*V*V,B+(720-B)*V*V,I-3-7*V*V,B+(720-B)*V*V)}}if(o){for(let M=-4;M<=4;M++)P(d,I+M*9,B,I+M*180,720,I+M*180+2,720);for(let M=0;M<13;M++)n.fillStyle=d,n.fillRect(0,B+(720-B)*((M+i*2)%13/13)**2,1280,1)}}return n.restore(),{x:b?1280-y:y,y:S,height:x,facing:b&&w==="right"?"left":w}}var Ed,wi,Fg,fc,Pd,Es,Cv,Cd,Rd,Fd=xe(()=>{Ed={warm:["#262052","#bf5461","#ffb865","#ffeed3","#94485b","#3e2442","#19132b"],cold:["#0d2655","#397ea7","#f5acaa","#fff3ce","#495687","#232e57","#10132d"],dark:["#040c29","#16436a","#44c4bc","#e8fff0","#205073","#18203f","#070d23"],bright:["#245b9d","#55bbcc","#fff0b2","#fffae3","#518f9c","#234e62","#11223d"]},{sin:wi,cos:Fg,PI:fc,floor:Pd,abs:Es,pow:Cv}=Math,Cd=fc*2;Rd={wide:[333,557,172,"back"],follow:[583,602,414,"back"],profile:[444,590,349,"right"],close:[404,1e3,865,"front"],low:[710,666,527,"front"],aerial:[586,526,123,"back"]}});function Bd(n,e,t,i=!1){let{x:r,y:s,height:o,facing:a}=t,{t:l,energy:c,beat:u,mood:d,singing:h}=e,{sin:f,cos:p,PI:m,sqrt:g}=Math,y=a==="left"||a==="right",S=a==="back",x="#131429",w=d==="warm"||d==="bright"?"#ffe8a0":"#6ffaff",A="#ffe6bc",v=i?"#228993":"#ca3649",E=i?"#104159":"#712343",b=i?"#98ffe7":"#ff9461",_=i?"#ae6556":"#e49c7a",R=i?"#6b3847":"#9e5359",U=2*m*(.68*l+.11*u)+(i?2.35:0),{gesture:F,strength:C}=e,L=h||S?C:0,T=y||F==="walk"?1:1-L,N=f(U)*T,P=p(U)**2*T,B=f(l*4.1)+(c||0)*1.5,I=180-5*P,M=f(U+.6),O=y?0:4*N;function V(Z,Q,de=x,be=1.5){let Re=new Path2D(Z);Q&&(n.fillStyle=Q,n.fill(Re)),de&&(n.lineWidth=be,n.strokeStyle=de,n.stroke(Re))}function K(Z,Q,de=1.5){V(Z,"",Q,de)}function ee(Z,Q,de,be,Re){n.beginPath(),n.ellipse(Z,Q,de,be,0,0,2*m),n.fillStyle=Re,n.fill()}function se(Z,Q,de,be,Re,Ie,De,Ce,nt){let je=Math.hypot(de-Z,be-Q);n.save(),n.translate(Z,Q),n.rotate(Math.atan2(Z-de,be-Q)),V(`M${-Re} 0Q0 ${-1.7*Re} ${Re} 0L${Ie} ${je}Q0 ${je+1.4*Ie} ${-Ie} ${je}Z`,De),V(`M${-Re} 0L${-.2*Re} ${je*.48}L${-.6*Ie} ${je*.7}L${Ie*.5} ${je}L${-Ie} ${je}Z`,Ce,""),K(`M${Re} 0L${Ie} ${je*.84}`,nt,1.3),n.restore()}n.save(),n.translate(r,s),n.scale((a==="left"?-1:1)*o/360,o/360),n.lineJoin="round",n.lineCap="round",ee(-4,-1,y?76:50,7,"#080d2080"),n.translate(O,-360);function z(Z){let Q=Z*N,de=Math.max(0,Z*p(U))*T,be=y?0:Z*16,Re=I,Ie=y?Q*54:Z*14-O,De=345-20*de*de-(y?0:(S?1:-1)*Q*3),Ce=(De-Re)/2,nt=(Ie-be)/2,je=g(Math.max(0,7056-Ce*Ce-nt*nt)),ut=be+nt+(y?je:Z*(2+3*de)),ht=Re+Ce-(y?je*nt/Ce:Q*9),qe=y&&Z<0;se(be,Re,ut,ht,16,11,qe?x:"#303250",x,"#665776"),se(ut,ht,Ie,De,12,8,qe?x:"#2c304e",x,qe?"#51426a":w),n.save(),n.translate(Ie,De),n.rotate(de*.37*(y?1:Z)),y||n.scale(Z*.73,1),V("M-10 -9L8 -8L11 0Q14 4 23 5Q27 6 26 13L-10 13Z","#19213e"),V("M-10 8Q2 11 26 8L26 14L-11 14Z",A),K("M-9 -6L6 -5M6 0L12 -2M10 4L16 2",b,2.2),K("M-8 1L1 6L8 4",w),n.restore()}function q(Z){let Q=-Z*N,de=!y||Z>0,be=y?3:Z*38,Re=I-105+Z*M*2,Ie=y?Q*.52-.1:Z*.17,De=y?.28+Q*.52:-Z*.14,Ce=0;if(Z===1&&!y&&L){let qe;F==="reach"&&(qe=[2.45,2.82]),F==="wave"&&(qe=[1.69,2.94+.4*f(6*l)]),F==="heart"&&!S&&(qe=[-.06,-2.44]),qe&&(Ie+=(qe[0]-Ie)*L,De+=(qe[1]-De)*L,Ce=De)}let nt=be+55*f(Ie),je=Re+55*p(Ie),ut=nt+45*f(De),ht=je+(45-(y?0:Q*10))*p(De);n.save(),n.translate(ut,ht),n.rotate(Ce?-Ce:y?-Q*.32:Z*.1),V("M-6 -3Q-10 9 -4 18L2 20L7 15L6 9L9 14Q12 5 5 0Z",de?_:R),K("M-4 13L-2 18M0 13L1 18",R,1),n.restore(),se(be,Re,nt,je,14,11,de?v:E,E,de?b:x),se(nt,je,ut,ht,13,9,de?v:E,E,de?b:x),K(`M${nt-8} ${je-4}l13 3m-8 3l7 3`,E,2),n.save(),n.translate(ut,ht),n.rotate(-De),K("M-8 -3l16 1",x,6),K("M-8 -5l15 1",b,1.7),n.restore()}y&&q(-1);let J=y?-44-5*B:-9-5*B;V(`M-30 ${I-31}L${J-45} ${I+63}Q${J} ${I+46} 43 ${I+58}L24 ${I-30}Z`,E),z(y||N>0?-1:1),z(y||N>0?1:-1),n.save(),n.translate(0,I-180),n.rotate(y?.038:-M*.025),y&&n.scale(.72,1);let j=J*(y?1.4:1);if(V(`M-41 72L-13 57L15 57L40 72L31 140L${y?31:49+B*2} 228L13 235L2 176L-9 231L${j-48} ${233+B*4}Q-31 170 -33 129Z`,v),V(`M-40 82L-18 118L-23 137L-10 148L${j-23} 221L${j-48} ${233+B*4}Q-31 170 -33 129Z`,E,""),K(`M-41 72L-33 129Q-31 170 ${j-48} ${233+B*4}L-12 231`,w,2),K("M13 58L39 72L31 130",b,3),S||y?(V("M-38 76L33 78L32 109L-4 117L-34 110Z",E),K("M-31 105L-5 111L27 105",b,2),V("M-31 61Q-7 43 24 64Q25 84 0 98Q-30 89 -31 61Z","#283253"),K("M-27 61Q-15 80 3 90",w),K("M0 121L0 170",E)):(V("M-22 65L-2 57L22 65L8 148L14 174L-12 174L-8 135Z","#212942"),V("M-20 56L-30 82L-18 86L-23 98L-5 139L-11 79Z",b),V("M19 56L30 82L19 84L24 94L8 133L10 74Z",E),K("M0 85L0 145M-23 163L-34 182M22 163L34 182",A)),K("M-31 145Q-2 152 30 145",E,7),K("M-31 143L-9 146",b),n.restore(),y||q(-1),q(1),n.save(),n.translate(y?10:2*M,I-180+34),n.rotate(.04*f(l*2.2)-.03*c+(F==="reach"?-.15:F==="heart"?.12:0)*L),V("M-11 2L9 2L12 25L0 34L-14 25Z",R),y||i){let Z=-67-8*B;V(`M-8 20Q-39 19 ${Z} ${39+B*6}L${Z-24} ${38+B*5}Q-51 54 -14 37Z`,i?"#ffbd5e":"#6be7de")}if(V("M-23 20Q0 29 22 19L18 35Q0 41 -23 32Z",i?"#fbb15a":"#66c9cb"),K("M-20 25L1 33L20 26","#294153",2),i&&V("M-12 -26Q-40 -30 -39 2Q-43 26 -61 35Q-22 27 -26 6L-8 -6Z","#452039"),V("M-22 1Q-29 -28 -5 -31Q21 -36 22 -4L19 13L6 21L-12 16Z",x),!S){V(y?"M-9 -19L17 -17L19 -4L25 4L20 5L16 20L6 21L-7 12L-14 -1Z":"M-18 -12Q1 -29 19 -16L17 4L13 13L3 21L-4 20L-17 7Z",_),V(y?"M-11 -12L5 -14L-2 5L6 20L-9 10Z":"M-18 -12L5 -16L-9 -3L-4 14L5 20L-4 20L-17 7Z",R,""),ee(-16,1,4,6,_),ee(-16,6,2,2,A);for(let Q of y?[14]:[-8,10]){let de=F==="heart"&&L>.76||Math.sin(l*1.72+(i?2:0))>.994;K(`M${Q-4} -5l7 -1`,x,2),de||(ee(Q,-1,3.8,1.8,A),ee(Q+1,-1,1.7,2.1,x)),K(`M${Q-4} -1q3 -3 7 -1`,x,1.4)}y||K("M3 0L1 5L5 5",R,1.2);let Z=h?4*(e.mouth??Math.abs(f(l*12))):0;Z?ee(y?15:3,11,4.8,Z,x):K(y?"M11 10L18 11":"M-3 10Q3 12 9 10",x),K(y?"M18 -12L19 -4L25 4L21 4":"M18 -13L17 4L13 13L5 19",A)}V(S?"M-24 7Q-35 -14 -20 -23L-27 -23Q-4 -44 17 -28L15 -34Q33 -20 20 10L15 5L10 19L5 14L-10 18L-21 9Z":"M-22 16L-25 4L-32 6L-25 -9L-35 -6L-24 -22L-30 -24Q-15 -36 4 -32L1 -37Q26 -32 25 -12L14 -19L7 -8L3 -15L-13 -3L-11 -13L-20 -1Z",i?"#46253e":"#1e203c"),K("M-26 -9Q-19 -28 1 -31M-20 -21L-30 -23",w,2),K("M-14 -18Q-3 -31 13 -26M-17 -13L-10 -19",i?"#b9564b":"#494578",2),K("M6 -32Q22 -27 24 -15",b,2.5),n.restore(),n.restore()}var Ld=xe(()=>{});function mc(n,e){n.lineCap=n.lineJoin="round";function t(a,l){n.fillStyle=a,n.fill(),l&&(n.strokeStyle=e,n.lineWidth=l,n.stroke())}function i(a,l,c,u,d,h=0,f=0){n.beginPath(),n.ellipse(a,l,c,u,f,0,2*Dd),t(d,h)}function r(a,l,c,u,d,h,f=0){n.beginPath(),n.roundRect(a,l,c,u,d),t(h,f)}function s(a,l,c,u,d,h){n.strokeStyle=d,n.lineWidth=h,n.beginPath(),n.moveTo(a,l),n.lineTo(c,u),n.stroke()}function o(a,l,c=0){let u=new Path2D(a);l&&(n.fillStyle=l,n.fill(u)),c&&(n.lineWidth=c,n.strokeStyle=e,n.stroke(u))}return{oval:i,box:r,line:s,shape:o}}function Nd(n,e){let{world:t,angle:i,t:r,u:s,index:o,mood:a}=e,l=t==="cosmos",c=t==="city",u=t==="coast",d=i==="profile",h=i==="aerial",f=i==="low",p=i==="close",m=i==="follow",g=l||a==="dark",y=a==="warm",{oval:S,box:x,line:w}=mc(n,"#513765"),A=h?270:f?515:425,v=d?422+346*s:p?570+145*s:640+xt(o*7.1)*163*(1-s),E=h?187-46*s:p?704+84*s:d?352:f?438+77*s:m?361+54*s:258+64*s,b=p?762+76*s:h?514-s*36:605,_=(d?540:m?-210:140)*s+o*215,R=h?372:f?560:496,U=n.createLinearGradient(0,0,0,A);if(U.addColorStop(0,g?"#4136a4":y?"#ff7a89":"#39c9fb"),U.addColorStop(1,g?"#ef91e3":y?"#ffe48b":"#fff4c2"),n.fillStyle=U,n.fillRect(0,0,1280,720),g)for(let C=0;C<120;C++){let L=dn(317*C-_*.12,1280),T=dn(121*C,A),N=2+xt(C+r*3);S(L,T,N,N,St),C%9===0&&(w(L,T-N*3,L,T+N*3,St,2),w(L-N*3,T,L+N*3,T,St,2))}let F=v>640?265:1e3;if(S(F,151,105,105,"#ffffff40"),S(F,151,87,87,g?"#fff1bf":"#ffdd57",5),l)S(F,151,108,18,"#f49053",3,-.26),S(F-10,127,74,61,"#ffe7a6"),S(284,254+xt(r)*8,46,46,"#ff83c4",4),S(264,246+xt(r)*8,12,10,"#d261ad");else for(let C=0;C<6;C++){let L=dn(C*319-_*.18+r*13,1770)-230,T=72+C%3*83;x(L-99,T,192,31,16,St);for(let N=-1;N<=1;N++)S(L+42*N,T+1,32,N?30:56,St)}for(let C=0;C<13;C++){let L=dn(C*156-_*.26,2028)-324;if(c){let T=161+82*xt(C*21);x(L,A-T,141,T+250,20,g?"#8855aa":"#78b7d8");for(let N=0;N<4;N++)for(let P=0;P<4;P++)x(L+10+N*32,A-T+23+P*40,18,24,6,"#ffffff59")}else{let T=(u?88:205)+68*Cs(C*1.42);S(L,A+74,231,T+94,l?"#8463cc":C%2?"#54c2aa":"#62d5b6",4),!u&&!l&&S(L-42,A-T+22,14,33,"#a1efba",0,.48)}}if(c)for(let C=0;C<9;C++){let L=dn(C*282-_,2538)-365;if(L>1280)continue;let T=[Rs,Od,pc,"#bfa1ff"][C%4],N=R-310-64*xt(C*11);x(L,N,281,R-N+10,17,T,5),x(L-6,N-8,292,25,9,St,4);for(let P=0;P<3;P++)x(L+19+P*86,N+31,70,61,12,"#4c4688",4),x(L+24+P*86,N+36,60,18,6,"#aa9ae7"),w(L+54+P*86,N+32,L+54+P*86,N+90,St,5);x(L+14,R-154,253,155,7,"#534287",5);for(let P=0;P<3;P++)x(L+22+P*82,R-141,70,131,4,g?"#ffd477":"#81edf4",3),w(L+35+P*82,R-51,L+77+P*82,R-100,"#ffffff96",12);for(let P=0;P<8;P++)x(L-2+36*P,R-180,36,62,14,P%2?St:T,3)}else if(u){x(0,A-38,1280,320,0,"#25bcca");for(let T=0;T<94;T++){let N=dn(141*T-_*.73+20*xt(T+r*2),1410)-110;w(N,A-32+T%9*12,N+49+T%43,A-32+T%9*12,T%3?"#8df6e0":St,4)}let C=dn(r*26-_*.4,1500)-90;n.save(),n.translate(C,A-16+5*xt(r*2)),n.rotate(xt(r)*.08);let{shape:L}=mc(n,fn);L("M-62 0L65 0L36 29H-32Z",Rs,4),L("M0 -108L50 -13L0 -13Z",St,4),L("M-10 -91L-48 -13H-10Z",pc,4),n.restore()}else if(!l)for(let C=0;C<16;C++){let L=dn(141*C-_*.86,2256)-207,T=84+49*Cs(C);w(L,R,L,R-T,"#713d55",24),S(L,R-T,67,85,"#208d8e",4),S(L-8,R-T-28,57,62,"#81dd69"),S(L-33,R-T-45,9,18,"#cbffa1",0,.6)}if(x(0,R,1280,720-R,0,l?"#ac8bea":c?"#ffba91":u?"#ffdd97":"#b1ed64"),w(0,R,1280,R,"#513765",4),c){for(let C=0;C<10;C++){let L=dn(C*204-_*1.28,2040)-370;w(L,R,L+(L-640)*.46,720,"#d47b80",3)}w(0,R+121,1280,R+121,"#d47b80",4)}else for(let C=0;C<55;C++){let L=dn(C*278-_*1.3,1450)-90,T=R+18+dn(C*47,700-R);if(S(L,T,9+C%22,5,"#532a7438"),l||u)S(L,T-4,10,5,St);else for(let N=-1;N<=1;N++)w(L,T,L+9*N,T-11+4*Math.abs(N),"#63b952",4)}return{x:v,y:b,height:E,facing:d?"right":m?"back":"front"}}function Ud(n,e,t,i=!1){let{oval:r,line:s,box:o,shape:a}=mc(n,fn),{x:l,y:c,height:u,facing:d}=t,h=d==="right",f=d==="back",p=i?Rs:"#147acb",m=i?pc:Od,g=i?"#d8bafc":"#ff9841",y=2*Dd*(.81*e.t+.11*e.beat)+(i?2.4:0),S=e.singing?e.strength:0,x=e.gesture==="walk"||h?1:1-S,w=xt(y)*x,A=Cs(y)**2*9*x+3*e.energy;n.save(),n.translate(l,c),n.scale(u/300,u/300),r(0,-2,87,11,"#39154b55");function v(E,b,_,R,U,F){s(E,b,_,R,fn,U+8),s(E,b,_,R,F,U)}if(n.translate(0,-300),!i){n.save(),n.translate(-36,228),n.rotate(.19*xt(y));for(let[E,b]of[[fn,27],[g,18]])n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-36,16,-70,-6,-57,-41),n.strokeStyle=E,n.lineWidth=b,n.stroke();r(-57,-41,10,11,St),n.restore()}for(let E of[-1,1]){let b=h?E*42*w:E*24,_=286-23*Math.max(0,E*Cs(y))*x;v(E*18,218-A,b,_,23,"#544185"),o(b-19,_-18,47,31,14,St,5),o(b-18,_-15,35,19,9,m),s(b-15,_+4,b+23,_+4,fn,3)}n.translate(0,-A),o(-50,145,100,94,32,p,6),o(-31,198,62,27,13,m,4),f||s(0,171,0,197,fn,4);for(let E of[-1,1]){let b=.35+(h?-w*E*.96:E*w*.26);E===1&&e.gesture==="heart"&&(b-=S*1.31),(e.gesture==="reach"||e.gesture==="wave"&&E===1)&&(b+=(1.9+.21*xt(e.t*8))*S);let _=E*(42+60*xt(b)),R=173+60*Cs(b);v(39*E,171,_,R,24,p),r(_,R,17,17,St,5),r(_-E*12,R-5,7,7,St)}n.translate(h?9:0,98),n.rotate(.07*xt(y)+.03*e.energy);for(let E of[-1,1])n.save(),n.scale(E,1),i?(r(57,-58,24,52,g,6,.63+.12*xt(y)),r(57,-58,11,39,Rs,0,.63+.12*xt(y))):(a("M25 -58 Q71 -125 78 -76 L81 -10 Z",g,6),a("M42 -54 L69 -79 L70 -31Z","#ff6d71")),n.restore();if(r(0,0,91,77,g,6),!i)for(let E of[-1,0,1])r(E*17,-58,6,13,"#e3642b",0,-E*.25);if(!f){n.save(),n.translate(h?27:0,0),n.scale(h?.73:1,1),r(0,28,65,42,St);let E=xt(e.t*2.4+(i?1:0))>.991;for(let _ of[-1,1])r(_*55,21,14,8,"#ff8782"),E?s(_*33-13,0,_*33+13,0,fn,5):(r(_*33,-7,19,27,"white",4),r(_*33+(h?7:2),-3,12,19,fn),r(_*33+5,-11,5,7,"white")),s(_*32-7,-43,_*32+8,-45+3*_,fn,5);r(0,12,8,6,fn);let b=e.singing?23*(e.mouth??Math.abs(xt(12*e.t))):0;b>2?(r(0,34,16,6+b*.6,fn),r(0,37+b*.32,11,3+b*.17,Rs)):a("M-17 27Q0 44 17 27","",5),n.restore()}for(let E of[-1,1])h&&E===1||(o(E*84-14,-26,29,61,14,m,5),s(E*84,-13,E*84,11,St,6));n.restore()}var xt,Cs,Dd,fn,St,Rs,pc,Od,dn,kd=xe(()=>{({sin:xt,cos:Cs,PI:Dd}=Math),fn="#301e49",St="#fff6d9",Rs="#ff5872",pc="#ffbd34",Od="#48e2c7",dn=(n,e)=>(n%e+e)%e});function zd(n){n.lineCap="round",n.lineJoin="round";function e(r,s=2,o=Xe,a=""){n.beginPath(),n.moveTo(r[0],r[1]);for(let l=2;l<r.length;l+=2){let c=r[l],u=r[l+1],d=kt(l+r.length)-.5;n.quadraticCurveTo((r[l-2]+c)/2+3*d,(r[l-1]+u)/2-4*d,c,u)}a&&(n.closePath(),n.fillStyle=a,n.fill()),s&&(n.strokeStyle=o,n.lineWidth=s,n.stroke())}function t(r,s,o,a,l=zt,c=2,u=Xe,d=0){n.beginPath(),n.ellipse(r,s,o,a,d,0,Ps*2),l&&(n.fillStyle=l,n.fill()),c&&(n.lineWidth=c,n.strokeStyle=u,n.stroke())}function i(r,s,o){e([r,s-o,r+o*.22,s-o*.18,r+o,s,r+o*.2,s+o*.2,r,s+o,r-o*.17,s+o*.2,r-o,s,r-o*.25,s-o*.2],1.8,Xe,jo)}return{path:e,oval:t,star:i}}function Vd(n,e){let{world:t,angle:i,t:r,u:s}=e,o=i==="aerial",a=i==="low",l=i==="profile",c=i==="close",u=i==="follow",d=t==="coast",h=t==="cosmos",f=o?228:a?437:l?422:342,p=(s-.5)*(l?710:204),m=640+p*.55*(e.index%2?1:-1),{path:g,oval:y,star:S}=zd(n);n.save(),n.fillStyle="#fcf6e6",n.fillRect(0,0,1280,720);for(let b=24;b<720;b+=34)g([0,b,1280,b],1.3,"#87b5cc60");for(let b of[76,81])g([b,0,b,720],1.4,"#d7585866");for(let b=72;b<720;b+=185)y(31,b,10,10,"#d4cfbf",1,"#cfc4ae");let x=932-p*.09,w=o?96:147,A=h?109:69;if(y(x,w,A,A,jo,0),y(x-5,w-3,A+1,A-2,"",3),h){y(x,w,181,26,"",4,Xe,-.29),y(x,w,197,29,"",1.7,Xe,-.29);for(let b=0;b<47;b++)S(90+kt(b)*1180-p*.06,22+kt(b+119)*(f-32),3+9*kt(b+12)+2*Bt(r+b));y(265,153,51,51,zt,3);for(let b=0;b<6;b++)y(267+33*ji(b),152+31*Bt(b*3.4),6+b,4,"#cecac6",1)}else{for(let b=0;b<15;b++){let _=b*Ps*2/15+.08*r;g([x+ji(_)*83,w+Bt(_)*83,x+ji(_)*(95+b%3*8),w+Bt(_)*(95+b%3*8)],3)}for(let b=0;b<4;b++){let _=65+373*b-p*.15+Bt(.45*r+b)*8,R=62+kt(b)*88;n.save(),n.translate(_,R),n.scale(.68+b*.12,.68+b*.12);let U=new Path2D("M0 24 Q-7 -16 39 -6 C45 -60 112 -59 123 -8 Q169 -21 173 21 Z");n.fillStyle=zt,n.fill(U),n.strokeStyle=Xe,n.lineWidth=2.4,n.stroke(U),g([10,31,86,30],1.5),n.restore()}}if(t==="city")for(let b=0;b<2;b++){let _=b?143:71,R=(b?.76:.25)*p,U=b?Xe:"#77818e";for(let F=yc(R/_)-1;F*_-R<1300;F++){let C=F*_-R,L=f-(b?102:118)-kt(F+33*b)*(o?72:154);if(g([C,f,C+2,L,C+_-2,L-3,C+_,f+2],b?3:1.6,U,b?zt:"#e1e8e6"),F%3===0&&(g([C+22,L-2,C+20,L-45,C+22,L-11,C+46,L-12],2,U),y(C+20,L-46,4,4,Is,1)),b&&L<f-99){g([C+8,f,C+8,f-58,C+_-8,f-58,C+_-9,f],2,Xe,"#e3f2ee");for(let T=0;T<8;T++){let N=C+8+T*16;g([N,f-64,N+16,f-64,N+20,f-43,N-4,f-43],1.4,Xe,T%2?zt:F%2?Yo:Is)}g([C+64,f-43,C+64,f,C+62,f,C+62,f-41],2)}for(let T=L+15;T<(b?f-82:f-14);T+=27)for(let N=0;N<(b?4:3);N++){let P=C+11+N*(b?32:20);g([P,T,P+11,T-1,P+12,T+14,P,T+15],1.3,U,kt(F*2+N+T)>.76?jo:zt)}}}else if(d){g([0,f,1280,f+3,1280,560,0,560],2,Xe,"#c7e4e7");for(let R=0;R<95;R++){let U=kt(R)*1320-40+12*Bt(R+r)-p*.1,F=f+10+kt(R+124)*167;g([U,F,U+11,F-5,U+22,F,U+33,F-4,U+44,F],1.6,R%3?Yo:Xe)}let b=313-p*.25,_=f+37+4*Bt(r*2);g([b-88,_,b+88,_-5,b+58,_+24,b-59,_+24],3,Xe,Is),g([b,_,b,_-170,b+71,_-18,b,_-14],3,Xe,zt),g([b-8,_-145,b-76,_-19,b-9,_-18],3,Xe,jo)}else{for(let b=-2;b<7;b++){let _=b*267-p*.38,R=f-95-kt(b)*115;g([_-200,f+11,_,R,_+195,f+8],3,Xe,b%2?"#c0dde0":zt),g([_-58,R+(f+11-R)*.29,_,R,_+57,R+(f+8-R)*.292,_+27,R+34,_+17,R+51,_-16,R+29],2,Xe,zt);for(let U=0;U<8;U++)g([_-69-10*U,R+92+U*9,_-34-8*U,R+76+U*10],1.4)}if(!h)for(let b=-2;b<29;b++){let _=b*55-p*.51,R=55+85*kt(b+34);g([_,f-R,_-29,f,_+29,f],2,Xe,b%3?zt:Yo),g([_,f-R*.58,_,f+12],2)}}let v=d?Math.max(f+65,500):f+10;g([0,v,1280,v+2,1280,726,0,726],3,Xe,zt);for(let b=0;b<62;b++){let _=gc(kt(b)*1400-p,1400)-60,R=v+6+kt(b+180)*(707-v);g([_,R,_+8+17*kt(b+46),R-2],1.1,"#878791")}if(l){for(let b=0;b<9;b++){let _=b*212-gc(p,212);g([_,v,_-79,659],2)}g([0,658,1280,658],3)}else for(let b of[-1,1]){g([m+b*57,v,m+b*617,720],3);for(let _=0;_<7;_++){let R=gc(_+s*(u?1:-1)*2,7)/7;g([m+b*(63+570*R*R),v+(720-v)*R*R,m+b*(73+570*R*R),v+4+(720-v)*R*R],2)}}n.restore();let E=c?843+95*s:a?524:o?164+35*s:l?383:u?395+61*s:256+62*s;return{x:c?450+85*s:l?454+238*s:m,y:c?E+86:o?517:a?615:596,height:E,facing:l?"right":u||o?"back":"front"}}function Hd(n,e,t,i=!1){let{x:r,y:s,height:o,facing:a}=t,l=a==="right",c=a==="back",{path:u,oval:d,star:h}=zd(n),f=e.t,p=(f*.71+e.beat*.104)*2*Ps+(i?2.4:0),m=i?Yo:Is,g=e.gesture==="walk"?0:e.strength,y=l?1:1-g,S=Bt(p)*y,x=-130-7*ji(p)**2*y,w=x-97;n.save(),n.translate(r,s),n.scale(o/360,o/360),d(0,1,60,6,"#22243935",0);for(let v of[-1,1]){let E=y*Math.max(0,ji(p)*v),b=l?58*v*S:v*29+6*S,_=-12-28*E,R=l?b*.5+20+21*E:v*21+7*S;u([0,x,R,x+57,b,_],10),d(b+(l?10:9*v),_+4,19,8,Xe,2,Xe,E*.38),u([b-10,_+10,b+11,_+10],2,zt)}u([0,x,l?5:3*S,x-50,0,w],11);for(let v of[-1,1]){let E=-S*v,b=l?.77*E-.15:v*.61,_=l?.65*E+.46:v*(.22+.56*E);if(v===1&&g){let L=e.gesture==="reach"?[2.01,2.65]:e.gesture==="wave"?[1.57,2.84+.48*Bt(f*8)]:e.gesture==="heart"?[.92,-2.2]:null;L&&(b+=(L[0]-b)*g,_+=(L[1]-_)*g)}let R=52*Bt(b),U=w+17+52*ji(b),F=R+50*Bt(_),C=U+50*ji(_);u([0,w+17,R,U,F,C],9),d(F,C,8,9,Xe,1)}let A=Bt(6*f)*9;if(u([-5,w,-51,w+8,-91,w+A,-81,w+11+A,-96,w+20+A,-58,w+23,0,w+12],2,Xe,m),n.save(),n.translate(l?6:0,w-63),n.rotate(.07*S+(e.gesture==="reach"?-.17*g:0)),d(0,0,62,61,zt,6),d(-2,-1,61,59,"",1,Xe,.08),!c){let v=Bt(f*1.64+(i?2:0))>.992;for(let _ of l?[39]:[-23,23])d(_,-3,5,v?1:10,Xe,1),u([_-8,-24,_+7,-26+3*S],3),d(_+3,15,9,4,"#f49e87",0);let E=e.singing?e.mouth??Math.abs(Bt(13*f)):0,b=l?39:0;E>.09?(d(b,25,11,4+10*E,Xe,1),d(b,27+7*E,6,2,Is,0)):u([b-12,18,b-4,24,b+5,24,b+12,18],3)}n.beginPath(),n.arc(0,0,68,Ps,Ps*2),n.lineWidth=8,n.strokeStyle=Xe,n.stroke();for(let v of l?[-1]:[-1,1]){let E=v*(l?23:62);d(E,1,14,23,m,4),d(E,0,5,11,"",2,zt)}i&&h(-36,-49,15),n.restore(),d(0,w+2,25,10,m,3),n.restore()}var Bt,ji,yc,Ps,Xe,zt,Yo,Is,jo,kt,gc,Wd=xe(()=>{({sin:Bt,cos:ji,floor:yc,PI:Ps}=Math),Xe="#202338",zt="#fff9e9",Yo="#4797b6",Is="#e54a3f",jo="#ffc844",kt=n=>{let e=Bt(n*78.34+9.1)*41571;return e-yc(e)},gc=(n,e)=>n-yc(n/e)*e});function qd(n){function e(s,o,a,l,c,u=0){n.fillStyle=s,n.beginPath(),n.ellipse(o,a,l,c,u,0,Fs*2),n.fill()}function t(s,...o){n.fillStyle=s,n.beginPath(),n.moveTo(o[0],o[1]);for(let a=2;a<o.length;a+=2)n.lineTo(o[a],o[a+1]);n.closePath(),n.fill()}function i(s,o,...a){n.strokeStyle=s,n.lineWidth=o,n.beginPath(),n.moveTo(a[0],a[1]);for(let l=2;l<a.length;l+=2)n.lineTo(a[l],a[l+1]);n.stroke()}function r(s,o,a,l){t(l,s-a,o,s-a*.13,o-a*.1,s,o-1.5*a,s+a*.13,o-a*.12,s+a,o,s+a*.12,o+a*.12,s,o+a*1.5,s-a*.1,o+a*.12)}return{ellipse:e,poly:t,stroke:i,spark:r}}function Lg(n){if(!Ko){Ko=new OffscreenCanvas(240,240);let e=Ko.getContext("2d");for(let t=0;t<8900;t++)e.fillStyle=t%2?"#26122e19":"#fff8d527",e.fillRect(240*pn(t),240*pn(t+9530),1+pn(t+503)*1.6,1)}n.fillStyle=n.createPattern(Ko,"repeat"),n.fillRect(0,0,1280,720)}function Xd(n,e){let{world:t,mood:i,t:r,u:s,index:o,angle:a}=e,{ellipse:l,poly:c,stroke:u,spark:d}=qd(n),h=a==="aerial",f=a==="low",p=a==="profile",m=a==="close",g=t==="cosmos",y=t==="coast",S=t==="city",x=i==="dark"||g,w=x?"#392e58":i==="warm"?"#f89768":i==="bright"?"#ffcd59":"#72caca",A=h?284:f?516:m?475:p?462:410,v=p?s*720:(s-.5)*(o%2?-240:240);n.save(),n.fillStyle=w,n.fillRect(0,0,1280,720);let E=(o%3===2?310:923)-v*.09,b=A*(h?.39:.43);for(let F=0;F<14;F++)n.save(),n.translate(E,b),n.rotate(2*Fs*F/14+r*.012),c("#ffefb016",0,0,1600,0,1600,230),n.restore();l(g?Zi:x?Ki:Vt,E,b,h?87:129,h?87:129),g&&(n.strokeStyle=Jo,n.lineWidth=13,n.beginPath(),n.ellipse(E,b,235,35,-.33,0,Fs*2),n.stroke(),l(Ki,E+116,b-51,19,19));for(let F=0;F<32;F++){let C=pn(F)*1460-55-v*.13,L=A*pn(F+87)*.91;!g&&F%4===1?c("#fff6d55a",C-80,L,C+126,L-7,C+180,L+2):d(C,L,(5+pn(F+33)*16)*(1+.16*On(r*2+F)),F%4===0?Zi:Vt)}if(S){for(let F=0;F<2;F++){let C=F?140:81;for(let L=-4;L<17;L++){let T=L*C-v*(F?.72:.22),N=pn(L+24*F+o),P=(F?75:113)+N*A*.5,B=A-P,I=F?[Sr,bt,"#9d3946","#187a80"][Math.abs(L)%4]:"#2b526781",M=(N-.5)*39;if(c(I,T,A,T+M,B,T+C*.92+M,B-25,T+C,A),u(I,3,T+M+C*.5,B,T+M+C*.5,B-53),!!F){l(Zi,T+M+C*.5,B-53,5,5);for(let O=0;O<(P-24)/27;O++){let V=T+M*(1-(O*27+6)/P);for(let K=0;K<4;K++)n.fillStyle=pn(L*120+O*7+K)>.62?Ki:"#ffedc549",n.fillRect(V+12+27*K,B+8+O*27,17,10)}}}}for(let F=-1;F<6;F++){let C=F*406-v;u(bt,6,C,A+19,C+18,A-244,C+95,A-258),l(bt,C+90,A-257,38,9,-.08),l(Vt,C+90,A-251,27,4,-.08),c("#ffe99527",C+65,A-249,C+111,A-249,C+202,A,C-42,A)}}else if(y){c(Sr,0,A-70,1280,A-86,1280,720,0,720);for(let F=0;F<91;F++){let C=pn(F+90)*1530-v*.25,L=A-67+pn(F)*134;u(F%3?Jo:Vt,2,C,L,C+49+On(r+F)*19,L-2)}for(let F=0;F<3;F++){let C=178+393*F-v*.36+On(r*.37)*18,L=A-34+13*On(F+r);c(bt,C-48,L,C+57,L,C+32,L+12,C-31,L+12),c(Vt,C-34,L-8,C+4,L-124,C+4,L-8),c(Zi,C+11,L-8,C+11,L-96,C+51,L-8)}}else for(let F=-2;F<10;F++){let C=F*203-v*.26,L=A*(.3+pn(F)*.44);c(F%2?Sr:"#4b4164",C-200,A+40,C,L,C+240,A+39),c(bt,C,L,C+32,A+39,C+240,A+39),g||c(Vt,C-39,L+(A-L+40)*.195,C,L,C+47,L+(A-L+39)*.195,C+17,L+19,C-3,L+37,C-18,L+26)}let _=y?A+67:A;c(g?"#4e4369":S?"#4c3946":"#ae5943",0,_,1280,_,1280,720,0,720);let R=590-v*.27;for(let F=-6;F<=6;F++){let C=p?F*188+511-v%188:R+F*51;u("#f7dfab53",2,C,_,p?C-95:R+F*330,720)}for(let F=0;F<7;F++){let C=_+(720-_)*((F+s*1.7)%7/7)**2;u("#ffdb914a",2,0,C,1280,C-3)}if(!S)for(let F=-3;F<13;F++){let C=F*182-v*.87;if(C>235&&C<1045)continue;let L=_+61;u(bt,9,C,L,C+38,L-304);for(let T=0;T<5;T++){let N=C+19+T*4,P=L-160-T*36;g?d(N,P,20+T*6,T%2?Jo:Zi):l(T%2?bt:Sr,N,P,70-T*6,19,T%2?.39:-.39)}}return Lg(n),n.restore(),{wide:{x:501+100*s,y:584,height:267+52*s,facing:"front"},follow:{x:680-s*91,y:608,height:408-44*s,facing:"back"},aerial:{x:430+320*s,y:454+55*s,height:172-40*s,facing:"back"},profile:{x:493+259*s,y:609,height:390,facing:"right"},low:{x:695-95*s,y:676,height:535+70*s,facing:"front"},close:{x:o%3===2?861:444,y:1025,height:909+50*s,facing:"front"}}[a]}function $d(n,e,t,i=!1){let{poly:r,ellipse:s,stroke:o,spark:a}=qd(n),l=t.facing==="back",c=t.facing==="right"||t.facing==="left",u=Gd((e.t*.71+e.beat*.12)*12)*Fs/6+(i?Fs:0),d=e.gesture==="walk"?0:e.strength,h=On(u)*(1-d),f=Zo(u)**2*(1-d),p=i?Jo:Zi,m=i?Sr:"#9a2943",g=i?"#ca7348":Bg;n.save(),n.translate(t.x,t.y),n.scale((t.facing==="left"?-1:1)*t.height/300,t.height/300),s("#1e182ba1",0,0,62,7),n.translate(0,-300),n.lineJoin="round";for(let w of[-1,1]){let A=Math.max(0,w*Zo(u))*(1-d),v=c?w*h*55:w*(22+8*h),E=c?v*.54+19*A:w*15,b=292-A*21;o(bt,c?11:14,w*8,158,E,221,v,b-5),r(Vt,v-7,b-10,v+6,b-10,v+6,b,v-7,b);let _=c?1:w;r(bt,v-8*_,b-5,v+4*_,b-6,v+30*_,b+5,v-9*_,b+7)}n.translate(0,-5*f);function y(w){let A=w*(c?8:27),v=w*h,E=c?-.6*v:w*.36,b=c?.57-.8*v:-w*.12;if(w===1&&d){let C=e.gesture==="heart"?[-.05,-2.59]:e.gesture==="reach"?[2.28,2.98]:e.gesture==="wave"?[1.4,2.96+.41*On(u)]:null;C&&(E+=(C[0]-E)*d,b+=(C[1]-b)*d)}let _=A+41*On(E),R=97+41*Zo(E),U=_+39*On(b),F=R+39*Zo(b)-6*v;o(m,14,A,96,_,R,U,F),o(p,9,A+1,96,_+2,R,U+1,F),n.save(),n.translate(U,F),n.rotate(-b),s(g,0,9,7,11),s(g,-6,6,3,6,.5),n.fillStyle=Vt,n.fillRect(-8,-4,16,7),n.restore()}c&&y(-1);let S=c?7:h*3;n.save(),n.translate(S,0),r(g,-12,60,11,59,14,102,-11,102),r(p,-36,92,0,81,35,90,22,144,i?44:30,178,-28,184,-22,138),r(m,-36,92,-21,100,-12,155,-28,184,-22,138),l?o(Vt,2,-23,95,1,105,24,95):(r(Vt,-19,86,14,82,3,133),r(bt,-2,88,7,87,10,121,3,133,-2,123,1,97),r(Ki,-23,85,-14,83,2,133,-22,113,-14,105),o(bt,2,3,133,1,174),s(Vt,-4,143,2,2),s(Vt,-4,154,2,2),r(Vt,15,110,20,104,28,108)),n.save(),n.translate(c?10:1,44),n.rotate(-.06+.06*h-(e.gesture==="reach"?.19*d:0));let x=i?"#581e3c":bt;if(i&&(s(x,-10,-18,39,32),s(x,-28,-35,22,16)),r(x,-33,-26,18,-37,31,-16,21,15,-28,27),l)s(x,0,-4,32,28);else{r(g,-24,-19,23,-23,26,-1,c?41:29,4,25,9,28,27,3,39,-20,18),s(g,-22,5,8,9),i&&s(Ki,-24,13,4,5),r(x,-24,2,-35,-32,0,-37,38,-45,25,-21,-9,-10,-17,9);let w=c?[17]:[-8,15];for(let E of w)s(Vt,E,-2,9,10),On(e.t*2.22)>.991?o(bt,2,E-7,-1,E+7,-2):s(bt,E+(c?4:2),-1,3,7),o(bt,3,E-9,-12,E+8,-15);c||r("#a83a35",6,-3,13,8,4,8);let A=e.singing?Math.round((e.mouth??.5)*4):0,v=c?19:9;A?(s(bt,v,18,10,3+A*1.6,-.1),s(Zi,v,19+A,6,A)):o(bt,2,v-10,18,v+4,19,v+9,16)}i?a(-26,-26,9,Ki):(r(Sr,-30,-28,-26,-48,12,-52,22,-23),r(Ki,-29,-34,18,-39,21,-30,-29,-24),s(bt,-2,-27,43,5,-.13)),n.restore(),n.restore(),c||y(-1),y(1),n.restore()}var bt,Vt,Bg,Zi,Ki,Jo,Sr,Zo,On,Fs,Gd,pn,Ko,Yd=xe(()=>{bt="#211c32",Vt="#fff1c7",Bg="#f6a779",Zi="#e55040",Ki="#ffbd43",Jo="#63cfc0",Sr="#125665",{cos:Zo,sin:On,PI:Fs,floor:Gd}=Math,pn=n=>{let e=On(n*42.74)*1871;return e-Gd(e)}});function Kd(n){return Object.hasOwn(jd,n)?jd[n]:Zd}var Zd,jd,Jd=xe(()=>{Td();Fd();Ld();kd();Wd();Yd();Zd={scene:(n,e)=>e.world==="city"?Md(n,e):Id(n,e),actor:Bd},jd={anime:Zd,cartoon:{scene:Nd,actor:Ud},stick:{scene:Vd,actor:Hd},retro:{scene:Xd,actor:$d}}});function Dg(n,e,t,i,r){n.save(),n.translate(e,t),n.scale(i/100,i/100),n.strokeStyle="#ffe8b2",n.fillStyle="#100f24bd",n.beginPath(),n.arc(0,0,100,0,Si),n.fill(),n.stroke(),n.lineWidth=2,n.beginPath(),n.arc(0,0,94,0,Si),n.stroke();for(let s=0;s<60;s++)n.rotate(Si/60),n.lineWidth=s%5===0?3:1,n.beginPath(),n.moveTo(0,89),n.lineTo(0,s%5===0?75:85),n.stroke();for(let[s,o,a]of[[.16*r-1,48,6],[1.92*r,71,3],[Math.floor(r*12)*Si/60,85,1]])n.lineWidth=a,n.beginPath(),n.moveTo(-8*mn(s),8*Qd(s)),n.lineTo(o*mn(s),-o*Qd(s)),n.stroke();n.restore()}function tf(n,e,t){let{motif:i,t:r,u:s,index:o}=e,a=t>640?273:1007;if(n.save(),i==="rockfall"){let l=e.angle==="aerial"?383:494;t<640&&(n.translate(1280,0),n.scale(-1,1)),n.fillStyle="#252743",n.beginPath(),n.moveTo(0,l-328),n.lineTo(214,l-155),n.lineTo(241,l-112),n.lineTo(463,l),n.lineTo(0,l),n.fill();for(let c of Ji.slice(0,92)){let u=ef((s-.45*c.y)*1.9),d=u*u,h=18+c.x*147+d*(182+c.z*117),f=l-(1-d)*(296-c.x*84)+c.y*37-46*Math.abs(mn(u*8))*(1-u);n.save(),n.translate(h,f),n.rotate(c.phase+u*5);let p=5+22*c.z;n.scale(p,p),n.fillStyle=c.x>.54?"#171a35":"#363657",n.beginPath(),n.moveTo(-1,0),n.lineTo(-.3,-1),n.lineTo(.7,-.65),n.lineTo(1,.5),n.lineTo(.1,1),n.lineTo(-.85,.6),n.fill(),n.fillStyle="#ac8795",n.beginPath(),n.moveTo(-1,0),n.lineTo(-.3,-1),n.lineTo(.7,-.65),n.lineTo(-.24,-.54),n.fill(),n.restore()}for(let c of Ji.slice(0,36)){let u=ef(2.2*s-.7-c.x);n.fillStyle="#dcad9955",n.globalAlpha=mn(u*xc),n.beginPath(),n.arc(210+220*c.z+100*u,l+23*c.x-91*u*c.y,45*u+22,0,Si),n.fill()}}if(i==="clock"&&(n.globalAlpha=.52,Dg(n,a,195,115+26*s,r)),i==="birds"){n.fillStyle=e.mood==="dark"?"#ffdda9":"#161a32";for(let l=0;l<14;l++){let c=Ji[l],u=10+24*c.z,d=mn(r*(4+c.z*2)+c.phase),h=vi(1500*c.x+r*(60+44*c.z),1500)-110,f=40+180*c.y+19*mn(r*1.33+c.phase);n.save(),n.translate(h,f),n.scale(u,u),n.beginPath(),n.moveTo(-1,-.5*d),n.quadraticCurveTo(-.48,-.45,0,0),n.quadraticCurveTo(.46,-.45,1,-.5*d),n.quadraticCurveTo(.4,-.27,0,.16),n.quadraticCurveTo(-.45,-.25,-1,-.5*d),n.fill(),n.restore()}}if(i==="stars"){for(let h of Ji)n.globalAlpha=(.6+.4*mn(h.phase+r*2))*(.2+h.z*.8),n.fillStyle="#fff2d2",n.fillRect(h.x*1280,h.y*340,1+2*h.z,1+2*h.z);let l=vi(r*.53,1),c=1280-l*1340,u=10+300*l;n.globalAlpha=mn(xc*l);let d=n.createLinearGradient(c,u,c+242,u-55);d.addColorStop(0,"#ffffff"),d.addColorStop(1,"#baffff00"),n.strokeStyle=d,n.lineWidth=2.5,n.beginPath(),n.moveTo(c,u),n.lineTo(c+242,u-55),n.stroke()}if(i==="lightning"){n.globalAlpha=.94*Math.exp(-Math.abs(s-.32)*23),n.strokeStyle="#e6faff",n.lineWidth=3,n.beginPath(),n.moveTo(a,0);for(let l=1;l<17;l++)n.lineTo(a+75*(Bs(o+l)-.5)+l*3,l*17);n.stroke()}n.restore()}function nf(n,e){let{motif:t,t:i,world:r,mood:s}=e;if(n.save(),t==="rain"||t==="lightning"||t==="none"&&s==="dark"&&r==="city"){n.lineWidth=1.2,n.strokeStyle="#c6eeff65",n.beginPath();for(let o of Ji){let a=.35+o.z,l=vi(o.x*1360-i*144*a,1360)-40,c=vi(o.y*800+i*945*a,800)-40;n.moveTo(l,c),n.lineTo(l-4*a,c+26*a)}n.stroke(),n.lineWidth=1,n.strokeStyle="#a4e6ff66";for(let o of Ji.slice(0,32)){let a=vi(i*1.7+o.phase,1);n.globalAlpha=1-a,n.beginPath(),n.ellipse(o.x*1280,530+o.y*190,a*26,a*3,0,0,Si),n.stroke()}}else if(["flowers","wind","snow","fire","hearts"].includes(t)){let o=t==="fire",a=t==="hearts",l=t==="snow";if(n.fillStyle=o?"#ffb052":a?"#ff94ab":l?"#fff9ed":t==="flowers"?"#ffbdc7":"#f6af65",o){let c=n.createLinearGradient(0,350,0,710);c.addColorStop(0,"#ff540000"),c.addColorStop(1,"#ff540083"),n.save(),n.fillStyle=c,n.fillRect(0,350,1280,370),n.restore()}for(let c=0;c<(a?16:o||l?158:49);c++){let u=Ji[c],d=.3+u.z,h=vi(u.x*1400+i*d*(t==="wind"?240:34)+45*mn(u.phase+i),1400)-60,f=vi(u.y*800+i*d*(o?-155:a?-45:62),800)-40;n.globalAlpha=(.28+u.z*.58)*(o?.74+.24*mn(6*i+u.phase):1),n.beginPath(),a?(n.moveTo(h,f),n.bezierCurveTo(h-18*d,f-11*d,h-5*d,f-18*d,h,f-10*d),n.bezierCurveTo(h+5*d,f-18*d,h+18*d,f-11*d,h,f)):n.ellipse(h,f,d*(l?2:o?1.6:7),d*(o?4:2),l?0:o?.2:i+u.phase,0,Si),n.fill()}}n.restore()}var xc,mn,Qd,Si,ef,vi,Bs,Ji,rf=xe(()=>{({PI:xc,sin:mn,cos:Qd}=Math),Si=2*xc,ef=n=>Math.max(0,Math.min(1,n)),vi=(n,e)=>n-e*Math.floor(n/e),Bs=n=>vi(mn(37.41*n+11.7)*42132.774,1),Ji=Array.from({length:225},(n,e)=>({x:Bs(e),y:Bs(e+311),z:Bs(e+696),phase:Si*Bs(e+92)}))});async function sf(n,e,t,i,r,s){let o=Kd(s.artStyle),a=s.artStyle==="stick",l=s.artStyle==="retro",c=s.artStyle==="cartoon",u=l?"Georgia, serif":c?"Trebuchet MS, sans-serif":"Studio, sans-serif",d=s.frames/s.hz,h=_d(e,t,r,d),f=s.ensemble,p=s.scene?.mouth,m=n.getContext("2d",{alpha:!1}),g=new FontFace("Studio",'url("./dm.woff2")');try{await g.load(),self.fonts.add(g)}catch{}let y=m.createRadialGradient(640,328,220,640,328,760);y.addColorStop(0,"#07081500"),y.addColorStop(1,"#06051b73");let S=m.createLinearGradient(0,503,0,720);S.addColorStop(0,"#08081800"),S.addColorStop(1,"#030316e8");let x=0;function w(b,_,R,U,F=1130){m.font="bold "+R+"px "+u,(c||a)&&(m.strokeStyle=a?"#fffef6":"#241233",m.lineWidth=a?6:8,m.lineJoin="round",m.strokeText(b,640,_,F)),m.fillStyle=a?U==="#ffab90"?"#a62e2a":U==="#9dfff0"?"#13516f":"#161b28":U,m.fillText(b,640,_,F)}function A(b){if(m.font="bold 37px "+u,m.measureText(b).width<1120)return[b];let _=-1;for(let R=0;R<b.length;R++)b[R]===" "&&Math.abs(R-b.length/2)<Math.abs(_-b.length/2)&&(_=R);return _<0?[b]:[b.slice(0,_),b.slice(_+1)]}let v=e.map(([,,b])=>{let _=String(b).toLowerCase();return/\b(sky|skies|stars?|reach|heaven|hands up|high|rise|fly|wings?)\b/.test(_)?"reach":/\b(heart|love|hold|feel|alone|mama|sorry|pain|cry|poor)\b/.test(_)?"heart":/\b(bye|goodbye|hello|farewell|wave)\b/.test(_)?"wave":/\b(sleep|dream|eyes|stay|still|wait|stop|listen)\b/.test(_)?"still":"walk"}),E=e.map(b=>A(String(b[2]||"")));return(b,_)=>{for(;h[x+1]?.start<=b;)x++;let R=h[x],U=b-R.start,F=U/(R.end-R.start),C=e.findLastIndex(([se,z])=>b>=se&&b<z),L=f?.parts[C],T=v[C]||"walk",N=C<0?0:Qo(Math.min(b-e[C][0],e[C][1]-b)*2.6),P={...R,gesture:T,strength:N,t:b,energy:_,u:F,beat:b*(r||110)/60,singing:C>=0,mouth:p?Qo(p[2*Math.floor(b*24)]/175):void 0};m.save(),m.save();let B=o.scene(m,P);m.restore(),tf(m,P,B.x);let I=f&&R.angle!=="close",M=Math.min(192,B.height*.41),O=Math.min(1240-M*2,Math.max(40+M*2,B.x));for(let se of I?[!1,!0]:[L==="b"]){let z=C>=0&&(se?L!=="a":L!=="b"),q=I?{...B,x:O+(se?M:-M)}:B;m.save(),o.actor(m,{...P,singing:z},q,se),m.restore()}if(nf(m,P),!a&&!c&&(m.fillStyle=y,m.fillRect(0,0,1280,720)),C>=0||b<3.4)if(a||(m.fillStyle=S,m.fillRect(0,503,1280,217)),m.textAlign="center",m.textBaseline="middle",m.shadowColor="#040412",m.shadowBlur=a||c?0:8,C>=0){let se=E[C];if(f){let z=L==="a"?f.singers[0]:L==="b"?f.singers[1]:f.singers.join("  +  ");w(z.toUpperCase(),se.length>1?561:598,18,L==="a"?"#ffab90":L==="b"?"#9dfff0":"#ffda9f")}se.forEach((z,q)=>w(z,648-(se.length-1-q)*43,37,"#fff8ed"))}else m.globalAlpha=Qo((3.4-b)*2),w(t,595,49,"#fff9ec"),w(i,650,24,"#ffdec1");m.restore();let V=x&&R.world!==h[x-1].world?1-U/.22:0,K=h[x+1]&&h[x+1].world!==R.world?1-(R.end-b)/.16:0,ee=Qo(Math.max(V*.72,K*.72,1-(d-b)/.52));ee>0&&(m.fillStyle="rgba(6,6,23,"+ee+")",m.fillRect(0,0,1280,720))}}var Qo,of=xe(()=>{wd();Jd();rf();Qo=n=>Math.max(0,Math.min(1,n))});function Og(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ru(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function su(...n){let e="THREE."+n.shift();kr?kr("log",e,...n):console.log(e,...n)}function jf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=jf(n);let e="THREE."+n.shift();if(kr)kr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=jf(n);let e="THREE."+n.shift();if(kr)kr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sa(...n){let e=n.join(" ");e in af||(af[e]=!0,tt(...n))}function Oi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Te(n,e,t){return Math.max(e,Math.min(t,n))}function vu(n,e){return(n%e+e)%e}function kg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function zg(n,e,t){return n!==e?(t-n)/(e-n):0}function zs(n,e,t){return(1-t)*n+t*e}function Vg(n,e,t,i){return zs(n,e,1-Math.exp(-t*i))}function Hg(n,e=1){return e-Math.abs(vu(n,e*2)-e)}function Wg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xg(n,e){return n+Math.random()*(e-n)}function $g(n){return n*(.5-Math.random())}function Yg(n){n!==void 0&&(lf=n);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jg(n){return n*ks}function Zg(n){return n*Hs}function Kg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $a(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(n,e){if(e.constructor===Float32Array)return n;let t=$a(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Au(n,e){if(e.constructor===Float32Array)return n;let t=$a(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function e1(){let n={enabled:!0,workingColorSpace:tu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wa&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wa&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_u?nu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tu]:{primaries:e,whitePoint:i,transfer:nu,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}function Ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Fc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){er.fromArray(n,s);let a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function _f(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function m1(n,e,t,i,r,s,o,a){let l;if(e.side===Df?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===lu,a),l===null)return null;pa.copy(a),pa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:n}}function ma(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ua),n.getVertexPosition(l,ha),n.getVertexPosition(c,da);let u=m1(n,e,t,i,ua,ha,da,Sf);if(u){let d=new H;Ri.getBarycoord(Sf,ua,ha,da,d),r&&(u.uv=Ri.getInterpolatedAttribute(r,a,l,c,d,new Ye)),s&&(u.uv1=Ri.getInterpolatedAttribute(s,a,l,c,d,new Ye)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,l,c,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};Ri.getNormal(ua,ha,da,h.normal),u.face=h,u.barycoord=d}return u}function Tu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Tf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(r)===!0?!1:(t.add(i),t.add(r),!0)}function Ya(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ef(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ef(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ft(n){let e={};for(let t=0;t<n.length;t++){let i=Ya(n[t]);for(let r in i)e[r]=i[r]}return e}function Ef(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ga(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Jf(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function b1(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function _1(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Jf(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=b1(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Cf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Rf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}var Bf,Lf,lu,Df,Of,cu,Nf,uu,Uf,kf,Hc,Wc,Gc,Aa,qc,Xc,$c,Yc,hu,zf,Vf,du,fu,pu,mu,gu,yu,xu,bu,Hf,jc,Us,Zc,Wf,Gf,qf,Xf,$f,Vs,Ma,_a,Kc,Jc,Qc,eu,_u,on,tu,nu,wa,va,Yf,wu,Xa,Nr,iu,af,kr,Ug,Pi,Rt,lf,ks,Hs,Mu,Ye,an,H,bc,cf,Ee,_c,uf,hf,sn,Ar,Ta,t1,Ea,n1,vc,zr,Zt,Je,Mr,gn,i1,r1,Ai,ea,Yt,df,ff,kn,Ca,s1,pf,Tr,ni,ta,Ls,o1,a1,mf,gf,yf,xf,l1,Er,Sc,bn,nr,Kf,Mi,na,Qe,Pt,Ws,Gs,yn,ii,Mc,ri,Cr,Rr,bf,Tc,Ec,Cc,Rc,Pc,Ic,Ri,Kt,si,xn,ia,Pr,Ir,Fr,Ti,Ei,Qi,Ds,ra,sa,er,at,oa,c1,Un,Ra,Pa,Ii,u1,Os,Bc,li,h1,rn,Lc,Br,jt,Ns,_t,Vr,Ia,Lt,It,Dc,d1,f1,Fa,p1,qs,oi,Oc,aa,la,Ba,La,wf,tr,ca,vf,ua,ha,da,Nc,fa,Sf,pa,Xs,Da,Af,Mf,Uc,kc,zc,$s,Ys,ja,y1,x1,js,Fi,Oa,Na,Ua,ka,Jt,Bi,za,Va,Ha,Zs,Li,Wa,Ga,Qf,qa,ya,xa,Nn,Ks,Ci,Pf,If,Di,Js,Qs,Eu,w1,Cu,v1,S1,A1,M1,T1,E1,C1,ou,$e,Xv,_n,au,Ff,ba,Dr,Or,Vc,R1,P1,eo,Ru=xe(()=>{Bf=1,Lf=3,lu=0,Df=1,Of=1,cu=5,Nf=100,uu=104,Uf=204,kf=205,Hc=0,Wc=1,Gc=2,Aa=3,qc=4,Xc=5,$c=6,Yc=7,hu=0,zf=1,Vf=2,du=1,fu=2,pu=3,mu=4,gu=5,yu=6,xu=7,bu=300,Hf=302,jc=1e3,Us=1001,Zc=1002,Wf=1006,Gf=1008,qf=1009,Xf=1015,$f=1023,Vs=2300,Ma=2301,_a=2302,Kc=2303,Jc=2400,Qc=2401,eu=2402,_u="",on="srgb",tu="srgb-linear",nu="linear",wa="srgb",va=7680,Yf=519,wu=35044,Xa=35048,Nr=2e3,iu=2001;af={},kr=null;Ug={[Hc]:Hc,[Gc]:$c,[qc]:qc,[Aa]:Xc,[Wc]:Wc,[$c]:Gc,[Yc]:Yc,[Xc]:Aa},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,ks=Math.PI/180,Hs=180/Math.PI;Mu={DEG2RAD:ks,RAD2DEG:Hs,generateUUID:Oi,clamp:Te,euclideanModulo:vu,mapLinear:kg,inverseLerp:zg,lerp:zs,damp:Vg,pingpong:Hg,smoothstep:Wg,smootherstep:Gg,randInt:qg,randFloat:Xg,randFloatSpread:$g,seededRandom:Yg,degToRad:jg,radToDeg:Zg,isPowerOfTwo:Kg,ceilPowerOfTwo:Jg,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Qg,normalize:Au,denormalize:Su},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Te(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(d!==m||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*m;g<0&&(h=-h,f=-f,p=-p,m=-m,g=-g);let y=1-a;if(g<.9995){let S=Math.acos(g),x=Math.sin(S);y=Math.sin(y*S)/x,a=Math.sin(a*S)/x,l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+m*a}else{l=l*y+h*a,c=c*y+f*a,u=u*y+p*a,d=d*y+m*a;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this.z=Te(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this.z=Te(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Te(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new H,cf=new an,Ee=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],m=r[0],g=r[3],y=r[6],S=r[1],x=r[4],w=r[7],A=r[2],v=r[5],E=r[8];return s[0]=o*m+a*S+l*A,s[3]=o*g+a*x+l*v,s[6]=o*y+a*w+l*E,s[1]=c*m+u*S+d*A,s[4]=c*g+u*x+d*v,s[7]=c*y+u*w+d*E,s[2]=h*m+f*S+p*A,s[5]=h*g+f*x+p*v,s[8]=h*y+f*w+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*c-u*i)*m,e[2]=(a*i-r*o)*m,e[3]=h*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(i*l-c*t)*m,e[8]=(o*t-i*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return Sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return Sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new Ee,uf=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);sn=e1();Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=ru("canvas")),Ar.width=e.width,Ar.height=e.height;let r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ru("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t1=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wc(r[o].image)):s.push(wc(r[o]))}else s=wc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};n1=0,vc=new H,zr=class n extends Pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Us,r=Us,s=Wf,o=Gf,a=$f,l=qf,c=n.DEFAULT_ANISOTROPY,u=_u){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Oi(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zr.DEFAULT_IMAGE=null;zr.DEFAULT_MAPPING=bu;zr.DEFAULT_ANISOTROPY=1;Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],m=l[2],g=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,w=(f+1)/2,A=(y+1)/2,v=(u+h)/4,E=(d+m)/4,b=(p+g)/4;return x>w&&x>A?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=v/i,s=E/i):w>A?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=v/r,s=b/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=E/s,r=b/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-m)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this.z=Te(this.z,e.z,t.z),this.w=Te(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this.z=Te(this.z,e,t),this.w=Te(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,m,g)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,m,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=d,y[14]=h,y[3]=f,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-m*c,t[9]=-a*l,t[2]=m-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,m=c*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,r1)}lookAt(e,t,i){let r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Ai.crossVectors(i,Yt),Ai.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Ai.crossVectors(i,Yt)),Ai.normalize(),ea.crossVectors(Yt,Ai),r[0]=Ai.x,r[4]=ea.x,r[8]=Yt.x,r[1]=Ai.y,r[5]=ea.y,r[9]=Yt.y,r[2]=Ai.z,r[6]=ea.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],m=i[6],g=i[10],y=i[14],S=i[3],x=i[7],w=i[11],A=i[15],v=r[0],E=r[4],b=r[8],_=r[12],R=r[1],U=r[5],F=r[9],C=r[13],L=r[2],T=r[6],N=r[10],P=r[14],B=r[3],I=r[7],M=r[11],O=r[15];return s[0]=o*v+a*R+l*L+c*B,s[4]=o*E+a*U+l*T+c*I,s[8]=o*b+a*F+l*N+c*M,s[12]=o*_+a*C+l*P+c*O,s[1]=u*v+d*R+h*L+f*B,s[5]=u*E+d*U+h*T+f*I,s[9]=u*b+d*F+h*N+f*M,s[13]=u*_+d*C+h*P+f*O,s[2]=p*v+m*R+g*L+y*B,s[6]=p*E+m*U+g*T+y*I,s[10]=p*b+m*F+g*N+y*M,s[14]=p*_+m*C+g*P+y*O,s[3]=S*v+x*R+w*L+A*B,s[7]=S*E+x*U+w*T+A*I,s[11]=S*b+x*F+w*N+A*M,s[15]=S*_+x*C+w*P+A*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],y=e[15],S=l*f-c*h,x=a*f-c*d,w=a*h-l*d,A=o*f-c*u,v=o*h-l*u,E=o*d-a*u;return t*(m*S-g*x+y*w)-i*(p*S-g*A+y*v)+r*(p*x-m*A+y*E)-s*(p*w-m*v+g*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],y=e[15],S=t*a-i*o,x=t*l-r*o,w=t*c-s*o,A=i*l-r*a,v=i*c-s*a,E=r*c-s*l,b=u*m-d*p,_=u*g-h*p,R=u*y-f*p,U=d*g-h*m,F=d*y-f*m,C=h*y-f*g,L=S*C-x*F+w*U+A*R-v*_+E*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/L;return e[0]=(a*C-l*F+c*U)*T,e[1]=(r*F-i*C-s*U)*T,e[2]=(m*E-g*v+y*A)*T,e[3]=(h*v-d*E-f*A)*T,e[4]=(l*R-o*C-c*_)*T,e[5]=(t*C-r*R+s*_)*T,e[6]=(g*w-p*E-y*x)*T,e[7]=(u*E-h*w+f*x)*T,e[8]=(o*F-a*R+c*b)*T,e[9]=(i*R-t*F-s*b)*T,e[10]=(p*v-m*w+y*S)*T,e[11]=(d*w-u*v-f*S)*T,e[12]=(a*_-o*U-l*b)*T,e[13]=(t*U-i*_+r*b)*T,e[14]=(m*x-p*A-g*S)*T,e[15]=(u*A-d*x+h*S)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,m=o*u,g=o*d,y=a*d,S=l*c,x=l*u,w=l*d,A=i.x,v=i.y,E=i.z;return r[0]=(1-(m+y))*A,r[1]=(f+w)*A,r[2]=(p-x)*A,r[3]=0,r[4]=(f-w)*v,r[5]=(1-(h+y))*v,r[6]=(g+S)*v,r[7]=0,r[8]=(p+x)*E,r[9]=(g-S)*E,r[10]=(1-(h+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Mr.set(r[0],r[1],r[2]).length(),a=Mr.set(r[4],r[5],r[6]).length(),l=Mr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),gn.copy(this);let c=1/o,u=1/a,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Nr,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===Nr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===iu)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Nr,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===Nr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===iu)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Mr=new H,gn=new Je,i1=new H(0,0,0),r1=new H(1,1,1),Ai=new H,ea=new H,Yt=new H,df=new Je,ff=new an,kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s1=0,pf=new H,Tr=new an,ni=new Je,ta=new H,Ls=new H,o1=new H,a1=new an,mf=new H(1,0,0),gf=new H(0,1,0),yf=new H(0,0,1),xf={type:"added"},l1={type:"removed"},Er={type:"childadded",child:null},Sc={type:"childremoved",child:null},bn=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new kn,i=new an,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ee}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ta.copy(e):ta.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ls,ta,this.up):ni.lookAt(ta,Ls,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ni),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Er.child=e,this.dispatchEvent(Er),Er.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new H(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;nr=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},na={h:0,s:0,l:0};Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=sn.workingColorSpace){return this.r=e,this.g=t,this.b=i,sn.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=sn.workingColorSpace){if(e=vu(e,1),t=Te(t,0,1),i=Te(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ac(o,s,e+1/3),this.g=Ac(o,s,e),this.b=Ac(o,s,e-1/3)}return sn.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return sn.workingToColorSpace(Pt.copy(this),e),Math.round(Te(Pt.r*255,0,255))*65536+Math.round(Te(Pt.g*255,0,255))*256+Math.round(Te(Pt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(Pt.copy(this),t);let i=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=on){sn.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,i=Pt.g,r=Pt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(na);let i=zs(Mi.h,na.h,t),r=zs(Mi.s,na.s,t),s=zs(Mi.l,na.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Qe;Qe.NAMES=Kf;Ws=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new H,ii=new H,Mc=new H,ri=new H,Cr=new H,Rr=new H,bf=new H,Tc=new H,Ec=new H,Cc=new H,Rc=new Zt,Pc=new Zt,Ic=new Zt,Ri=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yn.subVectors(e,t),r.cross(yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yn.subVectors(r,t),ii.subVectors(i,t),Mc.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(ii),l=yn.dot(Mc),c=ii.dot(ii),u=ii.dot(Mc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Rc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Rc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,i),Ic.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rc,s.x),o.addScaledVector(Pc,s.y),o.addScaledVector(Ic,s.z),o}static isFrontFacing(e,t,i,r){return yn.subVectors(i,t),ii.subVectors(e,t),yn.cross(ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),yn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Cr.subVectors(r,i),Rr.subVectors(s,i),Tc.subVectors(e,i);let l=Cr.dot(Tc),c=Rr.dot(Tc);if(l<=0&&c<=0)return t.copy(i);Ec.subVectors(e,r);let u=Cr.dot(Ec),d=Rr.dot(Ec);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Cr,o);Cc.subVectors(e,s);let f=Cr.dot(Cc),p=Rr.dot(Cc);if(p>=0&&f<=p)return t.copy(s);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Rr,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return bf.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(bf,a);let y=1/(g+m+h);return o=m*y,a=h*y,t.copy(i).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(s,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),ra.subVectors(this.max,Ds),Pr.subVectors(e.a,Ds),Ir.subVectors(e.b,Ds),Fr.subVectors(e.c,Ds),Ti.subVectors(Ir,Pr),Ei.subVectors(Fr,Ir),Qi.subVectors(Pr,Fr);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Qi.y,Qi.x,0];return!Fc(t,Pr,Ir,Fr,ra)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Pr,Ir,Fr,ra))?!1:(sa.crossVectors(Ti,Ei),t=[sa.x,sa.y,sa.z],Fc(t,Pr,Ir,Fr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new H,new H,new H,new H,new H,new H,new H,new H],xn=new H,ia=new Kt,Pr=new H,Ir=new H,Fr=new H,Ti=new H,Ei=new H,Qi=new H,Ds=new H,ra=new H,sa=new H,er=new H;at=new H,oa=new Ye,c1=0,Un=class extends Pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wu,this.updateRanges=[],this.gpuType=Xf,this.version=0,this._normalizationScale=e!==void 0?$a(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}},Ra=class extends Un{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Pa=class extends Un{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ii=class extends Un{constructor(e,t,i){super(new Float32Array(e),t,i)}},u1=new Kt,Os=new H,Bc=new H,li=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):u1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Os,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Bc)),this.expandByPoint(Os.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h1=0,rn=new Je,Lc=new bn,Br=new H,jt=new Kt,Ns=new Kt,_t=new H,Vr=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Og(e)?Pa:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ee().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ii(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(jt.min,Ns.min),jt.expandByPoint(_t),_t.addVectors(jt.max,Ns.max),jt.expandByPoint(_t)):(jt.expandByPoint(Ns.min),jt.expandByPoint(Ns.max))}jt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_t.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_t.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(e,c),_t.add(Br)),r=Math.max(r,i.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let _=0;_<i.count;_++)a[_]=new H,l[_]=new H;let u=new H,d=new H,h=new H,f=new Ye,p=new Ye,m=new Ye,g=new H,y=new H;function S(_,R,U){c[_]=c[R]=c[U]=1,u.fromBufferAttribute(i,_),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),f.fromBufferAttribute(s,_),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,U),d.sub(u),h.sub(u),p.sub(f),m.sub(f);let F=1/(p.x*m.y-m.x*p.y);isFinite(F)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(F),y.copy(h).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(F),a[_].add(g),a[R].add(g),a[U].add(g),l[_].add(y),l[R].add(y),l[U].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,R=x.length;_<R;++_){let U=x[_],F=U.start,C=U.count;for(let L=F,T=F+C;L<T;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new H,A=new H,v=new H,E=new H;function b(_){v.fromBufferAttribute(r,_),E.copy(v);let R=a[_];w.copy(R),w.sub(v.multiplyScalar(v.dot(R))).normalize(),A.crossVectors(E,R);let F=A.dot(l[_])<0?-1:1;o.setXYZW(_,w.x,w.y,w.z,F)}for(let _=0,R=i.count;_<R;++_)c[_]&&b(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let y=0;y<u;y++)h[p++]=c[f++]}return new Un(h,u,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Lt=new H,It=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?$a(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){su("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){su("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.data.array)}},Dc=new H,d1=new H,f1=new Ee,Fa=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Dc.subVectors(i,t).cross(d1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Dc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||f1.getNormalMatrix(e),r=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p1=0,qs=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Of,this.side=lu,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=kf,this.blendEquation=Nf,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fa().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=new H,Oc=new H,aa=new H,la=new H,Ba=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Oc.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(Oc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Oc).addScaledVector(aa,h),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let i=oi.dot(this.direction),r=oi.dot(oi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,m=t.y-o.y,g=t.z-o.z,y=i.x-o.x,S=i.y-o.y,x=i.z-o.z,w=Math.abs(l),A=Math.abs(c),v=Math.abs(u),E,b,_,R,U,F,C,L,T,N,P,B;if(w>=A&&w>=v?(_=l,F=d,T=p,B=y,l>=0?(E=c,b=u,R=h,U=f,C=m,L=g,N=S,P=x):(E=u,b=c,R=f,U=h,C=g,L=m,N=x,P=S)):A>=v?(_=c,F=h,T=m,B=S,c>=0?(E=u,b=l,R=f,U=d,C=g,L=p,N=x,P=y):(E=l,b=u,R=d,U=f,C=p,L=g,N=y,P=x)):(_=u,F=f,T=g,B=x,u>=0?(E=l,b=c,R=d,U=h,C=p,L=m,N=y,P=S):(E=c,b=l,R=h,U=d,C=m,L=p,N=S,P=y)),_===0)return null;let I=E/_,M=b/_,O=1/_,V=R-I*F,K=U-M*F,ee=C-I*T,se=L-M*T,z=N-I*B,q=P-M*B,J=z*se-q*ee,j=V*q-K*z,Z=ee*K-se*V;if(r){if(J<0||j<0||Z<0)return null}else if((J<0||j<0||Z<0)&&(J>0||j>0||Z>0))return null;let Q=J+j+Z;if(Q===0)return null;let de=O*(J*F+j*T+Z*B);return(Q>0?de<0:de>0)?null:this.at(de/Q,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new Je,tr=new Ba,ca=new li,vf=new H,ua=new H,ha=new H,da=new H,Nc=new H,fa=new H,Sf=new H,pa=new H,Xs=class extends bn{constructor(e=new Vr,t=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){fa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Nc.fromBufferAttribute(d,e),o?fa.addScaledVector(Nc,u):fa.addScaledVector(Nc.sub(t),u))}t.add(fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(ca.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ca,vf)===null||tr.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(wf.copy(s).invert(),tr.copy(e.ray).applyMatrix4(wf),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],y=o[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=S,A=x;w<A;w+=3){let v=a.getX(w),E=a.getX(w+1),b=a.getX(w+2);r=ma(this,y,e,i,c,u,d,v,E,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let S=a.getX(g),x=a.getX(g+1),w=a.getX(g+2);r=ma(this,o,e,i,c,u,d,S,x,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],y=o[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=S,A=x;w<A;w+=3){let v=w,E=w+1,b=w+2;r=ma(this,y,e,i,c,u,d,v,E,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let S=g,x=g+1,w=g+2;r=ma(this,o,e,i,c,u,d,S,x,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Da=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ye:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,l=new Je;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Te(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Te(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};Af=new H,Mf=new H,Uc=new Tu,kc=new Tu,zc=new Tu,$s=class extends Da{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Mf.subVectors(r[0],r[1]).add(r[0]),c=Mf);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Af.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Uc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,m,g),kc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,m,g),zc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),kc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),zc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Uc.calc(l),kc.calc(l),zc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Ys=class extends Vr{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new H,s=new H;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,f=d.count;for(let p=h,m=h+f;p<m;p+=3)for(let g=0;g<3;g++){let y=a.getX(p+g),S=a.getX(p+(g+1)%3);r.fromBufferAttribute(o,y),s.fromBufferAttribute(o,S),Tf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,d=3*a+(c+1)%3;r.fromBufferAttribute(o,u),s.fromBufferAttribute(o,d),Tf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ii(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};ja={clone:Ya,merge:Ft},y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,js=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};Fi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Fi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:s=e,a=2*t-i;break;case eu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=e,l=2*i-t;break;case eu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),m=p*p,g=m*p,y=-h*g+2*h*m-h*p,S=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,x=(-1-f)*g+(1.5+f)*m+.5*p,w=f*g-f*m;for(let A=0;A!==a;++A)s[A]=y*o[u+A]+S*o[c+A]+x*o[l+A]+w*o[d+A];return s}},Na=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Ua=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends Fi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),m=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*m+o[l+g]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],y=f*h+p*2,S=d[y],x=d[y+1],w=e*h+p*2,A=u[w],v=u[w+1],E=_1(i,t,S,A,r);s[p]=Jf(E,m,x,v,g)}return s}};Jt=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ga(e.settings)&&(i.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ga(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ga(this.settings)&&(Rf(this.settings.inTangents,e),Rf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ng(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_a,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ga(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Ma;Bi=class extends Jt{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Vs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;za=class extends Jt{constructor(e,t,i,r){super(e,t,i,r)}};za.prototype.ValueTypeName="color";Va=class extends Jt{constructor(e,t,i,r){super(e,t,i,r)}};Va.prototype.ValueTypeName="number";Ha=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zs=class extends Jt{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;Li=class extends Jt{constructor(e,t,i){super(e,t,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Vs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;Wa=class extends Jt{constructor(e,t,i,r){super(e,t,i,r)}};Wa.prototype.ValueTypeName="vector";Ga=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Ga,qa=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";ya=new H,xa=new an,Nn=new H,Ks=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Nr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,xa,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,xa,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ya,xa,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,xa,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new H,Pf=new Ye,If=new Ye,Di=class extends Ks{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,If),t.subVectors(If,Pf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=class extends Ks{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qs=class extends Vr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Eu="\\[\\]\\.:\\/",w1=new RegExp("["+Eu+"]","g"),Cu="[^"+Eu+"]",v1="[^"+Eu.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",Cu),A1=/(WCOD+)?/.source.replace("WCOD",v1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),T1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),E1=new RegExp("^"+S1+A1+M1+T1+"$"),C1=["material","materials","bones","map"],ou=class{constructor(e,t,i){let r=i||$e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$e=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(e){let t=E1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);C1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=ou;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Xv=new Float32Array(1),_n=class extends Ia{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},au=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}},Ff=new H,ba=new H,Dr=new H,Or=new H,Vc=new H,R1=new H,P1=new H,eo=class{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ff.subVectors(e,this.start),ba.subVectors(this.end,this.start);let i=ba.dot(ba);if(i===0)return 0;let s=ba.dot(Ff)/i;return t&&(s=Te(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=R1,i=P1){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;Dr.subVectors(c,a),Or.subVectors(u,l),Vc.subVectors(a,l);let d=Dr.dot(Dr),h=Or.dot(Or),f=Or.dot(Vc);if(d<=r&&h<=r)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(d<=r)s=0,o=f/h,o=Te(o,0,1);else{let p=Dr.dot(Vc);if(h<=r)o=0,s=Te(-p/d,0,1);else{let m=Dr.dot(Or),g=d*h-m*m;g!==0?s=Te((m*f-p*h)/g,0,1):s=0,o=(m*s+f)/h,o<0?(o=0,s=Te(-p/d,0,1)):o>1&&(o=1,s=Te((m-p)/d,0,1))}}return t.copy(a).addScaledVector(Dr,s),i.copy(l).addScaledVector(Or,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});var I1,F1,B1,L1,D1,O1,N1,U1,k1,z1,V1,H1,W1,G1,q1,X1,$1,Y1,j1,Z1,K1,J1,Q1,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,dy,fy,py,my,gy,yy,xy,by,_y,wy,vy,Sy,Ay,My,Ty,Ey,Cy,Ry,Py,Iy,Fy,By,Ly,Dy,Oy,Ny,Uy,ky,zy,Vy,Hy,Wy,Gy,qy,Xy,$y,Yy,jy,Zy,Ky,Jy,Qy,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,dx,fx,px,mx,gx,yx,xx,bx,_x,wx,vx,Sx,Ax,Mx,Tx,Ex,Cx,Rx,Px,Ix,Fx,Bx,Lx,Dx,Ox,Nx,Ux,kx,zx,Vx,Hx,Wx,Gx,qx,Xx,$x,Yx,jx,Zx,Kx,Jx,Qx,eb,tb,nb,ib,rb,sb,ob,ab,lb,cb,Le,me,ir,ub,VE,HE,WE,GE,qE,XE,$E,YE,hb,jE,rr=xe(()=>{Ru();Ru();I1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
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
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ENVMAP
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,My=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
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
#endif`,Cy=`uniform sampler2D dfgLUT;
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
}`,Ry=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,Vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,$y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform float backgroundBlurriness;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,eb=`#define STANDARD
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
}`,tb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:I1,alphahash_pars_fragment:F1,alphamap_fragment:B1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:O1,aomap_fragment:N1,aomap_pars_fragment:U1,batching_pars_vertex:k1,batching_vertex:z1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:G1,bumpmap_pars_fragment:q1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:j1,color_fragment:Z1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:Q1,common:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:ry,emissivemap_pars_fragment:sy,colorspace_fragment:oy,colorspace_pars_fragment:ay,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:uy,envmap_pars_vertex:hy,envmap_physical_pars_fragment:vy,envmap_vertex:dy,fog_vertex:fy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:yy,lightmap_pars_fragment:xy,lights_lambert_fragment:by,lights_lambert_pars_fragment:_y,lights_pars_begin:wy,lights_toon_fragment:Sy,lights_toon_pars_fragment:Ay,lights_phong_fragment:My,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ey,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:Py,lights_fragment_end:Iy,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Oy,map_fragment:Ny,map_pars_fragment:Uy,map_particle_fragment:ky,map_particle_pars_fragment:zy,metalnessmap_fragment:Vy,metalnessmap_pars_fragment:Hy,morphinstance_vertex:Wy,morphcolor_vertex:Gy,morphnormal_vertex:qy,morphtarget_pars_vertex:Xy,morphtarget_vertex:$y,normal_fragment_begin:Yy,normal_fragment_maps:jy,normal_pars_fragment:Zy,normal_pars_vertex:Ky,normal_vertex:Jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:rx,packing:sx,premultiplied_alpha_fragment:ox,project_vertex:ax,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:fx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:yx,skinning_vertex:xx,skinnormal_vertex:bx,specularmap_fragment:_x,specularmap_pars_fragment:wx,tonemapping_fragment:vx,tonemapping_pars_fragment:Sx,transmission_fragment:Ax,transmission_pars_fragment:Mx,uv_pars_fragment:Tx,uv_pars_vertex:Ex,uv_vertex:Cx,worldpos_vertex:Rx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Fx,backgroundCube_frag:Bx,cube_vert:Lx,cube_frag:Dx,depth_vert:Ox,depth_frag:Nx,distance_vert:Ux,distance_frag:kx,equirect_vert:zx,equirect_frag:Vx,linedashed_vert:Hx,linedashed_frag:Wx,meshbasic_vert:Gx,meshbasic_frag:qx,meshlambert_vert:Xx,meshlambert_frag:$x,meshmatcap_vert:Yx,meshmatcap_frag:jx,meshnormal_vert:Zx,meshnormal_frag:Kx,meshphong_vert:Jx,meshphong_frag:Qx,meshphysical_vert:eb,meshphysical_frag:tb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ob,shadow_frag:ab,sprite_vert:lb,sprite_frag:cb},me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},ir={basic:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Ft([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Ft([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Ft([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Ft([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Ft([me.points,me.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Ft([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Ft([me.common,me.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Ft([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Ft([me.sprite,me.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Ft([me.common,me.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Ft([me.lights,me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};ir.physical={uniforms:Ft([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};ub=new Ee;ub.set(-1,0,0,0,1,0,0,0,1);VE={[du]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"},HE=new Float32Array(16),WE=new Float32Array(9),GE=new Float32Array(4),qE={[du]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[yu]:"AgX",[xu]:"Neutral",[gu]:"Custom"},XE={[Bf]:"SHADOWMAP_TYPE_PCF",[Lf]:"SHADOWMAP_TYPE_VSM"},$E={[Hf]:"ENVMAP_MODE_REFRACTION"},YE={[hu]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"},hb=new Ee;hb.set(-1,0,0,0,1,0,0,0,1);jE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183])});function ep(n){return Hr||(Hr=(async()=>{let e;if(n&&typeof n!="string")e=await WebAssembly.compile(n);else{let t=n??"/chimera/voice.wasm",i=await fetch(t);if(!i.ok)throw new Error(`engine: ${t}: HTTP ${i.status}`);e=await WebAssembly.compile(await i.arrayBuffer())}if(WebAssembly.Module.imports(e).length)throw new Error("engine: the wasm module must not have imports");Iu=(await WebAssembly.instantiate(e,{})).exports,db=e})(),Hr.catch(()=>Hr=null),Hr)}function fb(){if(!Iu)throw new Error("engine not loaded (await initChimera())");return Iu}function sr(n,e={}){let t=fb(),i=pb.encode(JSON.stringify({fn:n,...e})),r=t.chimera_alloc(i.length);new Uint8Array(t.memory.buffer,r,i.length).set(i);let s=t.chimera_call(r,i.length);t.chimera_free(r,i.length);let o=mb.decode(new Uint8Array(t.memory.buffer,t.chimera_result_ptr(),t.chimera_result_len())),a=JSON.parse(o);if(s!==0)throw new Error(`engine ${n}: ${a.error}`);return a}var db,Iu,Hr,pb,mb,Fu=xe(()=>{db=null,Iu=null,Hr=null;pb=new TextEncoder,mb=new TextDecoder});function tp(n){let e="";for(let t=0;t<n.length;){let i=n[t],r;i<128?(r=i,t+=1):i<224?(r=(i&31)<<6|n[t+1]&63,t+=2):i<240?(r=(i&15)<<12|(n[t+1]&63)<<6|n[t+2]&63,t+=3):(r=(i&7)<<18|(n[t+1]&63)<<12|(n[t+2]&63)<<6|n[t+3]&63,t+=4),e+=String.fromCodePoint(r)}return e}var gb,JE,np=xe(()=>{gb=["jaw","tbX","tbY","ttX","ttY","ttCurl","root","lipAp","lipProt","lipWidth","labiodental","velum","larynx","epilarynx","ventricular","lateral","dorsum","abduction","closure","breath","f0","vibrato"],JE=Object.fromEntries(gb.map((n,e)=>[n,e]))});function ip(n,e){let[t,i,r,s,o,a,l,c,u,d,h,f,p,m,g,y]=n,S=yb,x=F=>Float32Array.from(n.subarray(S,S+=F)),w=x(f),A=x(p),v=x(m),E=x(p+m),b=x(p+m),_=x(g),R=x(g),U=[];for(let F=0;F<y;F++)U.push(tp(e.subarray(F*25+1,F*25+1+e[F*25])));return{t:{artic:w,phAreas:A,orAreas:v,phLen:t,orLen:i,pressureRms:E,flow:b,velumPort:r,glottalArea:_,glottalFlow:R,f0:s,voicing:o,pLung:a,outRms:l,noiseLevel:c,noiseNode:u,gate:d,clock:h,active:U},nPh:p,nOr:m}}var yb,rp=xe(()=>{np();yb=16});var sp,op=xe(()=>{sp={songbird:{view:{x0:-4,x1:14,y0:-6,y1:8},silhouette:[[-3.2,-1.2],[-1.6,-3.4],[1.6,-4.6],[5.2,-4.4],[7.8,-2.6],[9,-.4],[9.6,1.8],[10.4,2.4],[12.8,2.6],[10.6,3],[9.8,3.6],[9.2,4.6],[7.6,5.2],[6,4.6],[4.2,2.8],[2,2],[-.2,1.6],[-3.6,1.4],[-3.4,.2]],parts:[{shade:.2,pts:[[8.6,4],[8.95,4.3],[9.2,4],[8.95,3.7]]}],tubes:[{tube:"bronchusL",path:[[3.4,-1.9],[4.4,-1.4]],label:"Left bronchus",inView:!1},{tube:"bronchusR",path:[[3.4,-.9],[4.4,-1.2]],label:"Right bronchus",inView:!1},{tube:"trachea",path:[[4.4,-1.3],[5.6,-.4],[6.8,.8],[7.8,1.9],[8.6,2.5]],label:"Trachea"},{tube:"beak",path:[[9.4,2.75],[10.6,2.75],[12.4,2.7]],label:"Beak"}],tubeScale:1.6,sources:[{key:"left",at:[4.2,-1.6],label:"Left voice"},{key:"right",at:[4.2,-1],label:"Right voice"}]},seal:{view:{x0:-60,x1:60,y0:-30,y1:30},silhouette:[[-58,-2],[-50,-8],[-30,-14],[-5,-16],[20,-14],[38,-10],[48,-6],[55,-3],[58,1],[56,5],[50,8],[42,10],[30,11],[10,13],[-15,13],[-35,10],[-50,6],[-56,3],[-62,8],[-64,4],[-60,0],[-64,-4],[-62,-8]],parts:[{shade:.15,pts:[[47,4],[48.5,5],[50,4],[48.5,3]]}],tubes:[{tube:"trachea",path:[[8,-4],[20,-3],[30,-2]],label:"Trachea"},{tube:"pharynx",path:[[30,-2],[38,0],[44,1.5]],label:"Pharynx"},{tube:"oral",path:[[44,1.5],[50,.5],[57,-.5]],label:"Mouth"}],tubeScale:1.3,sources:[{key:"glottis",at:[30,-2],label:"Larynx"}]},alligator:{view:{x0:-120,x1:120,y0:-40,y1:40},silhouette:[[-118,2],[-90,-4],[-60,-8],[-30,-14],[0,-16],[30,-14],[50,-10],[70,-8],[95,-5],[114,-3],[118,0],[115,3],[98,5],[75,7],[52,9],[40,12],[20,14],[-10,14],[-40,11],[-70,7],[-100,4]],parts:[{shade:.15,pts:[[54,9],[56,11],[58,9],[56,8]]}],tubes:[{tube:"trachea",path:[[0,-6],[18,-5],[36,-4]],label:"Trachea"},{tube:"pharynx",path:[[36,-4],[46,-2],[54,0]],label:"Pharynx"},{tube:"oral",path:[[54,0],[80,-1],[112,-1]],label:"Mouth"},{tube:"nasal",path:[[54,2],[80,4],[113,2]],label:"Nostrils"}],tubeScale:1.05,sources:[{key:"glottis",at:[36,-4],label:"Larynx"}]},elephant:{view:{x0:-170,x1:170,y0:-170,y1:130},silhouette:[[-160,20],[-150,70],[-110,105],[-40,118],[30,115],[70,100],[95,112],[120,108],[140,85],[148,55],[146,25],[140,5],[132,-20],[128,-60],[122,-110],[118,-150],[108,-152],[112,-100],[110,-50],[104,-20],[96,-5],[80,0],[70,-10],[66,-90],[40,-95],[44,-30],[-90,-30],[-95,-95],[-125,-95],[-122,-10],[-150,-5]],parts:[{shade:.15,pts:[[118,62],[122,66],[126,62],[122,58]]},{shade:.62,pts:[[70,100],[40,60],[55,25],[85,40],[95,80]]}],tubes:[{tube:"trachea",path:[[40,20],[70,30],[95,38]],label:"Trachea"},{tube:"pharynx",path:[[95,38],[112,50],[124,58]],label:"Pharynx"},{tube:"oral",path:[[124,58],[130,42],[134,30]],label:"Mouth"},{tube:"trunk",path:[[136,70],[142,40],[136,0],[128,-50],[120,-100],[113,-148]],label:"Trunk"}],tubeScale:3,sources:[{key:"glottis",at:[95,38],label:"Vocal folds"},{key:"lips",at:[136,70],label:"Trunk valve"}]}}});function cp(n,e){return sr("model",{body:n,sampleRate:e})}function up(n){sr("dropModel",{model:n.model})}function hp(n,e){return sr("frame",{model:n.model,artic:e})}function dp(n,e){return sr("apply",{model:n.model,artic:e})}function fp(n,e){return sr("transfer",{model:n.model,artic:e})}var Dt,to,sC,oC,aC,no,lC,cC,uC,hC,dC,fC,ap,pC,lp,mC,Za,Bu=xe(()=>{Fu();op();Dt=sr("catalog"),to=Dt.neutral,sC=Dt.bodies.male,oC=Dt.bodies.female,aC=Dt.bodies.child,no=Dt.articKeys,lC=Dt.articSpecs,cC=Dt.defaultSource,uC=Dt.exhaleLabel,hC=Dt.bassNote,dC=Dt.beatSounds,fC=Dt.beatPresets,ap=Dt.vowelTargets,pC=Dt.demoSongs,lp=Dt.vowels,mC=Dt.creatures.map(n=>({...n,visual:sp[n.id]})),Za=class{scale;ph;constructor(e){this.scale=e.scale,this.ph=e.pharynx}P(e,t){let i=this.scale,r=e>.5?.5+(e-.5)*.86:e,s=t<7?7-(7-t)*this.ph:t;return{x:r*i,y:s*i}}unP(e,t){let i=this.scale,r=e/i,s=t/i;return r>.5&&(r=.5+(r-.5)/.86),s<7&&(s=7-(7-s)/this.ph),{x:r,y:s}}}});function pp(n,e,t){let i=parseInt(n.slice(1),16),r=parseInt(e.slice(1),16),s=o=>Math.round((i>>o&255)*(1-t)+(r>>o&255)*t);return"#"+[16,8,0].map(o=>s(o).toString(16).padStart(2,"0")).join("")}function Du(n){let e=Math.max(0,Math.min(1,n));for(let t=1;t<ci.length;t++)if(e<=ci[t][0])return pp(ci[t-1][1],ci[t][1],(e-ci[t-1][0])/(ci[t][0]-ci[t-1][0]));return ci[ci.length-1][1]}var pe,yC,Lu,ci,xC,Ou,Wr=xe(()=>{pe={blue:"#4fb6f2",blueMid:"#3487c4",blueDim:"#1f5f8c",frame:"#133954",green:"#5be381",red:"#ff5d40",pink:"#ff73cf",white:"#eef6f8",amber:"#ffb340"},yC=[pe.green,pe.red,pe.pink,pe.white];Lu=n=>pp(n,"#ffffff",.55),ci=[[0,"#3a2408"],[.35,"#c9822a"],[.6,"#ffb340"],[.82,"#ffe39a"],[1,"#fff8ec"]];xC={black:"#000000",console:"#000000",inset:"#000000",line:pe.frame,text:pe.blue,textDim:pe.blueMid,caliper:pe.amber,caliperDim:"rgba(255, 179, 64, 0.45)",fat:"#bdbdbd",skin:"#a8a8a8",muscle:"#5d5d5d",tongue:"#6b6b6b",brain:"#7c7c7c",marrow:"#b2b2b2",cortex:"#1c1c1c",cartilage:"#3e3e3e",mucosa:"#8f8f8f",tooth:"#101010"},Ou=n=>{if(!(n>0))return 0;let e=Math.log10(40),t=Math.log10(4e3);return Math.max(0,Math.min(1,(Math.log10(n)-e)/(t-e)))}});function wn(n,e){if(n.length<3)return n.slice();let t=[];for(let i=0;i<n.length-1;i++){let r=n[Math.max(0,i-1)],s=n[i],o=n[i+1],a=n[Math.min(n.length-1,i+2)];for(let l=0;l<e;l++){let c=l/e,u=c*c,d=u*c;t.push({x:.5*(2*s.x+(-r.x+o.x)*c+(2*r.x-5*s.x+4*o.x-a.x)*u+(-r.x+3*s.x-3*o.x+a.x)*d),y:.5*(2*s.y+(-r.y+o.y)*c+(2*r.y-5*s.y+4*o.y-a.y)*u+(-r.y+3*s.y-3*o.y+a.y)*d)})}}return t.push(n[n.length-1]),t}var mp,Ka,Nu=xe(()=>{mp=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Ka=(n,e,t)=>{let i=Math.sin(t),r=Math.cos(t),s=n.x-e.x,o=n.y-e.y;return{x:e.x+s*r-o*i,y:e.y+s*i+o*r}}});function Ja(n,e=2){let t=n.length>1&&n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n.slice();for(let i=0;i<e;i++){let r=[];for(let s=0;s<t.length;s++){let o=t[s],a=t[(s+1)%t.length];r.push([o[0]*.75+a[0]*.25,o[1]*.75+a[1]*.25],[o[0]*.25+a[0]*.75,o[1]*.25+a[1]*.75])}t=r}return t.length?[...t,t[0]]:t}var vC,SC,Qa=xe(()=>{Wr();vC=new Set([pe.blueDim,pe.blueMid,pe.frame]),SC=typeof CanvasRenderingContext2D<"u"&&"letterSpacing"in CanvasRenderingContext2D.prototype});var gp,el,or,Uu=xe(()=>{rr();gp=new Kt,el=new H,or=class extends Qs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ii(e,3)),this.setAttribute("uv",new Ii(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new _n(t,6,1);return this.setAttribute("instanceStart",new It(i,3,0)),this.setAttribute("instanceEnd",new It(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new _n(t,6,1);return this.setAttribute("instanceColorStart",new It(i,3,0)),this.setAttribute("instanceColorEnd",new It(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ys(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),gp.setFromBufferAttribute(t),this.boundingBox.union(gp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)el.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(el)),el.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(el));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var Gr,ku=xe(()=>{rr();me.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ye},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ir.line={uniforms:ja.merge([me.common,me.fog,me.line]),vertexShader:`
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
		`};Gr=class extends js{constructor(e){super({type:"LineMaterial",uniforms:ja.clone(ir.line.uniforms),vertexShader:ir.line.vertexShader,fragmentShader:ir.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function _p(n,e,t){return Vn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Vn.multiplyScalar(1/Vn.w),Vn.x=ar/t.width,Vn.y=ar/t.height,Vn.applyMatrix4(n.projectionMatrixInverse),Vn.multiplyScalar(1/Vn.w),Math.abs(Math.max(Vn.x,Vn.y))}function bb(n,e){let t=n.matrixWorld,i=n.geometry,r=i.attributes.instanceStart,s=i.attributes.instanceEnd,o=Math.min(i.instanceCount,r.count);for(let a=0,l=o;a<l;a++){Tt.start.fromBufferAttribute(r,a),Tt.end.fromBufferAttribute(s,a),Tt.applyMatrix4(t);let c=new H,u=new H;Hn.distanceSqToSegment(Tt.start,Tt.end,u,c),u.distanceTo(c)<ar*.5&&e.push({point:u,pointOnLine:c,distance:Hn.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function _b(n,e,t){let i=e.projectionMatrix,s=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;Hn.at(1,zn),zn.w=1,zn.applyMatrix4(e.matrixWorldInverse),zn.applyMatrix4(i),zn.multiplyScalar(1/zn.w),zn.x*=s.x/2,zn.y*=s.y/2,zn.z=0,Vu.copy(zn),Hu.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,f=u;h<f;h++){if(At.fromBufferAttribute(l,h),Mt.fromBufferAttribute(c,h),At.w=1,Mt.w=1,At.applyMatrix4(Hu),Mt.applyMatrix4(Hu),At.z>d&&Mt.z>d)continue;if(At.z>d){let x=At.z-Mt.z,w=(At.z-d)/x;At.lerp(Mt,w)}else if(Mt.z>d){let x=Mt.z-At.z,w=(Mt.z-d)/x;Mt.lerp(At,w)}At.applyMatrix4(i),Mt.applyMatrix4(i),At.multiplyScalar(1/At.w),Mt.multiplyScalar(1/Mt.w),At.x*=s.x/2,At.y*=s.y/2,Mt.x*=s.x/2,Mt.y*=s.y/2,Tt.start.copy(At),Tt.start.z=0,Tt.end.copy(Mt),Tt.end.z=0;let m=Tt.closestPointToPointParameter(Vu,!0);Tt.at(m,bp);let g=Mu.lerp(At.z,Mt.z,m),y=g>=-1&&g<=1,S=Vu.distanceTo(bp)<ar*.5;if(y&&S){Tt.start.fromBufferAttribute(l,h),Tt.end.fromBufferAttribute(c,h),Tt.start.applyMatrix4(o),Tt.end.applyMatrix4(o);let x=new H,w=new H;Hn.distanceSqToSegment(Tt.start,Tt.end,w,x),t.push({point:w,pointOnLine:x,distance:Hn.origin.distanceTo(w),object:n,face:null,faceIndex:h,uv:null,uv1:null})}}}var zu,yp,xp,At,Mt,zn,Vu,Hu,Tt,bp,tl,nl,Vn,Hn,ar,il,wp=xe(()=>{rr();Uu();ku();zu=new Zt,yp=new H,xp=new H,At=new Zt,Mt=new Zt,zn=new Zt,Vu=new H,Hu=new Je,Tt=new eo,bp=new H,tl=new Kt,nl=new li,Vn=new Zt;il=class extends Xs{constructor(e=new or,t=new Gr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)yp.fromBufferAttribute(t,o),xp.fromBufferAttribute(i,o),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+yp.distanceTo(xp);let s=new _n(r,2,1);return e.setAttribute("instanceDistanceStart",new It(s,1,0)),e.setAttribute("instanceDistanceEnd",new It(s,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Hn=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;ar=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),nl.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=ar*.5;else{let d=Math.max(r.near,nl.distanceToPoint(Hn.origin));c=_p(r,d,l.resolution)}if(nl.radius+=c,Hn.intersectsSphere(nl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),tl.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=ar*.5;else{let d=Math.max(r.near,tl.distanceToPoint(Hn.origin));u=_p(r,d,l.resolution)}tl.expandByScalar(u),Hn.intersectsBox(tl)!==!1&&(i?bb(this,t):_b(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(zu),this.material.uniforms.resolution.value.set(zu.z,zu.w))}}});var Sp={};oc(Sp,{Beams:()=>ro,Poly:()=>io});function Wu(n){let e=vp.get(n);if(!e){let t=parseInt(n.slice(1),16);e=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255],vp.set(n,e)}return e}var rl,io,Gu,vp,ro,qu=xe(()=>{rr();wp();Uu();ku();Wr();rl=[.6,.85,1.05,1.3,1.6,2.1,2.6,3.2],io=class{a=new Float32Array(3*256);n=0;reset(){return this.n=0,this}p(e,t,i){if(3*this.n+3>this.a.length){let s=new Float32Array(this.a.length*2);s.set(this.a),this.a=s}let r=3*this.n++;return this.a[r]=e,this.a[r+1]=t,this.a[r+2]=i,this}},Gu=class{constructor(e){this.material=e;this.mesh=new il(this.geo,e),this.mesh.frustumCulled=!1,this.grow(2048)}material;mesh;geo=new or;pos=new Float32Array(0);col=new Float32Array(0);pb=null;cb=null;cap=0;n=0;grow(e){let t=new Float32Array(e*6),i=new Float32Array(e*6);t.set(this.pos.subarray(0,this.n*6)),i.set(this.col.subarray(0,this.n*6)),this.pos=t,this.col=i,this.cap=e,this.geo.dispose(),this.geo=new or;let r=this.pb=new _n(t,6,1).setUsage(Xa),s=this.cb=new _n(i,6,1).setUsage(Xa);this.geo.setAttribute("instanceStart",new It(r,3,0)),this.geo.setAttribute("instanceEnd",new It(r,3,3)),this.geo.setAttribute("instanceColorStart",new It(s,3,0)),this.geo.setAttribute("instanceColorEnd",new It(s,3,3)),this.mesh.geometry=this.geo}seg(e,t,i,r,s,o,a,l,c){this.n>=this.cap&&this.grow(this.cap*2);let u=this.n++*6,d=this.pos,h=this.col;d[u]=e,d[u+1]=t,d[u+2]=i,d[u+3]=r,d[u+4]=s,d[u+5]=o,h[u]=h[u+3]=a,h[u+1]=h[u+4]=l,h[u+2]=h[u+5]=c}commit(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.pb,this.cb])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*6),e.needsUpdate=!0}dispose(){this.geo.dispose(),this.material.dispose()}},vp=new Map;ro=class{group=new nr;batches;gain=1;fade=null;constructor(){this.batches=rl.map(e=>{let t=new Gr({linewidth:e,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});t.blending=cu,t.blendEquation=uu,t.fog=!0;let i=new Gu(t);return this.group.add(i.mesh),i})}setResolution(e,t){for(let i of this.batches)i.material.resolution.set(e,t)}begin(){for(let e of this.batches)e.n=0}end(){for(let e of this.batches)e.commit()}batch(e){let t=0;for(let i=1;i<rl.length;i++)Math.abs(rl[i]-e)<Math.abs(rl[t]-e)&&(t=i);return this.batches[t]}line(e,t,i,r,s={}){if(t<2)return;let o=s.alpha??1;this.strokes(e,t,Wu(i),o,this.batch(r),s.close??!1),s.hot&&this.strokes(e,t,Wu(Lu(i)),o,this.batch(r*.42),s.close??!1)}poly(e,t,i,r={}){this.line(e.a,e.n,t,i,r)}seg(e,t,i,r,s,o,a,l,c=1){let[u,d,h]=Wu(a);this.put(this.batch(l),e,t,i,r,s,o,u*c,d*c,h*c)}put(e,t,i,r,s,o,a,l,c,u){let d=this.gain;if(this.fade){let h=Math.min(1,Math.max(0,((i+o)/2-this.fade.y)/this.fade.band));if(h<=0)return;d*=h*h*(3-2*h)}e.seg(t,i,r,s,o,a,l*d,c*d,u*d)}strokes(e,t,[i,r,s],o,a,l){i*=o,r*=o,s*=o;for(let c=0;c<t-1;c++){let u=3*c;this.put(a,e[u],e[u+1],e[u+2],e[u+3],e[u+4],e[u+5],i,r,s)}if(l){let c=3*(t-1);this.put(a,e[c],e[c+1],e[c+2],e[0],e[1],e[2],i,r,s)}}dispose(){for(let e of this.batches)e.dispose()}}});function oo(n,e){let t=n.tract;return-Math.max(-.2,Math.min(3,e))*t.scale/mp(t.P(-2.5,10.5),t.P(6.95,7.75))}function Yu(n,e){let t=n.tract,i=t.P(-2.5,10.5),r=oo(n,e.jaw);return(s,o)=>Ka(t.P(s,o),i,r)}function Xu(n,e,t,i=0,r=40){let s=Math.cos(-i),o=Math.sin(-i),a=[];for(let l=0;l<=r;l++){let c=l/r*Math.PI*2,u=Math.cos(c)*e,d=Math.sin(c)*t;a.push({x:n.x+u*s-d*o,y:n.y+u*o+d*s})}return a}function wb(n,e,t){let i=Math.min(n.x,e.x),r=Math.max(n.x,e.x),s=Math.min(n.y,e.y),o=Math.max(n.y,e.y),a=Math.min(t,(r-i)/2,(o-s)/2),l=[],c=(u,d,h)=>{for(let f=0;f<=6;f++){let p=h+f/6*(Math.PI/2);l.push({x:u+Math.cos(p)*a,y:d+Math.sin(p)*a})}};return c(r-a,o-a,0),c(i+a,o-a,Math.PI/2),c(i+a,s+a,Math.PI),c(r-a,s+a,3*Math.PI/2),l.push(l[0]),l}function ol(n){let e=n.tract.scale,t=n.bodyParams.pharynx;return(i,r)=>({x:i*e,y:(r<7?7-(7-r)*t:r)*e})}function al(n,e,t){let i=n.tract,r=(_,R)=>i.P(_,R),s=Yu(n,t),o=i.scale,a=t.larynx*o,l=ol(n),c=e.upperLip.slice(7),u=e.lowerLip.slice(7),d=wn([l(2.3,-4.6),l(2.38,-1.5),l(2.52,.4),l(3,1.7),s(5.3,3),s(7.25,3.35),s(7.95,4.6),s(7.55,5.7)],4),h=wn([c[c.length-1],l(7.05,10.6),l(7.75,10.78),l(8.75,11.05),l(9.25,11.65),l(8.95,12.6),l(8.35,13.9),l(7.7,15),l(7.95,16.1),l(7.9,18.1),l(6.9,20.5)],4),f=wn([l(6.9,20.5),l(3,22.9),l(-2.2,22.7),l(-6.9,19.6),l(-8.7,15.4),l(-8.3,11.9),l(-7.4,8.9),l(-6.8,4.8),l(-6.6,0),l(-6.6,-4.6)],4),p=[];for(let _=0;_<9;_++){let R=-4.4+_*1.75;if(R>10.5)break;let U=sl(R)-2.25;p.push(wb(r(U,R+1.4),r(U+1.6,R),.32*o))}let g=[[1,9.6],[1.8,9.92],[2.7,10.18],[3.6,10.3],[4.4,10.25],[5.1,10.05],[5.7,9.72],[6.15,9.36],[6.55,9.15],[7,9.6]].map(([_,R])=>i.P(_,R)),y=e.jawBone.filter(_=>_.x>.8*o),S=e.glottis,x={x:r(1.6,0).x,y:r(0,2.9).y+.6*a},w=[];for(let _=0;_<4;_++){let R=S.y-(.9+_*1)*o;if(R<-4.4)break;w.push([{x:S.x+.8*o,y:R},{x:S.x+1.05*o,y:R-.05},{x:S.x+1.05*o,y:R-.5*o},{x:S.x+.82*o,y:R-.45*o},{x:S.x+.8*o,y:R}])}let A=s(6,5.45),v=e.tongueCenter,E=[];for(let _=0;_<=16;_++){let R=Math.PI*(.18+.9*_/16),U={x:v.x+Math.cos(R)*e.tongueRadius*1.25,y:v.y+Math.sin(R)*e.tongueRadius*1.25},F={x:v.x,y:(v.y+A.y)/2},C=[];for(let L=0;L<=12;L++){let T=L/12;C.push({x:(1-T)*(1-T)*A.x+2*(1-T)*T*F.x+T*T*U.x,y:(1-T)*(1-T)*A.y+2*(1-T)*T*F.y+T*T*U.y})}E.push(C)}let b={x:sl(S.y/o)*o,y:S.y};return{f:e,model:n,skinLower:[...d,...u.slice().reverse()],skinUpper:[...c,...h.slice(1),...f.slice(1)],inset:wn([l(1.85,-4.6),l(1.9,-.8),l(2.3,1.6),s(5.2,3.6),s(6.9,3.9),s(7.4,4.9),s(7.2,5.9),l(6.6,9.9),l(7.6,10.9),l(8.55,11.5),l(8.1,13.4),l(7.25,15.2),l(7.45,18),l(3,22.2),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.6,12),l(-6.7,8.7),l(-6.1,4.6),l(-6,-4.6)],3),skull:wn([l(7,16.2),l(7.3,18.5),l(6,20.7),l(3,22.1),l(-2,22),l(-6.3,19.2),l(-7.9,15.3),l(-7.4,12.6),l(-4.6,12.2),l(-2.2,13.3),l(1,13.7),l(4.1,14.1),l(6.2,14.9)],4),brain:wn([l(6.55,16.3),l(6.75,18.4),l(5.5,20.1),l(2.8,21.4),l(-1.9,21.3),l(-5.8,18.8),l(-7.1,15.4),l(-6.7,13.1),l(-4.4,12.8),l(-2.1,13.9),l(1,14.3),l(4,14.7),l(5.9,15.4)],4),sulcus:wn([l(5.4,19.4),l(2.4,20.5),l(-1.4,20.4),l(-4.8,18.4)],4),eye:Xu(l(6.5,15.4),1.1*o,.95*o),eyeC:l(6.5,15.4),vertebrae:p,cords:[[r(-5.3,-4.6),r(-4.5,-4.6),r(-4.5,11.8),r(-5.1,12.4),r(-5.6,11.6)],[r(-5.1,-4.6),r(-4.7,-4.6),r(-4.72,11.4),r(-5.15,11.6)]],nasal:wn([l(.3,11.2),l(1.1,10.25),l(2.7,10.75),l(4.6,10.85),l(6.4,10.65),l(7.6,10.85),l(8.45,11.3),l(8,12.2),l(6.7,13.4),l(4.4,13.9),l(1.8,13.6),l(.2,12.6)],4),turbinates:[[3,11.45,2.1,.32],[3.5,12.45,1.9,.3],[4,13.3,1.45,.22]].map(([_,R,U,F])=>Xu(l(_,R),U*o,F*o,-.04)),palOral:g,palNasal:g.map(_=>({x:_.x,y:_.y+.55*o})),jawLower:y,jawUpper:y.map(_=>({x:_.x,y:_.y+.75*o})),hyoid:Xu(x,.5*o,.28*o,.3,28),thyroid:[{x:S.x+.75*o,y:S.y-1.6*o},{x:S.x+1.75*o,y:S.y-.6*o},{x:S.x+1.95*o,y:S.y+1.2*o},{x:S.x+1.45*o,y:S.y+1.9*o},{x:S.x+1.15*o,y:S.y+1.1*o},{x:S.x+1.3*o,y:S.y-.4*o},{x:S.x+.75*o,y:S.y-1.6*o}],trachea:[[{x:S.x-.65*o,y:S.y},{x:S.x-.75*o,y:-4.8}],[{x:S.x+.75*o,y:S.y},{x:S.x+.95*o,y:-4.8}]],rings:w,outerWall:e.outer.filter(_=>_.y>S.y||_.x>0),glottisWall:[b,e.outer.find(_=>_.y>S.y)??b],fibres:E,folds:[[{x:S.x-.62*o,y:S.y+.05},{x:S.x-.1,y:S.y+.12*o},{x:S.x-.62*o,y:S.y+.32*o},{x:S.x-.62*o,y:S.y+.05}],[{x:S.x+.72*o,y:S.y+.05},{x:S.x+.12,y:S.y+.12*o},{x:S.x+.72*o,y:S.y+.32*o},{x:S.x+.72*o,y:S.y+.05}]],lowerTeeth:[...e.lowerTeeth,s(6.8,6),s(6.4,6.2),e.lowerTeeth[0]]}}var $u,sl,so,ju=xe(()=>{Nu();$u={x0:-7.5,x1:10.25,y0:-4.55,y1:19.9};sl=n=>-1.2-.025*n;so=class{pitch=0;yaw=0;toPitch=0;toYaw=0;next=2;update(e,t,i){if(i)this.toPitch=i.pitch,this.toYaw=i.yaw,this.next=e+.8;else if(e>=this.next){let s=Math.random()<.35;this.toPitch=s?0:(Math.random()*2-1)*.55,this.toYaw=s?0:(Math.random()*2-1)*.9,this.next=e+1.2+Math.random()*3.5}let r=1-Math.exp(-t*28);this.pitch+=(this.toPitch-this.pitch)*r,this.yaw+=(this.toYaw-this.yaw)*r}}});var Ap=xe(()=>{Wr();Qa()});function Ab(n){let e=n.t.pressureRms,t=n.nPh+n.nOr-3;return t>=n.nPh&&t<e.length?e[t]/980.665:0}var ll,Zu,cl,ao,qr,Ku=xe(()=>{ll=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Zu=(n,e,t)=>Math.max(e,Math.min(t,n)),cl=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-i/t)),ao=class{constructor(e,t){this.hz=e;this.damping=t}hz;damping;x=0;v=0;step(e,t){let i=2*Math.PI*this.hz,r=Math.max(1,Math.ceil(t/.008)),s=t/r;for(let o=0;o<r;o++)this.v+=(i*i*(e-this.x)-2*this.damping*i*this.v)*s,this.x+=this.v*s;return this.x}};qr=class{puff=0;brow=0;lid=0;lookUp=0;content=0;nod=0;tilt=0;clock=0;cheeks=new ao(6.5,.32);nodSpring=new ao(2.4,.42);tiltSpring=new ao(3.2,.3);ref=NaN;fast=NaN;held=0;hold=0;nextBlink=1.5+Math.random()*2;blinkAt=-1;secondBlink=!1;lastStep=-1;update(e,t){this.clock+=t;let i=e?.t,r=!!i&&i.voicing>.45&&i.gate>.3&&i.f0>30&&i.outRms>.004,s=e?ll(1.5,7,Ab(e)):0;this.puff=Zu(this.cheeks.step(s,t),-.35,1.25);let o=0,a=0;if(r){let p=Math.log2(i.f0);(!Number.isFinite(this.ref)||Math.abs(12*(p-this.ref))>14)&&(this.ref=this.fast=p),this.ref=cl(this.ref,p,5,t),Math.abs(12*(p-this.fast))>2.5&&(this.fast=p,this.held=0),this.fast=cl(this.fast,p,.35,t),this.held+=t,o=12*(p-this.ref),a=12*(p-this.fast)}else this.held=0;let l=(r?Zu(o/6,-.7,1):0)+.3*this.content;this.brow=cl(this.brow,l,r?.12:.45,t),this.lookUp=.32*Math.max(0,this.brow);let c=r?.92*ll(.9,1.9,this.held)*ll(.15,.55,this.brow):0;this.hold=cl(this.hold,c,c>this.hold?.35:.08,t),this.clock>=this.nextBlink&&this.hold<.2&&(this.blinkAt=this.clock,this.secondBlink=!this.secondBlink&&Math.random()<.18,this.nextBlink=this.clock+(this.secondBlink?.28:2+Math.random()*4.5));let u=(this.clock-this.blinkAt)/.17,d=this.blinkAt>=0&&u<1?Math.sin(Math.PI*u)**.7:0;this.lid=Math.max(d,this.hold,.95*this.content);let h=e?.beatStep??-1;if(h>=0&&this.lastStep>=0&&h!==this.lastStep){let p=h<this.lastStep;(p||Math.floor(h/4)!==Math.floor(this.lastStep/4))&&(this.nodSpring.v-=p||Math.floor(h/16)!==Math.floor(this.lastStep/16)?1.3:.8)}this.lastStep=h,this.nod=this.nodSpring.step(.13*this.brow,t);let f=ll(.6,2,this.held)*.07*Math.sin(this.clock*1.7);this.tilt=this.tiltSpring.step(f+.05*Zu(a,-1.5,1.5),t)}}});function Ju(n,e,t){let i=n.tract,r=Yu(n,t),s={x:(e.upperLip[6].x+e.lowerLip[6].x)/2+.15,y:(e.upperLip[6].y+e.lowerLip[6].y)/2};return[{id:"tongue",pos:e.tongueCenter,label:"Tongue body"},{id:"tip",pos:e.tip,label:"Tongue tip"},{id:"jaw",pos:r(7.5,4.9),label:"Jaw"},{id:"lips",pos:s,label:"Lips"},{id:"velum",pos:e.velum[Math.floor(e.velum.length/2)],label:"Soft palate"},{id:"larynx",pos:{x:e.glottis.x+1.2*i.scale,y:e.glottis.y},label:"Larynx"}]}var n3,Mp=xe(()=>{Wr();Qa();ju();Ap();Ku();n3={x0:-9.4,x1:$u.x1,y0:$u.y0,y1:23.5}});var Fp={};oc(Fp,{APP_DRAWING:()=>Ip,Anatomy3D:()=>sh,REST_ARTIC:()=>oh});function Wn(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let[i,r]=n[t-1],[s,o]=n[t];return r+(o-r)*(e-i)/(s-i)}return n[n.length-1][1]}function lo(n,e,t=!1){let i=Math.min(1,Math.abs(e)/n.W),r=Math.pow(1-Math.pow(i,n.pf),1/n.pf);return n.xw+(n.Fs-n.xw)*r+(t?0:n.E*Pp(e/n.wf))}function Ob(n,e){let t=e>n.xw,i=t?(e-n.xw)/Math.max(1e-6,n.Fs-n.xw):(n.xw-e)/Math.max(1e-6,n.xw-n.Bk),r=t?n.pf:Gn;return n.W*Math.pow(Math.max(0,1-Math.pow(Math.min(1,i),r)),1/r)}function Nb(n,e,t){t.length=0;let i=12,r=10,s=16;for(let a=0;a<i;a++){let l=Math.PI-a/i*(Math.PI/2);t.push(n.xw-(n.xw-n.Bk)*Math.pow(Math.abs(Math.cos(l)),2/Gn),n.W*Math.pow(Math.sin(l),2/Gn))}let o=Math.asin(Math.min(1,Math.pow(e/n.W,n.pf/2)));for(let a=0;a<r;a++){let l=Math.PI/2-a/r*(Math.PI/2-o),c=n.W*Math.pow(Math.sin(l),2/n.pf);t.push(n.xw+(n.Fs-n.xw)*Math.pow(Math.cos(l),2/n.pf)+n.E*Pp(c/n.wf),c)}for(let a=0;a<=s;a++){let l=e*(1-a/s);t.push(lo(n,l),l)}}function nh(n,e,t,i){let r=t/n,s=i/n,o=s>=7?s:7-(7-s)/e,a=1-Qt(7.6,9.1,o),l=Wn(Rp,r),c=Qt(l-1.5,l+.15,o),u=Wn(Rb,o),d=Qt(u-.7,u+.9,r);return a*c*d}function ih(n,e,t,i){let r=t/n,s=i/n,o=s>=7?s:7-(7-s)/e,a=((r-5.2)/2.3)**2+((o-8.3)/2.4)**2;return a<1?(1-a)**2:0}function Qu(n,e,t,i){if(e===0||i===0)return[0,0];let r=e*i*n;return[kb*r,Math.sign(t)*Ub*r*Qt(.4*n,2.6*n,Math.abs(t))]}function zb(n,e,t){let i=e.length;if(e.every(Boolean))return[t?[...n,n[0],n[1],n[2]]:n];let r=[],s=t?e.indexOf(!1)+1:0,o=[];for(let a=0;a<i;a++){let l=(s+a)%i;e[l]?o.push(n[3*l],n[3*l+1],n[3*l+2]):(o.length>=6&&r.push(o),o=[])}return o.length>=6&&r.push(o),r}function Vb(n,e){let t=[0];for(let o=1;o<n.length;o++)t.push(t[o-1]+Math.hypot(n[o].x-n[o-1].x,n[o].y-n[o-1].y));let i=t[t.length-1],r=[],s=0;for(let o=0;o<e;o++){let a=i*o/(e-1);for(;s<n.length-2&&t[s+1]<a;)s++;let l=(a-t[s])/Math.max(1e-9,t[s+1]-t[s]);r.push({x:n[s].x+(n[s+1].x-n[s].x)*l,y:n[s].y+(n[s+1].y-n[s].y)*l})}return r}function ul(n,e,t){let i=t*e[e.length-1],r=0;for(;r<n.length-2&&e[r+1]<i;)r++;let s=(i-e[r])/Math.max(1e-9,e[r+1]-e[r]);return{x:n[r].x+(n[r+1].x-n[r].x)*s,y:n[r].y+(n[r+1].y-n[r].y)*s}}function Hb(n){let e=n.tract,t=e.scale,i=n.bodyParams.pharynx,r=ol(n),s=z=>r(0,z).y,o=z=>z/t>=7?z/t:7-(7-z/t)/i,a=(z,q)=>e.P(z,q),l=oh,c=n.frame(l),u=al(n,c,l),d=[...u.skinLower,...u.skinUpper],h=new hl(d,.08*t,(z,q,J)=>{let j=o(z),Z=j>=3.4&&j<=16.1?Wn(Tb,j)*t:1/0,Q=Math.min(q,Z),de=2.2+.4*Qt(2.5,3.5,j)*(1-Qt(17,18.5,j));return{F:q,Bk:J,Fs:Q,W:Wn(Mb,j)*t,xw:J+(Q-J)*Wn(Cb,j),E:q-Q,wf:Wn(Eb,j)*t,pf:de}}),f=a(-2.5,10.5),p=c.upperLip[c.upperLip.length-1].y,m=c.lowerLip[c.lowerLip.length-1].y,g=Db*t,y=(z,q,J,j)=>q>m&&q<p&&Math.abs(J)<g&&z>j.xw,S=[],x=(z,q,J)=>{for(let j of zb(z,q,J)){let Z=j.length/3,Q=new Float32Array(Z),de=new Float32Array(Z);for(let be=0;be<Z;be++)Q[be]=nh(t,i,j[3*be],j[3*be+1]),de[be]=ih(t,i,j[3*be],j[3*be+1]);S.push({a:new Float32Array(j),w:Q,c:de})}},w=[],A=1.4*t;for(let z=h.y0+.25*t;z<h.y1-.2*t;z+=A){let q=h.at(z);if(!q||q.W<.2*t)continue;Nb(q,Math.min(.6*q.W,3.6*t),w);let J=[],j=[],Z=w.length/2;for(let Q=0;Q<Z;Q++)J.push(w[2*Q],z,w[2*Q+1]);for(let Q=Z-2;Q>0;Q--)J.push(w[2*Q],z,-w[2*Q+1]);for(let Q=0;Q<J.length/3;Q++)j.push(!y(J[3*Q],z,J[3*Q+2],q));x(J,j,!0)}let v=.3*t;for(let z of[-3.6,-2.4,-1.2,1.2,2.4,3.6].map(q=>q*t)){let q=[],J=[];for(let j=h.y0+.1*t;j<=h.y1;j+=v){let Z=h.at(j);if(!Z||Math.abs(z)>.97*Z.W){x(q,J,!1),q=[],J=[];continue}let Q=lo(Z,z);q.push(Q,j,z),J.push(!y(Q,j,z,Z))}x(q,J,!1)}for(let z of[.5,.8].map(q=>q*Math.PI))for(let q of[1,-1]){let J=[],j=[];for(let Z=h.y0+.1*t;Z<=h.y1;Z+=v){let Q=h.at(Z);!Q||Q.W<.2*t||(J.push(Q.xw-(Q.xw-Q.Bk)*Math.pow(Math.abs(Math.cos(z)),2/Gn),Z,q*Q.W*Math.pow(Math.sin(z),2/Gn)),j.push(!0))}x(J,j,!1)}let E=[],b=[],_=(z,q,J,j,Z,Q=!1,de)=>{let be=new ui;Z(be),z.push({lines:be.lines,color:q,width:J,alpha:j,hot:Q,kind:de})},R=(z,q,J,j)=>{let Z=wn(q.map(([Q,de])=>r(Q,de)),4);Z.forEach((Q,de)=>{let be=h.at(Q.y);z.p(Q.x,Q.y,j*((be?Ob(be,Q.x):0)+J(de,Z.length)))}),z.end()};_(E,pe.blueDim,1.05,.9,z=>{for(let q of[1,-1]){R(z,[[-2.55,13.4],[-2.85,14.75],[-3.65,15.45],[-4.6,15.25],[-5.2,14.25],[-5.4,12.8],[-5.05,11.3],[-4.55,10.2],[-3.95,9.55],[-3.35,9.65],[-3,10.35]],(j,Z)=>(.25+1.2*Math.sin(Math.PI*j/(Z-1))**1.5)*t,q),R(z,[[-3.15,14.3],[-3.95,14.45],[-4.55,13.5],[-4.6,12.1],[-4.15,11.05]],()=>.55*t,q),R(z,[[-2.7,11.2],[-2.55,11.85],[-2.75,12.35]],()=>.35*t,q);let J=[];for(let j=0;j<=16;j++)J.push([-3.5+.6*Math.cos(j/16*Math.PI*2),12+.85*Math.sin(j/16*Math.PI*2)]);R(z,J,()=>.12*t,q)}},!1,"outer"),_(E,pe.blueMid,1,.8,z=>{for(let q of[1,-1]){for(let j=14.6;j>=11.3;j-=.15){let Z=s(j),Q=h.at(Z);if(!Q)continue;let de=q*(.3+1.05*(14.6-j)/3.3)*t;z.p(lo(Q,de),Z,de)}z.end();let J=[[7.95,11.05,.95],[7.4,11.15,1.45],[7.25,11.6,1.55],[7.55,12.1,1.35],[8.2,12.15,1]];for(let[j,Z,Q]of J)z.p(j*t,s(Z),q*Q*t);z.end()}},!1,"feature"),_(E,pe.blueMid,1,.9,z=>{for(let q of[1,-1])z.ellipse([8.05*t,s(10.98),q*.62*t],[.42*t,.04*t,0],[0,0,.26*t],16)},!1,"feature");let U=new hl(u.brain,.08*t,(z,q,J)=>({F:q,Bk:J,Fs:q,W:Wn(Pb,o(z))*t,xw:J+(q-J)*.48,E:0,wf:1,pf:2.3}));_(E,pe.blueMid,.85,.32,z=>{for(let q=U.y0+.6*t;q<U.y1-.15*t;q+=1.5*t){let J=U.at(q);if(J){for(let j=0;j<=48;j++){let Z=j/48*Math.PI*2,Q=Math.cos(Z),de=Math.sin(Z),be=Q>=0?J.pf:Gn,Re=Q>=0?J.xw+(J.Fs-J.xw)*Math.pow(Q,2/be):J.xw-(J.xw-J.Bk)*Math.pow(-Q,2/be);z.p(Re,q,Math.sign(de)*J.W*Math.pow(Math.abs(de),2/be))}z.end()}}for(let q of[.3,.7].map(J=>J*Math.PI))for(let J of[1,-1]){for(let j=U.y0;j<=U.y1;j+=.3*t){let Z=U.at(j);if(!Z)continue;let Q=Math.cos(q),de=Math.sin(q),be=Q>=0?Z.pf:Gn,Re=Q>=0?Z.xw+(Z.Fs-Z.xw)*Math.pow(Q,2/be):Z.xw-(Z.xw-Z.Bk)*Math.pow(-Q,2/be);z.p(Re,j,J*Z.W*Math.pow(de,2/be))}z.end()}},!1,"brain"),_(E,pe.blueDim,.9,.6,z=>{for(let q=0;q<9;q++){let J=-4.4+q*1.75;if(J>10.5)break;let j=sl(J)-2.25,Z=a(j,J+.08),Q=a(j,J+1.32),de=a(j+.8,0).x,be=.8*t,Re=1.05*t;for(let Ce of[Z.y,Q.y])z.ellipse([de,Ce,0],[be,0,0],[0,0,Re],24);for(let Ce of[.25,.75,1.25,1.75].map(nt=>nt*Math.PI))z.p(de+be*Math.cos(Ce),Z.y,Re*Math.sin(Ce)).p(de+be*Math.cos(Ce),Q.y,Re*Math.sin(Ce)).end();let Ie=(Z.y+Q.y)/2,De=de-2.15*t;z.ellipse([De,Ie,0],[.72*t,0,0],[0,0,.88*t],20);for(let Ce of[1,-1])z.p(de-.7*t,Ie,Ce*.55*t).p(De+.45*t,Ie,Ce*.72*t).end(),z.p(de-.5*t,Ie,Ce*.95*t).p(de-.9*t,Ie-.1*t,Ce*2.3*t).end();z.p(De-.72*t,Ie,0).p(De-1.8*t,Ie-.55*t,0).end()}},!1,"spine"),_(E,pe.blueDim,.85,.5,z=>{let q=a(-4.9,0).x;for(let J=-4.4;J<=11;J+=1.75)z.ellipse([q,a(0,J).y,0],[.42*t,0,0],[0,0,.6*t],16);for(let J of[1,-1])z.p(q,a(0,-4.6).y,J*.6*t).p(q,a(0,11.4).y,J*.6*t).end()},!1,"spine"),_(E,pe.blueDim,.9,.7,z=>{for(let q of[1,-1]){for(let J of u.nasal)z.p(J.x,J.y,q*1.2*t);z.end(!0);for(let J of u.turbinates){for(let j of J)z.p(j.x,j.y,q*.95*t);z.end()}}});let F=(z,q,J)=>{let j=[];for(let Z=0;Z<=60;Z++){let Q=J*Z/60;j.push({x:z-q*Math.pow(Q/J,1.85),y:Q})}return{pts:j,cum:rh(j)}},C=(z,q,J,j,Z,Q,de)=>{let be=F(q,J,j),Re=be.cum[be.cum.length-1],Ie=Z.reduce((Ce,nt)=>Ce+nt[0],0),De=.97*Re/(Ie*t);for(let Ce of[1,-1]){let nt=0;for(let[je,ut,ht]of Z){let qe=je*t*De,Xt=ut*t,ec=ht*t,Wi=(nt+qe/2)/Re;nt+=qe;let xi=ul(be.pts,be.cum,Wi),In=ul(be.pts,be.cum,Math.min(1,Wi+.01)),bi=ul(be.pts,be.cum,Math.max(0,Wi-.01)),_i=In.x-bi.x,br=In.y-bi.y,Vo=Math.hypot(_i,br)||1;_i/=Vo,br/=Vo;let tc=br,Ho=-_i,Wo=Q(xi.y/j),Go=(Pe,wt,_r=0)=>[xi.x+_i*Pe-tc*_r,Wo+de*wt,Ce*(xi.y+br*Pe-Ho*_r)];for(let[Pe,wt]of[[-.5,0],[-.5,.55],[-.38,1],[0,1.08],[.38,1],[.5,.55],[.5,0]])z.p(...Go(Pe*qe,wt*Xt));z.end(!0);for(let[Pe,wt]of[[-.45,.1],[.45,.1],[.45,.9],[-.45,.9]])z.p(...Go(Pe*qe,0,wt*ec));z.end(!0)}}},L=a(7.3,0).x,T=4.2*t,N=2.65*t;_(E,pe.blue,1,.8,z=>C(z,L,T,N,Bb,q=>(7.95+.3*q*q)*t,1),!1,"bone"),_(E,pe.blueMid,1,.6,z=>{for(let q of[0,2,4,5,6,7]){let J=u.palOral[q],j=Math.max(0,(L-J.x)/T),Z=(j>=1?N:N*Math.pow(j,1/1.85))-.45*t,Q=(8.95+.3*Math.min(1,Z/N)**2)*t;if(!(Z<.6*t||J.y<Q+.15*t)){for(let de=0;de<=20;de++){let be=Z*(de/10-1);z.p(J.x,Q+(J.y-Q)*Math.pow(1-Math.pow(Math.abs(be)/Z,2.4),.7),be)}z.end()}}});let P=(z,q,J)=>{let j=a(z,q);return[j.x,j.y,J*t]},B=(z,q,J)=>{let j=q.map(([Z,Q,de])=>P(Z,Q,J*de));for(let Z=0;Z<j.length-1;Z++){let Q=j[Math.max(0,Z-1)],de=j[Z],be=j[Z+1],Re=j[Math.min(j.length-1,Z+2)];for(let Ie=0;Ie<4;Ie++){let De=Ie/4,Ce=De*De,nt=Ce*De,je=(ut,ht,qe,Xt)=>.5*(2*ht+(-ut+qe)*De+(2*ut-5*ht+4*qe-Xt)*Ce+(-ut+3*ht-3*qe+Xt)*nt);z.p(je(Q[0],de[0],be[0],Re[0]),je(Q[1],de[1],be[1],Re[1]),je(Q[2],de[2],be[2],Re[2]))}}z.p(...j[j.length-1]),z.end()};_(b,pe.red,1.25,.9,z=>{for(let q of[1,-1]){B(z,[[6.4,4.6,0],[5.6,4.45,1.5],[4.5,4.4,2.6],[3.2,4.5,3.5],[1.8,4.85,4.15],[.4,5.6,4.6],[-.55,6.6,4.85],[-.9,7.6,4.9],[-1.45,8.9,4.95],[-1.9,9.7,5],[-2.15,10.2,5]],q),B(z,[[-1.8,10.25,4.95],[-.9,9.4,4.85],[.15,10.1,4.6],[.6,8.9,4.35],[1.1,7.7,4],[1.9,7.2,3.55]],q);let J=P(-2.5,10.5,q*4.95);z.ellipse(J,[.45*t,0,0],[0,.12*t,.85*t],16)}}),_(b,pe.red,1,.55,z=>{for(let q of[1,-1]){B(z,[[1.9,7.2,3.55],[3,7.15,3.15],[4.3,7.1,2.6],[5.4,7.05,1.85],[6.2,7.05,1.05],[6.72,7.15,0]],q);for(let[J,j,Z,Q,de]of[[3,3.15,3.2,4.5,3.5],[5.4,1.85,5.6,4.45,1.5],[1.9,3.55,1.8,4.85,4.15]])B(z,[[J,7.15,j],[(J+Z)/2,5.9,(j+de)/2+.15],[Z,Q,de]],q)}});let I=new ui;B(I,[[7.25,6.75,0],[7.4,5.4,0],[6.4,4.6,0],[5.6,5,0],[5.9,6.2,0],[6.45,6.55,0]],1);let M=I.lines[0],O=a(6.98,0).x,V=4*t,K=2.5*t;_(b,pe.blue,1,.8,z=>C(z,O,V,K,Lb,q=>(7.75+.45*Math.pow(q,1.5))*t,-1));let ee=r(6.15,15.35),se=new H(.3*t,(h.y0+h.y1)/2,0);return{model:n,head:h,condyle:f,lipHalf:g,lipTop:p,lipBottom:m,center:se,shell:S,fixed:E,jaw:b,chin:M,eyes:[[ee.x,ee.y,3.15*t],[ee.x,ee.y,-3.15*t]],eyeR:1.05*t}}function eh(n,e,t,i){let r=n-t.x,s=e-t.y,o=Math.cos(i),a=Math.sin(i);return[t.x+r*o-s*a,t.y+r*a+s*o]}function th(n,e,t){let i=0,r=1/0;for(let s=0;s<e.length;s++){let o=Math.abs(e[s]-t);o<r&&(r=o,i=s)}return n[i]??0}var Qt,Tp,Mb,Tb,Eb,Cb,Rp,Rb,Pb,Ib,Fb,Bb,Lb,Db,Gn,Pp,hl,ui,Ub,kb,rh,Wb,oh,Ip,sh,Ep,Cp,Xr,Bp=xe(()=>{rr();Bu();Wr();Nu();Qa();qu();ju();Mp();Ku();Qt=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Tp=n=>Math.max(0,Math.min(1,n));Mb=[[-4.6,5.3],[0,5.4],[2.5,5.5],[4.5,5.25],[6.5,5.5],[8.5,6.1],[10.5,6.6],[12.5,7],[15,7.3],[17.5,7.65],[19.5,7.4],[21,6.5],[22.2,4.6],[23,1]],Tb=[[3.4,5.9],[4.6,6.2],[5.7,6.15],[6.5,6.2],[8,6.35],[9.5,6.35],[10.6,6.55],[11.6,6.75],[12.6,6.9],[13.9,7.15],[15,7.45],[16.1,7.95]],Eb=[[3.4,2],[4.6,2.2],[5.7,2.4],[6.5,2.6],[10.6,1.7],[11,1.75],[11.65,1.2],[12.6,.95],[13.9,.75],[15,.9],[16.1,1.6]],Cb=[[-4.6,.5],[3,.5],[6,.42],[12,.42],[16,.45],[23,.45]],Rp=[[-3,8.5],[-1.6,8],[-.6,6.4],[1.2,4.6],[3.5,3.6],[5.3,3],[7.3,3.3],[8.6,4.4]],Rb=[[6,-.6],[7.4,-.8],[9.6,-1.9],[10.6,-2.5],[12,-2.6]],Pb=[[12.3,4],[13,5.6],[14.5,6.4],[16.5,6.9],[18.5,6.6],[20,5.4],[21,3.6],[21.45,.5]],Ib=[[0,1.5],[.15,1.9],[.35,2.35],[.6,2.45],[.8,2.2],[.92,1.5],[1,.55]],Fb=[[0,1.3],[.35,1.1],[.7,.9],[.9,.55],[1,.25]],Bb=[[.85,1.05,.7],[.68,.95,.65],[.78,1.1,.8],[.7,.85,.9],[.68,.8,.9],[1,.75,1.1],[.92,.7,1.05]],Lb=[[.54,.9,.6],[.6,.92,.62],[.7,1,.75],[.7,.85,.8],[.72,.8,.85],[1.1,.72,1.05],[1.05,.7,1]],Db=3,Gn=2.2,Pp=n=>Math.abs(n)<1?(1-n*n)**2:0;hl=class{constructor(e,t,i){this.dy=t;let r=1/0,s=-1/0;for(let o of e)r=Math.min(r,o.y),s=Math.max(s,o.y);this.y0=r,this.y1=s;for(let o=r;o<=s;o+=t){let a=-1/0,l=1/0;for(let c=0;c<e.length-1;c++){let u=e[c],d=e[c+1];if(u.y>o==d.y>o)continue;let h=u.x+(d.x-u.x)*(o-u.y)/(d.y-u.y);a=Math.max(a,h),l=Math.min(l,h)}this.rows.push(a>l?i(o,a,l):null)}}dy;rows=[];y0;y1;at(e){let t=(e-this.y0)/this.dy,i=Math.floor(t);if(i<0||i>=this.rows.length-1)return null;let r=this.rows[i],s=this.rows[i+1];if(!r||!s)return r??s;let o=t-i,a=(l,c)=>l+(c-l)*o;return{F:a(r.F,s.F),Bk:a(r.Bk,s.Bk),Fs:a(r.Fs,s.Fs),W:a(r.W,s.W),xw:a(r.xw,s.xw),E:a(r.E,s.E),wf:a(r.wf,s.wf),pf:a(r.pf,s.pf)}}},ui=class{lines=[];cur=[];p(e,t,i){return this.cur.push(e,t,i),this}end(e=!1){e&&this.cur.length>=3&&this.cur.push(this.cur[0],this.cur[1],this.cur[2]),this.cur.length>=6&&this.lines.push(new Float32Array(this.cur)),this.cur=[]}ellipse(e,t,i,r=24,s=0,o=Math.PI*2){for(let a=0;a<=r;a++){let l=s+(o-s)*a/r,c=Math.cos(l),u=Math.sin(l);this.p(e[0]+t[0]*c+i[0]*u,e[1]+t[1]*c+i[1]*u,e[2]+t[2]*c+i[2]*u)}this.end()}};Ub=1.7,kb=.55;rh=n=>{let e=[0];for(let t=1;t<n.length;t++)e.push(e[t-1]+Math.hypot(n[t].x-n[t-1].x,n[t].y-n[t-1].y));return e};Wb=[.09,.06,.03],oh={...to,jaw:0,lipAp:0,labiodental:0},Ip={inner:1,bone:1,outline:1,shell:1,features:1,lipSkin:!0,mounted:!1,fade:null},sh=class{scene=new Gs;camera=new Di(24,1,5,2e3);beams=new ro;rest=null;w=1;h=1;compact=!1;centred=!1;drawing={...Ip};facing=1;gazeAtCamera=!1;clock=0;gaze=new so;face=new qr;eye=new H;turn=new an;euler=new kn;strobe=0;tmp=new io;particles=[];echoes=[];lastEcho=-1;sparkSeed=7;k=1;ring={n:0,s:new Float64Array(80),cx:new Float64Array(80),cy:new Float64Array(80),ux:new Float64Array(80),uy:new Float64Array(80),a:new Float64Array(80),b:new Float64Array(80)};v3=new H;right=new H;toHead=new Je;caliper=null;constructor(){this.scene.add(this.beams.group),this.scene.fog=new Ws(0,50,100);for(let e=0;e<200;e++)this.particles.push({s:Math.random()*17,u:Math.random()*2-1,v:Math.random()*2-1,life:Math.random(),px:NaN,py:NaN,pz:NaN})}get headGroup(){return this.beams.group}headShape(e){let t=this.restFor(e).head;return{y0:t.y0,y1:t.y1,at:i=>t.at(i)}}skinAt(e,t,i){let r=this.restFor(e),s=r.head.at(t);if(!s)return null;let o=e.tract.scale,a=e.bodyParams.pharynx,l=A=>{let v=Math.min(Math.PI,Math.abs(i)),E=i<0?-1:1;if(v<=Math.PI/2){let b=A.W*Math.pow(Math.sin(v),2/A.pf);return{x:lo(A,b),z:E*b}}return{x:A.xw-(A.xw-A.Bk)*Math.pow(Math.abs(Math.cos(v)),2/Gn),z:E*A.W*Math.pow(Math.sin(v),2/Gn)}},c=l(s),u=t/o>=7?t/o:7-(7-t/o)/a,d=c.x/o,h=Qt(-3.6,-2.2,d);if(h<=0||u>11)return{...c,face:0};let f=Math.min(d,7.5-8.1*Math.pow(Math.min(1,Math.abs(c.z)/o/5),1.6)),p=Wn(Rp,Math.min(8.6,f)),m=1.6-1.25*Qt(1,6,f),g=Qt(p-.25,p-.25+m,u);if(g>=1)return{...c,face:h};let y=2.3,S=(u>y?y>=7?y:7-(7-y)*a:u)*o,x=l(r.head.at(u>y?S:t)??s),w=1-h*(1-g);return{x:x.x+(c.x-x.x)*w,z:x.z+(c.z-x.z)*w,face:h*g}}skinTurn(e,t,i,r){let s=this.restFor(e).head.at(t);if(!s)return Math.atan2(r,i);let o=Math.min(1,Math.abs(r)/s.W);return(r<0?-1:1)*(i>=s.xw?Math.asin(Math.pow(o,s.pf/2)):Math.PI-Math.asin(Math.pow(o,Gn/2)))}skinWeights(e,t,i){let r=e.tract.scale,s=e.bodyParams.pharynx;return{jaw:nh(r,s,t,i),cheek:ih(r,s,t,i)}}skinNow(e,t,i,r,s,o){let a=this.restFor(e),l=e.tract.scale,c=oo(e,t.jaw),u=a.condyle;for(let d=0;d<r.length;d++){let h=i[3*d+2],[f,p]=Qu(l,s[d],h,this.face.puff),[m,g]=r[d]?eh(i[3*d]+f,i[3*d+1],u,c*r[d]):[i[3*d]+f,i[3*d+1]];o[3*d]=m,o[3*d+1]=g,o[3*d+2]=h+p}}lipBox(e){let t=this.restFor(e);return{bottom:t.lipBottom,top:t.lipTop,half:t.lipHalf}}lipEdges(e,t=oh,i=24){let r=this.restFor(e),{pt:s,Wm:o,open:a}=this.lipPatch(r,e,e.frame(t),t,oo(e,t.jaw)),l=new Float32Array(3*(i+1)),c=new Float32Array(3*(i+1));for(let u=0;u<=i;u++){let d=-o+2*o*u/i;l.set(s(!0,0,d),3*u),c.set(a&&u>0&&u<i?s(!1,0,d):l.subarray(3*u,3*u+3),3*u)}return{upper:l,lower:c}}pivot(e){return this.pivotOf(this.restFor(e),e.tract.scale,new H)}pivotOf(e,t,i){return i.set(-2.4*t,e.head.y0+.42*(e.condyle.y-e.head.y0),0)}dispose(){this.beams.dispose()}resetMotion(){this.face=new qr,this.echoes=[],this.lastEcho=-1,this.strobe=0;for(let e of this.particles)e.px=NaN}resize(e,t){this.w=e,this.h=t,this.compact=e<560,this.camera.aspect=e/t,this.compact||this.centred?this.camera.clearViewOffset():this.camera.setViewOffset(e,t,.1*e,0,e,t),this.camera.updateProjectionMatrix(),this.beams.setResolution(e,t);for(let i of this.particles)i.px=NaN}poses(e){let t=this.restFor(e),i=Math.tan(this.camera.fov*Math.PI/360),r=1.1*Math.max(15.2/i,11/(i*Math.max(.3,this.camera.aspect))),s=t.center.clone(),o=this.facing>0?.62:Math.PI-.62,a=.2;return{target:s,home:s.clone().add(new H(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(r)),side:s.clone().add(new H(0,0,this.facing*r))}}restFor(e){return(!this.rest||this.rest.model!==e)&&(this.rest=Hb(e)),this.rest}project(e,t,i,r=this.camera){let s=this.v3.set(e,t,i).applyMatrix4(this.beams.group.matrixWorld).project(r);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}pxPerCmAt(e,t,i,r=this.camera){let s=this.right.setFromMatrixColumn(r.matrixWorld,0).transformDirection(this.toHead.copy(this.beams.group.matrixWorld).invert()),[o,a]=this.project(e,t,i,r),[l,c]=this.project(e+s.x,t+s.y,i+s.z,r);return Math.hypot(l-o,c-a)}crown(e){let t=this.restFor(e),i=e.tract.scale,r=t.head.at(t.head.y1-1.2*i),s=r?(r.F+r.Bk)/2:t.center.x,[o,a]=this.project(s,t.head.y1,0);return{x:o,y:a,cmPx:this.pxPerCmAt(s,t.head.y1,0)}}faceView(e,t,i,r=this.camera){let s=Ju(e,t,i).find(o=>o.id==="lips").pos;return{handles:Ju,X:o=>this.project(o.x,o.y,0,r)[0],Y:o=>this.project(o.x,o.y,0,r)[1],pxPerCm:this.pxPerCmAt(s.x,s.y,0,r)}}update(e,t,i,r,s,o){this.clock+=o;let a=this.restFor(e),l=e.tract.scale,c=this.face;this.headPose(a,l);let u=oo(e,i.jaw),d=a.condyle,h=this.beams,f=this.camera.position.distanceTo(a.center),p=this.scene.fog;p.near=f-3*l,p.far=f+30*l,h.begin();let m=(P,B=0)=>{let I=new Float32Array(P.length*3);return P.forEach((M,O)=>{I[3*O]=M.x,I[3*O+1]=M.y,I[3*O+2]=B}),I},g=this.v3.copy(this.eye).sub(a.center).normalize(),y=Qt(.25,.8,Math.abs(g.z)),S=.22+.78*y,x=.45+.55*y,w=(P,B,I,M={},O=S)=>h.line(m(P),P.length,B,I,{...M,alpha:(M.alpha??1)*O}),A=(P,B,I)=>I===0?[P,B]:eh(P,B,d,I);this.k=l;let v=this.drawing,E=v.parts?.pop,b=E??Math.min(1.35,1+.45*Math.max(0,v.features-1));h.fade=v.fade;for(let P of a.fixed){let B=P.kind==="feature";h.gain=B?v.features:P.kind==="bone"?v.bone:P.kind==="outer"?v.parts?.ears??1:P.kind==="brain"?v.parts?.brain??v.inner:P.kind==="spine"?v.parts?.spine??v.inner:v.inner;let I=B&&v.features>1?pe.blue:P.color;for(let M of P.lines)h.line(M,M.length/3,I,B?P.width*b:P.width,{alpha:P.alpha,hot:P.hot})}h.gain=v.bone;for(let P of a.jaw)for(let B of P.lines){let I=this.tmp.reset();for(let M=0;M<B.length;M+=3){let[O,V]=A(B[M],B[M+1],u);I.p(O,V,B[M+2])}h.poly(I,P.color,P.width,{alpha:P.alpha,hot:P.hot})}h.gain=v.shell;for(let P of v.shell>0?a.shell:[]){let B=this.tmp.reset();for(let I=0;I<P.w.length;I++){let M=P.a[3*I+2],[O,V]=Qu(l,P.c[I],M,c.puff),[K,ee]=A(P.a[3*I]+O,P.a[3*I+1],u*P.w[I]);B.p(K,ee,M+V)}h.poly(B,pe.blueDim,.85,{alpha:.42})}let _=al(e,t,i);if(h.gain=v.parts?.skull??v.inner,w(_.inset,pe.blueDim,.9,{alpha:.5}),w(_.skull,pe.blueDim,.9,{close:!0,alpha:.6}),h.gain=v.parts?.brain??v.inner,w(_.brain,pe.blueMid,1,{close:!0,alpha:.75}),w(_.sulcus,pe.blueDim,.9),h.gain=v.inner,w(_.nasal,pe.blueMid,1,{close:!0}),w(_.palOral,pe.blueMid,1.1),w(_.palNasal,pe.blueMid,1.1),h.gain=v.outline,w(_.skinLower,pe.blue,1.5),w(_.skinUpper,pe.blue,1.5),h.gain=v.inner,w(_.outerWall,pe.blue,1.4,{hot:!0}),w(t.inner,pe.blue,1.3,{alpha:.9}),w(_.glottisWall,pe.blue,1.2,{alpha:.8}),h.gain=v.features,this.eyes(a,o,b),E){let P=O=>ol(e)(0,O).y,B=P(10.9),I=P(15),M=[];for(let O of _.skinUpper)if(O.y>=B&&O.y<=I)M.push(O);else if(M.length)break;M.length>1&&h.line(m(M),M.length,pe.blue,1.4*b)}h.gain=v.inner,this.airway(e,t,r,s,l),this.velum(t,l),this.epiglottis(t,l,x),this.larynx(e,t,i,r,l,o,a.head.y0,S);let R=m(t.tongue),U=(P,B)=>m(Ja(P.map(I=>[I.x,I.y]),B).map(([I,M])=>({x:I,y:M}))),F=U(t.upperLip,2),C=U(t.lowerLip,2);h.gain=v.features;let L=this.lips(a,e,t,i,u,b),T=a.chin,N=new Float32Array(T.length);for(let P=0;P<T.length;P+=3){let[B,I]=A(T[P],T[P+1],u);N[P]=B,N[P+1]=I}if(r&&this.clock-this.lastEcho>=.028){this.lastEcho=this.clock;let P=[{a:R,color:pe.green},{a:N,color:pe.red},{a:F,color:pe.pink},{a:C,color:pe.pink}];for(L&&P.push({a:L,color:pe.pink}),this.echoes.push({t:this.clock,lines:P});this.echoes.length&&this.clock-this.echoes[0].t>.12;)this.echoes.shift()}h.gain=v.inner,r&&Wb.forEach((P,B)=>{let I=this.nearestEcho(this.clock-P);if(I)for(let M of I.lines)h.line(M.a,M.a.length/3,M.color,1,{alpha:(.1+.07*B)*x})}),this.tongue(t,i,l),h.line(R,t.tongue.length,pe.green,1.6,{hot:!0,alpha:x}),h.gain=v.bone,h.line(N,N.length/3,pe.red,1.5,{hot:!0,alpha:x}),h.gain=1,h.line(F,F.length/3,pe.pink,1.5,{hot:!0,alpha:x}),h.line(C,C.length/3,pe.pink,1.5,{hot:!0,alpha:x}),h.gain=v.inner,w(Ja(t.velum.map(P=>[P.x,P.y]),3).map(([P,B])=>({x:P,y:B})),pe.white,1.25,{alpha:.92},x),s.particles&&r&&this.drawParticles(e,t,r,o),r&&this.drawTurbulence(e,t,r),this.caliper=null,h.gain=1,s.calipers&&this.drawCaliper(t),h.end()}nearestEcho(e){let t=null,i=.016;for(let r of this.echoes){let s=Math.abs(r.t-e);s<i&&(i=s,t=r)}return t}headPose(e,t){let i=this.beams.group,r=this.pivotOf(e,t,this.v3);this.drawing.mounted?this.turn.identity():this.turn.setFromEuler(this.euler.set(this.face.tilt,0,this.face.nod)),i.quaternion.copy(this.turn),i.position.copy(r).sub(r.applyQuaternion(this.turn)),i.updateMatrixWorld(!0),this.eye.copy(this.camera.position),i.worldToLocal(this.eye)}eyes(e,t,i=1){let r=this.gaze,s=this.face,o=this.eye,a;if(this.gazeAtCamera){let[p,m]=e.eyes,g=o.x-(p[0]+m[0])/2,y=o.y-(p[1]+m[1])/2,S=o.z-(p[2]+m[2])/2,x=(w,A)=>Math.max(-A,Math.min(A,w));a={pitch:x(Math.atan2(y,Math.hypot(g,S)),.55),yaw:x(Math.atan2(S,g),.9)}}r.update(this.clock,t,a);let l=e.eyeR,c=r.pitch+(a?0:1.3*s.lookUp),u=[Math.cos(c)*Math.cos(r.yaw),Math.sin(c),Math.cos(c)*Math.sin(r.yaw)],d=p=>{let m=Math.abs(p[1])>.9?[1,0,0]:[0,1,0],g=Cp(Ep(m,p));return[g,Ep(p,g)]},h=1-Qt(.4,.9,s.lid),f=Math.max(0,s.brow);for(let p of e.eyes){let m=Cp([o.x-p[0],o.y-p[1],o.z-p[2]]),[g,y]=d(m),S=new ui;S.ellipse(p,Xr(g,l),Xr(y,l),36);let[x,w]=d(u),A=[p[0]+u[0]*l*.86,p[1]+u[1]*l*.86,p[2]+u[2]*l*.86];S.ellipse(A,Xr(x,l*.5),Xr(w,l*.5),24);let v=[p[0]+u[0]*l*.97,p[1]+u[1]*l*.97,p[2]+u[2]*l*.97];S.ellipse(v,Xr(x,l*.2),Xr(w,l*.2),14);let E=Math.sign(p[2]),b=(L,T,N)=>L*(1-T*T)+.06*T*E*N,_=L=>{for(let T=0;T<=16;T++){let N=-1+T/8,P=E*N*.95,B=b(-.36,N,-1),I=L?b(.5+.2*f,N,1)*(1-s.lid)+(B+.03)*s.lid:B;S.p(p[0]+1.04*l*Math.cos(I)*Math.cos(P),p[1]+1.04*l*Math.sin(I),p[2]+1.04*l*Math.cos(I)*Math.sin(P))}S.end()};_(!0),_(!1);let R=.3*s.brow,U=.28*Math.max(0,-s.brow),F=.22*s.lid*f;for(let L=0;L<=12;L++){let T=-1+L/6,N=E*(.15+T*.62),P=(1-T)/2,B=.82+.12*(1-T*T)-.06*T+R+(F-U)*P;S.p(p[0]+1.32*l*Math.cos(B)*Math.cos(N),p[1]+1.32*l*Math.sin(B),p[2]+1.32*l*Math.cos(B)*Math.sin(N))}S.end();let C=[[pe.blueMid,1,.35],[pe.blue,1,.9*h],[pe.blue,1,.7*h],[pe.blue,1.25,.95],[pe.blue,1.05,.75],[pe.blueMid,1.3,.8]];S.lines.forEach((L,T)=>this.beams.line(L,L.length/3,C[T][0],C[T][1]*i,{alpha:C[T][2]}))}}lips(e,t,i,r,s,o=1){let a=t.tract.scale,l=this.beams,c=this.tmp,{pt:u,Wm:d,Wl:h,open:f}=this.lipPatch(e,t,i,r,s),p=(y,S,x,w,A)=>{c.reset();for(let v=0;v<=A;v++){let E=x+(w-x)*v/A;c.p(...u(y,S(E),E))}return c},m=[.66,.88];for(let y of[!0,!1]){for(let w of this.drawing.lipSkin?m:[])l.poly(p(y,()=>w,-h,h,24),pe.blueDim,.85,{alpha:.42});for(let w of this.drawing.lipSkin?[-.8,-.5,.5,.8].map(A=>A*h):[]){c.reset();for(let A=0;A<=8;A++)c.p(...u(y,.45+.55*A/8,w));l.poly(c,pe.blueDim,.85,{alpha:.42})}let S=Math.min(h,d+.3*a),x=w=>{let A=Math.sqrt(Math.max(0,1-(w/S)**2)),v=y?-.07*Math.exp(-((w/(.32*a))**2))+.05*Math.exp(-(((Math.abs(w)-.55*a)/(.3*a))**2)):0;return Math.max(0,(y?.42:.45)*A+v*A)};l.poly(p(y,x,-S,S,28),pe.pink,1.3*o,{alpha:.95}),l.poly(p(y,w=>.45*x(w),-S,S,28),pe.pink,1*o,{alpha:.45})}for(let y of[1,-1])l.poly(p(!0,()=>0,y*d,y*h,6),pe.pink,1*o,{alpha:.6});let g=24;c.reset();for(let y=0;y<=g;y++)c.p(...u(!0,0,-d+2*d*y/g));if(f)for(let y=g-1;y>0;y--)c.p(...u(!1,0,-d+2*d*y/g));return l.poly(c,pe.pink,this.drawing.parts?.pop?2.1*o:2.1,{hot:!0,close:f}),f?c.a.slice(0,c.n*3):null}lipPatch(e,t,i,r,s){let o=t.tract.scale,a=e.condyle,l=e.head,c=t.bodyParams.pharynx,u=e.lipHalf,d=Math.max(.3*o,(1.1+(t.bodyParams.lipWidth-1.1)*Tp(r.lipWidth))*o/2),h=i.upperLip.slice(6),f=i.lowerLip.slice(6).map(U=>Ka(U,a,-s)),p=rh(h),m=rh(f),g=h[0],y=f[0],S=(g.y+y.y)/2,x=(U,F)=>{let C=l.at(U);return C?lo(C,F,!0):0},w=g.x-x(g.y,0),A=y.x-x(y.y,0),v=(w+A)/2,E=h[h.length-1].y,b=f[f.length-1].y,_=(U,F,C)=>{let L=Math.sqrt(Math.max(0,1-(C/d)**2)),T=ul(U?h:f,U?p:m,F),N=U?g:y,P=U?E:b,B=S+(N.y-S)*L,I=P-N.y,M=B+(T.y-N.y)*(P-B)/(Math.abs(I)<1e-4?1e-4:I),O=Math.pow(Math.max(0,1-(C/u)**2),1.5),V=T.x-x(T.y,0)+(v-(U?w:A))*(1-L)*(1-F),K=x(M,C)+V*O,ee=U?.5*(1-L)*(1-F):.5*(1+L)+.5*(1-L)*F,se=ee+(nh(o,c,K,M)-ee)*Qt(d,u,Math.abs(C)),[z,q]=Qu(o,ih(o,c,K,M),C,this.face.puff),[J,j]=se?eh(K+z,M,a,s*se):[K+z,M];return[J,j,C+q]},R=i.upperLip[6].y-i.lowerLip[6].y>.02*o;return{pt:_,Wm:d,Wl:u,open:R}}tongue(e,t,i){let r=e.tongue,s=0,o=1/0;r.forEach((f,p)=>{let m=(f.x-e.tip.x)**2+(f.y-e.tip.y)**2;m<o&&(o=m,s=p)});let a=22,l=Vb(r.slice(0,s+1),a),c=Tp(t.lateral),u=l.map((f,p)=>{let m=l[Math.max(0,p-1)],g=l[Math.min(a-1,p+1)],y=g.x-m.x,S=g.y-m.y,x=Math.hypot(y,S)||1;y/=x,S/=x;let w=p/(a-1);return{p:f,nx:-S,ny:y,W:Wn(Ib,w)*i,h:(Wn(Fb,w)+.8*c*Qt(.45,.8,w))*i}}),d=(f,p)=>{let m=f.h*(1-Math.cos(p));return[f.p.x-f.nx*m,f.p.y-f.ny*m,f.W*Math.sin(p)]},h=this.tmp;for(let f=1;f<a-1;f+=2){h.reset();for(let p=0;p<=12;p++)h.p(...d(u[f],-Math.PI/2+Math.PI*p/12));this.beams.poly(h,pe.green,1,{alpha:.5})}for(let f of[-Math.PI/2,-Math.PI/4,Math.PI/4,Math.PI/2]){h.reset();for(let p of u)h.p(...d(p,f));this.beams.poly(h,pe.green,Math.abs(f)>1?1.25:1,{alpha:Math.abs(f)>1?.8:.45})}}airway(e,t,i,r,s){let o=t.grid,a=this.ring;if(a.n=0,o.length<2)return;let l=i?e.nodeS(i.t.phLen,i.t.orLen):null,c=r.pressure&&i&&l&&l.length===i.t.pressureRms.length,u=-1,d=0;for(let m=0;m<o.length&&a.n<a.s.length;m++){let g=o[m],y=g.outer.x-g.inner.x,S=g.outer.y-g.inner.y,x=Math.hypot(y,S);x>1e-4&&(u=y/x,d=S/x);let w=g.d/2,A=a.n++;a.s[A]=g.s,a.cx[A]=g.outer.x-u*w,a.cy[A]=g.outer.y-d*w,a.ux[A]=u,a.uy[A]=d,a.a[A]=w,a.b[A]=g.d>.01?Math.min(3.5*s,2*g.area/(Math.PI*g.d)):0}let h=this.tmp,f=this.eye;for(let m=0;m<a.n;m+=2){h.reset();for(let A=0;A<=24;A++){let v=A/24*Math.PI*2,E=Math.cos(v)*a.a[m],b=Math.sin(v)*a.b[m];h.p(a.cx[m]+a.ux[m]*E,a.cy[m]+a.uy[m]*E,b)}let g=f.x-a.cx[m],y=f.y-a.cy[m],S=f.z,x=Math.abs(a.uy[m]*g-a.ux[m]*y)/(Math.hypot(g,y,S)||1),w=1-.65*x*x;if(c){let A=Math.pow(Ou(th(i.t.pressureRms,l,a.s[m])),.85);this.beams.poly(h,Du(A),.85,{alpha:(.25+.65*A)*w})}else this.beams.poly(h,pe.blueDim,.85,{alpha:(r.grid?.8:.45)*w})}for(let m of[1,-1]){h.reset();for(let g=0;g<a.n;g++)h.p(a.cx[g],a.cy[g],m*a.b[g]);this.beams.poly(h,pe.blue,1,{alpha:.55})}let p=t.glottis;for(let m of[.3,.65]){let g=p.x+(a.cx[0]-p.x)*m,y=p.y+(a.cy[0]-p.y)*m,S=(.55+.25*m)*s;h.reset();for(let x=0;x<=20;x++)h.p(g+S*Math.cos(x/20*Math.PI*2),y,S*Math.sin(x/20*Math.PI*2));this.beams.poly(h,pe.blueDim,.9,{alpha:.6})}}airPoint(e,t,i,r){let s=this.ring;if(s.n<2)return null;if(t<=s.s[0]){let h=Math.max(0,t/Math.max(.01,s.s[0])),f=e.glottis;return[f.x+(s.cx[0]-f.x)*h+i*.3*this.k,f.y+(s.cy[0]-f.y)*h,r*.45*this.k]}let o=0,a=s.n-1;if(t>=s.s[a])return null;for(;a-o>1;){let h=o+a>>1;s.s[h]<=t?o=h:a=h}let l=(t-s.s[o])/Math.max(1e-6,s.s[a]-s.s[o]),c=h=>h[o]+(h[a]-h[o])*l,u=c(s.a)*i*.82,d=c(s.b)*r*.82;return[c(s.cx)+c(s.ux)*u,c(s.cy)+c(s.uy)*u,d]}drawParticles(e,t,i,r){let s=i.t,o=e.nodeS(s.phLen,s.orLen),a=new Float32Array(s.phAreas.length+s.orAreas.length);a.set(s.phAreas,0),a.set(s.orAreas,s.phAreas.length);let l=t.lipS;for(let c of this.particles){let u=th(s.flow,o,c.s),d=Math.max(.05,th(a,o,c.s)),h=u/d,f=Math.sign(h)*2.2*Math.log1p(Math.abs(h)/30);if(c.s+=f*r,c.life-=r*.25,(c.s>l||c.s<0||c.life<=0||Math.abs(h)<3)&&!(Math.abs(h)<3&&c.life>0)){c.s=Math.random()*.8,c.u=Math.random()*2-1,c.v=Math.random()*2-1,c.life=.6+Math.random()*.8,c.px=NaN;continue}let p=this.airPoint(t,c.s,c.u,c.v);if(p){if(Number.isFinite(c.px)){let m=Math.min(2,Math.floor(Math.min(1,Math.abs(f)/6)*Math.min(1,c.life)*3));this.beams.seg(c.px,c.py,c.pz,p[0],p[1],p[2],"#ffe2a8",1.05,.16+.2*m)}[c.px,c.py,c.pz]=p}}}drawTurbulence(e,t,i){let r=i.t;if(!(r.noiseLevel>1)||r.noiseNode<0)return;let s=e.branchS(r.noiseNode,r.phLen,r.orLen);if(s<0)return;let o=Math.min(1,Math.log10(r.noiseLevel)/3.2);if(o<=.05)return;let a=this.sparkSeed=this.sparkSeed*16807%2147483647,l=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<40;c++){let u=this.airPoint(t,s+.2+l()*1.2,l()*2-1,l()*2-1);if(!u)continue;let d=.02+l()*.05;this.beams.seg(u[0]-d,u[1],u[2],u[0]+d,u[1],u[2],"#f4fbff",1.6,.15+.7*o*l())}}drawCaliper(e){let t=this.ring,i=-1,r=1/0;for(let a=2;a<e.grid.length-1;a++)e.grid[a].area<r&&(r=e.grid[a].area,i=a);if(i<0||r>=1.2||i>=t.n)return;let s=this.tmp.reset();for(let a=0;a<=24;a++){let l=a/24*Math.PI*2,c=Math.cos(l)*t.a[i],u=Math.sin(l)*t.b[i];s.p(t.cx[i]+t.ux[i]*c,t.cy[i]+t.uy[i]*c,u)}this.beams.poly(s,pe.white,1.3,{hot:!0});let o=e.grid[i];this.caliper={x:o.outer.x,y:o.outer.y,z:0,area:r}}velum(e,t){let i=e.velum,r=Math.floor(i.length/2)-1,s=[];for(let l=0;l<=r;l++){let c=i[l],u=i[i.length-1-l],d=c.x-u.x,h=c.y-u.y,f=Math.hypot(d,h)||1;d/=f,h/=f;let p=l/r;s.push({x:(c.x+u.x)/2,y:(c.y+u.y)/2,nx:d,ny:h,W:(1.95-1.5*Math.pow(p,1.5))*t,droop:.45*t*p})}let o=(l,c)=>{let u=.12*t*(1-c*c)-l.droop*c*c;return[l.x+l.nx*u,l.y+l.ny*u,l.W*c]},a=this.tmp;for(let l of[1,3,5,7,9].filter(c=>c<=r)){a.reset();for(let c=0;c<=12;c++)a.p(...o(s[l],-1+c/6));this.beams.poly(a,pe.white,1,{alpha:.5})}for(let l of[-1,1]){a.reset();for(let c of s)a.p(...o(c,l));this.beams.poly(a,pe.white,1,{alpha:.65})}}epiglottis(e,t,i){let[r,s]=e.epiglottis,o=s.x-r.x,a=s.y-r.y,l=Math.hypot(o,a)||1;o/=l,a/=l;let c={x:-a,y:o},u=f=>(.22+.9*Math.pow(Math.sin(f*Math.PI/2),1.3))*t,d=this.tmp.reset(),h=10;for(let f=0;f<=h;f++){let p=f/h,m=u(p),g=.28*t*(m/(1.12*t));d.p(r.x+o*l*p+c.x*g,r.y+a*l*p+c.y*g,m)}for(let f=1;f<12;f++){let p=u(1)*(1-2*f/12),m=.28*t*(Math.abs(p)/(1.12*t))**2;d.p(s.x+c.x*m+o*.08*t*(1-(p/u(1))**2),s.y+c.y*m+a*.08*t*(1-(p/u(1))**2),p)}for(let f=h;f>=0;f--){let p=f/h,m=u(p),g=.28*t*(m/(1.12*t));d.p(r.x+o*l*p+c.x*g,r.y+a*l*p+c.y*g,-m)}this.beams.poly(d,pe.blue,1.1,{alpha:.75}),this.beams.line(new Float32Array([r.x,r.y,0,s.x,s.y,0]),2,pe.blue,2.1,{alpha:.85*i})}larynx(e,t,i,r,s,o,a,l){let c=t.glottis,u=this.beams,d=new ui,h=(v,E,b)=>[c.x+v*s,c.y+E*s,b*s],f=(v,E=!1)=>{for(let[b,_,R]of v)d.p(...h(b,_,R));d.end(E)};for(let v of[1,-1])f([[1.45,1.75,0],[.75,2,v*1.2],[-.5,1.95,v*1.9],[-.6,-.6,v*1.85],[.25,-.85,v*1.5],[1.05,-.8,v*.55],[1.2,-.75,0],[1.6,.05,0],[1.9,1.15,0],[1.45,1.75,0]]),f([[-.5,1.95,v*1.9],[-.7,2.85,v*1.85]]),f([[-.6,-.6,v*1.85],[-.45,-1.25,v*1.7]]);for(let[v,E]of[[-1.75,.15],[-1.4,1.1]]){for(let b=0;b<=28;b++){let _=b/28*Math.PI*2;d.p(...h(.1+1*Math.cos(_),v+E*(1-Math.cos(_))/2,1.1*Math.sin(_)))}d.end()}for(let v of d.lines)u.line(v,v.length/3,pe.blueMid,1,{alpha:.85});let p=new ui,m=c.y-2.1*s,g=c.x+.08*s;for(let v=m;v>a;v-=.5*s)p.ellipse([g,v,0],[.82*s,0,0],[0,0,.95*s],20,-.8*Math.PI,.8*Math.PI);for(let v of[1,-1])p.p(g,m,v*.95*s).p(g,a,v*.95*s).end();for(let v of p.lines)u.line(v,v.length/3,pe.blueDim,.9,{alpha:.85});for(let v of[1,-1])u.line(new Float32Array([g+v*.82*s,c.y,0,g+v*.82*s,a,0]),2,pe.blueMid,1,{alpha:l});let y=new ui,S={x:e.tract.P(1.6,0).x,y:e.tract.P(0,2.9).y+.6*i.larynx*s};for(let v of[-.16,.16]){for(let E=0;E<=20;E++){let b=-1+E/10;y.p(S.x+(.35-.65*b*b)*s,S.y+v*s,1.15*b*s)}y.end();for(let E of[1,-1])y.p(S.x-.3*s,S.y+v*s,E*1.15*s).p(S.x-2.8*s,S.y+(.7+v)*s,E*2.05*s).end()}for(let v of y.lines)u.line(v,v.length/3,pe.blueMid,1,{alpha:.85});let x=r?.t.glottalArea,w=0;if(x&&x.length){this.strobe=(this.strobe+o/1.8)%1;let v=.02;for(let E=0;E<x.length;E++)v=Math.max(v,x[E]);w=Math.min(.45*s,x[Math.floor(this.strobe*x.length)%x.length]/(1.3*s)*2.2),Number.isFinite(w)||(w=0)}let A=new ui;for(let v of[1,-1])A.p(...h(.72,.1,0)).p(...h(-.55,.1,v*(.06+w/s))).end(),A.p(...h(.72,0,0)).p(...h(-.6,0,v*.62)).end(),A.p(...h(.65,.45,0)).p(...h(-.5,.45,v*.45)).end(),A.ellipse(h(-.72,.15,v*(.3+w/s)),[.18*s,0,0],[0,.12*s,.12*s],10);A.lines.forEach((v,E)=>u.line(v,v.length/3,E%4===0?pe.white:pe.blueMid,E%4===0?1.3:1,{alpha:E%4===2?.6:.9,hot:E%4===0}))}};Ep=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Cp=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Xr=(n,e)=>[n[0]*e,n[1]*e,n[2]*e]});function Dp(n){let e=Lp(n.female),t=Lp(n.child);return[["male",(1-t)*(1-e)],["female",(1-t)*e],["child",t]]}var Lp,Op=xe(()=>{Lp=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):0});var Np={};oc(Np,{VoiceModel:()=>ah});var Gb,ah,Up=xe(()=>{Bu();Op();Gb=new Set(["\u027F","\u0285","u\u0320","\u028A\u0320","\xE6\u031E","u\u031D","\u0251\u0320"]),ah=class{body;bodyParams;tract;vowels;nPh;nOr;model;cacheKey="";cacheFrame=null;tfKey="";tf=null;constructor(e,t){this.body=e,this.model=cp(e,t),this.bodyParams=this.model.body,this.tract=new Za(this.bodyParams),this.nPh=this.model.nPh,this.nOr=this.model.nOr;let i=Dp(e).filter(([,r])=>r>0).map(([r,s])=>({w:s,table:ap[r]??{}}));this.vowels=lp.filter(r=>!Gb.has(r.ipa)&&i.every(s=>s.table[r.ipa])).map(r=>{let s=a=>{let l=0,c=0;for(let u of i){let d=a(u.table[r.ipa]);d!==void 0&&(l+=u.w*d,c+=u.w)}return c>0?l/c:void 0},o={};for(let a of no){let l=s(c=>c.artic[a]);l!==void 0&&(o[a]=l)}return{ipa:r.ipa,example:r.example,F1:s(a=>a.formants[0]),F2:s(a=>a.formants[1]),artic:o}})}dispose(){up(this.model)}static articFromArray(e){let t={...to};return no.forEach((i,r)=>t[i]=e[r]),t}frame(e){let t=no.map(i=>e[i].toFixed(3)).join(",");return(t!==this.cacheKey||!this.cacheFrame)&&(this.cacheFrame=hp(this.model,e),this.cacheKey=t),this.cacheFrame}areas(e){return dp(this.model,e)}transfer(e){let t=no.map(i=>e[i].toFixed(2)).join(",");return t===this.tfKey&&this.tf?this.tf:(this.tf=fp(this.model,e),this.tfKey=t,this.tf)}articForFormants(e,t){let i=this.vowels.map(l=>{let c=Math.log(e/l.F1)*2.2,u=Math.log(t/l.F2),d=Math.hypot(c,u);return{v:l,w:1/Math.pow(d+.02,3)}});i.sort((l,c)=>c.w-l.w);let r=i.slice(0,4),s=r.reduce((l,c)=>l+c.w,0),o=["tbX","tbY","jaw","lipAp","lipProt","lipWidth","root","larynx","ttCurl"],a={};for(let l of o){let c=0;for(let{v:u,w:d}of r)c+=(u.artic[l]??to[l])*d;a[l]=c/s}return a}nodeS(e,t){let i=this.nPh,r=this.nOr,s=new Float64Array(i+r);for(let o=0;o<i;o++)s[o]=(o+.5)/i*e;for(let o=0;o<r;o++)s[i+o]=e+(o+.5)/r*t;return s}branchS(e,t,i){let r=this.model.pharynxBranches,s=this.model.oralBranches;return e>=r.base&&e<r.base+r.n-1?(e-r.base+1)/r.n*t:e>=s.base&&e<s.base+s.n-1?t+(e-s.base+1)/s.n*i:e===this.model.glottisPort?.2:-1}}});async function kp(n,e,t,i,r,s,o){if(o.story||o.ensemble)return sf(n,t,i,r,s,o);let a=n.getContext("2d",{alpha:!1,willReadFrequently:!0}),l=Array.from({length:16},()=>[]);for(let[W,X,le,re,ue,fe]of e.events){let oe=e.programs[ue],ce=oe<0?9:oe>=24&&oe<32?2:oe>=32&&oe<40?6:0,te=ce===6?[28,33,38,43]:[40,45,50,55,59,64];l[ce].push([W,ce===9&&le===35?36:le,X,re,6-Math.max(0,te.findLastIndex(k=>le>=k)),fe||[]])}l.forEach(W=>W.sort((X,le)=>X[0]-le[0]));let c=e.voices.sort((W,X)=>W.t-X.t).map(({t:W,body:X,frames:le})=>({t:W,body:X,end:W+le.length/24,track:{indexAt:re=>Math.floor(re*24),message:re=>le[re]?{...ip(le[re],new Uint8Array(100)),type:"telemetry",load:0,body:{female:+(X==="female"),child:+(X==="child")}}:null}})),u=(1093882441^i.length)>>>0;Math.random=()=>(u=Math.imul(1664525,u)+1013904223>>>0,u/4294967296),await ep("/chimera/voice.wasm");let{Anatomy3D:d,REST_ARTIC:h}=await Promise.resolve().then(()=>(Bp(),Fp)),{VoiceModel:f}=await Promise.resolve().then(()=>(Up(),Np)),{Beams:p,Poly:m}=await Promise.resolve().then(()=>(qu(),Sp)),g=1280,y=720,S=24,{sin:x,cos:w,PI:A,max:v,min:E,exp:b}=Math,_=W=>v(0,E(1,W)),R=W=>_(W)**2*(3-2*_(W)),U=["male","female"].map((W,X)=>new f({female:X,child:0},48e3)),F=[0,1,2,3].map(()=>{let W=new d;return W.centred=!0,W.resize(600,600),W}),C=H,L=a.createImageData(g,y),T=L.data,N=new OffscreenCanvas(160,90),P=N.getContext("2d",{willReadFrequently:!0});function B(W,X,le,re,ue,fe,oe,ce,te,k=1){X.updateMatrixWorld(),le.updateMatrixWorld();let G=new Je().set(fe/2,0,0,re,0,-fe/2/(X.aspect||1),0,ue,0,0,1,0,0,0,0,1).multiply(X.projectionMatrix).multiply(X.matrixWorldInverse).multiply(le.matrixWorld).elements;for(let ve of W.batches){let ae=ve.pos,ye=ve.col,Me=190*oe*E(1.7,k*ve.material.linewidth);for(let ie=0;ie<ve.n*6;ie+=6){let Se=G[3]*ae[ie]+G[7]*ae[ie+1]+G[11]*ae[ie+2]+G[15],Ue=G[3]*ae[ie+3]+G[7]*ae[ie+4]+G[11]*ae[ie+5]+G[15];if(Se<=.01||Ue<=.01)continue;let et=(G[0]*ae[ie]+G[4]*ae[ie+1]+G[8]*ae[ie+2]+G[12])/Se,it=(G[1]*ae[ie]+G[5]*ae[ie+1]+G[9]*ae[ie+2]+G[13])/Se,$t=(G[0]*ae[ie+3]+G[4]*ae[ie+4]+G[8]*ae[ie+5]+G[12])/Ue-et,Et=(G[1]*ae[ie+3]+G[5]*ae[ie+4]+G[9]*ae[ie+5]+G[13])/Ue-it,mt=Math.ceil(v(Re($t),Re(Et)));if(!mt||mt>3e3)continue;$t/=mt,Et/=mt;let He=Me*ye[ie]*ce[0],We=Me*ye[ie+1]*ce[1],Bn=Me*ye[ie+2]*ce[2];for(let Xo=0;Xo<mt;Xo++,et+=$t,it+=Et){if(et<0||et>=1279||it<0||it>=719)continue;let $i=((it|0)*1280+(et|0))*4,gt=et-(et|0),Yi=it-(it|0);ge($i,(1-gt)*(1-Yi),He,We,Bn),ge($i+4,gt*(1-Yi),He,We,Bn),ge($i+5120,(1-gt)*Yi,He,We,Bn),ge($i+5124,gt*Yi,He,We,Bn)}}}function ge(ve,ae,ye,Me,ie){T[ve]+=ye*ae,T[ve+1]+=Me*ae,T[ve+2]+=ie*ae}}function I(W,X,le,re=1,ue=1){W.line(X.flat(),X.length,le,re,{alpha:ue})}let M=new p,O=new Di(35,g/y,.1,1200),V="#fbc374",K="#befdec",ee="#ed83fa",se="#fcf6df",z="#5652cf";function q(W,X,le,re,ue,fe,oe,ce=.8,te=1){let k=[[W,X,le],[W+re,X,le],[W+re,X,le+fe],[W,X,le+fe],[W,X,le]],ne=k.map(([G,ge,ve])=>[G,ge+ue,ve]);I(M,k,oe,te,ce*.54),I(M,ne,oe,te,ce);for(let G=0;G<4;G++)I(M,[k[G],ne[G]],oe,te,ce*.77)}function J(W,X,le,re,ue,fe=1,oe=.8){let ce=[];for(let te=0;te<=42;te++)ce.push([W+re*w(te*A/21),X,le+re*x(te*A/21)]);I(M,ce,ue,fe,oe)}function j(W,X){let le={};for(let re of X)for(let[ue,fe,oe]of l[re]){let ce=W-ue;if(ce<-.05)break;ce<oe+.42&&(le[fe]=v(le[fe]||0,R((ce+.05)*16)*(.74+.26*b(-7*ce))*b(-v(0,ce-oe)*12)))}return le}function Z(W,X,le,re=0,ue=null){M.begin();let fe={},oe={},ce=l[2],te=ue&&!ue.left;te&&(ce=l[6]);let k=te?[28,33,38,43]:[40,45,50,55,59,64];for(let[ie,Se,Ue,et,it,$t]of ce){if(ie>W+.02)break;if(!it||ie+Ue<W-.12)continue;let Et=6-it;if($t.length){let mt=$t[0],He=$t.at(-1),We=_((W-ie)/Ue);for(let Bn of $t)if(Bn[0]<=We)mt=Bn;else{He=Bn;break}oe[Et]=.24*(mt[1]+(He[1]-mt[1])*(We-mt[0])/v(.001,He[0]-mt[0]))}fe[Et]=[Se-k[Et],_(1-v(0,W-ie-Ue)*8)]}let ne=[[-4,-2.5],[-2,-5],[1,-4],[2,-6],[-1,-8],[-5,-7.8],[-10,-6.6],[-16,-9.3],[-21,-9],[-24,-6],[-25,0],[-24,6],[-21,9],[-16,9.3],[-10,6.6],[-6,7.5],[-3,7],[0,5],[0,4],[-2,3],[-4,2.5]].map(([ie,Se])=>new C(ie,0,Se)),G=new $s(ne,!0).getPoints(154);for(let ie=0;ie<7;ie++)I(M,G.map(Se=>[Se.x,-2.3+ie*.38,Se.z]),ie===6?V:ee,ie===6?2:1.2,ie===6?1:.66);for(let ie=0;ie<G.length;ie+=3){let Se=G[ie];I(M,[[Se.x,0,Se.z],[Se.x,-2.3,Se.z]],ee,1,.64)}for(let ie of[.93,.74])I(M,G.map(Se=>[(Se.x+12)*ie-12,.04,Se.z*ie]),ee,1.2,.78);q(-5,0,-1.83,32,.45,3.66,K);let ge=ie=>-16+43*2**(-ie/12);for(let ie=0;ie<=24;ie++){let Se=ge(ie);I(M,[[Se,.49,-1.8],[Se,.49,1.8]],se,1.2,.85),[3,5,7,9,12,15,17,19,21,24].includes(ie)&&J((Se+ge(ie-1))/2,.5,0,.22,se,1.55)}for(let ie of[-15,-11.5,-8]){q(ie-1,0,-2.1,2,.48,4.2,V);for(let Se=0;Se<k.length;Se++)J(ie,.52,Se*.56-1.4,.17,se)}for(let[ie,Se]of[[-19,5],[-16,4.5],[-13,4]])for(let Ue=0;Ue<4;Ue++)J(ie,.22*Ue,Se,.71,V);q(-19,0,-2,2,.6,4,K),q(-17,.4,-1.92,.6,.4,3.84,se);for(let ie of[-1,1])I(M,[[27,0,ie*1.8],[30,0,ie*2.3],[35,0,ie*1.45],[36,0,0]],ee,2);for(let ie=0;ie<k.length;ie++){let[Se,Ue]=fe[ie]||[0,0],et=ge(v(0,Se)),it=te?(ie-1.5)*.78:(ie-2.5)*.55,$t=[];for(let He=0;He<=72;He++){let We=He/72;$t.push([-16+(et+16)*We,.75+Ue*.24*x(We*A)*x(71*W+ie),it+We*(oe[ie]||0)+Ue*.18*x(A*We)*x(94*W)])}I(M,$t,Ue>.06?V:K,1.25+Ue*1.8,.7+Ue);let Et=te?29+ie%2*3.5:29+ie%3*2.4,mt=ie<k.length/2?-1:1;if(I(M,[[et,.75,it+(oe[ie]||0)],[27,.75,it],[Et,.4,mt*1.16],[Et,0,mt*2.85]],se),J(Et,.5,mt*1.2,.35,V),q(Et-.4,0,mt*2.85,.8,.34,.5,K),Ue>.05)for(let He=1;He<5;He++)J(et,.82,it+(oe[ie]||0),.21+He*.25*Ue,V,1.7,Ue*(1-He*.16))}if(ue){B(M,qi,_r(ue.mat),640,360,1280,ue.focus*1.18,ue.left?[1.28,.94,.66]:[.49,1.47,1.46],ue.d,1.01);return}let ve=[65,29,33,63][le]*(1.2-.38*X),ae=[.28,-.85,1.05,-.45][le]+.49*X,ye=[1.18,.4,.46,.86][le],Me=new C([1,-12,13+8*x(W*.69),-4][le]+X*3,0,0);O.position.copy(Me).add(new C(x(ae)*w(ye),x(ye),w(ae)*w(ye)).multiplyScalar(ve)),O.lookAt(Me),O.rotateZ((re||1)*(-.29+.09*x(W*.7))),B(M,O,M.group,640+re*286,346-re*86,re?686:1280,1.18,re<0?[.58,1.15,1.55]:[1,1,1],ve,1.2)}function Q(W,X,le){M.begin();let re=j(W,[9]);for(let[oe,ce,te,k,ne,G]of[[0,-2,0,4,5,36],[-5,1,2,2.9,1.8,38],[5,0,2,3.3,5,41],[-2.5,4,-2,2.4,3,47],[3,4,-2,2.6,3,45],[-9,4,1,3,.42,42],[8,6,-3,4,.56,51],[-7,8,-5,4,.68,49],[4,9,-6,3,.6,57]]){let ge=v(re[G]||0,G==42?re[46]||0:G==38?re[37]||0:G==41?re[43]||0:G==45&&re[48]||0),ve=G>=49||G==42?V:K;if(G===36){for(let ae=0;ae<11;ae++){let ye=[];for(let Me=0;Me<=52;Me++){let ie=Me*A/26;ye.push([4.5*x(ie),4.5*w(ie)-2,3-ae*.66+ge*.3])}I(M,ye,ae%5?z:K,1.55)}for(let ae=0;ae<22;ae++){let ye=ae*A/11;I(M,[[4.5*x(ye),4.5*w(ye)-2,-3.6],[4.5*x(ye),4.5*w(ye)-2,3],[0,-2,2.9-ge]],ge>.18?ee:se,1,.57)}continue}ce-=ge*.39;for(let ae=0;ae<10;ae++)J(oe,ce-ne*ae/9,te,k*(ne<1?.1+ae*.1:1),ae==0&&ge?se:ve,1.36,ae%3?.39:.93);for(let ae=0;ae<16;ae++){let ye=ae*A/8,Me=oe+k*w(ye),ie=te+k*x(ye);I(M,[[Me,ce-ne,ie],[ne<1?oe:Me,ce,ne<1?te:ie]],ve,1.2,.68),ne>1&&I(M,[[Me,ce,ie],[oe,ce-.46*ge,te]],se,1,.35+ge*.58)}for(let ae=0;ae<3;ae++){let ye=ae*A*2/3;I(M,[[oe,ce,te],[oe,-5,te],[oe+2*w(ye),-7,te+2*x(ye)]],z,1.4)}if(ge)for(let ae=0;ae<5;ae++)J(oe,ce+.14+ae*(1-ge)*2,te,k*(.35+ae*.24),ee,2.2,ge)}let ue=(le-1)*1.12+(X-.5)*1.19,fe=(le===2?25:37)-X*6;O.position.set(x(ue)*fe,18+le*6,w(ue)*fe),O.lookAt(0,2,0),B(M,O,M.group,640,380,1280,1.19,[1,1,1],42,1.25)}function de(W,X,le){M.begin();let re=j(W,[0,14]),ue=-26;for(let k=21;k<=108;k++){let ne=[1,3,6,8,10].includes(k%12),G=re[k]||0,ge=ne?z:K,ve=ne?4.7:8.4,ae=ne?1.05:.38,ye=ue+(ne?0:.5),Me=ne?.54:.95;if(q(ye-Me/2,ae-.8-G*.33,0,Me,.8,ve,G>.08?V:ge,G>.08?1:.62,ne?1.6:1.05),G>.04){for(let Se=0;Se<10;Se++)I(M,[[ye-Me*.46+Se*Me*.1,ae-G*.33,0],[ye-Me*.46+Se*Me*.1,ae-G*.33,ve]],V,1.5,G*.7);for(let Se=0;Se<6;Se++)I(M,[[ye+.2*x(Se),1,-.9],[ye+x(Se*8+W)*.37,1+G*(1+Se*.8),-1]],se,.9,G*.6)}let ie=-6-24*((109-k)/88)**1.65;for(let Se=-1;Se<2;Se++)I(M,[[ye+Se*.1,.13,-1.3],[ye+Se*.09+.06*G*x(W*112),.19+G*.22,ie*.53],[ye+Se*.1,.13,ie]],G>.06?V:z,1,.28+G*.78);ne||ue++}q(-27,-1,-1,54,2,1,V,.88),q(-27,-1.3,8.5,54,.4,.5,K);for(let k of[-27,26])q(k,-1.2,0,1,2.3,9.1,K);for(let k of[-26,-11,5,25])I(M,[[k,1,-1],[k-1,1,-6-23*((26-k)/52)**1.5]],V,2,.8);for(let k=0;k<4;k++)I(M,[[-27,k*.54,0],[-27,k*.54,-31],[-23,k*.54,-32],[-14,k*.54,-29],[-8,k*.54,-25],[0,k*.54,-19],[8,k*.54,-14],[21,k*.54,-12],[26,k*.54,-10],[27,k*.54,-8],[27,k*.54,0]],K,1.45);for(let k of[-25,25])q(k,-17,5,1,16,1,z);let fe=new C(2*x(W*.48),0,2),oe=[30,19,43,24][le],ce=[-.71,.86,.11,-.29][le]+.31*(X-.5),te=[.45,.32,.98,1.31][le];O.position.copy(fe).add(new C(x(ce)*w(te),x(te),w(ce)*w(te)).multiplyScalar(oe*(1.12-.21*X))),O.lookAt(fe),B(M,O,M.group,640,338,1280,1.06,[1,1,1],oe,1.1)}let{sqrt:be,abs:Re,pow:Ie,floor:De}=Math,Ce=2*A,nt=(W,X,le)=>W+(X-W)*le,je="#6042ac",ut="#54f8ec",ht="#ed61ca",qe="#f9fcff",Xt="#fdc37a",ec="#a1cbff",Wi=new Js(0,1280,0,720,.1,200);Wi.position.z=10,Wi.aspect=1280/720;function xi(W=1){B(M,Wi,M.group,640,360,1280,W,[1,1,1],10)}function In(W,X,le,re,ue=1,fe=1){let oe=[];for(let ce=0;ce<=X;ce++)oe.push(le(ce/X));I(W,oe,re,ue,fe)}function bi(W){let X=x(W*111.78327+.93)*39417.43;return X-De(X)}function _i(W,X,le,re,ue,fe,oe=1,ce=.5,te=1){In(M,96,k=>[W+le*w(re+ue*k),X+le*te*x(re+ue*k),0],fe,oe,ce)}function br(W,X,le,re=0){M.begin();for(let ue=1;ue<510;ue++){let fe=(bi(ue+120)+.007*W+re*.18)%1,oe=bi(91+ue)*Ce+.014*W,ce=(.1+fe*fe*1.43)*638,te=640+ce*w(oe)*1.28,k=305+ce*x(oe);if(te<0||te>1280||k<0||k>720)continue;let ne=ue%5==0?Xt:ue%2?ec:ut,G=.46+.5*x(ue+1.66*W),ge=.76+1.2*fe+G;I(M,[[te,k,0],[te+ge*(1+le*2)*w(oe),k+ge*(1+le*2)*x(oe),0]],ne,.89,.51+.26*G),ue%41==1&&(I(M,[[te-ge*2,k,0],[te+ge*2,k,0]],ne,.9,.75),I(M,[[te,k-ge*2,0],[te,k+ge*2,0]],qe,1))}xi(X)}function Vo(W,X,le,re,ue,fe,oe){M.begin();let ce=.078*W;for(let te=0;te<8;te++)_i(X,le,re*(1+te*.012),ce+te*.45,te===0?Ce:3.6+te*.21,te==0?qe:te<4?Xt:ht,te==0?2:1.16,te==0?.82:.56-te*.038);for(let te=0;te<38;te++){let k=(te+.5)/38*1.97-.985,ne=be(1-k*k)*re,G=Math.abs(k)>.65?ee:ht;I(M,[[X-ne,le+k*re,0],[X+ne,le+k*re,0]],G,1.14,fe*(.52+.43*k))}for(let te=0;te<205;te++){let k=Ce*te/205+ce*.77,ne=(.15+.85*bi(te))*v(0,.4+.6*x(k*2-W*.71))*(.38+ue*.85),G=re*(1.05+.12*ne);I(M,[[X+re*w(k),le+re*x(k),0],[X+G*w(k),le+G*x(k),0]],te%5?ht:Xt,.87,.41+.34*ne)}for(let te=0;te<3;te++)_i(X,le,re*(1.21+te*.035),te*2.03-ce*1.9,.74+te*.39,K,.94,.27);xi(oe)}function tc(W,X,le,re,ue,fe,oe,ce){M.begin();let te=oe?ht:ut,k=ce?.track.message(ce.track.indexAt(W-ce.t))?.t.glottalFlow;for(let ne=0;ne<6;ne++){let G=(ne%2?-.19:.13)*W+1.76*ne,ge=re*(.96+.035*ne+ue*.022);_i(X,le,ge,G,ne==1?5.87:2.51+ne*.24,ne===1?te:ne%2?je:Xt,1.4,ne==1?.74:.41)}for(let ne=0;ne<192;ne++){let G=Ce*ne/192-.039*W,ge=re*1.15,ve=k?Math.tanh(Math.abs(k[Math.round(ne*(k.length-1)/191)])*5):0,ae=ge+re*(.018+.15*ve+(ne%8==0?.042:0))*(1+ue*.18);I(M,[[X+ge*w(G),le+ge*x(G),0],[X+ae*w(G),le+ae*x(G),0]],ne%8==0?qe:te,1.13,.58)}xi(fe)}function Ho(W,X,le,re,ue=!1){let fe=X?.track.message(X.track.indexAt(W-X.t))?.t.glottalFlow;M.begin();for(let oe=0;oe<19;oe++){let ce=oe/18-.5;In(M,175,te=>{let k=te*Ce,ne=ce*165,G=k*1.54+W*.51+ce*1.47,ge=380+ne*x(G*.81)+x(G)*91+x(k*3.05-W*.57+ce)*31,ve=(fe?Math.tanh(fe[De(te*(fe.length-1))]*6):x(k*15+W)*le)*32;return[te*1280,ge+ve*(.78+.55*ce),0]},oe==9?qe:oe%5===0?ue?V:ut:ue?ht:z,oe==9?1.25:.91,.44)}xi(re)}function Wo(W,X,le,re,ue){let fe=W.beams,oe=ue?Xt:ut,ce=ue?ht:z;for(let k=0;k<63;k++){let ne=Ce*k/63,G=.5-.5*w(ne),ge=x(ne),ve=bi(k+18),ae=ue?5.3+4.4*ve:7.2+6.4*ve;In(fe,27,ye=>{let Me=ye*1.64,ie=x(Me),Se=x(le*.9+k*.71+ye*4),Ue=-2.55+10.55*w(ne+.32*(1-ye))*ie-G*Ie(ye,3)*(ue?3.2:6.8+ve*3.5)-1.42*(1-ye),et=25.3-8.43*(1-w(Me))+.5*ve+(ue?3.7:1.8)*x(A*ye)-G*ae*Ie(ye,3.6),it=8.81*x(ne+.32*(1-ye))*ie;return ue?(et+=1.53*x(7*ne+ye*7)*x(A*ye),it+=ge*.72*ye):(Ue+=.73*Se*G*ye,et+=.67*ge*x(ye*9+k)*ye,it+=1.14*G*x(le*1.32+ye*9+k*.84)*ye),[X*Ue,X*et,X*it]},k%6===1?oe:k%7===0?Xt:ce,k%6===1?1.53:1.01,k%6===1?.92:.61)}for(let k of[-1,1]){let ne=k*9.54;for(let G=0;G<6;G++)In(fe,44,ge=>{let ve=ge*Ce,ae=1.42+G*.335;return[(-3.14+ae*w(ve))*X,(8.66+ae*x(ve))*X,(ne+k*.18*(6-G))*X]},G===5?qe:G%2?oe:Xt,1.32,.87);for(let G=0;G<19;G++){let ge=Ce*G/19;I(fe,[1.25,2.49+re*bi(G)*.47].map(ve=>[(-3.14+w(ge)*ve)*X,(8.66+x(ge)*ve)*X,(ne+1.18*k)*X]),ce,1,.73)}for(let G=0;G<3;G++)In(fe,26,ge=>[X*(-4-6*x(ge*A)+2*ge+G*.36),X*(5.61-18*ge),X*(ne+k*(G*.41+1.52*x(le*.77+ge*2)*ge))],G==1?oe:Xt,1.24,.78);if(ue)for(let G=0;G<3;G++){let ge=-4.3+G*1.73;I(fe,[[ge*X,10*X,ne*X],[ge*X,(17.4+G*2.7)*X,ne*1.18*X]],oe,1.56)}}function te(k,ne){let G=5.41+k*k*(14+1.77*w(4*ne));return[X*(G*w(ne)-1.77),X*(-4.6-10.7*k-(1.7+4*k)*w(ne)+.62*x(6*ne)*k),X*G*1.24*x(ne)]}for(let k=0;k<22;k++)In(fe,68,ne=>te(k/21,Ce*ne),k<=2?qe:k%5===0?oe:ce,k<3?1.41:1.01,k<3?.87:.54);for(let k=0;k<54;k++)In(fe,14,ne=>te(ne,Ce*k/54),k%4?ce:oe,1.09,k%4?.47:.82)}function Go(W,X,le,re,ue,fe,oe,ce,te,k=!1){let ne=F[+k],G=U[+(X?.body==="female")],ge=G.tract.scale,ve=ne.camera,ae=X?.track.message(X.track.indexAt(W-X.t))||null,ye=ae?f.articFromArray(ae.t.artic):h,Me=ne.poses(G).target,ie=78*ge;oe+=.045*x(1.15*W)-.08*te,fe+=.061*x(W*1.03)+.058*te,ve.position.copy(Me).add(new C(x(fe)*w(oe),x(oe),w(fe)*w(oe)).multiplyScalar(ie)),ve.lookAt(Me),ve.rotateZ(.042*x(1.41*W)-.068*te),ve.updateMatrixWorld(),ne.face.update(ae,1/S),ne.update(G,G.frame(ye),ye,ae,{pressure:!0,particles:!0,grid:!1,calipers:!1},1/S),Wo(ne,ge,W,te,k),B(ne.beams,ve,ne.headGroup,le,re,ue,ce*.97,k?[.73,1.35,1.33]:[1.07,.84,1.47],ie,ue>730?1.25:1.12)}let Pe=(W,X,le)=>new C(W,X,le),wt=()=>new Je;function _r(W){let X=new nr;return X.matrixAutoUpdate=!1,X.matrix.copy(W),X.matrixWorldNeedsUpdate=!0,X}function Gi(W,X,le=1,re=.8){I(M,W.map(ue=>ue.toArray()),X,le,re)}function fd(W,X,le=.7,re=20,ue=6){let fe=Array.from({length:re},()=>[]);for(let oe=0;oe<W.length;oe++){let[ce,te,k]=W[oe],ne=W[E(W.length-1,oe+1)][0].clone().sub(W[v(0,oe-1)][0]).normalize(),G=Pe(0,0,1).cross(ne).normalize(),ge=ne.clone().cross(G).normalize(),ve=[];for(let ae=0;ae<re;ae++){let ye=ae*2*A/re,Me=ce.clone().addScaledVector(G,w(ye)*te).addScaledVector(ge,x(ye)*k);ve.push(Me),fe[ae].push(Me)}Gi([...ve,ve[0]],X,oe==0||oe==W.length-1?1.5:1,le)}for(let oe=0;oe<ue;oe++)Gi(fe[Math.floor(re*oe/ue)],X,1.2,le)}function Fn(W,X,le,re,ue,fe=.74,oe=6){fd(Array.from({length:oe},(ce,te)=>{let k=te/(oe-1),ne=le*(1-k)+re*k+.012*x(A*k);return[W.clone().lerp(X,k),ne,ne*.93]}),ue,fe,14,6)}function _g(W,X){let le=l[X],re=0;for(;re<le.length-1&&le[re+1][0]<=W;)re++;let[ue,fe,oe,ce,te,k]=le[re],ne=v(0,W-ue),G=([Me,ie,Se,Ue,et])=>-16+43*2**(-(ie-(X===6?[0,0,0,43,38,33,28]:[0,64,59,55,50,45,40])[et])/12),ge=G(le[v(0,re-1)]),ve=G(le[re]),ae=R((ne+.026)/.069),ye=0;for(let Me=1;Me<k.length;Me++){let[ie,Se]=k[Me-1],[Ue,et]=k[Me];if(ye=Se+(et-Se)*_((ne/oe-ie)/v(.01,Ue-ie)),ne/oe<=Ue)break}return{x:ge*(1-ae)+ve*ae,z:(3.5-te)*.55+.24*ye,pulse:b(-ne*13),pluck:x(E(1,ne/.108)*A)*(re%2?1:-1),fret:ve}}let qi=new Di(33,16/9,.05,100);function pd(W,X,le,re,ue){let fe=X<0,oe=fe?2:6,ce=_g(W,oe),te=fe?"#ed61ca":"#54f8ec",k=fe?"#ffcb76":"#b0f7ff",ne=fe?"#c96b39":"#317b95",G=l[9],ge=0;for(;ge<G.length-1&&G[ge+1][0]<=W;)ge++;let ve=X+(ge+(W-G[ge][0])*2)*.005+W*.52,ae=x(ve),ye=x(ve*2),Me=0;for(let Be=ge;Be>0&&W-G[Be][0]<.37;Be--)(G[Be][1]===36||G[Be][1]===38)&&(Me=v(Me,b(-9*(W-G[Be][0]))));ye=ye*.68-.9*Me;let ie=le===1,Se=le===2,Ue=-X,et=ie?-X:X,it=ie?.579:Se?1.29:1.65,$t=ie?.47:Se?fe?.27:A-.29:.51+.09*x(ve*.33),Et=wt().makeTranslation(et*it,0,Se?-X*.48:X*.14).multiply(wt().makeRotationY(Ue*$t)).multiply(wt().makeScale(Ue,1,1)),mt=(ie?.054:.148)+.088*ae,He=Pe(.075*ae,1.84+.043*ye,0),We=He.clone().add(Pe(mt,1.17,.04+.13*ae)),Bn=He.clone().add(Pe(.32,.06+.048*ae,.49)),Xo=(ie?.55:Se?.33:fe?.37:.54)+.095*Me+.094*x(ve*.57)+.035*ye,$i=wt().makeTranslation(...Bn.toArray()).multiply(wt().makeRotationZ(Xo)).multiply(wt().makeRotationX(A/2)).multiply(wt().makeScale(.045,.045,.045)),gt=(Be,yt,vt)=>Pe(Be,yt,vt).applyMatrix4($i);M.begin();for(let Be of[-1,1]){let yt=He.clone().add(Pe(Be*.231,-.04,0)),vt=Pe(Be*(.44+.06*ae),.99,.17+.125*Be+.072*ye),rt=Pe(Be*(ie?Be>0?.82:.31:.65),.16,Be*.23);Fn(yt,vt,.224,.151,ne,.7,10),Fn(vt,rt,.155,.214,ne,.65,9),Fn(rt.clone().add(Pe(0,.086,0)),rt.clone().add(Pe(Be*.06,-.092,.39)),.163,.108,k,.7,6);for(let hn=0;hn<3;hn++)Fn(rt.clone().add(Pe(0,.04*hn,0)),rt.clone().add(Pe(0,.04*hn+.021,0)),.22,.22,te,.72,2)}fd([[He.clone().add(Pe(0,-.17,0)),.37,.25],[He,.433,.27],[He.clone().lerp(We,.23),.38,.24],[He.clone().lerp(We,.52),.432,.277],[He.clone().lerp(We,.81),.532,.273],[We.clone().add(Pe(0,-.05,0)),.48,.214],[We,.22,.19]],te,.74,26,14);for(let Be=0;Be<4;Be++)Fn(He.clone().add(Pe(0,Be*.027,0)),He.clone().add(Pe(0,Be*.027+.01,0)),.428,.428,k,.44,2);for(let Be of[-1,1]){let yt=We.clone().add(Pe(Be*.19,0,.1));Gi([yt,We.clone().add(Pe(Be*.34,-.27,.25)),We.clone().add(Pe(Be*.16,-.22,.27)),We.clone().add(Pe(0,-.5,.31)),yt],k,1.7);for(let vt=0;vt<6;vt++){let rt=We.clone().add(Pe(Be*(.09+.068*vt),-.34,.306));Gi([rt,rt.clone().add(Pe(.045*ae,-.132-.062*x(vt),0))],k,1.2,.67)}}for(let Be=0;Be<5;Be++)Gi([gt(-20+Be*.6,0,-4),We.clone().add(Pe(.21+Be*.026,0,.23)),We.clone().add(Pe(.22+Be*.025,.023,-.215)),gt(-3,0,-2)],k,1.22,.75);for(let Be of[-1,1]){let yt=gt(-18,0,6.9),vt=[yt];for(let rt=1;rt<=40;rt++){let hn=rt/40;vt.push(Pe(yt.x-.34*x(hn*A*1.4)-hn*.3+.025*Be,yt.y*(1-hn)**2+.02,yt.z-.96*hn+.075*x(rt*2)))}Gi(vt,k,1.35,.78)}let Yi=We.clone().add(Pe(.07+.056*ae,.057,.069));Fn(We.clone().add(Pe(0,-.095,0)),Yi.clone().add(Pe(0,.22,0)),.152,.158,k,.61);for(let Be of[-1,1]){let yt=Be<0,vt=We.clone().add(Pe(Be*.49,-.11,0)),rt=yt?gt(-13.4,2.2,-1.64+ce.pluck*1.52):gt(ce.x+1.37,.1,3.46),hn=vt.clone().lerp(rt,.51),gd=rt.clone().sub(vt).normalize(),nc=yt?Pe(-1.1,-.12,.13):Pe(.51,-1,-.17);nc.addScaledVector(gd,-nc.dot(gd)).normalize();let ic=hn.addScaledVector(nc,Math.sqrt(v(.028,.378-vt.distanceToSquared(rt)*.25)));Fn(vt,ic,.175,.122,te,.72,9),Fn(ic,rt,.118,.072,k,.74,7),Fn(ic.clone().lerp(rt,.82),rt,.096,.089,te,.99,4);let yd=yt?gt(-11.8,2,ce.pluck*1.76):gt(ce.x+.66,1.44,2.16);Fn(rt,yd,.088,.095,k,.96,4);for(let Ln=0;Ln<5;Ln++){let xd=ce.x+(Ln-1)*.79,rc=yt?gt(-11.5+Ln*.51,2.22,ce.pluck*1.73+Ln*.26):gt(xd,2.05,1.79),sc=yt?gt(-10.4+Ln*.33,1.03,ce.z+ce.pluck*1.64+Ln*.28):gt(xd,Ln==1?.78:1.36,ce.z+.18*Math.abs(Ln-1));Ln==4&&!yt&&(rc=gt(ce.x+2,-1,-.98),sc=gt(ce.x+1.33,.5,-1.93)),Gi([yd,rc,rc.clone().lerp(sc,.61).add(Pe(0,.015,.037)),sc],se,2.32,1)}}B(M,qi,_r(Et),640,360,1280,ue*.88,[1,1,1],re,1.15);let Ms=F[fe?2:3],md=U[0];Ms.readyStage||(Ms.update(md,md.frame(h),h,null,{pressure:!1,particles:!1,grid:!1,calipers:!1},1/S),Wo(Ms,1,W,0,fe),Ms.readyStage=!0);let Sg=Et.clone().multiply(wt().makeTranslation(...Yi.toArray())).multiply(wt().makeRotationZ(-.144-.165*ae+.128*ce.pulse)).multiply(wt().makeRotationY(-A/2+.27+.33*w(ve*.31))).multiply(wt().makeScale(.03,.03,.03));B(Ms.beams,qi,_r(Sg),640,360,1280,.89*ue,fe?[1.23,.94,.7]:[.72,1.05,1.24],re,.95),Z(W,0,0,fe?1:-1,{mat:Et.clone().multiply($i),d:re,focus:ue,left:fe})}function wg(W,X,le){let re=[0,0,2,2,1,1,0,2,0,1,2,0][le%12],ue=[0,1,2,3,0,4,2,1,3,2,4,0][le%12],fe=ue===3?1:ue===4?-1:0,oe=[8.89,7.13,7.98,5.39,5.52][ue]*(1.05-.105*X),ce=[-.26,.42,.17,-.32,.27][ue]+(X-.5)*.63;re===1?ce*=.42:re===0&&(ce*=.69);let te=Pe(fe*(re===1?.72:1.04),[2.03,2.55,2.15,2.51,2.36][ue],0);qi.position.copy(te).add(Pe(oe*x(ce),[.45,-1.57,1.91,-.67,.18][ue]+.53*x(W*.5),oe*w(ce))),qi.lookAt(te),qi.rotateZ(.05*x(W*.75)+fe*.067),M.begin();for(let k=0;k<19;k++)I(M,[[-8,-.06,2-k*.64],[8,-.06,2-k*.64]],z,1,.49-k*.019);for(let k=-10;k<=10;k++)I(M,[[k*.69,-.06,2],[k*.69,-.06,-10]],z,1,.45);for(let k of[-3.3,3.3]){let ne=k<0?ee:K;for(let G=0;G<5;G++)J(k*.41,.023,0,1.31+G*.051,ne,1.32,.5);q(k-1.03,0,-2.18,2.06,2.72,.95,ne,.49);for(let G of[.61,1.85])for(let ge=0;ge<5;ge++){let ve=[];for(let ae=0;ae<=40;ae++){let ye=ae*A/20,Me=.55-.087*ge;ve.push([k+Me*w(ye),G+Me*x(ye),-1.21])}I(M,ve,ne,1.15,.36)}}B(M,qi,M.group,640,360,1280,.76,[1,1,1],oe,1),pd(W,-1,re,oe,fe>0?.86:1),pd(W,1,re,oe,fe<0?.86:1)}let qo=v(2.2,E(6,480/s)),Xi=[],vg=new Uint32Array(T.buffer);return(W,X,le)=>{vg.fill(4278781188);let re=De(W/qo),ue=W/qo-re,fe=re%4;if(!Xi[re]){let te=re*qo,k=te+qo,ne=ve=>l[ve].some(([ae,,ye])=>ae<k&&ae+ye>te),G=[0,2,9].filter(ne);ne(2)&&ne(6)&&l[9].length&&G.push(3);let ge=c.some(ve=>ve.t<k-.25&&ve.end>te+.25);Xi[re]=ge&&(re%5!==4||!G.length)?"voice":G[re%G.length]??"wave"}if(br(W,.75,X*.14),Xi[re]==="voice"){let te=c.findLast(ne=>ne.t<=W&&ne.end>W),k=640+x(re*1.7)*120*w(ue*A);Ho(W,te,X,.21,fe===1),tc(W,k,310,252+12*X,X,.52,fe===1,te),Go(W,te,k,310,490+165*(fe%2?1-ue:ue),[.45,2.55,1.45,1.94][fe]+(ue-.5)*.84,.1*w(W*.65),1,X)}else Vo(W,640,300,196+12*X,X,.6,.48),Xi[re]===0?de(W,ue,fe):Xi[re]===2?Z(W,ue,fe):Xi[re]===3?wg(W,ue,re):Xi[re]===9?Q(W,ue,fe%3):Ho(W,null,X,1);a.putImageData(L,0,0),P.drawImage(n,0,0,160,90),a.globalCompositeOperation="lighter",a.globalAlpha=.66,a.drawImage(N,0,0,g,y),a.globalCompositeOperation="source-over",a.globalAlpha=1;let oe=t.findLast(([te,k])=>W>=te&&W<k),ce=a.createLinearGradient(0,515,0,720);ce.addColorStop(0,"#02040900"),ce.addColorStop(1,"#020409fc"),a.fillStyle=ce,a.fillRect(0,515,1280,205),a.textAlign="center",(oe||W<4||le-W<3)&&(a.fillStyle=qe,a.font="600 38px sans-serif",a.fillText(oe?.[2]||i,640,638,1160),a.fillStyle=ut,a.font="500 17px sans-serif",a.fillText(oe?i:r,640,679,1050)),a.fillStyle=ut,a.fillRect(0,717,1280*W/le,3),le-W<.65&&(a.fillStyle="rgba(0,0,0,"+_(1-(le-W)/.65)+")",a.fillRect(0,0,g,y))}}var zp=xe(()=>{of();rr();Fu();rp()});function D(n){if(!n)throw new Error("Assertion failed.")}var qb,dl,uo,dh,Wp,Gp,Xb,fl,Vp,qp,$r,Xp,st,qn,fh,he,Xn,ke,dt,$b,ot,vn,Sn,An,pl,Yr,hi,ph,mh,gh,Ui,ft,yh,ho,$p,lt,Yp,ml,gl,jr,xh,jp,Yb,Zp,$n,Kp,co,lh,di,ch,ki,uh,Jp,hh,Qp,yl,em,jb,en,Zr,tm,nm,im,bh,rm,Kr,sm,Hp,om,am,xl,Ni,lm,ct=xe(()=>{qb=Math.PI/180,dl=180/Math.PI,uo=n=>{let e=(n%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${n}.`)},dh=[1,0,0,0,1,0,0,0,1],Wp=(n,e,t)=>{let[i,r,,s,o]=n,a=Math.abs(i)*e+Math.abs(s)*t,l=Math.abs(r)*e+Math.abs(o)*t;return $r($r(Vp(-e/2,-t/2),n),Vp(a/2,l/2))},Gp=n=>{let[e,t]=n,i=Math.atan2(t,Xb(n)?-e:e);return uo(gl(i*dl,90))},Xb=n=>{let[e,t,,i,r]=n;return e*r-t*i<0},fl=n=>{let e=n*qb,t=Math.round(Math.cos(e)),i=Math.round(Math.sin(e));return[t,i,0,-i,t,0,0,0,1]},Vp=(n,e)=>[1,0,0,0,1,0,n,e,1],qp=(n,e)=>[n,0,0,0,e,0,0,0,1],$r=(n,e)=>{let t=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)t[3*i+r]=n[3*i]*e[r]+n[3*i+1]*e[3+r]+n[3*i+2]*e[6+r];return t},Xp=(n,e,t,i)=>({rotation:uo(n+(e?-t:t)),flip:e!==i}),st=n=>n&&n[n.length-1],qn=n=>n>=0&&n<2**32,fh=n=>n>=-(2**31)&&n<2**31,he=n=>{let e=0;for(;n.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+n.readBits(e)},Xn=n=>{let e=he(n);return e%2===0?-(e/2):(e+1)/2},ke=n=>n.constructor===Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n),dt=n=>n.constructor===DataView?n:ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n),$b=typeof globalThis.TextEncoder<"u"?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(e=""){let t=new Uint8Array(3*e.length),i=0;for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);if(s<128)t[i++]=s;else if(s<2048)t[i++]=192|s>>6,t[i++]=128|s&63;else if(s<55296||s>57343)t[i++]=224|s>>12,t[i++]=128|s>>6&63,t[i++]=128|s&63;else{let o=r+1<e.length?e.charCodeAt(r+1):0;s<56320&&o>=56320&&o<=57343?(s=65536+(s-55296<<10)+(o-56320),r++,t[i++]=240|s>>18,t[i++]=128|s>>12&63,t[i++]=128|s>>6&63,t[i++]=128|s&63):(t[i++]=239,t[i++]=191,t[i++]=189)}}return t.slice(0,i)}},ot=new $b,vn={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Sn={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},An={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},pl=n=>!n||n.primaries==null&&n.transfer==null&&n.matrix==null&&n.fullRange==null,Yr=n=>n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer||ArrayBuffer.isView(n),hi=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,t=new Promise(r=>{let s=!1;e=()=>{s||(r(),this.pending--,s=!0)}}),i=this.currentPromise;return this.currentPromise=t,this.pending++,await i,e}},ph=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join(""),mh=n=>(n=n>>1&1431655765|(n&1431655765)<<1,n=n>>2&858993459|(n&858993459)<<2,n=n>>4&252645135|(n&252645135)<<4,n=n>>8&16711935|(n&16711935)<<8,n=n>>16&65535|(n&65535)<<16,n>>>0),gh=(n,e,t)=>{let i=0,r=n.length-1,s=-1;for(;i<=r;){let o=i+(r-i+1)/2|0;t(n[o])<=e?(s=o,i=o+1):r=o-1}return s},Ui=()=>{let n,e;return{promise:new Promise((i,r)=>{n=i,e=r}),resolve:n,reject:e}},ft=n=>{throw new Error(`Unexpected value: ${n}`)},yh=(n,e,t)=>{let i=n.getUint8(e),r=n.getUint8(e+1),s=n.getUint8(e+2);return t?i|r<<8|s<<16:i<<16|r<<8|s},ho=(n,e,t,i)=>{t=t>>>0,t=t&16777215,i?(n.setUint8(e,t&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t>>>16&255)):(n.setUint8(e,t>>>16&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t&255))},$p=(n,e,t,i)=>{t=lt(t,-8388608,8388607),t<0&&(t=t+16777216&16777215),ho(n,e,t,i)},lt=(n,e,t)=>Math.max(e,Math.min(t,n)),Yp=(n,e,t)=>n+(e-n)*t,ml="und",gl=(n,e)=>Math.round(n/e)*e,jr=(n,e)=>Math.round(n*e)/e,xh=(n,e)=>Math.floor(n*e)/e,jp=n=>{let e=0;for(;n!==0;)n&=n-1,e++;return e},Yb=/^[a-z]{3}$/,Zp=n=>Yb.test(n),$n=1e6*(1+Number.EPSILON),Kp=(n,e)=>{let t=n<0?-1:1;n=Math.abs(n);let i=0,r=1,s=1,o=0,a=n;for(;;){let l=Math.floor(a),c=l*s+i,u=l*o+r;if(u>e)return{num:t*s,den:o};if(i=s,r=o,s=c,o=u,a=1/(a-l),!isFinite(a))break}return{num:t*s,den:o}},co=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}},lh=null,di=()=>lh!==null?lh:lh=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),ch=null,ki=()=>ch!==null?ch:ch=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),uh=null,Jp=()=>uh!==null?uh:uh=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent))),hh=null,Qp=()=>{if(hh!==null)return hh;if(typeof navigator>"u")return null;let n=/\bChrome\/(\d+)/.exec(navigator.userAgent);return n?hh=Number(n[1]):null},yl=n=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${n} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${n} is not available in this environment.`,em=n=>n instanceof DOMException&&n.name==="QuotaExceededError"&&/reclaimed/i.test(n.message),jb=(async()=>{})().constructor,en=n=>n instanceof jb||n instanceof Promise?!0:typeof n?.then=="function",Zr=function*(n){for(let e in n){let t=n[e];t!==void 0&&(yield{key:e,value:t})}},tm=n=>{switch(n.toLowerCase()){case"image/jpeg":case"image/jpg":return".jpg";case"image/png":return".png";case"image/gif":return".gif";case"image/webp":return".webp";case"image/bmp":return".bmp";case"image/svg+xml":return".svg";case"image/tiff":return".tiff";case"image/avif":return".avif";case"image/x-icon":case"image/vnd.microsoft.icon":return".ico";default:return null}},nm=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},im=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},bh=n=>typeof n=="number"&&!Number.isNaN(n),rm=(n,e)=>{let t=-1,i=1/0;for(let r=0;r<n.length;r++){let s=e(n[r]);(t===-1||s<i)&&(i=s,t=r)}return t},Kr=n=>{D(Number.isInteger(n.num)),D(Number.isInteger(n.den)),D(n.den!==0);let e=Math.abs(n.num),t=Math.abs(n.den);for(;t!==0;){let r=e%t;e=t,t=r}let i=e||1;return{num:n.num/i,den:n.den/i}},sm=(n,e)=>{if(typeof n!="object"||!n)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)},Hp=new Map,om=(n,e)=>{let t=globalThis[Symbol.for("mediabunny:workerUrl")];if(t!==void 0&&typeof t!="string"&&!(t instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(t!==void 0)return new Worker(t,{name:n});let i=Hp.get(e);return i||(i=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),Hp.set(e,i)),new Worker(i,{name:n})},am=n=>new Promise(e=>setTimeout(e,n)),xl=n=>Array.isArray(n)?n:[n],Ni=class{constructor(){this._listeners=new Map}on(e,t,i){this._listeners.has(e)||this._listeners.set(e,new Set);let r={fn:t,once:i?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,i]=e,r=this._listeners.get(t);if(r){for(let s of[...r])if(r.has(s)){s.once&&r.delete(s);try{s.fn(i)}catch(o){console.error(o)}}}}},lm=n=>n!==null&&typeof n=="object"&&Object.getPrototypeOf(n)===Object.prototype&&Object.values(n).every(e=>typeof e=="string")});var Mn,ze,fi=xe(()=>{ct();(function(n){n[n.Silent=0]="Silent",n[n.Errors=1]="Errors",n[n.Warnings=2]="Warnings",n[n.Info=3]="Info"})(Mn||(Mn={}));ze=class n{constructor(){}static get level(){return n._level}static set level(e){if(e!==Mn.Silent&&e!==Mn.Errors&&e!==Mn.Warnings&&e!==Mn.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");n._level=e}static get _emitter(){return n._emitterInstance??=new Ni}static on(e,t,i){return n._emitter.on(e,t,i)}static _error(...e){n._emitter._emit("error",e),n._level>=Mn.Errors&&console.error(...e)}static _warn(...e){n._emitter._emit("warn",e),n._level>=Mn.Warnings&&console.warn(...e)}static _info(...e){n._emitter._emit("info",e),n._level>=Mn.Info&&console.info(...e)}};ze._level=Mn.Info;ze._emitterInstance=null});var fo,po,cm,um,bl=xe(()=>{ct();fo=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof t!="string")throw new TypeError("mimeType must be a string.")}},po=class{constructor(e,t,i,r){if(this.data=e,this.mimeType=t,this.name=i,this.description=r,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!==void 0&&typeof t!="string")throw new TypeError("mimeType, when provided, must be a string.");if(i!==void 0&&typeof i!="string")throw new TypeError("name, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("description, when provided, must be a string.")}},cm=n=>{if(!n||typeof n!="object")throw new TypeError("tags must be an object.");if(n.title!==void 0&&typeof n.title!="string")throw new TypeError("tags.title, when provided, must be a string.");if(n.description!==void 0&&typeof n.description!="string")throw new TypeError("tags.description, when provided, must be a string.");if(n.artist!==void 0&&typeof n.artist!="string")throw new TypeError("tags.artist, when provided, must be a string.");if(n.album!==void 0&&typeof n.album!="string")throw new TypeError("tags.album, when provided, must be a string.");if(n.albumArtist!==void 0&&typeof n.albumArtist!="string")throw new TypeError("tags.albumArtist, when provided, must be a string.");if(n.trackNumber!==void 0&&(!Number.isInteger(n.trackNumber)||n.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(n.tracksTotal!==void 0&&(!Number.isInteger(n.tracksTotal)||n.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(n.discNumber!==void 0&&(!Number.isInteger(n.discNumber)||n.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(n.discsTotal!==void 0&&(!Number.isInteger(n.discsTotal)||n.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(n.genre!==void 0&&typeof n.genre!="string")throw new TypeError("tags.genre, when provided, must be a string.");if(n.date!==void 0&&(!(n.date instanceof Date)||Number.isNaN(n.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(n.creationTime!==void 0&&n.creationTime!==null&&(!(n.creationTime instanceof Date)||Number.isNaN(n.creationTime.getTime())))throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");if(n.beatsPerMinute!==void 0&&(!Number.isInteger(n.beatsPerMinute)||n.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(n.lyrics!==void 0&&typeof n.lyrics!="string")throw new TypeError("tags.lyrics, when provided, must be a string.");if(n.images!==void 0){if(!Array.isArray(n.images))throw new TypeError("tags.images, when provided, must be an array.");for(let e of n.images){if(!e||typeof e!="object")throw new TypeError("Each image in tags.images must be an object.");if(!(e.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if(typeof e.mimeType!="string")throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(e.kind))throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");if(e.name!==void 0&&typeof e.name!="string")throw new TypeError("Each image.name, when provided, must be a string.");if(e.description!==void 0&&typeof e.description!="string")throw new TypeError("Each image.description, when provided, must be a string.")}}if(n.comment!==void 0&&typeof n.comment!="string")throw new TypeError("tags.comment, when provided, must be a string.");if(n.raw!==void 0){if(!n.raw||typeof n.raw!="object")throw new TypeError("tags.raw, when provided, must be an object.");for(let e of Object.values(n.raw))if(e!==null&&typeof e!="string"&&!(Array.isArray(e)&&e.every(t=>typeof t=="string"))&&!(e instanceof Uint8Array)&&!(Array.isArray(e)&&e.every(t=>t instanceof Uint8Array))&&!(e instanceof fo)&&!(e instanceof po)&&!lm(e))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.")}},um=n=>{if(!n||typeof n!="object")throw new TypeError("disposition must be an object.");if(n.default!==void 0&&typeof n.default!="boolean")throw new TypeError("disposition.default must be a boolean.");if(n.primary!==void 0&&typeof n.primary!="boolean")throw new TypeError("disposition.primary must be a boolean.");if(n.forced!==void 0&&typeof n.forced!="boolean")throw new TypeError("disposition.forced must be a boolean.");if(n.original!==void 0&&typeof n.original!="boolean")throw new TypeError("disposition.original must be a boolean.");if(n.commentary!==void 0&&typeof n.commentary!="boolean")throw new TypeError("disposition.commentary must be a boolean.");if(n.hearingImpaired!==void 0&&typeof n.hearingImpaired!="boolean")throw new TypeError("disposition.hearingImpaired must be a boolean.");if(n.visuallyImpaired!==void 0&&typeof n.visuallyImpaired!="boolean")throw new TypeError("disposition.visuallyImpaired must be a boolean.")}});var Ve,mo=xe(()=>{Ve=class n{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(i-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new n(this.bytes);return e.pos=this.pos,e}}});var Yn,Jr,Zb,lr,_h,wh,Qr,hm,dm,vh,fm,pm,mm,gm,es,ym,go,ts=xe(()=>{mo();Yn=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Jr=[-1,1,2,3,4,5,6,8],Zb=[1,2,3,4,6,7,17,19,20,21,22],lr=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new Ve(n),t=_h(e),{frequencyIndex:i,sampleRate:r}=wh(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=Jr[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=wh(e).sampleRate,a=_h(e),a===22&&e.skipBits(4));let u=1024,d=null;if(Zb.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=ym(e),o=go(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}_h(e)===5&&e.readBits(1)&&(c=wh(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:i,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},_h=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},wh=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<Yn.length?Yn[e]:null}},Qr=n=>{let e=n.objectType===5||n.objectType===29,t=n.objectType===29,i=e?n.outputSampleRate/2:n.outputSampleRate,r=t?1:n.outputNumberOfChannels,s=n.programConfigElement?0:Jr.indexOf(r);if(s===-1)throw new TypeError(`Unsupported number of channels: ${n.outputNumberOfChannels}`);let o=16;n.objectType>=32&&(o+=6),vh(i)===15&&(o+=24),e&&(o+=9,vh(n.outputSampleRate)===15&&(o+=24));let a=Math.ceil(o/8)+(n.programConfigElement?pm(n.programConfigElement):0),l=new Uint8Array(a),c=new Ve(l);return hm(c,n.objectType),dm(c,i),c.writeBits(4,s),e&&(dm(c,n.outputSampleRate),hm(c,2)),c.writeBits(3,0),n.programConfigElement&&mm(c,n.programConfigElement),l.subarray(0,Math.ceil(c.pos/8))},hm=(n,e)=>{e<32?n.writeBits(5,e):(n.writeBits(5,31),n.writeBits(6,e-32))},dm=(n,e)=>{let t=vh(e);n.writeBits(4,t),t===15&&n.writeBits(24,e)},vh=n=>{let e=Yn.indexOf(n);return e===-1?15:e},fm=n=>{let{coreObjectType:e,frequencyIndex:t,frameLength:i}=n,{channelConfiguration:r,programConfigElement:s}=n;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=Yn.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(i!==1024)throw new Error(`AAC frame length ${i} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?pm(s):0)),a=new Ve(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),mm(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},pm=n=>64+n.comment.byteLength,mm=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength},gm=(n,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);n.pos=30,n.writeBits(13,e)},es=n=>{let e=new Ve(n);if(e.readBits(3)!==5)return null;let t=ym(e),i=e.pos/8;if(i>n.byteLength)throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");return{programConfigElement:t,size:i}},ym=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),s=n.readBits(4),o=n.readBits(4),a=n.readBits(2),l=n.readBits(3),c=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=v=>Array.from({length:v},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),p=f(r),m=f(s),g=f(o),y=Array.from({length:a},()=>n.readBits(4)),S=Array.from({length:l},()=>n.readBits(4)),x=Array.from({length:c},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let w=n.readBits(8),A=n.bytes.slice(n.pos/8,n.pos/8+w);return n.pos+=8*w,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:p,sideElements:m,backElements:g,lfeElementTags:y,assocDataElementTags:S,ccElements:x,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:A}},go=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length)});var xm,bm,_m=xe(()=>{xm=[48e3,44100,32e3],bm=[24e3,22050,16e3]});var Kb,cr,Sh=xe(()=>{Kb="1.66.7",cr=`Mediabunny v${Kb}`});var wm,Ht,_l=xe(()=>{ct();wm=new Uint8Array(0),Ht=class n{constructor(e,t,i,r,s=-1,o,a){if(this.data=e,this.type=t,this.timestamp=i,this.duration=r,this.sequenceNumber=s,e===wm&&o===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(o===void 0&&(o=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(i))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(r)||r<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(s))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(o)||o<0)throw new TypeError("byteLength must be a non-negative integer.");if(a!==void 0&&(typeof a!="object"||!a))throw new TypeError("sideData, when provided, must be an object.");if(a?.alpha!==void 0&&!(a.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(a?.alphaByteLength!==void 0&&(!Number.isInteger(a.alphaByteLength)||a.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=o,this.sideData=a??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===wm}get microsecondTimestamp(){return Math.trunc($n*this.timestamp)}get microsecondDuration(){return Math.trunc($n*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,t){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let i=new Uint8Array(e.byteLength);return e.copyTo(i),new n(i,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,t)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new n(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}}});var vm,Sm,Am=xe(()=>{vm=2082844800,Sm=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isQuickTime?"quicktime":"mp4");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings)];t+=`; codecs="${i.join(", ")}"`}return t}});var yo,wl,Ah,Mm,Mh=xe(()=>{ns();yo=8,wl=16,Ah=n=>{let e=0;for(let t=0;t<4;t++){e<<=7;let i=pi(n);if(e|=i&127,(i&128)===0)break}return e},Mm=n=>{if(pi(n)!==3)throw new Error("Invalid esds: expected ES_Descriptor.");Ah(n),n.skip(2);let t=pi(n),i=(t&128)!==0,r=(t&64)!==0,s=(t&32)!==0;if(i&&n.skip(2),r){let d=pi(n);n.skip(d)}if(s&&n.skip(2),pi(n)!==4)throw new Error("Invalid esds: expected DecoderConfigDescriptor.");let a=Ah(n),l=n.filePos,c=pi(n);n.skip(12);let u=null;if(a>n.filePos-l){if(pi(n)!==5)throw new Error("Invalid esds: expected DecoderSpecificInfo.");let h=Ah(n);u=vl(n,h)}return{objectTypeIndication:c,decoderSpecificInfo:u}}});var jn,ur,is,ln,$,Jb,Qb,z3,Sl,Eh,Ch,zi,Al,Rh,Em,e_,V3,Cm,Rm=xe(()=>{ct();jn=class{constructor(e){this.value=e}},ur=class{constructor(e){this.value=e}},is=class{constructor(e){this.value=e}},ln=class{constructor(e){this.value=e}};(function(n){n[n.EBML=440786851]="EBML",n[n.EBMLVersion=17030]="EBMLVersion",n[n.EBMLReadVersion=17143]="EBMLReadVersion",n[n.EBMLMaxIDLength=17138]="EBMLMaxIDLength",n[n.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",n[n.DocType=17026]="DocType",n[n.DocTypeVersion=17031]="DocTypeVersion",n[n.DocTypeReadVersion=17029]="DocTypeReadVersion",n[n.Void=236]="Void",n[n.Segment=408125543]="Segment",n[n.SeekHead=290298740]="SeekHead",n[n.Seek=19899]="Seek",n[n.SeekID=21419]="SeekID",n[n.SeekPosition=21420]="SeekPosition",n[n.Duration=17545]="Duration",n[n.Info=357149030]="Info",n[n.TimestampScale=2807729]="TimestampScale",n[n.DateUTC=17505]="DateUTC",n[n.Title=31657]="Title",n[n.MuxingApp=19840]="MuxingApp",n[n.WritingApp=22337]="WritingApp",n[n.Tracks=374648427]="Tracks",n[n.TrackEntry=174]="TrackEntry",n[n.TrackNumber=215]="TrackNumber",n[n.TrackUID=29637]="TrackUID",n[n.TrackType=131]="TrackType",n[n.FlagEnabled=185]="FlagEnabled",n[n.FlagDefault=136]="FlagDefault",n[n.FlagForced=21930]="FlagForced",n[n.FlagOriginal=21934]="FlagOriginal",n[n.FlagHearingImpaired=21931]="FlagHearingImpaired",n[n.FlagVisualImpaired=21932]="FlagVisualImpaired",n[n.FlagCommentary=21935]="FlagCommentary",n[n.FlagLacing=156]="FlagLacing",n[n.MaxBlockAdditionID=21998]="MaxBlockAdditionID",n[n.Name=21358]="Name",n[n.Language=2274716]="Language",n[n.LanguageBCP47=2274717]="LanguageBCP47",n[n.CodecID=134]="CodecID",n[n.CodecPrivate=25506]="CodecPrivate",n[n.CodecDelay=22186]="CodecDelay",n[n.SeekPreRoll=22203]="SeekPreRoll",n[n.DefaultDuration=2352003]="DefaultDuration",n[n.Video=224]="Video",n[n.PixelWidth=176]="PixelWidth",n[n.PixelHeight=186]="PixelHeight",n[n.DisplayWidth=21680]="DisplayWidth",n[n.DisplayHeight=21690]="DisplayHeight",n[n.DisplayUnit=21682]="DisplayUnit",n[n.StereoMode=21432]="StereoMode",n[n.AlphaMode=21440]="AlphaMode",n[n.Audio=225]="Audio",n[n.SamplingFrequency=181]="SamplingFrequency",n[n.OutputSamplingFrequency=30901]="OutputSamplingFrequency",n[n.Channels=159]="Channels",n[n.BitDepth=25188]="BitDepth",n[n.SimpleBlock=163]="SimpleBlock",n[n.BlockGroup=160]="BlockGroup",n[n.Block=161]="Block",n[n.BlockAdditions=30113]="BlockAdditions",n[n.BlockMore=166]="BlockMore",n[n.BlockAdditional=165]="BlockAdditional",n[n.BlockAddID=238]="BlockAddID",n[n.BlockDuration=155]="BlockDuration",n[n.ReferenceBlock=251]="ReferenceBlock",n[n.Cluster=524531317]="Cluster",n[n.Timestamp=231]="Timestamp",n[n.Cues=475249515]="Cues",n[n.CuePoint=187]="CuePoint",n[n.CueTime=179]="CueTime",n[n.CueTrackPositions=183]="CueTrackPositions",n[n.CueTrack=247]="CueTrack",n[n.CueClusterPosition=241]="CueClusterPosition",n[n.CueRelativePosition=240]="CueRelativePosition",n[n.Colour=21936]="Colour",n[n.MatrixCoefficients=21937]="MatrixCoefficients",n[n.TransferCharacteristics=21946]="TransferCharacteristics",n[n.Primaries=21947]="Primaries",n[n.Range=21945]="Range",n[n.Projection=30320]="Projection",n[n.ProjectionType=30321]="ProjectionType",n[n.ProjectionPoseYaw=30323]="ProjectionPoseYaw",n[n.ProjectionPosePitch=30324]="ProjectionPosePitch",n[n.ProjectionPoseRoll=30325]="ProjectionPoseRoll",n[n.Attachments=423732329]="Attachments",n[n.AttachedFile=24999]="AttachedFile",n[n.FileDescription=18046]="FileDescription",n[n.FileName=18030]="FileName",n[n.FileMediaType=18016]="FileMediaType",n[n.FileData=18012]="FileData",n[n.FileUID=18094]="FileUID",n[n.Chapters=272869232]="Chapters",n[n.Tags=307544935]="Tags",n[n.Tag=29555]="Tag",n[n.Targets=25536]="Targets",n[n.TargetTypeValue=26826]="TargetTypeValue",n[n.TargetType=25546]="TargetType",n[n.TagTrackUID=25541]="TagTrackUID",n[n.TagEditionUID=25545]="TagEditionUID",n[n.TagChapterUID=25540]="TagChapterUID",n[n.TagAttachmentUID=25542]="TagAttachmentUID",n[n.SimpleTag=26568]="SimpleTag",n[n.TagName=17827]="TagName",n[n.TagLanguage=17530]="TagLanguage",n[n.TagString=17543]="TagString",n[n.TagBinary=17541]="TagBinary",n[n.ContentEncodings=28032]="ContentEncodings",n[n.ContentEncoding=25152]="ContentEncoding",n[n.ContentEncodingOrder=20529]="ContentEncodingOrder",n[n.ContentEncodingScope=20530]="ContentEncodingScope",n[n.ContentCompression=20532]="ContentCompression",n[n.ContentCompAlgo=16980]="ContentCompAlgo",n[n.ContentCompSettings=16981]="ContentCompSettings",n[n.ContentEncryption=20533]="ContentEncryption"})($||($={}));Jb=[$.EBML,$.Segment],Qb=[$.SeekHead,$.Info,$.Cluster,$.Tracks,$.Cues,$.Attachments,$.Chapters,$.Tags],z3=[...Jb,...Qb],Sl=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,Eh=n=>n<1n<<8n?1:n<1n<<16n?2:n<1n<<24n?3:n<1n<<32n?4:n<1n<<40n?5:n<1n<<48n?6:n<1n<<56n?7:8,Ch=n=>n>=-64&&n<64?1:n>=-8192&&n<8192?2:n>=-(1<<20)&&n<1<<20?3:n>=-(1<<27)&&n<1<<27?4:n>=-(2**34)&&n<2**34?5:6,zi=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML varint size not supported "+n)},Al=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}writeByte(e){this.helperView.setUint8(0,e),this.writer.write(this.helper.subarray(0,1))}writeFloat32(e){this.helperView.setFloat32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeFloat64(e){this.helperView.setFloat64(0,e,!1),this.writer.write(this.helper)}writeUnsignedInt(e,t=Sl(e)){let i=0;switch(t){case 6:this.helperView.setUint8(i++,e/2**40|0);case 5:this.helperView.setUint8(i++,e/2**32|0);case 4:this.helperView.setUint8(i++,e>>24);case 3:this.helperView.setUint8(i++,e>>16);case 2:this.helperView.setUint8(i++,e>>8);case 1:this.helperView.setUint8(i++,e);break;default:throw new Error("Bad unsigned int size "+t)}this.writer.write(this.helper.subarray(0,i))}writeUnsignedBigInt(e,t=Eh(e)){let i=0;for(let r=t-1;r>=0;r--)this.helperView.setUint8(i++,Number(e>>BigInt(r*8)&0xffn));this.writer.write(this.helper.subarray(0,i))}writeSignedInt(e,t=Ch(e)){e<0&&(e+=2**(t*8)),this.writeUnsignedInt(e,t)}writeVarInt(e,t=zi(e)){if(e>=2**(7*t)-1)throw new Error(`EBML variable-size integer ${e} doesn't fit into ${t} bytes.`);let i=0;switch(t){case 1:this.helperView.setUint8(i++,128|e);break;case 2:this.helperView.setUint8(i++,64|e>>8),this.helperView.setUint8(i++,e);break;case 3:this.helperView.setUint8(i++,32|e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 4:this.helperView.setUint8(i++,16|e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 5:this.helperView.setUint8(i++,8|e/2**32&7),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;case 6:this.helperView.setUint8(i++,4|e/2**40&3),this.helperView.setUint8(i++,e/2**32|0),this.helperView.setUint8(i++,e>>24),this.helperView.setUint8(i++,e>>16),this.helperView.setUint8(i++,e>>8),this.helperView.setUint8(i++,e);break;default:throw new Error("Bad EBML varint size "+t)}this.writer.write(this.helper.subarray(0,i))}writeAsciiString(e){this.writer.write(new Uint8Array(e.split("").map(t=>t.charCodeAt(0))))}writeEBML(e){if(e!==null)if(e instanceof Uint8Array)this.writer.write(e);else if(Array.isArray(e))for(let t of e)this.writeEBML(t);else if(this.offsets.set(e,this.writer.getPos()),this.writeUnsignedInt(e.id),Array.isArray(e.data))if(e.size===void 0)this.writeVarInt(Rh(e.data)),this.dataOffsets.set(e,this.writer.getPos()),this.writeEBML(e.data);else{let t=this.writer.getPos(),i=e.size===-1?1:e.size;e.size===-1?this.writeByte(255):this.writer.seek(this.writer.getPos()+i);let r=this.writer.getPos();if(this.dataOffsets.set(e,r),this.writeEBML(e.data),e.size!==-1){let s=this.writer.getPos()-r,o=this.writer.getPos();this.writer.seek(t),this.writeVarInt(s,i),this.writer.seek(o)}}else if(typeof e.data=="number"){let t=e.size??Sl(e.data);this.writeVarInt(t),this.writeUnsignedInt(e.data,t)}else if(typeof e.data=="bigint"){let t=e.size??Eh(e.data);this.writeVarInt(t),this.writeUnsignedBigInt(e.data,t)}else if(typeof e.data=="string")this.writeVarInt(e.data.length),this.writeAsciiString(e.data);else if(e.data instanceof Uint8Array)this.writeVarInt(e.data.byteLength,e.size),this.writer.write(e.data);else if(e.data instanceof jn)this.writeVarInt(4),this.writeFloat32(e.data.value);else if(e.data instanceof ur)this.writeVarInt(8),this.writeFloat64(e.data.value);else if(e.data instanceof is){let t=e.size??Ch(e.data.value);this.writeVarInt(t),this.writeSignedInt(e.data.value,t)}else if(e.data instanceof ln){let t=ot.encode(e.data.value);this.writeVarInt(t.length),this.writer.write(t)}else ft(e.data)}},Rh=n=>{if(n===null)return 0;if(n instanceof Uint8Array)return n.byteLength;if(Array.isArray(n))return n.reduce((i,r)=>i+Rh(r),0);let e,t;return Array.isArray(n.data)?(e=Rh(n.data),t=n.size===void 0?zi(e):n.size===-1?1:n.size):typeof n.data=="number"?(e=n.size??Sl(n.data),t=zi(e)):typeof n.data=="bigint"?(e=n.size??Eh(n.data),t=zi(e)):typeof n.data=="string"?(e=n.data.length,t=zi(e)):n.data instanceof Uint8Array?(e=n.data.byteLength,t=n.size??zi(e)):n.data instanceof jn?(e=4,t=1):n.data instanceof ur?(e=8,t=1):n.data instanceof is?(e=n.size??Ch(n.data.value),t=zi(e)):(D(n.data instanceof ln),e=ot.encode(n.data.value).length,t=zi(e)),Sl(n.id)+t+e},Em=Date.UTC(2001,0,1),e_=8,V3=2*e_,Cm={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"}});var Pm,Im=xe(()=>{Pm=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isWebM?"webm":"x-matroska");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings.filter(Boolean))];t+=`; codecs="${i.join(", ")}"`}return t}});var t_,n_,Fm,Bm,wo,Zn,Tl,i_,mi,r_,s_,xo,Lm,Dm,rs,bo,Om,El,Ph,Nm,o_,vo,Um,a_,l_,c_,Ml,Vi,tn,Tn,hr,km,zm,_o,Vm,u_,Hm,So=xe(()=>{ct();fi();t_=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},n_=(function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i});im();Fm=-1/0,Bm=-1/0,wo=null;typeof FinalizationRegistry<"u"&&(wo=new FinalizationRegistry(n=>{let e=performance.now();n.type==="video"?(e-Fm>=1e3&&(ze._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),Fm=e),typeof VideoFrame<"u"&&n.data instanceof VideoFrame&&n.data.close()):(e-Bm>=1e3&&(ze._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),Bm=e),typeof AudioData<"u"&&n.data instanceof AudioData&&n.data.close())}));Zn=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},Tl=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],i_=new Set(Tl),mi=class n{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc($n*this.timestamp)}get microsecondDuration(){return Math.trunc($n*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,t){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.format===void 0||!i_.has(t.format))throw new TypeError("init.format must be one of: "+Tl.join(", "));if(!Number.isInteger(t.codedWidth)||t.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(t.codedHeight)||t.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let o of t.layout){if(!o||typeof o!="object"||Array.isArray(o))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(o.offset)||o.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(o.stride)||o.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let s=vo(t.format).length;if(t.layout.length!==s)throw new TypeError(`init.layout must have ${s} entries for format ${t.format}.`)}if(t.visibleRect!==void 0&&Ph(t.visibleRect),t.displayWidth!==void 0&&(!Number.isInteger(t.displayWidth)||t.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(t.displayHeight!==void 0&&(!Number.isInteger(t.displayHeight)||t.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(t.displayWidth!==void 0!=(t.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=t.format,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0;let i=t.layout??o_(t.format,t.codedWidth,t.codedHeight),r=t.colorSpace??null;r===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?r={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:r={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:t.visibleRect?.left??0,top:t.visibleRect?.top??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},t.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?t.displayWidth:t.displayHeight,this.squarePixelHeight=this.rotation%180===0?t.displayHeight:t.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=t._doNotCopy?ke(e):ke(e).slice(),this._layout=i,this.colorSpace=new rs(r)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(t?.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t?.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(t?.timestamp!==void 0&&!Number.isFinite(t?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(t?.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");t?.visibleRect!==void 0&&Ph(t.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=t?.rotation??0,this.flip=t?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=t?.timestamp??e.timestamp/1e6,this.duration=t?.duration??(e.duration??0)/1e6;let{primaries:i,transfer:r,matrix:s,fullRange:o}=e.colorSpace;this.colorSpace=new rs({primaries:i!==null&&i in vn?i:null,transfer:r!==null&&r in Sn?r:null,matrix:s!==null&&s in An?s:null,fullRange:o})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.visibleRect!==void 0&&Ph(t.visibleRect),typeof VideoFrame<"u")return new n(new VideoFrame(e,{timestamp:Math.trunc(t.timestamp*$n),duration:Math.trunc((t.duration??0)*$n)||void 0,visibleRect:t.visibleRect&&{x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height}}),t);let i=0,r=0;if("naturalWidth"in e?(i=e.naturalWidth,r=e.naturalHeight):"videoWidth"in e?(i=e.videoWidth,r=e.videoHeight):"width"in e&&(i=Number(e.width),r=Number(e.height)),!i||!r)throw new TypeError("Could not determine dimensions.");let s=t.visibleRect??{left:0,top:0,width:i,height:r},o=new OffscreenCanvas(s.width,s.height),a=o.getContext("2d",{alpha:ki(),willReadFrequently:!0});if(!a)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");a.drawImage(e,-s.left,-s.top),this._data=o,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:s.width,height:s.height},this.squarePixelWidth=s.width,this.squarePixelHeight=s.height,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=new rs({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Zn){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!Tl.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=t?.encodeOptions??{},this.pixelAspectRatio=Kr({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),wo?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return D(this._data!==null),this._data instanceof Zn?new n(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):bo(this._data)?new n(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(D(this._layout),new n(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new n(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(wo?.unregister(this),this._data instanceof Zn?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):bo(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(Nm(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return bo(this._data)?this._data.allocationSize(e):Um(this,e).allocationSize}async copyTo(e,t={}){if(!Yr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(Nm(t),this._closed)throw new Error("VideoSample is closed.");if((t.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(D(this._data!==null),bo(this._data))return this._data.copyTo(e,t);if(t.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(t.format))if(this._data instanceof Zn){let c={stack:[],error:void 0,hasError:!1};try{let u=t_(c,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},t.colorSpace??"srgb"),!1);if(!(u instanceof n))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,t)}catch(u){c.error=u,c.hasError=!0}finally{n_(c)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let c=this.toVideoFrame();try{return await c.copyTo(e,t)}finally{c.close()}}let i=Um(this,t);D(this.format);let r=ke(e);if(r.byteLength<i.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${i.allocationSize}, Available: ${r.byteLength}`);let s=vo(this.format),o;if(this._data instanceof Zn){let c=this._data.getDataPlanes();if(en(c)&&(c=await c),!Array.isArray(c)||c.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');o=c}else if(this._data instanceof Uint8Array)D(this._layout),D(this._layout.length===s.length),o=this._layout.map((c,u)=>{let d=Math.ceil((this.visibleRect.top+this.visibleRect.height)/s[u].heightDivisor);return{data:this._data.subarray(c.offset,c.offset+c.stride*d),stride:c.stride}});else{let u=this._data.getContext("2d");D(u);let d=u.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:ke(d.data),stride:4*this.codedWidth}]}let a=[],l=s.length;for(let c=0;c<l;c++){let u=i.computedLayouts[c],d=o[c].stride,h=o[c].data,f=u.sourceTop*d;f+=u.sourceLeftBytes;let p=u.destinationOffset,m=u.sourceWidthBytes,g={offset:p,stride:u.destinationStride};for(let y=0;y<u.sourceHeight;y++){if(f+m>h.byteLength)throw new Error("Source buffer OOB read.");if(p+m>r.byteLength)throw new Error("Destination buffer OOB write.");let S=h.subarray(f,f+m);r.set(S,p),f+=d,p+=u.destinationStride}a.push(g)}if(t.format!==void 0){let c=this.format.startsWith("RGB")!==t.format.startsWith("RGB"),u=this.format.includes("X")&&t.format.includes("A");if(c||u){let d=i.computedLayouts[0];for(let h=0;h<d.sourceHeight;h++){let f=d.destinationOffset+h*d.destinationStride,p=f+d.sourceWidthBytes;for(let m=f;m<p;m+=4){if(c){let g=r[m],y=r[m+2];r[m]=y,r[m+2]=g}u&&(r[m+3]=255)}}}}return a}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");D(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Zn){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let t=this._data.getDataPlanes();if(en(t))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let i=t.reduce((a,l)=>a+l.data.byteLength,0),r=new Uint8Array(i),s=0,o=[];for(let a of t)r.set(a.data,s),o.push(s),s+=a.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((a,l)=>({offset:o[l],stride:a.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return bo(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(D(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,i,r,s,o,a,l,c){let u=0,d=0,h=this.displayWidth,f=this.displayHeight,p=0,m=0,g=this.displayWidth,y=this.displayHeight;if(o!==void 0?(u=t,d=i,h=r,f=s,p=o,m=a,l!==void 0?(g=l,y=c):(g=h,y=f)):(p=t,m=i,r!==void 0&&(g=r,y=s)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(d))throw new TypeError("sy must be a number.");if(!Number.isFinite(h)||h<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(p))throw new TypeError("dx must be a number.");if(!Number.isFinite(m))throw new TypeError("dy must be a number.");if(!Number.isFinite(g)||g<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(y)||y<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:d,sWidth:h,sHeight:f}=this._unmapSourceRegion(u,d,h,f,this.rotation,this.flip));let S=this.toCanvasImageSource();e.save();let x=p+g/2,w=m+y/2;e.translate(x,w),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let A=this.rotation%180===0?1:g/y;e.scale(1/A,A),e.drawImage(S,u,d,h,f,-g/2,-y/2,g,y),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(t.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");t.crop!==void 0&&El(t.crop,"options.");let i=e.canvas.width,r=e.canvas.height,s=t.rotation??this.rotation,o=t.flip??this.flip,[a,l]=s%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=t.crop;c&&(c=Om(c,a,l));let u,d,h,f,{sx:p,sy:m,sWidth:g,sHeight:y}=this._unmapSourceRegion(c?.left??0,c?.top??0,c?.width??a,c?.height??l,s,o);if(t.fit==="fill")u=0,d=0,h=i,f=r;else{let[w,A]=c?[c.width,c.height]:[a,l],v=t.fit==="contain"?Math.min(i/w,r/A):Math.max(i/w,r/A);h=w*v,f=A*v,u=(i-h)/2,d=(r-f)/2}let S=this.toCanvasImageSource();e.save();let x=s%180===0?1:h/f;e.translate(i/2,r/2),o&&e.scale(-1,1),e.rotate(s*Math.PI/180),e.scale(1/x,x),e.translate(-i/2,-r/2),e.drawImage(S,p,m,g,y,u,d,h,f),e.restore()}_unmapSourceRegion(e,t,i,r,s,o){return o&&(e=(s%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-i),s===90?[e,t,i,r]=[t,this.squarePixelHeight-e-i,r,i]:s===180?[e,t]=[this.squarePixelWidth-e-i,this.squarePixelHeight-t-r]:s===270&&([e,t,i,r]=[this.squarePixelWidth-t-r,e,r,i]),{sx:e,sy:t,sWidth:i,sHeight:r}}_drawWithFitAndMipmapping(e,t,i){let r=e.width,s=e.height,[o,a]=i.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=i.crop?i.crop.width:o,c=i.crop?i.crop.height:a,u=0;2*r<l&&2*s<c&&(u=Math.floor(Math.log2(Math.min(l/r,c/s))));let d=r*2**u,h=s*2**u,{canvas:f,context:p,isNew:m}=u>0?Dm(d,h):{canvas:e,context:t,isNew:i.targetIsFresh};p.imageSmoothingQuality="high",i.fillBlack?(p.fillStyle="black",p.fillRect(0,0,d,h)):m||p.clearRect(0,0,d,h),this.drawWithFit(p,{fit:i.fit,rotation:i.rotation,flip:i.flip,crop:i.crop}),p.globalCompositeOperation="copy";for(let g=u;g>1;g--){let y=r*2**g,S=s*2**g;p.drawImage(f,0,0,y,S,0,0,y/2,S/2)}p.globalCompositeOperation="source-over",u>0&&(t.imageSmoothingQuality="high",t.globalCompositeOperation="copy",t.drawImage(f,0,0,2*r,2*s,0,0,r,s),t.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(D(this._data!==null),this._data instanceof Zn||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&El(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:t,flip:i}=Xp(this.rotation,this.flip,e.rotate??0,e.flip??!1),[r,s]=t%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=e.crop;o&&(o=Om(o,r,s));let a=o?o.width:r,l=o?o.height:s,c=a/l,u,d;e.width!==void 0&&e.height===void 0?(u=e.width,d=u/c):e.width===void 0&&e.height!==void 0?(d=e.height,u=d*c):e.width!==void 0&&e.height!==void 0?(u=e.width,d=e.height):(u=a,d=l),u=gl(u,e.roundDimensionsTo??1),d=gl(d,e.roundDimensionsTo??1);let h={width:u,height:d,fit:e.fit??"fill",rotation:t,flip:i,crop:o??{left:0,top:0,width:r,height:s},alpha:e.alpha??"keep"};for(let g of r_){let y=g(this,h);if(en(y)&&(y=await y),y!==null)return y}let{canvas:f,context:p,isNew:m}=Dm(h.width,h.height);return this._drawWithFitAndMipmapping(f,p,{fit:h.fit,rotation:h.rotation,flip:h.flip,crop:h.crop,targetIsFresh:m,fillBlack:h.alpha==="discard"}),new n(f,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},r_=[],s_=3,xo=[],Lm=0,Dm=(n,e)=>{for(let r of xo)if(r.canvas.width===n&&r.canvas.height===e)return r.age=Lm++,{canvas:r.canvas,context:r.context,isNew:!1};let t;if(typeof OffscreenCanvas<"u")t=new OffscreenCanvas(n,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");t=document.createElement("canvas"),t.width=n,t.height=e}let i=t.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!i)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return xo.length>=s_&&xo.splice(rm(xo,r=>r.age),1),xo.push({canvas:t,context:i,age:Lm++}),{canvas:t,context:i,isNew:!0}},rs=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let t=Object.keys(vn);if(e.primaries!=null&&!t.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);let i=Object.keys(Sn);if(e.transfer!=null&&!i.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${i.join(", ")}.`);let r=Object.keys(An);if(e.matrix!=null&&!r.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},bo=n=>typeof VideoFrame<"u"&&n instanceof VideoFrame,Om=(n,e,t)=>{let i=Math.min(n.left,e),r=Math.min(n.top,t),s=Math.min(n.width,e-i),o=Math.min(n.height,t-r);return D(s>=0),D(o>=0),{left:i,top:r,width:s,height:o}},El=(n,e)=>{if(!n||typeof n!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},Ph=n=>{if(sm(n,"init.visibleRect"),n.width===0||n.height===0)throw new TypeError("init.visibleRect must not be empty.")},Nm=n=>{if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(n.colorSpace!==void 0&&!["display-p3","srgb"].includes(n.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(n.format!==void 0&&typeof n.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(n.layout!==void 0){if(!Array.isArray(n.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of n.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(n.rect!==void 0){if(!n.rect||typeof n.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(n.rect.x!==void 0&&(!Number.isInteger(n.rect.x)||n.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(n.rect.y!==void 0&&(!Number.isInteger(n.rect.y)||n.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(n.rect.width!==void 0&&(!Number.isInteger(n.rect.width)||n.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(n.rect.height!==void 0&&(!Number.isInteger(n.rect.height)||n.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},o_=(n,e,t)=>{let i=vo(n),r=[],s=0;for(let o of i){let a=Math.ceil(e/o.widthDivisor),l=Math.ceil(t/o.heightDivisor),c=a*o.sampleBytes,u=c*l;r.push({offset:s,stride:c}),s+=u}return r},vo=n=>{let e=(t,i,r,s,o)=>{let a=[{sampleBytes:t,widthDivisor:1,heightDivisor:1},{sampleBytes:i,widthDivisor:r,heightDivisor:s},{sampleBytes:i,widthDivisor:r,heightDivisor:s}];return o&&a.push({sampleBytes:t,widthDivisor:1,heightDivisor:1}),a};switch(n){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:ft(n),D(!1)}},Um=(n,e)=>{let t={x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height},i=e.rect,r=a_(t,i,n.visibleRect.left+n.visibleRect.width,n.visibleRect.top+n.visibleRect.height,n.format),s=e.layout,o;if(!e.format||e.format===n.format)o=n.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))o=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return c_(r,o,s)},a_=(n,e,t,i,r)=>{let s={...n};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>t)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>i)throw new TypeError("visibleRect exceeds codedHeight.");s.x=e.x||0,s.y=e.y||0,s.width=e.width||0,s.height=e.height||0}if(!l_(r,s))throw new TypeError("visibleRect alignment is invalid for the format.");return s},l_=(n,e)=>{if(n===null)return!0;let t=vo(n);for(let i=0;i<t.length;i++){let r=t[i],s=r.widthDivisor,o=r.heightDivisor;if((e.x||0)%s!==0||(e.y||0)%o!==0)return!1}return!0},c_=(n,e,t)=>{let i=vo(e),r=i.length;if(t!==void 0&&t.length!==r)throw new TypeError(`Layout must have ${r} planes.`);let s=0,o=[],a=[];for(let l=0;l<r;l++){let c=i[l],u=c.sampleBytes,d=c.widthDivisor,h=c.heightDivisor,f={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(f.sourceTop=Math.ceil(Math.trunc(n.y||0)/h),f.sourceHeight=Math.ceil(Math.trunc(n.height||0)/h),f.sourceLeftBytes=Math.floor(Math.trunc(n.x||0)/d)*u,f.sourceWidthBytes=Math.ceil(Math.trunc(n.width||0)/d)*u,t!==void 0){let g=t[l];if(g.stride<f.sourceWidthBytes)throw new TypeError(`Stride for plane ${l} is too small.`);f.destinationOffset=g.offset,f.destinationStride=g.stride}else f.destinationOffset=s,f.destinationStride=f.sourceWidthBytes;let m=f.destinationStride*f.sourceHeight+f.destinationOffset;if(m>4294967295)throw new TypeError("Allocation size exceeds limit.");a.push(m),s=Math.max(s,m);for(let g=0;g<l;g++){let y=o[g];if(!(a[l]<=y.destinationOffset||a[g]<=f.destinationOffset))throw new TypeError("Planes overlap.")}o.push(f)}return{allocationSize:s,computedLayouts:o}},Ml=new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]),Vi=class{constructor(){this._referenceCount=0}},tn=class n{get microsecondTimestamp(){return Math.trunc($n*this.timestamp)}get microsecondDuration(){return Math.trunc($n*this.duration)}constructor(e){if(this._closed=!1,_o(e)){if(e.format===null)throw new TypeError("AudioData with null format is not supported.");this._data=e,this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=e.numberOfFrames,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp/1e6,this.duration=e.numberOfFrames/e.sampleRate}else if(e instanceof Vi){if(this.format=e.getFormat(),!Ml.has(this.format))throw new TypeError("getFormat() must return an AudioSampleFormat.");if(this.sampleRate=e.getSampleRate(),!Number.isInteger(this.sampleRate)||this.sampleRate<=0)throw new TypeError("getSampleRate() must return a positive integer.");if(this.numberOfFrames=e.getNumberOfFrames(),!Number.isInteger(this.numberOfFrames)||this.numberOfFrames<0)throw new TypeError("getNumberOfFrames() must return a non-negative integer.");if(this.numberOfChannels=e.getNumberOfChannels(),!Number.isInteger(this.numberOfChannels)||this.numberOfChannels<=0)throw new TypeError("getNumberOfChannels() must return a positive integer.");if(this.timestamp=e.getTimestamp(),!Number.isFinite(this.timestamp))throw new TypeError("getTimestamp() must return a finite number.");this.duration=this.numberOfFrames/this.sampleRate,this._data=e,e._referenceCount++}else{if(!e||typeof e!="object")throw new TypeError("Invalid AudioDataInit: must be an object.");if(!Ml.has(e.format))throw new TypeError("Invalid AudioDataInit: invalid format.");if(!Number.isFinite(e.sampleRate)||e.sampleRate<=0)throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");if(!Number.isInteger(e.numberOfChannels)||e.numberOfChannels<=0)throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");if(!Number.isFinite(e?.timestamp))throw new TypeError("init.timestamp must be a number.");let t=e.data.byteLength/(Tn(e.format)*e.numberOfChannels);if(!Number.isInteger(t))throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=t,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp,this.duration=t/e.sampleRate;let i;if(e.data instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e.data instanceof SharedArrayBuffer)i=new Uint8Array(e.data);else if(ArrayBuffer.isView(e.data))i=new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength);else throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");let r=this.numberOfFrames*this.numberOfChannels*Tn(this.format);if(i.byteLength<r)throw new TypeError("Invalid AudioDataInit: insufficient data size.");this._data=e._doNotCopy?i:i.slice()}wo?.register(this,{type:"audio",data:this._data},this)}allocationSize(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(e.planeIndex)||e.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(e.format!==void 0&&!Ml.has(e.format))throw new TypeError("Invalid format.");if(e.frameOffset!==void 0&&(!Number.isInteger(e.frameOffset)||e.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(e.frameCount!==void 0&&(!Number.isInteger(e.frameCount)||e.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let t=e.format??this.format,i=e.frameOffset??0;if(i>0&&i>=this.numberOfFrames)throw new RangeError("frameOffset out of range");let r=e.frameCount!==void 0?e.frameCount:this.numberOfFrames-i;if(r>this.numberOfFrames-i)throw new RangeError("frameCount out of range");let s=Tn(t),o=hr(t);if(o&&e.planeIndex>=this.numberOfChannels)throw new RangeError("planeIndex out of range");if(!o&&e.planeIndex!==0)throw new RangeError("planeIndex out of range");return(o?r:r*this.numberOfChannels)*s}copyTo(e,t){if(!Yr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(t.planeIndex)||t.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(t.format!==void 0&&!Ml.has(t.format))throw new TypeError("Invalid format.");if(t.frameOffset!==void 0&&(!Number.isInteger(t.frameOffset)||t.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(t.frameCount!==void 0&&(!Number.isInteger(t.frameCount)||t.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let{format:i,frameCount:r,frameOffset:s}=t,{planeIndex:o}=t,a=this.format,l=i??this.format;if(!l)throw new Error("Destination format not determined");let c=this.numberOfFrames,u=this.numberOfChannels,d=s??0;if(d>0&&d>=c)throw new RangeError("frameOffset out of range");let h=r!==void 0?r:c-d;if(h>c-d)throw new RangeError("frameCount out of range");let f=Tn(l),p=hr(l);if(p&&o>=u)throw new RangeError("planeIndex out of range");if(!p&&o!==0)throw new RangeError("planeIndex out of range");let g=(p?h:h*u)*f;if(e.byteLength<g)throw new RangeError("Destination buffer is too small");let y=dt(e),S=zm(l);if(_o(this._data))if(di()&&u>2&&l!==a){u_(this._data,y,a,l,u,o,d,h);return}else try{this._data.copyTo(e,{planeIndex:o,frameOffset:d,frameCount:h,format:l});return}catch(b){if(l==="f32-planar")throw b;a="f32-planar"}let x=km(a),w=Tn(a),A=hr(a),v;if(this._data instanceof Vi){let b=_=>{let R=this._data.getDataPlane(_);if(!(R instanceof Uint8Array))throw new TypeError("getDataPlane() must return a Uint8Array.");let U=c*w*(A?1:u);if(R.byteLength!==U)throw new TypeError(`Data plane ${_} has invalid size. Expected exactly ${U} bytes, got ${R.byteLength} bytes.`);return R};if(A)if(p)v=b(o),o=0;else{v=new Uint8Array(c*w*u);for(let _=0;_<u;_++){let R=b(_);v.set(R,_*c*w)}}else v=b(0)}else if(this._data instanceof Uint8Array)v=this._data;else if(D(a==="f32-planar"),p)v=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:o})),this._data.copyTo(v,{format:"f32-planar",planeIndex:o}),o=0;else{v=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:0})*u);for(let b=0;b<u;b++)this._data.copyTo(v.subarray(b*c*w,(b+1)*c*w),{format:"f32-planar",planeIndex:b})}let E=dt(v);for(let b=0;b<h;b++)if(p){let _=b*f,R;A?R=(o*c+(b+d))*w:R=((b+d)*u+o)*w;let U=x(E,R);S(y,_,U)}else for(let _=0;_<u;_++){let U=(b*u+_)*f,F;A?F=(_*c+(b+d))*w:F=((b+d)*u+_)*w;let C=x(E,F);S(y,U,C)}}clone(){if(this._closed)throw new Error("AudioSample is closed.");if(this._data instanceof Vi){let e=new n(this._data);return e.setTimestamp(this.timestamp),e}else if(_o(this._data)){let e=new n(this._data.clone());return e.setTimestamp(this.timestamp),e}else return new n({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp,data:this._data,_doNotCopy:!0})}trim(e,t=this.numberOfFrames){if(!Number.isInteger(e)||e<0)throw new TypeError("startFrame must be a non-negative integer.");if(!Number.isInteger(t)||t<0)throw new TypeError("endFrame must be a non-negative integer.");if(e>this.numberOfFrames)throw new RangeError("startFrame out of range.");if(t>this.numberOfFrames)throw new RangeError("endFrame out of range.");if(t<e)throw new RangeError("endFrame must not be less than startFrame.");if(this._closed)throw new Error("AudioSample is closed.");let i=t-e,r=Tn(this.format),s;if(hr(this.format)){let o=i*r;if(s=new Uint8Array(o*this.numberOfChannels),i>0)for(let a=0;a<this.numberOfChannels;a++)this.copyTo(s.subarray(a*o,(a+1)*o),{planeIndex:a,format:this.format,frameOffset:e,frameCount:i})}else s=new Uint8Array(i*this.numberOfChannels*r),i>0&&this.copyTo(s,{planeIndex:0,format:this.format,frameOffset:e,frameCount:i});return new n({data:s,format:this.format,sampleRate:this.sampleRate,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp+e/this.sampleRate,_doNotCopy:!0})}close(){this._closed||(wo?.unregister(this),this._data instanceof Vi?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):_o(this._data)?this._data.close():this._data=new Uint8Array(0),this._closed=!0)}toAudioData(){if(this._closed)throw new Error("AudioSample is closed.");return this._data instanceof Vi?this._createAudioDataFromData():_o(this._data)?this._data.timestamp===this.microsecondTimestamp?this._data.clone():this._createAudioDataFromData():new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:this._data.buffer instanceof ArrayBuffer?this._data:this._data.slice()})}_createAudioDataFromData(){if(hr(this.format)){let e=this.allocationSize({planeIndex:0,format:this.format}),t=new ArrayBuffer(e*this.numberOfChannels);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(new Uint8Array(t,i*e,e),{planeIndex:i,format:this.format});return new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:t})}else{let e=new ArrayBuffer(this.allocationSize({planeIndex:0,format:this.format}));return this.copyTo(e,{planeIndex:0,format:this.format}),new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:e})}}toAudioBuffer(){if(this._closed)throw new Error("AudioSample is closed.");let e=new AudioBuffer({numberOfChannels:this.numberOfChannels,length:this.numberOfFrames,sampleRate:this.sampleRate}),t=new Float32Array(this.allocationSize({planeIndex:0,format:"f32-planar"})/4);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(t,{planeIndex:i,format:"f32-planar"}),e.copyToChannel(t,i);return e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}[Symbol.dispose](){this.close()}static*_fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(i/r),l=0,c=o;for(;c>0;){let u=Math.min(a,c),d=new Float32Array(r*u);for(let h=0;h<r;h++)e.copyFromChannel(d.subarray(h*u,(h+1)*u),h,l);yield new n({format:"f32-planar",sampleRate:s,numberOfFrames:u,numberOfChannels:r,timestamp:t+l/s,data:d,_doNotCopy:!0}),l+=u,c-=u}}static fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,s=e.sampleRate,o=e.length,a=Math.floor(i/r),l=0,c=o,u=[];for(;c>0;){let d=Math.min(a,c),h=new Float32Array(r*d);for(let p=0;p<r;p++)e.copyFromChannel(h.subarray(p*d,(p+1)*d),p,l);let f=new n({format:"f32-planar",sampleRate:s,numberOfFrames:d,numberOfChannels:r,timestamp:t+l/s,data:h,_doNotCopy:!0});u.push(f),l+=d,c-=d}return u}},Tn=n=>{switch(n){case"u8":case"u8-planar":return 1;case"s16":case"s16-planar":return 2;case"s32":case"s32-planar":return 4;case"f32":case"f32-planar":return 4;default:throw new Error("Unknown AudioSampleFormat")}},hr=n=>{switch(n){case"u8-planar":case"s16-planar":case"s32-planar":case"f32-planar":return!0;default:return!1}},km=n=>{switch(n){case"u8":case"u8-planar":return(e,t)=>(e.getUint8(t)-128)/128;case"s16":case"s16-planar":return(e,t)=>e.getInt16(t,!0)/32768;case"s32":case"s32-planar":return(e,t)=>e.getInt32(t,!0)/2147483648;case"f32":case"f32-planar":return(e,t)=>e.getFloat32(t,!0)}},zm=n=>{switch(n){case"u8":case"u8-planar":return(e,t,i)=>e.setUint8(t,lt(Math.round(i*128)+128,0,255));case"s16":case"s16-planar":return(e,t,i)=>e.setInt16(t,lt(Math.round(i*32768),-32768,32767),!0);case"s32":case"s32-planar":return(e,t,i)=>e.setInt32(t,lt(Math.round(i*2147483648),-2147483648,2147483647),!0);case"f32":case"f32-planar":return(e,t,i)=>e.setFloat32(t,i,!0)}},_o=n=>typeof AudioData<"u"&&n instanceof AudioData,Vm=n=>{switch(n){case"u8-planar":return"u8";case"s16-planar":return"s16";case"s32-planar":return"s32";case"f32-planar":return"f32";default:return n}},u_=(n,e,t,i,r,s,o,a)=>{let l=km(t),c=zm(i),u=Tn(t),d=Tn(i),h=hr(t);if(hr(i))if(h){let p=new ArrayBuffer(a*u),m=dt(p);n.copyTo(p,{planeIndex:s,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++){let y=g*u,S=g*d,x=l(m,y);c(e,S,x)}}else{let p=new ArrayBuffer(a*r*u),m=dt(p);n.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++){let y=(g*r+s)*u,S=g*d,x=l(m,y);c(e,S,x)}}else if(h){let p=a*u,m=new ArrayBuffer(p),g=dt(m);for(let y=0;y<r;y++){n.copyTo(m,{planeIndex:y,frameOffset:o,frameCount:a,format:t});for(let S=0;S<a;S++){let x=S*u,w=(S*r+y)*d,A=l(g,x);c(e,w,A)}}}else{let p=new ArrayBuffer(a*r*u),m=dt(p);n.copyTo(p,{planeIndex:0,frameOffset:o,frameCount:a,format:t});for(let g=0;g<a;g++)for(let y=0;y<r;y++){let S=g*r+y,x=S*u,w=S*d,A=l(m,x);c(e,w,A)}}},Hm=(n,e)=>{let t=n.allocationSize({format:e,planeIndex:0}),i=new ArrayBuffer(t);return n.copyTo(i,{format:e,planeIndex:0}),new tn({data:i,format:e,numberOfChannels:n.numberOfChannels,sampleRate:n.sampleRate,timestamp:n.timestamp,duration:n.duration,_doNotCopy:!0})}});var Cl,Rl,qm,Xm,Fh,$m,Ym,Bh,Ot,Wm,h_,Ih,Gm,Lh,Pl,Dh,Ao,Il=xe(()=>{gi();Fl();ct();So();Cl=new Map,Rl=new Map,qm=n=>{if(!n||typeof n!="object")throw new TypeError("Encoding config must be an object.");if(!Wt.includes(n.codec))throw new TypeError(`Invalid video codec '${n.codec}'. Must be one of: ${Wt.join(", ")}.`);let e=n.bitrate;if(n.quality===void 0&&e===void 0)throw new TypeError("config.quality must be provided.");if(n.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(n.quality!==void 0&&!(n.quality instanceof Ot))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof Ot)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(n.keyFrameInterval!==void 0&&(!Number.isFinite(n.keyFrameInterval)||n.keyFrameInterval<0))throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");if(n.sizeChangeBehavior!==void 0&&!["deny","passThrough","fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");if(n.transform!==void 0){if(typeof n.transform!="object"||!n.transform)throw new TypeError("config.transform, when provided, must be an object.");if(n.transform.width!==void 0&&(!Number.isInteger(n.transform.width)||n.transform.width<=0))throw new TypeError("config.transform.width, when provided, must be a positive integer.");if(n.transform.height!==void 0&&(!Number.isInteger(n.transform.height)||n.transform.height<=0))throw new TypeError("config.transform.height, when provided, must be a positive integer.");if(n.transform.fit!==void 0&&!["fill","contain","cover"].includes(n.transform.fit))throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');if(n.transform.width!==void 0&&n.transform.height!==void 0&&n.transform.fit===void 0&&!["fill","contain","cover"].includes(n.sizeChangeBehavior))throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");if(n.transform.fit!==void 0&&["fill","contain","cover"].includes(n.sizeChangeBehavior)&&n.transform.fit!==n.sizeChangeBehavior)throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");if(n.transform.rotate!==void 0&&![0,90,180,270].includes(n.transform.rotate))throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");if(n.transform.flip!==void 0&&typeof n.transform.flip!="boolean")throw new TypeError("config.transform.flip, when provided, must be a boolean.");if(n.transform.crop!==void 0&&El(n.transform.crop,"config.transform."),n.transform.alpha!==void 0&&!["keep","discard"].includes(n.transform.alpha))throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");if(n.transform.process!==void 0&&typeof n.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.");if(n.transform.frameRate!==void 0&&(!Number.isFinite(n.transform.frameRate)||n.transform.frameRate<=0))throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");if(n.transform.force!==void 0&&typeof n.transform.force!="boolean")throw new TypeError("config.transform.force, when provided, must be a boolean.")}if(n.onEncodedPacket!==void 0&&typeof n.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(n.onEncoderConfig!==void 0&&typeof n.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(n.onEncodedSample!==void 0&&typeof n.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");Xm(n.codec,n)},Xm=(n,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");if(e.alpha!==void 0&&!["discard","keep"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.latencyMode!==void 0&&!["quality","realtime"].includes(e.latencyMode))throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Mo(e.fullCodecString)!==n)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${n}).`);if(e.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(e.hardwareAcceleration))throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(e.scalabilityMode!==void 0&&typeof e.scalabilityMode!="string")throw new TypeError("scalabilityMode, when provided, must be a string.");if(e.contentHint!==void 0&&typeof e.contentHint!="string")throw new TypeError("contentHint, when provided, must be a string.")},Fh=n=>{let e=n.bitrateMode,t=n.quality._toVideoRateControl(n.codec,n.width,n.height,e),i=(s,o,a)=>({codec:n.fullCodecString??jm(n.codec,n.width,n.height,a,n.alpha==="keep"),width:n.width,height:n.height,displayWidth:n.squarePixelWidth,displayHeight:n.squarePixelHeight,bitrate:s,bitrateMode:o,alpha:n.alpha??"discard",framerate:n.framerate,latencyMode:n.latencyMode,hardwareAcceleration:n.hardwareAcceleration,scalabilityMode:n.scalabilityMode,contentHint:n.contentHint,...Km(n.codec)}),r=[];return t.quantizer!==null&&r.push({config:i(void 0,"quantizer",t.bitrate),quantizer:t.quantizer}),t.bitrateMode!=="quantizer"&&r.push({config:i(t.bitrate,t.bitrateMode,t.bitrate),quantizer:null}),D(r.length>0),r},$m=n=>{if(!n||typeof n!="object")throw new TypeError("Encoding config must be an object.");if(!En.includes(n.codec))throw new TypeError(`Invalid audio codec '${n.codec}'. Must be one of: ${En.join(", ")}.`);let e=n.bitrate;if(n.quality===void 0&&e===void 0&&!(pt.includes(n.codec)||n.codec==="flac"||n.codec==="truehd"))throw new TypeError("config.quality must be provided for compressed audio codecs.");if(n.quality!==void 0&&e!==void 0)throw new TypeError("config.quality and config.bitrate cannot both be provided.");if(n.quality!==void 0&&!(n.quality instanceof Ot))throw new TypeError("config.quality, when provided, must be a Quality.");if(e!==void 0&&!(e instanceof Ot)&&(!Number.isInteger(e)||e<=0))throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");if(n.transform!==void 0){if(typeof n.transform!="object"||!n.transform)throw new TypeError("config.transform, when provided, must be an object.");if(n.transform.numberOfChannels!==void 0&&(!Number.isInteger(n.transform.numberOfChannels)||n.transform.numberOfChannels<=0))throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");if(n.transform.sampleRate!==void 0&&(!Number.isInteger(n.transform.sampleRate)||n.transform.sampleRate<=0))throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");if(n.transform.sampleFormat!==void 0&&!["u8","s16","s32","f32"].includes(n.transform.sampleFormat))throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");if(n.transform.process!==void 0&&typeof n.transform.process!="function")throw new TypeError("config.transform.process, when provided, must be a function.")}if(n.onEncodedPacket!==void 0&&typeof n.onEncodedPacket!="function")throw new TypeError("config.onEncodedPacket, when provided, must be a function.");if(n.onEncoderConfig!==void 0&&typeof n.onEncoderConfig!="function")throw new TypeError("config.onEncoderConfig, when provided, must be a function.");if(n.onEncodedSample!==void 0&&typeof n.onEncodedSample!="function")throw new TypeError("config.onEncodedSample, when provided, must be a function.");Ym(n.codec,n)},Ym=(n,e)=>{if(!e||typeof e!="object")throw new TypeError("Encoding options must be an object.");let t=e.bitrateMode;if(t!==void 0&&!["constant","variable"].includes(t))throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");if(e.fullCodecString!==void 0&&typeof e.fullCodecString!="string")throw new TypeError("fullCodecString, when provided, must be a string.");if(e.fullCodecString!==void 0&&Mo(e.fullCodecString)!==n)throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${n}).`)},Bh=n=>{let e=n.bitrateMode;return{codec:n.fullCodecString??Zm(n.codec),numberOfChannels:n.numberOfChannels,sampleRate:n.sampleRate,bitrate:n.quality?._toAudioBitrate(n.codec,n.numberOfChannels),bitrateMode:n.quality?._bitrateMode??e,...Bl(n.codec)}},Ot=class{constructor(e){if((typeof e=="number"||typeof e=="string")&&(e={quality:e}),!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.bitrateMode!==void 0&&!["constant","variable"].includes(e.bitrateMode))throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");if("quality"in e){if(typeof e.quality=="string"?!Object.prototype.hasOwnProperty.call(Wm,e.quality):typeof e.quality!="number"||Number.isNaN(e.quality))throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");if(e.preferBitrate!==void 0&&typeof e.preferBitrate!="boolean")throw new TypeError("options.preferBitrate, when provided, must be a boolean.");if("bitrate"in e||"quantizer"in e)throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");this._quality=typeof e.quality=="string"?Wm[e.quality]:e.quality,this._preferBitrate=e.preferBitrate??!1,this._bitrate=void 0,this._quantizer=void 0}else{if(e.bitrate!==void 0&&(!Number.isInteger(e.bitrate)||e.bitrate<=0))throw new TypeError("options.bitrate, when provided, must be a positive integer.");if(e.quantizer!==void 0&&(!Number.isInteger(e.quantizer)||e.quantizer<0))throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");if(e.bitrate===void 0&&e.quantizer===void 0)throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");if("preferBitrate"in e)throw new TypeError("options.preferBitrate can only be combined with options.quality.");this._quality=void 0,this._preferBitrate=!1,this._bitrate=e.bitrate,this._quantizer=e.quantizer}this._bitrateMode=e.bitrateMode}_toVideoRateControl(e,t,i,r){let s=h_[e],o=null,a=this._bitrateMode??r??"variable";if(this._quantizer!==void 0){if(s)if(this._quantizer<s.min||this._quantizer>s.max){if(this._bitrate===void 0)throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${s.min} and ${s.max}.`)}else o=this._quantizer,this._bitrate===void 0&&(a="quantizer");else if(this._bitrate===void 0)throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)}else this._bitrate===void 0&&s&&!this._preferBitrate&&(D(this._quality!==void 0),o=lt(Math.round(Yp(s.worst,s.best,this._quality)),s.min,s.max));let l;if(this._bitrate!==void 0)l=this._bitrate;else{let c=this._quality;c===void 0&&(D(o!==null&&s),c=lt((o-s.worst)/(s.best-s.worst),0,1)),l=Gm(e,t,i,Ih(c))}return{quantizer:o,bitrate:l,bitrateMode:a}}_toVideoBitrate(e,t,i){return this._bitrate!==void 0?this._bitrate:(D(this._quality!==void 0),Gm(e,t,i,Ih(this._quality)))}_toAudioBitrate(e,t){if(pt.includes(e)||e==="flac"||e==="truehd")return;if(this._bitrate!==void 0)return this._bitrate;if(this._quality===void 0)throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");let i=Ih(this._quality),s={aac:128e3,opus:64e3,mp3:16e4,vorbis:64e3,ac3:384e3,eac3:192e3,dts:768e3}[e];if(!s)throw new Error(`Unhandled codec: ${e}`);let o=s*i;return(e==="opus"||e==="vorbis")&&(o*=t/2),e==="aac"?o=[96e3,128e3,16e4,192e3].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l):e==="opus"||e==="vorbis"?o=Math.max(6e3,o):e==="mp3"&&(o=[8e3,16e3,24e3,32e3,4e4,48e3,64e3,8e4,96e3,112e3,128e3,16e4,192e3,224e3,256e3,32e4].reduce((l,c)=>Math.abs(c-o)<Math.abs(l-o)?c:l)),Math.round(o/1e3)*1e3}},Wm={"very-low":0,low:.25,medium:.5,high:.75,"very-high":1},h_={avc:{min:0,max:51,worst:41,best:16},hevc:{min:0,max:51,worst:41,best:16},vp9:(Qp()??1/0)<145?{min:0,max:63,worst:52,best:20}:{min:0,max:255,worst:208,best:80},av1:{min:0,max:255,worst:208,best:80}},Ih=n=>.3*Math.exp(2.5538*n),Gm=(n,e,t,i)=>{let r=e*t,s=1920*1080,o=3e6,a=Math.pow(r/s,.95),l=o*a,c={avc:1,hevc:.6,vp9:.6,av1:.4,vp8:1.2,prores:22e7/o},d=l*c[n]*i;return Math.ceil(d/1e3)*1e3},Lh=(n,e)=>{if(n==="avc")return{avc:{quantizer:e}};if(n==="hevc")return{hevc:{quantizer:e}};if(n==="vp9")return{vp9:{quantizer:e}};if(n==="av1")return{av1:{quantizer:e}};D(!1)},Pl=async(n,e={})=>{let{width:t=1280,height:i=720,quality:r,bitrate:s,frameRate:o,...a}=e;if(!Wt.includes(n))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("width must be a positive integer.");if(!Number.isInteger(i)||i<=0)throw new TypeError("height must be a positive integer.");if(r!==void 0&&!(r instanceof Ot))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof Ot)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer or a quality.");if(o!==void 0&&(!Number.isFinite(o)||o<=0))throw new TypeError("frameRate, when provided, must be a finite positive number.");Xm(n,a);let l=Ao(r,s)??new Ot("medium"),c;try{c=Fh({codec:n,width:t,height:i,quality:l,framerate:o,...a,alpha:"discard"})}catch{return!1}let u=JSON.stringify(c),d=Cl.get(u);if(d)return d;let h=(async()=>{for(let{config:p}of c)if(ss.some(m=>m.supports(n,p)))return!0;if(typeof VideoEncoder>"u"||(t%2===1||i%2===1)&&(n==="avc"||n==="hevc"))return!1;for(let{config:p,quantizer:m}of c){try{if(!(await VideoEncoder.isConfigSupported(p)).supported)continue}catch{continue}if(!ki()||await new Promise(async y=>{let S=new VideoEncoder({output:()=>{},error:()=>y(!1)});try{S.configure(p);let x=new Uint8Array(t*i*4),w=new VideoFrame(x,{format:"RGBA",codedWidth:t,codedHeight:i,timestamp:0});S.encode(w,m!==null?Lh(n,m):void 0),w.close(),await S.flush(),y(!0)}catch{y(!1)}finally{S.state!=="closed"&&S.close()}}))return!0}return!1})();return Cl.set(u,h),h},Dh=async(n,e={})=>{let{numberOfChannels:t=2,sampleRate:i=48e3,quality:r,bitrate:s,...o}=e;if(!En.includes(n))return!1;if(!Number.isInteger(t)||t<=0)throw new TypeError("numberOfChannels must be a positive integer.");if(!Number.isInteger(i)||i<=0)throw new TypeError("sampleRate must be a positive integer.");if(r!==void 0&&!(r instanceof Ot))throw new TypeError("quality, when provided, must be a Quality.");if(r!==void 0&&s!==void 0)throw new TypeError("quality and bitrate cannot both be provided.");if(s!==void 0&&!(s instanceof Ot)&&(!Number.isInteger(s)||s<=0))throw new TypeError("bitrate must be a positive integer.");Ym(n,o);let a=Ao(r,s)??new Ot("medium"),l=Bh({codec:n,numberOfChannels:t,sampleRate:i,quality:a,...o}),c=JSON.stringify(l),u=Rl.get(c);if(u)return u;let d=(async()=>{if(os.some(h=>h.supports(n,l))||pt.includes(n))return!0;if(typeof AudioEncoder>"u")return!1;try{return(await AudioEncoder.isConfigSupported(l)).supported===!0}catch{return!1}})();return Rl.set(c,d),d},Ao=(n,e)=>{if(n!==void 0)return n;if(e!==void 0)return e instanceof Ot?e:new Ot({bitrate:e})}});var Ll,as,ss,os,Oh,Fl=xe(()=>{Il();fi();Ll=class{static supports(e,t){return!1}},as=class{static supports(e,t){return!1}},ss=[],os=[],Oh=n=>{if(n.prototype instanceof Ll){let e=n;if(ss.includes(e)){ze._warn("Video encoder already registered.");return}ss.push(e),Cl.clear()}else if(n.prototype instanceof as){let e=n;if(os.includes(e)){ze._warn("Audio encoder already registered.");return}os.push(e),Rl.clear()}else throw new TypeError("Encoder must be a CustomVideoEncoder or CustomAudioEncoder.")}});var Jm,Qm,e0=xe(()=>{Jm=n=>{let i=n>>2,r=4096,s=0,o=12,a=0;for(i<0&&(i=-i,s=128),i+=33,i>8191&&(i=8191);(i&r)!==r&&o>=5;)r>>=1,o--;return a=i>>o-4&15,~(s|o-5<<4|a)&255},Qm=n=>{let t=2048,i=0,r=11,s=0,o=n>>3;for(o<0?o=-o-1:i=128,o>4095&&(o=4095);(o&t)!==t&&r>=5;)t>>=1,r--;return s=o>>(r===4?1:r-4)&15,(i|r-4<<4|s)^85}});var Jn,Nh,vl,pi,Th,ns=xe(()=>{ct();Jn=class n{constructor(e,t,i,r,s){this.bytes=e,this.view=t,this.offset=i,this.start=r,this.end=s,this.bufferPos=r-i}static tempFromBytes(e){return new n(e,dt(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,t=this.end-e){if(e<this.start||e+t>this.end)throw new RangeError("Slicing outside of original slice.");return new n(this.bytes,this.view,this.offset,e,e+t)}},Nh=(n,e)=>{if(e<0||n.filePos<n.start||n.filePos+e>n.end)throw new RangeError(`Tried reading [${n.filePos}, ${n.filePos+e}), but slice is [${n.start}, ${n.end}). This is likely an internal error, please report it alongside the file that caused it.`)},vl=(n,e)=>{Nh(n,e);let t=n.bytes.subarray(n.bufferPos,n.bufferPos+e);return n.bufferPos+=e,t},pi=n=>(Nh(n,1),n.view.getUint8(n.bufferPos++)),Th=n=>{Nh(n,2);let e=n.view.getUint16(n.bufferPos,!1);return n.bufferPos+=2,e}});var Hi,ls,cs,Uh=xe(()=>{mo();ts();ns();Hi=7,ls=9,cs=n=>{let e=n.filePos;if(n.remainingLength<Hi)return null;let t=vl(n,Hi),i=new Ve(t);if(i.readBits(12)!==4095||(i.skipBits(1),i.readBits(2)!==0))return null;let o=i.readBits(1),a=i.readBits(2)+1,l=i.readBits(4);if(l>=Yn.length)return null;i.skipBits(1);let c=i.readBits(3);i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let u=i.readBits(13);i.skipBits(11);let d=i.readBits(2)+1;if(d!==1)return null;let h=null;if(o===0){if(n.remainingLength<2)return null;h=Th(n)}return u<n.filePos-e?null:{objectType:a,samplingFrequencyIndex:l,channelConfiguration:c,frameLength:u,numberOfAacFrames:d,crcCheck:h,startPos:e}}});var yi,Nt,us,a0,f_,l0,Dl,yR,c0,Ol,Nl,kh,zh,u0,h0,t0,p_,d0,f0,Ul,m_,g_,y_,x_,b_,__,n0,p0,i0,w_,m0,g0,y0,x0,kl,v_,b0,_0,w0,r0,v0,xR,bR,_R,S0,A0,M0,S_,A_,M_,s0,T_,E_,C_,R_,P_,o0,I_,F_,B_,L_,D_,T0,O_,N_,U_,E0,Eo=xe(()=>{gi();ct();fi();_m();mo();(function(n){n[n.NON_IDR_SLICE=1]="NON_IDR_SLICE",n[n.SLICE_DPA=2]="SLICE_DPA",n[n.SLICE_DPB=3]="SLICE_DPB",n[n.SLICE_DPC=4]="SLICE_DPC",n[n.IDR=5]="IDR",n[n.SEI=6]="SEI",n[n.SPS=7]="SPS",n[n.PPS=8]="PPS",n[n.AUD=9]="AUD",n[n.SPS_EXT=13]="SPS_EXT"})(yi||(yi={}));(function(n){n[n.RASL_N=8]="RASL_N",n[n.RASL_R=9]="RASL_R",n[n.BLA_W_LP=16]="BLA_W_LP",n[n.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",n[n.VPS_NUT=32]="VPS_NUT",n[n.SPS_NUT=33]="SPS_NUT",n[n.PPS_NUT=34]="PPS_NUT",n[n.AUD_NUT=35]="AUD_NUT",n[n.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",n[n.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(Nt||(Nt={}));us=function*(n){let e=0,t=-1;for(;e<n.length-2;){let i=n.indexOf(0,e);if(i===-1||i>=n.length-2)break;e=i;let r=0;if(e+3<n.length&&n[e+1]===0&&n[e+2]===0&&n[e+3]===1?r=4:n[e+1]===0&&n[e+2]===1&&(r=3),r===0){e++;continue}t!==-1&&e>t&&(yield{offset:t,length:e-t}),t=e+r,e=t}t!==-1&&t<n.length&&(yield{offset:t,length:n.length-t})},a0=function*(n,e){let t=0,i=new DataView(n.buffer,n.byteOffset,n.byteLength);for(;t+e<=n.length;){let r;e===1?r=i.getUint8(t):e===2?r=i.getUint16(t,!1):e===3?r=yh(i,t,!1):(D(e===4),r=i.getUint32(t,!1)),t+=e,yield{offset:t,length:r},t+=r}},f_=(n,e)=>{if(e.description){let r=(ke(e.description)[4]&3)+1;return a0(n,r)}else return us(n)},l0=n=>n&31,Dl=n=>{let e=new Uint8Array(n.length),t=n.length,i=0;for(let r=0;r<t;r++)r+2<t&&n[r]===0&&n[r+1]===0&&n[r+2]===3?(e[i++]=0,e[i++]=0,r+=2):e[i++]=n[r];return e.subarray(0,i)},yR=new Uint8Array([0,0,0,1]),c0=(n,e)=>{let t=n.reduce((s,o)=>s+e+o.byteLength,0),i=new Uint8Array(t),r=0;for(let s of n){let o=new DataView(i.buffer,i.byteOffset,i.byteLength);switch(e){case 1:o.setUint8(r,s.byteLength);break;case 2:o.setUint16(r,s.byteLength,!1);break;case 3:ho(o,r,s.byteLength,!1);break;case 4:o.setUint32(r,s.byteLength,!1);break}r+=e,i.set(s,r),r+=s.byteLength}return i},Ol=n=>{try{let e=[],t=[],i=[];for(let a of us(n)){let l=n.subarray(a.offset,a.offset+a.length),c=l0(l[0]);c===yi.SPS&&e.length<31?e.push(l):c===yi.PPS&&t.length<255?t.push(l):c===yi.SPS_EXT&&i.length<255&&i.push(l)}if(e.length===0||t.length===0)return null;let r=e[0],s=h0(r);if(!s)return null;let o=zh(s.profileIdc);return{configurationVersion:1,avcProfileIndication:s.profileIdc,profileCompatibility:s.constraintFlags,avcLevelIndication:s.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:t,chromaFormat:o?s.chromaFormatIdc:null,bitDepthLumaMinus8:o?s.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?s.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?i:null}}catch(e){return ze._error("Error building AVC Decoder Configuration Record:",e),null}},Nl=n=>{let e=[];e.push(n.configurationVersion),e.push(n.avcProfileIndication),e.push(n.profileCompatibility),e.push(n.avcLevelIndication),e.push(252|n.lengthSizeMinusOne&3),e.push(224|n.sequenceParameterSets.length&31);for(let t of n.sequenceParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}e.push(n.pictureParameterSets.length);for(let t of n.pictureParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}if(zh(n.avcProfileIndication)&&n.chromaFormat!==null){D(n.bitDepthLumaMinus8!==null),D(n.bitDepthChromaMinus8!==null),D(n.sequenceParameterSetExt!==null),e.push(252|n.chromaFormat&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.sequenceParameterSetExt.length);for(let t of n.sequenceParameterSetExt){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}}return new Uint8Array(e)},kh=n=>{try{let e=dt(n),t=0,i=e.getUint8(t++),r=e.getUint8(t++),s=e.getUint8(t++),o=e.getUint8(t++),a=e.getUint8(t++)&3,l=e.getUint8(t++)&31,c=[];for(let f=0;f<l;f++){let p=e.getUint16(t,!1);t+=2,c.push(n.subarray(t,t+p)),t+=p}let u=e.getUint8(t++),d=[];for(let f=0;f<u;f++){let p=e.getUint16(t,!1);t+=2,d.push(n.subarray(t,t+p)),t+=p}let h={configurationVersion:i,avcProfileIndication:r,profileCompatibility:s,avcLevelIndication:o,lengthSizeMinusOne:a,sequenceParameterSets:c,pictureParameterSets:d,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(zh(r)&&t+4<=n.length){let f=e.getUint8(t++)&3,p=e.getUint8(t++)&7,m=e.getUint8(t++)&7,g=e.getUint8(t++);h.chromaFormat=f,h.bitDepthLumaMinus8=p,h.bitDepthChromaMinus8=m;let y=[];for(let S=0;S<g;S++){let x=e.getUint16(t,!1);t+=2,y.push(n.subarray(t,t+x)),t+=x}h.sequenceParameterSetExt=y}return h}catch(e){return ze._error("Error deserializing AVC Decoder Configuration Record:",e),null}},zh=n=>n!==66&&n!==77&&n!==88,u0={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},h0=n=>{try{let e=Dl(n),t=new Ve(e);if(t.skipBits(1),t.skipBits(2),t.readBits(5)!==7)return null;let r=t.readAlignedByte(),s=t.readAlignedByte(),o=t.readAlignedByte();he(t);let a=1,l=0,c=0,u=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(a=he(t),a===3&&(u=t.readBits(1)),l=he(t),c=he(t),t.skipBits(1),t.readBits(1))){for(let P=0;P<(a!==3?8:12);P++)if(t.readBits(1)){let I=P<6?16:64,M=8,O=8;for(let V=0;V<I;V++){if(O!==0){let K=Xn(t);O=(M+K+256)%256}M=O===0?M:O}}}he(t);let d=he(t);if(d===0)he(t);else if(d===1){t.skipBits(1),Xn(t),Xn(t);let N=he(t);for(let P=0;P<N;P++)Xn(t)}let h=he(t);t.skipBits(1);let f=he(t),p=he(t),m=t.readBits(1);m||t.skipBits(1);let g=16*(f+1),y=16*(2-m)*(p+1),S=g,x=y;if(t.skipBits(1),t.readBits(1)){let N=he(t),P=he(t),B=he(t),I=he(t),M,O;if((u===0?a:0)===0)M=1,O=2-m;else{let K=a===3?1:2,ee=a===1?2:1;M=K,O=ee*(2-m)}S-=M*(N+P),x-=O*(B+I)}if(S<=0||x<=0)return null;let A=2,v=2,E=2,b=0,_={num:1,den:1},R=null,U=null,F=null,C=null,L=t.pos;if(t.readBits(1)){if(t.readBits(1)){let K=t.readBits(8);if(K===255)_={num:t.readBits(16),den:t.readBits(16)};else{let ee=u0[K];ee&&(_=ee)}}t.readBits(1)&&t.skipBits(1),t.readBits(1)&&(t.skipBits(3),b=t.readBits(1),t.readBits(1)&&(A=t.readBits(8),v=t.readBits(8),E=t.readBits(8))),t.readBits(1)&&(he(t),he(t)),t.readBits(1)&&(t.skipBits(32),t.skipBits(32),t.skipBits(1));let O=t.readBits(1);O&&t0(t);let V=t.readBits(1);V&&t0(t),(O||V)&&t.skipBits(1),t.skipBits(1),F=t.pos,C=t.readBits(1),C&&(t.skipBits(1),he(t),he(t),he(t),he(t),R=Math.min(he(t),16),U=Math.min(he(t),16))}if(R===null){D(U===null);let N=s&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&N)R=0,U=0;else{let P=f+1,B=p+1,I=(2-m)*B,M=o===11&&N&&(r===66||r===77||r===88),O=To.find(K=>K.level>=(M?10:o))??st(To),V=Math.min(Math.floor(O.maxDpbMbs/(P*I)),16);R=V,U=Math.min(Math.max(V,h),16)}}return D(U!==null),{emulationUnpreventedBytes:e,profileIdc:r,constraintFlags:s,levelIdc:o,frameMbsOnlyFlag:m,chromaFormatIdc:a,bitDepthLumaMinus8:l,bitDepthChromaMinus8:c,codedWidth:g,codedHeight:y,displayWidth:S,displayHeight:x,pixelAspectRatio:_,colourPrimaries:A,matrixCoefficients:E,transferCharacteristics:v,fullRangeFlag:b,numReorderFrames:R,maxDecFrameBuffering:U,vuiParametersFlagBitOffset:L,bitstreamRestrictionFlagBitOffset:F,bitstreamRestrictionFlag:C}}catch(e){return ze._error("Error parsing AVC SPS:",e),null}},t0=n=>{let e=he(n);n.skipBits(4),n.skipBits(4);for(let t=0;t<=e;t++)he(n),he(n),n.skipBits(1);n.skipBits(5),n.skipBits(5),n.skipBits(5),n.skipBits(5)},p_=(n,e)=>{if(e.description){let r=(ke(e.description)[21]&3)+1;return a0(n,r)}else return us(n)},d0=n=>n>>1&63,f0=n=>{try{let e=new Ve(Dl(n));e.skipBits(16),e.readBits(4);let t=e.readBits(3),i=e.readBits(1),{general_profile_space:r,general_tier_flag:s,general_profile_idc:o,general_profile_compatibility_flags:a,general_constraint_indicator_flags:l,general_level_idc:c}=m_(e,t);he(e);let u=he(e),d=0;u===3&&(d=e.readBits(1));let h=he(e),f=he(e),p=h,m=f;if(e.readBits(1)){let C=he(e),L=he(e),T=he(e),N=he(e),P=1,B=1,I=d===0?u:0;I===1?(P=2,B=2):I===2&&(P=2,B=1),p-=(C+L)*P,m-=(T+N)*B}if(p<=0||m<=0)return null;let g=he(e),y=he(e),S=he(e),w=e.readBits(1)?0:t,A=0;for(let C=w;C<=t;C++)he(e),A=he(e),he(e);he(e),he(e),he(e),he(e),he(e),he(e),e.readBits(1)&&e.readBits(1)&&g_(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),he(e),he(e),e.skipBits(1));let v=he(e);if(y_(e,v),e.readBits(1)){let C=he(e);for(let L=0;L<C;L++)e.skipBits(S+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let E=2,b=2,_=2,R=0,U=0,F={num:1,den:1};if(e.readBits(1)){let C=b_(e,t);F=C.pixelAspectRatio,E=C.colourPrimaries,b=C.transferCharacteristics,_=C.matrixCoefficients,R=C.fullRangeFlag,U=C.minSpatialSegmentationIdc}return{displayWidth:p,displayHeight:m,pixelAspectRatio:F,colourPrimaries:E,transferCharacteristics:b,matrixCoefficients:_,fullRangeFlag:R,maxDecFrameBuffering:Math.min(A+1,16),spsMaxSubLayersMinus1:t,spsTemporalIdNestingFlag:i,generalProfileSpace:r,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:a,generalConstraintIndicatorFlags:l,generalLevelIdc:c,chromaFormatIdc:u,bitDepthLumaMinus8:g,bitDepthChromaMinus8:y,minSpatialSegmentationIdc:U}}catch(e){return ze._error("Error parsing HEVC SPS:",e),null}},Ul=n=>{try{let e=[],t=[],i=[],r=[],s=[];for(let d of us(n)){let h=n.subarray(d.offset,d.offset+d.length),f=d0(h[0]);f===Nt.VPS_NUT&&e.length<65535?e.push(h):f===Nt.SPS_NUT&&t.length<65535?t.push(h):f===Nt.PPS_NUT&&i.length<65535?i.push(h):f===Nt.PREFIX_SEI_NUT&&r.length<65535?r.push(h):f===Nt.SUFFIX_SEI_NUT&&s.length<65535&&s.push(h)}if(t.length===0||i.length===0)return null;let a=f0(t[0]);if(!a)return null;let l=0;if(i.length>0){let d=i[0],h=new Ve(Dl(d));h.skipBits(16),he(h),he(h),h.skipBits(1),h.skipBits(1),h.skipBits(3),h.skipBits(1),h.skipBits(1),he(h),he(h),Xn(h),h.skipBits(1),h.skipBits(1),h.readBits(1)&&he(h),Xn(h),Xn(h),h.skipBits(1),h.skipBits(1),h.skipBits(1),h.skipBits(1);let f=h.readBits(1),p=h.readBits(1);!f&&!p?l=0:f&&!p?l=2:!f&&p?l=3:l=0}let c=[...e.length?[{arrayCompleteness:1,nalUnitType:Nt.VPS_NUT,nalUnits:e}]:[],...t.length?[{arrayCompleteness:1,nalUnitType:Nt.SPS_NUT,nalUnits:t}]:[],...i.length?[{arrayCompleteness:1,nalUnitType:Nt.PPS_NUT,nalUnits:i}]:[],...r.length?[{arrayCompleteness:0,nalUnitType:Nt.PREFIX_SEI_NUT,nalUnits:r}]:[],...s.length?[{arrayCompleteness:0,nalUnitType:Nt.SUFFIX_SEI_NUT,nalUnits:s}]:[]];return{configurationVersion:1,generalProfileSpace:a.generalProfileSpace,generalTierFlag:a.generalTierFlag,generalProfileIdc:a.generalProfileIdc,generalProfileCompatibilityFlags:a.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:a.generalConstraintIndicatorFlags,generalLevelIdc:a.generalLevelIdc,minSpatialSegmentationIdc:a.minSpatialSegmentationIdc,parallelismType:l,chromaFormatIdc:a.chromaFormatIdc,bitDepthLumaMinus8:a.bitDepthLumaMinus8,bitDepthChromaMinus8:a.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:a.spsMaxSubLayersMinus1+1,temporalIdNested:a.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:c}}catch(e){return ze._error("Error building HEVC Decoder Configuration Record:",e),null}},m_=(n,e)=>{let t=n.readBits(2),i=n.readBits(1),r=n.readBits(5),s=0;for(let u=0;u<32;u++)s=s<<1|n.readBits(1);let o=new Uint8Array(6);for(let u=0;u<6;u++)o[u]=n.readBits(8);let a=n.readBits(8),l=[],c=[];for(let u=0;u<e;u++)l.push(n.readBits(1)),c.push(n.readBits(1));if(e>0)for(let u=e;u<8;u++)n.skipBits(2);for(let u=0;u<e;u++)l[u]&&n.skipBits(88),c[u]&&n.skipBits(8);return{general_profile_space:t,general_tier_flag:i,general_profile_idc:r,general_profile_compatibility_flags:s,general_constraint_indicator_flags:o,general_level_idc:a}},g_=n=>{for(let e=0;e<4;e++)for(let t=0;t<(e===3?2:6);t++)if(!n.readBits(1))he(n);else{let r=Math.min(64,1<<4+(e<<1));e>1&&Xn(n);for(let s=0;s<r;s++)Xn(n)}},y_=(n,e)=>{let t=[];for(let i=0;i<e;i++)t[i]=x_(n,i,e,t)},x_=(n,e,t,i)=>{let r=0,s=0,o=0;if(e!==0&&(s=n.readBits(1)),s){if(e===t){let l=he(n);o=e-(l+1)}else o=e-1;n.readBits(1),he(n);let a=i[o]??0;for(let l=0;l<=a;l++)(n.readBits(1)||n.readBits(1))&&r++}else{let a=he(n),l=he(n);for(let c=0;c<a;c++)he(n),n.readBits(1);for(let c=0;c<l;c++)he(n),n.readBits(1);r=a+l}return r},b_=(n,e)=>{let t=2,i=2,r=2,s=0,o=0,a={num:1,den:1};if(n.readBits(1)){let l=n.readBits(8);if(l===255)a={num:n.readBits(16),den:n.readBits(16)};else{let c=u0[l];c&&(a=c)}}return n.readBits(1)&&n.readBits(1),n.readBits(1)&&(n.readBits(3),s=n.readBits(1),n.readBits(1)&&(t=n.readBits(8),i=n.readBits(8),r=n.readBits(8))),n.readBits(1)&&(he(n),he(n)),n.readBits(1),n.readBits(1),n.readBits(1),n.readBits(1)&&(he(n),he(n),he(n),he(n)),n.readBits(1)&&(n.readBits(32),n.readBits(32),n.readBits(1)&&he(n),n.readBits(1)&&__(n,!0,e)),n.readBits(1)&&(n.readBits(1),n.readBits(1),n.readBits(1),o=he(n),he(n),he(n),he(n),he(n)),{pixelAspectRatio:a,colourPrimaries:t,transferCharacteristics:i,matrixCoefficients:r,fullRangeFlag:s,minSpatialSegmentationIdc:o}},__=(n,e,t)=>{let i=!1,r=!1,s=!1;e&&(i=n.readBits(1)===1,r=n.readBits(1)===1,(i||r)&&(s=n.readBits(1)===1,s&&(n.readBits(8),n.readBits(5),n.readBits(1),n.readBits(5)),n.readBits(4),n.readBits(4),s&&n.readBits(4),n.readBits(5),n.readBits(5),n.readBits(5)));for(let o=0;o<=t;o++){let a=n.readBits(1)===1,l=!0;a||(l=n.readBits(1)===1);let c=!1;l?he(n):c=n.readBits(1)===1;let u=1;c||(u=he(n)+1),i&&n0(n,u,s),r&&n0(n,u,s)}},n0=(n,e,t)=>{for(let i=0;i<e;i++)he(n),he(n),t&&(he(n),he(n)),n.readBits(1)},p0=n=>{let e=[];e.push(n.configurationVersion),e.push((n.generalProfileSpace&3)<<6|(n.generalTierFlag&1)<<5|n.generalProfileIdc&31),e.push(n.generalProfileCompatibilityFlags>>>24&255),e.push(n.generalProfileCompatibilityFlags>>>16&255),e.push(n.generalProfileCompatibilityFlags>>>8&255),e.push(n.generalProfileCompatibilityFlags&255),e.push(...n.generalConstraintIndicatorFlags),e.push(n.generalLevelIdc&255),e.push(240|n.minSpatialSegmentationIdc>>8&15),e.push(n.minSpatialSegmentationIdc&255),e.push(252|n.parallelismType&3),e.push(252|n.chromaFormatIdc&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.avgFrameRate>>8&255),e.push(n.avgFrameRate&255),e.push((n.constantFrameRate&3)<<6|(n.numTemporalLayers&7)<<3|(n.temporalIdNested&1)<<2|n.lengthSizeMinusOne&3),e.push(n.arrays.length&255);for(let t of n.arrays){e.push((t.arrayCompleteness&1)<<7|0|t.nalUnitType&63),e.push(t.nalUnits.length>>8&255),e.push(t.nalUnits.length&255);for(let i of t.nalUnits){e.push(i.length>>8&255),e.push(i.length&255);for(let r=0;r<i.length;r++)e.push(i[r])}}return new Uint8Array(e)};(function(n){n[n.audAllowed=0]="audAllowed",n[n.beforeFirstVcl=1]="beforeFirstVcl",n[n.afterFirstVcl=2]="afterFirstVcl",n[n.eoBitstreamAllowed=3]="eoBitstreamAllowed",n[n.noMoreDataAllowed=4]="noMoreDataAllowed"})(i0||(i0={}));w_={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},m0=n=>{let e=new Ve(n);if(e.readBits(2)!==2)return null;let i=e.readBits(1),s=(e.readBits(1)<<1)+i;if(s===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let c=8;s>=2&&(c=e.readBits(1)?12:10);let u=e.readBits(3),d=0,h=0;if(u!==7)if(h=e.readBits(1),s===1||s===3){let b=e.readBits(1),_=e.readBits(1);d=!b&&!_?3:b&&!_?2:1,e.skipBits(1)}else d=1;else d=3,h=1,(s===1||s===3)&&e.skipBits(1);let f=e.readBits(16),p=e.readBits(16),m=f+1,g=p+1,y=m*g,S=st(dr).level;for(let E of dr)if(y<=E.maxPictureSize){S=E.level;break}let x=w_[u],w=x?.colourPrimaries??2,A=x?.transferCharacteristics??2,v=x?.matrixCoefficients??2;return{profile:s,level:S,bitDepth:c,chromaSubsampling:d,videoFullRangeFlag:h,colourPrimaries:w,transferCharacteristics:A,matrixCoefficients:v}},g0=function*(n){let e=new Ve(n),t=()=>{let i=0;for(let r=0;r<8;r++){let s=e.readAlignedByte();if(i+=(s&127)*2**(r*7),!(s&128))break;if(r===7&&s&128)return null}return i>2**32-1?null:i};for(;e.getBitsLeft()>=8;){e.skipBits(1);let i=e.readBits(4),r=e.readBits(1),s=e.readBits(1);e.skipBits(1),r&&e.skipBits(8);let o;if(s){let a=t();if(a===null)return;o=a}else o=Math.floor(e.getBitsLeft()/8);D(e.pos%8===0),yield{type:i,data:n.subarray(e.pos/8,e.pos/8+o)},e.skipBits(o*8)}},y0=n=>{for(let{type:e,data:t}of g0(n)){if(e!==1)continue;let i=new Ve(t),r=i.readBits(3),s=i.readBits(1),o=i.readBits(1),a=0,l=0,c=0;if(o)a=i.readBits(5);else{let R=i.readBits(1),U=0;if(R){if(i.skipBits(32),i.skipBits(32),i.readBits(1)){let T=0;for(;T<32&&!i.readBits(1);)T++;T<32&&i.skipBits(T)}U=i.readBits(1),U&&(c=i.readBits(5),i.skipBits(32),i.skipBits(5),i.skipBits(5))}let F=i.readBits(1),C=i.readBits(5);for(let L=0;L<=C;L++){i.skipBits(12);let T=i.readBits(5);if(L===0&&(a=T),T>7){let N=i.readBits(1);L===0&&(l=N)}if(U&&i.readBits(1)){let P=c+1;i.skipBits(P),i.skipBits(P),i.skipBits(1)}F&&i.readBits(1)&&i.skipBits(4)}}let u=i.readBits(4),d=i.readBits(4),h=u+1;i.skipBits(h);let f=d+1;i.skipBits(f);let p=0;if(o?p=0:p=i.readBits(1),p&&(i.skipBits(4),i.skipBits(3)),i.skipBits(1),i.skipBits(1),i.skipBits(1),!o){i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let R=i.readBits(1);R&&(i.skipBits(1),i.skipBits(1));let U=i.readBits(1),F=0;U?F=2:F=i.readBits(1),F>0&&(i.readBits(1)||i.skipBits(1)),R&&i.skipBits(3)}i.skipBits(1),i.skipBits(1),i.skipBits(1);let m=i.readBits(1),g=8;r===2&&m?g=i.readBits(1)?12:10:r<=2&&(g=m?10:8);let y=0;r!==1&&(y=i.readBits(1));let S=2,x=2,w=2;i.readBits(1)&&(S=i.readBits(8),x=i.readBits(8),w=i.readBits(8));let v=0,E=1,b=1,_=0;return y?v=i.readBits(1):S===1&&x===13&&w===0?(v=1,E=0,b=0):(v=i.readBits(1),r===0?(E=1,b=1):r===1?(E=0,b=0):g===12?(E=i.readBits(1),b=E?i.readBits(1):0):(E=1,b=0),E&&b&&(_=i.readBits(2))),{profile:r,level:a,tier:l,bitDepth:g,monochrome:y,chromaSubsamplingX:E,chromaSubsamplingY:b,chromaSamplePosition:_,videoFullRangeFlag:v,colourPrimaries:S,transferCharacteristics:x,matrixCoefficients:w}}return null},x0=n=>n.colourPrimaries!==2||n.transferCharacteristics!==2||n.matrixCoefficients!==2,kl=n=>{if(n.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=dt(n),t=e.getUint8(9),i=e.getUint16(10,!0),r=e.getUint32(12,!0),s=e.getInt16(16,!0),o=e.getUint8(18),a=null;return o&&(a=n.subarray(19)),{outputChannelCount:t,preSkip:i,inputSampleRate:r,outputGain:s,channelMappingFamily:o,channelMappingTable:a}},v_=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],b0=n=>{let e=n[0]>>3,t=n[0]&3,i;return t===0?i=1:t===1||t===2?i=2:i=n[1]&63,{durationInSamples:v_[e]*i}},_0=(n,e,t)=>{switch(n){case"avc":{for(let i of f_(t,e)){let r=t[i.offset],s=l0(r);if(s>=yi.NON_IDR_SLICE&&s<=yi.SLICE_DPC)return"delta";if(s===yi.IDR)return"key";if(s===yi.SEI&&!Jp()){let o=t.subarray(i.offset,i.offset+i.length),a=Dl(o),l=1;do{let c=0;for(;;){let h=a[l++];if(h===void 0||(c+=h,h<255))break}let u=0;for(;;){let h=a[l++];if(h===void 0||(u+=h,h<255))break}if(c===6){let h=new Ve(a);h.pos=8*l;let f=-1;try{f=he(h)}catch{}let p=h.readBits(1);if(f===0&&p===1)return"key"}l+=u}while(l<a.length-1)}}return"delta"}case"hevc":{for(let i of p_(t,e)){let r=d0(t[i.offset]);if(r<Nt.BLA_W_LP)return"delta";if(r<=Nt.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(t[0]&1)===0?"key":"delta";case"vp9":{let i=new Ve(t);if(i.readBits(2)!==2)return null;let r=i.readBits(1);return(i.readBits(1)<<1)+r===3&&i.skipBits(1),i.readBits(1)?null:i.readBits(1)===0?"key":"delta"}case"av1":{let i=!1;for(let{type:r,data:s}of g0(t))if(r===1){let o=new Ve(s);o.skipBits(4),i=!!o.readBits(1)}else if(r===3||r===6||r===7){if(i)return"key";let o=new Ve(s);if(o.readBits(1))return null;let l=o.readBits(2),c=o.readBits(1);return l===0&&c===1?"key":"delta"}return null}case"prores":return"key";default:ft(n),D(!1)}},w0=(n,e)=>n==="truehd"?(e.byteLength>=8?dt(e).getUint32(4):null)===4168249274?"key":"delta":"key";(function(n){n[n.STREAMINFO=0]="STREAMINFO",n[n.VORBIS_COMMENT=4]="VORBIS_COMMENT",n[n.PICTURE=6]="PICTURE"})(r0||(r0={}));v0=n=>{if(n.length<7||n[0]!==11||n[1]!==119)return null;let e=new Ve(n);e.skipBits(16),e.skipBits(16);let t=e.readBits(2);if(t===3)return null;let i=e.readBits(6),r=e.readBits(5);if(r>8)return null;let s=e.readBits(3),o=e.readBits(3);(o&1)!==0&&o!==1&&e.skipBits(2),(o&4)!==0&&e.skipBits(2),o===2&&e.skipBits(2);let a=e.readBits(1),l=Math.floor(i/2);return{fscod:t,bsid:r,bsmod:s,acmod:o,lfeon:a,bitRateCode:l}},xR=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,288*2,384,418,288*2,448,486,336*2,448,488,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2],bR=new Uint8Array([5,4,65,67,45,51]),_R=new Uint8Array([5,4,69,65,67,51]),S0=[1,2,3,6],A0=n=>{if(n.length<6||n[0]!==11||n[1]!==119)return null;let e=new Ve(n);e.skipBits(16);let t=e.readBits(2);if(e.skipBits(3),t!==0&&t!==2)return null;let i=e.readBits(11),r=e.readBits(2),s=0,o;r===3?(s=e.readBits(2),o=3):o=e.readBits(2);let a=e.readBits(3),l=e.readBits(1),c=e.readBits(5);if(c<11||c>16)return null;let u=S0[o],d;r<3?d=xm[r]/1e3:d=bm[s]/1e3;let h=Math.round((i+1)*d/(u*16)),f=0,p=0,m=0,g=2*(i+1);for(;g+2<=n.length&&(e.seekToByte(g),!(e.readBits(16)!==2935||e.readBits(2)!==1));){e.skipBits(3);let S=e.readBits(11);e.skipBits(4);let x=e.readBits(3);if(e.skipBits(11),e.readBits(1)&&e.skipBits(8),x===0&&(e.skipBits(5),e.readBits(1)&&e.skipBits(8)),e.readBits(1)){let w=e.readBits(16);for(let A=0;A<8;A++)w&1<<10-A&&(m|=1<<A);w&2&&(m|=256)}p++,g+=2*(S+1)}return{dataRate:h,substreams:[{fscod:r,fscod2:s,bsid:c,bsmod:f,acmod:a,lfeon:l,numDepSub:p,chanLoc:m}]}},M0=n=>{let e=[],t=0;for(;t<n.length;){if(t+6>n.length||n[t]!==11||n[t+1]!==119)return null;let i=n[t+2]>>6,r=(n[t+2]&7)<<8|n[t+3],o=n[t+4]>>6===3?3:n[t+4]>>4&3,a=n[t+5]>>3,l=2*(r+1);if(a<=10||t+l>n.length)return null;if(i===1){let c=st(e);if(!c)return null;c.size+=l}else e.push({offset:t,size:l,blockCount:S0[o]});t+=l}return e},S_=1683496997,A_=18,M_=10,s0=32,T_=20,E_=8,C_=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],R_=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],P_=[16,16,20,20,0,24,24,0],o0=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],I_=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],F_=8,B_=[32e3,44100,48e3,0],L_=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],D_=[512,1024,2048,4096],T0=n=>{let e=O_(n),t=dt(n),i=e?Math.ceil(e.frameSize/4)*4:0,r=null;for(;i+4<=n.length&&t.getUint32(i)===S_;){let o=N_(n.subarray(i));if(!o)break;r??=o,i+=o.frameSize}if(e)return{frameSize:r?i:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:r!==null};if(!r?.asset)return null;let{asset:s}=r;return{frameSize:i,sampleRate:s.sampleRate,numberOfChannels:s.numberOfChannels,sampleCount:s.sampleCount,channelLayout:s.channelLayout,pcmResolution:s.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},O_=n=>{if(n.length<A_||n[0]!==127||n[1]!==254||n[2]!==128||n[3]!==1)return null;let e=new Ve(n);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==s0-1)return null;let t=e.readBits(1),i=e.readBits(7)+1;if(i%E_!==0)return null;let r=e.readBits(14)+1;if(r<96)return null;let s=e.readBits(6);if(s>=o0.length)return null;let o=C_[e.readBits(4)];if(o===0)return null;let a=R_[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let l=e.readBits(3),c=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),t&&e.skipBits(16),e.skipBits(7);let d=P_[e.readBits(3)];if(d===0)return null;let h=u!==0;return{frameSize:r,sampleRate:o,numberOfChannels:o0[s]+(h?1:0),sampleCount:i*s0,channelLayout:I_[s]|(h?F_:0),amode:s,lfePresent:h,bitRate:a,pcmResolution:d,extAudioId:c?l:null}},N_=n=>{if(n.length<M_||n[0]!==100||n[1]!==88||n[2]!==32||n[3]!==37)return null;let e=new Ve(n);e.skipBits(32),e.skipBits(8);let t=e.readBits(2),i=e.readBits(1),r=8+4*i,s=16+4*i;e.skipBits(r);let o=e.readBits(s)+1,a={frameSize:o,asset:null};if(!e.readBits(1))return a;let l=B_[e.readBits(2)],c=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,d=e.readBits(3)+1,h=[];for(let y=0;y<u;y++)h.push(e.readBits(t+1));for(let y of h)e.skipBits(8*jp(y));if(e.readBits(1)){e.skipBits(2);let y=e.readBits(2)+1<<2,S=e.readBits(2)+1;e.skipBits(S*y)}for(let y=0;y<d;y++)e.skipBits(s);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let f=e.readBits(5)+1,p=L_[e.readBits(4)],m=e.readBits(8)+1,g=0;if(e.readBits(1)&&(m>2&&e.skipBits(1),m>6&&e.skipBits(1),e.readBits(1))){let y=e.readBits(2)+1<<2;g=e.readBits(y)}return l===0||e.getBitsLeft()<0?a:{frameSize:o,asset:{sampleRate:p,numberOfChannels:m,sampleCount:Math.round(c*p/l),channelLayout:g,pcmResolution:f}}},U_={0:2,2:4,6:3},E0=n=>{let e=new Uint8Array(T_),t=dt(e);t.setUint32(0,n.sampleRate),t.setUint32(4,n.bitRate),t.setUint32(8,n.bitRate),e[12]=n.pcmResolution;let i=0;if(n.core&&!n.hasExtensions){let{extAudioId:s}=n.core;i=s===null?1:U_[s]??0}let r=new Ve(e);return r.seekToByte(13),r.writeBits(2,Math.max(D_.indexOf(n.sampleCount),0)),r.writeBits(5,i),r.writeBits(1,n.core?.lfePresent?1:0),r.writeBits(6,n.core?.amode??0),r.writeBits(14,n.core?n.core.frameSize-1:0),r.writeBits(1,0),r.writeBits(3,0),r.writeBits(16,n.channelLayout),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(5,0),e}});var hs,k_,C0,zl,Vl=xe(()=>{hs=/<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g,k_=/(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/,C0=n=>{let e=k_.exec(n);if(!e)throw new Error("Expected match.");return 3600*1e3*Number(e[1]||"0")+60*1e3*Number(e[2])+1e3*Number(e[3])+Number(e[4])},zl=n=>{let e=Math.round(1e3*n),t=Math.floor(e/(3600*1e3)),i=Math.floor(e%(3600*1e3)/(60*1e3)),r=Math.floor(e%(60*1e3)/1e3),s=e%1e3;return t.toString().padStart(2,"0")+":"+i.toString().padStart(2,"0")+":"+r.toString().padStart(2,"0")+"."+s.toString().padStart(3,"0")}});var Hl,R0=xe(()=>{ct();So();Hl=class{constructor(e){this.sourceSampleRate=null,this.sourceNumberOfChannels=null,this.startTime=null,this.bufferStartFrame=0,this.maxWrittenFrame=null,this.targetSampleRate=e.targetSampleRate,this.targetNumberOfChannels=e.targetNumberOfChannels,this.onSample=e.onSample,this.bufferSizeInFrames=Math.floor(this.targetSampleRate*5),this.bufferSizeInSamples=this.bufferSizeInFrames*this.targetNumberOfChannels}doChannelMixerSetup(){D(this.sourceNumberOfChannels!==null);let e=this.sourceNumberOfChannels,t=this.targetNumberOfChannels;e===1&&t===2?this.channelMixer=(i,r)=>i[r*e]:e===1&&t===4?this.channelMixer=(i,r,s)=>i[r*e]*+(s<2):e===1&&t===6?this.channelMixer=(i,r,s)=>i[r*e]*+(s===2):e===2&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return .5*(i[s]+i[s+1])}:e===2&&t===4?this.channelMixer=(i,r,s)=>s<2?i[r*e+s]:0:e===2&&t===6?this.channelMixer=(i,r,s)=>s<2?i[r*e+s]:0:e===4&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return .25*(i[s]+i[s+1]+i[s+2]+i[s+3])}:e===4&&t===2?this.channelMixer=(i,r,s)=>{let o=r*e;return .5*(i[o+s]+i[o+s+2])}:e===4&&t===6?this.channelMixer=(i,r,s)=>{let o=r*e;return s<2?i[o+s]:s===2||s===3?0:i[o+s-2]}:e===6&&t===1?this.channelMixer=(i,r)=>{let s=r*e;return Math.SQRT1_2*(i[s]+i[s+1])+i[s+2]+.5*(i[s+4]+i[s+5])}:e===6&&t===2?this.channelMixer=(i,r,s)=>{let o=r*e;return i[o+s]+Math.SQRT1_2*(i[o+2]+i[o+s+4])}:e===6&&t===4?this.channelMixer=(i,r,s)=>{let o=r*e;return s<2?i[o+s]+Math.SQRT1_2*i[o+2]:i[o+s+2]}:this.channelMixer=(i,r,s)=>s<e?i[r*e+s]:0}ensureTempBufferSize(e){let t=this.tempSourceBuffer.length;for(;t<e;)t*=2;if(t!==this.tempSourceBuffer.length){let i=new Float32Array(t);i.set(this.tempSourceBuffer),this.tempSourceBuffer=i}}async add(e){if(this.sourceSampleRate===null){this.sourceSampleRate=e.sampleRate,this.sourceNumberOfChannels=e.numberOfChannels,this.startTime=e.timestamp;let c=Math.ceil(this.targetSampleRate/this.sourceSampleRate);this.bufferCapacityInFrames=this.bufferSizeInFrames+c,this.outputBuffer=new Float32Array(this.bufferCapacityInFrames*this.targetNumberOfChannels),this.tempSourceBuffer=new Float32Array(this.sourceSampleRate*this.sourceNumberOfChannels),this.doChannelMixerSetup()}D(this.startTime!==null);let t=e.numberOfFrames*e.numberOfChannels;this.ensureTempBufferSize(t);let i=e.allocationSize({planeIndex:0,format:"f32"}),r=new Float32Array(this.tempSourceBuffer.buffer,0,i/4);e.copyTo(r,{planeIndex:0,format:"f32"});let s=Math.round((e.timestamp-this.startTime)*this.sourceSampleRate),o=s+e.numberOfFrames,a=Math.floor((s-1)*this.targetSampleRate/this.sourceSampleRate)+1,l=Math.ceil(o*this.targetSampleRate/this.sourceSampleRate);for(let c=a;c<l;c++){if(c<this.bufferStartFrame)continue;for(;c>=this.bufferStartFrame+this.bufferCapacityInFrames;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames;let u=c-this.bufferStartFrame;D(u<this.bufferCapacityInFrames);let d=c*this.sourceSampleRate/this.targetSampleRate-s,h=Math.floor(d),f=Math.ceil(d),p=d-h;for(let m=0;m<this.targetNumberOfChannels;m++){let g=0,y=0;h>=0&&h<e.numberOfFrames&&(g=this.channelMixer(r,h,m)),f>=0&&f<e.numberOfFrames&&(y=this.channelMixer(r,f,m));let S=g+p*(y-g),x=u*this.targetNumberOfChannels+m;this.outputBuffer[x]+=S}this.maxWrittenFrame===null?this.maxWrittenFrame=u:this.maxWrittenFrame=Math.max(this.maxWrittenFrame,u)}}async finalizeCurrentBuffer(){if(this.maxWrittenFrame===null)return;D(this.startTime!==null);let e=Math.min(this.maxWrittenFrame+1,this.bufferSizeInFrames)*this.targetNumberOfChannels,t=new Float32Array(e);t.set(this.outputBuffer.subarray(0,e));let i=new tn({format:"f32",sampleRate:this.targetSampleRate,numberOfChannels:this.targetNumberOfChannels,timestamp:this.startTime+this.bufferStartFrame/this.targetSampleRate,data:t,_doNotCopy:!0});await this.onSample(i),this.outputBuffer.copyWithin(0,this.bufferSizeInSamples),this.outputBuffer.fill(0,this.outputBuffer.length-this.bufferSizeInSamples),this.maxWrittenFrame=this.maxWrittenFrame>=this.bufferSizeInFrames?this.maxWrittenFrame-this.bufferSizeInFrames:null}async finalize(){for(;this.maxWrittenFrame!==null;)await this.finalizeCurrentBuffer(),this.bufferStartFrame+=this.bufferSizeInFrames}}});var z_,V_,ds,fs,P0,Wh,I0,H_,Gh,W_,Ro,ps,Vh,qh,Hh,G_,q_,F0,B0,Po,Io,Xh=xe(()=>{ts();gi();ct();e0();Fl();_l();So();Il();R0();Eo();fi();Mh();ns();z_=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(s){return Promise.reject(s)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},V_=(function(n){return function(e){function t(o){e.error=e.hasError?new n(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}var i,r=0;function s(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(s);if(i.dispose){var o=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(o).then(s,function(a){return t(a),s()})}else r|=1}catch(a){t(a)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return s()}})(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i}),ds=class{constructor(){this._connectedTrack=null,this._closingPromise=null,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if(this._connectedTrack.output.state==="canceled")throw new Error("Output has been canceled.");if(this._connectedTrack.output.state==="finalizing"||this._connectedTrack.output.state==="finalized")throw new Error("Output has been finalized.");if(this._connectedTrack.output.state==="pending")throw new Error("Output has not started.");if(this._closingPromise)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(e){}close(){if(this._closingPromise)return;let e=this._connectedTrack;if(!e)throw new Error("Cannot call close without connecting the source to an output track.");if(e.output.state==="pending")throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),!(e.output.state==="finalizing"||e.output.state==="finalized")&&await e.output._muxer.onTrackClose(e)})(),this._closingPromise.catch(()=>{})}async _flushOrWaitForOngoingClose(e){return this._closingPromise??=this._flushAndClose(e)}},fs=class extends ds{constructor(e){if(super(),!Wt.includes(e))throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${Wt.join(", ")}.`);this._codec=e}},P0=(n,e)=>{if(n.metadata.hasOnlyKeyPackets&&e.type!=="key")throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")},Wh=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.encoderConfig=null,this.encodersReclaimed=!1,this.muxer=null,this.lastMultipleOfKeyFrameInterval=null,this.emittedEncoderPackets=0,this.chunkTimestampsAreShiftedByDuration=!1,this.codedWidth=null,this.codedHeight=null,this.outputWidth=null,this.outputHeight=null,this.addMutex=new hi,this.frameRateLastSample=null,this.frameRateLastTimestamp=null,this.frameRateLastEndTimestamp=null,this.preciseTimings=[],this.customEncoder=null,this.customEncoderCallSerializer=new co,this.customEncoderQueueSize=0,this.defaultEncodeOptions={},this.alphaEncoder=null,this.splitter=null,this.splitterCreationFailed=!1,this.alphaFrameQueue=[],this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t,i){let r=e,s=null;try{if(this.checkForEncoderError(),s=await this.addMutex.acquire(),this.closed)return;let o=this.encodingConfig,a=o.sizeChangeBehavior??"deny",l=!1;if(this.codedWidth!==null&&this.codedHeight!==null){if((e.codedWidth!==this.codedWidth||e.codedHeight!==this.codedHeight)&&(l=!0,a==="deny"))throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`)}else this.codedWidth=e.codedWidth,this.codedHeight=e.codedHeight;if(o.transform?.width!==void 0||o.transform?.height!==void 0||o.transform?.rotate!==void 0||o.transform?.flip!==void 0||o.transform?.crop!==void 0||o.transform?.alpha==="discard"||o.transform?.force===!0||l&&a!=="passThrough"){let h=o.transform?.width,f=o.transform?.height,p=o.transform?.fit??"fill";a!=="deny"&&a!=="passThrough"&&(p=a),l&&a!=="passThrough"&&(D(this.outputWidth),D(this.outputHeight),h=this.outputWidth,f=this.outputHeight);let m=await e.transform({width:h,height:f,roundDimensionsTo:2,crop:o.transform?.crop,rotate:o.transform?.rotate,flip:o.transform?.flip,fit:p,alpha:o.transform?.alpha});(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=m.displayWidth,this.outputHeight=m.displayHeight),t&&e.close(),e=m,t=!0}else(this.outputWidth===null||this.outputHeight===null)&&(this.outputWidth=e.codedWidth,this.outputHeight=e.codedHeight);let d=o.transform?.frameRate;if(d!==void 0){let h=e.timestamp+e.duration,f=xh(e.timestamp,d);if(this.frameRateLastSample!==null)if(f<=this.frameRateLastTimestamp){this.frameRateLastSample.close(),this.frameRateLastSample=e.clone(),this.frameRateLastEndTimestamp=h;return}else await this.padFrameRate(f,i);if(e===r){let p=e.clone();t&&e.close(),e=p,t=!0}e.setTimestamp(f),e.setDuration(1/d),this.frameRateLastSample?.close(),this.frameRateLastSample=e.clone(),this.frameRateLastTimestamp=f,this.frameRateLastEndTimestamp=h}await this.processAndEncode(e,i)}finally{s?.(),t&&e.close()}}async processAndEncode(e,t){let i=this.encodingConfig,r;if(i.transform?.process){let s=i.transform.process(e);if(en(s)&&(s=await s),s===null)return;Array.isArray(s)||(s=[s]);let o=[];try{for(let a of s)a instanceof mi?o.push(a):typeof VideoFrame<"u"&&a instanceof VideoFrame?o.push(new mi(a)):o.push(new mi(a,{timestamp:e.timestamp,duration:e.duration}))}catch(a){for(let l of o)l!==e&&l.close();for(let l of s)(l instanceof mi&&l!==e||typeof VideoFrame<"u"&&l instanceof VideoFrame)&&l.close();throw a}r=o}else r=[e];try{for(let s of r){if(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(s),this.encoderInitialized||await this.ensureEncoderPromise),D(this.encoderInitialized),this.closed)break;this.encodersReclaimed&&this.recreateWebCodecsEncoders();let o=this.encodingConfig.keyFrameInterval??2,a=Math.floor(s.timestamp/o),l={...this.defaultEncodeOptions,...s.encodeOptions,...t},c={...l,keyFrame:l.keyFrame!==void 0?l.keyFrame:o===0||a!==this.lastMultipleOfKeyFrameInterval};if(this.lastMultipleOfKeyFrameInterval=a,this.encodingConfig.onEncodedSample?.(s),this.customEncoder){this.customEncoderQueueSize++;let u=s.clone(),d=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(u,c)).catch(h=>this.setError(h)).finally(()=>{this.customEncoderQueueSize--,u.close()});this.customEncoderQueueSize>=4&&await d}else{D(this.encoder);let u=s.toVideoFrame(),d=gh(this.preciseTimings,u.timestamp,f=>f.microsecondTimestamp),h=d!==-1?this.preciseTimings[d]:null;if(h&&h.microsecondTimestamp===u.timestamp?(h.timestamp!==s.timestamp&&(h.timestampIsValid=!1),h.duration!==s.duration&&(h.durationIsValid=!1)):(this.preciseTimings.splice(d+1,0,{microsecondTimestamp:u.timestamp,timestamp:s.timestamp,duration:s.duration,timestampIsValid:!0,durationIsValid:!0}),this.preciseTimings.length>128&&this.preciseTimings.shift()),this.alphaEncoder)if(!!u.format&&!u.format.includes("A")||this.splitterCreationFailed){this.alphaFrameQueue.push(null);try{this.encoder.encode(u,c)}finally{u.close()}}else{this.splitter||(this.splitter=new Gh);let{colorFrame:p,alphaFrame:m}=await this.splitter.split(u);this.alphaFrameQueue.push(m);try{this.encoder.encode(p,c)}finally{p.close()}}else try{this.encoder.encode(u,c)}finally{u.close()}this.encoder.encodeQueueSize>=4&&await new Promise(f=>this.encoder.addEventListener("dequeue",f,{once:!0}))}await this.lastMuxerPromise}}finally{for(let s of r)s!==e&&s.close()}}async padFrameRate(e,t){let i=this.encodingConfig.transform.frameRate;D(this.frameRateLastSample);let r=Math.round((e-this.frameRateLastTimestamp)*i);for(let s=1;s<r;s++){let o={stack:[],error:void 0,hasError:!1};try{let a=z_(o,this.frameRateLastSample.clone(),!1);a.setTimestamp(this.frameRateLastTimestamp+s/i),a.setDuration(1/i),await this.processAndEncode(a,t)}catch(a){o.error=a,o.hasError=!0}finally{V_(o)}}}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let t=Ao(this.encodingConfig.quality,this.encodingConfig.bitrate);D(t!==void 0);let i=Fh({...this.encodingConfig,quality:t,width:e.codedWidth,height:e.codedHeight,squarePixelWidth:e.squarePixelWidth,squarePixelHeight:e.squarePixelHeight,framerate:this.source._connectedTrack?.metadata.frameRate}),r=null,s;for(let a of i){let l=a.config;if(this.encodingConfig.onEncoderConfig?.(l),s=ss.find(u=>u.supports(this.encodingConfig.codec,l)),s){r=a;break}if(typeof VideoEncoder>"u")continue;if(l.alpha="discard",this.encodingConfig.alpha==="keep"&&(l.latencyMode="quality"),(l.width%2===1||l.height%2===1)&&(this.encodingConfig.codec==="avc"||this.encodingConfig.codec==="hevc"))throw new Error(`The dimensions ${l.width}x${l.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);try{if((await VideoEncoder.isConfigSupported(l)).supported){r=a;break}}catch{}}if(!r){if(typeof VideoEncoder>"u")throw new Error(yl("VideoEncoder"));let a=i[0].config,l=i.map(({config:c,quantizer:u})=>u!==null?`quantizer ${u}`:`${c.bitrate} bps`);throw new Error(`This specific encoder configuration (${a.codec}, ${l.join(" / ")}, ${a.width}x${a.height}, hardware acceleration: ${a.hardwareAcceleration??"no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`)}let o=r.config;r.quantizer!==null?this.defaultEncodeOptions=Lh(this.encodingConfig.codec,r.quantizer):this.source._nominalBitrate=o.bitrate??null,s?(this.customEncoder=new s,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=o,this.customEncoder.onPacket=(a,l)=>{if(!(a instanceof Ht))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(l!==void 0&&(!l||typeof l!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");P0(this.source._connectedTrack,a),this.encodingConfig.onEncodedPacket?.(a,l),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,a,l).catch(c=>{this.setError(c)})},this.customEncoder.onError=a=>{this.setError(a)},await this.customEncoder.init()):(this.encoderConfig=o,this.encodingConfig.codec==="avc"&&ki()&&(this.chunkTimestampsAreShiftedByDuration=await H_()),this.createWebCodecsEncoders()),D(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}createWebCodecsEncoders(){let e=this.encoderConfig;D(e);let t=[],i=[],r=0,s=0,o=(l,c)=>{if(em(l)){this.encodersReclaimed=!0;return}l.stack=c,this.setError(l)},a=new Error("Encoding error").stack;if(this.encoder=new VideoEncoder({output:(l,c)=>{try{if(!this.alphaEncoder){this.addPacket(l,null,c);return}let u=this.alphaFrameQueue.shift();D(u!==void 0),u?(this.alphaEncoder.encode(u,{...this.defaultEncodeOptions,keyFrame:l.type==="key"}),s++,u.close(),t.push({chunk:l,meta:c})):s===0?this.addPacket(l,null,c):(i.push(r+s),t.push({chunk:l,meta:c}))}catch(u){this.setError(u)}},error:l=>o(l,a)}),this.encoder.configure(e),this.encodingConfig.alpha==="keep"){let l=new Error("Encoding error").stack;this.alphaEncoder=new VideoEncoder({output:(c,u)=>{try{s--;let d=t.shift();for(D(d!==void 0),this.addPacket(d.chunk,c,d.meta),r++;i.length>0&&i[0]===r;){i.shift();let h=t.shift();D(h!==void 0),this.addPacket(h.chunk,null,h.meta)}}catch(d){this.setError(d)}},error:c=>o(c,l)}),this.alphaEncoder.configure(e)}}addPacket(e,t,i){let r={};if(t){let d=new Uint8Array(t.byteLength);t.copyTo(d),r.alpha=d}let s=Ht.fromEncodedChunk(e,r),o=this.encoderConfig;if(D(o),i?.decoderConfig&&(i.decoderConfig.codec=L0({width:o.width,height:o.height,codec:this.encodingConfig.codec,codecDescription:i.decoderConfig.description?ke(i.decoderConfig.description):null,colorSpace:i.decoderConfig.colorSpace??null,avcType:o.codec.includes("avc1.")?1:o.codec.includes("avc3.")?3:null,avcCodecInfo:this.encodingConfig.codec==="avc"&&!i.decoderConfig.description?Ol(s.data):null,hevcType:o.codec.includes("hev1.")?"hev1":o.codec.includes("hvc1.")?"hvc1":null,hevcCodecInfo:this.encodingConfig.codec==="hevc"&&!i.decoderConfig.description?Ul(s.data):null,vp9CodecInfo:this.encodingConfig.codec==="vp9"?m0(s.data):null,av1CodecInfo:this.encodingConfig.codec==="av1"?y0(s.data):null,proresFormat:null}),this.encodingConfig.codec==="avc"&&i.decoderConfig.description&&ki())){let d=kh(ke(i.decoderConfig.description)),h=d?.sequenceParameterSets[0];if(h&&h[0]===h[1]){D(d),h=h.subarray(1);let f=d.pictureParameterSets[0];f&&(f=f.subarray(1));let p=Nl({...d,sequenceParameterSets:[h],pictureParameterSets:f?[f]:[]});i.decoderConfig.description=p}}let a=e.timestamp;this.chunkTimestampsAreShiftedByDuration&&(a-=e.duration??0,s=s.clone({timestamp:a/1e6}));let l=gh(this.preciseTimings,a,d=>d.microsecondTimestamp),c=l!==-1?this.preciseTimings[l]:null,u=null;this.emittedEncoderPackets===0&&s.type==="delta"&&i?.decoderConfig&&(u=_0(this.encodingConfig.codec,i.decoderConfig,s.data)),(c&&c.microsecondTimestamp===a||u!==null)&&(s=s.clone({timestamp:c?.timestampIsValid?c.timestamp:void 0,duration:c?.durationIsValid?c.duration:void 0,type:u??void 0})),P0(this.source._connectedTrack,s),this.encodingConfig.onEncodedPacket?.(s,i),this.lastMuxerPromise=this.muxer.addEncodedVideoPacket(this.source._connectedTrack,s,i).catch(d=>{this.setError(d)}),this.emittedEncoderPackets++}recreateWebCodecsEncoders(){D(this.encoder),this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(e=>e?.close()),this.alphaFrameQueue.length=0,this.encodersReclaimed=!1,this.lastMultipleOfKeyFrameInterval=null,this.createWebCodecsEncoders()}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{if(this.frameRateLastSample){let i=this.encodingConfig.transform.frameRate,r=xh(this.frameRateLastEndTimestamp,i);await this.padFrameRate(r)}}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&!this.encodersReclaimed&&(await this.encoder.flush(),await this.alphaEncoder?.flush(),await am(25)))}finally{this.closed=!0,this.frameRateLastSample?.close(),this.frameRateLastSample=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&(this.encoder.state!=="closed"&&this.encoder.close(),this.alphaEncoder&&this.alphaEncoder.state!=="closed"&&this.alphaEncoder.close(),this.alphaFrameQueue.forEach(t=>t?.close()),this.alphaFrameQueue.length=0,this.splitter?.close())}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},I0=null,H_=()=>I0??=(async()=>{let n=null,e=new VideoEncoder({output:t=>{n??=t.timestamp},error:()=>{}});try{e.configure({codec:"avc1.64001f",width:1280,height:720});let t=new VideoFrame(new Uint8Array(1280*720*1.5),{format:"I420",codedWidth:1280,codedHeight:720,timestamp:0,duration:500});e.encode(t,{keyFrame:!0}),t.close(),await e.flush()}catch{return I0=null,!1}finally{e.state!=="closed"&&e.close()}return n===500})(),Gh=class{constructor(){this.worker=null,this.pendingRequests=new Map,this.nextRequestId=0}split(e){this.worker||(this.worker=om("color-alpha-splitter",W_),this.worker.addEventListener("message",r=>{let s=r.data,o=this.pendingRequests.get(s.id);o&&(this.pendingRequests.delete(s.id),"error"in s?o.reject(new Error(s.error)):o.resolve({colorFrame:s.colorFrame,alphaFrame:s.alphaFrame}))}),this.worker.addEventListener("error",r=>{let s=new Error(r.message||"Color/alpha splitter worker error.");for(let o of this.pendingRequests.values())o.reject(s);this.pendingRequests.clear()}));let t=this.nextRequestId++,i=Ui();return this.pendingRequests.set(t,i),this.worker.postMessage({id:t,sourceFrame:e},{transfer:[e]}),i.promise}close(){this.worker?.terminate(),this.worker=null;let e=new Error("Color/alpha splitter closed.");for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}},W_=()=>{let n=null,e=Promise.resolve();self.addEventListener("message",s=>{let{id:o,sourceFrame:a}=s.data;e=e.then(async()=>{try{let{colorFrame:l,alphaFrame:c}=await t(a);self.postMessage({id:o,colorFrame:l,alphaFrame:c},{transfer:[l,c]})}catch(l){self.postMessage({id:o,error:l.message})}finally{a.close()}})});let t=async s=>{let o=s.format;if(!o)throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");let a=s.allocationSize();if((!n||n.byteLength!==a)&&(n=new Uint8Array(a)),await s.copyTo(n),o==="RGBA"||o==="BGRA")return i(n,o,s);if(o==="I420A"||o==="I420AP10"||o==="I420AP12"||o==="I422A"||o==="I422AP10"||o==="I422AP12"||o==="I444A"||o==="I444AP10"||o==="I444AP12")return r(n,o,s);throw new Error(`CPU color/alpha splitting does not support format '${o}'.`)},i=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=l*c,d=Math.ceil(l/2),h=Math.ceil(c/2),f=u+d*h*2,p=new Uint8Array(f);for(let S=0,x=3;S<u;S++,x+=4)p[S]=s[x];p.fill(128,u);let m=new VideoFrame(s,{format:o==="RGBA"?"RGBX":"BGRX",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0}),g={format:"I420",codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[p.buffer]},y=new VideoFrame(p,g);return{colorFrame:m,alphaFrame:y}},r=(s,o,a)=>{let l=a.visibleRect?.width??a.codedWidth,c=a.visibleRect?.height??a.codedHeight,u=o.includes("P10"),d=o.includes("P12"),h=u||d?2:1,f,p;o.startsWith("I420")?(f=Math.ceil(l/2),p=Math.ceil(c/2)):o.startsWith("I422")?(f=Math.ceil(l/2),p=c):(f=l,p=c);let m=l*c,g=f*p,y=m*h,S=g*h,x=m*h,w=y+S*2,A=o.replace("A",""),v=Math.ceil(l/2),E=Math.ceil(c/2),b=v*E,_=b*h,R=x+2*_,U=new Uint8Array(R),F=w;U.set(s.subarray(F,F+x),0);let C=x,L=u?512:d?2048:128;h===1?U.fill(L,C):new Uint16Array(U.buffer,C,2*b).fill(L);let T=u?"I420P10":d?"I420P12":"I420",N=new VideoFrame(s.subarray(0,w),{format:A,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:a.colorSpace}),P={format:T,codedWidth:l,codedHeight:c,timestamp:a.timestamp,duration:a.duration??void 0,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"},transfer:[U.buffer]},B=new VideoFrame(U,P);return{colorFrame:N,alphaFrame:B}}},Ro=class extends fs{constructor(e,t){if(!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas))throw new TypeError("canvas must be an HTMLCanvasElement or OffscreenCanvas.");qm(t),super(t.codec),this._encoder=new Wh(this,t),this._canvas=e}add(e,t=0,i){if(!Number.isFinite(e))throw new TypeError("timestamp must be a finite number.");if(!Number.isFinite(t)||t<0)throw new TypeError("duration must be a non-negative number.");this._ensureValidAdd();let r=new mi(this._canvas,{timestamp:e,duration:t});return this._encoder.add(r,!0,i)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},ps=class extends ds{constructor(e){if(super(),!En.includes(e))throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${En.join(", ")}.`);this._codec=e}},Vh=2048,qh=class{setError(e){this.errorSet||(this.error=e,this.errorSet=!0)}constructor(e,t){this.source=e,this.encodingConfig=t,this.ensureEncoderPromise=null,this.encoderInitialized=!1,this.encoder=null,this.muxer=null,this.lastNumberOfChannels=null,this.lastSampleRate=null,this.addMutex=new hi,this.isPcmEncoder=!1,this.outputSampleSize=null,this.writeOutputValue=null,this.pcmMeta=null,this.pcmStartTimestamp=0,this.pcmEmittedFrames=0,this.pcmReadBuffer=new ArrayBuffer(0),this.pcmScratchView=null,this.pcmScratchFrames=0,this.customEncoder=null,this.customEncoderCallSerializer=new co,this.customEncoderQueueSize=0,this.lastEndSampleIndex=null,this.resampler=null,this.error=null,this.errorSet=!1,this.lastMuxerPromise=Promise.resolve(),this.closed=!1}async add(e,t){let i=null;try{if(this.checkForEncoderError(),i=await this.addMutex.acquire(),this.closed)return;if(this.lastNumberOfChannels!==null&&this.lastSampleRate!==null){if(e.numberOfChannels!==this.lastNumberOfChannels||e.sampleRate!==this.lastSampleRate)throw new Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${e.numberOfChannels} channels at ${e.sampleRate} Hz.`)}else this.lastNumberOfChannels=e.numberOfChannels,this.lastSampleRate=e.sampleRate;let r=this.encodingConfig;r.transform?.numberOfChannels!==void 0||r.transform?.sampleRate!==void 0?(this.resampler||(this.resampler=new Hl({targetNumberOfChannels:r.transform.numberOfChannels??e.numberOfChannels,targetSampleRate:r.transform.sampleRate??e.sampleRate,onSample:async o=>{await this.processAndEncode(o,!0)}})),await this.resampler.add(e)):await this.processAndEncode(e,t)}finally{i?.(),t&&e.close()}}async processAndEncode(e,t){let i=this.encodingConfig;if(i.transform?.sampleFormat!==void 0&&Vm(e.format)!==i.transform.sampleFormat){let r=Hm(e,i.transform.sampleFormat);t&&e.close(),e=r,t=!0}if(i.transform?.process)try{let r=i.transform.process(e);if(en(r)&&(r=await r),r===null)return;Array.isArray(r)||(r=[r]);try{for(let s of r)if(!(s instanceof tn))throw new TypeError("The audio process function must return an AudioSample, null, or an array of AudioSamples.");for(let s of r)await this.encodeSample(s,s!==e)}finally{for(let s of r)s instanceof tn&&s!==e&&s.close()}}finally{t&&e.close()}else await this.encodeSample(e,t)}async encodeSample(e,t){try{if(e.numberOfFrames===0||(this.encoderInitialized||(this.ensureEncoderPromise||this.ensureEncoder(e),this.encoderInitialized||await this.ensureEncoderPromise),D(this.encoderInitialized),this.closed))return;{let i=Math.round(e.timestamp*e.sampleRate),r=Math.round((e.timestamp+e.duration)*e.sampleRate);if(this.lastEndSampleIndex===null)this.lastEndSampleIndex=r;else{let s=i-this.lastEndSampleIndex;if(s>=64){let o=Tn(e.format)*e.numberOfChannels,a=new Uint8Array(o*Math.min(s,e.sampleRate));(e.format==="u8"||e.format==="u8-planar")&&a.fill(2**7);let l=s;for(;l>0;){let c=Math.min(l,e.sampleRate),u=new tn({data:a.subarray(0,o*c),_doNotCopy:!0,format:e.format,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,numberOfFrames:c,timestamp:this.lastEndSampleIndex/e.sampleRate});await this.encodeSample(u,!0),l-=c}}this.lastEndSampleIndex+=e.numberOfFrames}}if(this.encodingConfig.onEncodedSample?.(e),this.customEncoder){this.customEncoderQueueSize++;let i=e.clone(),r=this.customEncoderCallSerializer.call(()=>this.customEncoder.encode(i)).catch(s=>this.setError(s)).finally(()=>{this.customEncoderQueueSize--,i.close()});this.customEncoderQueueSize>=4&&await r,await this.lastMuxerPromise}else if(this.isPcmEncoder)await this.doPcmEncoding(e,t);else{D(this.encoder),this.checkForEncoderError();let i=e.toAudioData();try{this.encoder.encode(i)}finally{i.close()}t&&e.close(),this.encoder.encodeQueueSize>=4&&await new Promise(r=>this.encoder.addEventListener("dequeue",r,{once:!0})),await this.lastMuxerPromise}}finally{t&&e.close()}}async doPcmEncoding(e,t){D(this.outputSampleSize),D(this.writeOutputValue);let{numberOfChannels:i,numberOfFrames:r,sampleRate:s,timestamp:o}=e;this.pcmMeta||(this.pcmMeta={decoderConfig:{codec:this.encodingConfig.codec,numberOfChannels:i,sampleRate:s}},this.pcmStartTimestamp=o);let a=e.format==="s32"||e.format==="s32-planar",l=a?"s32":"f32",c=a?1/2147483648:1,u=e.allocationSize({planeIndex:0,format:l});this.pcmReadBuffer.byteLength<u&&(this.pcmReadBuffer=new ArrayBuffer(u));let d=a?new Int32Array(this.pcmReadBuffer,0,u/4):new Float32Array(this.pcmReadBuffer,0,u/4);e.copyTo(d,{planeIndex:0,format:l}),t&&e.close();let h=0;for(;h<r;){this.pcmScratchView??=new DataView(new ArrayBuffer(Vh*i*this.outputSampleSize));let f=Math.min(Vh-this.pcmScratchFrames,r-h),p=this.pcmScratchFrames*i,m=h*i;for(let g=0;g<f*i;g++)this.writeOutputValue(this.pcmScratchView,(p+g)*this.outputSampleSize,d[m+g]*c);this.pcmScratchFrames+=f,h+=f,this.pcmScratchFrames===Vh&&await this.emitPcmScratchPacket()}}async emitPcmScratchPacket(){D(this.outputSampleSize),D(this.pcmScratchView),D(this.pcmMeta?.decoderConfig);let{numberOfChannels:e,sampleRate:t}=this.pcmMeta.decoderConfig,i=this.pcmScratchFrames*e*this.outputSampleSize,r=new Ht(new Uint8Array(this.pcmScratchView.buffer,0,i),"key",this.pcmStartTimestamp+this.pcmEmittedFrames/t,this.pcmScratchFrames/t);this.pcmEmittedFrames+=this.pcmScratchFrames,this.pcmScratchView=null,this.pcmScratchFrames=0,this.encodingConfig.onEncodedPacket?.(r,this.pcmMeta),await this.muxer.addEncodedAudioPacket(this.source._connectedTrack,r,this.pcmMeta)}ensureEncoder(e){this.ensureEncoderPromise=(async()=>{let{format:t,numberOfChannels:i,sampleRate:r,timestamp:s}=e,o=Ao(this.encodingConfig.quality,this.encodingConfig.bitrate),a=Bh({numberOfChannels:i,sampleRate:r,...this.encodingConfig,quality:o});this.encodingConfig.onEncoderConfig?.(a),this.source._nominalBitrate=a.bitrate??null;let l=os.find(c=>c.supports(this.encodingConfig.codec,a));if(l)this.customEncoder=new l,this.customEncoder.codec=this.encodingConfig.codec,this.customEncoder.config=a,this.customEncoder.onPacket=(c,u)=>{if(!(c instanceof Ht))throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");if(u!==void 0&&(!u||typeof u!="object"))throw new TypeError("The second argument passed to onPacket must be an object or undefined.");this.encodingConfig.onEncodedPacket?.(c,u),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,c,u).catch(d=>{this.setError(d)})},this.customEncoder.onError=c=>{this.setError(c)},await this.customEncoder.init();else if(pt.includes(this.encodingConfig.codec))this.initPcmEncoder();else{if(typeof AudioEncoder>"u")throw new Error(yl("AudioEncoder"));let c;try{c=(await AudioEncoder.isConfigSupported(a)).supported??!1}catch{c=!1}if(!c)throw new Error(`This specific encoder configuration (${a.codec}, ${a.bitrate} bps, ${a.numberOfChannels} channels, ${a.sampleRate} Hz) is not supported in this environment. Consider using another codec or changing your audio parameters.`);let u=0;try{u=await G_(this.encodingConfig.codec,a.codec)}catch(p){ze._error(`Couldn't detect the encoder priming delay for ${a.codec}. The encoded audio may be slightly out of sync.`,p)}let d=u/a.sampleRate,h=0,f=new Error("Encoding error").stack;this.encoder=new AudioEncoder({output:(p,m)=>{try{if(m?.decoderConfig&&(B0(this.encodingConfig.codec,a,m.decoderConfig),this.encodingConfig.codec==="opus"&&m.decoderConfig.description)){let y=ke(m.decoderConfig.description);h=kl(y).preSkip/Co}let g=Ht.fromEncodedChunk(p);g=g.clone({timestamp:jr(g.timestamp-d-h,a.sampleRate),duration:p.duration!=null?jr(g.duration,a.sampleRate):void 0}),ki()&&(h=0),this.encodingConfig.onEncodedPacket?.(g,m),this.lastMuxerPromise=this.muxer.addEncodedAudioPacket(this.source._connectedTrack,g,m).catch(y=>{this.setError(y)})}catch(g){this.setError(g)}},error:p=>{p.stack=f,this.setError(p)}}),this.encoder.configure(a),this.encodingConfig.codec==="aac"&&di()&&F0(this.encoder,t,i,r,s)}D(this.source._connectedTrack),this.muxer=this.source._connectedTrack.output._muxer,this.encoderInitialized=!0})(),this.ensureEncoderPromise.catch(t=>this.setError(t))}initPcmEncoder(){this.isPcmEncoder=!0;let e=this.encodingConfig.codec,{dataType:t,sampleSize:i,littleEndian:r}=Gt(e);switch(this.outputSampleSize=i,i){case 1:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint8(o,lt(Math.round(a*128)+128,0,255)):t==="signed"?this.writeOutputValue=(s,o,a)=>{s.setInt8(o,lt(Math.round(a*128),-128,127))}:t==="ulaw"?this.writeOutputValue=(s,o,a)=>{let l=lt(Math.round(a*32768),-32768,32767);s.setUint8(o,Jm(l))}:t==="alaw"?this.writeOutputValue=(s,o,a)=>{let l=lt(Math.round(a*32768),-32768,32767);s.setUint8(o,Qm(l))}:D(!1);break;case 2:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint16(o,lt(Math.round(a*32768)+32768,0,65535),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt16(o,lt(Math.round(a*32768),-32768,32767),r):D(!1);break;case 3:t==="unsigned"?this.writeOutputValue=(s,o,a)=>ho(s,o,lt(Math.round(a*8388608)+8388608,0,16777215),r):t==="signed"?this.writeOutputValue=(s,o,a)=>$p(s,o,lt(Math.round(a*8388608),-8388608,8388607),r):D(!1);break;case 4:t==="unsigned"?this.writeOutputValue=(s,o,a)=>s.setUint32(o,lt(Math.round(a*2147483648)+2147483648,0,4294967295),r):t==="signed"?this.writeOutputValue=(s,o,a)=>s.setInt32(o,lt(Math.round(a*2147483648),-2147483648,2147483647),r):t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat32(o,a,r):D(!1);break;case 8:t==="float"?this.writeOutputValue=(s,o,a)=>s.setFloat64(o,a,r):D(!1);break;default:ft(i),D(!1)}}async flushAndClose(e){await this.ensureEncoderPromise?.catch(()=>{});try{if(!e){this.checkForEncoderError();let t=await this.addMutex.acquire();try{this.resampler&&await this.resampler.finalize(),this.pcmScratchFrames>0&&await this.emitPcmScratchPacket()}finally{t()}}this.closed=!0,e||(this.customEncoder?this.customEncoderCallSerializer.call(()=>this.customEncoder.flush()).catch(t=>this.setError(t)):this.encoder&&await this.encoder.flush())}finally{this.closed=!0,this.resampler=null,this.customEncoder?await this.customEncoderCallSerializer.call(()=>this.customEncoder.close()).catch(t=>this.setError(t)):this.encoder&&this.encoder.state!=="closed"&&this.encoder.close()}e||(await this.lastMuxerPromise,this.checkForEncoderError())}getQueueSize(){return this.customEncoder?this.addMutex.pending+this.customEncoderQueueSize:this.isPcmEncoder?this.addMutex.pending:this.addMutex.pending+(this.encoder?.encodeQueueSize??0)}checkForEncoderError(){if(this.errorSet)throw this.error}},Hh=new Map,G_=(n,e)=>{let t=Hh.get(e);return t||(t=(async()=>{let s={codec:e,numberOfChannels:1,sampleRate:48e3,...Bl(n)},o=4096,a=2*o,l="f32-planar",c=[],u=null,d=null,h=-1/0,f=0,p=null,m=new AudioEncoder({output:(w,A)=>{A?.decoderConfig&&(u??=A.decoderConfig),c.push(w)},error:w=>{p??=w}}),g=w=>{for(let A=0;A<w.length;A++)w[A]>h&&(h=w[A],d=f+A);f+=w.length};try{m.configure(s),n==="aac"&&di()&&F0(m,l,1,48e3,0);let w=new Float32Array(1*a);w[o]=1;let A=new AudioData({data:w,format:l,numberOfChannels:1,numberOfFrames:a,sampleRate:48e3,timestamp:0});if(m.encode(A),A.close(),await m.flush(),p)throw p}catch(w){throw p??w}finally{m.state!=="closed"&&m.close()}D(u&&c.length>0);let y=u;B0(n,s,y);let S=async()=>{if(typeof AudioDecoder>"u")throw new Error(yl("AudioDecoder"));let w=new AudioDecoder({output:A=>{try{let v=new Float32Array(A.numberOfFrames);A.copyTo(v,{planeIndex:0,format:l}),g(v)}finally{A.close()}},error:A=>{p??=A}});try{w.configure(y);for(let A of c)w.decode(A);if(await w.flush(),p)throw p;D(d!==null)}finally{w.state!=="closed"&&w.close()}};try{await S()}catch(w){let A=p??w;if(n!=="aac"||typeof OfflineAudioContext>"u")throw A;try{let v=q_(c,y),b=await new OfflineAudioContext(1,1,48e3).decodeAudioData(v);d=null,h=-1/0,f=0,g(b.getChannelData(0)),D(d!==null)}catch{throw A}}D(d!==null);let x=Math.round(c[0].timestamp/1e6*48e3);return d-o+x})(),Hh.set(e,t),t.catch(()=>Hh.delete(e)),t)},q_=(n,e)=>{D(e.description);let t=lr(ke(e.description)),{header:i,bitstream:r}=fm(t),s=new Uint8Array(n.reduce((a,l)=>a+i.byteLength+l.byteLength,0)),o=0;for(let a of n){let l=i.byteLength+a.byteLength;gm(r,l),s.set(i,o),a.copyTo(s.subarray(o+i.byteLength,o+l)),o+=l}return s.buffer},F0=(n,e,t,i,r)=>{let o=Tn(e),a=new Uint8Array(o*1024*t);(e==="u8"||e==="u8-planar")&&a.fill(2**7);let l=new AudioData({data:a,format:e,numberOfChannels:t,numberOfFrames:1024,sampleRate:i,timestamp:Math.round(1e6*(r-1024/i))});n.encode(l),l.close()},B0=(n,e,t)=>{if(n==="aac"){if(t.description&&t.description.byteLength>0&&ke(t.description)[0]===3){let{decoderSpecificInfo:r}=Mm(Jn.tempFromBytes(ke(t.description)));t.description=r??void 0}let i=!1;if(!t.description||t.description.byteLength<2?i=!0:i=lr(ke(t.description)).objectType===0,i){let r=Number(st(e.codec.split(".")));t.description=Qr({objectType:r,outputNumberOfChannels:t.numberOfChannels,outputSampleRate:t.sampleRate,programConfigElement:null})}}},Po=class extends ps{constructor(e){$m(e),super(e.codec),this._encoder=new qh(this,e)}add(e){if(!(e instanceof tn))throw new TypeError("audioSample must be an AudioSample.");return this._ensureValidAdd(),this._encoder.add(e,!1)}_flushAndClose(e){return this._encoder.flushAndClose(e)}},Io=class extends ds{constructor(e){if(super(),!Kn.includes(e))throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${Kn.join(", ")}.`);this._codec=e}}});var Wt,pt,Bo,En,Kn,To,D0,dr,Wl,O0,N0,Fo,$h,X_,jm,U0,Gl,L0,Zm,k0,Co,Yh,z0,Gt,Mo,Km,Bl,$_,Y_,j_,Z_,K_,ms,J_,gs,ql,gi=xe(()=>{ts();Eo();ct();Wt=["avc","hevc","vp9","av1","vp8","prores"],pt=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Bo=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],En=[...Bo,...pt],Kn=["webvtt"],To=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],D0=[{maxPictureSize:36864,maxBitrate:128e3,tier:"L",level:30},{maxPictureSize:122880,maxBitrate:15e5,tier:"L",level:60},{maxPictureSize:245760,maxBitrate:3e6,tier:"L",level:63},{maxPictureSize:552960,maxBitrate:6e6,tier:"L",level:90},{maxPictureSize:983040,maxBitrate:1e7,tier:"L",level:93},{maxPictureSize:2228224,maxBitrate:12e6,tier:"L",level:120},{maxPictureSize:2228224,maxBitrate:3e7,tier:"H",level:120},{maxPictureSize:2228224,maxBitrate:2e7,tier:"L",level:123},{maxPictureSize:2228224,maxBitrate:5e7,tier:"H",level:123},{maxPictureSize:8912896,maxBitrate:25e6,tier:"L",level:150},{maxPictureSize:8912896,maxBitrate:1e8,tier:"H",level:150},{maxPictureSize:8912896,maxBitrate:4e7,tier:"L",level:153},{maxPictureSize:8912896,maxBitrate:16e7,tier:"H",level:153},{maxPictureSize:8912896,maxBitrate:6e7,tier:"L",level:156},{maxPictureSize:8912896,maxBitrate:24e7,tier:"H",level:156},{maxPictureSize:35651584,maxBitrate:6e7,tier:"L",level:180},{maxPictureSize:35651584,maxBitrate:24e7,tier:"H",level:180},{maxPictureSize:35651584,maxBitrate:12e7,tier:"L",level:183},{maxPictureSize:35651584,maxBitrate:48e7,tier:"H",level:183},{maxPictureSize:35651584,maxBitrate:24e7,tier:"L",level:186},{maxPictureSize:35651584,maxBitrate:8e8,tier:"H",level:186}],dr=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],Wl=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],O0=".01.01.01.01.00",N0=".0.110.01.01.01.0",Fo=["ap4x","ap4h","apch","apcn","apcs","apco"],$h=["dtsc","dtsh","dtsl","dtse"],X_=[{fourCc:"apco",bitrate:45e6,alpha:!1},{fourCc:"apcs",bitrate:102e6,alpha:!1},{fourCc:"apcn",bitrate:147e6,alpha:!1},{fourCc:"apch",bitrate:22e7,alpha:!1},{fourCc:"ap4h",bitrate:33e7,alpha:!0},{fourCc:"ap4x",bitrate:5e8,alpha:!0}],jm=(n,e,t,i,r)=>{if(n==="avc"){let s=di(),o=s?66:100,a=Math.ceil(e/16)*Math.ceil(t/16),l=To.find(f=>a<=f.maxMacroblocks&&i<=f.maxBitrate)??st(To),c=l?l.level:0,u=o.toString(16).padStart(2,"0"),d=s?"40":"00",h=c.toString(16).padStart(2,"0");return`avc1.${u}${d}${h}`}else if(n==="hevc"){let l=e*t,c=D0.find(d=>l<=d.maxPictureSize&&i<=d.maxBitrate)??st(D0);return`hvc1.1.6.${c.tier}${c.level}.B0`}else{if(n==="vp8")return"vp8";if(n==="vp9"){let o=e*t;return`vp09.00.${(dr.find(c=>o<=c.maxPictureSize&&i<=c.maxBitrate)??st(dr)).level.toString().padStart(2,"0")}.08`}else if(n==="av1"){let o=e*t,a=Wl.find(u=>o<=u.maxPictureSize&&e<=u.maxHSize&&t<=u.maxVSize&&i<=u.maxBitrate)??st(Wl);return`av01.0.${a.level.toString().padStart(2,"0")}${a.tier}.08`}else if(n==="prores"){let o=Math.pow(e*t/2073600,.95),a=X_.filter(u=>u.alpha===r),l=a[0].fourCc,c=1/0;for(let{fourCc:u,bitrate:d}of a){let h=Math.abs(d*o-i);h<c&&(c=h,l=u)}return l}else ft(n)}throw new TypeError(`Unhandled codec '${String(n)}'.`)},U0=n=>{let e=n.split("."),t=Number(e[1]),i=Number(e[2]),r=Number(e[3]),s=e[4]?Number(e[4]):1;return[1,1,t,2,1,i,3,1,r,4,1,s]},Gl=n=>{let e=n.split("."),r=(1<<7)+1,s=Number(e[1]),o=e[2],a=Number(o.slice(0,-1)),l=(s<<5)+a,c=o.slice(-1)==="H"?1:0,u=Number(e[3]),d=u===8?0:1,h=u===12?1:0,f=e[4]?Number(e[4]):0,p=e[5]?Number(e[5][0]):1,m=e[5]?Number(e[5][1]):1,g=e[5]?Number(e[5][2]):0,y=(c<<7)+(d<<6)+(h<<5)+(f<<4)+(p<<3)+(m<<2)+g;return[r,l,y,0]},L0=n=>{let{codec:e,codecDescription:t,colorSpace:i,avcCodecInfo:r,hevcCodecInfo:s,vp9CodecInfo:o,av1CodecInfo:a,proresFormat:l}=n;if(e==="avc"){if(D(n.avcType!==null),r){let c=new Uint8Array([r.avcProfileIndication,r.profileCompatibility,r.avcLevelIndication]);return`avc${n.avcType}.${ph(c)}`}if(!t||t.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${n.avcType}.${ph(t.subarray(1,4))}`}else if(e==="hevc"){D(n.hevcType!==null);let c,u,d,h,f,p;if(s)c=s.generalProfileSpace,u=s.generalProfileIdc,d=mh(s.generalProfileCompatibilityFlags),h=s.generalTierFlag,f=s.generalLevelIdc,p=[...s.generalConstraintIndicatorFlags];else{if(!t||t.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let g=dt(t),y=g.getUint8(1);c=y>>6&3,u=y&31,d=mh(g.getUint32(2)),h=y>>5&1,f=g.getUint8(12),p=[];for(let S=0;S<6;S++)p.push(g.getUint8(6+S))}let m=`${n.hevcType}.`;for(m+=["","A","B","C"][c]+u,m+=".",m+=d.toString(16).toUpperCase(),m+=".",m+=h===0?"L":"H",m+=f;p.length>0&&p[p.length-1]===0;)p.pop();return p.length>0&&(m+=".",m+=p.map(g=>g.toString(16).toUpperCase()).join(".")),m}else{if(e==="vp8")return"vp8";if(e==="vp9"){let c=n.width*n.height,u=st(dr).level;for(let w of dr)if(c<=w.maxPictureSize){u=w.level;break}if(!o)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let d=o.profile.toString().padStart(2,"0"),h=(o.level===0?u:o.level).toString().padStart(2,"0"),f=o.bitDepth.toString().padStart(2,"0"),p=o.chromaSubsampling.toString().padStart(2,"0"),m=o.colourPrimaries.toString().padStart(2,"0"),g=o.transferCharacteristics.toString().padStart(2,"0"),y=o.matrixCoefficients.toString().padStart(2,"0"),S=o.videoFullRangeFlag.toString().padStart(2,"0"),x=`vp09.${d}.${h}.${f}.${p}`;return x+=`.${m}.${g}.${y}.${S}`,x.endsWith(O0)&&(x=x.slice(0,-O0.length)),x}else if(e==="av1"){if(!a){let w=n.width*n.height,A=st(Wl).level;for(let v of Wl)if(w<=v.maxPictureSize&&n.width<=v.maxHSize&&n.height<=v.maxVSize){A=v.level;break}return`av01.0.${A.toString().padStart(2,"0")}M.08`}let c=a.profile,u=a.level.toString().padStart(2,"0"),d=a.tier?"H":"M",h=a.bitDepth.toString().padStart(2,"0"),f=a.monochrome?"1":"0",p=100*a.chromaSubsamplingX+10*a.chromaSubsamplingY+1*(a.chromaSubsamplingX&&a.chromaSubsamplingY?a.chromaSamplePosition:0),m,g,y,S;x0(a)?(m=a.colourPrimaries,g=a.transferCharacteristics,y=a.matrixCoefficients,S=a.videoFullRangeFlag):(m=i?.primaries?vn[i.primaries]:1,g=i?.transfer?Sn[i.transfer]:1,y=i?.matrix?An[i.matrix]:1,S=i?.fullRange?1:0);let x=`av01.${c}.${u}${d}.${h}`;return x+=`.${f}.${p.toString().padStart(3,"0")}`,x+=`.${m.toString().padStart(2,"0")}`,x+=`.${g.toString().padStart(2,"0")}`,x+=`.${y.toString().padStart(2,"0")}`,x+=`.${S}`,x.endsWith(N0)&&(x=x.slice(0,-N0.length)),x}else{if(e==="prores")return l??"apch";e!==null&&ft(e)}}throw new TypeError(`Unhandled codec '${e}'.`)},Zm=n=>{if(n==="aac")return"mp4a.40.2";if(n==="mp3")return"mp3";if(n==="opus")return"opus";if(n==="vorbis")return"vorbis";if(n==="flac")return"flac";if(n==="ac3")return"ac-3";if(n==="eac3")return"ec-3";if(n==="dts")return"dtsc";if(n==="truehd")return"mlpa";if(pt.includes(n))return n;throw new TypeError(`Unhandled codec '${n}'.`)},k0=(n,e)=>{switch(n){case"aac":{if(!e.description)return 1024/e.sampleRate;let t=lr(ke(e.description));if(t.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return t.frameLength/t.coreSampleRate}case"opus":return Yh;case"mp3":{let{sampleRate:t,numberOfChannels:i}=e,r=t>=32e3,s=r?1152:576,o=r?32e3:8e3,a=r?511:255,l=r?i===1?17:32:i===1?9:17,u=Math.floor(s/8*o/t)-4-l;return(1+Math.ceil(a/u))*s/t}case"vorbis":{D(e.description);let t=ke(e.description),i=1,r=2;for(;r>0;)t[i++]<255&&r--;return(1<<(t[i+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:ft(n),D(!1)}},Co=48e3,Yh=.4,z0=/^pcm-([usf])(\d+)(be)?$/,Gt=n=>{if(D(pt.includes(n)),n==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(n==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=z0.exec(n);D(e);let t;e[1]==="u"?t="unsigned":e[1]==="s"?t="signed":t="float";let i=Number(e[2])/8,r=e[3]!=="be",s=n==="pcm-u8"?2**7:0;return{dataType:t,sampleSize:i,littleEndian:r,silentValue:s}},Mo=n=>n.startsWith("avc1")||n.startsWith("avc3")?"avc":n.startsWith("hev1")||n.startsWith("hvc1")?"hevc":n==="vp8"?"vp8":n.startsWith("vp09")?"vp9":n.startsWith("av01")?"av1":Fo.includes(n)?"prores":n==="mp3"||n==="mp4a.69"||n==="mp4a.6B"||n==="mp4a.6b"||n==="mp4a.40.34"?"mp3":n.startsWith("mp4a.40.")||n==="mp4a.67"?"aac":n==="opus"||n==="Opus"?"opus":n==="vorbis"?"vorbis":n==="flac"||n==="fLaC"?"flac":n==="ac-3"||n==="ac3"?"ac3":n==="ec-3"||n==="eac3"?"eac3":$h.includes(n)?"dts":n==="mlpa"?"truehd":n==="ulaw"?"ulaw":n==="alaw"?"alaw":z0.test(n)?n:n==="webvtt"?"webvtt":null,Km=n=>n==="avc"?{avc:{format:"avc"}}:n==="hevc"?{hevc:{format:"hevc"}}:{},Bl=n=>n==="aac"?{aac:{format:"aac"}}:n==="opus"?{opus:{format:"opus"}}:{},$_=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Fo],Y_=/^(avc1|avc3)\.[0-9a-fA-F]{6}$/,j_=/^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,Z_=/^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,K_=/^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,ms=(n,e)=>{if(!n)throw new TypeError("Video chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Video chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Video chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!$_.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.codedWidth)||n.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(n.decoderConfig.codedHeight)||n.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(n.decoderConfig.displayAspectWidth!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectWidth)||n.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectHeight!==void 0&&(!Number.isInteger(n.decoderConfig.displayAspectHeight)||n.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(n.decoderConfig.displayAspectWidth!==void 0!=(n.decoderConfig.displayAspectHeight!==void 0))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(n.decoderConfig.description!==void 0&&!Yr(n.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.colorSpace!==void 0){let{colorSpace:t}=n.decoderConfig;if(typeof t!="object")throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");let i=Object.keys(vn);if(t.primaries!=null&&!i.includes(t.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${i.join(", ")}.`);let r=Object.keys(Sn);if(t.transfer!=null&&!r.includes(t.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${r.join(", ")}.`);let s=Object.keys(An);if(t.matrix!=null&&!s.includes(t.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);if(t.fullRange!=null&&typeof t.fullRange!="boolean")throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(n.decoderConfig.codec.startsWith("avc1")||n.decoderConfig.codec.startsWith("avc3")){if(!Y_.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(n.decoderConfig.codec.startsWith("hev1")||n.decoderConfig.codec.startsWith("hvc1")){if(!j_.test(n.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(n.decoderConfig.codec.startsWith("vp8")){if(n.decoderConfig.codec!=="vp8")throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')}else if(n.decoderConfig.codec.startsWith("vp09")){if(!Z_.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')}else if(n.decoderConfig.codec.startsWith("av01")){if(!K_.test(n.decoderConfig.codec))throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')}else if(Fo.some(t=>n.decoderConfig.codec.startsWith(t))&&!Fo.some(t=>n.decoderConfig.codec===t))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Fo.join(", ")}.`);if(e!==null&&Mo(n.decoderConfig.codec)!==e)throw new TypeError(`Video chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},J_=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts","mlpa"],gs=(n,e)=>{if(!n)throw new TypeError("Audio chunk metadata must be provided.");if(typeof n!="object")throw new TypeError("Audio chunk metadata must be an object.");if(!n.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if(typeof n.decoderConfig!="object")throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if(typeof n.decoderConfig.codec!="string")throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!J_.some(t=>n.decoderConfig.codec.startsWith(t)))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(n.decoderConfig.sampleRate)||n.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(n.decoderConfig.numberOfChannels)||n.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(n.decoderConfig.description!==void 0&&!Yr(n.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(n.decoderConfig.codec.startsWith("mp4a")&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b"){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.40.42","mp4a.67"].includes(n.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("mp3")||n.decoderConfig.codec.startsWith("mp4a")){if(n.decoderConfig.codec!=="mp3"&&n.decoderConfig.codec!=="mp4a.69"&&n.decoderConfig.codec!=="mp4a.6B"&&n.decoderConfig.codec!=="mp4a.6b")throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')}else if(n.decoderConfig.codec.startsWith("opus")){if(n.decoderConfig.codec!=="opus")throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');if(n.decoderConfig.description&&n.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(n.decoderConfig.codec.startsWith("vorbis")){if(n.decoderConfig.codec!=="vorbis")throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');if(!n.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("flac")){if(n.decoderConfig.codec!=="flac")throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');if(!n.decoderConfig.description||n.decoderConfig.description.byteLength<42)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(n.decoderConfig.codec.startsWith("ac-3")||n.decoderConfig.codec.startsWith("ac3")){if(n.decoderConfig.codec!=="ac-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')}else if(n.decoderConfig.codec.startsWith("ec-3")||n.decoderConfig.codec.startsWith("eac3")){if(n.decoderConfig.codec!=="ec-3")throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')}else if(n.decoderConfig.codec.startsWith("dts")){if(!$h.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${$h.join(", ")}.`)}else if(n.decoderConfig.codec.startsWith("mlpa")){if(n.decoderConfig.codec!=="mlpa")throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".')}else if((n.decoderConfig.codec.startsWith("pcm")||n.decoderConfig.codec.startsWith("ulaw")||n.decoderConfig.codec.startsWith("alaw"))&&!pt.includes(n.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${pt.join(", ")}).`);if(e!==null&&Mo(n.decoderConfig.codec)!==e)throw new TypeError(`Audio chunk metadata decoder configuration codec string '${n.decoderConfig.codec}' does not fit to the track codec '${e}'.`)},ql=n=>{if(!n)throw new TypeError("Subtitle metadata must be provided.");if(typeof n!="object")throw new TypeError("Subtitle metadata must be an object.");if(!n.config)throw new TypeError("Subtitle metadata must include a config object.");if(typeof n.config!="object")throw new TypeError("Subtitle metadata config must be an object.");if(typeof n.config.description!="string")throw new TypeError("Subtitle metadata config description must be a string.")}});var ys,jh,Zh=xe(()=>{ct();ys=class{constructor(e){this.mutex=new hi,this.trackPacketOrderValidators=new WeakMap,this.output=e}async onTrackClose(e){}validateTimestamp(e,t,i){let r=this.trackPacketOrderValidators.get(e);r||(r=new jh,this.trackPacketOrderValidators.set(e,r));let s=i?"key":"delta";if(r.digest(t,s))return;if(r.maxTimestamp===null)throw new Error("First packet must be a key packet.");let o=s==="key"?r.maxTimestamp:r.maxTimestampBeforeLastKeyPacket;throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${o}s.`)}},jh=class{constructor(){this.maxTimestamp=null,this.maxTimestampBeforeLastKeyPacket=null}check(e,t){if(this.maxTimestamp===null)return t==="key";let i=t==="key"?this.maxTimestamp:this.maxTimestampBeforeLastKeyPacket;return i===null||e>=i}digest(e,t){return this.check(e,t)?(t==="key"&&(this.maxTimestampBeforeLastKeyPacket=this.maxTimestamp),this.maxTimestamp=Math.max(this.maxTimestamp??-1/0,e),!0):!1}}});var fr,Ae,nn,Ze,_e,Lo,G0,Y,Rn,Pn,V0,Q_,q0,cn,Kh,Jh,Oe,X0,we,Fe,$0,ed,td,Do,Y0,xs,ew,tw,nw,iw,rw,sw,ow,aw,nd,lw,cw,uw,hw,dw,fw,pw,mw,gw,yw,xw,id,bw,_w,ww,vw,H0,Sw,Aw,Mw,Qh,Qn,Tw,Ew,Cw,Rw,ei,j0,Z0,Pw,Iw,Fw,Bw,Lw,Dw,Ow,Nw,Uw,kw,zw,K0,Vw,Hw,rd,Ww,J0,Gw,qw,Xw,$w,Q0,Yw,jw,eg,tg,ng,Zw,Kw,ti,W0,Jw,ig,Qw,ev,Cn,tv,nv,rg,iv,rv,sv,sg,og=xe(()=>{ct();gi();Vl();sd();Eo();bl();mo();Sh();fr=class{constructor(e){this.writer=e,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(e){this.helperView.setUint32(0,e,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(e){this.helperView.setUint32(0,Math.floor(e/2**32),!1),this.helperView.setUint32(4,e,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)this.helperView.setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.writer.write(this.helper);e.length%8!==0&&this.writer.write(this.helper.subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.writer.getPos()),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.writer.write(e.contents);else{let t=this.writer.getPos();if(this.writeBoxHeader(e,0),e.contents&&this.writer.write(e.contents),e.children)for(let s of e.children)s&&this.writeBox(s);let i=this.writer.getPos(),r=e.size??i-t;this.writer.seek(t),this.writeBoxHeader(e,r),this.writer.seek(i)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.offsets.get(e);D(t!==void 0);let i=this.writer.getPos();this.writer.seek(t),this.writeBox(e),this.writer.seek(i)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let i of e.children)i&&(t+=this.measureBox(i));return t}}},Ae=new Uint8Array(8),nn=new DataView(Ae.buffer),Ze=n=>[(n%256+256)%256],_e=n=>(nn.setUint16(0,n,!1),[Ae[0],Ae[1]]),Lo=n=>(nn.setInt16(0,n,!1),[Ae[0],Ae[1]]),G0=n=>(nn.setUint32(0,n,!1),[Ae[1],Ae[2],Ae[3]]),Y=n=>(nn.setUint32(0,n,!1),[Ae[0],Ae[1],Ae[2],Ae[3]]),Rn=n=>(nn.setInt32(0,n,!1),[Ae[0],Ae[1],Ae[2],Ae[3]]),Pn=n=>(nn.setUint32(0,Math.floor(n/2**32),!1),nn.setUint32(4,n,!1),[Ae[0],Ae[1],Ae[2],Ae[3],Ae[4],Ae[5],Ae[6],Ae[7]]),V0=n=>(nn.setInt32(0,Math.floor(n/2**32),!1),nn.setUint32(4,n,!1),[Ae[0],Ae[1],Ae[2],Ae[3],Ae[4],Ae[5],Ae[6],Ae[7]]),Q_=n=>(nn.setFloat64(0,n,!1),[Ae[0],Ae[1],Ae[2],Ae[3],Ae[4],Ae[5],Ae[6],Ae[7]]),q0=n=>(nn.setInt16(0,2**8*n,!1),[Ae[0],Ae[1]]),cn=n=>(nn.setInt32(0,2**16*n,!1),[Ae[0],Ae[1],Ae[2],Ae[3]]),Kh=n=>(nn.setInt32(0,2**30*n,!1),[Ae[0],Ae[1],Ae[2],Ae[3]]),Jh=(n,e)=>{let t=[],i=n;do{let r=i&127;i>>=7,t.length>0&&(r|=128),t.push(r),e!==void 0&&e--}while(i>0||e);return t.reverse()},Oe=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},X0=n=>[cn(n[0]),cn(n[1]),Kh(n[2]),cn(n[3]),cn(n[4]),Kh(n[5]),cn(n[6]),cn(n[7]),Kh(n[8])],we=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Fe=(n,e,t,i,r)=>we(n,[Ze(e),G0(t),i??[]],r),$0=n=>n.isQuickTime?we("ftyp",[Oe("qt  "),Y(512),Oe("qt  ")]):n.fragmented?n.cmaf?we("ftyp",[Oe("iso5"),Y(512),Oe("iso5"),Oe("iso6"),Oe("mp41"),Oe("cmfc"),Oe("dash")]):we("ftyp",[Oe("iso5"),Y(512),Oe("iso5"),Oe("iso6"),Oe("mp41")]):we("ftyp",[Oe("isom"),Y(512),Oe("isom"),n.holdsAvc?Oe("avc1"):[],Oe("mp41")]),ed=()=>we("styp",[Oe("iso5"),Y(0),Oe("iso5"),Oe("iso6"),Oe("mp41"),Oe("cmfc"),Oe("dash")]),td=(n,e)=>{D(e<2**31);let t=Math.max(0,n.minWrittenTimestamp),i=Math.max(0,n.maxWrittenEndTimestamp-t);Number.isFinite(i)||(i=0);let r=Ne(i,qt);if(r>=2**32)throw new Error("CMAF segments must be shorter than 20.712612 hours.");return Fe("sidx",1,0,[Y(1),Y(qt),Pn(Ne(t,qt)),Pn(0),_e(0),_e(1),Y(e),Y(r),Y(0)])},Do=n=>({type:"mdat",largeSize:n}),Y0=n=>({type:"free",size:n}),xs=n=>we("moov",void 0,[ew(n.creationTime,n.trackDatas),...n.trackDatas.map(e=>tw(e,n.creationTime)),n.isFragmented?Vw(n.trackDatas):null,Zw(n)]),ew=(n,e)=>{let t=Math.max(0,...e.map(o=>Math.max(0,Ne(pr(o),qt)+Ne(o.startTimestampOffset??0,qt)))),i=Math.max(0,...e.map(o=>o.track.id))+1,r=!qn(n)||!qn(t),s=r?Pn:Y;return Fe("mvhd",+r,0,[s(n),s(n),Y(qt),s(t),cn(1),q0(1),Array(10).fill(0),X0(dh),Array(24).fill(0),Y(i)])},tw=(n,e)=>{let t=ag(n),i=n.startTimestampOffset!==null&&n.startTimestampOffset!==0;return we("trak",void 0,[nw(n,e),i?iw(n):null,rw(n,e),t.name!==void 0?we("udta",void 0,[we("name",[...ot.encode(t.name)])]):null])},nw=(n,e)=>{let t=Math.max(0,Ne(pr(n),qt)+Ne(n.startTimestampOffset??0,qt)),i=!qn(e)||!qn(t),r=i?Pn:Y,s;if(n.type==="video"&&n.track.metadata.transformationMatrix)s=n.track.metadata.transformationMatrix;else if(n.type==="video"){let{rotation:l,flip:c}=n.track.metadata,u=$r(fl(l??0),qp(c?-1:1,1));s=Wp(u,n.info.width,n.info.height)}else s=dh;let o=2;n.track.metadata.disposition?.default!==!1&&(o|=1);let a=n.type==="video"?0:n.type==="audio"?1:n.type==="subtitle"?2:ft(n);return Fe("tkhd",+i,o,[r(e),r(e),Y(n.track.id),Y(0),r(t),Array(8).fill(0),_e(0),_e(a),q0(n.type==="audio"?1:0),_e(0),X0(s),cn(n.type==="video"?n.info.width:0),cn(n.type==="video"?n.info.height:0)])},iw=n=>{let e=n.startTimestampOffset;if(D(e!==null),e>0){let t=Ne(e,qt),i=Ne(pr(n),qt),r=!qn(t)||!qn(i),s=r?Pn:Y,o=r?V0:Rn;return we("edts",void 0,[Fe("elst",r?1:0,0,[Y(2),s(t),o(-1),cn(1),s(i),o(0),cn(1)])])}else{let t=Ne(-e,n.timescale),i=Math.max(0,Ne(pr(n),qt)+Ne(e,qt)),r=!fh(t)||!qn(i),s=r?Pn:Y,o=r?V0:Rn;return we("edts",void 0,[Fe("elst",r?1:0,0,[Y(1),s(i),o(t),cn(1)])])}},rw=(n,e)=>we("mdia",void 0,[sw(n,e),nd(!0,ow[n.type],aw[n.type],void 0,n.muxer.isQuickTime),lw(n)]),sw=(n,e)=>{let t=Ne(pr(n),n.timescale),i=!qn(e)||!qn(t),r=i?Pn:Y;return Fe("mdhd",+i,0,[r(e),r(e),Y(n.timescale),r(t),_e(sg(n.track.metadata.languageCode??ml)),_e(0)])},ow={video:"vide",audio:"soun",subtitle:"text"},aw={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},nd=(n,e,t,i="\0\0\0\0",r=!1)=>Fe("hdlr",0,0,[n?Oe("mhlr"):Y(0),Oe(e),Oe(i),Y(0),Y(0),r?[Ze(t.length),Oe(t)]:Oe(t,!0)]),lw=n=>we("minf",void 0,[dw[n.type](),fw(),gw(n)]),cw=()=>Fe("vmhd",0,1,[_e(0),_e(0),_e(0),_e(0)]),uw=()=>Fe("smhd",0,0,[_e(0),_e(0)]),hw=()=>Fe("nmhd",0,0),dw={video:cw,audio:uw,subtitle:hw},fw=()=>we("dinf",void 0,[pw()]),pw=()=>Fe("dref",0,0,[Y(1)],[mw()]),mw=()=>Fe("url ",0,1),gw=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return we("stbl",void 0,[yw(n),Lw(n),e?kw(n):null,e?zw(n):null,Ow(n),Nw(n),Uw(n),Dw(n),...K0(n.samples,!1)])},yw=n=>{let e;if(n.type==="video")e=xw(tv(n.track.source._codec,n.info.decoderConfig.codec),n);else if(n.type==="audio"){let t=rg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime);D(t),e=Aw(t,n)}else n.type==="subtitle"&&(e=Fw(rv[n.track.source._codec],n));return D(e),Fe("stsd",0,0,[Y(1)],[e])},xw=(n,e)=>we(n,[Array(6).fill(0),_e(1),_e(0),_e(0),Array(12).fill(0),_e(e.info.width),_e(e.info.height),Y(4718592),Y(4718592),Y(0),_e(1),Ze(cr.length),Oe(cr),Array(31-cr.length).fill(0),_e(e.info.hasAlphaChannel?32:24),Lo(65535)],[nv[e.track.source._codec]?.(e)??null,bw(e),pl(e.info.decoderConfig.colorSpace)?null:_w(e),id(e)]),id=n=>n.avgBitrate===0&&n.maxBitrate===0?null:we("btrt",[Y(0),Y(n.maxBitrate),Y(n.avgBitrate)]),bw=n=>n.info.pixelAspectRatio.num===n.info.pixelAspectRatio.den?null:we("pasp",[Y(n.info.pixelAspectRatio.num),Y(n.info.pixelAspectRatio.den)]),_w=n=>{let e=n.info.decoderConfig.colorSpace;return we("colr",[Oe(n.muxer.isQuickTime?"nclc":"nclx"),_e(e?.primaries!=null?vn[e.primaries]:2),_e(e?.transfer!=null?Sn[e.transfer]:2),_e(e?.matrix!=null?An[e.matrix]:2),n.muxer.isQuickTime?[]:Ze((e?.fullRange?1:0)<<7)])},ww=n=>n.info.decoderConfig&&we("avcC",[...ke(n.info.decoderConfig.description)]),vw=n=>n.info.decoderConfig&&we("hvcC",[...ke(n.info.decoderConfig.description)]),H0=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig,t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),s=t[3]?Number(t[3]):8,o=t[4]?Number(t[4]):1,a=t[8]?Number(t[8]):Number(e.colorSpace?.fullRange??0),l=(s<<4)+(o<<1)+a,c=t[5]?Number(t[5]):e.colorSpace?.primaries?vn[e.colorSpace.primaries]:1,u=t[6]?Number(t[6]):e.colorSpace?.transfer?Sn[e.colorSpace.transfer]:1,d=t[7]?Number(t[7]):e.colorSpace?.matrix?An[e.colorSpace.matrix]:1;return Fe("vpcC",1,0,[Ze(i),Ze(r),Ze(l),Ze(c),Ze(u),Ze(d),_e(0)])},Sw=n=>we("av1C",Gl(n.info.decoderConfig.codec)),Aw=(n,e)=>{let t=0,i,r=16,s=e.info.sampleRate,o=iv(e.track.source._codec,e.muxer.isQuickTime)?.(e)??null,a=pt.includes(e.track.source._codec);if(a){let l=e.track.source._codec,{sampleSize:c}=Gt(l);r=8*c}else if(e.track.source._codec==="flac"){let l=e.info.decoderConfig?.description;D(l);let c=new Ve(ke(l));for(c.skipBits(167),r=c.readBits(5)+1;s>=2**16;)s=Math.floor(s/2)}if(e.muxer.isQuickTime&&e.track.source._codec!=="truehd"&&(t=e.info.sampleRate<2**16&&e.info.numberOfChannels<=2?1:2),t===0)i=[Array(6).fill(0),_e(1),_e(t),_e(0),Y(0),_e(e.info.numberOfChannels),_e(r),_e(0),_e(0),e.track.source._codec==="truehd"?Y(e.info.sampleRate):[_e(s<2**16?s:0),_e(0)]];else if(t===1){let l=a?0:-2;i=[Array(6).fill(0),_e(1),_e(t),_e(0),Y(0),_e(e.info.numberOfChannels),_e(Math.min(r,16)),Lo(l),_e(0),_e(e.info.sampleRate<2**16?e.info.sampleRate:0),_e(0),a?[Y(1),Y(r/8),Y(e.info.numberOfChannels*r/8)]:[Y(0),Y(0),Y(0)],Y(2)]}else if(t===2){let l=0;if(a){let{dataType:c,littleEndian:u}=Gt(e.track.source._codec);c!=="ulaw"&&c!=="alaw"&&(n="lpcm",o=null,l=(c==="float"?1:0)|(u?0:2)|(c==="signed"?4:0)|8)}i=[Array(6).fill(0),_e(1),_e(t),_e(0),Y(0),_e(3),_e(16),Lo(-2),_e(0),Y(65536),Y(72),Q_(e.info.sampleRate),Y(e.info.numberOfChannels),Y(2130706432),a?[Y(r),Y(l),Y(e.info.numberOfChannels*r/8),Y(1)]:[Y(0),Y(0),Y(0),Y(0)]]}else ft(t),D(!1);return we(n,i,[(n==="ipcm"||n==="fpcm")&&e.info.sampleRate>=2**16?Mw(e):null,o,id(e)])},Mw=n=>Fe("srat",0,0,[Y(n.info.sampleRate)]),Qh=n=>{let e;switch(n.track.source._codec){case"aac":e=64;break;case"mp3":e=107;break;case"vorbis":e=221;break;default:throw new Error(`Unhandled audio codec: ${n.track.source._codec}`)}let t=[...Ze(e),...Ze(21),...G0(0),...Y(n.maxBitrate),...Y(n.avgBitrate)];if(n.info.decoderConfig.description){let i=ke(n.info.decoderConfig.description);t=[...t,...Ze(5),...Jh(i.byteLength),...i]}return t=[..._e(1),...Ze(0),...Ze(4),...Jh(t.length),...t,...Ze(6),...Ze(1),...Ze(2)],t=[...Ze(3),...Jh(t.length),...t],Fe("esds",0,0,t)},Qn=n=>we("wave",void 0,[Tw(n),n.track.source._codec==="ac3"?j0(n):n.track.source._codec==="eac3"?Z0(n):Ew(n),we("\0\0\0\0")]),Tw=n=>we("frma",[Oe(rg(n.track.source._codec,n.info.decoderConfig.codec,n.muxer.isQuickTime))]),Ew=n=>{let{littleEndian:e}=Gt(n.track.source._codec);return we("enda",[_e(+e)])},Cw=n=>{let e=n.info.numberOfChannels,t=312,i=n.info.sampleRate,r=0,s=0,o=new Uint8Array(0),a=n.info.decoderConfig?.description;if(a){D(a.byteLength>=18);let l=ke(a),c=kl(l);e=c.outputChannelCount,t=c.preSkip,i=c.inputSampleRate,r=c.outputGain,s=c.channelMappingFamily,c.channelMappingTable&&(o=c.channelMappingTable)}return we("dOps",[Ze(0),Ze(e),_e(t),Y(i),Lo(r),Ze(s),...o])},Rw=n=>{let e=n.info.decoderConfig?.description;D(e);let t=ke(e);return Fe("dfLa",0,0,[...t.subarray(4)])},ei=n=>{let{littleEndian:e,sampleSize:t}=Gt(n.track.source._codec),i=+e;return Fe("pcmC",0,0,[Ze(i),Ze(8*t)])},j0=n=>{D(n.info.primingPacket);let e=v0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");let t=new Uint8Array(3),i=new Ve(t);return i.writeBits(2,e.fscod),i.writeBits(5,e.bsid),i.writeBits(3,e.bsmod),i.writeBits(3,e.acmod),i.writeBits(1,e.lfeon),i.writeBits(5,e.bitRateCode),i.writeBits(5,0),we("dac3",[...t])},Z0=n=>{D(n.info.primingPacket);let e=A0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let t=16;for(let o of e.substreams)t+=23,o.numDepSub>0?t+=9:t+=1;let i=Math.ceil(t/8),r=new Uint8Array(i),s=new Ve(r);s.writeBits(13,e.dataRate),s.writeBits(3,e.substreams.length-1);for(let o of e.substreams)s.writeBits(2,o.fscod),s.writeBits(5,o.bsid),s.writeBits(1,0),s.writeBits(1,0),s.writeBits(3,o.bsmod),s.writeBits(3,o.acmod),s.writeBits(1,o.lfeon),s.writeBits(3,0),s.writeBits(4,o.numDepSub),o.numDepSub>0?s.writeBits(9,o.chanLoc):s.writeBits(1,0);return we("dec3",[...r])},Pw=n=>{D(n.info.primingPacket);let e=T0(n.info.primingPacket.data);if(!e)throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return we("ddts",[...E0(e)])},Iw=n=>{D(n.info.primingPacket);let e=n.info.primingPacket.data;if(w0("truehd",e)!=="key")throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");let t=dt(e),i=t.getUint32(8),r=t.getUint16(18)&32767;return we("dmlp",[Y(i),_e(r<<1),Y(0)])},Fw=(n,e)=>we(n,[Array(6).fill(0),_e(1)],[sv[e.track.source._codec](e),id(e)]),Bw=n=>we("vttC",[...ot.encode(n.info.config.description)]),Lw=n=>Fe("stts",0,0,[Y(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[Y(e.sampleCount),Y(e.sampleDelta)])]),Dw=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Fe("stss",0,0,[Y(e.length),e.map(([t])=>Y(t+1))])},Ow=n=>Fe("stsc",0,0,[Y(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[Y(e.firstChunk),Y(e.samplesPerChunk),Y(1)])]),Nw=n=>{if(n.type==="audio"&&n.info.requiresPcmTransformation){let{sampleSize:e}=Gt(n.track.source._codec);return Fe("stsz",0,0,[Y(e*n.info.numberOfChannels),Y(n.samples.reduce((t,i)=>t+Ne(i.duration,n.timescale),0))])}return Fe("stsz",0,0,[Y(0),Y(n.samples.length),n.samples.map(e=>Y(e.size))])},Uw=n=>n.finalizedChunks.length>0&&st(n.finalizedChunks).offset>=2**32?Fe("co64",0,0,[Y(n.finalizedChunks.length),n.finalizedChunks.map(e=>Pn(e.offset))]):Fe("stco",0,0,[Y(n.finalizedChunks.length),n.finalizedChunks.map(e=>Y(e.offset))]),kw=n=>Fe("ctts",1,0,[Y(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[Y(e.sampleCount),Rn(e.sampleCompositionTimeOffset)])]),zw=n=>{if(D(n.compositionTimeOffsetTable.length>0),n.samples.length===0)return null;let e=1/0,t=-1/0,i=1/0,r=-1/0;for(let o=0;o<n.compositionTimeOffsetTable.length;o++){let a=n.compositionTimeOffsetTable[o];e=Math.min(e,a.sampleCompositionTimeOffset),t=Math.max(t,a.sampleCompositionTimeOffset)}for(let o=0;o<n.samples.length;o++){let a=n.samples[o];i=Math.min(i,Ne(a.timestamp,n.timescale)),r=Math.max(r,Ne(a.timestamp+a.duration,n.timescale))}let s=Math.max(-e,0);return r>=2**31?null:Fe("cslg",0,0,[Rn(s),Rn(e),Rn(t),Rn(i),Rn(r)])},K0=(n,e)=>{let t=[];for(let s of n)if(t.length===0)t.push({sampleCount:1,prerollSamples:s.prerollSamples});else{let o=t[t.length-1];o.prerollSamples===s.prerollSamples?o.sampleCount++:t.push({sampleCount:1,prerollSamples:s.prerollSamples})}let i=t.filter(s=>s.prerollSamples!==0);if(i.length===0)return[];let r=e?65537:1;return[Fe("sgpd",1,0,[Oe("roll"),Y(2),Y(i.length),...i.map(s=>Lo(s.prerollSamples))]),Fe("sbgp",0,0,[Oe("roll"),Y(t.length),...t.map(s=>[Y(s.sampleCount),Y(s.prerollSamples!==0?r++:0)])])]},Vw=n=>we("mvex",void 0,n.map(Hw)),Hw=n=>Fe("trex",0,0,[Y(n.track.id),Y(1),Y(0),Y(0),Y(0)]),rd=(n,e)=>we("moof",void 0,[Ww(n),...e.map(Gw)]),Ww=n=>Fe("mfhd",0,0,[Y(n)]),J0=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},Gw=n=>we("traf",void 0,[qw(n),Xw(n),$w(n),...K0(n.currentChunk.samples,!0)]),qw=n=>{D(n.currentChunk);let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:J0(t)};return Fe("tfhd",0,e,[Y(n.track.id),Y(i.duration),Y(i.size),Y(i.flags)])},Xw=n=>(D(n.currentChunk),Fe("tfdt",1,0,[Pn(Ne(n.currentChunk.samples[0].decodeTimestamp,n.timescale))])),$w=n=>{D(n.currentChunk);let e=n.currentChunk.offset-n.currentChunk.moofOffset||0;D(fh(e));let t=n.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),i=n.currentChunk.samples.map(g=>g.size),r=n.currentChunk.samples.map(J0),s=n.currentChunk.samples.map(g=>Ne(g.timestamp-g.decodeTimestamp,n.timescale)),o=new Set(t),a=new Set(i),l=new Set(r),c=new Set(s),u=l.size===2&&r.lastIndexOf(r[0])===0,d=o.size>1,h=a.size>1,f=!u&&l.size>1,p=c.size>1||[...c].some(g=>g!==0),m=0;return m|=1,m|=4*+u,m|=256*+d,m|=512*+h,m|=1024*+f,m|=2048*+p,Fe("trun",1,m,[Y(n.currentChunk.samples.length),Rn(e),u?Y(r[0]):[],n.currentChunk.samples.map((g,y)=>[d?Y(t[y]):[],h?Y(i[y]):[],f?Y(r[y]):[],p?Rn(s[y]):[]])])},Q0=n=>we("mfra",void 0,[...n.map(Yw),jw()]),Yw=n=>Fe("tfra",1,0,[Y(n.track.id),Y(63),Y(n.tfraEntries.length),n.tfraEntries.map(t=>[Pn(Ne(t.timestamp,n.timescale)),Pn(t.moofOffset),Y(t.trafIndex+1),Y(1),Y(t.sampleIndex+1)])]),jw=()=>Fe("mfro",0,0,[Y(0)]),eg=()=>we("vtte"),tg=(n,e,t,i,r)=>we("vttc",void 0,[r!==null?we("vsid",[Rn(r)]):null,t!==null?we("iden",[...ot.encode(t)]):null,e!==null?we("ctim",[...ot.encode(zl(e))]):null,i!==null?we("sttg",[...ot.encode(i)]):null,we("payl",[...ot.encode(n)])]),ng=n=>we("vtta",[...ot.encode(n)]),Zw=n=>{let e=[],t=n.format._options.metadataFormat??"auto",i=n.output._metadataTags;if(t==="mdir"||t==="auto"&&!n.isQuickTime){let r=Qw(i);r&&e.push(r)}else if(t==="mdta"){let r=ev(i);r&&e.push(r)}else(t==="udta"||t==="auto"&&n.isQuickTime)&&Kw(e,n.output._metadataTags);return e.length===0?null:we("udta",void 0,e)},Kw=(n,e)=>{for(let{key:t,value:i}of Zr(e))switch(t){case"title":n.push(ti("\xA9nam",i));break;case"description":n.push(ti("\xA9des",i));break;case"artist":n.push(ti("\xA9ART",i));break;case"album":n.push(ti("\xA9alb",i));break;case"albumArtist":n.push(ti("albr",i));break;case"genre":n.push(ti("\xA9gen",i));break;case"date":n.push(ti("\xA9day",i.toISOString().slice(0,10)));break;case"comment":n.push(ti("\xA9cmt",i));break;case"lyrics":n.push(ti("\xA9lyr",i));break;case"raw":break;case"creationTime":break;case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:ft(t)}if(e.raw)for(let t in e.raw){let i=e.raw[t];i==null||t.length!==4||n.some(r=>r.type===t)||(typeof i=="string"?n.push(ti(t,i)):i instanceof Uint8Array&&n.push(we(t,Array.from(i))))}},ti=(n,e)=>{let t=ot.encode(e);return we(n,[_e(t.length),_e(sg("und")),Array.from(t)])},W0={"image/jpeg":13,"image/png":14,"image/bmp":27},Jw=new Set(["HMMT","loci","chpl"]),ig=(n,e)=>{let t=[];for(let{key:i,value:r}of Zr(n))switch(i){case"title":t.push({key:e?"title":"\xA9nam",value:Cn(r)});break;case"description":t.push({key:e?"description":"\xA9des",value:Cn(r)});break;case"artist":t.push({key:e?"artist":"\xA9ART",value:Cn(r)});break;case"album":t.push({key:e?"album":"\xA9alb",value:Cn(r)});break;case"albumArtist":t.push({key:e?"album_artist":"aART",value:Cn(r)});break;case"comment":t.push({key:e?"comment":"\xA9cmt",value:Cn(r)});break;case"genre":t.push({key:e?"genre":"\xA9gen",value:Cn(r)});break;case"beatsPerMinute":e||t.push({key:"tmpo",value:we("data",[Y(21),Y(0),_e(r)])});break;case"lyrics":t.push({key:e?"lyrics":"\xA9lyr",value:Cn(r)});break;case"date":t.push({key:e?"date":"\xA9day",value:Cn(r.toISOString().slice(0,10))});break;case"images":for(let s of r)s.kind==="coverFront"&&t.push({key:"covr",value:we("data",[Y(W0[s.mimeType]??0),Y(0),Array.from(s.data)])});break;case"trackNumber":if(e){let s=n.tracksTotal!==void 0?`${r}/${n.tracksTotal}`:r.toString();t.push({key:"track",value:Cn(s)})}else t.push({key:"trkn",value:we("data",[Y(0),Y(0),_e(0),_e(r),_e(n.tracksTotal??0),_e(0)])});break;case"discNumber":e||t.push({key:"disk",value:we("data",[Y(0),Y(0),_e(0),_e(r),_e(n.discsTotal??0),_e(0)])});break;case"tracksTotal":case"discsTotal":break;case"raw":break;case"creationTime":break;default:ft(i)}if(n.raw)for(let i in n.raw){let r=n.raw[i];r==null||!e&&(i.length!==4||Jw.has(i))||t.some(s=>s.key===i)||(typeof r=="string"?t.push({key:i,value:Cn(r)}):r instanceof Uint8Array?t.push({key:i,value:we("data",[Y(0),Y(0),Array.from(r)])}):r instanceof fo&&t.push({key:i,value:we("data",[Y(W0[r.mimeType]??0),Y(0),Array.from(r.data)])}))}return t},Qw=n=>{let e=ig(n,!1);return e.length===0?null:Fe("meta",0,0,void 0,[nd(!1,"mdir","","appl"),we("ilst",void 0,e.map(t=>we(t.key,void 0,[t.value])))])},ev=n=>{let e=ig(n,!0);return e.length===0?null:we("meta",void 0,[nd(!1,"mdta",""),Fe("keys",0,0,[Y(e.length)],e.map(t=>we("mdta",[...ot.encode(t.key)]))),we("ilst",void 0,e.map((t,i)=>{let r=String.fromCharCode(...Y(i+1));return we(r,void 0,[t.value])}))])},Cn=n=>we("data",[Y(1),Y(0),...ot.encode(n)]),tv=(n,e)=>{switch(n){case"avc":return e.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return e}},nv={avc:ww,hevc:vw,vp8:H0,vp9:H0,av1:Sw,prores:null},rg=(n,e,t)=>{switch(n){case"aac":return"mp4a";case"mp3":return t?".mp3":"mp4a";case"opus":return"Opus";case"vorbis":return"mp4a";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return e;case"truehd":return"mlpa"}if(t)switch(n){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":return"in24";case"pcm-s24be":return"in24";case"pcm-s32":return"in32";case"pcm-s32be":return"in32";case"pcm-f32":return"fl32";case"pcm-f32be":return"fl32";case"pcm-f64":return"fl64";case"pcm-f64be":return"fl64"}else switch(n){case"pcm-s16":return"ipcm";case"pcm-s16be":return"ipcm";case"pcm-s24":return"ipcm";case"pcm-s24be":return"ipcm";case"pcm-s32":return"ipcm";case"pcm-s32be":return"ipcm";case"pcm-f32":return"fpcm";case"pcm-f32be":return"fpcm";case"pcm-f64":return"fpcm";case"pcm-f64be":return"fpcm"}},iv=(n,e)=>{switch(n){case"aac":return Qh;case"mp3":return e?null:Qh;case"opus":return Cw;case"vorbis":return Qh;case"flac":return Rw;case"ac3":return e?Qn:j0;case"eac3":return e?Qn:Z0;case"dts":return Pw;case"truehd":return Iw}if(e)switch(n){case"pcm-s24":return Qn;case"pcm-s24be":return Qn;case"pcm-s32":return Qn;case"pcm-s32be":return Qn;case"pcm-f32":return Qn;case"pcm-f32be":return Qn;case"pcm-f64":return Qn;case"pcm-f64be":return Qn}else switch(n){case"pcm-s16":return ei;case"pcm-s16be":return ei;case"pcm-s24":return ei;case"pcm-s24be":return ei;case"pcm-s32":return ei;case"pcm-s32be":return ei;case"pcm-f32":return ei;case"pcm-f32be":return ei;case"pcm-f64":return ei;case"pcm-f64be":return ei}return null},rv={webvtt:"wvtt"},sv={webvtt:Bw},sg=n=>{D(n.length===3);let e=0;for(let t=0;t<3;t++)e<<=5,e+=n.charCodeAt(t)-96;return e}});var mr,od=xe(()=>{ct();mr=class{constructor(e,t){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,e._writerAcquired)throw new Error("Can't have multiple Writers for the same Target.");if(e._closed)throw new Error("Can't create a Writer for a Target that has already been closed.");this.target=e,e._setMonotonicity(t),e._writerAcquired=!0}start(){D(!this.started),this.target._start(),this.started=!0}write(e){D(this.started&&!this.finalized),this.maybeTrackWrites(e),this.target._write(e,this.pos),this.pos+=e.byteLength}seek(e){this.pos=e}getPos(){return this.pos}async flush(){return D(this.started&&!this.finalized),this.target._flush()}async finalize(){D(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(e){if(!this.trackedWrites)return;let t=this.getPos();if(t<this.trackedStart){if(t+e.byteLength<=this.trackedStart)return;e=e.subarray(this.trackedStart-t),t=this.trackedStart}let i=t+e.byteLength-this.trackedStart,r=this.trackedWrites.byteLength;for(;r<i;)r*=2;if(r!==this.trackedWrites.byteLength){let s=new Uint8Array(r);s.set(this.trackedWrites,0),this.trackedWrites=s}this.trackedWrites.set(e,t-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,t+e.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(2**10),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");let t={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,t}}});var Ut,ad,ld,gr,ov,av,Oo,Xl,yr,$l=xe(()=>{ct();Ut=class extends Ni{constructor(){super(...arguments),this._writerAcquired=!1,this._closed=!1,this._monotonicity=null,this.onwrite=null}_close(){return this._closed=!0,this._release()}_setMonotonicity(e){this._monotonicity!==!1&&(this._monotonicity=e)}_dispatchWrite(e,t){this.onwrite?.(e,t),this._emit("write",{start:e,end:t})}slice(e){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");return new Xl(this,e)}},ad=2**16,ld=2**32,gr=class extends Ut{constructor(e={}){if(super(),this.buffer=null,this._maxPos=0,!e||typeof e!="object")throw new TypeError("BufferTarget options, when provided, must be an object.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=e,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(ad,{maxByteLength:ld})}catch{this._buffer=new ArrayBuffer(ad),this._supportsResize=!1}else this._buffer=new ArrayBuffer(ad);this._bytes=new Uint8Array(this._buffer)}_ensureSize(e){D(this._buffer),D(this._bytes);let t=this._buffer.byteLength;for(;t<e;)t*=2;if(t!==this._buffer.byteLength){if(t>ld)throw new Error(`ArrayBuffer exceeded maximum size of ${ld} bytes. Please consider using another target.`);if(this._supportsResize)this._buffer.resize(t);else{let i=new ArrayBuffer(t),r=new Uint8Array(i);r.set(this._bytes,0),this._buffer=i,this._bytes=r}}}_start(){}_write(e,t){D(this._bytes),this._ensureSize(t+e.byteLength),this._bytes.set(e,t),this._maxPos=Math.max(this._maxPos,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){}async _finalize(){D(this._buffer),"transferToFixedLength"in this._buffer?this.buffer=this._buffer.transferToFixedLength(this._maxPos):this.buffer=this._buffer.slice(0,this._maxPos),this._buffer=null,this._bytes=null,this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _release(){}_getSlice(e,t){return D(this._bytes),this._bytes.slice(e,t)}},ov=2**24,av=2,Oo=class extends Ut{constructor(e,t={}){if(super(),this._sections=[],this._lastWriteEnd=0,this._lastFlushEnd=0,this._streamWriter=null,this._writeError=null,this._chunks=[],!(e instanceof WritableStream))throw new TypeError("StreamTarget requires a WritableStream instance.");if(t!=null&&typeof t!="object")throw new TypeError("StreamTarget options, when provided, must be an object.");if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");this._writable=e,this._options=t,this._chunked=t.chunked??!1,this._chunkSize=t.chunkSize??ov}_start(){this._streamWriter=this._writable.getWriter()}_write(e,t){if(t>this._lastWriteEnd){let i=t-this._lastWriteEnd;this._write(new Uint8Array(i),this._lastWriteEnd)}this._sections.push({data:e.slice(),start:t}),this._lastWriteEnd=Math.max(this._lastWriteEnd,t+e.byteLength),this._dispatchWrite(t,t+e.byteLength)}async _flush(){if(this._writeError!==null)throw this._writeError;if(D(this._streamWriter),this._sections.length===0)return;let e=[],t=[...this._sections].sort((i,r)=>i.start-r.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let i=1;i<t.length;i++){let r=e[e.length-1],s=t[i];s.start<=r.start+r.size?r.size=Math.max(r.size,s.start+s.data.byteLength-r.start):e.push({start:s.start,size:s.data.byteLength})}for(let i of e){i.data=new Uint8Array(i.size);for(let r of this._sections)i.start<=r.start&&r.start<i.start+i.size&&i.data.set(r.data,r.start-i.start);if(this._streamWriter.desiredSize!==null&&this._streamWriter.desiredSize<=0&&await this._streamWriter.ready,this._chunked)this._writeDataIntoChunks(i.data,i.start),this._tryToFlushChunks();else{if(this._monotonicity===!0&&i.start!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");this._streamWriter.write({type:"write",data:i.data,position:i.start}).catch(r=>{this._writeError??=r}),this._lastFlushEnd=i.start+i.data.byteLength}}this._sections.length=0}_writeDataIntoChunks(e,t){for(;;){let i=this._chunks.findIndex(l=>l.start<=t&&t<l.start+this._chunkSize);i===-1&&(i=this._createChunk(t));let r=this._chunks[i],s=t-r.start,o=e.subarray(0,Math.min(this._chunkSize-s,e.byteLength));r.data.set(o,s);let a={start:s,end:s+o.byteLength};if(this._insertSectionIntoChunk(r,a),r.written[0].start===0&&r.written[0].end===this._chunkSize&&(r.shouldFlush=!0),this._chunks.length>av){for(let l=0;l<this._chunks.length-1;l++)this._chunks[l].shouldFlush=!0;this._tryToFlushChunks()}if(o.byteLength===e.byteLength)break;e=e.subarray(o.byteLength),t+=o.byteLength}}_insertSectionIntoChunk(e,t){let i=0,r=e.written.length-1,s=-1;for(;i<=r;){let o=Math.floor(i+(r-i+1)/2);e.written[o].start<=t.start?(i=o+1,s=o):r=o-1}for(e.written.splice(s+1,0,t),(s===-1||e.written[s].end<t.start)&&s++;s<e.written.length-1&&e.written[s].end>=e.written[s+1].start;)e.written[s].end=Math.max(e.written[s].end,e.written[s+1].end),e.written.splice(s+1,1)}_createChunk(e){let i={start:Math.floor(e/this._chunkSize)*this._chunkSize,data:new Uint8Array(this._chunkSize),written:[],shouldFlush:!1};return this._chunks.push(i),this._chunks.sort((r,s)=>r.start-s.start),this._chunks.indexOf(i)}_tryToFlushChunks(e=!1){D(this._streamWriter);for(let t=0;t<this._chunks.length;t++){let i=this._chunks[t];if(!(!i.shouldFlush&&!e)){for(let r of i.written){let s=i.start+r.start;if(this._monotonicity===!0&&s!==this._lastFlushEnd)throw new Error("Internal error: Monotonicity violation.");let o=r.start!==0||r.end!==i.data.byteLength,a;o&&di()?a=i.data.slice(r.start,r.end):a=i.data.subarray(r.start,r.end),this._streamWriter.write({type:"write",data:a,position:s}).catch(l=>{this._writeError??=l}),this._lastFlushEnd=i.start+r.end}this._chunks.splice(t--,1)}}}async _finalize(){if(this._chunked&&this._tryToFlushChunks(!0),this._writeError!==null)throw this._writeError;D(this._streamWriter),await this._streamWriter.ready,await this._streamWriter.close(),this._emit("finalized")}async _release(){let e=this._streamWriter??this._writable.getWriter();e.desiredSize!==null&&await e.close()}},Xl=class extends Ut{constructor(e,t){super(),this._baseTarget=e,this._offset=t}_start(){}_write(e,t){this._baseTarget._write(e,this._offset+t),this._dispatchWrite(t,t+e.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _release(){}_setMonotonicity(e){super._setMonotonicity(e),this._baseTarget._setMonotonicity(e)}},yr=class{constructor(e,t){if(this.rootPath=e,this.getTarget=t,typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof t!="function")throw new TypeError("getTarget must be a function.")}}});var qt,lg,ag,Ne,pr,Yl,sd=xe(()=>{og();Zh();od();$l();ct();No();Vl();ts();gi();Uh();ns();Eo();Am();Mh();qt=57600,lg=.5,ag=n=>{let e={},t=n.track;return t.metadata.name!==void 0&&(e.name=t.metadata.name),e},Ne=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},pr=n=>{if(n.samples.length===0)return 0;let e=1/0,t=-1/0;for(let i=0;i<n.samples.length;i++){let r=n.samples[i];r.timestamp<e&&(e=r.timestamp),r.timestamp+r.duration>t&&(t=r.timestamp+r.duration)}return e===1/0?0:t-e},Yl=class extends ys{constructor(e,t){super(e),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new gr,this.auxWriter=new mr(this.auxTarget,!1),this.auxBoxWriter=new fr(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=Ui(),this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=t,this.formatOptions={...t._options},this.isQuickTime=t instanceof _s,this.isCmaf=t instanceof bs,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(t instanceof bs?1/0:1),this.auxWriter.start()}async start(){let e=await this.mutex.acquire();try{let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime;if(this.creationTime=t?Math.floor(t.getTime()/1e3)+vm:0,t&&this.creationTime<=0)throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter(r=>this.formatOptions.fastStart!==void 0?this.formatOptions.fastStart==="in-memory"||this.formatOptions.fastStart==="fragmented":r instanceof gr),this.boxWriter=new fr(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof gr?"in-memory":!1),this.isFragmented=this.fastStart==="fragmented"),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");let r=await this.output._getInitTarget(),s=new mr(r,!0);s.start(),this.initWriter=s,this.initBoxWriter=new fr(s)}let i=this.output.tracks.some(r=>r.isVideoTrack()&&r.source._codec==="avc");{let r=this.initBoxWriter??this.boxWriter;if(D(r),this.formatOptions.onFtyp&&r.writer.startTrackingWrites(),r.writeBox($0({isQuickTime:this.isQuickTime,holdsAvc:i,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){let{data:s,start:o}=r.writer.stopTrackingWrites();this.formatOptions.onFtyp(s,o)}this.ftypSize=r.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if(this.fastStart!=="in-memory")if(this.fastStart==="reserve")for(let r of this.output.tracks){if(r.metadata.maximumPacketCount===void 0)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");if(r.metadata.maximumPacketCount>2**32-1)throw new Error(`Track #${r.id} has a maximumPacketCount of ${r.metadata.maximumPacketCount}, which exceeds the maximum of ${2**32-1} packets per track that a non-fragmented file can hold.`)}else this.isFragmented||(D(this.writer),D(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Do(!0),this.boxWriter.writeBox(this.mdat));await this.writer?.flush();for(let r of this.output.tracks)r.isVideoTrack()&&r.metadata.decoderConfig?this.getVideoTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig}):r.isAudioTrack()&&r.metadata.decoderConfig&&this.getAudioTrackData(r,r.metadata.primingPacket??null,{decoderConfig:r.metadata.decoderConfig})}finally{e()}}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Sm({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(f=>f.track===e);if(r)return r;ms(i,e.source._codec),D(i),D(i.decoderConfig);let s={...i.decoderConfig};D(s.codedWidth!==void 0),D(s.codedHeight!==void 0);let o=!1;if(e.source._codec==="avc"&&!s.description){if(!t)throw new Error("No AVC description provided; you must therefore provide a priming packet.");let f=Ol(t.data);if(!f)throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");s.description=Nl(f),o=!0}else if(e.source._codec==="hevc"&&!s.description){if(!t)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");let f=Ul(t.data);if(!f)throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");s.description=p0(f),o=!0}let a=Kp(1/(e.metadata.frameRate??qt),1e6).den,l=s.displayAspectWidth,c=s.displayAspectHeight,u=l===void 0||c===void 0?{num:1,den:1}:Kr({num:l*s.codedHeight,den:c*s.codedWidth}),d=s.codec==="ap4h"||s.codec==="ap4x",h={muxer:this,track:e,type:"video",info:{width:s.codedWidth,height:s.codedHeight,pixelAspectRatio:u,decoderConfig:s,requiresAnnexBTransformation:o,hasAlphaChannel:d},timescale:a,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(h),this.trackDatas.sort((f,p)=>f.track.id-p.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),h}getAudioTrackData(e,t,i){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;gs(i,e.source._codec),D(i),D(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=cs(Jn.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?Hi:ls,h=es(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=go(u)}else c=Jr[l.channelConfiguration];s.description=Qr({objectType:l.objectType,outputSampleRate:Yn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}if(!t){if(e.source._codec==="ac3"||e.source._codec==="eac3")throw new Error("AC-3/E-AC-3 require a priming packet.");if(e.source._codec==="dts")throw new Error("DTS requires a priming packet.");if(e.source._codec==="truehd")throw new Error("TrueHD requires a priming packet.")}let a={muxer:this,track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresPcmTransformation:!this.isFragmented&&pt.includes(e.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:o,primingPacket:t,pendingEac3Packets:[],preroll:{packetCount:0,accumulatedAudioSamples:0,audioSampleDurationHistory:[]}},timescale:s.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;ql(t),D(t),D(t.config);let r={muxer:this,track:e,type:"subtitle",info:{config:t.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,tfraEntries:[],compactlyCodedChunkTable:[],avgBitrate:e.source._nominalBitrate??e.metadata.averageBitrate??0,maxBitrate:e.source._nominalBitrate??e.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i),o=t.data;if(s.info.requiresAnnexBTransformation){let l=[...us(o)].map(c=>o.subarray(c.offset,c.offset+c.length));if(l.length===0)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");o=c0(l,4)}this.validateTimestamp(s.track,t.timestamp,t.type==="key");let a=this.createSampleForTrack(s,o,t.timestamp,t.duration,t.type,0);await this.registerSample(s,a)}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let h=cs(Jn.tempFromBytes(o));if(!h)throw new Error("Expected ADTS frame, didn't get one.");let f=h.crcCheck===null?Hi:ls;if(o=o.subarray(f),h.channelConfiguration===0){let p=es(o);p&&(o=o.subarray(p.size))}}if(this.validateTimestamp(s.track,t.timestamp,t.type==="key"),e.source._codec==="eac3"){let h=M0(o),f=h?h.reduce((g,y)=>g+y.blockCount,0):6,p=s.info.pendingEac3Packets,m=p.reduce((g,y)=>g+y.blockCount,0)+f;if(m>6)throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");p.push({packet:t,blockCount:f}),m===6&&await this.writePendingEac3Packets(s);return}let a=t.timestamp,l=t.duration;if(s.info.requiresPcmTransformation){let f=Gt(s.info.decoderConfig.codec).sampleSize*s.info.numberOfChannels;if(l=o.byteLength/f/s.info.sampleRate,s.info.expectedNextPcmPacketTimestamp!==null){let p=a-s.info.expectedNextPcmPacketTimestamp;if(p<.01)a=s.info.expectedNextPcmPacketTimestamp;else{let m=await this.padWithSilence(s,s.info.expectedNextPcmPacketTimestamp,p);a=s.info.expectedNextPcmPacketTimestamp+m}}s.info.expectedNextPcmPacketTimestamp=a+l}let{preroll:c}=s.info,u=0;if(e.source._codec==="aac"||e.source._codec==="vorbis")u=-Math.min(1,c.packetCount);else if(e.source._codec==="mp3")u=-Math.min(2,c.packetCount);else if(e.source._codec==="opus"){let h=Math.round(Yh*Co);u=-c.audioSampleDurationHistory.length;let f=b0(o);for(c.accumulatedAudioSamples+=f.durationInSamples,c.audioSampleDurationHistory.push(f.durationInSamples);c.accumulatedAudioSamples-c.audioSampleDurationHistory[0]>=h;)c.accumulatedAudioSamples-=c.audioSampleDurationHistory.shift(),D(c.audioSampleDurationHistory.length>0)}c.packetCount++;let d=this.createSampleForTrack(s,o,a,l,t.type,u);await this.registerSample(s,d)}finally{r()}}async padWithSilence(e,t,i){let r=Ne(i,e.timescale),{sampleSize:s,silentValue:o}=Gt(e.info.decoderConfig.codec),a=s*e.info.numberOfChannels,l=new Uint8Array(a*Math.min(r,e.timescale)).fill(o);for(let c=0;c<r;c+=e.timescale){let u=Math.min(r-c,e.timescale),d=this.createSampleForTrack(e,l.subarray(0,a*u),t+c/e.timescale,u/e.timescale,"key",0);await this.registerSample(e,d)}return r/e.timescale}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);if(this.validateTimestamp(s.track,t.timestamp,!0),e.source._codec==="webvtt"){let o=Ne(t.timestamp,s.timescale)/s.timescale,a=Ne(t.timestamp+t.duration,s.timescale)/s.timescale;a>o&&s.cueQueue.push({cue:t,start:o,end:a}),await this.processWebVTTCues(s,o)}}finally{r()}}async processWebVTTCues(e,t){for(;e.cueQueue.length>0;){e.lastCueEndTimestamp??=Math.min(0,e.cueQueue[0].start);let i=new Set([]);for(let{start:c,end:u}of e.cueQueue)D(c<=t),D(e.lastCueEndTimestamp<=u),i.add(Math.max(c,e.lastCueEndTimestamp)),i.add(u);let r=[...i].sort((c,u)=>c-u),s=r[0],o=r[1]??s;if(t<o)break;if(e.lastCueEndTimestamp<s){this.auxWriter.seek(0);let c=eg();this.auxBoxWriter.writeBox(c);let u=this.auxTarget._getSlice(0,this.auxWriter.getPos()),d=this.createSampleForTrack(e,u,e.lastCueEndTimestamp,s-e.lastCueEndTimestamp,"key",0);await this.registerSample(e,d),e.lastCueEndTimestamp=s}this.auxWriter.seek(0);for(let c=0;c<e.cueQueue.length;c++){let{cue:u,start:d,end:h}=e.cueQueue[c];if(d>=o)break;hs.lastIndex=0;let f=hs.test(u.text),p=e.cueToSourceId.get(u);if(p===void 0&&o<h&&(p=e.nextSourceId++,e.cueToSourceId.set(u,p)),u.notes){let g=ng(u.notes);this.auxBoxWriter.writeBox(g)}let m=tg(u.text,f?s:null,u.identifier??null,u.settings??null,p??null);this.auxBoxWriter.writeBox(m),h===o&&e.cueQueue.splice(c--,1)}let a=this.auxTarget._getSlice(0,this.auxWriter.getPos()),l=this.createSampleForTrack(e,a,s,o-s,"key",0);await this.registerSample(e,l),e.lastCueEndTimestamp=o}}createSampleForTrack(e,t,i,r,s,o){return{timestamp:i,decodeTimestamp:i,duration:r,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:Ne(r,e.timescale),prerollSamples:o}}processTimestamps(e,t){if(e.timestampProcessingQueue.length===0)return;if(e.type==="audio"&&e.info.requiresPcmTransformation){D(!this.isFragmented),e.startTimestampOffset??=e.timestampProcessingQueue[0].timestamp;let l=0;for(let c=0;c<e.timestampProcessingQueue.length;c++){let u=e.timestampProcessingQueue[c],d=Ne(u.duration,e.timescale);l+=d}if(e.timeToSampleTable.length===0)e.timeToSampleTable.push({sampleCount:l,sampleDelta:1});else{let c=st(e.timeToSampleTable);c.sampleCount+=l}e.timestampProcessingQueue.length=0;return}let i=e.timestampProcessingQueue,r=i.map(l=>l.timestamp).sort((l,c)=>l-c),s=Ne(r[0],e.timescale);this.isFragmented?e.startTimestampOffset??=Math.min(r[0],0):e.startTimestampOffset??=r[0];let o;e.lastTimescaleUnits===null?o=s:(D(e.lastSample),o=Math.round(e.lastTimescaleUnits)+e.lastSample.timescaleUnitsToNextSample);let a=0;for(let l=0;l<i.length;l++){let c=i[l],u=o+Ne(r[l],e.timescale)-s;c.decodeTimestamp=u/e.timescale;let d=Ne(c.timestamp,e.timescale)-u,h=Ne(c.duration,e.timescale);if(e.lastTimescaleUnits!==null){D(e.lastSample);let f=Ne(c.decodeTimestamp,e.timescale,!1),p=Math.round(f-e.lastTimescaleUnits);if(D(p>=0),e.lastTimescaleUnits+=p,e.lastSample.timescaleUnitsToNextSample=p,a=p,!this.isFragmented){let m=st(e.timeToSampleTable);if(D(m),m.sampleCount===1){m.sampleDelta=p;let y=e.timeToSampleTable[e.timeToSampleTable.length-2];y&&y.sampleDelta===p&&(y.sampleCount++,e.timeToSampleTable.pop(),m=y)}else m.sampleDelta!==p&&(m.sampleCount--,e.timeToSampleTable.push(m={sampleCount:1,sampleDelta:p}));m.sampleDelta===h?m.sampleCount++:e.timeToSampleTable.push({sampleCount:1,sampleDelta:h});let g=st(e.compositionTimeOffsetTable);D(g),g.sampleCompositionTimeOffset===d?g.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d})}}else e.lastTimescaleUnits=Ne(c.decodeTimestamp,e.timescale,!1),this.isFragmented||(e.timeToSampleTable.push({sampleCount:1,sampleDelta:h}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:d}));e.lastSample=c}if(e.timestampProcessingQueue.length=0,D(e.lastSample),D(e.lastTimescaleUnits!==null),t){let c=Ne(t.timestamp,e.timescale)-Math.round(e.lastTimescaleUnits);e.lastSample.timescaleUnitsToNextSample=c>0?c:a}}async registerSample(e,t){t.type==="key"&&this.processTimestamps(e,t),e.timestampProcessingQueue.push(t),e.sampleQueue.push(t),await this.interleaveSamples()}async addSampleToTrack(e,t){if(!this.isFragmented&&(e.samples.push(t),this.fastStart==="reserve")){let r=e.track.metadata.maximumPacketCount;if(D(r!==void 0),e.samples.length>r)throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${r}). Either add fewer packets or increase the maximum packet count.`)}let i=!1;if(!e.currentChunk)i=!0;else{e.currentChunk.startTimestamp=Math.min(e.currentChunk.startTimestamp,t.timestamp);let r=t.timestamp-e.currentChunk.startTimestamp;if(this.isFragmented){let s=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.sampleQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),o=this.wroteFragmentedHeader||this.trackDatas.every(a=>a.startTimestampOffset!==null||this.closedTracks.has(a.track));r>=this.minimumFragmentDuration&&s&&t.timestamp>this.maxWrittenTimestamp&&o&&(i=!0,await this.finalizeFragment())}else i=r>=lg}if(i){if(!this.isFragmented){let r=this.trackDatas.filter(s=>s.currentChunk&&t.timestamp-s.currentChunk.startTimestamp>=lg).sort((s,o)=>s.currentChunk.startTimestamp-o.currentChunk.startTimestamp);for(let s of r)await this.finalizeCurrentChunk(s)}e.currentChunk={startTimestamp:t.timestamp,samples:[],offset:null,moofOffset:null}}D(e.currentChunk),e.currentChunk.samples.push(t),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,t.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,t.timestamp+t.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,t.timestamp))}async finalizeCurrentChunk(e){D(!this.isFragmented),D(this.writer);let t=e.currentChunk;D(t),e.currentChunk=null,e.finalizedChunks.push(t);let i=t.samples.length;if(e.type==="audio"&&e.info.requiresPcmTransformation&&(i=t.samples.reduce((r,s)=>r+Ne(s.duration,e.timescale),0)),(e.compactlyCodedChunkTable.length===0||st(e.compactlyCodedChunkTable).samplesPerChunk!==i)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:i}),this.fastStart==="in-memory"){t.offset=0,this.finalizedChunks.push(t);return}t.offset=this.writer.getPos();for(let r of t.samples)D(r.data),this.writer.write(r.data),r.data=null;t.samples.length=0,await this.writer.flush()}async interleaveSamples(e=!1){if(!(!e&&!this.allTracksAreKnown())){this.fastStart==="reserve"&&!this.mdat&&await this.createFastStartReserveMdat();e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.sampleQueue.length===0&&!this.closedTracks.has(s.track))break e;s.sampleQueue.length>0&&s.sampleQueue[0].timestamp<i&&(t=s,i=s.sampleQueue[0].timestamp)}if(!t)break;let r=t.sampleQueue.shift();await this.addSampleToTrack(t,r)}}}async finalizeFragment(e=!this.isCmaf){if(D(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;let f=this.initBoxWriter??this.boxWriter;D(f),this.formatOptions.onMoov&&f.writer.startTrackingWrites(),this.ensureOneEnabledTrack();let p=xs(this);if(f.writeBox(p),this.formatOptions.onMoov){let{data:m,start:g}=f.writer.stopTrackingWrites();this.formatOptions.onMoov(m,g)}if(this.isCmaf){D(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new fr(this.writer);let m=this.boxWriter.measureBox(ed()),g=this.boxWriter.measureBox(td(this,0));this.segmentHeaderSize=m+g,this.writer.seek(this.segmentHeaderSize)}}D(this.writer),D(this.boxWriter);let t=this.trackDatas.filter(f=>f.currentChunk);if(t.length===0){e&&await this.writer.flush();return}let i=this.nextFragmentNumber++,r=rd(i,t),s=this.writer.getPos(),o=s+this.boxWriter.measureBox(r),a=o+yo,l=1/0;for(let f=0;f<t.length;f++){let p=t[f];D(p.currentChunk),D(p.startTimestampOffset!==null),l=Math.min(l,p.currentChunk.startTimestamp),p.currentChunk.offset=a,p.currentChunk.moofOffset=s,p.currentChunk.startTimestamp-=p.startTimestampOffset;for(let m of p.currentChunk.samples)a+=m.size,m.timestamp-=p.startTimestampOffset,m.decodeTimestamp-=p.startTimestampOffset}let c=a-o,u=c>=2**32;if(u){for(let f of t)f.currentChunk.offset+=wl-yo;c+=wl-yo}if(st(t).currentChunk.offset-s>=2**31)throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");this.formatOptions.onMoof&&this.writer.startTrackingWrites();let d=rd(i,t);if(this.boxWriter.writeBox(d),this.formatOptions.onMoof){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(f,p,l)}D(this.writer.getPos()===o),this.formatOptions.onMdat&&this.writer.startTrackingWrites();let h=Do(u);h.size=c,this.boxWriter.writeBox(h),this.writer.seek(o+(u?wl:yo));for(let f of t)for(let p of f.currentChunk.samples)this.writer.write(p.data),p.data=null;if(this.formatOptions.onMdat){let{data:f,start:p}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(f,p)}for(let f=0;f<t.length;f++){let p=t[f];if(D(p.currentChunk),!this.isCmaf){let m=p.currentChunk.samples.findIndex(g=>g.type==="key");m!==-1&&p.tfraEntries.push({timestamp:p.currentChunk.samples[m].timestamp,moofOffset:s,trafIndex:f,sampleIndex:m})}p.currentChunk=null}e&&await this.writer.flush()}async createFastStartReserveMdat(){D(this.writer),D(this.boxWriter),this.ensureOneEnabledTrack();let e=xs(this),i=this.boxWriter.measureBox(e)+this.computeSampleTableSizeUpperBound()+4096;D(this.ftypSize!==null),this.writer.seek(this.ftypSize+i),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Do(!0),this.boxWriter.writeBox(this.mdat)}computeSampleTableSizeUpperBound(){D(this.fastStart==="reserve");let e=0;for(let t of this.trackDatas){let i=t.track.metadata.maximumPacketCount;D(i!==void 0),e+=8*Math.ceil(2/3*i),e+=4*i,e+=8*Math.ceil(2/3*i),e+=12*Math.ceil(2/3*i),e+=4*i,e+=8*i,t.type==="audio"&&(e+=2*i,e+=8*i)}return e}async onTrackClose(e){let t=await this.mutex.acquire();try{let i=this.trackDatas.find(r=>r.track===e);i?.type==="subtitle"&&e.source._codec==="webvtt"&&await this.processWebVTTCues(i,1/0),i?.type==="audio"&&i.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(i),this.closedTracks.add(e),i&&this.processTimestamps(i),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveSamples()}finally{t()}}ensureOneEnabledTrack(){for(let e of["video","audio","subtitle"]){let t=this.trackDatas.filter(r=>r.type===e);if(t.length===0)continue;if(!t.some(r=>r.track.metadata.disposition?.default!==!1)){let r=t[0];r.track.metadata.disposition={...r.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){D(this.isFragmented);let e=await this.mutex.acquire();try{for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),this.processTimestamps(t);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{e()}}async writePendingEac3Packets(e){let t=e.info.pendingEac3Packets.map(o=>o.packet);e.info.pendingEac3Packets.length=0;let i=t[0].data;if(t.length>1){i=new Uint8Array(t.reduce((a,l)=>a+l.data.byteLength,0));let o=0;for(let a of t)i.set(a.data,o),o+=a.data.byteLength}let r=t.reduce((o,a)=>o+a.duration,0),s=this.createSampleForTrack(e,i,t[0].timestamp,r,"key",0);await this.registerSample(e,s)}async finalize(){let e=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack();for(let t of this.trackDatas)t.type==="subtitle"&&t.track.source._codec==="webvtt"&&await this.processWebVTTCues(t,1/0),t.type==="audio"&&t.info.pendingEac3Packets.length>0&&await this.writePendingEac3Packets(t),this.closedTracks.add(t.track),this.processTimestamps(t);if(await this.interleaveSamples(!0),this.isFragmented)await this.finalizeFragment(!1);else{let t=this.trackDatas.filter(i=>i.currentChunk).sort((i,r)=>i.currentChunk.startTimestamp-r.currentChunk.startTimestamp);for(let i of t)await this.finalizeCurrentChunk(i);for(let i of this.trackDatas){let r=pr(i);if(r>0){let l=0;for(let c of i.samples)l+=c.size;i.avgBitrate=Math.round(8*l/r)}else i.avgBitrate=0;let s=0,o=0,a=0;for(let l=0;l<i.samples.length;l++){let c=i.samples[l];for(o+=c.size;c.decodeTimestamp-i.samples[s].decodeTimestamp>=1;)o-=i.samples[s].size,s++;a=Math.max(a,o)}if(i.maxBitrate=8*a,i.startTimestampOffset!==null)for(let l=0;l<i.samples.length;l++){let c=i.samples[l];c.timestamp-=i.startTimestampOffset,c.decodeTimestamp-=i.startTimestampOffset}}}if(D(this.writer),D(this.boxWriter),this.fastStart==="in-memory"){this.mdat=Do(!1);let t,i=null;for(;;){let s=this.boxWriter.measureBox(xs(this)),o=this.boxWriter.measureBox(this.mdat),a=s+o;if(a===i)break;i=a,t=o;let l=this.writer.getPos()+a;for(let c of this.finalizedChunks){c.offset=l;for(let{data:u}of c.samples)D(u),l+=u.byteLength,t+=u.byteLength}t>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();let r=xs(this);if(this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=t,this.boxWriter.writeBox(this.mdat);for(let s of this.finalizedChunks){for(let o of s.samples)D(o.data),this.writer.write(o.data),o.data=null;await this.writer.flush()}if(this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}}else if(this.isFragmented)if(this.isCmaf){let t=this.segmentHeaderSize!==null?this.writer.getPos()-this.segmentHeaderSize:0;if(t>=2**31)throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");this.writer.seek(0),this.boxWriter.writeBox(ed()),this.boxWriter.writeBox(td(this,t))}else{let t=this.writer.getPos(),i=Q0(this.trackDatas);this.boxWriter.writeBox(i);let r=this.writer.getPos()-t;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(r)}else{D(this.mdat);let t=this.boxWriter.offsets.get(this.mdat);D(t!==void 0);let i=this.writer.getPos()-t;if(this.mdat.size=i,this.mdat.largeSize=i>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(s,o)}let r=xs(this);if(this.fastStart==="reserve"){D(this.ftypSize!==null);let s=this.boxWriter.offsets.get(this.mdat)-this.ftypSize,o=this.boxWriter.measureBox(r);if(o+8>s)throw new Error(`The moov box (${o} bytes) plus a free box (8 bytes) exceed the space reserved for them (${s} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);this.writer.seek(this.ftypSize+o),this.boxWriter.writeBox(Y0(s-o)),this.writer.seek(this.ftypSize)}if(this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(r),this.formatOptions.onMoov){let{data:s,start:o}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(s,o)}}e()}}});var lv,cv,cg,uv,hv,jl,ug=xe(()=>{ct();Rm();Im();No();Vl();ts();gi();Uh();ns();Zh();bl();fi();Sh();lv=-(2**15),cv=2**15-1,cg=6,uv=6,hv={video:1,audio:2,subtitle:17},jl=class extends ys{constructor(e,t){super(e),this.trackDatas=[],this.closedTracks=new Set,this.allTracksKnown=Ui(),this.segment=null,this.segmentInfo=null,this.seekHead=null,this.tracksElement=null,this.tagsElement=null,this.attachmentsElement=null,this.segmentDuration=null,this.cues=null,this.currentClusterBlocks=[],this.currentClusterStartMsTimestamp=null,this.currentClusterMaxMsTimestamp=null,this.endTimestamp=-1/0,this.warnedAboutTooNegativeTimestamp=!1,this.format=t}async start(){let e=await this.mutex.acquire();try{this.writer=await this.output._getRootWriter(!!this.format._options.appendOnly),this.ebmlWriter=new Al(this.writer),this.writeEBMLHeader(),this.createSegmentInfo(),this.createCues(),await this.writer.flush();for(let t of this.output.tracks)t.isVideoTrack()&&t.metadata.decoderConfig?this.getVideoTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig}):t.isAudioTrack()&&t.metadata.decoderConfig&&this.getAudioTrackData(t,t.metadata.primingPacket??null,{decoderConfig:t.metadata.decoderConfig})}finally{e()}}writeEBMLHeader(){this.format._options.onEbmlHeader&&this.writer.startTrackingWrites();let e={id:$.EBML,data:[{id:$.EBMLVersion,data:1},{id:$.EBMLReadVersion,data:1},{id:$.EBMLMaxIDLength,data:4},{id:$.EBMLMaxSizeLength,data:8},{id:$.DocType,data:this.format instanceof un?"webm":"matroska"},{id:$.DocTypeVersion,data:4},{id:$.DocTypeReadVersion,data:2}]};if(this.ebmlWriter.writeEBML(e),this.format._options.onEbmlHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onEbmlHeader(t,i)}}maybeCreateSeekHead(e){if(this.format._options.appendOnly)return;let t=new Uint8Array([28,83,187,107]),i=new Uint8Array([21,73,169,102]),r=new Uint8Array([22,84,174,107]),s=new Uint8Array([25,65,164,105]),o=new Uint8Array([18,84,195,103]),a={id:$.SeekHead,data:[{id:$.Seek,data:[{id:$.SeekID,data:i},{id:$.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.segmentInfo)-this.segmentDataOffset:0}]},{id:$.Seek,data:[{id:$.SeekID,data:r},{id:$.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tracksElement)-this.segmentDataOffset:0}]},this.attachmentsElement?{id:$.Seek,data:[{id:$.SeekID,data:s},{id:$.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.attachmentsElement)-this.segmentDataOffset:0}]}:null,this.tagsElement?{id:$.Seek,data:[{id:$.SeekID,data:o},{id:$.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.tagsElement)-this.segmentDataOffset:0}]}:null,{id:$.Seek,data:[{id:$.SeekID,data:t},{id:$.SeekPosition,size:5,data:e?this.ebmlWriter.offsets.get(this.cues)-this.segmentDataOffset:0}]}]};this.seekHead=a}createSegmentInfo(){let e={id:$.Duration,data:new ur(0)};this.segmentDuration=e;let t=this.output._metadataTags.creationTime===void 0?new Date:this.output._metadataTags.creationTime,i=null;if(t){let s=1000000n*BigInt(t.getTime()-Em);if(BigInt.asIntN(64,s)!==s)throw new Error("creationTime is out of the range representable by Matroska files.");i={id:$.DateUTC,size:8,data:BigInt.asUintN(64,s)}}let r={id:$.Info,data:[{id:$.TimestampScale,data:1e6},this.format._options.appendOnly?null:e,i,{id:$.MuxingApp,data:cr},{id:$.WritingApp,data:cr}]};this.segmentInfo=r}createTracks(){let e={id:$.Tracks,data:[]};this.tracksElement=e;for(let t of this.trackDatas){let i=Cm[t.track.source._codec];D(i),t.type==="audio"&&t.track.source._codec==="dts"?t.info.decoderConfig.codec==="dtse"?i="A_DTS/EXPRESS":t.info.decoderConfig.codec==="dtsl"&&(i="A_DTS/LOSSLESS"):t.type==="subtitle"&&this.format instanceof un&&(i="D_WEBVTT/SUBTITLES");let r=0;if(t.type==="audio"){let s=k0(t.track.source._codec,t.info.decoderConfig);r=Math.round(1e9*s)}e.data.push({id:$.TrackEntry,data:[{id:$.TrackNumber,data:t.track.id},{id:$.TrackUID,data:t.track.id},{id:$.TrackType,data:hv[t.type]},t.track.metadata.disposition?.default===!1?{id:$.FlagDefault,data:0}:null,t.track.metadata.disposition?.forced?{id:$.FlagForced,data:1}:null,t.track.metadata.disposition?.hearingImpaired?{id:$.FlagHearingImpaired,data:1}:null,t.track.metadata.disposition?.visuallyImpaired?{id:$.FlagVisualImpaired,data:1}:null,t.track.metadata.disposition?.original?{id:$.FlagOriginal,data:1}:null,t.track.metadata.disposition?.commentary?{id:$.FlagCommentary,data:1}:null,{id:$.FlagLacing,data:0},t.type==="video"&&t.info.alphaMode||t.type==="subtitle"&&!(this.format instanceof un)?{id:$.MaxBlockAdditionID,data:1}:null,{id:$.Language,data:t.track.metadata.languageCode??ml},{id:$.CodecID,data:i},t.codecPrivate?{id:$.CodecPrivate,data:ke(t.codecPrivate)}:null,t.type==="audio"&&t.info.codecDelay?{id:$.CodecDelay,data:Math.round(1e9*t.info.codecDelay)}:null,r>0?{id:$.SeekPreRoll,data:r}:null,t.track.metadata.name!==void 0?{id:$.Name,data:new ln(t.track.metadata.name)}:null,t.type==="video"?this.videoSpecificTrackInfo(t):null,t.type==="audio"?this.audioSpecificTrackInfo(t):null,t.type==="subtitle"?this.subtitleSpecificTrackInfo(t):null]})}}videoSpecificTrackInfo(e){let{frameRate:t,transformationMatrix:i}=e.track.metadata,r=[t?{id:$.DefaultDuration,data:Math.round(1e9/t)}:null],s,o,a;if(i){s=Gp(i);let p=$r(fl(-s),i);o=Math.sign(p[0]),a=Math.sign(p[4]),a===-1&&(a=1,o=-o,s=uo(s+180))}else s=e.track.metadata.rotation??0,o=e.track.metadata.flip?-1:1,a=1;let l=s?uo(o===-1?s:-s):0,c=Math.round(Math.acos(o)*dl),u=Math.round(Math.acos(a)*dl),d=!!e.info.aspectRatio&&e.info.aspectRatio.num*e.info.height!==e.info.aspectRatio.den*e.info.width,h=e.info.decoderConfig.colorSpace,f={id:$.Video,data:[{id:$.PixelWidth,data:e.info.width},{id:$.PixelHeight,data:e.info.height},d?{id:$.DisplayWidth,data:e.info.aspectRatio.num}:null,d?{id:$.DisplayHeight,data:e.info.aspectRatio.den}:null,d?{id:$.DisplayUnit,data:3}:null,e.info.alphaMode?{id:$.AlphaMode,data:1}:null,pl(h)?null:{id:$.Colour,data:[{id:$.MatrixCoefficients,data:h?.matrix!=null?An[h.matrix]:2},{id:$.TransferCharacteristics,data:h?.transfer!=null?Sn[h.transfer]:2},{id:$.Primaries,data:h?.primaries!=null?vn[h.primaries]:2},{id:$.Range,data:h?.fullRange!=null?h.fullRange?2:1:0}]},l||c||u?{id:$.Projection,data:[{id:$.ProjectionType,data:0},c?{id:$.ProjectionPoseYaw,data:new jn(c)}:null,u?{id:$.ProjectionPosePitch,data:new jn(u)}:null,l?{id:$.ProjectionPoseRoll,data:new jn((l+180)%360-180)}:null]}:null]};return r.push(f),r}audioSpecificTrackInfo(e){let t=pt.includes(e.track.source._codec)?Gt(e.track.source._codec):null,i=e.info.sampleRate;return e.track.source._codec==="aac"&&(D(e.codecPrivate),i=lr(ke(e.codecPrivate)).coreSampleRate??i),[{id:$.Audio,data:[{id:$.SamplingFrequency,data:new jn(i)},i!==e.info.sampleRate?{id:$.OutputSamplingFrequency,data:new jn(e.info.sampleRate)}:null,{id:$.Channels,data:e.info.numberOfChannels},t?{id:$.BitDepth,data:8*t.sampleSize}:null]}]}subtitleSpecificTrackInfo(e){return[]}maybeCreateTags(){let e=[],t=(s,o)=>{e.push({id:$.SimpleTag,data:[{id:$.TagName,data:new ln(s)},typeof o=="string"?{id:$.TagString,data:new ln(o)}:{id:$.TagBinary,data:o}]})},i=this.output._metadataTags,r=new Set;for(let{key:s,value:o}of Zr(i))switch(s){case"title":t("TITLE",o),r.add("TITLE");break;case"description":t("DESCRIPTION",o),r.add("DESCRIPTION");break;case"artist":t("ARTIST",o),r.add("ARTIST");break;case"album":t("ALBUM",o),r.add("ALBUM");break;case"albumArtist":t("ALBUM_ARTIST",o),r.add("ALBUM_ARTIST");break;case"genre":t("GENRE",o),r.add("GENRE");break;case"beatsPerMinute":t("BPM",o.toString()),r.add("BPM");break;case"comment":t("COMMENT",o),r.add("COMMENT");break;case"lyrics":t("LYRICS",o),r.add("LYRICS");break;case"date":t("DATE",o.toISOString().slice(0,10)),r.add("DATE");break;case"trackNumber":{let a=i.tracksTotal!==void 0?`${o}/${i.tracksTotal}`:o.toString();t("PART_NUMBER",a),r.add("PART_NUMBER")}break;case"discNumber":{let a=i.discsTotal!==void 0?`${o}/${i.discsTotal}`:o.toString();t("DISC",a),r.add("DISC")}break;case"tracksTotal":case"discsTotal":break;case"images":case"raw":case"creationTime":break;default:ft(s)}if(i.raw)for(let s in i.raw){let o=i.raw[s];o==null||r.has(s)||(typeof o=="string"||o instanceof Uint8Array)&&t(s,o)}e.length!==0&&(this.tagsElement={id:$.Tags,data:[{id:$.Tag,data:[{id:$.Targets,data:[{id:$.TargetTypeValue,data:50},{id:$.TargetType,data:"MOVIE"}]},...e]}]})}maybeCreateAttachments(){let e=this.output._metadataTags,t=[],i=new Set,r=e.images??[];for(let s of r){let o=s.name;o===void 0&&(o=(s.kind==="coverFront"?"cover":s.kind==="coverBack"?"back":"image")+(tm(s.mimeType)??""));let a;for(;;){a=0n;for(let l=0;l<8;l++)a<<=8n,a|=BigInt(Math.floor(Math.random()*256));if(a!==0n&&!i.has(a))break}i.add(a),t.push({id:$.AttachedFile,data:[s.description!==void 0?{id:$.FileDescription,data:new ln(s.description)}:null,{id:$.FileName,data:new ln(o)},{id:$.FileMediaType,data:s.mimeType},{id:$.FileData,data:s.data},{id:$.FileUID,data:a}]})}for(let[s,o]of Object.entries(e.raw??{}))!(o instanceof po)||!/^\d+$/.test(s)||r.find(l=>l.mimeType===o.mimeType&&nm(l.data,o.data))||t.push({id:$.AttachedFile,data:[o.description!==void 0?{id:$.FileDescription,data:new ln(o.description)}:null,{id:$.FileName,data:new ln(o.name??"")},{id:$.FileMediaType,data:o.mimeType??""},{id:$.FileData,data:o.data},{id:$.FileUID,data:BigInt(s)}]});t.length!==0&&(this.attachmentsElement={id:$.Attachments,data:t})}createSegment(){this.createTracks(),this.maybeCreateTags(),this.maybeCreateAttachments(),this.maybeCreateSeekHead(!1);let e={id:$.Segment,size:this.format._options.appendOnly?-1:cg,data:[this.seekHead,this.segmentInfo,this.tracksElement,this.attachmentsElement,this.tagsElement]};if(this.segment=e,this.format._options.onSegmentHeader&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(e),this.format._options.onSegmentHeader){let{data:t,start:i}=this.writer.stopTrackingWrites();this.format._options.onSegmentHeader(t,i)}}createCues(){this.cues={id:$.Cues,data:[]}}get segmentDataOffset(){return D(this.segment),this.ebmlWriter.dataOffsets.get(this.segment)}allTracksAreKnown(){for(let e of this.output.tracks)if(!this.closedTracks.has(e)&&!this.trackDatas.some(t=>t.track===e))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;let e=this.trackDatas.map(t=>t.type==="video"||t.type==="audio"?t.info.decoderConfig.codec:{webvtt:"wvtt"}[t.track.source._codec]);return Pm({isWebM:this.format instanceof un,hasVideo:this.trackDatas.some(t=>t.type==="video"),hasAudio:this.trackDatas.some(t=>t.type==="audio"),codecStrings:e})}getVideoTrackData(e,t,i){let r=this.trackDatas.find(c=>c.track===e);if(r)return r;ms(i,e.source._codec),D(i),D(i.decoderConfig),D(i.decoderConfig.codedWidth!==void 0),D(i.decoderConfig.codedHeight!==void 0);let s=i.decoderConfig.displayAspectWidth,o=i.decoderConfig.displayAspectHeight,a=s===void 0||o===void 0?null:Kr({num:s,den:o}),l={track:e,type:"video",info:{width:i.decoderConfig.codedWidth,height:i.decoderConfig.codedHeight,aspectRatio:a,decoderConfig:i.decoderConfig,alphaMode:e.metadata.canBeTransparent||(t?!!t.sideData.alpha:null)},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:i.decoderConfig.description??null};return e.source._codec==="vp9"?l.codecPrivate=new Uint8Array(U0(l.info.decoderConfig.codec)):e.source._codec==="av1"?l.codecPrivate=new Uint8Array(Gl(l.info.decoderConfig.codec)):e.source._codec==="prores"&&(l.codecPrivate=ot.encode(i.decoderConfig.codec)),this.trackDatas.push(l),this.trackDatas.sort((c,u)=>c.track.id-u.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),l}getAudioTrackData(e,t,i){let r=this.trackDatas.find(l=>l.track===e);if(r)return r;gs(i,e.source._codec),D(i),D(i.decoderConfig);let s={...i.decoderConfig},o=!1;if(e.source._codec==="aac"&&!s.description){if(!t)throw new Error("No AAC description provided; you must therefore provide a priming packet.");let l=cs(Jn.tempFromBytes(t.data));if(!l)throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");let c,u=null;if(l.channelConfiguration===0){let d=l.crcCheck===null?Hi:ls,h=es(t.data.subarray(d));if(!h)throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");u=h.programConfigElement,c=go(u)}else c=Jr[l.channelConfiguration];s.description=Qr({objectType:l.objectType,outputSampleRate:Yn[l.samplingFrequencyIndex],outputNumberOfChannels:c,programConfigElement:u}),o=!0}let a={track:e,type:"audio",info:{numberOfChannels:i.decoderConfig.numberOfChannels,sampleRate:i.decoderConfig.sampleRate,decoderConfig:s,requiresAdtsStripping:o,codecDelay:null},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:s.description??null};return this.trackDatas.push(a),this.trackDatas.sort((l,c)=>l.track.id-c.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),a}getSubtitleTrackData(e,t){let i=this.trackDatas.find(s=>s.track===e);if(i)return i;ql(t),D(t),D(t.config);let r={track:e,type:"subtitle",info:{config:t.config},chunkQueue:[],lastWrittenMsTimestamp:null,codecPrivate:ot.encode(t.config.description)};return this.trackDatas.push(r),this.trackDatas.sort((s,o)=>s.track.id-o.track.id),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),r}async addEncodedVideoPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getVideoTrackData(e,t,i);s.info.alphaMode??=!!t.sideData.alpha;let o=t.data;if(e.source._codec==="prores"){if(o.byteLength<8)throw new Error("ProRes packet too small, expected at least 8 bytes.");o=o.subarray(8)}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a);let l=t.timestamp,c=t.duration;e.metadata.frameRate!==void 0&&(l=jr(l,e.metadata.frameRate),c=jr(c,e.metadata.frameRate));let u=s.info.alphaMode?t.sideData.alpha??null:null,d=this.createInternalChunk(o,l,c,t.type,u);s.chunkQueue.push(d),await this.interleaveChunks()}finally{r()}}async addEncodedAudioPacket(e,t,i){let r=await this.mutex.acquire();try{let s=this.getAudioTrackData(e,t,i),o=t.data;if(s.info.requiresAdtsStripping){let c=cs(Jn.tempFromBytes(o));if(!c)throw new Error("Expected ADTS frame, didn't get one.");let u=c.crcCheck===null?Hi:ls;if(o=o.subarray(u),c.channelConfiguration===0){let d=es(o);d&&(o=o.subarray(d.size))}}let a=t.type==="key";this.validateTimestamp(s.track,t.timestamp,a),s.info.codecDelay??=Math.max(-t.timestamp,0);let l=this.createInternalChunk(o,t.timestamp+s.info.codecDelay,t.duration,t.type);s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async addSubtitleCue(e,t,i){let r=await this.mutex.acquire();try{let s=this.getSubtitleTrackData(e,i);this.validateTimestamp(s.track,t.timestamp,!0);let o=t.text,a=Math.round(t.timestamp*1e3);hs.lastIndex=0,o=o.replace(hs,c=>{let d=C0(c.slice(1,-1))-a;return`<${zl(d/1e3)}>`});let l;if(this.format instanceof un){let c=ot.encode(`${t.identifier??""}
${t.settings??""}
${o}`);l=this.createInternalChunk(c,t.timestamp,t.duration,"key")}else{let c=ot.encode(o),u=`${t.settings??""}
${t.identifier??""}
${t.notes??""}`;l=this.createInternalChunk(c,t.timestamp,t.duration,"key",u.trim()?ot.encode(u):null)}s.chunkQueue.push(l),await this.interleaveChunks()}finally{r()}}async interleaveChunks(e=!1){if(!(!e&&!this.allTracksAreKnown())){e:for(;;){let t=null,i=1/0;for(let s of this.trackDatas){if(!e&&s.chunkQueue.length===0&&!this.closedTracks.has(s.track))break e;s.chunkQueue.length>0&&s.chunkQueue[0].timestamp<i&&(t=s,i=s.chunkQueue[0].timestamp)}if(!t)break;let r=t.chunkQueue.shift();this.addBlock(t,r)}e||await this.writer.flush()}}createInternalChunk(e,t,i,r,s=null){return{data:e,type:r,timestamp:t,duration:i,additions:s}}addBlock(e,t){this.segment||this.createSegment();let i=Math.round(1e3*t.timestamp),r=this.trackDatas.every(a=>{if(e===a)return t.type==="key";let l=a.chunkQueue[0];return l?l.type==="key":this.closedTracks.has(a.track)}),s=!1;if(this.currentClusterStartMsTimestamp===null)s=!0;else{D(this.currentClusterMaxMsTimestamp!==null);let a=i-this.currentClusterStartMsTimestamp;s=r&&i>this.currentClusterMaxMsTimestamp&&a>=1e3*(this.format._options.minimumClusterDuration??1)||a>cv}if(s&&this.startNewCluster(i),i-this.currentClusterStartMsTimestamp<lv){if(!this.warnedAboutTooNegativeTimestamp){let a=this.format instanceof un?"WebM":"Matroska";ze._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${a}.`),this.warnedAboutTooNegativeTimestamp=!0}return}this.currentClusterBlocks.push({trackData:e,chunk:t,msTimestamp:i,previousMsTimestamp:e.lastWrittenMsTimestamp}),this.endTimestamp=Math.max(this.endTimestamp,i+Math.round(1e3*t.duration)),e.lastWrittenMsTimestamp=i,this.currentClusterMaxMsTimestamp=Math.max(this.currentClusterMaxMsTimestamp,i)}startNewCluster(e){this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster();let t=Math.max(0,e);this.currentClusterStartMsTimestamp=t,this.currentClusterMaxMsTimestamp=t}writeCurrentCluster(){D(this.currentClusterStartMsTimestamp!==null);let e=this.currentClusterStartMsTimestamp,t=new Map,i=new Map;for(let u of this.currentClusterBlocks){u.chunk.type==="key"&&!t.has(u.trackData)&&t.set(u.trackData,u);let d=i.get(u.trackData);(!d||u.msTimestamp>=d.msTimestamp)&&i.set(u.trackData,u)}let r=new Map;for(let u of this.currentClusterBlocks)r.set(u,this.createBlockElement(u,e,i.get(u.trackData)===u));let s={id:$.Cluster,size:this.format._options.appendOnly?-1:uv,data:[{id:$.Timestamp,data:e},...r.values()]};if(this.format._options.onCluster&&this.writer.startTrackingWrites(),this.ebmlWriter.writeEBML(s),this.currentClusterBlocks=[],this.format._options.onCluster){let{data:u,start:d}=this.writer.stopTrackingWrites();this.format._options.onCluster(u,d,e/1e3)}let o=this.ebmlWriter.offsets.get(s)-this.segmentDataOffset,a=this.ebmlWriter.dataOffsets.get(s),l=new Map;for(let u of t.values())l.has(u.msTimestamp)||l.set(u.msTimestamp,[]),l.get(u.msTimestamp).push(u);let c=[...l.entries()].sort((u,d)=>u[0]-d[0]);for(let[u,d]of c)D(this.cues),this.cues.data.push({id:$.CuePoint,data:[{id:$.CueTime,data:Math.max(0,u)},...d.map(h=>{let f=this.ebmlWriter.offsets.get(r.get(h));return{id:$.CueTrackPositions,data:[{id:$.CueTrack,data:h.trackData.track.id},{id:$.CueClusterPosition,data:o},{id:$.CueRelativePosition,data:f-a}]}})]})}createBlockElement(e,t,i){let{trackData:r,chunk:s,msTimestamp:o}=e,a=new Uint8Array(4),l=new DataView(a.buffer);l.setUint8(0,128|r.track.id),l.setInt16(1,o-t,!1);let c=Math.round(1e3*s.duration);return!!s.additions||r.type==="subtitle"||i&&c>0?{id:$.BlockGroup,data:[{id:$.Block,data:[a,s.data]},s.type==="delta"?{id:$.ReferenceBlock,data:new is(e.previousMsTimestamp-o)}:null,s.additions?{id:$.BlockAdditions,data:[{id:$.BlockMore,data:[{id:$.BlockAddID,data:1},{id:$.BlockAdditional,data:s.additions}]}]}:null,c>0?{id:$.BlockDuration,data:c}:null]}:(l.setUint8(3,+(s.type==="key")<<7),{id:$.SimpleBlock,data:[a,s.data]})}async onTrackClose(e){let t=await this.mutex.acquire();try{this.closedTracks.add(e),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),await this.interleaveChunks()}finally{t()}}async finalize(){let e=await this.mutex.acquire();try{this.allTracksKnown.resolve();for(let t of this.trackDatas)this.closedTracks.add(t.track);if(this.segment||this.createSegment(),await this.interleaveChunks(!0),this.currentClusterStartMsTimestamp!==null&&this.writeCurrentCluster(),D(this.cues),this.ebmlWriter.writeEBML(this.cues),!this.format._options.appendOnly){let t=this.writer.getPos()-this.segmentDataOffset;this.writer.seek(this.ebmlWriter.offsets.get(this.segment)+4),this.ebmlWriter.writeVarInt(t,cg);let i=Math.max(this.endTimestamp,0);this.segmentDuration.data=new ur(i),this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)),this.ebmlWriter.writeEBML(this.segmentDuration),D(this.seekHead),this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)),this.maybeCreateSeekHead(!0),this.ebmlWriter.writeEBML(this.seekHead)}}finally{e()}}}});var xr,ws,vs,bs,_s,Uo,un,No=xe(()=>{gi();sd();ug();ct();xr=class{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}get requiresMaximumPacketCount(){return!1}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter(e=>Wt.includes(e))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter(e=>En.includes(e))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter(e=>Kn.includes(e))}_codecUnsupportedHint(e){return""}_isFragmentedIsobmff(){return!1}_withoutXingHeader(){return this}},ws=class extends xr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.fastStart!==void 0&&![!1,"in-memory","reserve","fragmented"].includes(e.fastStart))throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");if(e.minimumFragmentDuration!==void 0&&(!bh(e.minimumFragmentDuration)||e.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(e.onFtyp!==void 0&&typeof e.onFtyp!="function")throw new TypeError("options.onFtyp, when provided, must be a function.");if(e.onMoov!==void 0&&typeof e.onMoov!="function")throw new TypeError("options.onMoov, when provided, must be a function.");if(e.onMdat!==void 0&&typeof e.onMdat!="function")throw new TypeError("options.onMdat, when provided, must be a function.");if(e.onMoof!==void 0&&typeof e.onMoof!="function")throw new TypeError("options.onMoof, when provided, must be a function.");if(e.metadataFormat!==void 0&&!["mdir","mdta","udta","auto"].includes(e.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");super(),this._options=e}getSupportedTrackCounts(){return{video:{min:0,max:4294967295},audio:{min:0,max:4294967295},subtitle:{min:0,max:4294967295},total:{min:0,max:4294967295}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}get requiresMaximumPacketCount(){return this._options.fastStart==="reserve"}_createMuxer(e){return new Yl(e,this)}_isFragmentedIsobmff(){return this._options.fastStart==="fragmented"}},vs=class extends ws{constructor(e){super(e)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Wt,...Bo,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Kn]}_codecUnsupportedHint(e){return new _s().getSupportedCodecs().includes(e)?" Switching to MOV will grant support for this codec.":""}},bs=class extends ws{constructor(e){super(e)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Wt,...Bo,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Kn]}},_s=class extends ws{constructor(e){super(e)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Wt,...En]}_codecUnsupportedHint(e){return new vs().getSupportedCodecs().includes(e)?" Switching to MP4 will grant support for this codec.":""}},Uo=class extends xr{constructor(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.appendOnly!==void 0&&typeof e.appendOnly!="boolean")throw new TypeError("options.appendOnly, when provided, must be a boolean.");if(e.minimumClusterDuration!==void 0&&(!bh(e.minimumClusterDuration)||e.minimumClusterDuration<0))throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");if(e.onEbmlHeader!==void 0&&typeof e.onEbmlHeader!="function")throw new TypeError("options.onEbmlHeader, when provided, must be a function.");if(e.onSegmentHeader!==void 0&&typeof e.onSegmentHeader!="function")throw new TypeError("options.onSegmentHeader, when provided, must be a function.");if(e.onCluster!==void 0&&typeof e.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");super(),this._options=e}_createMuxer(e){return new jl(e,this)}get _name(){return"Matroska"}getSupportedTrackCounts(){return{video:{min:0,max:127},audio:{min:0,max:127},subtitle:{min:0,max:127},total:{min:0,max:127}}}get fileExtension(){return".mkv"}get mimeType(){return"video/x-matroska"}getSupportedCodecs(){return[...Wt,...Bo,...pt.filter(e=>!["pcm-s8","pcm-f32be","pcm-f64be","ulaw","alaw"].includes(e)),...Kn]}get supportsVideoTransformationMetadata(){return!1}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"prefer-non-negative"}},un=class extends Uo{constructor(e){super(e)}getSupportedCodecs(){return[...Wt.filter(e=>["vp8","vp9","av1"].includes(e)),...En.filter(e=>["opus","vorbis"].includes(e)),...Kn]}get _name(){return"WebM"}get fileExtension(){return".webm"}get mimeType(){return"video/webm"}_codecUnsupportedHint(e){return new Uo().getSupportedCodecs().includes(e)?" Switching to MKV will grant support for this codec.":""}}});var hg,Ss,Zl,Kl,Jl,As,cd,ko,dg=xe(()=>{ct();bl();No();Xh();$l();od();fi();_l();gi();hg=["video","audio","subtitle"],Ss=class n{constructor(e,t,i,r,s){this.id=e,this.output=t,this.type=i,this.source=r,this.metadata=s}isVideoTrack(){return this.type==="video"}isAudioTrack(){return this.type==="audio"}isSubtitleTrack(){return this.type==="subtitle"}canBePairedWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrack.");if(this===e)return!1;let t=xl(this.metadata.group),i=xl(e.metadata.group);for(let r of t)if(this.type!==e.type&&i.some(a=>r===a)||i.some(a=>r._pairedGroups.has(a)))return!0;return!1}},Zl=class extends Ss{constructor(e,t,i,r){super(e,t,"video",i,r)}},Kl=class extends Ss{constructor(e,t,i,r){super(e,t,"audio",i,r)}},Jl=class extends Ss{constructor(e,t,i,r){super(e,t,"subtitle",i,r)}},As=class n{constructor(){this._pairedGroups=new Set}pairWith(e){if(!(e instanceof n))throw new TypeError("other must be an OutputTrackGroup.");if(this===e)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(e),e._pairedGroups.add(this)}},cd=n=>{if(!n||typeof n!="object")throw new TypeError("metadata must be an object.");if(n.languageCode!==void 0&&!Zp(n.languageCode))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");if(n.name!==void 0&&typeof n.name!="string")throw new TypeError("metadata.name, when provided, must be a string.");if(n.disposition!==void 0&&um(n.disposition),n.maximumPacketCount!==void 0&&(!Number.isInteger(n.maximumPacketCount)||n.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(n.bitrate!==void 0&&(!Number.isFinite(n.bitrate)||n.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(n.averageBitrate!==void 0&&(!Number.isFinite(n.averageBitrate)||n.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(n.group!==void 0&&!(n.group instanceof As)&&(!Array.isArray(n.group)||n.group.some(e=>!(e instanceof As))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")},ko=class extends Ni{get target(){let e="Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";if(this._rootTargetPromise)throw new TypeError(e);let t=this._getRootTarget();if(en(t))throw t.catch(()=>{}),new TypeError(e);return t}constructor(e){if(super(),this.state="pending",this.defaultTrackGroup=new As,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._targetsClosed=!1,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._canceled=Ui(),this._finalizePromise=null,this._mutex=new hi,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!(e.format instanceof xr))throw new TypeError("options.format must be an OutputFormat.");if(!(e.target instanceof Ut||e.target instanceof yr))throw new TypeError("options.target must be a Target or a PathedTarget.");if(e.target instanceof Ut&&this._rememberTarget(e.target),e.initTarget!==void 0&&!(e.initTarget instanceof Ut)&&typeof e.initTarget!="function")throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(e.onFinalize!==void 0&&typeof e.onFinalize!="function")throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=e.format,this._target=e.target,this._onFinalize=e.onFinalize??null,this._initTarget=e.initTarget??null,this._initTarget instanceof Ut&&this._rememberTarget(this._initTarget),this._muxer=e.format._createMuxer(this)}_getTargetValidated(e){D(this._target instanceof yr);let t=this._target.getTarget(e),i=r=>{if(!(r instanceof Ut))throw new TypeError("getTarget must return a Target.");return r};return en(t)?t.then(i):i(t)}async _getTarget(e){D(this._target instanceof yr);let t=await this._getTargetValidated(e);if(this._emit("target",{target:t,request:e,isRoot:e.isRoot}),this._targetsClosed)throw await t._close(),new Error(this.state==="canceled"?"Output has been canceled.":"Output has already been finalized.");return this._rememberTarget(t),t}_rememberTarget(e){this._unfinalizedTargets.add(e),e.on("finalized",()=>this._unfinalizedTargets.delete(e),{once:!0})}async _getInitTarget(){if(D(this._initTarget!==null),this._initTarget instanceof Ut)return this._initTarget;let e=await this._initTarget();if(!(e instanceof Ut))throw new TypeError("initTarget must return or resolve to a Target.");return this._targetsClosed?await e._close():this._rememberTarget(e),e}_hasInitTarget(){return this._initTarget!==null}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof Ut)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;let e={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},t=this._getTargetValidated(e),i=r=>(this._targetsClosed?r._close().catch(()=>{}):this._rememberTarget(r),this._emit("target",{target:r,request:e,isRoot:!0}),this._rootTarget=r,r);return en(t)?this._rootTargetPromise=t.then(i):i(t)}_getRootWriter(e){return this._rootWriterPromise??=(async()=>{let t=await this._getRootTarget(),i=new mr(t,typeof e=="boolean"?e:e(t));return i.start(),i})()}addVideoTrack(e,t={}){if(!(e instanceof fs))throw new TypeError("source must be a VideoSource.");if(cd(t),t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("metadata.flip, when provided, must be a boolean.");if(t.transformationMatrix!==void 0&&(!Array.isArray(t.transformationMatrix)||t.transformationMatrix.length!==9||!t.transformationMatrix.every(r=>Number.isFinite(r))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(t.frameRate!==void 0&&(!Number.isFinite(t.frameRate)||t.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);if(t.hasOnlyKeyPackets!==void 0&&typeof t.hasOnlyKeyPackets!="boolean")throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(t.canBeTransparent!==void 0&&typeof t.canBeTransparent!="boolean")throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(t.decoderConfig!==void 0&&ms({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof Ht))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new Zl(this.tracks.length+1,this,e,i))}addAudioTrack(e,t={}){if(!(e instanceof ps))throw new TypeError("source must be an AudioSource.");if(cd(t),t.decoderConfig!==void 0&&gs({decoderConfig:t.decoderConfig},e._codec),t.primingPacket!==void 0){if(!(t.primingPacket instanceof Ht))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(t.decoderConfig===void 0)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new Kl(this.tracks.length+1,this,e,i))}addSubtitleTrack(e,t={}){if(!(e instanceof Io))throw new TypeError("source must be a SubtitleSource.");cd(t);let i={...t};return i.group??=this.defaultTrackGroup,this._addTrack(new Jl(this.tracks.length+1,this,e,i))}setMetadataTags(e){if(cm(e),this.state!=="pending")throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=e}_addTrack(e){if(this.state!=="pending")throw new Error("Cannot add track after output has been started or canceled.");if(e.source._connectedTrack)throw new Error("Source is already used for a track.");let t=this.format.getSupportedTrackCounts(),i=this.tracks.reduce((o,a)=>o+(a.type===e.type?1:0),0),r=t[e.type].max;if(i===r)throw new Error(r===0?`${this.format._name} does not support ${e.type} tracks.`:`${this.format._name} does not support more than ${r} ${e.type} track${r===1?"":"s"}.`);let s=t.total.max;if(this.tracks.length===s)throw new Error(`${this.format._name} does not support more than ${s} track${s===1?"":"s"} in total.`);if(e.isVideoTrack()){let o=this.format.getSupportedVideoCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isAudioTrack()){let o=this.format.getSupportedAudioCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}else if(e.isSubtitleTrack()){let o=this.format.getSupportedSubtitleCodecs();if(o.length===0)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(e.source._codec));if(!o.includes(e.source._codec))throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${o.map(a=>`'${a}'`).join(", ")}.`+this.format._codecUnsupportedHint(e.source._codec))}return this.tracks.push(e),e.source._connectedTrack=e,e}hasEnoughTracks(){let e=this.format.getSupportedTrackCounts();for(let i of hg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)return!1}let t=e.total.min;return!(this.tracks.length<t)}async start(){let e=this.format.getSupportedTrackCounts();for(let i of hg){let r=this.tracks.reduce((o,a)=>o+(a.type===i?1:0),0),s=e[i].min;if(r<s)throw new Error(s===e[i].max?`${this.format._name} requires exactly ${s} ${i} track${s===1?"":"s"}.`:`${this.format._name} requires at least ${s} ${i} track${s===1?"":"s"}.`)}let t=e.total.min;if(this.tracks.length<t)throw new Error(t===e.total.max?`${this.format._name} requires exactly ${t} track${t===1?"":"s"}.`:`${this.format._name} requires at least ${t} track${t===1?"":"s"}.`);if(this._cancelPromise||this.state==="canceled")throw new Error("Output has been canceled.");return this._startPromise?(ze._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";let i=this._mutex.acquire();try{try{await this._muxer.start();let r=this.tracks.map(s=>s.source._start());await Promise.all(r)}finally{(await i)()}}catch(r){throw await this.cancel(),r}})()}getMimeType(){return Promise.race([this._muxer.getMimeType(),this._canceled.promise.then(()=>{throw new Error("Output has been canceled.")})])}async cancel(){if(this._cancelPromise||this.state==="canceled")return this._cancelPromise??void 0;if(this.state==="finalized"){ze._warn("Output has already been finalized.");return}else if(this._finalizePromise)return this._finalizePromise.catch(()=>{});return this._cancelPromise=(async()=>{let e=await this._mutex.acquire();try{this.state="canceled",this._canceled.resolve();let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!0).catch(()=>{}));await Promise.all(t),this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(i=>i._close().catch(()=>{}))),this._unfinalizedTargets.clear()}finally{e()}})()}async finalize(){if(this.state==="pending")throw new Error("Cannot finalize before starting.");if(this._cancelPromise||this.state==="canceled")throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(ze._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{let e=await this._mutex.acquire();try{this.state="finalizing";let t=this.tracks.map(i=>i.source._flushOrWaitForOngoingClose(!1));if(await Promise.all(t),await this._muxer.finalize(),this._rootWriterPromise){let i=await this._rootWriterPromise;i.finalized||(await i.flush(),await i.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(t){throw this.state="canceled",this._canceled.resolve(),t}finally{this._targetsClosed=!0,await Promise.all([...this._unfinalizedTargets].map(t=>t._close().catch(()=>{}))),this._unfinalizedTargets.clear(),e()}})()}}});var fg,Ql=xe(()=>{fi();dg();No();Xh();Il();$l();fi();_l();So();Fl();fg=Symbol.for("mediabunny loaded");globalThis[fg]&&ze._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[fg]=!0});function zo(n){if(!n)throw new Error("Assertion failed.")}var mg,dd,dv,fv,pv,ud,hd,mv,gv,yv,xv,bv,_v,wv,vv,Sv,pg,yg,xg,bg=xe(()=>{Ql();Ql();mg=class gg{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let s=Math.floor(r/8),o=this.bytes[s],a=7-(r&7),l=Math.floor(t/2**(i-r-1))&1;o&=~(1<<a),o|=l<<a,this.bytes[s]=o}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new gg(this.bytes);return e.pos=this.pos,e}},dd=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],dv=[-1,1,2,3,4,5,6,8],fv=[1,2,3,4,6,7,17,19,20,21,22],pv=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new mg(n),t=ud(e),{frequencyIndex:i,sampleRate:r}=hd(e),s=e.readBits(4),o=null;s>=1&&s<=7&&(o=dv[s]);let a=t,l=!1,c=r;(t===5||t===29)&&(l=t===29,c=hd(e).sampleRate,a=ud(e),a===22&&e.skipBits(4));let u=1024,d=null;if(fv.includes(a)&&(u=e.readBits(1)?960:1024,s===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=bv(e),o=_v(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let h=e.pos;if(e.readBits(11)!==695){e.pos=h+1;continue}ud(e)===5&&e.readBits(1)&&(c=hd(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return o!==null&&o>1&&(l=!1),{objectType:t,coreObjectType:a,frequencyIndex:i,channelConfiguration:s,coreSampleRate:r,outputSampleRate:c,outputNumberOfChannels:l&&o===1?2:o,frameLength:u,programConfigElement:d}},ud=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},hd=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<dd.length?dd[e]:null}},mv=n=>{let{coreObjectType:e,frequencyIndex:t,frameLength:i}=n,{channelConfiguration:r,programConfigElement:s}=n;if(e<1||e>4)throw new Error(`AAC object type ${e} can't be stored in ADTS.`);if(t>=dd.length)throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);if(r===11||r===12){let c={isCpe:!0,tagSelect:1};s={elementInstanceTag:0,objectType:e-1,samplingFrequencyIndex:t,frontElements:[{isCpe:!1,tagSelect:0},{isCpe:!0,tagSelect:0}],sideElements:r===12?[c]:[],backElements:r===11?[c,{isCpe:!1,tagSelect:1}]:[{isCpe:!0,tagSelect:2}],lfeElementTags:[0],assocDataElementTags:[],ccElements:[],monoMixdownElementNumber:null,stereoMixdownElementNumber:null,matrixMixdown:null,comment:new Uint8Array(0)},r=0}if(r>7)throw new Error(`AAC channel configuration ${r} can't be stored in ADTS.`);if(i!==1024)throw new Error(`AAC frame length ${i} can't be stored in ADTS.`);let o=new Uint8Array(7+(s?gv(s):0)),a=new mg(o),l=e-1;return a.writeBits(12,4095),a.writeBits(1,0),a.writeBits(2,0),a.writeBits(1,1),a.writeBits(2,l),a.writeBits(4,t),a.writeBits(1,0),a.writeBits(3,r),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.writeBits(1,0),a.skipBits(13),a.writeBits(11,2047),a.writeBits(2,0),s&&(a.pos=56,a.writeBits(3,5),yv(a,s),o=o.subarray(0,a.pos/8)),{header:o,bitstream:a}},gv=n=>64+n.comment.byteLength,yv=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength},xv=(n,e)=>{if(e>=2**13)throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2**13-1} allowed).`);n.pos=30,n.writeBits(13,e)},bv=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),s=n.readBits(4),o=n.readBits(4),a=n.readBits(2),l=n.readBits(3),c=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=v=>Array.from({length:v},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),p=f(r),m=f(s),g=f(o),y=Array.from({length:a},()=>n.readBits(4)),S=Array.from({length:l},()=>n.readBits(4)),x=Array.from({length:c},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let w=n.readBits(8),A=n.bytes.slice(n.pos/8,n.pos/8+w);return n.pos+=8*w,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:p,sideElements:m,backElements:g,lfeElementTags:y,assocDataElementTags:S,ccElements:x,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:h,comment:A}},_v=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length),wv=()=>new Worker("/chimera/aac.js"),vv=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Sv=class extends as{constructor(){super(...arguments),this.worker=null,this.workerError=null,this.nextMessageId=0,this.pendingMessages=new Map,this.ctx=0,this.encoderFrameSize=0,this.sampleRate=0,this.numberOfChannels=0,this.chunkMetadata={},this.useAdts=!1,this.adtsHeaderTemplate=null,this.description=null,this.pendingBuffer=new Float32Array(2**16),this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.inFlightEncode=null}static supports(n,e){return n==="aac"&&e.numberOfChannels>=1&&e.numberOfChannels<=8&&vv.includes(e.sampleRate)&&e.bitrate!==void 0}async init(){this.worker=await wv();let n=s=>{let o=this.pendingMessages.get(s.id);zo(o!==void 0),this.pendingMessages.delete(s.id),s.success?o.resolve(s.data):o.reject(s.error)},e=s=>{this.workerError=s;for(let o of this.pendingMessages.values())o.reject(s);this.pendingMessages.clear(),this.worker?.terminate(),this.worker=null};if(this.worker.addEventListener)this.worker.addEventListener("message",s=>n(s.data)),this.worker.addEventListener("error",s=>{e(new Error(s.message||"AAC encoder worker failed to load or crashed."))});else{let s=this.worker;s.on("message",n),s.on("error",e)}zo(this.config.bitrate!==void 0),this.sampleRate=this.config.sampleRate,this.numberOfChannels=this.config.numberOfChannels;let t=await this.sendCommand({type:"init",data:{numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,bitrate:this.config.bitrate}});this.ctx=t.ctx,this.encoderFrameSize=t.frameSize;let i=new Uint8Array(t.extradata),r=this.config.aac;if(this.useAdts=r?.format==="adts",this.useAdts){let s=pv(i);this.adtsHeaderTemplate=mv(s)}this.description=this.useAdts?null:i,this.resetInternalState()}resetInternalState(){this.pendingFrames=0,this.nextSampleTimestampInSamples=null,this.chunkMetadata={decoderConfig:{codec:"mp4a.40.2",numberOfChannels:this.config.numberOfChannels,sampleRate:this.config.sampleRate,...this.description?{description:this.description}:{}}}}async encode(n){this.nextSampleTimestampInSamples===null&&(this.nextSampleTimestampInSamples=Math.round(n.timestamp*this.sampleRate));let e=this.numberOfChannels,t=n.numberOfFrames,i=n.allocationSize({format:"f32",planeIndex:0}),r=new Uint8Array(i);n.copyTo(r,{format:"f32",planeIndex:0});let s=new Float32Array(r.buffer),o=(this.pendingFrames+t)*e;if(o>this.pendingBuffer.length){let l=this.pendingBuffer.length;for(;l<o;)l*=2;let c=new Float32Array(l);c.set(this.pendingBuffer.subarray(0,this.pendingFrames*e)),this.pendingBuffer=c}this.pendingBuffer.set(s,this.pendingFrames*e),this.pendingFrames+=t;let a=0;for(;this.pendingFrames-a>=this.encoderFrameSize;)await this.encodeOneFrame(a),a+=this.encoderFrameSize;this.pendingBuffer.copyWithin(0,a*e,this.pendingFrames*e),this.pendingFrames-=a}async flush(){if(this.pendingFrames>0){let e=this.numberOfChannels,t=this.encoderFrameSize,i=this.pendingFrames*e,r=t*e;this.pendingBuffer.fill(0,i,r),this.pendingFrames=0,await this.encodeOneFrame(0)}await this.inFlightEncode,this.inFlightEncode=null;let n=await this.sendCommand({type:"flush",data:{ctx:this.ctx}});this.emitPackets(n.packets),this.resetInternalState()}close(){this.worker?.terminate()}async encodeOneFrame(n){zo(this.nextSampleTimestampInSamples!==null);let e=this.numberOfChannels,i=this.pendingBuffer.slice(n*e,(n+this.encoderFrameSize)*e).buffer,r=this.sendCommand({type:"encode",data:{ctx:this.ctx,audioData:i,timestamp:this.nextSampleTimestampInSamples}},[i]).then(o=>this.emitPackets(o.packets));r.catch(()=>{}),this.nextSampleTimestampInSamples+=this.encoderFrameSize;let s=this.inFlightEncode;this.inFlightEncode=r,await s}emitPackets(n){for(let e of n){let t=new Uint8Array(e.encodedData);if(this.useAdts){zo(this.adtsHeaderTemplate!==null);let{header:r,bitstream:s}=this.adtsHeaderTemplate,o=r.byteLength+t.byteLength;xv(s,o);let a=new Uint8Array(o);a.set(r,0),a.set(t,r.byteLength),t=a}let i=new Ht(t,"key",e.pts/this.sampleRate,e.duration/this.sampleRate);this.onPacket(i,this.chunkMetadata),this.chunkMetadata={}}}sendCommand(n,e){return new Promise((t,i)=>{if(this.workerError){i(this.workerError);return}let r=this.nextMessageId++;this.pendingMessages.set(r,{resolve:t,reject:i}),zo(this.worker),e?this.worker.postMessage({id:r,command:n},e):this.worker.postMessage({id:r,command:n})})}},pg=!1,yg=()=>{pg||(pg=!0,Oh(Sv))};xg=Symbol.for("@mediabunny/aac-encoder loaded");globalThis[xg]&&ze._error(`[WARNING]
@mediabunny/aac-encoder was loaded twice. This will likely cause the encoder not to work correctly. Check if multiple dependencies are importing different versions of @mediabunny/aac-encoder, or if something is being bundled incorrectly.`);globalThis[xg]=!0});var Av=Mg(()=>{zp();Ql();bg();self.onmessage=async({data:{params:n}})=>{try{let{frames:e,hz:t,scene:i,lines:r,title:s,artist:o,bpm:a}=n,l=e/t,c=24,u=Math.ceil(l*c),h=n.performer&&n.quality==="full"?{width:1920,height:1080,bitrate:64e5}:{width:1280,height:720,bitrate:32e5},f=await Pl("avc",h);if(!f&&!await Pl("vp9",h))throw Error("Video encoding needs a browser with WebCodecs. Try current Chrome or Safari.");let p=f?"aac":"opus",m={sampleRate:t,numberOfChannels:2,bitrate:16e4};f&&!await Dh(p,m)&&yg();let g=new OffscreenCanvas(h.width,h.height),y=await kp(g,i,r,s,o,a,n),S=new Blob,x=new Oo(new WritableStream({write({position:b,data:_}){if(b>S.size)throw Error("Unexpected gap in encoded video.");S=new Blob([S.slice(0,b),_,S.slice(b+_.length)])}}),{chunked:!0,chunkSize:4194304}),w=new ko({target:x,format:f?new vs({fastStart:!1}):new un}),A=new Ro(g,{codec:f?"avc":"vp9",bitrate:h.bitrate,keyFrameInterval:2}),v=new Po({codec:p,bitrate:m.bitrate});w.addVideoTrack(A,{frameRate:c}),w.addAudioTrack(v),await w.start();let E;for(let b=0;b<u;b++){let _=b/c,R=b%c*t/c;if(b%c===0){postMessage({message:"Animating your video \xB7 "+Math.floor(b*100/u)+"%",progress:b/u}),E=await new Promise(C=>{self.onmessage=L=>C(L.data),postMessage({offset:_*t})});let F=new tn({format:"f32",data:E,numberOfChannels:2,sampleRate:t,timestamp:_});await v.add(F),F.close()}let U=0;for(let F=R*2;F<Math.min(E.length,(R+t/c)*2);F++)U+=E[F]**2;y(_,Math.min(1,Math.sqrt(U*c/(2*t))*5),l),await A.add(_,Math.min(1/c,l-_))}postMessage({message:"Finishing your download\u2026",progress:.999}),await w.finalize(),postMessage({result:{bytes:S,ext:f?"mp4":"webm"}})}catch(e){console.error(e),postMessage({error:e.message||"Video export failed."})}}});export default Av();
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
