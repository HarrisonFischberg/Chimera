// Bake the same 3D meshes used by the full renderer. Only the selected sheet
// is fetched at runtime. Run with a local server from the repository root.
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const js=(await build({entryPoints:['perform.ts'],bundle:true,write:false,format:'iife',globalName:'rig'})).outputFiles[0].text
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 await page.goto((process.env.BASE_URL||'http://127.0.0.1:8743')+'/chimera/')
 await page.addScriptTag({content:js})
 const names=await page.evaluate(async()=>Object.keys((await import('./performers.js')).cast))
 for(const performer of names){
  const image=await page.evaluate(async performer=>{
   const sheet=document.createElement('canvas')
   sheet.width=2880;sheet.height=2880
   const ctx=sheet.getContext('2d')
   const c=document.createElement('canvas')
   c.width=720;c.height=720
   const pose=await rig.stage(c,{},[],null,null,105,{performer,quality:'bake'})
   for(let k=0;k<14;k++){
    pose(k)
    ctx.drawImage(c,k%4*720,Math.floor(k/4)*720)
   }
   c.getContext('webgl2').getExtension('WEBGL_lose_context')?.loseContext()
   return sheet.toDataURL('image/webp',.92).split(',')[1]
  },performer)
  await writeFile('../../chimera/cast/'+performer+'.webp',Buffer.from(image,'base64'))
  console.log(performer,image.length)
 }
}finally{await browser.close()}
