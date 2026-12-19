import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 await page.goto(base+'/chimera/?song='+(process.env.SONG||'queen'))
 await page.waitForSelector('#movieSetup')
 await page.locator('input[value="'+(process.env.STYLE||'anime')+'"]').check()
 assert.doesNotMatch(await page.innerText('body'),/Paste URL|Audio file|Supergroup/i)
 if(process.env.STILL)await page.screenshot({path:process.env.STILL})
 await page.click('#create')
 await page.waitForFunction(()=>location.hash==='#videos/generated'||document.querySelector('#backToStudio'),null,{timeout:180000})
 assert.equal(new URL(page.url()).hash,'#videos/generated',await page.innerText('#content'))
 await page.waitForFunction(()=>document.querySelector('#film').duration>0)
 const duration=await page.locator('#film').evaluate(v=>{v.pause();return v.duration})
 assert.ok(Math.abs(duration-30)<.15)
 const samples=[]
 for(const t of [1,6,10,15,22,28]){
  const sample=await page.locator('#film').evaluate(async (v,t)=>{
   await new Promise(resolve=>{v.onseeked=resolve;v.currentTime=t})
   const c=document.createElement('canvas')
   c.width=32;c.height=16
   const g=c.getContext('2d')
   g.drawImage(v,0,0,32,16)
   return Array.from(g.getImageData(0,0,32,12).data).filter((_,i)=>i%4!==3)
  },t)
  assert.ok(Math.max(...sample)-Math.min(...sample)>40,'Blank frame at '+t)
  samples.push(sample)
 }
 assert.ok(samples.slice(1).some(s=>s.reduce((sum,n,i)=>sum+Math.abs(n-samples[0][i]),0)/s.length>12),'No scenery change')
 if(process.env.SAVE_AS){
  const download=page.waitForEvent('download')
  await page.click('#save')
  await (await download).saveAs(process.env.SAVE_AS)
 }
 assert.deepEqual(errors,[])
 console.log('Story export and frame checks passed')
}finally{await browser.close()}
