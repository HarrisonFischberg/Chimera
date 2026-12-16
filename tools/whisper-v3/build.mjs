import {build} from 'esbuild'
import {copyFile} from 'node:fs/promises'
const out='../../chimera/'
await build({entryPoints:['worker.js'],bundle:true,format:'esm',platform:'browser',minify:true,target:'es2022',
 alias:{'onnxruntime-web':'onnxruntime-web/wasm'},outfile:out+'whisper-v3.js'})
await copyFile('node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm',out+'ort-wasm-simd-threaded.wasm')
await copyFile('node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.mjs',out+'ort-wasm-simd-threaded.mjs')
