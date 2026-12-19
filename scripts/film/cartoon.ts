// Bubble-pop cel animation. Coordinates are in the 1280 x 720 film plane.
type Canvas=OffscreenCanvasRenderingContext2D
const {sin,cos,PI}=Math
const navy='#301e49',cream='#fff6d9',pink='#ff5872',gold='#ffbd34',mint='#48e2c7'
const wrap=(x:number,n:number)=>((x%n)+n)%n
function pens(c:Canvas,ink:string){
 c.lineCap=c.lineJoin='round'
 function fill(color:string,w:number){
  c.fillStyle=color;c.fill()
  if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
 }
 function oval(x,y,a,b,col,w=0,angle=0){
  c.beginPath();c.ellipse(x,y,a,b,angle,0,2*PI);fill(col,w)
 }
 function box(x,y,a,b,r,col,w=0){
  c.beginPath();c.roundRect(x,y,a,b,r);fill(col,w)
 }
 function line(x,y,X,Y,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function shape(path:string,col:string,w=0){
  const p=new Path2D(path)
  if(col){c.fillStyle=col;c.fill(p)}
  if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke(p)}
 }
 return {oval,box,line,shape}
}

export function drawCartoonScene(c:Canvas,s){
 const {world,angle,t,u,index,mood}=s
 const space=world==='cosmos',city=world==='city',coast=world==='coast'
 const profile=angle==='profile',high=angle==='aerial',low=angle==='low',close=angle==='close',follow=angle==='follow'
 const night=space||mood==='dark',sunset=mood==='warm'
 const {oval,box,line}=pens(c,'#513765')
 const horizon=high?270:low?515:425
 const x=profile?422+346*u:close?570+145*u:640+sin(index*7.1)*163*(1-u)
 const height=high?187-46*u:close?704+84*u:profile?352:low?438+77*u:follow?361+54*u:258+64*u
 const y=close?762+76*u:high?514-u*36:605
 const motion=(profile?540:follow?-210:140)*u+index*215
 const floor=high?372:low?560:496
 const sky=c.createLinearGradient(0,0,0,horizon)
 sky.addColorStop(0,night?'#4136a4':sunset?'#ff7a89':'#39c9fb')
 sky.addColorStop(1,night?'#ef91e3':sunset?'#ffe48b':'#fff4c2')
 c.fillStyle=sky;c.fillRect(0,0,1280,720)
 if(night)for(let j=0;j<120;j++){
  const a=wrap(317*j-motion*.12,1280),b=wrap(121*j,horizon),r=2+sin(j+t*3)
  oval(a,b,r,r,cream)
  if(j%9===0){line(a,b-r*3,a,b+r*3,cream,2);line(a-r*3,b,a+r*3,b,cream,2)}
 }
 const sx=x>640?265:1000
 oval(sx,151,105,105,'#ffffff40')
 oval(sx,151,87,87,night?'#fff1bf':'#ffdd57',5)
 if(space){
  oval(sx,151,108,18,'#f49053',3,-.26)
  oval(sx-10,127,74,61,'#ffe7a6')
  oval(284,254+sin(t)*8,46,46,'#ff83c4',4)
  oval(264,246+sin(t)*8,12,10,'#d261ad')
 }else for(let i=0;i<6;i++){
  const a=wrap(i*319-motion*.18+t*13,1770)-230,b=72+i%3*83
  box(a-99,b,192,31,16,cream)
  for(let k=-1;k<=1;k++)oval(a+42*k,b+1,32,k?30:56,cream)
 }
 for(let i=0;i<13;i++){
  const X=wrap(i*156-motion*.26,2028)-324
  if(city){
   const h=161+82*sin(i*21)
   box(X,horizon-h,141,h+250,20,night?'#8855aa':'#78b7d8')
   for(let j=0;j<4;j++)for(let k=0;k<4;k++)box(X+10+j*32,horizon-h+23+k*40,18,24,6,'#ffffff59')
  }else{
   const h=(coast?88:205)+68*cos(i*1.42)
   oval(X,horizon+74,231,h+94,space?'#8463cc':i%2?'#54c2aa':'#62d5b6',4)
   if(!coast&&!space)oval(X-42,horizon-h+22,14,33,'#a1efba',0,.48)
  }
 }
 if(city){
  for(let j=0;j<9;j++){
   const X=wrap(j*282-motion,2538)-365
   if(X>1280)continue
   const col=[pink,mint,gold,'#bfa1ff'][j%4],top=floor-310-64*sin(j*11)
   box(X,top,281,floor-top+10,17,col,5)
   box(X-6,top-8,292,25,9,cream,4)
   for(let k=0;k<3;k++){
    box(X+19+k*86,top+31,70,61,12,'#4c4688',4)
    box(X+24+k*86,top+36,60,18,6,'#aa9ae7')
    line(X+54+k*86,top+32,X+54+k*86,top+90,cream,5)
   }
   box(X+14,floor-154,253,155,7,'#534287',5)
   for(let k=0;k<3;k++){
    box(X+22+k*82,floor-141,70,131,4,night?'#ffd477':'#81edf4',3)
    line(X+35+k*82,floor-51,X+77+k*82,floor-100,'#ffffff96',12)
   }
   for(let k=0;k<8;k++)box(X-2+36*k,floor-180,36,62,14,k%2?cream:col,3)
  }
 }else if(coast){
  box(0,horizon-38,1280,320,0,'#25bcca')
  for(let i=0;i<94;i++){
   const a=wrap(141*i-motion*.73+20*sin(i+t*2),1410)-110
   line(a,horizon-32+i%9*12,a+49+i%43,horizon-32+i%9*12,i%3?'#8df6e0':cream,4)
  }
  const boatX=wrap(t*26-motion*.4,1500)-90
  c.save();c.translate(boatX,horizon-16+5*sin(t*2));c.rotate(sin(t)*.08)
  const {shape}=pens(c,navy)
  shape('M-62 0L65 0L36 29H-32Z',pink,4)
  shape('M0 -108L50 -13L0 -13Z',cream,4)
  shape('M-10 -91L-48 -13H-10Z',gold,4);c.restore()
 }else if(!space){
  for(let i=0;i<16;i++){
   const a=wrap(141*i-motion*.86,2256)-207,h=84+49*cos(i)
   line(a,floor,a,floor-h,'#713d55',24)
   oval(a,floor-h,67,85,'#208d8e',4)
   oval(a-8,floor-h-28,57,62,'#81dd69')
   oval(a-33,floor-h-45,9,18,'#cbffa1',0,.6)
  }
 }
 box(0,floor,1280,720-floor,0,space?'#ac8bea':city?'#ffba91':coast?'#ffdd97':'#b1ed64')
 line(0,floor,1280,floor,'#513765',4)
 if(city){
  for(let j=0;j<10;j++){
   const a=wrap(j*204-motion*1.28,2040)-370
   line(a,floor,a+(a-640)*.46,720,'#d47b80',3)
  }
  line(0,floor+121,1280,floor+121,'#d47b80',4)
 }else for(let j=0;j<55;j++){
  const a=wrap(j*278-motion*1.3,1450)-90,b=floor+18+wrap(j*47,700-floor)
  oval(a,b,9+j%22,5,'#532a7438')
  if(space||coast)oval(a,b-4,10,5,cream)
  else for(let k=-1;k<=1;k++)line(a,b,a+9*k,b-11+4*Math.abs(k),'#63b952',4)
 }
 return {x,y,height,facing:profile?'right':follow?'back':'front'}
}

