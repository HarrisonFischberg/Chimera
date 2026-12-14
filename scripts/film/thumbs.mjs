import {build} from 'esbuild'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const js=(await build({entryPoints:['perform.ts'],bundle:true,write:false,format:'iife',globalName:'rig'})).outputFiles[0].text
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/')
 await page.addScriptTag({content:js})
 const image=await page.evaluate(async()=>{
  const {cast}=await import('./performers.js')
  const all=document.createElement('canvas')
  all.width=800;all.height=1280
  const context=all.getContext('2d')
  for(const [i,performer] of Object.keys(cast).entries()){
   const c=document.createElement('canvas')
   c.width=480;c.height=270
   const draw=await rig.stage(c,{mouth:new Uint8Array(2)},[],null,null,105,{performer,location:'forest'})
   draw(0,0)
   context.drawImage(c,105,0,270,270,i%5*160,Math.floor(i/5)*160,160,160)
   c.getContext('webgl2').getExtension('WEBGL_lose_context')?.loseContext()
  }
  return all.toDataURL('image/webp',.87).split(',')[1]
 })
 await writeFile('../../chimera/cast/portraits.webp',Buffer.from(image,'base64'))
}finally{await browser.close()}
