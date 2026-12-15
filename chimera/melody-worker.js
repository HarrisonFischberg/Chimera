import {loadVoice,call,vocals,master} from './synth.js?v=24'
import {plan} from './performance.js?v=2'

self.onmessage=async({data:{performance,score,frames,hz}})=>{
 try{
  if(!score){
   await loadVoice(true)
   score=plan(performance,text=>call('lyricsToSyllables',{text,lang:'en'}))
   if(!score.takes.length&&performance.pitch.some(Boolean))
    throw Error('No singable English words were aligned. Review the lyrics or try a longer section.')
   postMessage({score})
  }
  const scene={voices:[]}
  const audio=await vocals('recording',score.takes,frames,hz,message=>postMessage({message}),scene)
  if(score.takes.length)master(audio,hz,.086,.12)
  postMessage({audio,voices:scene.voices,lines:score.lines},
   [...audio.map(a=>a.buffer),...scene.voices.flatMap(v=>v.frames.map(f=>f.buffer))])
 }catch(e){postMessage({error:e.message})}
}
