// Cast discovery engine. Key-free search across free sources so anyone can find new
// 3D characters and voices from inside Chimera:
//   Sketchfab Data API v3   — over a million Creative Commons 3D models (download needs the user's own Sketchfab login).
//   Hugging Face Hub API    — open voice-clone / TTS / singing-conversion model cards (RVC, OpenVoice, XTTS families).
//   Wikipedia REST          — live portraits and reference summaries for video prompts.
//   Ready Player Me         — stylized humanoid GLB avatars; search needs a free API key, avatar fetch by id does not.
//   VRoid Hub               — anime character .vrm models; OAuth client id, optional.
// Every function returns normalized rows {title,url,source,detail} and degrades to direct search-page links offline.
const json=async(url,options)=>{
 const r=await fetch(url,options);
 if(!r.ok)throw Error(r.status+' '+r.statusText);
 return r.json();
};

// --- 3D models -----------------------------------------------------------
export async function searchModels(query,{page=1}={}){
 try{
  const data=await json('https://api.sketchfab.com/v3/search?type=models&downloadable=true'+
   '&q='+encodeURIComponent(query)+'&page_size=24&page='+page);
  return (data.results||[]).map(m=>({title:m.name,url:'https://sketchfab.com/3d-models/'+m.uid,
   uid:m.uid,source:'Sketchfab',detail:(m.license?.label||'Creative Commons')+' · '+(m.viewCount??0)+' views'}));
 }catch{return [searchModelsLink(query)]}
}
export function searchModelsLink(q){return {title:'Search Sketchfab for “'+q+'”',url:'https://sketchfab.com/search?q='+encodeURIComponent(q)+'&downloadable=true',source:'Sketchfab',detail:'Open in a new tab'}}

// --- Voices ---------------------------------------------------------------
const VOICE_QUERIES=['voice conversion singing','rvc voice clone','openvoice tts','xtts voice cloning','singing voice synthesis'];
export async function searchVoices(query){
 const q=(query||'').trim()||'voice clone';
 try{
  const data=await json('https://huggingface.co/api/models?search='+encodeURIComponent(q)+'&sort=downloads&direction=-1&limit=24');
  return (Array.isArray(data)?data:[]).map(m=>({title:m.id,url:'https://huggingface.co/'+m.id,source:'Hugging Face',
   detail:(m.downloads??0)+' downloads'+(m.pipeline_tag?' · '+m.pipeline_tag:'')}));
 }catch{return [searchVoicesLink(q)]}
}
export function searchVoicesLink(q){return {title:'Search Hugging Face for “'+q+'”',url:'https://huggingface.co/models?search='+encodeURIComponent(q),source:'Hugging Face',detail:'Open in a new tab'}}
// Curated, permanently useful starting points regardless of network.
export const voiceStarterPacks=[
 {title:'Real-Time-Voice-Cloning (Synthesizer GT)',url:'https://harrisonfischberg.com/go/rtvc',source:'Hugging Face',detail:'Classic zero-shot clone · demo space'},
 {title:'OpenVoice V2',url:'https://github.com/myshell-ai/OpenVoice',source:'GitHub',detail:'Fast instant voice cloning, MIT'},
 {title:'Coqui XTTS-v2',url:'https://huggingface.co/coqui/XTTS-v2',source:'Hugging Face',detail:'17-language cloning TTS'},
 {title:'RVC WebUI (Retrieval-based Voice Conversion)',url:'https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI',source:'GitHub',detail:'Turn any rendered stem into a celebrity timbre'}
];

