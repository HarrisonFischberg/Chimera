// One dedicated worker per lookup or render. Terminating it cancels work and
// releases the WebAssembly heaps. Rendering has no access to provider keys.
import {arrange} from './arrange.js?v=10';
import {band,master,unzip,vocals} from './synth.js?v=25';
import {cast} from './performers.js?v=21';
import {activeRoles,castBand,castLines} from './ensemble.js';
const update=(message,progress)=>postMessage({message,progress});
async function score(ref){
 if(['queen','bird','chop-suey','stairway','time','aerials','always','mahna'].includes(ref.id))return JSON.parse(await unzip(ref.id+'.gzdata'));
 return ref;
}
self.onmessage=async e=>{
 try{
  const {type,params}=e.data;
  if(type==='lookup'){
   const {discover}=await import('./discover.js?v=19');
   const song=await discover(params,update);
   postMessage({result:song});return;
  }
  const {a,b,whole,speed}=params;
  update('Mapping melody to the beat',.02);
  const A=await score(a),B=a.id===b.id?A:await score(b);
  let {takes,events,lyricTakes,...meta}=arrange(A,B,whole,speed/100);
  // Recheck the actual clock after a tempo change or mixer transformation.
  if(whole&&A.review){
   const clipped=takes.length!==A.voices.length||meta.lines.some(([start,end])=>start>=end);
   const rushed=takes.some(([,,,part])=>{
    const count=part.syllables.filter(s=>!s.melisma).length;
    const voiced=part.notes.reduce((sum,[pitch,d])=>sum+(pitch?d:0),0);
    return count>=4&&voiced/count<.10;
   });
   if(clipped||rushed)throw Object.assign(Error('This tempo or backing cuts off or rushes the vocals. Try a slower tempo or a different backing.'),{code:'tempo'});
  }
  if(type==='ensemblePlan'){
   postMessage({result:{lines:meta.lines,duration:meta.duration,roles:activeRoles(B.programs,events)}});
   return;
  }
  let backingScore=B;
  if(params.ensemble){
   takes=castLines(lyricTakes,params.ensemble,B.key);
   const arrangement=castBand(B.programs,events,params.ensemble.players);
   backingScore={...B,programs:arrangement.programs};
   events=arrangement.events;
  }
  if(params.clipSeconds){
   meta.duration=Math.min(meta.duration,params.clipSeconds);
   for(let i=takes.length-1;i>=0;i--)if(takes[i][0]>=meta.duration)takes.splice(i,1);
  }
  // Keep long renders within mobile memory limits. The voice runs at 48 kHz.
  const hz=meta.duration>140?24000:48000,len=Math.round(meta.duration*hz);
  meta.duration=len/hz;
  update('Loading the instrument bank',.04);
  // A celebrity or custom voice can override the vocal take without a 3D rig.
 const profile=params.profile||(Object.hasOwn(cast,params.performer)?cast[params.performer]:null);
  if(profile&&!params.ensemble)for(const take of takes){
   take[1]=profile[1];
   take[3]={...take[3],profile,vibrato:profile[2]};
  }
  const scene=!whole?null:(profile||params.ensemble)?{voices:[],mouth:new Uint8Array(2*Math.ceil(meta.duration*24))}:{events,programs:B.programs,voices:[]};
  // The band runs on this worker while the phrase pool sings on its own threads.
  const [backing,vocal]=await Promise.all([
   events.length?band(backingScore,events,len,hz,()=>{}):[new Float32Array(len),new Float32Array(len)],
   vocals(A.id,takes,len,hz,update,scene)
  ]);
  update('Balancing the vocal',.87);
  master(vocal,hz,.086,1.12);
  update('Mixing the band',.93);
  if(events.length)master(backing,hz,.1,whole?4:1.62);
  const audio=[vocal,backing];
  postMessage({result:{...meta,hz,audio,scene}},[...audio.flat().map(x=>x.buffer),...(scene?.mouth?[scene.mouth.buffer]:scene?.voices.flatMap(v=>v.frames.map(f=>f.buffer))||[])]);
 }catch(err){postMessage({code:err.code,error:err.message||'Unable to process the score.'})}
};
