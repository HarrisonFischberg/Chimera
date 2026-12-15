// Interpolate the native 24 Hz track against absolute media time. No per-shot
// smoothing state, so a cut cannot reopen a consonant or delay the next vowel.
export function pose(mouth:Uint8Array,t:number){
 const tick=t*24,at=Math.floor(tick),mix=tick-at
 const a=mouth[at*2]||0,b=mouth[at*2+2]||0
 const left=mouth[at*2+1]||0,right=mouth[at*2+3]||0
 const open=(!a&&mix<.5||!b&&mix>=.5)?0:(a+(b-a)*mix)/255
 const width=open?.56+.82*(left+(right-left)*mix)/255:1
 return {open,width}
}

// Fallback for recordings without a synthesis track. Measure short windows on
// the vocal stem, with a relative noise gate and spectral tilt for lip width.
export function recordedMouth(audio:AudioBuffer,seconds:number){
 const n=Math.ceil(seconds*24),rate=audio.sampleRate
 const result=new Uint8Array(n*2),levels=new Float32Array(n)
 const l=audio.getChannelData(0),r=audio.getChannelData(audio.numberOfChannels-1)
 let peak=0
 for(let f=0;f<n;f++){
  const start=Math.max(0,Math.round((f/24-.008)*rate))
  const end=Math.min(l.length,start+Math.round(rate*.033))
  let energy=0,high=0,previous=0
  for(let i=start;i<end;i++){
   const v=(l[i]+r[i])*.5
   energy+=v*v;high+=(v-previous)**2;previous=v
  }
  levels[f]=Math.sqrt(energy/Math.max(1,end-start))
  peak=Math.max(peak,levels[f])
  result[2*f+1]=Math.min(255,48+1100*Math.sqrt(high/(energy+1e-9)))
 }
 const sorted=levels.slice().sort()
 const loud=sorted[Math.floor(n*.95)]||peak
 const gate=Math.max(.0005,Math.min(loud*.35,sorted[Math.floor(n*.1)]*1.6),loud*.035)
 for(let i=0;i<n;i++){
  if(levels[i]<=gate)continue
  result[2*i]=Math.round(240*Math.min(1,((levels[i]-gate)/Math.max(.001,loud-gate))**.65))
 }
 return result
}
