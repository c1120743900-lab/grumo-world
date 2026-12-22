/* Add the illustrated volume after read.js. The original router owns every
   story, visit record, continuation, local link and piece of marginalia. */
;(() => {
  'use strict'
  const host = document.querySelector('#main')
  const quiet = matchMedia('(prefers-reduced-motion:reduce)')
  const pad = n => String(n).padStart(2, '0')
  const wrap = n => (n + parts.length) % parts.length
  const words = Array.from('口十雨毛一长耳分山目正气高门红人拍花日困看二回半信星声音水小笑船上书钩')
  // First detail under the glass, indexed by resident, never by chapter order.
  const details = [[.66,.54],[.35,.33],[.43,.26],[.2,.68],[.23,.71],[.51,.47],[.5,.61],
    [.41,.57],[.71,.48],[.55,.51],[.42,.76],[.48,.55],[.58,.3],[.34,.38],
    [.23,.44],[.54,.43],[.66,.69],[.23,.47],[.71,.57],[.68,.72],[.42,.51],
    [.48,.27],[.41,.38],[.6,.54],[.56,.61],[.34,.43],[.49,.57],[.22,.56],
    [.37,.61],[.27,.54],[.28,.56],[.33,.54],[.45,.25],[.47,.69],[.63,.49]]
  const headingName = c => c.name + ' ' + PublicNames[c.id-1].en
  const art = c => asset('dusk/' + c.id)
  const el = (tag, cls, html) => {
    const n = document.createElement(tag)
    n.className = cls
    if (html !== undefined) n.innerHTML = html
    return n
  }
  const svg = (w,h,d) => '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true" focusable="false"><path d="'+d+'" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.8"/></svg>'
  const point = svg(65,28,'M2 16 Q26 12 60 14 M46 4 L62 14 L46 25 M52 20 L60 14')
  const circle = svg(64,61,'M49 6 C32 1 6 6 4 30 S28 60 48 52 C70 43 59 6 35 6 M9 44 Q18 57 36 54')
  const glass = svg(47,45,'M30 29 L43 42 M31 26 L43 39 M31 8 C21 0 6 3 4 16 S17 38 29 28 S33 6 19 4 M11 18 L26 17 M18 11 L19 25')
  const rule = svg(212,19,'M4 12 Q62 4 206 10 L78 12 M24 14 L6 13 M195 14 L127 13')
  const paper = (c,node) => {
    const word = words[c.id-1]
    node.setAttribute('href','字跑了.html#'+c.id)
    node.setAttribute('aria-label','字跑了！和'+c.name+'玩一玩「'+word+'」')
    node.innerHTML = '<span class="l25Stamp" aria-hidden="true">'+circle+'<b>'+word+'</b></span><span>字跑了！</span>'+point
  }
  const isCmd = e => e.metaKey || e.ctrlKey || e.altKey || e.shiftKey
  // Cancel only our own horizontal stroke: otherwise a fast flick can leave
  // touch inertia running, and the next tap is consumed by the browser.
  function paperGesture(node, activeLoupe=()=>false) {
    let start=null
    node.addEventListener('touchstart', e=>{
      start=e.touches.length===1?e.touches[0]:null
    },{passive:true})
    node.addEventListener('touchmove', e=>{
      if(!start || !e.cancelable || e.touches.length!==1)return
      const dx=Math.abs(e.touches[0].clientX-start.clientX)
      const dy=Math.abs(e.touches[0].clientY-start.clientY)
      if(activeLoupe() || (dx>6 && dx>dy*1.5)) e.preventDefault()
    },{passive:false})
  }
  const jump = (target,mode='center') => {
    target.focus({preventScroll:true})
    target.scrollIntoView({block:mode,behavior:quiet.matches?'instant':'smooth'})
  }
  let toIndex = 0
  function cover(root) {
    const old = root.querySelector('.rOpening')
    const book = root.querySelector('.rBookMarks')
    const intro = old.querySelector('.rSelect p')
    const resume = book.querySelector('.rResume')
    const index = old.querySelector('.rIndex')
    const openId = Number(old.querySelector('.rFirst').hash.split('/')[1])
    let selected = parts.findIndex(c=>c.id === (history.state?.leaf25 || openId))
    if (selected < 0) selected=0
    root.classList.add('l25Volume')
    const opening = el('div','l25Opening',
      '<div class="l25Head"><div class="l25Start"><span>第一卷　/　35 篇</span><a href="#read/1" class="rStart">从头读</a></div></div>'+
      '<div class="l25Roll">'+
       '<div class="l25Window"><div class="l25Reel">'+
         '<span class="l25Paper" aria-hidden="true"><img alt="" draggable="false"></span>'+
         '<button type="button" tabindex="-1" class="l25Side" data-dir="-1"><img alt="" draggable="false"></button>'+
         '<a class="l25Hero"><img draggable="false" alt=""></a>'+
         '<button type="button" tabindex="-1" class="l25Side" data-dir="1"><img alt="" draggable="false"></button>'+
         '<span class="l25Paper" aria-hidden="true"><img alt="" draggable="false"></span>'+
       '</div></div>'+
       '<div class="l25Guide"><button type="button" aria-label="上一张插画" class="rBack">'+point+'</button>'+
         '<div class="l25Path"><input type="range" min="1" max="'+parts.length+'" step="1" aria-label="按篇数选故事"></div>'+
         '<button type="button" aria-label="下一张插画" class="rAhead">'+point+'</button></div>'+
      '</div>'+
      '<div class="l25Text">'+
         '<a class="l25Caption" aria-live="polite" aria-atomic="true"><span></span><strong></strong></a>'+
         '<p class="l25Excerpt"></p>'+
         '<div class="l25Actions"><a class="l25Read"><span></span>'+point+'</a><a class="l25Game"></a></div>'+
      '</div>')
    const find = q => opening.querySelector(q)
    const title = old.querySelector('h1')
    const headline = title.querySelector('button')
    headline.insertAdjacentHTML('beforeend',rule)
    find('.l25Head').append(title)
    find('.l25Start').append(index)
    old.replaceWith(opening)
    const reel=find('.l25Reel'), frame=find('.l25Window'), hero=find('.l25Hero')
    const range=find('input'), read=find('.l25Read'), label=find('.l25Caption')
    const game=find('.l25Game')
    const frameArt = (node,c) => {
      const img=node.firstElementChild
      img.src=art(c)
      if (node===hero) {
        node.href='#read/'+c.id
        img.alt='读《'+c.title+'》'
      } else node.setAttribute('aria-label','换到'+c.name+'的《'+c.title+'》')
    }
    let slide
    function display(n,delta=0,remember=true) {
      selected=wrap(n)
      const c=parts[selected]
      slide?.cancel()
      Array.from(reel.children).forEach((node,pos)=>frameArt(node,parts[wrap(selected+pos-2)]))
      const text=pad(selected+1)+'　'+headingName(c)
      label.href=read.href=hero.hash
      label.children[0].textContent=text
      label.children[1].textContent='《'+c.title+'》'
      const verb=resume?.hash===hero.hash?'接着读':'读这一篇'
      read.querySelector('span').textContent=verb
      read.setAttribute('aria-label',verb+'《'+c.title+'》')
      find('.l25Excerpt').textContent=c.story.match(/^[^。！？\n]+[。！？]?/u)[0]
      paper(c,game)
      range.value=selected+1
      range.setAttribute('aria-valuetext',text+' 《'+c.title+'》')
      if (remember) {
        try { history.replaceState({...history.state,leaf25:c.id},'') } catch {}
      }
      if (!quiet.matches && delta) {
        const dx=delta*reel.clientWidth
        slide=reel.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:335,easing:'cubic-bezier(.18,.72,.22,1)'})
      }
    }
    const move=delta=>display(selected+delta,delta)
    display(selected)
    find('.rBack').onclick=()=>move(-1)
    find('.rAhead').onclick=headline.onclick=()=>move(1)
    for (const edge of reel.querySelectorAll('[data-dir]')) edge.onclick=()=>move(+edge.dataset.dir)
    range.oninput=()=>display(+range.value-1)
    opening.addEventListener('keydown',e=>{
      if (isCmd(e)||e.target===range||!['ArrowRight','ArrowLeft'].includes(e.key))return
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    })
    let start=null,skip=false
    paperGesture(frame)
    frame.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      slide?.cancel()
      start={x:e.clientX,y:e.clientY,node:e.target.closest('a,button'),dx:0}
      skip=false
    }
    frame.ondragstart=e=>e.preventDefault()
    frame.onpointermove=e=>{
      if(!start||!e.isPrimary)return
      const x=e.clientX-start.x,y=e.clientY-start.y
      if(!skip && (Math.abs(x)<7 || Math.abs(x)<Math.abs(y)*1.3))return
      if(!skip)start.node?.setPointerCapture(e.pointerId)
      skip=true
      const limit=reel.clientWidth*.64
      start.dx=Math.max(-limit,Math.min(limit,x))
      if(!quiet.matches)reel.style.transform='translateX('+start.dx+'px)'
    }
    const stop=e=>{
      if(!start||!e.isPrimary)return
      const dx=start.dx
      start=null
      reel.style.removeProperty('transform')
      if(!skip)return
      if(e.type==='pointerup'&&Math.abs(dx)>Math.min(reel.clientWidth*.17,58)) {
        const d=dx<0?1:-1
        display(selected+d,d+dx/reel.clientWidth)
      }else if(!quiet.matches){
        slide=reel.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:155})
      }
    }
    frame.onpointerup=frame.onpointercancel=stop
    frame.addEventListener('click',e=>{
      if(skip && e.detail){e.preventDefault();e.stopImmediatePropagation();skip=false}
    },true)
    book.querySelector('h2').textContent='第一卷目录'
    const topButton=el('button','l25Top','回封面 ↑')
    topButton.type='button'
    topButton.onclick=()=>jump(headline)
    book.querySelector('h2').after(topButton)
    if(intro){intro.className='l25Blurb'; book.after(intro)}
    for(const row of root.querySelectorAll('.entry')){
      const c=get(row.hash.split('/')[1])
      const name=row.querySelector('span')
      if (name && !name.querySelector('i'))name.insertAdjacentHTML('beforeend',' <i>'+PublicNames[c.id-1].en+'</i>')
      row.addEventListener('click',e=>{
        if(!isCmd(e))display(parts.indexOf(c),0)
      })
    }
    if(toIndex){
      const current=root.querySelector('.entry[href="#read/'+toIndex+'"]')
      toIndex=0
      if(current)requestAnimationFrame(()=>{
        if(!root.isConnected)return
        if(current.closest('section')===root.querySelector('.contents section') && innerHeight>720 && innerWidth>950) {
          current.focus({preventScroll:true})
          book.scrollIntoView({block:'start',behavior:quiet.matches?'instant':'smooth'})
        }else jump(current)
      })
    }
  }
  function magnifier(sheet,c) {
    const page=sheet.querySelector('.rPage')
    const img=page.querySelector('img')
    const lens=el('div','l25Lens')
    lens.hidden=true
    lens.setAttribute('aria-hidden','true')
    const btn=el('button','l25Zoom',glass)
    btn.type='button'
    const note=sheet.querySelector('.rNote')
    const zoomImg=img.cloneNode()
    zoomImg.alt=''
    lens.append(zoomImg)
    sheet.append(lens,btn)
    let [x,y]=details[c.id-1]
    function position(a=x,b=y){
      const w=page.clientWidth,h=page.clientHeight,diameter=lens.offsetWidth
      if(!w||!h||!diameter)return
      const r=diameter/2
      x=Math.max(r/w,Math.min(1-r/w,a))
      y=Math.max(r/h,Math.min(1-r/h,b))
      lens.style.left=(x*w-r)+'px'
      lens.style.top=(y*h-r)+'px'
      const k=1.73
      zoomImg.style.width=w*k+'px'
      zoomImg.style.height=h*k+'px'
      zoomImg.style.left=(r-x*w*k)+'px'
      zoomImg.style.top=(r-y*h*k)+'px'
    }
    function toggle(on){
      lens.hidden=!on
      btn.setAttribute('aria-pressed',String(on))
      btn.setAttribute('aria-label',on?'收起放大镜':'放大看画')
      btn.title=on?'拖动放大镜，或按方向键':'放大看画'
      if(on)position()
    }
    toggle(false)
    paperGesture(sheet,()=>!lens.hidden)
    btn.onclick=()=>toggle(lens.hidden)
    for(const type of ['pointerdown','pointermove','pointerup','pointercancel','click']){
      sheet.addEventListener(type,e=>{
        if(e.target.closest('.l25Zoom')){
          if(type!=='click')e.stopImmediatePropagation()
          return
        }
        if(lens.hidden)return
        if(type==='click'){
          if(e.detail){e.stopImmediatePropagation();e.preventDefault()}
          else toggle(false)
          return
        }
        e.stopImmediatePropagation()
        if(!e.isPrimary||!['pointermove','pointerdown'].includes(type))return
        if(type==='pointerdown')page.setPointerCapture(e.pointerId)
        const rect=page.getBoundingClientRect()
        position((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height)
      },true)
    }
    sheet.addEventListener('keydown',e=>{
      if(lens.hidden || isCmd(e))return
      if(e.key==='Escape'){toggle(false);e.stopPropagation();return}
      const move={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key]
      if(move){e.preventDefault();e.stopPropagation();position(x+move[0],y+move[1])}
    })
    new MutationObserver(()=>{
      btn.hidden=!note.hidden
      if(!btn.hidden)return
      toggle(false)
    }).observe(note,{attributes:true,attributeFilter:['hidden']})
    new ResizeObserver(()=>{if(!lens.hidden)position()}).observe(page)
  }
  function chapter(root,c) {
    root.classList.add('l25Chapter')
    const spread=root.querySelector('.rSpread'), art=spread.querySelector('.piece')
    const name=art.querySelector('.caption a')
    if(!name.querySelector('.readerface'))name.insertAdjacentHTML('afterbegin',personImage(c.id,'readerface'))
    const heading=spread.querySelector('h1')
    const head=el('div','l25ChapterHead')
    const pair=el('div','l25Pair')
    const game=el('a','l25Game')
    paper(c,game)
    pair.append(name,game)
    head.append(pair,heading)
    spread.prepend(head)
    const place=root.querySelector('.sub small span')
    const district=districts.find(d=>d[0]===c.place)
    if(place && district){
      const map=el('a','l25Map',place.innerText)
      map.href='#atlas/'+district[1]
      map.setAttribute('aria-label',c.place+'，打开地图')
      place.replaceChildren(map)
    }
    root.querySelector('.rBookBack').addEventListener('click',e=>{if(!isCmd(e))toIndex=c.id})
    const note=art.querySelector('.rNote')
    const page=art.querySelector('.rPage')
    const turn=art.querySelector('.rTurn')
    const nudge=()=>{
      if(note.hidden)return
      const b=note.getBoundingClientRect()
      if(b.bottom>innerHeight || b.top<0)note.scrollIntoView({block:'center',behavior:quiet.matches?'instant':'smooth'})
    }
    for(const trigger of [heading.querySelector('button'),page,turn])trigger.addEventListener('click',nudge)
    magnifier(art.querySelector('.rSheet'),c)
    const extras=Array.from(root.children).filter(x=>x.matches('a'))
    if(extras.length){
      const links=el('div','l25Extras')
      root.querySelector('.rTail').before(links)
      links.append(...extras)
    }
  }
  function boot(){
    if(host?.dataset.page!=='read')return
    const root=host.firstElementChild
    if(!root || root.dataset.leaf==='25')return
    if(root.matches('.rChapter')){
      root.dataset.leaf='25'
      chapter(root,get(location.hash.split('/')[1])||get(1))
    } else if(root.matches('.rVolume')){
      root.dataset.leaf='25'
      cover(root)
    }
  }
  if(!host)return
  new MutationObserver(boot).observe(host,{childList:true})
  boot()
})()
