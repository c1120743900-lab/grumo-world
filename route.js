;
(()=>{
const G=window.GR,D=document,d=D.querySelector('#panel'),back=D.querySelector('#return')
let cleanup,scene='',stack=[],node,here=''
const names={intro:'最后一排',world:'格鲁莫世界',shows:'放映室',map:'世界地图',play:'游乐场',cast:'居民',shelf:'夜读',carry:'行李房',new:'新到',studio:'作品与合作'}
const alias={curtain:'cast',cinema:'shows',atlas:'map',games:'play',stories:'shelf',downloads:'carry',start:'world',content:'world',directory:'world'}
const close=()=>{if(d.open){d.close();G.clearView()}}
G.go=(s,replace=false)=>{
 close()
 if(location.hash==='#'+s){route();return}
 if(replace){G.set(s);route(true)}else location.hash=s
}
// Keep the theatre ticket on this history entry. No offset is part of a shared address.
function ticket(s){
 const v=G._viewing
 const state={...(history.state||{})}
 delete state.grumoTicket
 if(v&&/^(shelf|cast)(\/|$)/.test(s)){
  const {f,...rest}=v
  state.grumoTicket={...rest,film:f.id}
 }
 return state
}
G.set=s=>{try{history.replaceState(ticket(s),'','#'+s);here=s}catch{location.replace('#'+s)}}
G.openingDone=()=>{G.save('gr33.visited',1);G.go('world',true)}
G.back=()=>{
 if(d.open){close();return}
 if(G.localBack?.())return
 if(scene==='intro')G.openingDone()
 else if(stack.length){let s=stack.pop();G.go(s,true)}
 else if(scene!=='world')G.go('world',true)
}
G.originFilm=id=>G._viewing?.actor===Number(id)?G._viewing.f:null
G.returnFilm=()=>{
 const v=G._viewing
 if(!v)return
 G.resumeRequest=v
 const key='shows/'+v.f.id
 const i=stack.lastIndexOf(key)
 if(i>=0)stack.length=i
 G.go(key,true)
}
let roomRequest,revision=0
function loadRooms(){
 if(!roomRequest)roomRequest=new Promise((ok,fail)=>{
   const s=document.createElement('script')
   s.src='grumo36-15110c40ed83.js'
   s.onload=ok
   s.onerror=()=>{roomRequest=null;s.remove();fail(new Error('room bundle unavailable'))}
   document.head.append(s)
 })
 return roomRequest
}
function route(replacing=false){
 const visit=++revision
 let raw=location.hash.slice(1)||(!G.read('gr33.visited')?'intro':'world')
 let [r,param='']=raw.split('/')
 let name=alias[r]||r
 if(!G.rooms[name]&&!Object.prototype.hasOwnProperty.call(names,name))name='world'
 if(!G.rooms[name]){
   if(name==='intro'||name==='world'){window.grumoRetry?.();return}
   const target=location.hash
   const stillHere=()=>visit===revision&&target===location.hash
   const delayed=setTimeout(()=>{if(stillHere())G.notice('正在翻到这一页…')},480)
   const show=()=>{
     clearTimeout(delayed)
     if(!stillHere())return
     if(G.rooms[name])route(replacing)
     else window.grumoRetry?.()
   }
   loadRooms().then(show,show)
   return
 }
 if(scene&&name!==scene&&!replacing&&scene!=='intro'){
   if(stack.at(-1)===raw)stack.pop()
   else if(name!=='world')stack.push(here)
 }
 if(name==='world'||name==='intro'){stack=[];G._viewing=null}
 if(name==='shelf'||name==='cast'){
   const item=history.state?.grumoTicket
   if(item){
     const {film,...rest}=item
     const f=G.films.find(row=>row.id===film&&row.actors.includes(rest.actor))
     if(f&&Number.isFinite(rest.at)&&[0,1].includes(rest.index))G._viewing={...rest,f}
   }
   if(G._viewing)try{history.replaceState(ticket(raw),'')}catch{}
 }
 if(G._viewing&&name==='shows'&&param===G._viewing.f.id&&scene==='cast')G.resumeRequest=G._viewing
 close()
 cleanup?.();G.localBack=null;G.ambient('silence')
 if(node){
   node.hidden=true
   // Release detached high-DPI back buffers. Scene data, letter offset and atlas transform remain in their modules.
   for(let can of node.querySelectorAll('canvas')){can.width=1;can.height=1}
   if(scene!=='new')node.replaceChildren()
 }
 scene=name;here=name+(param?'/'+param:'')
 D.body.dataset.room=scene;D.title=names[scene]+' · GRUMO'
 back.hidden=name==='world'
 back.innerHTML=name==='intro'?'跳过':G.icon('back')
 back.setAttribute('aria-label',name==='intro'?'跳过开场':'返回')
 node=D.querySelector('#room-'+name);node.hidden=false
 window.scrollTo(0,0)
 try{cleanup=G.rooms[name](node,param,G)}
 catch(err){window.grumoRetry?.();console.error('画面未完成',err);return}
 D.getElementById('warm34')?.remove()
 if(name==='shows'){
  if(G.resumeRequest?.f.id===param)G.play(G.resumeRequest.f)
  G._viewing=null
 }
 if(r==='directory'){G.set('world');G.directory()}
}
back.onclick=()=>G.back()
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!d.open&&!e.defaultPrevented){G.back();e.preventDefault()}})
window.addEventListener('hashchange',()=>route())
window.addEventListener('pageshow',e=>{if(e.persisted)G.ambient(D.body.dataset.room==='world'?'river':'night')})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
if(new URLSearchParams(location.search).get('hit')==='1')D.documentElement.classList.add('hit34')
// Warm only the three sheets about to be hung, and only on intent.
let warmPosters
function foyer(e){
 if(warmPosters||!e.target.closest?.('.pier33[aria-label="看动画"],.jump [href="#shows"]'))return
 warmPosters=[G.films[0],G.films[1],G.films.at(-1)].map((f,i)=>{
  let img=new Image();img.src='art/'+(i?'quick/':'')+'f-'+f.id+'.webp';return img
 })
}
for(const evt of ['pointerover','pointerdown','focusin'])D.addEventListener(evt,foyer,{passive:true,capture:true})
G.fresh()
route()
if(!roomRequest){
 // Fetch once, after the first painting. Data saver visitors load these rooms on demand.
 const prep=()=>{loadRooms().catch(()=>{})}
 if(!navigator.connection?.saveData)setTimeout(prep,350)
 D.addEventListener('pointerdown',prep,{capture:true,passive:true,once:true})
}
const intent=window.entryIntent35
delete window.entryIntent35
if(intent==='menu')D.querySelector('#directory').click()
else if(D.body.dataset.room==='intro'){
 if(intent==='skip')G.back()
 else if(intent==='seat')D.querySelector('.arrival33')?.click()
}
})();
