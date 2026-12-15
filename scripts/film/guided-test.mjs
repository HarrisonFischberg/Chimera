import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync,gzipSync} from 'node:zlib'

export async function guidedTest(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const score=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
 score.start=22;score.end=34
 await page.route('**/mahna.gzdata',r=>r.fulfill({body:gzipSync(JSON.stringify(score))}))
 let jobs=0,status=0
 const id='a'.repeat(32)
 const headers={'Access-Control-Allow-Origin':base}
 await page.route('http://127.0.0.1:8188/chimera/**',async route=>{
  const req=route.request(),url=new URL(req.url())
  if(url.search)return route.fulfill({body:await readFile('wan-test.mp4'),contentType:'video/mp4',headers})
  if(url.pathname.endsWith('/health'))return route.fulfill({json:{version:1,busy:false},headers})
  if(url.pathname.endsWith('/jobs')){
   const body=req.postDataBuffer()
   assert(body.includes('RIFF')&&body.includes('wildlife documentary')&&body.includes('deer'))
   assert(!body.includes('portrait'))
   jobs++
   return route.fulfill({json:{id},headers})
  }
  return route.fulfill({json:++status===1?{state:'running',message:'Shot 1'}:{state:'done',message:'Ready'},headers})
 })
 let release
 const hold=new Promise(resolve=>{release=resolve})
 await page.route('**/music-video.js*',async r=>{await hold;await r.continue()})
 await page.goto(base+'/chimera/?song=mahna',{waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>document.querySelector('#one').textContent==='Studio')
 assert(!await page.isVisible('#useStar'))
 release()
 await page.waitForSelector('#useStar:visible')
 assert(!await page.isVisible('#songOnly'))
 assert(!await page.isVisible('#casting'))
 assert.deepEqual(await page.locator('[data-seconds]').allTextContents(),['30 seconds','2 minutes','Full song'])
 await page.click('#useStar')
 assert(await page.isVisible('#voiceName'))
 await page.click('#useLink')
 assert(await page.isDisabled('#create'))
 await page.fill('#songUrl','https://youtu.be/testtest123')
 assert(await page.isEnabled('#create'))
 await page.click('#useLibrarySong')
 await page.click('#useSynth')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 const plans=await page.evaluate(async()=>{
  const {direct}=await import('./music-video.js?v=1')
  return [30,120,318].map(seconds=>{
   const audio=new AudioBuffer({length:seconds*8000,sampleRate:8000})
   const shots=direct(audio,'Fox',false,['warm daylight'])
   if(!shots[0].includes('warm daylight')||shots[0]===shots.at(-1))throw Error('Missing scene progression')
   return shots.length
  })
 })
 assert.deepEqual(plans,[6,24,64])
 await page.click('#create')
 await page.waitForFunction(()=>document.querySelector('#movieStatus')?.textContent==='Shot 1',null,{timeout:90000})
 await page.reload()
 await page.waitForSelector('#create:enabled')
 assert.match(await page.innerText('#create'),/View video status/)
 await page.click('#create')
 await page.waitForSelector('#movieOutput a[download]')
 assert.equal(jobs,1)
 assert.deepEqual(errors,[])
 await page.close()
 console.log('Guided performer, link, durations, library synthesis, mobile and job recovery passed.')
}
