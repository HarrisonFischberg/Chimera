import {planShots} from './direction'
import {artFor} from './art'
import {skyEffects,atmosphere} from './atmosphere'

const clamp=(x:number)=>Math.max(0,Math.min(1,x))
type Line=[number,number,string]
type Duet={parts:string[],singers:string[]}

export async function storyStage(canvas:OffscreenCanvas,lines:Line[],title:string,artist:string,bpm:number,params){
 const art=artFor(params.artStyle)
 const ink=params.artStyle==='stick'
 const retro=params.artStyle==='retro'
 const cartoon=params.artStyle==='cartoon'
 const family=retro?'Georgia, serif':cartoon?'Trebuchet MS, sans-serif':'Studio, sans-serif'
 const duration=params.frames/params.hz
 const shots=planShots(lines,title,bpm,duration)
 const duet:Duet=params.ensemble
 const mouth=params.scene?.mouth
 const ctx=canvas.getContext('2d',{alpha:false})!
 const font=new FontFace('Studio','url("./dm.woff2")')
 try{await font.load();self.fonts.add(font)}catch{/* System font when offline. */}
 const vignette=ctx.createRadialGradient(640,328,220,640,328,760)
 vignette.addColorStop(0,'#07081500');vignette.addColorStop(1,'#06051b73')
 const shade=ctx.createLinearGradient(0,503,0,720)
 shade.addColorStop(0,'#08081800');shade.addColorStop(1,'#030316e8')
 let cut=0
 function label(text:string,y:number,size:number,color:string,width=1130){
  ctx.font='bold '+size+'px '+family
  if(cartoon||ink){
   ctx.strokeStyle=ink?'#fffef6':'#241233'
   ctx.lineWidth=ink?6:8
   ctx.lineJoin='round'
   ctx.strokeText(text,640,y,width)
  }
  ctx.fillStyle=ink?(color==='#ffab90'?'#a62e2a':color==='#9dfff0'?'#13516f':'#161b28'):color
  ctx.fillText(text,640,y,width)
 }
 function caption(text:string){
  ctx.font='bold 37px '+family
  if(ctx.measureText(text).width<1120)return [text]
  let mid=-1
  for(let i=0;i<text.length;i++){
   if(text[i]===' '&&Math.abs(i-text.length/2)<Math.abs(mid-text.length/2))mid=i
  }
  return mid<0?[text]:[text.slice(0,mid),text.slice(mid+1)]
 }
 const gestures=lines.map(([, ,lyric])=>{
  const text=String(lyric).toLowerCase()
  if(/\b(sky|skies|stars?|reach|heaven|hands up|high|rise|fly|wings?)\b/.test(text))return 'reach'
  if(/\b(heart|love|hold|feel|alone|mama|sorry|pain|cry|poor)\b/.test(text))return 'heart'
  if(/\b(bye|goodbye|hello|farewell|wave)\b/.test(text))return 'wave'
  if(/\b(sleep|dream|eyes|stay|still|wait|stop|listen)\b/.test(text))return 'still'
  return 'walk'
 })
 const captions=lines.map(l=>caption(String(l[2]||'')))
 return (t:number,energy:number)=>{
  while(shots[cut+1]?.start<=t)cut++
  const shot=shots[cut],elapsed=t-shot.start,u=elapsed/(shot.end-shot.start)
  const i=lines.findLastIndex(([start,end])=>t>=start&&t<end)
  const part=duet?.parts[i]
  const gesture=gestures[i]||'walk'
  const strength=i<0?0:clamp(Math.min(t-lines[i][0],lines[i][1]-t)*2.6)
  const frame={...shot,gesture,strength,t,energy,u,beat:t*(bpm||110)/60,singing:i>=0,
   mouth:mouth?clamp(mouth[2*Math.floor(t*24)]/175):undefined}
  ctx.save()
  ctx.save()
  const place=art.scene(ctx,frame)
  ctx.restore()
  skyEffects(ctx,frame,place.x)
  // Keep each duet singer on their own side of the frame across reverse cuts.
  const pair=duet&&shot.angle!=='close'
  const spacing=Math.min(192,place.height*.41)
  const center=Math.min(1240-spacing*2,Math.max(40+spacing*2,place.x))
  for(const second of pair?[false,true]:[part==='b']){
   const singing=i>=0&&(second?part!=='a':part!=='b')
   const pos=pair?{...place,x:center+(second?spacing:-spacing)}:place
   ctx.save()
   art.actor(ctx,{...frame,singing},pos,second)
   ctx.restore()
  }
  atmosphere(ctx,frame)
  if(!ink&&!cartoon){ctx.fillStyle=vignette;ctx.fillRect(0,0,1280,720)}
  if(i>=0||t<3.4){
   if(!ink){ctx.fillStyle=shade;ctx.fillRect(0,503,1280,217)}
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.shadowColor='#040412';ctx.shadowBlur=ink||cartoon?0:8
   if(i>=0){
    const text=captions[i]
    if(duet){
     const who=part==='a'?duet.singers[0]:part==='b'?duet.singers[1]:duet.singers.join('  +  ')
     label(who.toUpperCase(),text.length>1?561:598,18,part==='a'?'#ffab90':part==='b'?'#9dfff0':'#ffda9f')
    }
    text.forEach((line,j)=>label(line,648-(text.length-1-j)*43,37,'#fff8ed'))
   }else{
    ctx.globalAlpha=clamp((3.4-t)*2)
    label(title,595,49,'#fff9ec')
    label(artist,650,24,'#ffdec1')
   }
  }
  ctx.restore()
  // Dip to deep navy only at location changes. Keep rhythmic cuts crisp.
  const entry=cut&&shot.world!==shots[cut-1].world?1-elapsed/.22:0
  const exit=shots[cut+1]&&shots[cut+1].world!==shot.world?1-(shot.end-t)/.16:0
  const fade=clamp(Math.max(entry*.72,exit*.72,1-(duration-t)/.52))
  if(fade>0){
   ctx.fillStyle='rgba(6,6,23,'+fade+')';ctx.fillRect(0,0,1280,720)
  }
 }
}
