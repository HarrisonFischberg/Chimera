import {ensembleStage} from "./ensemble-stage"
import * as T from 'three'
import {initChimera} from './chimera/src/wasm/chimera.ts'
import {decodeTelemetry} from './chimera/src/worklet/telemetry.ts'
export async function stage(canvas,scene,lines,title,artist,bpm,params){
if(params.ensemble)return ensembleStage(canvas,lines,title,artist,bpm,params.ensemble)
const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true}),notes=Array.from({length:16},()=>[])
for(const [t,d,p,v,c,bend] of scene.events){
 const pr=scene.programs[c],id=pr<0?9:pr>=24&&pr<32?2:pr>=32&&pr<40?6:0
 const tuning=id===6?[28,33,38,43]:[40,45,50,55,59,64]
 notes[id].push([t,id===9&&p===35?36:p,d,v,6-Math.max(0,tuning.findLastIndex(n=>p>=n)),bend||[]])
}
notes.forEach(n=>n.sort((a,b)=>a[0]-b[0]))
const jobs=scene.voices.sort((a,b)=>a.t-b.t).map(({t,body,frames})=>({
 t,body,end:t+frames.length/24,track:{indexAt:x=>Math.floor(x*24),message:i=>frames[i]?{
 ...decodeTelemetry(frames[i],new Uint8Array(100)),type:'telemetry',load:0,body:{female:+(body==='female'),child:+(body==='child')}
 }:null}
}))
let expressionSeed=(0x41335249 ^ title.length)>>>0
Math.random=()=>{expressionSeed=(Math.imul(1664525,expressionSeed)+1013904223)>>>0;return expressionSeed/4294967296}
await initChimera('/chimera/voice.wasm')
const {Anatomy3D,REST_ARTIC}=await import('./chimera/src/ui/render/anatomy3d.ts')
const {VoiceModel}=await import('./chimera/src/ui/analysis.ts')
const {Beams,Poly}=await import('./chimera/src/ui/render/beams3d.ts')
const W=1280,H=720,F=24,{sin,cos,PI,max,min,exp}=Math
const clamp=(x)=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const models=['male','female'].map((_,i)=>new VoiceModel({female:i,child:0},48000))
const heads=[0,1,2,3].map(()=>{let h=new Anatomy3D();h.centred=true;h.resize(600,600);return h})
const V=T.Vector3
const image=ctx.createImageData(W,H),pix=image.data
const small=new OffscreenCanvas(160,90),glow=small.getContext('2d',{willReadFrequently:true})
function paint(B,camera,g,x,y,size,gain,tint,dist,w=1){
 camera.updateMatrixWorld();g.updateMatrixWorld()
 const m=new T.Matrix4().set(size/2,0,0,x,0,-size/2/(camera.aspect||1),0,y,0,0,1,0,0,0,0,1).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse).multiply(g.matrixWorld)
 const a=m.elements
 for(const b of B.batches){
  const p=b.pos,c=b.col,k=190*gain*min(1.7,w*b.material.linewidth)
  for(let i=0;i<b.n*6;i+=6){
   const z=a[3]*p[i]+a[7]*p[i+1]+a[11]*p[i+2]+a[15],q=a[3]*p[i+3]+a[7]*p[i+4]+a[11]*p[i+5]+a[15]
   if(z<=.01||q<=.01)continue
   let X=(a[0]*p[i]+a[4]*p[i+1]+a[8]*p[i+2]+a[12])/z,Y=(a[1]*p[i]+a[5]*p[i+1]+a[9]*p[i+2]+a[13])/z
   let dx=(a[0]*p[i+3]+a[4]*p[i+4]+a[8]*p[i+5]+a[12])/q-X,dy=(a[1]*p[i+3]+a[5]*p[i+4]+a[9]*p[i+5]+a[13])/q-Y
   let n=Math.ceil(max(abs(dx),abs(dy)))
   if(!n||n>3000)continue
   dx/=n;dy/=n
   const R=k*c[i]*tint[0],G=k*c[i+1]*tint[1],D=k*c[i+2]*tint[2]
   for(let j=0;j<n;j++,X+=dx,Y+=dy){
    if(X<0||X>=1279||Y<0||Y>=719)continue
    const h=((Y|0)*1280+(X|0))*4,f=X-(X|0),g=Y-(Y|0)
    dot(h,(1-f)*(1-g),R,G,D);dot(h+4,f*(1-g),R,G,D);dot(h+5120,(1-f)*g,R,G,D);dot(h+5124,f*g,R,G,D)
   }
  }
 }
 function dot(i,v,r,g,b){pix[i]+=r*v;pix[i+1]+=g*v;pix[i+2]+=b*v}
}
function line(b,points,color,w=1,alpha=1){b.line(points.flat(),points.length,color,w,{alpha})}
const B=new Beams(),cam=new T.PerspectiveCamera(35,W/H,.1,1200)
const gold='#fbc374',ice='#befdec',red='#ed83fa',white='#fcf6df',blue='#5652cf'
function box(x,y,z,l,h,d,col,alpha=.8,w=1){
 const pts=[[x,y,z],[x+l,y,z],[x+l,y,z+d],[x,y,z+d],[x,y,z]],q=pts.map(([a,b,c])=>[a,b+h,c])
 line(B,pts,col,w,alpha*.54);line(B,q,col,w,alpha)
 for(let i=0;i<4;i++)line(B,[pts[i],q[i]],col,w,alpha*.77)
}
function circ(x,y,z,r,col,w=1,alpha=.8){
 const pts=[];for(let i=0;i<=42;i++)pts.push([x+r*cos(i*PI/21),y,z+r*sin(i*PI/21)])
 line(B,pts,col,w,alpha)
}
function play(t,channels){
 let a={}
 for(let c of channels)for(let [s,p,d] of notes[c]){
 let u=t-s;if(u<-.05)break
 if(u<d+.42)a[p]=max(a[p]||0,smooth((u+.05)*16)*(.74+.26*exp(-7*u))*exp(-max(0,u-d)*12))
 }
 return a
}
function guitar(t,u,mode,side=0,stage=null){
 B.begin()
 let played={},bendBy={},track=notes[2]
 const bass=stage&&!stage.left
 if(bass)track=notes[6]
 const tuning=bass?[28,33,38,43]:[40,45,50,55,59,64]
 for(let [a,p,d,vel,st,bends] of track){
 if(a>t+.02)break
 if(!st||a+d<t-.12)continue
 let j=6-st
 if(bends.length){
 let l=bends[0],r=bends.at(-1),u=clamp((t-a)/d)
 for(let pt of bends)if(pt[0]<=u)l=pt;else{r=pt;break}
 bendBy[j]=.24*(l[1]+(r[1]-l[1])*(u-l[0])/max(.001,r[0]-l[0]))
 }
 played[j]=[p-tuning[j],clamp(1-max(0,t-a-d)*8)]
 }
 const shape=(false?[[1,-2],[-4,-4],[-18,-9],[-26,-11],[-27,-10],[-21,-2],[-20,0],[-21,2],[-27,10],[-26,11],[-18,9],[-4,4],[1,2]]:[[-4,-2.5],[-2,-5],[1,-4],[2,-6],[-1,-8],[-5,-7.8],[-10,-6.6],[-16,-9.3],[-21,-9],[-24,-6],[-25,0],[-24,6],[-21,9],[-16,9.3],[-10,6.6],[-6,7.5],[-3,7],[0,5],[0,4],[-2,3],[-4,2.5]]).map(([x,z])=>new V(x,0,z))
 let path=new T.CatmullRomCurve3(shape,true).getPoints(154)
 for(let i=0;i<7;i++)line(B,path.map(v=>[v.x,-2.3+i*.38,v.z]),i===6?gold:red,i===6?2:1.2,i===6?1:.66)
 for(let j=0;j<path.length;j+=3){let v=path[j];line(B,[[v.x,0,v.z],[v.x,-2.3,v.z]],red,1,.64)}
 for(let k of [.93,.74])line(B,path.map(v=>[(v.x+12)*k-12,.04,v.z*k]),red,1.2,.78)
 box(-5,0,-1.83,32,.45,3.66,ice)
 let fret=f=>-16+43*2**(-f/12)
 for(let f=0;f<=24;f++){
 let x=fret(f);line(B,[[x,.49,-1.8],[x,.49,1.8]],white,1.2,.85)
 if([3,5,7,9,12,15,17,19,21,24].includes(f))circ((x+fret(f-1))/2,.5,0,.22,white,1.55)
 }
 for(let x of [-15,-11.5,-8]){
 box(x-1,0,-2.1,2,.48,4.2,gold)
 for(let j=0;j<tuning.length;j++)circ(x,.52,j*.56-1.4,.17,white)
 }
 for(let [x,z] of [[-19,5],[-16,4.5],[-13,4]])for(let k=0;k<4;k++)circ(x,.22*k,z,.71,gold)
 box(-19,0,-2,2,.6,4,ice);box(-17,.4,-1.92,.6,.4,3.84,white)
 for(let i of [-1,1])line(B,[[27,0,i*1.8],[30,0,i*2.3],[35,0,i*1.45],[36,0,0]],red,2)
 for(let j=0;j<tuning.length;j++){
 let [f,v]=played[j]||[0,0],end=fret(max(0,f)),z=bass?(j-1.5)*.78:(j-2.5)*.55,pts=[]
 for(let k=0;k<=72;k++){let a=k/72;pts.push([-16+(end+16)*a,.75+v*.24*sin(a*PI)*sin(71*t+j),z+a*(bendBy[j]||0)+v*.18*sin(PI*a)*sin(94*t)])}
 line(B,pts,v>.06?gold:ice,1.25+v*1.8,.7+v)
 let x=bass?29+(j%2)*3.5:29+j%3*2.4,sg=j<tuning.length/2?-1:1
 line(B,[[end,.75,z+(bendBy[j]||0)],[27,.75,z],[x,.4,sg*1.16],[x,0,sg*2.85]],white)
 circ(x,.5,sg*1.2,.35,gold);box(x-.4,0,sg*2.85,.8,.34,.5,ice)
 if(v>.05)for(let k=1;k<5;k++)circ(end,.82,z+(bendBy[j]||0),.21+k*.25*v,gold,1.7,v*(1-k*.16))
 }
 if(stage){
  paint(B,liveCam,space(stage.mat),640,360,1280,stage.focus*1.18,stage.left?[1.28,.94,.66]:[.49,1.47,1.46],stage.d,1.01)
  return
 }
 let d=[65,29,33,63][mode]*(1.2-.38*u),a=[.28,-.85,1.05,-.45][mode]+.49*u,el=[1.18,.4,.46,.86][mode]
 const target=new V([1,-12,13+8*sin(t*.69),-4][mode]+u*3,0,0)
 cam.position.copy(target).add(new V(sin(a)*cos(el),sin(el),cos(a)*cos(el)).multiplyScalar(d))
 cam.lookAt(target);cam.rotateZ((side||1)*(-.29+.09*sin(t*.7)));paint(B,cam,B.group,640+side*286,346-side*86,side?686:1280,1.18,side<0?[.58,1.15,1.55]:[1,1,1],d,1.2)
}

