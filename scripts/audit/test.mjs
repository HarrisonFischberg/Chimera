// Run from the repository root. Exercise the same selection code used by the UI.
import {catalog,combine,matches} from '../../chimera/catalog.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const read=f=>readFileSync('chimera/'+f)
globalThis.fetch=async f=>new Response(read(f.split('?')[0]))
const data=JSON.parse(gunzipSync(read('verified.gzdata')))
const source=JSON.parse(gunzipSync(read('catalog.gzdata')))
const stats=JSON.parse(readFileSync('scripts/audit/results.json'))
const published=JSON.parse(readFileSync('scripts/audit/library-results.json'))
const built=[["Bohemian Rhapsody","Queen"],["Free Bird","Lynyrd Skynyrd"],["Chop Suey!","System Of A Down"],["Stairway to Heaven","Led Zeppelin"],["Time","Pink Floyd"],["Mahna Mahna","The Muppets (The Muppet Show)"],["Aerials","System Of A Down"],["I Will Always Love You","Whitney Houston"]].map(([title,artist])=>({title,artist}))
for(const side of ['A','B']){
 const rows=await catalog(side)
 assert.equal(rows.length,published[side==='A'?'voice':'band'].published-built.length)
 const unique=combine(built,rows)
 assert.equal(unique.length,rows.length+built.length,'duplicate in '+side)
 assert.equal(combine([...built,...rows],rows).length,unique.length)
 const files=new Set()
 for(const item of rows){
  assert(item.refs.length>0)
  for(const ref of item.refs){
   const [i,n,lrc,channel]=ref
   assert(source[i][2][n])
   assert(!files.has(i+':'+n))
   files.add(i+':'+n)
   if(side==='A'){
    assert(Number.isInteger(lrc)&&lrc>=0)
    assert(channel>=0&&channel<16&&channel!==9)
   }else assert.equal(ref.length,2)
  }
 }
 assert.equal(matches(unique,'Yesterday Beatles').length,1)
 assert.equal(matches(unique,'Yesterday Boyz II Men').length,side==='A'?0:1)
 console.log(side,unique.length,'including bundled songs')
}
assert.equal(data.length,stats.catalogSongs)
