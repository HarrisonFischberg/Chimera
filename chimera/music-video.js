import {convertVocal,sequence} from './cast-api.js?v=9'
import {local} from './director.js?v=2'
import {mix,inspect} from './stem-mixer.js?v=1'

const base='http://127.0.0.1:8188/chimera'
const key='chimera.pod.movie'
const voices=['Donald Trump','Freddie Mercury','Morgan Freeman','Snoop Dogg','Bob Ross']
const habitats={
 Lion:'golden savanna dotted with acacia trees',Giraffe:'sunset acacia woodland',
 Tiger:'rainy bamboo forest',Panda:'misty bamboo forest',Koala:'eucalyptus grove',
 Otter:'river winding through pine woods',Horse:'wooded valley beside a meadow',
 Cow:'clearing by an oak pasture',Goat:'alpine forest trail',Sheep:'hillside woodland'
}

export function direct(sound,animal,reference,cues){
 const data=sound.getChannelData(0),span=5*sound.sampleRate
 const levels=Array.from({length:Math.ceil(sound.duration/5)},(_,i)=>{
  let sum=0,n=0
  for(let j=i*span;j<Math.min(data.length,(i+1)*span);j+=17){sum+=data[j]**2;n++}
  return Math.sqrt(sum/Math.max(1,n))
 })
 const peak=Math.max(...levels,.0001)
 const views=['low tracking shot','side profile dolly','wide establishing shot','close tracking shot','overhead crane shot','slow orbit']
 const path=['emerges along a narrow trail','threads between trunks','walks through drifting leaves','pauses by rippling water','follows the bank upstream','moves through shafts of sunlight','crosses a clearing','looks towards a distant ridge']
 return levels.map((energy,i)=>{
  const light=cues[i]||'natural cinematic light'
  const pace=energy/peak>.72?'energetic movement, dynamic camera':'gentle rhythmic movement, slow camera'
  if(reference)return 'Live concert film of the same singer in the supplied photo, same clothes and hairstyle, expressive singing, face visible and centered, realistic facial motion. '+['Slow dolly back','Gentle head turn','Slight camera push in','Subtle sway to the beat'][i%4]+', '+light+', '+pace+', soft stage lights, shallow depth of field.'
  const action=i===levels.length-1?'reaches a meadow and looks back into the light':path[i%path.length]
  return 'Photorealistic wildlife documentary. A single '+animal.toLowerCase()+' in a '+(habitats[animal]||'deep woodland of ferns and tall oaks')+' '+action+'. Same coat and markings throughout. Natural gait and anatomy, detailed fur, '+views[i%views.length]+', '+pace+', '+light+'.'
 })
}

function synthesize(lead,pitch,signal){
 if(!pitch?.length)throw Error('Update the Chimera Mac helper for vocal mapping.')
 return new Promise((resolve,reject)=>{
  const worker=new Worker('melody-worker.js?v=1',{type:'module'})
  const stop=()=>finish(reject,Error('Stopped'))
  function finish(cb,value){signal.removeEventListener('abort',stop);worker.terminate();cb(value)}
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>data.error?finish(reject,Error(data.error)):finish(resolve,data.output)
  worker.onerror=()=>finish(reject,Error('The Chimera singing engine could not process this track.'))
  const input=lead.getChannelData(0).slice()
  worker.postMessage({input,pitch},[input.buffer])
 })
}

