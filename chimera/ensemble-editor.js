import {cast} from './performers.js?v=21';

const instruments={
 guitar:{24:'Nylon',25:'Steel',27:'Clean electric',30:'Distorted'},
 bass:{32:'Acoustic',33:'Fingered',34:'Picked',36:'Slap'},
 keys:{0:'Grand piano',4:'Electric piano',6:'Harpsichord',16:'Organ'},
 drums:{}
};
const names=Object.keys(cast);
const choices=names.map(name=>[name,name]);
const modes=[['a','A'],['b','B'],['both','Both'],['harmony','Harmony']];
const clock=seconds=>{
 const t=Math.max(0,Math.floor(seconds));
 return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
};
function add(parent,tag,cls='',text=''){
 const node=document.createElement(tag);
 node.className=cls;
 node.textContent=text;
 parent.append(node);
 return node;
}
function menu(parent,label,options,value){
 const select=add(parent,'select');
 select.setAttribute('aria-label',label);
 for(const [id,text] of options)select.add(new Option(text,id));
 select.value=value;
 if(select.selectedIndex<0)select.selectedIndex=0;
 return select;
}

export function mountEnsemble(container,{plan,initial,onGenerate,onPreview}){
 container.replaceChildren();
 const root=add(container,'div','ensemble');
 const lineup=add(root,'div','ens-lineup');
 add(lineup,'h3','','Vocalists');
 const singers=['A','B'].map((letter,i)=>{
  const row=add(lineup,'div','ens-singer');
  row.dataset.part=letter.toLowerCase();
  const face=add(row,'i');
  const info=add(row,'div');
  const desc=add(info,'small');
  const select=menu(info,'Singer '+letter,choices,initial.singers[i]);
  const preview=add(row,'button','ens-preview','▶ Hear');
  preview.onclick=()=>onPreview(select.value);
  let previous;
  function update(){
   face.className='portrait face'+select.selectedIndex;
   previous=select.value;
   desc.textContent=letter+' · '+cast[select.value][0];
   preview.setAttribute('aria-label','Hear '+select.value);
  }
  select.onchange=()=>{
   const other=singers[1-i];
   if(other.select.value===select.value){
    other.select.value=previous;
    other.update();
   }
   update();
   labelSingers();
  };
  update();
  return {select,update};
 });

 add(lineup,'h3','','Virtual Supergroup');
 add(lineup,'p','','Each player changes the attack and dynamics of their part.');
 const players={};
 for(const [role,sounds] of Object.entries(instruments)){
  const row=add(lineup,'div','ens-player');
  const title=role[0].toUpperCase()+role.slice(1);
  add(row,'span','',title);
  if(!plan.roles.includes(role)){
   add(row,'small','','No part in this backing');
   continue;
  }
  const face=add(row,'i');
  const {name,program}=initial.players[role];
  const member=menu(row,title+' player',choices,name);
  const tone=menu(row,title+' sound',[['','Original'],...Object.entries(sounds),[-2,'Mute']],program??'');
  function update(){
   face.className='portrait face'+member.selectedIndex;
   member.disabled=tone.value==='-2';
  }
  member.onchange=tone.onchange=update;
  update();
  players[role]=()=>({name:member.value,program:tone.value===''?null:Number(tone.value)});
 }

 const score=add(root,'div','ens-score');
 const head=add(score,'div','ens-head');
 add(head,'h3','','Vocal parts · '+plan.lines.length+' lines');
 const bulk=menu(head,'Assign all lines',[['','Assign all…'],['alternate','Alternate A / B'],['pairs','Change every 2 lines'],['a','Only A'],['b','Only B'],['both','Both in unison'],['harmony','All in harmony']],'');
 add(score,'p','','Both sing in unison. In harmony, A leads and B sings a third below.');
 const list=add(score,'div','ens-lines');
 const parts=plan.lines.map(([start,,text],i)=>{
  const row=add(list,'div','ens-line');
  add(row,'time','',clock(start));
  add(row,'span','',text||'Phrase '+(i+1));
  const part=menu(row,'Line '+(i+1)+' · '+text,modes,initial.parts[i]);
  part.onchange=()=>row.dataset.part=part.value;
  part.onchange();
  return part;
 });
 function labelSingers(){
  singers.forEach(({select},i)=>{
   const label=(i?'B':'A')+' · '+select.value;
   for(const part of parts)part.options[i].text=label;
   bulk.options[i+3].text='Only '+label;
  });
 }
 labelSingers();
 bulk.onchange=()=>{
  const mode=bulk.value;
  if(!mode)return;
  const span=mode==='alternate'?1:mode==='pairs'?2:0;
  parts.forEach((part,i)=>{
   part.value=span?(Math.floor(i/span)%2?'b':'a'):mode;
   part.onchange();
  });
  bulk.value='';
 };
 const actions=add(root,'div','ens-actions');
 add(actions,'span','',[plan.title,clock(plan.duration)].filter(Boolean).join(' · '));
 const generate=add(actions,'button','primary','Generate duet');
 if(!parts.length){
  generate.disabled=true;
  add(list,'p','','Choose a song with timed vocals to direct a duet.');
 }
 function read(){
  const band={...initial.players};
  for(const [role,get] of Object.entries(players))band[role]=get();
  return {singers:singers.map(s=>s.select.value),parts:parts.map(p=>p.value),players:band};
 }
 generate.onclick=()=>onGenerate(read());
 return read;
}
