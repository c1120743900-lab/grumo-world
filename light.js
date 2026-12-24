(()=>{
'use strict'
const G=window.GR,$=s=>document.querySelector(s),I=G.inkIntro
const read=k=>{try{return localStorage.getItem(k)}catch{}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const media=matchMedia('(prefers-reduced-motion: reduce)')
let ac,bus,loop,medium='silence',hiss,muted=read('gr33.hush')==='1',still=read('gr33.still')==='1',pop
const dialog=$('#panel'),v=$('#view')
let background34=false
const sync=()=>{
 if(!ac)return
 bus.gain.setTargetAtTime(document.hidden||background34||dialog.open||muted?0:.64,ac.currentTime,.05)
}
// The first tap must reach the shoulder before the browser opens its audio device.
// Keep a single disconnected, suspended context for the foyer. Never start a source here.
let foyerAudio
G.prepareFoyerSound=()=>{
 if(ac||muted||foyerAudio||document.hidden||dialog.open||!window.AudioContext?.prototype.suspend)return
 try{
   const ctx=foyerAudio=new AudioContext({latencyHint:'interactive'})
   if(ctx.state==='running')ctx.suspend().catch(()=>{})
   return ()=>{
     if(foyerAudio===ctx){foyerAudio=null;ctx.close().catch(()=>{})}
   }
 }catch{}
}
function wake(){
 try{
 if(!ac&&!muted){
   const held=foyerAudio
   foyerAudio=null
   ac=held&&held.state!=='closed'?held:new (window.AudioContext||window.webkitAudioContext)()
   if(held&&held.state==='running')ac.resume().catch(()=>{})
   bus=ac.createGain();bus.connect(ac.destination);sync()
   hiss=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
   let a=hiss.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()-.5
   ambient(medium)
 }
 if(ac?.state==='suspended'&&!muted)ac.resume().catch(()=>{})
 }catch{}
}
function wind(hz,q=1){
 let w=ac.createBufferSource(),filter=ac.createBiquadFilter()
 w.buffer=hiss;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q
 w.connect(filter);return [w,filter]
}
function ambient(t){
 medium=t
 if(!ac)return
 if(loop)loop()
 loop=null
 if(t==='silence')return
 const m={river:[425,.067],night:[650,.033],stage:[195,.062],paper:[710,.018],wood:[300,.047]}[t]||[340,.033]
 const [w,f]=wind(m[0],.75),l=ac.createOscillator(),gain=ac.createGain(),d=ac.createGain(),now=ac.currentTime
 w.loop=true;l.frequency.value=.137;d.gain.value=m[0]*.35;l.connect(d);d.connect(f.frequency)
 f.connect(gain);gain.gain.value=0;gain.gain.setTargetAtTime(m[1],now,.34);gain.connect(bus);l.start();w.start()
 loop=()=>{gain.gain.setTargetAtTime(0,ac.currentTime,.085);w.stop(ac.currentTime+.6);l.stop(ac.currentTime+.6)}
}
function tone(tag='tap',p=1,level=1){
 if(!ac||muted||document.hidden)return
 const a=ac.currentTime
 function note(f,end,dt,amp,wait=0,kind='sine'){
  let s,b
  if(kind==='rustle')[s,b]=wind(f*p)
  else {s=b=ac.createOscillator();s.type=kind}
  let g=ac.createGain(),t=a+wait
  b.frequency.setValueAtTime(f*p,t);b.frequency.exponentialRampToValueAtTime(end*p,t+dt)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,amp*level),t+Math.min(.024,dt*.09));g.gain.exponentialRampToValueAtTime(.0001,t+dt)
  b.connect(g);g.connect(bus);s.start(t);s.stop(t+dt+.1)
 }
 if(tag==='bell'||tag==='light'){note(660,658,1.35,.137);note(994,990,.82,.047);note(1317,1319,.65,.036,.085)}
 else if(tag==='paper'||tag==='curtain'||tag==='wind'){let n={paper:.4,curtain:1,wind:1.95}[tag];note(615,1832,n,.28,0,'rustle');note(1933,245,n*.69,.13,n*.12,'rustle')}
 else if(tag==='water'){note(340,1280,.23,.13);note(154,255,.3,.09,.053);note(860,235,.35,.09,0,'rustle')}
 else if(tag==='clock'){note(933,800,.075,.083,0,'triangle');note(525,702,.064,.052,.151,'triangle')}
 else{note(173,91,.244,.19,0,'triangle');note(650,419,.17,.195,0,'rustle');if(tag==='wood')note(278,255,.26,.059,.018)}
}
window.addEventListener('pointerdown',wake,true);window.addEventListener('keydown',wake,true)
document.addEventListener('visibilitychange',()=>{background34=document.hidden;sync()})
for(const evt of ['blur','pagehide'])window.addEventListener(evt,()=>{background34=true;sync()})
for(const evt of ['focus','pageshow','pointerdown'])window.addEventListener(evt,()=>{if(background34){background34=false;sync()}},true)
new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
const strokes={next:'M10 5Q15 10 23 15L10 27M13 7L22 15 11 25',prev:'M22 5L8 16 22 27M20 6L8 15 20 25',back:'M14 6L4 16 14 25M5 16Q17 14 28 16M9 18L26 16',play:'M9 4L27 15 8 28Z M10 7L24 15 10 25Z',close:'M6 5L26 27M26 6L5 26M24 5L7 25M7 5L23 24',plus:'M4 16L28 15M16 4L15 28M6 17L14 16',minus:'M5 16L27 15M8 17L25 16',list:'M5 7L26 6M5 16L27 15M5 25L26 24M10 8L22 7M10 17L22 16',sound:'M4 12L10 12 18 5 18 27 10 20 4 20Z M22 10Q28 15 22 22 M26 7Q33 15 26 25',star:'M15 3L19 12 29 12 22 19 24 29 16 23 6 28 9 18 2 11 12 11Z',share:'M15 20L16 3 10 9M16 3L22 9M8 13L4 14 5 27 26 28 27 13 24 13',book:'M3 6Q11 5 16 9Q22 5 29 6L28 24Q21 24 16 27Q10 23 3 24ZM16 9L16 26',fold:'M6 11L16 21 26 11'}
Object.assign(strokes,{
 find:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M18 19L28 28M17 18L28 27',
 mute:'M4 11L10 12 18 5 18 26 10 20 4 20Z M22 12L29 20 M29 12L22 20',
 motion:'M3 8L13 8M1 15L10 14M4 21L11 21 M16 5L28 15 14 26Z M18 8L27 15',
 replay:'M6 13Q8 3 20 6T26 23Q17 32 8 23M5 5L6 14 14 13M4 6L6 15',
 projector:'M4 7L27 5 28 22 4 23Z M5 9L5 22 26 21 M13 11L20 15 13 19Z M15 24L15 28 M10 28L21 27',
 drum:'M4 12Q12 16 28 11L27 24Q17 29 5 25Z M5 12Q18 7 27 11 M5 14L10 24 15 15 20 25 26 14 M7 3L16 11M24 2L18 10',
 look:'M16 16C16 4 3 4 2 16S16 28 16 16C17 6 29 5 30 15S17 29 16 16 M11 14Q7 17 10 19T11 14 M24 14Q20 17 23 19T24 14',
 mail:'M3 8L27 5 29 23 4 26Z M4 9L17 17 27 6 M4 25L13 15 M19 15L28 22 M6 10L15 16',
 boat:'M2 13L30 10 24 22 9 23Z M4 13L16 17 29 10 M9 23L16 17 24 22 M10 11L15 4 21 11 M3 27Q10 24 16 27T29 25',
 pier:'M2 22L19 12 30 16 16 26Z M5 23L5 28 M15 25L15 30 M27 18L27 24 M11 17L22 21 M15 14L26 18 M10 6L5 13 3 9 M23 2L18 7 15 4'
})

function icon(n){return '<svg aria-hidden="true" width="1.5em" height="1.5em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+(strokes[n]||strokes.star)+'"/></svg>'}
function notice(msg){const el=$('#notice');(dialog.open?dialog:document.body).append(el);el.textContent=msg;el.classList.add('on');clearTimeout(pop);pop=setTimeout(()=>el.classList.remove('on'),2100)}
async function share(route,title){
 const url=new URL(location.href);url.hash=route
 url.search=''
 if(url.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(url.hostname)){
   const publishedBase=location.pathname.includes('/grumo-world/')?'https://c1120743900-lab.github.io/grumo-world/':'https://grumo-world.netlify.app/'
   url.href=publishedBase+'#'+route
 }
 try{
 if(navigator.share)await navigator.share({url:String(url),title:'格鲁莫 · '+title})
 else{await navigator.clipboard.writeText(String(url));notice('已复制作品链接')}
 }catch(e){if(e.name!=='AbortError')window.prompt('复制作品链接',String(url))}
}
function actorDraw(c,id,x,foot,w,h,sec,ms=-1,look=null,blink=0){
 const [dx,dy,bw,bh]=I.body26[id],size=Math.min(w/bw,h/bh)
 const a=I.step26({id,x,y:foot-bh*size/2},ms,x+40,foot-h*.95)
 if(id===20)a.u=ms<0?1:1-I.BeamInk.E(ms,60,340)+I.BeamInk.E(ms,2010,2700)
 c.save();c.translate(x,foot);c.rotate(a.r);c.scale(size,size);c.translate(-dx+a.tx,-dy-bh/2-a.h)
 I.crit26(c,id,a.u,look||a.look,blink,sec,a.pass);c.restore()
}
function coda(movie){
 if(movie.querySelector('.ear'))return
 const el=document.createElement('canvas');el.className='ear';el.width=330;el.height=130;movie.append(el)
 const c=el.getContext('2d')
 I.ger.draw(c,165,393,390,0,{gaze:[.1,-1],lean:0,swing:0,blink:0})
}
function sheet(cls){G.sheet(cls)}
const el=(tag,cl,txt)=>{const a=document.createElement(tag);if(cl)a.className=cl;if(txt!=null)a.textContent=txt;return a}
function button(txt,fn,cls){const a=el('button',cls,txt);a.onclick=fn;return a}
function link(txt,href,cls){const a=el('a',cls,txt);a.href=href;return a}
function detail(id){
 const b=G.books[id],p=G.cast[id-1];if(!p)return
 sheet('portrait');dialog.setAttribute('aria-label',p.cn)
 const art=el('img');art.src=G.actor(id);art.alt=p.cn;const copy=el('div')
 copy.append(el('h2','',p.cn+'  '+p.en),link(p.place,'#map/'+(1+G.zones.findIndex(z=>z[0]===p.place)),'spot'),el('p','',b.habit))
 copy.append(link('读《'+p.title+'》','#shelf/'+id,'lines'))
 for(let f of G.films.filter(f=>f.actors.includes(id)))copy.append(link('看《'+f.title+'》','#shows/'+f.id,'lines'))
 copy.append(link('夜访簿',G.home+'lamp/'+id,'small'),link('居民档案',G.home+'person/'+id,'small'),button('分享',()=>share('cast/'+id,p.cn),'small'))
 v.append(art,copy)
}
function directory(mode='',activeId){
 sheet('directory');dialog.setAttribute('aria-label','今晚节目单')
 const here=document.body.dataset.room,now=location.hash.slice(1)||here
 const rows=[['看动画','shows','projector'],['玩游戏','play','drum'],['遇见居民','cast','look'],['读故事','shelf','mail'],['世界地图','map','boat'],['回到河岸','world','pier']]
 const cats=[['影片','全部影片'],['居民','居民簿'],['故事','故事架'],['游戏','游戏列表']]
 const clean=s=>String(s).normalize('NFKC').replace(/[\s，,。？！、!?·《》]/g,'').toLowerCase()
 const all=[...G.films.map(f=>[f.title,'#shows/'+f.id,'影片',f.actors.map(i=>G.cast[i-1].cn).join(' '),G.seconds(f.duration)]),
 ...G.cast.map(c=>[c.cn+'  '+c.en,'#cast/'+c.id,'居民',c.place,c.place]),
 ...G.cast.map(c=>[c.title,'#shelf/'+c.id,'故事',c.cn+' '+c.en+' '+G.books[c.id].story,c.cn]),
 ...G.zones.map((z,i)=>[z[0],'#map/'+(i+1),'地点']),
 ...G.games.map(([t,d,h])=>[t,h,'游戏',d]),
 ...G.downloads.map(([t,d,h])=>[t,h,'下载',d]),...G.getExtras().map((e,i)=>[e.title,'#new/'+(i+1),'新到']),
 ...G.other.slice(4).map(([t,d,h])=>[t,h,'作品',d]),...(window.exhibits33||[]).map(([t,h])=>[t,h,'原作']),
 ...rows.map(([x,y])=>[x,'#'+y,'入口']),['作品与合作','#studio','入口','后台 幕后 布展 介绍 提案'],['下载','#carry','入口']]
 const head=el('header'),q=el('input')
 q.type='search';q.placeholder='搜影片、居民、故事、地点或游戏';q.autocomplete='off';q.setAttribute('aria-label','搜索全部作品')
 const top=el('div','brand34');top.innerHTML='<img alt="" src="art/actor1.webp"><span>今晚节目单</span>'
 const field=el('label','find34');field.innerHTML=icon('find');field.append(q)
 head.append(top,field)
 const pad=el('div','pad'),foot=el('footer'),ann=el('span','sr34')
 ann.setAttribute('role','status')
 function flag(sound){
   const b=button('',()=>{
    if(sound){muted=!muted;save('gr33.hush',+muted);wake();sync();if(!muted)tone('wood',.8,.73)}
    else {still=!still;save('gr33.still',+still)}
    settings();draw()
   })
   function draw(){
    const on=sound?!muted:!G.reduced
    b.setAttribute('aria-pressed',on);b.innerHTML=icon(sound?(on?'sound':'mute'):'motion')+'<span>'+(sound?'声音':'动效')+(on?'开':'关')+'</span>'
    b.disabled=!sound&&media.matches
    if(b.disabled)b.title='系统已开启减少动态'
   }
   draw();return b
 }
 const again=button('',()=>G.go('intro')),send=button('',()=>share(now,'格鲁莫世界'))
 again.innerHTML=icon('replay')+'<span>重看开场</span>';send.innerHTML=icon('share')+'<span>分享</span>'
 foot.append(flag(true),flag(false),again,send)
 v.append(head,pad,foot,ann)
 const jump=(title,path)=>{
   const a=link('', '#'+path)
   if(here===path)a.setAttribute('aria-current','page')
   a.append(el('span','',title))
   return a
 }
 let current=''
 function show(cat='',first=false){
   current=cat
   pad.replaceChildren();pad.scrollTop=0
   const word=clean(q.value)
   dialog.classList.toggle('finding',!!(cat||word))
   if(!word&&!cat){
    pad.setAttribute('aria-label','节目单')
    const idx=el('div','jump')
    for(const [t,a,n] of rows){
     const tag=jump(t,a);tag.insertAdjacentHTML('afterbegin',icon(n));idx.append(tag)
    }
    const short=el('div','indexlinks')
    for(const [key,name] of cats)short.append(button(name,()=>show(key)))
    const tail=el('div','stub34')
    tail.append(jump('作品与合作','studio'),jump('下载','carry'),button('原作档案',()=>show('原作')))
    if(G.getExtras().length)tail.append(jump('新到','new'))
    const last=G.films.find(f=>f.id===G.lastFilm())
    const stub=last?link('上次看过　《'+last.title+'》','#shows/'+last.id,'recall34'):link('今夜检票　布莱 · Brel','#cast/1','recall34')
    pad.append(idx,short,tail,stub)
    return
   }
   const hits=all.filter(([t,h,a,x])=>cat?a===cat:clean(t+' '+a+' '+(x||'')).includes(word))
   const start=button('',()=>{q.value='';show('');q.blur()},'reset')
   start.innerHTML=icon('prev')+'节目单'
   const line=el('div','dirback34')
   line.append(start,el('span','',((cats.find(x=>x[0]===cat)||[])[1]||cat||'搜索结果')+'　'+hits.length))
   pad.append(line);pad.setAttribute('aria-label',cat||'搜索结果')
   ann.textContent='找到 '+hits.length+' 项'
   if(!hits.length)pad.append(el('p','','没找到。换个字试试？'),button('清除搜索',()=>{q.value='';show();q.focus()},'clear35'))
   let last='',target
   for(const [t,h,a,x,sub] of hits){
      if(!cat&&last!==a)pad.append(el('h3','',last=a))
      const to=link('',h,'entry')
      if(a==='居民'||a==='影片'){
       const img=el('img');img.alt='';img.loading='lazy'
       img.src=a==='居民'?G.actor(+h.split('/')[1]):'art/quick/f-'+h.split('/')[1]+'.webp'
       to.append(img)
      }
      if(a==='下载')to.download=h.split('/').pop()
      if(a==='居民'&&activeId&&h==='#cast/'+activeId){target=to;to.setAttribute('aria-current','true')}
      to.append(el('span','',t),el('small','',sub||'›'));pad.append(to)
   }
   if(first&&target)requestAnimationFrame(()=>{if(target.isConnected)target.scrollIntoView({block:'center'})})
 }
 let editing=false
 q.addEventListener('compositionstart',()=>{editing=true})
 q.addEventListener('compositionend',()=>{editing=false;show()})
 q.oninput=e=>{if(!editing&&!e.isComposing)show()}
 q.onkeydown=e=>{if(editing||e.isComposing)return;if(e.key==='Enter'){e.preventDefault();q.blur();pad.querySelector('.entry')?.focus()}else if(e.key==='Escape'&&(q.value||current)){e.preventDefault();e.stopPropagation();q.value='';show()}}
 const fit=()=>{const vp=window.visualViewport;dialog.style.setProperty('--visible34',(vp?.height||innerHeight)+'px');dialog.style.setProperty('--offset34',(vp?.offsetTop||0)+'px')}
 fit();window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',fit)
 dialog.addEventListener('close',()=>{window.visualViewport?.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('scroll',fit)}, {once:true})
 show(mode==='放映'?'影片':mode,true)
}
function settings(){document.documentElement.classList.toggle('quiet',G.reduced);dispatchEvent(new Event('gr-settings'))}
Object.assign(G,{tone,ambient,icon,read,save,share,notice,actorDraw,coda,el,button,link,directory,detail,lastFilm:()=>read('grumo.last28')||''})
Object.defineProperties(G,{muted:{get:()=>muted},reduced:{get:()=>media.matches||still}})
media.addEventListener?.('change',settings);settings()
function preferences35(){
 muted=read('gr33.hush')==='1';still=read('gr33.still')==='1';sync();settings()
}
window.addEventListener('pageshow',e=>{if(e.persisted)preferences35()})
window.addEventListener('storage',e=>{if(['gr33.hush','gr33.still'].includes(e.key))preferences35()})
$('.cross').innerHTML=icon('close');$('.cross').onclick=()=>{if(dialog.classList.contains('film'))G.clearView();dialog.close()}
dialog.addEventListener('close',()=>{if(!dialog.open){G.clearView();document.body.append($('#notice')||el('div',''))}})
dialog.addEventListener('click',e=>{
 if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}
 if(e.target.closest('a[href^="#"]'))dialog.close()
})
// Native dialog focus restoration on touch varies. Avoid painting an automatic keyboard cue.
let keys=false
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.keyCode===229)return
 if(['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){
   document.documentElement.classList.add('keys35');keys=true
 }
 if(e.key!=='Tab'||!dialog.open)return
 const ring=Array.from(dialog.querySelectorAll('button,a[href],input,summary,video[controls],[tabindex="0"]')).filter(v=>!v.disabled&&v.getClientRects().length&&!v.closest('[inert]'))
 if(!ring.length)return
 let a=ring[0],z=ring[ring.length-1],at=document.activeElement
 if((at===a&&e.shiftKey)||(at===z&&!e.shiftKey)||!dialog.contains(at)){
   e.preventDefault();(e.shiftKey?z:a).focus({preventScroll:true})
 }
},true)
document.addEventListener('pointerdown',()=>{keys=false;document.documentElement.classList.remove('keys35')},true)
$('#directory').onclick=()=>{directory();tone('paper')}
})();