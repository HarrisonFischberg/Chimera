// Load the independent LAME module only for MP3 downloads.
import {Mp3Encoder} from './lamejs.js?v=1';
let encoder;
const parts=[];
onmessage=({data})=>{
 const {rate,left,right,end}=data;
 if(!encoder)encoder=new Mp3Encoder(2,rate,192);
 parts.push(encoder.encodeBuffer(left,right));
 if(end){
  parts.push(encoder.flush());
  postMessage(new Blob(parts,{type:'audio/mpeg'}));
 }else postMessage(null);
};
