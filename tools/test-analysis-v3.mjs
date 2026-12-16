import assert from 'node:assert/strict'
import {analyzePCM} from '../chimera/analysis-v3.js'

const tone=(f,i)=>{
 let v=0
 for(let k=1;k<=5;k++)v+=.2*Math.sin(2*Math.PI*i*f*k/8000)/k
 return v
}
const sample=fn=>Float32Array.from({length:16000},(_,i)=>fn(i))
const silent=sample(()=>0)
for(const hz of [60,110,220.5,345,700,990]){
 const {pitch,harmony,level,events}=analyzePCM(sample(i=>tone(hz,i)),silent)
 assert.equal(level.length,200)
 assert.equal(harmony.length,200)
 assert.equal(pitch.length,200)
 assert(!harmony.some(Boolean))
 assert.equal(events.length,0)
 assert(pitch.slice(4,-4).every(f=>Math.abs(f-hz)<hz*.006),String(hz))
}
const pause=analyzePCM(sample(i=>i<8000?tone(220,i):0),sample(i=>tone(110,i)))
assert(!pause.pitch.slice(104).some(Boolean))
assert(!pause.level.slice(104).some(Boolean))
assert.deepEqual(pause.events[0].slice(0,3),[0,.1,45])
assert(pause.events.every(note=>note[4]===2))
assert(pause.events.at(-1)[0]===1.9)
for(const harmony of [277.2,330]){
 const mix=analyzePCM(sample(i=>tone(220,i)+tone(harmony,i)),silent)
 assert(mix.pitch.slice(5,-5).every(f=>Math.abs(f-220)<2))
 assert(mix.harmony.slice(5,-5).every(f=>Math.abs(f-harmony)<2))
}
assert(!analyzePCM(sample(i=>tone(220,i)+(i<800?tone(277,i):0)),silent).harmony.some(Boolean))
const glide=analyzePCM(sample(i=>Math.sin(2*Math.PI*(220+i/16000*55)*i/8000)*.12),silent)
assert(glide.pitch.slice(4,-4).every((f,i)=>Math.abs(f-(220+(i+4)*.55))<2))
console.log('10 ms analysis passed for pitch, glides, rests, sustained harmonies, transient rejection and bass animation.')
