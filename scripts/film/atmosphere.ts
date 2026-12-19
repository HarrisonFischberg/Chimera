// Deterministic depth layers. The same time and shot always produce the same frame.
type Context=OffscreenCanvasRenderingContext2D
const {PI,sin,cos}=Math
const tau=2*PI
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
const wrap=(v:number,size:number)=>v-size*Math.floor(v/size)
const noise=(n:number)=>wrap(sin(37.41*n+11.7)*42132.774,1)
const particles=Array.from({length:225},(_,i)=>({x:noise(i),y:noise(i+311),z:noise(i+696),phase:tau*noise(i+92)}))

function clock(c:Context,x:number,y:number,r:number,t:number){
 c.save()
 c.translate(x,y)
 c.scale(r/100,r/100)
 c.strokeStyle='#ffe8b2'
 c.fillStyle='#100f24bd'
 c.beginPath();c.arc(0,0,100,0,tau);c.fill();c.stroke()
 c.lineWidth=2
 c.beginPath();c.arc(0,0,94,0,tau);c.stroke()
 for(let i=0;i<60;i++){
  c.rotate(tau/60)
  c.lineWidth=i%5===0?3:1
  c.beginPath();c.moveTo(0,89);c.lineTo(0,i%5===0?75:85);c.stroke()
 }
 for(const [angle,length,width] of [[.16*t-1,48,6],[1.92*t,71,3],[Math.floor(t*12)*tau/60,85,1]]){
  c.lineWidth=width
  c.beginPath();c.moveTo(-8*sin(angle),8*cos(angle));c.lineTo(length*sin(angle),-length*cos(angle));c.stroke()
 }
 c.restore()
}

export function skyEffects(c:Context,s,actorX:number){
 const {motif,t,u,index}=s
 const x=actorX>640?273:1007
 c.save()
 if(motif==='rockfall'){
  // A sloping rock face breaks away and stops short of the road.
  const ground=s.angle==='aerial'?383:494
  if(actorX<640){c.translate(1280,0);c.scale(-1,1)}
  c.fillStyle='#252743'
  c.beginPath();c.moveTo(0,ground-328);c.lineTo(214,ground-155)
  c.lineTo(241,ground-112);c.lineTo(463,ground);c.lineTo(0,ground);c.fill()
  for(const p of particles.slice(0,92)){
   const f=clamp((u-.45*p.y)*1.9)
   const d=f*f
   const a=18+p.x*147+d*(182+p.z*117)
   const b=ground-(1-d)*(296-p.x*84)+p.y*37-46*Math.abs(sin(f*8))*(1-f)
   c.save()
   c.translate(a,b);c.rotate(p.phase+f*5)
   const r=5+22*p.z
   c.scale(r,r)
   c.fillStyle=p.x>.54?'#171a35':'#363657'
   c.beginPath();c.moveTo(-1,0);c.lineTo(-.3,-1);c.lineTo(.7,-.65);c.lineTo(1,.5);c.lineTo(.1,1);c.lineTo(-.85,.6);c.fill()
   c.fillStyle='#ac8795'
   c.beginPath();c.moveTo(-1,0);c.lineTo(-.3,-1);c.lineTo(.7,-.65);c.lineTo(-.24,-.54);c.fill()
   c.restore()
  }
  for(const p of particles.slice(0,36)){
   const f=clamp(2.2*u-.7-p.x)
   c.fillStyle='#dcad9955';c.globalAlpha=sin(f*PI)
   c.beginPath();c.arc(210+220*p.z+100*f,ground+23*p.x-91*f*p.y,45*f+22,0,tau);c.fill()
  }
 }
 if(motif==='clock'){
  c.globalAlpha=.52
  clock(c,x,195,115+26*u,t)
 }
 if(motif==='birds'){
  c.fillStyle=s.mood==='dark'?'#ffdda9':'#161a32'
  for(let i=0;i<14;i++){
   const p=particles[i],w=10+24*p.z,f=sin(t*(4+p.z*2)+p.phase)
   const bx=wrap(1500*p.x+t*(60+44*p.z),1500)-110
   const by=40+180*p.y+19*sin(t*1.33+p.phase)
   c.save();c.translate(bx,by);c.scale(w,w)
   c.beginPath();c.moveTo(-1,-.5*f);c.quadraticCurveTo(-.48,-.45,0,0)
   c.quadraticCurveTo(.46,-.45,1,-.5*f);c.quadraticCurveTo(.4,-.27,0,.16)
   c.quadraticCurveTo(-.45,-.25,-1,-.5*f);c.fill();c.restore()
  }
 }
 if(motif==='stars'){
  for(const p of particles){
   c.globalAlpha=(.6+.4*sin(p.phase+t*2))*(.2+p.z*.8)
   c.fillStyle='#fff2d2'
   c.fillRect(p.x*1280,p.y*340,1+2*p.z,1+2*p.z)
  }
  const a=wrap(t*.53,1)
  const X=1280-a*1340,Y=10+300*a
  c.globalAlpha=sin(PI*a)
  const g=c.createLinearGradient(X,Y,X+242,Y-55)
  g.addColorStop(0,'#ffffff');g.addColorStop(1,'#baffff00')
  c.strokeStyle=g;c.lineWidth=2.5;c.beginPath();c.moveTo(X,Y);c.lineTo(X+242,Y-55);c.stroke()
 }
 if(motif==='lightning'){
  // One brief fork in the sky, with no full-screen flash.
  c.globalAlpha=.94*Math.exp(-Math.abs(u-.32)*23)
  c.strokeStyle='#e6faff';c.lineWidth=3
  c.beginPath();c.moveTo(x,0)
  for(let i=1;i<17;i++)c.lineTo(x+75*(noise(index+i)-.5)+i*3,i*17)
  c.stroke()
 }
 c.restore()
}

