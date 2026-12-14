import {cast} from './performers.js?v=21';
import {celebrityCast,voiceProfile,singingPrompt,voiceSources,realVoiceUrl} from './casting.js?v=3';
import * as castApi from './cast-api.js?v=3';
import {catalog,matches,combine} from './catalog.js?v=19';
import {publish,showFilm} from './queue.js?v=17';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const paths={
 lyrics:'<path d="M6 17H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 4zM7 8h10M7 12h7"/>',
 disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.7"/><path d="M6 12a6 6 0 0 1 6-6m6 6a6 6 0 0 1-6 6"/>',
 mix:'<path d="M3 5h3c5 0 7 14 12 14h3m-3-3 3 3-3 3M3 19h3q2 0 4-4m4-6q2-4 4-4h3m-3-3 3 3-3 3"/>',
 history:'<path d="M3 4v5h5M3 9a9 9 0 1 1 .6 7M12 7v5l3 2"/>',
 key:'<path d="M14 13a6 6 0 1 0-3-3l-8 8v3h4v-3h3v-2z"/><circle cx="17" cy="7" r="1"/>',
 wave:'<path stroke-width="2.25" d="M2 10v4m4-7v10m4-14v18m4-14v10m4-12v14m4-9v4"/>',
 sliders:'<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
 mic:'<rect x="8.5" y="2" width="7" height="13" rx="3.5"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6"/>',
 guitar:'<path d="m12 10 6-6 3-1-1 3-6 6c2 4-1 4-3 7-2 5-8 3-9-1-1-4 3-5 4-7 1-2 3-3 6-1Z"/><circle cx="8" cy="15" r="1.6"/><path d="m16 4 4 4"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
 swap:'<path d="M3 8h17l-4-4m5 12H4l4 4"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
 back:'<path d="M5 5v14m14-14L9 12l10 7z" fill="currentColor"/>',
 play:'<path fill="currentColor" d="M7 5q0-2 2-1l11 7q1.6 1 0 2L9 20q-2 1-2-1Z"/>',
 pause:'<path stroke-width="4.25" d="M8 5.5v13m8-13v13"/>',
 repeat:'<path d="m16 2 3 3-3 3M19 5H7a4 4 0 0 0-4 4v2m5 11-3-3 3-3m-3 3h12a4 4 0 0 0 4-4v-2"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 right:'<path d="m9 6 6 6-6 6"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>',
 audio:'<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>'}
