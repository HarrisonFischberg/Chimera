import assert from 'node:assert/strict';
import {mix} from '../chimera/stem-mixer.js';

function buffer(...channels){
 const length=channels[0].length;
 return {length,duration:length/48000,numberOfChannels:channels.length,getChannelData:c=>channels[c]};
}
let allocations=0;
globalThis.OfflineAudioContext=class{
 decodeAudioData(track){return track}
 createBuffer(count,length){
  allocations++;
  return buffer(...Array.from({length:count},()=>new Float32Array(length)));
 }
};
const track=(...channels)=>buffer(...channels.map(samples=>Float32Array.from(samples)));
const run=(...tracks)=>mix(tracks.map(t=>({name:'stem',size:1,arrayBuffer:()=>t})),()=>{});

const first=track([1,0,-2],[0,1,0]);
const {sum,gain}=await run(first,track([0.5,-1]));
assert.equal(allocations,0);
assert.equal(sum,first);
assert.deepEqual([...sum.getChannelData(0)],[1.5,-1,-2]);
assert.deepEqual([...sum.getChannelData(1)],[0.5,0,0]);
assert.equal(gain,50);

const mono=await run(track([0.5]),track([-0.25,1],[0.25,1]));
assert.equal(allocations,1);
assert.deepEqual([...mono.sum.getChannelData(0)],[0.25]);
assert.deepEqual([...mono.sum.getChannelData(1)],[0.75]);
assert.equal(mono.gain,100);
assert.equal((await run(track([4],[0]))).gain,25);
await assert.rejects(run(track([1]),buffer(new Float32Array(3000))),/same duration/);