export function atmosphere(c:Context,s){
 const {motif,t,world,mood}=s
 c.save()
 if(motif==='rain'||motif==='lightning'||(motif==='none'&&mood==='dark'&&world==='city')){
  c.lineWidth=1.2;c.strokeStyle='#c6eeff65';c.beginPath()
  for(const p of particles){
   const z=.35+p.z
   const x=wrap(p.x*1360-t*144*z,1360)-40,y=wrap(p.y*800+t*945*z,800)-40
   c.moveTo(x,y);c.lineTo(x-4*z,y+26*z)
  }
  c.stroke()
  c.lineWidth=1;c.strokeStyle='#a4e6ff66'
  for(const p of particles.slice(0,32)){
   const phase=wrap(t*1.7+p.phase,1)
   c.globalAlpha=1-phase;c.beginPath();c.ellipse(p.x*1280,530+p.y*190,phase*26,phase*3,0,0,tau);c.stroke()
  }
 }else if(['flowers','wind','snow','fire','hearts'].includes(motif)){
  const fire=motif==='fire',hearts=motif==='hearts',snow=motif==='snow'
  c.fillStyle=fire?'#ffb052':hearts?'#ff94ab':snow?'#fff9ed':motif==='flowers'?'#ffbdc7':'#f6af65'
  if(fire){
   const glow=c.createLinearGradient(0,350,0,710)
   glow.addColorStop(0,'#ff540000');glow.addColorStop(1,'#ff540083')
   c.save();c.fillStyle=glow;c.fillRect(0,350,1280,370);c.restore()
  }
  for(let i=0;i<(hearts?16:fire||snow?158:49);i++){
   const p=particles[i],z=.3+p.z
   const x=wrap(p.x*1400+t*z*(motif==='wind'?240:34)+45*sin(p.phase+t),1400)-60
   const y=wrap(p.y*800+t*z*(fire?-155:hearts?-45:62),800)-40
   c.globalAlpha=(.28+p.z*.58)*(fire?.74+.24*sin(6*t+p.phase):1)
   c.beginPath()
   if(hearts){
    c.moveTo(x,y);c.bezierCurveTo(x-18*z,y-11*z,x-5*z,y-18*z,x,y-10*z)
    c.bezierCurveTo(x+5*z,y-18*z,x+18*z,y-11*z,x,y)
   }else c.ellipse(x,y,z*(snow?2:fire?1.6:7),z*(fire?4:2),snow?0:fire?.2:t+p.phase,0,tau)
   c.fill()
  }
 }
 c.restore()
}
