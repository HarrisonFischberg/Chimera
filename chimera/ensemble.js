// Cast the timed phrases and MIDI channels after tempo and backing changes.
import {cast} from './performers.js?v=21';

function profile(name){
 if(!Object.hasOwn(cast,name))throw Error('Choose a performer from the cast.');
 return cast[name];
}

function role(program){
 if(program<0)return 'drums';
 if(program>=24&&program<32)return 'guitar';
 if(program>=32&&program<40)return 'bass';
 if(program<8||(program>=16&&program<24)||(program>=80&&program<96))return 'keys';
}

export function activeRoles(programs,events){
 const found=new Set(events.map(e=>role(programs[e[4]])));
 return ['guitar','bass','keys','drums'].filter(r=>found.has(r));
}

export function castBand(programs,events,players){
 const next=programs.slice();
 const styles=programs.map((program,i)=>{
  const key=role(program),player=key&&players?.[key];
  if(!player)return null;
  if(player.program===-2)return {mute:true};
  if(player.program!=null){
   if(!Number.isInteger(player.program)||key==='drums'||role(player.program)!==key)
    throw Error('Choose a matching instrument for '+key+'.');
   next[i]=player.program;
  }
  // Brighter voices play shorter and punchier, softer voices play legato.
  const presence=profile(player.name)[3];
  return {attack:1+.27*presence,length:1-.25*presence};
 });
 const played=[];
 for(const event of events){
  const style=styles[event[4]];
  if(!style){played.push(event);continue}
  if(style.mute)continue;
  const note=event.slice();
  note[1]=Math.max(.035,note[1]*style.length);
  note[3]=Math.max(1,Math.min(127,Math.round(note[3]*style.attack)));
  played.push(note);
 }
 return {events:played,programs:next};
}

// Use the tonic and the melody's third to choose major or natural minor.
function harmonyScale(takes,key){
 let balance=0;
 for(const [,,,score] of takes)for(const [p,d] of score.notes){
  if(!p)continue;
  const degree=(Math.round(p)-key+12)%12;
  if(degree===3)balance-=d;
  if(degree===4)balance+=d;
 }
 return new Set(balance<0?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]);
}

export function castLines(lyricTakes,{singers,parts},key){
 if(!lyricTakes.length||parts.length!==lyricTakes.length)
  throw Error('Reopen Duet Director to assign the current lyrics.');
 const [a,b]=singers.map(profile);
 const scale=harmonyScale(lyricTakes,key);
 const takes=[];
 lyricTakes.forEach(([time,,,score],i)=>{
  const part=parts[i];
  function add(voice,pan,level,lower=false){
   const phrase={...score,profile:voice,vibrato:voice[2],duetMix:[pan,level]};
   if(lower){
    // Keep rests and syllable timing. An absolute pitch curve would pull
    // the new harmony back onto the lead, so only the lead retains it.
    delete phrase.curve;
    phrase.notes=score.notes.map(([p,d])=>{
     if(!p)return [p,d];
     const third=scale.has((Math.round(p)-key+9)%12)?3:4;
     return [p-third,d];
    });
   }
   takes.push([time,voice[1],'lead',phrase]);
  }
  if(part==='a'||part==='b')add(part==='a'?a:b,0,1);
  else if(part==='both'||part==='harmony'){
   add(a,-.25,.76);
   add(b,.25,part==='both'?.76:.57,part==='harmony');
  }else throw Error('Assign a singer to each line.');
 });
 return takes;
}
