const v='grumo28-33w1-f5667e246',base=new URL('./',self.location.href)
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('grumo28-')&&k!==v)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||r.headers.has('range')||(u.search&&!u.search.startsWith('?r=')))return
 const path=decodeURIComponent(u.pathname.slice(base.pathname.length))||'index.html'
 const page=['index.html','work/27/格鲁莫世界/index.html','work/27/格鲁莫世界/月亮.html','work/27/格鲁莫世界/字跑了.html','work/27/格鲁莫世界/别打拍子.html'].includes(path)
 const art=['catalog.js','stage.js','world.js','light.js','world.css'].includes(path)||path.startsWith('art/')&&/\.(woff2|webp|png)$/.test(path)
 if(!art&&!page)return
 const key=r.url.replace(/#.*$/,'')
 const cache=caches.open(v),previous=cache.then(c=>c.match(key)).catch(()=>undefined)
 const pull=async()=>{const res=await fetch(r);if(res.ok&&!res.redirected){const copy=res.clone();cache.then(c=>c.put(key,copy)).catch(()=>{})}return res}
 if(art){e.respondWith(previous.then(x=>x||pull()));return}
 const network=pull()
 e.waitUntil(network.then(()=>{},()=>{}))
 e.respondWith(previous.then(stored=>stored?Promise.race([network.then(x=>x.ok?x:stored).catch(()=>stored),new Promise(resolve=>setTimeout(()=>resolve(stored),950))]):network))
})
