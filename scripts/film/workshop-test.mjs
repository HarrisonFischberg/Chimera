import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

export async function workshop(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const graph=JSON.parse(await readFile('../../mcp/comfyui-workflow.json'))
 let polls=0,submitted,uploads=0
 await page.route('https://en.wikipedia.org/**',r=>r.fulfill({json:{extract:'An upbeat song.'}}))
 await page.route('http://127.0.0.1:8188/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname
  let json={}
  if(path==='/prompt'){
   submitted=req.postDataJSON().prompt
   json={prompt_id:'test'}
  }else if(path==='/upload/image')json={name:'upload-'+(++uploads)}
  else if(path==='/history/test'&&++polls>1)json={test:{outputs:{11:{images:[{filename:'test file.mp4',subfolder:'video',type:'output'}]}}}}
  else if(path==='/history/error')json={error:{status:{status_str:'error'}}}
  await route.fulfill({json,headers:{'Access-Control-Allow-Origin':base}})
 })
 await page.goto(base+'/chimera/?song=mahna')
 await page.click('#models')
 await page.click('#chooseCast')
 await page.click('#wanWorkshop')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#content').scrollWidth<=document.querySelector('#content').clientWidth+1))
 await page.fill('#vtitle','Forest music')
 await page.setInputFiles('#vimg',{name:'forest.png',mimeType:'image/png',buffer:Buffer.from('image')})
 await page.setInputFiles('#vfile',{name:'music.wav',mimeType:'audio/wav',buffer:Buffer.from('wave')})
 await page.click('#vidForm button.primary')
 await page.waitForSelector('#vidStatus a',{timeout:16000})
 assert.equal(uploads,2)
 assert.deepEqual(submitted[1],graph[1])
 assert.match(submitted[4].inputs.text,/Deer.*Forest music.*upbeat song/)
 assert.deepEqual(submitted[6].inputs.start_image,['12',0])
 assert.deepEqual(submitted[10].inputs.audio,['13',0])
 assert.equal(new URL(await page.getAttribute('#vidStatus a','href')).searchParams.get('filename'),'test file.mp4')
 assert(await page.evaluate(async()=>{
  const api=await import('./cast-api.js')
  try{await api.pollVideo('error')}catch(e){return e.message.includes('Wan failed')}
 }))
 await page.close()
 console.log('Wan prompt, uploads, polling, completion, failure and mobile layout passed.')
}
