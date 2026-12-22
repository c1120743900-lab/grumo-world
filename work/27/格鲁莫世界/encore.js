/* End of a single screening. The player, playlist and original article belong to app.js. */
;(()=>{
 'use strict'
 const root=document.getElementById('main')
 if(!root||window.grumoEncore23)return
 window.grumoEncore23=true
 const old='../../18/格鲁莫世界/'
 // Speaker, sentence break, action verb, existing destination and illustrated prop.
 const lines={
  pop:[19,'泡泡还在天上。','你来接？','送它一阵风','还没落地.html','bubble'],
  mirror:[29,'我可没躲。','你再挥一次？','去河对面挥手','../../19/格鲁莫世界/河对面.html','river'],
  quiet:[17,'还想鼓一次掌。','能不吵醒它们吗？','把掌声放轻',old+'把掌声放轻.html','duck'],
  geruo:[35,'歪一点点，','水就平了。','扶一扶画框','#frame','frame'],
  beak:[1,'这把椅子，','留给谁？','留一张票','#ticket/1','ticket'],
  twins:[26,'我眨眼的时候，','星星去哪儿了？','亲手翻动星星','#flip','star'],
  sun:[19,'我躲进去啦。','别让泡泡落地！','再吹一阵风','还没落地.html','bubble'],
  bookflip:[34,'书里少了一轮','小小的落日。','去修补铺',old+'补一轮落日.html','sun'],
  laugh:[4,'再来一场？','这回你教我。','画一个动作',old+'替我演一遍.html','pencil'],
  snap:[21,'别动，别动！','我还没眨完。','替大家按快门','#camera/21','camera'],
  found:[24,'还有一张凭条，','你来认领？','接手招领处','#lost/24','ticket'],
  bloom:[8,'这封信里，','还会开花吗？','陪我拆信','#cut','post'],
  snips:[8,'要是换你来剪，','花会落在哪儿？','拆开下一封信','#cut','post'],
  air:[7,'有些话，','不说也听得见。','寄一段空白',old+'倒着长的邮局.html#write','post'],
  echo:[4,'我的搭档，','连你也能学。','画一笔，演一场',old+'替我演一遍.html','pencil'],
  breath:[12,'再冒一个泡，','会多一位观众吗？','选一场加映',old+'白纸河加映场.html#play','bubble'],
  rain:[3,'雨下完了。','窗上还有一场。','去擦一扇窗',old+'雨落在了别处.html','rain'],
  hush:[27,'这一声太重了，','帮我拿一会儿？','替山保管一声','#keep','sound'],
  tide:[32,'船靠岸了，','还差最后一段。','送小鱼回家','#cove','fish'],
  rift:[28,'刚才那声笑，','能不能寄出去？','画一封哨信',old+'替我吹一声.html#hall/pen','sound'],
  door:[35,'钓到一扇门，','再钓一幅画？','去扶画框','#frame','frame'],
  shadow:[11,'幕布拉上了，','谁来提灯？','替我值一晚',old+'替我值一晚.html#hall','star'],
  lap:[6,'再多留一会儿，','就拍一张。','去河边拍张照','#camera','camera'],
  voice:[27,'不捏碎它，','声音能留多久？','收下一颗蓝粒','#keep','sound']
 }
 // Small cut-paper props. Their silhouettes are links, as is the handwritten action.
 const drawn={
  duck:'<path d="M9 81Q23 76 52 80T103 76" stroke="#8cd3d1"/><path d="M34 69Q20 63 23 42Q15 20 33 17Q54 13 58 37Q69 52 97 37Q96 69 68 73Z" stroke="#ffdc87" fill="#f6b743"/><path d="M25 32L9 40 26 42Z" fill="#e3682b" stroke="#e3682b"/><path d="M34 31Q39 37 44 32" stroke="#452b23"/><path d="M50 48Q61 64 77 53" stroke="#fff1be"/>',
  rain:'<path d="M54 10L46 65Q44 89 61 83Q72 81 69 71" stroke="#ffd671" stroke-width="4"/><path d="M9 49Q20 17 54 20T100 62Q84 49 70 58Q53 44 38 52Q30 43 9 49Z" stroke="#ffac79" fill="#c94926"/><path d="M38 51Q43 28 54 21Q69 38 70 58" stroke="#f9a469"/><path d="M18 13L13 25M79 4L76 15M99 21L95 29M29 63L24 79M94 67L89 81" stroke="#80cdc4"/>',
  fish:'<path d="M9 38Q26 68 55 52Q82 37 99 59M16 77Q48 63 71 75T102 73" stroke="#8acbc5"/><path d="M20 12L36 26Q59 7 83 24L88 34Q63 48 35 35L20 42Z" stroke="#ffc556" fill="#ed9b26"/><circle cx="71" cy="27" r="3.4" fill="#233148" stroke="#233148"/><path d="M53 24L46 30 55 34" stroke="#ffe29a"/>',
  bubble:'<path fill="#84d5ca" fill-opacity=".15" d="M19 57C10 9 86-11 94 42C105 94 31 109 19 57Z"/><path d="M19 55C11 8 85-9 94 43C104 95 31 110 19 55M16 50Q26 3 66 12" stroke="#a3e0d9"/><path d="M28 37Q32 26 43 23M51 20L55 19" stroke-width="6"/><path d="M44 84Q79 95 89 65M90 63L91 60" stroke="#f79c73" stroke-width="4"/><circle cx="94" cy="9" r="6" stroke="#f9ce72"/>',
  river:'<path d="M8 64Q52 59 104 62M19 74Q29 70 62 74M68 80L91 77M11 84Q19 81 37 82" stroke="#8ad9ce"/><path d="M38 60Q41 26 17 20M58 58Q55 39 71 31" stroke="#96c579" stroke-width="6"/><g fill="#fff0cc"><circle cx="23" cy="19" r="12"/><circle cx="71" cy="27" r="12"/></g><path stroke="#182840" stroke-width="9" d="M27 23L27 21M67 30L67 28"/><path d="M84 41Q103 47 99 62M87 29L102 37" stroke="#fac971"/>',
  sound:'<path d="M32 39Q53 21 69 47T60 81Q29 95 21 71Q16 51 32 39" stroke="#80c8ef" fill="#285ea7"/><path d="M29 64Q24 53 40 43M61 73L66 68" stroke-width="5"/><path d="M67 26L76 9M79 36L101 22M84 47L100 45" stroke="#f5ce64" stroke-width="4"/>',
  frame:'<path d="M8 29L89 9 105 74 21 91Z" stroke="#ffbc61" stroke-width="8"/><path d="M15 54Q33 58 57 53T98 53M36 66Q50 68 62 65" stroke="#85cfc6"/><path d="M65 35L68 30 71 36 81 30 79 43 71 40Q60 50 48 40L61 35Z" fill="#ffcd64" stroke="#ffcd64"/>',
  ticket:'<path d="M7 38L85 11 90 24Q80 36 97 42L101 56 24 87 20 72Q30 62 14 55Z" stroke="#f6a06d" fill="#b23321"/><path d="M29 38L65 24M38 66L60 57M66 21L71 31M74 38L76 44M79 50L83 58"/><circle cx="46" cy="46" r="6" fill="#142844" stroke="#eeb957"/>',
  star:'<path d="M56 5L68 33 102 32 76 53 87 83 55 65 28 88 34 54 8 37 43 35Z" fill="#f5b938" stroke="#ffda73"/><path d="M43 49L57 13M29 43L53 40M70 63L73 69" stroke="#fece5f" stroke-width="6"/><path d="M53 79L50 88M61 76L66 95"/>',
  sun:'<path d="M13 71L44 48Q49 11 77 26T86 64L101 76" fill="#e46438" stroke="#ffc269"/><path d="M7 75Q34 79 65 73T104 74M24 85Q49 81 82 86" stroke="#94d9cc"/><path d="M26 35L11 24M38 22L31 8M81 17L89 7" stroke="#ffcd70"/>',
  pencil:'<path d="M22 70L79 9 96 24 40 84 15 90Z" fill="#e6673f" stroke="#eda16f"/><path d="M21 71L39 84 14 90Z" fill="#ffe9b5"/><path d="M64 25L80 39M29 68L62 31"/><path d="M44 88Q68 95 88 74T76 67Q60 90 105 78" stroke="#f6ba59"/>',
  camera:'<path d="M12 42L30 38 32 23 63 17 70 32 93 28 101 74 19 86Z" stroke="#eeb458" fill="#ad331e"/><circle cx="56" cy="55" r="19" fill="#193e52"/><path d="M45 51L53 44M77 41L86 40M84 20L88 7M94 24L105 15" stroke-width="4"/>',
  post:'<path d="M7 38L86 11 105 67 27 90Z" fill="#fff0c6"/><path d="M9 37L65 53 86 12M29 86L46 50M73 43L103 64" stroke="#b03620"/><circle cx="62" cy="52" r="9" fill="#cb4826" stroke="#b03620"/><path d="M13 22L31 14M70 90L100 79" stroke="#feae62"/>'
 }
 const svg=(box,s,css)=>'<svg aria-hidden="true" focusable="false" class="'+css+'" viewBox="'+box+'" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>'
 const arrow=svg('0 0 58 30','<path d="M3 18Q28 20 53 9M36 5L54 8 44 24M12 21L45 15"/>','ecArrow')
 const scribble=svg('0 0 155 16','<path d="M5 12Q45 4 152 7Q77 0 18 7M35 13Q74 8 117 12"/>','ecUnderline')
 let cleanup=()=>{}
 function mount(){
  if(location.hash==='#main')return
  cleanup();cleanup=()=>{}
  if(root.dataset.page!=='watch')return
  const here=location.hash,parts=here.split('/'),item=film(parts[1])||films[0],copy=lines[item?.[0]]
  if(!item||!copy)return
  const host=root.querySelector('.theater'),article=host?.querySelector('article'),v=host?.querySelector('.projector video')
  if(!v||!article)return
  const [actor,first,last,label,dest,prop]=copy,who=get(actor),next=films[(films.indexOf(item)+1)%films.length]
  const ok=()=>v.isConnected&&location.hash===here
  let panel=null
  function remember(value){
   if(!ok()||parts.length>2)return
   try{
    const state={...history.state}
    if(value)state.ec23=here
    else if(state.ec23===here)delete state.ec23
    else return
    history.replaceState(state,'')
   }catch(_){}
  }
  function hide(){
   if(!panel)return
   host.classList.remove('ecAfter')
   panel.remove()
   panel=null
  }
  function leave(){
   if(!panel)return
   hide();remember(false)
  }
  function display(restoring=false){
   if(!ok()||panel||!v.paused||(!restoring&&!v.ended))return
   if(document.fullscreenElement?.contains(v)||document.pictureInPictureElement===v)return
   const focus=document.activeElement,focused=article.contains(focus)&&focus.matches(':focus-visible')
   const other=dest.startsWith('../../')
   const e=document.createElement('section')
   e.className='ec23'
   e.setAttribute('aria-label','《'+item[1]+'》散场以后')
   e.innerHTML=`
    <div class="ecVoice">
     <a class="ecWho" href="#person/${actor}" aria-label="认识${who.name}">
      ${personImage(actor)}<span>认识${who.name}</span></a>
     <h2>${first}<strong>${last}</strong></h2>
    </div>
    <a class="ecGame" href="${dest}" data-prop="${prop}" ${other?'target="_blank" rel="noopener"':''}>
     ${svg('0 0 112 100',drawn[prop],'ecProp')}
     <span>${label}${scribble}</span>${arrow}
    </a>
    <a class="ecNext gMovie" href="#watch/${next[0]}">
     <span class="ecStill"><img src="${asset(next[4])}" alt=""></span>
     <span><small>${next===films[0]?'从第一部再看':'下一部'}</small><b>《${next[1]}》</b></span>
     ${svg('0 0 32 34','<path d="M5 4L27 17 6 29Z" fill="currentColor"/>','ecPlay')}
    </a>
    <div class="ecTools">
     <button type="button" class="ecReplay">${svg('0 0 31 30','<path d="M9 6C24-2 35 19 20 25Q11 29 6 19M4 2L5 10 14 11"/>','ecRepeat')}再看一次</button>
     <a href="#cinema">回片单</a>
     <button type="button" class="ecClose">收起</button>
    </div>`
   e.querySelector('.ecReplay').onclick=()=>{
    leave()
    v.currentTime=0
    v.play().catch(()=>{if(ok())v.focus({preventScroll:true})})
    if(v.getBoundingClientRect().top<0)v.scrollIntoView({block:'center'})
    v.focus({preventScroll:true})
   }
   e.querySelector('.ecClose').onclick=()=>{
    leave()
    article.querySelector('#play')?.focus({preventScroll:true})
   }
   e.addEventListener('click',ev=>{
    if(ev.target.closest('a')&&!ev.metaKey&&!ev.ctrlKey)remember(true)
   })
   e.addEventListener('keydown',ev=>{
    if(ev.key==='Escape'){ev.stopPropagation();ev.preventDefault();e.querySelector('.ecClose').click()}
   })
   const action=e.querySelector('.ecGame')
   action.onpointermove=ev=>{
    if(ev.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return
    const r=action.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5
    action.style.setProperty('--ecWind',x*21+'deg')
    action.style.setProperty('--ecRise',-5+y*14+'px')
   }
   panel=e
   article.prepend(e)
   host.classList.add('ecAfter')
   if(focused&&focus.id==='play'){
    const replay=e.querySelector('.ecReplay')
    replay.focus({preventScroll:true})
    const reveal=()=>{
     if(panel===e&&document.activeElement===replay&&e.getBoundingClientRect().top<0)
      e.scrollIntoView({block:'nearest'})
    }
    Promise.allSettled((v.getAnimations?.()||[]).map(a=>a.finished)).then(reveal)
   }
  }
  const ended=()=>display()
  const seek=()=>{if(!v.ended)leave()}
  const resize=()=>{if(v.ended)display()}
  v.addEventListener('ended',ended)
  v.addEventListener('play',leave)
  v.addEventListener('seeking',seek)
  document.addEventListener('fullscreenchange',resize)
  v.addEventListener('leavepictureinpicture',resize)
  if(history.state?.ec23===here&&parts.length===2&&v.paused)display(true)
  cleanup=()=>{
   v.removeEventListener('ended',ended);v.removeEventListener('play',leave);v.removeEventListener('seeking',seek)
   document.removeEventListener('fullscreenchange',resize);v.removeEventListener('leavepictureinpicture',resize)
   hide()
  }
 }
 addEventListener('hashchange',mount);mount()
})()
