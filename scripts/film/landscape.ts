// All distances are in the 1280 × 720 film plane. Reproject each depth
// layer around the horizon so cuts and push-ins don't slide the skyline.
type Shot = {
 world:string, mood:string, index:number, angle:string, energy:number,
 t:number, u:number, beat:number, motif:string
}
const palettes = {
 warm:['#262052','#bf5461','#ffb865','#ffeed3','#94485b','#3e2442','#19132b'],
 cold:['#0d2655','#397ea7','#f5acaa','#fff3ce','#495687','#232e57','#10132d'],
 dark:['#040c29','#16436a','#44c4bc','#e8fff0','#205073','#18203f','#070d23'],
 bright:['#245b9d','#55bbcc','#fff0b2','#fffae3','#518f9c','#234e62','#11223d']
}
const {sin,cos,PI,floor,abs,pow}=Math
const tau=PI*2
function hash(i:number){
 const n=sin(i*127.1+311.7)*43758.5453
 return n-floor(n)
}
function noise(x:number){
 const a=floor(x),f=x-a
 return hash(a)+(hash(a+1)-hash(a))*f
}
const poses={
 wide:[333,557,172,'back'],follow:[583,602,414,'back'],profile:[444,590,349,'right'],
 close:[404,1000,865,'front'],low:[710,666,527,'front'],aerial:[586,526,123,'back']
} as const

