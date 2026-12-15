import * as T from 'three'

export const animals = {
 Deer:['bd7040','fff0cd','leaf'], Fox:['e76225','fff4df','point'],
 Rabbit:['ddd0bd','fff9ee','long'], Bear:['85432a','dba678','round'],
 Panda:['fff9e9','ffffff','round'], Koala:['989fad','eee6de','fluff'],
 Cat:['db904d','fff1d5','point'], Dog:['d69a54','ffe3bb','drop'],
 Wolf:['85899a','eee9da','point'], Lion:['e9a651','ffe1a7','round'],
 Tiger:['f58632','fff3de','round'], Cow:['fffaf0','ecaca1','leaf'],
 Pig:['f3a5a2','e88f93','point'], Horse:['8d492f','c58e6f','leaf'],
 Sheep:['fff8dd','d9b5a0','drop'], Goat:['e9d4ac','fff6df','leaf'],
 Giraffe:['ffc65d','ffe2ab','leaf'], Raccoon:['838696','f1ede3','round'],
 Mouse:['a9a6b1','ffe1da','fluff'], Otter:['946347','e3bc94','small']
}
export const singers = ['Ada','Basil','Cleo','Dante','Elise','Finn','Gia','Hugo','Ivy','Jules','Kira','Leon','Mina','Nico','Opal','Pax','Rosa','Sol','Tess','Wes']
const black='20161d', white='fff9ef', cocoa='563229'
const sphere=new T.SphereGeometry(1,24,16)
const materials = new Map()
function paint(color){
 if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color:'#'+color,roughness:color===black?.22:.78}))
 return materials.get(color)
}
function add(parent,obj,x,y,z){
 parent.add(obj);obj.position.set(x,y,z);return obj
}
function oval(parent,c,x,y,z,w,h=w,d=w){
 const a=add(parent,new T.Mesh(sphere,paint(c)),x,y,z)
 a.scale.set(w,h,d);return a
}
function rod(parent,c,a,b,r,end=r){
 const start=new T.Vector3(...a),delta=new T.Vector3(...b).sub(start)
 const obj=add(parent,new T.Mesh(new T.CylinderGeometry(end,r,delta.length(),16),paint(c)),...start)
 obj.position.addScaledVector(delta,.5)
 obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
 oval(parent,c,...b,end)
 return obj
}
export function portrait(name){
 const root=new T.Group(), head=add(root,new T.Group(),0,0,0), eyes=[]
 const index=singers.indexOf(name), human=index>=0
 const skin=['f1b68c','8b5040','bd7751','693b32','f4c6a1'][index%5]
 const hair=['39232a','261c23','b24e2b','e8ba6b','533d61','ded3c0','623526'][index%7]
 const coat=['166f72','bb4031','603b87','234372','ce7c24','243531'][index%6]
 const [fur,cream,ear]=animals[name]||[skin,skin,'small']
 const is=(...names)=>names.includes(name)
 const dark=is('Panda','Cow','Dog')?black:is('Deer','Fox','Giraffe','Horse')?cocoa:fur
 const tall=is('Rabbit','Deer','Goat','Giraffe')
 const y=tall?-.26:.04
 head.position.y=y
 oval(root,human?coat:fur,0,y-1.64,0,human?1.24:.93,1.23,.75)
 oval(root,cream,0,y-1.18,.34,human?.37:.58,.91,human?.31:.46)
 if(human){
  oval(root,coat,0,y-1.79,.52,1.11,.79,.46)
  oval(head,hair,0,.28,-.15,1.06,1.04,.94)
  for(let k=0;k<10;k++){
   const angle=.32+k*.275
   oval(head,hair,.88*Math.cos(angle),.37+.58*Math.sin(angle),.38+.16*Math.sin(angle),
    .235+.07*(index%3),.22+.08*(index%4),.34)
  }
  if(index%3===0) for(const s of [-1,1])oval(head,hair,s*.9,-.22,-.12,.34,1,.53)
 }
 if(is('Lion','Sheep'))for(let i=0;i<18;i++)
  oval(head,name==='Lion'?'9d4323':white,Math.sin(i*.349)*.98,Math.cos(i*.349)*.95,.02,.41)
 oval(head,fur,0,0,0,1,.99,.86)
 if(is('Horse','Giraffe')) for(let k=0;k<5;k++)oval(head,cocoa,0,.94,.35-k*.19,.19,.24,.18)
 for(const s of [-1,1]){
  if(name==='Deer'){
   const branch=(a,b,r)=>rod(head,'835130',[s*a[0],a[1],0],[s*b[0],b[1],.01],r,r*.55)
   branch([.48,.73],[.91,1.32],.11);branch([.91,1.32],[1.16,1.93],.08)
   branch([.91,1.32],[1.39,1.52],.073);branch([1.39,1.52],[1.49,1.8],.05)
   branch([.73,1.1],[.63,1.59],.068)
  }
  if(is('Goat','Giraffe','Cow')){
   const tip=name==='Cow'?1.17:1.64
   rod(head,name==='Giraffe'?fur:'e4c397',[s*.48,.7,0],[s*.75,tip,0],.16,.046)
   if(name==='Giraffe')oval(head,cocoa,s*.75,tip,0,.155)
  }
  const [x,h,w,l,angle]={
   leaf:[1.02,.69,.24,.56,1.02],point:[.71,.76,.32,.52,.41],
   round:[.8,.71,.34,.36,.4],long:[.57,1.18,.26,.86,.26],
   drop:[.98,.15,.32,.7,-.18],fluff:[.91,.57,.51,.52,.4],
   small:[.94,human?-.03:.47,.2,.25,.3]
  }[ear]
  const e=add(head,new T.Group(),s*x,h,0)
  e.rotation.z=-s*angle
  oval(e,dark,0,0,0,w,l,.23)
  oval(e,human?'d58c73':is('Panda','Dog')?'564044':'efab92',0,0,.125,w*.71,l*.78,.125)
  if(is('Panda','Raccoon')||name==='Dog'&&s<0||name==='Cow'&&s>0)
   oval(head,'342b31',s*.46,.09,.675,.314,.36,.14).rotation.z=s*.45
  if(is('Deer','Giraffe','Tiger','Cat')){
   for(let k=0;k<3;k++)oval(head,is('Deer')?cream:cocoa,s*(.17+k*.16),.69-k*.088,.595+k*.027,
    .052,is('Tiger','Cat')?.18:.065,.05).rotation.z=-s*.46
  }
  const eye=add(head,new T.Group(),s*.416,.095,.817)
  eyes.push(eye)
  oval(eye,black,0,0,0,.112,.158,.087)
  oval(eye,white,-.029,.057,.075,.033)
  oval(eye,white,.039,-.038,.079,.014)
  oval(head,human?hair:cocoa,s*.422,.354,.746,.14,.033,.038).rotation.z=-s*.16
  if(human&&index%4===1)add(head,new T.Mesh(new T.TorusGeometry(.25,.024,10,44),paint(black)),s*.416,.095,.94)
  if(!human&&is('Cat','Tiger','Mouse','Otter'))for(let k=0;k<3;k++)
   rod(head,cocoa,[s*.39,-.29-.07*k,.98],[s*1.14,-.16-.21*k,.9],.009,.004)
 }
 if(human&&index%4===1)rod(head,black,[-.166,.095,.94],[.166,.095,.94],.02)
 const jaw=add(head,new T.Group(),0,-.415,.86)
 if(!human)oval(jaw,cream,0,-.068,0,.343,.176,.218)
 const mouth=add(head,new T.Group(),0,-.398,1.03)
 oval(mouth,'441729',0,0,0,.278,.188,.076)
 oval(mouth,'ed7676',0,-.094,.052,.173,.069,.033)
 if(!human){
  for(const s of [-1,1])oval(head,cream,s*.162,-.25,.848,.283,.206,.231)
  if(is('Cow','Pig','Horse')){
   oval(head,cream,0,-.182,.974,.393,.218,.183)
   for(const s of [-1,1])oval(head,cocoa,s*.144,-.18,1.145,.041,.064,.019)
  }else oval(head,is('Rabbit','Mouse','Cat')?'d78180':black,0,-.136,1.042,.17,name==='Koala'?.204:.113,.116)
 }else oval(head,skin,0,-.125,.858,.108,.095,.1)
 return {root,animate(t,v,width=1,blink=false){
  head.rotation.set(.043*Math.sin(3*t)-v*.098,.165*Math.sin(t*1.38),.062*Math.sin(2.6*t))
  head.position.y=y+.03*Math.sin(t*3.8)
  jaw.position.y=-.415-.29*v
  mouth.visible=v>.015
  mouth.scale.set(.79*width,.065+.95*v,1)
  if(!human)mouth.position.z=1.03+Math.max(0,1-width)*.13
  if(human)mouth.position.z=.779-.075*v
  mouth.position.y=-.398-.145*v
  for(const eye of eyes)eye.scale.y=blink?.05:Math.min(1,.04+Math.abs((t+.6)%3.76-1.88)*12)
 }}
}
