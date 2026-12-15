import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

export async function workshop(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const base=process.env.BASE_URL||'http://127.0.0.1:8743'
 const graph=JSON.parse(await readFile('../../mcp/comfyui-workflow.json'))
 let polls=0,submitted,uploads=0
 const shots=[]
 const fixture=await readFile('wan-test.mp4')
 await page.route('https://en.wikipedia.org/**',r=>r.fulfill({json:{extract:'An upbeat song.'}}))
 await page.route('http://127.0.0.1:8188/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname
  let json={}
  if(path==='/prompt'){
   submitted=req.postDataJSON().prompt
   shots.push(submitted)
   json={prompt_id:'test'}
  }else if(path==='/view'){
   return route.fulfill({body:fixture,contentType:'video/mp4',headers:{'Access-Control-Allow-Origin':base}})
  }else if(path==='/upload/image')json={name:'upload-'+(++uploads)}
  else if(path==='/history/test'&&++polls>1)json={test:{outputs:{11:{images:[{filename:'test file.mp4',subfolder:'video',type:'output'}]}}}}
  else if(path==='/history/error')json={error:{status:{status_str:'error'}}}
  await route.fulfill({json,headers:{'Access-Control-Allow-Origin':base}})
 })
 await page.goto(base+'/chimera/?advanced=1&song=mahna')
 await page.click('#models')
 await page.click('#chooseCast')
 await page.click('#wanWorkshop')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#content').scrollWidth<=document.querySelector('#content').clientWidth+1))
 assert.equal(await page.inputValue('#vstyle'),'locked')
 await page.selectOption('#vdevice','gpu')
 assert.equal(await page.inputValue('#vres'),'240p')
 assert(await page.isVisible('#gpuHint'))
 await page.selectOption('#vdevice','pod')
 assert.equal(await page.inputValue('#vres'),'480p')
 const timeline=await page.evaluate(async()=>{
  const {direct}=await import('./director.js?v=2')
  const audio=new AudioBuffer({sampleRate:8000,length:80500})
  audio.getChannelData(0).fill(.4,40000,80000)
  const args={prompt:'Forest',director:'session',ask:async()=>JSON.stringify([
   {scene:'Fog in the pines',camera:'Left'},{scene:'Sunbeams',camera:'Close'},{scene:'Starlight',camera:'Wide'}
  ])}
  const plan={duration:audio.duration,shots:3,audio}
  const board=await direct({...args,director:'auto',storyboard:['warm daylight','cool low light']},plan,()=>{})
  if(!board.list[1].scene.includes('cool low light')||board.list[2].scene.includes('Reference lighting'))throw Error('Wrong storyboard timing')
  const scripted=await direct(args,plan,()=>{})
  const fallback=await direct({...args,ask:async()=>'{bad'},plan,()=>{})
  return [scripted.list.map(s=>[s.start,s.end,s.camera,s.power]),fallback.fallback]
 })
 assert.deepEqual(timeline,[[[0,5,1,0],[5,10,3,100],[10,10.0625,0,0]],3])
 if(process.env.FULL){
  const [before,other,again,open]=await page.evaluate(async()=>{
   const {performance}=await import('./wan-locked.js?v=1')
   const mouth=new Uint8Array(24*16*2)
   const actor=await performance({rig:'Deer',mouth},null,8,320,180)
   const canvas=document.createElement('canvas')
   canvas.width=320;canvas.height=180
   const ctx=canvas.getContext('2d')
   function frame(t){
    ctx.clearRect(0,0,320,180)
    actor.paint(ctx,t)
    return canvas.toDataURL()
   }
   try{
    const frames=[frame(1),frame(6),frame(1)]
    mouth.fill(255)
    return [...frames,frame(1)]
   }finally{actor.dispose()}
  })
  assert(before===again&&before!==other&&before!==open,'Expected reproducible actor, different angle and moving mouth')
 }
 await page.selectOption('#vstyle','wan')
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
 // Exercise the 45-second UI with a tiny 81-frame local MP4. Linux CI may lack an AVC encoder.
 await page.selectOption('#vdur','45')
 await page.setInputFiles('#vimg',[])
 await page.setInputFiles('#vfile',[])
 await page.uncheck('#useLibrary')
 assert(await page.evaluate(()=>document.querySelector('#content').scrollWidth<=document.querySelector('#content').clientWidth+1))
 const supported=await page.evaluate(async()=>{
  const {plan,checkEncoder}=await import('./wan-sequence.js?v=2')
  const original=window.setTimeout
  window.setTimeout=(fn,ms,...args)=>original(fn,ms===2200?0:ms,...args)
  if((await plan(null,'',45)).shots!==9)throw Error('Expected nine shots')
  try{await checkEncoder(832,480);return true}catch{return false}
 })
 if(supported){
  await page.click('#vidForm button.primary')
  await page.waitForSelector('#vidStatus a[download]',{timeout:60000})
  assert.equal(shots.length,10)
  assert.equal(uploads,10)
  for(const shot of shots.slice(1)){
   assert.equal(shot[6].inputs.length,81)
   assert(!shot[13])
  }
  assert(!shots[1][12])
  assert(shots.slice(2).every(s=>s[12]))
  const duration=await page.evaluate(async()=>{
   const v=document.createElement('video')
   const done=new Promise((resolve,reject)=>{v.onloadedmetadata=()=>resolve(v.duration);v.onerror=reject})
   v.src=document.querySelector('#vidStatus a').href
   return done
  })
  assert(Math.abs(duration-45)<.07)
  console.log('45-second MP4 passed with nine five-second shots.')
 }else console.log('AVC encoder unavailable, checked shot planning only.')
 await page.close()
 console.log('Wan prompt, uploads, polling, completion, failure and mobile layout passed.')
}
