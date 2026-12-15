import {guidedTest} from "./guided-test.mjs"
import {audioTest} from "./audio-test.mjs"
import {workshop} from './workshop-test.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {gzipSync,gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
execFileSync('python3',[fileURLToPath(new URL('../../tools/test_studio_bridge.py',import.meta.url))],{stdio:'inherit'})
const base=process.env.BASE_URL||'http://127.0.0.1:8743'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--disable-audio-output',...(process.env.SWIFT?['--enable-unsafe-swiftshader','--use-angle=swiftshader']:[])]})
try{
 await guidedTest(browser)
 await workshop(browser)
 await audioTest(browser)
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
 page.on('pageerror',e=>console.log(e.message))
 page.on('pageerror',e=>errors.push(e.message))
 // Shorten only the test score, retaining the real synthesis, encoding and download.
 if(!process.env.LONG){
  const a=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
  a.start=22;a.end=34
  await page.route('**/mahna.gzdata',route=>route.fulfill({body:gzipSync(JSON.stringify(a))}))
 }
 await page.goto(base+'/chimera/?advanced=1&song=mahna')
 await page.click('#models')
 await page.click('#chooseCast')
 // 20 animal rigs plus the celebrity cast; original singers were retired.
 assert.equal(await page.locator('.castGrid button').count(),39)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.click('[data-name="Deer"]')
 await page.click('#audition')
 await page.waitForFunction(()=>document.querySelector('#audition').textContent==='Hear voice',null,{timeout:15000})
 assert.equal(await page.locator('#notice').textContent(),'')
 await page.setViewportSize({width:1380,height:900})
 if(process.env.SHOT)await page.screenshot({path:process.env.SHOT})
 for(const mode of process.env.LONG?['fast']:process.env.FULL?['fast','full','classic']:['fast','classic']){
  if(mode==='classic')await page.click('#classic')
  else if(mode==='full'&&process.env.GLB){
   await page.click('#chooseCast')
   await page.click('#discoverBox summary')
   await page.click('#deerGlb')
   await page.waitForSelector('#panel',{state:'hidden'})
   assert.equal(await page.inputValue('#quality'),'full')
  }else await page.selectOption('#quality',mode)
  const start=Date.now()
  await page.click('#create')
  await page.waitForFunction(()=>document.querySelector('#cinema').hidden===false&&document.querySelector('#film').src.startsWith('blob:')&&document.querySelector('#film').readyState>=1||document.querySelector('#panel[open] #panelTitle')?.textContent.includes('ready'),null,{timeout:300000})
  if(await page.locator('#panel').isVisible())throw Error(await page.locator('#content').innerText())
  const info=await page.locator('#film').evaluate(v=>[v.videoWidth,v.videoHeight,v.duration])
  console.log(mode,Date.now()-start,info)
  assert.equal(info[0],mode==='full'?1920:1280)
  assert(Math.abs(info[2]-(process.env.LONG?139.6:4.45))<.3)
  const done=page.waitForEvent('download')
  await page.click('#save')
  const file=await done
  assert.equal(await file.failure(),null)
  if(process.env.SAVE_AS)await file.saveAs(process.env.SAVE_AS+mode+'.mp4')
  await page.click('#one')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