export async function soundtrack(o,report,signal){
 const {song,url,seconds,name,prepare,job,voiceProfile,wave,mixWav}=o
 let cues=[],lead,band,pitch,gain=100
 if(url){
  report('Separating the vocal and five instrument tracks on this Mac…')
  const form=await (await local('youtube',{url,seconds,melody:!name,separate:true,storyboard:true},signal)).formData()
  cues=JSON.parse(form.get('cues')||'[]')
  pitch=JSON.parse(form.get('pitch')||'[]')
  const stems=inspect(form.getAll('files'))
  if(stems.size!==7)throw Error('Missing instruments in the separated song.')
  const parts=await mix(['drums','bass','guitar','piano','other'].map(k=>stems.get(k)),report)
  band=parts.sum;gain=parts.gain
  lead=await new OfflineAudioContext(2,1,name?48000:24000).decodeAudioData(await stems.get('vocals').arrayBuffer())
 }else{
  const status={set textContent(v){report(v)}}
  const score=await prepare(song.id,status)
  if(!score||signal.aborted)throw Error('Stopped')
  const audio=await job('render',{a:score,b:score,whole:true,speed:100,clipSeconds:seconds,profile:voiceProfile},'',status)
  if(!audio||signal.aborted)throw Error('Stopped')
  ;[lead,band]=audio.audio.map(channels=>{
   const buffer=new AudioBuffer({length:channels[0].length,numberOfChannels:2,sampleRate:audio.hz})
   channels.forEach((c,i)=>buffer.copyToChannel(c,i))
   return buffer
  })
 }
 const duration=Math.min(720,seconds||Infinity,band.duration,lead.duration)
 if(!seconds&&band.duration>720.05)throw Error('Full library videos support up to 12 minutes. Choose a shorter cut.')
 const length=Math.round(duration*band.sampleRate)
 if(seconds&&duration+.05<seconds)report('Using the full length of this shorter track.')
 if(name||url){
  const ctx=new OfflineAudioContext(2,1,band.sampleRate)
  let result
  if(name){
   report('Applying the '+name+' AI voice to the isolated vocal…')
   const wav=await convertVocal(mixWav(lead),name,signal)
   result=await ctx.decodeAudioData(await wav.arrayBuffer())
  }else{
   report('Mapping pitch and phrasing to the Chimera singing engine…')
   const pcm=await synthesize(lead,pitch,signal)
   const node=ctx.createBuffer(1,pcm.length,lead.sampleRate)
   node.copyToChannel(pcm,0)
   result=await ctx.decodeAudioData(await mixWav(node).arrayBuffer())
  }
  if(Math.abs(result.duration-lead.duration)>.25||!result.getChannelData(0).some(x=>Math.abs(x)>.0001))
   throw Error('The mapped vocal was silent or out of time. Try another section.')
  lead=ctx.createBuffer(2,length,band.sampleRate)
  for(let i=0;i<2;i++)lead.copyToChannel(result.getChannelData(i%result.numberOfChannels).subarray(0,length),i)
 }
 const file=wave(90,Math.min(86,gain*.9),length/band.sampleRate,[lead,band])
 return {file,cues}
}

async function request(path,options={}){
 let r
 try{r=await fetch(base+path,{...options,credentials:'omit',redirect:'error'})}
 catch{throw Error('RunPod is offline or unreachable. Check the private tunnel and allow local network access.')}
 if(r.status===409)throw Error('Another movie is rendering. Try again after it finishes.')
 if(!r.ok)throw Error(r.status===404?'Movie or server component unavailable. Check the pod installation.':'The GPU server could not process this request.')
 return r.json()
}

