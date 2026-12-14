// Mesh poses are baked by bake.mjs. A 4x4 sheet holds six open vowels,
// four rounded vowels and four blink poses. No GPU context is required.
async function load(name){
 const response=await fetch('./cast/'+name+'.webp')
 if(!response.ok)throw Error('Could not load the performer or location.')
 return createImageBitmap(await response.blob())
}
export async function stage(canvas,scene,lines,title,artist,bpm,params){
 const {location,performer}=params
 if(!/^[A-Za-z]+$/.test(performer)||!['forest','dawn','venice'].includes(location))throw Error('Choose a performer and location.')
 const [sheet,image]=await Promise.all([load(performer),load(location)])
 const ctx=canvas.getContext('2d',{alpha:false})
 const gradient=ctx.createLinearGradient(0,530,0,720)
 gradient.addColorStop(0,'#08061000');gradient.addColorStop(1,'#080610e0')
 const mouth=scene.mouth
 let open=0,width=1,cue=-1
 return (t,energy)=>{
  const i=Math.round(t*24)*2
  const goal=mouth[i]/255||0
  open+=(goal-open)*(goal>open?.82:.72)
  width+=((goal?.62+.72*mouth[i+1]/255:1)-width)*.65
  const step=Math.round(open*5)
  const blink=(t+1.24)%3.71<.095
  const narrow=width<.93&&step>0&&step<5
  const k=blink?10+Math.round(step*.6):step+(narrow?5:0)
  const beat=t*bpm*Math.PI/60
  ctx.drawImage(image,-160-Math.round(45*Math.sin(t*.21)),-90)
  const x=280+Math.round(18*Math.sin(t*.69))
  const y=6+Math.round(5*Math.sin(beat)*(.3+energy*.7))
  ctx.drawImage(sheet,k%4*720,Math.floor(k/4)*720,720,720,x,y,720,720)
  while(cue+1<lines.length&&lines[cue+1][0]<=t)cue++
  const line=cue>=0&&t<lines[cue][1]?lines[cue][2]:''
  if(line||t<3){
   ctx.fillStyle=gradient;ctx.fillRect(0,530,1280,190)
   ctx.fillStyle='#fff';ctx.font='600 36px sans-serif';ctx.textAlign='center'
   ctx.fillText(line||title,640,663,1160)
  }
 }
}
