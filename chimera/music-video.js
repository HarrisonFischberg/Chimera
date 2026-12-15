import {local} from './director.js?v=3'
import {mix as mixInstruments,inspect} from './stem-mixer.js?v=1'

function synthesize(lead,pitch,signal){
 if(!pitch?.length)throw Error('Update the Chimera Mac helper for vocal mapping.')
 return new Promise((resolve,reject)=>{
  const worker=new Worker('melody-worker.js?v=2',{type:'module'})
  const stop=()=>finish(reject,Error('Stopped'))
  function finish(cb,value){signal.removeEventListener('abort',stop);worker.terminate();cb(value)}
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>data.error?finish(reject,Error(data.error)):finish(resolve,data)
  worker.onerror=()=>finish(reject,Error('The Chimera singing engine could not process this track.'))
  const input=lead.getChannelData(0).slice()
  worker.postMessage({input,pitch},[input.buffer])
 })
}

function songLink(value){
 try{
  const url=new URL(value)
  if(url.protocol!=='https:'||url.username||url.password)return null
  if(['youtube.com','www.youtube.com','music.youtube.com','m.youtube.com','youtu.be'].includes(url.hostname))return 'youtube'
  if(/\.mp3$/i.test(url.pathname))return 'mp3'
 }catch{}
 return null
}

export async function prepareLink(url,seconds,report,signal){
 report('Separating vocals, drums, bass, guitar, piano and other instruments…')
 const form=await (await local(songLink(url),{url,seconds,melody:true,separate:true},signal)).formData()
 const stems=inspect(form.getAll('files'))
 const instruments=['drums','bass','guitar','piano','other'].map(k=>stems.get(k))
 if(instruments.some(x=>!x))throw Error('The audio helper returned an incomplete backing track.')
 const pitch=JSON.parse(form.get('pitch')||'[]')
 signal.throwIfAborted()
 const {sum:band,gain}=await mixInstruments(instruments,message=>{signal.throwIfAborted();report(message)})
 const lead=await new OfflineAudioContext(1,1,24000).decodeAudioData(await stems.get('vocals').arrayBuffer())
 signal.throwIfAborted()
 report('Singing the isolated melody with Chimera…')
 const {output,voices}=await synthesize(lead,pitch,signal)
 const hz=band.sampleRate,frames=Math.min(band.length,output.length*2,(seconds||360)*hz)
 const ctx=new OfflineAudioContext(2,frames,hz)
 const node=ctx.createBufferSource()
 node.buffer=ctx.createBuffer(1,output.length,24000)
 node.buffer.copyToChannel(output,0)
 node.connect(ctx.destination)
 node.start()
 const vocal=await ctx.startRendering()
 const mix={levels:[90,Math.min(86,gain*.9)],stems:[vocal,band]}
 const title=songLink(url)==='mp3'?new URL(url).pathname.split('/').pop().slice(0,-4):form.get('title')
 return {mix,frames,hz,scene:{voices,events:JSON.parse(form.get('events')||'[]'),programs:[0,24,32,-1]},title:title||'Imported recording',artist:'Chimera'}
}

export function setup({$,all,on,pressed,getSong,generate,isBusy}){
 const url=$('#songUrl'),create=$('#create')
 function refresh(){
  const link=on($('#useLink'))
  $('#linkBox').hidden=!link
  document.body.classList.toggle('linkMode',link)
  const valid=songLink(url.value.trim())
  $('#linkError').hidden=!link||!url.value.trim()||!!valid
  create.disabled=isBusy()||!(link?valid:getSong())
 }
 for(const group of all('.switches'))for(const button of group.querySelectorAll('button'))button.onclick=()=>{
  for(const item of group.querySelectorAll('button'))pressed(item,item===button)
  refresh()
  if(button.id==='useLink')url.focus()
 }
 url.oninput=refresh
 create.onclick=()=>generate(on($('#useLink'))?url.value.trim():'',Number($('[data-seconds][aria-pressed=true]').dataset.seconds),prepareLink)
 refresh()
 return refresh
}
