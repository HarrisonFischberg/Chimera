// Precompute the edit at 24 fps so the encoder never has to rescan the score.
type Scene={
 events:[number,number,number,number,number,unknown[]?][]
 programs:number[]
 voices:{t:number,frames:Float32Array[]}[]
}
type Line=[number,number,string]
type Subject='vocal'|'choir'|'piano'|'guitar'|'drums'|'duel'|'abstract'
const sets=['arena','tunnel','cathedral','eclipse'] as const
const clamp=(x:number)=>Math.min(1,Math.max(0,x))
const fps=24

export function concertPlan(scene:Scene,lines:Line[],title:string,bpm:number,duration:number){
 const length=Math.max(1,Math.ceil(duration*fps))
 const channel=()=>new Float32Array(length)
 const kick=channel(),snare=channel(),voice=channel(),accents=channel()
 const period=60/(bpm>0&&Number.isFinite(bpm)?bpm:110)
 const bar=Math.min(4.8,Math.max(2.1,period*(period<.53?8:4)))
 const hits=scene.events.filter(e=>e[0]<duration).sort((a,b)=>a[0]-b[0])
 const seed=Array.from(title).reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7)
 let phaseX=0,phaseY=0
 for(const [t,,pitch,v,id] of hits){
  const drum=scene.programs[id]<0
  const target=drum&&([35,36].includes(pitch)?kick:[37,38,39,40].includes(pitch)?snare:null)
  const idx=Math.max(0,Math.round(t*fps)),strength=clamp(v/112)
  const weight=target===kick?3:target===snare?2:1
  if(idx<length)accents[idx]+=strength*weight
  // Derive the pulse offset from the first bars, including count-ins and pickups.
  if(t<16){
   phaseX+=Math.cos(t*2*Math.PI/period)*weight
   phaseY+=Math.sin(t*2*Math.PI/period)*weight
  }
  if(target)for(let j=0;j<12&&idx+j<length;j++)
   target[idx+j]=Math.max(target[idx+j],strength*Math.exp(-j*(target===kick?.32:.47)))
 }
 const offset=Math.atan2(phaseY,phaseX)/(Math.PI*2)
 const starts=channel(),hooks=channel(),sung=channel()
 const keys=lines.map(l=>String(l[2]||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim())
 const repeats=new Set(keys.filter((k,i)=>k.length>=5&&keys.indexOf(k)!==i))
 lines.forEach(([a,b],i)=>{
  if(b<=0||a>=duration)return
  const left=Math.max(0,Math.round(a*fps)),right=Math.min(length,Math.ceil(b*fps))
  starts[left]=1
  for(let j=left;j<right;j++){
   sung[j]++
   if(repeats.has(keys[i]))hooks[j]=1
  }
 })
 for(const {t,frames} of scene.voices){
  const start=Math.round(t*fps)
  for(let i=0;i<frames.length;i++){
   const j=start+i
   if(j<0||j>=length)continue
   // The seventh telemetry scalar is the synthesized vocal RMS.
   voice[j]=Math.max(voice[j],clamp(Math.sqrt(Math.max(0,frames[i][6]||0)*48)))
  }
 }
 for(let i=0;i<length;i++){
  if(!scene.voices.length)voice[i]=clamp(sung[i])
  if(i)voice[i]=Math.max(voice[i],voice[i-1]*.72)
 }
 type Shot={start:number,end:number,index:number,set:typeof sets[number],hue:number,angle:number,subject:Subject,accompaniment:Subject|null}
 const shots:Shot[]=[]
 let a=0,first=0,chapter=0,chapterStart=0,lastHook=false,lastVocals=false
 while(a<length){
  const index=shots.length,prev=shots[index-1]
  const start=a/fps
  // A fill in a dense passage can cut in half a bar. Let sparse introductions breathe.
  const pace=[1,1,.75,1.25,1,.75,1,.5][(index+seed)%8]
  const goal=Math.max(1.55,bar*pace)
  let best=-Infinity,b=length
  for(let j=a+Math.round(Math.max(1.35,goal*.58)*fps);j<Math.min(length,a+Math.ceil(goal*1.4*fps));j++){
   const beat=j/fps/period-offset
   const score=starts[j]*1.45+Math.min(1,accents[j]/5)+.29*Math.cos(2*Math.PI*beat)
     -1.9*Math.abs((j-a)/fps-goal)/goal
   if(score>best){best=score;b=j}
  }
  if(length-b<fps)b=length
  const end=Math.min(duration,b/fps)
  let lead=0,repeat=0,overlap=0
  for(let j=a;j<b;j++){
   if(sung[j]||voice[j]>.15)lead++
   repeat+=hooks[j]
   if(sung[j]>1)overlap++
  }
  const hasVocals=lead>(b-a)*.26||lead>fps*.91
  const hook=repeat>(b-a)*.3
  if(start-chapterStart>=bar*4||((hook!==lastHook||hasVocals!==lastVocals)&&start-chapterStart>=bar*1.6)){
   chapter++;chapterStart=start
  }
  lastHook=hook;lastVocals=hasVocals
  // Evaluate the instruments in this shot, retaining notes sustained across a cut.
  while(first<hits.length&&hits[first][0]+hits[first][1]<=start)first++
  let guitar=0,bass=0,drums=0,piano=0
  for(let i=first;i<hits.length&&hits[i][0]<end;i++){
   const [on,d,,v,c,bend]=hits[i],program=scene.programs[c]
   if(on+d<=start||!v)continue
   const weight=v/100*(on<start?.35:1)
   if(program<0)drums+=weight
   else if(program>=24&&program<32)guitar+=weight*(bend?.length?3:1)
   else if(program>=32&&program<40)bass+=weight
   else piano+=weight
  }
  const choices:[Subject,number][]=[['guitar',guitar],['piano',piano],['drums',drums*.52],
   ['duel',guitar&&bass?Math.sqrt(guitar*bass)*1.8:0]]
  const rank=choices.map(([name,value],i)=>({
   name,score:Math.sqrt(value)*(prev?.subject===name?.18:1)*((seed+index)%4===i?2:1)
  })).sort((a,b)=>b.score-a.score)
  let subject:Subject=rank[0].score?rank[0].name:'abstract'
  if(hasVocals||(!rank[0].score&&lead)){
   subject=prev?.subject!=='choir'&&(overlap>4||hook&&index%2===1||index%7===2)?'choir':'vocal'
  }
  const angle=(seed+index*5+Math.floor(index/6)*3)%6
  const set=sets[((hook?seed+2:seed+chapter)%4)]
  const accompaniment=subject==='vocal'&&index%5===4&&rank[0].score>0?rank[0].name:null
  shots.push({start,end,index,set,accompaniment,hue:(seed+chapter*53+(hook?116:0))%360,angle,subject})
  a=b
 }
 let cursor=0
 return (t:number,energy:number)=>{
  while(cursor+1<shots.length&&t>=shots[cursor].end)cursor++
  while(cursor>0&&t<shots[cursor].start)cursor--
  const shot=shots[cursor],i=Math.max(0,Math.min(length-1,Math.floor(t*fps)))
  return {...shot,t,energy,beat:t/period-offset,u:clamp((t-shot.start)/(shot.end-shot.start||1)),
   kick:kick[i],snare:snare[i],voice:voice[i]}
 }
}
