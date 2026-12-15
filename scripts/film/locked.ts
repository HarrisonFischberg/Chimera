import {stage} from './perform'
import {recordedMouth} from './mouth'

// A single rig remains alive across every cut. Only the camera and background change.
export async function performance(args,audio,duration,width,height){
 let mouth=args.mouth
 if(args.stem){
  const ctx=new OfflineAudioContext(1,1,48000)
  const vocals=await ctx.decodeAudioData(await args.stem.arrayBuffer())
  if(vocals.duration+.05<duration)throw Error('The isolated vocals must cover the selected duration and start at the same time as the song.')
  mouth=recordedMouth(vocals,duration)
 }else if(!mouth&&audio)mouth=recordedMouth(audio,duration)
 if(!mouth)throw Error('Choose a Studio song or attach audio for lip sync.')
 const canvas=new OffscreenCanvas(width,height)
 const draw=await stage(canvas,{mouth},[],'','',args.bpm||100,{performer:args.rig,quality:'layer',glb:args.glb,angles:args.angles})
 const gl=canvas.getContext("webgl2")!
 return {
  paint(ctx,t){
   if(gl.isContextLost())throw Error('The 3D renderer lost its graphics context. Resume the video to rebuild the performer.')
   draw(t,.55)
   ctx.drawImage(canvas,0,0)
  },
  dispose(){draw.dispose()}
 }
}
