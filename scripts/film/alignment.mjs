// Live source integration test. Provider requests are intercepted, never billed.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=(process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/'
 let reviews=0
 await page.route('https://api.openai.com/**',async route=>{
  const {input}=route.request().postDataJSON()
  assert(input.includes('lineErrorSeconds')&&!input.includes('syncedLyrics'))
  reviews++
  await route.fulfill({json:{output:[{content:[{text:JSON.stringify({index:0,reason:'Review complete.'})}]}]}})
 })
 async function select(title){
  await page.goto(url)

  await page.fill('#filterSongs',title)
  await page.locator('#options button').first().click()
  assert.equal(await page.locator('dialog').isVisible(),false)
 }
 for(const [title,expected,lines] of [['Mahna Mahna',null,58],['A Day in the Life',/Recovered 67 melody notes.*0\.08s/,32],['Dream On',/alternate vocal track.*Channel 9/,45],['Forever Young',/Studio timing.*Channel 4/,43],['A Hunger in Your Haunt',/Timing adjusted using LRCLIB 2162726/,40],['Karma Police',/Channel 5.*0\.45s/,31]]){
  if(process.env.SONG&&title!==process.env.SONG)continue
  await select(title)
  assert.equal(await page.locator('#error').textContent(),'')
  assert.equal(await page.locator('#sourceA h2').textContent(),title)
  await page.click('#create')
  await page.waitForFunction(()=>document.querySelector('#console').hidden===false||document.querySelector('#retry,#browseAgain'),null,{timeout:180000})
  assert.equal(await page.locator('#retry,#browseAgain').count(),0,await page.locator('#content').textContent())
  if(process.env.FULL){
   await page.waitForFunction(()=>location.hash==='#videos/generated'&&document.querySelector('#film').readyState>=1,null,{timeout:600000})
   const duration=await page.locator('#film').evaluate(v=>v.duration)
   console.log(title,duration)
   if(title==='Mahna Mahna')assert(Math.abs(duration-139.55)<.2)
   else if(title==='Forever Young')assert(Math.abs(duration-221.05)<.2)
   else if(title==='A Hunger in Your Haunt')assert(Math.abs(duration-229)<5)
   else assert(duration>245&&duration<280)
   await page.click('#one')
   await page.click('#lyrics')
   assert.equal(await page.locator('.lines button').count(),lines)
   if(title==='Forever Young'){
    const times=await page.locator('.lines time').allTextContents()
    assert.deepEqual([0,13,21,33,42].map(i=>times[i]),['0:15','0:56','1:28','2:10','2:45'])
   }
   await page.click('.close')
  }else await page.click('#cancel')
  if(!expected)continue
  await page.click('#settings')
  const report=await page.locator('#content').innerText()
  console.log(title,report.split('MELODY CHECK').at(-1).slice(0,175))
  assert.match(report,expected)
  assert.equal(reviews,0)
  if(title==='Karma Police'){
   await page.click('#fix')
   await page.fill('#secret','sk-test-only')
   await page.click('#content button.primary')
   await page.click('#fix')
   await page.waitForSelector('#applyFix')
   assert.equal(reviews,1)
   await page.click('#applyFix')
  }else await page.click('.close')
 }
 await page.route('https://raw.githubusercontent.com/**',r=>decodeURIComponent(r.request().url()).includes('A_Day_in_the_Life.3.mid')?r.continue():r.abort())
 await select('A Day in the Life')
 await page.click('#create')
 await page.waitForSelector('#browseAgain')
 assert.equal(await page.locator('#retry').count(),0)
 assert.match(await page.locator('#content').textContent(),/mistimed/)
 await page.click('#browseAgain')
 assert(await page.locator('#create').isDisabled())
 assert.deepEqual(errors,[])
}finally{await browser.close()}
