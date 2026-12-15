// Wan 2.1 / Self-Forcing, causal three-latent chunks. No network inference.
import * as ort from './ort.webgpu.min.mjs'
import {Tokenizer} from '@huggingface/tokenizers'
import {Output,Mp4OutputFormat,BufferTarget,CanvasSource} from 'mediabunny'

const root='https://huggingface.co/cgb/wan21-self-forcing-onnx-webgpu/resolve/6a63c8b9ae64ee5a17861835918300b7863b44f5/'
const progress=(message:string)=>postMessage({message})
let tokenizer,encoder,net,decoder
const T=ort.Tensor
async function weights(name:string){
 const url=root+name
 const cache=await caches.open('chimera-wan-6a63c8b')
 let response=await cache.match(url)
 if(!response){
  progress('Downloading '+name)
  response=await fetch(url,{credentials:'omit',cache:'no-store'})
  if(!response.ok)throw Error('Download failed for '+name+' ('+response.status+')')
  // Avoid cloning a multi-GB stream into RAM.
  let received=0,notice=1
  const stream=response.body!.pipeThrough(new TransformStream({
   transform(chunk,controller){
    received+=chunk.byteLength
    if(received>=notice){
     progress('Downloading '+name+' · '+Math.round(received/1e6)+' MB')
     notice=received+32000000
    }
    controller.enqueue(chunk)
   }
  }))
  await cache.put(url,new Response(stream,{headers:{'Content-Type':'application/octet-stream'}}))
  response=await cache.match(url)
 }
 if(!response)throw Error('Insufficient browser storage for Wan.')
 return response
}
async function load(name:string,shards:string[]=[]){
 const externalData=[]
 for(const path of shards){
  const data=new Uint8Array(await (await weights(path)).arrayBuffer())
  externalData.push({path,data})
 }
 const graph=await (await weights(name+'.onnx')).arrayBuffer()
 progress('Loading '+name)
 return ort.InferenceSession.create(new Uint8Array(graph),{executionProviders:['webgpu'],externalData})
}
async function init(){
 const gpu=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'})
 if(!gpu?.features.has('shader-f16')||!self.Float16Array||gpu.limits.maxBufferSize<1073741824)throw Error('Use desktop Chrome with WebGPU, half precision and large buffers, or choose RunPod.')
 ort.env.wasm.numThreads=1
 const binary=await Promise.all([0,1].map(async i=>{
  const r=await fetch('./wan-runtime-'+i+'.bin')
  if(!r.ok)throw Error('Cannot load the browser GPU runtime.')
  return r.arrayBuffer()
 }))
 ort.env.wasm.wasmBinary=await new Blob(binary).arrayBuffer()
 tokenizer=new Tokenizer(await (await weights('tokenizer/tokenizer.json')).json(),await (await weights('tokenizer/tokenizer_config.json')).json())
 encoder=await load('text_encoder_q4',[0,1,2].map(i=>'text_encoder_q4-0000'+i+'.data'))
}
async function promptTensor(prompt:string){
 const ids=tokenizer.encode(prompt).ids.slice(0,512)
 ids[ids.length-1]=1
 const int=a=>new T('int64',BigInt64Array.from(a,BigInt),[1,ids.length])
 const {text}=await encoder.run({input_ids:int(ids),attention_mask:int(ids.map(()=>1))})
 const padded=new Float16Array(512*4096)
 padded.set(text.data)
 text.dispose()
 return new T('float16',padded,[1,512,4096])
}
function rope(w:number,h:number,start:number){
 const shape=[1,3*w*h,1,64],c=new Float32Array(w*h*3*64),s=new Float32Array(c.length)
 let k=0
 for(let t=start;t<start+3;t++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  for(const [pos,n] of [[t,22],[y,21],[x,21]])for(let i=0;i<n;i++){
   const angle=pos*10000**(-i/n)
   c[k]=Math.cos(angle);s[k++]=Math.sin(angle)
  }
 }
 return {rope_cos:new T('float32',c,shape),rope_sin:new T('float32',s,shape)}
}
const normal=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(Math.random()*2*Math.PI)
function unpack(patches,w,h){
 const plane=w*h*4,out=new Float16Array(plane*16*3)
 let i=0
 for(let t=0;t<3;t++)for(let y=0;y<h;y++)for(let x=0;x<w;x++)
  for(let c=0;c<16;c++)for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)
   out[(t*16+c)*plane+(2*y+dy)*2*w+2*x+dx]=patches[i++]
 return out
}
async function generate({prompt,width,height,seconds}){
 if(!encoder)await init()
 progress('Encoding prompt')
 const text=await promptTensor(prompt)
 net??=await load('transformer_q8_v5',['transformer_q8-00000.data'])
 decoder??=await load('taehv_decoder')
 const canvas=new OffscreenCanvas(width,height),ctx=canvas.getContext('2d')!
 const source=new CanvasSource(canvas,{codec:'avc',bitrate:3000000})
 const output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()})
 output.addVideoTrack(source,{frameRate:16})
 await output.start()
 const w=width/16,h=height/16,S=3*w*h
 const past={}
 for(let i=0;i<30;i++)for(const k of ['k','v'])past['past_'+k+'_'+i]=new T('float16',new Float16Array(0),[1,0,12,128])
 const steps=[1,15/16,5/6,5/8,0]
 let prev,frame=0
 const total=seconds*16+1,chunks=Math.ceil((total+3)/12)
 for(let chunk=0;chunk<chunks;chunk++){
  const pos=rope(w,h,3*chunk)
  const x=new Float16Array(S*64)
  for(let i=0;i<x.length;i++)x[i]=normal()
  for(let j=0;j<5;j++){
   if(j===4&&chunk===chunks-1)break
   const sigma=steps[j],next=steps[j+1]
   progress('Wan · block '+(chunk+1)+'/'+chunks+' · '+(j===4?'saving context':'step '+(j+1)+'/4'))
   const feeds={text,...pos,...past,timestep:new T('float32',Float32Array.of(sigma*1000),[1]),patches:new T('float16',x,[1,S,64])}
   const result=j===4?await net.run(feeds):await net.run(feeds,['flow'])
   if(j===4){
    for(const key in past){
     // Retain recent chunks, bounding KV memory for long shots.
     const last=result[key.replace('past','present')]
     const old=past[key],len=last.data.length
     const keep=Math.min(old.data.length,Math.max(0,Math.floor(7000000/len)-1)*len)
     const data=new Float16Array(keep+len)
     if(keep)data.set(old.data.subarray(old.data.length-keep))
     data.set(last.data,keep)
     past[key]=new T('float16',data,[1,data.length/1536,12,128])
     old.dispose()
    }
   }else{
    const flow=result.flow.data
    // Conv input flattens channels first. The output projection emits
    // four consecutive vectors of 16 channels for each spatial patch.
    for(let i=0;i<x.length;i++){
     const f=(i&~63)+(i%4)*16+((i%64)>>2)
     x[i]=(1-next)*(x[i]-sigma*flow[f])+next*normal()
    }
    if(!Number.isFinite(x[0]))throw Error('GPU returned invalid video data.')
   }
   for(const r of Object.values(result))r.dispose()
  }
  progress('Decoding block '+(chunk+1))
  const current=unpack(x,w,h),latent=new Float16Array(current.length*(prev?2:1))
  if(prev)latent.set(prev)
  latent.set(current,latent.length-current.length)
  const {frames}=await decoder.run({latent:new T('float16',latent,[prev?6:3,16,h*2,w*2])})
  const n=width*height,rgb=frames.data,img=ctx.createImageData(width,height)
  for(let f=prev?9:0;f<frames.dims[0]&&frame<total;f++){
   for(let i=0;i<n;i++){
    for(let c=0;c<3;c++)img.data[4*i+c]=255*rgb[(f*3+c)*n+i]
    img.data[4*i+3]=255
   }
   ctx.putImageData(img,0,0)
   await source.add(frame++/16,1/16)
  }
  frames.dispose()
  prev=current
 }
 if(frame!==total)throw Error('Incomplete WebGPU clip.')
 await output.finalize()
 return output.target.buffer!
}
onmessage=async({data})=>{
 try{
  const bytes=await generate(data)
  postMessage({bytes},[bytes])
 }catch(e){postMessage({error:String(e?.message||e).slice(0,400)})}
}
