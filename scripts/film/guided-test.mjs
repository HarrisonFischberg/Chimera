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
 page.on('request',r=>{if(r.url().includes(':8188'))errors.push('Unexpected remote renderer')})
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
 score.start=22;score.end=34
 await page.route('**/mahna.gzdata',r=>r.fulfill({body:gzipSync(JSON.stringify(score))}))
 const headers={'Access-Control-Allow-Origin':base}
 let requests=0
 await page.route('http://127.0.0.1:8189/**',async route=>{
  const req=route.request()
  if(req.url().endsWith('/youtube')){
   assert.deepEqual(req.postDataJSON(),{url:'https://youtu.be/testtest123',seconds:120,melody:true,separate:true})
  }else{
   assert(req.url().endsWith('/mp3'))
   assert.deepEqual(req.postDataJSON(),{url:'https://example.org/demo.mp3',seconds:0,melody:true,separate:true})
  }
  requests++
  const form=new FormData()
  form.append('title','Test song')
  form.append('pitch',JSON.stringify(Array(200).fill(220)))
  for(const name of ['vocals','drums','bass','guitar','piano','other','soundtrack'])
   form.append('files',new Blob([tone(name==='vocals'?220:name==='bass'?110:0)]),name+'.mp3')
  const response=new Response(form)
  await route.fulfill({body:Buffer.from(await response.arrayBuffer()),contentType:response.headers.get('content-type'),headers})
 })
 for(const [seconds,link] of [[30,''],[120,'https://youtu.be/testtest123'],[0,'https://example.org/demo.mp3']]){
  await page.goto(base+'/chimera/?song=mahna')
  await page.waitForSelector('#useLink:visible')
  assert(!await page.isVisible('#advancedLink'))
  assert(!await page.isVisible('#casting'))
  assert.doesNotMatch(await page.innerText('body'),/celebrity|wildlife|on screen|runpod/i)
  assert.deepEqual(await page.locator('[data-seconds]').allTextContents(),['30 seconds','2 minutes','Full song'])
  if(link){
   await page.click('#useLink')
   await page.fill('#songUrl','https://example.org/not-a-song')
   assert(await page.isDisabled('#create'))
   await page.fill('#songUrl',link)
  }
  await page.click('[data-seconds="'+seconds+'"]')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.click('#create')
  await page.waitForFunction(()=>location.hash==='#videos/generated'||document.querySelector('#backToStudio'),null,{timeout:90000})
  assert.equal(new URL(page.url()).hash,'#videos/generated',await page.innerText('#content'))
  await page.waitForFunction(()=>document.querySelector('#film').duration>0)
  if(link)assert(Math.abs(await page.locator('#film').evaluate(v=>v.duration)-2)<.15)
 }
 assert.equal(requests,2)
 assert.deepEqual(errors,[])
 await page.close()
 console.log('Classic library, YouTube and MP3 animation, durations and mobile layout passed.')
}
