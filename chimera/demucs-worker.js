import * as ort from './ort.webgpu.min.mjs'
import {prepareModelInput,standaloneIspec} from './demucs-transform.js?v=1'

const url='https://huggingface.co/timcsy/demucs-web-onnx/resolve/92e33df61cfc9eb820272aaa62d2ef6dcf4d950d/htdemucs_embedded.onnx'
const digest='e5e425c17683f163a472462eb5f5a4ffcd11c31858d57fbd0833b012d8b88077'
const report=message=>postMessage({message})
async function model(){
 const cache=await self.caches?.open('chimera-demucs-1').catch(()=>null)
 const hit=await cache?.match(url).catch(()=>null)
 report(hit?'Checking the saved vocal separator…':'Downloading the vocal separator (181 MB)…')
 const response=hit||await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'})
 if(!response.ok)throw Error('Could not download the vocal separator. Check your connection and try again.')
 const bytes=await response.arrayBuffer()
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
 if(Array.from(hash,b=>b.toString(16).padStart(2,'0')).join('')!==digest){
  await cache?.delete(url).catch(()=>{})
  throw Error('The vocal separator download was incomplete. Please retry.')
 }
 if(!hit&&cache)await cache.put(url,new Response(bytes)).catch(()=>{})
 return bytes
}

// 7.8 s native HTDemucs window. Keep only vocals, then subtract each channel
// from the recording so the backing retains the original stereo image.
const N=343980,hop=N*3/4,bins=2048*336
async function predict(session,left,right){
 const {waveform,magSpec}=prepareModelInput(left,right)
 const result=await session.run({
  [session.inputNames[0]]:new ort.Tensor('float32',waveform,[1,2,N]),
  [session.inputNames[1]]:new ort.Tensor('float32',magSpec,[1,4,2048,336])
 })
 const tensors=Object.values(result)
 const wave=tensors.find(t=>t.dims.length===4).data
 const freq=tensors.find(t=>t.dims.length===5).data
 const part=i=>freq.subarray((12+i)*bins,(13+i)*bins)
 const spec=standaloneIspec({leftReal:part(0),leftImag:part(1),rightReal:part(2),rightImag:part(3)},N)
 for(let i=0;i<N;i++){
  spec.left[i]+=wave[6*N+i]
  spec.right[i]+=wave[7*N+i]
 }
 tensors.forEach(t=>t.dispose())
 return spec
}

self.onmessage=async({data:[left,right]})=>{
 try{
  ort.env.wasm.numThreads=1
  const binary=await Promise.all([0,1].map(async i=>{
   const r=await fetch('./wan-runtime-'+i+'.bin')
   if(!r.ok)throw Error('Could not load the audio runtime.')
   return r.arrayBuffer()
  }))
  ort.env.wasm.wasmBinary=await new Blob(binary).arrayBuffer()
  const graph=await model()
  // WebKit crashes inside GPUDevice::contextDestroyed when a busy
  // dedicated worker is retired, even after session.release(). Use SIMD
  // there, including on iOS browsers that share the WebKit engine.
  const webkit=/AppleWebKit/.test(navigator.userAgent)&&!/(?:Chrome|Chromium)\//.test(navigator.userAgent)
  const gpu=!webkit&&await navigator.gpu?.requestAdapter().catch(()=>null)
  let useGPU=!!gpu&&!/swiftshader/i.test(gpu.info?.description||'')
  const load=()=>ort.InferenceSession.create(graph,{executionProviders:useGPU?['webgpu','wasm']:['wasm']})
  report('Loading the vocal separator…')
  let session
  const length=left.length,count=1+Math.max(0,Math.ceil((length-N)/hop))
  const lead=new Float32Array(length)
  let previous
  for(let k=0;k<count;k++){
   const start=k*hop
   const run=async()=>{
    report('Separating vocals · '+(k+1)+' of '+count+(useGPU?' · GPU':' · CPU'))
    session??=await load()
    return predict(session,left.subarray(start,start+N),right.subarray(start,start+N))
   }
   let v
   try{v=await run()}catch(e){
    if(!useGPU)throw e
    await session?.release().catch(()=>{})
    session=null;useGPU=false;v=await run()
   }
   const stop=k===count-1?length-start:hop
   for(let i=0;i<stop;i++){
    const w=previous?Math.min(1,i/(N-hop)):1
    const l=w===1?v.left[i]:w*v.left[i]+(1-w)*previous.left[i+hop]
    const r=w===1?v.right[i]:w*v.right[i]+(1-w)*previous.right[i+hop]
    lead[start+i]=(l+r)*.5
    left[start+i]-=l
    right[start+i]-=r
   }
   previous=v
  }
  if(!lead.every(Number.isFinite))throw Error('Unable to separate this recording.')
  postMessage([lead,left,right],[lead.buffer,left.buffer,right.buffer])
 }catch(error){postMessage({error:'Audio separation failed. '+error.message.slice(0,160)})}
}
