// Chimera scat arrangement. 1976 show cues measured relative to the musical intro
// at 8.64s in TbZ_hTEOKZc. No recorded audio is embedded or sent to the browser.
import {gzipSync} from 'node:zlib'
import {writeFileSync} from 'node:fs'
const voices=[],band=[],beat=t=>t*3
function play(c,t,p,d,v){band.push([beat(t),beat(d),p,v,c,[]])}
const sounds={mah:['m','ɑ'],na:['n','ɑ'],doo:['d','u'],da:['d','ɑ'],ba:['b','ɑ'],dee:['d','i'],bop:['b','ɑ'],wah:['w','ɑ'],bee:['b','i'],oh:['','oʊ']}
function sing(t,role,pitches,durations,tokens){
 const words=tokens.split(' '),answer=role==='reply'
 if(words.length!==pitches.length||durations.length!==words.length)throw Error(tokens)
 const syllables=words.map((text,i)=>{
  const [on,ipa]=sounds[text]
  return {text,onset:on?[{ipa:on,stress:0}]:[],nucleus:{ipa,stress:i?0:1},coda:text==='bop'?[{ipa:'p',stress:0}]:[],
   onsetShare:.44,wordEnd:true,phraseEnd:i===words.length-1}
 })
 const line=tokens==='mah na mah na'?'Mahna Mahna':tokens.replace(/^./,c=>c.toUpperCase())
 voices.push([beat(t),answer?'female':'male',role,line,{bpm:60,t0:.26,vibrato:answer?9:16,
  syllables,notes:pitches.map((p,i)=>[p,beat(durations[i])])}])
}
const chords=[[59,62,66,69],[55,59,62,64],[55,61,64,69],[54,57,61,62]]
function rhythm(t,i,d,light=false){
 const k=i%4
 play(1,t,[35,40,45,38][k],d*1.42,light?69:91)
 for(const p of chords[k])play(0,t+d*.55,p,d*.32,light?44:61)
 for(const p of chords[k].slice(1))play(2,t+d*.07,p+12,d*.27,light?31:42)
 play(9,t,i%2?38:36,.087,i%2?72:83)
 play(9,t,42,.06,58)
 play(9,t+d*.57,42,.041,42)
}
for(const [i,p] of [62,65,67,69,65,62,59,57,64,67,65,62].entries()){
 const t=.32+i*.36
 play(3,t,p,i===11?1.35:.32,80)
 if(i%2===0)play(1,t,[38,42,43,45,40,45][i/2],.57,84)
 play(9,t,42,.06,52)
}
for(const p of [50,54,57,62,74])play(0,4.5,p,1.5,66)
for(const t of [6.42,6.76,7.1])play(9,t,37,.07,68)
const calls=[16.36,39.72,65.20,89.42,114.92,126.54].map(t=>t-8.64)
for(const [section,t] of calls.entries()){
 const d=[.331,.325,.321,.324,.321,.319][section]
 const at=b=>t+b*d
 for(let i=0;i<32;i++)rhythm(at(i+.5),i,d)
 for(const n of [0,8,16]){
  sing(at(n),'lead',[61,59,57,52],[.55,.5,.45,.93].map(x=>x*d),'mah na mah na')
  if(n===0)sing(at(2.55),'reply',[64,67,69,66,62],[.88,1.42,.35,.99,.69].map(x=>x*d),'doo doo doo doo doo')
  if(n===8)sing(at(10.55),'reply',[64,67,69,66],[1.5,.5,1,1.15].map(x=>x*d),'doo doo doo doo')
 }
 const run=[64,67,69,66,62,65,66,62,65,66,62,65,66,62,59,57,62]
 sing(at(18.55),'reply',run,[.9,1.35,...Array(14).fill(.51),3.95].map(x=>x*d),run.map(()=>'doo').join(' '))
 for(const p of [50,54,57,62])play(0,at(30),p,d*4,63)
 play(9,at(30),49,.35,76)
}
const breaks=[
 [18.78,[48,50,54,57,56,57,60,62,63,61,59,61]],
 [22.37,[55,57,59,56,59,57,56,59]],
 [24.95,[63,62,61,60,58,57,56,57]],
 [28.14,[57,57,58]],
 [42.3,[56,62,61,56,57,59,56]],
 [44.55,[57,56,59,62,60,59,57,59]],
 [47.42,[62,61,57,61,65,68,65,67,65,66,67,65]],
 [50.65,[55,59,63,65,63,65]],
 [53.15,[57,54,57,60,57]],
 [66.26,[59,61,62,66,64,62,61,59,57,55,54,52]],
 [69.46,[52,55,57,59,62,64,62,59,57]],
 [73.1,[57,59,60,61,62,60,59,57,55,52]],
 [76.31,[57,55,54,52,50]],
 [93.48,[55,59,62]],
 [95.18,[59,62,67,61,57]],
 [99.22,[64,66,63]],
 [101.72,[65,63,59,57]],
 [104.04,[54,57,59,62,65,61]]
].map(([t,p])=>[t<90?t*1.018:t,p])
for(const [index,[t,p]] of breaks.entries()){
 const stop=Math.min(breaks[index+1]?.[0]||122,calls.find(x=>x>t)||122)
 const span=Math.min(stop-t-.28,p.length*.29)
 const units=p.map((_,i)=>i===p.length-1?2.25:[1.2,.8,.76,1.24][i%4])
 const d=span/units.reduce((a,b)=>a+b)
 sing(t,'lead',p,units.map(x=>x*d),p.map((_,j)=>['ba','dee','da','bop','wah','doo','bee','da'][(j+index)%8]).join(' '))
 for(let j=0;j<Math.floor(span/.32);j++)if(index%3!==0&&t<90)rhythm(t+j*.32,j,.32,true)
}
// Small off-beat exchanges in the pause before the last sung answer.
// Times are relative to the same 8.64-second intro offset as the chorus.
for(const t of [130.04,130.19,130.84,132.99,133.32]){
 play(4,t,76,.12,78)
 play(4,t+.055,71,.11,62)
}
sing(131.42,'reply',[61,66],[.13,.21],'doo dee')
sing(132.13,'reply',[66,62],[.16,.23],'doo da')
sing(134.16,'lead',[59,55,57],[.26,.14,.22],'ba da wah')
sing(135.88,'lead',[61,59,57,52],[.17,.16,.17,.52],'mah na mah na')
for(const [i,p] of [67,65,62,57,54,50].entries())play(3,137.04+i*.16,p,.19,82)
for(const p of [38,50,54,57,62])play(0,137.91,p,1.04,87)
play(9,137.91,49,.38,94)
const sort=a=>a.sort(([x],[y])=>x-y)
const song={id:'mahna',title:'Mahna Mahna',artist:'The Muppets (The Muppet Show)',credit:'1976 TV arrangement · Piero Umiliani · Chimera',key:2,bpm:180,start:0,anchor:beat(calls[0]),end:beat(139.1),grid:[0,420],times:[0,140],voices:sort(voices),band:sort(band),programs:[0,32,24,71,11,0,0,0,0,-1],pans:[52,64,86,44,64,64,64,64,64,64]}
writeFileSync('chimera/mahna.gzdata',gzipSync(JSON.stringify(song)))
