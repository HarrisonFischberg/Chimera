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
 const mouth:Array<(value:number)=>void>=[]
 scene.traverse((node:any)=>{
  const key=Object.keys(node.morphTargetDictionary||{}).find(k=>/^(jawOpen|mouthOpen|viseme_aa|aa|surprised)$/i.test(k))
  if(key)mouth.push(v=>node.morphTargetInfluences[node.morphTargetDictionary[key]]=v)
 })
 const head=scene.getObjectByName('Head')
 const rest=head?.quaternion.clone()
 return {root,animate(t:number,open:number){
  if(head&&rest)head.quaternion.copy(rest)
  mixer.setTime(t)
  if(head)head.rotateX(-.1*open)
  mouth.forEach(fn=>fn(open))
 }}
}
