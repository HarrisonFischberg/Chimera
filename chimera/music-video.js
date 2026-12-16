// Only the latest recording and its score stay in this tab. No account or disk cache.
let cached
function synthesize(record,frames,hz,report,signal){
 signal.throwIfAborted()
 return new Promise((resolve,reject)=>{
  const worker=new Worker('melody-worker.js?v=3',{type:'module'})
  const stop=()=>finish(reject,Error('Stopped'))
  function finish(cb,value){signal.removeEventListener('abort',stop);worker.terminate();cb(value)}
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>{
   if(data.error)finish(reject,Error(data.error))
   else if(data.score)record.score=data.score
   else if(data.message)report(data.message)
   else finish(resolve,data)
  }
  worker.onerror=()=>finish(reject,Error('The Chimera singing engine could not process this track.'))
  worker.postMessage({performance:record.score?null:record.performance,score:record.score,frames,hz})
 })
}

function review(record,signal){
 const words=record.performance.words
 const holder=document.querySelector('#content'),progress=holder.querySelector('.progress')
 const form=document.createElement('form')
 form.className='lyricReview'
 form.innerHTML='<p>Correct the words in each time slot. Highlighted words are less certain. Leave a slot blank to skip it.</p><div></div><button class="primary">Sing and render</button>'
 const rows=form.querySelector('div')
 const inputs=words.map(([start,,text,confidence])=>{
  const label=document.createElement('label'),input=document.createElement('input')
  label.textContent=Math.floor(start/60)+':'+String(Math.floor(start%60)).padStart(2,'0')
  input.value=text;input.maxLength=64;input.autocomplete='off'
  if(confidence<.65)label.className='uncertain'
  label.append(input);rows.append(label)
  return input
 })
 progress.hidden=true;holder.insertBefore(form,progress)
 inputs[0]?.focus()
 return new Promise((resolve,reject)=>{
  const stop=()=>reject(Error('Stopped'))
  signal.addEventListener('abort',stop,{once:true})
  form.onsubmit=e=>{
   e.preventDefault()
   signal.removeEventListener('abort',stop)
   inputs.forEach((input,i)=>{
    if(input.value.trim()!==words[i][2]){words[i][2]=input.value.trim();record.score=null}
   })
   form.remove();progress.hidden=false;resolve()
  }
 })
}

function parse(value){
 try{
  const url=new URL(value)
  if(url.protocol!=='https:'||url.username||url.password)return
  if(['youtube.com','www.youtube.com','music.youtube.com','m.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(url.hostname)){
   const id=url.hostname==='youtu.be'?url.pathname.split('/')[1]:url.pathname==='/watch'?url.searchParams.get('v'):url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
   if(/^[\w-]{11}$/.test(id||''))return {id}
  }else if(/\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(url.pathname))return {source:value}
 }catch{}
}

function read(request,signal){
 signal.throwIfAborted()
 return new Promise((resolve,reject)=>{
  const worker=new Worker('/chimera-videos/audio-source-v3.js')
  const stop=()=>finish(reject,signal.reason)
  const timer=setTimeout(()=>finish(reject,Error('Link timed out. Try an audio file or the library.')),request.id?15000:120000)
  function finish(cb,value){
   clearTimeout(timer);signal.removeEventListener('abort',stop);worker.terminate();cb(value)
  }
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>data.error?finish(reject,Error(data.error)):finish(resolve,data.result)
  worker.onerror=()=>finish(reject,Error('Could not open the link. Try an audio file or the library.'))
  worker.postMessage(request)
 })
}

function arrangements(rows,{title,author}){
 const clean=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const name=title.replace(/[\[(][^\])]*(?:official|video|lyrics|audio|remaster|hd|4k)[^\])]*[\])]/gi,'')
 const parts=name.split(/\s*[-–—|:]\s*/).map(clean)
 const whole=' '+clean(name)+' ',credit=clean(author+' '+name).replaceAll(' ','')
 const ranked=[]
 for(const song of rows){
  const t=clean(song.title),a=clean(song.artist||'').replaceAll(' ','')
  const exact=parts.includes(t),artist=a.length>=2&&credit.includes(a)
  if(!t||!(exact||artist&&whole.includes(' '+t+' ')))continue
  ranked.push({song,rank:(artist?100:0)+(exact?50:0)+Math.min(40,t.length)})
 }
 return ranked.sort((a,b)=>b.rank-a.rank).slice(0,20)
}

function trim(audio,seconds){
 if(!seconds&&audio.duration>360.1)throw Error('Full recordings can be up to six minutes. Select a shorter clip.')
 const length=Math.min(audio.length,(seconds||360)*48000)
 if(length<24000)throw Error('Choose a longer recording.')
 if(length===audio.length&&audio.numberOfChannels<=2)return audio
 const clip=new OfflineAudioContext(2,Math.min(2,audio.numberOfChannels),length,48000)
 for(let i=0;i<clip.numberOfChannels;i++)clip.copyToChannel(audio.getChannelData(i).subarray(0,length),i)
 return clip
}

async function decode(source,seconds,signal){
 const file=typeof source==='string'?await read({source},signal):source
 if(file.size>96*1024*1024)throw Error('Choose a recording under 96 MB.')
 const ctx=new OfflineAudioContext(2,1,48000)
 const audio=await ctx.decodeAudioData(await file.arrayBuffer()).catch(()=>{throw Error('Could not decode this recording. Try an MP3 or WAV file.')})
 signal.throwIfAborted()
 return trim(audio,seconds)
}

