import {allFilms,filmData,saveFilm,removeFilm} from './film-store.js?v=17';
const films = [
  [
    "chop-suey",
    "chimera-chop-suey",
    "Chop Suey!",
    "System Of A Down",
    "3:30"
  ],
  [
    "stairway",
    "chimera-stairway",
    "Stairway to Heaven",
    "Led Zeppelin",
    "8:03"
  ],
  [
    "time",
    "chimera-time",
    "Time",
    "Pink Floyd",
    "6:54"
  ],
  [
    "aerials",
    "chimera-aerials",
    "Aerials",
    "System Of A Down",
    "3:55"
  ],
  [
    "always",
    "chimera-always",
    "I Will Always Love You",
    "Whitney Houston",
    "4:29"
  ],
  [
    "freebird",
    "chimera-freebird",
    "Free Bird",
    "Lynyrd Skynyrd",
    "8:54"
  ],
  [
    "rhapsody",
    "chimeras-rhapsody",
    "Bohemian Rhapsody",
    "Queen",
    "6:03"
  ]
];
const el = id => document.getElementById(id);
const video = el('film');
let current = -1, stream, generation = 0;
films.forEach(([id,path,title,artist,time], i) => {
  const button = document.createElement('button');
  button.innerHTML = '<img alt="" src="/chimera-videos/covers/'+id+'.jpg"><span><b>'+title+'</b><small>'+artist+'</small></span><time>'+time+'</time>';
  button.onclick = () => {
    if(i !== current) select(i,true);
    else if(video.paused) play();
    else video.pause();
    if(innerWidth<=960 && video.getBoundingClientRect().top<0)
      video.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  el('list').append(button);
});
function play(){
  if(el('cinema').hidden)return;
  const version = generation;
  video.play().catch(e => {
    if(version===generation && e.name==='NotAllowedError') el('msg').textContent='Tap the video to play.';
  });
}
function select(i,start){
  const version = ++generation;
  releaseLocal();
  highlight();
  current = (i + films.length) % films.length;
  const [id,path,title,artist] = films[current];
  el('remix').hidden=false;
  el('filetype').textContent='Download MP4';
  const mp4 = '/'+path+'/'+path+'.mp4';
  const playlist = '/'+path+'/hls/index.m3u8';
  if(start) history.replaceState(null,'','#videos/'+id);
  Array.from(el('list').children).forEach((b,k)=>b.setAttribute('aria-current',String(k===current)));
  document.title=title+' · '+artist+' · Chimera Sessions';
  el('filmTitle').textContent=title;
  el('filmArtist').textContent=artist;
  el('remix').href='/chimera/?song='+({rhapsody:'queen',freebird:'bird'}[id]||id);
  el('save').href=mp4;
  el('save').download=title+' - Chimera.mp4';
  el('msg').textContent='';
  video.pause();
  video.onerror=null;
  if(stream) stream.destroy();
  stream=null;
  video.removeAttribute('src');
  video.load();
  video.poster='/'+path+'/poster.jpg';
  video.setAttribute('aria-label',title+' · Chimera');
  function fallback(){
    if(version!==generation) return;
    const resume=!video.paused || (start && !video.currentTime), pos=video.currentTime;
    if(stream) stream.destroy();
    stream=null;
    video.onerror=()=>el('msg').textContent='Playback failed. Use Download MP4 to save this video.';
    video.src=mp4;
    if(pos) video.currentTime=pos;
    if(resume) play();
  }
  if(window.Hls && Hls.isSupported()){
    stream=new Hls({enableWorker:false,maxBufferLength:24, maxMaxBufferLength:36,backBufferLength:18});
    stream.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal) fallback()});
    stream.loadSource(playlist);
    stream.attachMedia(video);
  } else if(video.canPlayType('application/vnd.apple.mpegurl')){
    video.onerror=fallback;
    video.src=playlist;
  } else {fallback();return}
  if(start) play();
}
video.onplaying=()=>el('msg').textContent='';
const local=new Map(),pending=new Map();
let active,objectURL,unavailable=false;
const ordered=()=>[...local.values()].sort((a,b)=>b.created-a.created);
const buttons=()=>el('mine').querySelectorAll('[data-film]');
function releaseLocal(){
 active=null;
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL=null;
}
function highlight(){
 for(const b of buttons())b.setAttribute('aria-current',String(b.dataset.film===active));
}
function renderList(){
 const items=ordered();
 el('personal').hidden=!items.length&&!unavailable;
 el('localCount').textContent=items.length;
 const bytes=items.reduce((n,item)=>n+item.bytes,0);
 el('space').textContent=(bytes/1048576).toFixed(1)+' MB';
 const failed=items.some(item=>item.temporary);
 el('storageNote').classList.toggle('warn',failed||unavailable);
 el('storageNote').textContent=failed?'Videos marked “Tab only” couldn’t be saved. Download them before closing this tab.':
  unavailable?'Browser storage is unavailable. Download new videos before closing this tab.':
  'Saved in this browser on this site. Download a copy to keep it if site data is cleared.';
 el('mine').replaceChildren();
 for(const item of items){
  const row=document.createElement('div'),open=document.createElement('button'),remove=document.createElement('button');
  row.className='localFilm';
  open.dataset.film=item.id;
  open.innerHTML='<span><b></b><small></small></span><time></time>';
  open.querySelector('b').textContent=item.title;
  const stamp=new Date(item.created).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  open.querySelector('small').textContent=(item.temporary?'Tab only · ':pending.has(item.id)?'Saving… · ':'')+stamp+' · '+item.artist;
  const sec=Math.round(item.duration);
  open.querySelector('time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
  open.onclick=()=>{
   if(active===item.id&&objectURL){if(video.paused)play();else video.pause()}
   else openLocal(item,true);
   if(innerWidth<=960&&video.getBoundingClientRect().top<0)video.scrollIntoView({block:'start'});
  };
  remove.setAttribute('aria-label','Delete '+item.title+' · '+stamp);
  remove.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7"/></svg>';
  remove.disabled=pending.has(item.id)&&!item.temporary;
  remove.onclick=async()=>{
   if(!confirm('Delete “'+item.title+'” from this browser? This cannot be undone.'))return;
   try{
    if(!item.temporary)await removeFilm(item.id);
    pending.delete(item.id);local.delete(item.id);
    if(active===item.id){
     history.replaceState(null,'','#videos');
     select(0,false);
    }
    renderList();
   }catch{el('storageNote').textContent='Could not delete this film. Please try again.'}
  };
  row.append(open,remove);el('mine').append(row);
 }
 highlight();
}
const ready=allFilms().then(items=>{
 for(const item of items)if(!local.has(item.id))local.set(item.id,item);
 renderList();
}).catch(()=>{unavailable=true;renderList()});
export function publish(result,title,artist,duration){
 const blob=new Blob([result.bytes],{type:'video/'+result.ext});
 const item={id:'local-'+crypto.randomUUID(),title,artist,duration,ext:result.ext,created:Date.now(),bytes:blob.size};
 local.set(item.id,item);pending.set(item.id,blob);
 renderList();el('mine').scrollTop=0;
 saveFilm(item,blob).then(()=>{
  pending.delete(item.id);
  renderList();
 }).catch(()=>{
  item.temporary=true;
  renderList();
 });
}
async function openLocal(item,start){
 const version=++generation;
 releaseLocal();active=item.id;current=-2;
 if(start)history.replaceState(null,'','#videos/'+item.id);
 stream?.destroy();stream=null;
 video.pause();video.onerror=null;video.removeAttribute('poster');video.removeAttribute('src');video.load();
 video.setAttribute('aria-label',item.title);
 document.title=item.title+' · Chimera';
 el('filmTitle').textContent=item.title;
 el('filmArtist').textContent=item.artist;
 el('remix').hidden=true;
 el('filetype').textContent='Download '+item.ext.toUpperCase();
 el('save').removeAttribute('href');
 el('save').download=item.title+' - Chimera.'+item.ext;
 el('msg').textContent='';
 for(const b of el('list').children)b.setAttribute('aria-current','false');
 highlight();
 try{
  const blob=pending.get(item.id)||await filmData(item);
  if(version!==generation)return;
  if(!blob)throw Error('Missing film');
  objectURL=URL.createObjectURL(blob);
  video.onerror=()=>el('msg').textContent='Try downloading your file to play it.';
  video.src=objectURL;
  el('save').href=objectURL;
  if(start)play();
 }catch{
  if(version===generation)el('msg').textContent='This video could not be opened. It may have been removed from this browser.';
 }
}
function step(delta,auto=false){
 const items=ordered(),n=items.length+films.length;
 const i=active?items.findIndex(item=>item.id===active):items.length+current;
 if(auto&&i===n-1)return;
 const next=(i+delta+n)%n;
 if(next<items.length)openLocal(items[next],true);
 else select(next-items.length,true);
}
video.onended=()=>{if(el('auto').checked)step(1,true)};
el('prev').onclick=()=>step(-1);
el('next').onclick=()=>step(1);
export async function showFilm(id,start=false){
 if(id==='generated'||id?.startsWith('local-')){
  const version=generation;
  if(!local.size||id!=='generated'&&!local.has(id))await ready;
  if(version!==generation||el('cinema').hidden)return;
  const item=id==='generated'?ordered()[0]:local.get(id);
  if(item){
   if(active!==item.id)openLocal(item,false);
   if(start)play();
   return;
  }
  select(0,false);
  el('msg').textContent='That film isn’t saved in this browser on this site.';
  return;
 }
 if(id||current===-1){
  const index=Math.max(0,films.findIndex(f=>f[0]===id));
  if(current!==index)select(index,false);
 }
 document.title=el('filmTitle').textContent+' · Chimera';
}
