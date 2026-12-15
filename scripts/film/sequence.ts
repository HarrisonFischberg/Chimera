// Lazy-loaded only for multi-shot Wan renders. Each input has a spare boundary frame.
import {Input,MP4,BlobSource,VideoSampleSink,Output,Mp4OutputFormat,StreamTarget,
 CanvasSource,AudioSampleSource,AudioSample,canEncodeVideo,canEncodeAudio} from 'mediabunny'
import {registerAacEncoder} from '@mediabunny/aac-encoder'

const rate=48000
let registered=false
export async function plan(file:Blob|undefined,url:string,duration:number){
 if(!file&&url){
  if(new URL(url).protocol!=='https:')throw Error('Use an HTTPS audio URL.')
  const response=await fetch(url,{credentials:'omit'})
  if(!response.ok)throw Error('Cannot read soundtrack. Choose a file instead.')
  file=await response.blob()
 }
 if(!duration&&!file)throw Error('Choose a soundtrack or render your song in Studio first.')
 let audio:AudioBuffer|undefined
 if(file){
  const ctx=new OfflineAudioContext(2,1,rate)
  audio=await ctx.decodeAudioData(await file.arrayBuffer())
  duration=duration||audio.duration
  if(audio.duration<duration)throw Error('The soundtrack is too short. Choose Full song to match its length.')
  if(!registered&&!await canEncodeAudio('aac',{sampleRate:rate,numberOfChannels:2,bitrate:192000})){
   registerAacEncoder();registered=true
  }
 }
 if(!Number.isFinite(duration)||duration<=0)throw Error('Invalid song length.')
 return {duration,audio,shots:Math.ceil(duration/5)}
}
async function reader(blob:Blob){
 const input=new Input({formats:[MP4],source:new BlobSource(blob)})
 try{
  const track=await input.getPrimaryVideoTrack()
  if(!track||!await track.canDecode())throw Error('Cannot decode the Wan MP4. Try Chrome.')
  return {input,sink:new VideoSampleSink(track),width:track.displayWidth,height:track.displayHeight}
 }catch(e){input.dispose();throw e}
}
export async function boundary(blob:Blob){
 const {input,sink,width,height}=await reader(blob)
 try{
  const sample=await sink.getSample(5)
  if(!sample||sample.timestamp<4.99)throw Error('Wan returned a short shot.')
  const canvas=new OffscreenCanvas(width,height)
  try{sample.draw(canvas.getContext('2d')!,0,0)}finally{sample.close()}
  return new File([await canvas.convertToBlob({type:'image/png'})],'next.png',{type:'image/png'})
 }finally{input.dispose()}
}
export async function checkEncoder(width:number,height:number){
 if(!await canEncodeVideo('avc',{width,height,bitrate:6000000}))throw Error('MP4 stitching requires an H.264 encoder. Try desktop Chrome.')
}
export async function assemble(clips:Blob[],duration:number,audio:AudioBuffer|undefined,progress:(n:number)=>void,actor?:{paint:(ctx:OffscreenCanvasRenderingContext2D,t:number)=>void}){
 const fps=actor?32:16
 let bytes=new Blob()
 const target=new StreamTarget(new WritableStream({
  write({position,data}){
   if(position>bytes.size)throw Error('Unexpected gap writing video.')
   bytes=new Blob([bytes.slice(0,position),data,bytes.slice(position+data.length)])
  }
 }),{chunked:true,chunkSize:4194304})
 const out=new Output({target,format:new Mp4OutputFormat({fastStart:false})})
 const sound=audio?new AudioSampleSource({codec:'aac',bitrate:192000}):null
 const frames=Math.ceil(duration*fps)
 let frame=0,video:CanvasSource,canvas:OffscreenCanvas
 try{
  for(const clip of clips){
   const {input,sink,width,height}=await reader(clip)
   try{
    if(!frame){
     canvas=new OffscreenCanvas(width,height)
     video=new CanvasSource(canvas,{codec:'avc',bitrate:6000000,keyFrameInterval:2})
     out.addVideoTrack(video,{frameRate:fps})
     if(sound)out.addAudioTrack(sound)
     await out.start()
    }
    const end=Math.min(frames,frame+5*fps)
    const ctx=canvas.getContext('2d')!
    for await(const sample of sink.samples()){
     try{
      // Wan footage is 16 Hz. Sample the rig twice per background frame.
      for(let sub=0;sub<fps/16;sub++){
       sample.draw(ctx,0,0)
       const t=frame/fps
       if(frame%fps===0){
        progress(t/duration)
        if(audio&&sound){
         const offset=t*rate
         const count=Math.min(rate,Math.round(duration*rate)-offset,audio.length-offset)
         const pcm=new Float32Array(count*2)
         for(let c=0;c<2;c++){
          const channel=audio.getChannelData(c%audio.numberOfChannels)
          for(let i=0;i<count;i++)pcm[2*i+c]=channel[offset+i]
         }
         const a=new AudioSample({data:pcm,format:'f32',sampleRate:rate,numberOfChannels:2,timestamp:t})
         try{await sound.add(a)}finally{a.close()}
        }
       }
       actor?.paint(ctx,t)
       await video.add(t,Math.min(1/fps,duration-t))
       if(++frame===end)break
      }
     }finally{sample.close()}
     if(frame===end)break
    }
    if(frame!==end)throw Error('Incomplete Wan shot.')
   }finally{input.dispose()}
  }
  if(frame!==frames)throw Error('Missing shots.')
  await out.finalize()
  return new Blob([bytes],{type:'video/mp4'})
 }catch(e){await out.cancel().catch(()=>{});throw e}
}
