// A dedicated, disposable reader for user-selected HTTPS resources.
// No credentials, page referrer, uploads or executable remote code.
self.onmessage=async({data:{source,id}})=>{
 try{
  const url=new URL(id?'https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id):source)
  if(url.protocol!=='https:'||url.username||url.password)throw Error()
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',mode:'cors'})
  if(!response.ok||!response.url.startsWith('https:'))throw Error()
  const max=id?65536:96*1024*1024
  const reader=response.body.getReader(),chunks=[]
  let size=0
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   if((size+=value.length)>max){reader.cancel();throw Error('size')}
   chunks.push(value)
  }
  const file=new Blob(chunks)
  if(id){
   const {title,author_name}=JSON.parse(await file.text())
   if(!title)throw Error()
   postMessage({result:{title,author:author_name||''}})
  }else postMessage({result:file})
 }catch(e){
  postMessage({error:id?'YouTube could not identify this video. Try a public link, search the library or select an audio file.':
   e.message==='size'?'Choose a smaller recording (96 MB maximum).':'This site did not allow the browser to read the audio. Choose an audio file instead.'})
 }
}
