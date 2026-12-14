// Run the production lookup and arrangement against pinned, offline inputs.
import {calibrate} from '../../chimera/timing.js'
import {retime} from '../../chimera/timing.js'
import {discover} from '../../chimera/discover.js'
import {arrange} from '../../chimera/arrange.js'
import {sing,call,loadVoice} from '../../chimera/synth.js'
import {readFileSync} from 'node:fs'
import {createInterface} from 'node:readline'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const read=name=>readFileSync('chimera/'+name)
const unpack=name=>JSON.parse(gunzipSync(read(name+'.gzdata')))
const index=unpack('catalog'),rows=unpack('verified')
const lyrics=JSON.parse(readFileSync(process.argv[2]+'/timed.json'))
const references=process.env.CALIBRATE?JSON.parse(readFileSync(process.argv[2]+'/refs.json')):{}

let files=new Map()
globalThis.fetch=async url=>{
 if(url.startsWith('https://lrclib.net/api/get/')){
  const entry=lyrics[url.split('/').pop()]
  if(!entry)throw Error('Missing lyric fixture')
  return Response.json(entry)
 }
 if(url.startsWith('https://'))return files.has(url)?new Response(files.get(url)):new Response('',{status:404})
 return new Response(read(url))
}
const anchor=JSON.parse(gunzipSync(read('queen.gzdata')))
const bank=read('TimGM6mb.sf2')
const engine=(await WebAssembly.instantiate(read('band.wasm'))).instance.exports
engine._initialize()
const p=engine.alloc(bank.length)
new Uint8Array(engine.memory.buffer,p,bank.length).set(bank)
if(!engine.load(p,bank.length,48000))throw Error('bank')
for(let i=0;i<16;i++)engine.setup(i,0,64)
const initial=new Uint8Array(engine.memory.buffer).slice()
function audible(events,score){
 // Reset the sampler between scores, including release tails and preset state.
 const pitched=events.filter(e=>score.programs[e[4]]>=0&&e[3]>0&&e[1]>.04)
 if(pitched.length<8)return false
 new Uint8Array(engine.memory.buffer).set(initial)
 const first=pitched[0][0]
 for(const [t,d,n,v,c] of pitched){
  if(t>first+.25)break
  engine.setup(c,score.programs[c],score.pans[c]);engine.note(c,n,v)
 }
 const ptr=engine.render(4096)
 const pcm=new Float32Array(engine.memory.buffer,ptr,8192)
 let power=0
 for(const y of pcm)power+=y*y
 return Number.isFinite(power)&&power>1e-4
}
function checkBacking(score,lead=anchor){
 const full=arrange(lead,score,true,1)
 assert(full.events.length&&Number.isFinite(full.duration)&&full.duration>2)
 assert(full.events.every(n=>Number.isFinite(n[0]+n[1]+n[2]+n[3]+n[4])))
 // An arrangement may fade in from silence.
 assert([0,.25,.5,.75].some(f=>audible(f?full.events.slice(Math.floor(full.events.length*f)):full.events,score)),'silent backing')
 return full
}
function checkVoice(score,builtin){
 const {takes,lines,duration}=checkBacking(score,score)
 assert(lines.length&&takes.length)
 if(!builtin)assert.equal(takes.length,score.voices.length)
 assert(lines.every(([t,end])=>t<end&&end<=duration))
 let sampled=false
 for(const [,body,,raw] of takes){
  let n=0,voiced=0,count=0,notes=[],gestures=0
  function flush(){
   if(!notes.length)return
   const plan=call('planSong',{notes,options:{body,bpm:60,t0:raw.t0,vibrato:raw.vibrato??12}})
   gestures+=plan.gestures.length
   notes=[]
  }
  for(const [midi,beats] of raw.notes){
   assert(Number.isFinite(midi+beats)&&beats>0&&beats<=18,'invalid duration')
   if(!midi){flush();continue}
   const syl=raw.syllables[n++]
   assert(syl,'missing syllable')
   voiced+=beats
   if(!syl.melisma)count++
   notes.push({midi,beats,syl})
   if(!sampled&&syl.nucleus&&!syl.melisma){
    const frames=[]
    const {y}=sing(body,{...raw,notes:[[midi,.25]],syllables:[syl]},frames)
    let power=0
    for(const x of y)power+=x*x
    sampled=Number.isFinite(power)&&power>.00001&&frames.length>0
   }
  }
  flush()
  assert(gestures>0&&gestures<=4000,'gesture count')
  if(!builtin)assert(count<4||voiced/count>=.10,'rushed')
 }
 assert(sampled,'silent vocal')
 return lines.length
}
for await(const line of createInterface({input:process.stdin})){
 const [i,role,payload]=JSON.parse(line)
 const result={i,role}
 try{
  const builtin=typeof i==='string'
  let song
  if(builtin){await loadVoice(true);song=unpack(i)}
  else{
   const [title,artist,vocals,bandRefs]=rows[i]
   files=new Map(payload.map(([a,b,data])=>{
    const [,root,paths]=index[a]
    return ['https://raw.githubusercontent.com/'+root+'/'+paths[b].split('/').map(encodeURIComponent).join('/'),Buffer.from(data,'base64')]
   }))
   const backing=role==='band'
   song=await discover({title,artist,refs:backing?bandRefs:vocals,bandRefs,backing},()=>{})
  }
  if(role==='band')checkBacking(song)
  else{
   {
    const ids=new Set(references[i]||[])
    const current=Number(song.credit?.match(/LRCLIB (\d+)/)?.[1])
    if(current)ids.add(current)
    result.timing=calibrate(song,Array.from(ids,id=>lyrics[id]).filter(Boolean))
    if(result.timing?.plan){
     if(builtin||song.credit?.startsWith('Studio timing')){
      result.timing.plan=null
      result.timing.after=result.timing.before
     }else{
      const adjusted=retime(song,result.timing.plan)
      try{
       assert(adjusted.timingRef)
       result.lines=checkVoice(adjusted,false)
      }catch{
       result.timing.plan=null
       result.timing.after=result.timing.before
      }
     }
    }
   }
   result.lines??=checkVoice(song,builtin)
   if(song.timingRef)result.applied=song.timingRef
  }
  result.ok=true
 }catch(e){result.error=e.message}
 console.log(JSON.stringify(result))
}
