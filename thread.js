// A single, folded edge. Do not mount in embedded panels or exported blob miniatures.
(()=>{
 if(window!==window.top||!document.currentScript||!/^https?:|^file:/.test(location.protocol))return
 const src=document.currentScript.src
 const base=new URL('index.html',src).href
 const legacy=decodeURIComponent(location.pathname).endsWith('/work/27/格鲁莫世界/index.html')
 const returnGame=document.querySelector('a[href*="#play/"]')
 const host=document.createElement('div')
 host.id='river-stub-33'
 let slot=host.attachShadow({mode:'open'})
 const rows=[['河岸','world'],['放映室','shows'],['游乐场','play'],['夜读','shelf'],['居民','cast'],['地图','map'],['行李房','carry'],['后台','studio']]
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
 '<dialog aria-label="格鲁莫目录"><button>收起</button><div>'+rows.map(([t,a])=>'<a href="'+base+'#'+a+'">'+t+'</a>').join('')+'</div><a href="'+(returnGame?.href||base+'#directory')+'">'+(returnGame?'回到刚才的游戏':'全部作品与搜索')+'</a></dialog>'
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
   if(id===5){anchor=returnGame.parentElement;returnGame.textContent='返回';anchor.style.cssText+=';display:inline-flex;align-items:center;gap:4px';returnGame.style.padding='2px'}
   if(id===3&&matchMedia('(max-width:480px)').matches)returnGame.textContent='返回'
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
  d.close=()=>{d.removeAttribute('open');slot.querySelector('.fold').focus()}
 }
 slot.querySelector('.fold').onclick=()=>d.showModal()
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