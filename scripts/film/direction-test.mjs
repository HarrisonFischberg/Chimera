import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {transformSync} from 'esbuild'
import {arrange} from '../../chimera/arrange.js'

const source=readFileSync(new URL('direction.ts',import.meta.url),'utf8')
const {code}=transformSync(source,{loader:'ts',format:'esm'})
const {planShots}=await import('data:text/javascript,'+encodeURIComponent(code))
const expected={queen:'lightning',time:'clock',always:'hearts',bird:'birds',stairway:'stars'}
for(const id of ['mahna','queen','bird','aerials','time','always','chop-suey','stairway']){
 const a=JSON.parse(gunzipSync(readFileSync(new URL('../../chimera/'+id+'.gzdata',import.meta.url))))
 const {bpm,lines,duration}=arrange(a,a,true,1)
 const plan=planShots(lines,a.title,bpm,duration)
 assert.deepEqual(plan,planShots(lines,a.title,bpm,duration))
 assert.equal(plan[0].start,0)
 assert.equal(plan.at(-1).end,duration)
 assert.equal(new Set(plan.map(s=>s.angle)).size,6)
 for(const [i,s] of plan.entries()){
  assert.equal(s.index,i)
  assert.ok(s.end>s.start)
  if(i)assert.equal(s.start,plan[i-1].end)
  assert.notEqual(s.angle,plan[i-1]?.angle)
 }
 if(expected[id])assert.ok(plan.some(p=>p.motif===expected[id]),id)
}
const walk=planShots([[0,4,'Down the street'],[4,8,'Walking home'],[8,12,'Rain'],[12,16,'Open your eyes'],[16,20,'Walking home']],'',120,20)
assert.equal(walk[1].angle,'profile')
assert.equal(walk[2].motif,'rain')
assert.equal(walk[3].angle,'close')
assert.equal(walk[4].angle,walk[1].angle)
assert.equal(walk[4].world,walk[1].world)
assert.equal(planShots([],'',0,.75)[0].end,.75)
assert.deepEqual(planShots([],'',90,0),[])
assert.equal(new Set(planShots([],'',120,70).map(s=>s.world)).size,4)
console.log('Direction passed for eight studio scores, lyric cues, reprises and instrumental clips.')
