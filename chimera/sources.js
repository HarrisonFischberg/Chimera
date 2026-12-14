// Only fetch a score after its filename matches. No search terms go to GitHub.
import {unzip} from './synth.js?v=8';
export const ascii=x=>x.normalize('NFKD').replace(/[^\x00-\x7F]/g,'');
export const words=x=>ascii(x).toLowerCase().match(/[a-z0-9]+/g)||[];
export const norm=x=>words(x).join('');
const clean=x=>x.replace(/\s*(?:[-–—]\s*(?:remaster|radio edit|album version|live at).*|[([](?:feat\.?|ft\.?|remaster|live|official|.*?version|\d{4} remaster).*?[)\]])\s*$/i,'').trim()||x;
const performer=x=>norm(x.replace(/^the\s+|,\s*the$/ig,'').replace(/\s+(?:feat\.?|ft\.?|featuring)\s+.*/i,''));
export async function indexed(title,artist){
 const data=JSON.parse(await unzip('catalog.gzdata'));
 const who=performer(artist),goal=norm(clean(title));
 if(!who||!goal)return [];
 return data.flatMap(([label,root,files])=>{
  const matches=[];
  for(const path of files){
   const parts=path.split('/'),base=parts.pop().replace(/(?:\.\d+)?\.(mid|midi|kar)$/i,'').replaceAll('_',' ');
   const file=norm(base);
   if(!file.includes(goal))continue;
   const folder=performer((parts.pop()||'').replaceAll('_',' '));
   const explicit=folder===who||file===who+goal||file===goal+who;
   if(!explicit&&!(file===goal&&goal.length>=6)&&!(file.includes(who)&&who.length>=3))continue;
   const rank=(explicit?0:60)+(file===goal?0:Math.min(35,file.length-goal.length));
   matches.push({name:path.split('/').slice(-2).join('/').slice(-180),rank,source:label,
    url:'https://raw.githubusercontent.com/'+root+'/'+path.split('/').map(encodeURIComponent).join('/')});
  }
  return matches.sort((a,b)=>a.rank-b.rank||a.name.length-b.name.length).slice(0,4);
 });
}
export async function bitmidi(title,artist,read){
 const goal=norm(clean(title)),who=performer(artist),found=new Map();
 const queries=[artist+' '+clean(title),clean(title)];
 for(const q of queries){
  const {result}=await (await read('https://bitmidi.com/api/midi/search?'+new URLSearchParams({q}))).json();
  for(const {name,id} of result.results){
   if(!Number.isSafeInteger(id)||id<=0||typeof name!=='string'||name.length>184)continue;
   const file=norm(name.replace(/\.mid$/i,''));
   if(!file.includes(goal))continue;
   const rest=file.replace(goal,'');
   if(rest&&!/^\d+$/.test(rest)&&!file.includes(who)&&!words(artist).some(w=>w.length>2&&w!=='the'&&file.includes(w)))continue;
   found.set(id,{name,source:'BitMidi '+id,rank:file.includes(who)?5:50,url:'https://bitmidi.com/uploads/'+id+'.mid'});
  }
  if(found.size)break;
 }
 return [...found.values()].sort((a,b)=>a.rank-b.rank||a.name.length-b.name.length).slice(0,4);
}
export function parseLrc(text){
 const rows=[],offset=Number(text.match(/\[offset:([+-]?\d+)\]/i)?.[1]||0)/1000;
 for(const line of text.split(/\r?\n/)){
  const value=line.replace(/\[[^\]]*\]|<\d+:\d+(?:\.\d+)?>/g,'').trim().slice(0,190);
  if(!/[a-z]/i.test(value))continue;
  for(const [,m,s] of line.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)){
   const t=Number(m)*60+Number(s)-offset;
   if(t>=0&&t<=930)rows.push([t,value]);
  }
 }
 return rows.sort((a,b)=>a[0]-b[0]).filter(([t],i,a)=>!i||a[i-1][0]!==t);
}
export async function lyrics(title,artist,read){
 const options=[],who=performer(artist),goal=norm(clean(title));
 for(const query of [{track_name:clean(title),artist_name:artist},{q:clean(title)+' '+artist.replace(/^the\s+|\s+feat\..*$/ig,'')}]){
  const list=await (await read('https://lrclib.net/api/search?'+new URLSearchParams(query))).json();
  for(const row of list){
   if(!row.syncedLyrics||!row.duration||!row.artistName||!row.trackName)continue;
   if(!performer(row.artistName).includes(who)||norm(clean(row.trackName))!==goal)continue;
   const lines=parseLrc(row.syncedLyrics);
   if(lines.length>=3&&lines.length<=200&&row.duration>18&&row.duration<=900)
    options.push({duration:row.duration,lines,source:'LRCLIB '+Number(row.id)});
  }
  if(options.length)break;
 }
 return options;
}
export function embeddedLyrics(parts,time){
 const versions=[];
 for(const part of parts){
  const rows=[];
  let value='',at=0,onsets=[];
  function flush(){
   const text=value.replace(/-\s*/g,'').trim();
   if(/[a-z]/i.test(text)&&(!rows.length||at>rows.at(-1)[0]))rows.push([at,text.slice(0,190),onsets]);
   value='';onsets=[];
  }
  for(const m of part){
   if(!['lyrics','text'].includes(m.type)||m.text.startsWith('@'))continue;
   const t=time(m.beat);
   for(const token of m.text.split(/([/\\\r\n])/)){
    if(!token)continue;
    if(/^[\/\\\r\n]$/.test(token)){flush();continue}
    if(value.length>90||value&&t-at>9)flush();
    if(!value)at=t;
    if(/[a-z]/i.test(token)&&(!onsets.length||t>onsets.at(-1)))onsets.push(t);
    value+=token;
   }
  }
  flush();
  if(rows.length>=3&&rows.length<=200)versions.push(rows);
 }
 return versions.sort((a,b)=>b.length-a.length)[0];
}
let sourceIndex;
export async function selectedFiles(refs){
 const data=sourceIndex??=JSON.parse(await unzip('catalog.gzdata'));
 return refs.slice(0,6).map(([i,n])=>{
  const [source,root,paths]=data[i],path=paths[n];
  return {source,name:path.split('/').pop(),url:'https://raw.githubusercontent.com/'+root+'/'+path.split('/').map(encodeURIComponent).join('/')};
 });
}
