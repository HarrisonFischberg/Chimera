// Metres along a continuous avenue. Project the shop fronts in narrow strips,
// keeping the detailed windows, brickwork and lettering in a small atlas.
const {sin,cos,abs,floor,min,max}=Math
const mod=(a,n)=>a-n*floor(a/n)
const noise=n=>mod(sin(73.27*n+17.1)*4151.73,1)
const lights=['#65f7fc','#ff5d89','#ffba66','#bb99ff','#62ebcf','#ff8158']
const shops=['VINYL','RUBY','DINER','LUNA','METRO','HOTEL']
const atlas=new Map<number,OffscreenCanvas>()
function building(i:number){
 if(atlas.has(i))return atlas.get(i)!
 const tile=new OffscreenCanvas(384,1152),g=tile.getContext('2d')!
 const neon=lights[i],seed=i*713
 function r(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 r(0,0,384,1152,['#162239','#1f1e37','#271d36'][i%3])
 for(let n=0;n<1200;n++)r(384*noise(n),1152*noise(n+89),24,2,'#ffffff08')
 for(let y=0;y<960;y+=120){
  r(0,y,384,14,'#0b1123');r(0,y,384,2,'#9bc7ff50')
  for(let j=0;j<5;j++){
   const x=16+j*74,k=seed+y+j
   r(x,y+27,55,78,'#050e21')
   if(noise(k)>.52){
    r(x+3,y+31,48,69,noise(k+7)>.6?'#ffbc75a0':neon+'55')
    r(x+3,y+31,48,noise(k+6)*54,'#15172dd9')
    r(x+3,y+96,48,3,'#ffd294bb')
   }
   r(x+26,y+29,4,75,'#081426');r(x,y+67,55,4,'#081426')
   r(x-4,y+105,63,4,'#37415c')
  }
  if((i+y/120)%3===0){
   r(8,y+85,368,4,'#0b1021');r(8,y+111,368,6,'#0b1021')
   for(let x=9;x<376;x+=9)r(x,y+85,2,28,'#0b1021')
  }
 }
 r(0,960,384,192,'#0a0d1c')
 const glow=g.createLinearGradient(0,1010,0,1140)
 glow.addColorStop(0,neon);glow.addColorStop(1,'#191632')
 r(12,1022,360,116,glow)
 for(let x=20;x<370;x+=9)r(x,1108-32*noise(x+i),7,59,'#141429ac')
 for(let x=10;x<=370;x+=60)r(x,1020,7,120,'#090c1a')
 r(8,1052,370,4,'#0d1125')
 r(180,1083,4,20,'#ffffff')
 g.shadowColor=neon;g.shadowBlur=14
 r(9,1013,366,4,neon);r(9,963,366,3,neon)
 g.textAlign='center';g.font='bold 37px sans-serif';g.fillStyle=neon
 g.fillText(shops[i].split('').join(' '),192,1003)
 g.shadowBlur=0;r(0,1140,384,12,'#222339');r(8,1141,368,2,neon)
 atlas.set(i,tile)
 return tile
}

function halo(g,x,y,r,color){
 const beam=g.createRadialGradient(x,y,0,x,y,r)
 beam.addColorStop(0,color+'a8');beam.addColorStop(.26,color+'40');beam.addColorStop(1,color+'00')
 g.fillStyle=beam;g.fillRect(x-r,y-r,r*2,r*2)
}

export function drawStreet(g:OffscreenCanvasRenderingContext2D,shot){
 g.save()
 const {angle,t,u,mood,index}=shot
 const profile=angle==='profile',close=angle==='close',high=angle==='aerial',low=angle==='low',follow=angle==='follow'
 const warm=mood==='warm'||mood==='bright',cold=mood==='cold'
 const tint=warm?'#ff9460':cold?'#5ddffc':'#ff5d9e'
 const sign=index%2?1:-1
 const horizon=high?100:low?461:close?334:profile?370:follow?302-51*u:330-60*u
 const vx=640+sign*(high?240:follow?80:close?310:160)*cos(u*2.6)
 const lens=low?566:close?960:716
 const eye=high?4.95:low?.54:close?1.26:1.62
 const travel=(follow?1:-1)*1.45*t
 const scale=z=>lens/z
 const ground=z=>horizon+eye*scale(z)
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const shape=(c,...points)=>{
  g.fillStyle=c;g.beginPath();g.moveTo(points[0],points[1])
  for(let j=2;j<points.length;j+=2)g.lineTo(points[j],points[j+1])
  g.closePath();g.fill()
 }
 const sky=g.createLinearGradient(0,0,0,max(220,horizon))
 sky.addColorStop(0,'#090e2c');sky.addColorStop(.55,warm?'#92395e':'#34336f');sky.addColorStop(1,tint)
 rect(0,0,1280,720,sky)
 halo(g,vx,horizon-60,262,tint)
 for(let l=0;l<3;l++){
  const w=[32,50,76][l],step=(vx-640)*(.62+.1*l)-(profile?t*18*(l+1):0)
  for(let i=floor(-step/w);i*w+step<1280;i++){
   const x=i*w+step,h=(.15+noise(i+40*l)*.7)*max(110,horizon)*(1-.22*l),y=horizon-h
   rect(x,y,w-1,h+2,['#483760','#29264b','#141832'][l])
   if(i%3===0){rect(x+w*.71,y-19,2,19,'#252242');rect(x+w*.71,y-19,2,2,'#ff8a83')}
   for(let j=0;j<9;j++)rect(x+4+noise(i*61+j)*(w-10),y+noise(j*75+i)*h,3,2,j%2?tint+'84':'#c8eaff73')
  }
 }
 const road=g.createLinearGradient(0,horizon,0,720)
 road.addColorStop(0,warm?'#915171':'#495285');road.addColorStop(.25,'#242440');road.addColorStop(1,'#090d20')
 rect(0,horizon,1280,720-horizon,road)
 const reflect=(x,y,w,h,c)=>{
  if(x+w<0||x-w>1280||y>720)return
  const smear=g.createLinearGradient(0,y,0,y+h)
  smear.addColorStop(0,c+'60');smear.addColorStop(1,c+'00')
  shape(smear,x-w*.45,y,x+w*.45,y,x+w,y+h,x-w,y+h)
  for(let i=0;i<13;i++)rect(x-w*.7+noise(i+90)*w,y+h*noise(i),w*noise(i+76),1+noise(i+92)*2,'#080e28a1')
 }
 const lamp=(x,y,k,dir)=>{
  if(x<-k||x>1280+k)return
  rect(x-k*.045,y-3.6*k,k*.09,3.6*k,'#080f21')
  rect(x-k*.095,y-.65*k,k*.19,.65*k,'#111328')
  rect(x,y-3.6*k,dir*k*.7,k*.06,'#0b1026')
  rect(x+.4*k*dir,y-3.57*k,.35*k*dir,.06*k,'#fffcca')
  halo(g,x+.58*k*dir,y-3.54*k,k*.93,'#ffd193')
  shape('#ffda8a0c',x+.4*k*dir,y-3.51*k,x+.7*k*dir,y-3.51*k,x+2*k*dir,y,x-k*dir,y)
 }
 if(profile){
  const k=112+18*u,base=570,pan=mod(t*165,48*112)*k/112+60*u
  for(let i=floor(pan/(8*k));i*8*k-pan<1280;i++){
   const x=i*8*k-pan,id=mod(i,6)
   g.drawImage(building(id),x,base-24*k,8*k+1,24*k)
   reflect(x+4*k,base,k*4,k*3,lights[id])
   lamp(x+1.4*k,base+12,k,1)
  }
  for(let i=0;i<10;i++){
   const x=i*200-mod(pan,200)
   shape('#07091c80',x,base,x+2,base,x+2+(x-640)*.48,720,x+(x-640)*.48,720)
  }
  rect(0,669,1280,3,'#918a9766');rect(0,672,1280,9,'#080d1b')
  g.restore()
  return {x:500+148*u,y:618,height:335+48*u,facing:'right'}
 }
 // Wet road, pavement edges, dashed lane markings and a zebra crossing.
 for(const side of [-1,1]){
  const s=(720-horizon)/eye*side
  shape('#11132899',vx,horizon,vx+s*3.6,720,vx+s*7,720)
  shape('#8591ab87',vx,horizon,vx+s*3.56,720,vx+s*3.6,720)
  shape('#ffbd6661',vx,horizon,vx+s*.21,720,vx+s*.24,720)
  for(let i=0;i<12;i++){
   const z=.5+i*5-mod(travel,5)
   if(z<=.3)continue
   const a=side*scale(z),b=side*scale(z+2.2)
   shape('#e5eaff73',vx+2.92*a,ground(z),vx+3*a,ground(z),vx+3*b,ground(z+2.2),vx+2.92*b,ground(z+2.2))
  }
 }
 const cross=20-mod(travel+8,20)
 if(cross>.4)for(let j=-7;j<7;j++){
  const a=scale(cross),b=scale(cross+2.3)
  shape('#c2d9ff4d',vx+j*.49*a,ground(cross),vx+(j*.49+.31)*a,ground(cross),vx+(j*.49+.31)*b,ground(cross+2.3),vx+j*.49*b,ground(cross+2.3))
 }
 for(let i=0;i<380;i++){
  const y=horizon+mod(noise(i+37)+travel*.013,1)*(720-horizon)
  rect(noise(i)*1280,y,noise(i+5)*38,1,i%2?'#8495e825':'#07081e65')
 }
 for(const side of [-1,1]){
  for(let i=11;i>=-1;i--){
   const z=i*8-mod(travel,8)+side*1.2,id=mod(i+floor(travel/8)+side*7,6)
   if(z+8<1)continue
   const end=vx+side*5.4*scale(z+8)
   if(end<0||end>1280)continue
   const front=max(z,5.4*lens/(side>0?1281-vx:vx+1)),a=scale(front),x=vx+side*5.4*a
   const tile=building(id),color=lights[id]
   // Slice width grows with distance. Clip the near plane before projection.
   const n=min(260,max(1,Math.ceil(abs(end-x)/3)))
   for(let j=0;j<n;j++){
    const d=lens/(a+(scale(z+8)-a)*j/n),q=lens/(a+(scale(z+8)-a)*(j+1)/n)
    const left=vx+side*5.4*scale(d),right=vx+side*5.4*scale(q)
    if(min(left,right)>1280||max(left,right)<0)continue
    const k=scale((q+d)*.5)
    g.drawImage(tile,(side===1?z+8-q:d-z)*48,0,(q-d)*48,1152,min(left,right),horizon+(eye-24)*k,abs(right-left)+.65,24*k)
   }
   const k=scale((front+z+8)/2),sx=vx+side*5.4*k
   if(z>25)shape('#5355824a',x,ground(z),end,ground(z+8),end,horizon+(eye-24)*scale(z+8),x,horizon+(eye-24)*a)
   reflect(sx,horizon+eye*k,1.4*k,6*k,color)
   if(z<1)continue
   if(z<front*.67)continue
   const size=scale(z),px=vx+side*4.85*size,py=ground(z)-5.6*size
   rect(px-.34*size,py,.68*size,2.65*size,'#090e21')
   rect(px-.31*size,py,.62*size,2.6*size,color)
   rect(px-.28*size,py+.03*size,.56*size,2.54*size,'#19152d')
   g.font='bold '+max(1,.38*size)+'px sans-serif';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle'
   for(let b=0;b<shops[id].length;b++)g.fillText(shops[id][b],px,py+(.35+.46*b)*size)
   halo(g,px,py+1.25*size,1.5*size,color)
   if(id%2===0)lamp(vx+side*3.95*size,ground(z),size,-side)
  }
  const first=mod(10+side*6-t*(side<0?5:-4)-travel,18)
  for(let i=3;i>=0;i--){
   const d=first+i*18
   if(d<.65)continue
   const k=scale(d),x=vx+side*2.1*k,y=ground(d)
   const color=side===-1?'#fff1c5':'#ff4a63'
   shape('#0a1022',x-.85*k,y,x-.85*k,y-.65*k,x-.52*k,y-1.13*k,x+.52*k,y-1.13*k,x+.85*k,y-.65*k,x+.85*k,y)
   shape('#314166',x-.62*k,y-.69*k,x-.46*k,y-1.06*k,x+.46*k,y-1.06*k,x+.62*k,y-.69*k)
   rect(x-.8*k,y-.23*k,1.6*k,.025*k,'#7494ad')
   rect(x-.18*k,y-.33*k,.36*k,.12*k,'#aba2b0')
   rect(x-.52*k,y-1.13*k,1.04*k,.025*k,'#8486ad')
   for(const s of [-1,1]){
    rect(x+s*.72*k-.11*k,y-.15*k,.22*k,.15*k,'#050616')
    rect(x+s*.81*k-.12*k,y-.77*k,.24*k,.085*k,'#13142b')
   }
   for(const s of [-1,1]){
    const hx=x+s*.55*k
    reflect(hx,y,.18*k,2.2*k,color)
    halo(g,hx,y-.51*k,.6*k,color)
    rect(hx-.16*k,y-.55*k,.32*k,.075*k,color)
   }
  }
 }
 // Haze conceals the end of the block where the road and skyline meet.
 halo(g,vx,horizon,high?133:84,warm?'#f7ab83':'#8288cd')
 const height=close?890+120*u:high?126+45*u:low?435+67*u:follow?345+55*u:228+78*u
 g.restore()
 return {x:vx+sign*(close?60:45)*sin(u*2.7),y:horizon+eye*height/1.78,height,facing:follow?'back':'front'}
}
