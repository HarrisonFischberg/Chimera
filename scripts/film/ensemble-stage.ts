import {cast} from '../../chimera/performers.js'

type Line = [number, number, string]
type Lineup = {
 singers: [string,string]
 parts: ('a'|'b'|'both'|'harmony')[]
 roles: string[]
 players: Record<string,{name:string,program:number|null}>
}

// Album-art stage for the 720p studio export. Share the picker’s portrait atlas.
export async function ensembleStage(canvas:OffscreenCanvas, lines:Line[], title:string, artist:string, bpm:number, group:Lineup){
 const ctx=canvas.getContext('2d',{alpha:false})!
 const atlas=await createImageBitmap(await (await fetch('./cast/portraits.webp')).blob())
 const names=Object.keys(cast)
 const font=new FontFace('Studio','url("./dm.woff2")')
 await font.load()
 self.fonts.add(font)
 const colors=['#73f1c8','#ffb874'],white='#f5f7fb',dim='#adb3c1'
 const band=group.roles.filter(role=>group.players[role]?.program!==-2)
 const {sin,cos,PI}=Math
 const circle=(x:number,y:number,r:number)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,PI*2)
 }
 function portrait(name:string,x:number,y:number,r:number,color:string,opacity:number){
  const index=names.indexOf(name),cell=atlas.width/5
  ctx.save()
  circle(x,y,r)
  ctx.clip()
  ctx.globalAlpha=opacity
  ctx.drawImage(atlas,index%5*cell,Math.floor(index/5)*cell,cell,cell,x-r,y-r,r*2,r*2)
  ctx.restore()
  circle(x,y,r+5)
  ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke()
 }
 function label(text:string,x:number,y:number,size:number,color:string,width:number,align:CanvasTextAlign='center'){
  ctx.font='bold '+size+'px Studio, sans-serif'
  ctx.textAlign=align;ctx.textBaseline='middle'
  ctx.fillStyle=color;ctx.fillText(text,x,y,width)
 }
 const background=ctx.createLinearGradient(0,0,0,720)
 background.addColorStop(0,'#101423');background.addColorStop(1,'#07090e')
 const light=[0,0]
 let index=-1
 return (time:number,energy:number,duration:number)=>{
  while(index+1<lines.length&&lines[index+1][0]<=time)index++
  const line=lines[index]?.[1]>=time?lines[index]:null
  const part=line?group.parts[index]:null
  const beat=time*(bpm||120)/60
  const pulse=energy*(.65+.35*cos(beat*2*PI))
  ctx.fillStyle=background;ctx.fillRect(0,0,1280,720)
  group.singers.forEach((name,i)=>{
   const x=i?870:410,color=colors[i]
   const singing=part&&part!==(i?'a':'b')
   light[i]+=((singing?1:0)-light[i])*.4
   const power=light[i]
   const halo=ctx.createRadialGradient(x,220,80,x,220,360)
   halo.addColorStop(0,color);halo.addColorStop(1,color+'00')
   ctx.fillStyle=halo;ctx.globalAlpha=.12+power*(.25+.12*pulse)
   ctx.fillRect(x-360,0,720,580)
   ctx.globalAlpha=1
   const r=95+power*(8+6*pulse)
   for(let j=0;j<88;j++){
    const angle=PI*j/44,h=4+(5+power*22)*pulse*(1+sin(4*angle+beat*2)*cos(12*angle-beat))
    ctx.beginPath()
    ctx.moveTo(x+(r+12)*cos(angle),220+(r+12)*sin(angle))
    ctx.lineTo(x+(r+12+h)*cos(angle),220+(r+12+h)*sin(angle))
    ctx.lineWidth=3;ctx.strokeStyle=color+(power>.5?'bd':'44');ctx.stroke()
   }
   portrait(name,x,220,r,color,.65+.35*power)
   label(name,x,386,31,color,310)
  })
  label(title,48,46,26,white,740,'left')
  label(artist,1232,46,21,dim,400,'right')
  label(part==='harmony'?'HARMONY':part==='both'?'UNISON':'×',640,220,part==='both'||part==='harmony'?17:38,white,130)
  label(line?.[2]||title,640,474,43,line?white:dim,1140)
  if(band.length){
   ctx.fillStyle='#ffffff0c';ctx.fillRect(0,550,1280,154)
   band.forEach((role,i)=>{
    const name=group.players[role].name
    const x=640+240*(i-(band.length-1)/2)
    portrait(name,x-62,624,35+3*pulse,'#768090',1)
    label(role.toUpperCase(),x-4,608,16,dim,110,'left')
    label(name,x-4,636,24,white,118,'left')
   })
  }
  ctx.fillStyle=colors[0];ctx.fillRect(0,714,1280*time/duration,6)
 }
}
