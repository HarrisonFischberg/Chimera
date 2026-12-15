import {local} from './director.js?v=3'
import {mix as mixInstruments} from './stem-mixer.js?v=1'

// Only the latest recording and its score stay in this tab. No account or disk cache.
let cached
function synthesize(record,frames,hz,report,signal){
 signal.throwIfAborted()
 return new Promise((resolve,reject)=>{
  const worker=new Worker('melody-worker.js?v=3',{type:'module'})
  const stop=()=>finish(reject,Error('Stopped'))
  function finish(cb,value){signal.removeEventListener('abort',stop);worker.terminate();cb(value)}
  signal.addEventListener('abort',stop,{once:true})
  worker.onmessage=({data})=>{
   if(data.error)finish(reject,Error(data.error))
   else if(data.score)record.score=data.score
   else if(data.message)report(data.message)
   else finish(resolve,data)
  }
  worker.onerror=()=>finish(reject,Error('The Chimera singing engine could not process this track.'))
  worker.postMessage({performance:record.score?null:record.performance,score:record.score,frames,hz})
 })
}

function review(record,signal){
 const words=record.performance.words
 const holder=document.querySelector('#content'),progress=holder.querySelector('.progress')
 const form=document.createElement('form')
 form.className='lyricReview'
 form.innerHTML='<p>Correct the words in each time slot. Highlighted words are less certain. Leave a slot blank to skip it.</p><div></div><button class="primary">Sing and render</button>'
 const rows=form.querySelector('div')
 const inputs=words.map(([start,,text,confidence])=>{
  const label=document.createElement('label'),input=document.createElement('input')
  label.textContent=Math.floor(start/60)+':'+String(Math.floor(start%60)).padStart(2,'0')
  input.value=text;input.maxLength=64;input.autocomplete='off'
  if(confidence<.65)label.className='uncertain'
  label.append(input);rows.append(label)
  return input
 })
 progress.hidden=true;holder.insertBefore(form,progress)
 inputs[0]?.focus()
 return new Promise((resolve,reject)=>{
  const stop=()=>reject(Error('Stopped'))
  signal.addEventListener('abort',stop,{once:true})
  form.onsubmit=e=>{
   e.preventDefault()
   signal.removeEventListener('abort',stop)
   inputs.forEach((input,i)=>{
    if(input.value.trim()!==words[i][2]){words[i][2]=input.value.trim();record.score=null}
   })
   form.remove();progress.hidden=false;resolve()
  }
 })
}

function songLink(value){
 try{
  const url=new URL(value)
  if(url.protocol!=='https:'||url.username||url.password)return null
  if(['youtube.com','www.youtube.com','music.youtube.com','m.youtube.com','youtu.be'].includes(url.hostname))return 'youtube'
  if(/\.mp3$/i.test(url.pathname))return 'mp3'
 }catch{}
 return null
}

export async function prepareLink(url,seconds,report,signal){
 const key=JSON.stringify([url,seconds])
 if(cached?.key!==key){
  cached=null
  report('Separating instruments and transcribing the vocal on this Mac…')
  const form=await (await local(songLink(url),{url,seconds,melody:true,separate:true,vocalVersion:2},signal)).formData()
  signal.throwIfAborted()
  const performance=JSON.parse(form.get('performance')||'null')
  if(!performance)throw Error('Update the Chimera audio helper on this Mac to use V2.')
  const files=form.getAll('files')
  const instruments=['drums','bass','guitar','piano','other'].map(k=>files.find(f=>f.name===k+'.mp3'))
  if(instruments.some(x=>!x))throw Error('The audio helper returned an incomplete backing track.')
  cached={key,performance,instruments,title:form.get('title')}
 }
 const record=cached,{performance,instruments}=record
 if(!performance.words.length&&performance.pitch.some(Boolean)){
  const first=performance.pitch.findIndex(Boolean)/100,last=performance.pitch.findLastIndex(Boolean)/100
  for(let at=first;at<=last;at+=2)performance.words.push([at,Math.min(last+.05,at+2),'',0])
 }
 if(performance.words.length&&(document.querySelector('#reviewWords').checked||!performance.words.some(w=>w[2])))
  await review(record,signal)
 const {sum:band,gain}=await mixInstruments(instruments,message=>{signal.throwIfAborted();report(message)})
 const hz=band.sampleRate,frames=Math.min(band.length,(seconds||360)*hz)
 report('Planning Chimera vocals and harmonies…')
 const {audio,voices,lines}=await synthesize(record,frames,hz,report,signal)
 const vocal={getChannelData:channel=>audio[channel]}
 // Retain the original stereo balance while matching the library mix's loudness.
 let power=0,count=0
 for(let c=0;c<2;c++){
  const samples=band.getChannelData(c)
  for(let i=0;i<frames;i+=13){power+=samples[i]**2;count++}
 }
 const bandLevel=Math.min(gain*.54,180,9/Math.max(.001,Math.sqrt(power/count)))
 const mix={levels:[90,bandLevel],stems:[vocal,band]}
 const title=songLink(url)==='mp3'?new URL(url).pathname.split('/').pop().slice(0,-4):record.title
 return {mix,frames,hz,lines,scene:{voices,events:performance.events||[],programs:[0,24,32,-1]},title:title||'Imported recording',artist:'Chimera'}
}

export function setup({$,all,on,pressed,getSong,generate,isBusy}){
 const url=$('#songUrl'),create=$('#create')
 function refresh(){
  const link=on($('#useLink'))
  $('#linkBox').hidden=!link
  document.body.classList.toggle('linkMode',link)
  const valid=songLink(url.value.trim())
  $('#linkError').hidden=!link||!url.value.trim()||!!valid
  create.disabled=isBusy()||!(link?valid:getSong())
 }
 for(const group of all('.switches'))for(const button of group.querySelectorAll('button'))button.onclick=()=>{
  for(const item of group.querySelectorAll('button'))pressed(item,item===button)
  refresh()
  if(button.id==='useLink')url.focus()
 }
 url.oninput=refresh
 create.onclick=()=>generate(on($('#useLink'))?url.value.trim():'',Number($('[data-seconds][aria-pressed=true]').dataset.seconds),prepareLink)
 refresh()
 return refresh
}
