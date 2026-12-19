// Cast the timed phrases after tempo and backing changes.
import {cast} from './performers.js?v=21';

function profile(name){
 if(!Object.hasOwn(cast,name))throw Error('Choose a performer from the cast.');
 return cast[name];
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
