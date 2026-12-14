import {midi,identify,finish,instrumental} from '../../chimera/discover.js'
import {arrange} from '../../chimera/arrange.js'
import {keyOf} from '../../chimera/transcription.js'
import {parseLrc} from '../../chimera/sources.js'
import {loadVoice,sing,call} from '../../chimera/synth.js'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {createInterface} from 'node:readline'
import {gunzipSync} from 'node:zlib'
const read=name=>readFileSync('chimera/'+name)
globalThis.fetch=async name=>new Response(read(name))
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
function fingerprint(score){
 const notes=score.tracks.flat().sort((a,b)=>a[0]-b[0]||a[2]-b[2])
 const bytes=Buffer.allocUnsafe(notes.length*5),start=notes[0][0]
 for(const [j,n] of notes.entries()){
  bytes.writeUInt32LE(Math.round((n[0]-start)*48),5*j)
  bytes[5*j+4]=n[2]
 }
 return createHash('sha256').update(bytes).digest('hex').slice(0,24)
}
let dictionary
const pass=process.argv[2]
if(pass==='voice')await loadVoice(true)
for await(const line of createInterface({input:process.stdin})){
 const [id,bytes,extra]=JSON.parse(line)
 const row={id}
 try{
  const s=midi(new Uint8Array(Buffer.from(bytes,'base64')))
  if(pass==='scan'){
   row.duration=Math.round(s.duration)
   row.hash=fingerprint(s)
   row.embedded=s.embedded?.length||0
   row.tracks=s.stats.length
   row.lead=s.stats.some(t=>/vocal|melody|sing/i.test(t.track))
   const b=instrumental(s,'','','',[])
   const pitched=b.band.filter(n=>n[4]!==9)
   if(s.duration>=30&&pitched.length>=40&&pitched.at(-1)[0]-pitched[0][0]>=24){
    const preview=arrange(anchor,b,false,1)
    row.band=audible(preview.events,b)
   }
  }else{
   await verifyVoice(row,s,extra)
  }
 }catch(e){row.error=String(e.message||e).slice(0,90)}
 console.log(JSON.stringify(row))
}
async function verifyVoice(row,s,extra){
 dictionary??=new Set(gunzipSync(read('cmu.gzdata')).toString().split('\n').map(v=>v.split('\t')[0]))
 const versions=[]
 if(s.embedded)versions.push({lines:s.embedded,id:0})
 if(extra?.id&&Math.abs(extra.duration-s.duration)<=extra.duration*.32){
  versions.push({lines:parseLrc(extra.syncedLyrics),id:extra.id})
 }
 const c=identify(s),lead=s.stats.find(t=>t.channel===c)
 if(lead.monophony<.69||lead.medianPitch<43||lead.count<28)throw Error('No clear melody')
 for(const verse of versions){
  try{
   const words=verse.lines.map(x=>x[1]).join(' ').toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]
   if(verse.lines.length<4||verse.lines.length>200||words.length<22||
    words.filter(w=>dictionary.has(w)).length<.72*words.length||
    !words.some(w=>['the','you','your','and','my','of','with','me','love','that','i'].includes(w)))throw Error('No reliable English words')
   const a=finish(s,c,keyOf(s.tracks[c]),verse,'','','')
   const demo=arrange(a,a,false,1),full=arrange(a,a,true,1)
   if(demo.duration<20||!audible(demo.events,a)||!audible(arrange(a,anchor,false,1).events,anchor))throw Error('No backing in preview')
   const phrase=demo.takes.find(([t,,,raw])=>t>=-.2&&t<demo.duration-1&&raw.notes.length>=2)
   if(!phrase)throw Error('No preview phrase')
   for(const [t,body,,raw] of full.takes){
    const notes=raw.notes.map(([midi,beats],i)=>({midi,beats,syl:raw.syllables[i]}))
    if(notes.length>120||notes.some(n=>!Number.isFinite(n.beats)||n.beats>18))throw Error('Unusable phrase')
    const {gestures}=call('planSong',{notes,options:{body,bpm:60,t0:raw.t0,vibrato:raw.vibrato}})
    if(!gestures.length||gestures.length>4000)throw Error('Unusable gestures')
   }
   const [,body,,raw]=phrase
   const {y}=sing(body,{...raw,notes:[[raw.notes[0][0],.22]]})
   let power=0
   for(const x of y)power+=x*x
   if(!Number.isFinite(power)||power<.00001)throw Error('No synthesized audio')
   row.lyric=verse.id;row.channel=c;row.lines=verse.lines.length
   delete row.error
   return
  }catch(e){row.error=String(e.message||e).slice(0,90)}
 }
 row.error??='Unmatched lyrics'
}
