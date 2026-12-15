// One shared clock for the phonetic score, expression and rendered mouth.
const median = a => a.sort((x,y)=>x-y)[a.length>>1] || 0
const midi = f => 69+12*Math.log2(f/440)
const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))

export function cleanPitch(raw){
 const pitch=raw.map(f=>f>=60&&f<=1000?f:0)
 for(let i=1;i<pitch.length-1;i++){
  const ref=median(raw.slice(Math.max(0,i-7),i+8).filter(f=>f>0))
  if(!ref||!pitch[i])continue
  const delta=midi(pitch[i])-midi(ref)
  if(Math.abs(Math.abs(delta)-12)<1.1)pitch[i]*=delta>0?.5:2
  else if(Math.abs(delta)>14&&Math.abs(pitch[i-1]-pitch[i+1])<12)pitch[i]=ref
 }
 return pitch
}

// Fit syllable starts jointly so a local timing correction cannot reorder words.
function align(items,pitch,level){
 // Whisper's first timestamp can include the entire instrumental intro.
 const first=items[0],last=items.at(-1)
 const low=Math.max(0,first.at-8)
 const onset=pitch.slice(low,last.end+1).findIndex(Boolean)
 if(onset<0)return true
 const left=low+onset
 let right=Math.min(last.end,pitch.length)
 while(right<pitch.length&&right<last.end+38&&pitch[right])right++
 while(right>left+5&&!pitch[right-1])right--
 const span=right-left
 const average=span/items.length
 const original=first.at
 for(const [k,item] of items.entries()){
  const position=(item.at-original)/Math.max(1,last.end-original)
  // An even-duration prior keeps a short or uncertain word from collapsing.
  item.at=Math.round(left+span*(position*.58+.42*k/items.length))
  item.width=clamp(item.width,average*.5,average*1.6)
 }
 let paths=[{i:-100,cost:0}]
 for(const item of items){
  const radius=Math.min(48,Math.max(8,Math.round(Math.max(average,item.width)*.94)))
  const next=[]
  for(let i=Math.max(0,item.at-radius);i<=Math.min(item.at+radius,pitch.length-4);i++){
   let best
   for(const path of paths){
    if(i-path.i<Math.max(4,Math.min(12,average*.37))||i>right-4)continue
    const loss=path.width==null?0:path.cost+1.4*((i-path.i-(.5*path.width+.5*average))/(average+5))**2
    if(!best||loss<best.cost)best={prev:path,cost:loss}
   }
   if(!best)continue
   const before=pitch[i-7],after=pitch[i+6]
   const edge=after?before?Math.min(1,Math.abs(midi(before)-midi(after))/2):1:0
   const attack=clamp((level[i+3]||0)-(level[i-4]||0),0,1)
   next.push({...best,i,width:item.width,cost:best.cost+1.1*((i-item.at)/radius)**2-1.45*edge-.7*attack+(after?0:1)+(pitch[i]?0:.32)})
  }
  if(!next.length)return false
  paths=next
 }
 let best=paths.sort((a,b)=>a.cost-b.cost)[0]
 for(let k=items.length-1;k>=0;k--){items[k].at=best.i;best=best.prev}
 return true
}

function phrase(items,pitch,level,body,role){
 const first=items[0].at,last=items.at(-1)
 let end=Math.min(pitch.length,Math.max(last.at+6,last.end))
 while(end<pitch.length&&end<last.end+35&&pitch[end])end++
 while(end>last.at+7&&!pitch[end-1])end--
 const start=first-16,notes=[],syllables=[],curve=[]
 const center=median(pitch.slice(first,end).filter(Boolean))
 if(!center)return null
 for(let j=0;j<items.length;j++){
  const {at,syl}=items[j],stop=items[j+1]?.at??end
  const values=pitch.slice(at,stop).filter(Boolean)
  notes.push([midi(median(values)||center),(stop-at)/100])
  syllables.push({...syl,phraseEnd:j===items.length-1,onsetShare:.48})
 }
 for(let i=first;i<end;i+=2){
  const f=median(pitch.slice(i,i+3).filter(Boolean))
  if(f)curve.push([(i-start)/100-.025,f])
 }
 const score={notes,syllables,t0:.16,curve,vibrato:0,energy:level.slice(Math.max(0,start),end),energyOffset:Math.max(0,-start)}
 return [start/100,body,role,score]
}

export function plan({pitch:raw,level,words,harmony},pronounce){
 const pitch=cleanPitch(raw)
 const takes=[],lines=[],items=[]
 const body=median(pitch.filter(Boolean))>=285?'female':'male'
 for(const [begin,end,text] of words){
  const clean=text.normalize('NFKD').replace(/[’‘]/g,"'").replace(/[^a-zA-Z' ]/g,' ').trim()
  if(!/[a-z]/i.test(clean)||end<=begin)continue
  const parts=pronounce(clean)
  if(!parts.length)continue
  // A transcription can include a breath or instrumental break in the next word.
  // Keep its consonant attack, but never stretch a vowel across that break.
  let start=Math.round(begin*100)
  const stop=Math.min(pitch.length,Math.round(end*100))
  const voiced=pitch.slice(start,stop).findIndex(Boolean)
  if(voiced>=24)start+=voiced-5
  if(stop<=start)continue
  const width=(stop-start)/parts.length
  parts.forEach((syl,k)=>items.push({at:Math.round(start+k*width),width,
   end:Math.round(start+(k+1)*width),syl,text:k?'':text}))
 }
 function add(group){
  if(!group.length||!pitch.slice(group[0].at,group.at(-1).end).some(Boolean))return
  if(!align(group,pitch,level))throw Error('Too many syllables for this phrase. Review the detected words.')
  const lead=phrase(group,pitch,level,body,'lead')
  if(!lead)return
  takes.push(lead)
  lines.push([group[0].at/100,group.at(-1).end/100,group.map(s=>s.text).filter(Boolean).join(' ')])
  // Only sing a second part where a stable, distinct series was measured.
  let run=[]
  function flush(){
   if(!run.length)return
   const high=phrase(run,harmony,level,median(harmony.slice(run[0].at,run.at(-1).end).filter(Boolean))>=285?'female':'male','harmony')
   if(high)takes.push(high)
   run=[]
  }
  for(const item of group){
   const f=harmony.slice(item.at,item.end)
   if(f.length&&f.filter(Boolean).length>=.72*f.length)run.push(item)
   else flush()
  }
  flush()
 }
 let group=[]
 for(const item of items){
  const prev=group.at(-1)
  if(prev&&(item.at-prev.end>18||item.at-group[0].at>950||group.length>=42)) {
   add(group);group=[]
  }
  group.push(item)
 }
 add(group)
 return {takes,lines}
}
