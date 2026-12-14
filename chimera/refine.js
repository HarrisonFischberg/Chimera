import {clock,interpolate} from './arrange.js';
// Include the selected pitches, durations and clock. An alternate score or
// revised lyric must never inherit another performance's note edits.
export function fingerprint(s){
 let hash=2166136261;
 const value=JSON.stringify([s.start,s.grid,s.times,s.voices.map(([b,,,t,r])=>[b,t,r.notes])]);
 for(let i=0;i<value.length;i++)hash=Math.imul(hash^value.charCodeAt(i),16777619);
 return hash>>>0;
}
export function refine(s,plan){
 if(!plan||plan[0]!==fingerprint(s))return s;
 const [,knots,edits]=plan;
 const out={...s};
 if(knots.length){
  const time=clock(s),x=knots.map(k=>k[0]),y=knots.map(k=>k[1]);
  out.grid=[...new Set([...s.grid,...x.map(t=>interpolate(s.times,s.grid,t))])].sort((a,b)=>a-b);
  out.times=out.grid.map(b=>time(b)+interpolate(x,y,time(b)));
 }
 if(edits.length){
  out.voices=structuredClone(s.voices);
  for(const [i,j,p,d] of edits)out.voices[i][4].notes[j]=[p,d];
 }
 out.review=(s.review||'')+' Checked phrase timing and melody.';
 return out;
}
