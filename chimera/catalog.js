import {unzip} from './synth.js?v=8';
const key=x=>x.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
export const searchKey=s=>key(s.title)+' '+key(s.artist);
const identity=s=>key(s.title)+'|'+key(s.artist.replace(/^the\s+|,?\s+the$/ig,''));
const labels=['Lakh MIDI','SS14 MIDI','MIDI archives'];
let promise;
export async function catalog(side){
 const entries=await (promise??=unzip('library.gzdata?v=19').then(JSON.parse).catch(e=>{promise=null;throw e}));
 const rows=[];
 for(const [title,artist,vocals,band] of entries){
  const refs=side==='B'?band:vocals;
  if(!refs.length)continue;
  const s={title,artist,refs,label:labels[refs[0][0]],vocals,band};
  s.search=searchKey(s);rows.push(s);
 }
 return rows;
}
export function combine(ready,data){
 const seen=new Set(),result=[];
 for(const s of [...ready,...data]){
  const id=identity(s);
  if(seen.has(id))continue;
  seen.add(id);result.push(s);
 }
 return result;
}
export function matches(rows,query){
 const tokens=query.trim().split(/\s+/).map(key).filter(Boolean),exact=key(query);
 if(!tokens.length)return rows;
 const buckets=[[],[],[],[],[]];
 for(const s of rows){
  const text=s.search||searchKey(s);
  if(!tokens.every(t=>text.includes(t)))continue;
  const priority=!s.refs?0:!s.artist?4:text.startsWith(exact+' ')?1:text.startsWith(exact)||text.endsWith(' '+exact)?2:3;
  buckets[priority].push(s);
 }
 return buckets.flat();
}
