import {pipeline,env,LogitsProcessorList} from '@huggingface/transformers'
env.allowLocalModels=false
env.backends.onnx.wasm.numThreads=1
env.backends.onnx.wasm.wasmPaths={wasm:new URL('./ort-wasm-simd-threaded.wasm',self.location.href).href}
const revision='79fb389fc764e7c395bd330e9531d9d32ada7049'
const rate=16000
const letters=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')

// Split in a quiet gap before Whisper's 30s limit. Decode one window at a time
// so cross-attention maps used for word alignment never span the full song.
function windowEnd(pcm,start){
 if(pcm.length-start<=29*rate)return pcm.length
 let end,lowest=Infinity
 const hop=rate/10
 for(let i=start+22*rate;i<start+28*rate;i+=hop){
  let power=0
  for(let j=i;j<i+hop;j++)power+=pcm[j]**2
  if(power<=lowest){lowest=power;end=i+hop/2}
 }
 return end
}

async function recognize(engine,pcm,offset){
 if(!pcm.some(x=>Math.abs(x)>.001))return []
 // Whisper exposes timestamps but no word scores. Observe greedy decoding
 // without altering the logits. Weight subword probabilities by letter count.
 const logits_processor=new LogitsProcessorList()
 let decoded=''
 const probs=[]
 logits_processor.push((_,scores)=>{
  const v=scores.data
  let k=0
  for(let i=1;i<v.length;i++)if(v[i]>v[k])k=i
  if(k<50256){
   const s=letters(engine.tokenizer.decode([k],{skip_special_tokens:true}))
   let sum=0
   for(let i=0;i<v.length;i++)sum+=Math.exp(v[i]-v[k])
   decoded+=s
   for(let i=0;i<s.length;i++)probs.push(1/sum)
  }
  return scores
 })
 const {chunks}=await engine(pcm,{return_timestamps:'word',logits_processor,max_new_tokens:200})
 const words=[]
 let cursor=0
 for(const {text,timestamp:[a,b]} of chunks){
  const s=letters(text)
  if(!s)continue
  const i=decoded.indexOf(s,cursor)
  let score=0
  if(i!==-1){
   cursor=i+s.length
   for(let j=i;j<cursor;j++)score+=probs[j]/s.length
  }
  const end=Math.min(b,pcm.length/rate)
  if(Number.isFinite(a)&&a>=0&&end>a)words.push([offset+a,offset+end,text.trim(),Math.min(1,score)])
 }
 return words
}

self.onmessage=async({data:pcm})=>{
 try {
  const loaded=new Map()
  const engine=await pipeline('automatic-speech-recognition','Xenova/whisper-tiny.en',{
   device:'wasm',dtype:'q8',revision,
   progress_callback:({status,file,progress})=>{
    if(status!=='progress'||!file.endsWith('.onnx')||!Number.isFinite(progress))return
    const percent=5*Math.floor(Math.min(100,progress)/5)
    if(loaded.get(file)===percent)return
    loaded.set(file,percent)
    postMessage({status:'Loading lyric '+(file.includes('encoder')?'encoder':'decoder')+' · '+percent+'%'})
   }
  })
  const words=[]
  for(let start=0;start<pcm.length;){
   const end=windowEnd(pcm,start)
   postMessage({status:'Transcribing English lyrics · '+Math.round(start/rate)+'–'+Math.round(end/rate)+' s'})
   words.push(...await recognize(engine,pcm.subarray(start,end),start/rate))
   start=end
  }
  await engine.dispose()
  postMessage({words})
 }catch(e){console.error(e);postMessage({error:'Could not run English lyric transcription. Check your connection and available memory.'})}
}