function drums(t,u,mode){
 B.begin();let on=play(t,[9])
 for(let [x,y,z,r,h,p] of [[0,-2,0,4,5,36],[-5,1,2,2.9,1.8,38],[5,0,2,3.3,5,41],[-2.5,4,-2,2.4,3,47],[3,4,-2,2.6,3,45],[-9,4,1,3,.42,42],[8,6,-3,4,.56,51],[-7,8,-5,4,.68,49],[4,9,-6,3,.6,57]]){
 let v=max(on[p]||0,p==42?on[46]||0:p==38?on[37]||0:p==41?on[43]||0:p==45?on[48]||0:0),c=p>=49||p==42?gold:ice
 if(p===36){
 for(let j=0;j<11;j++){
 let pts=[];for(let k=0;k<=52;k++){let a=k*PI/26;pts.push([4.5*sin(a),4.5*cos(a)-2,3-j*.66+v*.3])}line(B,pts,j%5?blue:ice,1.55)
 }
 for(let j=0;j<22;j++){let a=j*PI/11;line(B,[[4.5*sin(a),4.5*cos(a)-2,-3.6],[4.5*sin(a),4.5*cos(a)-2,3],[0,-2,2.9-v]],v>.18?red:white,1,.57)}
 continue
 }
 y-=v*.39
 for(let j=0;j<10;j++)circ(x,y-h*j/9,z,r*(h<1?.1+j*.1:1),j==0&&v?white:c,1.36,j%3?.39:.93)
 for(let j=0;j<16;j++){
 let a=j*PI/8,X=x+r*cos(a),Z=z+r*sin(a)
 line(B,[[X,y-h,Z],[h<1?x:X,y,h<1?z:Z]],c,1.2,.68)
 if(h>1)line(B,[[X,y,Z],[x,y-.46*v,z]],white,1,.35+v*.58)
 }
 for(let j=0;j<3;j++){let a=j*PI*2/3;line(B,[[x,y,z],[x,-5,z],[x+2*cos(a),-7,z+2*sin(a)]],blue,1.4)}
 if(v)for(let j=0;j<5;j++)circ(x,y+.14+j*(1-v)*2,z,r*(.35+j*.24),red,2.2,v)
 }
 let a=(mode-1)*1.12+(u-.5)*1.19,d=(mode===2?25:37)-u*6
 cam.position.set(sin(a)*d,18+mode*6,cos(a)*d);cam.lookAt(0,2,0);paint(B,cam,B.group,640,380,1280,1.19,[1,1,1],42,1.25)
}

