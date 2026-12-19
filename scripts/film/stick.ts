// Ink on ruled paper. Keep the pen wobble tied to the drawing, not the camera.
type Pen=OffscreenCanvasRenderingContext2D
const {sin,cos,floor,PI}=Math
const ink='#202338',paper='#fff9e9',blue='#4797b6',red='#e54a3f',gold='#ffc844'
const rnd=(n:number)=>{const x=sin(n*78.34+9.1)*41571;return x-floor(x)}
const wrap=(x:number,m:number)=>x-floor(x/m)*m
function pens(c:Pen){
 c.lineCap='round';c.lineJoin='round'
 function path(xy:number[],width=2,color=ink,fill=''){
  c.beginPath();c.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2){
   const x=xy[i],y=xy[i+1],j=rnd(i+xy.length)-.5
   c.quadraticCurveTo((xy[i-2]+x)/2+3*j,(xy[i-1]+y)/2-4*j,x,y)
  }
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 }
 function oval(x:number,y:number,w:number,h:number,fill=paper,width=2,color=ink,a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2)
  if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
 }
 function star(x:number,y:number,r:number){
  path([x,y-r,x+r*.22,y-r*.18,x+r,y,x+r*.2,y+r*.2,x,y+r,x-r*.17,y+r*.2,x-r,y,x-r*.25,y-r*.2],1.8,ink,gold)
 }
 return {path,oval,star}
}
export function drawStickScene(c:Pen,s){
 const {world,angle,t,u}=s
 const high=angle==='aerial',low=angle==='low',side=angle==='profile',near=angle==='close',back=angle==='follow'
 const sea=world==='coast',space=world==='cosmos'
 const H=high?228:low?437:side?422:342
 const drift=(u-.5)*(side?710:204)
 const van=640+drift*.55*(s.index%2?1:-1)
 const {path,oval,star}=pens(c)
 c.save()
 c.fillStyle='#fcf6e6';c.fillRect(0,0,1280,720)
 for(let y=24;y<720;y+=34)path([0,y,1280,y],1.3,'#87b5cc60')
 for(const x of [76,81])path([x,0,x,720],1.4,'#d7585866')
 for(let y=72;y<720;y+=185)oval(31,y,10,10,'#d4cfbf',1,'#cfc4ae')
 const x=932-drift*.09,y=high?96:147
 const r=space?109:69
 oval(x,y,r,r,gold,0)
 oval(x-5,y-3,r+1,r-2,'',3)
 if(space){
  oval(x,y,181,26,'',4,ink,-.29);oval(x,y,197,29,'',1.7,ink,-.29)
  for(let i=0;i<47;i++)star(90+rnd(i)*1180-drift*.06,22+rnd(i+119)*(H-32),3+9*rnd(i+12)+2*sin(t+i))
  oval(265,153,51,51,paper,3)
  for(let i=0;i<6;i++)oval(267+33*cos(i),152+31*sin(i*3.4),6+i,4,'#cecac6',1)
 }else{
  for(let i=0;i<15;i++){
   const a=i*PI*2/15+.08*t
   path([x+cos(a)*83,y+sin(a)*83,x+cos(a)*(95+i%3*8),y+sin(a)*(95+i%3*8)],3)
  }
  for(let i=0;i<4;i++){
   const a=65+373*i-drift*.15+sin(.45*t+i)*8,b=62+rnd(i)*88
   c.save();c.translate(a,b);c.scale(.68+i*.12,.68+i*.12)
   const cloud=new Path2D('M0 24 Q-7 -16 39 -6 C45 -60 112 -59 123 -8 Q169 -21 173 21 Z')
   c.fillStyle=paper;c.fill(cloud);c.strokeStyle=ink;c.lineWidth=2.4;c.stroke(cloud)
   path([10,31,86,30],1.5);c.restore()
  }
 }
 if(world==='city'){
  for(let layer=0;layer<2;layer++){
   const w=layer?143:71,shift=(layer?.76:.25)*drift
   const color=layer?ink:'#77818e'
   for(let i=floor(shift/w)-1;i*w-shift<1300;i++){
    const a=i*w-shift,b=H-(layer?102:118)-rnd(i+33*layer)*(high?72:154)
    path([a,H,a+2,b,a+w-2,b-3,a+w,H+2],layer?3:1.6,color,layer?paper:'#e1e8e6')
    if(i%3===0){
     path([a+22,b-2,a+20,b-45,a+22,b-11,a+46,b-12],2,color)
     oval(a+20,b-46,4,4,red,1)
    }
    if(layer&&b<H-99){
     path([a+8,H,a+8,H-58,a+w-8,H-58,a+w-9,H],2,ink,'#e3f2ee')
     for(let j=0;j<8;j++){
      const X=a+8+j*16
      path([X,H-64,X+16,H-64,X+20,H-43,X-4,H-43],1.4,ink,j%2?paper:i%2?blue:red)
     }
     path([a+64,H-43,a+64,H,a+62,H,a+62,H-41],2)
    }
    for(let row=b+15;row<(layer?H-82:H-14);row+=27)
     for(let j=0;j<(layer?4:3);j++){
      const X=a+11+j*(layer?32:20)
      path([X,row,X+11,row-1,X+12,row+14,X,row+15],1.3,color,rnd(i*2+j+row)>.76?gold:paper)
     }
   }
  }
 }else if(sea){
  path([0,H,1280,H+3,1280,560,0,560],2,ink,'#c7e4e7')
  for(let i=0;i<95;i++){
   const X=rnd(i)*1320-40+12*sin(i+t)-drift*.1,Y=H+10+rnd(i+124)*167
   path([X,Y,X+11,Y-5,X+22,Y,X+33,Y-4,X+44,Y],1.6,i%3?blue:ink)
  }
  const X=313-drift*.25,Y=H+37+4*sin(t*2)
  path([X-88,Y,X+88,Y-5,X+58,Y+24,X-59,Y+24],3,ink,red)
  path([X,Y,X,Y-170,X+71,Y-18,X,Y-14],3,ink,paper)
  path([X-8,Y-145,X-76,Y-19,X-9,Y-18],3,ink,gold)
 }else{
  for(let i=-2;i<7;i++){
   const X=i*267-drift*.38,Y=H-95-rnd(i)*115
   path([X-200,H+11,X,Y,X+195,H+8],3,ink,i%2?'#c0dde0':paper)
   path([X-58,Y+(H+11-Y)*.29,X,Y,X+57,Y+(H+8-Y)*.292,X+27,Y+34,X+17,Y+51,X-16,Y+29],2,ink,paper)
   for(let j=0;j<8;j++)path([X-69-10*j,Y+92+j*9,X-34-8*j,Y+76+j*10],1.4)
  }
  if(!space)for(let i=-2;i<29;i++){
   const X=i*55-drift*.51,h=55+85*rnd(i+34)
   path([X,H-h,X-29,H,X+29,H],2,ink,i%3?paper:blue)
   path([X,H-h*.58,X,H+12],2)
  }
 }
 const base=sea?Math.max(H+65,500):H+10
 path([0,base,1280,base+2,1280,726,0,726],3,ink,paper)
 for(let j=0;j<62;j++){
  const X=wrap(rnd(j)*1400-drift,1400)-60,Y=base+6+rnd(j+180)*(707-base)
  path([X,Y,X+8+17*rnd(j+46),Y-2],1.1,'#878791')
 }
 if(side){
  for(let i=0;i<9;i++){
   const X=i*212-wrap(drift,212)
   path([X,base,X-79,659],2)
  }
  path([0,658,1280,658],3)
 }else for(const d of [-1,1]){
  path([van+d*57,base,van+d*617,720],3)
  for(let j=0;j<7;j++){
   const f=wrap(j+u*(back?1:-1)*2,7)/7
   path([van+d*(63+570*f*f),base+(720-base)*f*f,van+d*(73+570*f*f),base+4+(720-base)*f*f],2)
  }
 }
 c.restore()
 const height=near?843+95*u:low?524:high?164+35*u:side?383:back?395+61*u:256+62*u
 return {x:near?450+85*u:side?454+238*u:van,y:near?height+86:high?517:low?615:596,height,facing:side?'right':back||high?'back':'front'}
}

