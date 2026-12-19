// Silkscreen shapes and held poses for the limited-animation film.
import type {Shot} from './direction'
type Frame=Shot & {t:number,u:number,beat:number,energy:number,gesture:string,strength:number,singing:boolean,mouth?:number}
type Context=OffscreenCanvasRenderingContext2D
type Placement={x:number,y:number,height:number,facing:string}
const ink='#211c32',cream='#fff1c7',peach='#f6a779',melon='#e55040',gold='#ffbd43',mint='#63cfc0',petrol='#125665'
const {cos,sin,PI,floor}=Math
const hash=(n:number)=>{const a=sin(n*42.74)*1871;return a-floor(a)}
function shapes(c:Context){
 function ellipse(color:string,x:number,y:number,w:number,h:number,a=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2);c.fill()
 }
 function poly(color:string,...p:number[]){
  c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.closePath();c.fill()
 }
 function stroke(color:string,width:number,...p:number[]){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.stroke()
 }
 function spark(x:number,y:number,r:number,color:string){
  poly(color,x-r,y,x-r*.13,y-r*.1,x,y-1.5*r,x+r*.13,y-r*.12,x+r,y,x+r*.12,y+r*.12,x,y+r*1.5,x-r*.1,y+r*.12)
 }
 return {ellipse,poly,stroke,spark}
}
let paper:OffscreenCanvas
function grain(c:Context){
 if(!paper){
  paper=new OffscreenCanvas(240,240)
  const g=paper.getContext('2d')!
  for(let i=0;i<8900;i++){
   g.fillStyle=i%2?'#26122e19':'#fff8d527'
   g.fillRect(240*hash(i),240*hash(i+9530),1+hash(i+503)*1.6,1)
  }
 }
 c.fillStyle=c.createPattern(paper,'repeat')!
 c.fillRect(0,0,1280,720)
}