export function drawLandscape(c:OffscreenCanvasRenderingContext2D,s:Shot){
 const {t,u,angle,world}=s
 const space=world==='cosmos',sea=world==='coast',high=angle==='aerial',low=angle==='low'
 const [top,mid,light,sun,far,near,ink]=palettes[s.mood]||palettes.cold
 const [ax,ay,ah,facing]=poses[angle]||poses.wide
 const horizon=high?205:low?468:angle==='close'?396:338
 const drift=(u-.5)*(angle==='profile'?550:angle==='close'?240:116)
 const zoom=1+(high?-.18:.14)*(u-.5)
 const flipped=s.index%3===2
 const H=horizon
 const sx=(angle==='low'?325:angle==='close'?940:angle==='wide'?817:866)-drift*.09
 const sy=H-(space?160:high?75:low?167:102)
 const r=space?(high?92:163):angle==='close'?90:58
 const seed=s.index%5*53
 function gradient(y:number,end:number,...colors:string[]){
  const g=c.createLinearGradient(0,y,0,end)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
 }
 function halo(x:number,y:number,r:number,col:string){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function disc(x:number,y:number,r:number,col:string|CanvasGradient){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function poly(col:string|CanvasGradient,...p:number[]){
  c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.closePath();c.fill()
 }
 c.save()
 if(flipped){c.translate(1280,0);c.scale(-1,1)}
 c.fillStyle=gradient(0,H,space?'#050621':top,space?top:mid,space?mid:light)
 c.fillRect(0,0,1280,720)
 if(space||s.mood==='dark'||s.mood==='cold'){
  if(space){
   for(let i=0;i<11;i++)halo(i*140-drift*.18,240+106*sin(i*.64+2),210,mid+'45')
  }
  c.fillStyle=sun
  for(let i=0;i<(space?410:92);i++){
   const x=hash(i)*1420-70-drift*.12,y=hash(i+271)*H,size=hash(i+318)
   c.globalAlpha=(.65+.3*cos(i+t*1.3))*(1-y/H)
   c.fillRect(x,y,.6+size,.6+size)
   if(size>.971){c.fillRect(x-2,y,6,1);c.fillRect(x,y-2,1,6)}
  }
  c.globalAlpha=1
 }
 halo(sx,sy,r*(space?2:6),light+'ad')
 if(space){
  c.save()
  c.translate(sx,sy);c.rotate(-.26)
  function rings(a:number,b:number){
   for(let j=0;j<16;j++){
    const rad=r*(1.43+j*.062)
    c.strokeStyle=[light+'83',mid+'93',sun+'58'][j%3];c.lineWidth=1+hash(j)*4
    c.beginPath();c.ellipse(0,0,rad,rad*.233,0,a,b);c.stroke()
   }
  }
  rings(PI,tau)
  const g=c.createRadialGradient(-r*.62,-r*.81,0,0,0,r*1.05)
  g.addColorStop(0,sun);g.addColorStop(.23,light);g.addColorStop(.5,mid);g.addColorStop(.83,top);g.addColorStop(1,ink)
  disc(0,0,r,g)
  c.save();c.clip()
  for(let j=0;j<39;j++){
   c.fillStyle=j%2?sun+'0d':ink+'18'
   c.fillRect(-r,(hash(j)*2-1)*r,r*2,1+hash(j+16)*7)
  }
  c.restore();rings(0,PI);c.restore()
  disc(318-drift*.28,sy+64,26,gradient(sy+38,sy+90,light,mid,top))
  halo(318-drift*.28,sy+64,65,light+'22')
 }else{
  disc(sx,sy,r,gradient(sy-r,sy+r,sun,light))
  for(let i=0;i<27;i++){
   const x=hash(i+7)*1700-270-drift*.21+sin(t*.13)*11
   const y=H*(.36+.58*hash(i)),w=80+hash(i+52)*263
   poly(i%3?sun+'21':mid+'39',x,y,x+w*.7,y-2-hash(i+1)*9,x+w,y+1)
  }
 }
 c.translate(640,H);c.scale(zoom,zoom);c.translate(-640,-H)
 // Distant mountain silhouettes and light catching the sloping faces.
 for(let j=0;j<3;j++){
  const offset=drift*(.11+j*.11),period=174-j*35
  function ridge(x:number){
   const f=(x+offset)/period+j*97+seed
   const height=30+noise(f)*128+noise(f*3)*37+noise(f*13)*10
   return H+j*45-height*(sea?.51*Math.min(1,abs(x-sx)/460):space?.67:1)
  }
  c.globalAlpha=[.41,.71,1][j]
  c.fillStyle=[far,far,near][j]
  c.beginPath();c.moveTo(-120,830)
  for(let x=-120;x<=1404;x+=4)c.lineTo(x,ridge(x))
  c.lineTo(1404,830);c.fill()
  if(!sea){
   for(let i=-15;i<19;i++){
    const x=i*period-offset
    if(x< -120||x>1400||ridge(x)>ridge(x-50)||ridge(x)>ridge(x+50))continue
    const side=x<sx?1:-1,y=ridge(x)
    poly(sun+'33',x,y+1,x+side*21,ridge(x+side*21)+2,x+side*62,ridge(x+side*62)+5,x+side*86,y+85,x+side*36,y+39,x+side*42,y+61)
   }
  }
  c.globalAlpha=1
  c.fillStyle=gradient(H-113+j*45,H+26+j*45,light+'00',light+'43')
  c.fillRect(-120,H-113+j*45,1520,148)
 }
 if(sea){
  c.fillStyle=gradient(H,H+275,mid,near,ink);c.fillRect(-120,H,1520,550)
  const waterSun=(sx-640)/zoom+640
  for(let j=0;j<435;j++){
   const depth=hash(j)**2,y=H+depth*231,x=hash(j+65)*1670-175-drift*(.15+depth*.5)+sin(t*1.7+j)*depth*17
   c.fillStyle=j%2?light+'37':ink+'4d'
   c.fillRect(x,y,10+depth*70*hash(j+1),.65+depth*2)
   if(j%2){
    c.fillStyle=sun+(j%3?'78':'d0')
    c.fillRect(waterSun+(hash(j+93)-.5)*(90+depth*265)+sin(t*3+j)*10,y,2+hash(j+44)*23,1+depth*1.5)
   }
  }
  // Headland, cottages and rotating beacon.
  const x=239-drift*.36,y=H+21
  poly(ink,-120,H-47,x-80,H-10,x+32,H-7,x+88,y-8,x+161,y+6,x+252,y+21,-120,y+28)
  c.save();c.translate(x,H-4)
  poly(ink,-24,0,-11,-124,11,-124,24,0)
  poly(sun+'ac',-1,0,2,-124,11,-124,24,0)
  c.fillStyle=ink;c.fillRect(-20,-127,40,6);c.fillRect(-14,-148,28,22)
  poly(ink,-20,-148,0,-163,20,-148)
  c.fillStyle=sun;c.fillRect(-9,-145,18,15)
  const sweep=sin(t*.68)*525
  const beam=c.createLinearGradient(0,-139,sweep||1,-139)
  beam.addColorStop(0,sun+'65');beam.addColorStop(1,sun+'00')
  poly(beam,0,-139,sweep,-180,sweep,-61)
  halo(0,-137,54,sun+'d9')
  for(let i=0;i<3;i++){
   const X=-87-i*62
   c.fillStyle=ink;c.fillRect(X-26,-27,52,28)
   poly(ink,X-32,-26,X,-45,X+32,-26)
   c.fillStyle=light;c.fillRect(X-18,-21,10,8);c.fillRect(X+6,-21,10,8)
  }
  c.restore()
  for(let j=0;j<18;j++){
   const X=hash(j+5)*1600-152-drift*.61,Y=H+70+hash(j+38)*151,w=10+hash(j+205)*50
   if(abs(X-waterSun)<137)continue
   poly(ink,X-w,Y,X-w*.5,Y-w*.47,X+w*.23,Y-w*.65,X+w,Y+4)
   c.fillStyle=sun+'91';c.fillRect(X-w-6,Y+3,2*w+14+sin(t*2+j)*14,1.8)
  }
 }
 if(!sea&&!space){
  for(let j=0;j<2;j++){
   for(let i=-36;i<106;i++){
    const x=i*19-drift*(.52+j*.25),y=H+141+j*51-abs(x-650)*.16+sin(i*.23)*12
    const h=(.38+hash(i+22)*.73)*(51+abs(x-650)*.144)*(1+j*.47)
    c.fillStyle=j?ink:near;c.fillRect(x-10,y,21,489)
    c.beginPath();c.moveTo(x,y-h)
    for(let side of [-1,1]){
     c.moveTo(x,y-h)
     for(let k=1;k<=5;k++){
      c.lineTo(x+side*h*(.06+k*.019),y-h*(1-k*.18))
      c.lineTo(x+side*h*.03,y-h*(1-k*.155))
     }
     c.lineTo(x,y+8);c.closePath()
    }
    c.fill()
   }
  }
 }
 c.restore()
 c.save()
 if(flipped){c.translate(1280,0);c.scale(-1,1)}
 // Road or promenade. The projected marks accelerate toward the lens.
 const edge=high?383:low?539:494
 const vanish=angle==='profile'?-300:640+drift*.64
 c.fillStyle=gradient(edge,740,near,ink);c.fillRect(0,edge,1280,720-edge)
 for(let j=0;j<48;j++){
  const x=hash(j)*1940-330-drift*(.66+hash(j)*.3),w=14+hash(j+64)*95
  if(!sea&&abs(x-vanish)<107)continue
  poly(ink,x-w,edge+6,x-w*.5,edge-w*.28,x+w*.23,edge-w*.46,x+w,edge+6)
  poly(far,x-w,edge+6,x-w*.5,edge-w*.28,x+w*.23,edge-w*.46,x-w*.47,edge-w*.20)
 }
 if(angle==='profile'){
  for(let j=-4;j<15;j++){
   const x=j*135-drift
   poly(ink,x,edge,x+2,edge,x-63,720,x-73,720)
  }
  c.fillStyle=light+'90';c.fillRect(0,edge+28,1280,3)
 }else{
  for(let side of [-1,1]){
   const X=vanish+side*43,end=vanish+side*900
   poly(ink,X,edge,end,720,side<0?0:1280,720,side<0?0:1280,edge)
   poly(space?light:far,X,edge,end,720,end+side*24,720,X+side*2,edge)
   for(let j=0;j<10;j++){
    const d=((j+u*2)%10/10)**2
    c.fillStyle=space?sun:light+'b8'
    c.fillRect(X+side*896*d,edge+(720-edge)*d,1+d*24,1+d*6)
   }
  }
  if(!space){
   for(let i=0;i<134;i++){
    const d=((hash(i+49)+u*.16)%1)**2
    const X=vanish+(hash(i+54)-.5)*(75+1610*d)
    c.fillStyle=i%2?light+'21':ink+'6c'
    c.fillRect(X,edge+(720-edge)*d,(1+23*d)*hash(i+207),1+d)
   }
   if(!sea)for(let j=0;j<6;j++){
    const a=((j+u*1.6)%6/6),b=a+.056
    poly(light+'99',vanish-3-7*a*a,edge+(720-edge)*a*a,vanish+3+7*a*a,edge+(720-edge)*a*a,
      vanish+3+7*b*b,edge+(720-edge)*b*b,vanish-3-7*b*b,edge+(720-edge)*b*b)
   }
  }
  if(space){
   for(let j=-4;j<=4;j++)poly(mid,vanish+j*9,edge,vanish+j*180,720,vanish+j*180+2,720)
   for(let j=0;j<13;j++){
    c.fillStyle=mid;c.fillRect(0,edge+(720-edge)*((j+u*2)%13/13)**2,1280,1)
   }
  }
 }
 c.restore()
 return {x:flipped?1280-ax:ax,y:ay,height:ah,facing:flipped&&facing==='right'?'left':facing}
}
