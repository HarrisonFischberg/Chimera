import {readFile} from 'node:fs/promises'
// Use a fresh browser context on each run. No user data or API keys.
import assert from 'node:assert/strict'
import {chromium,webkit,devices} from 'playwright'
const base=process.env.BASE_URL||'http://127.0.0.1:8745'
for(const engine of [webkit,chromium]){
 const browser=await engine.launch(engine===chromium&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 try{
  const context=await browser.newContext(engine===webkit?devices['iPhone 14']:{viewport:{width:1440,height:900}})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const url=base+'/chimera/#videos/generated'
  await page.goto(url)
  async function download(){
   const next=page.waitForEvent('download')
   await page.click('#save')
   return readFile(await (await next).path(),'utf8')
  }
  const add=async name=>page.evaluate(async name=>{
   const {publish,showFilm}=await import('./queue.js?v=17')
   publish({bytes:new TextEncoder().encode(name),ext:'mp4'},name,'Artist',125)
   await showFilm('generated')
  },name)
  await add('First <img>')
  await page.waitForSelector('#mine button:last-child:enabled')
  await add('Second')
  await page.waitForFunction(()=>document.querySelectorAll('#mine button:last-child:enabled').length===2)
  await page.reload()
  await page.waitForSelector('#mine [aria-current=true]')
  assert.equal(await page.locator('#filmTitle').textContent(),'Second')
  await page.locator('[data-film]').nth(1).click()
  await page.waitForSelector('#save[href^="blob:"]')
  assert.equal(await download(),'First <img>')
  assert.equal(await page.locator('#mine img').count(),0)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.reload()
  await page.waitForSelector('#mine [aria-current=true]')
  assert.equal(await page.locator('#filmTitle').textContent(),'First <img>')
  page.on('dialog',d=>d.accept())
  await page.locator('.localFilm button:last-child').last().click()
  await page.waitForFunction(()=>document.querySelectorAll('.localFilm').length===1)
  await page.goto(url)
  await page.reload()
  await page.waitForSelector('#mine [aria-current=true]')
  assert.equal(await page.locator('.localFilm').count(),1)
  await page.evaluate(()=>{IDBObjectStore.prototype.add=function(){throw new DOMException('Full','QuotaExceededError')}})
  await add('Third')
  await page.waitForSelector('#storageNote.warn')
  assert.equal(await page.locator('#filmTitle').textContent(),'Third')
  assert.equal(await download(),'Third')
  await page.reload()
  await page.waitForSelector('#mine [aria-current=true]')
  assert.equal(await page.locator('#filmTitle').textContent(),'Second')
  assert.deepEqual(errors,[])
  console.log(engine.name(),'saved, restored, reopened, deleted and recovered from quota failure')
 }finally{await browser.close()}
}
