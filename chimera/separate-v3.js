// Decode/resample with the native audio engine. One disposable worker owns all
// ONNX and GPU state; terminating it also cancels an in-flight inference.
async function resample(source,rate,length=Math.round(source.duration*rate)){
 if(source.sampleRate===rate && source.length===length)return source
 const context=new OfflineAudioContext(source.numberOfChannels,length,rate)
 const node=context.createBufferSource()
 node.buffer=source
 node.connect(context.destination)
 node.start()
 return context.startRendering()
}

export async function separate(audioBuffer,report=()=>{},signal){
 signal?.throwIfAborted()
 const length=Math.round(audioBuffer.duration*48000)
 const samples=await resample(audioBuffer,44100)
 signal?.throwIfAborted()
 const channels=[0,1].map(i=>samples.getChannelData(i%samples.numberOfChannels).slice())
 const parts=await new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./demucs-worker.js?v=2',import.meta.url),{type:'module'})
  function finish(cb,value){
   signal?.removeEventListener('abort',stop)
   worker.terminate()
   cb(value)
  }
  const stop=()=>finish(reject,signal.reason)
  signal?.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>{
   if(data.message)report(data.message)
   else if(data.error)finish(reject,Error(data.error))
   else finish(resolve,data)
  }
  worker.onerror=()=>finish(reject,Error('The separator stopped. Try a shorter excerpt or close other tabs.'))
  worker.postMessage(channels,channels.map(c=>c.buffer))
 })
 // Render directly into the final buffers, dropping each 44.1 kHz stem
 // as we go so long songs don't need two more full copies of all channels.
 async function convert(first,count){
  const input=new AudioBuffer({sampleRate:44100,numberOfChannels:count,length:parts[first].length})
  for(let i=0;i<count;i++){
   input.copyToChannel(parts[first+i],i)
   parts[first+i]=null
  }
  const output=await resample(input,48000,length)
  signal?.throwIfAborted()
  return output
 }
 const lead=await convert(0,1)
 const band=await convert(1,2)
 return {lead,band}
}
