const prefix='grumo28-',cacheName=prefix+'02',base=new URL('./',self.location.href)
const startup=['index.html','art/brush.woff2']
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(cacheName);await self.skipWaiting()})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||req.headers.has('Range'))return
 const key=u.pathname.slice(base.pathname.length)||'index.html'
 if(!startup.includes(key))return
 event.respondWith((async()=>{
   const c=await caches.open(cacheName),fixed=new URL(key,base).href
   try{let res=await fetch(req,{cache:'no-cache'});if(res.ok)await c.put(fixed,res.clone());return res}
   catch(e){return await c.match(fixed)||Response.error()}
 })())
})
