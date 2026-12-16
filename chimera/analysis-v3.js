// Analysis runs on a reduced mono copy. The original stereo backing stays
// available to the mixer. All returned vocal tracks use a 10 ms clock.
const rate=8000, hop=80, fftSize=2048, step=rate/fftSize
const round=(x,n)=>Math.round(x*n)/n

function compact(buffer){
 const ratio=buffer.sampleRate/rate
 const left=buffer.getChannelData(0)
 const right=buffer.numberOfChannels>1?buffer.getChannelData(1):left
 const mono=new Float32Array(Math.ceil(buffer.length/ratio))
 for(let i=0,start=0;i<mono.length;i++){
  const stop=Math.min(buffer.length,Math.round((i+1)*ratio))
  let sum=0
  for(let j=start;j<stop;j++)sum+=left[j]+right[j]
  mono[i]=sum/(2*(stop-start))
  start=stop
 }
 return mono
}

export async function analyze(lead,band,report=()=>{},signal){
 signal?.throwIfAborted()
 if(!lead||!band||lead.sampleRate<rate||band.sampleRate<rate||lead.length<lead.sampleRate/10)
  throw Error('Use a longer recording with a sample rate of at least 8 kHz.')
 report('Tracing the vocal melody and instrument cues…')
 const voice=compact(lead), music=compact(band)
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('./analysis-worker-v3.js?v=1',import.meta.url),{type:'module'})
  function finish(done,result){
   signal?.removeEventListener('abort',cancel)
   worker.terminate()
   done(result)
  }
  function cancel(){finish(reject,signal.reason)}
  signal?.addEventListener('abort',cancel,{once:true})
  worker.onerror=()=>finish(reject,Error('The melody analyzer stopped. Try a shorter section.'))
  worker.onmessage=({data})=>{
   if(data.progress!=null)report('Tracing vocal pitch and harmony · '+data.progress+'%')
   else if(data.error)finish(reject,Error(data.error))
   else finish(resolve,data)
  }
  worker.postMessage({voice,music},[voice.buffer,music.buffer])
 })
}

// Normalized correlation with parabolic peak interpolation. Prefer the shortest
// strong period to avoid tracking an octave below a sustained note.
function frequency(audio,center,r){
 if(center<160||center+160>audio.length)return 0
 const start=center-160
 let power=0,peak=0
 for(let j=start;j<start+320;j++)power+=audio[j]**2
 for(let lag=7;lag<=135;lag++){
  let xy=0,xx=power,yy=power
  // Sum the two overlapping windows and remove their non-overlapping edges.
  for(let i=start;i<start+320-lag;i++)xy+=audio[i]*audio[i+lag]
  for(let i=start;i<start+lag;i++){
   xx-=audio[i+320-lag]**2
   yy-=audio[i]**2
  }
  r[lag]=xx>0&&yy>0?xy/Math.sqrt(xx*yy):0
  if(lag>=8&&lag<=133)peak=Math.max(peak,r[lag])
 }
 for(let k=8;k<=134;k++){
  if(r[k]<.5||r[k]<r[k-1]||r[k]<=r[k+1])continue
  const offset=.5*(r[k-1]-r[k+1])/(r[k-1]+r[k+1]-2*r[k])
  const strength=r[k]-.25*(r[k-1]-r[k+1])*offset
  if(strength<Math.max(.56,.9*peak))continue
  const hz=rate/(k+offset)
  if(hz>=59.8&&hz<=1002)return round(Math.max(60,Math.min(1000,hz)),100)
 }
 return 0
}

// Reuse the same Hann window, bit reversal table and FFT workspace on every hop.
function analyzer(){
 const real=new Float64Array(fftSize),imag=new Float64Array(fftSize)
 const window=Float64Array.from({length:800},(_,i)=>.5-.5*Math.cos(i*2*Math.PI/799))
 const cos=Float64Array.from({length:fftSize/2},(_,i)=>Math.cos(i*2*Math.PI/fftSize))
 const sin=Float64Array.from({length:fftSize/2},(_,i)=>-Math.sin(i*2*Math.PI/fftSize))
 const reverse=new Uint16Array(800)
 for(let i=1;i<800;i++)reverse[i]=(reverse[i>>1]>>1)|((i&1)*(fftSize>>1))
 return (samples,center)=>{
  real.fill(0);imag.fill(0)
  for(let i=0;i<800;i++)real[reverse[i]]=(samples[center-400+i]||0)*window[i]
  for(let half=1;half<fftSize;half*=2){
   const stride=fftSize/(2*half)
   for(let start=0;start<fftSize;start+=2*half){
    for(let j=0,k=0;j<half;j++,k+=stride){
     const a=start+j,b=a+half
     const x=cos[k]*real[b]-sin[k]*imag[b],y=sin[k]*real[b]+cos[k]*imag[b]
     real[b]=real[a]-x;imag[b]=imag[a]-y;real[a]+=x;imag[a]+=y
    }
   }
  }
  let top=0
  for(let i=0;i<fftSize/2;i++)top=Math.max(top,real[i]=Math.sqrt(real[i]**2+imag[i]**2))
  const peaks=[]
  for(let i=8;i<fftSize/2-1;i++){
   if(real[i]<top*.055||real[i]<=real[i-1]||real[i]<real[i+1])continue
   const offset=.5*(real[i-1]-real[i+1])/(real[i-1]+real[i+1]-2*real[i])
   peaks.push({hz:(i+offset)*step,weight:real[i]/top})
  }
  return peaks.sort((a,b)=>b.weight-a.weight)
 }
}

