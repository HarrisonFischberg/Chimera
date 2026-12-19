// Perspective scenery for the beam renderer. The projected musician occupies
// the dark centre, with moving sources and their reflections on either side.
type Stage={
 t:number,u:number,index:number,energy:number,beat:number,kick:number,snare:number,
 voice:number,hue:number,set:'arena'|'tunnel'|'cathedral'|'eclipse',angle:number
}
type Context=OffscreenCanvasRenderingContext2D
const {sin,cos,PI,abs,floor}=Math
const fract=(x:number)=>x-floor(x)
const stars=Array.from({length:460},(_,i)=>{
 const r=(n:number)=>fract(sin(i*715+n*113)*7517.72)
 return [r(1),r(2),r(3),r(4)]
})

export function drawConcert(c:Context,s:Stage){
 const {t,u,beat,kick,snare,energy,voice,hue,set,index,angle}=s
 const sway=sin(angle+.47*t)*43+sin(index*2.2)*75*(u-.5)
 const cx=640+sway,cy=302+31*sin(angle*.6+t*.37)
 const floorY=set==='eclipse'?497:540
 const color=(shift:number,l:number,a=1)=>'hsla('+(hue+shift)+',96%,'+l+'%,'+a+')'
 const a=color(0,65),b=color(118,67),white='#effbff'
 const black='#06051a',deep=color(42,9)
 c.save()
 c.globalCompositeOperation='source-over'
 c.globalAlpha=1
 c.fillStyle='#030411';c.fillRect(0,0,1280,720)
 function stroke(col:string,w:number,alpha:number){
  c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=alpha;c.stroke()
 }
 function line(x,y,X,Y,col,w=1,alpha=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(col,w,alpha)
 }
 function ring(x,y,rx,ry,col,w,alpha,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,PI*2);stroke(col,w,alpha)
 }
 function glow(x,y,w,h,shift,power){
  c.save();c.translate(x,y);c.scale(w,h)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color(shift,76));g.addColorStop(.14,color(shift,59,.58))
  g.addColorStop(.44,color(shift,50,.23));g.addColorStop(1,color(shift,42,0))
  c.fillStyle=g;c.globalAlpha=power;c.fillRect(-1,-1,2,2);c.restore()
 }
 function lamp(x,y,X,Y,width,shift,power){
  const g=c.createLinearGradient(x,y,X,Y)
  g.addColorStop(0,color(shift,83,.88));g.addColorStop(.28,color(shift,60,.26));g.addColorStop(1,color(shift,39,0))
  c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.lineTo(X+width,Y);c.lineTo(X-width,Y);c.closePath()
  c.globalAlpha=power;c.fillStyle=g;c.fill()
  glow(x,y,73,64,shift,.65);glow(x,y,148,4,shift,.48)
  line(x-6,y,x+6,y,white,4,.92)
 }
 c.globalCompositeOperation='lighter'
 for(const side of [-1,1]){
  const h=side>0?118:0
  glow(cx+side*461,316,525,596,h,.37+energy*.21)
  glow(cx+side*384,floorY,398,98,h,.46+kick*.3)
 }
 if(set==='tunnel'){
  // Constant-speed travel in depth, accelerating towards the edge of the lens.
  for(let k=0;k<16;k++){
   const th=k*PI/8+.06*beat
   line(cx+178*cos(th),cy+103*sin(th),cx+1030*cos(th),cy+599*sin(th),k%2?a:b,k%2?.8:2,.18)
  }
  for(let i=18;i>=0;i--){
   const z=i+1-fract(beat*.62),r=1500/(1.1+z)
   const x=cx+sin(.13*t+z*.26)*37
   const rot=sin(t*.6-z*.14)*.24
   const phase=(i+floor(beat*.62))%3
   const col=phase?a:b,alpha=Math.min(.95,r/500)
   c.beginPath()
   for(let k=0;k<=8;k++){
    const th=(k+.5)*PI/4+rot
    c.lineTo(x+r*cos(th),cy+.645*r*sin(th))
   }
   stroke(col,r*.036,alpha*.10);stroke(col,r*.012,alpha*.34)
   stroke(col,1.2+kick*2,alpha)
   if(phase===0)stroke(white,.8,alpha)
  }
 }else if(set==='eclipse'){
  const r=239+21*u+6*kick
  glow(cx,cy,480,456,78,.53+energy*.32)
  for(let i=0;i<220;i++){
   const th=i*PI/110+t*.042,d=r+(i%5===0?30:10)+12*(sin(th*14+t)+1)*(energy+voice)
   line(cx+cos(th)*r,cy+sin(th)*r,cx+cos(th)*d,cy+sin(th)*d,i%5?a:b,i%5?1:2,.46)
  }
  for(let j=0;j<4;j++)ring(cx,cy,r+j*5,r+j*5,j%2?a:b,j?1:5,.71)
  for(let j=0;j<4;j++){
   const theta=-.32+.12*cos(t*.48)+j*.026
   ring(cx,cy,545+j*13,102+j*9,j%2?b:a,1.3,.6,theta)
   const f=t*.51+j*1.9
   glow(cx+(545+j*13)*cos(f)*cos(theta)-(102+j*9)*sin(f)*sin(theta),
    cy+(545+j*13)*cos(f)*sin(theta)+(102+j*9)*sin(f)*cos(theta),35,35,j%2?118:0,.94)
  }
  c.globalCompositeOperation='source-over'
  c.fillStyle=black;c.globalAlpha=1
  c.beginPath();c.arc(cx,cy,r-2,0,2*PI);c.fill()
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(0,floorY)
   for(let k=0;k<=80;k++){
    const f=k+sway*.014*(j+1)
    c.lineTo(k*16,floorY-32+13*j-(42+36*sin(f*.27+j)+19*sin(f*.71)+7*sin(f*1.6))*abs(k-40)/30)
   }
   c.lineTo(1280,floorY);c.fillStyle=color(51,14-4*j);c.fill()
  }
  c.globalCompositeOperation='lighter'
 }else if(set==='cathedral'){
  // Luminous organ pipes and fan vaults, in receding pairs.
  for(const side of [-1,1]){
   const h=side===1?118:0,col=side===1?b:a
   for(let i=0;i<6;i++){
    const d=250+i*65+18*u,x=cx+side*d,y=204-i*10
    for(const inset of [0,8,14]){
     c.beginPath();c.moveTo(x+inset*side,535);c.lineTo(x+inset*side,y)
     c.bezierCurveTo(x+inset*side,y-130,cx+side*171,100-i*46,cx,-12-i*35)
     stroke(col,inset?1.4:7,inset?.63:.18)
    }
    for(let j=0;j<6;j++){
     const X=x+side*(22+j*7),Y=y+52+53*cos(i*1.3+j*.3+t*.9)+27*sin(beat+j*.58)-56*voice
     line(X,Y,X,530,col,5,.24);line(X,Y,X,530,col,1,.61)
     line(X-2,Y,X+2,Y,white,2,.82)
    }
    glow(x+side*27,313,68,290,h,.28)
   }
   lamp(cx+side*431,52,cx+side*(211+sin(t)*160),550,115,h,.75)
  }
 }else{
  for(const side of [-1,1]){
   const h=side===1?118:0,col=side===1?b:a
   // Tilted LED towers split into dark horizontal cells.
   for(let i=0;i<20;i++){
    const x=cx+side*(297+18*i+floor(i/5)*12+u*21)
    const level=6+18*(.5+.5*sin(i*.53+t*1.9))*(.47+energy)+12*voice+6*kick
    c.fillStyle=col
    for(let j=0;j<37;j++){
     c.globalAlpha=j<level?.26+.25*sin(i*.26+j*.22+beat):.065
     c.fillRect(x,516-j*(10+i*.08),14,7)
    }
    line(x,516-level*(10+i*.08),x+13,516-level*(10+i*.08),col,2,.87)
   }
   for(let k=0;k<4;k++){
    const x=cx+side*(225+k*128+sway*.25),y=38+k*19
    line(x-72,y-17,x+72,y+4,col,2,.31)
    lamp(x,y,cx+side*(364+245*sin(t*.92+k*.63)),floorY,114,h,.63+.29*snare)
   }
   const x=cx+side*467
   for(let j=0;j<9;j++){
    line(x,523,cx+side*(j*57+145*sin(t*.73)),35+sin(t+j*.31)*115,col,1,.23+.36*kick)
   }
   glow(x,519,92,109,h,.88)
  }
 }
 // Motes move at varying depths and catch the beams.
 for(const [x,y,z,f] of stars){
  const X=fract(x+t*.012*(z-.5))*1280,Y=fract(y-t*.017*z)*floorY
  c.globalAlpha=.2+.18*cos(beat+f*33)+z*.21
  c.fillStyle=f>.5?a:white;c.fillRect(X,Y,1+z,1+z)
 }
 c.globalCompositeOperation='source-over'
 c.globalAlpha=1;c.fillStyle=deep;c.fillRect(0,floorY,1280,720-floorY)
 c.globalCompositeOperation='lighter'
 for(const side of [-1,1]){
  const col=side>0?b:a,h=side>0?118:0
  glow(cx+side*395,floorY,246,198,h,.57+kick*.3)
  for(let j=0;j<12;j++){
   const x=cx+side*(192+j*39)
   line(x,floorY,x+side*159,720,col,6,.047)
  }
 }
 for(let j=0;j<14;j++){
  const y=floorY+179*((j+fract(beat*.4))/14)**2
  line(0,y,1280,y,a,1,.23)
 }
 for(let j=0;j<3;j++)ring(cx,548,312+j*51,28+j*8,j%2?a:b,2,.42)
 // Keep fine vocal geometry legible at the centre.
 c.globalCompositeOperation='source-over';c.globalAlpha=1
 const veil=c.createRadialGradient(cx,cy,128,cx,cy,454)
 veil.addColorStop(0,'#030413e8');veil.addColorStop(.57,'#04021572');veil.addColorStop(1,'#01011000')
 c.fillStyle=veil;c.fillRect(0,0,1280,720)
 if(set==='arena'||set==='cathedral'){
  for(let i=0;i<110;i++){
   const [x,y,z,f]=stars[i],X=1280*x,Y=617+79*z+12*sin(beat*PI+y*12)+65*(1-abs(x-.5)*2)
   const r=6+11*z
   c.fillStyle=black;c.beginPath();c.arc(X,Y,r,0,2*PI);c.fill()
   line(X,Y+r,X,737,black,r*2.95)
   if(f>.71)line(X,Y+2*r,X+36*sin(beat*.87+i),Y-52-20*sin(t*3+y*11),black,8)
   if(f<.25)line(X-2,Y-38,X+9,Y-34,i%2?a:b,6,.83)
  }
 }
 c.restore()
}
