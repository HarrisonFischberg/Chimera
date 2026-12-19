import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gzipSync,gunzipSync} from 'node:zlib'

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
 const page=await browser.newPage({viewport:{width:1280,height:920},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const song=JSON.parse(gunzipSync(await readFile('../../chimera/mahna.gzdata')))
 song.start=22;song.end=36
 await page.route('**/mahna.gzdata',r=>r.fulfill({body:gzipSync(JSON.stringify(song))}))
 await page.goto(base+'/chimera/?song=mahna')
 await page.waitForFunction(()=>[...document.querySelectorAll('#artStyles canvas')].every(c=>c.getContext('2d').getImageData(100,70,1,1).data[3]))
 assert.equal(await page.locator('#directDuet').count(),0)
 assert.ok(await page.getByRole('radio',{name:'Chimera',exact:true}).isChecked())
 await page.waitForFunction(()=>document.querySelector('#artStyles canvas').toDataURL().length>16000)
 const styles=['Chimera','Anime','Cartoons','Stick Figures','1960s Cartoons']
 assert.deepEqual(await page.locator('#artStyles span').allTextContents(),styles)
 for(const width of [1280,390,320]){
  await page.setViewportSize({width,height:920})
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(process.env.SNAP)await page.screenshot({path:process.env.SNAP+width+'.jpg'})
 }
 {
  const output=new Set()
  for(const [index,style] of styles.entries()){
   const radio=page.getByRole('radio',{name:style,exact:true})
   await radio.check()
   assert.ok(await radio.isChecked())
   await page.click('#create')
   await page.waitForFunction(()=>location.hash==='#videos/generated'||document.querySelector('#backToStudio'),null,{timeout:90000})
   assert.equal(new URL(page.url()).hash,'#videos/generated',await page.innerText('#content'))
   await page.waitForFunction(()=>document.querySelector('#film').readyState>=2)
   assert.ok((await page.innerText('#filmTitle')).endsWith(' · '+style))
   const sample=await page.locator('#film').evaluate(async v=>{
    v.pause()
    await new Promise(resolve=>{v.onseeked=resolve;v.currentTime=1})
    const c=document.createElement('canvas')
    c.width=640;c.height=360
    const g=c.getContext('2d')
    g.drawImage(v,0,0,640,360)
    return c.toDataURL('image/jpeg',.88)
   })
   output.add(sample)
   if(process.env.SNAP){
    const {writeFile}=await import('node:fs/promises')
    await writeFile(process.env.SNAP+'scene'+index+'.jpg',Buffer.from(sample.split(',')[1],'base64'))
   }
   if(process.env.SAVE_DIR){
    const download=page.waitForEvent('download')
    await page.click('#save')
    await (await download).saveAs(process.env.SAVE_DIR+'/style-'+index+'.mp4')
   }
   console.log(style,'exported')
   await page.click('#one')
  }
  assert.equal(output.size,styles.length)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
