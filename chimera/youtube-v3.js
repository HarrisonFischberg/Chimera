// V3.1 browser-only YouTube extraction. No helper, no backend: a sandboxed
// null-origin iframe asks InnerTube (Origin "null" passes YouTube's cross-origin
// gate and matches its access-control-allow-origin), the audio bytes return
// through the first transport that works, and decoding stays on this device.
export function videoId(value){
 try{
  const url=new URL(String(value).trim())
  if(url.protocol!=='https:'&&url.protocol!=='http:')return
  if(!['youtube.com','www.youtube.com','music.youtube.com','m.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(url.hostname))return
  const id=url.hostname==='youtu.be'?url.pathname.split('/')[1]:url.pathname==='/watch'?url.searchParams.get('v'):url.pathname.match(/^\/(?:shorts|embed|live)\/([^/?]+)/)?.[1]
  return /^[\w-]{11}$/.test(id||'')?id:undefined
 }catch{}
}

// ANDROID answers with plain URLs for every visitor; IOS and MWEB are retries.
const CLIENTS=[
 {clientName:'ANDROID',clientVersion:'20.10.38',androidSdkVersion:30,osName:'Android',osVersion:'11'},
 {clientName:'IOS',clientVersion:'20.10.4',deviceModel:'iPhone16,2',osName:'iPhone',osVersion:'18.5'},
 {clientName:'MWEB',clientVersion:'2.20250601.01.00'}]

// Public instances mirror the stream on their own CORS-enabled domain. These
// change often; unreachable ones simply fall through to the next transport.
const INVIDIOUS=['https://inv.nadeko.net','https://invidious.nerdvpn.de','https://iv.melmac.space','https://yewtu.be','https://invidious.f5.si','https://invidious.private.coffee']
const PIPED=['https://pipedapi.kavin.rocks','https://api.piped.yt','https://pipedapi.drgns.space','https://pipedapi.reallyaweso.me']

export function preferItags(supportsWebmOpus){
 const webm=[251,250,249],mp4=[140,139]
 return supportsWebmOpus?[...webm,...mp4]:[...mp4,...webm]
}

// The whole reader lives inside this function: it is serialized into the
// sandboxed iframe with toString(), so it must not close over anything.
async function reader(config){
 const send=message=>parent.postMessage(Object.assign({from:'chimera-yt'},message),'*')
 const grab=async(url,cap)=>{
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),90000)
  try{
   const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
   if(!response.ok)throw Error('HTTP '+response.status)
   const reader=response.body.getReader(),chunks=[]
   let size=0,last=0
   for(;;){
    const {done,value}=await reader.read()
    if(done)break
    size+=value.length
    if(size>cap){try{reader.cancel()}catch{};throw Error('This audio is larger than 96 MB.')}
    chunks.push(value)
    if(size-last>4194304){last=size;send({type:'progress',bytes:size})}
   }
   const out=new Uint8Array(size)
   let at=0
   for(const chunk of chunks){out.set(chunk,at);at+=chunk.length}
   return out.buffer
  }finally{clearTimeout(timer)}
 };
 const relay=(prefix,url)=>grab(prefix+encodeURIComponent(url),config.maxBytes)
 try{
  let video=null,lastError='YouTube could not identify this video. Try a public link.'
  for(const client of config.clients){
   try{
    const response=await fetch('https://www.youtube.com/youtubei/v1/player',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({context:{client},videoId:config.id,contentCheckOk:true,racyCheckOk:true})})
    if(!response.ok){lastError='YouTube refused the reader request ('+response.status+').';continue}
    const data=await response.json()
    const status=data.playabilityStatus&&data.playabilityStatus.status
    if(status&&status!=='OK'){lastError=(data.playabilityStatus.reason||'This video is not playable.').slice(0,140);continue}
    const formats=((data.streamingData&&data.streamingData.adaptiveFormats)||[]).filter(f=>f.url&&String(f.mimeType||'').startsWith('audio'))
    if(!formats.length){lastError='This video offers no downloadable audio stream.';continue}
    video={title:(data.videoDetails||{}).title||'',author:(data.videoDetails||{}).author||'',formats}
    break
   }catch(e){/* try the next client */}
  }
  if(!video)throw Error(lastError)
  const rank=Object.fromEntries(config.order.map((itag,i)=>[itag,i]))
  const key=f=>[(rank[f.itag]??9),-(f.bitrate||0)]
  const ordered=[...video.formats].sort((a,b)=>key(a)[0]-key(b)[0]||key(a)[1]-key(b)[1])
  const deliver=(author,itag,buffer)=>send({type:'bytes',title:video.title,author:author||video.author,itag,buffer})
  let delivered=false
  for(const format of ordered.slice(0,3)){
   if(delivered)break
   const family=String(format.mimeType).includes('webm')?'webm':'mp4'
   const attempts=[()=>grab(format.url,config.maxBytes),()=>relay('https://api.allorigins.win/raw?url=',format.url)]
   for(const host of config.invidious)attempts.push(async()=>{
    const response=await fetch(host+'/api/v1/videos/'+config.id,{credentials:'omit',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('HTTP '+response.status)
    const data=await response.json()
    const list=(data.adaptiveFormats||[]).filter(f=>f.url&&String(f.type||'').startsWith('audio')&&String(f.type).includes(family))
    list.sort((a,b)=>(b.bitrateApprox||0)-(a.bitrateApprox||0))
    if(!list.length)throw Error('no audio')
    // Google serves the media without CORS for third parties, but Invidious
    // instances re-serve the same /videoplayback path with ACAO:* — so when a
    // direct read fails, retry the identical query through the instance host.
    let bytes=null
    try{bytes=await grab(list[0].url,config.maxBytes)}
    catch(e){const media=new URL(list[0].url);bytes=await grab(host+media.pathname+media.search,config.maxBytes)}
    deliver(data.author,format.itag,bytes)
    return null
   })
   for(const host of config.piped)attempts.push(async()=>{
    const response=await fetch(host+'/streams/'+config.id,{credentials:'omit',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('HTTP '+response.status)
    const data=await response.json()
    const list=(data.audioStreams||[]).filter(f=>f.url&&String(f.mimeType||'').includes(family))
    list.sort((a,b)=>(b.bitrate||0)-(a.bitrate||0))
    if(!list.length)throw Error('no audio')
    const bytes=await grab(list[0].url,config.maxBytes)
    deliver(data.uploader,format.itag,bytes)
    return null
   })
   attempts.push(()=>relay('https://api.codetabs.com/v1/proxy?quest=',format.url))
   for(const attempt of attempts){
    try{
     const bytes=await attempt()
     if(bytes)deliver('',format.itag,bytes)
     delivered=true
     break
    }catch(e){if(String(e.message||'').includes('96 MB'))throw e}
   }
  }
  // Reaching this line means no transport produced audio; report clearly.
  if(!delivered)throw Error('Every reader was blocked for this video. Try another link or the local helper.')
 }catch(e){
  send({type:'error',message:e&&e.message||'YouTube extraction failed.'})
 }
}

function srcdoc(payload){
 return '<!doctype html><meta charset="utf-8"><body><script>('+reader.toString()+')('+JSON.stringify(payload)+')<\/script>'
}

export async function extract(url,{signal,report=()=>{}}={}){
 const id=videoId(url)
 if(!id)throw Error('Paste a public YouTube video link.')
 signal?.throwIfAborted()
 report('Asking YouTube for the audio streams…')
 const result=await new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe')
  frame.setAttribute('sandbox','allow-scripts')
  frame.setAttribute('aria-hidden','true')
  frame.tabIndex=-1
  frame.style.cssText='position:absolute;left:-9999px;top:0;width:2px;height:2px;border:0'
  let settled=false
  const finish=(cb,value)=>{
   if(settled)return
   settled=true
   signal?.removeEventListener('abort',stop)
   clearTimeout(watchdog)
   removeEventListener('message',onMessage)
   frame.remove()
   cb(value)
  }
  const stop=()=>finish(reject,signal.reason||Error('Stopped'))
  const onMessage=event=>{
   const data=event.data
   if(!data||data.from!=='chimera-yt'||event.source!==frame.contentWindow)return
   if(data.type==='bytes')finish(resolve,data)
   else if(data.type==='error')finish(reject,Error(data.message))
   else if(data.type==='progress'&&data.bytes)report('Downloading audio · '+Math.round(data.bytes/1048576)+' MB')
  }
  const watchdog=setTimeout(()=>finish(reject,Error('The YouTube reader timed out. Try again or use the local helper.')),240000)
  signal?.addEventListener('abort',stop,{once:true})
  addEventListener('message',onMessage)
  let supportsWebmOpus=false
  try{supportsWebmOpus=document.createElement('audio').canPlayType('audio/webm; codecs=opus')!==''}catch{}
  frame.srcdoc=srcdoc({id,clients:CLIENTS,order:preferItags(supportsWebmOpus),invidious:INVIDIOUS,piped:PIPED,maxBytes:96*1024*1024})
  document.body.append(frame)
 })
 report('Decoding on this device…')
 let buffer
 try{
  const context=new OfflineAudioContext(2,1,48000)
  buffer=await context.decodeAudioData(result.buffer)
 }catch{throw Error('This browser could not decode the audio stream. Try Chrome, Edge or Firefox.')}
 if(buffer.numberOfChannels<2){
  const stereo=new AudioBuffer({numberOfChannels:2,length:buffer.length,sampleRate:buffer.sampleRate})
  for(let i=0;i<2;i++)stereo.copyToChannel(buffer.getChannelData(Math.min(i,buffer.numberOfChannels-1)),i)
  buffer=stereo
 }
 return {title:result.title||'',author:result.author||'',buffer}
}