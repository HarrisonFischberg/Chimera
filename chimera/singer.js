import {loadVoice,sing} from './synth.js?v=26';
self.onmessage=async({data:{body,score,capture}})=>{
 try{
  await loadVoice();
  const frames=capture?[]:null;
  const {y,gain}=sing(body,score,frames);
  const packed=frames&&(score.profile||score.mouthOnly)?Uint8Array.from(frames):null;
  postMessage({y,gain,frames:packed||frames},[y.buffer,...(packed?[packed.buffer]:frames?.map(f=>f.buffer)||[])]);
 }catch{postMessage({error:true})}
};
