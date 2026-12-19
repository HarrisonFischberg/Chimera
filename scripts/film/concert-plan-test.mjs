import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {transformSync} from 'esbuild'
import {arrange} from '../../chimera/arrange.js'
const {code}=transformSync(readFileSync('concert-plan.ts','utf8'),{loader:'ts',format:'esm'})
const {concertPlan}=await import('data:text/javascript,'+encodeURIComponent(code))
const subjects=new Set()
for(const id of ['mahna','queen','bird','aerials','time','always','chop-suey','stairway']){
 const a=JSON.parse(gunzipSync(readFileSync('../../chimera/'+id+'.gzdata')))
 const {bpm,lines,duration,events}=arrange(a,a,true,1)
 const sample=concertPlan({events,programs:a.programs,voices:[]},lines,a.title,bpm,duration)
 const shots=[],first=sample(0,.4)
 let coverage=0,vocals=0
 for(let i=0;i<duration*24;i++){
  const f=sample(i/24,.4)
  if(f.voice>.2){vocals++;if(['choir','vocal'].includes(f.subject))coverage++}
  if(f.index===shots.length){
   subjects.add(f.subject)
   assert.equal(f.start,shots.at(-1)?.end||0)
   assert.ok(f.end>f.start&&f.angle>=0&&f.angle<=5)
   shots.push(f)
  }
 }
 assert.equal(shots.at(-1).end,duration)
 assert.deepEqual(sample(0,.4),first)
 assert.ok(coverage/vocals>.85)
 assert.ok(new Set(shots.map(v=>v.set)).size>=3)
 assert.equal(new Set(shots.map(v=>v.angle)).size,6)
 console.log(id,shots.length,'cuts',Math.round(100*coverage/vocals)+'% vocal coverage')
}
for(const subject of ['vocal','choir','guitar','drums','duel','piano'])assert.ok(subjects.has(subject))
const sample=concertPlan({events:[[0,.1,35,127,0],[1,.1,40,127,0]],programs:[-1],voices:[{t:.5,frames:[[0,0,0,0,0,0,.12]]}]},[],'Track',120,3)
assert.equal(sample(0,1).kick,1)
assert.equal(sample(.5,1).voice,1)
assert.equal(sample(1,1).snare,1)
assert.equal(sample(1.5,1).snare,0)