export function drawRetroScene(c:Context,s:Frame):Placement{
 const {world,mood,t,u,index,angle}=s
 const {ellipse,poly,stroke,spark}=shapes(c)
 const high=angle==='aerial',low=angle==='low',profile=angle==='profile',close=angle==='close'
 const space=world==='cosmos',coast=world==='coast',city=world==='city'
 const dark=mood==='dark'||space
 const sky=dark?'#392e58':mood==='warm'?'#f89768':mood==='bright'?'#ffcd59':'#72caca'
 const h=high?284:low?516:close?475:profile?462:410
 const motion=profile?u*720:(u-.5)*(index%2?-240:240)
 c.save()
 c.fillStyle=sky;c.fillRect(0,0,1280,720)
 const sun=(index%3===2?310:923)-motion*.09,cy=h*(high?.39:.43)
 for(let i=0;i<14;i++){
  c.save();c.translate(sun,cy);c.rotate(2*PI*i/14+t*.012)
  poly('#ffefb016',0,0,1600,0,1600,230);c.restore()
 }
 ellipse(space?melon:dark?gold:cream,sun,cy,high?87:129,high?87:129)
 if(space){
  c.strokeStyle=mint;c.lineWidth=13;c.beginPath();c.ellipse(sun,cy,235,35,-.33,0,PI*2);c.stroke()
  ellipse(gold,sun+116,cy-51,19,19)
 }
 for(let i=0;i<32;i++){
  const x=hash(i)*1460-55-motion*.13,y=h*hash(i+87)*.91
  if(!space&&i%4===1)poly('#fff6d55a',x-80,y,x+126,y-7,x+180,y+2)
  else spark(x,y,(5+hash(i+33)*16)*(1+.16*sin(t*2+i)),i%4===0?melon:cream)
 }
 if(city){
  for(let layer=0;layer<2;layer++){
   const w=layer?140:81
   for(let i=-4;i<17;i++){
    const x=i*w-motion*(layer?.72:.22),seed=hash(i+24*layer+index)
    const height=(layer?75:113)+seed*h*.5,y=h-height
    const color=layer?[petrol,ink,'#9d3946','#187a80'][Math.abs(i)%4]:'#2b526781'
    const tilt=(seed-.5)*39
    poly(color,x,h,x+tilt,y,x+w*.92+tilt,y-25,x+w,h)
    stroke(color,3,x+tilt+w*.5,y,x+tilt+w*.5,y-53)
    if(!layer)continue
    ellipse(melon,x+tilt+w*.5,y-53,5,5)
    for(let j=0;j<(height-24)/27;j++){
     const a=x+tilt*(1-(j*27+6)/height)
     for(let k=0;k<4;k++){
      c.fillStyle=hash(i*120+j*7+k)>.62?gold:'#ffedc549'
      c.fillRect(a+12+27*k,y+8+j*27,17,10)
     }
    }
   }
  }
  for(let i=-1;i<6;i++){
   const x=i*406-motion
   stroke(ink,6,x,h+19,x+18,h-244,x+95,h-258)
   ellipse(ink,x+90,h-257,38,9,-.08)
   ellipse(cream,x+90,h-251,27,4,-.08)
   poly('#ffe99527',x+65,h-249,x+111,h-249,x+202,h,x-42,h)
  }
 }else if(coast){
  poly(petrol,0,h-70,1280,h-86,1280,720,0,720)
  for(let i=0;i<91;i++){
   const x=hash(i+90)*1530-motion*.25,y=h-67+hash(i)*134
   stroke(i%3?mint:cream,2,x,y,x+49+sin(t+i)*19,y-2)
  }
  for(let i=0;i<3;i++){
   const x=178+393*i-motion*.36+sin(t*.37)*18,y=h-34+13*sin(i+t)
   poly(ink,x-48,y,x+57,y,x+32,y+12,x-31,y+12)
   poly(cream,x-34,y-8,x+4,y-124,x+4,y-8)
   poly(melon,x+11,y-8,x+11,y-96,x+51,y-8)
  }
 }else{
  for(let i=-2;i<10;i++){
   const x=i*203-motion*.26,y=h*(.3+hash(i)*.44)
   poly(i%2?petrol:'#4b4164',x-200,h+40,x,y,x+240,h+39)
   poly(ink,x,y,x+32,h+39,x+240,h+39)
   if(!space)poly(cream,x-39,y+(h-y+40)*.195,x,y,x+47,y+(h-y+39)*.195,x+17,y+19,x-3,y+37,x-18,y+26)
  }
 }
 const ground=coast?h+67:h
 poly(space?'#4e4369':city?'#4c3946':'#ae5943',0,ground,1280,ground,1280,720,0,720)
 const vx=590-motion*.27
 for(let i=-6;i<=6;i++){
  const x=profile?i*188+511-motion%188:vx+i*51
  stroke('#f7dfab53',2,x,ground,profile?x-95:vx+i*330,720)
 }
 for(let i=0;i<7;i++){
  const y=ground+(720-ground)*(((i+u*1.7)%7)/7)**2
  stroke('#ffdb914a',2,0,y,1280,y-3)
 }
 if(!city){
  for(let i=-3;i<13;i++){
   const x=i*182-motion*.87
   if(x>235&&x<1045)continue
   const y=ground+61
   stroke(ink,9,x,y,x+38,y-304)
   for(let j=0;j<5;j++){
    const a=x+19+j*4,b=y-160-j*36
    if(space)spark(a,b,20+j*6,j%2?mint:melon)
    else ellipse(j%2?ink:petrol,a,b,70-j*6,19,j%2?.39:-.39)
   }
  }
 }
 grain(c)
 c.restore()
 const m:Record<string,Placement>={
  wide:{x:501+100*u,y:584,height:267+52*u,facing:'front'},
  follow:{x:680-u*91,y:608,height:408-44*u,facing:'back'},
  aerial:{x:430+320*u,y:454+55*u,height:172-40*u,facing:'back'},
  profile:{x:493+259*u,y:609,height:390,facing:'right'},
  low:{x:695-95*u,y:676,height:535+70*u,facing:'front'},
  close:{x:index%3===2?861:444,y:1025,height:909+50*u,facing:'front'}
 }
 return m[angle]
}

