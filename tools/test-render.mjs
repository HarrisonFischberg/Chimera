import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
const asset=name=>readFile(new URL('../chimera/'+name,import.meta.url));
const source=JSON.parse(gunzipSync(await asset('mahna.gzdata')));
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
const wire=await run('render',{...params,story:false});
const compact=await run('render',{...params,story:true});
assert.ok(wire.lines.length>=2);
assert.ok(wire.scene.events.length);
assert.deepEqual(wire.scene.programs,a.programs);
assert.ok(wire.scene.voices.some(voice=>voice.frames.length&&voice.frames[0] instanceof Float32Array));
assert.ok(compact.scene.mouth.some(Boolean));
assert.equal(compact.scene.voices.length,0);
assert.deepEqual(wire.lines,compact.lines);
// WASM tiering can introduce single-precision rounding differences.
for(const [i,stem] of wire.audio.entries())for(const [j,channel] of stem.entries()){
 const other=compact.audio[i][j];
 assert.equal(channel.length,other.length);
 assert.ok(channel.every((sample,k)=>Math.abs(sample-other[k])<1e-6));
 assert.ok(channel.some(x=>Math.abs(x)>.001));
}
console.log('Chimera retains full voice and instrument telemetry with matching audio across styles');
