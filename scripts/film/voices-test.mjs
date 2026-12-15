import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
try{
 const page=await browser.newPage()
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/')
 const {hashes,stars,clips}=await page.evaluate(async()=>{
  const {cast}=await import('./performers.js?v=21')
  const {celebrityCast:stars,REAL_VOICES:clips}=await import('./casting.js')
  if(Object.keys(cast).length!==20)throw Error('Missing animal rigs')
  const {unzip,loadVoice,sing,articulate}=await import('./synth.js?v=23')
  const score=JSON.parse(await unzip('mahna.gzdata')).voices[0][4]
  await loadVoice()
  const first=[]
  sing('female',{...score,profile:['','female',12,0,5]},first)
  if(first[10]!==0||first[12]<128)throw Error('Expected closed M then open ah in Mahna')
  for(const label of ['m','p','b','f','v']){
   const frames=new Uint8Array(8).fill(255)
   articulate(frames,[{label,t0:1/24,t1:3/24,targets:{}}])
   const expected='mpb'.includes(label)?0:32
   if(frames[0]!==255||frames[2]!==expected||frames[4]!==expected||frames[6]!==255)throw Error('Incorrect articulation for '+label)
  }
  score.notes=score.notes.map(([n,d])=>[n,d/3])
  const hashes=[]
  for(const [name,profile] of Object.entries({...cast,...Object.fromEntries(Object.entries(stars).map(([n,s])=>[n,s.voice]))})){
   const frames=[]
   const {y}=sing(profile[1],{...score,profile,vibrato:profile[2]},frames)
   if(!y.every(Number.isFinite)||!y.some(x=>Math.abs(x)>.002)||!frames.some((x,i)=>!(i%2)&&x>16))throw Error(name+' failed synthesis')
   hashes.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',y))).join('-'))
   if(!(name in cast))continue
   const image=new Image()
   image.src='./cast/'+name+'.webp'
   await image.decode()
   if(image.naturalWidth!==2880||image.naturalHeight!==2880)throw Error(name+' has an invalid pose sheet')
  }
  return {hashes,stars,clips}
 })
 assert.equal(hashes.length,40);assert.equal(new Set(hashes).size,40)
 const {execFileSync}=await import('node:child_process')
 const [registry,voices]=JSON.parse(execFileSync('python3',['-c',
  'import sys,json;sys.path.insert(0,"../../tools");import cast_mcp as m;print(json.dumps([m.REGISTRY,m.REAL_VOICES]))']))
 for(const row of Object.values(registry)){assert.equal(row.hf_voice,row.hf);delete row.hf_voice}
 assert.deepEqual(stars,registry)
 assert.deepEqual(clips,voices)
 for(const slug of Object.values(clips))await import('node:fs/promises').then(fs=>fs.access('../../chimera/cast/voices/'+slug+'.m4a'))
 console.log('40 voices, 20 pose sheets and MCP parity passed.')
}finally{await browser.close()}
