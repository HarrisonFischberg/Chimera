import {mountEnsemble} from './ensemble-editor.js?v=2';
import {cast} from './performers.js?v=21';
import {celebrityCast,voiceProfile,singingPrompt,voiceSources,realVoiceUrl} from './casting.js?v=4';
import * as castApi from './cast-api.js?v=9';
import {catalog,matches,combine} from './catalog.js?v=19';
import {publish,showFilm} from './queue.js?v=17';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
// The retired workshop is only available to local development and regression tests.
const guided=!['localhost','127.0.0.1'].includes(location.hostname)||new URLSearchParams(location.search).get('advanced')!=='1';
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
async function job(type,params,title,status,standalone=false,mix=null){
 if(!status){
 modal(title,'<div class="progress"><div class="spinner"></div><p role="status">Preparing your session…</p><progress max="1" value=".01" aria-label="Progress"></progress></div><p>Keep this tab open while Chimera renders.</p><button class="outline" id="cancel">Cancel</button>');
 $('#cancel').onclick=abort;
 }
 const levels=type==='film'?(mix?.levels||volumes()):null;
 const step=busy&&!standalone?(type==='film'?[.4,.6]:type==='render'?[.1,.3]:params.backing?[.05,.05]:[0,.05]):[0,1];
 if(!status)$('progress').value=step[0];
 const worker=new Worker(type==='film'?(params.performer?(params.quality==='full'?'cast-film.js?v=23':'fast-film.js?v=23'):'film.js?v=24'):'render.js?v=28',{type:'module'});
 return new Promise((resolve,reject)=>{
  const finish=(cb,value)=>{worker.terminate();pending=null;cb(value)};
  pending={cancel:()=>finish(resolve,null)};
  worker.onmessage=({data:d})=>{
   if(levels&&Number.isInteger(d.offset)){
    const n=Math.min(params.hz,params.frames-d.offset),pcm=new Float32Array(n*2);
    for(let c=0;c<2;c++){
     const [lead,band]=mix?.stems||buffers;
     const a=lead.getChannelData(c),z=band.getChannelData(c);
     for(let i=0;i<n;i++){
      const j=d.offset+i;
      pcm[i*2+c]=Math.max(-1,Math.min(1,(a[j]*levels[0]+z[j]*levels[1])/100));
     }
    }
    worker.postMessage(pcm,[pcm.buffer]);return;
   }
   if(d.error)return finish(reject,Object.assign(Error(d.error),{code:d.code}));
   if(d.result)return finish(resolve,d.result);
   if(status){status.textContent=d.message;return}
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
 let display=line?(track.ensemble?partLabel(track.ensemble,track.lines.indexOf(line))+' · ':'')+line[2]:'Lyrics';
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
 modal('Jump to a lyric','<div class="lines">'+track.lines.map(([t,,w],i)=>'<button data-n="'+i+'"><time>'+timeText(t)+'</time><span>'+(track.ensemble?safe(partLabel(track.ensemble,i))+' · ':'')+safe(w)+'</span></button>').join('')+'</div>');
 all('.lines button').forEach((b,i)=>b.onclick=()=>{dismiss();seek(Math.max(0,track.lines[i][0]-.23));play()});
 highlight(at());$('.lines .current')?.scrollIntoView({block:'center'});
};
let songs=[], historyList=[], provider='openai', apiKey='', configuredSpeed=100;
function summarize(t){
 return t.a.id===t.b.id?t.a.title:t.a.title+' × '+t.b.title;
}
function describe(t){
 refreshDuet();
 const single=t.a.id===t.b.id;
 $('#convertVoice').hidden=!t.whole||!t.singerName;
 $('#convertVoice').textContent=t.originalLead?'Restore impression':'Convert voice';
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
 $('#edition').textContent=(t.ensemble?t.ensemble.singers.join(' + '):t.singerName?'★ '+t.singerName+(t.originalLead?' · AI conversion':' · impression'):t.performer?t.performer+' · '+cast[t.performer][0]:'Chimera Vocal Synth')+'  ·  '+t.hz/1000+' kHz';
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
let glb=null;
let actor='Deer',sampleWorker,sampleNode;
function stopSample(){
 sampleWorker?.terminate();sampleWorker=null;
 if(sampleNode){sampleNode.onended=null;sampleNode.pause();URL.revokeObjectURL(sampleNode.src);sampleNode=null}
 $('#audition').textContent='Hear voice';
}
function showActor(name){
 glb=null;$('#quality').disabled=false;
 actor=name;celebrityVoice=null;
 $('#chooseCast b').textContent=name;
 $('#chooseCast small').textContent=cast[name][0];
 const i=$('#chooseCast i');i.className='portrait face'+names.indexOf(name);i.style.cssText='';
 updateSingerState();markStrip();
}
// Mirror a celebrity into the performer slot: portrait, name and timbre.
function showSinger(name){
 glb=null;$('#quality').disabled=false;
 const s=celebrityCast[name];if(!s)return;
 $('#chooseCast b').textContent=name;
 $('#chooseCast small').textContent=s.voice[0];
 const i=$('#chooseCast i'),url=s.photo?'cast/celebrities/'+s.photo+'.jpg':null;
 if(url){i.className='portrait face0';i.style.cssText="background-image:url('"+url+"');background-size:cover;background-position:center top"}
 else{i.className='portrait face'+(Math.max(0,names.indexOf(actor)));i.style.cssText=''}
 updateSingerState();markStrip();
}
// One-tap celebrity selection from the strip inside 3D performers.
function pickSinger(name){
 stopSample();auditionOverride=null;
 celebrityVoice=name;showSinger(name);
 toast(name+' impression selected.');
}
function updateSingerState(){
 const el=$('#singerState');if(!el)return;
 const voice=celebrityVoice?celebrityVoice+' impression':'Chimera voice';
 $('#original').textContent='Wireframe singer & instruments · '+voice;
 el.textContent=(glb?'Loaded model':actor)+' on stage · '+(celebrityVoice?voice:cast[actor][0]);
 el.classList.toggle('plain',!celebrityVoice);
}
// One-tap voice selection leaves the stage animal unchanged.
function renderStarStrip(){
 const strip=$('#starStrip');if(!strip||strip.childElementCount)return;
 strip.innerHTML='<button type="button" data-pick="" aria-pressed="false">Default</button>'+Object.keys(celebrityCast).map(name=>{
  const s=celebrityCast[name],url=s.photo?'cast/celebrities/'+s.photo+'.jpg':null;
  const face=url
   ?'<img alt="" class="face starPhoto" src="'+safe(url)+'">'
   :'<i class="portrait face initials">'+safe(initialsOf(name))+'</i>';
  return '<button type="button" aria-label="'+safe(name)+'" data-pick="'+safe(name)+'" aria-pressed="false">'+face+'<span>'+name+'</span></button>';
 }).join('');
 all('#starStrip [data-pick]').forEach(b=>b.onclick=()=>{if(b.dataset.pick)pickSinger(b.dataset.pick);else{stopSample();auditionOverride=null;showActor(actor)}});
 markStrip();
}
function markStrip(){
 all('#starStrip [data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pick===(celebrityVoice||''))));
}
function style3d(active){
 stopSample();auditionOverride=null;
 pressed($('#models'),active);pressed($('#classic'),!active);
 $('#original').hidden=active;$('#casting').hidden=!active;
 const help=$('#modelsHelp');if(help)help.hidden=!active;
 if(active)renderStarStrip();
 updateSingerState();markStrip();
}
$('#classic').onclick=()=>style3d(false);
$('#models').onclick=()=>style3d(true);
$('#chooseCast').onclick=()=>{
 stopSample();auditionOverride=null;
 const cards=names.map((name,i)=>'<button data-name="'+name+'" aria-pressed="'+(name===actor)+'"><i class="portrait face'+i+'"></i><b>'+name+'</b><small>'+cast[name][0]+'</small></button>');
 modal('Choose a performer','<button id="wanWorkshop" class="primary">Create a Wan clip · '+safe(actor)+'</button><h3>Animals</h3><div class="castGrid">'+cards.join('')+'</div><h3>Celebrities</h3><div class="castGrid">'+Object.keys(celebrityCast).filter(n=>n!=='Luna Moth').map(starCard).join('')+'</div><h3>Guest performer</h3><div class="list">'+starCard('Luna Moth')+'</div>'+discoverBlock());
 all('.castGrid [data-name]').forEach(b=>b.onclick=()=>{showActor(b.dataset.name);dismiss();$('#chooseCast').focus()});
 all('[data-star]').forEach(b=>b.onclick=()=>celebrityDetail(b.dataset.star));
 $('#wanWorkshop').onclick=()=>movieWorkshop(actor);
 bindDiscover();
 panel.scrollTop=0;
};
// Celebrity impressions and cast discovery. Voices come from casting.js; 3D models,
// reference info and voice-clone models are found live through cast-api.js.
let auditionOverride=null;
let celebrityVoice=null;
updateSingerState();
const initialsOf=n=>n.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
// Bundled screenshot when available, initials otherwise. Celebrities open their detail sheet.
function starCard(name){
 const s=celebrityCast[name];
 const url=s.photo?'cast/celebrities/'+s.photo+'.jpg':null;
 const face=url?'<img alt="" class="portrait starPhoto" src="'+url+'">':'<i class="portrait initials">'+initialsOf(name)+'</i>';
 return '<button data-star="'+name+'">'+face+'<b>'+name+'</b><small>'+s.voice[0]+'</small></button>';
}
// Live discovery of new characters and voices, shared by the picker.
function discoverBlock(){
 return '<details id="discoverBox"><summary>3D models &amp; voices</summary>'+
  '<p>Full motion uses the selected animal’s voice. Choose a model you have permission to use.</p>'+
  '<button id="deerGlb">Load deer · Quaternius · CC0 · Poly Pizza</button>'+
  '<label>Your GLB<input id="localGlb" type="file" accept=".glb"></label>'+
  '<label>Sketchfab API token for downloads<input id="sketchToken" type="password" autocomplete="off"></label><p id="modelStatus" role="status"></p>'+
  '<form id="discoverForm"><label>Find<input id="discQ" placeholder="e.g. singing robot, Elvis bust, voice clone"></label>'+
  '<label>Type<select id="discKind"><option value="3d">3D models (Sketchfab)</option><option value="voice">Voices &amp; clones (Hugging Face)</option><option value="avatar">Stylized avatars (Ready Player Me)</option><option value="character">Anime characters (VRoid Hub)</option></select></label>'+
  '<button class="primary" type="submit">Search</button></form><div id="discResults"></div></details>';
}
function bindDiscover(){
 const form=$('#discoverForm');if(!form)return;
 const load=async(id,label,file)=>{
  const status=$('#modelStatus');
  status.textContent='Loading model…';
  try{
   if(file?.size>33554432)throw Error('Maximum file size is 32 MiB.');
   const model=file?castApi.validateModel(await file.arrayBuffer()):await castApi.loadModel(id,$('#sketchToken').value.trim());
   if(!form.isConnected)return;
   showActor(id==='deer'?'Deer':actor);
   glb=model;updateSingerState();
   $('#quality').value='full';$('#quality').disabled=true;
   $('#chooseCast b').textContent=label.slice(0,24);
   dismiss();toast('3D model loaded · Full motion');
  }catch(err){status.textContent=err.message;status.scrollIntoView()}
 };
 $('#deerGlb').onclick=()=>load('deer','Deer · GLB');
 $('#localGlb').onchange=e=>{const f=e.target.files[0];if(f)load('',f.name,f)};
 form.onsubmit=async e=>{
  e.preventDefault();
  const box=$('#discResults');box.innerHTML='<p>Searching…</p>';
  try{
   const rows=await castApi.discover($('#discKind').value,$('#discQ').value);
   box.innerHTML='<div class="list">'+rows.map((r,i)=>'<a href="'+safe(r.url)+'" target="_blank" rel="noopener"><b>'+safe(r.title)+'</b><small>'+safe(r.source)+' · '+safe(r.detail)+'</small></a>'+(r.uid?'<button data-load="'+i+'">Load GLB</button>':'')).join('')+'</div>';
   box.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{const r=rows[b.dataset.load];load(r.uid,r.title)});
  }catch(err){box.textContent=err.message;}
 };
}
async function celebrityDetail(name){
 const s=celebrityCast[name];
 let portrait=s.photo?'cast/celebrities/'+s.photo+'.jpg':'';
 if(!portrait&&!s.original)try{portrait=await castApi.wikiPortrait(s.wiki||name)||''}catch{}
 modal('Celebrity · '+name,
  (portrait?'<img src="'+safe(portrait)+'" alt="" class="detailPhoto">':'')+
  '<p>'+safe(s.video)+'</p><div class="list">'+
  '<button id="hearStar">Hear the impression</button>'+
  (realVoiceUrl(name)?'<button id="realVoice">Hear their REAL voice</button>':'')+
  '<button id="singSong" class="primary">Sing my song in this voice</button>'+
  '<button id="exactVoice">Explore community voice models</button>'+
  (s.model3d?.sketchfab?'<a href="https://sketchfab.com/search?q='+encodeURIComponent(s.model3d.sketchfab)+'&downloadable=true" target="_blank" rel="noopener"><b>Find a free 3D model</b><small>Sketchfab · '+safe(s.model3d.sketchfab)+'</small></a>':'')+
  '<button id="makeVid">Create a Wan clip</button>'+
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
 $('#singSong').onclick=()=>{pickSinger(name);dismiss();$('#create').focus()};
 $('#exactVoice').onclick=()=>voiceProviders(name);
 $('#makeVid').onclick=()=>movieWorkshop(name);
}
// Exact-voice sources: verified Hugging Face checkpoints/spaces per celebrity plus optional
// ElevenLabs playback with the user's own key. Video uses ComfyUI.
function voiceProviders(name){
 const s=celebrityCast[name];
 modal('Voice sources · '+name,
  '<p><b>Free:</b> Explore community models and search results. Availability and licenses vary. The ElevenLabs fields are an optional extra: paste a free-tier key and voice id to hear them speak inside the app.</p>'+
  '<div class="list">'+voiceSources(name).map(v=>'<a href="'+v.url+'" target="_blank" rel="noopener"><b>'+v.title+'</b><small>'+v.url.replace(/^https?:\/\//,'')+'</small></a>').join('')+'</div>'+
  '<form id="elForm"><label>ElevenLabs API key<input id="elKey" type="password" placeholder="Paste to enable instant playback" value="'+safe(castApi.elevenKey()||'')+'"></label>'+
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
  }catch(err){box.textContent=err.message;}
 };
}
function movieWorkshop(name){
 const s=celebrityCast[name],needsPhoto=s&&!s.original;
 const song=selection?.a||track?.a||{};
 const selectedVoice=s?name:celebrityVoice;
 const canMix=track&&track.a.id===song.id&&(track.singerName||null)===(selectedVoice||null)&&buffers[0];
 modal('Wan · Music video',
  (canMix&&track.singerName?'<p>Current vocal · '+safe(track.singerName)+(track.originalLead?' · AI conversion':' · impression')+'. Choose the on-screen performer separately.</p>':'')+
  '<p>Remote rendering uses your private tunnel. Locked 3D also supports local rendering.</p>'+
  '<form id="vidForm">'+
  (s?'':'<label>Performer<select id="vstyle"><option value="locked">Locked 3D · '+safe(name)+'</option>'+(glb?'<option value="model">Locked 3D · loaded GLB</option>':'')+'<option value="wan">Wan · generated performer</option></select></label>')+
  '<div id="localOptions"><label>Render scenery<select id="vdevice"><option value="pod">Remote · Wan 2.2</option><option value="gpu">This device · Wan 2.1 WebGPU (beta)</option></select></label>'+
  '<p id="gpuHint" hidden>Desktop Chrome · About 5 GB of model files on first use. Allow 16 GB of memory or more. Downloads begin only when you render. The browser caches weights when space permits. Even a two-second clip can take several minutes. <button type="button" class="text" id="clearWan">Clear models</button></p>'+
  '<label>Shot director<select id="vdir"><option value="">Manual · one location per line</option><option value="auto">Automatic · follow the music</option><option value="mac">Local AI · Mac helper</option><option value="browser">Browser AI · compatible devices</option>'+(apiKey?'<option value="session">AI · '+safe(provider)+' session key</option>':'')+'</select></label>'+
  '<label id="dirStyle" hidden>Visual style<select id="vstyleNote"><option>Cinematic</option><option>Dreamlike</option><option>Surreal and playful</option><option>Documentary</option></select><small>Review every five-second shot before rendering. AI gets your vision, song title and energy levels. Session providers may charge. Automatic cuts fill gaps if AI is unavailable.</small></label></div>'+
  '<p id="vguide"></p><label><span id="vscene">Scene</span><textarea required id="vprompt" rows="3"></textarea></label>'+
  '<label>Song<input id="vtitle" value="'+safe(song.title||'')+'"></label>'+
  '<label>Artist<input id="vertist" value="'+safe(song.artist||'')+'"></label>'+
  '<label id="vphoto">Reference photo '+(needsPhoto?'(required)':'(optional)')+'<input id="vimg" type="file" accept=".png,.jpg,.jpeg,.webp" '+(needsPhoto?'required':'')+'></label>'+
  '<details id="ytChoice"><summary>Import YouTube audio</summary><label>Video link<input id="ytUrl" type="text" inputmode="url" placeholder="https://youtu.be/…" autocomplete="off"></label>'+
  '<label><input type="checkbox" checked id="ytSeparate"> Isolate vocals for mixing and lip timing</label><small>The audio is extracted in this browser — no server, no downloads. Vocal isolation also runs here (the first use saves a separator model). An optional local <a href="https://github.com/HarrisonFischberg/Chimera/blob/main/docs/BROWSER-STUDIO.md" target="_blank" rel="noopener">Chimera helper</a> is only used if every reader is blocked.</small>'+
  '<label><input type="checkbox" id="ytBoard"> Review video frames every 5 seconds</label><small>Frames stay local. The director gets lighting and color cues for each shot.</small><div id="storyFrames"></div>'+
  '<button type="button" id="ytLoad" class="outline">Import audio</button><p id="ytInfo" role="status"></p></details>'+
  '<label>Soundtrack<input id="vfile" type="file" accept=".mp3,.wav,.flac,.ogg,.m4a"></label>'+
  '<label id="stemChoice" hidden>Separate vocals for timing (optional)<input type="file" id="vstem" accept="audio/*"><small>Use an isolated vocal starting at the same point as the soundtrack. It stays in this browser.</small></label>'+
  '<details id="bundleChoice"><summary>Import separated stems</summary><p>Select soundtrack.mp3 and vocals.mp3 together, or choose vocals and instrument files from the same song. <a href="https://github.com/HarrisonFischberg/Chimera/tree/main/skills/youtube-stem-video" target="_blank" rel="noopener">Prepare files on your computer</a></p>'+
  '<input type="file" id="bundle" multiple accept="audio/*" aria-label="Select stems"><div id="parts"></div><p role="status" id="stemStatus"></p><div id="stemPreview"></div></details>'+
  '<details><summary>Share audio separately</summary><p>Anyone with the link can download this file for 72 hours. Local rendering does not require sharing.</p><button type="button" id="vshare">Upload selected audio to Litterbox</button><p id="sharedLink"></p></details>'+
  '<label>Or use a Litterbox audio URL<input type="url" id="vaudio" placeholder="https://litter.catbox.moe/…"></label>'+
  (canMix?'<label><input type="checkbox" id="vmix" checked> Use current mix if no audio selected</label>':'')+
  '<label id="wikiChoice"><input id="vwiki" type="checkbox" checked> Look up song context on Wikipedia</label>'+
  '<label>Length<select id="vdur"><option value="2">2 seconds</option><option value="5">5 seconds</option><option value="15">15 seconds</option><option value="30">30 seconds</option><option value="45">45 seconds</option><option value="0">Full song</option></select></label>'+
  '<p id="shotNote" hidden></p>'+
  '<label id="referenceCuts" hidden>Return to reference photo<select id="vcut"><option value="3">Every 15 seconds</option><option value="9" selected>Every 45 seconds</option><option value="0">Continuous shot</option></select></label>'+
  '<label id="libraryChoice" hidden><input type="checkbox" id="useLibrary" checked> Render the selected Studio song if no audio is attached</label>'+
  '<label>Resolution<select id="vres"><option>480p</option><option>720p</option></select></label>'+
  '<label>Frame<select id="var"><option>16:9</option><option>9:16</option><option>1:1</option></select></label>'+
  '<div id="shotPlan"></div><button class="primary" type="submit">Generate clip</button></form><p role="status" id="vidStatus"></p>');
 const originalPrompt=needsPhoto?'The subject in my uploaded photo singing on a warmly lit stage.':
  singingPrompt(name,{background:s?'':'sunlit forest'});
 const form=$('#vidForm'),box=$('#vidStatus'),length=$('#vdur'),button=form.querySelector('button.primary');
 const locked=()=>!!$('#vstyle')&&$('#vstyle').value!=='wan';
 const prompts={locked:'Sunlit forest clearing with drifting golden leaves',wan:originalPrompt};
 let previous=locked()?'locked':'wan';
 $('#vprompt').value=prompts[previous];
 const controller=new AbortController(),signal=controller.signal
 panel.addEventListener('close',()=>controller.abort(),{once:true})
 let state=null,output=null,device=false,storyboard=[],frameURLs=[];
 function clearBoard(){
  frameURLs.forEach(url=>URL.revokeObjectURL(url));frameURLs=[];storyboard=[];
  form.querySelector('#storyFrames').replaceChildren();
 }
 signal.addEventListener('abort',clearBoard);
 function showBoard(result){
  clearBoard();
  storyboard=JSON.parse(result.get('cues')||'[]');
  result.getAll('frames').forEach((file,i)=>{
   const card=document.createElement('figure'),img=new Image(),label=document.createElement('figcaption');
   img.src=URL.createObjectURL(file);frameURLs.push(img.src);
   img.alt='Frame at '+i*5+' seconds';label.textContent=i*5+'s · '+storyboard[i];
   card.append(img,label);$('#storyFrames').append(card);
  });
  if(storyboard.length&&!$('#vdir').value)$('#vdir').value='auto';
  reset();
 }
 function reset(e){
  if(e?.target?.closest('#shotPlan'))return
  $('#shotPlan').replaceChildren()
  state=null;
  const seconds=Number(length.value);
  const long=!seconds||seconds>5,rig=locked();
  const style=rig?'locked':'wan';
  $('#localOptions').hidden=!rig
  $('#ytChoice').hidden=!rig
  const gpu=rig&&$('#vdevice').value==='gpu'
  if(gpu!==device){
   $('#vres').replaceChildren(...(gpu?['240p','480p']:['480p','720p']).map(n=>new Option(n,n)))
   device=gpu
  }
  $('#gpuHint').hidden=!gpu
  $('#dirStyle').hidden=!rig||!$('#vdir').value
  if(style!==previous){
   prompts[previous]=$('#vprompt').value;
   $('#vprompt').value=prompts[style];
   previous=style;
  }
  $('#vguide').textContent=rig?'One 3D model throughout. Studio songs use the singer’s mouth timing. Uploads use approximate audio timing.':'Wan generates the subject anew. Appearance and mouth timing can vary.';
  $('#vscene').textContent=rig?($('#vdir').value?'Vision · locations, mood and movement':'Scenery · one location per line, switching every 5 seconds'):'Scene';
  $('#vphoto').hidden=$('#wikiChoice').hidden=rig;
  $('#stemChoice').hidden=$('#bundleChoice').hidden=!rig;
  button.textContent=rig&&$('#vdir').value?'Plan shots':long?'Generate music video':'Generate clip';
  $('#shotNote').hidden=!long;
  $('#referenceCuts').hidden=rig||!long||!$('#vimg').files.length;
  $('#libraryChoice').hidden=(!rig&&!long)||!!canMix||!selection;
  $('#shotNote').textContent=(seconds?seconds/5+' shots':'Up to 9 shots per 45-second section')+' · Keep this tab and dialog open. Closing stops future shots. Each shot continues from the previous frame unless you set a cut to the reference photo.';
  if(rig)$('#shotNote').textContent='Keep this dialog open. Camera angles change every five seconds. Locations repeat in order.';
  box.replaceChildren();
  if(output)URL.revokeObjectURL(output);
  output=null;
 }
 reset();
 if($('#vstyle'))$('#vstyle').onchange=reset;
 form.oninput=reset;
 $('#vimg').onchange=reset;
 length.onchange=reset;
 let preview;
 $('#clearWan').onclick=async()=>{await caches.delete('chimera-wan-6a63c8b');$('#clearWan').textContent='Cache cleared'}
 const parts=$('#parts'),bundle=$('#bundle'),note=$('#stemStatus'),player=$('#stemPreview');
 function clearPreview(){
  if(preview)URL.revokeObjectURL(preview);
  preview=null;player.replaceChildren();
 }
 function assign(input,file){
  const transfer=new DataTransfer();
  if(file)transfer.items.add(file);
  input.files=transfer.files;
 }
 function attach(file,vocals){
  reset();clearPreview();
  assign($('#vfile'),file);assign($('#vstem'),vocals);
  $('#vaudio').value='';
  preview=URL.createObjectURL(file);
  player.innerHTML='<audio controls></audio><a download="Chimera-'+safe(file.name)+'">Download soundtrack</a>';
  player.firstChild.src=preview;player.lastChild.href=preview;
  note.textContent='Soundtrack and vocal timing attached. Choose Full song to use the entire track.';
 }
 bundle.onchange=async()=>{
  clearBoard();
  if(preview){assign($('#vfile'));assign($('#vstem'))}
  parts.replaceChildren();clearPreview();note.textContent='';
  if(!bundle.files.length)return;
  try{
   const {inspect,mix}=await import('./stem-mixer.js?v=1');
   if(!form.isConnected)return;
   const files=inspect(bundle.files),vocals=files.get('vocals');
   if(files.has('soundtrack'))attach(files.get('soundtrack'),vocals);
   const stems=[...files.keys()].filter(n=>n!=='soundtrack');
   if(stems.length===1)return;
   parts.innerHTML=stems.map(n=>'<label><input type="checkbox" value="'+safe(n)+'" checked> '+safe(n)+'</label>').join('')+'<button class="outline" type="button">Mix selected stems</button>';
   parts.querySelector('button').onclick=async()=>{
    const selected=[...parts.querySelectorAll(':checked')].map(el=>files.get(el.value));
    if(!selected.length){note.textContent='Select at least one stem.';return}
    const controls=form.querySelectorAll('input,select,button,textarea');
    controls.forEach(el=>el.disabled=true);
    try{
     const {sum,gain}=await mix(selected,text=>{if(!form.isConnected)throw Error('Closed');note.textContent=text});
     if(!form.isConnected)return;
     const mp3=await encodeMp3(gain,0,note,[sum]);
     if(mp3&&form.isConnected)attach(new File([mp3],'remix.mp3',{type:'audio/mpeg'}),vocals);
    }catch(e){note.textContent=e.message}
    finally{controls.forEach(el=>el.disabled=false)}
   };
  }catch(e){note.textContent=e.message}
 };
 $('#ytLoad').onclick=async()=>{
  const info=$('#ytInfo'),url=$('#ytUrl').value.trim(),separate=$('#ytSeparate').checked
  if(!url){info.textContent='Paste a YouTube link.';return}
  const controls=form.querySelectorAll('input,select,button,textarea')
  controls.forEach(el=>el.disabled=true)
  const status=text=>{if(form.isConnected&&!signal.aborted)info.textContent=text}
  try{
   const {extract}=await import('./youtube-v3.js?v=1')
   status(separate?'Extracting audio in this browser, then isolating vocals…':'Extracting audio in this browser…')
   const video=await extract(url,{signal,report:status})
   if(signal.aborted||!form.isConnected)return
   $('#vtitle').value=video.title||'YouTube audio'
   $('#vertist').value=''
   length.value='0'
   status('Encoding MP3 on this device…')
   const mp3=await encodeMp3(100,0,info,[video.buffer])
   if(!mp3)throw Error('MP3 encoding failed.')
   const file=new File([mp3],'soundtrack.mp3',{type:'audio/mpeg'})
   if(separate){
    const {separate:split}=await import('./separate-v3.js?v=2')
    const {lead}=await split(video.buffer,status,signal)
    if(signal.aborted||!form.isConnected)return
    status('Encoding the vocal stem…')
    const vocal=await encodeMp3(100,0,info,[lead])
    if(!vocal)throw Error('MP3 encoding failed.')
    const transfer=new DataTransfer()
    transfer.items.add(file);transfer.items.add(new File([vocal],'vocals.mp3',{type:'audio/mpeg'}))
    bundle.files=transfer.files
    $('#bundleChoice').open=true
    await bundle.onchange()
   }else{
    assign(bundle);parts.replaceChildren();attach(file,null)
    $('#bundleChoice').open=true
    note.textContent='Soundtrack attached. Timing is estimated from the full mix.'
   }
   if(!form.isConnected)return
   info.textContent=$('#vtitle').value+' · ready'
  }catch(err){
   if(signal.aborted||!form.isConnected)return
   try{
    status('This browser could not extract the audio ('+err.message+') Retrying with the local helper…')
    const {local}=await import('./director.js?v=2')
    const result=await (await local('youtube',{url,separate,storyboard:$('#ytBoard').checked},signal)).formData()
    if(signal.aborted||!form.isConnected)return
    const files=result.getAll('files')
    if(!files[0]||files[0].name!=='soundtrack.mp3'||(separate&&files.length!==7))throw Error('Incomplete audio import.')
    $('#vtitle').value=result.get('title')||'YouTube audio'
    $('#vertist').value=''
    length.value='0'
    if(separate){
     const transfer=new DataTransfer()
     files.forEach(f=>transfer.items.add(f));bundle.files=transfer.files
     $('#bundleChoice').open=true
     await bundle.onchange()
    }else{
     assign(bundle);parts.replaceChildren();attach(files[0],null)
     $('#bundleChoice').open=true
     note.textContent='Soundtrack attached. Timing is estimated from the full mix.'
    }
    if(!form.isConnected)return
    showBoard(result)
    info.textContent=$('#vtitle').value+' · ready'+(storyboard.length?' · '+storyboard.length+' frames':$('#ytBoard').checked?' · frames unavailable, using audio only':'')
   }catch(helperErr){info.textContent=helperErr.message}
  }
  finally{controls.forEach(el=>el.disabled=false)}
 }
 $('#vfile').onchange=()=>{clearBoard();if(preview)assign($('#vstem'));clearPreview();note.textContent=''};
 panel.addEventListener('close',()=>{clearPreview();if(output)URL.revokeObjectURL(output)},{once:true});
 $('#vshare').onclick=async()=>{
  const file=$('#vfile').files[0],target=$('#sharedLink');
  if(!file){target.textContent='Choose a soundtrack first.';return}
  target.textContent='Uploading…';
  try{target.textContent=await castApi.hostFile(file)}catch(err){target.textContent=err.message}
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  const controls=form.querySelectorAll('button,input,select,textarea');
  controls.forEach(el=>el.disabled=true);
  try{
   const title=$('#vtitle').value.trim(),artist=$('#vertist').value.trim();
   const duration=Number($('#vdur').value);
   const args={duration,cutEvery:Number($('#vcut').value),aspectRatio:$('#var').value,resolution:$('#vres').value,
    prompt:$('#vprompt').value.trim(),file:$('#vfile').files[0],image:$('#vimg').files[0],audioUrl:$('#vaudio').value.trim()};
   if(locked()){
    args.rig=name;
    args.device=device
    args.signal=signal
    args.director=$('#vdir').value
    args.storyboard=storyboard
    args.style=$('#vstyleNote').value
    args.song=(title+' '+artist).slice(0,200)
    if(args.director==='session')args.ask=async prompt=>(await import('./discover.js?v=32')).ask(provider,apiKey,prompt)
    args.glb=$('#vstyle').value==='model'?glb:null;
    args.stem=$('#vstem').files[0];
    args.image=null;
   }
   if(!state&&!args.file&&!args.audioUrl){
    if($('#vmix')?.checked){
     args.file=new File([wave(...volumes(),duration||Infinity)],'mix.wav');
     if(args.rig&&!args.mouth&&!args.stem)args.stem=wave(100,0,duration||Infinity);
     args.mouth=volumes()[0]?track.scene?.mouth:new Uint8Array(2);
     args.bpm=track.bpm;
    }
    else if(!$('#libraryChoice').hidden&&$('#useLibrary').checked){
     const {a,b,speed}=selection;
     const lead=await prepare(a.id,box);
     if(!lead||!form.isConnected)return;
     const band=a.id===b.id?lead:await prepare(b.id,box);
     if(!band||!form.isConnected)return;
     const mix=await job('render',{a:lead,b:band,whole:true,speed,performer:s?null:name,profile:celebrityCast[selectedVoice]?.voice},'',box);
     if(!mix||!form.isConnected)return;
     args.mouth=volumes()[0]?mix.scene?.mouth:new Uint8Array(2);
     args.bpm=mix.bpm;
     const stems=mix.audio.map(channels=>({
      length:channels[0].length,sampleRate:mix.hz,getChannelData:c=>channels[c]
     }));
     args.file=new File([wave(...volumes(),duration||Infinity,stems)],'mix.wav');
     if(args.rig&&!args.mouth&&!args.stem)args.stem=wave(100,0,duration||Infinity,stems);
    }
   }
   if(!args.rig&&title)args.prompt+=' Music: '+title+' '+artist+'.';
   if(!args.rig&&!state&&title&&$('#vwiki').checked){
    box.textContent='Looking up song context…';
    const wiki=await castApi.wikiSummary(title).catch(()=>null);
    if(wiki?.extract)args.prompt+=' '+wiki.extract.slice(0,200);
   }
   if(!form.isConnected)return;
   box.textContent='Preparing render…';
   if(args.rig||duration===0||duration>5){
    state??={args,clips:[]};
    box.scrollIntoView({block:'nearest'});
    const report=message=>{
     if(!form.isConnected)throw Error('Workshop closed.');
     box.textContent=message;
    };
    const bytes=await castApi.sequence(state.args,state,report);
    if(!form.isConnected)return;
    if(!bytes){
     const {review}=await import('./director.js?v=2')
     review($('#shotPlan'),state.directed,i=>{
      delete state.clips[i]
      if(state.job)state.job=null
      if(output){URL.revokeObjectURL(output);output=null;box.replaceChildren()}
      button.textContent='Render shot list'
     })
     button.textContent='Render shot list'
     box.textContent=state.plan.shots+' shots planned · '+state.plan.duration.toFixed(1)+' seconds'
     $('#shotPlan').scrollIntoView({block:'start'})
     return
    }
    if(output)URL.revokeObjectURL(output);
    output=URL.createObjectURL(bytes);
    const link=document.createElement('a');
    link.href=output;
    link.download=(title||'Chimera')+' - music video.mp4';
    link.textContent='Download MP4';
    box.replaceChildren('Video ready · ',link);
    link.focus();
    if(state.directed)button.textContent='Reassemble video'
    else{state=null;button.textContent='Generate again'}
    return;
   }
   let clip=await castApi.submitVideo(args);
   const deadline=Date.now()+3600000;
   while(!clip.videoUrl){
    if(Date.now()>deadline)throw Error('Check the ComfyUI queue for clip '+clip.requestId);
    box.textContent='Wan · '+clip.status+' · '+clip.requestId;
    await new Promise(r=>setTimeout(r,2500));
    if(!form.isConnected)return;
    clip=await castApi.pollVideo(clip.requestId);
   }
   const link=document.createElement('a');
   link.href=clip.videoUrl;link.target='_blank';link.rel='noopener';link.textContent='Open MP4';
   box.replaceChildren('Clip ready · ',link);
   link.focus();
  }catch(err){
   box.textContent=err.message;
   if(state?.job||state?.clips.length||state?.directed)button.textContent='Resume video';
   else state=null;
  }finally{controls.forEach(el=>el.disabled=false)}
 };
 panel.scrollTop=0;
}
$('#audition').onclick=async()=>{
 if(sampleWorker||sampleNode)return stopSample();
 pause();
 try{
  const w=sampleWorker=new Worker('singer.js?v=23',{type:'module'});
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
  const profile=voiceProfile(auditionOverride||celebrityVoice,cast)||cast[actor]||celebrityCast[actor]?.voice,key=profile[1]==='male'?53:60;
  const syllables=['ɑ','i','oʊ'].map(ipa=>({text:'la',onset:[{ipa:'l',stress:0}],nucleus:{ipa,stress:1},coda:[],onsetShare:.24,wordEnd:true}));
  auditionOverride=null;
  w.postMessage({body:profile[1],score:{t0:.08,profile,vibrato:profile[2],notes:[[key,.37],[key+4,.37],[key+7,.85]],syllables}});
 }catch{stopSample();toast('Voice preview unavailable. Please retry.')}
};
const requestedActor=new URLSearchParams(location.search).get('performer');
if(names.includes(requestedActor)){actor=requestedActor;style3d(true)}
export function mixWav(frames){
 const hz=frames.sampleRate,left=frames.getChannelData(0),right=frames.numberOfChannels>1?frames.getChannelData(1):left;
 const n=frames.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
 const tag=(p,s)=>[...s].forEach((c,i)=>v.setUint8(p+i,c.charCodeAt(0)));
 tag(0,'RIFF');v.setUint32(4,36+n*2,true);tag(8,'WAVEfmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,hz,true);v.setUint32(28,hz*2,true);
 v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+2*i,32767*Math.max(-1,Math.min(1,(left[i]+right[i])*.5)),true);
 return new Blob([buf],{type:'audio/wav'});
}

$('#convertVoice').onclick=async()=>{
 if(!track?.singerName||!buffers[0])return;
 const t=track,source=buffers[0];
 if(t.originalLead){
  pause();buffers[0]=t.originalLead;delete t.originalLead;describe(t);draw();update();return;
 }
 const controller=new AbortController();
 modal('Convert vocal · '+t.singerName,'<p id="conversion" role="status">Converting your isolated vocal with the local RVC helper. The backing stays in your browser.</p><a href="https://github.com/HarrisonFischberg/Chimera/blob/main/docs/CELEBRITY-CAST.md#local-voice-conversion" target="_blank" rel="noopener">Voice helper setup</a>');
 const note=$('#conversion');
 panel.addEventListener('close',()=>controller.abort(),{once:true});
 const timer=setTimeout(()=>controller.abort(),900000);
 try{
  const blob=await castApi.convertVocal(mixWav(source),t.singerName,controller.signal);
  const decoded=await new OfflineAudioContext(2,1,source.sampleRate).decodeAudioData(await blob.arrayBuffer());
  if(!note.isConnected||track!==t||controller.signal.aborted)return;
  if(Math.abs(decoded.duration-source.duration)>.25)throw Error('The converted vocal has a different length.');
  const lead=ctx.createBuffer(2,source.length,source.sampleRate);
  for(let i=0;i<2;i++)lead.copyToChannel(decoded.getChannelData(i%decoded.numberOfChannels).subarray(0,source.length),i);
  if(!lead.getChannelData(0).some(v=>Math.abs(v)>.0001))throw Error('The converted vocal was silent.');
  pause();t.originalLead=source;buffers[0]=lead;describe(t);draw();update();dismiss();
  toast('AI vocal applied. Play, download or create a video with this mix.');
 }catch(e){if(note.isConnected)note.textContent=(controller.signal.aborted?'Conversion stopped.':e.message)+' Your impression is unchanged.'}
 finally{clearTimeout(timer)}
};
// A draft belongs to the exact score and tempo. Only a successful render
// replaces the current mix, so cancelling an edit never changes playback.
const drafts=new Map();
function partLabel(group,i){
 const [a,b]=group.singers;
 return ({a,b,both:a+' + '+b,harmony:a+' + '+b+' · harmony'})[group.parts[i]];
}
function refreshDuet(){
 const group=track?.ensemble;
 document.body.classList.toggle('inDuet',!!group);
 $('#directDuet').disabled=busy||!chosen;
 $('#leaveDuet').hidden=!group;
 $('#duetCopy').textContent=group?group.singers.join(' + '):
  chosen?'Solo · Split lines or add harmonies.':'Select a song to arrange a duet.';
 $('#directDuet span').textContent=group?'Edit duet':'Duet Director';
}
$('#leaveDuet').onclick=()=>{
 if(busy)return;
 pause();track=null;buffers=[];pos=0;
 $('#restore').click();
 describe(selection);
};
$('#directDuet').onclick=async()=>{
 if(!chosen||busy)return;
 pause();stopSample();
 busy=true;
 const {a,b,id,speed}=selection;
 try{
  const lead=await prepare(a.id);
  if(!lead)return;
  const band=a.id===b.id?lead:await prepare(b.id);
  if(!band)return;
  const plan=await job('ensemblePlan',{a:lead,b:band,speed,whole:true},'Reading lyrics',null,true);
  if(!plan)return;
  if(!plan.lines.length)throw Error('This score has no timed vocal lines. Try another song.');
  plan.title=summarize(selection);
  const initial=drafts.get(id)||track?.ensemble||{
   singers:['Deer','Fox'],
   parts:plan.lines.map((_,i)=>i%2?'b':'a')
  };
  modal('Duet Director','<div id="duetEditor"></div>');
  const read=mountEnsemble($('#duetEditor'),{
   plan,initial:structuredClone(initial),
   onPreview(name){stopSample();auditionOverride=name;$('#audition').click()},
   onGenerate(group){
    drafts.set(id,group);
    pending=null;stopSample();
    generateVideo(true,group);
   }
  });
  pending={cancel(){drafts.set(id,read());stopSample()}};
  panel.scrollTop=0;
 }catch(err){
  modal('Couldn’t open Duet Director','<p>'+safe(err.message)+'</p>');
 }finally{busy=false;refreshDuet()}
};

async function generateVideo(audioOnly=false,ensemble=track?.ensemble){
 if(!selection||busy||!chosen)return;
 busy=true;pause();$('#songOnly').disabled=$('#create').disabled=true;
 try{
  stopSample();
  const performer=!ensemble&&on($('#models'))?actor:null;
  // A celebrity picked from their detail sheet sings the render through their voice profile.
  const singerName=ensemble?null:celebrityVoice||null;
  if(!track||track.ensemble!==ensemble||track.performer!==performer||(track.singerName||null)!==singerName){
   const {a,b,speed}=selection;
   const lead=await prepare(a.id);
   if(!lead)return;
   const band=a.id===b.id?lead:await prepare(b.id);
   if(!band)return;
   selection.a=summary(lead);selection.b=summary(band);
   const profile=singerName?voiceProfile(singerName,cast):null;
   const result=await job('render',{a:lead,b:band,whole:true,speed,performer,ensemble,profile:profile||undefined},audioOnly?'Synthesizing song in this browser':'Generating your music video',null,audioOnly);
   if(!result)return;
   await openTrack({...result,...selection,whole:true,performer,singerName,ensemble});
  }
  if(audioOnly){
   dismiss();describe(track);
   $('#console').scrollIntoView({block:'center'});
   $('#play').focus({preventScroll:true});
   return;
  }
  if(singerName){movieWorkshop(actor);return}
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
  modal(audioOnly?'Couldn’t generate song':'Couldn’t generate video','<p>'+safe(err.message)+'</p><button id="retry" class="primary">Try again</button>');
  $('#retry').onclick=()=>generateVideo(audioOnly,ensemble);
 }finally{busy=false;refreshDuet();$('#songOnly').disabled=$('#create').disabled=false}
}
$('#create').onclick=()=>generateVideo();
$('#songOnly').onclick=()=>generateVideo(true);
async function movie(){
 $('.close').hidden=false;
 try{
  const frames=buffers[0].length;
  const {hz,scene,lines,bpm,performer}=track,title=summarize(track)+(performer?' · '+performer:'');
  const location=$('#location').value,quality=$('#quality').value;
  const result=await job('film',{frames,hz,scene,lines,bpm,title,artist:track.a.artist,ensemble:track.ensemble,performer,location,quality,glb:performer?glb:null},'Generating your music video');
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
 <button type="button" id="openStems" class="outline">YouTube link, soundtrack or separated stems</button>
 <label>Melody file<input id="music" type="file" accept=".mid,.midi,.kar,.wav,.mp3,.m4a,.flac,.ogg,audio/*" required></label>
 <p id="fileHelp">Choose MIDI, karaoke (.kar), or isolated singing (WAV, MP3, or another format your browser can decode). A full band can obscure the pitch.</p>
 <label id="midiChoice" hidden>Vocal channel<select id="manual"><option value="">Auto</option>${Array.from({length:16},(_,i)=>i===9?'':'<option value="'+i+'">'+(i+1)+'</option>').join('')}</select></label>
 <label id="tempoChoice" hidden>Tempo in BPM<input id="importTempo" type="number" min="40" max="220" value="100"></label>
 <label>Timed English lyrics · optional<input id="timed" type="file" accept=".lrc,.txt"></label>
 <p>Files stay in this tab. Without an LRC or embedded lyrics, Studio searches LRCLIB by title and artist. No API key needed for local files.</p>
 <button class="primary">Use song</button></form><button id="backSearch" class="text">Back to search</button>`);
 $('#title').value=title;$('#artist').value=artist;
 $('#openStems').onclick=()=>{movieWorkshop(actor);$('#bundleChoice').open=true;$('#ytChoice').open=true;$('#ytUrl').focus()};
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
  const form=e.currentTarget,btn=form.querySelector('button.primary');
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
async function prepare(id,status){
 const song=scores.get(id);
 if(!song.staged)return song;
 const {title,artist,vocalRefs,bandRefs,backingOnly}=song;
 const loaded=await job('lookup',{title,artist,refs:backingOnly?bandRefs:vocalRefs,bandRefs,backing:backingOnly},'Generating your music video',status);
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
 $('#songOnly').disabled=$('#create').disabled=busy||!allow;
 if(guided)refreshMovie();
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
  return '<button class="entry" '+(artists?'':'aria-pressed="'+selected+'"')+'><span class="tile '+(artists?'round':'')+'" data-shade="'+shade+'">'+art+'</span><span class="entryText"><strong>'+safe(s.title)+'</strong><small>'+safe(artists?s.count+' song'+(s.count===1?'':'s'):s.artist||'Unknown artist')+'</small></span>'+(selected?icon('wave'):icon('right'))+'</button>';
 }).join('');
 options.querySelectorAll('[data-shade]').forEach(tile=>tile.style.setProperty('--h',tile.dataset.shade));
 if(!list.length&&!loading)options.innerHTML='<p>No matches. Try another song or artist.</p>';
 options._items=list;
 options._artists=artists;
 options.onclick=e=>{
  const btn=e.target.closest('button.entry');
  if(!btn||!options.contains(btn))return;
  const idx=[...options.querySelectorAll('button.entry')].indexOf(btn);
  const item=options._items?.[idx];
  if(!item)return;
  if(options._artists){artist=item.title;changeView('songs',true);options.querySelector('button')?.focus({preventScroll:true})}
  else chooseLibrary(item);
 };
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
function wave(v,b,seconds=Infinity,stems=buffers){
 const hz=stems[0].sampleRate,frames=Math.min(stems[0].length,seconds*hz);
 const head=new DataView(new ArrayBuffer(44)),size=frames*6;
 const str=(at,t)=>{for(let i=0;i<t.length;i++)head.setUint8(at+i,t.charCodeAt(i))};
 str(0,'RIFF');head.setUint32(4,size+36,true);str(8,'WAVEfmt ');
 head.setUint32(16,16,true);head.setUint16(20,1,true);head.setUint16(22,2,true);
 head.setUint32(24,hz,true);head.setUint32(28,hz*6,true);head.setUint16(32,6,true);
 head.setUint16(34,24,true);str(36,'data');head.setUint32(40,size,true);
 const parts=[head],a=[0,1].map(i=>stems[0].getChannelData(i)),z=[0,1].map(i=>stems[1].getChannelData(i));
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
// Send bounded PCM blocks with backpressure so long exports stay responsive.
function encodeMp3(v,b,status,[lead,band]=buffers){
 const worker=new Worker('mp3-worker.js?v=1',{type:'module'});
 const rate=lead.sampleRate;
 let at=0;
 return new Promise((resolve,reject)=>{
  function finish(blob,error){
   worker.terminate();pending=null;
   if(error)reject(error);else resolve(blob);
  }
  pending={cancel:()=>finish(null)};
  worker.onerror=()=>finish(null,Error('MP3 encoding failed. Try WAV.'));
  function send(){
   const count=Math.min(1152*32,lead.length-at);
   function channel(c){
    const x=lead.getChannelData(c),y=band?band.getChannelData(c):x,pcm=new Int16Array(count);
    for(let i=0;i<count;i++)pcm[i]=Math.round(32767*Math.max(-1,Math.min(1,(v*x[at+i]+b*y[at+i])/100)));
    return pcm;
   }
   const left=channel(0),right=channel(1);
   at+=count;
   status.textContent='Encoding MP3 · '+Math.floor(at/lead.length*100)+'%';
   worker.postMessage({rate,left,right,end:at===lead.length},[left.buffer,right.buffer]);
  }
  worker.onmessage=({data})=>data?finish(data):send();
  send();
 });
}
$('#download').onclick=()=>{
 if(!track)return;
 const t=track,[v,b]=volumes();
 const choices=[...(v||b?[['Current mix','Vocals '+v+'% · Backing '+b+'%','',v,b]]:[]),['Vocals','Full level','mint',100,0],['Backing','Full level','amber',0,100]];
 modal('Download audio','<p>'+safe(summarize(t))+' · '+timeText(t.duration)+' · Encoded on this device</p><label>Format<select id="audioFormat"><option value="mp3">MP3 · 192 kbps stereo</option><option value="wav">WAV · 24-bit stereo</option></select></label><p role="status" id="encodeStatus"></p><div class="list">'+choices.map(([name,sub,tone])=>row(name,sub,'download',tone)).join('')+'</div>');
 const format=$('#audioFormat'),status=$('#encodeStatus'),buttons=all('#content .list button');
 buttons.forEach((button,i)=>button.onclick=async()=>{
  const [name,,,vg,bg]=choices[i],ext=format.value;
  let blob;
  try{
   for(const el of [...buttons,format])el.disabled=true;
   blob=ext==='mp3'?await encodeMp3(vg,bg,status):wave(vg,bg);
   if(!blob||!status.isConnected)return;
   status.textContent=name+' ready';
  }catch(err){status.textContent=err.message;return}
  finally{for(const el of [...buttons,format])el.disabled=false}
  const link=document.createElement('a');
  releaseDownload();
  downloadUrl=URL.createObjectURL(blob);
  link.href=downloadUrl;
  link.download=(summarize(t)+' - '+name+'.'+ext).replace(/[^a-z0-9 ._×-]/gi,'_');
  document.body.append(link);link.click();link.remove();
  const url=downloadUrl;
  setTimeout(()=>{if(downloadUrl===url)releaseDownload()},120000);
 });
};
$('#recent').onclick=()=>{
 modal('Recent renders','<p>'+(historyList.length?'Select a setup to use it again.':'No renders yet in this tab.')+'</p><div class="list">'+historyList.map(t=>row(summarize(t),timeText(t.duration)+' · '+(t.ensemble?.singers.join(' + ')||t.performer||'Chimera')+' · '+Math.round(t.bpm)+' BPM',t.a.id===t.b.id?'disc':'mix')).join('')+'</div>');
 all('#content .list button').forEach((btn,i)=>btn.onclick=()=>{let t=historyList[i];editor();showActor(t.performer||actor);if(t.singerName){celebrityVoice=t.singerName;showSinger(t.singerName)}style3d(!!t.performer);if(track?.ensemble!==t.ensemble)track=null;selectSetup(t.a.id,t.b.id,t.speed);if(t.ensemble){drafts.set(t.id,t.ensemble);$('#directDuet').click()}});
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
let refreshMovie=()=>{};
if(guided){
 document.body.classList.add('guided');
 for(const source of ['#useLink','#useFile'])$(source).addEventListener('click',pause);
 $('#useLibrarySong').addEventListener('click',()=>requestAnimationFrame(draw));
 $('#one').textContent='Studio';
 const styles=$('#artStyles');
 const requestedStyle=new URLSearchParams(location.search).get('style');
 const initialStyle=all('#artStyles input').find(input=>input.value===requestedStyle);
 if(initialStyle)initialStyle.checked=true;
 styles.onchange=()=>{
  const url=new URL(location.href);
  url.searchParams.set('style',$('#artStyles input:checked').value);
  history.replaceState(history.state,'',url);
 };
 import('./style-preview.js?v=1').then(({installPreviews})=>installPreviews(styles))
  .catch(()=>{for(const canvas of styles.querySelectorAll('canvas'))canvas.hidden=true});
 const {setup}=await import('./music-video.js?v=6');
 refreshMovie=setup({$,all,pressed,on,getSong:()=>chosen?selection?.a:null,
  library:async()=>combine(examples,await catalog('A').catch(()=>[])),
  generate:async(url,seconds,prepareLink,matchedSong)=>{
   if(busy)return;
   const selectedStyle=$('#artStyles input:checked');
   const artStyle=selectedStyle.value,styleName=selectedStyle.closest('label').querySelector('span').textContent;
   busy=true;pause();stopSample();refreshMovie();
   try{
    let mix,frames,hz,scene,lines=[],bpm=120,title,artist,ensemble;
    if(url){
     const controller=new AbortController();
     pending={cancel:()=>controller.abort()};
     modal('Preparing your recording','<div class="progress"><div class="spinner"></div><p role="status"></p></div><button class="outline" id="cancel">Cancel</button>');
     $('#cancel').onclick=abort;
     const status=$('.progress p');
     const audio=await prepareLink(url,seconds,message=>status.textContent=message,controller.signal);
     if(controller.signal.aborted)return;
     ({mix,frames,hz,scene,title,artist,lines}=audio);
    }else if(!matchedSong&&track?.ensemble){
     ({hz,lines,bpm,scene,ensemble}=track);
     ({title,artist}=track.a);
     frames=Math.min(buffers[0].length,seconds?seconds*hz:Infinity);
     mix={levels:volumes(),stems:buffers};
    }else{
     const song=matchedSong||selection.a;
     const score=await prepare(song.refs?stage(song,'A'):song.id);
     if(!score)return;
     const audio=await job('render',{a:score,b:score,whole:true,speed:100,clipSeconds:seconds,story:true},'Synthesizing your song');
     if(!audio)return;
     ({hz,scene,lines,bpm}=audio);
     ({title,artist}=song);
     frames=audio.audio[0][0].length;
     mix={levels:[90,86],stems:audio.audio.map(channels=>({getChannelData:i=>channels[i]}))};
    }
    const video=await job('film',{frames,hz,scene,lines,bpm,title,artist,ensemble,story:true,artStyle},'Animating '+styleName,null,false,mix);
    if(!video)return;
    publish(video,title+' · '+styleName,artist,frames/hz);
    dismiss();
    history.pushState(null,'','#videos/generated');
    route(true);
   }catch(err){
    if(panel.open||pending){
     modal('Couldn’t create video','<p>'+safe(err.message)+'</p><button class="outline" id="backToStudio">Back to Studio</button>');
     $('#backToStudio').onclick=dismiss;
    }
   }finally{pending=null;busy=false;refreshMovie()}
  },isBusy:()=>busy});
 $('#movieSetup').hidden=$('#movieCut').hidden=false;
}else{
 document.body.classList.remove('guided');
 $('#advancedLink').textContent='Video studio';$('#advancedLink').href='./';
}
picker('A');
window.addEventListener('hashchange',()=>route());
route();

if(!guided&&location.hash===''&&new URLSearchParams(location.search).get('workshop')==='1'){
 style3d(true)
 movieWorkshop(actor)
 $('#ytChoice').open=true
}
