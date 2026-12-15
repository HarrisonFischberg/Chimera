import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync,gzipSync} from 'node:zlib'

export async function audioTest(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 if(process.env.REAL_RVC)await page.context().grantPermissions(['local-network-access'],{origin:process.env.BASE_URL})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const jobs=[]
 page.on('worker',w=>jobs.push(w.url()))
 if(!process.env.LONG){
  const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
  score.start=22;score.end=34
  await page.route('**/mahna.gzdata',route=>route.fulfill({body:gzipSync(JSON.stringify(score))}))
 }
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/?advanced=1&song=mahna')
 await page.click('#models')
 assert.equal(await page.locator('#starStrip [data-pick]').count(),21)
 await page.click('[data-pick="Luna Moth"]')
 await page.click('#classic')
 assert.match(await page.innerText('#original'),/Luna Moth/)
 await page.click('#models')
 assert.equal(await page.getAttribute('[data-pick="Luna Moth"]','aria-pressed'),'true')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(process.env.AUDIO_SHOT)await page.screenshot({path:process.env.AUDIO_SHOT,fullPage:true})
 await page.click('#songOnly')
 await page.waitForSelector('#console:visible',{timeout:180000})
 assert.match(await page.innerText('#edition'),/Luna Moth/)
 assert(!jobs.some(job=>job.includes('film.js')||job.includes('mp3-worker')))
 await page.click('#download')
 const parts=[]
 for(const [format,i] of [['mp3',0],['mp3',1],['mp3',2],['wav',0]]){
  await page.selectOption('#audioFormat',format)
  const download=page.waitForEvent('download',{timeout:90000})
  await page.locator('#content .list button').nth(i).click()
  const file=await download
  assert(file.suggestedFilename().endsWith('.'+format))
  const bytes=await readFile(await file.path())
  assert(bytes.length>10000)
  if(format==='mp3')assert.equal(bytes[0],255)
  else assert.equal(bytes.toString('ascii',0,4),'RIFF')
  if(format==='mp3')parts.push({name:['soundtrack.mp3','vocals.mp3','other.mp3'][i],mimeType:'audio/mpeg',buffer:bytes})
  if(process.env.AUDIO_SAVE)await file.saveAs(process.env.AUDIO_SAVE+i+'.'+format)
 }
 await page.keyboard.press('Escape')
 await page.click('#local')
 await page.click('#openStems')
 await page.setInputFiles('#bundle',parts)
 await page.click('#parts button')
 await page.waitForFunction(()=>document.querySelector('#vfile').files[0]?.name==='remix.mp3')
 assert.equal(await page.evaluate(()=>document.querySelector('#vstem').files[0].name),'vocals.mp3')
 assert(await page.evaluate(()=>document.querySelector('#content').scrollWidth<=document.querySelector('#content').clientWidth+1))
 await page.keyboard.press('Escape')
 await page.click('[data-pick="Freddie Mercury"]')
 await page.click('#songOnly')
 await page.waitForSelector('#convertVoice:visible',{timeout:180000})
 const stress=await page.evaluate(async()=>{
  const {mixWav}=await import(document.querySelector('script[src*="studio.js"]').src)
  const length=48000*360
  const src=new AudioBuffer({numberOfChannels:2,length,sampleRate:48000})
  src.getChannelData(0)[0]=1
  src.getChannelData(1)[length-1]=-.5
  const blob=mixWav(src)
  const view=new DataView(await blob.slice(0,46).arrayBuffer())
  return [blob.size,view.getUint32(24,true),view.getInt16(44,true),new DataView(await blob.slice(-2).arrayBuffer()).getInt16(0,true)]
 })
 assert.deepEqual(stress,[44+48000*360*2,48000,16383,-8191])
 async function downloadStem(i){
  await page.click('#download')
  await page.selectOption('#audioFormat','wav')
  const pending=page.waitForEvent('download')
  await page.locator('#content .list button').nth(i).click()
  const data=await readFile(await (await pending).path())
  await page.keyboard.press('Escape')
  return data
 }
 const original=await downloadStem(1),backing=await downloadStem(2)
 let attempts=0
 if(!process.env.REAL_RVC)await page.route('http://127.0.0.1:8189/convert',async route=>{
  const body=route.request().postDataBuffer()
  assert(body.includes('Freddie Mercury'))
  const start=body.indexOf('RIFF')
  assert(start>0)
  const data=body.subarray(start,start+8+body.readUInt32LE(start+4))
  assert(data.subarray(44).some(n=>n))
  if(!attempts++)data.fill(0,44)
  else for(let i=44;i<data.length;i+=2)data.writeInt16LE(data.readInt16LE(i)/2,i)
  await route.fulfill({body:data,contentType:'audio/wav',headers:{'Access-Control-Allow-Origin':'*'}})
 })
 if(!process.env.REAL_RVC){
  await page.click('#convertVoice')
  await page.waitForFunction(()=>document.querySelector('#conversion')?.textContent.includes('silent'))
  await page.keyboard.press('Escape')
  assert((await downloadStem(1)).equals(original))
 }
 await page.click('#convertVoice')
 await page.waitForFunction(()=>document.querySelector('#edition').textContent.includes('AI conversion'),null,{timeout:120000})
 assert((await downloadStem(2)).equals(backing))
 assert(!(await downloadStem(1)).equals(original))
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.click('#create')
 await page.waitForSelector('#vdir:visible')
 assert(await page.isChecked('#vmix'))
 assert.equal(await page.evaluate(()=>document.querySelector('#vimg').files.length),0)
 await page.keyboard.press('Escape')
 await page.click('#convertVoice')
 assert((await downloadStem(1)).equals(original))
 assert.deepEqual(errors,[])
 console.log('Browser song, profile persistence, 390px layout and MP3/WAV downloads passed.')
 await page.close()
}
if(process.argv[1].endsWith('/audio-test.mjs')){
 const {chromium}=await import('playwright')
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
 try{await audioTest(b)}finally{await b.close()}
}
