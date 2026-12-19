// Beat-domain arrangement, ported from the original local Chimera Studio.
export const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const wrap=n=>mod(n+6,12)-6;
const mod=(n,k)=>((n%k)+k)%k;
export function lower(values,n){
 let a=0,b=values.length;
 while(a<b){const m=(a+b)>>>1;if(values[m]<n)a=m+1;else b=m}
 return a;
}
export function interpolate(x,y,n){
 const i=lower(x,n);
 if(!i)return y[0];
 if(i===x.length)return y[i-1];
 return y[i-1]+(y[i]-y[i-1])*(n-x[i-1])/(x[i]-x[i-1]);
}
export const clock=s=>x=>interpolate(s.grid,s.times,x);
function harmony(s){
 const hist=new Map(), chords=new Map();
 for(const [t,d,p,v,c] of s.band){
  if(s.programs[c]<0)continue;
  const b=t-s.anchor+.06;
  for(let k=Math.floor(b/2);k<Math.ceil((b+Math.min(d,8))/2);k++){
   if(!hist.has(k))hist.set(k,new Float64Array(12));
   hist.get(k)[p%12]+=(Math.min(b+d,2*k+2)-Math.max(2*k,b))*(v/100)**.6*(p<49?2.2:1);
  }
 }
 let last=[s.key,0];
 for(const [k,h] of hist){
  let best=-Infinity, pick=last;
  const sum=h.reduce((a,b)=>a+b);
  for(let r=0;r<12;r++)for(let m=0;m<2;m++){
   const fit=h[r]*1.22+h[(r+7)%12]*.88+h[(r+4-m)%12]+.16*h[(r+10)%12]+(r===last[0]&&m===last[1]?.05*sum:0);
   if(fit>best){pick=[r,m];best=fit}
  }
  chords.set(k,last=pick);
 }
 if(s.id==='bird')for(let k=-32;k<428;k++){
  const b=2*k+64;
  let cycle=[[7,0],[2,0],[4,1],[4,1],[5,0],[0,0],[2,0],[2,0]];
  if((b>=128&&b<152)||(b>=248&&b<280))cycle=cycle.slice(-4);
  if(b>=280)cycle=[[7,0],[7,0],[10,0],[10,0],[0,0],[0,0],[0,0],[0,0]];
  chords.set(k,cycle[(b-(b>=152?152:0))/2%cycle.length]);
 }
 if(s.id==='queen')for(const base of [0,36]){
  let k=base;
  for(const [r,m,n] of [[10,0,2],[7,1,2],[0,1,3],[5,0,1],[10,0,2],[7,1,2],[0,1,2],[5,0,2],[3,0,2],[0,1,2]]){
   for(let j=0;j<n;j++)chords.set(k++,[r,m]);
  }
 }
 return x=>chords.get(Math.floor((x-s.anchor+.07)/2))||[s.key,0];
}
function voiceLead(p,[r,m],[s,n],shift){
 const target=p+wrap(s+shift-r)+(mod(p-r,12)===4-m?m-n:0);
 if(p>=48)return clamp(target,30,105);
 let bass=27+mod(target-27,12);
 if(bass+12<52 && Math.abs(p-bass-12)<Math.abs(p-bass))bass+=12;
 return bass;
}
export function arrange(a,b,whole,speed){
 const single=a.id===b.id,ca=clock(a),cb=clock(b);
 const start=whole?a.start:Math.max(a.start,a.anchor-2);
 let end=a.end;
 const shift=single?0:wrap(b.key-a.key);
 const ratio=single?1:2**clamp(Math.round(Math.log2(b.bpm/a.bpm)),-1,1);
 const bars=[];
 let seconds,light,dark;
 if(single){
  seconds=x=>(ca(x)-ca(start))/speed+.3;
  bars.push([start,end,start]);
 }else{
  light=harmony(a);dark=harmony(b);
  const low=Math.ceil((b.start-b.anchor)/4),high=Math.floor((b.end-b.anchor)/4);
  const bar=i=>b.anchor+4*(low<=i&&i<high?i:mod(i,Math.max(1,high)));
  const xx=[],yy=[];
  let total=0;
  for(let i=Math.floor((start-a.anchor)*ratio/4);i<Math.ceil((end-a.anchor)*ratio/4);i++){
   const u=a.anchor+i*4/ratio, w=u+4/ratio;
   let v=bar(i);
   if(b.id==='queen'&&v<64)v=bar(mod(i,16));
   if(b.id==='bird'&&v<28)v=bar(mod(i,8));
   if(a.id==='bird'&&b.id==='queen'&&u>=280)v=u<312?185+u-280:u<860?385.5+(u-312)%144:541+u-860;
   bars.push([u,w,v]);
   const src=Math.max(.01,ca(w)-ca(u)),dst=Math.max(.01,cb(v+4)-cb(v)),len=clamp(dst,src*.77,src*1.28);
   for(let j=0;j<16;j++){
    xx.push(u+(w-u)*j/16);
    yy.push(total+len*(cb(v+j/4)-cb(v))/dst);
   }
   total+=len;
  }
  xx.push(bars.at(-1)[1]);yy.push(total);
  const offset=interpolate(xx,yy,start);
  seconds=x=>(interpolate(xx,yy,x)-offset)/speed+.3;
 }
 // Find the beat at 30 seconds after tempo changes and mix retiming.
 if(!whole&&seconds(end)>30){
  let lo=start,hi=end;
  for(let i=0;i<36;i++){
   const mid=(lo+hi)/2;
   if(seconds(mid)<30)lo=mid;else hi=mid;
  }
  end=hi;
 }
 const duration=whole?seconds(end)+.15:Math.min(30,seconds(end)+.15);
 if(!(duration>2&&duration<780))throw Error('Choose a shorter score or increase the tempo.');
 const takes=[],lyrics=[];
 for(const [onset,body,role,line,raw] of a.voices){
  if(onset<start-.12||onset>=end-(whole?0:.2))continue;
  let x=onset;
  const notes=raw.notes.map(([p,d])=>{
   const dur=Math.max(.045,seconds(x+d)-seconds(x));
   x+=d;return [p>0?p+shift:0,dur];
  });
  if(!whole&&seconds(onset)>=duration)continue;
  const take=[seconds(onset)-raw.t0,body,role,{...raw,notes}];
  takes.push(take);
  if(['lead','reply','high'].includes(role))lyrics.push({take,line:[seconds(onset),Math.min(duration,seconds(x)),line]});
 }
 const starts=b.band.map(n=>n[0]),events=[];
 for(const [u,w,v] of bars){
  if(u>=end)break;
  const lo=v+Math.max(0,start-u)*ratio,hi=v+(Math.min(end,w)-u)*ratio;
  for(let i=lower(starts,lo-.028);i<starts.length&&starts[i]<hi-.028;i++){
   let [t,d,p,vel,c,bend]=b.band[i];
   const beat=u+(t-v)/ratio,at=seconds(beat);
   if(!single&&b.programs[c]>=0){
    p=voiceLead(p,dark(t),light(beat),shift);
    if(b.id==='bird'&&c>=3&&c<=5&&beat<280)vel=Math.round(vel*.65);
   }
   events.push([Math.max(0,at),Math.max(.035,seconds(Math.min(end,beat+d/ratio))-at),p,vel,c,bend]);
   if(events.length>120000)throw Error('This arrangement is too dense. Try a shorter one.');
  }
 }
 if(!takes.length||!events.length)throw Error('This section lacks a voice or backing. Try a full render or another song.');
 // Sort the take and its displayed lyric together, including simultaneous replies.
 lyrics.sort((a,b)=>a.line[0]-b.line[0]);
 return {duration,shift,bpm:240/(seconds(a.anchor+4)-seconds(a.anchor)),
  key:'C D♭ D E♭ E F G♭ G A♭ A B♭ B'.split(' ')[mod(a.key+shift,12)],takes,events,lines:lyrics.map(l=>l.line),lyricTakes:lyrics.map(l=>l.take)};
}
