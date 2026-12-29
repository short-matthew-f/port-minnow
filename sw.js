// The Pages build supplies RELEASE, FILES and ART (picture -> SHA-256). Never touch another game's caches.
const prefix='portMinnow-pages-';
const cacheName=prefix+RELEASE;
// Pictures outlive a release. Each is stored under its hash, so an update
// downloads only new ones and an interrupted install picks up where it stopped.
const artName='portMinnow-art';
const root=self.registration.scope;
const artKey=path=>new URL(path,root).href+'?v='+ART[path];
async function digest(data){
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',data))].map(b=>b.toString(16).padStart(2,'0')).join('')
}
async function fetchArt(path){
 // The page has often just loaded this file. Go back to the network only if
 // the browser's copy belongs to another release.
 for(const how of ['default','reload']){
  const response=await fetch(new URL(path,root).href,{cache:how});
  if(!response.ok)continue;
  const data=await response.arrayBuffer();
  if(await digest(data)===ART[path])return new Response(data,{headers:{'Content-Type':'image/webp'}})
 }
 throw new Error('Missing '+path)
}
async function keepArt(){
 const art=await caches.open(artName),want=Object.keys(ART);
 // A few at a time leaves room for the game itself on a slow connection.
 await Promise.all(Array.from({length:4},async()=>{
  for(let path;path=want.shift();)if(!await art.match(artKey(path)))await art.put(artKey(path),await fetchArt(path))
 }))
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await Promise.all(FILES.map(async file=>{
  const url=new URL(file,root);
  const response=await fetch(url.href+'?release='+RELEASE,{cache:'no-store'});
  if(!response.ok)throw new Error('Missing '+file);
  await cache.put(url,response);
  // Reject a stale index if two deployments overlap at the CDN.
  if(file==='index.html'&&!(await (await cache.match(url)).text()).includes('data-release="'+RELEASE+'"')){
   throw new Error('Page and worker versions differ');
  }
 }));
 await keepArt();
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys()){
  if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 }
 const art=await caches.open(artName),current=new Set(Object.keys(ART).map(artKey));
 for(const request of await art.keys())if(!current.has(request.url))await art.delete(request);
})()));
self.addEventListener('message',event=>{
 if(event.data==='get-release')event.source?.postMessage({portMinnow:RELEASE});
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||!request.url.startsWith(root))return;
 const path=new URL(request.url).pathname.slice(new URL(root).pathname.length)||'index.html';
 if(ART[path]){
  event.respondWith((async()=>await (await caches.open(artName)).match(artKey(path))||fetch(request))());
  return
 }
 if(!FILES.includes(path))return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(new URL(path,root))||fetch(request);
 })());
});
