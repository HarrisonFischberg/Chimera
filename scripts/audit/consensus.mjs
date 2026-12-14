// Guarded edits. No new lyric text or audio is written to the public index.
import {clock,interpolate} from '../../chimera/arrange.js'
import {parseLrc} from '../../chimera/sources.js'
import {fingerprint} from '../../chimera/refine.js'
import {midi} from '../../chimera/discover.js'
const key=t=>t.toLowerCase().replace(/[^a-z0-9]/g,'')
const median=a=>a.sort((a,b)=>a-b)[a.length>>1]
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
// Match unique lines or repeated phrases with an unambiguous close onset.
function timing(s,versions,stats){
 const time=clock(s),base=time(s.start),a=s.voices.map(([b,,,t])=>[time(b),key(t)])
 const runs=[],seen=new Set()
 for(const [id,d,text] of versions){
  const cues=parseLrc(text)
  if(Math.abs(d-time(s.end)+base)>Math.max(15,d*.12))continue
  const pairs=[]
  let prev=-1
  for(const [x,word] of a){
   if(word.length<4)continue
   const hit=cues.filter(([t,w])=>t>prev&&word===key(w)&&Math.abs(t-(x-base+.3))<2.5)
   if(hit.length!==1)continue
   prev=hit[0][0];pairs.push([x,prev-(x-base+.3)])
  }
  if(pairs.length<Math.max(15,.58*a.length)||pairs.at(-1)[0]-pairs[0][0]<65)continue
  const signature=pairs.map(([x,y])=>Math.round((x+y)*20)).join(',')
  if(seen.has(signature))continue
  seen.add(signature)
  if(mean(pairs.map(p=>Math.abs(p[1])))<.85)runs.push(pairs)
 }
 stats.references=runs.length
 if(!runs.length||s.credit?.startsWith('Studio timing'))return []
 // Hold out every third cue from each release by score position.
 const held=new Set(a.filter((_,i)=>i%3===1).map(p=>p[0]))
 const pairs=runs.flat(),train=pairs.filter(p=>!held.has(p[0]))
 const X=[base],Y=[0]
 for(let x=base+12;x<time(s.end);x+=12){
  const nearby=train.filter(p=>Math.abs(p[0]-x)<17)
  const errors=nearby.map(p=>p[1])
  if(new Set(nearby.map(p=>p[0])).size<4)continue
  const m=median(errors)
  if(median(errors.map(v=>Math.abs(v-m)))>.29)continue
  const limit=.027*(x-X.at(-1))
  Y.push(+Math.max(-.72,Y.at(-1)-limit,Math.min(.72,Y.at(-1)+limit,m*.88)).toFixed(4))
  X.push(x)
 }
 if(X.length<4)return []
 const gain=p=>Math.abs(p[1])-Math.abs(p[1]-interpolate(X,Y,p[0]))
 const test=pairs.filter(p=>held.has(p[0]))
 if(test.length<5||mean(test.map(gain))<.055||mean(pairs.map(gain))<.085||
    runs.some(run=>mean(run.map(gain))<.025)||pairs.some(p=>gain(p)<-.42))return []
 stats.before=mean(test.map(p=>Math.abs(p[1])))
 stats.after=stats.before-mean(test.map(gain))
 return X.map((x,i)=>[x,Y[i]])
}
function tracks(files){
 const out=[]
 for(const bytes of files){
  try{
   const s=midi(bytes),list=[]
   for(const t of s.stats){
    if(t.monophony<.93||t.count<30||t.medianPitch<47)continue
    if(!/voic|voc|melod|sing|gesang|chant|lead/i.test(t.track)&&!(t.program>=52&&t.program<=54))continue
    list.push(s.tracks[t.channel].map(n=>n[2]))
   }
   if(list.length)out.push(list)
  }catch{}
 }
 return out
}
// Compare the three notes on each side, normalized for transposition.
// One vote per source file, and no vote if its contexts disagree.
function votes(context,alternates){
 const result=[]
 for(const file of alternates){
  const candidates=new Set()
  for(const seq of file)for(let i=3;i<seq.length-3;i++){
   const shift=context[0]-seq[i-3]
   if([1,2,4,5,6].every(j=>seq[i-3+j]+shift===context[j]))candidates.add(seq[i]+shift)
  }
  if(candidates.size===1)result.push([...candidates][0])
 }
 return result
}
export function propose(s,versions,files){
 const stats={files:files.length,notes:0,short:0,rushed:0,pitch:0,redistributed:0}
 let knots=timing(s,versions,stats)
 const time=clock(s),edits=[],fast=[]
 const alternates=files.length>1?tracks(files):[]
 stats.melodies=alternates.length
 const lines=s.voices.map(([beat,,role,text,raw])=>{
  let b=beat,k=0
  const notes=[]
  for(const [j,[p,d]] of raw.notes.entries()){
   const seconds=time(b+d)-time(b)
   if(p)notes.push({j,p,d,b,seconds,attack:!raw.syllables[k++]?.melisma})
   b+=d
  }
  return {notes,key:role+'/'+key(text)}
 })
 for(const [i,line] of lines.entries()){
  const {notes}=line
  stats.notes+=notes.length
  const attacks=notes.filter(n=>n.attack)
  const voiced=notes.reduce((x,n)=>x+n.seconds,0)
  if(attacks.length>=4&&voiced/attacks.length<.115){
   stats.rushed++
   const first=time(notes[0].b),last=time(notes.at(-1).b+notes.at(-1).d)
   fast.push([first,last,.116*attacks.length/voiced-1])
  }
  const repeats=lines.filter(l=>l!==line&&l.key===line.key&&l.notes.length===notes.length)
  const used=new Set()
  for(const [k,n] of notes.entries()){
   const {p,d,j,seconds}=n
   if(n.attack&&seconds<.085)stats.short++
   if(used.has(j))continue
   const next=notes[k+1],prev=notes[k-1]
   // A subdivided unison sometimes gives one syllable only a few frames.
   // Borrow from its sustained neighbor, preserving pitch and total beats.
   if(n.attack&&seconds<.085&&next?.p===p&&next.j===j+1&&next.seconds>.25&&seconds>.02){
    const delta=Math.min(d*(.105/seconds-1),next.d*.28)
    if(delta>0){
     edits.push([i,j,p,d+delta],[i,j+1,p,next.d-delta])
     used.add(j+1);stats.redistributed++;continue
    }
   }
   if(n.attack&&seconds<.085&&seconds>.02&&prev?.p===p&&prev.j===j-1&&prev.seconds>.25&&!edits.some(([a,b])=>a===i&&b===j-1)){
    const delta=Math.min(d*(.105/seconds-1),prev.d*.28)
    edits.push([i,j-1,p,prev.d-delta],[i,j,p,d+delta]);stats.redistributed++;continue
   }
   if(!prev||!next||Math.min(Math.abs(prev.p-p),Math.abs(next.p-p))<5||Math.abs(prev.p-next.p)>5)continue
   const same=repeats.filter(l=>notes.every((v,m)=>m===k||Math.abs(m-k)>4||v.p===l.notes[m].p))
   const support=same.map(l=>l.notes[k].p)
   const other=k>=3&&k+3<notes.length?votes(notes.slice(k-3,k+4).map(v=>v.p),alternates):[]
   const evidence=[...support,...other]
   if(!evidence.length||new Set(evidence).size!==1||notes.length<6)continue
   if(evidence.length===1&&(Math.abs(evidence[0]-p)!==12||seconds>.32||Math.min(Math.abs(prev.p-p),Math.abs(next.p-p))<10))continue
   const q=evidence[0]
   if(q===p||q<36||q>85||Math.abs(prev.p-q)>5||Math.abs(next.p-q)>5)continue
   if(Math.abs(q-p)!==12&&other.length<2)continue
   edits.push([i,j,q,d]);stats.pitch++
  }
 }
 // Only small stretches of marginally compressed phrases. Recover the
 // original clock gradually between phrases, never inside another fast line.
 if(fast.length&&!knots.length&&fast.every(r=>r[2]<=.045)){
  let cursor=time(s.start),offset=0
  const bends=[[cursor,0]]
  for(const [from,to,rate] of fast){
   if(from<cursor){bends.length=0;break}
   if(offset>0&&cursor+offset/.015<from)bends.push([cursor+offset/.015,0])
   offset=Math.max(0,offset-.015*(from-cursor))
   if(from!==cursor)bends.push([from,offset])
   offset+=(to-from)*rate
   bends.push([to,offset])
   cursor=to
  }
  if(bends.length&&bends.every(p=>p[1]<.15)){
   bends.push([cursor+offset/.015,0])
   knots=bends
  }
 }
 return {stats,plan:edits.length||knots.length?[fingerprint(s),knots,edits]:null}
}