// YouTube links extract in the visitor's browser (youtube-v3.js), so pasting a
// link gets the same on-device vocal/instrument breakout as an uploaded file.
async function readYouTube(id,report){
 report('Extracting the YouTube audio in this browser…')
 const {extract}=await import('./youtube-v3.js?v=1')
 return extract('https://www.youtube.com/watch?v='+id,{report})
}

async function processRecording(source,seconds,report,signal){
 report('Reading your recording…')
 const {separate}=await import('./separate-v3.js?v=2')
 let audio,name=''
 if(source?.id){const video=await readYouTube(source.id,report);audio=trim(video.buffer,seconds);name=video.title}
 else audio=await decode(source,seconds,signal)
 signal.throwIfAborted()
 const {lead,band}=await separate(audio,report,signal)
 const {analyze}=await import('./analysis-v3.js?v=1')
 const performance=await analyze(lead,band,report,signal)
 const {transcribe}=await import('./transcribe-v3.js?v=1')
 performance.words=performance.pitch.some(Boolean)?await transcribe(lead,report,signal):[]
 signal.throwIfAborted()
 return {source,seconds,performance,band,name}
}

export async function prepareLink(source,seconds,report,signal){
 if(cached?.source!==source||cached.seconds!==seconds){
  cached=null
  cached=await processRecording(source,seconds,report,signal)
 }
 const record=cached,{performance,band}=record
 if(!performance.words.length&&performance.pitch.some(Boolean)){
  const first=performance.pitch.findIndex(Boolean)/100,last=performance.pitch.findLastIndex(Boolean)/100
  for(let at=first;at<=last;at+=2)performance.words.push([at,Math.min(last+.05,at+2),'',0])
 }
 if(performance.words.length&&(document.querySelector('#reviewWords').checked||!performance.words.some(w=>w[2])))
  await review(record,signal)
 const hz=band.sampleRate,frames=Math.min(band.length,(seconds||360)*hz)
 report('Planning Chimera vocals and harmonies…')
 const {audio,voices,lines}=await synthesize(record,frames,hz,report,signal)
 const vocal={getChannelData:channel=>audio[channel]}
 // Retain the original stereo balance while matching the library mix's loudness.
 let power=0,count=0,peak=1
 for(let c=0;c<2;c++){
  const samples=band.getChannelData(c)
  for(let i=0;i<frames;i+=13){peak=Math.max(peak,Math.abs(samples[i]));power+=samples[i]**2;count++}
 }
 const bandLevel=Math.min(54/peak,180,9/Math.max(.001,Math.sqrt(power/count)))
 const mix={levels:[90,bandLevel],stems:[vocal,band]}
 const title=(record.name||(source.name||'')||new URL(source).pathname.split('/').pop()).replace(/\.\w+$/,'')
 return {mix,frames,hz,lines,scene:{voices,events:performance.events||[],programs:[0,24,32,-1]},title:title||'Imported recording',artist:'Chimera'}
}

export function setup({$,all,on,pressed,getSong,generate,isBusy,library}){
 const url=$('#songUrl'),create=$('#create'),file=$('#recording'),select=$('#arrangement'),status=$('#linkError')
 let timer,controller,choices=[]
 function refresh(){
  const link=on($('#useLink')),local=on($('#useFile')),valid=parse(url.value.trim())
  $('#linkBox').hidden=!link&&!local
  $('#urlSource').hidden=!link
  $('#fileSource').hidden=!local
  $('#audioInfo').hidden=!local&&!valid?.source
  $('#matchBox').hidden=!choices.length
  status.hidden=!status.textContent
  document.body.classList.toggle('linkMode',link||local)
  create.disabled=isBusy()||!(link?!!(valid?.id||valid?.source):local?file.files.length:getSong())
 }
 for(const group of all('.switches'))for(const button of group.querySelectorAll('button'))button.onclick=()=>{
  for(const item of group.querySelectorAll('button'))pressed(item,item===button)
  refresh()
  if(button.id==='useLink')url.focus()
 }
 file.onchange=select.onchange=refresh
 url.oninput=()=>{
  clearTimeout(timer);controller?.abort()
  choices=[];select.replaceChildren()
  const value=url.value.trim(),request=parse(value)
  status.textContent=value&&!request?'Enter an HTTPS YouTube video or a direct audio link ending in .mp3, .wav, .m4a, .aac, .ogg or .flac.':''
  if(request?.id){
   status.textContent='Finding the song in the library…'
   controller=new AbortController()
   const {signal}=controller
   timer=setTimeout(async()=>{
    try{
     const [info,rows]=await Promise.all([read(request,signal),library()])
     if(signal.aborted)return
     choices=arrangements(rows,info).map(r=>r.song)
     select.replaceChildren(new Option('Split vocals and instruments in this browser',''))
     choices.forEach(({title,artist},i)=>select.add(new Option('Library arrangement · '+title+' — '+artist,String(i))))
     status.textContent='YouTube · '+info.title+(choices.length?' · '+(choices.length===1?'One library match':choices.length+' library matches')+'. Splitting runs on this device.':' · No library match. Splitting runs on this device.')
    }catch(e){if(!signal.aborted)status.textContent=e.message}
    refresh()
   },300)
  }
  refresh()
 }
 create.onclick=()=>{
  const seconds=Number($('[data-seconds][aria-pressed=true]').dataset.seconds)
  if(on($('#useLink'))){
   const request=parse(url.value.trim())
   const song=select.value!==''?choices[Number(select.value)]||null:null
   generate(song?null:(request?.id?request:request?.source)??null,seconds,prepareLink,song)
  }else{
   const source=on($('#useFile'))?file.files[0]:null
   generate(source,seconds,prepareLink,null)
  }
 }
 refresh()
 return refresh
}
