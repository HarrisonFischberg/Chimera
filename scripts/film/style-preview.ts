import {artFor} from './art'
import type {Shot} from './direction'

// Render a short silent sample with the same drawing code as the export.
// Keep the preview bounded even when the tab stays open for a long session.
export function installPreviews(root:HTMLElement){
 const cards=Array.from(root.querySelectorAll('label'))
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0
 const previews=cards.map(card=>{
  const style=card.querySelector('input')!.value
  const art=artFor(style)
  const canvas=card.querySelector('canvas')!
  const c=canvas.getContext('2d',{alpha:false})!
  // Reuse frames from a real performance so browsing doesn't initialize
  // the three-dimensional vocal tract or synthesize a second audio track.
  const reel=style==='chimera'?new Image():null
  if(reel){
   reel.onload=()=>paint(0)
   reel.onerror=()=>{canvas.hidden=true}
   reel.src='concert-preview.webp'
  }
  const world:Shot['world']=style==='retro'?'coast':style==='cartoon'?'mountain':'city'
  function paint(dt:number){
   if(reel){
    if(reel.naturalWidth){
     const f=Math.min(23,Math.floor(dt*7))
     c.drawImage(reel,(f%4)*384,Math.floor(f/4)*216,384,216,0,0,canvas.width,canvas.height)
    }
    return
   }
   const frame={world,angle:'close',mood:'bright',index:2,start:0,end:5,t:1+dt,u:.46+.08*Math.sin(dt*1.7),energy:.35,beat:2*dt,
    singing:true,gesture:'walk',strength:0,motif:'none',mouth:.4+.4*Math.sin(14*dt)} as const
   c.save()
   c.scale(canvas.width/1280,canvas.height/720)
   c.save()
   const place=art.scene(c,frame)
   c.restore()
   const height=style==='anime'?1510:style==='cartoon'?925:1140
   art.actor(c,frame,{...place,x:640,y:height+75,height,facing:'front'},false)
   c.restore()
  }
  paint(0)
  function animate(){
   cancelAnimationFrame(raf)
   if(motion.matches)return
   const start=performance.now()
   let last=-100
   function step(now:number){
    const elapsed=now-start
    if(elapsed>3600||document.hidden||root.offsetWidth===0||document.querySelector('dialog[open]'))return
    if(elapsed-last>=64){paint(elapsed/1000);last=elapsed}
    raf=requestAnimationFrame(step)
   }
   raf=requestAnimationFrame(step)
  }
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')animate()})
  card.addEventListener('change',animate)
  return animate
 })
 previews[cards.findIndex(card=>card.querySelector('input')!.checked)]?.()
}
