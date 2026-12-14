import {stage} from './scene'
import {Output,Mp4OutputFormat,WebMOutputFormat,StreamTarget,CanvasSource,AudioSampleSource,AudioSample,canEncodeVideo,canEncodeAudio} from 'mediabunny'
import {registerAacEncoder} from '@mediabunny/aac-encoder'
self.onmessage=async ({data:{params}})=>{
 try{
  const {frames,hz,scene,lines,title,artist,bpm}=params
  const duration=frames/hz,fps=24,total=Math.ceil(duration*fps)
  const full=params.performer&&params.quality==='full'
  const size=full?{width:1920,height:1080,bitrate:6400000}:{width:1280,height:720,bitrate:3200000}
  const avc=await canEncodeVideo('avc',size)
  if(!avc&&!await canEncodeVideo('vp9',size))throw Error('Video encoding needs a browser with WebCodecs. Try current Chrome or Safari.')
  const codec=avc?'aac':'opus',sound={sampleRate:hz,numberOfChannels:2,bitrate:160000}
  if(avc&&!await canEncodeAudio(codec,sound)){
   registerAacEncoder()
  }
  const canvas=new OffscreenCanvas(size.width,size.height)
  const draw=await stage(canvas,scene,lines,title,artist,bpm,params)
  // Keep the encoded media in Blob storage. The muxer seeks back to patch headers.
  let bytes=new Blob()
  const target=new StreamTarget(new WritableStream({
   write({position,data}){
    if(position>bytes.size)throw Error('Unexpected gap in encoded video.')
    bytes=new Blob([bytes.slice(0,position),data,bytes.slice(position+data.length)])
   }
  }),{chunked:true,chunkSize:4194304})
  const out=new Output({target,format:avc?new Mp4OutputFormat({fastStart:false}):new WebMOutputFormat()})
  const video=new CanvasSource(canvas,{codec:avc?'avc':'vp9',bitrate:size.bitrate,keyFrameInterval:2})
  const audio=new AudioSampleSource({codec,bitrate:sound.bitrate})
  out.addVideoTrack(video,{frameRate:fps});out.addAudioTrack(audio)
  await out.start()
  let pcm:Float32Array
  for(let i=0;i<total;i++){
   const t=i/fps,start=(i%fps)*hz/fps
   if(i%fps===0){
    postMessage({message:'Animating your video · '+Math.floor(i*100/total)+'%',progress:i/total})
    pcm=await new Promise(resolve=>{
     self.onmessage=e=>resolve(e.data)
     postMessage({offset:t*hz})
    })
    const sample=new AudioSample({format:'f32',data:pcm,numberOfChannels:2,sampleRate:hz,timestamp:t})
    await audio.add(sample);sample.close()
   }
   let energy=0
   for(let j=start*2;j<Math.min(pcm.length,(start+hz/fps)*2);j++)energy+=pcm[j]**2
   draw(t,Math.min(1,Math.sqrt(energy*fps/(2*hz))*5),duration)
   await video.add(t,Math.min(1/fps,duration-t))
  }
  postMessage({message:'Finishing your download…',progress:.999})
  await out.finalize()
  postMessage({result:{bytes,ext:avc?'mp4':'webm'}})
 }catch(e){console.error(e);postMessage({error:e.message||'Video export failed.'})}
}
