import "../../tools/test-analysis-v3.mjs"
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync,gzipSync} from 'node:zlib'

function tone(frequency){
 const sampleRate=24000,n=sampleRate*2
 const data=Buffer.alloc(44+n*2)
 data.write('RIFF'); data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8)
 data.writeUInt32LE(16,16); data.writeUInt16LE(1,20);data.writeUInt16LE(1,22)
 data.writeUInt32LE(sampleRate,24);data.writeUInt32LE(sampleRate*2,28)
 data.writeUInt16LE(2,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(n*2,40)
 for(let i=0;i<n;i++)data.writeInt16LE(Math.round(4000*Math.sin(i*frequency*Math.PI*2/sampleRate)),44+2*i)
 return data
}

export async function guidedTest(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>{if(/:818[89]/.test(r.url()))errors.push('Unexpected remote renderer')})
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
 score.start=22;score.end=34
 await page.route('**/mahna.gzdata',r=>r.fulfill({body:gzipSync(JSON.stringify(score))}))
 const headers={'Access-Control-Allow-Origin':base}
 let requests=0
 await page.route('https://www.youtube.com/oembed**',route=>route.fulfill({headers,json:{title:'The Muppets (The Muppet Show) - Mahna Mahna',author_name:'The Muppets'}}))
 await page.route('https://example.org/demo.mp3',route=>route.fulfill({headers,body:tone(110),contentType:'audio/wav'}))
 // Stub only the two heavyweight model calls. Exercise real decoding, analysis,
 // synthesis, editing, mixing and video export without a model download in CI.
 await page.route('**/separate-v3.js*',route=>route.fulfill({contentType:'text/javascript',body:`
 export async function separate(lead){
  console.debug('separator invoked')
  const band=new AudioBuffer({sampleRate:48000,length:lead.length,numberOfChannels:2})
  return {lead,band}
 }`}))
 page.on('console',m=>{if(m.text()==='separator invoked')requests++})
 await page.route('**/transcribe-v3.js*',route=>route.fulfill({contentType:'text/javascript',body:`
 export async function transcribe(){return [[0,1,'sun',.5],[1,2,'shine',.95]]}`}))
 for(const [seconds,link] of [[30,''],[120,'https://youtu.be/testtest123'],[30,'file'],[0,'https://example.org/demo.mp3']]){
  await page.goto(base+'/chimera/?song=mahna')
  await page.waitForSelector('#movieSetup:visible')
  assert(await page.isHidden('#useLink'))
  assert(await page.isHidden('#useFile'))
  // Import controls are hidden in the public UI. Exercise the dormant workflow.
  if(link)await page.locator('.movieFields').evaluate(el=>el.hidden=false)
  assert(!await page.isVisible('#advancedLink'))
  assert(!await page.isVisible('#casting'))
  assert.doesNotMatch(await page.innerText('body'),/celebrity|wildlife|on screen|runpod/i)
  assert.deepEqual(await page.locator('[data-seconds]').allTextContents(),['30 seconds','2 minutes','Full song'])
  if(link==='file'){
   await page.click('#useFile')
   await page.setInputFiles('#recording',{name:'song.wav',mimeType:'audio/wav',buffer:tone(220)})
  }else if(link){
   await page.click('#useLink')
   await page.fill('#songUrl','https://example.org/not-a-song')
   assert(await page.isDisabled('#create'))
   await page.fill('#songUrl',link)
   if(seconds===120){
    await page.waitForSelector('#matchBox:visible')
    assert.match(await page.innerText('#arrangement'),/Library arrangement · Mahna Mahna/)
    // Splitting is the default source, but this stubbed video id has no real
    // audio on YouTube; pick the library arrangement to exercise generate().
    await page.$eval('#arrangement',el=>{const hit=[...el.options].find(o=>/Mahna Mahna/.test(o.textContent));if(!hit)throw Error('no match');el.value=hit.value;el.dispatchEvent(new Event('change',{bubbles:true}))})
   }
  }
  await page.click('[data-seconds="'+seconds+'"]')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(seconds===0)await page.check('#reviewWords')
  await page.click('#create')
  if(seconds===0){
   await page.locator('.lyricReview input').first().fill('moon')
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.click('.lyricReview button')
  }
  await page.waitForFunction(()=>location.hash==='#videos/generated'||document.querySelector('#backToStudio'),null,{timeout:90000})
  assert.equal(new URL(page.url()).hash,'#videos/generated',await page.innerText('#content'))
  await page.waitForFunction(()=>document.querySelector('#film').duration>0)
  if(link&&seconds!==120)assert(Math.abs(await page.locator('#film').evaluate(v=>v.duration)-2)<.15)
 }
 // Reuse the corrected, already synthesized score without fetching another separation.
 await page.click('#one')
 await page.click('#create')
 assert.equal(await page.locator('.lyricReview input').first().inputValue(),'moon')
 await page.click('.lyricReview button')
 await page.waitForFunction(()=>location.hash==='#videos/generated',null,{timeout:90000})
 assert.equal(requests,2)
 const checks=await page.evaluate(async()=>{
  const {plan,cleanPitch}=await import('./performance.js?v=2')
  const pitch=Array(300).fill(220)
  pitch.fill(0,100,200)
  pitch[20]=440
  const level=pitch.map(f=>f?1:0)
  const words=[[0,1,'sun',1],[1,3,'shine',1]]
  const {takes}=plan({pitch,level,words,harmony:pitch.map(f=>f?330:0)},text=>[{text}])
  const lead=takes.filter(x=>x[2]==='lead')
  return [cleanPitch(pitch)[20],lead.length,takes.length,lead[1][0]>1.6,lead[0][3].curve.length>20]
 })
 assert.deepEqual(checks,[220,2,4,true,true])
 assert.deepEqual(errors,[])
 await page.close()
 console.log('Classic library, YouTube and MP3 animation, durations and mobile layout passed.')
}