export function setup({$,all,on,pressed,cast,celebrityCast,prepare,job,modal,wave,mixWav,getSong,stop}){
 const url=$('#songUrl'),voice=$('#voiceName'),animal=$('#wildlife'),photo=$('#performancePhoto')
 voices.filter(name=>celebrityCast[name]).forEach(name=>voice.add(new Option(name,name)))
 Object.keys(cast).forEach(name=>animal.add(new Option(name+' · wildlife film',name)))
 const portrait=new Option('My performance photo','photo')
 animal.add(portrait)
 const create=$('#create')
 let controller,remote=null
 try{remote=localStorage.getItem(key)}catch{}
 function save(id){
  remote=id
  try{if(id)localStorage.setItem(key,id);else localStorage.removeItem(key)}catch{}
 }
 function refresh(){
  const link=on($('#useLink')),star=on($('#useStar'))
  portrait.disabled=!star
  if(!star&&animal.value==='photo')animal.value='Deer'
  const reference=animal.value==='photo'
  voice.hidden=!star
  $('#linkBox').hidden=!link
  document.body.classList.toggle('linkMode',link)
  $('#portraitField').hidden=!reference
  $('#videoHint').textContent=(reference?'Use your own source image. Mouth timing may vary. ':'Original wildlife scenes follow the music. ')+(star?'AI voice conversion. ':'')+'RunPod bills while running.'
  create.disabled=!remote&&(!(link?url.value.trim():getSong())||(reference&&!photo.files.length))
  create.querySelector('span').textContent=remote?'View video status':'Generate video'
 }
 for(const group of all('.switches'))for(const button of group.querySelectorAll('button'))button.onclick=()=>{
  for(const item of group.querySelectorAll('button'))pressed(item,item===button)
  refresh()
 }
 url.oninput=animal.onchange=photo.onchange=refresh
 async function generate(device=false){
  if(controller)return
  controller=new AbortController()
  const signal=controller.signal
  modal('Music video','<p role="status" id="movieStatus"></p><p id="movieNote">Keep this open while the soundtrack is prepared.</p><div id="movieOutput"></div>')
  const status=$('#movieStatus'),note=$('#movieNote'),output=$('#movieOutput')
  const report=text=>{if(signal.aborted||!status.isConnected)throw Error('Stopped');status.textContent=text}
  const active=controller
  $('#panel').addEventListener('close',()=>{active.abort();if(controller===active)stop()},{once:true})
  try{
   if(!remote){
    const link=on($('#useLink'))?url.value.trim():''
    const name=on($('#useStar'))?voice.value:null
    const seconds=Number($('[data-seconds][aria-pressed=true]').dataset.seconds)
    if(link&&!/^https:\/\/(?:(?:(?:www|music|m)\.)?youtube\.com|youtu\.be)\//i.test(link))throw Error('Paste an HTTPS YouTube video link.')
    if(animal.value==='photo'&&photo.files[0]?.size>10000000)throw Error('Choose a performance photo under 10 MB.')
    if(!device){
     report('Checking RunPod…')
     const health=await request('/health',{signal:AbortSignal.timeout(8000)})
     if(health.version!==1)throw Error('Update the GPU server before submitting a movie.')
     if(health.busy)throw Error('Another movie is rendering. Try again after it finishes.')
    }
    report('Preparing the soundtrack…')
    const audio=await soundtrack({url:link,seconds,name,song:getSong(),prepare,job,wave,mixWav,voiceProfile:celebrityCast[name]?.voice},report,signal)
    report('Planning scenes and camera movement…')
    const sound=await new OfflineAudioContext(2,1,48000).decodeAudioData(await audio.file.arrayBuffer())
    const form=new FormData()
    const reference=animal.value==='photo'
    form.append('mix',audio.file,'mix.wav')
    const scenes=direct(sound,animal.value,reference,audio.cues)
    if(device){
     note.textContent='Local WebGPU preview · Leave this tab and dialog open.'
     const args={device:true,signal,aspectRatio:'16:9',resolution:'240p',file:audio.file,duration:0,scenes}
     const bytes=await sequence(args,{clips:[]},report)
     show(bytes)
     return
    }
    form.append('scenes',JSON.stringify(scenes))
    if(reference)form.append('portrait',photo.files[0])
    report('Sending the soundtrack and shot list to RunPod…')
    const {id}=await request('/jobs',{method:'POST',body:form,signal})
    save(id);refresh()
   }
   if(!/^[a-f0-9]{32}$/.test(remote))throw Error('Invalid job ID.')
   const path='/jobs/'+remote
   note.textContent='You can close this tab and check back on this device. Download within one hour of completion, before the pod stops.'
   for(;;){
    const state=await request(path,{signal})
    report(state.message)
    if(state.state==='done')break
    if(state.state==='error'){save(null);throw Error(state.message)}
    await new Promise(resolve=>setTimeout(resolve,2200))
    if(signal.aborted)return
   }
   report('Downloading the finished video…')
   const file=await fetch(base+path+'?download=1',{credentials:'omit',signal})
   if(!file.ok)throw Error('The video expired or could not be downloaded.')
   show(await file.blob())
  }catch(e){
   if(status.isConnected){
    status.textContent=e.message
    note.textContent=remote?'Reopen to retry this job.':'No video has been submitted.'
    if(!remote&&!device&&animal.value!=='photo'&&e.message.includes('offline')){
     if(navigator.gpu){
      const fallback=document.createElement('button')
      fallback.className='outline';fallback.textContent='Try this device · 240p'
      note.textContent='Optional WebGPU preview · About 5 GB on first use. Slower than RunPod. Keep this tab open. Appearance may change between shots.'
      fallback.onclick=()=>generate(true)
      output.append(fallback)
     }else note.textContent='Local video needs WebGPU. You can still use the classic renderer under Advanced.'
    }
   }
  }finally{
   if(remote&&output.isConnected){
    const reset=document.createElement('button')
    reset.textContent='Start a new video';reset.className='text'
    reset.onclick=()=>{save(null);refresh();$('#panel').close()}
    output.append(reset)
   }
   if(controller===active)controller=null
   refresh()
  }
  function show(bytes){
   const player=document.createElement('video'),download=document.createElement('a')
   player.controls=true;player.playsInline=true;player.preload='metadata'
   report('Your video is ready')
   player.src=download.href=URL.createObjectURL(bytes)
   $('#panel').addEventListener('close',()=>URL.revokeObjectURL(player.src),{once:true})
   download.className='primary';download.textContent='Download MP4';download.download='Chimera.mp4'
   output.append(player,download)
  }
 }
 create.onclick=()=>generate()
 return refresh
}
