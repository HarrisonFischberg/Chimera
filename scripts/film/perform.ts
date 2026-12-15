import {pose} from './mouth'
import {glbActor} from './glb'
import * as T from 'three'
import {portrait} from './portraits.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Bake static parts of each moving joint together to reduce draw calls.
function batch(parent){
 const shapes=[]
 for(const obj of [...parent.children]){
  if(!obj.isMesh){batch(obj);continue}
  const g=obj.geometry.clone()
  obj.updateMatrix()
  g.applyMatrix4(obj.matrix)
  const colors=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)obj.material.color.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  shapes.push(g)
  parent.remove(obj)
 }
 if(shapes.length)parent.add(new T.Mesh(mergeGeometries(shapes),new T.MeshStandardMaterial({vertexColors:true,roughness:.66})))
}
export async function stage(canvas,scene,lines,title,artist,bpm,params){
 const {performer,location}=params
 const fast=params.quality==='bake'
 const layer=params.quality==='layer',transparent=fast||layer
 const aspect=canvas.width/canvas.height
 const world=new T.Scene(),camera=new T.PerspectiveCamera(35,aspect,.1,50)
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:transparent,preserveDrawingBuffer:!layer})
 if(!gl)throw Error('Full motion needs WebGL 2. Choose Fast · 720p to use this performer without WebGL.')
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:transparent,antialias:true})
 renderer.setSize(canvas.width,canvas.height,false)
 if(!transparent){
 const url=['forest','venice','dawn'].includes(location)?location:'forest'
 const response=await fetch('./cast/'+url+'.webp')
 if(!response.ok)throw Error('Could not load the scenery.')
 const image=await createImageBitmap(await response.blob(),{imageOrientation:'flipY'})
 const texture=new T.Texture(image)
 texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
 world.background=texture
 }
 const actor=params.glb?await glbActor(params.glb):portrait(performer)
 if(!params.glb)batch(actor.root)
 if(layer&&params.glb&&!actor.canSing){
  renderer.dispose()
  throw Error('This GLB has no supported jaw or mouth morph. Select the built-in animal or a speaking GLB.')
 }
 world.add(actor.root,new T.HemisphereLight(0xfff7ec,0xffd5bc,1.47))
 for(const [color,power,x,y,z] of [[0xfff3df,2.15,-4,5,4],[0xffd59c,3.8,3,3,-3],[0xc5e3ff,.55,3,1,3]]){
  const lamp=new T.DirectionalLight(color,power)
  lamp.position.set(x,y,z);world.add(lamp)
 }
 const mouth=scene.mouth
 if(fast)return key=>{
  const blink=key>=10,narrow=key>=6&&!blink
  const openness=blink?(key-10)/3:narrow?(key-5)/5:key/5
  actor.animate(0,openness,blink?1:narrow?.68:1.09,blink)
  camera.position.z=6.8
  renderer.render(world,camera)
 }
 const draw=(t,energy)=>{
  const {open,width}=pose(mouth,t)
  const beat=t*bpm*Math.PI/60
  actor.animate(t,open,width)
  actor.root.rotation.y=.085*Math.sin(beat*.25)
  actor.root.position.y=.026*Math.sin(beat)*(.25+energy)
  if(layer){
   const shot=Math.floor(t/5),phase=t/5-shot
   const [angle,range,rise,slide]=[[0,6.35,.1,.14],[-.41,5.65,.25,.14],[.38,6.25,-.18,-.12],[.12,5.25,.14,-.16]][params.angles?.[shot]??shot%4]
   const yaw=angle+slide*(phase-.5)
   const radius=(range+.24*Math.cos(phase*Math.PI))*Math.max(1,.87/aspect)
   camera.position.set(Math.sin(yaw)*radius,rise+.09*Math.sin(t*.45),Math.cos(yaw)*radius)
   camera.lookAt(0,params.glb?0:-.08,0)
  }else camera.position.z=6.72+.23*Math.sin(t*.49)
  renderer.render(world,camera)
 }
 draw.dispose=()=>{
  world.traverse(node=>{
   if(!node.isMesh)return
   node.geometry.dispose()
   for(const m of [node.material].flat()){
    for(const v of Object.values(m))if(v?.isTexture)v.dispose()
    m.dispose()
   }
  })
  renderer.dispose()
  if(layer)renderer.forceContextLoss()
 }
 return draw
}
