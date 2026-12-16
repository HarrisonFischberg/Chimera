// Resample locally and retire the isolated model heap on success, failure or cancel.
export async function transcribe(lead,report,signal){
 signal?.throwIfAborted()
 report('Preparing English lyric transcription…')
 const ctx=new OfflineAudioContext(1,Math.ceil(lead.duration*16000),16000)
 const source=ctx.createBufferSource()
 source.buffer=lead
 source.connect(ctx.destination)
 source.start()
 const pcm=(await ctx.startRendering()).getChannelData(0)
 signal?.throwIfAborted()
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./whisper-v3.js?v=1',import.meta.url),{type:'module'})
  const finish=(fn,value)=>{signal?.removeEventListener('abort',abort);worker.terminate();fn(value)}
  const abort=()=>finish(reject,signal.reason||Error('Stopped'))
  signal?.addEventListener('abort',abort,{once:true})
  worker.onmessage=({data})=>{
   if(data.status)report(data.status)
   else if(data.error)finish(reject,Error(data.error))
   else finish(resolve,data.words)
  }
  worker.onerror=e=>finish(reject,Error(e.message||'The local lyric recognizer stopped.'))
  worker.postMessage(pcm,[pcm.buffer])
 })
}