function piano(t,u,mode){
 B.begin()
 const on=play(t,[0,14]);let x=-26
 for(let p=21;p<=108;p++){
 let black=[1,3,6,8,10].includes(p%12),v=on[p]||0,c=black?blue:ice,z=black?4.7:8.4,y=black?1.05:.38
 let mid=x+(black?0:.5),w=black?.54:.95
 box(mid-w/2,y-.8-v*.33,0,w,.8,z,v>.08?gold:c,v>.08?1:.62,black?1.6:1.05)
 if(v>.04){
 for(let j=0;j<10;j++)line(B,[[mid-w*.46+j*w*.1,y-v*.33,0],[mid-w*.46+j*w*.1,y-v*.33,z]],gold,1.5,v*.7)
 for(let j=0;j<6;j++)line(B,[[mid+.2*sin(j),1,-.9],[mid+sin(j*8+t)*.37,1+v*(1+j*.8),-1]],white,.9,v*.6)
 }
 let end=-6-24*((109-p)/88)**1.65
 for(let j=-1;j<2;j++)line(B,[[mid+j*.1,.13,-1.3],[mid+j*.09+.06*v*sin(t*112),.19+v*.22,end*.53],[mid+j*.1,.13,end]],v>.06?gold:blue,1,.28+v*.78)
 if(!black)x++
 }
 box(-27,-1,-1,54,2,1,gold,.88);box(-27,-1.3,8.5,54,.4,.5,ice)
 for(let a of [-27,26])box(a,-1.2,0,1,2.3,9.1,ice)
 for(let a of [-26,-11,5,25])line(B,[[a,1,-1],[a-1,1,-6-23*((26-a)/52)**1.5]],gold,2,.8)
 for(let i=0;i<4;i++)line(B,[[-27,i*.54,0],[-27,i*.54,-31],[-23,i*.54,-32],[-14,i*.54,-29],[-8,i*.54,-25],[0,i*.54,-19],[8,i*.54,-14],[21,i*.54,-12],[26,i*.54,-10],[27,i*.54,-8],[27,i*.54,0]],ice,1.45)
 for(let x of [-25,25])box(x,-17,5,1,16,1,blue)
 let target=new V(2*sin(t*.48),0,2),d=[30,19,43,24][mode]
 let ang=[-.71,.86,.11,-.29][mode]+.31*(u-.5),el=[.45,.32,.98,1.31][mode]
 cam.position.copy(target).add(new V(sin(ang)*cos(el),sin(el),cos(ang)*cos(el)).multiplyScalar(d*(1.12-.21*u)))
 cam.lookAt(target);paint(B,cam,B.group,640,338,1280,1.06,[1,1,1],d,1.1)
}
const {sqrt,abs,pow,floor}=Math,TAU=2*PI
const lerp=(a,b,u)=>a+(b-a)*u
const carbon='#6042ac',jade='#54f8ec',rust='#ed61ca',ash='#f9fcff',brass='#fdc37a',frost='#a1cbff'
const ortho=new T.OrthographicCamera(0,1280,0,720,.1,200);ortho.position.z=10;ortho.aspect=1280/720
function flat(level=1){paint(B,ortho,B.group,640,360,1280,level,[1,1,1],10)}
function path(b,n,fn,c,w=1,a=1){let pts=[];for(let j=0;j<=n;j++)pts.push(fn(j/n));line(b,pts,c,w,a)}
function rand(i){let x=sin(i*111.78327+.93)*39417.43;return x-floor(x)}
function orbit(x,y,r,start,len,c,w=1,a=.5,stretch=1){
 path(B,96,u=>[x+r*cos(start+len*u),y+r*stretch*sin(start+len*u),0],c,w,a)
}
function dust(t,k,heat,travel=0){
 B.begin()
 for(let j=1;j<510;j++){
  const z=(rand(j+120)+.007*t+travel*.18)%1,theta=rand(91+j)*TAU+.014*t
  let l=(.1+z*z*1.43)*638,x=640+l*cos(theta)*1.28,y=305+l*sin(theta)
  if(x<0||x>1280||y<0||y>720)continue
  let c=j%5==0?brass:j%2?frost:jade,q=.46+.5*sin(j+1.66*t),s=.76+1.2*z+q
  line(B,[[x,y,0],[x+s*(1+heat*2)*cos(theta),y+s*(1+heat*2)*sin(theta),0]],c,.89,.51+.26*q)
  if(j%41==1){line(B,[[x-s*2,y,0],[x+s*2,y,0]],c,.9,.75);line(B,[[x,y-s*2,0],[x,y+s*2,0]],ash,1)}
 }
 flat(k)
}
function eclipse(t,x,y,r,e,amount,gain){
 B.begin()
 const theta=.078*t
 for(let j=0;j<8;j++)orbit(x,y,r*(1+j*.012),theta+j*.45,j===0?TAU:3.6+j*.21,j==0?ash:j<4?brass:rust,j==0?2:1.16,j==0?.82:.56-j*.038)
 for(let j=0;j<38;j++){
  let v=(j+.5)/38*1.97-.985,q=sqrt(1-v*v)*r
  let c=Math.abs(v)>.65?red:rust
  line(B,[[x-q,y+v*r,0],[x+q,y+v*r,0]],c,1.14,amount*(.52+.43*v))
 }
 for(let j=0;j<205;j++){
  const a=TAU*j/205+theta*.77,jt=(.15+.85*rand(j))*max(0,.4+.6*sin(a*2-t*.71))*(.38+e*.85),l=r*(1.05+.12*jt)
  line(B,[[x+r*cos(a),y+r*sin(a),0],[x+l*cos(a),y+l*sin(a),0]],j%5?rust:brass,.87,.41+.34*jt)
 }
 for(let j=0;j<3;j++)orbit(x,y,r*(1.21+j*.035),j*2.03-theta*1.9,.74+j*.39,ice,.94,.27)
 flat(gain)
}
function aerial(t,x,y,size,e,gain,hot,job){
 B.begin()
 let c=hot?rust:jade
 let wave=job?.track.message(job.track.indexAt(t-job.t))?.t.glottalFlow
 for(let j=0;j<6;j++){
  let angle=(j%2?-.19:.13)*t+1.76*j,r=size*(.96+.035*j+e*.022)
  orbit(x,y,r,angle,j==1?5.87:2.51+j*.24,j===1?c:j%2?carbon:brass,1.4,j==1?.74:.41)
 }
 for(let j=0;j<192;j++){
  let a=TAU*j/192-.039*t,r=size*1.15
  let v=(wave?Math.tanh(Math.abs(wave[Math.round(j*(wave.length-1)/191)])*5):0)
  let r1=r+size*(.018+.15*v+(j%8==0?.042:0))*(1+e*.18)
  line(B,[[x+r*cos(a),y+r*sin(a),0],[x+r1*cos(a),y+r1*sin(a),0]],j%8==0?ash:c,1.13,.58)
 }
 flat(gain)
}
function current(t,job,e,amount,hot=false){
 const flow=job?.track.message(job.track.indexAt(t-job.t))?.t.glottalFlow
 B.begin()
 for(let j=0;j<19;j++){
  const k=j/18-.5
  path(B,175,u=>{
   const phase=u*TAU,dy=k*165,v=phase*1.54+t*.51+k*1.47
   const y=380+dy*sin(v*.81)+sin(v)*91+sin(phase*3.05-t*.57+k)*31
   let d=(flow?Math.tanh(flow[floor(u*(flow.length-1))]*6):sin(phase*15+t)*e)*32
   return [u*1280,y+d*(.78+.55*k),0]
  },j==9?ash:j%5===0?hot?gold:jade:hot?rust:blue,j==9?1.25:.91,.44)
 }
 flat(amount)
}
function costume(h,k,t,e,other){
 const b=h.beams,cl=other?brass:jade,cm=other?rust:blue
 // Each lock is rooted on the scalp, with separate swept tips and inset wire strands.
 for(let j=0;j<63;j++){
  const angle=TAU*j/63,back=.5-.5*cos(angle),a=sin(angle),w=rand(j+18)
  let tail=other?5.3+4.4*w:7.2+6.4*w
  path(b,27,u=>{
   let arc=u*1.64,rr=sin(arc),s=sin(t*.9+j*.71+u*4)
   let x=-2.55+(10.55*cos(angle+.32*(1-u))*rr)-back*pow(u,3)*(other?3.2:6.8+w*3.5)-1.42*(1-u)
   let y=25.3-8.43*(1-cos(arc))+.5*w+(other?3.7:1.8)*sin(PI*u)-back*tail*pow(u,3.6)
   let z=8.81*sin(angle+.32*(1-u))*rr
   if(!other){x+=.73*s*back*u;y+=.67*a*sin(u*9+j)*u;z+=1.14*back*sin(t*1.32+u*9+j*.84)*u}
   else {y+=1.53*sin(7*angle+u*7)*sin(PI*u);z+=a*.72*u}
   return [k*x,k*y,k*z]
  },j%6===1?cl:j%7===0?brass:cm,j%6===1?1.53:1.01,j%6===1?.92:.61)
 }
 // Articulated ear receivers, with a cable sweeping down from each cup.
 for(let side of [-1,1]){
  let z=side*9.54
  for(let j=0;j<6;j++)path(b,44,u=>{
   let a=u*TAU,r=1.42+j*.335
   return [(-3.14+r*cos(a))*k,(8.66+r*sin(a))*k,(z+side*.18*(6-j))*k]
  },j===5?ash:j%2?cl:brass,1.32,.87)
  for(let j=0;j<19;j++){
   const a=TAU*j/19
   line(b,[1.25,2.49+e*rand(j)*.47].map(r=>[(-3.14+cos(a)*r)*k,(8.66+sin(a)*r)*k,(z+1.18*side)*k]),cm,1,.73)
  }
  for(let j=0;j<3;j++)path(b,26,u=>[k*(-4-6*sin(u*PI)+2*u+j*.36),k*(5.61-18*u),k*(z+side*(j*.41+1.52*sin(t*.77+u*2)*u))],j==1?cl:brass,1.24,.78)
  if(other)for(let j=0;j<3;j++){
   let x=-4.3+j*1.73
   line(b,[[x*k,10*k,z*k],[x*k,(17.4+j*2.7)*k,z*1.18*k]],cl,1.56)
  }
 }
 // Concentric collar, vents and segmented shoulders.
 function shoulder(u,a){
  let r=5.41+u*u*(14+1.77*cos(4*a))
  return [k*(r*cos(a)-1.77),k*(-4.6-10.7*u-(1.7+4*u)*cos(a)+.62*sin(6*a)*u),k*r*1.24*sin(a)]
 }
 for(let i=0;i<22;i++)path(b,68,q=>shoulder(i/21,TAU*q),i<=2?ash:i%5===0?cl:cm,i<3?1.41:1.01,i<3?.87:.54)
 for(let j=0;j<54;j++)path(b,14,q=>shoulder(q,TAU*j/54),j%4?cm:cl,1.09,j%4?.47:.82)
}
function sing(t,job,x,y,size,az,el,gain,e,other=false){
 const h=heads[+other],model=models[+(job?.body==='female')],k=model.tract.scale,camera=h.camera
 let tele=job?.track.message(job.track.indexAt(t-job.t))||null
 let art=tele?VoiceModel.articFromArray(tele.t.artic):REST_ARTIC
 let pivot=h.poses(model).target,d=78*k
 el+=.045*sin(1.15*t)-.08*e
 az+=.061*sin(t*1.03)+.058*e
 camera.position.copy(pivot).add(new V(sin(az)*cos(el),sin(el),cos(az)*cos(el)).multiplyScalar(d))
 camera.lookAt(pivot);camera.rotateZ(.042*sin(1.41*t)-.068*e);camera.updateMatrixWorld()
 h.face.update(tele,1/F)
 h.update(model,model.frame(art),art,tele,{pressure:true,particles:true,grid:false,calipers:false},1/F)
 costume(h,k,t,e,other)
 paint(h.beams,camera,h.headGroup,x,y,size,gain*.97,other?[.73,1.35,1.33]:[1.07,.84,1.47],d,size>730?1.25:1.12)
}
// Stage in local player space. Upper arm and forearm solve against string contacts.
const xyz=(x,y,z)=>new V(x,y,z),M=()=>new T.Matrix4()
function space(m){const g=new T.Group();g.matrixAutoUpdate=false;g.matrix.copy(m);g.matrixWorldNeedsUpdate=true;return g}
function beam(pts,c,w=1,a=.8){line(B,pts.map(p=>p.toArray()),c,w,a)}
function skin(rows,c,opacity=.7,num=20,seams=6){
 let edges=Array.from({length:num},()=>[])
 for(let i=0;i<rows.length;i++){
 let [p,r,h]=rows[i],axis=rows[min(rows.length-1,i+1)][0].clone().sub(rows[max(0,i-1)][0]).normalize()
 let X=xyz(0,0,1).cross(axis).normalize(),Z=axis.clone().cross(X).normalize(),loop=[]
 for(let j=0;j<num;j++){let a=j*2*PI/num,v=p.clone().addScaledVector(X,cos(a)*r).addScaledVector(Z,sin(a)*h);loop.push(v);edges[j].push(v)}
 beam([...loop,loop[0]],c,i==0||i==rows.length-1?1.5:1,opacity)
 }
 for(let j=0;j<seams;j++)beam(edges[Math.floor(num*j/seams)],c,1.2,opacity)
}
function tube(a,b,r,h,c,alpha=.74,n=6){
 skin(Array.from({length:n},(_,i)=>{let f=i/(n-1),w=r*(1-f)+h*f+.012*sin(PI*f);return [a.clone().lerp(b,f),w,w*.93]}),c,alpha,14,6)
}
function playState(t,id){
 let A=notes[id],i=0
 while(i<A.length-1&&A[i+1][0]<=t)i++
 let [start,p,d,vel,s,b]=A[i],age=max(0,t-start)
 let fret=([a,p,d,v,s])=>-16+43*2**(-(p-(id===6?[0,0,0,43,38,33,28]:[0,64,59,55,50,45,40])[s])/12)
 let l=fret(A[max(0,i-1)]),r=fret(A[i]),q=smooth((age+.026)/.069)
 let bend=0
 for(let k=1;k<b.length;k++){let [u,z]=b[k-1],[v,y]=b[k];bend=z+(y-z)*clamp((age/d-u)/max(.01,v-u));if(age/d<=v)break}
 return {x:l*(1-q)+r*q,z:(3.5-s)*.55+.24*bend,pulse:exp(-age*13),pluck:sin(min(1,age/.108)*PI)*(i%2?1:-1),fret:r}
}
const liveCam=new T.PerspectiveCamera(33,16/9,.05,100)
function player(t,side,pose,d,focus){
 let left=side<0,id=left?(2):6,hit=playState(t,id),A=left?'#ed61ca':'#54f8ec',C=left?'#ffcb76':'#b0f7ff',denim=left?'#c96b39':'#317b95'
 let kicks=notes[9],b=0
 while(b<kicks.length-1&&kicks[b+1][0]<=t)b++
 let phase=side+(b+(t-kicks[b][0])*2)*.005+t*.52,beat=sin(phase),groove=sin(phase*2)
 let drive=0
 for(let j=b;j>0&&t-kicks[j][0]<.37;j--)if(kicks[j][1]===36||kicks[j][1]===38)drive=max(drive,exp(-9*(t-kicks[j][0])))
 groove=groove*.68-.9*drive;let back=pose===1,parallel=pose===2
 let inward=-side,place=back?-side:side
 let offset=back?.579:parallel?1.29:1.65
 let yaw=back?.47:parallel?(left?.27:PI-.29):.51+.09*sin(phase*.33)
 let base=M().makeTranslation(place*offset,0,parallel?-side*.48:side*.14).multiply(M().makeRotationY(inward*yaw)).multiply(M().makeScale(inward,1,1))
 let lean=(back?.054:.148)+.088*beat,hip=xyz(.075*beat,1.84+.043*groove,0),neck=hip.clone().add(xyz(lean,1.17,.04+.13*beat))
 let origin=hip.clone().add(xyz(.32,.06+.048*beat,.49)),tilt=(back?.55:parallel?.33:left?.37:.54)+.095*drive+.094*sin(phase*.57)+.035*groove
 let instrument=M().makeTranslation(...origin.toArray()).multiply(M().makeRotationZ(tilt)).multiply(M().makeRotationX(PI/2)).multiply(M().makeScale(.045,.045,.045))
 let G=(x,y,z)=>xyz(x,y,z).applyMatrix4(instrument)
 B.begin()
 for(let sg of [-1,1]){
 let a=hip.clone().add(xyz(sg*.231,-.04,0)),b=xyz(sg*(.44+.06*beat),.99,.17+.125*sg+.072*groove),c=xyz(sg*(back?(sg>0?.82:.31):.65),.16,sg*.23)
 tube(a,b,.224,.151,denim,.7,10);tube(b,c,.155,.214,denim,.65,9)
 tube(c.clone().add(xyz(0,.086,0)),c.clone().add(xyz(sg*.06,-.092,.39)),.163,.108,C,.7,6)
 for(let i=0;i<3;i++)tube(c.clone().add(xyz(0,.04*i,0)),c.clone().add(xyz(0,.04*i+.021,0)),.22,.22,A,.72,2)
 }
 skin([[hip.clone().add(xyz(0,-.17,0)),.37,.25],[hip,.433,.27],[hip.clone().lerp(neck,.23),.38,.24],[hip.clone().lerp(neck,.52),.432,.277],[hip.clone().lerp(neck,.81),.532,.273],[neck.clone().add(xyz(0,-.05,0)),.48,.214],[neck,.22,.19]],A,.74,26,14)
 for(let k=0;k<4;k++)tube(hip.clone().add(xyz(0,k*.027,0)),hip.clone().add(xyz(0,k*.027+.01,0)),.428,.428,C,.44,2)
 for(let sg of [-1,1]){
 let a=neck.clone().add(xyz(sg*.19,0,.1))
 beam([a,neck.clone().add(xyz(sg*.34,-.27,.25)),neck.clone().add(xyz(sg*.16,-.22,.27)),neck.clone().add(xyz(0,-.5,.31)),a],C,1.7)
 for(let k=0;k<6;k++){let p=neck.clone().add(xyz(sg*(.09+.068*k),-.34,.306));beam([p,p.clone().add(xyz(.045*beat,-.132-.062*sin(k),0))],C,1.2,.67)}
 }
 for(let k=0;k<5;k++)beam([G(-20+k*.6,0,-4),neck.clone().add(xyz(.21+k*.026,0,.23)),neck.clone().add(xyz(.22+k*.025,.023,-.215)),G(-3,0,-2)],C,1.22,.75)
 for(let edge of [-1,1]){
 let q=G(-18,0,6.9),p=[q]
 for(let j=1;j<=40;j++){let f=j/40;p.push(xyz(q.x-.34*sin(f*PI*1.4)-f*.3+.025*edge,q.y*(1-f)**2+.02,q.z-.96*f+.075*sin(j*2)))}
 beam(p,C,1.35,.78)
 }
 let headPos=neck.clone().add(xyz(.07+.056*beat,.057,.069))
 tube(neck.clone().add(xyz(0,-.095,0)),headPos.clone().add(xyz(0,.22,0)),.152,.158,C,.61)
 for(let sg of [-1,1]){
 let pick=sg<0
 let shoulder=neck.clone().add(xyz(sg*.49,-.11,0)),wrist=pick?G(-13.4,2.2,-1.64+hit.pluck*1.52):G(hit.x+1.37,.1,3.46)
 let mid=shoulder.clone().lerp(wrist,.51),dir=wrist.clone().sub(shoulder).normalize(),axis=pick?xyz(-1.1,-.12,.13):xyz(.51,-1,-.17)
 axis.addScaledVector(dir,-axis.dot(dir)).normalize()
 let elbow=mid.addScaledVector(axis,Math.sqrt(max(.028,.378-shoulder.distanceToSquared(wrist)*.25)))
 tube(shoulder,elbow,.175,.122,A,.72,9)
 tube(elbow,wrist,.118,.072,C,.74,7)
 tube(elbow.clone().lerp(wrist,.82),wrist,.096,.089,A,.99,4)
 let palm=pick?G(-11.8,2,hit.pluck*1.76):G(hit.x+.66,1.44,2.16)
 tube(wrist,palm,.088,.095,C,.96,4)
 for(let j=0;j<5;j++){
 let x=hit.x+(j-1)*.79
 let kn=pick?G(-11.5+j*.51,2.22,hit.pluck*1.73+j*.26):G(x,2.05,1.79)
 let end=pick?G(-10.4+j*.33,1.03,hit.z+hit.pluck*1.64+j*.28):G(x,j==1?.78:1.36,hit.z+.18*Math.abs(j-1))
 if(j==4&&!pick){kn=G(hit.x+2,-1,-.98);end=G(hit.x+1.33,.5,-1.93)}
 beam([palm,kn,kn.clone().lerp(end,.61).add(xyz(0,.015,.037)),end],white,2.32,1)
 }
 }
 paint(B,liveCam,space(base),640,360,1280,focus*.88,[1,1,1],d,1.15)
 let H=heads[left?2:3],model=models[0]
 if(!H.readyStage){
 H.update(model,model.frame(REST_ARTIC),REST_ARTIC,null,{pressure:false,particles:false,grid:false,calipers:false},1/F)
 costume(H,1,t,0,left)
 H.readyStage=true
 }
 let hm=base.clone().multiply(M().makeTranslation(...headPos.toArray())).multiply(M().makeRotationZ(-.144-.165*beat+.128*hit.pulse)).multiply(M().makeRotationY(-PI/2+.27+.33*cos(phase*.31))).multiply(M().makeScale(.03,.03,.03))
 paint(H.beams,liveCam,space(hm),640,360,1280,.89*focus,left?[1.23,.94,.7]:[.72,1.05,1.24],d,.95)
 guitar(t,0,0,left?1:-1,{mat:base.clone().multiply(instrument),d,focus,left})
}
function duel(t,u,k){
 let pose=[0,0,2,2,1,1,0,2,0,1,2,0][k%12],mode=[0,1,2,3,0,4,2,1,3,2,4,0][k%12]

 let pan=mode===3?1:mode===4?-1:0,d=[8.89,7.13,7.98,5.39,5.52][mode]*(1.05-.105*u),a=[-.26,.42,.17,-.32,.27][mode]+(u-.5)*.63
 if(pose===1)a*=.42;else if(pose===0)a*=.69
 let target=xyz(pan*(pose===1?.72:1.04),[2.03,2.55,2.15,2.51,2.36][mode],0)
 liveCam.position.copy(target).add(xyz(d*sin(a),[.45,-1.57,1.91,-.67,.18][mode]+.53*sin(t*.5),d*cos(a)))
 liveCam.lookAt(target);liveCam.rotateZ(.05*sin(t*.75)+pan*.067)
 B.begin()
 for(let j=0;j<19;j++)line(B,[[-8,-.06,2-j*.64],[8,-.06,2-j*.64]],blue,1,.49-j*.019)
 for(let j=-10;j<=10;j++)line(B,[[j*.69,-.06,2],[j*.69,-.06,-10]],blue,1,.45)
 for(let x of [-3.3,3.3]){
 let c=x<0?red:ice
 for(let j=0;j<5;j++)circ(x*.41,.023,0,1.31+j*.051,c,1.32,.5)
 box(x-1.03,0,-2.18,2.06,2.72,.95,c,.49)
 for(let y of [.61,1.85])for(let j=0;j<5;j++){
 let pts=[];for(let l=0;l<=40;l++){let a=l*PI/20,r=.55-.087*j;pts.push([x+r*cos(a),y+r*sin(a),-1.21])}line(B,pts,c,1.15,.36)
 }
 }
 paint(B,liveCam,B.group,640,360,1280,.76,[1,1,1],d,1)
 player(t,-1,pose,d,pan>0?.86:1);player(t,1,pose,d,pan<0?.86:1)
}

