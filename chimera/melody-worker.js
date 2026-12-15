// Derive a new carrier from the extracted lead's pitch, then transfer the
// changing spectral envelope of the words in overlapping speech bands.
import {loadVoice,sing} from './synth.js?v=23'

function carrier(pitch,n,voices){
 const output=new Float32Array(n)
 const vowel={text:'ah',onset:[],nucleus:{ipa:'ɑ',stress:1},coda:[],onsetShare:0,wordEnd:true}
 let voiced=0
 for(let start=0;start<pitch.length;start+=500){
  const notes=[],syllables=[]
  for(let j=start;j<Math.min(pitch.length,start+500);j+=10){
   const values=pitch.slice(j,j+10).filter(f=>f>=60&&f<1000).sort((a,b)=>a-b)
   const key=values.length>2?Math.round(69+12*Math.log2(values[values.length>>1]/440)):0
   if(notes.length&&key===notes.at(-1)[0])notes.at(-1)[1]+=.1
   else{
    notes.push([key,.1])
    if(key)syllables.push(vowel)
   }
  }
  if(!syllables.length)continue
  voiced+=syllables.length
  const frames=[]
  const {y,gain}=sing('male',{t0:0,vibrato:3,notes,syllables},frames)
  voices.push({t:start/100,body:'male',frames:frames.slice(0,120)})
  for(let j=0;j<120000&&j+start*240<n&&j*2+1<y.length;j++){
   output[start*240+j]=(y[2*j]+y[2*j+1])*.5*gain*Math.min(1,j/150,(120000-j)/150)
  }
 }
 if(!voiced)throw Error('No pitched vocal was found in this section. Try a longer cut.')
 return output
}

function articulate(input,source){
 const out=new Float32Array(input.length)
 for(let f=85;f<9400;f*=1.23){
  const w=Math.PI*2*f/24000,a=Math.sin(w)/7,b=2*Math.cos(w)/(1+a),c=(a-1)/(1+a),g=a/(1+a)
  let x1=0,x2=0,y1=0,y2=0,voice=0,energy=0
  for(let i=2;i<input.length;i++){
   const x=g*(input[i]-input[i-2])+b*x1+c*x2
   const y=g*(source[i]-source[i-2])+b*y1+c*y2
   x2=x1;x1=x;y2=y1;y1=y
   energy+=.005*(x*x-energy)
   voice+=.005*(y*y-voice)
   const balance=Math.min(.95,voice/(voice+.0000008))
   // Preserve unvoiced consonants, particularly above 5 kHz.
   const amount=f>5000?.07:balance
   out[i]+=x*(1-amount)+y*amount*Math.min(12,Math.sqrt(energy/(voice+1e-9)))
  }
 }
 let a=0,b=0,peak=0
 for(let i=0;i<out.length;i++){a+=input[i]**2;b+=out[i]**2;peak=Math.max(peak,Math.abs(out[i]))}
 const gain=Math.min(.96/peak,Math.sqrt(a/b))
 if(!Number.isFinite(gain)||!peak)throw Error('No audible vocal returned.')
 for(let i=0;i<out.length;i++)out[i]*=gain
 return out
}
self.onmessage=async({data:{pitch,input}})=>{
 try{
  await loadVoice()
  const voices=[]
  const output=articulate(input,carrier(pitch,input.length,voices))
  postMessage({output,voices},[output.buffer,...voices.flatMap(v=>v.frames.map(f=>f.buffer))])
 }catch(e){postMessage({error:e.message})}
}
