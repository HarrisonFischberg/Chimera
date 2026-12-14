import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
try{
 const page=await browser.newPage()
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/')
 const hashes=await page.evaluate(async()=>{
  const {cast}=await import('./performers.js?v=20')
  const {unzip,loadVoice,sing}=await import('./synth.js?v=20')
  const score=JSON.parse(await unzip('mahna.gzdata')).voices[0][4]
  score.notes=score.notes.map(([n,d])=>[n,d/3])
  await loadVoice()
  const hashes=[]
  for(const [name,profile] of Object.entries(cast)){
   const frames=[]
   const {y}=sing(profile[1],{...score,profile,vibrato:profile[2]},frames)
   if(!y.every(Number.isFinite)||!y.some(x=>Math.abs(x)>.002)||!frames.some((x,i)=>!(i%2)&&x>16))throw Error(name+' failed synthesis')
   hashes.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',y))).join('-'))
   const image=new Image()
   image.src='./cast/'+name+'.webp'
   await image.decode()
   if(image.naturalWidth!==2880||image.naturalHeight!==2880)throw Error(name+' has an invalid pose sheet')
  }
  return hashes
 })
 assert.equal(hashes.length,40);assert.equal(new Set(hashes).size,40)
 console.log('All 40 voice renders, mouth tracks and pose sheets passed.')
}finally{await browser.close()}
