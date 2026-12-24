const v='grumo28-grumo36-b2475bccf36d',base=new URL('./',self.location.href)
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('grumo28-')&&k!==v)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||r.headers.has('range')||(u.search&&!u.search.startsWith('?r=')))return
 let path
 try{path=decodeURIComponent(u.pathname.slice(base.pathname.length))}catch{return}
 path=path||'index.html'
 const page=/^work\/27\/.+\.html$/.test(path)||['index.html','work/27/格鲁莫世界/index.html','work/27/格鲁莫世界/月亮.html','work/27/格鲁莫世界/字跑了.html','work/27/格鲁莫世界/别打拍子.html'].includes(path)
 const art=['grumo36-a5ea850ec8e4.css','grumo36-15110c40ed83.js','grumo36-b2475bccf36d.js','catalog.js','stage.js','world.js','light.js','world.css','thread.js','route.js','programme.js','opening.js','atlas.js','letters.js','shore.js','residents.js','arcade.js','house.js','opening.css','atlas.css','letters.css','shore.css','residents.css','arcade.css','trim.css','ticket-ink.svg','ticket-paper.svg','ticket.css','booth.css','phone.css'].includes(path)||path.startsWith('art/')&&/\.(woff2|webp|png)$/.test(path)
 if(!art&&!page)return
 const key=r.url.replace(/#.*$/,'')
 const cache=caches.open(v),previous=cache.then(c=>c.match(key)).catch(()=>undefined)
 const pull=async()=>{const res=await fetch(r);if(res.status===200&&!res.redirected){
    const copy=res.clone()
    e.waitUntil(cache.then(c=>c.put(key,copy)).catch(()=>{}))
   }return res}
 if(art){
   const match=previous.then(x=>x||pull(),pull)
   e.waitUntil(match.catch(()=>{}));e.respondWith(match);return
 }
 const network=pull()
 e.waitUntil(network.then(()=>{},()=>{}))
 e.respondWith(previous.then(stored=>stored?Promise.race([network.then(x=>x.ok?x:stored).catch(()=>stored),new Promise(resolve=>setTimeout(()=>resolve(stored),480))]):network))
})
