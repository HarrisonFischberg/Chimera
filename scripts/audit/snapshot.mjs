// Offline production lookup. Keep the private cache outside the web root.
import {discover} from '../../chimera/discover.js'
import {loadVoice} from '../../chimera/synth.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const [dir,lane,count]=process.argv.slice(2)
const unpack=f=>JSON.parse(gunzipSync(readFileSync('chimera/'+f+'.gzdata')))
const rows=unpack('library'), sources=unpack('catalog')
const lyrics=JSON.parse(readFileSync(dir+'/timed.json'))
const files=new Map()
globalThis.fetch=async url=>{
 if(url.startsWith('https://lrclib.net/api/get/'))return Response.json(lyrics[url.split('/').pop()])
 if(url.startsWith('https://'))return new Response(readFileSync(files.get(url)))
 return new Response(readFileSync('chimera/'+url))
}
await loadVoice(true)
const ids=['queen','bird','chop-suey','stairway','time','aerials','always',...rows.flatMap((r,i)=>r[2].length?[i]:[])]
for(let k=+lane;k<ids.length;k+=+count){
 const i=ids[k]
 let song
 if(typeof i==='string')song=unpack(i)
 else{
  const [title,artist,refs,bandRefs]=rows[i]
  files.clear()
  for(const [x,y] of [...refs,...bandRefs]){
   const [,root,paths]=sources[x]
   files.set('https://raw.githubusercontent.com/'+root+'/'+paths[y].split('/').map(encodeURIComponent).join('/'),dir+'/scores/'+x+'_'+y)
  }
  song=await discover({title,artist,refs,bandRefs},()=>{})
 }
 if(process.env.VERIFY){
  if(typeof i==='number'&&rows[i][2][0][6]&&!song.releaseChecked)throw Error('Missed release patch '+i)
  if(typeof i==='number'&&rows[i][2][0][5]&&!song.review?.includes('Checked phrase timing'))throw Error('Missed patch '+i)
  continue
 }
 writeFileSync(dir+'/cache/'+i+'.gz',gzipSync(JSON.stringify(song),{level:1}))
}