export function drawCartoonActor(c:Canvas,s,p,second=false){
 const {oval,line,box,shape}=pens(c,navy)
 const {x,y,height,facing}=p
 const side=facing==='right',back=facing==='back'
 const coat=second?pink:'#147acb',accent=second?gold:mint,fur=second?'#d8bafc':'#ff9841'
 const phase=2*PI*(.81*s.t+.11*s.beat)+(second?2.4:0)
 const power=s.singing?s.strength:0,walk=s.gesture==='walk'||side?1:1-power
 const step=sin(phase)*walk,bounce=cos(phase)**2*9*walk+3*s.energy
 c.save();c.translate(x,y);c.scale(height/300,height/300)
 oval(0,-2,87,11,'#39154b55')
 function limb(a,b,d,e,w,col){
  line(a,b,d,e,navy,w+8);line(a,b,d,e,col,w)
 }
 c.translate(0,-300)
 if(!second){
  c.save();c.translate(-36,228);c.rotate(.19*sin(phase))
  for(const [col,w] of [[navy,27],[fur,18]] as const){
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-36,16,-70,-6,-57,-41);c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  oval(-57,-41,10,11,cream);c.restore()
 }
 for(const k of [-1,1]){
  const X=side?k*42*step:k*24,Y=286-23*Math.max(0,k*cos(phase))*walk
  limb(k*18,218-bounce,X,Y,23,'#544185')
  box(X-19,Y-18,47,31,14,cream,5)
  box(X-18,Y-15,35,19,9,accent)
  line(X-15,Y+4,X+23,Y+4,navy,3)
 }
 c.translate(0,-bounce)
 box(-50,145,100,94,32,coat,6)
 box(-31,198,62,27,13,accent,4)
 if(!back)line(0,171,0,197,navy,4)
 for(const k of [-1,1]){
  let angle=.35+(side?-step*k*.96:k*step*.26)
  if(k===1&&s.gesture==='heart')angle-=power*1.31
  if(s.gesture==='reach'||(s.gesture==='wave'&&k===1))angle+=(1.9+.21*sin(s.t*8))*power
  const ex=k*(42+60*sin(angle)),ey=173+60*cos(angle)
  limb(39*k,171,ex,ey,24,coat)
  oval(ex,ey,17,17,cream,5);oval(ex-k*12,ey-5,7,7,cream)
 }
 c.translate(side?9:0,98);c.rotate(.07*sin(phase)+.03*s.energy)
 // Ear silhouettes distinguish the kitten and the floppy-eared duet partner.
 for(const k of [-1,1]){
  c.save();c.scale(k,1)
  if(second){
   oval(57,-58,24,52,fur,6,.63+.12*sin(phase))
   oval(57,-58,11,39,pink,0,.63+.12*sin(phase))
  }else{
   shape('M25 -58 Q71 -125 78 -76 L81 -10 Z',fur,6)
   shape('M42 -54 L69 -79 L70 -31Z','#ff6d71')
  }
  c.restore()
 }
 oval(0,0,91,77,fur,6)
 if(!second)for(const k of [-1,0,1])oval(k*17,-58,6,13,'#e3642b',0,-k*.25)
 if(!back){
  c.save();c.translate(side?27:0,0);c.scale(side?.73:1,1)
  oval(0,28,65,42,cream)
  const blink=sin(s.t*2.4+(second?1:0))>.991
  for(const k of [-1,1]){
   oval(k*55,21,14,8,'#ff8782')
   if(!blink){
    oval(k*33,-7,19,27,'white',4)
    oval(k*33+(side?7:2),-3,12,19,navy)
    oval(k*33+5,-11,5,7,'white')
   }else line(k*33-13,0,k*33+13,0,navy,5)
   line(k*32-7,-43,k*32+8,-45+3*k,navy,5)
  }
  oval(0,12,8,6,navy)
  const open=s.singing?23*(s.mouth??Math.abs(sin(12*s.t))):0
  if(open>2){
   oval(0,34,16,6+open*.6,navy)
   oval(0,37+open*.32,11,3+open*.17,pink)
  }else shape('M-17 27Q0 44 17 27','',5)
  c.restore()
 }
 for(const k of [-1,1]){
  if(side&&k===1)continue
  box(k*84-14,-26,29,61,14,accent,5)
  line(k*84,-13,k*84,11,cream,6)
 }
 c.restore()
}
