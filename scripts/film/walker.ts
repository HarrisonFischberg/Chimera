// Draw in local costume coordinates, 360 units from crown to soles.
type Placement={x:number,y:number,height:number,facing:string}
export function drawWalker(ctx:OffscreenCanvasRenderingContext2D,shot,placement:Placement,second=false){
 const {x,y,height,facing}=placement
 const {t,energy,beat,mood,singing}=shot
 const {sin,cos,PI,sqrt}=Math
 const side=facing==='left'||facing==='right',back=facing==='back'
 const ink='#131429',rim=mood==='warm'||mood==='bright'?'#ffe8a0':'#6ffaff',light='#ffe6bc'
 const coat=second?'#228993':'#ca3649',shade=second?'#104159':'#712343',edge=second?'#98ffe7':'#ff9461'
 const skin=second?'#ae6556':'#e49c7a',jaw=second?'#6b3847':'#9e5359'
 const phase=2*PI*(.68*t+.11*beat)+(second?2.35:0)
 const {gesture,strength}=shot
 const express=singing||back?strength:0
 const walk=side||gesture==='walk'?1:1-express
 const stride=sin(phase)*walk,lift=cos(phase)**2*walk,wind=sin(t*4.1)+(energy||0)*1.5
 const hip=180-5*lift,roll=sin(phase+.6),sway=side?0:4*stride
 function path(d:string,fill:string,stroke=ink,width=1.5){
  const p=new Path2D(d)
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke(p)}
 }
 function line(d:string,color:string,width=1.5){path(d,'',color,width)}
 function oval(a:number,b:number,w:number,h:number,c:string){
  ctx.beginPath();ctx.ellipse(a,b,w,h,0,0,2*PI);ctx.fillStyle=c;ctx.fill()
 }
 // Bone-local contour, with an outer seam and an inner shadow.
 function limb(a,b,c,d,r,s,color,shadow,highlight){
  const len=Math.hypot(c-a,d-b)
  ctx.save();ctx.translate(a,b);ctx.rotate(Math.atan2(a-c,d-b))
  path(`M${-r} 0Q0 ${-1.7*r} ${r} 0L${s} ${len}Q0 ${len+1.4*s} ${-s} ${len}Z`,color)
  path(`M${-r} 0L${-.2*r} ${len*.48}L${-.6*s} ${len*.7}L${s*.5} ${len}L${-s} ${len}Z`,shadow,'')
  line(`M${r} 0L${s} ${len*.84}`,highlight,1.3)
  ctx.restore()
 }
 ctx.save()
 ctx.translate(x,y);ctx.scale((facing==='left'?-1:1)*height/360,height/360)
 ctx.lineJoin='round';ctx.lineCap='round'
 oval(-4,-1,side?76:50,7,'#080d2080')
 ctx.translate(sway,-360)
 function leg(sign){
  const step=sign*stride,air=Math.max(0,sign*cos(phase))*walk
  const a=side?0:sign*16,b=hip
  const foot=side?step*54:sign*14-sway
  const ankle=345-20*air*air-(side?0:(back?1:-1)*step*3)
  const mid=(ankle-b)/2,dx=(foot-a)/2
  const bend=sqrt(Math.max(0,84*84-mid*mid-dx*dx))
  const knee=a+dx+(side?bend:sign*(2+3*air)),ky=b+mid-(side?bend*dx/mid:step*9)
  const dark=side&&sign<0
  limb(a,b,knee,ky,16,11,dark?ink:'#303250',ink,'#665776')
  limb(knee,ky,foot,ankle,12,8,dark?ink:'#2c304e',ink,dark?'#51426a':rim)
  ctx.save();ctx.translate(foot,ankle);ctx.rotate(air*.37*(side?1:sign))
  if(!side)ctx.scale(sign*.73,1)
  path('M-10 -9L8 -8L11 0Q14 4 23 5Q27 6 26 13L-10 13Z','#19213e')
  path('M-10 8Q2 11 26 8L26 14L-11 14Z',light)
  line('M-9 -6L6 -5M6 0L12 -2M10 4L16 2',edge,2.2)
  line('M-8 1L1 6L8 4',rim)
  ctx.restore()
 }
 function arm(sign){
  const swing=-sign*stride,near=!side||sign>0
  const sx=side?3:sign*38,sy=hip-105+sign*roll*2
  // Rotate the two bones about the shoulder and elbow, preserving their
  // lengths even during transitions from walking to a held gesture.
  let upper=side?swing*.52-.1:sign*.17,lower=side?.28+swing*.52:-sign*.14
  let liftHand=0
  if(sign===1&&!side&&express){
   let target
   if(gesture==='reach')target=[2.45,2.82]
   if(gesture==='wave')target=[1.69,2.94+.40*sin(6*t)]
   if(gesture==='heart'&&!back)target=[-.06,-2.44]
   if(target){
    upper+=(target[0]-upper)*express
    lower+=(target[1]-lower)*express
    liftHand=lower
   }
  }
  const elbow=sx+55*sin(upper),ey=sy+55*cos(upper)
  const wrist=elbow+45*sin(lower),wy=ey+(45-(side?0:swing*10))*cos(lower)
  ctx.save();ctx.translate(wrist,wy);ctx.rotate(liftHand?-liftHand:side?-swing*.32:sign*.1)
  path('M-6 -3Q-10 9 -4 18L2 20L7 15L6 9L9 14Q12 5 5 0Z',near?skin:jaw)
  line('M-4 13L-2 18M0 13L1 18',jaw,1)
  ctx.restore()
  limb(sx,sy,elbow,ey,14,11,near?coat:shade,shade,near?edge:ink)
  limb(elbow,ey,wrist,wy,13,9,near?coat:shade,shade,near?edge:ink)
  line(`M${elbow-8} ${ey-4}l13 3m-8 3l7 3`,shade,2)
  ctx.save();ctx.translate(wrist,wy);ctx.rotate(-lower)
  line('M-8 -3l16 1',ink,6)
  line('M-8 -5l15 1',edge,1.7)
  ctx.restore()
 }
 if(side)arm(-1)
 const tail=side?-44-5*wind:-9-5*wind
 path(`M-30 ${hip-31}L${tail-45} ${hip+63}Q${tail} ${hip+46} 43 ${hip+58}L24 ${hip-30}Z`,shade)
 leg(side?-1:stride>0?-1:1);leg(side?1:stride>0?1:-1)
 ctx.save();ctx.translate(0,hip-180);ctx.rotate(side?.038:-roll*.025)
 if(side)ctx.scale(.72,1)
 // A belted storm coat, with a split hem and a loose back panel.
 const flap=tail*(side?1.4:1)
 path(`M-41 72L-13 57L15 57L40 72L31 140L${side?31:49+wind*2} 228L13 235L2 176L-9 231L${flap-48} ${233+wind*4}Q-31 170 -33 129Z`,coat)
 path(`M-40 82L-18 118L-23 137L-10 148L${flap-23} 221L${flap-48} ${233+wind*4}Q-31 170 -33 129Z`,shade,'')
 line(`M-41 72L-33 129Q-31 170 ${flap-48} ${233+wind*4}L-12 231`,rim,2)
 line('M13 58L39 72L31 130',edge,3)
 if(back||side){
  path('M-38 76L33 78L32 109L-4 117L-34 110Z',shade)
  line('M-31 105L-5 111L27 105',edge,2)
  path('M-31 61Q-7 43 24 64Q25 84 0 98Q-30 89 -31 61Z','#283253')
  line('M-27 61Q-15 80 3 90',rim)
  line('M0 121L0 170',shade)
 }else{
  path('M-22 65L-2 57L22 65L8 148L14 174L-12 174L-8 135Z','#212942')
  path('M-20 56L-30 82L-18 86L-23 98L-5 139L-11 79Z',edge)
  path('M19 56L30 82L19 84L24 94L8 133L10 74Z',shade)
  line('M0 85L0 145M-23 163L-34 182M22 163L34 182',light)
 }
 line('M-31 145Q-2 152 30 145',shade,7)
 line('M-31 143L-9 146',edge)
 ctx.restore()
 if(side)arm(1);else{arm(-1);arm(1)}
 ctx.save();ctx.translate(side?10:2*roll,hip-180+34)
 ctx.rotate(.04*sin(t*2.2)-.03*energy+(gesture==='reach'?-.15:gesture==='heart'?.12:0)*express)
 path('M-11 2L9 2L12 25L0 34L-14 25Z',jaw)
 if(side||second){
  const extension=-67-8*wind
  path(`M-8 20Q-39 19 ${extension} ${39+wind*6}L${extension-24} ${38+wind*5}Q-51 54 -14 37Z`,second?'#ffbd5e':'#6be7de')
 }
 path('M-23 20Q0 29 22 19L18 35Q0 41 -23 32Z',second?'#fbb15a':'#66c9cb')
 line('M-20 25L1 33L20 26','#294153',2)
 if(second)path('M-12 -26Q-40 -30 -39 2Q-43 26 -61 35Q-22 27 -26 6L-8 -6Z','#452039')
 path('M-22 1Q-29 -28 -5 -31Q21 -36 22 -4L19 13L6 21L-12 16Z',ink)
 if(!back){
  path(side?'M-9 -19L17 -17L19 -4L25 4L20 5L16 20L6 21L-7 12L-14 -1Z':'M-18 -12Q1 -29 19 -16L17 4L13 13L3 21L-4 20L-17 7Z',skin)
  path(side?'M-11 -12L5 -14L-2 5L6 20L-9 10Z':'M-18 -12L5 -16L-9 -3L-4 14L5 20L-4 20L-17 7Z',jaw,'')
  oval(-16,1,4,6,skin)
  oval(-16,6,2,2,light)
  for(const eye of side?[14]:[-8,10]){
   const blink=(gesture==='heart'&&express>.76)||Math.sin(t*1.72+(second?2:0))>.994
   line(`M${eye-4} -5l7 -1`,ink,2)
   if(!blink){oval(eye,-1,3.8,1.8,light);oval(eye+1,-1,1.7,2.1,ink)}
   line(`M${eye-4} -1q3 -3 7 -1`,ink,1.4)
  }
  if(!side)line('M3 0L1 5L5 5',jaw,1.2)
  const open=singing?4*(shot.mouth??Math.abs(sin(t*12))):0
  if(open)oval(side?15:3,11,4.8,open,ink)
  else line(side?'M11 10L18 11':'M-3 10Q3 12 9 10',ink)
  line(side?'M18 -12L19 -4L25 4L21 4':'M18 -13L17 4L13 13L5 19',light)
 }
 path(back?'M-24 7Q-35 -14 -20 -23L-27 -23Q-4 -44 17 -28L15 -34Q33 -20 20 10L15 5L10 19L5 14L-10 18L-21 9Z':'M-22 16L-25 4L-32 6L-25 -9L-35 -6L-24 -22L-30 -24Q-15 -36 4 -32L1 -37Q26 -32 25 -12L14 -19L7 -8L3 -15L-13 -3L-11 -13L-20 -1Z',second?'#46253e':'#1e203c')
 line('M-26 -9Q-19 -28 1 -31M-20 -21L-30 -23',rim,2)
 line('M-14 -18Q-3 -31 13 -26M-17 -13L-10 -19',second?'#b9564b':'#494578',2)
 line('M6 -32Q22 -27 24 -15',edge,2.5)
 ctx.restore()
 ctx.restore()
}
