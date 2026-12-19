// Decode one source at a time. Keep just one stereo sum in memory.
const names=['vocals','drums','bass','guitar','piano','other'];
export function inspect(files){
 const parts=new Map();
 for(const file of files){
  const name=file.name.toLowerCase().replace(/\.(wav|mp3|flac|ogg|m4a)$/,'');
  if(![...names,'soundtrack'].includes(name))continue;
  if(parts.has(name))throw Error('Select files from a single song.');
  parts.set(name,file);
 }
 if(!parts.has('vocals')||parts.size<2)throw Error('Choose vocals.mp3 and soundtrack.mp3 or one or more instrument stems.');
 return parts;
}

export async function mix(files,progress){
 const rate=48000,ctx=new OfflineAudioContext(2,1,rate);
 let sum;
 for(const file of files){
  progress('Reading '+file.name);
  if(file.size>80000000)throw Error('Choose individual stems under 80 MB.');
  const track=await ctx.decodeAudioData(await file.arrayBuffer());
  if(track.duration>360)throw Error('Use stems up to six minutes long.');
  if(!sum){
   // The decoder gives us a private buffer. Accumulate into it when already stereo.
   if(track.numberOfChannels===2)sum=track;
   else{
    sum=ctx.createBuffer(2,track.length,rate);
    for(let c=0;c<2;c++)sum.getChannelData(c).set(track.getChannelData(c%track.numberOfChannels));
   }
   continue;
  }
  if(Math.abs(sum.length-track.length)>rate*.05)throw Error('Choose stems of the same duration.');
  for(let c=0;c<2;c++){
   const from=track.getChannelData(c%track.numberOfChannels),to=sum.getChannelData(c);
   for(let i=0,n=Math.min(from.length,to.length);i<n;i++)to[i]+=from[i];
  }
 }
 let peak=1;
 for(let c=0;c<2;c++){
  const channel=sum.getChannelData(c);
  for(let i=0;i<channel.length;i++)peak=Math.max(peak,Math.abs(channel[i]));
 }
 return {sum,gain:100/peak};
}
