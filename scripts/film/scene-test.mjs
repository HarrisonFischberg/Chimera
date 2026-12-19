import {chromium} from 'playwright'
import {build} from 'esbuild'
import assert from 'node:assert/strict'

// Exercise every environment, camera, and lyric effect without encoding a film.
const {outputFiles}=await build({
 stdin:{contents:`
  export {artFor} from './art'
  export {skyEffects,atmosphere} from './atmosphere'
 `,resolveDir:process.cwd()},bundle:true,format:'iife',globalName:'scenes',write:false
})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
 const page=await browser.newPage()
 await page.addScriptTag({content:outputFiles[0].text})
 const result=await page.evaluate(()=>{
  const canvas=new OffscreenCanvas(1280,720),c=canvas.getContext('2d',{willReadFrequently:true})
  const motifs=['birds','rain','clock','fire','hearts','rockfall','stars','flowers','wind','snow','lightning','none']
  const poses=['reach','wave','heart','still','walk']
  const colors=new Set()
  let index=0
  for(const style of ['anime','cartoon','stick','retro'])for(const world of ['city','coast','mountain','cosmos']){
   for(const angle of ['wide','profile','follow','low','aerial','close']){
    const frame={world,angle,index,t:index+.5,beat:index*2,u:.42,energy:.5,mouth:.8,singing:true,strength:.94,
     gesture:poses[index%poses.length],mood:['warm','dark','bright','cold'][index%4],motif:motifs[index%motifs.length]}
    const art=scenes.artFor(style)
    c.save()
    const pos=art.scene(c,frame)
    c.restore()
    if(!(pos.x>0&&pos.x<1280&&pos.y-pos.height<720&&pos.y>0))throw Error('Actor out of frame')
    scenes.skyEffects(c,frame,pos.x)
    c.save()
    art.actor(c,frame,pos,!!(index%2))
    c.restore()
    scenes.atmosphere(c,frame)
    colors.add(c.getImageData(620,147,1,1).data.join())
    index++
   }
  }
  return colors.size
 })
 assert.ok(result>=8)
 console.log('All 96 style, camera and setting combinations rendered')
}finally{await browser.close()}
