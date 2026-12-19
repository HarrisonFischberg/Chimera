import {clamp,interpolate} from './arrange.js';
async function file(name){
 const r=await fetch(name,{credentials:'omit'});
 if(!r.ok)throw Error('Could not download studio assets. Check the connection and retry.');
 return r;
}
async function wasm(name){return (await WebAssembly.instantiate(await (await file(name)).arrayBuffer())).instance.exports}
export async function unzip(name){
 const bytes=(await file(name)).body;
 return new Response(bytes.pipeThrough(new DecompressionStream('gzip'))).text();
}
const encoder=new TextEncoder(),decoder=new TextDecoder();
let voice,wordsLoaded=false;
export async function loadVoice(words=false){
 voice??=await wasm('voice.wasm');
 if(voice.chimera_layout_version()!==1||voice.chimera_gesture_record_size()!==272)throw Error('Voice engine version mismatch.');
 if(words&&!wordsLoaded){const {SLANG_Dictionary}=await import('./slang.js?v=1');call('g2pLoad',{text:(await unzip('cmu.gzdata'))+'\n'+SLANG_Dictionary});wordsLoaded=true}
}
export function call(fn,data){
 const x=voice,b=encoder.encode(JSON.stringify({fn,...data})),ptr=x.chimera_alloc(b.length);
 new Uint8Array(x.memory.buffer,ptr,b.length).set(b);
 const status=x.chimera_call(ptr,b.length);
 x.chimera_free(ptr,b.length);
 const out=JSON.parse(decoder.decode(new Uint8Array(x.memory.buffer,x.chimera_result_ptr(),x.chimera_result_len())));
 if(status)throw Error('The voice engine could not interpret this phrase.');
 return out;
}
// Gesture layout v1, Chimera engine (MIT). Each record has 30 f64 fields and a label.
const controls='jaw tbX tbY ttX ttY ttCurl root lipAp lipProt lipWidth labiodental velum larynx epilarynx ventricular lateral dorsum abduction closure breath f0 vibrato'.split(' ');
function schedule(h,gestures){
 const x=voice;
 if(gestures.length>4000)throw Error('This vocal phrase is too long.');
 const bytes=new Uint8Array(x.memory.buffer,x.engine_records(h),gestures.length*272);
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
 for(let i=0;i<gestures.length;i++){
  const g=gestures[i],base=272*i;
  const head=[g.t0,g.t1,g.rampIn,g.rampOut,g.strength,g.speed,g.releaseHold,g.tag];
  for(let j=0;j<8;j++)view.setFloat64(base+j*8,head[j]??NaN,true);
  for(let j=0;j<22;j++)view.setFloat64(base+64+j*8,g.targets[controls[j]]??NaN,true);
  bytes[base+240]=255;
  if(g.label!=null)bytes[base+240]=encoder.encodeInto(g.label,bytes.subarray(base+241,base+265)).written;
 }
 x.engine_schedule(h,gestures.length,0,1);
}
// The acoustic engine and the rig share the same gesture clock. A frame spans
// 2000 samples. Preserve short bilabial seals even between telemetry snapshots.
export function articulate(frames,gestures){
 for(const {label,t0,t1,targets} of gestures){
  const seal=/^(m|p|b)$/.test(label)||targets.lipAp<0;
  const teeth=/^(f|v)$/.test(label);
  if(!seal&&!teeth)continue;
  const start=Math.round(t0*24),end=Math.max(start+1,Math.round(t1*24));
  for(let f=Math.max(start,0);f<end&&2*f<frames.length;f++){
   frames[2*f]=seal?0:Math.min(32,frames[2*f]);
   frames[2*f+1]=140;
  }
 }
}
function phrase(body,score,frames){
 const x=voice,h=x.engine_new(48000);
 try{
  x.engine_set_body(h,+(body==='female'),+(body==='child'));
  let i=0, t=score.t0,end=0,notes=[],gestures=[];
  function flush(){
   if(!notes.length)return;
   const plan=call('planSong',{notes,options:{body,bpm:60,t0:t,vibrato:score.vibrato??12}});
   gestures.push(...plan.gestures);
   for(const n of notes)t+=n.beats;
   end=Math.max(end,plan.end);notes=[];
  }
  for(const [midi,beats] of score.notes){
   if(midi>0)notes.push({midi,beats,syl:score.syllables[i++]});
   else{flush();t+=beats}
  }
  flush();
  const patch=new Float64Array(x.memory.buffer,x.engine_values(h),12);
  patch.fill(NaN);patch[0]=440*2**((score.notes.find(n=>n[0]>0)[0]-69)/12);patch[2]=9;patch[4]=.55;patch[10]=1;
  if(score.profile){
   const [, , ,presence,rate]=score.profile;
   patch[8]=rate;
   patch[11]=.4+.48*presence;
  }
  x.engine_set_source(h);
  if(!score.curve&&!score.profile){
   // Preserve the score's intended depth on sustained notes. Keep quick
   // transitions steady so the following consonant lands on a clean pitch.
   for(const g of gestures)if(g.label==='vibrato'&&g.targets.vibrato!=null){
    const span=g.t1-g.t0;
    g.targets.vibrato*=clamp(span/.48,.22,1);
    g.rampOut=Math.min(.14,.32*span);
   }
  }
  if(score.curve){
   // Preserve measured slides and vibrato with the same control used for score bends.
   for(const [t,f0] of score.curve){
    gestures.push({t0:t,t1:t+.01,rampIn:.014,rampOut:.016,strength:30,
     targets:{f0},label:'bend'});
   }
   gestures.sort((a,b)=>a.t0-b.t0);
  }
  schedule(h,gestures);
  const data=new Float32Array(Math.round(48000*(end+.4)));
  for(let p=0;p<data.length;p+=2000){
   const n=Math.min(2000,data.length-p),addr=x.engine_render(h,n);
   data.set(new Float32Array(x.memory.buffer,addr,n),p);
   if(frames){
    // One snapshot per 24 fps frame at the engine's native 48 kHz.
    const ptr=x.engine_telemetry(h),a=new Float64Array(x.memory.buffer,ptr,16);
    if(score.profile||score.mouthOnly){
     // Articulator values are in cm. Keep just the mouth and performance gate.
     const v=new Float64Array(x.memory.buffer,ptr,26);
     const strength=Math.min(1,Math.sqrt(Math.max(0,v[6])*48));
     const open=clamp((.33*v[16]+.67*v[23]-.09)/1.53,0,1);
     frames.push(Math.round(255*open*strength),Math.round(255*clamp(v[25]-.16*v[24],0,1)));
     continue;
    }
    const size=16+a[11]+3*(a[12]+a[13])+2*a[14];
    frames.push(Float32Array.from(new Float64Array(x.memory.buffer,ptr,size)));
   }
  }
  if(frames&&(score.profile||score.mouthOnly))articulate(frames,gestures);
  return data;
 }finally{x.engine_free(h)}
}
const soft=new Set("'cause and as for but if i a the to you with it be so this of re by ve at ~".split(' '));
function dynamics(data,score){
 const grid=[0],levels=[.48];
 let clock=score.t0,k=0;
 for(const [p,d] of score.notes){
  if(p>0){
   const q=score.syllables[k++],accent=soft.has(q.text.toLowerCase())?.73:q.nucleus.stress?1.07:.94;
   grid.push(clock-.016,clock+Math.min(.071,.21*d),clock+.6*d,clock+.93*d);
   levels.push(.88*accent,1.09*accent,.96*accent,(d>.86?.67:.9)*accent);
  }
  clock+=d;
 }
 grid.push(clock+.13);levels.push(.21);
 // A broad resonant peak separates voices even on short notes without vibrato.
 const profile=score.profile,presence=.22+(profile?.[3]??0);
 const center=profile?(profile[1]==='female'?1750:1330)+profile[3]*840+(profile[4]-5)*260:0;
 const w=2*Math.PI*center/48000,alpha=Math.sin(w)/2.8;
 const A=profile?10**((2.4+profile[2]*.09)/40):1,den=1+alpha/A;
 const b0=(1+alpha*A)/den,b1=-2*Math.cos(w)/den,b2=(1-alpha*A)/den,a2=(1-alpha/A)/den;
 let z1=0,z2=0;
 let lo=0,mid=0,env=0,sum=0,idx=1,bright=0,sibilance=0,expression=1;
 const energy=score.energy;
 const levelsByTime=energy?.filter(x=>x>.035).sort((a,b)=>a-b);
 const reference=levelsByTime?.[Math.floor(levelsByTime.length*.65)]||.5;
 for(let i=0;i<data.length;i++){
  lo+=.0117*(data[i]-lo);
  let y=data[i]-lo;
  if(profile){
   const filtered=b0*y+z1;
   z1=b1*(y-filtered)+z2;z2=b2*y-a2*filtered;
   y=filtered;
  }
  mid+=.25*(y-mid);
  let f=Math.tanh(1.52*(y+presence*(y-mid)))/1.52;
  env+=.0007*(f*f-env);
  const t=i/48000;
  while(idx<grid.length-1 && t>=grid[idx])idx++;
  const frac=clamp((t-grid[idx-1])/(grid[idx]-grid[idx-1]),0,1);
  f*=clamp((.18/(.021+Math.sqrt(Math.max(0,env))))**.37,.52,2.1)*(levels[idx-1]*(1-frac)+levels[idx]*frac);
  // Tame sustained high-frequency spikes without softening brief consonant attacks.
  bright+=.54*(f-bright);
  const air=f-bright;
  sibilance+=.002*(air*air-sibilance);
  if(!profile)f-=air*clamp((sibilance-.00018)*100,0,.43);
  if(energy){
   const level=energy[Math.floor(i/480)-score.energyOffset]??0;
   expression+=.001*(clamp((level/reference)**.42,.32,1.35)-expression);
   f*=expression;
  }
  data[i]=f;sum+=f*f;
 }
 return .08/Math.max(.027,Math.sqrt(sum/data.length));
}
export function sing(body,score,frames){
 const y=phrase(body,score,frames);
 return {y,gain:dynamics(y,score)};
}
// Schedule independent phrases across a small pool, sharing no audio buffers
// between singers. Only the parent owns the two long stereo stems.
export async function vocals(id,takes,len,hz,update,scene){
 const out=[new Float32Array(len),new Float32Array(len)];
 const leadFrames=scene?.mouth&&new Uint8Array(scene.mouth.length/2);
 function place(j,{y,gain,frames}){
  if(frames&&scene.mouth){
   const offset=Math.round(takes[j][0]*24)*2;
   for(let i=0;i<frames.length;i+=2){
    const n=offset+i;
    if(n<0||n>=scene.mouth.length)continue;
    const lead=takes[j][2]==='lead';
    if(!lead&&leadFrames[n/2])continue;
    // A reply must not reopen a lead consonant. Ignore silent phrase padding.
    const seal=frames[i]===0&&frames[i+1]===140;
    if(lead&&(frames[i]||seal)&&!leadFrames[n/2]){
     leadFrames[n/2]=1;
     scene.mouth[n]=0;
    }
    if(frames[i]>scene.mouth[n]){
     scene.mouth[n]=frames[i];scene.mouth[n+1]=frames[i+1];
    }
   }
  }else if(frames)scene.voices.push({t:takes[j][0],body:takes[j][1],frames});
  const [time,,role]=takes[j],pos=Math.round(time*hz);
  const [pan,level]=takes[j][3].duetMix||({lead:[0,1],harmony:[.21,.32],reply:[.38,.84],high:[.4,.78],double:[-.28,.2],left:[-.72,.49],right:[.72,.49],bass:[-.16,.32],air:[.53,.15]})[role]||[0,.6];
  const scale=gain*(id==='bird'&&role!=='lead'?.14:level),a=scale*Math.sqrt(1-pan),b=scale*Math.sqrt(1+pan);
  const step=48000/hz;
  for(let i=Math.max(0,-pos);i+pos<len && i*step<y.length;i++){
   const k=step*i, v=step===1?y[k]:(.25*(y[k-1]||0)+.5*y[k]+.25*(y[k+1]||0));
   out[0][i+pos]+=v*a;out[1][i+pos]+=v*b;
  }
 }
 const hasLead=takes.some(t=>t[2]==='lead');
 let completed=0,next=0;
 const report=()=>update('Singing phrase '+Math.min(completed+1,takes.length)+' of '+takes.length,.13+.73*completed/takes.length);
 const poolSize=Math.min(takes.length,Math.max(1,Math.min(4,Math.floor((navigator.hardwareConcurrency||4)/2))));
 async function lane(){
  let worker;
  if(poolSize>1&&typeof Worker!=='undefined'){
   try{worker=new Worker('singer.js?v=25',{type:'module'})}catch{}
  }
  try{
   while(next<takes.length){
    const j=next++,[,body,,score]=takes[j];
    const capture=!!scene && (['lead','reply'].includes(takes[j][2]) || !hasLead);
    let audio;
    if(worker){
     audio=await new Promise(resolve=>{
      worker.onmessage=e=>resolve(e.data);
      worker.onerror=e=>{e.preventDefault();resolve(null)};
      worker.postMessage({body,score,capture});
     });
    }
    if(!audio?.y){
     worker?.terminate();worker=null;
     await loadVoice();const frames=capture?[]:null;audio={...sing(body,score,frames),frames};
    }
    place(j,audio);completed++;report();
   }
  }finally{worker?.terminate()}
 }
 report();
 await Promise.all(Array.from({length:poolSize},lane));
 return out;
}
export async function band(song,events,len,hz,update){
 const [s,bank]=await Promise.all([wasm('band.wasm'),file('TimGM6mb.sf2').then(r=>r.arrayBuffer())]);
 s._initialize();
 const ptr=s.alloc(bank.byteLength);
 new Uint8Array(s.memory.buffer,ptr,bank.byteLength).set(new Uint8Array(bank));
 if(!s.load(ptr,bank.byteLength,hz))throw Error('The instrument bank could not load.');
 const schedule=[],busy=new Map(),setup=new Set();
 for(const [at,d,p,v,c,curve] of events){
  let slot=0;
  if(curve?.length){
   if(!busy.has(c))busy.set(c,new Array(7).fill(0));
   const times=busy.get(c);
   slot=times.indexOf(Math.min(...times));times[slot++]=at+d;
  }
  const ch=c*8+slot;
  if(!setup.has(ch)){setup.add(ch);s.setup(ch,song.programs[c],song.pans[c])}
  schedule.push([at,2,ch,p,v],[at+d,0,ch,p,0]);
  if(slot){
   const x=curve.map(n=>n[0]),y=curve.map(n=>n[1]);
   for(let t=0;t<d;t+=.014)schedule.push([at+t,1,ch,clamp(Math.round(8192+2048*interpolate(x,y,t/d)),0,16383)]);
  }
 }
 schedule.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const out=[new Float32Array(len),new Float32Array(len)];
 let i=0;
 function emit(end){
  while(i<end){
   const n=Math.min(end-i,4096),addr=s.render(n),y=new Float32Array(s.memory.buffer,addr,2*n);
   for(let j=0;j<n;j++,i++){out[0][i]=y[2*j];out[1][i]=y[2*j+1]}
  }
 }
 let next=0;
 for(const [t,op,ch,p,v] of schedule){
  emit(Math.min(len,Math.round(t*hz)));
  if(i>=next){update('Playing the instruments',.04+.08*i/len);next=i+len/24}
  if(op===1)s.bend(ch,p);else s.note(ch,p,v);
 }
 emit(len);
 return out;
}
// Stereo room, percentile loudness match and block look-ahead gain limiting.
export function master(stem,hz,target,fade){
 const n=stem[0].length, block=hz/20;
 const rms=[],peaks=new Float32Array(Math.ceil(n/block));
 for(let ch=0;ch<2;ch++){
  const a=stem[ch],delays=(ch?[.039,.057,.079,.109]:[.032,.051,.073,.117]).map(s=>Math.round(hz*s));
  const rings=delays.map(d=>new Float32Array(d));let dc=0;
  for(let i=0;i<n;i++){
   dc+=(a[i]-dc)*(175/hz);
   const f=a[i]-dc;
   let wet=0;
   for(let k=0;k<4;k++){
    const j=i%delays[k],value=rings[k][j];
    rings[k][j]=f+value*(.64-.065*k);
    wet+=value;
   }
   a[i]=f+wet*.057;
  }
 }
 for(let i=0,k=0;i<n;i+=block,k++){
  let energy=0,peak=0;
  const end=Math.min(i+block,n);
  for(let j=i;j<end;j++){
   const x=stem[0][j],y=stem[1][j];
   energy+=x*x+y*y;peak=Math.max(peak,Math.abs(x),Math.abs(y));
  }
  peaks[k]=peak;
  const r=Math.sqrt(energy/(2*(end-i)));
  if(r>.0002)rms.push(r);
 }
 if(!rms.length)throw Error('One stem is silent. Choose a different song or section.');
 rms.sort((a,b)=>a-b);
 const gain=target/rms[Math.floor(.69*rms.length)];
 const limit=k=>Math.min(gain,.475/Math.max(.00001,peaks[k-1]||0,peaks[k]||0,peaks[k+1]||0));
 for(let i=0,k=0;i<n;i+=block,k++){
  const g0=limit(k),g1=limit(k+1);
  for(let j=i;j<Math.min(i+block,n);j++){
   const g=(g0+(g1-g0)*(j-i)/block)*Math.min(1,j/(hz*.067),(n-1-j)/(hz*fade));
   stem[0][j]*=g;stem[1][j]*=g;
  }
 }
}