all('i[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i));
const timeText=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
const safe=t=>String(t).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const pressed=(el,v)=>el.setAttribute('aria-pressed',v?'true':'false');
const on=el=>el.getAttribute('aria-pressed')==='true';
const panel=$('#panel'), content=$('#content');
let pending=null, toastTimer;
function toast(s){clearTimeout(toastTimer);$('#notice').textContent=s;toastTimer=setTimeout(()=>$('#notice').textContent='',3900)}
function modal(title,body){
 $('#panelTitle').textContent=title;content.innerHTML=body;$('#error').textContent='';
 if(!panel.open)panel.showModal();
 (content.querySelector('input,select,button,a')||$('.close')).focus({preventScroll:true});
}
function dismiss(){panel.close();content.replaceChildren();$('#error').textContent=''}
function abort(){
 if(pending){pending.cancel();pending=null}
 dismiss();
}
$('.close').onclick=abort;
panel.oncancel=e=>{e.preventDefault();abort()};
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)abort()}};
const examples=[
 {id:'queen',title:'Bohemian Rhapsody',artist:'Queen',credit:'Chimera score · BitMidi 18908'},
 {id:'bird',title:'Free Bird',artist:'Lynyrd Skynyrd',credit:'Chimera score · Guitar Pro'},
 {"id": "chop-suey", "title": "Chop Suey!", "artist": "System Of A Down", "credit": "Chimera V · Guitar Pro 10 and 11"},
 {"id": "stairway", "title": "Stairway to Heaven", "artist": "Led Zeppelin", "credit": "Chimera VI · Guitar Pro 5"},
 {"id": "time", "title": "Time", "artist": "Pink Floyd", "credit": "Chimera VII · BitMidi 52762"},
 {"id": "aerials", "title": "Aerials", "artist": "System Of A Down", "credit": "Chimera IV · BitMidi 99089"},
 {id:'mahna',title:'Mahna Mahna',artist:'The Muppets (The Muppet Show)',credit:'1976 TV arrangement · Piero Umiliani · Chimera'},
 {"id": "always", "title": "I Will Always Love You", "artist": "Whitney Houston", "credit": "Chimera III · BitMidi 59407"}
];
const scores=new Map(examples.map(s=>[s.id,s]));
function summary({id,title,artist,credit,backingOnly}){return {id,title,artist,credit,backingOnly}}
async function job(type,params,title){
 modal(title,'<div class="progress"><div class="spinner"></div><p role="status">Preparing your session…</p><progress max="1" value=".01" aria-label="Progress"></progress></div><p>Keep this tab open. Video generation can take several minutes.</p><button class="outline" id="cancel">Cancel</button>');
 $('#cancel').onclick=abort;
 const levels=type==='film'?volumes():null;
 const step=busy?(type==='film'?[.4,.6]:type==='render'?[.1,.3]:params.backing?[.05,.05]:[0,.05]):[0,1];
 $('progress').value=step[0];
 const worker=new Worker(type==='film'?(params.performer?(params.quality==='full'?'cast-film.js?v=20':'fast-film.js?v=20'):'film.js?v=20'):'render.js?v=21',{type:'module'});
 return new Promise((resolve,reject)=>{
  const finish=(cb,value)=>{worker.terminate();pending=null;cb(value)};
  pending={cancel:()=>finish(resolve,null)};
  worker.onmessage=({data:d})=>{
   if(levels&&Number.isInteger(d.offset)){
    const n=Math.min(params.hz,params.frames-d.offset),pcm=new Float32Array(n*2);
    for(let c=0;c<2;c++){
     const a=buffers[0].getChannelData(c),z=buffers[1].getChannelData(c);
     for(let i=0;i<n;i++){
      const j=d.offset+i;
      pcm[i*2+c]=Math.max(-1,Math.min(1,(a[j]*levels[0]+z[j]*levels[1])/100));
     }
    }
    worker.postMessage(pcm,[pcm.buffer]);return;
   }
   if(d.error)return finish(reject,Object.assign(Error(d.error),{code:d.code}));
   if(d.result)return finish(resolve,d.result);
   $('.progress p').textContent=d.message;
   $('progress').value=step[0]+step[1]*d.progress;
  };
  worker.onerror=()=>finish(reject,Error(type==='film'?'The video engine stopped. Try an updated browser.':'The audio engine stopped. Try an updated browser.'));
  worker.postMessage({type,params});
 });
}
let ctx, buffers=[], nodes=[], gains=[], track=null, start=0, pos=0, playing=false, loop=false, frame;
const channels=['v','b'];
function volumes(){
 let solo=all('.solo').some(on);
 return channels.map((id,i)=>{
  let ch=$('#'+id), r=ch.querySelector('input'),v=Number(r.value);
  let audible=!on(ch.querySelector('.mute'))&&(!solo||on(ch.querySelector('.solo')));
  ch.querySelector('output').textContent=v+'%';r.style.setProperty('--value',v+'%');
  r.setAttribute('aria-valuetext',v+' percent');
  $('#w'+id).parentElement.classList.toggle('off',!audible||!v);
  if(gains[i])gains[i].gain.setTargetAtTime(audible?v/100:0,ctx.currentTime,.009);
  return audible?v:0;
 });
}
all('.volume input').forEach(r=>r.oninput=volumes);
all('.channel button').forEach(button=>button.onclick=()=>{
 pressed(button,!on(button));
 if(on(button))pressed(button.parentNode.querySelector(button.matches('.mute')?'.solo':'.mute'),false);
 volumes();
});
$('#restore').onclick=()=>{
 all('.channel button').forEach(b=>pressed(b,false));
 all('.volume input').forEach((r,i)=>r.value=[90,86][i]);volumes();
};
function draw(){
 if(!track||buffers.length!==2)return;
 let size=$('#timeline').clientWidth;
 let count=size>520?8:4;
 $('#ruler').innerHTML=Array.from({length:count+1},(_,i)=>'<span>'+timeText(track.duration*i/count)+'</span>').join('');
 channels.forEach((id,k)=>{
  const c=$('#w'+id),w=c.clientWidth,h=c.clientHeight,scale=Math.min(2,devicePixelRatio||1);
  c.width=w*scale;c.height=h*scale;
  const g=c.getContext('2d');g.scale(scale,scale);
  g.fillStyle=getComputedStyle(c).getPropertyValue('--accent').trim();
  const data=buffers[k].getChannelData(0),other=buffers[k].getChannelData(1);
  const N=Math.floor(w/2.75), stride=data.length/N;
  for(let x=0;x<N;x++){
   let peak=0, sum=0, steps=0,inc=Math.max(1,Math.floor(stride/640));
   for(let j=Math.floor(x*stride);j<Math.floor((x+1)*stride);j+=inc){
    let v=Math.max(Math.abs(data[j]),Math.abs(other[j]));peak=Math.max(peak,v);sum+=v*v;steps++;
   }
   const amp=Math.min(.94,.84*peak+1.85*Math.sqrt(sum/Math.max(1,steps)));
   const height=Math.max(1.4,h*amp);
   g.beginPath();g.roundRect(x*w/N,(h-height)/2,1.85,height,1);g.fill();
  }
 });
}
new ResizeObserver(draw).observe($('#timeline'));
function at(){
 if(!playing)return pos;
 let x=Math.max(pos,ctx.currentTime-start);
 return loop?x%track.duration:Math.min(track.duration,x);
}
function update(){
 if(!track)return;
 const x=at();
 $('#now').textContent=timeText(x);$('#seek').value=x;
 $('#seek').setAttribute('aria-valuetext',timeText(x)+' of '+timeText(track.duration));
 $('#timeline').style.setProperty('--x',100*x/track.duration+'%');
 const line=track.lines.findLast(q=>q[0]<=x&&q[1]>=x);
 let display=line?line[2]:'Lyrics';
 if($('#singing').textContent!==display)$('#singing').textContent=display;
 if(panel.open&&$('.lines'))highlight(x);
 if(playing&&!loop&&x>=track.duration-.001){pause();pos=0;update();return}
 if(playing)frame=requestAnimationFrame(update);
}
function transport(){
 let label=playing?'Pause':'Play';$('#play').setAttribute('aria-label',label);$('#play').title=label;
 $('#play').innerHTML=icon(label.toLowerCase());
}
function pause(){
 cancelAnimationFrame(frame);
 if(!playing)return;
 pos=at();playing=false;
 nodes.forEach(s=>{try{s.stop();s.disconnect()}catch{}});
 nodes=[];gains.forEach(g=>g.disconnect());gains=[];transport();
}
function play(){
 if(!track||playing||buffers.length!==2)return;
 ctx.resume().catch(()=>toast('Tap Play again to enable audio.'));
 if(pos>track.duration-.01)pos=0;
 let when=ctx.currentTime+.035;start=when-pos;
 const vol=volumes();
 buffers.forEach((buf,i)=>{
   let s=ctx.createBufferSource(),g=ctx.createGain();
   s.buffer=buf;g.gain.value=vol[i]/100;s.loop=loop;
   s.connect(g).connect(ctx.destination);s.start(when,pos);nodes.push(s);gains.push(g);
 });
 playing=true;transport();update();
}
function seek(t){let was=playing;pause();pos=t;if(was)play();else update()}
$('#seek').oninput=e=>seek(Number(e.target.value));
$('#rewind').onclick=()=>seek(0);
$('#play').onclick=()=>playing?pause():play();
$('#loop').onclick=()=>{let was=playing;pause();loop=!loop;pressed($('#loop'),loop);if(was)play()};
document.addEventListener('keydown',e=>{
 if(!chosen||!track||!$("#cinema").hidden||panel.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||/INPUT|BUTTON|SELECT|A/.test(e.target.tagName))return;
 if(e.code==='Space'){e.preventDefault();$('#play').click()}
 if(track&&['ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();seek(Math.min(track.duration,Math.max(0,at()+(e.code==='ArrowRight'?5:-5))))}
});
function highlight(x){
 const idx=track.lines.findLastIndex(v=>v[0]<=x);
 const prev=$('.lines .current');
 if(prev&&+prev.dataset.n===idx)return;
 prev?.classList.remove('current');
 if(idx>=0)$('.lines').children[idx]?.classList.add('current');
}
$('#lyrics').onclick=()=>{
 if(!track)return;
 modal('Jump to a lyric','<div class="lines">'+track.lines.map(([t,,w],i)=>'<button data-n="'+i+'"><time>'+timeText(t)+'</time><span>'+safe(w)+'</span></button>').join('')+'</div>');
 all('.lines button').forEach((b,i)=>b.onclick=()=>{dismiss();seek(Math.max(0,track.lines[i][0]-.23));play()});
 highlight(at());$('.lines .current')?.scrollIntoView({block:'center'});
};
let songs=[], historyList=[], provider='openai', apiKey='', configuredSpeed=100;
function summarize(t){
 return t.a.id===t.b.id?t.a.title:t.a.title+' × '+t.b.title;
}
function describe(t){
 const single=t.a.id===t.b.id;
 document.title=chosen?'Chimera · '+summarize(t):'Chimera · Music library';
 $('#sources').classList.toggle('single',single);
 pressed($('#one'),single);pressed($('#two'),!single);
 $('#sourceA .role span').textContent=single?'Selected song':'Vocals';
 for(let [id,s] of [['A',t.a],['B',t.b]]){
  $('#source'+id+' h2').textContent=s.title;
  $('#source'+id+' p').textContent=s.artist;
  $('#pick'+id).setAttribute('aria-label','Change '+(single?'source':id==='A'?'vocal':'backing')+' song');
 }
 $('#console').hidden=$('.under').hidden=!chosen||!t.whole;
 if(single&&side==='B')picker('A');
 else refreshLibrary();
 if(!t.whole)return;
 $('#decktitle').textContent=single?'Song playback':'Mix playback';
 $('#bpm').textContent=Math.round(t.bpm)+' BPM';
 $('#pitch').textContent='Key of '+t.key;
 $('#shift').textContent=single?'':(t.shift>0?'+':'')+t.shift+' st';
 $('#total').textContent=timeText(t.duration);
 $('#seek').max=t.duration;
 $('#edition').textContent=(t.singerName?'★ '+t.singerName:t.performer?t.performer+' · '+cast[t.performer][0]:'Chimera Vocal Synth')+'  ·  '+t.hz/1000+' kHz';
 $('#download').setAttribute('aria-label','Download audio');$('#lyrics').hidden=!t.lines.length;
}
async function openTrack(t){
 if(!ctx)ctx=new AudioContext({sampleRate:48000});
 const data=t.audio.map(stem=>{
   const buf=ctx.createBuffer(2,stem[0].length,t.hz);
   buf.copyToChannel(stem[0],0);buf.copyToChannel(stem[1],1);
   return buf;
  });
 delete t.audio;
 if(data[0].length!==data[1].length)throw Error('These stems have different lengths.');
 pause();pos=0;buffers=data;track=t;configuredSpeed=t.speed;
 describe(t);volumes();draw();update();
 const {scene,...entry}=t;
 historyList=[entry,...historyList.filter(v=>v.id!==t.id||v.performer!==t.performer)].slice(0,20);
 $('#play').disabled=false;$('#download').disabled=false;
}
let chosen=false,busy=false,previousB='bird',selection=null;
function selectSetup(a,b,speed=configuredSpeed,picked=true){
 if(busy)return;
 chosen=picked;
 pause();dismiss();
 const id=[a,b,speed].join('/');
 if(track?.id!==id){
  track=null;buffers=[];pos=0;
  $('#restore').click();
 }
 configuredSpeed=speed;
 selection={a:summary(scores.get(a)),b:summary(scores.get(b)),id,speed};
 opened.A.add(a);
 if(a!==b){previousB=b;opened.B.add(b)}
 describe(track||selection);
}
$('#two').onclick=()=>{editor();if(!selection)return selectSetup('queen','bird');if(selection&&selection.a.id===selection.b.id)selectSetup(selection.a.id,previousB===selection.a.id?(selection.a.id==='bird'?'queen':'bird'):previousB)};
$('#one').onclick=()=>{editor();if(!selection)return selectSetup('queen','queen',100,false);if(selection&&selection.a.id!==selection.b.id){picker('A');selectSetup(selection.a.id,selection.a.id)}};
function swap(){
 if(!selection)return;
 if(scores.get(selection.a.id)?.bandRefs?.length===0)return picker('B','','This song only passed the vocal check. Choose another backing.');
 if(selection.b.backingOnly){
  const {title,artist}=selection.b;
  const cached=sessionChoices('A').find(s=>s.title===title&&s.artist===artist);
  if(cached)return selectSetup(cached.id,selection.a.id);
  const selected=scores.get(selection.b.id),refs=selected.vocalRefs;
  if(refs?.length)return selectSetup(stage({...selected,refs,vocals:refs,band:selected.bandRefs},'A'),selection.a.id);
  return picker('A','','This backing has no checked vocal part. Choose another singer.');
 }
 return selectSetup(selection.b.id,selection.a.id);
}
$('#swap').onclick=swap;
const names=Object.keys(cast);
let actor='Deer',sampleWorker,sampleNode;
function stopSample(){
 sampleWorker?.terminate();sampleWorker=null;
 if(sampleNode){sampleNode.onended=null;sampleNode.pause();URL.revokeObjectURL(sampleNode.src);sampleNode=null}
 $('#audition').textContent='Hear voice';
}
function showActor(name){
 actor=name;celebrityVoice=null;
 $('#chooseCast b').textContent=name;
 $('#chooseCast small').textContent=cast[name][0];
 const i=$('#chooseCast i');i.className='portrait face'+names.indexOf(name);i.style.cssText='';
}
// Mirror a celebrity into the performer slot: portrait, name and timbre.
function showSinger(name){
 const s=celebrityCast[name];if(!s)return;
 $('#chooseCast b').textContent=name;
 $('#chooseCast small').textContent=s.voice[0];
 const i=$('#chooseCast i'),url=s.photo?'cast/celebrities/'+s.photo+'.jpg':null;
 if(url){i.className='portrait face0';i.style.cssText="background-image:url('"+url+"');background-size:cover;background-position:center top"}
 else{i.className='portrait face'+(Math.max(0,names.indexOf(actor)));i.style.cssText=''}
}
function style3d(active){
 stopSample();
 pressed($('#models'),active);pressed($('#classic'),!active);
 $('#original').hidden=active;$('#casting').hidden=!active;
 if(active)showActor(actor);
}
$('#classic').onclick=()=>style3d(false);
$('#models').onclick=()=>style3d(true);
$('#chooseCast').onclick=()=>{
 stopSample();auditionOverride=null;
 const cards=names.map((name,i)=>'<button data-name="'+name+'" aria-pressed="'+(name===actor)+'"><i class="portrait face'+i+'"></i><b>'+name+'</b><small>'+cast[name][0]+'</small></button>');
 modal('Choose a performer','<h3>Animals</h3><div class="castGrid">'+cards.join('')+'</div><h3>Celebrities</h3><div class="castGrid">'+Object.keys(celebrityCast).map(starCard).join('')+'</div>'+discoverBlock());
 all('.castGrid [data-name]').forEach(b=>b.onclick=()=>{showActor(b.dataset.name);dismiss();$('#chooseCast').focus()});
 all('[data-star]').forEach(b=>b.onclick=()=>celebrityDetail(b.dataset.star));
 bindDiscover();
 panel.scrollTop=0;
};
// Celebrity impressions and cast discovery. Voices come from casting.js; 3D models,
// reference info and voice-clone models are found live through cast-api.js.
let auditionOverride=null;
let celebrityVoice=null;
const initialsOf=n=>n.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
// Bundled screenshot when available, initials otherwise. Celebrities open their detail sheet.
function starCard(name){
 const s=celebrityCast[name];
 const url=s.photo?'cast/celebrities/'+s.photo+'.jpg':null;
 const face=url
  ?'<i class="portrait face0" style="background-image:url(\''+url+'\');background-size:cover;background-position:center top"></i>'
  :'<i class="portrait face0" style="background:none;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700">'+initialsOf(name)+'</i>';
 return '<button data-star="'+name+'">'+face+'<b>'+name+'</b><small>'+s.voice[0]+'</small></button>';
}
// Live discovery of new characters and voices, shared by the picker.
function discoverBlock(){
 return '<details id="discoverBox"><summary>Find new cast &amp; voices</summary>'+
  '<form id="discoverForm"><label>Find<input id="discQ" placeholder="e.g. singing robot, Elvis bust, voice clone"></label>'+
  '<label>Type<select id="discKind"><option value="3d">3D models (Sketchfab)</option><option value="voice">Voices &amp; clones (Hugging Face)</option><option value="avatar">Stylized avatars (Ready Player Me)</option><option value="character">Anime characters (VRoid Hub)</option></select></label>'+
  '<button class="primary" type="submit">Search</button></form><div id="discResults"></div></details>';
}
function bindDiscover(){
 const form=$('#discoverForm');if(!form)return;
 form.onsubmit=async e=>{
  e.preventDefault();
  const box=$('#discResults');box.innerHTML='<p>Searching…</p>';
  try{
   const rows=await castApi.discover($('#discKind').value,$('#discQ').value);
   box.innerHTML='<div class="list">'+rows.map(r=>'<a href="'+r.url+'" target="_blank" rel="noopener"><b>'+r.title+'</b><small>'+r.source+' · '+r.detail+'</small></a>').join('')+'</div>';
  }catch(err){box.innerHTML='<p>'+err.message+'</p>';}
 };
}
async function celebrityDetail(name){
 const s=celebrityCast[name];
 let portrait=s.photo?'cast/celebrities/'+s.photo+'.jpg':'';
 if(!portrait)try{portrait=await castApi.wikiPortrait(s.wiki||name)||''}catch{}
 modal('Celebrity · '+name,
  (portrait?'<img src="'+portrait+'" alt="" style="width:96px;border-radius:12px;float:right;margin-left:12px">':'')+
  '<p>'+s.video+'</p><div class="list">'+
  '<button id="hearStar">Hear the impression</button>'+
  (realVoiceUrl(name)?'<button id="realVoice">Hear their REAL voice</button>':'')+
  '<button id="singSong" class="primary">Sing my song in this voice</button>'+
  '<button id="exactVoice">Their exact voice (Hugging Face / ElevenLabs)</button>'+
  (s.model3d?.sketchfab?'<a href="https://sketchfab.com/search?q='+encodeURIComponent(s.model3d.sketchfab)+'&downloadable=true" target="_blank" rel="noopener"><b>Find a free 3D model</b><small>Sketchfab · '+(s.model3d.sketchfab)+'</small></a>':'')+
  '<button id="makeVid">Make a singing video (HappyWan)</button>'+
  '</div>');
 $('#hearStar').onclick=()=>{auditionOverride=name;if(sampleWorker||sampleNode)stopSample();$('#audition').click()};
 const realBtn=$('#realVoice');
 if(realBtn)realBtn.onclick=()=>{
  stopSample();
  if(realBtn.dataset.playing){realBtn._audio?.pause();delete realBtn.dataset.playing;realBtn.textContent='Hear their REAL voice';return}
  const a=new Audio(realVoiceUrl(name));a.play();
  realBtn.dataset.playing='1';realBtn.textContent='Stop the real voice';realBtn._audio=a;
  a.onended=()=>{delete realBtn.dataset.playing;realBtn.textContent='Hear their REAL voice'};
 };
 $('#singSong').onclick=()=>{celebrityVoice=name;showSinger(name);dismiss();toast('★ '+name+' will sing your next render. Press Create.');$('#create').focus()};
 $('#exactVoice').onclick=()=>voiceProviders(name);
 $('#makeVid').onclick=()=>movieWorkshop(name);
}
// Exact-voice sources: verified Hugging Face checkpoints/spaces per celebrity plus optional
// ElevenLabs playback with the user's own key. Singing clips still route through HappyWan.
function voiceProviders(name){
 const s=celebrityCast[name];
 modal('Exact voice · '+name,
  '<p><b>Free:</b> the links below open Hugging Face\'s community RVC/XTTS voices for this celebrity — no keys needed. The ElevenLabs fields are an optional extra: paste a free-tier key and voice id to hear them speak inside the app.</p>'+
  '<div class="list">'+voiceSources(name).map(v=>'<a href="'+v.url+'" target="_blank" rel="noopener"><b>'+v.title+'</b><small>'+v.url.replace(/^https?:\/\//,'')+'</small></a>').join('')+'</div>'+
  '<form id="elForm"><label>ElevenLabs API key<input id="elKey" type="password" placeholder="Paste to enable instant playback" value="'+(castApi.elevenKey()||'')+'"></label>'+
  '<label>Voice id<input id="elId" placeholder="From the ElevenLabs Voice Library for this celebrity"></label>'+
  '<button class="primary" type="submit">Speak: “'+(s.phrase||name)+'”</button></form><div id="elStatus"></div>');
 $('#elForm').onsubmit=async e=>{
  e.preventDefault();
  const box=$('#elStatus');box.innerHTML='<p>Generating the sample…</p>';
  try{
   castApi.setElevenKey($('#elKey').value);
   if(!castApi.elevenKey())throw Error('Add an ElevenLabs key to play samples.');
   const blob=await castApi.elevenSpeak($('#elId').value.trim(),s.phrase||name+' singing along with Chimera.');
   const audio=new Audio(URL.createObjectURL(blob));audio.play().catch(()=>{});
   box.innerHTML='<p>Sample ready — it should be playing. <a href="#" id="elReplay">Play again</a></p>';
   $('#elReplay').onclick=e=>{e.preventDefault();audio.play()};
  }catch(err){box.innerHTML='<p>'+err.message+'</p>';}
 };
}
// Pull reference context for the character and the song so HappyWan can stage
// something like “Donald Trump performing Chop Suey!” instead of a generic clip.
async function referenceContext(name,title,artist){
 const facts=[];
 const seen=new Set();
 for(const q of [celebrityCast[name]?.wiki||name,artist,title]){
  if(!q)continue;
  const k=String(q).toLowerCase();
  if(seen.has(k))continue;seen.add(k);
  try{const w=await castApi.wikiSummary(q);if(w?.extract)facts.push(w.extract.slice(0,320))}catch{}
 }
 return facts;
}
async function movieWorkshop(name){
 const s=celebrityCast[name];
 const song=(track&&track.a)||(selection&&selection.a)||{};
 modal('HappyWan music video · '+name,
  '<p>Voice: '+s.voice[0]+'. Generated by the local happywan-mcp bridge. The character\'s likeness and Wikipedia context for you and the song are attached automatically, so the clip matches both of them. Add a public URL to your rendered song as the audio reference when you have one.</p>'+
  '<form id="vidForm"><label>Song<input id="vtitle" value="'+safe(song.title||'')+'" placeholder="Song title"></label>'+
  '<label>Artist<input id="vertist" value="'+safe(song.artist||'')+'" placeholder="Original artist"></label>'+
  '<label>Background (optional)<input id="vbg" placeholder="e.g. a mosh pit made of marshmallows"></label>'+
  '<label>Song audio URL (any .wav/.mp3 link)<input id="vaudio" placeholder="https://…/song.wav — optional"></label>'+
  '<label>…or pick a local audio file from your desktop<input id="vfile" type="file" accept=".wav,.mp3,audio/*"><small>WAV or MP3; uploads automatically, link lives 72 hours.</small></label>'+
  '<label>Your own reference photo (optional)<input id="vimg" type="file" accept="image/*"><small>Overrides the Wikipedia likeness when present.</small></label>'+
  '<label><select id="vdur"><option>5</option><option selected>10</option><option>20</option><option>45</option></select> seconds · '+
  '<select id="vres"><option selected>720p</option><option>480p</option><option>1080p</option></select> · '+
  '<select id="var"><option selected>16:9</option><option>9:16</option><option>1:1</option></select></label>'+
  '<button class="primary" type="submit">Generate clip</button></form><div id="vidStatus"></div>');
 $('#vidForm').onsubmit=async e=>{
  e.preventDefault();
  const box=$('#vidStatus');box.innerHTML='<p>Gathering reference context…</p>';
  try{
   const title=$('#vtitle').value.trim(),artist=$('#vertist').value.trim();
   const facts=await referenceContext(name,title,artist);
   if(facts.length)box.innerHTML='<p>Reference context attached ('+facts.length+' sources). Submitting to the HappyWan bridge…</p>';
   else box.innerHTML='<p>Submitting to the HappyWan bridge…</p>';
   const ownImg=$('#vimg').files[0];
   let images=[];
   if(ownImg){box.innerHTML='<p>Uploading your reference photo…</p>';images=[await castApi.hostFile(ownImg)]}
   else{const portrait=s.wiki?await castApi.wikiPortrait(s.wiki).catch(()=>null):null;images=[portrait].filter(Boolean)}
   let audio=[$('#vaudio').value.trim()].filter(Boolean);
   const file=$('#vfile').files[0];
   if(file&&!audio.length){
    box.innerHTML='<p>Uploading '+safe(file.name)+' to the temporary host…</p>';
    audio=[await castApi.hostFile(file)];
    box.innerHTML='<p>Uploaded. Submitting to the HappyWan bridge…</p>';
   }
   const songLine=title?' The song is “'+title+'”'+(artist?' by '+artist:'')+'. Stage the performance to match that song\'s genre, era and energy — the character performs it as their own cover.':'';
   const prompt=singingPrompt(name,{background:$('#vbg').value})+songLine+(facts.length?' Reference facts about the performer and the music: '+facts.join(' '):'');
   const out=await castApi.submitSingingVideo({prompt,imageUrls:images,audioUrls:audio,
    duration:Number($('#vdur').value),resolution:$('#vres').value,aspectRatio:$('#var').value});
   const id=out.request_id||out.id;
   if(!id)throw Error('The bridge did not return a request id.');
   box.innerHTML='<p>Rendering… <small>'+id+'</small></p>';
   let done=false,tries=0;
   while(!done&&tries++<150){
    await new Promise(r=>setTimeout(r,4000));
    const st=await castApi.happywanResult(id);
    const state=(st.status||st.state||'').toLowerCase();
    if(state==='completed'||state==='succeeded'||st.output_url||st.result?.video_url){
     done=true;
     const url=st.output_url||st.video_url||st.result?.video_url;
     box.innerHTML='<p>Your clip is ready.</p><div class="list"><a href="'+url+'" target="_blank" rel="noopener"><b>Download the video</b><small>'+resolutionNote()+'</small></a></div>';
    }else if(state==='failed'||state==='error'){done=true;box.innerHTML='<p>The generator reported a failure. Try again or check the bridge log.</p>';}
   }
  }catch(err){box.innerHTML='<p>'+err.message+'</p>';}
 };
 function resolutionNote(){return 'HappyWan reference-to-video'}
 panel.scrollTop=0;
}
$('#audition').onclick=async()=>{
 if(sampleWorker||sampleNode)return stopSample();
 pause();
 try{
  const w=sampleWorker=new Worker('singer.js?v=20',{type:'module'});
  $('#audition').textContent='Stop sample';
  const fail=()=>{if(sampleWorker===w){stopSample();toast('Voice preview unavailable. Please retry.')}};
  w.onerror=fail;
  w.onmessage=({data})=>{
   if(sampleWorker!==w)return;
   if(!data.y)return fail();
   w.terminate();sampleWorker=null;
   // A short mono WAV keeps auditions independent of the stereo mixing context.
   const size=data.y.length*2,raw=new ArrayBuffer(44+size),wav=new DataView(raw);
   const tag=(pos,text)=>[...text].forEach((c,i)=>wav.setUint8(pos+i,c.charCodeAt(0)));
   tag(0,'RIFF');wav.setUint32(4,36+size,true);tag(8,'WAVEfmt ');
   wav.setUint32(16,16,true);wav.setUint16(20,1,true);wav.setUint16(22,1,true);
   wav.setUint32(24,48000,true);wav.setUint32(28,96000,true);
   wav.setUint16(32,2,true);wav.setUint16(34,16,true);tag(36,'data');wav.setUint32(40,size,true);
   for(let i=0;i<data.y.length;i++)wav.setInt16(44+2*i,32767*Math.tanh(data.y[i]*data.gain*1.6),true);
   const src=sampleNode=new Audio(URL.createObjectURL(new Blob([raw],{type:'audio/wav'})));
   src.onended=()=>{if(sampleNode===src)stopSample()};
   src.play().catch(()=>{if(sampleNode===src){stopSample();toast('Your browser could not play the sample.')}});
  };
  const profile=(auditionOverride&&voiceProfile(auditionOverride,cast))||cast[actor]||celebrityCast[actor]?.voice,key=profile[1]==='male'?53:60;
  const syllables=['ɑ','i','oʊ'].map(ipa=>({text:'la',onset:[{ipa:'l',stress:0}],nucleus:{ipa,stress:1},coda:[],onsetShare:.24,wordEnd:true}));
  w.postMessage({body:profile[1],score:{t0:.08,profile,vibrato:profile[2],notes:[[key,.37],[key+4,.37],[key+7,.85]],syllables}});
 }catch{stopSample();toast('Voice preview unavailable. Please retry.')}
};
const requestedActor=new URLSearchParams(location.search).get('performer');
if(names.includes(requestedActor)){actor=requestedActor;style3d(true)}
async function generateVideo(){
 if(!selection||busy||!chosen)return;
 busy=true;pause();$('#create').disabled=true;
 try{
  stopSample();
  const performer=on($('#models'))?actor:null;
  // A celebrity picked from their detail sheet sings the render through their voice profile.
  const singerName=celebrityVoice||null;
  if(!track||track.performer!==performer||(track.singerName||null)!==singerName){
   const {a,b,speed}=selection;
   const lead=await prepare(a.id);
   if(!lead)return;
   const band=a.id===b.id?lead:await prepare(b.id);
   if(!band)return;
   selection.a=summary(lead);selection.b=summary(band);
   const profile=singerName?voiceProfile(singerName,cast):null;
   const result=await job('render',{a:lead,b:band,whole:true,speed,performer,profile:profile||undefined},'Generating your music video');
   if(!result)return;
   await openTrack({...result,...selection,whole:true,performer,singerName});
  }
  await movie();
 }catch(err){
  if(err.code==='tempo'){
   modal('Adjust the tempo','<p>'+safe(err.message)+'</p><button id="adjust" class="primary">Change tempo</button>');
   $('#adjust').onclick=()=>{dismiss();$('#settings').click()};
   return;
  }
  if(err.code==='alignment'){
   modal('Couldn’t match the vocals','<p>'+safe(err.message)+'</p><button class="primary" id="browseAgain">Choose another song</button><button class="outline" id="importMatch">Import a score</button>');
   $('#browseAgain').onclick=()=>{picker('A');resetResults(true);input.focus()};
   $('#importMatch').onclick=()=>{side='A';importSong('A',selection.a.title,selection.a.artist,chooseLibrary)};
   return;
  }
  modal('Couldn’t generate video','<p>'+safe(err.message)+'</p><button id="retry" class="primary">Try again</button>');
  $('#retry').onclick=generateVideo;
 }finally{busy=false;$('#create').disabled=false}
}
$('#create').onclick=generateVideo;
async function movie(){
 $('.close').hidden=false;
 try{
  const frames=buffers[0].length;
  const {hz,scene,lines,bpm,performer}=track,title=summarize(track)+(performer?' · '+performer:'');
  const location=$('#location').value,quality=$('#quality').value;
  const result=await job('film',{frames,hz,scene,lines,bpm,title,artist:track.a.artist,performer,location,quality},'Generating your music video');
  if(!result)return;
  publish(result,title,track.a.id===track.b.id?track.a.artist:track.a.artist+' × '+track.b.artist,frames/hz);
  dismiss();
  history.pushState(null,'','#videos/generated');
  route(true);
 }catch(err){
  modal('Your audio is ready','<p>Video export failed. '+safe(err.message)+'</p><p>Use Generate video to retry with the current mix.</p>');
 }
}
$('#settings').onclick=()=>{
 if(!selection||!chosen)return;
 const source=scores.get(selection.a.id);
 const review=source.review;
 modal('Render settings','<form><label><span class="row">Tempo <span id="rate"></span></span><input type="range" min="80" max="120" step="1" value="'+configuredSpeed+'" id="speed"></label><p>Chimera retimes the notes and syllables together. Tempo changes preserve the key.</p><button class="primary">Apply tempo</button></form>'+(review?'<h3>Melody check</h3><p>'+safe(review)+'</p>':'')+(source.vocalRefs?.length?'<button class="outline" id="fix">AI Fixer</button><p>Compare vocal timing and melody using your key. Sends song and score statistics only. Provider charges may apply.</p>':''));
 if($('#fix'))$('#fix').onclick=()=>{
  if(!apiKey)return keys(()=>$('#settings').click());
  confirmReview(source);
 };

 let calc=()=>$('#rate').textContent=$('#speed').value+'%';
 calc();$('#speed').oninput=calc;
 $('#content form').onsubmit=e=>{e.preventDefault();selectSetup(selection.a.id,selection.b.id,Number($('#speed').value))};
};
async function confirmReview(source){
 try{
  const {title,artist,vocalRefs:refs,bandRefs}=source;
  const song=await job('lookup',{title,artist,refs,bandRefs,provider,key:apiKey,review:true},'Reviewing vocal alignment');
  if(!song)return;
  Object.assign(song,{vocalRefs:refs,bandRefs});
  modal('AI Fixer','<p>'+safe(song.review)+'</p><button class="primary" id="applyFix">Use this arrangement</button>');
  $('#applyFix').onclick=()=>{
   scores.set(song.id,song);songs.unshift(summary(song));
   selectSetup(song.id,selection.a.id===selection.b.id?song.id:selection.b.id);
  };
 }catch(err){modal('Review unavailable','<p>'+safe(err.message)+'</p><p>Your selection is unchanged.</p>')}
}
function keys(back){
 modal('API key','<form><p>Browse the catalog or import files without a key. For AI Fixer or online search, use a dedicated key with a low spending limit.</p><label>Provider<select id="provider"><option value="openai">OpenAI</option><option value="anthropic">Anthropic</option></select></label><label>API key<input id="secret" type="password" required autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="512" placeholder="Paste your API key" autocorrect="off"></label><p>The key stays in memory until you reload or remove it. This tab sends it directly to the selected provider with song and MIDI track details. Your provider may charge for requests. Only use a browser you trust.</p><button class="primary">Use key this session</button></form>'+(apiKey?'<button class="text" id="forget">Remove key</button>':''));
 $('#provider').value=provider;
 function save(key){
  apiKey=key;provider=$('#provider').value;$('#key span').textContent=key?(provider==='openai'?'OpenAI':'Anthropic'):'API key';
  $('#key').classList.toggle('active',!!key);$('#secret').value='';dismiss();
  if(back)back();else toast(key?'Key set for this tab. Checked on first lookup.':'Key removed.');
 }
 $('#content form').onsubmit=e=>{e.preventDefault();let k=$('#secret').value.trim();if(!/^[!-~]+$/.test(k)){$('#error').textContent='Enter a valid key without spaces.';return}
 const anth=$('#provider').value==='anthropic';
 if((anth&&!k.startsWith('sk-ant-'))||(!anth&&k.startsWith('sk-ant-'))||!k.startsWith('sk-')){
  $('#error').textContent='The key format does not match this provider. Check the provider and key.';return
 }
 save(k)};
 if(apiKey)$('#forget').onclick=()=>save('');
}
$('#key').onclick=()=>keys();
window.addEventListener('pagehide',()=>{
 apiKey='';$('#key span').textContent='API key';$('#key').classList.remove('active');
 if($('#secret'))$('#secret').value='';
 pause();
});
function row(main,sub,ico='disc',tone=''){
 return '<button class="'+tone+'">'+icon(ico)+'<span>'+safe(main)+'<small>'+safe(sub)+'</small></span>'+icon('right')+'</button>';
}
function importSong(side,title,artist,select){
 modal('Import a performance',`<form id="importForm">
 <label>Song title<input id="title" maxlength="96" required></label>
 <label>Artist<input id="artist" maxlength="96" required></label>
 <label>Melody file<input id="music" type="file" accept=".mid,.midi,.kar,.wav,.mp3,.m4a,.flac,.ogg,audio/*" required></label>
 <p id="fileHelp">Choose MIDI, karaoke (.kar), or isolated singing (WAV, MP3, or another format your browser can decode). A full band can obscure the pitch.</p>
 <label id="midiChoice" hidden>Vocal channel<select id="manual"><option value="">Auto</option>${Array.from({length:16},(_,i)=>i===9?'':'<option value="'+i+'">'+(i+1)+'</option>').join('')}</select></label>
 <label id="tempoChoice" hidden>Tempo in BPM<input id="importTempo" type="number" min="40" max="220" value="100"></label>
 <label>Timed English lyrics · optional<input id="timed" type="file" accept=".lrc,.txt"></label>
 <p>Files stay in this tab. Without an LRC or embedded lyrics, Studio searches LRCLIB by title and artist. No API key needed for local files.</p>
 <button class="primary">Use song</button></form><button id="backSearch" class="text">Back to search</button>`);
 $('#title').value=title;$('#artist').value=artist;
 const isMidi=f=>/\.(midi?|kar)$/i.test(f.name);
 $('#music').onchange=()=>{
  const f=$('#music').files[0];if(!f)return;
  const midi=isMidi(f);
  $('#midiChoice').hidden=!midi||side==='B';$('#timed').parentElement.hidden=midi&&side==='B';$('#tempoChoice').hidden=midi;$('#importTempo').disabled=midi;
  $('#fileHelp').textContent=midi&&side==='B'?'This MIDI will supply the band. Lyrics are optional.':midi?'Choose Auto or specify the MIDI channel carrying the vocal melody.':'Use isolated singing up to 6 minutes. Studio estimates the melody and adds piano. Choose another backing in Mixer.';
  if(!$('#title').value)$('#title').value=f.name.replace(/\.[^.]+$/,'').slice(0,96);
 };
 $('#backSearch').onclick=()=>picker(side,$('#title').value);
 $('#importForm').onsubmit=async e=>{
  e.preventDefault();
  const form=e.currentTarget,btn=form.querySelector('button');
  const f=$('#music').files[0],l=$('#timed').files[0],m=$('#manual').value;
  const params={title:$('#title').value.trim(),artist:$('#artist').value.trim()};
  if(!params.title||!params.artist){$('#error').textContent='Enter the title and artist.';return}
  try{
   btn.disabled=true;btn.textContent='Reading files…';$('#error').textContent='';
   if(l){
    if(l.size>160000)throw Error('The LRC file is too large.');
    params.lrc=await l.text();
    if(!params.lrc.trim())throw Error('The lyrics file is empty.');
   }
   if(!form.isConnected)return;
   if(isMidi(f)){
    params.file=f;params.backing=side==='B';if(!params.backing&&m!=='')params.manual=Number(m);
   }else{
    if(f.size>80000000)throw Error('Choose a vocal stem smaller than 80 MB.');
    params.bpm=Number($('#importTempo').value);
    const offline=new OfflineAudioContext(1,1,8000);
    const audio=await offline.decodeAudioData(await f.arrayBuffer());
    if(audio.duration<8||audio.duration>360)throw Error('Choose 8 seconds to 6 minutes of isolated singing.');
    params.samples=new Float32Array(audio.length);
    for(let c=0;c<audio.numberOfChannels;c++){
     const data=audio.getChannelData(c);
     for(let i=0;i<data.length;i++)params.samples[i]+=data[i]/audio.numberOfChannels;
    }
   }
   if(!form.isConnected)return;
   const song=await job('lookup',params,'Importing your performance');
   if(!song)return;
   scores.set(song.id,song);songs.push(summary(song));select(song);
  }catch(err){
   if(!panel.open)return;
   if(!form.isConnected){content.replaceChildren(form);$('#panelTitle').textContent='Import a performance'}
   $('#error').textContent=err.message;panel.scrollTop=0;
  }finally{btn.disabled=false;btn.textContent='Use song'}
 };
}
// Keep a session item only in a role that actually opened successfully.
const opened={A:new Set(examples.map(s=>s.id)),B:new Set(examples.map(s=>s.id))};
function sessionChoices(side){
 return combine(songs.filter(s=>opened[side].has(s.id)),[]);
}
// Staging a catalog entry is local. Only Generate video resolves its score.
function stage(entry,role){
 const {title,artist,vocals,band}=entry;
 const id='catalog:'+JSON.stringify([role,title,artist]);
 if(!scores.has(id)){
  const song={id,title,artist,backingOnly:role==='B',vocalRefs:vocals,bandRefs:band,staged:true};
  scores.set(id,song);songs.push(summary(song));
 }
 return id;
}
async function prepare(id){
 const song=scores.get(id);
 if(!song.staged)return song;
 const {title,artist,vocalRefs,bandRefs,backingOnly}=song;
 const loaded=await job('lookup',{title,artist,refs:backingOnly?bandRefs:vocalRefs,bandRefs,backing:backingOnly},'Generating your music video');
 if(!loaded)return null;
 Object.assign(loaded,{id,vocalRefs,bandRefs});
 scores.set(id,loaded);
 return loaded;
}
let side='A',view='songs',artist='',limit=40,rows=[],loading=false,failed=false,request=0;
const input=$('#filterSongs'),options=$('#options');
function chooseLibrary(s){
 if(!selection||busy)return;
 const {a,b}=selection,single=a.id===b.id,other=side==='A'?b:a;
 if(!single&&s.title===other.title&&s.artist===other.artist)return swap();
 const id=s.refs?stage(s,side):s.id;
 selectSetup(side==='A'?id:a.id,single||side==='B'?id:b.id);
 input.blur();
 $('#create').focus({preventScroll:true});
 const rect=$('#create').getBoundingClientRect();
 if(rect.bottom>innerHeight||rect.top<0)$('#create').scrollIntoView({block:'nearest'});
}
let cache;
function refreshLibrary(){
 const stamp=[side,songs.length,opened[side].size].join('/');
 if(cache?.rows!==rows||cache.stamp!==stamp){
  // Don't move a selected catalog entry to the top of a scrolled list.
  const ready=sessionChoices(side).filter(s=>!s.id.startsWith('catalog:'));
  cache={stamp,rows,data:combine(ready,rows)};
 }
 const {data}=cache;
 const active=side==='A'?selection?.a:selection?.b;
 const artists=view==='artists';
 const single=$('#sources').classList.contains('single');
 for(const k of ['A','B'])pressed($('#pick'+k),side===k);
 pressed($('#byArtist'),artists);pressed($('#bySong'),!artists);
 input.placeholder=artists?'Search artists':single?'Search songs or artists':side==='A'?'Search vocals by song or artist':'Search backing by song or artist';
 input.setAttribute('aria-label',input.placeholder);
 let found;
 if(artists){
  if(!cache.artists){
   const groups=new Map();
   for(const s of data){
    if(!s.artist)continue;
    const key=s.artist.toLowerCase();
    if(!groups.has(key))groups.set(key,{title:s.artist,artist:'',count:0});
    groups.get(key).count++;
   }
   cache.artists=[...groups.values()].sort((a,b)=>a.title.localeCompare(b.title));
  }
  found=matches(cache.artists,input.value);
 }else found=matches(artist?data.filter(s=>s.artist.toLowerCase()===artist.toLowerCase()):data,input.value);
 $('#artistFilter').hidden=!artist;
 $('#artistFilter').textContent=artist+' ×';
 $('#count').textContent=loading?'Opening library…':failed?'Library unavailable · Session songs only':found.length.toLocaleString()+' '+(artists?'artist':single?'song':side==='A'?'vocal track':'backing track')+(found.length===1?'':'s');
 const allow=selection&&(!single||chosen);
 $('#create').disabled=busy||!allow;
 $('#settings').disabled=!allow;
 $('#sources').classList.toggle('empty',!allow);
 if(!allow)document.title='Chimera · Music library';
 if(single){
  $('#sourceA h2').textContent=allow?active.title:artists?'Choose an artist':'Choose a song';
  $('#sourceA p').textContent=allow?active.artist:artists?'Browse their songs':'Select a track from the library';
 }
 const list=found.slice(0,limit);
 const scroll=options.scrollTop;
 options.innerHTML=list.map(s=>{
  const selected=allow&&!artists&&s.title===active?.title&&s.artist===active?.artist;
  const cover=s.id!=='mahna'&&examples.find(x=>x.id===s.id);
  const shade=[...s.title].reduce((v,c)=>(v*31+c.codePointAt(0))%360,0);
  const art=cover?'<img alt="" src="/chimera-videos/covers/'+({queen:'rhapsody',bird:'freebird'}[s.id]||s.id)+'.jpg">':artists?safe(s.title.slice(0,1).toUpperCase()):icon('disc');
  return '<button class="entry" '+(artists?'':'aria-pressed="'+selected+'"')+'><span class="tile '+(artists?'round':'')+'" style="--h:'+shade+'">'+art+'</span><span class="entryText"><strong>'+safe(s.title)+'</strong><small>'+safe(artists?s.count+' song'+(s.count===1?'':'s'):s.artist||'Unknown artist')+'</small></span>'+(selected?icon('wave'):icon('right'))+'</button>';
 }).join('');
 if(!list.length&&!loading)options.innerHTML='<p>No matches. Try another search or import a file.</p>';
 options.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
  if(artists){artist=list[i].title;changeView('songs',true);options.querySelector('button')?.focus({preventScroll:true})}
  else chooseLibrary(list[i]);
 });
 if(found.length>limit){
  const more=document.createElement('button');more.textContent=artists?'More artists':'More songs';
  more.onclick=()=>{const next=limit;limit+=40;refreshLibrary();options.children[next]?.focus({preventScroll:true})};options.append(more);
 }
 options.scrollTop=scroll;
}
function resetResults(clear=false){if(clear&&$('#sources').classList.contains('single')){
  chosen=false;pause();$('#console').hidden=$('.under').hidden=true;
 }limit=40;options.scrollTop=0;refreshLibrary()}
function changeView(next,drill=false){
 view=next;
 if(!drill)artist='';
 if(drill)input.value='';
 resetResults(true);
}
function picker(role,query='',error=''){
 if(panel.open)dismiss();
 if(error)toast(error);
 side=role;artist='';view='songs';input.value=query;rows=[];failed=false;loading=true;
 const token=++request;
 resetResults();
 catalog(side).then(data=>{if(token===request)rows=data}).catch(()=>{if(token===request)failed=true}).finally(()=>{
  if(token===request){loading=false;refreshLibrary()}
 });
}
$('#bySong').onclick=()=>changeView('songs');
$('#byArtist').onclick=()=>changeView('artists');
$('#artistFilter').onclick=()=>changeView('artists');
$('#online').onclick=()=>selectSong(side,input.value,artist);
$('#local').onclick=()=>importSong(side,input.value,artist,chooseLibrary);
input.oninput=()=>resetResults(true);
input.onkeydown=e=>{
 if(e.key==='ArrowDown'){e.preventDefault();options.querySelector('button')?.focus()}
 if(e.key==='Enter'&&!loading)options.querySelector('button')?.click();
};
options.onkeydown=e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();
  const button=e.target.closest('button');
  (e.key==='ArrowDown'?button?.nextElementSibling:button?.previousElementSibling||input)?.focus();
 }
};
function selectSong(side,title='',artist='',error=''){
 const available=sessionChoices(side);
 if(!selection)return;
 let single=selection.a.id===selection.b.id,other=side==='A'?selection.b:selection.a;
 modal(single?'Choose a song':side==='A'?'Choose the vocals':'Choose the backing',
  '<form><label>Song title<input id="title" required maxlength="96" autocomplete="off" placeholder="Song name"></label><label>Artist<input id="artist" required maxlength="96" autocomplete="off" placeholder="Artist or band"></label><button class="primary">'+icon('search')+'Find song</button></form><p>Search beyond the checked catalog with your API key. Online matches may lack a melody or timed lyrics.</p><button class="outline" id="importSong">Import MIDI, karaoke or vocals</button><h3>Available this session</h3><div class="list">'+available.map(s=>row(s.title,s.artist+(single||s.id!==other.id?'':' · Swap songs'))).join('')+'</div>');
 $('#title').value=title;$('#artist').value=artist;$('#error').textContent=error;
 if(error)panel.scrollTop=0;
 function select(s){
  if(s.backingOnly&&side==='A')return picker(side,'','This score is backing only.');
  if(single)return selectSetup(s.id,s.id);
  if(s.id===other.id)return swap();
  selectSetup(side==='A'?s.id:selection.a.id,side==='B'?s.id:selection.b.id);
 }
 $('#importSong').onclick=()=>importSong(side,$('#title').value,$('#artist').value,select);
 all('#content .list button').forEach((btn,i)=>btn.onclick=()=>select(available[i]));
 $('#content form').onsubmit=async e=>{
  e.preventDefault();let title=$('#title').value.trim(),artist=$('#artist').value.trim();
  if(!title||!artist){$('#error').textContent='Enter a title and artist.';return}
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
  let match=available.find(s=>norm(s.title)===norm(title)&&norm(s.artist)===norm(artist));
  if(match)return select(match);
  if(!apiKey)return keys(()=>selectSong(side,title,artist));
  try{
   let song=await job('lookup',{title,artist,provider,key:apiKey},'Finding your song');
   if(!song)return;
   scores.set(song.id,song);songs.push(summary(song));select(song);
  }catch(err){selectSong(side,title,artist,err.message)}
 };
}
$('#pickA').onclick=()=>picker('A');
$('#pickB').onclick=()=>picker('B');
// Chunked PCM export keeps the temporary encoder buffer small on phones.
function wave(v,b){
 const frames=buffers[0].length,hz=buffers[0].sampleRate;
 const head=new DataView(new ArrayBuffer(44)),size=frames*6;
 const str=(at,t)=>{for(let i=0;i<t.length;i++)head.setUint8(at+i,t.charCodeAt(i))};
 str(0,'RIFF');head.setUint32(4,size+36,true);str(8,'WAVEfmt ');
 head.setUint32(16,16,true);head.setUint16(20,1,true);head.setUint16(22,2,true);
 head.setUint32(24,hz,true);head.setUint32(28,hz*6,true);head.setUint16(32,6,true);
 head.setUint16(34,24,true);str(36,'data');head.setUint32(40,size,true);
 const parts=[head],a=[0,1].map(i=>buffers[0].getChannelData(i)),z=[0,1].map(i=>buffers[1].getChannelData(i));
 for(let lo=0;lo<frames;lo+=262144){
  const count=Math.min(262144,frames-lo),chunk=new Uint8Array(count*6);
  let p=0;
  for(let i=lo;i<lo+count;i++)for(let c=0;c<2;c++){
   const x=Math.round(8388607*Math.max(-1,Math.min(1,(a[c][i]*v+z[c][i]*b)/100)));
   chunk[p++]=x;chunk[p++]=x>>8;chunk[p++]=x>>16;
  }
  parts.push(new Blob([chunk]));
 }
 return new Blob(parts,{type:'audio/wav'});
}
let downloadUrl;
function releaseDownload(){if(downloadUrl){URL.revokeObjectURL(downloadUrl);downloadUrl=null}}
window.addEventListener('pagehide',releaseDownload);
$('#download').onclick=()=>{
 if(!track)return;
 const t=track,[v,b]=volumes();
 const choices=[...(v||b?[['Current mix','Vocals '+v+'% · Backing '+b+'%','',v,b]]:[]),['Vocals','Full level','mint',100,0],['Backing','Full level','amber',0,100]];
 modal('Download audio','<p>'+safe(summarize(t))+' · '+timeText(t.duration)+' · 24-bit stereo WAV · '+Math.ceil(buffers[0].length*6/1e6)+' MB per file</p><div class="list">'+choices.map(([name,sub,tone])=>row(name,sub,'download',tone)).join('')+'</div>');
 all('#content .list button').forEach((button,i)=>button.onclick=()=>{
  const [name,,,vg,bg]=choices[i];
  const link=document.createElement('a');
  releaseDownload();
  downloadUrl=URL.createObjectURL(wave(vg,bg));
  link.href=downloadUrl;
  link.download=(summarize(t)+' - '+name+'.wav').replace(/[^a-z0-9 ._×-]/gi,'_');
  document.body.append(link);link.click();link.remove();
  const url=downloadUrl;
  setTimeout(()=>{if(downloadUrl===url)releaseDownload()},120000);
 });
};
$('#recent').onclick=()=>{
 modal('Recent renders','<p>'+(historyList.length?'Select a setup to use it again.':'No renders yet in this tab.')+'</p><div class="list">'+historyList.map(t=>row(summarize(t),timeText(t.duration)+' · '+(t.performer||'Chimera')+' · '+Math.round(t.bpm)+' BPM',t.a.id===t.b.id?'disc':'mix')).join('')+'</div>');
 all('#content .list button').forEach((btn,i)=>btn.onclick=()=>{let t=historyList[i];editor();if(t.performer)actor=t.performer;style3d(!!t.performer);selectSetup(t.a.id,t.b.id,t.speed)});
};
$('#details').onclick=()=>{
 if(!track)return;
 let t=track,single=t.a.id===t.b.id;
 let parts=[t.a,...(single?[]:[t.b])].map((s,i)=>'<h3>'+(single?'Song':i?'Instrumental & style':'Vocals & melody')+'</h3><p><strong>'+safe(s.title)+' · '+safe(s.artist)+'</strong><br>'+safe(s.credit)+'</p>').join('');
 modal('Session details',parts+'<p>'+safe(single?'Chimera sings the syllables against the original score.':'The vocal notes shift by '+t.shift+' semitones. The backing follows the vocal song’s chord changes with the other score’s rhythm and instruments.')+'</p><p>Automatic alignments are estimates. The original seven scores retain their studio timing. Mahna Mahna follows the 1976 television performance.</p><p>Press Space to play or pause and the arrow keys to seek. Use M to mute a track or S to play it solo.</p><p>Built with <a href="https://github.com/jamesondh/chimera-vocal-synth" target="_blank" rel="noopener noreferrer">Chimera Vocal Synth</a> by Jameson Hodge. <a href="credits.txt" target="_blank" rel="noopener noreferrer">Credits and licenses</a></p>');
};
songs=examples.slice();
volumes();
const requested=new URLSearchParams(location.search).get('song');
function editor(){
 if(location.hash.startsWith('#videos'))history.pushState(null,'',location.pathname+location.search);
 $('#film').pause();
 $('#cinema').hidden=true;
 $('#editor').hidden=false;
 pressed($('#watch'),false);
 if(selection)describe(track||selection);
 if(track){draw();update()}
}
function route(start=false){
 if(location.hash.startsWith('#videos')){
  stopSample();pause();
  $('#editor').hidden=true;
  $('#cinema').hidden=false;
  pressed($('#one'),false);pressed($('#two'),false);pressed($('#watch'),true);
  showFilm(location.hash.split('/')[1],start);
  window.scrollTo(0,0);
 }else{
  editor();
  if(!selection&&!busy){
   if(scores.has(requested))selectSetup(requested,requested);
   else selectSetup('queen','queen',100,false);
  }
 }
}
$('.brand').onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(busy)return;
 $('#one').click();window.scrollTo(0,0);
};
$('#watch').onclick=()=>{if($('#cinema').hidden)location.hash='videos'};
$('#remix').onclick=e=>{
 e.preventDefault();
 const id=new URL(e.currentTarget.href).searchParams.get('song');
 editor();selectSetup(id,id);
};
picker('A');
window.addEventListener('hashchange',()=>route());
route();