// --- Reference information --------------------------------------------------
export async function wikiSummary(title){
 const data=await json('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title),{signal:AbortSignal.timeout(3500)});
 return {title:data.title,extract:data.extract,url:data.content_urls?.desktop?.page,portrait:data.thumbnail?.source||null};
}
export async function wikiPortrait(title){
 try{return (await wikiSummary(title)).portrait}catch{return null}
}

// --- Ready Player Me ---------------------------------------------------------
const rpmKey=()=>{try{return localStorage.getItem('chimera-rpm-key')||''}catch{return ''}};
export function setRpmKey(key){try{localStorage.setItem('chimera-rpm-key',key.trim())}catch{}}
export async function searchAvatars(query){
 const key=rpmKey();
 if(!key)return [searchModelsLink(query+' avatar')];
 try{
  const data=await json('https://api.readyplayer.me/v1/avatars?q='+encodeURIComponent(query)+'&limit=24',{headers:{Authorization:'Bearer '+key}});
  return (data.avatars||[]).map(a=>({title:a.name||'Ready Player Me avatar',url:'https://models.readyplayer.me/'+a.id+'.glb',
   source:'Ready Player Me',detail:a.isPublic?'Public GLB':'Private'}));
 }catch{return [searchModelsLink(query+' ready player me')]}
}

// --- VRoid Hub -----------------------------------------------------------------
const vroidId=()=>{try{return localStorage.getItem('chimera-vroid-client')||''}catch{return ''}};
export function setVroidClient(id){try{localStorage.setItem('chimera-vroid-client',id.trim())}catch{}}
export async function searchCharacters(query){
 const id=vroidId();
 if(!id)return [searchModelsLink(query+' vroid')];
 try{
  // VRoid Hub needs an OAuth token; with only a client id we surface the hub page instead.
  return [{title:'Search VRoid Hub for “'+query+'”',url:'https://hub.vroid.com/search?q='+encodeURIComponent(query),source:'VRoid Hub',detail:'Add your client id in settings to enable API search'}];
 }catch{return [searchModelsLink(query)]}
}

// --- One call for the UI ------------------------------------------------------
export async function discover(kind,query){
 switch(kind){
  case '3d':return searchModels(query);
  case 'avatar':return searchAvatars(query);
  case 'character':return searchCharacters(query);
  case 'voice':return [...voiceStarterPacks,...(await searchVoices(query))];
  default:return [];
 }
}

// --- ElevenLabs exact-voice playback ---------------------------------------
// Optional user key. With a celebrity voice id from the ElevenLabs library you can hear
// the real person speak instantly; without a key the Hugging Face links above still work.
const elKeyStore=()=>{try{return localStorage.getItem('chimera-eleven-key')||''}catch{return ''}};
export const elevenKey=elKeyStore;
export function setElevenKey(key){try{localStorage.setItem('chimera-eleven-key',key.trim())}catch{}}
export async function elevenSpeak(voiceId,text){
 const key=elKeyStore();
 if(!key)throw Error('Add an ElevenLabs API key first.');
 const id=(voiceId||'').trim();
 if(!id)throw Error('Enter the ElevenLabs voice id for this celebrity (Voice Library → copy id).');
 const url='https://api.elevenlabs.io/v1/text-to-speech/'+encodeURIComponent(id)+'?output_format=mp3_44100';
 const r=await fetch(url,{method:'POST',headers:{'xi-api-key':key,'Content-Type':'application/json'},
  body:JSON.stringify({text,model_id:'eleven_multilingual_v2'})});
 if(!r.ok)throw Error('ElevenLabs answered '+r.status+'. Check the key and voice id.');
 return r.blob();
}

// Optional, explicit public sharing. Never used for local generation.
export async function hostFile(file){
 const form=new FormData();
 form.append('reqtype','fileupload');form.append('time','72h');form.append('fileToUpload',file);
 try{
  const r=await fetch('https://litterbox.catbox.moe/resources/internals/api.php',{method:'POST',body:form});
  const t=(await r.text()).trim();
  if(r.ok&&/^https:\/\//.test(t))return t;
 }catch{}
 throw Error('The anonymous file host rejected the upload. Try a smaller file or paste a URL instead.');
}

const local='http://127.0.0.1:8188';
const result=(requestId,status,videoUrl=null)=>{
 if(!requestId)throw Error('Missing video job ID.');
 return {requestId,status,videoUrl};
};
async function upload(file){
 const form=new FormData();
 const ext=file.name.split('.').pop().toLowerCase();
 if(!['png','jpg','jpeg','webp','mp3','wav','flac','m4a','ogg'].includes(ext))throw Error('Unsupported reference file.');
 form.append('image',file,crypto.randomUUID()+'.'+ext);
 return (await json(local+'/upload/image',{method:'POST',body:form})).name;
}
function wanSize(resolution,aspectRatio){
 const [w,h]=resolution==='240p'?[416,240]:resolution==='720p'?[1280,704]:[832,480];
 return [aspectRatio==='16:9'?w:h,aspectRatio==='9:16'?w:h];
}
export async function submitVideo({prompt,image,file,audioUrl,duration,aspectRatio,resolution}){
 try{await json(local+'/system_stats',{signal:AbortSignal.timeout(8000)})}
 catch{throw Error('Cannot reach ComfyUI. Check the private tunnel on this Mac and allow local network access.')}
 const graph=await json(new URL('./comfyui-workflow.json',import.meta.url));
 graph[4].inputs.text=prompt;
 const latent=graph[6].inputs;
 if(!Number.isInteger(duration)||duration<1||duration>5)throw Error('Invalid shot length.');
 [latent.width,latent.height]=wanSize(resolution,aspectRatio);
 latent.length=16*duration+1;
 graph[8].inputs.seed=crypto.getRandomValues(new Uint32Array(1))[0];
 if(image){
  graph[12]={class_type:'LoadImage',inputs:{image:await upload(image)}};
  latent.start_image=['12',0];
 }
 if(file||audioUrl){
  if(!file){
   const url=new URL(audioUrl);
   if(url.protocol!=='https:')throw Error('Use an HTTPS audio URL.');
   const res=await fetch(url,{credentials:'omit'});
   if(!res.ok)throw Error('Audio unavailable. Choose a file instead.');
   file=new File([await res.blob()],url.pathname.split('/').pop());
  }
  graph[13]={class_type:'LoadAudio',inputs:{audio:await upload(file)}};
  graph[10].inputs.audio=['13',0];
 }
 const data=await json(local+'/prompt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:graph})});
 return result(data.prompt_id,'queued');
}
export async function pollVideo(id){

 const job=(await json(local+'/history/'+encodeURIComponent(id)))[id];
 if(!job)return result(id,'rendering');
 if(job.status?.status_str==='error')throw Object.assign(Error('Wan failed. Check ComfyUI history for details.'),{failed:true});
 const file=Object.values(job.outputs?.[11]||{}).flat().find(f=>f?.filename?.endsWith('.mp4'));
 if(!file){
  if(job.status?.completed)throw Error('ComfyUI returned no MP4.');
  return result(id,'rendering');
 }
 const {filename,subfolder='',type='output'}=file;
 return result(id,'completed',local+'/view?'+new URLSearchParams({filename,subfolder,type}));
}

// Public CC0 fixture and user-authorized Sketchfab downloads. Never cache a token or signed URL.
export async function loadModel(id,token){
 const deer=id==='deer';
 if(!deer&&!/^[0-9a-f]{32}$/i.test(id))throw Error('Invalid Sketchfab model ID.');
 const db=await new Promise(resolve=>{
  const req=indexedDB.open('chimera-models',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('glb');
  req.onsuccess=()=>resolve(req.result);
  req.onerror=req.onblocked=()=>resolve(null);
 }).catch(()=>null);
 try{
  const key='v1:'+id;
  const cached=db&&await new Promise(resolve=>{
   const req=db.transaction('glb').objectStore('glb').get(key);
   req.onsuccess=()=>resolve(req.result);req.onerror=()=>resolve(null);
  });
  if(cached)return cached;
  let url='./cast/deer.glb';
  if(!deer){
   if(!token)throw Error('Enter your Sketchfab token, or choose a local GLB.');
   const data=await json('https://api.sketchfab.com/v3/models/'+id+'/download',{
    headers:{Authorization:'Token '+token},redirect:'error'});
   url=data.glb?.url;
   if(!url||new URL(url).protocol!=='https:')throw Error('No GLB available. Download and convert the glTF first.');
  }
  const r=await fetch(url,{credentials:'omit'});
  if(!r.ok||Number(r.headers.get('content-length'))>33554432)throw Error('Download failed or exceeds 32 MiB.');
  const bytes=validateModel(await r.arrayBuffer());
  if(db)try{db.transaction('glb','readwrite').objectStore('glb').put(bytes,key)}catch{}
  return bytes;
 }finally{db?.close()}
}
export function validateModel(bytes){
 if(bytes.byteLength<20||bytes.byteLength>33554432||new DataView(bytes).getUint32(0)!==0x676c5446)
  throw Error('Choose a self-contained GLB up to 32 MiB.');
 return bytes;
}

function deviceShot(worker,params,report,signal){
 return new Promise((resolve,reject)=>{
  const stop=()=>reject(Error('Render stopped.'))
  if(signal?.aborted)return stop()
  signal?.addEventListener('abort',stop,{once:true})
  function finish(cb,value){signal?.removeEventListener('abort',stop);cb(value)}
  worker.onerror=()=>finish(reject,Error('WebGPU worker stopped. Try a smaller resolution or RunPod.'))
  worker.onmessage=({data})=>{
   if(data.message)report(data.message)
   else if(data.bytes)finish(resolve,new Blob([data.bytes],{type:'video/mp4'}))
   else finish(reject,Error(data.error||'GPU render failed.'))
  }
  worker.postMessage(params)
 })
}

// Keep completed shots and the active job ID while the workshop stays open.
// A retry after a network dropout can pick up the same render.
export async function sequence(args,state,report){
 const engine=await import('./wan-sequence.js?v=2');
 const [width,height]=wanSize(args.resolution,args.aspectRatio);
 await engine.checkEncoder(width,height);
 state.plan??=await engine.plan(args.file,args.audioUrl,args.duration);
 const {duration,audio,shots}=state.plan;
 if(args.director&&!state.directed){
  state.directed=await (await import('./director.js?v=1')).direct(args,state.plan,report)
  return null
 }
 const list=state.directed?.list
 if(list?.some(shot=>!shot.scene))throw Error('Describe every scene.')
 args.angles=list?.map(shot=>shot.camera)
 const actor=args.rig?await (await import('./wan-locked.js?v=2')).performance(args,audio,duration,width,height):null;
 let worker;
 try{
  const scenes=args.rig?args.prompt.split(/\n+/).map(x=>x.trim()).filter(Boolean):[];
  if(args.rig&&!scenes.length)throw Error('Describe the background for the performer.')
  const clips=state.clips;
  for(let i=0;i<shots;i++){
   if(clips[i])continue;
   const section=Math.floor(i/9)+1;
   const label=(shots>9?'Section '+section+' of '+Math.ceil(shots/9)+' · ':'')+'Shot '+(i+1)+' of '+shots+' · ';
   report(label+'preparing');
   if(!state.job){
    const cut=args.image&&args.cutEvery&&i%args.cutEvery===0;
    const sceneChange=!!list||args.device||scenes.length>1;
    const image=i===0||cut||sceneChange?args.image:await engine.boundary(clips[i-1]);
    const prompt=actor?'Empty cinematic background, unoccupied, no people or animals, empty foreground. '+(list?.[i].scene||scenes[i%scenes.length])+'. Gentle camera drift and soft depth of field.':args.prompt;
    report(label+'submitting');
    const seconds=Math.min(5,Math.ceil(duration-i*5));
    if(args.device){
     worker??=new Worker('wan-browser.js?v=1',{type:'module'})
     clips[i]=await deviceShot(worker,{width,height,prompt,seconds},m=>report(label+m),args.signal)
     continue
    }
    state.job=await submitVideo({...args,image,prompt,duration:seconds,file:null,audioUrl:''});
   }
   const deadline=Date.now()+3600000;
   while(!state.job.videoUrl){
    report(label+state.job.status);
    if(Date.now()>deadline)throw Error('Check the ComfyUI queue for '+state.job.requestId);
    await new Promise(r=>setTimeout(r,2200));
    try{state.job=await pollVideo(state.job.requestId)}
    catch(error){if(error.failed)state.job=null;throw error}
   }
   report(label+'downloading');
   const response=await fetch(state.job.videoUrl);
   if(!response.ok)throw Error('Cannot retrieve shot '+(i+1));
   clips[i]=await response.blob();
   state.job=null;
  }
  report('Stitching '+shots+' shots…');
  return await engine.assemble(clips,duration,audio,f=>report('Stitching · '+Math.floor(f*100)+'%'),actor);
 }finally{worker?.terminate();actor?.dispose()}
}

// --- Voice conversion service (RVC on the RunNode box or a local helper) ----
// Contract: POST {serviceUrl}/convert with multipart fields `audio` (the rendered
// mix WAV) and `character` (registry name). The service returns audio in that
// character's timbre. Configure once via the Generate-sound flow; stored locally.
const voiceUrlStore=()=>{try{return localStorage.getItem('chimera-voice-url')||''}catch{return ''}};
export function voiceUrl(){return voiceUrlStore()}
export function setVoiceUrl(url){try{localStorage.setItem('chimera-voice-url',url.trim())}catch{}}
export async function convertVocal(blob,character){
 const url=voiceUrlStore();
 if(!url)throw Error('No voice conversion service configured.');
 const form=new FormData();
 form.append('audio',new File([blob],'mix.wav',{type:'audio/wav'}));
 form.append('character',character);
 const r=await fetch(url.replace(/\/+$/,'')+'/convert',{method:'POST',body:form});
 if(!r.ok)throw Error('The voice service answered '+r.status+'.');
 return r.blob();
}

// --- Internet image scan -----------------------------------------------------
// Resolve capitalized names in any text (vision notes, scene descriptions) to
// Wikipedia portraits so every named person can be attached as a reference.
// Key-free and CORS-open; agents may go deeper with the glebis/claude-skills
// google-image-search skill server-side (SerpApi). See docs/CELEBRITY-CAST.md.
const NAME_STOP=new Set(['Make','The','A','An','In','On','At','It','Its','His','Her','Their','My','Your','And','But','So','Then','With','For','From','Into','Over','Very','Really','Please','Also','Add','Use','Sing','Sings','Wearing','Walking','Standing','Sitting','Dancing','Against','Behind','Beside','Near','While','During','Every','All','Some','Any','Who','That','This','These','Those']);
export async function scanPeople(text,{max=8}={}){
 const found=[],seen=new Set();
 const re=/\b[A-Z][a-zA-Z.]+(?:\s+(?:von|de|van)\s+[A-Za-z]+)?(?:\s+[A-Z][a-zA-Z.]+){0,2}\b/g;
 for(const m of String(text||'').match(re)||[]){
  if(found.length>=max)break;
  const name=m.trim().replace(/\.$/,''),key=name.toLowerCase();
  if(seen.has(key))continue;seen.add(key);
  const words=name.split(/\s+/).filter(Boolean);
  if(words.every(w=>NAME_STOP.has(w)))continue;
  try{
   const s=await json('https://en.wikipedia.org/w/rest.php/v1/search/page?q='+encodeURIComponent(name)+'&limit=1');
   const hit=(s.pages||[])[0];
   if(!hit)continue;
   const w=await wikiSummary(hit.title);
   if(w?.portrait)found.push({name,page:w.title,portrait:w.portrait});
  }catch{}
 }
 return found;
}
