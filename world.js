(()=>{'use strict'
const {cast,films}=window.CATALOG28, root='work/27/格鲁莫世界/',home=root+'index.html#',wrap='work/27/',release='work/releases/'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const art=(s,lazy=true)=>{const a=make('img');a.alt='';if(lazy)a.loading='lazy';a.decoding='async';a.src=s;return a}
const actor=id=>'art/actor'+id+'.webp',name=id=>cast[id-1].cn
const a=(to,css,label)=>{let x=make('a',css,label);x.href=to;if(x.hostname==='grumo-world.nice-bow-9789.chatgpt.site'){x.target='_blank';x.rel='noopener noreferrer'}return x}
function btn(label,cls,act){let n=make('button',cls,label);n.type='button';n.onclick=act;return n}
const label={image:'画页',text:'故事',video:'影片',audio:'声音',html:'互动'}
let extras=[]
const local=s=>/^updates\/media\/[a-z0-9_-]+\.(?:mp4|webp|jpe?g|png|mp3|aac|wav|m4a|ogg|html)$/i.test(s)
function sizeNew(){const line=$('#additions');$('#new .along').hidden=line.scrollWidth<=line.clientWidth+1}
addEventListener('resize',sizeNew)
function fresh(){
 extras=(Array.isArray(window.GRUMO_UPDATES)?window.GRUMO_UPDATES:[]).filter(x=>x&&!x.hidden&&Object.prototype.hasOwnProperty.call(label,x.kind)&&(x.kind==='text'||local(x.src)))
 $('#new').hidden=extras.length===0
 const rack=$('#additions');rack.replaceChildren()
 for(let e of extras){
   let b=btn('','rackItem',()=>openExtra(e)),pic=make('span','poster cut')
   let cover=e.kind==='image'?e.src:e.poster
   if(local(cover))pic.append(art(cover))
   else pic.textContent=label[e.kind]
   b.append(pic,make('strong','',e.title),make('small','',label[e.kind]+'　'+(e.date||'')))
   rack.append(b)
 }
 sizeNew()
}
const list=[
 ['月亮，借我一下','点一双眼睛，借他一点光。','art/moon.webp',root+'月亮.html'],
 ['字跑了！','格鲁一伸手，字就不听话了。','art/letters.webp',root+'字跑了.html'],
 ['格鲁，别打拍子！','碰一碰，听他们各响各的。','art/rhythm.webp',root+'别打拍子.html']
]
const other=[
 ['各响各的','纸上唱片',root+'各响各的.html'],['还没落地','接住那颗泡泡',root+'还没落地.html'],['别眨眼！','格鲁的照相馆',wrap+'别眨眼！·格鲁莫合影.html'],
 ['低一点！','格鲁和 34 位邻居','./index.html'],['倒片机','散场以后',home+'cut'],['林间乐团','听九位邻居演奏',wrap+'格鲁莫 · 林间乐团.html'],
 ['夜访簿','跟着格鲁串门',home+'lamp/11'],['世界地图','六个地方',home+'atlas'],['成果总览','作品、印本与合作',wrap+'成果总览.html'],['合作','合作提案',home+'business']
]
const downloads=[
 ['月亮，借我一下','35 张壁纸、夜游和声音','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/moonjon.zip'],
 ['字跑了！','字画册、翻面卡与短片链接','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/lettersjon.zip'],
 ['格鲁的夜访簿','35 张中英文角色卡','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/cast.zip'],
 ['林间乐团','音乐互动与演示链接','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/forest.zip'],
 ['别眨眼！','照相馆演示','别眨眼！·格鲁的照相馆.mp4']
]
const seconds=n=>Math.floor(Math.round(n)/60)+':'+('0'+Math.round(n)%60).slice(-2)
function install(){
 for(let f of films.filter(f=>f.id!=='trio')){
   let n=btn('','rackItem'+(f.id==='voice'?' wip':''),()=>project(f)),poster=make('span','poster cut')
   poster.append(art('art/quick/f-'+f.id+'.webp'),make('small','',seconds(f.duration)),make('span','go','▶'))
   n.append(poster,make('strong','',f.title),make('small','',f.id==='voice'?f.kind:f.actors.map(name).join('、')))
   $('#films').append(n)
 }
 for(let [title,txt,img,url]of list){
   let item=a(url,'game'),info=make('div')
   info.append(make('strong','',title+'\u00a0↗'),make('small','',txt));let thumb=art(img);thumb.className='cut';item.append(thumb,info)
   $('#games').append(item)
 }
 for(let id of [11,20,16,6,34,35,19,...cast.map(x=>x.id).filter(n=>![11,20,16,6,34,35,19].includes(n))]){
   const d=cast[id-1],chip=a(home+'person/'+id)
   chip.append(art(actor(id)),make('b','',d.cn),make('em','',d.en))
   $('#neighbors').append(chip)
 }
 for(let b of $$('[data-turn]'))b.onclick=()=>{
  let line=b.closest('.block').querySelector('.scrollrack'),n=Number(b.dataset.turn),max=line.scrollWidth-line.clientWidth,x=line.scrollLeft
  let target=n>0&&x>=max-13?0:n<0&&x<13?max:x+line.clientWidth*.87*n
  line.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 $('#trio').onclick=()=>project(films.find(z=>z.id==='trio'))
 lastWatch()
}
let panel=$('#panel'),view=$('#view')
function clearView(){
 if(leaveScreen)leaveScreen()
 const v=view.querySelector('video,audio');if(v){v.pause();v.removeAttribute('src');v.load()}
 view.replaceChildren()
}
function sheet(cls=''){
 clearView();panel.className=cls
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.setAttribute('aria-label','格鲁莫')
 $('.cross').focus({preventScroll:true})
}
function setHeading(txt){view.append(make('h2','',txt));panel.setAttribute('aria-label',txt)}
function lastWatch(){
 try{
   const current=localStorage.getItem('grumo.last28')
   let f=films.find(z=>z.id===current)
   if(!f)return
   const item=$('#lastWatch')
   item.replaceChildren(btn('上次看过 · '+f.title,'',()=>project(f)))
 }catch{}
}
const fastSource=src=>src.startsWith('https://grumo-world.nice-bow-9789.chatgpt.site/work/')?src.replace('https://grumo-world.nice-bow-9789.chatgpt.site/work/','https://grumo-world.nice-bow-9789.chatgpt.site/m30/work/'):src
// Keep a single active player. Loading another film invalidates all pending callbacks.
let leaveScreen=null
function project(f,added=false){
 sheet('film')
 const movie=make('div','screen30'),info=make('div','summary')
 const poster=added?(local(f.poster)?f.poster:''):'art/f-'+f.id+'.webp'
 const image=make('img','still30')
 image.alt='';image.fetchPriority='high'
 if(poster)image.src=poster
 const controls=make('div','message30'),notice=make('span','sourceNote')
 notice.setAttribute('role','status')
 notice.setAttribute('aria-live','polite')
 const again=btn('重新播放','replay30',()=>openStream(current,0))
 controls.append(notice,again)
 movie.append(image,controls)
 panel.setAttribute('aria-label',f.title)
 const streams=[...new Set([fastSource(f.src),f.src].filter(Boolean))]
 let current=0,live=null,timer=0,buffer=0,serial=0
 const title=make('small','',added?'新放映':f.kind+'　/　'+seconds(f.duration))
 const select=make('div','quality30')
 const guide=make('div','filmHead30')
 guide.append(title,select)
 info.append(guide,make('h2','',f.title))
 if(f.desc)info.append(make('p','',f.desc))
 if(!added){
   const people=make('div','director')
   for(let i of f.actors){const card=a(home+'person/'+i);card.append(art(actor(i),false),document.createTextNode(name(i)));people.append(card)}
   let next=films[(films.indexOf(f)+1)%films.length]
   info.append(people,btn('下一部 · '+next.title,'mark',()=>project(next)))
   if(f.id!=='trio')info.append(a(home+'watch/'+f.id,'extra','去放映室 ↗'))
 }
 const shortcuts=make('div','shortcuts30')
 const games=a('#play','extra','去玩一场')
 games.onclick=()=>panel.close()
 shortcuts.append(games)
 if(f.src.startsWith('https://')){
   const original=a(f.src,'extra','打开原片 ↗')
   original.rel='noopener noreferrer';original.target='_blank';shortcuts.append(original)
 }
 info.append(shortcuts)
 function cancel(){
   clearTimeout(timer);clearTimeout(buffer)
   serial++
   if(live){
     const old=live;live=null
     old.pause();old.removeAttribute('src');old.remove();old.load()
   }
 }
 leaveScreen=()=>{cancel();leaveScreen=null}
 function message(text,act,label){
   notice.textContent=text
   controls.hidden=!text
   again.hidden=!act
   again.textContent=label||'重试'
   again.onclick=act||null
   movie.classList.toggle('card30',!!act)
 }
 function openStream(index,resume=0,auto=false){
   cancel();current=index
   const mark=serial
   const video=make('video')
   live=video
   video.controls=true;video.playsInline=true;video.preload='auto'
   video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','')
   video.setAttribute('x5-playsinline','true')
   video.setAttribute('aria-label',f.title)
   if(poster)video.poster=poster
   let started=false,postponed=false
   const valid=()=>mark===serial&&video===live&&panel.open&&movie.isConnected
   const position=()=>Math.max(resume,Number.isFinite(video.currentTime)?video.currentTime:0)
   const fail=()=>{
     if(!valid())return
     const at=position()
     if(!index&&streams.length>1&&!auto){openStream(1,at,true);return}
     cancel()
     movie.dataset.phase='failed'
     message('影片暂时没连上',()=>openStream(0,at),'重新播放')
   }
   const loading=()=>{
     if(!valid()||postponed)return
     clearTimeout(buffer);clearTimeout(timer)
     buffer=setTimeout(()=>{if(valid()&&!postponed)message(auto?'正在切换片源…':started?'正在缓冲…':'正在载入影片…')},450)
     const initialTime=video.currentTime
     timer=setTimeout(()=>{
       if(!valid()||postponed||video.currentTime>initialTime+.25)return
       if(started&&video.paused){message('');return}
       fail()
     },started?10500:8500)
   }
   function play(){
     if(!valid())return
     postponed=false
     message('')
     loading()
     const promise=video.play()
     if(promise)promise.catch(e=>{
       if(!valid()||e.name==='AbortError')return
       if(e.name==='NotAllowedError'){
         postponed=true;clearTimeout(timer);clearTimeout(buffer)
         message('点一下开始放映',play,'播放')
       }else fail()
     })
   }
   function moving(){
     if(!valid())return
     if(!started&&!added){try{localStorage.setItem('grumo.last28',f.id)}catch{}lastWatch()}
     started=true;postponed=false
     clearTimeout(timer);clearTimeout(buffer)
     if(movie.dataset.phase!=='playing'||!controls.hidden)message('')
     movie.dataset.phase='playing'
   }
   video.addEventListener('loadedmetadata',()=>{if(valid()&&resume>0&&resume<video.duration-.1)try{video.currentTime=resume}catch{}},{once:true})
   video.addEventListener('playing',moving)
   video.addEventListener('timeupdate',()=>{if(!video.paused&&video.readyState>=2&&video.currentTime>0)moving()})
   video.addEventListener('waiting',()=>{if(valid()&&started&&!video.paused)loading()})
   video.addEventListener('pause',()=>{if(valid()&&started){clearTimeout(timer);clearTimeout(buffer);message('')}})
   video.addEventListener('error',fail,{once:true})
   if(select.children.length)Array.from(select.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
   movie.dataset.phase='starting'
   movie.insertBefore(video,controls)
   video.src=streams[index]
   play()
 }
 if(streams.length>1){
   select.setAttribute('role','group')
   select.setAttribute('aria-label','清晰度')
   for(const [i,quality] of ['流畅','原片'].entries())select.append(btn(quality,'',()=>{
     if(current===i&&live)return
     openStream(i,live?.currentTime||0)
   }))
 }
 view.append(movie,info)
 openStream(0)
}

function openExtra(e){
 if(e.kind==='video'){project(e,true);return}
 if(e.kind==='html'){
  sheet('embed')
  const frame=make('iframe');frame.title=e.title;frame.src=e.src;frame.setAttribute('sandbox','allow-scripts allow-downloads');frame.referrerPolicy='no-referrer';view.append(frame);return
 }
 sheet();setHeading(e.title)
 if(e.desc)view.append(make('p','',e.desc))
 const box=make('div','mediaBox');view.append(box)
 if(e.kind==='text'){for(let p of String(e.text||'').split(/\r?\n/))view.append(make('p','',p))}
 if(e.kind==='image'){let im=art(e.src,false);im.alt=e.title;box.append(im)}
 if(e.kind==='audio'){let snd=make('audio');snd.src=e.src;snd.controls=true;box.append(snd);snd.play().catch(()=>{})}
}
function search(mode){
 sheet('find')
 let castOnly=mode==='cast'
 setHeading(castOnly?'你在找谁？':'想看点什么？')
 let input=make('input');input.type='search';input.placeholder=castOnly?'输入中文名、英文名或住处':'试试 格鲁、Geruo、月亮…';input.setAttribute('aria-label',input.placeholder)
 let result=make('section');view.append(input,result)
 const key=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s，。？！、]/g,'')
 function fill(){
  result.replaceChildren()
  let term=key(input.value)
  let match=(...text)=>text.some(x=>key(x).includes(term))
  let section=(name,items)=>{
    if(!items.length)return
    result.append(make('h3','',name))
    let pad=make('div','items')
    for(let [title,sub,src,link] of items){
     let item=typeof link==='function'?btn('','hit',link):a(link,'hit')
     if(src)item.append(art(src))
     const entry=make('span','',title)
     if(sub)entry.append(make('small','',sub))
     item.append(entry);pad.append(item)
    }
    result.append(pad)
  }
  let people=cast.filter(d=>match(d.cn,d.en,d.place))
  if(!castOnly)section('刚刚到站',extras.filter(d=>match(d.title,d.desc,label[d.kind])).map(d=>[d.title,label[d.kind],'',()=>openExtra(d)]))
  if(term||castOnly)section('居民',people.map(d=>[d.cn+'  '+d.en,d.place,actor(d.id),home+'person/'+d.id]))
  if(!castOnly){
   section('互动与去处',[...list.map(([t,d,i,l])=>[t,d,l]),...other].filter(([t,d])=>match(t,d)).map(([t,d,l])=>[t,d,'',l]))
   section('影片',films.filter(f=>match(f.title,f.kind,...f.actors.flatMap(i=>[name(i),cast[i-1].en]))).map(f=>[f.title,seconds(f.duration),'art/f-'+f.id+'.webp',()=>project(f)]))
   if(!term)section('居民',people.map(d=>[d.cn+'  '+d.en,d.place,actor(d.id),home+'person/'+d.id]))
   section('故事',cast.filter(d=>match(d.title,d.cn,d.en,'故事')).map(d=>[d.title,d.cn,'',home+'read/'+d.id]))
  }
  if(!result.childElementCount)result.append(make('p','','没找到。换个字，或者试试英文名。'))
 }
 input.oninput=fill;fill();input.focus({preventScroll:true})
}
function closeMenu(){ $('#drawer').hidden=true;$('#menuButton').setAttribute('aria-expanded','false') }
$('#menuButton').onclick=()=>{let n=$('#drawer');n.hidden=!n.hidden;$('#menuButton').setAttribute('aria-expanded',String(!n.hidden))}
document.addEventListener('click',e=>{if(!e.target.closest('#menuButton'))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing){closeMenu();if(panel.open){e.preventDefault();panel.close()}}})
$$('[data-find]').forEach(n=>n.onclick=()=>search(n.dataset.find))
$('.cross').onclick=()=>panel.close()
panel.onclose=clearView
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}}
$('#downloads').onclick=()=>{
 sheet();setHeading('带走一份')
 for(let [t,s,file] of downloads){
  let line=a(file.endsWith('.mp4')?'https://grumo-world.nice-bow-9789.chatgpt.site/work/releases/'+file:file,'hit download')
  if(!file.endsWith('.mp4'))line.download=file.split('/').pop()
  const text=make('div','',t);text.append(make('small','',s));line.append(text,make('span','',file.endsWith('.mp4')?'原片 ↗':file.split('.').pop().toUpperCase()+' ↓'));view.append(line)
 }
}
install();fresh()
let loaded=Date.now()
function update(){
 if(Date.now()-loaded<2000)return
 loaded=Date.now()
 const n=make('script');n.src='updates/list.js?v='+loaded;n.onload=()=>{fresh();n.remove()};n.onerror=()=>n.remove();document.head.append(n)
}
addEventListener('pageshow',update)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
})()
