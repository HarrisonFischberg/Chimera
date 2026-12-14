import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {propose} from './consensus.mjs'
import {refine} from '../../chimera/refine.js'
import {arrange} from '../../chimera/arrange.js'
import {call,loadVoice} from '../../chimera/synth.js'
import assert from 'node:assert/strict'
const [dir,lane,count]=process.argv.slice(2)
const rows=JSON.parse(gunzipSync(read('chimera/library.gzdata')))
const versions=JSON.parse(read(dir+'/versions.json'))
globalThis.fetch=async url=>new Response(read('chimera/'+url))
await loadVoice(true)
const ids=['queen','bird','chop-suey','stairway','time','aerials','always',...rows.flatMap((r,i)=>r[2].length?[i]:[])]
const report=[]
for(let k=+lane;k<ids.length;k+=+count){
 const i=ids[k],song=JSON.parse(gunzipSync(read(dir+'/cache/'+i+'.gz')))
 const files=typeof i==='string'?[]:[...new Set(rows[i].slice(2).flat().map(([x,y])=>x+'_'+y))].map(p=>read(dir+'/scores/'+p))
 const {stats,plan}=propose(song,versions[i]||[],files)
 const result={i,stats}
 const base=arrange(song,song,true,1)
 assert(base.takes.length&&base.lines.length)
 if(plan)try{
  const s=refine(song,plan),full=arrange(s,s,true,1)
  assert(s!==song&&full.takes.length===base.takes.length&&full.lines.length===base.lines.length)
  assert(full.lines.every(([x,y],j)=>x<y&&y<=full.duration&&Math.abs(x-base.lines[j][0])<=.73))
  for(const [,body,,raw] of full.takes){
   let notes=[],k=0,sum=0,count=0
   function flush(){
    if(!notes.length)return
    const p=call('planSong',{notes,options:{body,bpm:60,t0:raw.t0,vibrato:raw.vibrato??12}})
    assert(p.gestures.length>0&&p.gestures.length<=4000)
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
  result.plan=plan
 }catch(e){result.reject=e.message}
 report.push(result)
 if(report.length%100===0)write(dir+'/report'+lane+'.json',JSON.stringify(report))
}
write(dir+'/report'+lane+'.json',JSON.stringify(report))
