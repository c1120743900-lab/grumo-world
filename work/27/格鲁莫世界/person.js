// The first 608 columns of each 96-frame cue are the original 9:16 stage.
;(()=>{
 const prompts=[
  null,
  ['说服','旁边那把椅子，给谁的？',.45],
  ['同一个','四个方向，能少看一个吗？',.95],
  ['天亮','下雨的时候，也能说天晴吗？',2.4],
  ['这根毛','有人笑了，怎么又不高兴了？',2.55],
  ['空盘','比个头，头上的刺算不算？',1.6],
  ['慢点','这一圈，能不能再大一点？',2.42],
  ['倒过来','话都说完了，还在等什么？',1.38],
  ['楼梯','为什么剪之前总要问一句？',2.25],
  ['船票','过河这么快，为什么还想坐船？',2.63],
  ['同一件','三只眼睛，谁先说？',1.8],
  ['先拉住','忙了一圈，还没坐下吗？',2.72],
  ['不停','河里要是安静下来呢？',.41,'下格'],
  ['袜子','弯下腰跟你说话，好吗？',2.63],
  ['偷看','闭上眼以后，你在想什么？',.48],
  ['先举着','折痕都要抚平吗？',1.35],
  ['勾住','台下的眼睛，越多越好吗？',1.54],
  ['一下','这声掌，为什么不拍出来？',.57],
  ['水里','这朵花，真的送给你了呢？',2.27],
  ['泡泡','真钻进泡泡里，想看什么？',1.62],
  ['最软','睡得正香，肯挪一挪吗？',2.45],
  ['偷偷','总替人看东西，会想躲起来吗？',2.47,'上格'],
  ['凑近','你们俩，试过分开走吗？',2.52],
  ['转身','要是真的有人来认领你呢？',2.37],
  ['下班','没有名字的东西，也要收吗？',1.4],
  ['轮到我','今天也想收到一封信吗？',1.38],
  ['困不困','把眼睛都闭上，睡一觉吧？',1.42],
  ['沉','今天不唱，大家还认得你吗？',2.38],
  ['漏','听了那么久，想自己说点什么？',2.18],
  ['一只眼睛','那就上岸来玩吧？',.56,'中格'],
  ['一小口','有没有想过，自己唱一回？',1.81],
  ['不笑','奖牌要留下来吗？',1.26],
  ['合嘴','涨水了，今天还开船吗？',1.49],
  ['请我','鱼竿弯了，敢往水底看吗？',2.25],
  ['七次','书后面，想偷偷看什么？',2.43],
  ['三下','假如不用鱼钩呢？',1.5]
 ]
 const cord=`<svg viewBox="0 0 46 95" fill="none" aria-hidden="true">
  <path d="M22 0l1 17m3-16-1 15" stroke="#992f1b" stroke-width="2.3"/>
  <path d="M11 31C2 12 37 4 37 25Q37 33 29 39L43 81 32 85 28 80 24 88 11 83 12 76 5 81 17 38Z" fill="#b8321a"/>
  <path d="M10 29Q12 9 31 19L16 27M21 35L11 76M24 39L21 81M28 44L34 77" stroke="#e55225" stroke-width="4.3"/>
  <path d="M15 36L32 34M14 41L32 40M15 44L31 42" stroke="#ffc656" stroke-width="2.2"/>
  <path d="M10 35C-3 12 37 2 37 24L33 33M17 44L4 83M27 46L35 78M15 45L31 43" stroke="#5b2820" stroke-width="1.5"/>
 </svg>`
 const play=`<svg viewBox="0 0 30 32" fill="currentColor" aria-hidden="true"><path d="M3 1L28 16 4 30 2 4 6 8 4 3Z"/></svg>`
 const root=document.getElementById('main')
 let clear=()=>{}
 function refresh(){
  if(location.hash==='#main')return
  clear();clear=()=>{}
  const page=root.querySelector('.bio')
  if(root.dataset.page!=='person'||!page)return
  const c=get(location.hash.split('/')[1])||get(1),id=c.id,q=lineUp.find(a=>a.id===id)
  if(!q||!prompts[id])return
  const [red,ask,at,slot]=prompts[id], from=s=>root.querySelector(s), html=s=>from(s)?.outerHTML||''
  const link=(el,text)=>{let a=el.cloneNode(true);a.className=a.classList.contains('gMovie')?'gMovie':'';if(text)a.textContent=text;return a.outerHTML}
  const quote=q.voice.replace(red,'<em>'+red+'</em>').replace(/([。，])/,'$1<br>')
  const neighbors=Array.from(root.querySelectorAll('.connect .chip')), name=html('.bio h1 i')
  const duo=from('.bio .gDuo')
  if(duo)duo.innerHTML=duo.textContent.split('　·　').map(n=>'<span>'+n+'</span>').join('<i>　·　</i>')
  const more=Array.from(root.querySelectorAll('.gFold a,.data>a'))
  const texts=Array.from(root.querySelectorAll('.connect>div:last-child a,.bio .actions .gMovie'))
  const tracks=Array.from(new Map(texts.map(a=>[a.getAttribute('href'),a])).values())
  const navs=Array.from(root.querySelectorAll('.sub a')), a=from('.bio .eyebrow a'),source=html('.bioArt small')
  if(navs.length<3||!a||neighbors.length!==2)return
  const title=from('.connect>div:last-child small').textContent
  const stamp=html('.bioArt .face'), photos=neighbors.map(el=>link(el))
  const home=link(navs[0],'← 全部居民'), abroad=link(a)
  const back=link(navs[1],'← 上一位'),next=link(navs[2],'下一位 →')
  const read=link(from('.bio .actions a[href^="#read/"]')),lamp=link(from('.bio .actions a[href^="#lamp/"]'))
  const others=tracks.map(el=>link(el,el.textContent.replace(/^▶\s*/,'').replace(/^([^《].*)$/,title==='在放映室遇见'?'《$1》':'$1'))).join('')
  root.innerHTML=`<article class="meet22" data-id="${id}">
   <div class="trail22">${home}<span>${back}<small>${p2(id)} / 35</small>${next}</span></div>
   <div class="duet22">
    <div class="show22">
     <button type="button" class="scene22" aria-label="看${c.name}演四秒">
       <span class="glass22">${stamp}<video playsinline preload="auto" aria-hidden="true" tabindex="-1"></video><canvas width="608" height="1080" aria-hidden="true"></canvas><span class="track22"></span></span>
     </button>
     <button class="pull22" type="button" title="拉一下，让${c.name}上场" aria-label="拉红绳，播放${c.name}的四秒"><span>${cord}<i aria-hidden="true">拉一下</i></span></button>
    </div>
    <div class="identity22">
     <div class="signature22"><span class="sample22" title="${from('.bioArt small').textContent}">${stamp}</span><div><h1>${[...c.name].map((s,i)=>`<span style="--tilt:${((id*5+i*7)%12-6)}deg">${s}</span>`).join('')}</h1>${name}</div></div>
     ${html('.gDuo')}<div class="where22">${abroad}</div>
    </div>
    <blockquote>${quote}</blockquote>
    <div class="call22">
      <button class="act22" type="button">${play}<span aria-live="polite">看我演四秒</span></button>
      <a href="#watch/${q.movie}/${q.at}" class="gMovie">看原片<span>《${q.title}》</span></a>
    </div>
    <div class="byline22">${slot?'<b>我在'+slot+'！</b>　':''}${link(from('.bio .eyebrow a[href^="#relay/"]'))} <span>／ 35 人影集</span></div>
    <div class="quirk22">
      <p>${c.habit}</p>
      <details><summary><span>${ask}</span><i aria-hidden="true">＋</i></summary>
      <p><b>心事</b>${c.want}</p></details>
    </div>
   </div>
   <section class="inside22">
    <div class="sketch22">${stamp}${source}</div>
    <div class="more22"><h2>怪脾气</h2><p>${c.rule}</p>
     <h2>住处</h2><p>${c.space}</p>
     <div class="follow22">${read}${lamp}</div>
    </div>
   </section>
   <div class="works22"><h2>${title}</h2><div>${others}</div></div>
   ${more.length?`<details class="other22"><summary>更多互动</summary><div>${more.map(el=>link(el)).join('')}</div></details>`:''}
   <div class="mates22"><div><small>纸片从这里来</small>${photos[0]}</div><b aria-hidden="true">⤳</b><div><small>下一位接到纸片</small>${photos[1]}</div></div>
  </article>`
  clear=theatre(from('.meet22'),q,at)
 }
 function theatre(el,q,at){
  const $=s=>el.querySelector(s),v=$('video'),ctx=$('canvas').getContext('2d'),pull=$('.pull22'),act=$('.act22'),stage=$('.scene22'),line=$('.track22')
  const start=q.i*4,end=start+4,still=matchMedia('(prefers-reduced-motion:reduce)').matches
  const poster=document.createElement('canvas')
  let alive=true,mode='idle',ready=false,timer=0,frame=0,delay=0,reset=0,fault=false,marker=0
  function label(state){
   mode=state;el.dataset.mode=mode
   let s=({idle:'看我演四秒',playing:'暂停',paused:'接着演',done:'再演一次',error:'去影集看'})[state]
   act.querySelector('span').textContent=s
   stage.setAttribute('aria-label',s+' · '+q.name)
   pull.setAttribute('aria-label','拉红绳，'+s+' · '+q.name)
  }
  function progress(t){line.style.transform='scaleX('+Math.max(0,Math.min(1,(t-start)/4))+')'}
  function draw(t){
   // A late browser callback must never paint a frame from the next resident.
   if(!alive||mode==='done'||v.seeking||v.readyState<2||t<start-.001||t>=end-.001)return
   if(mode==='idle'&&Math.abs(t-start-at)>.085)return
   ctx.drawImage(v,0,0,608,1080,0,0,608,1080)
   if(poster.width!==608&&Math.abs(t-start-at)<.085){
    poster.width=608;poster.height=1080
    poster.getContext('2d').drawImage(ctx.canvas,0,0)
   }
   if(!ready){ready=true;el.classList.add('exposed22')}
  }
  function show(_,meta){
   if(!alive)return
   draw(meta.mediaTime)
   frame=v.requestVideoFrameCallback(show)
  }
  function endCue(){
   if(!alive||mode!=='playing')return
   label('done');progress(end);v.pause();cancelAnimationFrame(timer)
   // Let the last beat land, then return to the featured resident, not a co-star.
   reset=setTimeout(()=>{
    if(!alive||mode!=='done')return
    progress(start)
    if(poster.width===608)ctx.drawImage(poster,0,0)
   },620)
  }
  function tick(){
   if(!alive||mode!=='playing')return
   if(!v.seeking&&v.currentTime>=end-.009){endCue();return}
   if(!v.seeking){
    if(!v.requestVideoFrameCallback)draw(v.currentTime)
    progress(v.currentTime)
   }
   timer=requestAnimationFrame(tick)
  }
  function playCue(){
   clearTimeout(reset)
   if(fault){location.hash='relay/'+q.id;return}
   if(mode==='playing'){label('paused');cancelAnimationFrame(timer);v.pause();return}
   if(mode!=='paused'){v.currentTime=start;progress(start)}
   label('playing')
   const token=++marker
   v.play().catch(()=>{if(alive&&token===marker&&mode==='playing'){label('paused');cancelAnimationFrame(timer)}})
   cancelAnimationFrame(timer);tick()
  }
  v.onloadedmetadata=()=>{if(alive)v.currentTime=mode==='idle'?start+at:start}
  v.onseeked=()=>{
   clearTimeout(delay)
   if(!v.requestVideoFrameCallback||!ready)delay=setTimeout(()=>{if(alive&&mode==='idle'&&!ready)draw(v.currentTime)},125)
  }
  v.onerror=()=>{if(alive){fault=true;cancelAnimationFrame(timer);label('error')}}
  v.onended=endCue
  v.onpause=()=>{if(mode==='playing'&&v.paused){if(v.currentTime>end-.09)endCue();else{label('paused');cancelAnimationFrame(timer)}}}
  if(v.requestVideoFrameCallback)frame=v.requestVideoFrameCallback(show)
  v.src=asset('relay','mp4')+'#t='+start+','+end
  const pullTo=n=>pull.style.setProperty('--drop',n+'px')
  let grabbing=null
  pull.onpointerdown=e=>{if(e.button||!e.isPrimary)return;grabbing=e.clientY;pull.setPointerCapture(e.pointerId);pull.classList.add('held22')}
  pull.onpointermove=e=>{if(grabbing!==null)pullTo(Math.min(62,Math.max(0,e.clientY-grabbing)))}
  pull.onpointerup=pull.onpointercancel=pull.onlostpointercapture=()=>{grabbing=null;pullTo(0);pull.classList.remove('held22')}
  act.onclick=stage.onclick=pull.onclick=()=>{
   if(!still)pull.querySelector('span').animate([{transform:'translateY(0)'},{transform:'translateY(15px)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],{duration:380})
   playCue()
  }
  const keys=e=>{
   if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]'))return
   if(['ArrowLeft','ArrowRight'].includes(e.key)){$('.trail22 span '+(e.key==='ArrowLeft'?'a:first-child':'a:last-child')).click();e.preventDefault()}
  }
  const pause=()=>{if(document.hidden&&mode==='playing')v.pause()}
  window.addEventListener('keydown',keys);document.addEventListener('visibilitychange',pause)
  return ()=>{alive=false;window.removeEventListener('keydown',keys);document.removeEventListener('visibilitychange',pause)
   clearTimeout(delay);clearTimeout(reset);cancelAnimationFrame(timer);if(frame)v.cancelVideoFrameCallback(frame)
   v.pause();v.removeAttribute('src');v.load()}
 }
 window.addEventListener('hashchange',refresh)
 refresh()
})()