function hasSeries(f,peaks){
 let matched=0
 for(let k=2;k<=5;k++)if(peaks.some(p=>Math.abs(p.hz-k*f)<Math.max(10,k*f*.022)))matched++
 return matched>=2
}

function duet(peaks,f){
 const other=peaks.filter(p=>Math.abs(p.hz-f*Math.round(p.hz/f))>Math.max(18,p.hz*.035))
 for(const {hz,weight} of other){
  const interval=Math.abs(12*Math.log2(hz/f))
  if(weight>=.19&&hz>=95&&hz<=650&&interval>=2.45&&interval<=9.55&&hasSeries(hz,other))
   return round(hz,10)
 }
 return 0
}

function median(a,radius){
 return a.map((_,i)=>{
  const window=a.slice(Math.max(0,i-radius),i+radius+1).sort((x,y)=>x-y)
  return window[window.length>>1]
 })
}

// The backing is one stereo mix. Use low, mid and high peaks and percussive
// attacks for approximate visual cues only. Never synthesize backing audio.
function instruments(music,spectrum){
 const events=[],power=[]
 let max=0
 for(let i=0;i+800<=music.length;i+=800){
  let sum=0
  for(let j=i;j<i+800;j++)sum+=music[j]**2
  power.push(sum/800);max=Math.max(max,sum/800)
 }
 for(let i=0;i<power.length;i++){
  if(power[i]<Math.max(.00001,max*.015))continue
  const peaks=spectrum(music,i*800+400)
  if(!peaks.length)continue
  const velocity=Math.round(45+65*Math.sqrt(power[i]/max))
  const seen=new Set(),fundamentals=[]
  for(const {hz,weight} of peaks){
   if(weight<.18)break
   if(fundamentals.some(f=>Math.abs(hz-f*Math.round(hz/f))<Math.max(5,hz*.012)))continue
   const key=Math.round(69+12*Math.log2(hz/440))
   const channel=key<48?2:key<=76?1:0
   if(key<28||key>108||seen.has(channel))continue
   events.push([i/10,.1,key,velocity,channel]);seen.add(channel);fundamentals.push(hz)
  }
  if(i&&power[i]>1.6*power[i-1]){
   const hz=peaks[0].hz
   events.push([i/10,.1,hz<130?36:hz<1500?38:42,velocity,3])
  }
 }
 return events
}

export function analyzePCM(voice,music,progress=()=>{}){
 const n=Math.ceil(voice.length/hop),level=[],raw=[],second=Array(n).fill(0)
 const spectrum=analyzer(),corr=new Float64Array(136)
 for(let i=0;i<n;i++){
  let energy=0
  for(let j=Math.max(0,i*hop-160);j<Math.min(voice.length,i*hop+160);j++)energy+=voice[j]**2
  level.push(Math.sqrt(energy/320))
 }
 const ref=Math.max(.001,level.slice().sort((a,b)=>a-b)[Math.floor(.95*n)])
 for(let i=0;i<n;i++){
  if(i%1000===0)progress(Math.round(100*i/n))
  const audible=level[i]>=Math.max(.0008,.035*ref)
  level[i]=round(Math.min(2,level[i]/ref),1000)
  raw.push(audible?frequency(voice,i*hop,corr):0)
  if(i%5===4&&audible){
   const peaks=spectrum(voice,(i-2)*hop)
   let f=raw[i-2]
   // A duet's common period can sit far below both sung notes.
   const main=peaks.filter(p=>p.weight>.96&&p.hz>=95).reduce((lo,p)=>Math.min(lo,p.hz),Infinity)
   if(main>=95&&main<=650&&(!f||main>1.8*f)&&hasSeries(main,peaks)&&duet(peaks,main)){
    f=round(main,100)
    raw.fill(f,i-4,i+1)
   }
   if(f>=70)second.fill(duet(peaks,f),i-4,i+1)
  }
 }
 const harmony=median(second,5)
 for(let i=0;i<n;){
  if(!harmony[i]){i++;continue}
  const start=i
  while(harmony[i])i++
  if(i-start<28)harmony.fill(0,start,i)
 }
 return {pitch:median(raw,1),level,harmony,events:instruments(music,spectrum)}
}
