// Keep the index separate so opening Films never reads all the videos.
let connection;
function database(){
 if(!connection)connection=new Promise((resolve,reject)=>{
  const req=indexedDB.open('chimera-films',1);
  req.onupgradeneeded=()=>{
   req.result.createObjectStore('index',{keyPath:'id'});
   req.result.createObjectStore('movies');
  };
  req.onerror=()=>reject(req.error);
  req.onblocked=()=>reject(Error('Storage blocked'));
  req.onsuccess=()=>{
   const db=req.result;
   db.onversionchange=()=>{db.close();connection=null};
   db.onclose=()=>{connection=null};
   resolve(db);
  };
 }).catch(error=>{connection=null;throw error});
 return connection;
}
async function transact(stores,mode,run){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(stores,mode);
  tx.onabort=()=>reject(tx.error||Error('Storage interrupted'));
  let req;
  tx.oncomplete=()=>resolve(req?.result);
  try{req=run(name=>tx.objectStore(name))}
  catch(error){tx.abort();reject(error)}
 });
}
export const allFilms=()=>transact(['index'],'readonly',store=>store('index').getAll());
const chunkRange=id=>IDBKeyRange.bound([id,0],[id,Number.MAX_SAFE_INTEGER]);
export async function filmData(item){
 if(!item.chunks)return transact(['movies'],'readonly',store=>store('movies').get(item.id));
 const parts=await transact(['movies'],'readonly',store=>store('movies').getAll(chunkRange(item.id)));
 if(parts.length!==item.chunks)return null;
 const blob=new Blob(parts,{type:'video/'+item.ext});
 return blob.size===item.bytes?blob:null;
}
export async function saveFilm(item,blob){
 try{
  await transact(['index','movies'],'readwrite',store=>{
   store('movies').add(blob,item.id);
   store('index').add(item);
  });
 }catch(error){
  // Some WebKit storage modes reject Blob records but accept binary buffers.
  // Keep every chunk and the metadata in one atomic transaction.
  if(error.name==='QuotaExceededError')throw error;
  const bytes=await blob.arrayBuffer(),size=4*1024*1024;
  const chunks=Math.ceil(bytes.byteLength/size);
  await transact(['index','movies'],'readwrite',store=>{
   for(let i=0;i<chunks;i++)store('movies').add(bytes.slice(i*size,(i+1)*size),[item.id,i]);
   store('index').add({...item,chunks});
  });
  item.chunks=chunks;
 }
}
export const removeFilm=id=>transact(['index','movies'],'readwrite',store=>{
 store('index').delete(id);
 store('movies').delete(id);
 store('movies').delete(chunkRange(id));
});