export function drawStickActor(c:Pen,s,place,second=false){
 const {x,y,height,facing}=place
 const side=facing==='right',back=facing==='back'
 const {path,oval,star}=pens(c)
 const t=s.t,phase=(t*.71+s.beat*.104)*2*PI+(second?2.4:0)
 const color=second?blue:red
 const pose=s.gesture==='walk'?0:s.strength
 const walk=side?1:1-pose
 const stride=sin(phase)*walk
 const hip=-130-7*cos(phase)**2*walk,neck=hip-97
 c.save();c.translate(x,y);c.scale(height/360,height/360)
 oval(0,1,60,6,'#22243935',0)
 for(const d of [-1,1]){
  const raised=walk*Math.max(0,cos(phase)*d)
  const ankle=side?58*d*stride:d*29+6*stride
  const Y=-12-28*raised
  const k=side?ankle*.5+20+21*raised:d*21+7*stride
  path([0,hip,k,hip+57,ankle,Y],10)
  oval(ankle+(side?10:9*d),Y+4,19,8,ink,2,ink,raised*.38)
  path([ankle-10,Y+10,ankle+11,Y+10],2,paper)
 }
 path([0,hip,side?5:3*stride,hip-50,0,neck],11)
 for(const d of [-1,1]){
  const move=-stride*d
  let a=side?.77*move-.15:d*.61,b=side?.65*move+.46:d*(.22+.56*move)
  if(d===1&&pose){
   const target=s.gesture==='reach'?[2.01,2.65]:s.gesture==='wave'?[1.57,2.84+.48*sin(t*8)]:s.gesture==='heart'?[.92,-2.2]:null
   if(target){a+=(target[0]-a)*pose;b+=(target[1]-b)*pose}
  }
  const X=52*sin(a),Y=neck+17+52*cos(a),W=X+50*sin(b),Z=Y+50*cos(b)
  path([0,neck+17,X,Y,W,Z],9)
  oval(W,Z,8,9,ink,1)
 }
 const flutter=sin(6*t)*9
 path([-5,neck,-51,neck+8,-91,neck+flutter,-81,neck+11+flutter,-96,neck+20+flutter,-58,neck+23,0,neck+12],2,ink,color)
 c.save();c.translate(side?6:0,neck-63);c.rotate(.07*stride+(s.gesture==='reach'?-.17*pose:0))
 oval(0,0,62,61,paper,6)
 oval(-2,-1,61,59,'',1,ink,.08)
 if(!back){
  const blink=sin(t*1.64+(second?2:0))>.992
  for(const eye of side?[39]:[-23,23]){
   oval(eye,-3,5,blink?1:10,ink,1)
   path([eye-8,-24,eye+7,-26+3*stride],3)
   oval(eye+3,15,9,4,'#f49e87',0)
  }
  const open=s.singing?(s.mouth??Math.abs(sin(13*t))):0
  const mx=side?39:0
  if(open>.09){
   oval(mx,25,11,4+10*open,ink,1)
   oval(mx,27+7*open,6,2,red,0)
  }else path([mx-12,18,mx-4,24,mx+5,24,mx+12,18],3)
 }
 // Headphones and a scarf distinguish the vocal parts.
 c.beginPath();c.arc(0,0,68,PI,PI*2);c.lineWidth=8;c.strokeStyle=ink;c.stroke()
 for(const d of side?[-1]:[-1,1]){
  const X=d*(side?23:62)
  oval(X,1,14,23,color,4)
  oval(X,0,5,11,"",2,paper)
 }
 if(second)star(-36,-49,15)
 c.restore()
 oval(0,neck+2,25,10,color,3)
 c.restore()
}
