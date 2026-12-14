// Isolated singing, mono 8 kHz. Normalized correlation over a 40 ms
// window. Prefer the first strong peak to avoid octave drops.
function pitch(samples,start){
 let power=0;
 for(let i=0;i<320;i++)power+=samples[start+i]**2;
 if(power/320<.000008)return 0;
 const r=new Float32Array(119);
 let peak=0;
 for(let lag=8;lag<=118;lag++){
  let xy=0,yy=0;
  for(let i=0;i<320;i++){
   const y=samples[start+i+lag];
   xy+=samples[start+i]*y;yy+=y*y;
  }
  r[lag]=xy/Math.sqrt(power*yy||1);
  peak=Math.max(peak,r[lag]);
 }
 for(let k=9;k<118;k++){
  if(r[k]<Math.max(.75,.93*peak)||r[k]<r[k-1]||r[k]<=r[k+1])continue;
  const lag=k+.5*(r[k-1]-r[k+1])/(r[k-1]+r[k+1]-2*r[k]);
  return Math.round(69+12*Math.log2(8000/lag/440));
 }
 return 0;
}
export function keyOf(notes){
 const histogram=Array(12).fill(0);
 for(const [,d,p] of notes)histogram[p%12]+=d;
 const fit=histogram.map((_,root)=>[2,0,1,0,1.3,1,0,1.6,0,1,0,1].reduce((v,w,k)=>v+w*histogram[(root+k)%12],0));
 return fit.indexOf(Math.max(...fit));
}
// A melody-only input gets a simple diatonic piano part, not an inferred
// copy of the original arrangement. Mixer mode can supply a different band.
export function accompany(s,channel,key){
 const c=channel===0?1:0,band=[];
 for(let t=0;t<s.end;t+=4){
  const ns=s.tracks[channel].filter(([a,d])=>a<t+4&&a+d>t);
  if(!ns.length)continue;
  const chords=[[0,4,7],[2,5,9],[4,7,11],[5,9,12],[7,11,14],[9,12,16]];
  const score=ch=>ns.reduce((v,[a,d,p])=>v+(ch.some(x=>(p-key-x)%12===0)?Math.min(t+4,a+d)-Math.max(t,a):0),0);
  const chord=chords.sort((a,b)=>score(b)-score(a))[0];
  const base=key+36+(key+chord[0]<6?12:0);
  for(let i=0;i<4&&t+i<s.end;i++)band.push([t+i,1.7,base+chord[[0,2,1,2][i]],i===0?72:54,c,[]]);
 }
 s.programs[c]=0;s.pans[c]=64;
 return band;
}
export function transcribe(samples,bpm,update){
 const duration=samples.length/8000,rate=bpm/60,end=duration*rate;
 const values=[],notes=[];
 for(let i=0;i+438<samples.length;i+=160){
  if(i%80000===0)update('Tracing the vocal melody',.1+.35*i/samples.length);
  values.push(pitch(samples,i));
 }
 const filtered=values.map((v,i)=>values.slice(Math.max(0,i-2),i+3).sort((a,b)=>a-b)[2]||0);
 for(let i=0;i<filtered.length;){
  const p=filtered[i];let j=i+1;
  while(j<filtered.length&&filtered[j]===p)j++;
  if(p&&j-i>=4)notes.push([i*.02*rate,(j-i)*.02*rate,p,92,0,[]]);
  i=j;
 }
 if(notes.length<8)throw Error('No clear singing melody found. Use a dry vocal stem without the band.');
 return {tracks:[notes],grid:[0,end],times:[0,duration],duration,end,programs:[53,0],pans:[64,64],stats:[{channel:0,track:'Voice'}]};
}
