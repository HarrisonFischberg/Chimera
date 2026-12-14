// Replay only version-matched edits against the exact post-phrase-review score.
import {readFileSync as read,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {fingerprint,refine} from '../../../chimera/refine.js'
import {arrange} from '../../../chimera/arrange.js'
import {call,loadVoice} from '../../../chimera/synth.js'
const [dir]=process.argv.slice(2)
const rows=JSON.parse(gunzipSync(read('chimera/library.gzdata')))
const proposals=JSON.parse(read(dir+'/proposals.json'))
globalThis.fetch=async url=>new Response(read('chimera/'+url))
await loadVoice(true)
const report=[]
for(const [id,{pitch,timing,melodySource}] of Object.entries(proposals)){
 const s=JSON.parse(gunzipSync(read(dir+'/cache/'+id+'.gz')))
 const [title,artist,refs]=rows[id]
 assert(title===s.title&&artist===s.artist&&refs[0].length<=6)
 for(const [i,j,p,d] of pitch){
  const [old,duration]=s.voices[i][4].notes[j]
  assert(duration===d&&p!==old&&old>0&&p>=36&&p<=85)
 }
 const base=arrange(s,s,true,1)
 const item={id,title,artist}
 const plan=[fingerprint(s),timing.knots||[],pitch]
 function validate(){
  const adjusted=refine(s,plan)
  assert(adjusted!==s)
  const full=arrange(adjusted,adjusted,true,1)
  assert(full.takes.length===base.takes.length&&full.lines.length===base.lines.length)
  assert(full.events.length===base.events.length&&full.events.every(e=>Number.isFinite(e[0]+e[1])&&e[1]>0))
  assert(full.lines.every(([x,y],j)=>x<y&&y<=full.duration&&Math.abs(x-base.lines[j][0])<=(timing.source==='rock'?1.76:.231)))
  for(const [,body,,raw] of full.takes){
   let notes=[],k=0,sum=0,count=0
   function flush(){
    if(!notes.length)return
    const result=call('planSong',{notes,options:{body,bpm:60,t0:raw.t0,vibrato:raw.vibrato??12}})
    assert(result.gestures.length>0&&result.gestures.length<=4000)
    notes=[]
   }
   for(const [midi,beats] of raw.notes){
    assert(beats>0&&beats<=18)
    if(!midi){flush();continue}
    sum+=beats
    const syl=raw.syllables[k++]
    if(!syl.melisma)count++
    notes.push({midi,beats,syl})
   }
   flush()
   assert(count<4||sum/count>=.115)
  }
 }
 try{validate()}catch(e){
  if(!plan[1].length||!pitch.length){console.warn(id,e.message);continue}
  plan[1]=[]
  validate()
 }
 if(plan[1].length){
  const {knots,...metrics}=timing
  item.timing=metrics
 }
 if(pitch.length){item.melodySource=melodySource;item.notes=pitch.length}
 while(refs[0].length<6)refs[0].push(null)
 refs[0].push(plan)
 report.push(item)
}
console.log(report.length,'accepted of',Object.keys(proposals).length)
writeFileSync(dir+'/report.json',JSON.stringify(report,null,2))
writeFileSync(dir+'/library.gzdata',gzipSync(JSON.stringify(rows),{level:9}))
