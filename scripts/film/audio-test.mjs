import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync,gzipSync} from 'node:zlib'

export async function audioTest(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const jobs=[]
 page.on('worker',w=>jobs.push(w.url()))
 if(!process.env.LONG){
  const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
  score.start=22;score.end=34
  await page.route('**/mahna.gzdata',route=>route.fulfill({body:gzipSync(JSON.stringify(score))}))
 }
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/?song=mahna')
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
 assert.deepEqual(errors,[])
 console.log('Browser song, profile persistence, 390px layout and MP3/WAV downloads passed.')
 await page.close()
}
if(process.argv[1].endsWith('/audio-test.mjs')){
 const {chromium}=await import('playwright')
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
 try{await audioTest(b)}finally{await b.close()}
}
