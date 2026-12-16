import {analyzePCM} from './analysis-v3.js?v=1'
self.onmessage=({data:{voice,music}})=>{
 try{
  self.postMessage(analyzePCM(voice,music,progress=>self.postMessage({progress})))
 }catch(error){self.postMessage({error:error.message})}
}
