// Headless check of the Trump celebrity path: real voice button, sing-my-song arming,
// toolbar portrait swap and a full local render labelled with the celebrity.
import {chromium} from 'playwright'
const base=process.env.BASE_URL||'http://127.0.0.1:8743'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--disable-audio-output','--enable-unsafe-swiftshader','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required']})
try{
 const page=await browser.newPage({viewport:{width:1380,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
 await page.goto(base+'/chimera/?advanced=1&song=mahna')
 // The performer slot lives in the 3D performers panel; open it first.
 await page.click('#models')
 await page.click('#chooseCast')
 await page.click('[data-star="Donald Trump"]')
 await page.waitForSelector('#singSong',{timeout:10000})
 console.log('detail sheet OK, title:',await page.locator('#panelTitle').textContent())
 // Real voice clip must load and play.
 const played=await page.evaluate(async()=>{
  const a=new Audio('cast/voices/donald-trump.m4a')
  try{await a.play();return {ok:true,dur:a.duration}}catch(e){return {ok:false,err:String(e)}}
 })
 console.log('real voice clip:',JSON.stringify(played))
 // Arm Trump as the singer.
 await page.click('#singSong')
 await page.waitForTimeout(300)
 console.log('toolbar now shows:',await page.locator('#chooseCast b').textContent(),'/',await page.locator('#chooseCast small').textContent())
 console.log('notice:',await page.locator('#notice').textContent())
 // Render the whole song in his voice (classic mode).
 await page.click('#create')
 // Wait until the render completes and the player labels the track with Trump.
 await page.waitForFunction(()=>document.querySelector('#edition').textContent.includes('Donald Trump'),null,{timeout:240000})
 console.log('edition:',await page.locator('#edition').textContent())
 await page.screenshot({path:'/tmp/trump-test.png'})
 console.log('page errors:',errors.length?errors:'none')
}finally{await browser.close()}