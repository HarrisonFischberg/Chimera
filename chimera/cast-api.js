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
   source:'Sketchfab',detail:(m.license?.label||'Creative Commons')+' · '+(m.viewCount??0)+' views'}));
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
 const data=await json('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title));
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

// --- HappyWan video bridge (Anil-matcha/happywan-mcp HTTP mode) ---------------
// Run locally: git clone https://github.com/Anil-matcha/happywan-mcp && pip install -r requirements.txt &&
// MUAPI_API_KEY=... python mcp_server.py  → http://localhost:8000. Docs: docs/CELEBRITY-CAST.md.
const bridgeUrl=()=>{try{return localStorage.getItem('chimera-happywan-url')||'http://localhost:8000'}catch{return 'http://localhost:8000'}};
export function setBridgeUrl(url){try{localStorage.setItem('chimera-happywan-url',url.trim())}catch{}}
export async function happywanCall(tool,args){
 const r=await fetch(bridgeUrl()+'/mcp/tools/'+encodeURIComponent(tool)+'/call',{method:'POST',
  headers:{'Content-Type':'application/json'},body:JSON.stringify({arguments:args})});
 if(!r.ok)throw Error('The HappyWan bridge answered '+r.status+'. Is mcp_server.py running?');
 return r.json();
}
export async function happywanResult(requestId){
 const r=await fetch(bridgeUrl()+'/mcp/predictions/'+encodeURIComponent(requestId));
 if(!r.ok)throw Error('Could not read the prediction status.');
 return r.json();
}
// Host any local file (.wav/.mp3/images/…) so HappyWan can fetch it: MuAPI inputs must be public URLs.
// Litterbox keeps files 72 hours; no permanent fallback.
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

// Submit a singing clip. images_list carries likeness references, audios_list carries the rendered song stem.
export async function submitSingingVideo({prompt,imageUrls=[],audioUrls=[],duration=10,resolution='720p',aspectRatio='16:9'}){
 const out=await happywanCall('happywan_reference_to_video',{prompt,duration,resolution,aspect_ratio:aspectRatio,audio:true,
  images_list:imageUrls.slice(0,10),audios_list:audioUrls.slice(0,5)});
 return out;
}
const local='http://127.0.0.1:8188';
export function videoBackend(){
 try{return localStorage.getItem('chimera-video')==='muapi'?'muapi':'comfyui'}catch{return 'comfyui'}
}
export function setVideoBackend(value){
 try{localStorage.setItem('chimera-video',value)}catch{}
}
const result=(requestId,status,videoUrl=null)=>{
 if(!requestId)throw Error('Missing video job ID.');
 return {requestId,status,videoUrl};
};
function cloud(data,id){
 const body=data.result||data;
 const status=String(data.status||body.status||'queued').toLowerCase();
 if(['failed','error','cancelled','canceled'].includes(status))throw Error('Cloud render failed.');
 const output=body.outputs?.[0]||body.output;
 const url=body.video_url||body.output_url||output?.url||output?.video_url||output;
 if(typeof url==='string'&&/^https:\/\//i.test(url))return result(id,'completed',url);
 if(['completed','done','succeeded'].includes(status))throw Error('No HTTPS video returned.');
 return result(id,status);
}
async function upload(file){
 const form=new FormData();
 const ext=file.name.split('.').pop().toLowerCase();
 if(!['png','jpg','jpeg','webp','mp3','wav','flac','m4a','ogg'].includes(ext))throw Error('Unsupported reference file.');
 form.append('image',file,crypto.randomUUID()+'.'+ext);
 return (await json(local+'/upload/image',{method:'POST',body:form})).name;
}
export async function submitVideo(backend,{prompt,image,file,audioUrl,duration,aspectRatio,resolution}){
 if(backend==='muapi'){
  const imageUrls=image?[await hostFile(image)]:[];
  const audioUrls=file?[await hostFile(file)]:audioUrl?[audioUrl]:[];
  const data=await submitSingingVideo({prompt,imageUrls,audioUrls,duration,resolution,aspectRatio});
  return cloud(data,data.request_id||data.id);
 }
 try{await json(local+'/system_stats',{signal:AbortSignal.timeout(8000)})}
 catch{throw Error('Cannot reach ComfyUI. Check the private tunnel on this Mac and allow local network access.')}
 const graph=await json(new URL('./comfyui-workflow.json',import.meta.url));
 graph[4].inputs.text=prompt;
 const latent=graph[6].inputs;
 const [w,h]=resolution==='720p'?[1280,704]:[832,480];
 latent.width=aspectRatio==='16:9'?w:h;
 latent.height=aspectRatio==='9:16'?w:h;
 latent.length=16*Math.min(5,duration)+1;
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
export async function pollVideo(backend,id){
 if(backend==='muapi')return cloud(await happywanResult(id),id);
 const job=(await json(local+'/history/'+encodeURIComponent(id)))[id];
 if(!job)return result(id,'rendering');
 if(job.status?.status_str==='error')throw Error('Wan failed. Check ComfyUI history for details.');
 const file=Object.values(job.outputs?.[11]||{}).flat().find(f=>f?.filename?.endsWith('.mp4'));
 if(!file){
  if(job.status?.completed)throw Error('ComfyUI returned no MP4.');
  return result(id,'rendering');
 }
 const {filename,subfolder='',type='output'}=file;
 return result(id,'completed',local+'/view?'+new URLSearchParams({filename,subfolder,type}));
}