const span=max(2.2,min(6,480/bpm)),shots=[]
const pixels=new Uint32Array(pix.buffer)
return (t,e,duration)=>{
 pixels.fill(0xff090504)
 const k=floor(t/span),u=t/span-k,m=k%4
 if(!shots[k]){
  const start=k*span,stop=start+span
  const active=id=>notes[id].some(([a,,d])=>a<stop&&a+d>start)
  const choices=[0,2,9].filter(active)
  if(active(2)&&active(6)&&notes[9].length)choices.push(3)
  const voice=jobs.some(j=>j.t<stop-.25&&j.end>start+.25)
  shots[k]=voice&&(k%5!==4||!choices.length)?'voice':choices[k%choices.length]??'wave'
 }
 dust(t,.75,e*.14)
 if(shots[k]==='voice'){
  const j=jobs.findLast(j=>j.t<=t&&j.end>t)
  const x=640+sin(k*1.7)*120*cos(u*PI)
  current(t,j,e,.21,m===1)
  aerial(t,x,310,252+12*e,e,.52,m===1,j)
  sing(t,j,x,310,490+165*(m%2?1-u:u),[.45,2.55,1.45,1.94][m]+(u-.5)*.84,.1*cos(t*.65),1,e)
 }else{
  eclipse(t,640,300,196+12*e,e,.6,.48)
  if(shots[k]===0)piano(t,u,m)
  else if(shots[k]===2)guitar(t,u,m)
  else if(shots[k]===3)duel(t,u,k)
  else if(shots[k]===9)drums(t,u,m%3)
  else current(t,null,e,1)
 }
 ctx.putImageData(image,0,0)
 glow.drawImage(canvas,0,0,160,90)
 ctx.globalCompositeOperation='lighter'
 ctx.globalAlpha=.66;ctx.drawImage(small,0,0,W,H)
 ctx.globalCompositeOperation='source-over'
 ctx.globalAlpha=1
 const line=lines.findLast(([a,b])=>t>=a&&t<b)
 const grad=ctx.createLinearGradient(0,515,0,720)
 grad.addColorStop(0,'#02040900');grad.addColorStop(1,'#020409fc')
 ctx.fillStyle=grad;ctx.fillRect(0,515,1280,205)
 ctx.textAlign='center'
 if(line||t<4||duration-t<3){
  ctx.fillStyle=ash;ctx.font='600 38px sans-serif'
  ctx.fillText(line?.[2]||title,640,638,1160)
  ctx.fillStyle=jade;ctx.font='500 17px sans-serif'
  ctx.fillText(line?title:artist,640,679,1050)
 }
 ctx.fillStyle=jade;ctx.fillRect(0,717,1280*t/duration,3)
 if(duration-t<.65){ctx.fillStyle='rgba(0,0,0,'+clamp(1-(duration-t)/.65)+')';ctx.fillRect(0,0,W,H)}
}
}
