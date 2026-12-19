// Plan once per export. Cuts can land on a new phrase or hold through it.
// A recurring line recalls its original location and angle like a visual refrain.
type Line = [number,number,string]
type World = 'city'|'coast'|'mountain'|'cosmos'
type Mood = 'warm'|'cold'|'dark'|'bright'
type Angle = 'wide'|'follow'|'profile'|'close'|'low'|'aerial'
type Motif = 'rockfall'|'rain'|'birds'|'lightning'|'fire'|'snow'|'hearts'|'clock'|'stars'|'flowers'|'wind'|'none'
export type Shot = {
 start:number, end:number, index:number, angle:Angle, mood:Mood, motif:Motif, world:World
}

const locations:[World,RegExp][]=[
 ['city',/\b(streets?|city|town|hometown|traffic|avenue|train|stations?|subway|bars?|windows?|houses?|stores?|neon|downtown|sidewalk|cars?|home)\b/],
 ['coast',/\b(seas?|ocean|waves?|water|shore|beach|river|tide|sail\w*|ship|islands?|swim\w*|drown\w*|waterfall|harbou?r|sands?|coast)\b/],
 ['mountain',/\b(landslide|mountains?|hills?|valley|peaks?|climb\w*|trees?|forest|woods?|meadow|fields?|leaves|countryside|wild|snow|rocky)\b/],
 ['cosmos',/\b(sky|skies|stars?|galaxy|space|void|cosmos|universe|planets?|moon\w*|heaven\w*|aerials|orbit|eternity|infinity|satellites?)\b/]
]
const motifs:[Motif,RegExp][]=[
 ['rockfall',/\b(landslide|avalanche|earthquake|tumbling rocks)\b/],
 ['lightning',/\b(lightning|thunder\w*|storm\w*|electric\w*|flash\w*)\b/],
 ['rain',/\b(rain\w*|tears?|cry|cries|crying|weep\w*|drip\w*|pouring|wet)\b/],
 ['fire',/\b(fire\w*|burn\w*|flames?|sparks?|ashes|smoke|hell|heat|inferno)\b/],
 ['birds',/\b(birds?|fly\w*|flew|wings?|doves?|eagles?|soar\w*|feathers?|ravens?|swallows?)\b/],
 ['snow',/\b(freeze|freezing|snow\w*|winter|frost\w*|ice|frozen|chill\w*)\b/],
 ['clock',/\b(clocks?|time|hour\w*|minutes?|seconds?|tick\w*|moments?|years?|midnight|late|yesterday)\b/],
 ['flowers',/\b(bloom\w*|flowers?|roses?|garden|petals?|spring|blossoms?|daisies)\b/],
 ['wind',/\b(wind|winds|breeze|blow\w*|leaves|hurricane|haze|whisper\w*)\b/],
 ['stars',/\b(stars?|sky|skies|glitter\w*|heaven\w*|moon\w*|shine|shining|lights?|galaxy|dream\w*|fantasy)\b/],
 ['hearts',/\b(love\w*|loving|hearts?|kiss\w*|darling|romance|sweetheart|honey|embrace)\b/]
]
const moods:[Mood,RegExp][]=[
 ['dark',/\b(dark\w*|black|night\w*|death|dead|die|dying|hell|blood|scared|fear|killed|suicide|pain|thunder\w*|shadows?|scars?|lonely|alone)\b/],
 ['cold',/\b(blue|cold|winter|gone|empty|tears?|rain\w*|cry\w*|leave|leaving|lost|goodbye|snow|farewell|sad\w*|sorry|missing)\b/],
 ['bright',/\b(day\w*|sun\w*|morning|rise|wake|happy|free\w*|joy|laugh\w*|dance|dancing|smile\w*|fly\w*|shine|aerials)\b/],
 ['warm',/\b(love\w*|heart\w*|home|kiss\w*|fire|remember|gold\w*|summer|hold|mama|family|dream\w*|tonight|hope)\b/]
]
function match<T>(rules:[T,RegExp][],text:string){
 return rules.find(([,pattern])=>pattern.test(text))?.[0]
}
function cues(text:string){
 const key=String(text||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 const motif=match(motifs,key)
 const world=match(locations,key)??(motif==='birds'?'coast':undefined)
 const mood=match(moods,key)
 const angle:Angle|undefined=/\b(walk\w*|run\w*|travel\w*|step\w*|dance|street\w*)\b/.test(key)?'profile':
  /\b(leave|leaving|away|goodbye|follow\w*|road|going|go|escape)\b/.test(key)?'follow':
  /\b(eyes?|look|face|kiss|breath\w*|listen|smile|love|cry|whisper)\b/.test(key)?'close':
  /\b(sky|skies|high|fly\w*|wings?|rise|stars?|heaven|aerials|birds?)\b/.test(key)?'aerial':
  /\b(fall\w*|down|ground|thunder\w*|knees?)\b/.test(key)?'low':undefined
 return {key,motif,world,mood,angle}
}

export const lyricMotif=(text:string)=>cues(text).motif??'none'

const coverage:Angle[]=['wide','follow','profile','close','low','aerial','profile','follow','low','close','wide','aerial']
const instrumental:World[]=['city','mountain','coast','cosmos']
const grades:Mood[]=['cold','warm','bright','dark']
export function planShots(lines:Line[],title:string,bpm:number,duration:number):Shot[]{
 const beats=Number.isFinite(bpm)&&bpm>0?bpm:110
 const beat=60/beats
 const bars=Math.min(6,Math.max(2.6,beat*(beats<90?4:8)))
 const song=cues(title)
 const phrases=lines.filter(([s,e,text])=>e>0&&s<duration&&e>s&&text)
  .map(([s,e,text])=>({s,e,...cues(text)})).sort((a,b)=>a.s-b.s)
 const abstract=!phrases.some(p=>p.world||p.mood||p.motif||p.angle)
 const refrain=new Map<string,Shot>()
 const shots:Shot[]=[]
 if(!Number.isFinite(duration))return shots
 let start=0,world:World=song.world??'city',entered=0,mood:Mood=song.mood??'cold',lastCue=0
 while(start<duration){
  const index=shots.length
  const previous=shots[index-1]
  const span=bars*([1,1,.75,1.25,1,.75,1,1.25][index%8])
  const goal=start+span
  // Give concrete lyric images priority over filler when phrases come rapidly.
  const cuts=phrases.filter(p=>p.s-start>=1.9&&Math.abs(p.s-goal)<bars*.44)
  const cost=(p:typeof phrases[number])=>Math.abs(p.s-goal)-(p.world||p.motif?bars*.29:0)
  let end=cuts.sort((a,b)=>cost(a)-cost(b))[0]?.s??Math.max(start+2,Math.round(goal/beat)*beat)
  if(duration-end<1.3)end=duration
  const active=phrases.filter(p=>p.s<end&&p.e>start)
  const overlap=(p:typeof phrases[number])=>Math.min(p.e,end)-Math.max(p.s,start)
  active.sort((a,b)=>overlap(b)-overlap(a))
  const lead=active[0]
  const repeat=!abstract&&lead&&lead.s>=start&&lead.key.length>7?refrain.get(lead.key):undefined
  const quiet=!lead
  const chapter=Math.floor(start/(4*bars))
  const explicit=active.find(p=>p.world)?.world
  if(explicit||repeat)lastCue=start
  const drift=quiet||abstract||start-lastCue>=bars*6
  const next=quiet?phrases.find(p=>p.s>=end&&p.s-end<bars):undefined
  const scenic=chapter===0&&song.world?song.world:instrumental[chapter%4]
  const destination=explicit??repeat?.world??next?.world??(drift?scenic:undefined)
  // Let the walk continue between lines. Travel on instrumental passages,
  // and avoid bouncing between locations on every word.
  if(destination&&destination!==world&&(index===0||start-entered>=bars*1.65)){
   world=destination
   entered=start
   lastCue=start
  }
  const hint=active.find(p=>p.motif)?.motif
  const motif=hint??repeat?.motif??(quiet&&index%3===0?song.motif:undefined)??'none'
  mood=lead?.mood??repeat?.mood??next?.mood??(drift?(chapter===0?song.mood:undefined)??grades[chapter%4]:mood)
  let angle=repeat?.angle??lead?.angle??coverage[index%coverage.length]
  if(index===0)angle='wide'
  else if(index===1&&world==='city'&&!lead?.angle)angle='profile'
  else if(start===entered&&!lead?.angle)angle='aerial'
  const nextAngle=phrases.find(p=>Math.abs(p.s-end)<.01)?.angle
  if(angle===previous?.angle||(!lead?.angle&&index>0&&angle===nextAngle)){
   const fallback=coverage.slice(index%coverage.length).concat(coverage.slice(0,index%coverage.length))
   angle=fallback.find(a=>a!==previous?.angle&&a!==nextAngle)!
  }
  const shot={start,end,index,angle,mood,motif,world}
  shots.push(shot)
  if(lead&&lead.s>=start&&!refrain.has(lead.key))refrain.set(lead.key,shot)
  start=end
 }
 return shots
}
