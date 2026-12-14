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
 const world=new T.Scene(),camera=new T.PerspectiveCamera(35,fast?1:16/9,.1,50)
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:fast,preserveDrawingBuffer:true})
 if(!gl)throw Error('Full motion needs WebGL 2. Choose Fast · 720p to use this performer without WebGL.')
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:fast,antialias:true})
 renderer.setSize(canvas.width,canvas.height,false)
 if(!fast){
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
 let open=0,width=1
 return (t,energy)=>{
  const i=Math.round(t*24)*2
  const goal=mouth[i]/255||0
  open+=(goal-open)*(goal>open?.82:.72)
  width+=((goal?.62+.72*mouth[i+1]/255:1)-width)*.65
  const beat=t*bpm*Math.PI/60
  actor.animate(t,open,width)
  actor.root.rotation.y=.085*Math.sin(beat*.25)
  actor.root.position.y=.026*Math.sin(beat)*(.25+energy)
  camera.position.z=6.72+.23*Math.sin(t*.49)
  renderer.render(world,camera)
 }
}
