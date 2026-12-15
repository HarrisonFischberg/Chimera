import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

export async function glbActor(bytes:ArrayBuffer){
 const manager=new T.LoadingManager()
 manager.setURLModifier(url=>{
  if(!url.startsWith('blob:')&&!url.startsWith('data:'))throw Error('Use a self-contained GLB.')
  return url
 })
 const {scene,animations}=await new GLTFLoader(manager).parseAsync(bytes,'')
 const root=new T.Group(),bounds=new T.Box3().setFromObject(scene,true)
 const scale=3.35/Math.max(...bounds.getSize(new T.Vector3()).toArray())
 if(!Number.isFinite(scale)||scale<=0)throw Error('Model has no visible geometry.')
 const pivot=new T.Group()
 pivot.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
 pivot.scale.setScalar(scale)
 pivot.add(scene);root.add(pivot)
 const mixer=new T.AnimationMixer(scene)
 const idle=animations.find(c=>/^idle$/i.test(c.name))
 if(idle)mixer.clipAction(idle).play()
 const mouth:Array<(value:number,width:number)=>void>=[]
 let jaw,restJaw
 scene.traverse((node:any)=>{
  if(node.isBone&&/^(jaw|jawbone|lowerjaw|jaw_joint)$/i.test(node.name)){
   jaw=node;restJaw=node.quaternion.clone()
  }
  const shapes=node.morphTargetDictionary||{}
  const key=(re:RegExp)=>Object.keys(shapes).find(k=>re.test(k))
  const open=key(/^(jawOpen|mouthOpen|viseme_aa|aa|surprised)$/i)
  if(!open)return
  const round=key(/^(viseme_ou|viseme_o|ou|oh|mouthPucker)$/i)
  const wide=key(/^(viseme_ee|viseme_e|ee|ih|mouthStretch)$/i)
  mouth.push((v,width)=>{
   const weights=node.morphTargetInfluences
   const o=round?Math.min(1,Math.max(0,(1-width)*2.6)):0
   const e=wide?Math.min(1,Math.max(0,(width-1)*2.6)):0
   weights[shapes[open]]=v*(1-.75*(o+e))
   if(round)weights[shapes[round]]=v*o
   if(wide)weights[shapes[wide]]=v*e
  })
 })
 const head=scene.getObjectByName('Head')
 const rest=head?.quaternion.clone()
 return {root,canSing:!!jaw||mouth.length>0,animate(t:number,open:number,width=1){
  if(head&&rest)head.quaternion.copy(rest)
  mixer.setTime(t)
  if(head)head.rotateX(-.1*open)
  if(jaw)jaw.quaternion.copy(restJaw)
  if(jaw&&!mouth.length)jaw.rotateX(open*.34)
  mouth.forEach(fn=>fn(open,width))
 }}
}
