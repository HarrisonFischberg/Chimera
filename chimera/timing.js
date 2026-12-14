import {parseLrc} from './sources.js?v=11';
import {arrange,clock,interpolate} from './arrange.js';
// Bind each audited correction to the exact selected arrangement. Network
// fallbacks, alternate channels and changed lyrics must not inherit a warp.
export function signature(song){
 let hash=2166136261;
 const time=clock(song);
 for(const [beat,,,text] of song.voices){
  const value=Math.round(time(beat)*1000)+'/'+text;
  for(let i=0;i<value.length;i++)hash=Math.imul(hash^value.charCodeAt(i),16777619);
 }
 return hash>>>0;
}
export function retime(song,plan){
 if(!plan)return song;
 const [id,rate,delay,ref]=plan;
 if(signature(song)!==id||!(rate>=.94&&rate<=1.06&&Math.abs(delay)<=5))return song;
 const grid=song.grid.slice(),times=song.times.map(t=>t*rate);
 const origin=clock(song)(song.start)*rate-delay;
 const first=Math.min(song.band[0][0],song.voices[0][0]);
 if(origin>clock(song)(first)*rate+.0001)return song;
 if(origin<times[0]){
  grid.unshift(grid[0]-(times[0]-origin)*(grid[1]-grid[0])/(times[1]-times[0]));
  times.unshift(origin);
 }
 const start=interpolate(times,grid,origin);
 return {...song,grid,times,start,bpm:Math.round(song.bpm/rate),
  review:song.review+' Timing adjusted using LRCLIB '+ref+'.',timingRef:ref};
}

const key=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
const median=a=>a.sort((x,y)=>x-y)[a.length>>1]
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
// Match complete lines in sequence, including repeats. Never pair by index
// across releases that omit a verse or divide lines differently.
function match(a,b,prefix=false){
 function tokens(rows){
  const words=rows.map(v=>key(v[1]))
  if(!prefix)return words
  // Karaoke line breaks often differ. Compare the next 14 characters
  // across breaks, but still require a shared line onset on both sides.
  const text=words.join('')
  let i=0
  return words.map(w=>{
   const token=text.slice(i,i+14)
   i+=w.length
   return w&&token.length>=10?token:''
  })
 }
 const x=tokens(a),y=tokens(b)
 const d=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)
  d[i][j]=x[i]&&x[i]===y[j]?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1])
 const pairs=[]
 for(let i=0,j=0;i<x.length&&j<y.length;){
  if(x[i]&&x[i]===y[j])pairs.push([a[i++][0],b[j++][0]])
  else if(d[i+1][j]>=d[i][j+1])i++
  else j++
 }
 return pairs
}
export function calibrate(song,entries){
 const time=clock(song),start=time(song.start)
 const a=song.voices.map(([beat,,,line])=>[time(beat)-start,line])
 const options=[]
 for(const entry of entries){
  const b=parseLrc(entry.syncedLyrics)
  if(b.length>250)continue
  let pairs=match(a,b)
  if(pairs.length<.7*a.length){
   const anchors=match(a,b,true)
   if(anchors.length>pairs.length)pairs=anchors
  }
  if(pairs.length<Math.max(10,.55*Math.max(a.length,b.length)))continue
  const span=pairs.at(-1)[0]-pairs[0][0]
  if(span<40||span<.7*(a.at(-1)[0]-a[0][0]))continue
  const train=pairs.filter((_,i)=>i%3!==1),test=pairs.filter((_,i)=>i%3===1)
  const slopes=[]
  for(const [x,y] of train)for(const [u,v] of train)if(u-x>span*.4)slopes.push((v-y)/(u-x))
  const rate=+median(slopes).toFixed(6)
  if(!(rate>=.94&&rate<=1.06))continue
  const shift=median(train.map(([x,y])=>y-rate*x-.3))
  if(Math.abs(shift)>5)continue
  const earliest=Math.min(song.band[0][0],song.voices[0][0])
  const delay=Math.max(Math.round(shift*1000),Math.ceil((start-time(earliest))*rate*1000))/1000
  const err=([x,y],r=rate,s=delay)=>Math.abs(x*r+.3+s-y)
  const before=p=>err(p,1,0),after=p=>err(p)
  const residual=pairs.map(p=>err(p,rate,shift))
  if(median(residual)>.5||residual.filter(x=>x>1.25).length>pairs.length*.12)continue
  const old=mean(pairs.map(before)),now=mean(pairs.map(after))
  const improve=now+.12<old&&mean(test.map(after))+.08<mean(test.map(before))&&
   Math.max(...pairs.map(after))<=Math.max(...pairs.map(before))+.15&&now<.8
  options.push({id:entry.id,n:pairs.length,before:old,after:improve?now:old,
   plan:improve?[signature(song),rate,delay,entry.id]:null})
 }
 return options.sort((a,b)=>b.n-a.n||a.after-b.after)[0]
}

// A provider can revise a lyric record while retaining its ID. Fit against
// the returned cues again instead of trusting an obsolete line layout.
export function applyTiming(song,plan,lyrics){
 const cached=retime(song,plan);
 if(cached!==song||!plan||song.credit.startsWith('Studio timing'))return cached;
 const entry=lyrics.get(Number(song.credit.match(/LRCLIB (\d+)/)?.[1]));
 if(!entry)return song;
 try{
  const fit=calibrate(song,[entry]);
  if(!fit?.plan)return song;
  const adjusted=retime(song,fit.plan);
  const {takes}=arrange(adjusted,adjusted,true,1);
  if(takes.length!==song.voices.length)return song;
  for(const [,,,raw] of takes){
   let voiced=0;
   for(const [pitch,d] of raw.notes){
    if(!(d>0&&d<=18))return song;
    if(pitch)voiced+=d;
   }
   const count=raw.syllables.filter(s=>!s.melisma).length;
   if(count>=4&&voiced/count<.115)return song;
  }
  return adjusted;
 }catch{return song}
}
