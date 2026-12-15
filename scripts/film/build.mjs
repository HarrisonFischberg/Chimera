import {build} from 'esbuild'
import {resolve} from 'node:path'
import {copyFile,readFile} from 'node:fs/promises'

const out='../../chimera/'
const bundle='node_modules/@mediabunny/aac-encoder/dist/bundles/mediabunny-aac-encoder'
// The same-origin AAC worker is already served separately for the site's CSP.
// Omit the inline fallback in both renderers. Fail on an upstream layout change.
const externalAudio={
 name:'external-aac',
 setup(b){
  b.onLoad({filter:/mediabunny-aac-encoder\.mjs$/},async({path})=>{
   const code=await readFile(path,'utf8')
   const start=code.indexOf('var encode_worker_default = () => inline_worker_default(')
   const mark='\u0060, cache, "@mediabunny/aac-encoder:workerUrl");'
   const end=code.indexOf(mark,start)
   if(start<0||end<start)throw Error('Review updated AAC worker packaging.')
   return {contents:code.slice(0,start)+'var encode_worker_default = () => new Worker("/chimera/aac.js");'+code.slice(end+mark.length)}
  })
 }
}
for(const name of ['film','cast-film','fast-film']){
 const plugins=[externalAudio]
 if(name!=='film')plugins.push({name:'performer',setup(b){
  b.onResolve({filter:/^\.\/scene$/},()=>({path:resolve(name==='cast-film'?'perform.ts':'fast.ts')}))
 }})
 await build({entryPoints:['worker.ts'],bundle:true,minify:true,format:'esm',target:'es2022',
  outfile:out+name+'.js',plugins})
}
await copyFile(bundle+'.worker.js',out+'aac.js')
await copyFile('../../mcp/comfyui-workflow.json',out+'comfyui-workflow.json')
await build({entryPoints:['sequence.ts'],bundle:true,minify:true,format:'esm',target:'es2022',
 outfile:out+'wan-sequence.js',plugins:[externalAudio]})
await build({entryPoints:['locked.ts'],bundle:true,minify:true,format:'esm',target:'es2022',
 outfile:out+'wan-locked.js'})
await copyFile('node_modules/@breezystack/lamejs/dist/lamejs.js',out+'lamejs.js')
