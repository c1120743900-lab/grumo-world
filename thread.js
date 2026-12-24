// A single, folded edge. Do not mount in embedded panels or exported blob miniatures.
(()=>{
 if(window!==window.top||!document.currentScript||!/^https?:|^file:/.test(location.protocol))return
 const src=document.currentScript.src
 const base=new URL('index.html',src).href
 const legacy=decodeURIComponent(location.pathname).endsWith('/work/27/格鲁莫世界/index.html')
 const returnGame=document.querySelector('a[href*="#play/"]')
if(returnGame && /^#play\/[1-6]$/.test(returnGame.hash)){
  const id=Number(returnGame.hash.slice(-1))
  const doc=document, body=doc.body, head=doc.querySelector('header'),host=doc.createElement('div')
  const path=p=>new URL(p,src).href
  body.dataset.game35=id;head.id='gameBar35';host.id='river-stub-33'
  const style=doc.createElement('style')
  style.textContent="@font-face{font-family:LongBrush;src:url(__BASE__art/brush.woff2);font-display:swap}\n#river-stub-33 .goBack35 {position:fixed;display:grid;place-items:center;top:max(9px,env(safe-area-inset-top));left:max(13px,env(safe-area-inset-left));height:46px;width:46px;transform:none;padding:0;border:0;z-index:99;color:#fff0cb;background:#10243c;box-shadow:0 0 0 1.3px #eed7ad55;border-radius:58% 43% 63% 44%;line-height:1}\n#river-stub-33 .goBack35 svg{width:26px;height:26px;transform:none}\n#river-stub-33 .goBack35:focus-visible {outline:3px solid #a0452b;outline-offset:2px}\nbody[data-game35] header {width:100%;max-width:none;align-items:center;display:flex;justify-content:center;padding:0 max(97px,env(safe-area-inset-right)) 0 max(66px,env(safe-area-inset-left));height:calc(max(8px,env(safe-area-inset-top)) + 55px);padding-top:max(8px,env(safe-area-inset-top));margin:0;left:0;right:0;gap:0;border-bottom:none}\nbody[data-game35] header :is(.title,.brand){display:none}\nbody[data-game35] header :is(nav,.tools){justify-content:center;display:flex;gap:min(2vw,16px);align-items:center;font-size:clamp(14px,min(3.9vw,2.4dvh),22px);line-height:1;white-space:nowrap}\nbody[data-game35] header :is(nav,.tools)>* {min-height:44px;display:inline-flex;align-items:center;justify-content:center;min-width:43px;letter-spacing:0}\nbody[data-game35] header :is(nav,.tools) svg{max-width:20px;height:20px}\nbody[data-game35=\"3\"] header nav {justify-content:space-between;padding:0}\nbody[data-game35=\"3\"] header {padding-left:max(73px,env(safe-area-inset-left));padding-right:max(105px,env(safe-area-inset-right))}\nbody[data-game35=\"3\"] header #cast{color:#f4dfa3}\nbody[data-game35=\"4\"] header #sound{min-width:44px}\nbody[data-game35=\"4\"] header #sound svg{width:24px;height:24px}\nbody[data-game35=\"4\"] #by{position:relative}\nbody[data-game35=\"4\"] #by::before{content:\"\";display:block;position:absolute;left:0;bottom:-5px;border-bottom:3px solid #f8c463;width:var(--progress35,0)}\nbody[data-game35=\"4\"] #by.live35::after{content:\"\";display:inline-block;position:absolute;left:calc(100% + .6em);top:.19em;transform:rotate(-9deg);width:.73em;height:.79em;background:currentColor;clip-path:polygon(0 80%,8% 30%,21% 30%,21% 80%,33% 80%,37% 0,53% 0,55% 80%,71% 80%,75% 40%,92% 40%,87% 80%)}\nbody[data-game35=\"5\"] header{top:0;gap:16px}\nbody[data-game35=\"5\"] header span:empty{display:none}\nbody[data-game35=\"5\"] header #sound::after{right:-8px}\nbody[data-game35=\"5\"] #breeze {position:relative;padding-bottom:6px}\nbody[data-game35=\"5\"] #breeze:after{content:\"\";position:absolute;left:40%;bottom:0;width:20%;height:3px;background:#f4d075;transform-origin:left;transform:scaleX(var(--wind35,1))}\nbody[data-game35=\"6\"] header span{font:clamp(16px,4vw,26px)/1.1 LongBrush,Kaiti,serif}\nbody[data-game35=\"6\"] #still22[data-act=found] .btSave{color:#97311e;text-decoration:underline;text-underline-offset:5px}\nbody[data-game35=\"6\"] #still22 .btFinder:focus-visible{outline:3px solid #0b3754}\nbody[data-game35].still35 *:not(canvas){transition:none!important;animation-duration:.01ms!important}\n@media(max-width:359px){\n body[data-game35] header :is(nav,.tools){gap:3px}\n body[data-game35] header :is(#choose,#keep,#route34,#save){gap:2px;font-size:13px}\n body[data-game35] header :is(#choose,#keep,#route34,#save) svg{display:none}\n body[data-game35] header :is(#cast,#sound){font-size:14px}\n body[data-game35=\"4\"] header :is(.pick,#gift){font-size:13px}\n body[data-game35=\"3\"] header{padding-left:64px;padding-right:95px}\n body[data-game35=\"3\"] header #sound::before {display:none}\n}\n@media(min-width:970px){\n body[data-game35] header {height:74px;padding:8px 110px 0}\n #river-stub-33 .goBack35 {top:15px;left:18px}\n body[data-game35] header :is(nav,.tools) {gap:27px}\n}\n@media(orientation:landscape) and (max-height:510px){\n body[data-game35] header{height:56px}\n body[data-game35=\"5\"] header{justify-content:flex-end}\n body[data-game35=\"5\"] header #sound{margin-left:14px}\n}\n\n\nbody[data-game35=\"3\"] header nav {width:100%;max-width:960px;justify-content:space-between}\nbody[data-game35=\"3\"] header button {z-index:4;background:#102841;padding:.22em .44em}\nbody[data-game35=\"3\"] header #sound,body[data-game35=\"3\"] header #cast {font-size:clamp(15px,min(3.9vw,2.3dvh),24px)}\nbody[data-game35=\"3\"] header #sound{font-size:0;padding:9px;display:flex}\nbody[data-game35=\"3\"] header #sound:before{display:none}\nbody[data-game35=\"3\"] header #sound:after {content:'';display:block;width:24px;height:24px;background:center/contain no-repeat url(__BASE__art/play35/sound.svg)}\nbody[data-game35=\"3\"] header #sound[aria-pressed=false]:after{background-image:url(__BASE__art/play35/mute.svg)}\nbody[data-game35=\"3\"] header #cast {margin:0;transform:rotate(-1deg)}\n@media (orientation:portrait) {\n body[data-game35=\"3\"] header#bar,body[data-game35=\"3\"] header{padding-left:62px;padding-right:98px}\n body[data-game35=\"3\"] #drum35{top:49px}\n body[data-game35=\"3\"] header #cast {font-size:16px}\n body[data-game35=\"3\"] #intro{margin-bottom:clamp(13px,2.6dvh,35px)}\n body[data-game35=\"3\"] header #sound,body[data-game35=\"3\"] header #cast{background:transparent}\n}\n@media (max-height:700px) and (orientation:portrait){\n body[data-game35=\"3\"] #drum35{top:44px;width:40px}\n body[data-game35=\"3\"] header #cast{font-size:14px}\n body[data-game35=\"3\"] main{padding-top:26px;padding-bottom:19px}\n body[data-game35=\"3\"] #intro{margin-bottom:12px}\n}\n@media (max-height:610px) and (orientation:portrait){\n body[data-game35=\"3\"] main{padding-top:29px;padding-bottom:18px}\n body[data-game35=\"3\"] #drum35{top:43px;width:38px}\n body[data-game35=\"3\"] #intro{margin-bottom:8px}\n body[data-game35=\"3\"] #echo34 {padding-block:6px}\n body[data-game35=\"3\"] #compose {padding-top:7px;gap:2px}\n}\n@media(max-width:360px){body[data-game35=\"5\"] footer{bottom:3.7%}}\n@media (orientation:landscape) and (max-height:600px){\n body[data-game35=\"5\"] header{justify-content:space-between;left:auto;right:0;padding-left:78px;top:4px}\n body[data-game35=\"5\"] header #sound::after{display:none}\n body[data-game35=\"5\"] header #sound{margin-left:0}\n}\n\nbody #gameBar35 nav {justify-content:space-between}\nbody[data-game35=\"2\"] #gameBar35 nav,body[data-game35=\"4\"] #gameBar35 nav {justify-content:center}\nbody[data-game35=\"3\"] #gameBar35 nav{width:100%;justify-content:space-between;margin:0 auto;max-width:900px}\nbody[data-game35=\"3\"] #gameBar35 nav #cast{padding:0;font-size:clamp(14px,4vw,21px)}\nbody[data-game35=\"3\"] #gameBar35 nav #sound{margin:0;padding:0}\nbody[data-game35=\"3\"] #gameBar35 nav>* {line-height:1.15;min-width:44px}\n@media(max-width:360px){body[data-game35=\"3\"] #gameBar35 nav #cast{font-size:14px}}\n\n@media(orientation:portrait){\n body[data-game35=\"3\"] #drum35{top:max(61px,calc(env(safe-area-inset-top) + 54px))}\n}\n@media(orientation:portrait) and (max-height:650px){\n body[data-game35=\"3\"] #drum35{top:60px;width:40px}\n}\n\n/* Old lower-right menu reserved a large strip below every game. */\nbody[data-game35=\"1\"] #world,body[data-game35=\"2\"] #paper,body[data-game35=\"4\"] footer{padding-bottom:max(16px,env(safe-area-inset-bottom))}\nbody[data-game35=\"3\"],body[data-game35=\"6\"]{padding-bottom:env(safe-area-inset-bottom)}\n@media(orientation:portrait) and (min-aspect-ratio: 1/2) {\n body[data-game35=\"3\"] main{width:min(93vw,63dvh,854px);padding-top:clamp(39px,8dvh,104px);padding-bottom:3dvh}\n body[data-game35=\"3\"] #drum35{width:min(7.2dvh,79px)}\n body[data-game35=\"3\"] #intro h1{font-size:min(8vw,4.65dvh)}\n body[data-game35=\"3\"] #echo34{padding-block:1.8dvh;gap:1dvh}\n body[data-game35=\"3\"] #compose{padding-block:1dvh;gap:.4dvh}\n}\n@media(orientation:portrait) and (min-aspect-ratio: 1/2) and (max-height:810px) {\n body[data-game35=\"3\"] #drum35{width:min(6dvh,56px)}\n body[data-game35=\"3\"] #intro {margin-bottom:1.5dvh}\n}\n@media(orientation:portrait) and (max-height: 630px){\n body[data-game35=\"3\"] main{width:min(94vw,57dvh)}\n}\n".replaceAll("__BASE__",new URL(".",src).href)
  doc.head.append(style)
  function pref(key,v){try{if(v===undefined)return localStorage.getItem('gr33.'+key)==='1';localStorage.setItem('gr33.'+key,v?'1':'0')}catch{}}
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  function motion(){body.classList.toggle('still35',still.matches||pref('still'));doc.dispatchEvent(new Event('gr35-motion'))}
  motion();still.addEventListener?.('change',motion)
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
  const games35=['格鲁莫世界/月亮','格鲁莫世界/字跑了','格鲁莫世界/别打拍子','格鲁莫世界/各响各的','格鲁莫世界/还没落地','别眨眼！·格鲁莫合影'].map(s=>path('work/27/'+s+'.html'))
  const titles=['月亮，借我一下','字跑了！','格鲁，别打拍子！','各响各的','还没落地','别眨眼！']
  returnGame.setAttribute('aria-label','回到游乐场');returnGame.title='回到游乐场'
  returnGame.classList.add('goBack35');returnGame.removeAttribute('style')
  let logo=returnGame.querySelector('#logo')
  if(logo){logo.hidden=true;logo.style.display='none';body.append(logo)}
  returnGame.innerHTML=icon('back')
  let returning35=false
  returnGame.addEventListener('click',e=>{
   if(e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return
   let from=window.navigation?.entries().slice(0,window.navigation.currentEntry.index).at(-1)?.url
   if(!from||new URL(from).hash!==returnGame.hash||new URL(from).origin!==location.origin)return
   if(new URL(from).pathname.replace(/index\.html$/,'')!==new URL(base).pathname.replace(/index\.html$/,''))return
   e.preventDefault()
   if(!returning35){returning35=true;doc.dispatchEvent(new Event('gr34-menu'));history.back()}
  })
  window.addEventListener('pageshow',e=>{if(e.persisted&&returning35){returning35=false;doc.dispatchEvent(new Event('gr34-resume'))}})

  if(id===5)head.querySelector('a[href*="watch/pop"]').href=base+'#shows/pop'
  host.append(returnGame)
  const btn=doc.createElement('button')
  btn.className='ticket35 fold';btn.setAttribute('aria-label','打开全站目录');btn.setAttribute('aria-haspopup','dialog')
  host.append(btn);body.prepend(host)
  const jump=[['看动画','shows','projector'],['玩游戏','play/'+id,'drum'],['遇见居民','cast','look'],['读故事','shelf','mail'],['世界地图','map','boat'],['回到河岸','world','pier']]
  const toggle=()=>doc.querySelector(id===6?'.btSound':'button#sound')
  const setHush=()=>{if(pref('hush')&&toggle()?.getAttribute('aria-pressed')==='true')toggle().click()}
  setHush()
  doc.addEventListener('click',e=>{
    let b=toggle()
    if(b&&b.contains(e.target))pref('hush',b.getAttribute('aria-pressed')==='false')
  })
  // Scope the programme to the current page. The game is paused and retains its state.
  const slot=doc.createElement('div');host.append(slot)
  const root=slot.attachShadow({mode:'open'})
  root.innerHTML='<style>'+"*,*::before,*::after{box-sizing:border-box}\ndialog{padding:16px 22px 14px;min-height:0;margin:auto;max-width:96vw;width:454px;max-height:min(94dvh,calc(var(--usable) - 18px));height:min(498px,calc(var(--usable) - 20px));background:#fff1ce url(__BASE__art/paper.png);color:#172939;border:0;font:19px/1.3 LongBrush,Kaiti,serif}\ndialog[open]{display:flex;flex-direction:column;overflow:auto}\ndialog::backdrop{background:#071525be}\nbutton,input,a{font:inherit;color:inherit;text-decoration:none}\nbutton,a{border:0;display:inline-flex;align-items:center;justify-content:center;min-height:44px;gap:.28em;background:none;cursor:pointer;padding:0}\ninput{border:0;border-bottom:1.5px solid #813a2999;margin:0;width:100%;min-height:42px;background:none;font:16px/1.3 system-ui,sans-serif;color:#152a40;padding:0 4px}\ninput::placeholder{color:#5b5753}\na:hover,button:hover{text-decoration:underline;text-underline-offset:.32em}\na:active,button:active{transform:translateY(1px)}\n:focus-visible{outline:2px solid #153b54;outline-offset:-1px}\nheader{display:flex;align-items:center;justify-content:space-between;font-size:25px}\nheader img{object-fit:contain;width:52px;height:51px}\nheader button{width:44px;height:44px;font-size:17px}\nheader strong{font-weight:400}\nmain{flex:1;overflow:auto;overscroll-behavior:contain;min-height:99px;padding:6px 0}\nsection,nav,aside,footer{display:grid;align-items:center;grid-template-columns:repeat(2,1fr)}\nsection a{min-height:60px;gap:.32em;position:relative;font-size:clamp(18px,5.3vw,23px);white-space:nowrap}\nsection svg{width:1.38em}\na[aria-current]::after{content:\"\";width:9px;height:9px;border-radius:60% 41% 51% 45%;border:1px solid #fff4ba;box-shadow:0 0 0 1px #772719;background:#142d43;position:absolute;right:4%}\nnav,aside,footer{border-top:1px solid #5831214d;font:15px/1.2 system-ui,sans-serif}\nnav,footer{grid-template-columns:repeat(4,1fr)}\naside{grid-template-columns:1.4fr .8fr 1fr;font-size:14px}\nfooter{padding-top:8px;font-size:14px;white-space:nowrap}\nfooter a,footer button{flex-direction:column}\noutput{font:13px/1.2 system-ui,sans-serif;overflow-wrap:anywhere}\nmain>a,main>button{display:flex;justify-content:flex-start;padding-left:.7em;font-size:18px}\n.cap{position:sticky;top:0;display:flex;gap:7px;align-items:center;font-size:16px;z-index:2;background:#fef0c9}\n.cap button{margin-right:auto;color:#932c1f}\n@media(max-width:360px),(max-height:540px){dialog{height:min(423px,calc(var(--usable) - 20px));padding:6px 13px 9px}nav,footer,aside{font-size:13px}section a{min-height:47px}header img{height:38px}header{font-size:22px}section a[aria-current]::after{right:0}}\n@media(max-height:430px){footer a,footer button{min-height:36px}footer svg{display:none}footer{padding-top:1px}header img{height:29px}header button{height:34px;min-height:34px}}\n\n".replaceAll("__BASE__",new URL(".",src).href)+'</style><dialog aria-label="今晚节目单"><header><img src="'+path('art/actor1.webp')+'" alt=""><strong>今晚节目单</strong><button id="exit" aria-label="收起目录">'+icon('close')+'</button></header><input type="search" autocomplete="off" aria-label="搜索全部作品" placeholder="搜片名、居民、故事或地点"><main></main><footer><button id="hush"></button><button id="motion"></button><a href="'+base+'#intro">'+icon('replay')+'重看开场</a><button id="share">'+icon('share')+'分享</button></footer><output></output></dialog>'
  const $=sel=>root.querySelector(sel),d=$('dialog'),field=$('input'),out=$('main'),exit=$('#exit'),done=$('output')
  if(!d.showModal){d.showModal=()=>{d.setAttribute('open','');host.nextElementSibling?.setAttribute('inert','')};d.close=()=>{d.removeAttribute('open');host.nextElementSibling?.removeAttribute('inert');d.dispatchEvent(new Event('close'))}}
  function settings(){
   for(let [key,label,n,yes] of [['hush','声音',pref('hush')?'mute':'sound',!pref('hush')],['motion','动效','motion',!(pref('still')||still.matches)]]){
    let b=$('#'+key);b.innerHTML=icon(n)+label+(yes?'开':'关');b.setAttribute('aria-pressed',yes)
    b.disabled=key==='motion'&&still.matches
   }
  }
  $('#hush').onclick=()=>{
   let muted=!pref('hush');pref('hush',muted)
   doc.dispatchEvent(new Event('gr35-hush'))
   settings()
  }
  $('#motion').onclick=()=>{pref('still',!pref('still'));motion();settings()}
  $('#share').onclick=async()=>{
   const url=new URL(base)
   url.hash='play/'+id
   if(url.protocol==='file:'||url.hostname==='127.0.0.1'||url.hostname==='localhost')url.href='https://grumo-world.netlify.app/#play/'+id
   try{if(navigator.share)await navigator.share({title:titles[id-1]+' · 格鲁莫',url:url.href})
     else {await navigator.clipboard.writeText(url.href);done.textContent='已复制游戏入口'}
   }catch(e){if(e.name!=='AbortError'){done.textContent=url.href;done.tabIndex=0}}
  }
  let composing=false,loading=false,index='',catalogFailed=false
  const cats=['影片','居民','故事','游戏']
  function tag(name,url,symbol){
   let a=doc.createElement('a');a.href=base+'#'+url
   if(symbol)a.innerHTML=icon(symbol);a.append(doc.createTextNode(name))
   if(url==='play/'+id)a.setAttribute('aria-current','page')
   return a
  }
  function action(name,fn){let a=doc.createElement('button');a.textContent=name;a.onclick=fn;return a}
  const normalize=t=>String(t).normalize('NFKC').replace(/[\s，,。？！、!?·《》]/g,'').toLowerCase()
  function present(){
   out.replaceChildren();out.scrollTop=0
   const k=normalize(field.value)
   if(!index&&!k){
    const h=doc.createElement('section'),links=doc.createElement('nav'),sub=doc.createElement('aside')
    jump.forEach(row=>h.append(tag(...row)))
    cats.forEach((n,j)=>links.append(action(['全部影片','居民簿','故事架','游戏列表'][j],()=>{index=n;present();out.querySelector('button').focus()})))
    sub.append(tag('作品与合作','studio'),tag('下载','carry'),tag('全部作品','directory'))
    out.append(h,links,sub);return
   }
   const c=window.CATALOG28||{films:[],cast:[]}
   const all=[...c.films.map(f=>[f.title,'shows/'+f.id,'影片',f.actors.map(i=>c.cast[i-1].cn).join(' ')]),...c.cast.map(c=>[c.cn+' '+c.en,'cast/'+c.id,'居民',c.place]),...c.cast.map(c=>[c.title,'shelf/'+c.id,'故事',c.cn+c.en]),...titles.map((t,i)=>[t,'play/'+(i+1),'游戏']),...['幕布林','倒着长的邮局','失物坡','没睡的山','半拍码头','白纸河'].map((t,i)=>[t,'map/'+(i+1),'地点']),...jump.map(([t,h])=>[t,h,'入口']),['作品与合作','studio','入口'],['下载','carry','入口']]
   let hits=all.filter(([name,path,kind,more])=>index?kind===index:normalize(name+kind+(more||'')).includes(k))
   let back=action('返回节目单',()=>{index=field.value='';present();field.blur();exit.focus()})
   const cap=doc.createElement('div');cap.className='cap';cap.append(back,index||'搜索',String(hits.length));out.append(cap)
   if(!hits.length)out.append(action(catalogFailed?'目录未载入，重新加载':!window.CATALOG28?'正在展开…':'没有找到，清除搜索',()=>{if(catalogFailed){load();return}field.value=index='';present();field.focus()}))
   for(let [t,a,n] of hits){
    const row=tag(index?t:n+'　'+t,a)
    if(n==='游戏')row.href=games35[Number(a.slice(-1))-1]
    out.append(row)
   }
  }
  field.oninput=()=>{if(!composing){index='';present()}}
  field.oncompositionstart=()=>composing=true
  field.oncompositionend=()=>{composing=false;field.oninput()}
  function load(){
   if(!loading&&!window.CATALOG28){
    loading=true;catalogFailed=false
    const s=doc.createElement('script');s.src=path('catalog.js?r=35')
    s.onload=s.onerror=()=>{loading=false;catalogFailed=!window.CATALOG28;if(!composing&&(index||field.value))present()}
    doc.head.append(s)
   }
  }
  d.addEventListener('keyup',e=>e.stopPropagation())
  document.addEventListener('focusin',e=>{if(d.open&&!e.composedPath().includes(slot))exit.focus()})
  function fit(){d.style.setProperty('--usable',Math.round(window.visualViewport?.height||innerHeight)+'px')}
  btn.onclick=()=>{doc.documentElement.dataset.program35='';doc.dispatchEvent(new Event('gr34-menu'));field.value=index=done.textContent='';settings();present();fit();load();d.showModal();exit.focus({preventScroll:true})}
  window.visualViewport?.addEventListener('resize',fit)
  exit.onclick=()=>d.close()
  d.addEventListener('close',()=>{delete doc.documentElement.dataset.program35;doc.dispatchEvent(new Event('gr34-resume'));btn.focus({preventScroll:true})})
  d.addEventListener('cancel',e=>{if(composing)e.preventDefault()})
  d.addEventListener('click',e=>{if(e.target===d){const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close()}})
  d.addEventListener('keydown',e=>{
   e.stopPropagation()
   if(composing||e.isComposing||e.keyCode===229)return
   if(e.key==='Escape'){e.preventDefault();d.close();return}
   if(e.key==='Enter'&&e.target===field&&field.value){const a=out.querySelector('a');if(a){e.preventDefault();a.click()}}
   if(e.key==='Tab'){
    const all=[...d.querySelectorAll('a,button:not(:disabled),input')],active=root.activeElement
    if((e.shiftKey&&active===all[0])||(!e.shiftKey&&active===all.at(-1))){e.preventDefault();(e.shiftKey?all.at(-1):all[0]).focus()}
   }
  })
  window.addEventListener('keydown',e=>{
   if(!d.open&&e.key==='Escape'&&!e.defaultPrevented&&!e.isComposing&&!doc.querySelector('dialog[open],#roster22:not([hidden])'))returnGame.click()
  })
  return
}


 if(returnGame){
   returnGame.setAttribute('aria-label','回到游乐场')
   returnGame.title='回到游乐场'
 }
 const host=document.createElement('div')
 host.id='river-stub-33'
 let slot=host.attachShadow({mode:'open'})
 const rows=[['河岸','world'],['放映室','shows'],['游乐场',returnGame?.hash.slice(1)||'play'],['夜读','shelf'],['居民','cast'],['地图','map'],['行李房','carry'],['作品与合作','studio']]
 slot.innerHTML='<style>'+
 '@font-face{font-family:river;src:url('+new URL('art/brush.woff2',base)+')}'+
 ':host{position:fixed;right:0;top:64%;z-index:9000;line-height:1;transform:none;font-family:river,STKaiti,KaiTi,serif}'+
 'button,a{font:inherit;color:inherit;text-decoration:none;cursor:pointer;background:none;border:0}button{margin:0}button:focus-visible,a:focus-visible{outline:3px dashed #e65d33}'+
 '.fold{display:block;pointer-events:auto!important;width:42px;height:52px;padding:0 3px 0 13px;color:#19223c;background:transparent;position:relative}'+
 '.fold svg{position:absolute;top:0;right:-14px;height:52px;width:51px;transition:right .16s;opacity:.93}.fold:hover svg,.fold:focus svg{right:-6px}'+
 'dialog{width:min(83vw,360px);max-height:79vh;border:0;margin:auto;background:#ffedc2 url('+new URL('art/paper.png',base)+');color:#102342;font:20px/1.4 river,STKaiti,KaiTi,serif;box-sizing:border-box;padding:23px 22px 28px}dialog::backdrop{background:#061225be}'+
 'dialog>div{display:grid;grid-template-columns:1fr 1fr;align-items:center;text-align:center}dialog a{display:block;padding:.54em 4px}dialog a:first-child,dialog a:hover{color:#af3b24}dialog>button{display:block;margin:0 0 10px auto;font-size:16px;padding:9px}dialog>a{margin:8px auto 0;border-top:1px dashed #604331;text-align:center;font-size:18px}'+
 '@media print{:host{display:none}}'+
 (legacy?':host{position:relative;inset:auto;display:block}.fold{width:62px}.fold svg{right:4px;transform:rotate(6deg)}':'')+
 '</style><button class="fold" aria-label="展开格鲁莫目录" aria-haspopup="dialog"><svg viewBox="0 0 52 54" fill="none"><path d="M6 2L55 4 55 50 5 52 1 44 3 12Z" stroke="#2c2026" stroke-width="2.5" fill="#ffd46a"/><path d="M10 20L27 18 M10 27L26 26M11 34L25 33" stroke="#491e1e" stroke-width="3" stroke-linecap="round"/><path d="M34 6L33 47" stroke="#ba3125" stroke-width="2" stroke-dasharray="4 3"/></svg></button>'+
 '<dialog aria-label="格鲁莫目录"><button>收起</button><div>'+rows.map(([t,a])=>'<a href="'+base+'#'+a+'">'+t+'</a>').join('')+'</div><a href="'+(base+'#directory')+'">全部作品与搜索'+'</a></dialog>'
 if(legacy){
   let nav=document.querySelector('body >header nav')
   if(nav){
    const st=document.createElement('style')
    st.textContent='body>header #links{display:none!important}body>header nav{display:flex!important;gap:20px!important;min-height:55px!important}body>header nav .brand{margin-right:auto}body>header nav .brand img{max-height:42px!important;width:auto}body>header nav .topTicket{font-size:17px!important}'
    document.head.append(st);nav.append(host)
   }else document.body.append(host)
 }else if(returnGame&&document.querySelector('header')){
   const id=Number(returnGame.hash.split('/').pop())
   const h=document.querySelector('header')
   let anchor=h.querySelector('.title,.brand')||h
   const s=document.createElement('style')
   s.textContent=':host{position:relative;pointer-events:auto!important;inset:auto;display:inline-flex;vertical-align:middle;flex:0 0 43px;max-width:43px;height:42px;align-items:center;line-height:1}.fold{width:42px;height:42px;padding:0}.fold svg{width:40px;height:40px;top:1px;right:0!important;transform:rotate(-5deg)}'
   slot.append(s)
   if(id===5){anchor=returnGame.parentElement;returnGame.textContent='游乐场';anchor.style.cssText+=';display:inline-flex;align-items:center;gap:4px';returnGame.style.padding='2px'}
   if(id===3||id===4)returnGame.textContent='游乐场'
   if(id<=4){
     const st=document.createElement('style')
     st.textContent='@media(max-width:640px){header .brand>span,header .title>.mini,header .brand>strong{display:none!important}header .brand,header .title{gap:3px!important} header nav{column-gap:7px!important}}@media(max-width:359px){header nav,header nav>*{font-size:13px!important;white-space:nowrap}header .brand img{width:55px!important}}'
     document.head.append(st)
   }
   anchor.append(host)
 }else document.body.append(host)
 const d=slot.querySelector('dialog')
 if(typeof d.showModal!=='function'){
  const compat=document.createElement('style')
  compat.textContent='dialog:not([open]){display:none!important}dialog[open]{position:fixed;display:block;top:12vh;left:0;right:0;z-index:9020;overflow:auto;box-shadow:0 0 0 160vmax rgba(11,19,41,.84)}'
  slot.append(compat)
  d.showModal=()=>{d.setAttribute('open','');d.querySelector('button').focus()}
  d.close=()=>{d.removeAttribute('open');document.dispatchEvent(new Event('gr34-resume'));slot.querySelector('.fold').focus()}
 }
 slot.querySelector('.fold').onclick=()=>{document.dispatchEvent(new Event('gr34-menu'));d.showModal()}
 d.addEventListener('close',()=>document.dispatchEvent(new Event('gr34-resume')))
 d.querySelector('button').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
 d.addEventListener('keydown',e=>e.stopPropagation())
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches
 try{
 if(motion||localStorage.getItem('gr33.still')==='1'){
   let style=document.createElement('style');style.media='screen'
   style.textContent='html{scroll-behavior:auto!important}body *:not(canvas){transition-duration:.01s!important}'
   document.head.append(style)
 }
 if(localStorage.getItem('gr33.hush')==='1'){
   let quiet=()=>{document.querySelectorAll('audio,video').forEach(v=>{if(!v.dataset.riverMuted){v.muted=true;v.dataset.riverMuted='1'}})}
   quiet();document.addEventListener('play',quiet,true)
   const a=document.getElementById('sound');if(a?.tagName==='BUTTON'&&a.getAttribute('aria-pressed')==='true')a.click()
 }
 }catch{}
})();