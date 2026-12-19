import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {arrange} from '../chimera/arrange.js';
import {activeRoles,castBand,castLines} from '../chimera/ensemble.js';

const asset=name=>readFile(new URL('../chimera/'+name,import.meta.url));
const source=JSON.parse(gunzipSync(await asset('mahna.gzdata')));
const singers=['Deer','Fox'];
const players={guitar:{name:'Bear',program:30},keys:{name:'Tiger',program:null},drums:{name:'Lion',program:-2}};
const programs=[25,4,-1,33,48];
const events=programs.map((_,i)=>[1,.5,60,80,i]);
assert.deepEqual(activeRoles(programs,events),['guitar','bass','keys','drums']);
const backing=castBand(programs,events,players);
assert.deepEqual(backing.programs,[30,4,-1,33,48]);
assert.equal(programs[0],25);
assert.deepEqual(backing.events.map(e=>e[4]),[0,1,3,4]);
assert.ok(backing.events[0][3]<80&&backing.events[1][3]>80);
assert.equal(events[0][3],80);
assert.throws(()=>castBand(programs,events,{keys:{name:'Deer',program:30}}));

const {lyricTakes,lines}=arrange({...source,voices:source.voices.slice().reverse()},source,true,1);
assert.equal(lyricTakes.length,lines.length);
for(const [i,[t,,,score]] of lyricTakes.entries())assert.ok(Math.abs(t+score.t0-lines[i][0])<1e-6);
const parts=['a','b','both','harmony'];
const phrase=[0,'male','lead',{notes:[[60,.4],[0,.1],[64,.3]],curve:[[0,255]]}];
const duet=castLines(parts.map(()=>phrase),{singers,parts},0);
assert.deepEqual(duet.map(t=>t[1]),['female','male','female','male','female','male']);
assert.deepEqual(duet[5][3].notes,[[57,.4],[0,.1],[60,.3]]);
assert.equal(duet[5][3].curve,undefined);
assert.deepEqual(duet[4][3].curve,[[0,255]]);
assert.throws(()=>castLines([phrase],{singers,parts},0));

// Exercise the real worker path and WASM engines on a short score.
globalThis.self=globalThis;
globalThis.fetch=async name=>new Response(await asset(name));
await import('../chimera/render.js');
async function run(type,params){
 let response;
 globalThis.postMessage=message=>{response=message};
 await self.onmessage({data:{type,params}});
 assert.ok(response.result,response.error);
 return response.result;
}
const a={...source,id:'fixture',start:22,end:36};
const params={a,b:a,speed:100,whole:true};
const plan=await run('ensemblePlan',params);
assert.ok(plan.lines.length>=2);
const ensemble={singers,parts:plan.lines.map((_,i)=>parts[i%4]),players};
const mix=await run('render',{...params,ensemble});
assert.deepEqual(mix.lines,plan.lines);
assert.ok(mix.scene.mouth.some(Boolean));
for(const stem of mix.audio)for(const channel of stem){
 assert.ok(channel.every(Number.isFinite));
 assert.ok(channel.some(x=>Math.abs(x)>.001));
}
ensemble.players=Object.fromEntries(plan.roles.map(role=>[role,{name:'Fox',program:-2}]));
a.programs=a.programs.map(p=>p===71||p===11?0:p);
const muted=await run('render',{...params,ensemble});
assert.ok(muted.audio[1].every(channel=>!channel.some(Boolean)));
console.log('Duet and band render checks passed');