export function drawRetroActor(c:Context,s:Frame,p:Placement,second=false){
 const {poly,ellipse,stroke,spark}=shapes(c)
 const back=p.facing==='back',side=p.facing==='right'||p.facing==='left'
 const phase=floor((s.t*.71+s.beat*.12)*12)*PI/6+(second?PI:0)
 const strength=s.gesture==='walk'?0:s.strength
 const stride=sin(phase)*(1-strength),bounce=cos(phase)**2*(1-strength)
 const suit=second?mint:melon,trim=second?petrol:'#9a2943',skin=second?'#ca7348':peach
 c.save()
 c.translate(p.x,p.y);c.scale((p.facing==='left'?-1:1)*p.height/300,p.height/300)
 ellipse('#1e182ba1',0,0,62,7)
 c.translate(0,-300)
 c.lineJoin='round'
 for(const sign of [-1,1]){
  const lift=Math.max(0,sign*cos(phase))*(1-strength)
  const foot=side?sign*stride*55:sign*(22+8*stride)
  const knee=side?foot*.54+19*lift:sign*15
  const y=292-lift*21
  stroke(ink,side?11:14,sign*8,158,knee,221,foot,y-5)
  poly(cream,foot-7,y-10,foot+6,y-10,foot+6,y,foot-7,y)
  const toe=side?1:sign
  poly(ink,foot-8*toe,y-5,foot+4*toe,y-6,foot+30*toe,y+5,foot-9*toe,y+7)
 }
 c.translate(0,-5*bounce)
 function arm(sign:number){
  const a=sign*(side?8:27),swing=sign*stride
  let first=side?-.6*swing:sign*.36,lower=side?.57-.8*swing:-sign*.12
  if(sign===1&&strength){
   const target=s.gesture==='heart'?[-.05,-2.59]:s.gesture==='reach'?[2.28,2.98]:s.gesture==='wave'?[1.4,2.96+.41*sin(phase)]:null
   if(target){
    first+=(target[0]-first)*strength
    lower+=(target[1]-lower)*strength
   }
  }
  const ex=a+41*sin(first),ey=97+41*cos(first)
  const x=ex+39*sin(lower),y=ey+39*cos(lower)-6*swing
  stroke(trim,14,a,96,ex,ey,x,y)
  stroke(suit,9,a+1,96,ex+2,ey,x+1,y)
  c.save();c.translate(x,y);c.rotate(-lower)
  ellipse(skin,0,9,7,11);ellipse(skin,-6,6,3,6,.5)
  c.fillStyle=cream;c.fillRect(-8,-4,16,7)
  c.restore()
 }
 if(side)arm(-1)
 const lean=side?7:stride*3
 c.save();c.translate(lean,0)
 poly(skin,-12,60,11,59,14,102,-11,102)
 poly(suit,-36,92,0,81,35,90,22,144,second?44:30,178,-28,184,-22,138)
 poly(trim,-36,92,-21,100,-12,155,-28,184,-22,138)
 if(!back){
  poly(cream,-19,86,14,82,3,133)
  poly(ink,-2,88,7,87,10,121,3,133,-2,123,1,97)
  poly(gold,-23,85,-14,83,2,133,-22,113,-14,105)
  stroke(ink,2,3,133,1,174)
  ellipse(cream,-4,143,2,2);ellipse(cream,-4,154,2,2)
  poly(cream,15,110,20,104,28,108)
 }else stroke(cream,2,-23,95,1,105,24,95)
 c.save();c.translate(side?10:1,44);c.rotate(-.06+.06*stride-(s.gesture==='reach'?.19*strength:0))
 const hair=second?'#581e3c':ink
 if(second){ellipse(hair,-10,-18,39,32);ellipse(hair,-28,-35,22,16)}
 poly(hair,-33,-26,18,-37,31,-16,21,15,-28,27)
 if(!back){
  poly(skin,-24,-19,23,-23,26,-1,side?41:29,4,25,9,28,27,3,39,-20,18)
  ellipse(skin,-22,5,8,9)
  if(second)ellipse(gold,-24,13,4,5)
  poly(hair,-24,2,-35,-32,0,-37,38,-45,25,-21,-9,-10,-17,9)
  const eyes=side?[17]:[-8,15]
  for(const x of eyes){
   ellipse(cream,x,-2,9,10)
   if(sin(s.t*2.22)>.991)stroke(ink,2,x-7,-1,x+7,-2)
   else ellipse(ink,x+(side?4:2),-1,3,7)
   stroke(ink,3,x-9,-12,x+8,-15)
  }
  if(!side)poly('#a83a35',6,-3,13,8,4,8)
  const open=s.singing?Math.round((s.mouth??.5)*4):0
  const mouth=side?19:9
  if(open){
   ellipse(ink,mouth,18,10,3+open*1.6,-.1)
   ellipse(melon,mouth,19+open,6,open)
  }else stroke(ink,2,mouth-10,18,mouth+4,19,mouth+9,16)
 }else ellipse(hair,0,-4,32,28)
 // Tilted pork-pie hat and contrasting silk band.
 if(!second){
  poly(petrol,-30,-28,-26,-48,12,-52,22,-23)
  poly(gold,-29,-34,18,-39,21,-30,-29,-24)
  ellipse(ink,-2,-27,43,5,-.13)
 }else spark(-26,-26,9,gold)
 c.restore();c.restore()
 if(!side)arm(-1)
 arm(1)
 c.restore()
}
