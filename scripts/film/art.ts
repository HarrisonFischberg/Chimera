import {drawStreet} from './street'
import {drawLandscape} from './landscape'
import {drawWalker} from './walker'
import {drawCartoonScene,drawCartoonActor} from './cartoon'
import {drawStickScene,drawStickActor} from './stick'
import {drawRetroScene,drawRetroActor} from './retro'

const anime={
 scene:(ctx,frame)=>frame.world==='city'?drawStreet(ctx,frame):drawLandscape(ctx,frame),
 actor:drawWalker
}
const styles={
 anime,
 cartoon:{scene:drawCartoonScene,actor:drawCartoonActor},
 stick:{scene:drawStickScene,actor:drawStickActor},
 retro:{scene:drawRetroScene,actor:drawRetroActor}
}
export function artFor(style:string){
 return Object.hasOwn(styles,style)?styles[style]:anime
}
