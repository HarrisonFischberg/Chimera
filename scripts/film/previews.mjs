// Refresh the bundled auditions from a local server after changing arrange.js.
import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
try{
 const page=await browser.newPage()
 await page.goto('http://127.0.0.1:8743/chimera/')
 for(const id of ['chop-suey','queen','bird','time','stairway','aerials','always','queen/bird','bird/queen']){
  const [a,b=a]=id.split('/'),dir='../../chimera/auditions/'+a+'-'+b+'/'
  const meta=await page.evaluate(([a,b])=>new Promise((resolve,reject)=>{
   const w=new Worker('render.js?v=9',{type:'module'})
   w.onerror=e=>reject(Error(e.message))
   w.onmessage=({data})=>{
    if(data.error)reject(Error(data.error))
    if(!data.result)return
    const {audio,scene,hz,...meta}=data.result
    window.stems=audio
    w.terminate();resolve(meta)
   }
   w.postMessage({type:'render',params:{a:{id:a},b:{id:b},speed:100,whole:false}})
  }),[a,b])
  if(meta.duration!==30)throw Error('Wrong duration '+meta.duration)
  for(const [i,name] of ['v','b'].entries()){
   const data=await page.evaluate(i=>{
    const [l,r]=window.stems[i],pcm=new Int16Array(l.length*2)
    for(let j=0;j<l.length;j++){pcm[j*2]=Math.round(32767*l[j]);pcm[j*2+1]=Math.round(32767*r[j])}
    const bytes=new Uint8Array(pcm.buffer),chunks=[]
    for(let j=0;j<bytes.length;j+=16384)chunks.push(String.fromCharCode(...bytes.subarray(j,j+16384)))
    return btoa(chunks.join(''))
   },i)
   execFileSync('ffmpeg',['-loglevel','error','-y','-f','s16le','-ar','48000','-ac','2','-i','-',dir+name+'.flac'],{input:Buffer.from(data,'base64')})
  }
  writeFileSync(dir+'meta.json',JSON.stringify(meta)+'\n')
  console.log(id,meta.duration)
 }
}finally{await browser.close()}
