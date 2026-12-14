import assert from 'node:assert/strict'
import {calibrate} from '../../chimera/timing.js'
import {retime} from '../../chimera/timing.js'
import {clock} from '../../chimera/arrange.js'
const voices=Array.from({length:30},(_,i)=>[8+i*6,'male','lead','phrase '+i])
const song={start:0,bpm:120,grid:[0,200],times:[0,100],band:[[6,1]],voices,review:''}
function reference(rate,delay,noise=()=>0){
 return [{id:42,syncedLyrics:voices.map(([beat,,,text],i)=>{
  const t=.3+beat*.5*rate+delay+noise(i)
  return '['+Math.floor(t/60)+':'+(t%60).toFixed(3)+']'+text
 }).join('\n')}]
}
for(const delay of [-1.8,1.4]){
 const result=calibrate(song,reference(1.025,delay))
 assert(result.after<.005&&result.before>.5)
 const fixed=retime(song,result.plan)
 for(const [beat] of voices){
  const expected=.3+beat*.5*1.025+delay
  assert(Math.abs(clock(fixed)(beat)-clock(fixed)(fixed.start)+.3-expected)<.001)
 }
 const changed={...song,voices:voices.slice(1)}
 assert.equal(retime(changed,result.plan),changed)
}
assert(!calibrate(song,reference(1,0)).plan)
assert(!calibrate(song,reference(1.15,0)))
assert(!calibrate(song,reference(1,0,i=>i%3===1?2:0)))
assert(!calibrate({...song,band:[[0,1]]},reference(1,-2)).plan)
assert(!calibrate(song,[]))
console.log('Timing regression checks passed')
